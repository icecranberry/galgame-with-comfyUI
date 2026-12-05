/*! 嘶啦！闪卡对决 | Three.js r176 | see scene-LICENSE.txt | rebuild with npm ci && npm run build in scene/ */
var HoloStage=(()=>{var $f=Object.defineProperty;var h1=Object.getOwnPropertyDescriptor;var f1=Object.getOwnPropertyNames;var u1=Object.prototype.hasOwnProperty;var d1=(n,e)=>{for(var t in e)$f(n,t,{get:e[t],enumerable:!0})},p1=(n,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of f1(e))!u1.call(n,s)&&s!==t&&$f(n,s,{get:()=>e[s],enumerable:!(i=h1(e,s))||i.enumerable});return n};var m1=n=>p1($f({},"__esModule",{value:!0}),n);var HS={};d1(HS,{PackRevealChoreographer:()=>Wf,arenaSlots:()=>Ml,battlePresentation:()=>Rv,createRevealOverlay:()=>o1,createStage:()=>VS,isDoubleReveal:()=>Fa,isNewReveal:()=>Xf,isTeamMode:()=>Ks,matchup:()=>Ia,rollFoilStat:()=>yr,teamBondProgress:()=>Kf,teamBonds:()=>Pp});var Ks=n=>n==="relay"||n==="cup",g1=n=>n.rarity==="N"||n.rarity==="R",v1=n=>n.rarity==="SSR"||n.rarity==="UR";var Rp={daily:"\u65E5\u5E38\u7684\u9006\u88AD",festival:"\u76DB\u5178\u4F59\u97F5",armored:"\u706B\u529B\u538B\u5236",awakened:"\u4E56\u79BB\u9886\u57DF"};function Kf(n){let e=[];function t(a,o,l,c=l.length,h=2,f=""){c&&e.push({id:a,name:o,members:l.map(u=>u.id),level:c,required:h,detail:f,active:c>=h})}for(let[a,o]of Object.entries(Rp))t(a,o,n.filter(l=>l.lineage===a));if(n.length<=3){let a=new Set(n.map(h=>h.classId));t("balanced","\u4E09\u8272\u5747\u8861",n,a.size,3);let o=[];for(let h of a){let f=n.filter(u=>u.classId===h);h!=="ex"&&f.length>o.length&&(o=f)}t("specialist","\u540C\u9636\u7279\u5316",o,o.length,3,o[0]?.classId);let l=Math.min(2,n.filter(g1).length),c=Number(n.some(v1));t("ace","\u738B\u724C\u5E26\u5947\u5175",n,l+c,3,`N/R ${l}/2 \xB7 SSR/UR ${c}/1`)}for(let a of new Set(n.map(o=>o.characterId))){let o=n.filter(l=>l.characterId===a);t("parallel","\u5E73\u884C\u81EA\u6211",o,new Set(o.map(l=>l.formPrefix)).size,2,o[0].characterName)}let i=new Set,s=0,r="";for(let a of new Set(n.flatMap(o=>o.characterTraits||[]))){let o=n.filter(c=>c.characterTraits?.includes(a)),l=new Set(o.map(c=>c.characterId)).size;if(l>s&&(s=l,r=a),l>=2)for(let c of o)i.add(c)}return t("partners","\u9ED8\u5951\u642D\u6863",[...i],s,2,r),e}function Pp(n){let e=Kf(n).filter(i=>i.active).map(({id:i,name:s,level:r,members:a})=>({id:i,name:s,level:r,members:a})),t=e.find(i=>i.level===3&&(i.id in Rp||i.id==="parallel"));return{bonds:e,bonusPercent:Math.min(3,e.length)*15,burst:t?.id||null}}var um=0,Uu=1,dm=2;var Fu=1,Ic=2,Ji=3,hs=0,Hn=1,Pn=2,Ii=0,tr=1,li=2,ku=3,Nu=4,Lc=5,Ri=100,pm=101,mm=102,gm=103,vm=104,Dc=200,aa=201,xm=202,ym=203,nc=204,ic=205,_m=206,Mm=207,bm=208,Sm=209,wm=210,Tm=211,Am=212,Em=213,Cm=214,Uc=0,Fc=1,kc=2,nr=3,Nc=4,Bc=5,Oc=6,zc=7,Bu=0,Rm=1,Pm=2,Li=0,Vc=1,Hc=2,Gc=3,Wc=4,Xc=5,qc=6,Yc=7;var Ou=300,fr=301,ur=302,$c=303,Kc=304,Uo=306,Rs=1e3,Cs=1001,sc=1002,Kn=1003,Im=1004;var Fo=1005;var zn=1006,Zc=1007;var yi=1008;var Di=1009,zu=1010,Vu=1011,oa=1012,Jc=1013,Us=1014,Ui=1015,Zn=1016,jc=1017,Qc=1018,la=1020,Hu=35902,Gu=1021,Wu=1022,Jn=1023,Kr=1026,ca=1027,eh=1028,th=1029,Xu=1030,nh=1031;var ih=1033,ko=33776,No=33777,Bo=33778,Oo=33779,sh=35840,rh=35841,ah=35842,oh=35843,lh=36196,ch=37492,hh=37496,fh=37808,uh=37809,dh=37810,ph=37811,mh=37812,gh=37813,vh=37814,xh=37815,yh=37816,_h=37817,Mh=37818,bh=37819,Sh=37820,wh=37821,zo=36492,Th=36494,Ah=36495,qu=36283,Eh=36284,Ch=36285,Rh=36286;var Ja=2300,rc=2301,tc=2302,Mu=2400,bu=2401,Su=2402;var Lm=3200,Dm=3201;var Yu=0,Um=1,Fi="",xn="srgb",ir="srgb-linear",ja="linear",Xt="srgb";var er=7680;var wu=519,Fm=512,km=513,Nm=514,$u=515,Bm=516,Om=517,zm=518,Vm=519,Tu=35044,Ku=35048;var Zu="300 es",Xi=2e3,Qa=2001;var fs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ip=1234567,Ya=Math.PI/180,Zr=180/Math.PI;function dr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Un[n&255]+Un[n>>8&255]+Un[n>>16&255]+Un[n>>24&255]+"-"+Un[e&255]+Un[e>>8&255]+"-"+Un[e>>16&15|64]+Un[e>>24&255]+"-"+Un[t&63|128]+Un[t>>8&255]+"-"+Un[t>>16&255]+Un[t>>24&255]+Un[i&255]+Un[i>>8&255]+Un[i>>16&255]+Un[i>>24&255]).toLowerCase()}function Ct(n,e,t){return Math.max(e,Math.min(t,n))}function Ju(n,e){return(n%e+e)%e}function x1(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function y1(n,e,t){return n!==e?(t-n)/(e-n):0}function $a(n,e,t){return(1-t)*n+t*e}function _1(n,e,t,i){return $a(n,e,1-Math.exp(-t*i))}function M1(n,e=1){return e-Math.abs(Ju(n,e*2)-e)}function b1(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function S1(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function w1(n,e){return n+Math.floor(Math.random()*(e-n+1))}function T1(n,e){return n+Math.random()*(e-n)}function A1(n){return n*(.5-Math.random())}function E1(n){n!==void 0&&(Ip=n);let e=Ip+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function C1(n){return n*Ya}function R1(n){return n*Zr}function P1(n){return(n&n-1)===0&&n!==0}function I1(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function L1(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function D1(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),h=a((e+i)/2),f=r((e-i)/2),u=a((e-i)/2),d=r((i-e)/2),m=a((i-e)/2);switch(s){case"XYX":n.set(o*h,l*f,l*u,o*c);break;case"YZY":n.set(l*u,o*h,l*f,o*c);break;case"ZXZ":n.set(l*f,l*u,o*h,o*c);break;case"XZX":n.set(o*h,l*m,l*d,o*c);break;case"YXY":n.set(l*d,o*h,l*m,o*c);break;case"ZYZ":n.set(l*m,l*d,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Yr(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function On(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var ha={DEG2RAD:Ya,RAD2DEG:Zr,generateUUID:dr,clamp:Ct,euclideanModulo:Ju,mapLinear:x1,inverseLerp:y1,lerp:$a,damp:_1,pingpong:M1,smoothstep:b1,smootherstep:S1,randInt:w1,randFloat:T1,randFloatSpread:A1,seededRandom:E1,degToRad:C1,radToDeg:R1,isPowerOfTwo:P1,ceilPowerOfTwo:I1,floorPowerOfTwo:L1,setQuaternionFromProperEuler:D1,normalize:On,denormalize:Yr},Pe=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ct(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},wt=class n{constructor(e,t,i,s,r,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],f=i[7],u=i[2],d=i[5],m=i[8],v=s[0],g=s[3],p=s[6],b=s[1],M=s[4],_=s[7],E=s[2],S=s[5],w=s[8];return r[0]=a*v+o*b+l*E,r[3]=a*g+o*M+l*S,r[6]=a*p+o*_+l*w,r[1]=c*v+h*b+f*E,r[4]=c*g+h*M+f*S,r[7]=c*p+h*_+f*w,r[2]=u*v+d*b+m*E,r[5]=u*g+d*M+m*S,r[8]=u*p+d*_+m*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=h*a-o*c,u=o*l-h*r,d=c*r-a*l,m=t*f+i*u+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return e[0]=f*v,e[1]=(s*c-h*i)*v,e[2]=(o*i-s*a)*v,e[3]=u*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=d*v,e[7]=(i*l-c*t)*v,e[8]=(a*t-i*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Zf.makeScale(e,t)),this}rotate(e){return this.premultiply(Zf.makeRotation(-e)),this}translate(e,t){return this.premultiply(Zf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Zf=new wt;function ju(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function eo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Hm(){let n=eo("canvas");return n.style.display="block",n}var Lp={};function Vo(n){n in Lp||(Lp[n]=!0,console.warn(n))}function Gm(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function Wm(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Xm(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Dp=new wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Up=new wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function U1(){let n={enabled:!0,workingColorSpace:ir,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Xt&&(s.r=cs(s.r),s.g=cs(s.g),s.b=cs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Xt&&(s.r=$r(s.r),s.g=$r(s.g),s.b=$r(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Fi?ja:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ir]:{primaries:e,whitePoint:i,transfer:ja,toXYZ:Dp,fromXYZ:Up,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:xn},outputColorSpaceConfig:{drawingBufferColorSpace:xn}},[xn]:{primaries:e,whitePoint:i,transfer:Xt,toXYZ:Dp,fromXYZ:Up,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:xn}}}),n}var Ut=U1();function cs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function $r(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ur,ac=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ur===void 0&&(Ur=eo("canvas")),Ur.width=e.width,Ur.height=e.height;let s=Ur.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Ur}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=eo("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=cs(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(cs(t[i]/255)*255):t[i]=cs(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},F1=0,Jr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:F1++}),this.uuid=dr(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Jf(s[a].image)):r.push(Jf(s[a]))}else r=Jf(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Jf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ac.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var k1=0,Vn=class n extends fs{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Cs,s=Cs,r=zn,a=yi,o=Jn,l=Di,c=n.DEFAULT_ANISOTROPY,h=Fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:k1++}),this.uuid=dr(),this.name="",this.source=new Jr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Pe(0,0),this.repeat=new Pe(1,1),this.center=new Pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new wt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isTextureArray=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isTextureArray=e.isTextureArray,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ou)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Rs:e.x=e.x-Math.floor(e.x);break;case Cs:e.x=e.x<0?0:1;break;case sc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Rs:e.y=e.y-Math.floor(e.y);break;case Cs:e.y=e.y<0?0:1;break;case sc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Vn.DEFAULT_IMAGE=null;Vn.DEFAULT_MAPPING=Ou;Vn.DEFAULT_ANISOTROPY=1;var rn=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],m=l[9],v=l[2],g=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+v)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,_=(d+1)/2,E=(p+1)/2,S=(h+u)/4,w=(f+v)/4,A=(m+g)/4;return M>_&&M>E?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=S/i,r=w/i):_>E?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=S/s,r=A/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=w/r,s=A/r),this.set(i,s,r,t),this}let b=Math.sqrt((g-m)*(g-m)+(f-v)*(f-v)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(g-m)/b,this.y=(f-v)/b,this.z=(u-h)/b,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this.z=Ct(this.z,e.z,t.z),this.w=Ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this.z=Ct(this.z,e,t),this.w=Ct(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},oc=class extends fs{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth?i.depth:1,this.scissor=new rn(0,0,e,t),this.scissorTest=!1,this.viewport=new rn(0,0,e,t);let s={width:e,height:t,depth:this.depth};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:zn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,multiview:!1},i);let r=new Vn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Jr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rn=class extends oc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},to=class extends Vn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Kn,this.minFilter=Kn,this.wrapR=Cs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var lc=class extends Vn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Kn,this.minFilter=Kn,this.wrapR=Cs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var us=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3],u=r[a+0],d=r[a+1],m=r[a+2],v=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f;return}if(o===1){e[t+0]=u,e[t+1]=d,e[t+2]=m,e[t+3]=v;return}if(f!==v||l!==u||c!==d||h!==m){let g=1-o,p=l*u+c*d+h*m+f*v,b=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let E=Math.sqrt(M),S=Math.atan2(E,p*b);g=Math.sin(g*S)/E,o=Math.sin(o*S)/E}let _=o*b;if(l=l*g+u*_,c=c*g+d*_,h=h*g+m*_,f=f*g+v*_,g===1-o){let E=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=E,c*=E,h*=E,f*=E}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],f=r[a],u=r[a+1],d=r[a+2],m=r[a+3];return e[t]=o*m+h*f+l*d-c*u,e[t+1]=l*m+h*u+c*f-o*d,e[t+2]=c*m+h*d+o*u-l*f,e[t+3]=h*m-o*f-l*u-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),f=o(r/2),u=l(i/2),d=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f-u*d*m;break;case"YXZ":this._x=u*h*f+c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f+u*d*m;break;case"ZXY":this._x=u*h*f-c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f-u*d*m;break;case"ZYX":this._x=u*h*f-c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f+u*d*m;break;case"YZX":this._x=u*h*f+c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f-u*d*m;break;case"XZY":this._x=u*h*f-c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f+u*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],f=t[10],u=i+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(i>o&&i>f){let d=2*Math.sqrt(1+i-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-i-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-i-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ct(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let d=1-t;return this._w=d*a+t*this._w,this._x=d*i+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),f=Math.sin((1-t)*h)/c,u=Math.sin(t*h)/c;return this._w=a*f+this._w*u,this._x=i*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Fp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Fp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*t-r*s),f=2*(r*i-a*t);return this.x=t+l*c+a*f-o*h,this.y=i+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this.z=Ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this.z=Ct(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return jf.copy(this).projectOnVector(e),this.sub(jf)}reflect(e){return this.sub(jf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ct(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},jf=new N,Fp=new us,Yi=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ai.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ai.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ai.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ai):Ai.fromBufferAttribute(r,a),Ai.applyMatrix4(e.matrixWorld),this.expandByPoint(Ai);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Rl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Rl.copy(i.boundingBox)),Rl.applyMatrix4(e.matrixWorld),this.union(Rl)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ai),Ai.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Oa),Pl.subVectors(this.max,Oa),Fr.subVectors(e.a,Oa),kr.subVectors(e.b,Oa),Nr.subVectors(e.c,Oa),Ms.subVectors(kr,Fr),bs.subVectors(Nr,kr),Zs.subVectors(Fr,Nr);let t=[0,-Ms.z,Ms.y,0,-bs.z,bs.y,0,-Zs.z,Zs.y,Ms.z,0,-Ms.x,bs.z,0,-bs.x,Zs.z,0,-Zs.x,-Ms.y,Ms.x,0,-bs.y,bs.x,0,-Zs.y,Zs.x,0];return!Qf(t,Fr,kr,Nr,Pl)||(t=[1,0,0,0,1,0,0,0,1],!Qf(t,Fr,kr,Nr,Pl))?!1:(Il.crossVectors(Ms,bs),t=[Il.x,Il.y,Il.z],Qf(t,Fr,kr,Nr,Pl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ai).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ai).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ss[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ss[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ss[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ss[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ss[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ss[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ss[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ss[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ss),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ss=[new N,new N,new N,new N,new N,new N,new N,new N],Ai=new N,Rl=new Yi,Fr=new N,kr=new N,Nr=new N,Ms=new N,bs=new N,Zs=new N,Oa=new N,Pl=new N,Il=new N,Js=new N;function Qf(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Js.fromArray(n,r);let o=s.x*Math.abs(Js.x)+s.y*Math.abs(Js.y)+s.z*Math.abs(Js.z),l=e.dot(Js),c=t.dot(Js),h=i.dot(Js);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var N1=new Yi,za=new N,eu=new N,$i=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):N1.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;za.subVectors(e,this.center);let t=za.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(za,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(eu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(za.copy(e.center).add(eu)),this.expandByPoint(za.copy(e.center).sub(eu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},rs=new N,tu=new N,Ll=new N,Ss=new N,nu=new N,Dl=new N,iu=new N,sr=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,rs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=rs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(rs.copy(this.origin).addScaledVector(this.direction,t),rs.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){tu.copy(e).add(t).multiplyScalar(.5),Ll.copy(t).sub(e).normalize(),Ss.copy(this.origin).sub(tu);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Ll),o=Ss.dot(this.direction),l=-Ss.dot(Ll),c=Ss.lengthSq(),h=Math.abs(1-a*a),f,u,d,m;if(h>0)if(f=a*l-o,u=a*o-l,m=r*h,f>=0)if(u>=-m)if(u<=m){let v=1/h;f*=v,u*=v,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u<=-m?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=m?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(tu).addScaledVector(Ll,u),d}intersectSphere(e,t){rs.subVectors(e.center,this.origin);let i=rs.dot(this.direction),s=rs.dot(rs)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(o=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,rs)!==null}intersectTriangle(e,t,i,s,r){nu.subVectors(t,e),Dl.subVectors(i,e),iu.crossVectors(nu,Dl);let a=this.direction.dot(iu),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ss.subVectors(this.origin,e);let l=o*this.direction.dot(Dl.crossVectors(Ss,Dl));if(l<0)return null;let c=o*this.direction.dot(nu.cross(Ss));if(c<0||l+c>a)return null;let h=-o*Ss.dot(iu);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Kt=class n{constructor(e,t,i,s,r,a,o,l,c,h,f,u,d,m,v,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,h,f,u,d,m,v,g)}set(e,t,i,s,r,a,o,l,c,h,f,u,d,m,v,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=u,p[3]=d,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Br.setFromMatrixColumn(e,0).length(),r=1/Br.setFromMatrixColumn(e,1).length(),a=1/Br.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=a*h,d=a*f,m=o*h,v=o*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=d+m*c,t[5]=u-v*c,t[9]=-o*l,t[2]=v-u*c,t[6]=m+d*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,d=l*f,m=c*h,v=c*f;t[0]=u+v*o,t[4]=m*o-d,t[8]=a*c,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=d*o-m,t[6]=v+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,d=l*f,m=c*h,v=c*f;t[0]=u-v*o,t[4]=-a*f,t[8]=m+d*o,t[1]=d+m*o,t[5]=a*h,t[9]=v-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,d=a*f,m=o*h,v=o*f;t[0]=l*h,t[4]=m*c-d,t[8]=u*c+v,t[1]=l*f,t[5]=v*c+u,t[9]=d*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,d=a*c,m=o*l,v=o*c;t[0]=l*h,t[4]=v-u*f,t[8]=m*f+d,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*f+m,t[10]=u-v*f}else if(e.order==="XZY"){let u=a*l,d=a*c,m=o*l,v=o*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=u*f+v,t[5]=a*h,t[9]=d*f-m,t[2]=m*f-d,t[6]=o*h,t[10]=v*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(B1,e,O1)}lookAt(e,t,i){let s=this.elements;return ni.subVectors(e,t),ni.lengthSq()===0&&(ni.z=1),ni.normalize(),ws.crossVectors(i,ni),ws.lengthSq()===0&&(Math.abs(i.z)===1?ni.x+=1e-4:ni.z+=1e-4,ni.normalize(),ws.crossVectors(i,ni)),ws.normalize(),Ul.crossVectors(ni,ws),s[0]=ws.x,s[4]=Ul.x,s[8]=ni.x,s[1]=ws.y,s[5]=Ul.y,s[9]=ni.y,s[2]=ws.z,s[6]=Ul.z,s[10]=ni.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],f=i[5],u=i[9],d=i[13],m=i[2],v=i[6],g=i[10],p=i[14],b=i[3],M=i[7],_=i[11],E=i[15],S=s[0],w=s[4],A=s[8],y=s[12],x=s[1],P=s[5],F=s[9],k=s[13],z=s[2],Z=s[6],ee=s[10],he=s[14],H=s[3],ue=s[7],be=s[11],Ce=s[15];return r[0]=a*S+o*x+l*z+c*H,r[4]=a*w+o*P+l*Z+c*ue,r[8]=a*A+o*F+l*ee+c*be,r[12]=a*y+o*k+l*he+c*Ce,r[1]=h*S+f*x+u*z+d*H,r[5]=h*w+f*P+u*Z+d*ue,r[9]=h*A+f*F+u*ee+d*be,r[13]=h*y+f*k+u*he+d*Ce,r[2]=m*S+v*x+g*z+p*H,r[6]=m*w+v*P+g*Z+p*ue,r[10]=m*A+v*F+g*ee+p*be,r[14]=m*y+v*k+g*he+p*Ce,r[3]=b*S+M*x+_*z+E*H,r[7]=b*w+M*P+_*Z+E*ue,r[11]=b*A+M*F+_*ee+E*be,r[15]=b*y+M*k+_*he+E*Ce,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],f=e[6],u=e[10],d=e[14],m=e[3],v=e[7],g=e[11],p=e[15];return m*(+r*l*f-s*c*f-r*o*u+i*c*u+s*o*d-i*l*d)+v*(+t*l*d-t*c*u+r*a*u-s*a*d+s*c*h-r*l*h)+g*(+t*c*f-t*o*d-r*a*f+i*a*d+r*o*h-i*c*h)+p*(-s*o*h-t*l*f+t*o*u+s*a*f-i*a*u+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=e[9],u=e[10],d=e[11],m=e[12],v=e[13],g=e[14],p=e[15],b=f*g*c-v*u*c+v*l*d-o*g*d-f*l*p+o*u*p,M=m*u*c-h*g*c-m*l*d+a*g*d+h*l*p-a*u*p,_=h*v*c-m*f*c+m*o*d-a*v*d-h*o*p+a*f*p,E=m*f*l-h*v*l-m*o*u+a*v*u+h*o*g-a*f*g,S=t*b+i*M+s*_+r*E;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/S;return e[0]=b*w,e[1]=(v*u*r-f*g*r-v*s*d+i*g*d+f*s*p-i*u*p)*w,e[2]=(o*g*r-v*l*r+v*s*c-i*g*c-o*s*p+i*l*p)*w,e[3]=(f*l*r-o*u*r-f*s*c+i*u*c+o*s*d-i*l*d)*w,e[4]=M*w,e[5]=(h*g*r-m*u*r+m*s*d-t*g*d-h*s*p+t*u*p)*w,e[6]=(m*l*r-a*g*r-m*s*c+t*g*c+a*s*p-t*l*p)*w,e[7]=(a*u*r-h*l*r+h*s*c-t*u*c-a*s*d+t*l*d)*w,e[8]=_*w,e[9]=(m*f*r-h*v*r-m*i*d+t*v*d+h*i*p-t*f*p)*w,e[10]=(a*v*r-m*o*r+m*i*c-t*v*c-a*i*p+t*o*p)*w,e[11]=(h*o*r-a*f*r-h*i*c+t*f*c+a*i*d-t*o*d)*w,e[12]=E*w,e[13]=(h*v*s-m*f*s+m*i*u-t*v*u-h*i*g+t*f*g)*w,e[14]=(m*o*s-a*v*s-m*i*l+t*v*l+a*i*g-t*o*g)*w,e[15]=(a*f*s-h*o*s+h*i*l-t*f*l-a*i*u+t*o*u)*w,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,f=o+o,u=r*c,d=r*h,m=r*f,v=a*h,g=a*f,p=o*f,b=l*c,M=l*h,_=l*f,E=i.x,S=i.y,w=i.z;return s[0]=(1-(v+p))*E,s[1]=(d+_)*E,s[2]=(m-M)*E,s[3]=0,s[4]=(d-_)*S,s[5]=(1-(u+p))*S,s[6]=(g+b)*S,s[7]=0,s[8]=(m+M)*w,s[9]=(g-b)*w,s[10]=(1-(u+v))*w,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Br.set(s[0],s[1],s[2]).length(),a=Br.set(s[4],s[5],s[6]).length(),o=Br.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Ei.copy(this);let c=1/r,h=1/a,f=1/o;return Ei.elements[0]*=c,Ei.elements[1]*=c,Ei.elements[2]*=c,Ei.elements[4]*=h,Ei.elements[5]*=h,Ei.elements[6]*=h,Ei.elements[8]*=f,Ei.elements[9]*=f,Ei.elements[10]*=f,t.setFromRotationMatrix(Ei),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=Xi){let l=this.elements,c=2*r/(t-e),h=2*r/(i-s),f=(t+e)/(t-e),u=(i+s)/(i-s),d,m;if(o===Xi)d=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===Qa)d=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Xi){let l=this.elements,c=1/(t-e),h=1/(i-s),f=1/(a-r),u=(t+e)*c,d=(i+s)*h,m,v;if(o===Xi)m=(a+r)*f,v=-2*f;else if(o===Qa)m=r*f,v=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=v,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Br=new N,Ei=new Kt,B1=new N(0,0,0),O1=new N(1,1,1),ws=new N,Ul=new N,ni=new N,kp=new Kt,Np=new us,si=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ct(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ct(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ct(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ct(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return kp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(kp,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Np.setFromEuler(this),this.setFromQuaternion(Np,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};si.DEFAULT_ORDER="XYZ";var jr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},z1=0,Bp=new N,Or=new us,as=new Kt,Fl=new N,Va=new N,V1=new N,H1=new us,Op=new N(1,0,0),zp=new N(0,1,0),Vp=new N(0,0,1),Hp={type:"added"},G1={type:"removed"},zr={type:"childadded",child:null},su={type:"childremoved",child:null},vn=class n extends fs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:z1++}),this.uuid=dr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new N,t=new si,i=new us,s=new N(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Kt},normalMatrix:{value:new wt}}),this.matrix=new Kt,this.matrixWorld=new Kt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new jr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Or.setFromAxisAngle(e,t),this.quaternion.multiply(Or),this}rotateOnWorldAxis(e,t){return Or.setFromAxisAngle(e,t),this.quaternion.premultiply(Or),this}rotateX(e){return this.rotateOnAxis(Op,e)}rotateY(e){return this.rotateOnAxis(zp,e)}rotateZ(e){return this.rotateOnAxis(Vp,e)}translateOnAxis(e,t){return Bp.copy(e).applyQuaternion(this.quaternion),this.position.add(Bp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Op,e)}translateY(e){return this.translateOnAxis(zp,e)}translateZ(e){return this.translateOnAxis(Vp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(as.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Fl.copy(e):Fl.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Va.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?as.lookAt(Va,Fl,this.up):as.lookAt(Fl,Va,this.up),this.quaternion.setFromRotationMatrix(as),s&&(as.extractRotation(s.matrixWorld),Or.setFromRotationMatrix(as),this.quaternion.premultiply(Or.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Hp),zr.child=e,this.dispatchEvent(zr),zr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(G1),su.child=e,this.dispatchEvent(su),su.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),as.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),as.multiply(e.parent.matrixWorld)),e.applyMatrix4(as),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Hp),zr.child=e,this.dispatchEvent(zr),zr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Va,e,V1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Va,H1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?{min:o.boundingBox.min.toArray(),max:o.boundingBox.max.toArray()}:void 0,boundingSphere:o.boundingSphere?{radius:o.boundingSphere.radius,center:o.boundingSphere.center.toArray()}:void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:this.boundingSphere.center.toArray(),radius:this.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:this.boundingBox.min.toArray(),max:this.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),f=a(e.shapes),u=a(e.skeletons),d=a(e.animations),m=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};vn.DEFAULT_UP=new N(0,1,0);vn.DEFAULT_MATRIX_AUTO_UPDATE=!0;vn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ci=new N,os=new N,ru=new N,ls=new N,Vr=new N,Hr=new N,Gp=new N,au=new N,ou=new N,lu=new N,cu=new rn,hu=new rn,fu=new rn,Es=class n{constructor(e=new N,t=new N,i=new N){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Ci.subVectors(e,t),s.cross(Ci);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Ci.subVectors(s,t),os.subVectors(i,t),ru.subVectors(e,t);let a=Ci.dot(Ci),o=Ci.dot(os),l=Ci.dot(ru),c=os.dot(os),h=os.dot(ru),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-o*h)*u,m=(a*h-o*l)*u;return r.set(1-d-m,m,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,ls)===null?!1:ls.x>=0&&ls.y>=0&&ls.x+ls.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,ls)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ls.x),l.addScaledVector(a,ls.y),l.addScaledVector(o,ls.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return cu.setScalar(0),hu.setScalar(0),fu.setScalar(0),cu.fromBufferAttribute(e,t),hu.fromBufferAttribute(e,i),fu.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(cu,r.x),a.addScaledVector(hu,r.y),a.addScaledVector(fu,r.z),a}static isFrontFacing(e,t,i,s){return Ci.subVectors(i,t),os.subVectors(e,t),Ci.cross(os).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ci.subVectors(this.c,this.b),os.subVectors(this.a,this.b),Ci.cross(os).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Vr.subVectors(s,i),Hr.subVectors(r,i),au.subVectors(e,i);let l=Vr.dot(au),c=Hr.dot(au);if(l<=0&&c<=0)return t.copy(i);ou.subVectors(e,s);let h=Vr.dot(ou),f=Hr.dot(ou);if(h>=0&&f<=h)return t.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(i).addScaledVector(Vr,a);lu.subVectors(e,r);let d=Vr.dot(lu),m=Hr.dot(lu);if(m>=0&&d<=m)return t.copy(r);let v=d*c-l*m;if(v<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(i).addScaledVector(Hr,o);let g=h*m-d*f;if(g<=0&&f-h>=0&&d-m>=0)return Gp.subVectors(r,s),o=(f-h)/(f-h+(d-m)),t.copy(s).addScaledVector(Gp,o);let p=1/(g+v+u);return a=v*p,o=u*p,t.copy(i).addScaledVector(Vr,a).addScaledVector(Hr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},qm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ts={h:0,s:0,l:0},kl={h:0,s:0,l:0};function uu(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var ot=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=xn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ut.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=Ut.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ut.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=Ut.workingColorSpace){if(e=Ju(e,1),t=Ct(t,0,1),i=Ct(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=uu(a,r,e+1/3),this.g=uu(a,r,e),this.b=uu(a,r,e-1/3)}return Ut.toWorkingColorSpace(this,s),this}setStyle(e,t=xn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=xn){let i=qm[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=cs(e.r),this.g=cs(e.g),this.b=cs(e.b),this}copyLinearToSRGB(e){return this.r=$r(e.r),this.g=$r(e.g),this.b=$r(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=xn){return Ut.fromWorkingColorSpace(Fn.copy(this),e),Math.round(Ct(Fn.r*255,0,255))*65536+Math.round(Ct(Fn.g*255,0,255))*256+Math.round(Ct(Fn.b*255,0,255))}getHexString(e=xn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ut.workingColorSpace){Ut.fromWorkingColorSpace(Fn.copy(this),t);let i=Fn.r,s=Fn.g,r=Fn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ut.workingColorSpace){return Ut.fromWorkingColorSpace(Fn.copy(this),t),e.r=Fn.r,e.g=Fn.g,e.b=Fn.b,e}getStyle(e=xn){Ut.fromWorkingColorSpace(Fn.copy(this),e);let t=Fn.r,i=Fn.g,s=Fn.b;return e!==xn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Ts),this.setHSL(Ts.h+e,Ts.s+t,Ts.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ts),e.getHSL(kl);let i=$a(Ts.h,kl.h,t),s=$a(Ts.s,kl.s,t),r=$a(Ts.l,kl.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Fn=new ot;ot.NAMES=qm;var W1=0,Ki=class extends fs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:W1++}),this.uuid=dr(),this.name="",this.type="Material",this.blending=tr,this.side=hs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nc,this.blendDst=ic,this.blendEquation=Ri,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ot(0,0,0),this.blendAlpha=0,this.depthFunc=nr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=er,this.stencilZFail=er,this.stencilZPass=er,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==tr&&(i.blending=this.blending),this.side!==hs&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==nc&&(i.blendSrc=this.blendSrc),this.blendDst!==ic&&(i.blendDst=this.blendDst),this.blendEquation!==Ri&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==nr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==wu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==er&&(i.stencilFail=this.stencilFail),this.stencilZFail!==er&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==er&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Zt=class extends Ki{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new si,this.combine=Bu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var bn=new N,Nl=new Pe,X1=0,Nn=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:X1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Tu,this.updateRanges=[],this.gpuType=Ui,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Nl.fromBufferAttribute(this,t),Nl.applyMatrix3(e),this.setXY(t,Nl.x,Nl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)bn.fromBufferAttribute(this,t),bn.applyMatrix3(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)bn.fromBufferAttribute(this,t),bn.applyMatrix4(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)bn.fromBufferAttribute(this,t),bn.applyNormalMatrix(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)bn.fromBufferAttribute(this,t),bn.transformDirection(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Yr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=On(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Yr(t,this.array)),t}setX(e,t){return this.normalized&&(t=On(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Yr(t,this.array)),t}setY(e,t){return this.normalized&&(t=On(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Yr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=On(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Yr(t,this.array)),t}setW(e,t){return this.normalized&&(t=On(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=On(t,this.array),i=On(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=On(t,this.array),i=On(i,this.array),s=On(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=On(t,this.array),i=On(i,this.array),s=On(s,this.array),r=On(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Tu&&(e.usage=this.usage),e}};var no=class extends Nn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var io=class extends Nn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var bt=class extends Nn{constructor(e,t,i){super(new Float32Array(e),t,i)}},q1=0,xi=new Kt,du=new vn,Gr=new N,ii=new Yi,Ha=new Yi,Cn=new N,$t=class n extends fs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:q1++}),this.uuid=dr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ju(e)?io:no)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new wt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return xi.makeRotationFromQuaternion(e),this.applyMatrix4(xi),this}rotateX(e){return xi.makeRotationX(e),this.applyMatrix4(xi),this}rotateY(e){return xi.makeRotationY(e),this.applyMatrix4(xi),this}rotateZ(e){return xi.makeRotationZ(e),this.applyMatrix4(xi),this}translate(e,t,i){return xi.makeTranslation(e,t,i),this.applyMatrix4(xi),this}scale(e,t,i){return xi.makeScale(e,t,i),this.applyMatrix4(xi),this}lookAt(e){return du.lookAt(e),du.updateMatrix(),this.applyMatrix4(du.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gr).negate(),this.translate(Gr.x,Gr.y,Gr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new bt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];ii.setFromBufferAttribute(r),this.morphTargetsRelative?(Cn.addVectors(this.boundingBox.min,ii.min),this.boundingBox.expandByPoint(Cn),Cn.addVectors(this.boundingBox.max,ii.max),this.boundingBox.expandByPoint(Cn)):(this.boundingBox.expandByPoint(ii.min),this.boundingBox.expandByPoint(ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $i);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let i=this.boundingSphere.center;if(ii.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ha.setFromBufferAttribute(o),this.morphTargetsRelative?(Cn.addVectors(ii.min,Ha.min),ii.expandByPoint(Cn),Cn.addVectors(ii.max,Ha.max),ii.expandByPoint(Cn)):(ii.expandByPoint(Ha.min),ii.expandByPoint(Ha.max))}ii.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Cn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Cn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Cn.fromBufferAttribute(o,c),l&&(Gr.fromBufferAttribute(e,c),Cn.add(Gr)),s=Math.max(s,i.distanceToSquared(Cn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Nn(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let A=0;A<i.count;A++)o[A]=new N,l[A]=new N;let c=new N,h=new N,f=new N,u=new Pe,d=new Pe,m=new Pe,v=new N,g=new N;function p(A,y,x){c.fromBufferAttribute(i,A),h.fromBufferAttribute(i,y),f.fromBufferAttribute(i,x),u.fromBufferAttribute(r,A),d.fromBufferAttribute(r,y),m.fromBufferAttribute(r,x),h.sub(c),f.sub(c),d.sub(u),m.sub(u);let P=1/(d.x*m.y-m.x*d.y);isFinite(P)&&(v.copy(h).multiplyScalar(m.y).addScaledVector(f,-d.y).multiplyScalar(P),g.copy(f).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(P),o[A].add(v),o[y].add(v),o[x].add(v),l[A].add(g),l[y].add(g),l[x].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let A=0,y=b.length;A<y;++A){let x=b[A],P=x.start,F=x.count;for(let k=P,z=P+F;k<z;k+=3)p(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let M=new N,_=new N,E=new N,S=new N;function w(A){E.fromBufferAttribute(s,A),S.copy(E);let y=o[A];M.copy(y),M.sub(E.multiplyScalar(E.dot(y))).normalize(),_.crossVectors(S,y);let P=_.dot(l[A])<0?-1:1;a.setXYZW(A,M.x,M.y,M.z,P)}for(let A=0,y=b.length;A<y;++A){let x=b[A],P=x.start,F=x.count;for(let k=P,z=P+F;k<z;k+=3)w(e.getX(k+0)),w(e.getX(k+1)),w(e.getX(k+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Nn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let s=new N,r=new N,a=new N,o=new N,l=new N,c=new N,h=new N,f=new N;if(e)for(let u=0,d=e.count;u<d;u+=3){let m=e.getX(u+0),v=e.getX(u+1),g=e.getX(u+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,g),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,d=t.count;u<d;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Cn.fromBufferAttribute(e,t),Cn.normalize(),e.setXYZ(t,Cn.x,Cn.y,Cn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),d=0,m=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*h;for(let p=0;p<h;p++)u[m++]=c[d++]}return new Nn(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=e(u,i);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wp=new Kt,js=new sr,Bl=new $i,Xp=new N,Ol=new N,zl=new N,Vl=new N,pu=new N,Hl=new N,qp=new N,Gl=new N,qt=class extends vn{constructor(e=new $t,t=new Zt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Hl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],f=r[l];h!==0&&(pu.fromBufferAttribute(f,e),a?Hl.addScaledVector(pu,h):Hl.addScaledVector(pu.sub(t),h))}t.add(Hl)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Bl.copy(i.boundingSphere),Bl.applyMatrix4(r),js.copy(e.ray).recast(e.near),!(Bl.containsPoint(js.origin)===!1&&(js.intersectSphere(Bl,Xp)===null||js.origin.distanceToSquared(Xp)>(e.far-e.near)**2))&&(Wp.copy(r).invert(),js.copy(e.ray).applyMatrix4(Wp),!(i.boundingBox!==null&&js.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,js)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,v=u.length;m<v;m++){let g=u[m],p=a[g.materialIndex],b=Math.max(g.start,d.start),M=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let _=b,E=M;_<E;_+=3){let S=o.getX(_),w=o.getX(_+1),A=o.getX(_+2);s=Wl(this,p,e,i,c,h,f,S,w,A),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){let b=o.getX(g),M=o.getX(g+1),_=o.getX(g+2);s=Wl(this,a,e,i,c,h,f,b,M,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,v=u.length;m<v;m++){let g=u[m],p=a[g.materialIndex],b=Math.max(g.start,d.start),M=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let _=b,E=M;_<E;_+=3){let S=_,w=_+1,A=_+2;s=Wl(this,p,e,i,c,h,f,S,w,A),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){let b=g,M=g+1,_=g+2;s=Wl(this,a,e,i,c,h,f,b,M,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Y1(n,e,t,i,s,r,a,o){let l;if(e.side===Hn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===hs,o),l===null)return null;Gl.copy(o),Gl.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Gl);return c<t.near||c>t.far?null:{distance:c,point:Gl.clone(),object:n}}function Wl(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,Ol),n.getVertexPosition(l,zl),n.getVertexPosition(c,Vl);let h=Y1(n,e,t,i,Ol,zl,Vl,qp);if(h){let f=new N;Es.getBarycoord(qp,Ol,zl,Vl,f),s&&(h.uv=Es.getInterpolatedAttribute(s,o,l,c,f,new Pe)),r&&(h.uv1=Es.getInterpolatedAttribute(r,o,l,c,f,new Pe)),a&&(h.normal=Es.getInterpolatedAttribute(a,o,l,c,f,new N),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new N,materialIndex:0};Es.getNormal(Ol,zl,Vl,u.normal),h.face=u,h.barycoord=f}return h}var Zi=class n extends $t{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,d=0;m("z","y","x",-1,-1,i,t,e,a,r,0),m("z","y","x",1,-1,i,t,-e,a,r,1),m("x","z","y",1,1,e,i,t,s,a,2),m("x","z","y",1,-1,e,i,-t,s,a,3),m("x","y","z",1,-1,e,t,i,s,r,4),m("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new bt(c,3)),this.setAttribute("normal",new bt(h,3)),this.setAttribute("uv",new bt(f,2));function m(v,g,p,b,M,_,E,S,w,A,y){let x=_/w,P=E/A,F=_/2,k=E/2,z=S/2,Z=w+1,ee=A+1,he=0,H=0,ue=new N;for(let be=0;be<ee;be++){let Ce=be*P-k;for(let Be=0;Be<Z;Be++){let Oe=Be*x-F;ue[v]=Oe*b,ue[g]=Ce*M,ue[p]=z,c.push(ue.x,ue.y,ue.z),ue[v]=0,ue[g]=0,ue[p]=S>0?1:-1,h.push(ue.x,ue.y,ue.z),f.push(Be/w),f.push(1-be/A),he+=1}}for(let be=0;be<A;be++)for(let Ce=0;Ce<w;Ce++){let Be=u+Ce+Z*be,Oe=u+Ce+Z*(be+1),L=u+(Ce+1)+Z*(be+1),J=u+(Ce+1)+Z*be;l.push(Be,Oe,J),l.push(Oe,L,J),H+=6}o.addGroup(d,H,y),d+=H,u+=he}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function pr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Bn(n){let e={};for(let t=0;t<n.length;t++){let i=pr(n[t]);for(let s in i)e[s]=i[s]}return e}function $1(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Qu(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ut.workingColorSpace}var ms={clone:pr,merge:Bn},K1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Z1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ft=class extends Ki{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=K1,this.fragmentShader=Z1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=pr(e.uniforms),this.uniformsGroups=$1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},so=class extends vn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Kt,this.projectionMatrix=new Kt,this.projectionMatrixInverse=new Kt,this.coordinateSystem=Xi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},As=new N,Yp=new Pe,$p=new Pe,kn=class extends so{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Zr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ya*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Zr*2*Math.atan(Math.tan(Ya*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){As.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(As.x,As.y).multiplyScalar(-e/As.z),As.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(As.x,As.y).multiplyScalar(-e/As.z)}getViewSize(e,t){return this.getViewBounds(e,Yp,$p),t.subVectors($p,Yp)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ya*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Wr=-90,Xr=1,cc=class extends vn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new kn(Wr,Xr,e,t);s.layers=this.layers,this.add(s);let r=new kn(Wr,Xr,e,t);r.layers=this.layers,this.add(r);let a=new kn(Wr,Xr,e,t);a.layers=this.layers,this.add(a);let o=new kn(Wr,Xr,e,t);o.layers=this.layers,this.add(o);let l=new kn(Wr,Xr,e,t);l.layers=this.layers,this.add(l);let c=new kn(Wr,Xr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Xi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Qa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(f,u,d),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},ro=class extends Vn{constructor(e=[],t=fr,i,s,r,a,o,l,c,h){super(e,t,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},hc=class extends Rn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new ro(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:zn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Zi(5,5,5),r=new Ft({name:"CubemapFromEquirect",uniforms:pr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Hn,blending:Ii});r.uniforms.tEquirect.value=t;let a=new qt(s,r),o=t.minFilter;return t.minFilter===yi&&(t.minFilter=zn),new cc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},Ht=class extends vn{constructor(){super(),this.isGroup=!0,this.type="Group"}},J1={type:"move"},Qr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ht,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ht,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ht,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let g=t.getJointPose(v,i),p=this._getHandJoint(c,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,m=.005;c.inputState.pinching&&u>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(J1)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ht;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var rr=class extends vn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new si,this.environmentIntensity=1,this.environmentRotation=new si,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var ea=class extends Vn{constructor(e=null,t=1,i=1,s,r,a,o,l,c=Kn,h=Kn,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ao=class extends Nn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},qr=new Kt,Kp=new Kt,Xl=[],Zp=new Yi,j1=new Kt,Ga=new qt,Wa=new $i,ar=class extends qt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ao(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,j1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Yi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,qr),Zp.copy(e.boundingBox).applyMatrix4(qr),this.boundingBox.union(Zp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new $i),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,qr),Wa.copy(e.boundingSphere).applyMatrix4(qr),this.boundingSphere.union(Wa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Ga.geometry=this.geometry,Ga.material=this.material,Ga.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wa.copy(this.boundingSphere),Wa.applyMatrix4(i),e.ray.intersectsSphere(Wa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,qr),Kp.multiplyMatrices(i,qr),Ga.matrixWorld=Kp,Ga.raycast(e,Xl);for(let a=0,o=Xl.length;a<o;a++){let l=Xl[a];l.instanceId=r,l.object=this,t.push(l)}Xl.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ao(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ea(new Float32Array(s*this.count),s,this.count,eh,Ui));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},mu=new N,Q1=new N,ex=new wt,Wi=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=mu.subVectors(i,t).cross(Q1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(mu),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||ex.getNormalMatrix(e),s=this.coplanarPoint(mu).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Qs=new $i,ql=new N,ta=class{constructor(e=new Wi,t=new Wi,i=new Wi,s=new Wi,r=new Wi,a=new Wi){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Xi){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],f=s[6],u=s[7],d=s[8],m=s[9],v=s[10],g=s[11],p=s[12],b=s[13],M=s[14],_=s[15];if(i[0].setComponents(l-r,u-c,g-d,_-p).normalize(),i[1].setComponents(l+r,u+c,g+d,_+p).normalize(),i[2].setComponents(l+a,u+h,g+m,_+b).normalize(),i[3].setComponents(l-a,u-h,g-m,_-b).normalize(),i[4].setComponents(l-o,u-f,g-v,_-M).normalize(),t===Xi)i[5].setComponents(l+o,u+f,g+v,_+M).normalize();else if(t===Qa)i[5].setComponents(o,f,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Qs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Qs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Qs)}intersectsSprite(e){return Qs.center.set(0,0,0),Qs.radius=.7071067811865476,Qs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Qs)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(ql.x=s.normal.x>0?e.max.x:e.min.x,ql.y=s.normal.y>0?e.max.y:e.min.y,ql.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ql)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ps=class extends Ki{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ot(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},fc=new N,uc=new N,Jp=new Kt,Xa=new sr,Yl=new $i,gu=new N,jp=new N,na=class extends vn{constructor(e=new $t,t=new Ps){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)fc.fromBufferAttribute(t,s-1),uc.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=fc.distanceTo(uc);e.setAttribute("lineDistance",new bt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Yl.copy(i.boundingSphere),Yl.applyMatrix4(s),Yl.radius+=r,e.ray.intersectsSphere(Yl)===!1)return;Jp.copy(s).invert(),Xa.copy(e.ray).applyMatrix4(Jp);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){let d=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let v=d,g=m-1;v<g;v+=c){let p=h.getX(v),b=h.getX(v+1),M=$l(this,e,Xa,l,p,b,v);M&&t.push(M)}if(this.isLineLoop){let v=h.getX(m-1),g=h.getX(d),p=$l(this,e,Xa,l,v,g,m-1);p&&t.push(p)}}else{let d=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let v=d,g=m-1;v<g;v+=c){let p=$l(this,e,Xa,l,v,v+1,v);p&&t.push(p)}if(this.isLineLoop){let v=$l(this,e,Xa,l,m-1,d,m-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function $l(n,e,t,i,s,r,a){let o=n.geometry.attributes.position;if(fc.fromBufferAttribute(o,s),uc.fromBufferAttribute(o,r),t.distanceSqToSegment(fc,uc,gu,jp)>i)return;gu.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(gu);if(!(c<e.near||c>e.far))return{distance:c,point:jp.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var Qp=new N,em=new N,oo=class extends na{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Qp.fromBufferAttribute(t,s),em.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Qp.distanceTo(em);e.setAttribute("lineDistance",new bt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var dc=class extends Ki{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ot(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},tm=new Kt,Au=new sr,Kl=new $i,Zl=new N,lo=class extends vn{constructor(e=new $t,t=new dc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Kl.copy(i.boundingSphere),Kl.applyMatrix4(s),Kl.radius+=r,e.ray.intersectsSphere(Kl)===!1)return;tm.copy(s).invert(),Au.copy(e.ray).applyMatrix4(tm);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,f=i.attributes.position;if(c!==null){let u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let m=u,v=d;m<v;m++){let g=c.getX(m);Zl.fromBufferAttribute(f,g),nm(Zl,g,l,s,e,t,this)}}else{let u=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let m=u,v=d;m<v;m++)Zl.fromBufferAttribute(f,m),nm(Zl,m,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function nm(n,e,t,i,s,r,a){let o=Au.distanceSqToPoint(n);if(o<t){let l=new N;Au.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var ri=class extends Vn{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},co=class extends Vn{constructor(e,t,i=Us,s,r,a,o=Kn,l=Kn,c,h=Kr){if(h!==Kr&&h!==ca)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super(null,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Jr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}};var ds=class n extends $t{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],m=0,v=[],g=i/2,p=0;b(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new bt(f,3)),this.setAttribute("normal",new bt(u,3)),this.setAttribute("uv",new bt(d,2));function b(){let _=new N,E=new N,S=0,w=(t-e)/i;for(let A=0;A<=r;A++){let y=[],x=A/r,P=x*(t-e)+e;for(let F=0;F<=s;F++){let k=F/s,z=k*l+o,Z=Math.sin(z),ee=Math.cos(z);E.x=P*Z,E.y=-x*i+g,E.z=P*ee,f.push(E.x,E.y,E.z),_.set(Z,w,ee).normalize(),u.push(_.x,_.y,_.z),d.push(k,1-x),y.push(m++)}v.push(y)}for(let A=0;A<s;A++)for(let y=0;y<r;y++){let x=v[y][A],P=v[y+1][A],F=v[y+1][A+1],k=v[y][A+1];(e>0||y!==0)&&(h.push(x,P,k),S+=3),(t>0||y!==r-1)&&(h.push(P,F,k),S+=3)}c.addGroup(p,S,0),p+=S}function M(_){let E=m,S=new Pe,w=new N,A=0,y=_===!0?e:t,x=_===!0?1:-1;for(let F=1;F<=s;F++)f.push(0,g*x,0),u.push(0,x,0),d.push(.5,.5),m++;let P=m;for(let F=0;F<=s;F++){let z=F/s*l+o,Z=Math.cos(z),ee=Math.sin(z);w.x=y*ee,w.y=g*x,w.z=y*Z,f.push(w.x,w.y,w.z),u.push(0,x,0),S.x=Z*.5+.5,S.y=ee*.5*x+.5,d.push(S.x,S.y),m++}for(let F=0;F<s;F++){let k=E+F,z=P+F;_===!0?h.push(z,z+1,k):h.push(z+1,z,k),A+=3}c.addGroup(p,A,_===!0?1:2),p+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ho=class n extends ds{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},fo=class n extends $t{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new bt(r,3)),this.setAttribute("normal",new bt(r.slice(),3)),this.setAttribute("uv",new bt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(b){let M=new N,_=new N,E=new N;for(let S=0;S<t.length;S+=3)d(t[S+0],M),d(t[S+1],_),d(t[S+2],E),l(M,_,E,b)}function l(b,M,_,E){let S=E+1,w=[];for(let A=0;A<=S;A++){w[A]=[];let y=b.clone().lerp(_,A/S),x=M.clone().lerp(_,A/S),P=S-A;for(let F=0;F<=P;F++)F===0&&A===S?w[A][F]=y:w[A][F]=y.clone().lerp(x,F/P)}for(let A=0;A<S;A++)for(let y=0;y<2*(S-A)-1;y++){let x=Math.floor(y/2);y%2===0?(u(w[A][x+1]),u(w[A+1][x]),u(w[A][x])):(u(w[A][x+1]),u(w[A+1][x+1]),u(w[A+1][x]))}}function c(b){let M=new N;for(let _=0;_<r.length;_+=3)M.x=r[_+0],M.y=r[_+1],M.z=r[_+2],M.normalize().multiplyScalar(b),r[_+0]=M.x,r[_+1]=M.y,r[_+2]=M.z}function h(){let b=new N;for(let M=0;M<r.length;M+=3){b.x=r[M+0],b.y=r[M+1],b.z=r[M+2];let _=g(b)/2/Math.PI+.5,E=p(b)/Math.PI+.5;a.push(_,1-E)}m(),f()}function f(){for(let b=0;b<a.length;b+=6){let M=a[b+0],_=a[b+2],E=a[b+4],S=Math.max(M,_,E),w=Math.min(M,_,E);S>.9&&w<.1&&(M<.2&&(a[b+0]+=1),_<.2&&(a[b+2]+=1),E<.2&&(a[b+4]+=1))}}function u(b){r.push(b.x,b.y,b.z)}function d(b,M){let _=b*3;M.x=e[_+0],M.y=e[_+1],M.z=e[_+2]}function m(){let b=new N,M=new N,_=new N,E=new N,S=new Pe,w=new Pe,A=new Pe;for(let y=0,x=0;y<r.length;y+=9,x+=6){b.set(r[y+0],r[y+1],r[y+2]),M.set(r[y+3],r[y+4],r[y+5]),_.set(r[y+6],r[y+7],r[y+8]),S.set(a[x+0],a[x+1]),w.set(a[x+2],a[x+3]),A.set(a[x+4],a[x+5]),E.copy(b).add(M).add(_).divideScalar(3);let P=g(E);v(S,x+0,b,P),v(w,x+2,M,P),v(A,x+4,_,P)}}function v(b,M,_,E){E<0&&b.x===1&&(a[M]=b.x-1),_.x===0&&_.z===0&&(a[M]=E/2/Math.PI+.5)}function g(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var ai=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],u=i[s+1]-h,d=(a-h)/u;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Pe:new N);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new N,s=[],r=[],a=[],o=new N,l=new Kt;for(let d=0;d<=e;d++){let m=d/e;s[d]=this.getTangentAt(m,new N)}r[0]=new N,a[0]=new N;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),u<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(Ct(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,m))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Ct(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ia=class extends ai{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Pe){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},pc=class extends ia{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function ed(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+f)+(l-o)/f;u*=h,d*=h,s(a,o,u,d)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var Jl=new N,vu=new ed,xu=new ed,yu=new ed,sa=class extends ai{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new N){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Jl.subVectors(s[0],s[1]).add(s[0]),c=Jl);let f=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Jl.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Jl),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(f),d),v=Math.pow(f.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(h),d);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),vu.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,m,v,g),xu.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,m,v,g),yu.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,m,v,g)}else this.curveType==="catmullrom"&&(vu.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),xu.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),yu.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return i.set(vu.calc(l),xu.calc(l),yu.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new N().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function im(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function tx(n,e){let t=1-n;return t*t*e}function nx(n,e){return 2*(1-n)*n*e}function ix(n,e){return n*n*e}function Ka(n,e,t,i){return tx(n,e)+nx(n,t)+ix(n,i)}function sx(n,e){let t=1-n;return t*t*t*e}function rx(n,e){let t=1-n;return 3*t*t*n*e}function ax(n,e){return 3*(1-n)*n*n*e}function ox(n,e){return n*n*n*e}function Za(n,e,t,i,s){return sx(n,e)+rx(n,t)+ax(n,i)+ox(n,s)}var uo=class extends ai{constructor(e=new Pe,t=new Pe,i=new Pe,s=new Pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new Pe){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Za(e,s.x,r.x,a.x,o.x),Za(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},mc=class extends ai{constructor(e=new N,t=new N,i=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new N){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Za(e,s.x,r.x,a.x,o.x),Za(e,s.y,r.y,a.y,o.y),Za(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},po=class extends ai{constructor(e=new Pe,t=new Pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Pe){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},gc=class extends ai{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},mo=class extends ai{constructor(e=new Pe,t=new Pe,i=new Pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Pe){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Ka(e,s.x,r.x,a.x),Ka(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},go=class extends ai{constructor(e=new N,t=new N,i=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new N){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Ka(e,s.x,r.x,a.x),Ka(e,s.y,r.y,a.y),Ka(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vo=class extends ai{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Pe){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return i.set(im(o,l.x,c.x,h.x,f.x),im(o,l.y,c.y,h.y,f.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new Pe().fromArray(s))}return this}},vc=Object.freeze({__proto__:null,ArcCurve:pc,CatmullRomCurve3:sa,CubicBezierCurve:uo,CubicBezierCurve3:mc,EllipseCurve:ia,LineCurve:po,LineCurve3:gc,QuadraticBezierCurve:mo,QuadraticBezierCurve3:go,SplineCurve:vo}),xc=class extends ai{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new vc[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new vc[s.type]().fromJSON(s))}return this}},xo=class extends xc{constructor(e){super(),this.type="Path",this.currentPoint=new Pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new po(this.currentPoint.clone(),new Pe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new mo(this.currentPoint.clone(),new Pe(e,t),new Pe(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new uo(this.currentPoint.clone(),new Pe(e,t),new Pe(i,s),new Pe(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new vo(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){let c=new ia(e,t,i,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Pi=class extends xo{constructor(e){super(e),this.uuid=dr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new xo().fromJSON(s))}return this}};function lx(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=Ym(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=dx(n,e,r,t)),n.length>80*t){o=1/0,l=1/0;let h=-1/0,f=-1/0;for(let u=t;u<s;u+=t){let d=n[u],m=n[u+1];d<o&&(o=d),m<l&&(l=m),d>h&&(h=d),m>f&&(f=m)}c=Math.max(h-o,f-l),c=c!==0?32767/c:0}return yo(r,a,t,o,l,c,0),a}function Ym(n,e,t,i,s){let r;if(s===wx(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=sm(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=sm(a/i|0,n[a],n[a+1],r);return r&&ra(r,r.next)&&(Mo(r),r=r.next),r}function or(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(ra(t,t.next)||dn(t.prev,t,t.next)===0)){if(Mo(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function yo(n,e,t,i,s,r,a){if(!n)return;!a&&r&&xx(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?hx(n,i,s,r):cx(n)){e.push(l.i,n.i,c.i),Mo(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=fx(or(n),e),yo(n,e,t,i,s,r,2)):a===2&&ux(n,e,t,i,s,r):yo(or(n),e,t,i,s,r,1);break}}}function cx(n){let e=n.prev,t=n,i=n.next;if(dn(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,h=Math.min(s,r,a),f=Math.min(o,l,c),u=Math.max(s,r,a),d=Math.max(o,l,c),m=i.next;for(;m!==e;){if(m.x>=h&&m.x<=u&&m.y>=f&&m.y<=d&&qa(s,o,r,l,a,c,m.x,m.y)&&dn(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function hx(n,e,t,i){let s=n.prev,r=n,a=n.next;if(dn(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,f=r.y,u=a.y,d=Math.min(o,l,c),m=Math.min(h,f,u),v=Math.max(o,l,c),g=Math.max(h,f,u),p=Eu(d,m,e,t,i),b=Eu(v,g,e,t,i),M=n.prevZ,_=n.nextZ;for(;M&&M.z>=p&&_&&_.z<=b;){if(M.x>=d&&M.x<=v&&M.y>=m&&M.y<=g&&M!==s&&M!==a&&qa(o,h,l,f,c,u,M.x,M.y)&&dn(M.prev,M,M.next)>=0||(M=M.prevZ,_.x>=d&&_.x<=v&&_.y>=m&&_.y<=g&&_!==s&&_!==a&&qa(o,h,l,f,c,u,_.x,_.y)&&dn(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;M&&M.z>=p;){if(M.x>=d&&M.x<=v&&M.y>=m&&M.y<=g&&M!==s&&M!==a&&qa(o,h,l,f,c,u,M.x,M.y)&&dn(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;_&&_.z<=b;){if(_.x>=d&&_.x<=v&&_.y>=m&&_.y<=g&&_!==s&&_!==a&&qa(o,h,l,f,c,u,_.x,_.y)&&dn(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function fx(n,e){let t=n;do{let i=t.prev,s=t.next.next;!ra(i,s)&&Km(i,t,t.next,s)&&_o(i,s)&&_o(s,i)&&(e.push(i.i,t.i,s.i),Mo(t),Mo(t.next),t=n=s),t=t.next}while(t!==n);return or(t)}function ux(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Mx(a,o)){let l=Zm(a,o);a=or(a,a.next),l=or(l,l.next),yo(a,e,t,i,s,r,0),yo(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function dx(n,e,t,i){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,c=Ym(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(_x(c))}s.sort(px);for(let r=0;r<s.length;r++)t=mx(s[r],t);return t}function px(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function mx(n,e){let t=gx(n,e);if(!t)return e;let i=Zm(t,n);return or(i,i.next),or(t,t.next)}function gx(n,e){let t=e,i=n.x,s=n.y,r=-1/0,a;if(ra(n,t))return t;do{if(ra(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=i&&f>r&&(r=f,a=t.x<t.next.x?t:t.next,f===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&$m(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){let f=Math.abs(s-t.y)/(i-t.x);_o(t,n)&&(f<h||f===h&&(t.x>a.x||t.x===a.x&&vx(a,t)))&&(a=t,h=f)}t=t.next}while(t!==o);return a}function vx(n,e){return dn(n.prev,n,e.prev)<0&&dn(e.next,n,n.next)<0}function xx(n,e,t,i){let s=n;do s.z===0&&(s.z=Eu(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,yx(s)}function yx(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function Eu(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function _x(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function $m(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function qa(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&$m(n,e,t,i,s,r,a,o)}function Mx(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!bx(n,e)&&(_o(n,e)&&_o(e,n)&&Sx(n,e)&&(dn(n.prev,n,e.prev)||dn(n,e.prev,e))||ra(n,e)&&dn(n.prev,n,n.next)>0&&dn(e.prev,e,e.next)>0)}function dn(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function ra(n,e){return n.x===e.x&&n.y===e.y}function Km(n,e,t,i){let s=Ql(dn(n,e,t)),r=Ql(dn(n,e,i)),a=Ql(dn(t,i,n)),o=Ql(dn(t,i,e));return!!(s!==r&&a!==o||s===0&&jl(n,t,e)||r===0&&jl(n,i,e)||a===0&&jl(t,n,i)||o===0&&jl(t,e,i))}function jl(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Ql(n){return n>0?1:n<0?-1:0}function bx(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Km(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function _o(n,e){return dn(n.prev,n,n.next)<0?dn(n,e,n.next)>=0&&dn(n,n.prev,e)>=0:dn(n,e,n.prev)<0||dn(n,n.next,e)<0}function Sx(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Zm(n,e){let t=Cu(n.i,n.x,n.y),i=Cu(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function sm(n,e,t,i){let s=Cu(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Mo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Cu(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function wx(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Ru=class{static triangulate(e,t,i=2){return lx(e,t,i)}},qi=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];rm(e),am(i,e);let a=e.length;t.forEach(rm);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,am(i,t[l]);let o=Ru.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function rm(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function am(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var ps=class n extends $t{constructor(e=new Pi([new Pe(.5,.5),new Pe(-.5,.5),new Pe(-.5,-.5),new Pe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new bt(s,3)),this.setAttribute("uv",new bt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:Tx,M,_=!1,E,S,w,A;p&&(M=p.getSpacedPoints(h),_=!0,u=!1,E=p.computeFrenetFrames(h,!1),S=new N,w=new N,A=new N),u||(g=0,d=0,m=0,v=0);let y=o.extractPoints(c),x=y.shape,P=y.holes;if(!qi.isClockWise(x)){x=x.reverse();for(let R=0,Ee=P.length;R<Ee;R++){let xe=P[R];qi.isClockWise(xe)&&(P[R]=xe.reverse())}}function k(R){let xe=10000000000000001e-36,Re=R[0];for(let oe=1;oe<=R.length;oe++){let Qe=oe%R.length,ce=R[Qe],I=ce.x-Re.x,T=ce.y-Re.y,q=I*I+T*T,ie=Math.max(Math.abs(ce.x),Math.abs(ce.y),Math.abs(Re.x),Math.abs(Re.y)),we=xe*ie*ie;if(q<=we){R.splice(Qe,1),oe--;continue}Re=ce}}k(x),P.forEach(k);let z=P.length,Z=x;for(let R=0;R<z;R++){let Ee=P[R];x=x.concat(Ee)}function ee(R,Ee,xe){return Ee||console.error("THREE.ExtrudeGeometry: vec does not exist"),R.clone().addScaledVector(Ee,xe)}let he=x.length;function H(R,Ee,xe){let Re,oe,Qe,ce=R.x-Ee.x,I=R.y-Ee.y,T=xe.x-R.x,q=xe.y-R.y,ie=ce*ce+I*I,we=ce*q-I*T;if(Math.abs(we)>Number.EPSILON){let ne=Math.sqrt(ie),et=Math.sqrt(T*T+q*q),He=Ee.x-I/ne,at=Ee.y+ce/ne,st=xe.x-q/et,Te=xe.y+T/et,ke=((st-He)*q-(Te-at)*T)/(ce*q-I*T);Re=He+ce*ke-R.x,oe=at+I*ke-R.y;let rt=Re*Re+oe*oe;if(rt<=2)return new Pe(Re,oe);Qe=Math.sqrt(rt/2)}else{let ne=!1;ce>Number.EPSILON?T>Number.EPSILON&&(ne=!0):ce<-Number.EPSILON?T<-Number.EPSILON&&(ne=!0):Math.sign(I)===Math.sign(q)&&(ne=!0),ne?(Re=-I,oe=ce,Qe=Math.sqrt(ie)):(Re=ce,oe=I,Qe=Math.sqrt(ie/2))}return new Pe(Re/Qe,oe/Qe)}let ue=[];for(let R=0,Ee=Z.length,xe=Ee-1,Re=R+1;R<Ee;R++,xe++,Re++)xe===Ee&&(xe=0),Re===Ee&&(Re=0),ue[R]=H(Z[R],Z[xe],Z[Re]);let be=[],Ce,Be=ue.concat();for(let R=0,Ee=z;R<Ee;R++){let xe=P[R];Ce=[];for(let Re=0,oe=xe.length,Qe=oe-1,ce=Re+1;Re<oe;Re++,Qe++,ce++)Qe===oe&&(Qe=0),ce===oe&&(ce=0),Ce[Re]=H(xe[Re],xe[Qe],xe[ce]);be.push(Ce),Be=Be.concat(Ce)}let Oe;if(g===0)Oe=qi.triangulateShape(Z,P);else{let R=[],Ee=[];for(let xe=0;xe<g;xe++){let Re=xe/g,oe=d*Math.cos(Re*Math.PI/2),Qe=m*Math.sin(Re*Math.PI/2)+v;for(let ce=0,I=Z.length;ce<I;ce++){let T=ee(Z[ce],ue[ce],Qe);ve(T.x,T.y,-oe),Re===0&&R.push(T)}for(let ce=0,I=z;ce<I;ce++){let T=P[ce];Ce=be[ce];let q=[];for(let ie=0,we=T.length;ie<we;ie++){let ne=ee(T[ie],Ce[ie],Qe);ve(ne.x,ne.y,-oe),Re===0&&q.push(ne)}Re===0&&Ee.push(q)}}Oe=qi.triangulateShape(R,Ee)}let L=Oe.length,J=m+v;for(let R=0;R<he;R++){let Ee=u?ee(x[R],Be[R],J):x[R];_?(w.copy(E.normals[0]).multiplyScalar(Ee.x),S.copy(E.binormals[0]).multiplyScalar(Ee.y),A.copy(M[0]).add(w).add(S),ve(A.x,A.y,A.z)):ve(Ee.x,Ee.y,0)}for(let R=1;R<=h;R++)for(let Ee=0;Ee<he;Ee++){let xe=u?ee(x[Ee],Be[Ee],J):x[Ee];_?(w.copy(E.normals[R]).multiplyScalar(xe.x),S.copy(E.binormals[R]).multiplyScalar(xe.y),A.copy(M[R]).add(w).add(S),ve(A.x,A.y,A.z)):ve(xe.x,xe.y,f/h*R)}for(let R=g-1;R>=0;R--){let Ee=R/g,xe=d*Math.cos(Ee*Math.PI/2),Re=m*Math.sin(Ee*Math.PI/2)+v;for(let oe=0,Qe=Z.length;oe<Qe;oe++){let ce=ee(Z[oe],ue[oe],Re);ve(ce.x,ce.y,f+xe)}for(let oe=0,Qe=P.length;oe<Qe;oe++){let ce=P[oe];Ce=be[oe];for(let I=0,T=ce.length;I<T;I++){let q=ee(ce[I],Ce[I],Re);_?ve(q.x,q.y+M[h-1].y,M[h-1].x+xe):ve(q.x,q.y,f+xe)}}}me(),ge();function me(){let R=s.length/3;if(u){let Ee=0,xe=he*Ee;for(let Re=0;Re<L;Re++){let oe=Oe[Re];Ae(oe[2]+xe,oe[1]+xe,oe[0]+xe)}Ee=h+g*2,xe=he*Ee;for(let Re=0;Re<L;Re++){let oe=Oe[Re];Ae(oe[0]+xe,oe[1]+xe,oe[2]+xe)}}else{for(let Ee=0;Ee<L;Ee++){let xe=Oe[Ee];Ae(xe[2],xe[1],xe[0])}for(let Ee=0;Ee<L;Ee++){let xe=Oe[Ee];Ae(xe[0]+he*h,xe[1]+he*h,xe[2]+he*h)}}i.addGroup(R,s.length/3-R,0)}function ge(){let R=s.length/3,Ee=0;K(Z,Ee),Ee+=Z.length;for(let xe=0,Re=P.length;xe<Re;xe++){let oe=P[xe];K(oe,Ee),Ee+=oe.length}i.addGroup(R,s.length/3-R,1)}function K(R,Ee){let xe=R.length;for(;--xe>=0;){let Re=xe,oe=xe-1;oe<0&&(oe=R.length-1);for(let Qe=0,ce=h+g*2;Qe<ce;Qe++){let I=he*Qe,T=he*(Qe+1),q=Ee+Re+I,ie=Ee+oe+I,we=Ee+oe+T,ne=Ee+Re+T;ze(q,ie,we,ne)}}}function ve(R,Ee,xe){l.push(R),l.push(Ee),l.push(xe)}function Ae(R,Ee,xe){De(R),De(Ee),De(xe);let Re=s.length/3,oe=b.generateTopUV(i,s,Re-3,Re-2,Re-1);Se(oe[0]),Se(oe[1]),Se(oe[2])}function ze(R,Ee,xe,Re){De(R),De(Ee),De(Re),De(Ee),De(xe),De(Re);let oe=s.length/3,Qe=b.generateSideWallUV(i,s,oe-6,oe-3,oe-2,oe-1);Se(Qe[0]),Se(Qe[1]),Se(Qe[3]),Se(Qe[1]),Se(Qe[2]),Se(Qe[3])}function De(R){s.push(l[R*3+0]),s.push(l[R*3+1]),s.push(l[R*3+2])}function Se(R){r.push(R.x),r.push(R.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Ax(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new vc[s.type]().fromJSON(s)),new n(i,e.options)}},Tx={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],h=e[s*3+1];return[new Pe(r,a),new Pe(o,l),new Pe(c,h)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],h=e[i*3+1],f=e[i*3+2],u=e[s*3],d=e[s*3+1],m=e[s*3+2],v=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Pe(a,1-l),new Pe(c,1-f),new Pe(u,1-m),new Pe(v,1-p)]:[new Pe(o,1-l),new Pe(h,1-f),new Pe(d,1-m),new Pe(g,1-p)]}};function Ax(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var bo=class n extends fo{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Qt=class n extends $t{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,f=e/o,u=t/l,d=[],m=[],v=[],g=[];for(let p=0;p<h;p++){let b=p*u-a;for(let M=0;M<c;M++){let _=M*f-r;m.push(_,-b,0),v.push(0,0,1),g.push(M/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<o;b++){let M=b+c*p,_=b+c*(p+1),E=b+1+c*(p+1),S=b+1+c*p;d.push(M,_,S),d.push(_,E,S)}this.setIndex(d),this.setAttribute("position",new bt(m,3)),this.setAttribute("normal",new bt(v,3)),this.setAttribute("uv",new bt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},So=class n extends $t{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],h=[],f=e,u=(t-e)/s,d=new N,m=new Pe;for(let v=0;v<=s;v++){for(let g=0;g<=i;g++){let p=r+g/i*a;d.x=f*Math.cos(p),d.y=f*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(d.x/t+1)/2,m.y=(d.y/t+1)/2,h.push(m.x,m.y)}f+=u}for(let v=0;v<s;v++){let g=v*(i+1);for(let p=0;p<i;p++){let b=p+g,M=b,_=b+i+1,E=b+i+2,S=b+1;o.push(M,_,S),o.push(_,E,S)}}this.setIndex(o),this.setAttribute("position",new bt(l,3)),this.setAttribute("normal",new bt(c,3)),this.setAttribute("uv",new bt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},wo=class n extends $t{constructor(e=new Pi([new Pe(0,.5),new Pe(-.5,-.5),new Pe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new bt(s,3)),this.setAttribute("normal",new bt(r,3)),this.setAttribute("uv",new bt(a,2));function c(h){let f=s.length/3,u=h.extractPoints(t),d=u.shape,m=u.holes;qi.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,p=m.length;g<p;g++){let b=m[g];qi.isClockWise(b)===!0&&(m[g]=b.reverse())}let v=qi.triangulateShape(d,m);for(let g=0,p=m.length;g<p;g++){let b=m[g];d=d.concat(b)}for(let g=0,p=d.length;g<p;g++){let b=d[g];s.push(b.x,b.y,0),r.push(0,0,1),a.push(b.x,b.y)}for(let g=0,p=v.length;g<p;g++){let b=v[g],M=b[0]+f,_=b[1]+f,E=b[2]+f;i.push(M,_,E),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Ex(t,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];i.push(a)}return new n(i,e.curveSegments)}};function Ex(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}var To=class n extends fo{constructor(e=1,t=0){let i=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(i,s,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Ao=class n extends $t{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new N,f=new N,u=new N;for(let d=0;d<=i;d++)for(let m=0;m<=s;m++){let v=m/s*r,g=d/i*Math.PI*2;f.x=(e+t*Math.cos(g))*Math.cos(v),f.y=(e+t*Math.cos(g))*Math.sin(v),f.z=t*Math.sin(g),o.push(f.x,f.y,f.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),u.subVectors(f,h).normalize(),l.push(u.x,u.y,u.z),c.push(m/s),c.push(d/i)}for(let d=1;d<=i;d++)for(let m=1;m<=s;m++){let v=(s+1)*d+m-1,g=(s+1)*(d-1)+m-1,p=(s+1)*(d-1)+m,b=(s+1)*d+m;a.push(v,g,b),a.push(g,p,b)}this.setIndex(a),this.setAttribute("position",new bt(o,3)),this.setAttribute("normal",new bt(l,3)),this.setAttribute("uv",new bt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Eo=class n extends $t{constructor(e=new go(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new N,l=new N,c=new Pe,h=new N,f=[],u=[],d=[],m=[];v(),this.setIndex(m),this.setAttribute("position",new bt(f,3)),this.setAttribute("normal",new bt(u,3)),this.setAttribute("uv",new bt(d,2));function v(){for(let M=0;M<t;M++)g(M);g(r===!1?t:0),b(),p()}function g(M){h=e.getPointAt(M/t,h);let _=a.normals[M],E=a.binormals[M];for(let S=0;S<=s;S++){let w=S/s*Math.PI*2,A=Math.sin(w),y=-Math.cos(w);l.x=y*_.x+A*E.x,l.y=y*_.y+A*E.y,l.z=y*_.z+A*E.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,f.push(o.x,o.y,o.z)}}function p(){for(let M=1;M<=t;M++)for(let _=1;_<=s;_++){let E=(s+1)*(M-1)+(_-1),S=(s+1)*M+(_-1),w=(s+1)*M+_,A=(s+1)*(M-1)+_;m.push(E,S,A),m.push(S,w,A)}}function b(){for(let M=0;M<=t;M++)for(let _=0;_<=s;_++)c.x=M/t,c.y=_/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new vc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Co=class extends Ft{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ln=class extends Ki{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ot(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yu,this.normalScale=new Pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new si,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Is=class extends Ln{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Pe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ct(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ot(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ot(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ot(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var yc=class extends Ki{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Lm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},_c=class extends Ki{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ec(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Cx(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var lr=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Mc=class extends lr{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Mu,endingEnd:Mu}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case bu:r=e,o=2*t-i;break;case Su:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case bu:a=e,l=2*i-t;break;case Su:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,m=(i-t)/(s-t),v=m*m,g=v*m,p=-u*g+2*u*v-u*m,b=(1+u)*g+(-1.5-2*u)*v+(-.5+u)*m+1,M=(-1-d)*g+(1.5+d)*v+.5*m,_=d*g-d*v;for(let E=0;E!==o;++E)r[E]=p*a[h+E]+b*a[c+E]+M*a[l+E]+_*a[f+E];return r}},bc=class extends lr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(s-t),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},Sc=class extends lr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},oi=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ec(t,this.TimeBufferType),this.values=ec(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ec(e.times,Array),values:ec(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Sc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new bc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Mc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ja:t=this.InterpolantFactoryMethodDiscrete;break;case rc:t=this.InterpolantFactoryMethodLinear;break;case tc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ja;case this.InterpolantFactoryMethodLinear:return rc;case this.InterpolantFactoryMethodSmooth:return tc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Cx(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===tc,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let f=o*i,u=f-i,d=f+i;for(let m=0;m!==i;++m){let v=t[f+m];if(v!==t[u+m]||v!==t[d+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*i,u=a*i;for(let d=0;d!==i;++d)t[u+d]=t[f+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};oi.prototype.ValueTypeName="";oi.prototype.TimeBufferType=Float32Array;oi.prototype.ValueBufferType=Float32Array;oi.prototype.DefaultInterpolation=rc;var Ls=class extends oi{constructor(e,t,i){super(e,t,i)}};Ls.prototype.ValueTypeName="bool";Ls.prototype.ValueBufferType=Array;Ls.prototype.DefaultInterpolation=Ja;Ls.prototype.InterpolantFactoryMethodLinear=void 0;Ls.prototype.InterpolantFactoryMethodSmooth=void 0;var wc=class extends oi{constructor(e,t,i,s){super(e,t,i,s)}};wc.prototype.ValueTypeName="color";var Tc=class extends oi{constructor(e,t,i,s){super(e,t,i,s)}};Tc.prototype.ValueTypeName="number";var Ac=class extends lr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)us.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ro=class extends oi{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Ac(this.times,this.values,this.getValueSize(),e)}};Ro.prototype.ValueTypeName="quaternion";Ro.prototype.InterpolantFactoryMethodSmooth=void 0;var Ds=class extends oi{constructor(e,t,i){super(e,t,i)}};Ds.prototype.ValueTypeName="string";Ds.prototype.ValueBufferType=Array;Ds.prototype.DefaultInterpolation=Ja;Ds.prototype.InterpolantFactoryMethodLinear=void 0;Ds.prototype.InterpolantFactoryMethodSmooth=void 0;var Ec=class extends oi{constructor(e,t,i,s){super(e,t,i,s)}};Ec.prototype.ValueTypeName="vector";var Cc=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],m=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null}}},Jm=new Cc,Rc=class{constructor(e){this.manager=e!==void 0?e:Jm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Rc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Po=class extends vn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ot(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Io=class extends Po{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(vn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ot(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},_u=new Kt,om=new N,lm=new N,Pu=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pe(512,512),this.mapType=Di,this.map=null,this.mapPass=null,this.matrix=new Kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ta,this._frameExtents=new Pe(1,1),this._viewportCount=1,this._viewports=[new rn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;om.setFromMatrixPosition(e.matrixWorld),t.position.copy(om),lm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(lm),t.updateMatrixWorld(),_u.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_u),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(_u)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var cr=class extends so{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Iu=class extends Pu{constructor(){super(new cr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},hr=class extends Po{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vn.DEFAULT_UP),this.updateMatrix(),this.target=new vn,this.shadow=new Iu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Pc=class extends kn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},Lo=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=cm(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=cm();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function cm(){return performance.now()}var td="\\[\\]\\.:\\/",Rx=new RegExp("["+td+"]","g"),nd="[^"+td+"]",Px="[^"+td.replace("\\.","")+"]",Ix=/((?:WC+[\/:])*)/.source.replace("WC",nd),Lx=/(WCOD+)?/.source.replace("WCOD",Px),Dx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",nd),Ux=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",nd),Fx=new RegExp("^"+Ix+Lx+Dx+Ux+"$"),kx=["material","materials","bones","map"],Lu=class{constructor(e,t,i){let s=i||sn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},sn=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Rx,"")}static parseTrackName(e){let t=Fx.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);kx.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};sn.Composite=Lu;sn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};sn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};sn.prototype.GetterByBindingType=[sn.prototype._getValue_direct,sn.prototype._getValue_array,sn.prototype._getValue_arrayElement,sn.prototype._getValue_toArray];sn.prototype.SetterByBindingTypeAndVersioning=[[sn.prototype._setValue_direct,sn.prototype._setValue_direct_setNeedsUpdate,sn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[sn.prototype._setValue_array,sn.prototype._setValue_array_setNeedsUpdate,sn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[sn.prototype._setValue_arrayElement,sn.prototype._setValue_arrayElement_setNeedsUpdate,sn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[sn.prototype._setValue_fromArray,sn.prototype._setValue_fromArray_setNeedsUpdate,sn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var XS=new Float32Array(1);var hm=new Kt,Do=class{constructor(e,t,i=0,s=1/0){this.ray=new sr(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new jr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return hm.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(hm),this}intersectObject(e,t=!0,i=[]){return Du(e,this,i,t),i.sort(fm),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Du(e[s],this,i,t);return i.sort(fm),i}};function fm(n,e){return n.distance-e.distance}function Du(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)Du(r[a],e,t,!0)}}function id(n,e,t,i){let s=Nx(i);switch(t){case Gu:return n*e;case eh:return n*e/s.components*s.byteLength;case th:return n*e/s.components*s.byteLength;case Xu:return n*e*2/s.components*s.byteLength;case nh:return n*e*2/s.components*s.byteLength;case Wu:return n*e*3/s.components*s.byteLength;case Jn:return n*e*4/s.components*s.byteLength;case ih:return n*e*4/s.components*s.byteLength;case ko:case No:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Bo:case Oo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case rh:case oh:return Math.max(n,16)*Math.max(e,8)/4;case sh:case ah:return Math.max(n,8)*Math.max(e,8)/2;case lh:case ch:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case hh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case fh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case uh:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case dh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case ph:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case mh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case gh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case vh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case xh:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case yh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case _h:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Mh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case bh:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Sh:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case wh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case zo:case Th:case Ah:return Math.ceil(n/4)*Math.ceil(e/4)*16;case qu:case Eh:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Ch:case Rh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Nx(n){switch(n){case Di:case zu:return{byteLength:1,components:1};case oa:case Vu:case Zn:return{byteLength:2,components:1};case jc:case Qc:return{byteLength:2,components:4};case Us:case Jc:case Ui:return{byteLength:4,components:1};case Hu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"176"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="176");function M0(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Ox(n){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,f=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,l,c){let h=l.array,f=l.updateRanges;if(n.bindBuffer(c,o),f.length===0)n.bufferSubData(c,0,h);else{f.sort((d,m)=>d.start-m.start);let u=0;for(let d=1;d<f.length;d++){let m=f[u],v=f[d];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++u,f[u]=v)}f.length=u+1;for(let d=0,m=f.length;d<m;d++){let v=f[d];n.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var zx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Vx=`#ifdef USE_ALPHAHASH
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
#endif`,Hx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Gx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qx=`#ifdef USE_AOMAP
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
#endif`,Yx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$x=`#ifdef USE_BATCHING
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
#endif`,Kx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Jx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Qx=`#ifdef USE_IRIDESCENCE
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
#endif`,ey=`#ifdef USE_BUMPMAP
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
#endif`,ty=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ny=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,iy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,sy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ry=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ay=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,oy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ly=`#if defined( USE_COLOR_ALPHA )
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
#endif`,cy=`#define PI 3.141592653589793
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
} // validated`,hy=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,fy=`vec3 transformedNormal = objectNormal;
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
#endif`,uy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,dy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,py=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,my=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gy="gl_FragColor = linearToOutputTexel( gl_FragColor );",vy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xy=`#ifdef USE_ENVMAP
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
#endif`,yy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,_y=`#ifdef USE_ENVMAP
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
#endif`,My=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,by=`#ifdef USE_ENVMAP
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
#endif`,Sy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ty=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ay=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ey=`#ifdef USE_GRADIENTMAP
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
}`,Cy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ry=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Py=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Iy=`uniform bool receiveShadow;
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
#endif`,Ly=`#ifdef USE_ENVMAP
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
#endif`,Dy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Uy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Fy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ky=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ny=`PhysicalMaterial material;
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
#endif`,By=`struct PhysicalMaterial {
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
}`,Oy=`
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
#endif`,zy=`#if defined( RE_IndirectDiffuse )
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
#endif`,Vy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Hy=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Gy=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wy=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xy=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Yy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$y=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ky=`#if defined( USE_POINTS_UV )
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
#endif`,Zy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Jy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Qy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,e_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,t_=`#ifdef USE_MORPHTARGETS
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
#endif`,n_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,i_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,s_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,r_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,a_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,o_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,l_=`#ifdef USE_NORMALMAP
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
#endif`,c_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,h_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,f_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,u_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,d_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,p_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,m_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,g_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,v_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,x_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,y_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,__=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,M_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,b_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,S_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,w_=`float getShadowMask() {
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
}`,T_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,A_=`#ifdef USE_SKINNING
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
#endif`,E_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,C_=`#ifdef USE_SKINNING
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
#endif`,R_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,P_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,I_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,L_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,D_=`#ifdef USE_TRANSMISSION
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
#endif`,U_=`#ifdef USE_TRANSMISSION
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
#endif`,F_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,k_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,B_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,O_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,z_=`uniform sampler2D t2D;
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
}`,V_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,H_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,G_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,W_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,X_=`#include <common>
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
}`,q_=`#if DEPTH_PACKING == 3200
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
}`,Y_=`#define DISTANCE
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
}`,$_=`#define DISTANCE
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
}`,K_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Z_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,J_=`uniform float scale;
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
}`,j_=`uniform vec3 diffuse;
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
}`,Q_=`#include <common>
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
}`,e2=`uniform vec3 diffuse;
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
}`,t2=`#define LAMBERT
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
}`,n2=`#define LAMBERT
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
}`,i2=`#define MATCAP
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
}`,s2=`#define MATCAP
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
}`,r2=`#define NORMAL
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
}`,a2=`#define NORMAL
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
}`,o2=`#define PHONG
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
}`,l2=`#define PHONG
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
}`,c2=`#define STANDARD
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
}`,h2=`#define STANDARD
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
}`,f2=`#define TOON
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
}`,u2=`#define TOON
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
}`,d2=`uniform float size;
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
}`,p2=`uniform vec3 diffuse;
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
}`,m2=`#include <common>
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
}`,g2=`uniform vec3 color;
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
}`,v2=`uniform float rotation;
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
}`,x2=`uniform vec3 diffuse;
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
}`,Et={alphahash_fragment:zx,alphahash_pars_fragment:Vx,alphamap_fragment:Hx,alphamap_pars_fragment:Gx,alphatest_fragment:Wx,alphatest_pars_fragment:Xx,aomap_fragment:qx,aomap_pars_fragment:Yx,batching_pars_vertex:$x,batching_vertex:Kx,begin_vertex:Zx,beginnormal_vertex:Jx,bsdfs:jx,iridescence_fragment:Qx,bumpmap_pars_fragment:ey,clipping_planes_fragment:ty,clipping_planes_pars_fragment:ny,clipping_planes_pars_vertex:iy,clipping_planes_vertex:sy,color_fragment:ry,color_pars_fragment:ay,color_pars_vertex:oy,color_vertex:ly,common:cy,cube_uv_reflection_fragment:hy,defaultnormal_vertex:fy,displacementmap_pars_vertex:uy,displacementmap_vertex:dy,emissivemap_fragment:py,emissivemap_pars_fragment:my,colorspace_fragment:gy,colorspace_pars_fragment:vy,envmap_fragment:xy,envmap_common_pars_fragment:yy,envmap_pars_fragment:_y,envmap_pars_vertex:My,envmap_physical_pars_fragment:Ly,envmap_vertex:by,fog_vertex:Sy,fog_pars_vertex:wy,fog_fragment:Ty,fog_pars_fragment:Ay,gradientmap_pars_fragment:Ey,lightmap_pars_fragment:Cy,lights_lambert_fragment:Ry,lights_lambert_pars_fragment:Py,lights_pars_begin:Iy,lights_toon_fragment:Dy,lights_toon_pars_fragment:Uy,lights_phong_fragment:Fy,lights_phong_pars_fragment:ky,lights_physical_fragment:Ny,lights_physical_pars_fragment:By,lights_fragment_begin:Oy,lights_fragment_maps:zy,lights_fragment_end:Vy,logdepthbuf_fragment:Hy,logdepthbuf_pars_fragment:Gy,logdepthbuf_pars_vertex:Wy,logdepthbuf_vertex:Xy,map_fragment:qy,map_pars_fragment:Yy,map_particle_fragment:$y,map_particle_pars_fragment:Ky,metalnessmap_fragment:Zy,metalnessmap_pars_fragment:Jy,morphinstance_vertex:jy,morphcolor_vertex:Qy,morphnormal_vertex:e_,morphtarget_pars_vertex:t_,morphtarget_vertex:n_,normal_fragment_begin:i_,normal_fragment_maps:s_,normal_pars_fragment:r_,normal_pars_vertex:a_,normal_vertex:o_,normalmap_pars_fragment:l_,clearcoat_normal_fragment_begin:c_,clearcoat_normal_fragment_maps:h_,clearcoat_pars_fragment:f_,iridescence_pars_fragment:u_,opaque_fragment:d_,packing:p_,premultiplied_alpha_fragment:m_,project_vertex:g_,dithering_fragment:v_,dithering_pars_fragment:x_,roughnessmap_fragment:y_,roughnessmap_pars_fragment:__,shadowmap_pars_fragment:M_,shadowmap_pars_vertex:b_,shadowmap_vertex:S_,shadowmask_pars_fragment:w_,skinbase_vertex:T_,skinning_pars_vertex:A_,skinning_vertex:E_,skinnormal_vertex:C_,specularmap_fragment:R_,specularmap_pars_fragment:P_,tonemapping_fragment:I_,tonemapping_pars_fragment:L_,transmission_fragment:D_,transmission_pars_fragment:U_,uv_pars_fragment:F_,uv_pars_vertex:k_,uv_vertex:N_,worldpos_vertex:B_,background_vert:O_,background_frag:z_,backgroundCube_vert:V_,backgroundCube_frag:H_,cube_vert:G_,cube_frag:W_,depth_vert:X_,depth_frag:q_,distanceRGBA_vert:Y_,distanceRGBA_frag:$_,equirect_vert:K_,equirect_frag:Z_,linedashed_vert:J_,linedashed_frag:j_,meshbasic_vert:Q_,meshbasic_frag:e2,meshlambert_vert:t2,meshlambert_frag:n2,meshmatcap_vert:i2,meshmatcap_frag:s2,meshnormal_vert:r2,meshnormal_frag:a2,meshphong_vert:o2,meshphong_frag:l2,meshphysical_vert:c2,meshphysical_frag:h2,meshtoon_vert:f2,meshtoon_frag:u2,points_vert:d2,points_frag:p2,shadow_vert:m2,shadow_frag:g2,sprite_vert:v2,sprite_frag:x2},je={common:{diffuse:{value:new ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new wt},alphaMap:{value:null},alphaMapTransform:{value:new wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new wt}},envmap:{envMap:{value:null},envMapRotation:{value:new wt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new wt},normalScale:{value:new Pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new wt},alphaTest:{value:0},uvTransform:{value:new wt}},sprite:{diffuse:{value:new ot(16777215)},opacity:{value:1},center:{value:new Pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new wt},alphaMap:{value:null},alphaMapTransform:{value:new wt},alphaTest:{value:0}}},ji={basic:{uniforms:Bn([je.common,je.specularmap,je.envmap,je.aomap,je.lightmap,je.fog]),vertexShader:Et.meshbasic_vert,fragmentShader:Et.meshbasic_frag},lambert:{uniforms:Bn([je.common,je.specularmap,je.envmap,je.aomap,je.lightmap,je.emissivemap,je.bumpmap,je.normalmap,je.displacementmap,je.fog,je.lights,{emissive:{value:new ot(0)}}]),vertexShader:Et.meshlambert_vert,fragmentShader:Et.meshlambert_frag},phong:{uniforms:Bn([je.common,je.specularmap,je.envmap,je.aomap,je.lightmap,je.emissivemap,je.bumpmap,je.normalmap,je.displacementmap,je.fog,je.lights,{emissive:{value:new ot(0)},specular:{value:new ot(1118481)},shininess:{value:30}}]),vertexShader:Et.meshphong_vert,fragmentShader:Et.meshphong_frag},standard:{uniforms:Bn([je.common,je.envmap,je.aomap,je.lightmap,je.emissivemap,je.bumpmap,je.normalmap,je.displacementmap,je.roughnessmap,je.metalnessmap,je.fog,je.lights,{emissive:{value:new ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Et.meshphysical_vert,fragmentShader:Et.meshphysical_frag},toon:{uniforms:Bn([je.common,je.aomap,je.lightmap,je.emissivemap,je.bumpmap,je.normalmap,je.displacementmap,je.gradientmap,je.fog,je.lights,{emissive:{value:new ot(0)}}]),vertexShader:Et.meshtoon_vert,fragmentShader:Et.meshtoon_frag},matcap:{uniforms:Bn([je.common,je.bumpmap,je.normalmap,je.displacementmap,je.fog,{matcap:{value:null}}]),vertexShader:Et.meshmatcap_vert,fragmentShader:Et.meshmatcap_frag},points:{uniforms:Bn([je.points,je.fog]),vertexShader:Et.points_vert,fragmentShader:Et.points_frag},dashed:{uniforms:Bn([je.common,je.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Et.linedashed_vert,fragmentShader:Et.linedashed_frag},depth:{uniforms:Bn([je.common,je.displacementmap]),vertexShader:Et.depth_vert,fragmentShader:Et.depth_frag},normal:{uniforms:Bn([je.common,je.bumpmap,je.normalmap,je.displacementmap,{opacity:{value:1}}]),vertexShader:Et.meshnormal_vert,fragmentShader:Et.meshnormal_frag},sprite:{uniforms:Bn([je.sprite,je.fog]),vertexShader:Et.sprite_vert,fragmentShader:Et.sprite_frag},background:{uniforms:{uvTransform:{value:new wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Et.background_vert,fragmentShader:Et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new wt}},vertexShader:Et.backgroundCube_vert,fragmentShader:Et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Et.cube_vert,fragmentShader:Et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Et.equirect_vert,fragmentShader:Et.equirect_frag},distanceRGBA:{uniforms:Bn([je.common,je.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Et.distanceRGBA_vert,fragmentShader:Et.distanceRGBA_frag},shadow:{uniforms:Bn([je.lights,je.fog,{color:{value:new ot(0)},opacity:{value:1}}]),vertexShader:Et.shadow_vert,fragmentShader:Et.shadow_frag}};ji.physical={uniforms:Bn([ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new wt},clearcoatNormalScale:{value:new Pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new wt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new wt},sheen:{value:0},sheenColor:{value:new ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new wt},transmissionSamplerSize:{value:new Pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new wt},attenuationDistance:{value:0},attenuationColor:{value:new ot(0)},specularColor:{value:new ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new wt},anisotropyVector:{value:new Pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new wt}}]),vertexShader:Et.meshphysical_vert,fragmentShader:Et.meshphysical_frag};var Ph={r:0,b:0,g:0},mr=new si,y2=new Kt;function _2(n,e,t,i,s,r,a){let o=new ot(0),l=r===!0?0:1,c,h,f=null,u=0,d=null;function m(M){let _=M.isScene===!0?M.background:null;return _&&_.isTexture&&(_=(M.backgroundBlurriness>0?t:e).get(_)),_}function v(M){let _=!1,E=m(M);E===null?p(o,l):E&&E.isColor&&(p(E,1),_=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?i.buffers.color.setClear(0,0,0,1,a):S==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(M,_){let E=m(_);E&&(E.isCubeTexture||E.mapping===Uo)?(h===void 0&&(h=new qt(new Zi(1,1,1),new Ft({name:"BackgroundCubeMaterial",uniforms:pr(ji.backgroundCube.uniforms),vertexShader:ji.backgroundCube.vertexShader,fragmentShader:ji.backgroundCube.fragmentShader,side:Hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,w,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),mr.copy(_.backgroundRotation),mr.x*=-1,mr.y*=-1,mr.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(mr.y*=-1,mr.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(y2.makeRotationFromEuler(mr)),h.material.toneMapped=Ut.getTransfer(E.colorSpace)!==Xt,(f!==E||u!==E.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,f=E,u=E.version,d=n.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new qt(new Qt(2,2),new Ft({name:"BackgroundMaterial",uniforms:pr(ji.background.uniforms),vertexShader:ji.background.vertexShader,fragmentShader:ji.background.fragmentShader,side:hs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=Ut.getTransfer(E.colorSpace)!==Xt,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(f!==E||u!==E.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,f=E,u=E.version,d=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,_){M.getRGB(Ph,Qu(n)),i.buffers.color.setClear(Ph.r,Ph.g,Ph.b,_,a)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,_=1){o.set(M),l=_,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(o,l)},render:v,addToRenderList:g,dispose:b}}function M2(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(x,P,F,k,z){let Z=!1,ee=f(k,F,P);r!==ee&&(r=ee,c(r.object)),Z=d(x,k,F,z),Z&&m(x,k,F,z),z!==null&&e.update(z,n.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,_(x,P,F,k),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function l(){return n.createVertexArray()}function c(x){return n.bindVertexArray(x)}function h(x){return n.deleteVertexArray(x)}function f(x,P,F){let k=F.wireframe===!0,z=i[x.id];z===void 0&&(z={},i[x.id]=z);let Z=z[P.id];Z===void 0&&(Z={},z[P.id]=Z);let ee=Z[k];return ee===void 0&&(ee=u(l()),Z[k]=ee),ee}function u(x){let P=[],F=[],k=[];for(let z=0;z<t;z++)P[z]=0,F[z]=0,k[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:F,attributeDivisors:k,object:x,attributes:{},index:null}}function d(x,P,F,k){let z=r.attributes,Z=P.attributes,ee=0,he=F.getAttributes();for(let H in he)if(he[H].location>=0){let be=z[H],Ce=Z[H];if(Ce===void 0&&(H==="instanceMatrix"&&x.instanceMatrix&&(Ce=x.instanceMatrix),H==="instanceColor"&&x.instanceColor&&(Ce=x.instanceColor)),be===void 0||be.attribute!==Ce||Ce&&be.data!==Ce.data)return!0;ee++}return r.attributesNum!==ee||r.index!==k}function m(x,P,F,k){let z={},Z=P.attributes,ee=0,he=F.getAttributes();for(let H in he)if(he[H].location>=0){let be=Z[H];be===void 0&&(H==="instanceMatrix"&&x.instanceMatrix&&(be=x.instanceMatrix),H==="instanceColor"&&x.instanceColor&&(be=x.instanceColor));let Ce={};Ce.attribute=be,be&&be.data&&(Ce.data=be.data),z[H]=Ce,ee++}r.attributes=z,r.attributesNum=ee,r.index=k}function v(){let x=r.newAttributes;for(let P=0,F=x.length;P<F;P++)x[P]=0}function g(x){p(x,0)}function p(x,P){let F=r.newAttributes,k=r.enabledAttributes,z=r.attributeDivisors;F[x]=1,k[x]===0&&(n.enableVertexAttribArray(x),k[x]=1),z[x]!==P&&(n.vertexAttribDivisor(x,P),z[x]=P)}function b(){let x=r.newAttributes,P=r.enabledAttributes;for(let F=0,k=P.length;F<k;F++)P[F]!==x[F]&&(n.disableVertexAttribArray(F),P[F]=0)}function M(x,P,F,k,z,Z,ee){ee===!0?n.vertexAttribIPointer(x,P,F,z,Z):n.vertexAttribPointer(x,P,F,k,z,Z)}function _(x,P,F,k){v();let z=k.attributes,Z=F.getAttributes(),ee=P.defaultAttributeValues;for(let he in Z){let H=Z[he];if(H.location>=0){let ue=z[he];if(ue===void 0&&(he==="instanceMatrix"&&x.instanceMatrix&&(ue=x.instanceMatrix),he==="instanceColor"&&x.instanceColor&&(ue=x.instanceColor)),ue!==void 0){let be=ue.normalized,Ce=ue.itemSize,Be=e.get(ue);if(Be===void 0)continue;let Oe=Be.buffer,L=Be.type,J=Be.bytesPerElement,me=L===n.INT||L===n.UNSIGNED_INT||ue.gpuType===Jc;if(ue.isInterleavedBufferAttribute){let ge=ue.data,K=ge.stride,ve=ue.offset;if(ge.isInstancedInterleavedBuffer){for(let Ae=0;Ae<H.locationSize;Ae++)p(H.location+Ae,ge.meshPerAttribute);x.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let Ae=0;Ae<H.locationSize;Ae++)g(H.location+Ae);n.bindBuffer(n.ARRAY_BUFFER,Oe);for(let Ae=0;Ae<H.locationSize;Ae++)M(H.location+Ae,Ce/H.locationSize,L,be,K*J,(ve+Ce/H.locationSize*Ae)*J,me)}else{if(ue.isInstancedBufferAttribute){for(let ge=0;ge<H.locationSize;ge++)p(H.location+ge,ue.meshPerAttribute);x.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let ge=0;ge<H.locationSize;ge++)g(H.location+ge);n.bindBuffer(n.ARRAY_BUFFER,Oe);for(let ge=0;ge<H.locationSize;ge++)M(H.location+ge,Ce/H.locationSize,L,be,Ce*J,Ce/H.locationSize*ge*J,me)}}else if(ee!==void 0){let be=ee[he];if(be!==void 0)switch(be.length){case 2:n.vertexAttrib2fv(H.location,be);break;case 3:n.vertexAttrib3fv(H.location,be);break;case 4:n.vertexAttrib4fv(H.location,be);break;default:n.vertexAttrib1fv(H.location,be)}}}}b()}function E(){A();for(let x in i){let P=i[x];for(let F in P){let k=P[F];for(let z in k)h(k[z].object),delete k[z];delete P[F]}delete i[x]}}function S(x){if(i[x.id]===void 0)return;let P=i[x.id];for(let F in P){let k=P[F];for(let z in k)h(k[z].object),delete k[z];delete P[F]}delete i[x.id]}function w(x){for(let P in i){let F=i[P];if(F[x.id]===void 0)continue;let k=F[x.id];for(let z in k)h(k[z].object),delete k[z];delete F[x.id]}}function A(){y(),a=!0,r!==s&&(r=s,c(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:y,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfProgram:w,initAttributes:v,enableAttribute:g,disableUnusedAttributes:b}}function b2(n,e,t){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),t.update(h,i,1)}function a(c,h,f){f!==0&&(n.drawArraysInstanced(i,c,h,f),t.update(h,i,f))}function o(c,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,f);let d=0;for(let m=0;m<f;m++)d+=h[m];t.update(d,i,1)}function l(c,h,f,u){if(f===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)a(c[m],h[m],u[m]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,h,0,u,0,f);let m=0;for(let v=0;v<f;v++)m+=h[v]*u[v];t.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function S2(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let w=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(w){return!(w!==Jn&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(w){let A=w===Zn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==Di&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Ui&&!A)}function l(w){if(w==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.logarithmicDepthBuffer===!0,u=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=m>0,S=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:u,maxTextures:d,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:b,maxVaryings:M,maxFragmentUniforms:_,vertexTextures:E,maxSamples:S}}function w2(n){let e=this,t=null,i=0,s=!1,r=!1,a=new Wi,o=new wt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||i!==0||s;return s=u,i=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,d){let m=f.clippingPlanes,v=f.clipIntersection,g=f.clipShadows,p=n.get(f);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let b=r?0:i,M=b*4,_=p.clippingState||null;l.value=_,_=h(m,u,M,d);for(let E=0;E!==M;++E)_[E]=t[E];p.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(f,u,d,m){let v=f!==null?f.length:0,g=null;if(v!==0){if(g=l.value,m!==!0||g===null){let p=d+v*4,b=u.matrixWorldInverse;o.getNormalMatrix(b),(g===null||g.length<p)&&(g=new Float32Array(p));for(let M=0,_=d;M!==v;++M,_+=4)a.copy(f[M]).applyMatrix4(b,o),a.normal.toArray(g,_),g[_+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}function T2(n){let e=new WeakMap;function t(a,o){return o===$c?a.mapping=fr:o===Kc&&(a.mapping=ur),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===$c||o===Kc)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new hc(l.height);return c.fromEquirectangularTexture(n,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var ua=4,jm=[.125,.215,.35,.446,.526,.582],xr=20,sd=new cr,Qm=new ot,rd=null,ad=0,od=0,ld=!1,vr=(1+Math.sqrt(5))/2,fa=1/vr,e0=[new N(-vr,fa,0),new N(vr,fa,0),new N(-fa,0,vr),new N(fa,0,vr),new N(0,vr,-fa),new N(0,vr,fa),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],A2=new N,pa=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=A2}=r;rd=this._renderer.getRenderTarget(),ad=this._renderer.getActiveCubeFace(),od=this._renderer.getActiveMipmapLevel(),ld=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=i0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=n0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(rd,ad,od),this._renderer.xr.enabled=ld,e.scissorTest=!1,Ih(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===fr||e.mapping===ur?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),rd=this._renderer.getRenderTarget(),ad=this._renderer.getActiveCubeFace(),od=this._renderer.getActiveMipmapLevel(),ld=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:zn,minFilter:zn,generateMipmaps:!1,type:Zn,format:Jn,colorSpace:ir,depthBuffer:!1},s=t0(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=t0(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=E2(r)),this._blurMaterial=C2(r,e,t)}return s}_compileMaterial(e){let t=new qt(this._lodPlanes[0],e);this._renderer.compile(t,sd)}_sceneToCubeUV(e,t,i,s,r){let l=new kn(90,1,t,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,d=f.toneMapping;f.getClearColor(Qm),f.toneMapping=Li,f.autoClear=!1;let m=new Zt({name:"PMREM.Background",side:Hn,depthWrite:!1,depthTest:!1}),v=new qt(new Zi,m),g=!1,p=e.background;p?p.isColor&&(m.color.copy(p),e.background=null,g=!0):(m.color.copy(Qm),g=!0);for(let b=0;b<6;b++){let M=b%3;M===0?(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[b],r.y,r.z)):M===1?(l.up.set(0,0,c[b]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[b],r.z)):(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[b]));let _=this._cubeSize;Ih(s,M*_,b>2?_:0,_,_),f.setRenderTarget(s),g&&f.render(v,l),f.render(e,l)}v.geometry.dispose(),v.material.dispose(),f.toneMapping=d,f.autoClear=u,e.background=p}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===fr||e.mapping===ur;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=i0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=n0());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new qt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Ih(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,sd)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=e0[(s-r-1)%e0.length];this._blur(e,r-1,r,a,o)}t.autoClear=i}_blur(e,t,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new qt(this._lodPlanes[s],c),u=c.uniforms,d=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*xr-1),v=r/m,g=isFinite(r)?1+Math.floor(h*v):xr;g>xr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${xr}`);let p=[],b=0;for(let w=0;w<xr;++w){let A=w/v,y=Math.exp(-A*A/2);p.push(y),w===0?b+=y:w<g&&(b+=2*y)}for(let w=0;w<p.length;w++)p[w]=p[w]/b;u.envMap.value=e.texture,u.samples.value=g,u.weights.value=p,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:M}=this;u.dTheta.value=m,u.mipInt.value=M-i;let _=this._sizeLods[s],E=3*_*(s>M-ua?s-M+ua:0),S=4*(this._cubeSize-_);Ih(t,E,S,3*_,2*_),l.setRenderTarget(t),l.render(f,sd)}};function E2(n){let e=[],t=[],i=[],s=n,r=n-ua+1+jm.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>n-ua?l=jm[a-n+ua-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),h=-c,f=1+c,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,m=6,v=3,g=2,p=1,b=new Float32Array(v*m*d),M=new Float32Array(g*m*d),_=new Float32Array(p*m*d);for(let S=0;S<d;S++){let w=S%3*2/3-1,A=S>2?0:-1,y=[w,A,0,w+2/3,A,0,w+2/3,A+1,0,w,A,0,w+2/3,A+1,0,w,A+1,0];b.set(y,v*m*S),M.set(u,g*m*S);let x=[S,S,S,S,S,S];_.set(x,p*m*S)}let E=new $t;E.setAttribute("position",new Nn(b,v)),E.setAttribute("uv",new Nn(M,g)),E.setAttribute("faceIndex",new Nn(_,p)),e.push(E),s>ua&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function t0(n,e,t){let i=new Rn(n,e,t);return i.texture.mapping=Uo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ih(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function C2(n,e,t){let i=new Float32Array(xr),s=new N(0,1,0);return new Ft({name:"SphericalGaussianBlur",defines:{n:xr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:xd(),fragmentShader:`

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
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function n0(){return new Ft({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:xd(),fragmentShader:`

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
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function i0(){return new Ft({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:xd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function xd(){return`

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
	`}function R2(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===$c||l===Kc,h=l===fr||l===ur;if(c||h){let f=e.get(o),u=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return t===null&&(t=new pa(n)),f=c?t.fromEquirectangular(o,f):t.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),f.texture;if(f!==void 0)return f.texture;{let d=o.image;return c&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new pa(n)),f=c?t.fromEquirectangular(o):t.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function P2(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Vo("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function I2(n,e,t,i){let s={},r=new WeakMap;function a(f){let u=f.target;u.index!==null&&e.remove(u.index);for(let m in u.attributes)e.remove(u.attributes[m]);u.removeEventListener("dispose",a),delete s[u.id];let d=r.get(u);d&&(e.remove(d),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(f,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,t.memory.geometries++),u}function l(f){let u=f.attributes;for(let d in u)e.update(u[d],n.ARRAY_BUFFER)}function c(f){let u=[],d=f.index,m=f.attributes.position,v=0;if(d!==null){let b=d.array;v=d.version;for(let M=0,_=b.length;M<_;M+=3){let E=b[M+0],S=b[M+1],w=b[M+2];u.push(E,S,S,w,w,E)}}else if(m!==void 0){let b=m.array;v=m.version;for(let M=0,_=b.length/3-1;M<_;M+=3){let E=M+0,S=M+1,w=M+2;u.push(E,S,S,w,w,E)}}else return;let g=new(ju(u)?io:no)(u,1);g.version=v;let p=r.get(f);p&&e.remove(p),r.set(f,g)}function h(f){let u=r.get(f);if(u){let d=f.index;d!==null&&u.version<d.version&&c(f)}else c(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:h}}function L2(n,e,t){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){n.drawElements(i,d,r,u*a),t.update(d,i,1)}function c(u,d,m){m!==0&&(n.drawElementsInstanced(i,d,r,u*a,m),t.update(d,i,m))}function h(u,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];t.update(g,i,1)}function f(u,d,m,v){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<u.length;p++)c(u[p]/a,d[p],v[p]);else{g.multiDrawElementsInstancedWEBGL(i,d,0,r,u,0,v,0,m);let p=0;for(let b=0;b<m;b++)p+=d[b]*v[b];t.update(p,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function D2(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function U2(n,e,t){let i=new WeakMap,s=new rn;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==f){let y=function(){w.dispose(),i.delete(o),o.removeEventListener("dispose",y)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],M=0;d===!0&&(M=1),m===!0&&(M=2),v===!0&&(M=3);let _=o.attributes.position.count*M,E=1;_>e.maxTextureSize&&(E=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let S=new Float32Array(_*E*4*f),w=new to(S,_,E,f);w.type=Ui,w.needsUpdate=!0;let A=M*4;for(let x=0;x<f;x++){let P=g[x],F=p[x],k=b[x],z=_*E*4*x;for(let Z=0;Z<P.count;Z++){let ee=Z*A;d===!0&&(s.fromBufferAttribute(P,Z),S[z+ee+0]=s.x,S[z+ee+1]=s.y,S[z+ee+2]=s.z,S[z+ee+3]=0),m===!0&&(s.fromBufferAttribute(F,Z),S[z+ee+4]=s.x,S[z+ee+5]=s.y,S[z+ee+6]=s.z,S[z+ee+7]=0),v===!0&&(s.fromBufferAttribute(k,Z),S[z+ee+8]=s.x,S[z+ee+9]=s.y,S[z+ee+10]=s.z,S[z+ee+11]=k.itemSize===4?s.w:1)}}u={count:f,texture:w,size:new Pe(_,E)},i.set(o,u),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let m=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function F2(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,f=e.get(l,h);if(s.get(f)!==c&&(e.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return f}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var b0=new Vn,s0=new co(1,1),S0=new to,w0=new lc,T0=new ro,r0=[],a0=[],o0=new Float32Array(16),l0=new Float32Array(9),c0=new Float32Array(4);function ma(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=r0[s];if(r===void 0&&(r=new Float32Array(s),r0[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Sn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function wn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Uh(n,e){let t=a0[e];t===void 0&&(t=new Int32Array(e),a0[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function k2(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function N2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Sn(t,e))return;n.uniform2fv(this.addr,e),wn(t,e)}}function B2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Sn(t,e))return;n.uniform3fv(this.addr,e),wn(t,e)}}function O2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Sn(t,e))return;n.uniform4fv(this.addr,e),wn(t,e)}}function z2(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Sn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),wn(t,e)}else{if(Sn(t,i))return;c0.set(i),n.uniformMatrix2fv(this.addr,!1,c0),wn(t,i)}}function V2(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Sn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),wn(t,e)}else{if(Sn(t,i))return;l0.set(i),n.uniformMatrix3fv(this.addr,!1,l0),wn(t,i)}}function H2(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Sn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),wn(t,e)}else{if(Sn(t,i))return;o0.set(i),n.uniformMatrix4fv(this.addr,!1,o0),wn(t,i)}}function G2(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function W2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Sn(t,e))return;n.uniform2iv(this.addr,e),wn(t,e)}}function X2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Sn(t,e))return;n.uniform3iv(this.addr,e),wn(t,e)}}function q2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Sn(t,e))return;n.uniform4iv(this.addr,e),wn(t,e)}}function Y2(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function $2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Sn(t,e))return;n.uniform2uiv(this.addr,e),wn(t,e)}}function K2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Sn(t,e))return;n.uniform3uiv(this.addr,e),wn(t,e)}}function Z2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Sn(t,e))return;n.uniform4uiv(this.addr,e),wn(t,e)}}function J2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(s0.compareFunction=$u,r=s0):r=b0,t.setTexture2D(e||r,s)}function j2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||w0,s)}function Q2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||T0,s)}function eM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||S0,s)}function tM(n){switch(n){case 5126:return k2;case 35664:return N2;case 35665:return B2;case 35666:return O2;case 35674:return z2;case 35675:return V2;case 35676:return H2;case 5124:case 35670:return G2;case 35667:case 35671:return W2;case 35668:case 35672:return X2;case 35669:case 35673:return q2;case 5125:return Y2;case 36294:return $2;case 36295:return K2;case 36296:return Z2;case 35678:case 36198:case 36298:case 36306:case 35682:return J2;case 35679:case 36299:case 36307:return j2;case 35680:case 36300:case 36308:case 36293:return Q2;case 36289:case 36303:case 36311:case 36292:return eM}}function nM(n,e){n.uniform1fv(this.addr,e)}function iM(n,e){let t=ma(e,this.size,2);n.uniform2fv(this.addr,t)}function sM(n,e){let t=ma(e,this.size,3);n.uniform3fv(this.addr,t)}function rM(n,e){let t=ma(e,this.size,4);n.uniform4fv(this.addr,t)}function aM(n,e){let t=ma(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function oM(n,e){let t=ma(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function lM(n,e){let t=ma(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function cM(n,e){n.uniform1iv(this.addr,e)}function hM(n,e){n.uniform2iv(this.addr,e)}function fM(n,e){n.uniform3iv(this.addr,e)}function uM(n,e){n.uniform4iv(this.addr,e)}function dM(n,e){n.uniform1uiv(this.addr,e)}function pM(n,e){n.uniform2uiv(this.addr,e)}function mM(n,e){n.uniform3uiv(this.addr,e)}function gM(n,e){n.uniform4uiv(this.addr,e)}function vM(n,e,t){let i=this.cache,s=e.length,r=Uh(t,s);Sn(i,r)||(n.uniform1iv(this.addr,r),wn(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||b0,r[a])}function xM(n,e,t){let i=this.cache,s=e.length,r=Uh(t,s);Sn(i,r)||(n.uniform1iv(this.addr,r),wn(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||w0,r[a])}function yM(n,e,t){let i=this.cache,s=e.length,r=Uh(t,s);Sn(i,r)||(n.uniform1iv(this.addr,r),wn(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||T0,r[a])}function _M(n,e,t){let i=this.cache,s=e.length,r=Uh(t,s);Sn(i,r)||(n.uniform1iv(this.addr,r),wn(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||S0,r[a])}function MM(n){switch(n){case 5126:return nM;case 35664:return iM;case 35665:return sM;case 35666:return rM;case 35674:return aM;case 35675:return oM;case 35676:return lM;case 5124:case 35670:return cM;case 35667:case 35671:return hM;case 35668:case 35672:return fM;case 35669:case 35673:return uM;case 5125:return dM;case 36294:return pM;case 36295:return mM;case 36296:return gM;case 35678:case 36198:case 36298:case 36306:case 35682:return vM;case 35679:case 36299:case 36307:return xM;case 35680:case 36300:case 36308:case 36293:return yM;case 36289:case 36303:case 36311:case 36292:return _M}}var hd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=tM(t.type)}},fd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=MM(t.type)}},ud=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},cd=/(\w+)(\])?(\[|\.)?/g;function h0(n,e){n.seq.push(e),n.map[e.id]=e}function bM(n,e,t){let i=n.name,s=i.length;for(cd.lastIndex=0;;){let r=cd.exec(i),a=cd.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){h0(t,c===void 0?new hd(o,n,e):new fd(o,n,e));break}else{let f=t.map[o];f===void 0&&(f=new ud(o),h0(t,f)),t=f}}}var da=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);bM(r,a,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function f0(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var SM=37297,wM=0;function TM(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var u0=new wt;function AM(n){Ut._getMatrix(u0,Ut.workingColorSpace,n);let e=`mat3( ${u0.elements.map(t=>t.toFixed(4))} )`;switch(Ut.getTransfer(n)){case ja:return[e,"LinearTransferOETF"];case Xt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function d0(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+TM(n.getShaderSource(e),a)}else return s}function EM(n,e){let t=AM(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function CM(n,e){let t;switch(e){case Vc:t="Linear";break;case Hc:t="Reinhard";break;case Gc:t="Cineon";break;case Wc:t="ACESFilmic";break;case qc:t="AgX";break;case Yc:t="Neutral";break;case Xc:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Lh=new N;function RM(){Ut.getLuminanceCoefficients(Lh);let n=Lh.x.toFixed(4),e=Lh.y.toFixed(4),t=Lh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function PM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ho).join(`
`)}function IM(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function LM(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Ho(n){return n!==""}function p0(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function m0(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var DM=/^[ \t]*#include +<([\w\d./]+)>/gm;function dd(n){return n.replace(DM,FM)}var UM=new Map;function FM(n,e){let t=Et[e];if(t===void 0){let i=UM.get(e);if(i!==void 0)t=Et[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return dd(t)}var kM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function g0(n){return n.replace(kM,NM)}function NM(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function v0(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function BM(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Fu?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Ic?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ji&&(e="SHADOWMAP_TYPE_VSM"),e}function OM(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case fr:case ur:e="ENVMAP_TYPE_CUBE";break;case Uo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function zM(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case ur:e="ENVMAP_MODE_REFRACTION";break}return e}function VM(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Bu:e="ENVMAP_BLENDING_MULTIPLY";break;case Rm:e="ENVMAP_BLENDING_MIX";break;case Pm:e="ENVMAP_BLENDING_ADD";break}return e}function HM(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function GM(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=BM(t),c=OM(t),h=zM(t),f=VM(t),u=HM(t),d=PM(t),m=IM(r),v=s.createProgram(),g,p,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ho).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ho).join(`
`),p.length>0&&(p+=`
`)):(g=[v0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ho).join(`
`),p=[v0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Li?"#define TONE_MAPPING":"",t.toneMapping!==Li?Et.tonemapping_pars_fragment:"",t.toneMapping!==Li?CM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Et.colorspace_pars_fragment,EM("linearToOutputTexel",t.outputColorSpace),RM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ho).join(`
`)),a=dd(a),a=p0(a,t),a=m0(a,t),o=dd(o),o=p0(o,t),o=m0(o,t),a=g0(a),o=g0(o),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Zu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Zu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=b+g+a,_=b+p+o,E=f0(s,s.VERTEX_SHADER,M),S=f0(s,s.FRAGMENT_SHADER,_);s.attachShader(v,E),s.attachShader(v,S),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function w(P){if(n.debug.checkShaderErrors){let F=s.getProgramInfoLog(v).trim(),k=s.getShaderInfoLog(E).trim(),z=s.getShaderInfoLog(S).trim(),Z=!0,ee=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(Z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,E,S);else{let he=d0(s,E,"vertex"),H=d0(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+F+`
`+he+`
`+H)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(k===""||z==="")&&(ee=!1);ee&&(P.diagnostics={runnable:Z,programLog:F,vertexShader:{log:k,prefix:g},fragmentShader:{log:z,prefix:p}})}s.deleteShader(E),s.deleteShader(S),A=new da(s,v),y=LM(s,v)}let A;this.getUniforms=function(){return A===void 0&&w(this),A};let y;this.getAttributes=function(){return y===void 0&&w(this),y};let x=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(v,SM)),x},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=wM++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=E,this.fragmentShader=S,this}var WM=0,pd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new md(e),t.set(e,i)),i}},md=class{constructor(e){this.id=WM++,this.code=e,this.usedTimes=0}};function XM(n,e,t,i,s,r,a){let o=new jr,l=new pd,c=new Set,h=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures,d=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(y){return c.add(y),y===0?"uv":`uv${y}`}function g(y,x,P,F,k){let z=F.fog,Z=k.geometry,ee=y.isMeshStandardMaterial?F.environment:null,he=(y.isMeshStandardMaterial?t:e).get(y.envMap||ee),H=he&&he.mapping===Uo?he.image.height:null,ue=m[y.type];y.precision!==null&&(d=s.getMaxPrecision(y.precision),d!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",d,"instead."));let be=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Ce=be!==void 0?be.length:0,Be=0;Z.morphAttributes.position!==void 0&&(Be=1),Z.morphAttributes.normal!==void 0&&(Be=2),Z.morphAttributes.color!==void 0&&(Be=3);let Oe,L,J,me;if(ue){let U=ji[ue];Oe=U.vertexShader,L=U.fragmentShader}else Oe=y.vertexShader,L=y.fragmentShader,l.update(y),J=l.getVertexShaderID(y),me=l.getFragmentShaderID(y);let ge=n.getRenderTarget(),K=n.state.buffers.depth.getReversed(),ve=k.isInstancedMesh===!0,Ae=k.isBatchedMesh===!0,ze=!!y.map,De=!!y.matcap,Se=!!he,R=!!y.aoMap,Ee=!!y.lightMap,xe=!!y.bumpMap,Re=!!y.normalMap,oe=!!y.displacementMap,Qe=!!y.emissiveMap,ce=!!y.metalnessMap,I=!!y.roughnessMap,T=y.anisotropy>0,q=y.clearcoat>0,ie=y.dispersion>0,we=y.iridescence>0,ne=y.sheen>0,et=y.transmission>0,He=T&&!!y.anisotropyMap,at=q&&!!y.clearcoatMap,st=q&&!!y.clearcoatNormalMap,Te=q&&!!y.clearcoatRoughnessMap,ke=we&&!!y.iridescenceMap,rt=we&&!!y.iridescenceThicknessMap,ft=ne&&!!y.sheenColorMap,Ye=ne&&!!y.sheenRoughnessMap,yt=!!y.specularMap,lt=!!y.specularColorMap,Rt=!!y.specularIntensityMap,W=et&&!!y.transmissionMap,Xe=et&&!!y.thicknessMap,le=!!y.gradientMap,ye=!!y.alphaMap,Ke=y.alphaTest>0,$e=!!y.alphaHash,B=!!y.extensions,se=Li;y.toneMapped&&(ge===null||ge.isXRRenderTarget===!0)&&(se=n.toneMapping);let D={shaderID:ue,shaderType:y.type,shaderName:y.name,vertexShader:Oe,fragmentShader:L,defines:y.defines,customVertexShaderID:J,customFragmentShaderID:me,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:d,batching:Ae,batchingColor:Ae&&k._colorsTexture!==null,instancing:ve,instancingColor:ve&&k.instanceColor!==null,instancingMorph:ve&&k.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ge===null?n.outputColorSpace:ge.isXRRenderTarget===!0?ge.texture.colorSpace:ir,alphaToCoverage:!!y.alphaToCoverage,map:ze,matcap:De,envMap:Se,envMapMode:Se&&he.mapping,envMapCubeUVHeight:H,aoMap:R,lightMap:Ee,bumpMap:xe,normalMap:Re,displacementMap:u&&oe,emissiveMap:Qe,normalMapObjectSpace:Re&&y.normalMapType===Um,normalMapTangentSpace:Re&&y.normalMapType===Yu,metalnessMap:ce,roughnessMap:I,anisotropy:T,anisotropyMap:He,clearcoat:q,clearcoatMap:at,clearcoatNormalMap:st,clearcoatRoughnessMap:Te,dispersion:ie,iridescence:we,iridescenceMap:ke,iridescenceThicknessMap:rt,sheen:ne,sheenColorMap:ft,sheenRoughnessMap:Ye,specularMap:yt,specularColorMap:lt,specularIntensityMap:Rt,transmission:et,transmissionMap:W,thicknessMap:Xe,gradientMap:le,opaque:y.transparent===!1&&y.blending===tr&&y.alphaToCoverage===!1,alphaMap:ye,alphaTest:Ke,alphaHash:$e,combine:y.combine,mapUv:ze&&v(y.map.channel),aoMapUv:R&&v(y.aoMap.channel),lightMapUv:Ee&&v(y.lightMap.channel),bumpMapUv:xe&&v(y.bumpMap.channel),normalMapUv:Re&&v(y.normalMap.channel),displacementMapUv:oe&&v(y.displacementMap.channel),emissiveMapUv:Qe&&v(y.emissiveMap.channel),metalnessMapUv:ce&&v(y.metalnessMap.channel),roughnessMapUv:I&&v(y.roughnessMap.channel),anisotropyMapUv:He&&v(y.anisotropyMap.channel),clearcoatMapUv:at&&v(y.clearcoatMap.channel),clearcoatNormalMapUv:st&&v(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Te&&v(y.clearcoatRoughnessMap.channel),iridescenceMapUv:ke&&v(y.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&v(y.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&v(y.sheenColorMap.channel),sheenRoughnessMapUv:Ye&&v(y.sheenRoughnessMap.channel),specularMapUv:yt&&v(y.specularMap.channel),specularColorMapUv:lt&&v(y.specularColorMap.channel),specularIntensityMapUv:Rt&&v(y.specularIntensityMap.channel),transmissionMapUv:W&&v(y.transmissionMap.channel),thicknessMapUv:Xe&&v(y.thicknessMap.channel),alphaMapUv:ye&&v(y.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(Re||T),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!Z.attributes.uv&&(ze||ye),fog:!!z,useFog:y.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:K,skinning:k.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:Ce,morphTextureStride:Be,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:se,decodeVideoTexture:ze&&y.map.isVideoTexture===!0&&Ut.getTransfer(y.map.colorSpace)===Xt,decodeVideoTextureEmissive:Qe&&y.emissiveMap.isVideoTexture===!0&&Ut.getTransfer(y.emissiveMap.colorSpace)===Xt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Pn,flipSided:y.side===Hn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:B&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(B&&y.extensions.multiDraw===!0||Ae)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return D.vertexUv1s=c.has(1),D.vertexUv2s=c.has(2),D.vertexUv3s=c.has(3),c.clear(),D}function p(y){let x=[];if(y.shaderID?x.push(y.shaderID):(x.push(y.customVertexShaderID),x.push(y.customFragmentShaderID)),y.defines!==void 0)for(let P in y.defines)x.push(P),x.push(y.defines[P]);return y.isRawShaderMaterial===!1&&(b(x,y),M(x,y),x.push(n.outputColorSpace)),x.push(y.customProgramCacheKey),x.join()}function b(y,x){y.push(x.precision),y.push(x.outputColorSpace),y.push(x.envMapMode),y.push(x.envMapCubeUVHeight),y.push(x.mapUv),y.push(x.alphaMapUv),y.push(x.lightMapUv),y.push(x.aoMapUv),y.push(x.bumpMapUv),y.push(x.normalMapUv),y.push(x.displacementMapUv),y.push(x.emissiveMapUv),y.push(x.metalnessMapUv),y.push(x.roughnessMapUv),y.push(x.anisotropyMapUv),y.push(x.clearcoatMapUv),y.push(x.clearcoatNormalMapUv),y.push(x.clearcoatRoughnessMapUv),y.push(x.iridescenceMapUv),y.push(x.iridescenceThicknessMapUv),y.push(x.sheenColorMapUv),y.push(x.sheenRoughnessMapUv),y.push(x.specularMapUv),y.push(x.specularColorMapUv),y.push(x.specularIntensityMapUv),y.push(x.transmissionMapUv),y.push(x.thicknessMapUv),y.push(x.combine),y.push(x.fogExp2),y.push(x.sizeAttenuation),y.push(x.morphTargetsCount),y.push(x.morphAttributeCount),y.push(x.numDirLights),y.push(x.numPointLights),y.push(x.numSpotLights),y.push(x.numSpotLightMaps),y.push(x.numHemiLights),y.push(x.numRectAreaLights),y.push(x.numDirLightShadows),y.push(x.numPointLightShadows),y.push(x.numSpotLightShadows),y.push(x.numSpotLightShadowsWithMaps),y.push(x.numLightProbes),y.push(x.shadowMapType),y.push(x.toneMapping),y.push(x.numClippingPlanes),y.push(x.numClipIntersection),y.push(x.depthPacking)}function M(y,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),y.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reverseDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),y.push(o.mask)}function _(y){let x=m[y.type],P;if(x){let F=ji[x];P=ms.clone(F.uniforms)}else P=y.uniforms;return P}function E(y,x){let P;for(let F=0,k=h.length;F<k;F++){let z=h[F];if(z.cacheKey===x){P=z,++P.usedTimes;break}}return P===void 0&&(P=new GM(n,x,y,r),h.push(P)),P}function S(y){if(--y.usedTimes===0){let x=h.indexOf(y);h[x]=h[h.length-1],h.pop(),y.destroy()}}function w(y){l.remove(y)}function A(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:_,acquireProgram:E,releaseProgram:S,releaseShaderCache:w,programs:h,dispose:A}}function qM(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function YM(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function x0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function y0(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(f,u,d,m,v,g){let p=n[e];return p===void 0?(p={id:f.id,object:f,geometry:u,material:d,groupOrder:m,renderOrder:f.renderOrder,z:v,group:g},n[e]=p):(p.id=f.id,p.object=f,p.geometry=u,p.material=d,p.groupOrder=m,p.renderOrder=f.renderOrder,p.z=v,p.group=g),e++,p}function o(f,u,d,m,v,g){let p=a(f,u,d,m,v,g);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):t.push(p)}function l(f,u,d,m,v,g){let p=a(f,u,d,m,v,g);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function c(f,u){t.length>1&&t.sort(f||YM),i.length>1&&i.sort(u||x0),s.length>1&&s.sort(u||x0)}function h(){for(let f=e,u=n.length;f<u;f++){let d=n[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function $M(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new y0,n.set(i,[a])):s>=r.length?(a=new y0,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function KM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new N,color:new ot};break;case"SpotLight":t={position:new N,direction:new N,color:new ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new ot,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new ot,groundColor:new ot};break;case"RectAreaLight":t={color:new ot,position:new N,halfWidth:new N,halfHeight:new N};break}return n[e.id]=t,t}}}function ZM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var JM=0;function jM(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function QM(n){let e=new KM,t=ZM(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new N);let s=new N,r=new Kt,a=new Kt;function o(c){let h=0,f=0,u=0;for(let y=0;y<9;y++)i.probe[y].set(0,0,0);let d=0,m=0,v=0,g=0,p=0,b=0,M=0,_=0,E=0,S=0,w=0;c.sort(jM);for(let y=0,x=c.length;y<x;y++){let P=c[y],F=P.color,k=P.intensity,z=P.distance,Z=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=F.r*k,f+=F.g*k,u+=F.b*k;else if(P.isLightProbe){for(let ee=0;ee<9;ee++)i.probe[ee].addScaledVector(P.sh.coefficients[ee],k);w++}else if(P.isDirectionalLight){let ee=e.get(P);if(ee.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let he=P.shadow,H=t.get(P);H.shadowIntensity=he.intensity,H.shadowBias=he.bias,H.shadowNormalBias=he.normalBias,H.shadowRadius=he.radius,H.shadowMapSize=he.mapSize,i.directionalShadow[d]=H,i.directionalShadowMap[d]=Z,i.directionalShadowMatrix[d]=P.shadow.matrix,b++}i.directional[d]=ee,d++}else if(P.isSpotLight){let ee=e.get(P);ee.position.setFromMatrixPosition(P.matrixWorld),ee.color.copy(F).multiplyScalar(k),ee.distance=z,ee.coneCos=Math.cos(P.angle),ee.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),ee.decay=P.decay,i.spot[v]=ee;let he=P.shadow;if(P.map&&(i.spotLightMap[E]=P.map,E++,he.updateMatrices(P),P.castShadow&&S++),i.spotLightMatrix[v]=he.matrix,P.castShadow){let H=t.get(P);H.shadowIntensity=he.intensity,H.shadowBias=he.bias,H.shadowNormalBias=he.normalBias,H.shadowRadius=he.radius,H.shadowMapSize=he.mapSize,i.spotShadow[v]=H,i.spotShadowMap[v]=Z,_++}v++}else if(P.isRectAreaLight){let ee=e.get(P);ee.color.copy(F).multiplyScalar(k),ee.halfWidth.set(P.width*.5,0,0),ee.halfHeight.set(0,P.height*.5,0),i.rectArea[g]=ee,g++}else if(P.isPointLight){let ee=e.get(P);if(ee.color.copy(P.color).multiplyScalar(P.intensity),ee.distance=P.distance,ee.decay=P.decay,P.castShadow){let he=P.shadow,H=t.get(P);H.shadowIntensity=he.intensity,H.shadowBias=he.bias,H.shadowNormalBias=he.normalBias,H.shadowRadius=he.radius,H.shadowMapSize=he.mapSize,H.shadowCameraNear=he.camera.near,H.shadowCameraFar=he.camera.far,i.pointShadow[m]=H,i.pointShadowMap[m]=Z,i.pointShadowMatrix[m]=P.shadow.matrix,M++}i.point[m]=ee,m++}else if(P.isHemisphereLight){let ee=e.get(P);ee.skyColor.copy(P.color).multiplyScalar(k),ee.groundColor.copy(P.groundColor).multiplyScalar(k),i.hemi[p]=ee,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=je.LTC_FLOAT_1,i.rectAreaLTC2=je.LTC_FLOAT_2):(i.rectAreaLTC1=je.LTC_HALF_1,i.rectAreaLTC2=je.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let A=i.hash;(A.directionalLength!==d||A.pointLength!==m||A.spotLength!==v||A.rectAreaLength!==g||A.hemiLength!==p||A.numDirectionalShadows!==b||A.numPointShadows!==M||A.numSpotShadows!==_||A.numSpotMaps!==E||A.numLightProbes!==w)&&(i.directional.length=d,i.spot.length=v,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=_+E-S,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=w,A.directionalLength=d,A.pointLength=m,A.spotLength=v,A.rectAreaLength=g,A.hemiLength=p,A.numDirectionalShadows=b,A.numPointShadows=M,A.numSpotShadows=_,A.numSpotMaps=E,A.numLightProbes=w,i.version=JM++)}function l(c,h){let f=0,u=0,d=0,m=0,v=0,g=h.matrixWorldInverse;for(let p=0,b=c.length;p<b;p++){let M=c[p];if(M.isDirectionalLight){let _=i.directional[f];_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),f++}else if(M.isSpotLight){let _=i.spot[d];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),d++}else if(M.isRectAreaLight){let _=i.rectArea[m];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),m++}else if(M.isPointLight){let _=i.point[u];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(g),u++}else if(M.isHemisphereLight){let _=i.hemi[v];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(g),v++}}}return{setup:o,setupView:l,state:i}}function _0(n){let e=new QM(n),t=[],i=[];function s(h){c.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function a(h){i.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function eb(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new _0(n),e.set(s,[o])):r>=a.length?(o=new _0(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var tb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,nb=`uniform sampler2D shadow_pass;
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
}`;function ib(n,e,t){let i=new ta,s=new Pe,r=new Pe,a=new rn,o=new yc({depthPacking:Dm}),l=new _c,c={},h=t.maxTextureSize,f={[hs]:Hn,[Hn]:hs,[Pn]:Pn},u=new Ft({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pe},radius:{value:4}},vertexShader:tb,fragmentShader:nb}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let m=new $t;m.setAttribute("position",new Nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new qt(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fu;let p=this.type;this.render=function(S,w,A){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;let y=n.getRenderTarget(),x=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),F=n.state;F.setBlending(Ii),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let k=p!==Ji&&this.type===Ji,z=p===Ji&&this.type!==Ji;for(let Z=0,ee=S.length;Z<ee;Z++){let he=S[Z],H=he.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",he,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let ue=H.getFrameExtents();if(s.multiply(ue),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ue.x),s.x=r.x*ue.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ue.y),s.y=r.y*ue.y,H.mapSize.y=r.y)),H.map===null||k===!0||z===!0){let Ce=this.type!==Ji?{minFilter:Kn,magFilter:Kn}:{};H.map!==null&&H.map.dispose(),H.map=new Rn(s.x,s.y,Ce),H.map.texture.name=he.name+".shadowMap",H.camera.updateProjectionMatrix()}n.setRenderTarget(H.map),n.clear();let be=H.getViewportCount();for(let Ce=0;Ce<be;Ce++){let Be=H.getViewport(Ce);a.set(r.x*Be.x,r.y*Be.y,r.x*Be.z,r.y*Be.w),F.viewport(a),H.updateMatrices(he,Ce),i=H.getFrustum(),_(w,A,H.camera,he,this.type)}H.isPointLightShadow!==!0&&this.type===Ji&&b(H,A),H.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(y,x,P)};function b(S,w){let A=e.update(v);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Rn(s.x,s.y)),u.uniforms.shadow_pass.value=S.map.texture,u.uniforms.resolution.value=S.mapSize,u.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(w,null,A,u,v,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(w,null,A,d,v,null)}function M(S,w,A,y){let x=null,P=A.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(P!==void 0)x=P;else if(x=A.isPointLight===!0?l:o,n.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let F=x.uuid,k=w.uuid,z=c[F];z===void 0&&(z={},c[F]=z);let Z=z[k];Z===void 0&&(Z=x.clone(),z[k]=Z,w.addEventListener("dispose",E)),x=Z}if(x.visible=w.visible,x.wireframe=w.wireframe,y===Ji?x.side=w.shadowSide!==null?w.shadowSide:w.side:x.side=w.shadowSide!==null?w.shadowSide:f[w.side],x.alphaMap=w.alphaMap,x.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,x.map=w.map,x.clipShadows=w.clipShadows,x.clippingPlanes=w.clippingPlanes,x.clipIntersection=w.clipIntersection,x.displacementMap=w.displacementMap,x.displacementScale=w.displacementScale,x.displacementBias=w.displacementBias,x.wireframeLinewidth=w.wireframeLinewidth,x.linewidth=w.linewidth,A.isPointLight===!0&&x.isMeshDistanceMaterial===!0){let F=n.properties.get(x);F.light=A}return x}function _(S,w,A,y,x){if(S.visible===!1)return;if(S.layers.test(w.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&x===Ji)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,S.matrixWorld);let k=e.update(S),z=S.material;if(Array.isArray(z)){let Z=k.groups;for(let ee=0,he=Z.length;ee<he;ee++){let H=Z[ee],ue=z[H.materialIndex];if(ue&&ue.visible){let be=M(S,ue,y,x);S.onBeforeShadow(n,S,w,A,k,be,H),n.renderBufferDirect(A,null,k,be,S,H),S.onAfterShadow(n,S,w,A,k,be,H)}}}else if(z.visible){let Z=M(S,z,y,x);S.onBeforeShadow(n,S,w,A,k,Z,null),n.renderBufferDirect(A,null,k,Z,S,null),S.onAfterShadow(n,S,w,A,k,Z,null)}}let F=S.children;for(let k=0,z=F.length;k<z;k++)_(F[k],w,A,y,x)}function E(S){S.target.removeEventListener("dispose",E);for(let A in c){let y=c[A],x=S.target.uuid;x in y&&(y[x].dispose(),delete y[x])}}}var sb={[Uc]:Fc,[kc]:Oc,[Nc]:zc,[nr]:Bc,[Fc]:Uc,[Oc]:kc,[zc]:Nc,[Bc]:nr};function rb(n,e){function t(){let W=!1,Xe=new rn,le=null,ye=new rn(0,0,0,0);return{setMask:function(Ke){le!==Ke&&!W&&(n.colorMask(Ke,Ke,Ke,Ke),le=Ke)},setLocked:function(Ke){W=Ke},setClear:function(Ke,$e,B,se,D){D===!0&&(Ke*=se,$e*=se,B*=se),Xe.set(Ke,$e,B,se),ye.equals(Xe)===!1&&(n.clearColor(Ke,$e,B,se),ye.copy(Xe))},reset:function(){W=!1,le=null,ye.set(-1,0,0,0)}}}function i(){let W=!1,Xe=!1,le=null,ye=null,Ke=null;return{setReversed:function($e){if(Xe!==$e){let B=e.get("EXT_clip_control");$e?B.clipControlEXT(B.LOWER_LEFT_EXT,B.ZERO_TO_ONE_EXT):B.clipControlEXT(B.LOWER_LEFT_EXT,B.NEGATIVE_ONE_TO_ONE_EXT),Xe=$e;let se=Ke;Ke=null,this.setClear(se)}},getReversed:function(){return Xe},setTest:function($e){$e?ge(n.DEPTH_TEST):K(n.DEPTH_TEST)},setMask:function($e){le!==$e&&!W&&(n.depthMask($e),le=$e)},setFunc:function($e){if(Xe&&($e=sb[$e]),ye!==$e){switch($e){case Uc:n.depthFunc(n.NEVER);break;case Fc:n.depthFunc(n.ALWAYS);break;case kc:n.depthFunc(n.LESS);break;case nr:n.depthFunc(n.LEQUAL);break;case Nc:n.depthFunc(n.EQUAL);break;case Bc:n.depthFunc(n.GEQUAL);break;case Oc:n.depthFunc(n.GREATER);break;case zc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ye=$e}},setLocked:function($e){W=$e},setClear:function($e){Ke!==$e&&(Xe&&($e=1-$e),n.clearDepth($e),Ke=$e)},reset:function(){W=!1,le=null,ye=null,Ke=null,Xe=!1}}}function s(){let W=!1,Xe=null,le=null,ye=null,Ke=null,$e=null,B=null,se=null,D=null;return{setTest:function(U){W||(U?ge(n.STENCIL_TEST):K(n.STENCIL_TEST))},setMask:function(U){Xe!==U&&!W&&(n.stencilMask(U),Xe=U)},setFunc:function(U,G,ae){(le!==U||ye!==G||Ke!==ae)&&(n.stencilFunc(U,G,ae),le=U,ye=G,Ke=ae)},setOp:function(U,G,ae){($e!==U||B!==G||se!==ae)&&(n.stencilOp(U,G,ae),$e=U,B=G,se=ae)},setLocked:function(U){W=U},setClear:function(U){D!==U&&(n.clearStencil(U),D=U)},reset:function(){W=!1,Xe=null,le=null,ye=null,Ke=null,$e=null,B=null,se=null,D=null}}}let r=new t,a=new i,o=new s,l=new WeakMap,c=new WeakMap,h={},f={},u=new WeakMap,d=[],m=null,v=!1,g=null,p=null,b=null,M=null,_=null,E=null,S=null,w=new ot(0,0,0),A=0,y=!1,x=null,P=null,F=null,k=null,z=null,Z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ee=!1,he=0,H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(he=parseFloat(/^WebGL (\d)/.exec(H)[1]),ee=he>=1):H.indexOf("OpenGL ES")!==-1&&(he=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),ee=he>=2);let ue=null,be={},Ce=n.getParameter(n.SCISSOR_BOX),Be=n.getParameter(n.VIEWPORT),Oe=new rn().fromArray(Ce),L=new rn().fromArray(Be);function J(W,Xe,le,ye){let Ke=new Uint8Array(4),$e=n.createTexture();n.bindTexture(W,$e),n.texParameteri(W,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(W,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let B=0;B<le;B++)W===n.TEXTURE_3D||W===n.TEXTURE_2D_ARRAY?n.texImage3D(Xe,0,n.RGBA,1,1,ye,0,n.RGBA,n.UNSIGNED_BYTE,Ke):n.texImage2D(Xe+B,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ke);return $e}let me={};me[n.TEXTURE_2D]=J(n.TEXTURE_2D,n.TEXTURE_2D,1),me[n.TEXTURE_CUBE_MAP]=J(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),me[n.TEXTURE_2D_ARRAY]=J(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),me[n.TEXTURE_3D]=J(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ge(n.DEPTH_TEST),a.setFunc(nr),xe(!1),Re(Uu),ge(n.CULL_FACE),R(Ii);function ge(W){h[W]!==!0&&(n.enable(W),h[W]=!0)}function K(W){h[W]!==!1&&(n.disable(W),h[W]=!1)}function ve(W,Xe){return f[W]!==Xe?(n.bindFramebuffer(W,Xe),f[W]=Xe,W===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=Xe),W===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=Xe),!0):!1}function Ae(W,Xe){let le=d,ye=!1;if(W){le=u.get(Xe),le===void 0&&(le=[],u.set(Xe,le));let Ke=W.textures;if(le.length!==Ke.length||le[0]!==n.COLOR_ATTACHMENT0){for(let $e=0,B=Ke.length;$e<B;$e++)le[$e]=n.COLOR_ATTACHMENT0+$e;le.length=Ke.length,ye=!0}}else le[0]!==n.BACK&&(le[0]=n.BACK,ye=!0);ye&&n.drawBuffers(le)}function ze(W){return m!==W?(n.useProgram(W),m=W,!0):!1}let De={[Ri]:n.FUNC_ADD,[pm]:n.FUNC_SUBTRACT,[mm]:n.FUNC_REVERSE_SUBTRACT};De[gm]=n.MIN,De[vm]=n.MAX;let Se={[Dc]:n.ZERO,[aa]:n.ONE,[xm]:n.SRC_COLOR,[nc]:n.SRC_ALPHA,[wm]:n.SRC_ALPHA_SATURATE,[bm]:n.DST_COLOR,[_m]:n.DST_ALPHA,[ym]:n.ONE_MINUS_SRC_COLOR,[ic]:n.ONE_MINUS_SRC_ALPHA,[Sm]:n.ONE_MINUS_DST_COLOR,[Mm]:n.ONE_MINUS_DST_ALPHA,[Tm]:n.CONSTANT_COLOR,[Am]:n.ONE_MINUS_CONSTANT_COLOR,[Em]:n.CONSTANT_ALPHA,[Cm]:n.ONE_MINUS_CONSTANT_ALPHA};function R(W,Xe,le,ye,Ke,$e,B,se,D,U){if(W===Ii){v===!0&&(K(n.BLEND),v=!1);return}if(v===!1&&(ge(n.BLEND),v=!0),W!==Lc){if(W!==g||U!==y){if((p!==Ri||_!==Ri)&&(n.blendEquation(n.FUNC_ADD),p=Ri,_=Ri),U)switch(W){case tr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case li:n.blendFunc(n.ONE,n.ONE);break;case ku:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Nu:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case tr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case li:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case ku:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Nu:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}b=null,M=null,E=null,S=null,w.set(0,0,0),A=0,g=W,y=U}return}Ke=Ke||Xe,$e=$e||le,B=B||ye,(Xe!==p||Ke!==_)&&(n.blendEquationSeparate(De[Xe],De[Ke]),p=Xe,_=Ke),(le!==b||ye!==M||$e!==E||B!==S)&&(n.blendFuncSeparate(Se[le],Se[ye],Se[$e],Se[B]),b=le,M=ye,E=$e,S=B),(se.equals(w)===!1||D!==A)&&(n.blendColor(se.r,se.g,se.b,D),w.copy(se),A=D),g=W,y=!1}function Ee(W,Xe){W.side===Pn?K(n.CULL_FACE):ge(n.CULL_FACE);let le=W.side===Hn;Xe&&(le=!le),xe(le),W.blending===tr&&W.transparent===!1?R(Ii):R(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),a.setFunc(W.depthFunc),a.setTest(W.depthTest),a.setMask(W.depthWrite),r.setMask(W.colorWrite);let ye=W.stencilWrite;o.setTest(ye),ye&&(o.setMask(W.stencilWriteMask),o.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),o.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),Qe(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?ge(n.SAMPLE_ALPHA_TO_COVERAGE):K(n.SAMPLE_ALPHA_TO_COVERAGE)}function xe(W){x!==W&&(W?n.frontFace(n.CW):n.frontFace(n.CCW),x=W)}function Re(W){W!==um?(ge(n.CULL_FACE),W!==P&&(W===Uu?n.cullFace(n.BACK):W===dm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):K(n.CULL_FACE),P=W}function oe(W){W!==F&&(ee&&n.lineWidth(W),F=W)}function Qe(W,Xe,le){W?(ge(n.POLYGON_OFFSET_FILL),(k!==Xe||z!==le)&&(n.polygonOffset(Xe,le),k=Xe,z=le)):K(n.POLYGON_OFFSET_FILL)}function ce(W){W?ge(n.SCISSOR_TEST):K(n.SCISSOR_TEST)}function I(W){W===void 0&&(W=n.TEXTURE0+Z-1),ue!==W&&(n.activeTexture(W),ue=W)}function T(W,Xe,le){le===void 0&&(ue===null?le=n.TEXTURE0+Z-1:le=ue);let ye=be[le];ye===void 0&&(ye={type:void 0,texture:void 0},be[le]=ye),(ye.type!==W||ye.texture!==Xe)&&(ue!==le&&(n.activeTexture(le),ue=le),n.bindTexture(W,Xe||me[W]),ye.type=W,ye.texture=Xe)}function q(){let W=be[ue];W!==void 0&&W.type!==void 0&&(n.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function ie(){try{n.compressedTexImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function we(){try{n.compressedTexImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ne(){try{n.texSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function et(){try{n.texSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function He(){try{n.compressedTexSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function at(){try{n.compressedTexSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function st(){try{n.texStorage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Te(){try{n.texStorage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ke(){try{n.texImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function rt(){try{n.texImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ft(W){Oe.equals(W)===!1&&(n.scissor(W.x,W.y,W.z,W.w),Oe.copy(W))}function Ye(W){L.equals(W)===!1&&(n.viewport(W.x,W.y,W.z,W.w),L.copy(W))}function yt(W,Xe){let le=c.get(Xe);le===void 0&&(le=new WeakMap,c.set(Xe,le));let ye=le.get(W);ye===void 0&&(ye=n.getUniformBlockIndex(Xe,W.name),le.set(W,ye))}function lt(W,Xe){let ye=c.get(Xe).get(W);l.get(Xe)!==ye&&(n.uniformBlockBinding(Xe,ye,W.__bindingPointIndex),l.set(Xe,ye))}function Rt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},ue=null,be={},f={},u=new WeakMap,d=[],m=null,v=!1,g=null,p=null,b=null,M=null,_=null,E=null,S=null,w=new ot(0,0,0),A=0,y=!1,x=null,P=null,F=null,k=null,z=null,Oe.set(0,0,n.canvas.width,n.canvas.height),L.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ge,disable:K,bindFramebuffer:ve,drawBuffers:Ae,useProgram:ze,setBlending:R,setMaterial:Ee,setFlipSided:xe,setCullFace:Re,setLineWidth:oe,setPolygonOffset:Qe,setScissorTest:ce,activeTexture:I,bindTexture:T,unbindTexture:q,compressedTexImage2D:ie,compressedTexImage3D:we,texImage2D:ke,texImage3D:rt,updateUBOMapping:yt,uniformBlockBinding:lt,texStorage2D:st,texStorage3D:Te,texSubImage2D:ne,texSubImage3D:et,compressedTexSubImage2D:He,compressedTexSubImage3D:at,scissor:ft,viewport:Ye,reset:Rt}}function ab(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Pe,h=new WeakMap,f,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,T){return d?new OffscreenCanvas(I,T):eo("canvas")}function v(I,T,q){let ie=1,we=ce(I);if((we.width>q||we.height>q)&&(ie=q/Math.max(we.width,we.height)),ie<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let ne=Math.floor(ie*we.width),et=Math.floor(ie*we.height);f===void 0&&(f=m(ne,et));let He=T?m(ne,et):f;return He.width=ne,He.height=et,He.getContext("2d").drawImage(I,0,0,ne,et),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+we.width+"x"+we.height+") to ("+ne+"x"+et+")."),He}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+we.width+"x"+we.height+")."),I;return I}function g(I){return I.generateMipmaps}function p(I){n.generateMipmap(I)}function b(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(I,T,q,ie,we=!1){if(I!==null){if(n[I]!==void 0)return n[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ne=T;if(T===n.RED&&(q===n.FLOAT&&(ne=n.R32F),q===n.HALF_FLOAT&&(ne=n.R16F),q===n.UNSIGNED_BYTE&&(ne=n.R8)),T===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&(ne=n.R8UI),q===n.UNSIGNED_SHORT&&(ne=n.R16UI),q===n.UNSIGNED_INT&&(ne=n.R32UI),q===n.BYTE&&(ne=n.R8I),q===n.SHORT&&(ne=n.R16I),q===n.INT&&(ne=n.R32I)),T===n.RG&&(q===n.FLOAT&&(ne=n.RG32F),q===n.HALF_FLOAT&&(ne=n.RG16F),q===n.UNSIGNED_BYTE&&(ne=n.RG8)),T===n.RG_INTEGER&&(q===n.UNSIGNED_BYTE&&(ne=n.RG8UI),q===n.UNSIGNED_SHORT&&(ne=n.RG16UI),q===n.UNSIGNED_INT&&(ne=n.RG32UI),q===n.BYTE&&(ne=n.RG8I),q===n.SHORT&&(ne=n.RG16I),q===n.INT&&(ne=n.RG32I)),T===n.RGB_INTEGER&&(q===n.UNSIGNED_BYTE&&(ne=n.RGB8UI),q===n.UNSIGNED_SHORT&&(ne=n.RGB16UI),q===n.UNSIGNED_INT&&(ne=n.RGB32UI),q===n.BYTE&&(ne=n.RGB8I),q===n.SHORT&&(ne=n.RGB16I),q===n.INT&&(ne=n.RGB32I)),T===n.RGBA_INTEGER&&(q===n.UNSIGNED_BYTE&&(ne=n.RGBA8UI),q===n.UNSIGNED_SHORT&&(ne=n.RGBA16UI),q===n.UNSIGNED_INT&&(ne=n.RGBA32UI),q===n.BYTE&&(ne=n.RGBA8I),q===n.SHORT&&(ne=n.RGBA16I),q===n.INT&&(ne=n.RGBA32I)),T===n.RGB&&q===n.UNSIGNED_INT_5_9_9_9_REV&&(ne=n.RGB9_E5),T===n.RGBA){let et=we?ja:Ut.getTransfer(ie);q===n.FLOAT&&(ne=n.RGBA32F),q===n.HALF_FLOAT&&(ne=n.RGBA16F),q===n.UNSIGNED_BYTE&&(ne=et===Xt?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT_4_4_4_4&&(ne=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&(ne=n.RGB5_A1)}return(ne===n.R16F||ne===n.R32F||ne===n.RG16F||ne===n.RG32F||ne===n.RGBA16F||ne===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function _(I,T){let q;return I?T===null||T===Us||T===la?q=n.DEPTH24_STENCIL8:T===Ui?q=n.DEPTH32F_STENCIL8:T===oa&&(q=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Us||T===la?q=n.DEPTH_COMPONENT24:T===Ui?q=n.DEPTH_COMPONENT32F:T===oa&&(q=n.DEPTH_COMPONENT16),q}function E(I,T){return g(I)===!0||I.isFramebufferTexture&&I.minFilter!==Kn&&I.minFilter!==zn?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function S(I){let T=I.target;T.removeEventListener("dispose",S),A(T),T.isVideoTexture&&h.delete(T)}function w(I){let T=I.target;T.removeEventListener("dispose",w),x(T)}function A(I){let T=i.get(I);if(T.__webglInit===void 0)return;let q=I.source,ie=u.get(q);if(ie){let we=ie[T.__cacheKey];we.usedTimes--,we.usedTimes===0&&y(I),Object.keys(ie).length===0&&u.delete(q)}i.remove(I)}function y(I){let T=i.get(I);n.deleteTexture(T.__webglTexture);let q=I.source,ie=u.get(q);delete ie[T.__cacheKey],a.memory.textures--}function x(I){let T=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(T.__webglFramebuffer[ie]))for(let we=0;we<T.__webglFramebuffer[ie].length;we++)n.deleteFramebuffer(T.__webglFramebuffer[ie][we]);else n.deleteFramebuffer(T.__webglFramebuffer[ie]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[ie])}else{if(Array.isArray(T.__webglFramebuffer))for(let ie=0;ie<T.__webglFramebuffer.length;ie++)n.deleteFramebuffer(T.__webglFramebuffer[ie]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ie=0;ie<T.__webglColorRenderbuffer.length;ie++)T.__webglColorRenderbuffer[ie]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[ie]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let q=I.textures;for(let ie=0,we=q.length;ie<we;ie++){let ne=i.get(q[ie]);ne.__webglTexture&&(n.deleteTexture(ne.__webglTexture),a.memory.textures--),i.remove(q[ie])}i.remove(I)}let P=0;function F(){P=0}function k(){let I=P;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),P+=1,I}function z(I){let T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function Z(I,T){let q=i.get(I);if(I.isVideoTexture&&oe(I),I.isRenderTargetTexture===!1&&I.version>0&&q.__version!==I.version){let ie=I.image;if(ie===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{L(q,I,T);return}}t.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+T)}function ee(I,T){let q=i.get(I);if(I.version>0&&q.__version!==I.version){L(q,I,T);return}t.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+T)}function he(I,T){let q=i.get(I);if(I.version>0&&q.__version!==I.version){L(q,I,T);return}t.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+T)}function H(I,T){let q=i.get(I);if(I.version>0&&q.__version!==I.version){J(q,I,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+T)}let ue={[Rs]:n.REPEAT,[Cs]:n.CLAMP_TO_EDGE,[sc]:n.MIRRORED_REPEAT},be={[Kn]:n.NEAREST,[Im]:n.NEAREST_MIPMAP_NEAREST,[Fo]:n.NEAREST_MIPMAP_LINEAR,[zn]:n.LINEAR,[Zc]:n.LINEAR_MIPMAP_NEAREST,[yi]:n.LINEAR_MIPMAP_LINEAR},Ce={[Fm]:n.NEVER,[Vm]:n.ALWAYS,[km]:n.LESS,[$u]:n.LEQUAL,[Nm]:n.EQUAL,[zm]:n.GEQUAL,[Bm]:n.GREATER,[Om]:n.NOTEQUAL};function Be(I,T){if(T.type===Ui&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===zn||T.magFilter===Zc||T.magFilter===Fo||T.magFilter===yi||T.minFilter===zn||T.minFilter===Zc||T.minFilter===Fo||T.minFilter===yi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,ue[T.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,ue[T.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,ue[T.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,be[T.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,be[T.minFilter]),T.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,Ce[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Kn||T.minFilter!==Fo&&T.minFilter!==yi||T.type===Ui&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let q=e.get("EXT_texture_filter_anisotropic");n.texParameterf(I,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Oe(I,T){let q=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",S));let ie=T.source,we=u.get(ie);we===void 0&&(we={},u.set(ie,we));let ne=z(T);if(ne!==I.__cacheKey){we[ne]===void 0&&(we[ne]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,q=!0),we[ne].usedTimes++;let et=we[I.__cacheKey];et!==void 0&&(we[I.__cacheKey].usedTimes--,et.usedTimes===0&&y(T)),I.__cacheKey=ne,I.__webglTexture=we[ne].texture}return q}function L(I,T,q){let ie=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ie=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ie=n.TEXTURE_3D);let we=Oe(I,T),ne=T.source;t.bindTexture(ie,I.__webglTexture,n.TEXTURE0+q);let et=i.get(ne);if(ne.version!==et.__version||we===!0){t.activeTexture(n.TEXTURE0+q);let He=Ut.getPrimaries(Ut.workingColorSpace),at=T.colorSpace===Fi?null:Ut.getPrimaries(T.colorSpace),st=T.colorSpace===Fi||He===at?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);let Te=v(T.image,!1,s.maxTextureSize);Te=Qe(T,Te);let ke=r.convert(T.format,T.colorSpace),rt=r.convert(T.type),ft=M(T.internalFormat,ke,rt,T.colorSpace,T.isVideoTexture);Be(ie,T);let Ye,yt=T.mipmaps,lt=T.isVideoTexture!==!0,Rt=et.__version===void 0||we===!0,W=ne.dataReady,Xe=E(T,Te);if(T.isDepthTexture)ft=_(T.format===ca,T.type),Rt&&(lt?t.texStorage2D(n.TEXTURE_2D,1,ft,Te.width,Te.height):t.texImage2D(n.TEXTURE_2D,0,ft,Te.width,Te.height,0,ke,rt,null));else if(T.isDataTexture)if(yt.length>0){lt&&Rt&&t.texStorage2D(n.TEXTURE_2D,Xe,ft,yt[0].width,yt[0].height);for(let le=0,ye=yt.length;le<ye;le++)Ye=yt[le],lt?W&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,Ye.width,Ye.height,ke,rt,Ye.data):t.texImage2D(n.TEXTURE_2D,le,ft,Ye.width,Ye.height,0,ke,rt,Ye.data);T.generateMipmaps=!1}else lt?(Rt&&t.texStorage2D(n.TEXTURE_2D,Xe,ft,Te.width,Te.height),W&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Te.width,Te.height,ke,rt,Te.data)):t.texImage2D(n.TEXTURE_2D,0,ft,Te.width,Te.height,0,ke,rt,Te.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){lt&&Rt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Xe,ft,yt[0].width,yt[0].height,Te.depth);for(let le=0,ye=yt.length;le<ye;le++)if(Ye=yt[le],T.format!==Jn)if(ke!==null)if(lt){if(W)if(T.layerUpdates.size>0){let Ke=id(Ye.width,Ye.height,T.format,T.type);for(let $e of T.layerUpdates){let B=Ye.data.subarray($e*Ke/Ye.data.BYTES_PER_ELEMENT,($e+1)*Ke/Ye.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,$e,Ye.width,Ye.height,1,ke,B)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,Ye.width,Ye.height,Te.depth,ke,Ye.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,le,ft,Ye.width,Ye.height,Te.depth,0,Ye.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else lt?W&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,Ye.width,Ye.height,Te.depth,ke,rt,Ye.data):t.texImage3D(n.TEXTURE_2D_ARRAY,le,ft,Ye.width,Ye.height,Te.depth,0,ke,rt,Ye.data)}else{lt&&Rt&&t.texStorage2D(n.TEXTURE_2D,Xe,ft,yt[0].width,yt[0].height);for(let le=0,ye=yt.length;le<ye;le++)Ye=yt[le],T.format!==Jn?ke!==null?lt?W&&t.compressedTexSubImage2D(n.TEXTURE_2D,le,0,0,Ye.width,Ye.height,ke,Ye.data):t.compressedTexImage2D(n.TEXTURE_2D,le,ft,Ye.width,Ye.height,0,Ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):lt?W&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,Ye.width,Ye.height,ke,rt,Ye.data):t.texImage2D(n.TEXTURE_2D,le,ft,Ye.width,Ye.height,0,ke,rt,Ye.data)}else if(T.isDataArrayTexture)if(lt){if(Rt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Xe,ft,Te.width,Te.height,Te.depth),W)if(T.layerUpdates.size>0){let le=id(Te.width,Te.height,T.format,T.type);for(let ye of T.layerUpdates){let Ke=Te.data.subarray(ye*le/Te.data.BYTES_PER_ELEMENT,(ye+1)*le/Te.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ye,Te.width,Te.height,1,ke,rt,Ke)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Te.width,Te.height,Te.depth,ke,rt,Te.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ft,Te.width,Te.height,Te.depth,0,ke,rt,Te.data);else if(T.isData3DTexture)lt?(Rt&&t.texStorage3D(n.TEXTURE_3D,Xe,ft,Te.width,Te.height,Te.depth),W&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Te.width,Te.height,Te.depth,ke,rt,Te.data)):t.texImage3D(n.TEXTURE_3D,0,ft,Te.width,Te.height,Te.depth,0,ke,rt,Te.data);else if(T.isFramebufferTexture){if(Rt)if(lt)t.texStorage2D(n.TEXTURE_2D,Xe,ft,Te.width,Te.height);else{let le=Te.width,ye=Te.height;for(let Ke=0;Ke<Xe;Ke++)t.texImage2D(n.TEXTURE_2D,Ke,ft,le,ye,0,ke,rt,null),le>>=1,ye>>=1}}else if(yt.length>0){if(lt&&Rt){let le=ce(yt[0]);t.texStorage2D(n.TEXTURE_2D,Xe,ft,le.width,le.height)}for(let le=0,ye=yt.length;le<ye;le++)Ye=yt[le],lt?W&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,ke,rt,Ye):t.texImage2D(n.TEXTURE_2D,le,ft,ke,rt,Ye);T.generateMipmaps=!1}else if(lt){if(Rt){let le=ce(Te);t.texStorage2D(n.TEXTURE_2D,Xe,ft,le.width,le.height)}W&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ke,rt,Te)}else t.texImage2D(n.TEXTURE_2D,0,ft,ke,rt,Te);g(T)&&p(ie),et.__version=ne.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function J(I,T,q){if(T.image.length!==6)return;let ie=Oe(I,T),we=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+q);let ne=i.get(we);if(we.version!==ne.__version||ie===!0){t.activeTexture(n.TEXTURE0+q);let et=Ut.getPrimaries(Ut.workingColorSpace),He=T.colorSpace===Fi?null:Ut.getPrimaries(T.colorSpace),at=T.colorSpace===Fi||et===He?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,at);let st=T.isCompressedTexture||T.image[0].isCompressedTexture,Te=T.image[0]&&T.image[0].isDataTexture,ke=[];for(let ye=0;ye<6;ye++)!st&&!Te?ke[ye]=v(T.image[ye],!0,s.maxCubemapSize):ke[ye]=Te?T.image[ye].image:T.image[ye],ke[ye]=Qe(T,ke[ye]);let rt=ke[0],ft=r.convert(T.format,T.colorSpace),Ye=r.convert(T.type),yt=M(T.internalFormat,ft,Ye,T.colorSpace),lt=T.isVideoTexture!==!0,Rt=ne.__version===void 0||ie===!0,W=we.dataReady,Xe=E(T,rt);Be(n.TEXTURE_CUBE_MAP,T);let le;if(st){lt&&Rt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Xe,yt,rt.width,rt.height);for(let ye=0;ye<6;ye++){le=ke[ye].mipmaps;for(let Ke=0;Ke<le.length;Ke++){let $e=le[Ke];T.format!==Jn?ft!==null?lt?W&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ke,0,0,$e.width,$e.height,ft,$e.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ke,yt,$e.width,$e.height,0,$e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):lt?W&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ke,0,0,$e.width,$e.height,ft,Ye,$e.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ke,yt,$e.width,$e.height,0,ft,Ye,$e.data)}}}else{if(le=T.mipmaps,lt&&Rt){le.length>0&&Xe++;let ye=ce(ke[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Xe,yt,ye.width,ye.height)}for(let ye=0;ye<6;ye++)if(Te){lt?W&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,ke[ye].width,ke[ye].height,ft,Ye,ke[ye].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,yt,ke[ye].width,ke[ye].height,0,ft,Ye,ke[ye].data);for(let Ke=0;Ke<le.length;Ke++){let B=le[Ke].image[ye].image;lt?W&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ke+1,0,0,B.width,B.height,ft,Ye,B.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ke+1,yt,B.width,B.height,0,ft,Ye,B.data)}}else{lt?W&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,ft,Ye,ke[ye]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,yt,ft,Ye,ke[ye]);for(let Ke=0;Ke<le.length;Ke++){let $e=le[Ke];lt?W&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ke+1,0,0,ft,Ye,$e.image[ye]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ke+1,yt,ft,Ye,$e.image[ye])}}}g(T)&&p(n.TEXTURE_CUBE_MAP),ne.__version=we.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function me(I,T,q,ie,we,ne){let et=r.convert(q.format,q.colorSpace),He=r.convert(q.type),at=M(q.internalFormat,et,He,q.colorSpace),st=i.get(T),Te=i.get(q);if(Te.__renderTarget=T,!st.__hasExternalTextures){let ke=Math.max(1,T.width>>ne),rt=Math.max(1,T.height>>ne);we===n.TEXTURE_3D||we===n.TEXTURE_2D_ARRAY?t.texImage3D(we,ne,at,ke,rt,T.depth,0,et,He,null):t.texImage2D(we,ne,at,ke,rt,0,et,He,null)}t.bindFramebuffer(n.FRAMEBUFFER,I),Re(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ie,we,Te.__webglTexture,0,xe(T)):(we===n.TEXTURE_2D||we>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&we<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ie,we,Te.__webglTexture,ne),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ge(I,T,q){if(n.bindRenderbuffer(n.RENDERBUFFER,I),T.depthBuffer){let ie=T.depthTexture,we=ie&&ie.isDepthTexture?ie.type:null,ne=_(T.stencilBuffer,we),et=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,He=xe(T);Re(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,He,ne,T.width,T.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,He,ne,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,ne,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,et,n.RENDERBUFFER,I)}else{let ie=T.textures;for(let we=0;we<ie.length;we++){let ne=ie[we],et=r.convert(ne.format,ne.colorSpace),He=r.convert(ne.type),at=M(ne.internalFormat,et,He,ne.colorSpace),st=xe(T);q&&Re(T)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,st,at,T.width,T.height):Re(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,st,at,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,at,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function K(I,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ie=i.get(T.depthTexture);ie.__renderTarget=T,(!ie.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),Z(T.depthTexture,0);let we=ie.__webglTexture,ne=xe(T);if(T.depthTexture.format===Kr)Re(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,we,0,ne):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,we,0);else if(T.depthTexture.format===ca)Re(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,we,0,ne):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,we,0);else throw new Error("Unknown depthTexture format")}function ve(I){let T=i.get(I),q=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){let ie=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ie){let we=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ie.removeEventListener("dispose",we)};ie.addEventListener("dispose",we),T.__depthDisposeCallback=we}T.__boundDepthTexture=ie}if(I.depthTexture&&!T.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");let ie=I.texture.mipmaps;ie&&ie.length>0?K(T.__webglFramebuffer[0],I):K(T.__webglFramebuffer,I)}else if(q){T.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[ie]),T.__webglDepthbuffer[ie]===void 0)T.__webglDepthbuffer[ie]=n.createRenderbuffer(),ge(T.__webglDepthbuffer[ie],I,!1);else{let we=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ne=T.__webglDepthbuffer[ie];n.bindRenderbuffer(n.RENDERBUFFER,ne),n.framebufferRenderbuffer(n.FRAMEBUFFER,we,n.RENDERBUFFER,ne)}}else{let ie=I.texture.mipmaps;if(ie&&ie.length>0?t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),ge(T.__webglDepthbuffer,I,!1);else{let we=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ne=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ne),n.framebufferRenderbuffer(n.FRAMEBUFFER,we,n.RENDERBUFFER,ne)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ae(I,T,q){let ie=i.get(I);T!==void 0&&me(ie.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&ve(I)}function ze(I){let T=I.texture,q=i.get(I),ie=i.get(T);I.addEventListener("dispose",w);let we=I.textures,ne=I.isWebGLCubeRenderTarget===!0,et=we.length>1;if(et||(ie.__webglTexture===void 0&&(ie.__webglTexture=n.createTexture()),ie.__version=T.version,a.memory.textures++),ne){q.__webglFramebuffer=[];for(let He=0;He<6;He++)if(T.mipmaps&&T.mipmaps.length>0){q.__webglFramebuffer[He]=[];for(let at=0;at<T.mipmaps.length;at++)q.__webglFramebuffer[He][at]=n.createFramebuffer()}else q.__webglFramebuffer[He]=n.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){q.__webglFramebuffer=[];for(let He=0;He<T.mipmaps.length;He++)q.__webglFramebuffer[He]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(et)for(let He=0,at=we.length;He<at;He++){let st=i.get(we[He]);st.__webglTexture===void 0&&(st.__webglTexture=n.createTexture(),a.memory.textures++)}if(I.samples>0&&Re(I)===!1){q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let He=0;He<we.length;He++){let at=we[He];q.__webglColorRenderbuffer[He]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[He]);let st=r.convert(at.format,at.colorSpace),Te=r.convert(at.type),ke=M(at.internalFormat,st,Te,at.colorSpace,I.isXRRenderTarget===!0),rt=xe(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,rt,ke,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+He,n.RENDERBUFFER,q.__webglColorRenderbuffer[He])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),ge(q.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ne){t.bindTexture(n.TEXTURE_CUBE_MAP,ie.__webglTexture),Be(n.TEXTURE_CUBE_MAP,T);for(let He=0;He<6;He++)if(T.mipmaps&&T.mipmaps.length>0)for(let at=0;at<T.mipmaps.length;at++)me(q.__webglFramebuffer[He][at],I,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+He,at);else me(q.__webglFramebuffer[He],I,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+He,0);g(T)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(et){for(let He=0,at=we.length;He<at;He++){let st=we[He],Te=i.get(st);t.bindTexture(n.TEXTURE_2D,Te.__webglTexture),Be(n.TEXTURE_2D,st),me(q.__webglFramebuffer,I,st,n.COLOR_ATTACHMENT0+He,n.TEXTURE_2D,0),g(st)&&p(n.TEXTURE_2D)}t.unbindTexture()}else{let He=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(He=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(He,ie.__webglTexture),Be(He,T),T.mipmaps&&T.mipmaps.length>0)for(let at=0;at<T.mipmaps.length;at++)me(q.__webglFramebuffer[at],I,T,n.COLOR_ATTACHMENT0,He,at);else me(q.__webglFramebuffer,I,T,n.COLOR_ATTACHMENT0,He,0);g(T)&&p(He),t.unbindTexture()}I.depthBuffer&&ve(I)}function De(I){let T=I.textures;for(let q=0,ie=T.length;q<ie;q++){let we=T[q];if(g(we)){let ne=b(I),et=i.get(we).__webglTexture;t.bindTexture(ne,et),p(ne),t.unbindTexture()}}}let Se=[],R=[];function Ee(I){if(I.samples>0){if(Re(I)===!1){let T=I.textures,q=I.width,ie=I.height,we=n.COLOR_BUFFER_BIT,ne=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,et=i.get(I),He=T.length>1;if(He)for(let st=0;st<T.length;st++)t.bindFramebuffer(n.FRAMEBUFFER,et.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+st,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,et.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+st,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,et.__webglMultisampledFramebuffer);let at=I.texture.mipmaps;at&&at.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,et.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,et.__webglFramebuffer);for(let st=0;st<T.length;st++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(we|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(we|=n.STENCIL_BUFFER_BIT)),He){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,et.__webglColorRenderbuffer[st]);let Te=i.get(T[st]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Te,0)}n.blitFramebuffer(0,0,q,ie,0,0,q,ie,we,n.NEAREST),l===!0&&(Se.length=0,R.length=0,Se.push(n.COLOR_ATTACHMENT0+st),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Se.push(ne),R.push(ne),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,R)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Se))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),He)for(let st=0;st<T.length;st++){t.bindFramebuffer(n.FRAMEBUFFER,et.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+st,n.RENDERBUFFER,et.__webglColorRenderbuffer[st]);let Te=i.get(T[st]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,et.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+st,n.TEXTURE_2D,Te,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,et.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let T=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function xe(I){return Math.min(s.maxSamples,I.samples)}function Re(I){let T=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function oe(I){let T=a.render.frame;h.get(I)!==T&&(h.set(I,T),I.update())}function Qe(I,T){let q=I.colorSpace,ie=I.format,we=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||q!==ir&&q!==Fi&&(Ut.getTransfer(q)===Xt?(ie!==Jn||we!==Di)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),T}function ce(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=F,this.setTexture2D=Z,this.setTexture2DArray=ee,this.setTexture3D=he,this.setTextureCube=H,this.rebindTextures=Ae,this.setupRenderTarget=ze,this.updateRenderTargetMipmap=De,this.updateMultisampleRenderTarget=Ee,this.setupDepthRenderbuffer=ve,this.setupFrameBufferTexture=me,this.useMultisampledRTT=Re}function ob(n,e){function t(i,s=Fi){let r,a=Ut.getTransfer(s);if(i===Di)return n.UNSIGNED_BYTE;if(i===jc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Qc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Hu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===zu)return n.BYTE;if(i===Vu)return n.SHORT;if(i===oa)return n.UNSIGNED_SHORT;if(i===Jc)return n.INT;if(i===Us)return n.UNSIGNED_INT;if(i===Ui)return n.FLOAT;if(i===Zn)return n.HALF_FLOAT;if(i===Gu)return n.ALPHA;if(i===Wu)return n.RGB;if(i===Jn)return n.RGBA;if(i===Kr)return n.DEPTH_COMPONENT;if(i===ca)return n.DEPTH_STENCIL;if(i===eh)return n.RED;if(i===th)return n.RED_INTEGER;if(i===Xu)return n.RG;if(i===nh)return n.RG_INTEGER;if(i===ih)return n.RGBA_INTEGER;if(i===ko||i===No||i===Bo||i===Oo)if(a===Xt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ko)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===No)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ko)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===No)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Bo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Oo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===sh||i===rh||i===ah||i===oh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===sh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===rh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ah)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===oh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===lh||i===ch||i===hh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===lh||i===ch)return a===Xt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===hh)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===fh||i===uh||i===dh||i===ph||i===mh||i===gh||i===vh||i===xh||i===yh||i===_h||i===Mh||i===bh||i===Sh||i===wh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===fh)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===uh)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===dh)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ph)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===mh)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===gh)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===vh)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===xh)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===yh)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===_h)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Mh)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===bh)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Sh)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===wh)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===zo||i===Th||i===Ah)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===zo)return a===Xt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Th)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ah)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===qu||i===Eh||i===Ch||i===Rh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===zo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Eh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ch)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Rh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===la?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var lb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cb=`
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

}`,gd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new Vn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Ft({vertexShader:lb,fragmentShader:cb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new qt(new Qt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},vd=class extends fs{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,m=null,v=new gd,g=t.getContextAttributes(),p=null,b=null,M=[],_=[],E=new Pe,S=null,w=new kn;w.viewport=new rn;let A=new kn;A.viewport=new rn;let y=[w,A],x=new Pc,P=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(L){let J=M[L];return J===void 0&&(J=new Qr,M[L]=J),J.getTargetRaySpace()},this.getControllerGrip=function(L){let J=M[L];return J===void 0&&(J=new Qr,M[L]=J),J.getGripSpace()},this.getHand=function(L){let J=M[L];return J===void 0&&(J=new Qr,M[L]=J),J.getHandSpace()};function k(L){let J=_.indexOf(L.inputSource);if(J===-1)return;let me=M[J];me!==void 0&&(me.update(L.inputSource,L.frame,c||a),me.dispatchEvent({type:L.type,data:L.inputSource}))}function z(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",Z);for(let L=0;L<M.length;L++){let J=_[L];J!==null&&(_[L]=null,M[L].disconnect(J))}P=null,F=null,v.reset(),e.setRenderTarget(p),d=null,u=null,f=null,s=null,b=null,Oe.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(L){r=L,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(L){o=L,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(L){c=L},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(L){if(s=L,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",z),s.addEventListener("inputsourceschange",Z),g.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(E),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let me=null,ge=null,K=null;g.depth&&(K=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,me=g.stencil?ca:Kr,ge=g.stencil?la:Us);let ve={colorFormat:t.RGBA8,depthFormat:K,scaleFactor:r};f=new XRWebGLBinding(s,t),u=f.createProjectionLayer(ve),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),b=new Rn(u.textureWidth,u.textureHeight,{format:Jn,type:Di,depthTexture:new co(u.textureWidth,u.textureHeight,ge,void 0,void 0,void 0,void 0,void 0,void 0,me),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let me={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,me),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new Rn(d.framebufferWidth,d.framebufferHeight,{format:Jn,type:Di,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Oe.setContext(s),Oe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function Z(L){for(let J=0;J<L.removed.length;J++){let me=L.removed[J],ge=_.indexOf(me);ge>=0&&(_[ge]=null,M[ge].disconnect(me))}for(let J=0;J<L.added.length;J++){let me=L.added[J],ge=_.indexOf(me);if(ge===-1){for(let ve=0;ve<M.length;ve++)if(ve>=_.length){_.push(me),ge=ve;break}else if(_[ve]===null){_[ve]=me,ge=ve;break}if(ge===-1)break}let K=M[ge];K&&K.connect(me)}}let ee=new N,he=new N;function H(L,J,me){ee.setFromMatrixPosition(J.matrixWorld),he.setFromMatrixPosition(me.matrixWorld);let ge=ee.distanceTo(he),K=J.projectionMatrix.elements,ve=me.projectionMatrix.elements,Ae=K[14]/(K[10]-1),ze=K[14]/(K[10]+1),De=(K[9]+1)/K[5],Se=(K[9]-1)/K[5],R=(K[8]-1)/K[0],Ee=(ve[8]+1)/ve[0],xe=Ae*R,Re=Ae*Ee,oe=ge/(-R+Ee),Qe=oe*-R;if(J.matrixWorld.decompose(L.position,L.quaternion,L.scale),L.translateX(Qe),L.translateZ(oe),L.matrixWorld.compose(L.position,L.quaternion,L.scale),L.matrixWorldInverse.copy(L.matrixWorld).invert(),K[10]===-1)L.projectionMatrix.copy(J.projectionMatrix),L.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{let ce=Ae+oe,I=ze+oe,T=xe-Qe,q=Re+(ge-Qe),ie=De*ze/I*ce,we=Se*ze/I*ce;L.projectionMatrix.makePerspective(T,q,ie,we,ce,I),L.projectionMatrixInverse.copy(L.projectionMatrix).invert()}}function ue(L,J){J===null?L.matrixWorld.copy(L.matrix):L.matrixWorld.multiplyMatrices(J.matrixWorld,L.matrix),L.matrixWorldInverse.copy(L.matrixWorld).invert()}this.updateCamera=function(L){if(s===null)return;let J=L.near,me=L.far;v.texture!==null&&(v.depthNear>0&&(J=v.depthNear),v.depthFar>0&&(me=v.depthFar)),x.near=A.near=w.near=J,x.far=A.far=w.far=me,(P!==x.near||F!==x.far)&&(s.updateRenderState({depthNear:x.near,depthFar:x.far}),P=x.near,F=x.far),w.layers.mask=L.layers.mask|2,A.layers.mask=L.layers.mask|4,x.layers.mask=w.layers.mask|A.layers.mask;let ge=L.parent,K=x.cameras;ue(x,ge);for(let ve=0;ve<K.length;ve++)ue(K[ve],ge);K.length===2?H(x,w,A):x.projectionMatrix.copy(w.projectionMatrix),be(L,x,ge)};function be(L,J,me){me===null?L.matrix.copy(J.matrixWorld):(L.matrix.copy(me.matrixWorld),L.matrix.invert(),L.matrix.multiply(J.matrixWorld)),L.matrix.decompose(L.position,L.quaternion,L.scale),L.updateMatrixWorld(!0),L.projectionMatrix.copy(J.projectionMatrix),L.projectionMatrixInverse.copy(J.projectionMatrixInverse),L.isPerspectiveCamera&&(L.fov=Zr*2*Math.atan(1/L.projectionMatrix.elements[5]),L.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(L){l=L,u!==null&&(u.fixedFoveation=L),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=L)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(x)};let Ce=null;function Be(L,J){if(h=J.getViewerPose(c||a),m=J,h!==null){let me=h.views;d!==null&&(e.setRenderTargetFramebuffer(b,d.framebuffer),e.setRenderTarget(b));let ge=!1;me.length!==x.cameras.length&&(x.cameras.length=0,ge=!0);for(let Ae=0;Ae<me.length;Ae++){let ze=me[Ae],De=null;if(d!==null)De=d.getViewport(ze);else{let R=f.getViewSubImage(u,ze);De=R.viewport,Ae===0&&(e.setRenderTargetTextures(b,R.colorTexture,R.depthStencilTexture),e.setRenderTarget(b))}let Se=y[Ae];Se===void 0&&(Se=new kn,Se.layers.enable(Ae),Se.viewport=new rn,y[Ae]=Se),Se.matrix.fromArray(ze.transform.matrix),Se.matrix.decompose(Se.position,Se.quaternion,Se.scale),Se.projectionMatrix.fromArray(ze.projectionMatrix),Se.projectionMatrixInverse.copy(Se.projectionMatrix).invert(),Se.viewport.set(De.x,De.y,De.width,De.height),Ae===0&&(x.matrix.copy(Se.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),ge===!0&&x.cameras.push(Se)}let K=s.enabledFeatures;if(K&&K.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&f){let Ae=f.getDepthInformation(me[0]);Ae&&Ae.isValid&&Ae.texture&&v.init(e,Ae,s.renderState)}}for(let me=0;me<M.length;me++){let ge=_[me],K=M[me];ge!==null&&K!==void 0&&K.update(ge,J,c||a)}Ce&&Ce(L,J),J.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:J}),m=null}let Oe=new M0;Oe.setAnimationLoop(Be),this.setAnimationLoop=function(L){Ce=L},this.dispose=function(){}}},gr=new si,hb=new Kt;function fb(n,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,Qu(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,b,M,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),f(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&d(g,p,_)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),v(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,b,M):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Hn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Hn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let b=e.get(p),M=b.envMap,_=b.envMapRotation;M&&(g.envMap.value=M,gr.copy(_),gr.x*=-1,gr.y*=-1,gr.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(gr.y*=-1,gr.z*=-1),g.envMapRotation.value.setFromMatrix4(hb.makeRotationFromEuler(gr)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,b,M){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*b,g.scale.value=M*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function f(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,b){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Hn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){let b=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function ub(n,e,t,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,M){let _=M.program;i.uniformBlockBinding(b,_)}function c(b,M){let _=s[b.id];_===void 0&&(m(b),_=h(b),s[b.id]=_,b.addEventListener("dispose",g));let E=M.program;i.updateUBOMapping(b,E);let S=e.render.frame;r[b.id]!==S&&(u(b),r[b.id]=S)}function h(b){let M=f();b.__bindingPointIndex=M;let _=n.createBuffer(),E=b.__size,S=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,E,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,_),_}function f(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(b){let M=s[b.id],_=b.uniforms,E=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let S=0,w=_.length;S<w;S++){let A=Array.isArray(_[S])?_[S]:[_[S]];for(let y=0,x=A.length;y<x;y++){let P=A[y];if(d(P,S,y,E)===!0){let F=P.__offset,k=Array.isArray(P.value)?P.value:[P.value],z=0;for(let Z=0;Z<k.length;Z++){let ee=k[Z],he=v(ee);typeof ee=="number"||typeof ee=="boolean"?(P.__data[0]=ee,n.bufferSubData(n.UNIFORM_BUFFER,F+z,P.__data)):ee.isMatrix3?(P.__data[0]=ee.elements[0],P.__data[1]=ee.elements[1],P.__data[2]=ee.elements[2],P.__data[3]=0,P.__data[4]=ee.elements[3],P.__data[5]=ee.elements[4],P.__data[6]=ee.elements[5],P.__data[7]=0,P.__data[8]=ee.elements[6],P.__data[9]=ee.elements[7],P.__data[10]=ee.elements[8],P.__data[11]=0):(ee.toArray(P.__data,z),z+=he.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,F,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(b,M,_,E){let S=b.value,w=M+"_"+_;if(E[w]===void 0)return typeof S=="number"||typeof S=="boolean"?E[w]=S:E[w]=S.clone(),!0;{let A=E[w];if(typeof S=="number"||typeof S=="boolean"){if(A!==S)return E[w]=S,!0}else if(A.equals(S)===!1)return A.copy(S),!0}return!1}function m(b){let M=b.uniforms,_=0,E=16;for(let w=0,A=M.length;w<A;w++){let y=Array.isArray(M[w])?M[w]:[M[w]];for(let x=0,P=y.length;x<P;x++){let F=y[x],k=Array.isArray(F.value)?F.value:[F.value];for(let z=0,Z=k.length;z<Z;z++){let ee=k[z],he=v(ee),H=_%E,ue=H%he.boundary,be=H+ue;_+=ue,be!==0&&E-be<he.storage&&(_+=E-be),F.__data=new Float32Array(he.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=_,_+=he.storage}}}let S=_%E;return S>0&&(_+=E-S),b.__size=_,b.__cache={},this}function v(b){let M={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(M.boundary=4,M.storage=4):b.isVector2?(M.boundary=8,M.storage=8):b.isVector3||b.isColor?(M.boundary=16,M.storage=12):b.isVector4?(M.boundary=16,M.storage=16):b.isMatrix3?(M.boundary=48,M.storage=48):b.isMatrix4?(M.boundary=64,M.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),M}function g(b){let M=b.target;M.removeEventListener("dispose",g);let _=a.indexOf(M.__bindingPointIndex);a.splice(_,1),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let b in s)n.deleteBuffer(s[b]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Dh=class{constructor(e={}){let{canvas:t=Hm(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=a;let m=new Uint32Array(4),v=new Int32Array(4),g=null,p=null,b=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Li,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,E=!1;this._outputColorSpace=xn;let S=0,w=0,A=null,y=-1,x=null,P=new rn,F=new rn,k=null,z=new ot(0),Z=0,ee=t.width,he=t.height,H=1,ue=null,be=null,Ce=new rn(0,0,ee,he),Be=new rn(0,0,ee,he),Oe=!1,L=new ta,J=!1,me=!1,ge=new Kt,K=new Kt,ve=new N,Ae=new rn,ze={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},De=!1;function Se(){return A===null?H:1}let R=i;function Ee(C,O){return t.getContext(C,O)}try{let C={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"176"}`),t.addEventListener("webglcontextlost",ye,!1),t.addEventListener("webglcontextrestored",Ke,!1),t.addEventListener("webglcontextcreationerror",$e,!1),R===null){let O="webgl2";if(R=Ee(O,C),R===null)throw Ee(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let xe,Re,oe,Qe,ce,I,T,q,ie,we,ne,et,He,at,st,Te,ke,rt,ft,Ye,yt,lt,Rt,W;function Xe(){xe=new P2(R),xe.init(),lt=new ob(R,xe),Re=new S2(R,xe,e,lt),oe=new rb(R,xe),Re.reverseDepthBuffer&&u&&oe.buffers.depth.setReversed(!0),Qe=new D2(R),ce=new qM,I=new ab(R,xe,oe,ce,Re,lt,Qe),T=new T2(_),q=new R2(_),ie=new Ox(R),Rt=new M2(R,ie),we=new I2(R,ie,Qe,Rt),ne=new F2(R,we,ie,Qe),ft=new U2(R,Re,I),Te=new w2(ce),et=new XM(_,T,q,xe,Re,Rt,Te),He=new fb(_,ce),at=new $M,st=new eb(xe),rt=new _2(_,T,q,oe,ne,d,l),ke=new ib(_,ne,Re),W=new ub(R,Qe,Re,oe),Ye=new b2(R,xe,Qe),yt=new L2(R,xe,Qe),Qe.programs=et.programs,_.capabilities=Re,_.extensions=xe,_.properties=ce,_.renderLists=at,_.shadowMap=ke,_.state=oe,_.info=Qe}Xe();let le=new vd(_,R);this.xr=le,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let C=xe.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=xe.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(C){C!==void 0&&(H=C,this.setSize(ee,he,!1))},this.getSize=function(C){return C.set(ee,he)},this.setSize=function(C,O,Q=!0){if(le.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ee=C,he=O,t.width=Math.floor(C*H),t.height=Math.floor(O*H),Q===!0&&(t.style.width=C+"px",t.style.height=O+"px"),this.setViewport(0,0,C,O)},this.getDrawingBufferSize=function(C){return C.set(ee*H,he*H).floor()},this.setDrawingBufferSize=function(C,O,Q){ee=C,he=O,H=Q,t.width=Math.floor(C*Q),t.height=Math.floor(O*Q),this.setViewport(0,0,C,O)},this.getCurrentViewport=function(C){return C.copy(P)},this.getViewport=function(C){return C.copy(Ce)},this.setViewport=function(C,O,Q,te){C.isVector4?Ce.set(C.x,C.y,C.z,C.w):Ce.set(C,O,Q,te),oe.viewport(P.copy(Ce).multiplyScalar(H).round())},this.getScissor=function(C){return C.copy(Be)},this.setScissor=function(C,O,Q,te){C.isVector4?Be.set(C.x,C.y,C.z,C.w):Be.set(C,O,Q,te),oe.scissor(F.copy(Be).multiplyScalar(H).round())},this.getScissorTest=function(){return Oe},this.setScissorTest=function(C){oe.setScissorTest(Oe=C)},this.setOpaqueSort=function(C){ue=C},this.setTransparentSort=function(C){be=C},this.getClearColor=function(C){return C.copy(rt.getClearColor())},this.setClearColor=function(){rt.setClearColor(...arguments)},this.getClearAlpha=function(){return rt.getClearAlpha()},this.setClearAlpha=function(){rt.setClearAlpha(...arguments)},this.clear=function(C=!0,O=!0,Q=!0){let te=0;if(C){let X=!1;if(A!==null){let de=A.texture.format;X=de===ih||de===nh||de===th}if(X){let de=A.texture.type,Me=de===Di||de===Us||de===oa||de===la||de===jc||de===Qc,_e=rt.getClearColor(),Ue=rt.getClearAlpha(),ct=_e.r,it=_e.g,nt=_e.b;Me?(m[0]=ct,m[1]=it,m[2]=nt,m[3]=Ue,R.clearBufferuiv(R.COLOR,0,m)):(v[0]=ct,v[1]=it,v[2]=nt,v[3]=Ue,R.clearBufferiv(R.COLOR,0,v))}else te|=R.COLOR_BUFFER_BIT}O&&(te|=R.DEPTH_BUFFER_BIT),Q&&(te|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(te)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ye,!1),t.removeEventListener("webglcontextrestored",Ke,!1),t.removeEventListener("webglcontextcreationerror",$e,!1),rt.dispose(),at.dispose(),st.dispose(),ce.dispose(),T.dispose(),q.dispose(),ne.dispose(),Rt.dispose(),W.dispose(),et.dispose(),le.dispose(),le.removeEventListener("sessionstart",Ie),le.removeEventListener("sessionend",pe),j.stop()};function ye(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Ke(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let C=Qe.autoReset,O=ke.enabled,Q=ke.autoUpdate,te=ke.needsUpdate,X=ke.type;Xe(),Qe.autoReset=C,ke.enabled=O,ke.autoUpdate=Q,ke.needsUpdate=te,ke.type=X}function $e(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function B(C){let O=C.target;O.removeEventListener("dispose",B),se(O)}function se(C){D(C),ce.remove(C)}function D(C){let O=ce.get(C).programs;O!==void 0&&(O.forEach(function(Q){et.releaseProgram(Q)}),C.isShaderMaterial&&et.releaseShaderCache(C))}this.renderBufferDirect=function(C,O,Q,te,X,de){O===null&&(O=ze);let Me=X.isMesh&&X.matrixWorld.determinant()<0,_e=St(C,O,Q,te,X);oe.setMaterial(te,Me);let Ue=Q.index,ct=1;if(te.wireframe===!0){if(Ue=we.getWireframeAttribute(Q),Ue===void 0)return;ct=2}let it=Q.drawRange,nt=Q.attributes.position,ht=it.start*ct,vt=(it.start+it.count)*ct;de!==null&&(ht=Math.max(ht,de.start*ct),vt=Math.min(vt,(de.start+de.count)*ct)),Ue!==null?(ht=Math.max(ht,0),vt=Math.min(vt,Ue.count)):nt!=null&&(ht=Math.max(ht,0),vt=Math.min(vt,nt.count));let tn=vt-ht;if(tn<0||tn===1/0)return;Rt.setup(X,te,_e,Q,Ue);let Gt,It=Ye;if(Ue!==null&&(Gt=ie.get(Ue),It=yt,It.setIndex(Gt)),X.isMesh)te.wireframe===!0?(oe.setLineWidth(te.wireframeLinewidth*Se()),It.setMode(R.LINES)):It.setMode(R.TRIANGLES);else if(X.isLine){let mt=te.linewidth;mt===void 0&&(mt=1),oe.setLineWidth(mt*Se()),X.isLineSegments?It.setMode(R.LINES):X.isLineLoop?It.setMode(R.LINE_LOOP):It.setMode(R.LINE_STRIP)}else X.isPoints?It.setMode(R.POINTS):X.isSprite&&It.setMode(R.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)Vo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),It.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(xe.get("WEBGL_multi_draw"))It.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let mt=X._multiDrawStarts,un=X._multiDrawCounts,Tt=X._multiDrawCount,Y=Ue?ie.get(Ue).bytesPerElement:1,$=ce.get(te).currentProgram.getUniforms();for(let fe=0;fe<Tt;fe++)$.setValue(R,"_gl_DrawID",fe),It.render(mt[fe]/Y,un[fe])}else if(X.isInstancedMesh)It.renderInstances(ht,tn,X.count);else if(Q.isInstancedBufferGeometry){let mt=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,un=Math.min(Q.instanceCount,mt);It.renderInstances(ht,tn,un)}else It.render(ht,tn)};function U(C,O,Q){C.transparent===!0&&C.side===Pn&&C.forceSinglePass===!1?(C.side=Hn,C.needsUpdate=!0,qe(C,O,Q),C.side=hs,C.needsUpdate=!0,qe(C,O,Q),C.side=Pn):qe(C,O,Q)}this.compile=function(C,O,Q=null){Q===null&&(Q=C),p=st.get(Q),p.init(O),M.push(p),Q.traverseVisible(function(X){X.isLight&&X.layers.test(O.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),C!==Q&&C.traverseVisible(function(X){X.isLight&&X.layers.test(O.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),p.setupLights();let te=new Set;return C.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let de=X.material;if(de)if(Array.isArray(de))for(let Me=0;Me<de.length;Me++){let _e=de[Me];U(_e,Q,X),te.add(_e)}else U(de,Q,X),te.add(de)}),p=M.pop(),te},this.compileAsync=function(C,O,Q=null){let te=this.compile(C,O,Q);return new Promise(X=>{function de(){if(te.forEach(function(Me){ce.get(Me).currentProgram.isReady()&&te.delete(Me)}),te.size===0){X(C);return}setTimeout(de,10)}xe.get("KHR_parallel_shader_compile")!==null?de():setTimeout(de,10)})};let G=null;function ae(C){G&&G(C)}function Ie(){j.stop()}function pe(){j.start()}let j=new M0;j.setAnimationLoop(ae),typeof self<"u"&&j.setContext(self),this.setAnimationLoop=function(C){G=C,le.setAnimationLoop(C),C===null?j.stop():j.start()},le.addEventListener("sessionstart",Ie),le.addEventListener("sessionend",pe),this.render=function(C,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(le.cameraAutoUpdate===!0&&le.updateCamera(O),O=le.getCamera()),C.isScene===!0&&C.onBeforeRender(_,C,O,A),p=st.get(C,M.length),p.init(O),M.push(p),K.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),L.setFromProjectionMatrix(K),me=this.localClippingEnabled,J=Te.init(this.clippingPlanes,me),g=at.get(C,b.length),g.init(),b.push(g),le.enabled===!0&&le.isPresenting===!0){let de=_.xr.getDepthSensingMesh();de!==null&&Ge(de,O,-1/0,_.sortObjects)}Ge(C,O,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(ue,be),De=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,De&&rt.addToRenderList(g,C),this.info.render.frame++,J===!0&&Te.beginShadows();let Q=p.state.shadowsArray;ke.render(Q,C,O),J===!0&&Te.endShadows(),this.info.autoReset===!0&&this.info.reset();let te=g.opaque,X=g.transmissive;if(p.setupLights(),O.isArrayCamera){let de=O.cameras;if(X.length>0)for(let Me=0,_e=de.length;Me<_e;Me++){let Ue=de[Me];Ze(te,X,C,Ue)}De&&rt.render(C);for(let Me=0,_e=de.length;Me<_e;Me++){let Ue=de[Me];Le(g,C,Ue,Ue.viewport)}}else X.length>0&&Ze(te,X,C,O),De&&rt.render(C),Le(g,C,O);A!==null&&w===0&&(I.updateMultisampleRenderTarget(A),I.updateRenderTargetMipmap(A)),C.isScene===!0&&C.onAfterRender(_,C,O),Rt.resetDefaultState(),y=-1,x=null,M.pop(),M.length>0?(p=M[M.length-1],J===!0&&Te.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?g=b[b.length-1]:g=null};function Ge(C,O,Q,te){if(C.visible===!1)return;if(C.layers.test(O.layers)){if(C.isGroup)Q=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(O);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||L.intersectsSprite(C)){te&&Ae.setFromMatrixPosition(C.matrixWorld).applyMatrix4(K);let Me=ne.update(C),_e=C.material;_e.visible&&g.push(C,Me,_e,Q,Ae.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||L.intersectsObject(C))){let Me=ne.update(C),_e=C.material;if(te&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Ae.copy(C.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),Ae.copy(Me.boundingSphere.center)),Ae.applyMatrix4(C.matrixWorld).applyMatrix4(K)),Array.isArray(_e)){let Ue=Me.groups;for(let ct=0,it=Ue.length;ct<it;ct++){let nt=Ue[ct],ht=_e[nt.materialIndex];ht&&ht.visible&&g.push(C,Me,ht,Q,Ae.z,nt)}}else _e.visible&&g.push(C,Me,_e,Q,Ae.z,null)}}let de=C.children;for(let Me=0,_e=de.length;Me<_e;Me++)Ge(de[Me],O,Q,te)}function Le(C,O,Q,te){let X=C.opaque,de=C.transmissive,Me=C.transparent;p.setupLightsView(Q),J===!0&&Te.setGlobalState(_.clippingPlanes,Q),te&&oe.viewport(P.copy(te)),X.length>0&&tt(X,O,Q),de.length>0&&tt(de,O,Q),Me.length>0&&tt(Me,O,Q),oe.buffers.depth.setTest(!0),oe.buffers.depth.setMask(!0),oe.buffers.color.setMask(!0),oe.setPolygonOffset(!1)}function Ze(C,O,Q,te){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[te.id]===void 0&&(p.state.transmissionRenderTarget[te.id]=new Rn(1,1,{generateMipmaps:!0,type:xe.has("EXT_color_buffer_half_float")||xe.has("EXT_color_buffer_float")?Zn:Di,minFilter:yi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ut.workingColorSpace}));let de=p.state.transmissionRenderTarget[te.id],Me=te.viewport||P;de.setSize(Me.z*_.transmissionResolutionScale,Me.w*_.transmissionResolutionScale);let _e=_.getRenderTarget();_.setRenderTarget(de),_.getClearColor(z),Z=_.getClearAlpha(),Z<1&&_.setClearColor(16777215,.5),_.clear(),De&&rt.render(Q);let Ue=_.toneMapping;_.toneMapping=Li;let ct=te.viewport;if(te.viewport!==void 0&&(te.viewport=void 0),p.setupLightsView(te),J===!0&&Te.setGlobalState(_.clippingPlanes,te),tt(C,Q,te),I.updateMultisampleRenderTarget(de),I.updateRenderTargetMipmap(de),xe.has("WEBGL_multisampled_render_to_texture")===!1){let it=!1;for(let nt=0,ht=O.length;nt<ht;nt++){let vt=O[nt],tn=vt.object,Gt=vt.geometry,It=vt.material,mt=vt.group;if(It.side===Pn&&tn.layers.test(te.layers)){let un=It.side;It.side=Hn,It.needsUpdate=!0,gt(tn,Q,te,Gt,It,mt),It.side=un,It.needsUpdate=!0,it=!0}}it===!0&&(I.updateMultisampleRenderTarget(de),I.updateRenderTargetMipmap(de))}_.setRenderTarget(_e),_.setClearColor(z,Z),ct!==void 0&&(te.viewport=ct),_.toneMapping=Ue}function tt(C,O,Q){let te=O.isScene===!0?O.overrideMaterial:null;for(let X=0,de=C.length;X<de;X++){let Me=C[X],_e=Me.object,Ue=Me.geometry,ct=Me.group,it=Me.material;it.allowOverride===!0&&te!==null&&(it=te),_e.layers.test(Q.layers)&&gt(_e,O,Q,Ue,it,ct)}}function gt(C,O,Q,te,X,de){C.onBeforeRender(_,O,Q,te,X,de),C.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),X.onBeforeRender(_,O,Q,te,C,de),X.transparent===!0&&X.side===Pn&&X.forceSinglePass===!1?(X.side=Hn,X.needsUpdate=!0,_.renderBufferDirect(Q,O,te,X,C,de),X.side=hs,X.needsUpdate=!0,_.renderBufferDirect(Q,O,te,X,C,de),X.side=Pn):_.renderBufferDirect(Q,O,te,X,C,de),C.onAfterRender(_,O,Q,te,X,de)}function qe(C,O,Q){O.isScene!==!0&&(O=ze);let te=ce.get(C),X=p.state.lights,de=p.state.shadowsArray,Me=X.state.version,_e=et.getParameters(C,X.state,de,O,Q),Ue=et.getProgramCacheKey(_e),ct=te.programs;te.environment=C.isMeshStandardMaterial?O.environment:null,te.fog=O.fog,te.envMap=(C.isMeshStandardMaterial?q:T).get(C.envMap||te.environment),te.envMapRotation=te.environment!==null&&C.envMap===null?O.environmentRotation:C.envMapRotation,ct===void 0&&(C.addEventListener("dispose",B),ct=new Map,te.programs=ct);let it=ct.get(Ue);if(it!==void 0){if(te.currentProgram===it&&te.lightsStateVersion===Me)return We(C,_e),it}else _e.uniforms=et.getUniforms(C),C.onBeforeCompile(_e,_),it=et.acquireProgram(_e,Ue),ct.set(Ue,it),te.uniforms=_e.uniforms;let nt=te.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(nt.clippingPlanes=Te.uniform),We(C,_e),te.needsLights=Pt(C),te.lightsStateVersion=Me,te.needsLights&&(nt.ambientLightColor.value=X.state.ambient,nt.lightProbe.value=X.state.probe,nt.directionalLights.value=X.state.directional,nt.directionalLightShadows.value=X.state.directionalShadow,nt.spotLights.value=X.state.spot,nt.spotLightShadows.value=X.state.spotShadow,nt.rectAreaLights.value=X.state.rectArea,nt.ltc_1.value=X.state.rectAreaLTC1,nt.ltc_2.value=X.state.rectAreaLTC2,nt.pointLights.value=X.state.point,nt.pointLightShadows.value=X.state.pointShadow,nt.hemisphereLights.value=X.state.hemi,nt.directionalShadowMap.value=X.state.directionalShadowMap,nt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,nt.spotShadowMap.value=X.state.spotShadowMap,nt.spotLightMatrix.value=X.state.spotLightMatrix,nt.spotLightMap.value=X.state.spotLightMap,nt.pointShadowMap.value=X.state.pointShadowMap,nt.pointShadowMatrix.value=X.state.pointShadowMatrix),te.currentProgram=it,te.uniformsList=null,it}function pt(C){if(C.uniformsList===null){let O=C.currentProgram.getUniforms();C.uniformsList=da.seqWithValue(O.seq,C.uniforms)}return C.uniformsList}function We(C,O){let Q=ce.get(C);Q.outputColorSpace=O.outputColorSpace,Q.batching=O.batching,Q.batchingColor=O.batchingColor,Q.instancing=O.instancing,Q.instancingColor=O.instancingColor,Q.instancingMorph=O.instancingMorph,Q.skinning=O.skinning,Q.morphTargets=O.morphTargets,Q.morphNormals=O.morphNormals,Q.morphColors=O.morphColors,Q.morphTargetsCount=O.morphTargetsCount,Q.numClippingPlanes=O.numClippingPlanes,Q.numIntersection=O.numClipIntersection,Q.vertexAlphas=O.vertexAlphas,Q.vertexTangents=O.vertexTangents,Q.toneMapping=O.toneMapping}function St(C,O,Q,te,X){O.isScene!==!0&&(O=ze),I.resetTextureUnits();let de=O.fog,Me=te.isMeshStandardMaterial?O.environment:null,_e=A===null?_.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:ir,Ue=(te.isMeshStandardMaterial?q:T).get(te.envMap||Me),ct=te.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,it=!!Q.attributes.tangent&&(!!te.normalMap||te.anisotropy>0),nt=!!Q.morphAttributes.position,ht=!!Q.morphAttributes.normal,vt=!!Q.morphAttributes.color,tn=Li;te.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(tn=_.toneMapping);let Gt=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,It=Gt!==void 0?Gt.length:0,mt=ce.get(te),un=p.state.lights;if(J===!0&&(me===!0||C!==x)){let Je=C===x&&te.id===y;Te.setState(te,C,Je)}let Tt=!1;te.version===mt.__version?(mt.needsLights&&mt.lightsStateVersion!==un.state.version||mt.outputColorSpace!==_e||X.isBatchedMesh&&mt.batching===!1||!X.isBatchedMesh&&mt.batching===!0||X.isBatchedMesh&&mt.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&mt.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&mt.instancing===!1||!X.isInstancedMesh&&mt.instancing===!0||X.isSkinnedMesh&&mt.skinning===!1||!X.isSkinnedMesh&&mt.skinning===!0||X.isInstancedMesh&&mt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&mt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&mt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&mt.instancingMorph===!1&&X.morphTexture!==null||mt.envMap!==Ue||te.fog===!0&&mt.fog!==de||mt.numClippingPlanes!==void 0&&(mt.numClippingPlanes!==Te.numPlanes||mt.numIntersection!==Te.numIntersection)||mt.vertexAlphas!==ct||mt.vertexTangents!==it||mt.morphTargets!==nt||mt.morphNormals!==ht||mt.morphColors!==vt||mt.toneMapping!==tn||mt.morphTargetsCount!==It)&&(Tt=!0):(Tt=!0,mt.__version=te.version);let Y=mt.currentProgram;Tt===!0&&(Y=qe(te,O,X));let $=!1,fe=!1,re=!1,V=Y.getUniforms(),Fe=mt.uniforms;if(oe.useProgram(Y.program)&&($=!0,fe=!0,re=!0),te.id!==y&&(y=te.id,fe=!0),$||x!==C){oe.buffers.depth.getReversed()?(ge.copy(C.projectionMatrix),Wm(ge),Xm(ge),V.setValue(R,"projectionMatrix",ge)):V.setValue(R,"projectionMatrix",C.projectionMatrix),V.setValue(R,"viewMatrix",C.matrixWorldInverse);let xt=V.map.cameraPosition;xt!==void 0&&xt.setValue(R,ve.setFromMatrixPosition(C.matrixWorld)),Re.logarithmicDepthBuffer&&V.setValue(R,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(te.isMeshPhongMaterial||te.isMeshToonMaterial||te.isMeshLambertMaterial||te.isMeshBasicMaterial||te.isMeshStandardMaterial||te.isShaderMaterial)&&V.setValue(R,"isOrthographic",C.isOrthographicCamera===!0),x!==C&&(x=C,fe=!0,re=!0)}if(X.isSkinnedMesh){V.setOptional(R,X,"bindMatrix"),V.setOptional(R,X,"bindMatrixInverse");let Je=X.skeleton;Je&&(Je.boneTexture===null&&Je.computeBoneTexture(),V.setValue(R,"boneTexture",Je.boneTexture,I))}X.isBatchedMesh&&(V.setOptional(R,X,"batchingTexture"),V.setValue(R,"batchingTexture",X._matricesTexture,I),V.setOptional(R,X,"batchingIdTexture"),V.setValue(R,"batchingIdTexture",X._indirectTexture,I),V.setOptional(R,X,"batchingColorTexture"),X._colorsTexture!==null&&V.setValue(R,"batchingColorTexture",X._colorsTexture,I));let Ne=Q.morphAttributes;if((Ne.position!==void 0||Ne.normal!==void 0||Ne.color!==void 0)&&ft.update(X,Q,Y),(fe||mt.receiveShadow!==X.receiveShadow)&&(mt.receiveShadow=X.receiveShadow,V.setValue(R,"receiveShadow",X.receiveShadow)),te.isMeshGouraudMaterial&&te.envMap!==null&&(Fe.envMap.value=Ue,Fe.flipEnvMap.value=Ue.isCubeTexture&&Ue.isRenderTargetTexture===!1?-1:1),te.isMeshStandardMaterial&&te.envMap===null&&O.environment!==null&&(Fe.envMapIntensity.value=O.environmentIntensity),fe&&(V.setValue(R,"toneMappingExposure",_.toneMappingExposure),mt.needsLights&&Lt(Fe,re),de&&te.fog===!0&&He.refreshFogUniforms(Fe,de),He.refreshMaterialUniforms(Fe,te,H,he,p.state.transmissionRenderTarget[C.id]),da.upload(R,pt(mt),Fe,I)),te.isShaderMaterial&&te.uniformsNeedUpdate===!0&&(da.upload(R,pt(mt),Fe,I),te.uniformsNeedUpdate=!1),te.isSpriteMaterial&&V.setValue(R,"center",X.center),V.setValue(R,"modelViewMatrix",X.modelViewMatrix),V.setValue(R,"normalMatrix",X.normalMatrix),V.setValue(R,"modelMatrix",X.matrixWorld),te.isShaderMaterial||te.isRawShaderMaterial){let Je=te.uniformsGroups;for(let xt=0,ut=Je.length;xt<ut;xt++){let nn=Je[xt];W.update(nn,Y),W.bind(nn,Y)}}return Y}function Lt(C,O){C.ambientLightColor.needsUpdate=O,C.lightProbe.needsUpdate=O,C.directionalLights.needsUpdate=O,C.directionalLightShadows.needsUpdate=O,C.pointLights.needsUpdate=O,C.pointLightShadows.needsUpdate=O,C.spotLights.needsUpdate=O,C.spotLightShadows.needsUpdate=O,C.rectAreaLights.needsUpdate=O,C.hemisphereLights.needsUpdate=O}function Pt(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(C,O,Q){let te=ce.get(C);te.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,te.__autoAllocateDepthBuffer===!1&&(te.__useRenderToTexture=!1),ce.get(C.texture).__webglTexture=O,ce.get(C.depthTexture).__webglTexture=te.__autoAllocateDepthBuffer?void 0:Q,te.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,O){let Q=ce.get(C);Q.__webglFramebuffer=O,Q.__useDefaultFramebuffer=O===void 0};let Nt=R.createFramebuffer();this.setRenderTarget=function(C,O=0,Q=0){A=C,S=O,w=Q;let te=!0,X=null,de=!1,Me=!1;if(C){let Ue=ce.get(C);if(Ue.__useDefaultFramebuffer!==void 0)oe.bindFramebuffer(R.FRAMEBUFFER,null),te=!1;else if(Ue.__webglFramebuffer===void 0)I.setupRenderTarget(C);else if(Ue.__hasExternalTextures)I.rebindTextures(C,ce.get(C.texture).__webglTexture,ce.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let nt=C.depthTexture;if(Ue.__boundDepthTexture!==nt){if(nt!==null&&ce.has(nt)&&(C.width!==nt.image.width||C.height!==nt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(C)}}let ct=C.texture;(ct.isData3DTexture||ct.isDataArrayTexture||ct.isCompressedArrayTexture)&&(Me=!0);let it=ce.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(it[O])?X=it[O][Q]:X=it[O],de=!0):C.samples>0&&I.useMultisampledRTT(C)===!1?X=ce.get(C).__webglMultisampledFramebuffer:Array.isArray(it)?X=it[Q]:X=it,P.copy(C.viewport),F.copy(C.scissor),k=C.scissorTest}else P.copy(Ce).multiplyScalar(H).floor(),F.copy(Be).multiplyScalar(H).floor(),k=Oe;if(Q!==0&&(X=Nt),oe.bindFramebuffer(R.FRAMEBUFFER,X)&&te&&oe.drawBuffers(C,X),oe.viewport(P),oe.scissor(F),oe.setScissorTest(k),de){let Ue=ce.get(C.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+O,Ue.__webglTexture,Q)}else if(Me){let Ue=ce.get(C.texture),ct=O;R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,Ue.__webglTexture,Q,ct)}else if(C!==null&&Q!==0){let Ue=ce.get(C.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Ue.__webglTexture,Q)}y=-1},this.readRenderTargetPixels=function(C,O,Q,te,X,de,Me){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _e=ce.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Me!==void 0&&(_e=_e[Me]),_e){oe.bindFramebuffer(R.FRAMEBUFFER,_e);try{let Ue=C.texture,ct=Ue.format,it=Ue.type;if(!Re.textureFormatReadable(ct)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Re.textureTypeReadable(it)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=C.width-te&&Q>=0&&Q<=C.height-X&&R.readPixels(O,Q,te,X,lt.convert(ct),lt.convert(it),de)}finally{let Ue=A!==null?ce.get(A).__webglFramebuffer:null;oe.bindFramebuffer(R.FRAMEBUFFER,Ue)}}},this.readRenderTargetPixelsAsync=async function(C,O,Q,te,X,de,Me){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=ce.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Me!==void 0&&(_e=_e[Me]),_e)if(O>=0&&O<=C.width-te&&Q>=0&&Q<=C.height-X){oe.bindFramebuffer(R.FRAMEBUFFER,_e);let Ue=C.texture,ct=Ue.format,it=Ue.type;if(!Re.textureFormatReadable(ct))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Re.textureTypeReadable(it))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let nt=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,nt),R.bufferData(R.PIXEL_PACK_BUFFER,de.byteLength,R.STREAM_READ),R.readPixels(O,Q,te,X,lt.convert(ct),lt.convert(it),0);let ht=A!==null?ce.get(A).__webglFramebuffer:null;oe.bindFramebuffer(R.FRAMEBUFFER,ht);let vt=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await Gm(R,vt,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,nt),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,de),R.deleteBuffer(nt),R.deleteSync(vt),de}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,O=null,Q=0){let te=Math.pow(2,-Q),X=Math.floor(C.image.width*te),de=Math.floor(C.image.height*te),Me=O!==null?O.x:0,_e=O!==null?O.y:0;I.setTexture2D(C,0),R.copyTexSubImage2D(R.TEXTURE_2D,Q,0,0,Me,_e,X,de),oe.unbindTexture()};let an=R.createFramebuffer(),fn=R.createFramebuffer();this.copyTextureToTexture=function(C,O,Q=null,te=null,X=0,de=null){de===null&&(X!==0?(Vo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),de=X,X=0):de=0);let Me,_e,Ue,ct,it,nt,ht,vt,tn,Gt=C.isCompressedTexture?C.mipmaps[de]:C.image;if(Q!==null)Me=Q.max.x-Q.min.x,_e=Q.max.y-Q.min.y,Ue=Q.isBox3?Q.max.z-Q.min.z:1,ct=Q.min.x,it=Q.min.y,nt=Q.isBox3?Q.min.z:0;else{let Ne=Math.pow(2,-X);Me=Math.floor(Gt.width*Ne),_e=Math.floor(Gt.height*Ne),C.isDataArrayTexture?Ue=Gt.depth:C.isData3DTexture?Ue=Math.floor(Gt.depth*Ne):Ue=1,ct=0,it=0,nt=0}te!==null?(ht=te.x,vt=te.y,tn=te.z):(ht=0,vt=0,tn=0);let It=lt.convert(O.format),mt=lt.convert(O.type),un;O.isData3DTexture?(I.setTexture3D(O,0),un=R.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(I.setTexture2DArray(O,0),un=R.TEXTURE_2D_ARRAY):(I.setTexture2D(O,0),un=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,O.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,O.unpackAlignment);let Tt=R.getParameter(R.UNPACK_ROW_LENGTH),Y=R.getParameter(R.UNPACK_IMAGE_HEIGHT),$=R.getParameter(R.UNPACK_SKIP_PIXELS),fe=R.getParameter(R.UNPACK_SKIP_ROWS),re=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,Gt.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Gt.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,ct),R.pixelStorei(R.UNPACK_SKIP_ROWS,it),R.pixelStorei(R.UNPACK_SKIP_IMAGES,nt);let V=C.isDataArrayTexture||C.isData3DTexture,Fe=O.isDataArrayTexture||O.isData3DTexture;if(C.isDepthTexture){let Ne=ce.get(C),Je=ce.get(O),xt=ce.get(Ne.__renderTarget),ut=ce.get(Je.__renderTarget);oe.bindFramebuffer(R.READ_FRAMEBUFFER,xt.__webglFramebuffer),oe.bindFramebuffer(R.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let nn=0;nn<Ue;nn++)V&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,ce.get(C).__webglTexture,X,nt+nn),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,ce.get(O).__webglTexture,de,tn+nn)),R.blitFramebuffer(ct,it,Me,_e,ht,vt,Me,_e,R.DEPTH_BUFFER_BIT,R.NEAREST);oe.bindFramebuffer(R.READ_FRAMEBUFFER,null),oe.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(X!==0||C.isRenderTargetTexture||ce.has(C)){let Ne=ce.get(C),Je=ce.get(O);oe.bindFramebuffer(R.READ_FRAMEBUFFER,an),oe.bindFramebuffer(R.DRAW_FRAMEBUFFER,fn);for(let xt=0;xt<Ue;xt++)V?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Ne.__webglTexture,X,nt+xt):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Ne.__webglTexture,X),Fe?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Je.__webglTexture,de,tn+xt):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Je.__webglTexture,de),X!==0?R.blitFramebuffer(ct,it,Me,_e,ht,vt,Me,_e,R.COLOR_BUFFER_BIT,R.NEAREST):Fe?R.copyTexSubImage3D(un,de,ht,vt,tn+xt,ct,it,Me,_e):R.copyTexSubImage2D(un,de,ht,vt,ct,it,Me,_e);oe.bindFramebuffer(R.READ_FRAMEBUFFER,null),oe.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else Fe?C.isDataTexture||C.isData3DTexture?R.texSubImage3D(un,de,ht,vt,tn,Me,_e,Ue,It,mt,Gt.data):O.isCompressedArrayTexture?R.compressedTexSubImage3D(un,de,ht,vt,tn,Me,_e,Ue,It,Gt.data):R.texSubImage3D(un,de,ht,vt,tn,Me,_e,Ue,It,mt,Gt):C.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,de,ht,vt,Me,_e,It,mt,Gt.data):C.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,de,ht,vt,Gt.width,Gt.height,It,Gt.data):R.texSubImage2D(R.TEXTURE_2D,de,ht,vt,Me,_e,It,mt,Gt);R.pixelStorei(R.UNPACK_ROW_LENGTH,Tt),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Y),R.pixelStorei(R.UNPACK_SKIP_PIXELS,$),R.pixelStorei(R.UNPACK_SKIP_ROWS,fe),R.pixelStorei(R.UNPACK_SKIP_IMAGES,re),de===0&&O.generateMipmaps&&R.generateMipmap(un),oe.unbindTexture()},this.copyTextureToTexture3D=function(C,O,Q=null,te=null,X=0){return Vo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,O,Q,te,X)},this.initRenderTarget=function(C){ce.get(C).__webglFramebuffer===void 0&&I.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?I.setTextureCube(C,0):C.isData3DTexture?I.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?I.setTexture2DArray(C,0):I.setTexture2D(C,0),oe.unbindTexture()},this.resetState=function(){S=0,w=0,A=null,oe.reset(),Rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ut._getUnpackColorSpace()}};var ga={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var ci=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},db=new cr(-1,1,1,-1,0,1),yd=class extends $t{constructor(){super(),this.setAttribute("position",new bt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new bt([0,2,0,0,2,0],2))}},pb=new yd,Fs=class{constructor(e){this._mesh=new qt(pb,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,db)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Fh=class extends ci{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Ft?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ms.clone(e.uniforms),this.material=new Ft({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Fs(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Go=class extends ci{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},kh=class extends ci{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Nh=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new Pe);this._width=i.width,this._height=i.height,t=new Rn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Zn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Fh(ga),this.copyPass.material.blending=Ii,this.clock=new Lo}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Go!==void 0&&(a instanceof Go?i=!0:a instanceof kh&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Pe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Bh=class extends ci{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new ot}render(e,t,i){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var A0={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ot(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var va=class n extends ci{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new Pe(e.x,e.y):new Pe(256,256),this.clearColor=new ot(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Rn(r,a,{type:Zn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let f=new Rn(r,a,{type:Zn});f.texture.name="UnrealBloomPass.h"+h,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let u=new Rn(r,a,{type:Zn});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),a=Math.round(a/2)}let o=A0;this.highPassUniforms=ms.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ft({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Pe(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ms.clone(ga.uniforms),this.blendMaterial=new Ft({uniforms:this.copyUniforms,vertexShader:ga.vertexShader,fragmentShader:ga.fragmentShader,blending:li,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new ot,this._oldClearAlpha=1,this._basic=new Zt,this._fsQuad=new Fs(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Pe(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[];for(let i=0;i<e;i++)t.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new Ft({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Pe(.5,.5)},direction:{value:new Pe(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}_getCompositeMaterial(e){return new Ft({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};va.BlurDirectionX=new Pe(1,0);va.BlurDirectionY=new Pe(0,1);var Wo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Oh=class extends ci{constructor(){super(),this.uniforms=ms.clone(Wo.uniforms),this.material=new Co({name:Wo.name,uniforms:this.uniforms,vertexShader:Wo.vertexShader,fragmentShader:Wo.fragmentShader}),this._fsQuad=new Fs(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Ut.getTransfer(this._outputColorSpace)===Xt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Vc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Hc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Gc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Wc?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===qc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Yc?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Xc&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var xa=`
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
`;function Ni(n){let e=n<2?[[68,112],[607,648],[776,896]]:[[68,112],[747,896]],t=0,i=e.map(([o,l])=>{let c=o-t;return t+=l-o,{start:o,end:l,offset:c}}),s=n<2?596:730,r=n<2?686:813,a={start:s,end:r,offset:s-t-4};return{height:t+4+r-s,hudHeight:t,strips:i,nameStrip:a}}var C0=4.8,R0=1.15;function zh(n,e){if(n<=0)return-1;let t=(n+e%113*.031)%C0/R0;return t<=1?t:-1}function E0(n){let{height:e,strips:t}=Ni(n);return t.map(({start:i,end:s,offset:r})=>`if(row>=${i}. && row<${s}.) ink=texture2D(kiraPrint,vec2(p.x,1.-(row-${r}.)/${e}.));`).join(`
  `)}var P0=(n=!1)=>`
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
  ${E0(0)}
#else
  ${E0(2)}
#endif
  ink.rgb=clamp(ink.rgb/max(ink.a,1./255.),0.,1.);
  ink=sRGBTransferEOTF(ink);
  float pulse=pow(.5+.5*cos(6.2831853*(p.x*.74+p.y*.39+dot(uTilt,vec2(.87,-.48))-uTime*.17)),8.);
  float faint=step(.89,uFoilSweep)*pulse${n?"*step(.5,uIsFoil)":""};
  // The printed lettering and counters keep their contrast under the prism.
  ink.rgb=kiraScreen(ink.rgb,ink.rgb*kiraSpectrum(p.x*1.4+uTilt.x)*faint*.45);
  if(uIsFoil>.5 && uFoilSweep>=.96 && uTime>0.) {
    float pass=mod(uTime+seed*.031,${C0})/${R0};
#if CARD_RANK < 2
    const float top=${Ni(0).nameStrip.start}., bottom=${Ni(0).nameStrip.end}.;
    const float offset=${Ni(0).nameStrip.offset}., height=${Ni(0).height}.;
#else
    const float top=${Ni(2).nameStrip.start}., bottom=${Ni(2).nameStrip.end}.;
    const float offset=${Ni(2).nameStrip.offset}., height=${Ni(2).height}.;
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
`,I0=P0(),L0=P0(!0);function yr(n,e,t){let i=n[e]??0,s=n[e==="atk"?"normalAtk":"normalHp"]??i,r=Math.max(0,Math.min(1,(t-.35)/.65));return Math.round(s+(i-s)*r*r*(3-2*r))}function Qi(n,e,t,i){let s=-.1+1.2*i,r=a=>(s-(1-a)*.35)/.65*e;n.beginPath(),n.moveTo(0,0),n.lineTo(r(0),0),n.lineTo(r(1),t),n.lineTo(0,t),n.closePath(),n.clip()}function Xo(n,e,t,i){if(i<=0||i>=1)return;let s=-.1+1.2*i,r=o=>(s-(1-o)*.35)/.65*e,a=n.createLinearGradient(r(0),0,r(1),t);for(let[o,l]of[[0,"#f9d6ff"],[.24,"#e5ffff"],[.53,"#fff8d9"],[.78,"#d0e4ff"],[1,"#f9deff"]])a.addColorStop(o,l);n.save(),n.shadowColor="#e3d4ff",n.shadowBlur=12,n.globalAlpha*=Math.min(1,i*12,(1-i)*12),n.strokeStyle=a,n.lineWidth=e*.15,n.beginPath(),n.moveTo(r(0),0),n.lineTo(r(1),t),n.stroke(),n.lineWidth=e*.017,n.strokeStyle="#fffafa",n.stroke(),n.restore()}function hi(n,e,t,i,s){n.beginPath(),n.moveTo(e,t-i),n.quadraticCurveTo(e+i*.16,t-i*.16,e+i*.75,t),n.quadraticCurveTo(e+i*.16,t+i*.16,e,t+i),n.quadraticCurveTo(e-i*.16,t+i*.16,e-i*.75,t),n.quadraticCurveTo(e-i*.16,t-i*.16,e,t-i),n.fillStyle=s,n.fill()}var fi=640,ui=896,k0=.73,N0=.27,ks=.22,Gh=.055,_d=.2,B0=.78,Md=.49,Yo=[[2.2,-3.3],[3.6,-5.3]],_a=.045,O0=.13,z0=.62,Wh=.77,Hh=["#60cdff","#64ffe5","#ffe584","#ff89cb","#af96ff"],qo,D0;function mb(n,e,t,i,s,r){let a=Hh[r],o=Hh[(r+2)%Hh.length];if(n.save(),n.translate(e,t),n.scale(Md,Md),n.rotate(s),i>9){let c=n.createRadialGradient(0,0,0,0,0,i);c.addColorStop(0,a+"de"),c.addColorStop(.27,a+"81"),c.addColorStop(.65,o+"24"),c.addColorStop(1,o+"00"),n.fillStyle=c,n.fillRect(-i,-i,i*2,i*2),n.save(),n.rotate(Math.PI/4),hi(n,0,0,i*.6,o),n.restore()}let l=n.createLinearGradient(-i*.36,-i*.65,i*.36,i*.65);l.addColorStop(0,a),l.addColorStop(.42,a),l.addColorStop(.54,"#fff8eb"),l.addColorStop(.68,o),l.addColorStop(1,o),hi(n,0,0,i,l),hi(n,0,0,i*.42,"#fffaff"),n.restore()}function bd(){if(qo)return qo;qo=Yo.map(()=>{let i=document.createElement("canvas");return i.width=fi,i.height=ui,i});let n=qo.map(i=>i.getContext("2d")),e=3917;function t(){return e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296}for(let[i,s,r,a]of[[9,13,7,23],[18,25,1.8,5]])for(let o=0;o<s;o++)for(let l=0;l<i;l++){let c=(l+t())*fi/i,h=(o+t())*ui/s,f=r+a*t()**2,u=n[(l+o)%2],d=(t()-.5)*.95,m=Math.floor(t()*Hh.length),v=f*Md+1,g=[c],p=[h];c<v&&g.push(c+fi),c>fi-v&&g.push(c-fi),h<v&&p.push(h+ui),h>ui-v&&p.push(h-ui);for(let b of g)for(let M of p)mb(u,b,M,f,d,m)}return qo}var V0=`
varying vec2 ssrView;
uniform sampler2D ssrFirstStars, ssrSecondStars;
float ssrStarReflection(float distance,float phase) {
  float lobe=1.-smoothstep(0.,${ks},abs(distance));
  float glint=.76+.24*cos(phase+distance*21.);
  return lobe*glint;
}
vec3 ssrStarFinish(vec3 color,vec2 p) {
  float tilt=-ssrView.x+.30*ssrView.y, angle=abs(tilt);
  float visible=smoothstep(${_a},${O0},angle)*(1.-smoothstep(${z0},${Wh},angle));
  if(visible<=0.) return color;
  float travel=(angle-${_a})/(${Wh}-${_a});
  float center=mix(-.12,1.12,travel)+.017*sin(uTime*1.32);
  float position=p.x*${k0}+(1.-p.y)*${N0};
  float d=(tilt<0.?1.-position:position)-center;
  vec2 travelUV=uTime/vec2(${fi}.,-${ui}.);
  vec4 first=decodeInk(texture2D(ssrFirstStars,p-travelUV*vec2(${Yo[0].join(",")})));
  vec4 second=decodeInk(texture2D(ssrSecondStars,p-travelUV*vec2(${Yo[1].join(",")})));
  color=mix(color,first.rgb,first.a*visible*${_d});
  color=mix(color,second.rgb,second.a*visible*${_d});
  float phase=uTime*2.65+travel*18.;
  float a=ssrStarReflection(d-${Gh},phase);
  float b=ssrStarReflection(d+${Gh},phase+2.6);
  vec3 spectral=.5+.5*cos(d*17.+vec3(.1,2.2,4.3));
  float veil=1.-smoothstep(0.,${ks},abs(d));
  vec3 reflected=first.a*a*(first.rgb*1.12+.28*spectral)+second.a*b*(second.rgb*1.12+.28*spectral);
  return color+visible*(reflected*${B0}+.095*veil*veil*spectral);
}
`;function Vh(n,e,t){let i=Math.min(1,Math.max(0,(t-n)/(e-n)));return i*i*(3-2*i)}function U0(n,e,t){let i=t*k0/fi,s=t*N0/ui,r=i*i+s*s,a=t>0?0:1,o=(e-ks-a)/r,l=(e+ks-a)/r;return n.createLinearGradient(o*i,o*s,l*i,l*s)}var ya;function F0(n,e,t){D0??=bd().map(r=>n.createPattern(r,"repeat"));let i=Yo[e][0]*t%fi,s=Yo[e][1]*t%ui;n.save(),n.translate(i,s),n.fillStyle=D0[e],n.fillRect(-i,-s,fi,ui),n.restore()}function H0(n,e,t,i){let s=e+.3*t,r=Math.abs(s),a=Vh(_a,O0,r)*(1-Vh(z0,Wh,r));if(a<=0)return;let o=(r-_a)/(Wh-_a),l=-.12+1.24*o+.017*Math.sin(i*1.32),c=Math.sign(s),h=i*2.65+o*18;ya||(ya=document.createElement("canvas"),ya.width=fi,ya.height=ui);let f=ya.getContext("2d");n.save(),n.globalAlpha*=a,n.save(),n.globalAlpha*=_d;for(let d=0;d<2;d++)F0(n,d,i);n.restore(),n.globalCompositeOperation="screen";let u=U0(n,l,c);for(let d=0;d<=12;d++){let m=d/12,v=(2*m-1)*ks,g=[.1,2.2,4.3].map(b=>Math.round(255*(.5+.5*Math.cos(v*17+b)))),p=1-Vh(0,ks,Math.abs(v));u.addColorStop(m,`rgba(${g.join(",")},${.22*p*p})`)}n.fillStyle=u,n.fillRect(0,0,fi,ui),n.globalAlpha*=B0;for(let d=0;d<2;d++){f.clearRect(0,0,fi,ui),F0(f,d,i),f.save(),f.globalCompositeOperation="destination-in";let m=U0(f,l+(d===0?Gh:-Gh),c);for(let v=0;v<=12;v++){let g=v/12,p=(2*g-1)*ks,b=1-Vh(0,ks,Math.abs(p)),M=.76+.24*Math.cos(h+2.6*d+p*21);m.addColorStop(g,`rgba(255,255,255,${b*M})`)}f.fillStyle=m,f.fillRect(0,0,fi,ui),f.restore(),n.drawImage(ya,0,0)}n.restore()}var $o=[[255,111,216],[56,242,255],[255,225,90],[185,124,255]],Bs=1.5;function G0(n,e,t){let i=(e+t)*.5*1.5,s=(t-e)*.5*1.3;return{center:n,inner:i-s,outer:i+s}}var Sd=[G0(-.041,.035,.145),G0(.229,.019,.093)],gb=Sd.map(({center:n,inner:e,outer:t})=>`vec3(${n.toFixed(5)}, ${e.toFixed(5)}, ${t.toFixed(5)})`);function di(n,e=1){let t=(n-Math.floor(n))*$o.length,i=Math.floor(t),s=t-i,r=s*s*(3-2*s);return`rgba(${$o[i].map((o,l)=>Math.round(o+r*($o[(i+1)%$o.length][l]-o))).join(",")},${e})`}var Ns=$o.map(n=>"vec3("+n.map(e=>(e/255).toFixed(5)).join(",")+")"),Xh=`
vec3 opalSpectrum(float phase) {
  float x = fract(phase) * 4.;
  float f = smoothstep(0.,1.,fract(x));
  vec3 stone = x < 1. ? mix(${Ns[0]},${Ns[1]},f)
             : x < 2. ? mix(${Ns[1]},${Ns[2]},f)
             : x < 3. ? mix(${Ns[2]},${Ns[3]},f)
                      : mix(${Ns[3]},${Ns[0]},f);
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
  return opalBands(uv,tilt,frameTime,${gb.join(", ")});
}
`;var wd=[[320,95,16],[320,785,15],[92,417,12],[548,417,13],[132,268,8],[508,268,8],[340.3,384.5,6.5],[396.4,427,8]],vb=wd.map(([n,e,t])=>`jewelPin(pixel, vec2(${n.toFixed(2)},${e.toFixed(2)}), ${t.toFixed(1)}, aa)`).join(" + "),W0=`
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
  return ${vb};
}
`,X0=`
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
`;var xb={mirror:[.18,"#d5dbe4"],groove:[.38,"#4e586b"],rail:[.34,"#bec8d6"],satin:[.48,"#cdd5df"],pearl:[.92,"#edf0f6"],facet:[.24,"#f4f6fa"],trace:[.055,"#f6f9ff"],recess:[.52,"#79869a"],etch:[.64,"#66758b"]};function Td(n,e){let t=n,i=n+e;return new Path2D(`M${i} ${t}H${640-i}L${640-t} ${i}V${896-i}L${640-i} ${896-t}H${i}L${t} ${896-i}V${i}Z`)}var yb="M19 37L37 19H104L116 31L99 48H81L48 81V99L31 116L19 104Z",_b="M23 38L38 23H102L109 30L95 44H79L44 79V96L30 109L23 102Z",Mb="M38 129L129 38H202L169 71H143L71 143V228L38 261Z",bb="M174 75L207 42H307V68L278 97H202Z",Sb="M38 278L75 241V163L108 130H141L96 175V268L58 306V365L38 385Z";function wb(){return[0,1,2].map(n=>{let e=n*8;return new Path2D(`M${50+e} ${75-e}L${104+e} ${129-e}V${167-e}L${154+e} ${217-e}H${185+e}L${218+e} ${250-e}V${300-e}`)})}function Ad(n,e,t){n.translate(e<0?640:0,t<0?896:0),n.scale(e,t)}function _r(n,e,t){let i=new Path2D;return i.arc(n,e,t,0,Math.PI*2),i}var qh;function q0(){if(qh)return qh;let n=new Path2D(yb),e=new Path2D("M0 0H640V896H0Z M320 95L548 417L320 785L92 417Z");for(let t of[1,-1])for(let i of[1,-1])e.addPath(n,new DOMMatrix([t,0,0,i,t<0?640:0,i<0?896:0]));return qh={clasps:n,cap:new Path2D(_b),exposed:e,lip:Td(8,14),rail:Td(29,31),traces:wb(),plates:[[new Path2D(Mb),45],[new Path2D(bb),0],[new Path2D(Sb),-45]]},qh}function Ed(n,e=!1){n.save(),n.lineJoin="round";let t=(l,c,h=0)=>{let[f,u]=xb[l],d=h==="contour"?255:Math.round((h+180)%180*254/180);return e?`rgb(${Math.round(c*255)},${d},${Math.round(f*255)})`:u};function i(l,c,h,f){n.fillStyle=t(c,h,f),n.fill(l)}function s(l,c,h,f,u){n.strokeStyle=t(h,f,u),n.lineWidth=c,n.stroke(l)}let r=q0(),a=new Path2D;a.rect(0,0,640,896),i(a,"mirror",.37,"contour");for(let[l,c,h,f]of[[2,14,"facet",.52],[4,14,"mirror",.68],[7,14,"mirror",.78],[12,14,"facet",.73],[14,15,"recess",.43],[15.5,16,"groove",.17],[20.5,18,"recess",.31],[22.5,22,"facet",.58],[25,27,"rail",.65],[33,35,"mirror",.59],[35,36,"groove",.25],[37,37,"pearl",.42]])i(Td(l,c),h,f,"contour");s(r.rail,4.2,"recess",.32,"contour"),s(r.rail,2.3,"trace",.61,"contour");for(let l of[1,-1])for(let c of[1,-1]){n.save(),Ad(n,l,c);let h=l*c*45;for(let[v,g]of r.plates){let p=g*l*c;s(v,3.4,"recess",.28,p),s(v,1.9,"facet",.52,p),i(v,"satin",.47,p)}let f=new Path2D("M39 388L62 365V326L109 279V192L145 156H185L239 102H282L303 81");s(f,1.8,"recess",.3,h),s(f,.65,"facet",.41,h);for(let[v,g]of r.traces.entries()){let p=v===0?6.1:4.5;s(g,p,"recess",.24,h),s(g,p-1.65,"mirror",.53,h),s(g,p-2.65,"trace",.68,h);let b=v*8,M=_r(218+b,300-b,3.5-v*.45);i(M,"recess",.3),s(M,1.6,"trace",.62,h)}let u=new Path2D;for(let v=0;v<23;v++){let g=138+v*9,p=v%5===0?6:3;u.moveTo(25,g),u.lineTo(25+p,g)}for(let v=0;v<17;v++){let g=140+v*8;u.moveTo(g,25),u.lineTo(g,v%4===0?31:28)}s(u,1.2,"etch",.39),s(r.clasps,4.8,"groove",.19,h),i(r.clasps,"mirror",.58,h),s(r.cap,3.4,"facet",.76,h),i(r.cap,"satin",.82,-h);let d=_r(44,44,13.5);i(d,"groove",.16),s(d,1.8,"facet",.78),i(_r(44,44,10.5),"rail",.56,h),s(_r(44,44,7),1.4,"recess",.25);let m=new Path2D("M32 44H40 M48 44H56 M44 32V40 M44 48V56");s(m,1.55,"etch",.19),i(_r(44,44,1.85),"facet",.8);for(let[v,g]of[[86,32],[32,86]])i(_r(v,g,5.2),"groove",.18),i(_r(v-.3,g-.5,3.4),"mirror",.62,h),s(new Path2D(`M${v-1.8} ${g+1.8}l3.6 -3.6`),1.45,"groove",.19);n.restore()}let o=new Path2D("M187 836L194 829H446L453 836L446 843H194Z");s(o,2.8,"recess",.28),i(o,"satin",.49),n.font='600 8px Consolas, "Liberation Mono", monospace',n.textAlign="center",n.textBaseline="middle",n.letterSpacing=".60px",n.fillStyle=t("etch",.24),n.fillText("UR // OPAL PRISM FOIL \xB7 LIMITED ARCHIVE",320,836.5),n.restore()}function Y0(n,e,t,i){let s=q0();n.save();let r=n.createConicGradient(i*.24+e*2.4+t,320,448);for(let[a,o]of[[0,"#cbd4e0"],[.12,"#73839b"],[.15,"#fefeff"],[.18,"#b5e3ef"],[.34,"#dae0e8"],[.65,"#78869b"],[.69,"#fffaff"],[.72,"#ead1df"],[1,"#cbd4e0"]])r.addColorStop(a,o);n.lineWidth=6,n.strokeStyle=r,n.stroke(s.lip),n.globalCompositeOperation="soft-light";for(let a of[1,-1])for(let o of[1,-1]){n.save(),Ad(n,a,o);for(let[l,c]of[...s.plates,[s.cap,-45]]){let h=c/45,f=60+a*e*190+o*t*60,u=n.createLinearGradient(f-54,78-h*54,f+54,78+h*54);for(let[d,m]of[[0,"#f7faff00"],[.33,"#64738a95"],[.48,"#d0dbe5a8"],[.54,"#ffffffed"],[1,"#fafcff18"]])u.addColorStop(d,m);n.fillStyle=u,n.fill(l)}n.restore()}n.globalCompositeOperation="source-over",n.clip(s.exposed,"evenodd"),n.strokeStyle="#fff6f4",n.lineWidth=2,n.setLineDash([36,560]),n.lineDashOffset=-i*115,n.stroke(s.rail);for(let a of[1,-1])for(let o of[1,-1]){n.save(),Ad(n,a,o),n.strokeStyle=a===o?"#c0efff":"#ffdae7",n.lineWidth=2.6,n.setLineDash([33,410]),n.lineDashOffset=28-i*100;for(let l of s.traces)n.stroke(l);n.restore()}n.restore()}var Cd=new Map,Os={start:48,span:480,stagger:.21,silverRate:.26,goldRate:.2},Yt={valley:"#6d6354",face:"#ddd3c0",peak:"#fffdf7"},Tb={pit:[.92,"#101010","#100e18"],etch:[.86,"#292929","#332e40"],plate:[.76,"#363636","#161321"],wing:[.64,"#484848","#201b2c"],satin:[.43,"#888888","#241f33"],lip:[.25,"#dddddd",Yt.face],edge:[.18,"#eeeeee",Yt.peak],trace:[.06,"#c3c3c3",Yt.face]};function Ko(n,e,t,i,s){return new Path2D(`M${n+s} ${e}h${t-2*s}l${s} ${s}v${i-2*s}l-${s} ${s}h-${t-2*s}l-${s} -${s}v-${i-2*s}Z`)}function Ma(n,e,t){let i=new Path2D;return i.arc(n,e,t,0,Math.PI*2),i}function Ab(n){if(Cd.has(n))return Cd.get(n);let e=n===3,t=[],i=new DOMMatrix,s=1;function r(h,f,u,d=0,m=0){let v=new Path2D;v.addPath(typeof h=="string"?new Path2D(h):h,i);let g=d==="rim"?255:Math.round((d*s+180)%180*254/180),[p,b,M]=Tb[f],_=+(i.a<0)+2*+(i.d<0);t.push({path:v,width:m,finish:f,ink:e?M:b,axis:g,corner:_,data:`rgb(${Math.round(u*255)},${g},${Math.round(p*255)})`})}function a(h,f,u,d,m){r(Ko(h,h,640-h*2,896-h*2,f),d,m,"rim",u)}a(11,15,23,"pit",.16),a(8,15,14,"satin",.52),a(8,15,e?4:9,"lip",.75),a(4.5,15,1.8,"edge",.65),a(16,16,3.2,"etch",.27),a(e?27:23,24,e?15:10,"pit",.14),a(e?27:23,24,e?10:6.8,"satin",.48),a(e?27:23,24,e?3:4.2,e?"lip":"wing",.62),e&&(a(39,28,7.2,"pit",.2),a(39,28,4.3,"satin",.51),a(38,28,1.35,"edge",.66));function o(h,f,u,d){r(h,"pit",.17,d,5.4),r(h,"satin",u-.12,d,2.5),r(h,f,u,d)}function l(h,f,u){r(Ma(h,f,u+1.6),"pit",.14),r(Ma(h,f,u),"lip",.63),r(Ma(h,f,u*.75),"satin",.55,45),r(`M${h-u*.39} ${f}l${u*.2} -${u*.33}h${u*.38}l${u*.2} ${u*.33}l-${u*.2} ${u*.33}h-${u*.38}Z`,"pit",.19)}for(let h of[1,-1])for(let f of[1,-1]){if(s=h*f,i=new DOMMatrix([h,0,0,f,h<0?640:0,f<0?896:0]),e)o("M47 186V140L139 47H291L257 77H164L116 123H109Z","wing",.45,38),o("M47 267L76 228V168L106 140L91 207V276L71 299V356L47 382Z","plate",.42,-58),o("M45 389L72 361V292L90 273V342L80 378V411L64 431H45Z","wing",.46,67),r("M46 391L70 367V386L53 409H46Z","satin",.57,-54),r("M49 418L65 400V379","etch",.29,62,1.8),o("M177 99L203 82H256L287 51H316V80L279 118H199Z","satin",.57,14),r("M201 107H273L302 78","etch",.3,14,1.6),r("M56 161L148 69H190","lip",.6,45,1.4);else{o("M32 153V112L112 32H268L238 61H159L83 138V183L54 212V151Z","plate",.47,43),o("M33 231L89 175V146L143 92H207L183 117H156L114 159V206L70 250V320L33 358Z","wing",.44,-53),r("M34 233L88 179V186L40 236V347L34 354Z","satin",.51,-53),o("M33 371L72 331V282L89 265V325L72 349V404L55 424H33Z","plate",.45,70),r("M35 374L69 339V350L42 380V415H35Z","wing",.54,-70),r("M43 402L62 383 M43 393L62 374 M43 384L62 365","etch",.32,-45,2.4),o("M153 80L190 44H254L266 32H316V67L274 107H180Z","plate",.43,0),r("M157 80L191 46H250L244 52H194L165 82Z","wing",.5,-44);for(let d=0;d<5;d++){let m=212+d*11;r(`M${m} 87l9 -9`,"etch",.32,45,2.2)}r("M35 367L78 324V255L118 215","etch",.23,-53,2)}for(let d=0;d<2;d++){let m=d*11,v=e?`M${66+m} ${60-m}L${122+m} ${116-m}V${151-m}L${162+m} ${191-m}H${190+m}L${212+m} ${213-m}`:`M${55+m} 82V${120-m}L${101+m} ${166-m}V${195-m}L${144+m} ${238-m}H${177+m}L${194+m} ${255-m}`;r(v,"pit",.17,45,e?6.8:8),r(v,"satin",.43,45,e?4.85:5.7),r(v,"trace",.7,45,e?2.65:3.1);let g=(e?212:194)+m,p=(e?213:255)-m;r(Ma(g,p,4.8),"pit",.19),r(Ma(g,p,3.25),"trace",.62),r(Ma(g,p,1.35),"etch",.26)}let u=new Path2D;for(let d=0;d<(e?18:5);d++){let m=(e?144:147)+d*(e?6:12);u.moveTo(m,e?25:20),u.lineTo(m+(e?2:4),e?29:26)}r(u,"pit",.23,45,e?1.2:2.5),e?(o("M15 45L45 15H113L126 29L106 49L85 53L53 85L49 106L29 126L15 113Z","satin",.71,38),r("M18 108V46L46 18H111","lip",.82,-45,2.1),r("M34 96L46 80L81 45L98 33L108 33L90 47L49 89L39 107Z","wing",.51,65),r("M72 35L90 31 M35 72L31 90","edge",.81,45,1.6),l(52,52,6.5),r("M62 42L75 29 M42 62L29 75","pit",.23,-45,2)):(o("M15 37L37 15H95L108 27L86 49H67L49 67V86L27 108L15 95Z","satin",.69,45),r("M19 39L39 19H91L85 25H43L25 43V83L19 90Z","lip",.79,-45),r("M59 33H83 M33 59V83","etch",.29,0,3.3),l(40,40,10.2))}if(i=new DOMMatrix,s=1,e)r("M144 832H198 M442 832H496","etch",.27,0,1.6),r("M159 832H197 M443 832H481","edge",.4,0,.9);else{let h=Ko(157,817,326,38,8);o(h,"satin",.56,0),r(Ko(161,820,318,32,6),"lip",.65),r("M178 845H280 M360 845H462","etch",.33,0,1.05),l(168,836,3.5),l(472,836,3.5)}let c={cuts:t,title:e?"SSR // IMPERIAL RELIEF FOIL":"SR // OPTICAL DISC EDITION"};return Cd.set(n,c),c}function Yh(n,e,t,i){t?(n.strokeStyle=i,n.lineWidth=t,n.stroke(e)):(n.fillStyle=i,n.fill(e))}function $h(n,e,t=!1,i=null){let{cuts:s,title:r}=Ab(e);n.save(),n.lineJoin="round";for(let a of s)Yh(n,a.path,a.width,t?a.data:a.ink),i&&i(a);n.font='600 12px Consolas, "Liberation Mono", monospace',n.textAlign="center",n.textBaseline="middle",n.letterSpacing="1.0px",n.fillStyle=t?"rgb(160,0,230)":e===2?"#292929":Yt.face,n.fillText(r,320,832),n.restore()}function $0(n,e,t,i,s){let r=e===2,a=t*2.2-i*1.3+.08*Math.sin(s*.65),o=n.createConicGradient(a,320,448);for(let[g,p,b]of[[0,"#484848",Yt.valley],[.13,"#dddddd",Yt.face],[.18,"#ffffff",Yt.peak],[.27,"#535353",Yt.valley],[.54,"#acacac",Yt.face],[.66,"#ffffff",Yt.peak],[.82,"#454545",Yt.valley],[1,"#484848",Yt.valley]])o.addColorStop(g,r?p:b);let{start:l,span:c,stagger:h,silverRate:f,goldRate:u}=Os,d=Array.from({length:4},(g,p)=>{let b=(s*(r?f:u)+p*h)%1,M=l+c*(r?b:1-b),_=r?1:-1,E=(M-62*_)/2,S=(M+34*_)/2,w=p%2===1,A=p>=2,y=n.createLinearGradient(w?640-E:E,A?896-E:E,w?640-S:S,A?896-S:S);return y.addColorStop(0,"transparent"),y.addColorStop(.39,r?"#d8d8d84d":"#ddd3c069"),y.addColorStop(.65,r?"#ffffff":Yt.peak),y.addColorStop(1,"transparent"),y}),m=new Map,v=n.globalAlpha;$h(n,e,!1,g=>{if(g.finish==="lip"||g.finish==="trace"||g.finish==="edge")n.globalAlpha=.56*v,Yh(n,g.path,g.width,o),g.finish==="trace"&&(n.globalAlpha=.91*v,Yh(n,g.path,g.width,d[g.corner]));else if(["plate","wing","satin"].includes(g.finish)){if(!m.has(g.axis)){let p=g.axis*Math.PI/254,b=Math.cos(p)*208,M=Math.sin(p)*208,_=n.createLinearGradient(320+(a-1)*b,448+(a-1)*M,320+(a+1)*b,448+(a+1)*M);for(let[E,S]of[[0,"#00000028"],[.29,"#00000052"],[.48,"#ffffff4d"],[.57,"#ffffff12"],[1,"#00000026"]])_.addColorStop(E,S);m.set(g.axis,_)}r||(n.globalAlpha=.31*v),Yh(n,g.path,g.width,m.get(g.axis))}n.globalAlpha=v})}function K0(n,e,t){n.strokeStyle=t,n.lineWidth=1.8,n.stroke(Ko(8,8,624,880,15)),e===2&&n.stroke(Ko(158,818,324,36,8))}var _i=320,pi=434,Mr=44,Bi=199,Z0=4.25,Kh=2*Math.PI,Zo;function Rd(){if(!Zo){Zo=new Path2D;for(let n=Mr;n<=Bi;n+=Z0)Zo.moveTo(_i+n,pi),Zo.arc(_i,pi,n,0,Kh)}return Zo}function J0(n){n.save(),n.globalAlpha*=.79;let e=n.createRadialGradient(_i,pi,Mr,_i,pi,Bi);e.addColorStop(0,"#15181e"),e.addColorStop(.86,"#21262e"),e.addColorStop(1,"#12151a"),n.beginPath(),n.arc(_i,pi,Bi,0,Kh),n.fillStyle=e,n.fill(),n.strokeStyle="#69707c",n.lineWidth=1,n.stroke(),n.strokeStyle="#424853",n.lineWidth=.8,n.stroke(Rd()),n.restore(),n.save();let t=n.createLinearGradient(122,465,218,607);t.addColorStop(0,"#8c9bad00"),t.addColorStop(.38,"#b3becb"),t.addColorStop(.6,"#81909d"),t.addColorStop(1,"#8c9bad00"),n.strokeStyle=t,n.lineWidth=2.8,n.beginPath(),n.arc(_i,pi,Bi,.65*Math.PI,.96*Math.PI),n.stroke(),n.restore()}function j0(n,e,t,i,s){let r=.37+e*2.4-t*1.65+.17*i;n.save(),n.beginPath(),n.arc(_i,pi,Bi,0,Kh),n.moveTo(_i+Mr,pi),n.arc(_i,pi,Mr,0,Kh),n.clip("evenodd");let a=n.globalAlpha;n.globalAlpha=a*.46;let o=n.createConicGradient(-r,_i,pi);for(let l of[0,.5])for(let[c,h]of[[0,"#e4e8ef86"],[.022,"#d3d7dd48"],[.09,"#ffffff00"],[.41,"#ffffff00"],[.478,"#d3d7dd48"],[.5,"#e4e8ef86"]])o.addColorStop(l+c,h);if(n.fillStyle=o,n.fillRect(_i-Bi,pi-Bi,Bi*2,Bi*2),n.strokeStyle=o,n.lineWidth=1.3,n.stroke(Rd()),s>0){Qi(n,640,896,s);let l=n.createConicGradient(-r,_i,pi);for(let c of[0,.5])for(let[h,f]of[[0,"#ffffff00"],[.018,"#ffcbe6"],[.04,"#9de5eb"],[.055,"#f7deb1"],[.076,"#c6b3ee"],[.1,"#ffffff00"],[.4,"#ffffff00"],[.424,"#c6b3ee"],[.445,"#f7deb1"],[.46,"#9de5eb"],[.482,"#ffcbe6"],[.5,"#ffffff00"]])l.addColorStop(c+h,f);n.strokeStyle=l,n.globalAlpha=a*.56,n.stroke(Rd())}n.restore()}var Q0=`
// q is in card widths, centered on the disc. The logo mask excludes the raised silver ink.
vec3 srBackFinish(vec3 ink, vec4 m, vec2 uv, float rake, float brush, float relief) {
  vec2 q=(uv-vec2(.5,${1-pi/896}))*vec2(1.,1.4);
  float r=length(q), px=r*640.;
  vec2 radial=q/max(r,.00001);
  float axis=.37+dot(uTilt,vec2(2.4,-1.65))+.17*uTime;
  float incidence=abs(dot(radial,vec2(cos(axis),sin(axis))));
  float fan=pow(incidence,10.), peak=pow(incidence,66.);
  float trackPhase=(px-${Mr}.)*TAU/${Z0};
  float groove=.5+.5*cos(trackPhase)*(1.-smoothstep(1.,3.14,fwidth(trackPhase)));
  float disc=smoothstep(${Mr-1}.,${Mr+2}.,px)*(1.-smoothstep(${Bi-2}.,${Bi}.,px))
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
`;var Pd=new WeakMap,Jo=new WeakMap;function Eb(n){if(Jo.has(n))return Jo.get(n);let e=document.createElement("canvas"),t=Math.min(1,1024/Math.max(n.width,n.height)),i=e.width=Math.max(1,Math.round(n.width*t)),s=e.height=Math.max(1,Math.round(n.height*t)),r=e.getContext("2d",{willReadFrequently:!0});r.drawImage(n,0,0,i,s);let a=r.getImageData(0,0,i,s),o=a.data,l=new Int32Array(i*s),c=0,h=0,f=0;function u(m){let v=m*4;o[v+3]!==255||Math.min(o[v],o[v+1],o[v+2])<232||(o[v+3]=0,l[c++]=m)}function d(m){h++,o[m*4+3]<255?f++:u(m)}for(let m=0;m<i;m++)d(m),s>1&&d((s-1)*i+m);for(let m=1;m<s-1;m++)d(m*i),i>1&&d(m*i+i-1);if(f||c*2<h)return Jo.set(n,n),n;for(let m=0;m<c;m++){let v=l[m],g=v%i;g>0&&u(v-1),g+1<i&&u(v+1),v>=i&&u(v-i),v+i<i*s&&u(v+i)}return c===l.length?(Jo.set(n,n),n):(r.putImageData(a,0,0),Jo.set(n,e),e)}function jo(n,e=!1){if(!n?.width)return null;if(e&&(n=Eb(n)),Pd.has(n))return Pd.get(n);let t=Math.min(1,320/Math.max(n.width,n.height)),i=document.createElement("canvas"),s=i.width=Math.max(1,Math.round(n.width*t)),r=i.height=Math.max(1,Math.round(n.height*t)),a=i.getContext("2d",{willReadFrequently:!0});a.drawImage(n,0,0,s,r);let l=a.getImageData(0,0,s,r).data,c=0;for(let E=3;E<l.length;E+=52)l[E]<48&&c++;let h=c>s*r/13*.015,f=s,u=-1,d=r,m=-1,v=new Map;for(let E=0;E<r;E++)for(let S=0;S<s;S++){let w=(E*s+S)*4;if(l[w+3]<110)continue;f=Math.min(f,S),u=Math.max(u,S),d=Math.min(d,E),m=Math.max(m,E);let A=l[w],y=l[w+1],x=l[w+2],P=Math.max(A,y,x)-Math.min(A,y,x);if(P<28||Math.max(A,y,x)<55)continue;let F=(A>>5)*64+(y>>5)*8+(x>>5),k=v.get(F)||[0,0,0,0,0];k[0]+=P*P,k[1]+=A,k[2]+=y,k[3]+=x,k[4]++,v.set(F,k)}let g=[...v.values()].sort((E,S)=>S[0]-E[0])[0],p=g?"#"+g.slice(1,4).map(E=>Math.round(E/g[4]).toString(16).padStart(2,"0")).join(""):"",b=Math.floor(Math.max(0,f-1)*n.width/s),M=Math.floor(Math.max(0,d-1)*n.height/r),_=u<0?null:{image:n,transparent:h,accent:p,x:b,y:M,w:Math.ceil(Math.min(s,u+2)*n.width/s)-b,h:Math.ceil(Math.min(r,m+2)*n.height/r)-M};return Pd.set(n,_),_}function Id(n,e,t,i,s,r,a,o,l,c){n.imageSmoothingQuality="high",n.drawImage(e.image,t,i,s,r,a,o,l,c)}function Ld(n,e,t,i,s,r){let a=e.image,o=Math.max(s/a.width,r/a.height),l=s/o,c=r/o;Id(n,e,Math.max(0,(a.width-l)/2),Math.max(0,(a.height-c)*.035),l,c,t,i,s,r)}function eg(n,e,t,i,s,r){let a=Math.min(Math.max(s/e.w,r/e.h),s*1.17/e.w),o=e.w*a;Id(n,e,e.x,e.y,e.w,e.h,t+(s-o)/2,i,o,e.h*a)}function Dd(n,e,t,i,s,r){if(!e)return;let a=e.transparent?Math.min(e.h,e.w*1.86):e.h,o=Math.min(s/e.w,r/a),l=e.w*o,c=a*o;Id(n,e,e.x,e.y,e.w,a,t+(s-l)/2,i+Math.min(r*.11,(r-c)/2),l,c)}var tg={saber:"M-112 85L71 -100L112 -118L96 -74L-85 110ZM-90 50L-49 91",caster:"M0 -120L69 -24L0 33L-69 -24ZM0 33V116M-97 11L-72 60L-27 78M97 11L72 60L27 78",shielder:"M0 -116L102 -76L84 27L48 83L0 119L-48 83L-84 27L-102 -76ZM0 -84V81",ranger:"M-104 -76Q72 -85 89 101L8 5ZM-75 89L90 -77M42 -73L96 -84L85 -32",ex:"M0 -118L112 -13L0 119L-112 -13ZM-112 -13H112M0 -118L-38 -13L0 119L38 -13Z"};function es(n,e,t,i){n.strokeStyle=t,n.lineWidth=i,n.stroke(new Path2D(e))}function Zh(n){let e=document.createElement("canvas");e.width=e.height=96;let t=e.getContext("2d"),i=t.createImageData(96,96),s=314159;for(let r=0;r<96;r++)for(let a=0;a<96;a++){s=Math.imul(s,1664525)+1013904223>>>0;let o=(r*96+a)*4,l=s>>>31?255:0;i.data[o]=i.data[o+1]=i.data[o+2]=l,i.data[o+3]=2+(s>>>26)*.19+((a+r)%8<2?3:0)}return t.putImageData(i,0,0),n.createPattern(e,"repeat")}function Jh(n,e,t,i,s){n.fillStyle=s,n.beginPath();for(let r=0;r<i;r+=7)for(let a=r%14?3.5:0;a<=640;a+=7){let o=1-Math.abs(r+.71*a-e)/t;if(o<=.04)continue;let l=2.1*Math.sqrt(o);n.moveTo(a+l,r),n.arc(a,r,l,0,Math.PI*2)}n.fill()}function Cb(n,e,t){n.fillStyle="#2f333d",n.fill(new Path2D("M0 380L190 245H230L0 408Z M640 106L548 170H495L640 69Z")),Jh(n,518,95,608,"#626872"),es(n,"M32 134V463L51 482 M607 128V189 M607 405V485L587 505 M40 477L120 420 M533 177L601 129","#636a76",1),n.beginPath();for(let i=0;i<34;i++){let s=151+i*9;n.moveTo(32,s),n.lineTo(32+(i%5===0?12:4),s)}n.stroke(),n.save(),n.translate(607,204),n.rotate(Math.PI/2),n.font="600 13px Consolas, monospace",n.textAlign="left",n.fillStyle="#a2a8b1",n.fillText("ARCHIVE // UNIT-"+String(e.seriesId||1).padStart(2,"0"),0,0),n.restore();for(let[i,s]of[[32,120],[603,505],[100,500]])es(n,`M${i-7} ${s}h14 M${i} ${s-7}v14`,"#9298a3",1);n.globalAlpha=.58,n.fillStyle=t,n.fillRect(0,0,640,612)}function ng(n){n.save(),n.strokeStyle="#424751",n.lineWidth=1,n.strokeRect(3.5,3.5,633,889),n.strokeRect(6.5,6.5,627,883),es(n,"M259 39l9 -13 M267 39l9 -13 M275 39l9 -13","#454953",2.3),n.setLineDash([2,5]),es(n,"M18 606H165L210 576H533L565 552H622","#a2a6ad",1.2),n.restore()}function ig(n,e,t,i){let s=n.createLinearGradient(42,0,555,612);if(s.addColorStop(0,t?"#1e2632":"#23262d"),s.addColorStop(1,t?"#12171f":"#16181e"),n.fillStyle=s,n.fillRect(0,0,640,896),n.save(),n.beginPath(),n.rect(0,0,640,601),n.clip(),t===0)Cb(n,e,i);else{n.strokeStyle="#a9bfd214",n.lineWidth=.85,n.beginPath();for(let r=-624;r<1264;r+=16)n.moveTo(r,0),n.lineTo(r+444,612),n.moveTo(r,0),n.lineTo(r-444,612);n.stroke(),n.translate(247,284),n.scale(2.06,2.06),n.globalAlpha=.12,n.lineJoin="bevel",es(n,tg[e.classId]||tg.ex,"#c6d7ed",10)}n.restore()}var Rb="M0 601H167L210 572H535L565 547H640V805H0Z",Pb="M510 12H624L607 72H493Z";function sg(n,e){let t=new Path2D(Rb);if(n.fillStyle=e?"#151a22":"#0b0b0c",n.fill(t),!!e){n.save(),n.clip(t),n.beginPath();for(let i=-190;i<850;i+=5)n.moveTo(i,543),n.lineTo(i-165,805);n.lineWidth=.8,n.strokeStyle="#bfcfe00c",n.stroke(),n.restore()}}function jh(n,e){n.save(),n.lineJoin="bevel",es(n,"M10 113V79L18 71H276 M319 10H460L476 25 M630 112V523L617 536 M10 545V574L21 585H156 M12 691V773L22 783 M627 684V779L600 806H550",e,1.7),es(n,Pb,e,2.1),n.fillStyle=e,n.font="900 46px Bahnschrift, Arial, sans-serif",n.textAlign="center",n.textBaseline="alphabetic",n.fillText("R",559,59),es(n,"M36 608H110L100 671H25Z",e,1.6),es(n,"M0 597H167L210 568H536L565 543H640 M34 684H88 M320 811V823 M320 854V869",e,2.3);for(let t=0;t<8;t++){let i=537+t*8;es(n,`M${i} 678l-3 ${t%3?5:9}`,e,1.4)}n.restore()}function Qh(n,e){e.transparent?Ld(n,e,0,19,640,597):Ld(n,e,58,92,524,490)}function rg(n,e,t){let i=n.getContext("2d");i.save(),i.scale(n.width/640,n.height/896),i.clearRect(0,0,640,896),i.fillStyle="#fff",t||(i.fill(new Path2D("M0 66H286L311 0H493L461 99H640V539H564L537 563H209L166 592H0Z")),i.globalCompositeOperation="destination-out",e?Qh(i,e):i.fillRect(166,230,304,177),i.globalCompositeOperation="source-over"),i.strokeStyle="#fff",i.lineWidth=7,i.strokeRect(3.5,3.5,633,889),i.restore()}function Ud(n,e,t,i){let s=n.getContext("2d");s.save(),s.scale(n.width/640,n.height/896),s.clearRect(0,0,640,896),e?.transparent&&!t&&(s.save(),s.clip(new Path2D("M0 66H286L311 0H493L461 99H640V539H564L537 563H209L166 592H0Z")),Qh(s,e),s.globalCompositeOperation="source-in",s.fillStyle="#000",s.fillRect(0,0,640,896),s.restore()),i&&jh(s,"#00ff00"),s.restore()}function ag(n,e,t){let i=580+t,s=e.getContext("2d");s.setTransform(e.width/640,0,0,e.height/896,0,0),s.clearRect(0,0,640,896),s.drawImage(n,0,0,640,896),s.globalCompositeOperation="source-in";let r=s.createLinearGradient(i-92,315,i+90,223);for(let[o,l]of[[0,"#eaf5ff00"],[.35,"#eaf5ff0c"],[.5,"#eff8ff4c"],[.57,"#eaf5ff21"],[1,"#eaf5ff00"]])r.addColorStop(o,l);s.fillStyle=r,s.fillRect(0,0,640,896),s.globalCompositeOperation="source-over";let a=s.createLinearGradient(i-380,310,i+20,108);for(let[o,l]of[[0,"#657487"],[.31,"#99a8bb"],[.48,"#f4f8ff"],[.54,"#ccd6e1"],[.78,"#586476"],[1,"#95a3b7"]])a.addColorStop(o,l);jh(s,a)}var Ib=25.6.toFixed(1),ef=`
vec3 archiveFoil(vec3 ink, vec2 uv, vec2 tilt, float coverage, float strength) {
  vec2 paper = uv * vec2(1.,1.4);
  vec2 grid = vec2(paper.x + paper.y, paper.x - paper.y) * ${Ib};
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
`;function tf(n,e,t,i=!1){n.save();let s=320+(e*.93-t*.46)*640/.81,r=n.createLinearGradient(s-156,522,s+156,354);for(let[a,o]of[[0,"#bfcedc30"],[.24,"#c8cedb48"],[.48,"#e5dcee91"],[.59,"#deedf58a"],[.78,"#d1dfeb48"],[1,"#c7cfdd30"]])r.addColorStop(a,o);n.globalAlpha*=i?.52:.85,n.strokeStyle=r,n.lineWidth=1.65,n.beginPath();for(let a=-900;a<1550;a+=25)n.moveTo(a,0),n.lineTo(a+896,896),n.moveTo(a,0),n.lineTo(a-896,896);n.stroke();for(let a=0;a<70;a++){let o=(a*281+37)%640,l=(a*157+a*a*3+19)%896,c=(o/640-.5)*.81+(.5-l/896)*.62-e*.93+t*.46,h=Math.exp(-c*c/.042);if(h<.08)continue;n.fillStyle=`rgba(231,237,249,${.2+.59*h})`;let f=1.4+a%5*.43;n.beginPath(),n.moveTo(o,l-f*1.6),n.lineTo(o+f*.3,l-f*.3),n.lineTo(o+f,l),n.lineTo(o+f*.3,l+f*.3),n.lineTo(o,l+f*1.6),n.lineTo(o-f*.3,l+f*.3),n.lineTo(o-f,l),n.lineTo(o-f*.3,l-f*.3),n.closePath(),n.fill()}n.restore()}var ln=640,yn=896,zs=[[126,446,234,307,372,307,344,342,253,342,180,436,232,436,300,350,350,350,264,460,140,460],[285,516,375,400,501,400,516,416,407,557,269,557,296,522,387,522,463,424,409,424,336,516],[198,490,212,472,427,374,414,392]],rf=[38,94,94,38,525,38,602,115,602,790,535,858,116,858,38,780];function kt(n,e,t,i,s=1){n.beginPath(),n.moveTo(e[0],e[1]);for(let r=2;r<e.length;r+=2)n.lineTo(e[r],e[r+1]);n.closePath(),t&&(n.fillStyle=t,n.fill()),i&&(n.strokeStyle=i,n.lineWidth=s,n.stroke())}function Gn(n,e,t,i=1){if(t){n.beginPath(),n.moveTo(e[0],e[1]);for(let s=2;s<e.length;s+=2)n.lineTo(e[s],e[s+1]);n.lineWidth=i,n.strokeStyle=t,n.stroke()}}function lg(n,e){n.save();for(let[t,i]of[[44,45],[596,45],[44,851],[596,851]])n.strokeStyle=e,n.lineWidth=1.5,n.beginPath(),n.arc(t,i,7,0,2*Math.PI),n.stroke(),Gn(n,[t-13,i,t+13,i],e),Gn(n,[t,i-13,t,i+13],e);n.restore()}function Lb(n){return[58+n,308,58+n,202+n,135+n,125+n,301+n,125+n,329+n,97+n]}var jn=[["#20262b","#2c343b","#424a50","#586269"],["#29323b","#43515b","#667480","#96a7b1"],["#5b6575","#9da5b2","#dce3ee","#ffffff"],["#100d18",Yt.valley,Yt.face,Yt.peak],["#6d7892","#adb7c9","#e2e6ed","#fffdf6"]],Db=[["#30363d","#151a20","#222930","#101419"],["#202020","#1b1b1b","#161616","#101010"],["#1a122b","#0d0916","#181124","#100c18"],["#f2f5fc","#eff2fa","#e1e6ef","#d1d9e8"]],og=[.8,.84,.6,.49,.39];function Vs(n,e){n.translate(320,434),n.scale(og[e],og[e]),n.translate(-320,-434)}function br(n,e,t){if(e===2)return;let[i,s,r,a]=t;if(e===3){for(let o of[-1,1]){n.save(),n.translate(320,0),n.scale(o,1),kt(n,[10,178,174,231,238,303,204,408,181,355,207,308,152,255,10,208],s,r,2),kt(n,[15,180,175,232,235,302,218,305,164,249,15,198],r),kt(n,[175,240,222,294,203,295,164,250],a),kt(n,[220,438,195,560,135,618,8,707,36,649,149,557,181,494],s,r,2),kt(n,[195,554,188,573,12,707,73,638],r),Gn(n,[228,434,206,560,135,631,13,716],a,2.5);for(let l=0;l<4;l++){let c=125+10*l,h=270+l*4;Gn(n,[c,h,c+7,h+11],a,2)}n.restore()}return}for(let o of[-1,1]){n.save(),n.translate(320,0),n.scale(o,1),kt(n,[0,95,107,263,62,333,0,257],o>0?r:s,r,2),kt(n,[0,95,63,333,0,257],o>0?s:i),kt(n,[117,258,228,417,146,502,97,414,65,338],o>0?i:s,r,2),kt(n,[117,258,227,417,188,430,158,361],r),kt(n,[193,445,232,425,104,633,67,599],s,r,2),kt(n,[98,639,0,785,0,598,56,560],o>0?s:r,r,2),kt(n,[65,607,0,785,6,660],o>0?i:s),kt(n,[188,268,273,379,247,396,218,329],s,r,2),kt(n,[231,525,253,495,210,595,175,627],s,r,1.5),Gn(n,[0,95,106,263,164,340],a,3),Gn(n,[228,431,103,636,0,785],a,2);for(let l=1;l<8;l++){let c=10*l;Gn(n,[1,111+c*1.5,c*.65,212+c],r,1.1)}n.restore()}}function cg(n,e=0,t=0){let i=n.createRadialGradient(320-e*48,434-t*48,12,320,434,300);i.addColorStop(0,"#b2bdd4"),i.addColorStop(1,"#cbd4e4"),af(n,4,i),n.save(),n.clip();for(let[s,r]of[[21,"#4351720b"],[12,"#43517213"],[5,"#43517220"]])n.strokeStyle=r,n.lineWidth=s,n.stroke();n.restore()}function kd(n,e,t=0,i=0){kt(n,rf,null,e||"#606875",2.4),n.save(),n.translate(320,448),n.scale(.974,.981),n.translate(-320,-448),kt(n,rf,null,e||"#424955",1.4),n.restore(),lg(n,e||"#8a929d"),n.save(),Vs(n,0);for(let[s,r]of zs.entries())e||(n.save(),n.translate(-1.1+t*1.6,-1.8-i*1.6),kt(n,r,"#0d1015","#14171c",2),n.restore()),kt(n,r,e||["#838d9c","#78828f","#8a93a2"][s]);n.restore(),n.textAlign="center",n.textBaseline="alphabetic",n.font="600 17px Consolas, monospace",n.fillStyle=e||"#a1a8b3",n.fillText("N // STANDARD ARCHIVE",320,788);for(let s=0;s<29;s++)n.fillRect(265+s*3.8,801,s%3===0?2.2:1.1,s%5===0?12:8)}function el(n,e,t){if(!e)return kd(n,t);kt(n,rf,null,t,e?2.5:2),lg(n,t),n.save(),Vs(n,e);for(let i of zs)kt(n,i,t);n.restore(),n.textAlign="center",n.textBaseline="alphabetic",n.font="600 15px Consolas, monospace",n.fillStyle=t,n.fillText("R // TITANIUM EDITION",320,806)}function Ub(n,e){if(!e){n.fillStyle="#1b1e24",n.fillRect(0,0,ln,yn),kt(n,[0,0,478,0,0,335],"#262a33"),kt(n,[640,466,640,896,68,896],"#262a33"),Jh(n,321,42,338,"#464d58"),Jh(n,924,46,896,"#383e49");for(let s=0;s<5;s++){let r=109+s*11;Gn(n,[r,78,r+10,63],"#737c89",3),Gn(n,[665-r,764,655-r,779],"#737c89",3)}n.save(),n.globalAlpha=.58,n.fillStyle=Zh(n),n.fillRect(0,0,ln,yn),n.restore(),kd(n);return}let t=n.createLinearGradient(32,32,586,850);if(t.addColorStop(0,"#232a35"),t.addColorStop(1,"#151a22"),n.fillStyle=t,n.fillRect(0,0,ln,yn),e){n.save(),n.transform(1,-.09,0,1,0,0);let s=71243;for(let r=0;r<960;r+=1.7){s=Math.imul(s,1664525)+1013904223>>>0;let a=(s>>>18)%930-270;n.fillStyle=s&256?"#d0e0f415":"#03060b4d",n.fillRect(a,r,65+(s>>>6)%520,.78)}n.restore()}n.save(),n.translate(.8,1.1),el(n,e,"#090e14"),n.translate(-1.6,-2.2),el(n,e,"#4f5d6e"),n.restore();let i=n.createLinearGradient(142,190,498,640);for(let[s,r]of[[0,"#596679"],[.37,"#8e9eaf"],[.5,"#c1ccd8"],[.64,"#728194"],[1,"#536073"]])i.addColorStop(s,r);el(n,e,i)}function hg(n,e){if(n.save(),e<2){Ub(n,e),n.restore();return}let t=e===2||e===4?n.createRadialGradient(320,420,16,320,448,547):n.createLinearGradient(30,0,585,yn),i=Db[Math.max(0,e-1)];t.addColorStop(0,i[0]),t.addColorStop(.28,i[1]),t.addColorStop(.65,i[2]),t.addColorStop(1,i[3]),n.fillStyle=t,n.fillRect(0,0,ln,yn),n.save(),e===4?Ed(n):($h(n,e),e===2&&J0(n)),n.restore(),br(n,e,jn[e]),e===4&&cg(n),Fd(n,e),n.restore()}function Fd(n,e){let t=e>=2;n.save(),Vs(n,e);let i=n.createLinearGradient(110,270,477,578);i.addColorStop(0,t?jn[e][2]:"#56606a"),i.addColorStop(.35,t?jn[e][0]:"#323b44"),i.addColorStop(.52,t?jn[e][3]:jn[e][2]),i.addColorStop(.7,t?jn[e][1]:"#38414b"),i.addColorStop(1,t?jn[e][0]:"#252d35");for(let r of zs)n.save(),n.translate(1.5,4),kt(n,r,t?jn[e][0]:"#090c10",t?jn[e][0]:"#0e1318",2),n.restore(),kt(n,r,i,jn[e][2],1.7);let s=t?jn[e][3]:e===1?"#798590":"#565f69";Gn(n,[126,446,234,307,370,307],s,2.5),Gn(n,[516,416,407,557,271,557],s,2),e>=2&&(Gn(n,[218,326,234,307,279,307],e===2?jn[2][3]:e===4?"#efdfc9":Yt.peak,2),Gn(n,[449,502,407,557,375,557],e===2?jn[2][2]:e===4?"#c8d8e8":Yt.face,1.5)),n.restore()}function af(n,e,t){e===3?kt(n,[320,207,466,259,522,315,492,493,463,555,320,662,177,555,148,493,118,315,174,259],t):e===4&&kt(n,[320,137,523,434,320,731,117,434],t)}function fg(n){let e=n===3?1536:768,t=Math.round(e*yn/ln),i=document.createElement("canvas");i.width=e,i.height=t;let s=i.getContext("2d",{willReadFrequently:!0,alpha:!1});s.scale(e/ln,t/yn);let r=new Uint8Array(e*t*4);function a(o,l){s.fillStyle="#000",s.fillRect(0,0,ln,yn),l();let c=s.getImageData(0,0,e,t).data;for(let h=0;h<c.length;h+=4)r[h+o]=c[h]}return a(0,()=>{if(n<2)return el(s,n,"#fff");n!==2&&n!==3&&kt(s,rf,null,"#767676",3),br(s,n,["#383838","#666666","#979797","#b4b4b4"]),s.save(),Vs(s,n);for(let o of zs)kt(s,o,"#fff","#eee",1.7);s.restore()}),n===4&&(a(1,()=>Gn(s,Lb(0),"#fff",1.3)),a(2,()=>{s.save(),Vs(s,4);for(let o of zs)kt(s,o,"#fff");s.restore()})),n===3&&a(2,()=>{let o=s.createLinearGradient(30,200,610,695);for(let[l,c]of[[0,"#acacac"],[.42,"#565656"],[.67,"#484848"],[1,"#a0a0a0"]])o.addColorStop(l,c);s.fillStyle=o,s.fillRect(0,0,ln,yn),br(s,n,["#666","#888","#bdbdbd","#aaa"])}),n>=3&&a(3,()=>af(s,n,"#fff")),{data:r,width:e,height:t}}function ug(n){let e=document.createElement("canvas");e.width=n===3?1280:960,e.height=e.width*yn/ln;let t=e.getContext("2d",{willReadFrequently:!0});t.scale(e.width/ln,e.height/yn),$h(t,n,!0),t.globalCompositeOperation="destination-out",br(t,n,["#fff","#fff","#fff","#fff"]),n===3?af(t,n,"#fff"):(t.beginPath(),t.arc(320,434,199,0,2*Math.PI),t.fillStyle="#fff",t.fill());let{data:i,width:s,height:r}=t.getImageData(0,0,e.width,e.height);return{data:new Uint8Array(i.buffer),width:s,height:r}}function dg(){let n=document.createElement("canvas");n.width=960,n.height=1344;let e=n.getContext("2d",{willReadFrequently:!0});e.scale(n.width/ln,n.height/yn),Ed(e,!0),e.globalCompositeOperation="destination-out",br(e,4,["#fff","#fff","#fff","#fff"]),kt(e,[320,124,533,434,320,744,107,434],"#fff");let{data:t,width:i,height:s}=e.getImageData(0,0,n.width,n.height);return{data:new Uint8Array(t.buffer),width:i,height:s}}var nf,sf;function Fb(n,e,t,i){if(!nf){nf=new Path2D,sf=new Path2D;let c=293,h=()=>(c=Math.imul(c,1664525)+1013904223>>>0)/4294967296;for(let f=0;f<yn;f+=6)for(let u=0;u<ln;u+=6){if(h()<.4)continue;let d=u+h()*5,m=f+h()*5;nf.rect(d,m,.48+h()*.42,.65)}for(let f=-ln;f<yn+ln;f+=3.4)sf.moveTo(0,f),sf.lineTo(ln,f+ln*.66)}n.save(),n.beginPath(),n.rect(0,0,ln,yn),n.moveTo(320,95),n.lineTo(548,417),n.lineTo(320,785),n.lineTo(92,417),n.closePath(),n.clip("evenodd");let s=.72/ln,r=-.68/yn,a=s*s+r*r,o=.02+.85*e-.38*t+.1*Math.sin(i*.65),l=n.createLinearGradient((o-.54)*s/a,(o-.54)*r/a,(o+.54)*s/a,(o+.54)*r/a);for(let c=0;c<=24;c++){let h=(c/24-.5)*1.08,f=.13*Math.exp(-((h/.22)**2))+.1*Math.exp(-(((h+.027)/.085)**2));l.addColorStop(c/24,"rgba("+(h<0?"213,234,255":"255,231,239")+","+f+")")}n.fillStyle=l,n.fillRect(0,0,ln,yn),n.strokeStyle=l,n.lineWidth=.5,n.stroke(sf),n.fill(nf),n.restore()}function kb(n,e,t,i){n.save();for(let[s,r,a]of wd){let o=.71*(s/ln-r/yn),l=o-.76*e+.43*t-.085*Math.sin(i*.57),c=o-.86*e+.46*t-.065*Math.sin(i*.51),f=Math.max(Math.exp(-((c/.088)**2)),Math.exp(-(((l+.037)/.095)**2)),.79*Math.exp(-(((l-.208)/.059)**2)))**3*(.44+.56*Math.min(1,Math.hypot(e,t)*3));if(!(f<.02)){n.save(),n.translate(s,r);for(let[u,d,m]of[[0,a,f],[Math.PI/4,a*.42,f*.45]])n.save(),n.rotate(u),n.globalAlpha=m,kt(n,[0,-d,.65,-.65,d,0,.65,.65,0,d,-.65,.65,-d,0,-.65,-.65],"#fffffc"),n.restore();n.restore()}}n.restore()}var Qo;function Nb(n,e,t,i){if(!Qo){Qo=Array.from({length:16},()=>new Path2D);let a=21973,o=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296,l=Array.from({length:17},(c,h)=>Array.from({length:13},(f,u)=>[(u-1+o()*.63)*64,(h-1+o()*.63)*64]));for(let c=1;c<l.length;c++)for(let h=1;h<l[c].length;h++){let f=Qo[Math.floor(o()*Qo.length)];f.moveTo(...l[c-1][h-1]),f.lineTo(...l[c-1][h]),f.lineTo(...l[c][h]),f.lineTo(...l[c][h-1]),f.closePath()}}let s=Math.min(1,Math.hypot(e,t)*3),r=.5+.5*Math.cos(i*.59);n.save(),n.fillStyle="#4a257a";for(let[a,o]of Qo.entries()){let l=.5+.5*Math.cos(a*Math.PI/8+e*4.8+t*3.2);n.globalAlpha=.018+.038*l+(.06*r+.57*s)*l**15,n.fill(o)}n.restore()}function Nd(n,e,t,i,s,r,a=0,o=0){n.save(),n.translate(-e/2,-t/2),n.scale(e/ln,t/yn);let l=s*.9+r*.45,c=2*Math.PI;if(i<2){if(i===0)o>0&&(n.save(),Qi(n,ln,yn,o),tf(n,-s,r,!0),n.restore()),kd(n,null,s,r);else{let h=395+l*640,f=n.createLinearGradient(300,h-202,328,h+198);for(let[d,m]of[[0,"#afc6e000"],[.5,"#afc6e020"],[1,"#afc6e000"]])f.addColorStop(d,m);n.fillStyle=f,n.fillRect(0,0,ln,yn);let u=n.createLinearGradient(94+l*490,364,542+l*490,203);for(let[d,m]of[[0,"#607186"],[.27,"#8f9fb0"],[.48,"#f4f8ff"],[.57,"#cbd7e3"],[.81,"#66778b"],[1,"#8594a4"]])u.addColorStop(d,m);el(n,i,u)}n.restore();return}if(i===4)Fb(n,s,r,a),Y0(n,s,r,a);else if(i>=2){if(i===3&&Nb(n,s,r,a),$0(n,i,s,r,a),i===3){let h=l*410+16*Math.sin(a*.56),f=n.createLinearGradient(90+h,315,423+h,531);for(let[u,d]of[[0,Yt.valley],[.35,Yt.face],[.49,Yt.peak],[.66,Yt.valley],[1,Yt.face]])f.addColorStop(u,d);br(n,i,[jn[i][0],f,Yt.face,Yt.peak])}if(i===2){j0(n,s,r,a,o),Fd(n,i);let h=320+s*440-r*210,f=n.createLinearGradient(h-85,445,h+85,484);f.addColorStop(0,"transparent"),f.addColorStop(.48,"#f5f7fb9c"),f.addColorStop(1,"transparent"),n.save(),Vs(n,i);for(let u of zs)kt(n,u,f);n.restore()}}if(i>=3){if(i===4){let h=s*105+r*70+38*Math.sin(a*.39),f=n.createLinearGradient(248+h,486,391+h,385);f.addColorStop(0,di(0,0)),f.addColorStop(.4,di(.14+s*.9,.87)),f.addColorStop(.62,di(.47+s*.9,.7)),f.addColorStop(1,di(0,0)),br(n,i,[null,f,f,f])}if(n.save(),i===4?cg(n,s,r):af(n,i,"#15101e"),n.clip(),n.translate(320,434),i===4)for(let h=0;h<4;h++){let f=(h/4+a*.2)%1,u=28+f*257;n.save(),n.translate(-s*(1-f)*54,-r*(1-f)*54),n.globalAlpha=.84*Math.sin(Math.PI*f),kt(n,[0,-u,u*.69,0,0,u,-u*.69,0],null,f>.55?"#ffffff":"#ebd8ff",1.8),n.restore()}for(let[h,f,u]of[[134,.29,i===3?Yt.face:"#f8fbff"],[103,-.37,i===3?"#57455e":"#fffaf3"]]){n.save(),n.translate(-s*h*.13,-r*h*.13),n.rotate(a*f),i===4&&(n.globalAlpha=.88),n.strokeStyle=u,n.lineWidth=i===4?1.35:.95,n.setLineDash([9,6]),n.beginPath(),n.arc(0,0,h,0,c),n.stroke(),n.setLineDash([]);for(let d=0;d<48;d++)Gn(n,[0,h+6,0,h+(d%4===0?15:10)],u,i===3?1.15:1.9),n.rotate(c/48);i===4&&(n.strokeStyle=h>110?"#b4f4ff":"#e1ccff",n.lineWidth=2.3,n.beginPath(),n.arc(0,0,h,a*.55+h,a*.55+h+.45),n.stroke()),n.restore()}if(i===4){n.save(),n.filter="blur("+Math.max(.7,e/ln*3.6)+"px)",n.translate(-320+2.5-s*42,-421+r*42),Vs(n,4);for(let h of zs)kt(n,h,"#44547155");n.restore()}if(n.restore(),Fd(n,i),i===4){let h=s*115+36*Math.sin(a*.57),f=n.createLinearGradient(230+h,474,394+h,389);f.addColorStop(0,di(0,0)),f.addColorStop(.45,di(a*.1+s,.76)),f.addColorStop(1,di(0,0)),n.save(),Vs(n,i);for(let u of zs)kt(n,u,f);n.restore(),kb(n,s,r,a)}}n.restore()}var mg=`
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
`;function gg(n,e,t,i){let s=i%2<1?.215:.785;n.translate(e*s,t*(1-.57-i%5*.018)),n.transform(1,0,-.17,1,0,0),n.scale(e,-e)}function pg(n,e,t,i){n.strokeStyle=t,n.lineWidth=i,n.beginPath(),n.arc(0,0,e,0,Math.PI*2),n.stroke()}function vg(n,e,t,i,s){let r=s%113,a=r%11*.27;n.save(),n.fillStyle="#171c22",n.fillRect(0,0,e,t);let o=l=>(l+.69)*e;n.beginPath(),n.moveTo(o(-.18),0),n.lineTo(o(.09),0),n.lineTo(e*.09,t),n.lineTo(e*-.18,t),n.closePath(),n.fillStyle=i+"65",n.fill(),n.strokeStyle="#cadbd866",n.lineWidth=2,n.stroke(),n.save(),n.clip(),n.lineWidth=1.5,n.beginPath();for(let l=-e;l<t;l+=22)n.moveTo(0,l),n.lineTo(e,l+e*.92);n.stroke(),n.restore(),gg(n,e,t,r),n.fillStyle="#23272d",n.beginPath(),n.arc(0,0,.568,0,Math.PI*2),n.fill(),n.fillStyle=i+"34",n.fill();for(let l=Math.ceil(.126*86);l<.568*86;l++)pg(n,l/86,l%5===0?"#d5e5ed41":"#c6d7e126",.0018);for(let[l,c]of[[.05,.015],[.113,.0017],[.126,.0028],[.539,.0025],[.552,.002]])pg(n,l,"#e1eeed75",c);for(let l of[-1,1]){n.beginPath();for(let c=0;c<=360;c++){let h=Math.PI*c/180,f=.477+.008*Math.sin(h*5+a)+l*.021*Math.sin(h*16+a+(l>0?0:.34)),u=f*Math.cos(h),d=f*Math.sin(h);c===0?n.moveTo(u,d):n.lineTo(u,d)}n.strokeStyle=l>0?"#cfebf5a2":i+"b8",n.lineWidth=.002,n.stroke()}n.beginPath();for(let l=0;l<96;l++){if((l/32+a*.17)%1<.33)continue;let c=Math.PI*2*l/96-Math.PI,h=l%8===0?.596:.587;n.moveTo(Math.cos(c)*.577,Math.sin(c)*.577),n.lineTo(Math.cos(c)*h,Math.sin(c)*h)}n.strokeStyle="#dae4e5a6",n.lineWidth=.0025,n.stroke(),n.restore()}function Bd(n,e,t,i,s,r,a,o=!1){let l=s%113;n.save(),gg(n,e,t,l);let c=.67+l%11*.27*.19+r*1.48-a*.97;if(n.beginPath(),n.arc(0,0,.568,0,Math.PI*2),n.arc(0,0,.126,0,Math.PI*2,!0),o){let h=n.createConicGradient(c-.42,0,0),f=[[0,"#cb84ff00"],[.022,"#d592fda9"],[.041,"#84eafb91"],[.063,"#bcfbb288"],[.083,"#ffe388a0"],[.106,"#fd9ad389"],[.134,"#fd9ad300"]];for(let u of[0,.5])for(let[d,m]of f)h.addColorStop(u+d,m);h.addColorStop(1,"#cb84ff00"),n.fillStyle=h}else{let h=n.createConicGradient(c,0,0);for(let[f,u]of[[0,"#e2f4fa93"],[.022,i+"87"],[.095,"#cbdcef15"],[.25,"#02060410"],[.405,"#cbdcef15"],[.478,i+"87"],[.5,"#e2f4fa93"],[.522,i+"87"],[.595,"#cbdcef15"],[.75,"#02060410"],[.905,"#cbdcef15"],[.978,i+"87"],[1,"#e2f4fa93"]])h.addColorStop(f,u);n.fillStyle=h}n.fill("evenodd"),n.restore()}var gs=n=>Math.min(1,Math.max(0,n));function xg(){let n=document.createElement("canvas");return n.width=160,n.height=224,n}function yg(n,e,t){let i=n.width,s=n.height,r=n.getContext("2d",{willReadFrequently:!0});r.clearRect(0,0,i,s),r.drawImage(e,0,0,i,s);let a=r.getImageData(0,0,i,s),o=a.data,l=i*s,c=new Float32Array(l),h=new Float32Array((i+1)*(s+1));for(let w=0;w<s;w++){let A=0;for(let y=0;y<i;y++){let x=w*i+y,P=x*4,F=o[P],k=o[P+1],z=o[P+2];c[x]=gs((F-k-2)/16)*gs((F-z+1)/16)*gs((k-z+29)/26)*gs((F-65)/70)*gs((115-F+k)/45)*o[P+3]/255,A+=c[x],h[(w+1)*(i+1)+y+1]=h[w*(i+1)+y+1]+A}}let f=.5,u=.245,d=.13,m=8,v=7,g=i+1;for(let w=15;w<s*.59;w+=2)for(let A=18;A<i-18;A+=2){let y=(w-v)*g,x=(w+v)*g,F=(h[x+A+m]-h[y+A+m]-h[x+A-m]+h[y+A-m])/(4*m*v)*(.44+.56*Math.exp(-((A/i-.5)**2/.1+(w/s-.23)**2/.065)));F>d&&(d=F,f=A/i,u=w/s)}let p=new Float32Array(l),b=new Float32Array(l),M=new Float32Array(l),_=new Float32Array(l),E=new Float32Array(l);function S(w,A){return 1+31*(Math.max(Math.abs(o[w]-o[A]),Math.abs(o[w+1]-o[A+1]),Math.abs(o[w+2]-o[A+2]))/255)}for(let w=0;w<s;w++)for(let A=0;A<i;A++){let y=w*i+A,x=A/i-f,P=w/s-u,F=Math.hypot(x/.146,(P+.012)/.108);if(E[y]=gs((1.37-F)*3.4),t)continue;let k=P<-.06?.15:.22+.07*Math.sin(Math.PI*gs(P/.72)),z=Math.hypot(x/k,(P-.15)/.57);p[y]=F<.63||P>0&&P<.62&&Math.abs(x)<.046?0:1e4,b[y]=z>1.7||A<3||A>=i-3||w>=s-2?0:1e4,A&&(M[y]=S(y*4,(y-1)*4)),w&&(_[y]=S(y*4,(y-i)*4))}if(!t)for(let w of[p,b])for(let A=0;A<3;A++){for(let y=0;y<l;y++)y%i&&(w[y]=Math.min(w[y],w[y-1]+M[y])),y>=i&&(w[y]=Math.min(w[y],w[y-i]+_[y]));for(let y=l-1;y>=0;y--)y%i<i-1&&(w[y]=Math.min(w[y],w[y+1]+M[y+1])),y<l-i&&(w[y]=Math.min(w[y],w[y+i]+_[y+i]))}for(let w=0;w<l;w++){let A=w*4;o[A]=t?o[A+3]:255*gs(.5+(b[w]-p[w])/37),o[A+1]=255*Math.max(E[w],gs(c[w]*1.65)),o[A+2]=0,o[A+3]=255}return r.putImageData(a,0,0),{x:f,y:u}}function of(n,e,t,i,s){let r=new Path2D;return r.moveTo(n+s,e),r.lineTo(n+t-s,e),r.lineTo(n+t,e+s),r.lineTo(n+t,e+i-s),r.lineTo(n+t-s,e+i),r.lineTo(n+s,e+i),r.lineTo(n,e+i-s),r.lineTo(n,e+s),r.closePath(),r}var lf,tl;function _g(){tl||(lf=of(24,24,592,848,23),tl=of(0,0,640,896,11),tl.addPath(lf))}function Mg(n,e,t,i){_g(),n.save();let s=54*Math.sin(i*.37)+e*102+t*63,r=n.createLinearGradient(0,s-60,570,870+s);for(let[a,o]of[[0,"#673792"],[.15,"#edc879"],[.26,"#705380"],[.45,"#442263"],[.58,"#ffdf91"],[.74,"#9862b7"],[.9,"#d5ae68"],[1,"#44234f"]])r.addColorStop(a,o);n.fillStyle=r,n.fill(tl,"evenodd"),n.save(),n.clip(tl,"evenodd"),n.strokeStyle="#ffdf9f77",n.lineWidth=1;for(let a=-896;a<640;a+=13)n.beginPath(),n.moveTo(a,0),n.lineTo(a+896,896),n.stroke();n.restore(),n.strokeStyle="#f8d484",n.lineWidth=2.2,n.stroke(lf),n.strokeStyle="#351b47",n.lineWidth=2.6,n.stroke(of(19,19,602,858,25)),n.strokeStyle="#ffdf9c",n.lineWidth=1.3,n.stroke(of(4,4,632,888,16)),n.restore()}function bg(n,e,t){let l=n.createLinearGradient(510,27,618,63),c=.5+.2*Math.sin(e*.55+t*4);l.addColorStop(0,"#9366b4"),l.addColorStop(c,"#ffdf92"),l.addColorStop(1,"#bf8f58"),n.save(),n.fillStyle=l,n.beginPath(),n.moveTo(537,27),n.lineTo(612,27),n.lineTo(599,73),n.lineTo(524,73),n.closePath(),n.fill(),n.fillStyle=l,n.fillRect(34,724,182,1.5),n.restore()}function Sg(n,e,t,i,s){if(_g(),n.save(),n.clip(lf),s){let r=new Path2D;r.rect(0,0,640,896),r.moveTo(s.x*640+99,s.y*896),r.ellipse(s.x*640,s.y*896,99,112,0,0,2*Math.PI),n.clip(r,"evenodd")}n.globalCompositeOperation="screen";for(let r=0;r<3;r++){let a=90+r*207+32*Math.sin(e*.38+r)+t*16,o=n.createLinearGradient(a,0,a+114,65);o.addColorStop(0,"#ffe08a00"),o.addColorStop(.49,r===1?"#bf86ff26":"#ffe08a2c"),o.addColorStop(1,"#ffe08a00"),n.fillStyle=o,n.beginPath(),n.moveTo(a,0),n.lineTo(a+104,0),n.lineTo(a-125,685),n.lineTo(a-325,685),n.fill()}for(let r=0;r<22;r++){let a=(r*97+55*Math.sin(r))%600+12+t*(r%3?18:38),o=856-(r*193+e*(8+r%9)+i*18)%844;n.fillStyle=r%3?"#ffe39dad":"#b967ff48",n.beginPath(),n.ellipse(a,o,r%3?2.8:6,r%3?1.3:6,e*.35+r,0,2*Math.PI),n.fill()}n.restore()}var Sr=Math.PI*2,wr=640,vs=896,il=.71/wr,sl=-.71/vs;function wg(n,e,t){return-.76*n+.43*e+.085*Math.sin(t*.57)}function cf(n,e,t,i,s,r=-.037,a=.95,o=s*.24){let l=wg(e,t,i)+r,c=il*il+sl*sl,h=(l-s)/c,f=(l+s)/c,u=n.createLinearGradient(h*il,h*sl,f*il,f*sl);for(let d=0;d<=16;d++){let m=d/16,v=Math.abs(2*m-1)*s,g=Math.min(1,Math.max(0,(v-o)/(s-o)));u.addColorStop(m,di(m*.66-e*1.21+t*.78+.12*Math.sin(i*.57)+r,a*(1-g*g*(3-2*g))))}return u}var nl,ba;function hf(n,e="rgba(72,75,89,.045)"){if(!nl){nl=new Path2D;for(let t=-vs;t<wr;t+=3.6)nl.moveTo(t,0),nl.lineTo(t+vs,vs)}n.strokeStyle=e,n.lineWidth=.65,n.stroke(nl)}function Tg(n,e){if(!ba){ba=document.createElement("canvas"),ba.width=ba.height=96;let t=ba.getContext("2d");for(let i=0;i<105;i++)t.fillStyle=i%3?"#ffffffb0":"#f7e8c6a8",t.beginPath(),t.arc(_n(i,7)*96,_n(i,12)*96,.38+.65*_n(i,22),0,Sr),t.fill()}n.save(),n.globalAlpha*=.64+.16*Math.sin(e*.67),n.fillStyle=n.createPattern(ba,"repeat"),n.fillRect(0,0,wr,vs),n.restore()}function _n(n,e){let t=Math.sin(n*12.9898+e*78.233)*43758.5453;return t-Math.floor(t)}var Ag=[];for(let[n,e,t]of[[14,20,3],[24,33,17]])for(let i=0;i<e;i++)for(let s=-1;s<n;s++)_n(s+t,i+2)<.48||Ag.push({x:(s+i%2*.43+.19)*wr/n,y:(i+.16)*vs/e,w:(.28+.22*_n(s+t,i+21))*wr/n,h:(.28+.21*_n(s,i+t))*vs/e,phase:_n(s+t,i),threshold:.61+.2*_n(i+t,s),strength:n===14?.45:.32});var Eg=[];for(let n=0;n<13;n++)for(let e=0;e<9;e++)_n(e+5,n)<.42||Eg.push({x:(e+.18+.59*_n(e,n+2))*wr/9,y:(n+.22+.55*_n(e,n+3))*vs/13,nx:(_n(e+3,n)-.5)*1.1,ny:(_n(e+9,n)-.5)*1.1,size:4.5+5*_n(e+1,n+1)});function Cg(n,e,t,i,s){for(let r of Eg){let a=r.nx+e*.57+.09-.06*Math.sin(i*.53),o=r.ny-t*.57-.15,l=(.29+.71*Math.exp(-11*(a*a+o*o)))*s*(.57+.43*Math.sin(i*.94+r.nx*16));if(l<.14)continue;let c=r.size*Math.sqrt(l);n.fillStyle="rgba(255,250,255,"+Math.min(1,l)+")",n.beginPath(),n.moveTo(r.x,r.y-c),n.quadraticCurveTo(r.x,r.y,r.x+c*.76,r.y),n.quadraticCurveTo(r.x,r.y,r.x,r.y+c),n.quadraticCurveTo(r.x,r.y,r.x-c*.76,r.y),n.quadraticCurveTo(r.x,r.y,r.x,r.y-c),n.fill()}}function Rg(n,e,t,i){let s=-1.18*e-.84*t+.1*Math.sin(i*.5);for(let r of Ag){let a=.5+.5*Math.cos(Sr*(r.phase-s));if(a<=r.threshold)continue;let o=Math.abs(il*r.x+sl*r.y-wg(e,t,i));if(o>=.31)continue;let l=Math.max(0,1-o/.31),c=Math.min(1,(a-r.threshold)/(.96-r.threshold))*r.strength*l;n.fillStyle=di(r.phase-e*1.2+t*.6,c),n.fillRect(r.x,r.y,r.w,r.h)}}function Pg(n,e,t){for(let i=0;i<225;i++){let s=_n(i,71),r=_n(i,12)*wr+3*Math.sin(e*.37+s*Sr)+t*9,a=vs*(1-(_n(i,61)+e*(.002+.004*s))%1),o=.2+.48*(.5+.5*Math.cos(e*.87+s*Sr))**2;n.fillStyle="rgba(223,235,249,"+o+")",n.beginPath(),n.arc(r,a,.7+1.1*s,0,Sr),n.fill()}}var Ig=[];for(let n=0;n<58;n++)for(let e=0;e<42;e++){if(_n(e+7,n)<.78)continue;let t=_n(e,n+33);Ig.push({x:(e+.23+.54*_n(e+51,n))/42,y:(n+.23+.54*_n(e,n+82))/58,pick:t,color:["#88edff","#ff95ce","#ffdc96","#f5faff"][Math.floor(t*4)]})}function Od(n,e,t,i,s,r,a){for(let o of Ig){let l=Math.hypot((o.x-i.x)/i.rx,(o.y-i.y)/i.ry),c=.15+.85*Math.min(1,Math.max(0,(l-.62)/.52)),h=.5+.5*Math.cos(o.pick*Sr-s*14+r*10+a*2.2);n.globalAlpha=c*(.14+.86*h**3);let f=e*(.074+.052*o.pick)/42;n.fillStyle=o.color,n.beginPath(),n.arc(o.x*e,o.y*t,f,0,Sr),n.fill()}}var rl=.11520000000000001,xs=.085,Tr=1/1.18;var ff=n=>Math.min(1,Math.max(0,n)),Lg=(n,e,t)=>.213*n+.715*e+.072*t;function zd(n){let e=document.createElement("canvas"),t=160,i=224;e.width=t,e.height=i;let s=e.getContext("2d",{willReadFrequently:!0});s.drawImage(n,0,0,t,i);let r=s.getImageData(0,0,t,i).data,a=new Uint8Array(t*i),o=new Int32Array(t*i),l=null;for(let c of[184,102]){for(let h=0;h<a.length;h++){let f=h*4,u=r[f],d=r[f+1],m=r[f+2],v=u-d,g=d-m;a[h]=r[f+3]>180&&u>c&&v>9&&v<90&&u-m>16&&g<.7*v+1&&g>-5}for(let h=0;h<a.length;h++){if(!a[h])continue;let f=t,u=0,d=i,m=0,v=1,g=0,p=0;o[0]=h,a[h]=0;let b=A=>{a[A]&&(a[A]=0,o[v++]=A)};for(let A=0;A<v;A++){let y=o[A],x=y%t,P=Math.floor(y/t);g+=x,p+=P,f=Math.min(f,x),u=Math.max(u,x),d=Math.min(d,P),m=Math.max(m,P),x>0&&b(y-1),x+1<t&&b(y+1),P>0&&b(y-t),P+1<i&&b(y+t)}let M=g/v/t,_=p/v/i;if(v<60||M<.15||M>.85||_<.1||_>.57||m-d>i*.4)continue;let E=Math.sqrt(v)*Math.exp(-((M-.48)**2/.13+(_-.32)**2/.12));if(l&&E<=l.score)continue;let S=Math.max(.057,Math.min(.205,(u-f+10)/(2*t))),w=Math.max(.044,Math.min(.12,(m-d+10)/(2*i)));l={x:(f+u)*.5/t,y:(d+.4*(m-d))/i,rx:S,ry:w,score:E}}if(l)break}return l||{x:.5,y:.31,rx:.082,ry:.057}}function Dg(n,e){let t=n.width,i=n.height,s=n.getContext("2d",{willReadFrequently:!0});s.clearRect(0,0,t,i),s.drawImage(e,0,0,t,i);let r=s.getImageData(0,0,t,i),a=r.data,o=zd(e),l=document.createElement("canvas");l.width=Math.min(32,t),l.height=Math.round(l.width*i/t),l.getContext("2d").drawImage(n,0,0,l.width,l.height),s.clearRect(0,0,t,i),s.drawImage(l,0,0,t,i);let c=s.getImageData(0,0,t,i).data,h=new Float32Array(t*i);for(let u=0;u<i;u++)for(let d=0;d<t;d++){let m=u*t+d,v=4*m,g=d/t,p=u/i,b=Lg(c[v],c[v+1],c[v+2])/255;h[m]=1.3*Math.sin(5.7*g+1.35*Math.sin(4.6*p))+.97*Math.cos(5.2*p-2*g)+.49*b}let f=.064;for(let u=0;u<i;u++)for(let d=0;d<t;d++){let m=u*t+d,v=m*4,g=a[v+3];if(g===0)continue;let p=a[v],b=a[v+1],M=a[v+2],_=Lg(p,b,M),E=d/t,S=u/i,w=h[m],A=w-Math.floor(w)-.5,y=Math.round(A/f+1.5);if(a[v+3]=0,y<0||y>3)continue;let x=h[u*t+Math.min(t-1,d+1)]-h[u*t+Math.max(0,d-1)],P=h[Math.min(i-1,u+1)*t+d]-h[Math.max(0,u-1)*t+d],F=Math.max(.0034,.5*Math.hypot(x,P*i/t)),k=(A-(y-1.5)*f)/F,z=t/640,Z=ff(1.08-Math.abs(k-.52*z)/(1.05*z+.42)),ee=ff(1.04-Math.abs(k+.89*z)/(.87*z+.42)),he=Math.max(Z,ee);if(!he)continue;let H=ff((.4+.48*Math.sin(12.1*E-8.4*S+.8*Math.sin(6.2*S)+Math.floor(w)*1.27)-.08*Math.abs(y-1.5))*2.1),ue=Math.hypot((E-o.x)/o.rx,(S-o.y)/o.ry),be=H*(.15+.85*ff((ue-.62)/.52));if(be<.018)continue;let Ce=(Z*(15+.17*Math.min(_,255-_))-ee*(13+.2*_))/he,Be=.5+.5*Math.sin(5.4*E+3.5*S+.48*y),Oe=-40+80*Be,L=48-18*Be,J=-(.213*Oe+.072*L)/.715,me=.38+.53*Z/he;a[v]=p+Ce+me*Oe,a[v+1]=b+Ce+me*J,a[v+2]=M+Ce+me*L,a[v+3]=g*be*he}return s.putImageData(r,0,0),o}var Wn=640,Xn=896;function Fg(n,e,t,i,s,r){let a=1/Tr;if(n.save(),n.translate(Wn*((1-a)/2-e*xs*a),Xn*((1-a)/2-t*xs*a)),n.scale(a,a),!s&&r){n.save(),n.beginPath(),n.ellipse(r.x*Wn,(r.y+.18)*Xn,Wn*.24,Xn*.46,0,0,Math.PI*2),n.clip(),Od(n,Wn,Xn,r,e,t,i),n.restore();let l=new Path2D;l.rect(0,0,Wn,Xn),l.moveTo((r.x+r.rx)*Wn,r.y*Xn),l.ellipse(r.x*Wn,r.y*Xn,r.rx*Wn,r.ry*Xn,0,0,Math.PI*2),n.clip(l,"evenodd")}n.globalCompositeOperation="screen";let o=n.createLinearGradient(0,0,Wn,Xn*.73);for(let l=0;l<=8;l++)o.addColorStop(l/8,di(l/8-e*1.6+t*.78+.09*Math.sin(i*.56),.18+.09*Math.sin(l*.73)**2));n.fillStyle=o,n.fillRect(0,0,Wn,Xn),Rg(n,e,t,i),n.globalAlpha*=.18,hf(n,cf(n,e,t,i,.24)),n.restore()}function kg(n,e,t){let i=Dg(e,n);if(!t)return{face:i};let s=document.createElement("canvas");s.width=e.width,s.height=e.height,s.getContext("2d").drawImage(n,0,0,e.width,e.height);let r=document.createElement("canvas");r.width=e.width,r.height=e.height;let a=document.createElement("canvas");a.width=160,a.height=224;let o=a.getContext("2d",{willReadFrequently:!0});o.drawImage(n,0,0,160,224);let l=o.getImageData(0,0,160,224),c=l.data,h=new Uint8ClampedArray(35840);for(let u=0;u<h.length;u++)h[u]=c[u*4+3];let f=(u,d)=>h[Math.min(223,Math.max(0,d))*160+Math.min(159,Math.max(0,u))];for(let u=0;u<224;u++)for(let d=0;d<160;d++){let m=(u*160+d)*4,v=f(d,u),g=Math.max(f(d-6,u-6),f(d+6,u-6),f(d-6,u+6),f(d+6,u+6)),p=Math.min(f(d-3,u),f(d+3,u),f(d,u-3),f(d,u+3)),b=Math.hypot((d/160-i.x)/i.rx,(u/224-i.y)/i.ry),M=.15+.85*Math.min(1,Math.max(0,(b-.62)/.52));c[m+3]=Math.max(g*(1-v/255),Math.max(0,v-p))*M}return o.putImageData(l,0,0),{face:i,mask:e,silhouette:s,reflection:r,starMask:a,ctx:r.getContext("2d")}}function Ug(n,e,t,i,s){let{silhouette:r,reflection:a,ctx:o}=e,l=r.width,c=r.height;o.globalCompositeOperation="copy",o.drawImage(r,t*.35,i*.35),o.globalCompositeOperation="destination-out",o.drawImage(r,-t*.65,-i*.65),o.globalCompositeOperation="source-in",o.fillStyle=s,o.fillRect(0,0,l,c),n.drawImage(a,0,0,Wn,Xn)}function Ng(n,e,t,i,s){let{mask:r,reflection:a,ctx:o}=e,l=r.width,c=r.height,h=.84+.64*t+.34*i+.23*Math.sin(s*.45),f=1.1/l,u=.62/c,d=f*f+u*u,m=(h-.49)/d,v=(h+.49)/d,g=o.createLinearGradient(m*f,m*u,v*f,v*u);g.addColorStop(0,"rgba(0,0,0,.15)"),g.addColorStop(.36/.98,"#000"),g.addColorStop(.62/.98,"#000"),g.addColorStop(1,"rgba(0,0,0,.15)"),o.globalCompositeOperation="copy",o.drawImage(r,0,0),o.globalCompositeOperation="destination-in",o.fillStyle=g,o.fillRect(0,0,l,c),n.save(),n.globalAlpha*=.36,n.drawImage(a,0,0,Wn,Xn),n.restore();let p=-1.97-s*.33+t*2.6+i*1.7,b=Math.max(1,l*.0033),M=Math.cos(p)*b,_=Math.sin(p)*b;Ug(n,e,M,_,"#e5edf67a"),Ug(n,e,-M,-_,"#eadcdb4f"),o.clearRect(0,0,l,c),o.save(),o.globalCompositeOperation="source-over",Od(o,l,c,e.face,t,i,s),o.restore(),o.globalCompositeOperation="destination-in",o.drawImage(e.silhouette,0,0),n.drawImage(a,0,0,Wn,Xn),o.clearRect(0,0,l,c),o.save(),o.globalCompositeOperation="source-over",o.scale(l/Wn,c/Xn),Pg(o,s,t),Cg(o,t,i,s,1.05),o.restore(),o.globalCompositeOperation="destination-in",o.drawImage(e.starMask,0,0,l,c),n.drawImage(a,0,0,Wn,Xn)}var Oi=640,zi=896,Bg="M51 71H147Q153 71 158 67L182 48Q186 45 192 45H509L528 61H585Q608 61 608 84V780Q608 795 596 804L568 825H488L468 846H66Q32 846 32 811V104Q32 89 42 79Z",Og=["#708aa7","#69b6c4","#fbfdff"],Hs,Ar,Sa,zg;function Vd(n,e,t,i,s,r){let a=n.createLinearGradient(e,t,i,s);for(let[o,l]of r)a.addColorStop(o,l);return a}function uf(n,e,t,i){n.strokeStyle=t,n.lineWidth=i,n.stroke(e)}function Bb(){let n=Og.map(()=>new Path2D),e=new Path2D("M-1.2 0Q-1.2 -4.3 1.4 -7.5Q3.6 -10.5 5.1 -11Q3.5 -7.5 2.5 -3.8L0.8 4.8Q0.1 7.1 -1.6 8.2Z");for(let[t,i,s,r,a]of[[101,18,0,16,5.1],[332,24,0,25,5],[625,168,90,22,5.4],[621,451,90,32,5.6],[534,871,180,21,5.3],[239,868,180,22,5.1],[15,632,-90,24,5.6],[17,283,-90,25,5.2]]){let o=new DOMMatrix().translate(t,i).rotate(s);for(let l=0;l<r;l++){let c=l/(r-1),h=Math.sin(Math.PI*c),f=(l-(r-1)*.5)*a,d=o.translate(f,2.5*Math.sin(c*Math.PI*2)).rotate(25*(c-.5)).scale(.9,.35+.76*h);n[l%7<3?1:0].addPath(e,d),n[2].addPath(e,d.translate(1.9,-.3).scale(.5,.93))}}return n}function df(){if(Hs)return Hs;Hs=document.createElement("canvas"),Hs.width=Oi*2,Hs.height=zi*2;let n=Hs.getContext("2d");n.scale(2,2);let e=new Path2D(Bg);Sa=new Path2D(e),Sa.rect(0,0,Oi,zi),n.save(),n.clip(Sa,"evenodd"),n.fillStyle=Vd(n,0,0,Oi*.94,zi*.67,[[0,"#d2e8ed"],[.21,"#f2f6f6"],[.44,"#d7e2ed"],[.64,"#edf3f6"],[.81,"#ccdee4"],[1,"#f0f5f4"]]),n.fillRect(0,0,Oi,zi),n.fillStyle=Vd(n,0,0,Oi,zi,[[0,"#ffffffd9"],[.5,"#9db7c461"],[1,"#e6f6f9aa"]]),n.fill(new Path2D("M0 0H198L174 10H37L9 36V323L0 339Z M640 896H440L461 886H600L630 859V609L640 588Z"));let t=Vd(n,0,0,Oi,zi*.74,[[0,"#8299a7"],[.28,"#b7cbd2"],[.48,"#f5faf9"],[.69,"#91a6b8"],[1,"#b6cbd1"]]);return uf(n,e,t,9),uf(n,e,"#f4fafb",4),uf(n,e,"#5b7384",1.6),n.restore(),zg=Bb(),Hs}function Hd(){if(Ar)return Ar;df(),Ar=document.createElement("canvas"),Ar.width=Oi,Ar.height=zi;let n=Ar.getContext("2d");return n.clip(Sa,"evenodd"),zg.forEach((e,t)=>{n.fillStyle=Og[t],n.fill(e)}),Ar}function Vg(n,e,t,i){df(),n.save(),n.clip(Sa,"evenodd"),n.drawImage(Hs,0,0,Oi,zi);let s=i*Bs;for(let[r,a]of Sd.entries()){let o=r===0?.95:.79+.16*Math.abs(e);n.fillStyle=cf(n,e,t,s,a.outer,a.center,o,a.inner),n.fillRect(0,0,Oi,zi)}hf(n),n.globalCompositeOperation="screen",n.globalAlpha*=.1,n.drawImage(Hd(),0,0,Oi,zi),n.restore(),n.save(),n.clip(Sa,"evenodd"),uf(n,new Path2D(Bg),"#f4f6ffb0",3),n.strokeStyle="#fff9",n.lineWidth=1.8,n.strokeRect(.9,.9,Oi-1.8,zi-1.8),Tg(n,i),n.restore()}function pf(n,e){let t=Math.floor(n),i=Math.floor(t/e),s=(t+1)%e===0?n-t:0;return{current:i||e===1?String(i%10):"",next:String((i+1)%10),offset:s}}var Mn="#120e20",ts="#251e3d",mi="#f2f0f7",pn="#d6d2e6",Vt="#ffc800",Hg="#fff000",cn="#6d38ff",Gs="#e62e8a",Er=["#f5b800","#e6324b","#2b66ff",Gs],al=[pn,"#c8baf1","#8a5cff","#d0a6ff",Vt],KA={hit:"#ffb800",dodge:cn,skill:Gs,critical:Vt,burn:Er[1]};var{clamp:ol,lerp:Ob,smoothstep:zb}=ha,Gd=n=>zb(n,0,1),qn=.894,Ws=2.18,ll=34;function mf(n,e,t,i){let s=Math.hypot(e[0]-n[0],e[1]-n[1]),r=(e[0]-n[0])/s,a=(e[1]-n[1])/s,o=(t[0]-n[0])*a-(t[1]-n[1])*r,l=(i[1]-n[1])*r-(i[0]-n[0])*a;return{left:n,width:s,height:o,bodyDepth:l,ux:r,uy:a}}function gf(n,e,t){if(!n?.width)return!1;let{left:i,width:s,bodyDepth:r,ux:a,uy:o}=n,l=e-i[0],c=t-i[1],h=l*a+c*o,f=c*a-l*o;return h>=0&&h<=s&&f>0&&f<=r}function Wd(n,e,t,i=e,s=t){if(!n?.width)return null;let{left:r,width:a,height:o,ux:l,uy:c}=n,h=i-r[0],f=s-r[1],u=e-i,d=t-s,m=5,v=0,g=1;for(let[b,M,_,E]of[[h*l+f*c,u*l+d*c,-m,a+m],[h*c-f*l,u*c-d*l,-m,o+m]]){if(!M){if(b<_||b>E)return null;continue}let S=(_-b)/M,w=(E-b)/M;if(v=Math.max(v,Math.min(S,w)),g=Math.min(g,Math.max(S,w)),v>g)return null}let p=(h+u*v)*l+(f+d*v)*c;return{width:a,ux:l,uy:c,left:r,grip:ol(p/a,0,1)}}function Gg(n,e,t,i){let{left:s,width:r,ux:a,uy:o,grip:l}=e,c=(t-s[0])*a+(i-s[1])*o,h=c-l*r,f=n?.direction||(Math.abs(h)<2?0:Math.sign(h));if(!f)return{start:l,end:l,exit:0,direction:f};let u=ol(c/r,0,1);return f>0?{start:0,end:Math.max(n?.end??l,u),exit:0,direction:f}:{start:Math.min(n?.start??l,u),end:1,exit:0,direction:f}}function Wg(n,e){let t=n.direction||1,i=n.start,s=1-n.end,r=i+s,a=.62*r,o=0,l=1;if(e<a){let c=r*Gd(e/a);o=ol(i-(t<0?c:Math.max(0,c-s)),0,1),l=ol(n.end+(t>0?c:Math.max(0,c-i)),0,1)}return{start:o,end:l,exit:Gd(ol((e-a)/(1-a),0,1)),direction:t}}function vf(n,{start:e,end:t}){let i=t-e;if(n<e||n>t||i<=0)return 0;let s=Math.min(.18,i*.52),r=e===0?1:(n-e)/s,a=t===1?1:(t-n)/s;return Math.min(1,i*9)*Gd(Math.min(1,r,a))}function xf(n,e){return n*Ob(.48,1.34,e)}var $g=["N","R","SR","SSR","UR"],Xd=["#cbd1dc","#b7d4e7","#38eadc","#cf9bff","#e1fa51"],Vb=["\u65E5\u5E38\u4E0E\u5FAE\u5149","\u534E\u5F69\u793C\u88C5","\u5F02\u754C\u6B66\u88C5","\u4E56\u79BB\u4E0E\u79D8\u85CF"],Ta={saber:"\u7834\u950B",caster:"\u9B54\u5BFC",shielder:"\u91CD\u88C5",ranger:"\u6E38\u4FA0",ex:"\u4E56\u79BB"},Hb=["#caff18","#ff6f8c","#35efff","#c39aff"],Ve=640,dt=896,Tn="#0a0c10",ep="#191d24",qd="#cfd6e2",vi="#f4f6fa",Yd="#ccff00",Gb="#00f0ff",Kg='"Deck Display","Bahnschrift","Arial","Microsoft YaHei","PingFang SC",system-ui,sans-serif',Mf='"Cascadia Mono","Consolas","SFMono-Regular",monospace';function hl(n){let e=String(n.name||"\u95EA\u5361"),t=n.formPrefix||e.match(/^([^·]+型)·/)?.[1]||"",i=t&&e.startsWith(t)?e.slice(t.length).replace(/^·/,""):"";return{prefix:t,name:n.characterName||i||e}}function jt(n){return Math.max(0,$g.indexOf(n?.rarity))}function Vi(n){let e=2166136261;for(let t of String(n))e=Math.imul(e^t.charCodeAt(0),16777619);return e>>>0}function Cr(n=871){return()=>(n=Math.imul(n,1664525)+1013904223>>>0,n/4294967296)}function An(n,e){let t=document.createElement("canvas");return t.width=n,t.height=e,t}function mn(n,e,t,i,s,r){n.fillStyle=e,n.fillRect(t,i,s,r)}function Yn(n,e,t){n.fillStyle=t,n.beginPath(),n.moveTo(e[0],e[1]);for(let i=2;i<e.length;i+=2)n.lineTo(e[i],e[i+1]);n.closePath(),n.fill()}function Mi(n,e,t,i,s,r,a=12){Yn(n,[e+a,t,e+i,t,e+i-a,t+s,e,t+s],r)}function Rr(n,e,t=700,i=Kg){n.font=t+" "+e+"px "+i}function en(n,e,t,i,s,r=vi,a={}){Rr(n,s,a.weight??800,a.mono?Mf:Kg),n.fillStyle=r,n.textAlign=a.align??"left",n.textBaseline="alphabetic",a.width?n.fillText(String(e??""),t,i,a.width):n.fillText(String(e??""),t,i)}function qg(n,e,t){let i=[],s="";for(let r of String(e??""))(r===`
`||s&&n.measureText(s+r).width>t&&!/[，。！？、；：”’）]/u.test(r))&&(i.push(s),s="",r===`
`)||(s+=r);return s&&i.push(s),i}function Zg(n,e,t,i,s,r){let a,o;do{if(Rr(n,s,r),a=qg(n,e,t),o=s*1.27,a.length*o<=i||s<=12)break;s--}while(s>0);if(a.length===2&&!String(e).includes(`
`)&&n.measureText(a[1]).width<t*.32){let l=n.measureText(String(e)).width,c=qg(n,e,Math.min(t,l*.59));c.length===2&&(a=c)}return{lines:a,step:Math.min(o,i/Math.max(1,a.length))}}function Jg(n,{lines:e,step:t},i,s,r,a){n.fillStyle=a,n.textAlign="left",n.textBaseline="top",e.forEach((o,l)=>n.fillText(o,i,s+l*t,r)),n.textBaseline="alphabetic"}function jg(n,e,t,i,s,r,a,o,l=500){Jg(n,Zg(n,e,s,r,a,l),t,i,s,o)}function cl(n,e,t,i,s,r,a){let o=Cr(r),l=[],c=0;for(let h=0;h<32;h++){let f=1+Math.floor(o()*4),u=1+Math.floor(o()*2);l.push([c,f]),c+=f+u}n.fillStyle=a;for(let[h,f]of l)n.fillRect(e+h*i/c,t,f*i/c,s)}function Wb(n,e,t,i,s,r,a=17){n.save(),n.beginPath(),n.rect(e,t,i,s),n.clip();for(let o=-s;o<i+s;o+=a)Mi(n,e+o,t,a*.52+s*.36,s,r,s*.36);n.restore()}function Qg(n,e,t,i,s,r,a=13){n.fillStyle=r;for(let o=0;o*a<s;o++)for(let l=0;l*a<i;l++){let c=l*a+o%2*a*.5,h=.8+2.3*(1-c/i);n.beginPath(),n.arc(e+c,t+o*a,Math.max(.6,h),0,Math.PI*2),n.fill()}}function $d(n,e,t,i,s){let r=n.createLinearGradient(e,t,e+i,t+s);for(let[a,o]of[[0,"#666e7a"],[.21,"#f0f4fb"],[.34,"#a3acb9"],[.48,"#737b87"],[.51,"#d9dfe7"],[.73,"#f4f6fa"],[1,"#79828f"]])r.addColorStop(a,o);return r}function Xb(n,e,t){mn(n,ep,0,0,Ve,dt),Yn(n,[0,40,368,0,150,678,0,724],"#292f38"),Yn(n,[640,190,640,850,251,896],"#101317");let i=Cr(e);for(let s=0;s<64;s++){let r=i()*Ve;mn(n,"rgba(226,233,246,.055)",r,0,.7,dt)}Qg(n,13,89,208,459,"#e1e8f51a",16),Mi(n,35,462,111,9,t,4)}function ev(n,e,t,i,s,r=!0){n.save(),n.translate(e,t),n.scale(i,i);let a=[0,62,51,0,226,0,175,62,113,62,148,20,118,20,84,62],o=[41,152,92,89,151,89,117,132,147,132,181,89,267,89,215,152];r&&(n.translate(5,7),Yn(n,a,Tn),Yn(n,o,Tn),n.translate(-5,-7)),Yn(n,a,s),Yn(n,o,s),Yn(n,[23,89,40,69,236,69,219,89],Yd),n.restore()}function Kd(n,e,t,i,s,r,a=.24){if(!e?.width||!e.height)return;let o=Math.max(s/e.width,r/e.height),l=s/o,c=r/o;n.drawImage(e,(e.width-l)*.5,(e.height-c)*a,l,c,t,i,s,r)}function qb(n,e,t,i,s,r){let a=Math.min(s/e.width,r/e.height),o=e.width*a,l=e.height*a;n.drawImage(e,t+(s-o)/2,i+(r-l)/2,o,l)}function tv(n,e,t,i,s,r,a,o,l="left"){if(t==null||Number.isInteger(t)){en(n,e,i,s,r,a,{mono:!0,width:o,align:l});return}let c=String(Math.ceil(t)).length;Rr(n,r,800,Mf);let h=Math.min(n.measureText("0").width,o/c),f=l==="right"?i-c*h:i;n.save(),n.beginPath(),n.rect(f,s-r*.82,c*h,r),n.clip(),n.fillStyle=a,n.textAlign="center",n.textBaseline="alphabetic";for(let u=0;u<c;u++){let{current:d,next:m,offset:v}=pf(t,10**(c-u-1)),g=f+(u+.5)*h,p=s-v*r;n.fillText(d,g,p,h),v&&n.fillText(m,g,p+r,h)}n.restore()}function _f(n,e,t,i,s,r=!1,a){let o=String(a==null?t??0:Math.ceil(a));Rr(n,48,800,Mf);let l=Math.min(132,n.measureText(o).width),c=49,h=r?24:11,f=i-(c+h+l)/2;Mi(n,f,s-28,c,29,ep,5),en(n,e,f+c/2,s-7,16,vi,{mono:!0,align:"center"}),r&&hi(n,f+c+12,s-15,9,"#f7e4ff"),tv(n,t??0,a,f+c+h,s+2,48,r?fl(n,f,s):vi,l)}function Yb(n,e,t){mn(n,"#5c636d",0,797,Ve,99),mn(n,jt(e)===1?"#141921":"#0b0b0c",0,800,Ve,85),mn(n,"#929ba7",319,812,2,56),mn(n,"#171a1f",309,823,22,33),cl(n,303,831,34,15,878,"#747b87"),t||(_f(n,"ATK",e.atk,161,853),_f(n,"HP",e.hp,479,853)),mn(n,Tn,0,885,Ve,11)}function fl(n,e,t){let i=n.createLinearGradient(e,t-28,e+85,t+6);for(let[s,r]of[[0,"#ffffff"],[.29,"#c8e5ff"],[.5,"#fffdf6"],[.66,"#f4d8fa"],[.79,"#f8f9ff"],[1,"#ffe6be"]])i.addColorStop(s,r);return i}function bf(n,e,t,i=!1){let s=Math.min(5,Math.max(0,Number(e.breaks)||0)),r=t<2?617:Ve-(t===4?45:31),a=t<2?85:86,o=t<2?31:16,l=t<2?8:5.8,c=t<2?7:5.8;n.save();for(let h=0;h<5;h++){let f=r-(4-h)*o;n.beginPath(),n.moveTo(f,a-c),n.lineTo(f+l,a),n.lineTo(f,a+c),n.lineTo(f-l,a),n.closePath(),h<s?(n.fillStyle=i?fl(n,f-28,a):t>=3?"#ffe1a8":"#e2edf9",s===5&&(n.shadowColor=i?"#daa6ff":t>=3?"#ffe1a8":"#b8d4ef",n.shadowBlur=Math.max(2,3*Math.abs(n.getTransform().a))),n.fill(),n.strokeStyle=i?"#fcf5ff":"#ffffffaa",n.lineWidth=.8):(n.strokeStyle="#abbacd99",n.lineWidth=1.45),n.stroke()}n.restore()}var Zd=14,nv=5;function tp(n,e,t,i){let s=t<2,r=t===4?45:32,a=s?123:r,o=s?666:798,l=s?53:44,h=(s?479:Ve-r*2-180)-(i?Zd*2+nv:0);Rr(n,l,900);let f=n.measureText(e).width,d=s&&(f>580||i&&e.includes(`
`))?Zg(n,e,h,65,40,850):null,m=d?n.measureText(d.lines[0]||"").width:f,v=d?Math.max(...d.lines.map(g=>n.measureText(g).width)):f;return{x:a,y:o,size:l,width:h,wrapped:d,inkWidth:Math.min(v,h),end:a+Math.min(m,h)}}function Sf(n,e,t,i,s=vi,r=tp(n,e,t,i)){let{x:a,y:o,size:l,width:c,wrapped:h}=r;return h?Jg(n,h,a,613,c,s):en(n,e,a,o,l,s,{weight:900,width:c}),r}function np(n,e,t,i,s){if(t===0||!e.isFoil||s<.96)return;let r=zh(i,Vi(e.id));if(r<0)return;let a=hl(e).name,o=tp(n,a,t,!0);if(!o.inkWidth)return;let l=o.x+(1.84*r-.42)*o.inkWidth,c=o.inkWidth*.34,h=t<2?641:771.5,f=n.createLinearGradient(l-c,h-c*.24,l+c,h+c*.24);for(let[u,d]of[[0,"#66efff00"],[.22,"#66efff"],[.38,"#fff5c4"],[.52,"#c280ff"],[.76,"#ff87c7"],[1,"#ff87c700"]])f.addColorStop(u,d);Sf(n,a,t,!0,f,o)}function Jd(n,e,t){return(i,s,r,a,o=1)=>{i.drawImage(n,0,0,Ve,dt),np(i,e,t,a,o)}}function $b(n,e,t,i){let s=Math.max(0,Math.min(1,(i-.86)/.11));if(!s)return;let{end:r}=tp(n,hl(e).name,t,!0),a=r+nv+Zd*.75,o=t<2?628:767,l=Zd*(1+Math.sin(Math.PI*s)*.13),c=n.createLinearGradient(a-l*.72,o-l,a+l*.72,o+l);for(let[h,f]of[[0,"#96f7ff"],[.27,"#c2eeff"],[.5,"#fffaf3"],[.71,"#ffd8fb"],[.86,"#d5a2f8"],[1,"#ffe3a3"]])c.addColorStop(h,f);n.save(),n.globalAlpha*=s,hi(n,a,o,l,c),n.restore()}function jd(n,e,t,i,s=!1,r){if(s){Rr(n,29,800,Mf);let a=Math.min(93,n.measureText(String(e)).width);hi(n,t-a-11,i-10,6,"#f3dfff")}tv(n,e??0,r,t,i+2,29,s?fl(n,t-76,i):vi,s?93:100,"right")}function Kb(n,e,t,i,s,r){let[a,o]=s,l=i>=.48;if(i>=.96&&e.isFoil){let c=t===4?Ve-45:Ve-24;Mi(n,c-91,95,91,16,fl(n,c-88,104),4),en(n,"\u2726 \u95EA / KIRA",c-45,107,12,Tn,{mono:!0,align:"center",width:80})}if($b(n,e,t,i),i>=.96&&e.breaks>=5&&bf(n,e,t,!0),t<2)_f(n,"ATK",a,161,853,l,r?.atk),_f(n,"HP",o,479,853,l,r?.hp);else{let c=Ve-(t===4?45:32);jd(n,a,c,803,l,r?.atk),jd(n,o,c,840,l,r?.hp)}}function ip(n,e,t,i,s){let r=s?.level??e.breaks,a=s?[s.atk,s.hp]:[yr(e,"atk",i),yr(e,"hp",i)],o={...e,breaks:r};Kb(n,o,t,e.isFoil?i:0,a,s?.statRoll),e.revealInk&&!(e.isFoil&&i>=.96&&r===5)&&bf(n,o,t)}function iv(n,e,t,i,s){if(!(i<=0)){if(n.save(),Qi(n,Ve,dt,i),t===1){let r=n.createLinearGradient(0,0,Ve,dt*.76);r.addColorStop(0,"#a7c9ed99"),r.addColorStop(.32+.19*Math.sin(s*.63),"#f2ddffb0"),r.addColorStop(1,"#d4f4ff62"),n.strokeStyle=r,n.lineWidth=5,n.strokeRect(3,3,Ve-6,dt-6)}if(t!==2&&t!==0){let r=Cr(Vi(e.id)%541+62);for(let a=0;a<(t===4?9:14);a++){let o=Ve*(.04+.92*r()),l=r(),c=1.2+2.2*r(),h=114+(l+s*(t===4?.033:.016))%1*570;t>=3&&o>182&&o<452&&h<435||(n.globalAlpha=.27+.52*(.5+.5*Math.sin(a*3.4+s)),hi(n,o,h,c,["#f9e1ff","#c6efff","#fff6ca"][a%3]))}}n.restore(),Xo(n,Ve,dt,i)}}function sv(n,e,t,i){let s=Math.min(1.6,t/Ve),{height:r,hudHeight:a,strips:o,nameStrip:l}=Ni(e),c=An(Math.round(Ve*s),Math.round(r*s)),h=c.getContext("2d"),f=[0,1],u=Math.round(a*c.height/r);if(n.isFoil){h.save(),h.scale(c.width/Ve,c.height/r),h.translate(0,-l.offset);let{x:v,inkWidth:g}=Sf(h,hl(n).name,e,!0);f=[v,g],h.restore()}let d;function m(v,g){let p=g?[g.atk,g.hp]:[yr(n,"atk",v),yr(n,"hp",v)],b=g?.level??n.breaks,M=g?.statRoll,_=[b,...p,M&&Math.round(M.atk*16),M&&Math.round(M.hp*16),v>=.48,v>=.96,Math.round(Math.max(0,Math.min(1,(v-.86)/.11))*20)].join(":");if(d===_)return!1;d=_,h.resetTransform(),h.clearRect(0,0,c.width,u);for(let{start:E,end:S,offset:w}of o)h.save(),h.setTransform(c.width/Ve,0,0,c.height/r,0,0),h.beginPath(),h.rect(0,E-w,Ve,S-E),h.clip(),h.translate(0,-w),ip(h,n,e,v,g),h.restore();return!0}return m(i),{canvas:c,paint:m,nameSpan:f}}function wf(n,e=!1,t=e?"#667184":fl(n,8,18)){hi(n,7,11,5.5,t),en(n,"KIRA EDITION",17,15,12,t,{mono:!0,width:99})}function Zb(n,e,t){let i=t===1?"#758293":"#fafafa",s=t===1?2:9;n.strokeStyle=i,n.lineWidth=s,n.strokeRect(s/2,s/2,Ve-s,dt-s),t===0&&ng(n),e.revealInk||bf(n,e,t)}function Jb(n,e,t,i,s,r){let a=jt(e),o=Vi(e.id||e.name),l=Xd[a],c=Number(e.seriesId)||1;if(ig(n,e,a,r),t?Qh(n,t):ev(n,172,234,1.1,"#667079"),e.artStatus==="pending"){mn(n,e.previewUrl?"#08323d40":"#071b28bb",0,0,Ve,608);for(let m=110;m<572;m+=11)mn(n,"rgba(19,236,246,.15)",0,m,Ve,1);let u=Math.round(Math.max(0,Math.min(1,Number(e.artProgress)||0))*100),d=442-u*2.8;mn(n,"#11e8ff65",0,d-10,Ve,10),mn(n,"#b5ffff",0,d,Ve,2),Mi(n,30,454,250,59,Tn),cl(n,56,466,96,22,o,Yd),en(n,u+"%",253,489,27,Gb,{mono:!0,align:"right"}),en(n,"\u663E\u5F71\u4E2D",59,506,12,vi)}Yn(n,[0,0,311,0,286,66,0,66],vi),cl(n,20,14,75,33,o,Tn),en(n,"SERIES 0"+c,106,27,13,ep,{mono:!0}),en(n,e.number||"\u2014",105,52,24,Tn,{mono:!0,width:154}),Yn(n,[493,0,640,0,640,99,461,99],Tn),a===0&&(Mi(n,493,11,132,62,"#e7e7e7",17),en(n,"N",558,59,46,Tn,{align:"center",weight:900})),sg(n,a),a===0&&Yn(n,[0,592,166,592,209,563,537,563,564,539,640,539,640,545,568,545,540,569,212,569,169,598,0,598],l);let{prefix:h,name:f}=hl(e);if(Mi(n,24,607,88,65,"#2a303a",11),i?qb(n,i,27,594,82,82):en(n,Ta[e.classId]||"\u7279\u6B8A",69,646,25,vi,{align:"center"}),h){Rr(n,17,800);let u=Math.min(190,Math.max(69,n.measureText(h).width+22));Mi(n,126,587,u,25,l,6),en(n,h,137,605,16,Tn,{width:u-21})}Sf(n,f,a,e.isFoil),mn(n,"#424a56",31,683,577,2),mn(n,Yd,31,683,43,3),en(n,"SKILL",33,716,15,qd,{mono:!0}),en(n,e.skillName||"\u2014",106,719,29,vi,{width:489,weight:850}),jg(n,e.skillEffect,32,735,576,55,22,"#e0e5ec"),Yb(n,e,s||e.revealInk),a===1&&jh(n,$d(n,0,dt,Ve,-dt)),Zb(n,e,a)}function jb(n,e,t){let i=Er[e-1];Xb(n,93+e,i),mn(n,$d(n,-94,-70,940,990),0,0,Ve,dt),Yn(n,[0,47,543,47,380,739,0,837],Tn),t?Kd(n,t,9,89,622,720,0):ev(n,94,281,1.68,$d(n,0,0,311,182)),Yn(n,[0,681,179,681,211,652,640,652,640,864,0,864],Tn),Mi(n,24,687,132,25,i,7),en(n,"SERIES 0"+e,39,706,18,Tn,{mono:!0}),en(n,Vb[e-1],26,771,59,vi,{width:529,weight:900}),en(n,"05 CARDS",33,810,21,qd,{mono:!0}),cl(n,425,786,179,28,e*79,qd),mn(n,Hg,0,0,Ve,91),n.strokeStyle="#391498",n.lineWidth=5,n.strokeRect(2.5,2.5,Ve-5,86),mn(n,Tn,0,86,Ve,5),Wb(n,14,18,83,36,Tn,15),en(n,"\u6495\u5F00",117,53,30,Tn),en(n,"TEAR   >>>",602,52,24,Tn,{mono:!0,align:"right"});for(let s=0;s<ll;s++)mn(n,Tn,(s+.5)*Ve/ll-4.5,72,9,4);mn(n,"#acb4bf",0,827,Ve,69);for(let s=2;s<Ve;s+=7)mn(n,s%2?"#7d8794":"#d4dce5",s,832,2,61)}var Qd=class{constructor(){this.images=new Map}get(e){if(!e)return Promise.resolve(null);if(this.images.has(e))return this.images.get(e);let t=new Image;t.crossOrigin="anonymous",t.decoding="async";let i=new Promise(s=>{t.onload=()=>s(t),t.onerror=()=>{this.images.get(e)===i&&this.images.delete(e),s(null)}});return t.src=e,this.images.set(e,i),this.images.size>48&&this.images.delete(this.images.keys().next().value),i}dispose(){this.images.clear()}};function Qb(n,e){let t=1.2432432432432432;n.save(),n.translate(e-45*t,27),n.scale(t,t),n.transform(1,0,-Math.tan(Math.PI/18),1,0,0);let i=n.createLinearGradient(-3.1,6.6,48.1,30.4);i.addColorStop(0,"#8cf2e7"),i.addColorStop(.5,"#e7b7ff"),i.addColorStop(1,"#f0ff79"),mn(n,i,0,0,45,37);let s=new Path2D("M11.1 11.5H13.6V21.2Q13.6 24.1 16.1 24.1Q18.6 24.1 18.6 21.2V11.5H21.1V21.4Q21.1 26.7 16.1 26.7Q11.1 26.7 11.1 21.4Z M24.1 11.5H29.5Q34.6 11.5 34.6 16.1Q34.6 19 31.7 20.2L34.8 26.4H32.0L29 20.8H26.6V26.4H24.1Z M26.6 13.8V18.3H29.4Q32 18.3 32 16.1Q32 13.8 29.4 13.8Z");for(let[r,a]of[[-.68,"#397bd2"],[.68,"#c96643"],[0,"#161a1e"]])n.save(),n.translate(r,0),n.fillStyle=a,n.fill(s,"evenodd"),n.restore();n.restore()}var wa;function eS(){if(wa)return wa;wa=An(Ve,Math.ceil(dt*.22));let n=wa.getContext("2d"),e=wa.height,t=n.createLinearGradient(0,0,0,e);for(let[s,r]of[[0,0],[.32,.48],[.86,.88],[.91,.84],[.99,0]])t.addColorStop(s,`rgba(10,12,15,${r})`);n.fillStyle=t,n.fillRect(0,0,Ve,e);let i=n.createLinearGradient(0,0,Ve,0);for(let[s,r]of[[.018,0],[.061,1],[.939,1],[.982,0]])i.addColorStop(s,`rgba(0,0,0,${r})`);return n.globalCompositeOperation="destination-in",n.fillStyle=i,n.fillRect(0,0,Ve,e),wa}function Yg(n,e,t){let i=t===4?45:32,s=Ve-i,r="#e5ff00",a=Vi(e.id||e.name);if(t===4)n.drawImage(eS(),0,dt*.78,Ve,dt*.22);else{let c=n.createLinearGradient(0,dt*.78,0,dt);c.addColorStop(0,"rgba(10,12,15,0)"),c.addColorStop(.32,"rgba(10,12,15,.48)"),c.addColorStop(1,"rgba(10,12,15,.88)"),mn(n,c,0,dt*.78,Ve,dt*.22)}if(Mi(n,i-5,29,154,37,"#0a0c10b8",8),cl(n,i+8,41,36,12,a,"#e9edf2"),en(n,e.number||"\u2014",i+53,55,17,vi,{mono:!0,width:85}),t===4)Qb(n,s+4);else if(t===3)en(n,"SSR",s-38,60,30,"#23152b",{align:"center",weight:900,mono:!0});else{let c=n.createLinearGradient(0,24,22,83);for(let[h,f]of[[0,"#ffffff"],[.38,Xd[t]],[.48,"#858996"],[.56,"#f7f4ed"],[1,Xd[t]]])c.addColorStop(h,f);Mi(n,s-84,27,88,46,t===2?"#102026d9":c,13),en(n,$g[t],s-38,60,30,t===2?"#d7fff5":Tn,{align:"center",weight:900,mono:!0})}e.revealInk||bf(n,e,t),t===3&&Mi(n,i-11,724,s-i+22,140,"#bcd7d916",12),n.save(),n.shadowColor="#040509",n.shadowBlur=5;let{prefix:o,name:l}=hl(e);en(n,[o,Ta[e.classId]].filter(Boolean).join("  /  "),i,751,16,r,{width:295}),Sf(n,l,t,e.isFoil),en(n,e.skillName||"",i,831,23,vi,{width:s-i-176}),jg(n,e.skillEffect||"",i,843,s-i-174,31,16,"#ebeff4",600);for(let[c,[h,f]]of[["ATK",e.atk],["HP",e.hp]].entries()){let u=803+c*37;en(n,h,s-145,u,15,r,{mono:!0}),!e.isFoil&&!e.revealInk&&jd(n,f,s,u)}e.artStatus==="pending"&&en(n,"\u663E\u5F71 "+Math.round(100*(e.artProgress||0))+"%",i,93,17,vi,{mono:!0}),n.restore(),t===2&&(n.strokeStyle="#a8dbd666",n.lineWidth=1.3,n.strokeRect(2,2,Ve-4,dt-4))}function tS(n,e){mn(n,"#0e141c",0,0,Ve,dt);let t=n.createRadialGradient(402,302,9,402,302,640);t.addColorStop(0,e+"a3"),t.addColorStop(1,e+"03"),mn(n,t,0,0,Ve,dt),n.lineWidth=1,n.strokeStyle="#dff4fc2e",n.beginPath();for(let i=-680;i<=Ve;i+=49)n.moveTo(i,0),n.lineTo(i+670,dt);for(let i=55;i<dt;i+=55)n.moveTo(0,i),n.lineTo(Ve,i);n.stroke(),Yn(n,[0,107,130,0,308,0,0,374],e+"42"),Yn(n,[0,513,483,0,506,0,0,560],"#caf9fa26"),Qg(n,6,248,145,410,"#e5f6ff51",11)}function yf(n){let e=n.getContext("2d");return e.imageSmoothingQuality="high",e.setTransform(n.width/Ve,0,0,n.height/dt,0,0),e}function nS(n,e,t,i,s,r){let a=jt(e),o=Math.max(1,Math.min(4,Number(e.seriesId)||1)),l=(L=t)=>An(L,Math.ceil(L*dt/Ve)),c=i==="layers",h=i==="inspect-front",f="./assets/series-"+o+".webp",u=e.artUrl||"",d=!e.artLayout&&(e.artStatus==="ready"||u.includes("/game-media/")),m=e.artLayout==="scene"||d||a===3&&e.previewUrl&&e.artLayout!=="layered",v=a===2||!m,g=u===f?"":u,p=v?e.sceneSubjectUrl||e.cutoutUrl||(!e.artLayout||a===2?g:""):"",b=a===2?"":e.previewUrl||(e.artLayout||m?u:f),M=Hb[o-1],_=Math.min(t,2048),E=a===4?Math.min(Math.max(2048,t),Math.ceil(_*(1+2*.216)/(1+2*.06))):_,S=r?{...r.images,featureCenter:r.meta.featureCenter}:c||h||a>=3?{hud:l(),subject:p?l(E):An(1,1),subjectFoil:a===4?p?l(Math.min(640,_)):An(1,1):null,ssrGuide:a===3?xg():null,scene:a>2||h?l(_):null,accentColor:M}:null,w=r||c?S.hud:l();S&&!r&&Yg(yf(S.hud),e,a);let A=!0,y=null,x=null,P=null,F=null,k=null,z=null,Z={x:.5,y:.25},ee=Vi(e.id);function he(L){a===4&&x&&!x.transparent?Kd(L,x.image,0,0,Ve,dt,.12):a===2?vg(L,Ve,dt,M,ee):y?Kd(L,y,0,0,Ve,dt,.12):tS(L,M),a===3&&x&&!x.transparent&&Dd(L,x,35,30,Ve-70,dt*1.02)}function H(L){if(!x||a===3&&!x.transparent)return;if(a===4){if(x.transparent){let me=.06,ge=dt*.03;eg(L,x,-Ve*me,ge,Ve*(1+2*me),dt*(1+me)-ge)}return}let J=x.transparent?0:35;Dd(L,x,J,30,Ve-2*J,dt*1.02)}function ue(L,J=0,me=0,ge=0,K=1,ve){if(a===4){let Ae=(1-Tr)/(2*xs);J=Math.max(-Ae,Math.min(Ae,J)),me=Math.max(-Ae,Math.min(Ae,me))}if(L.save(),L.beginPath(),L.rect(0,0,Ve,dt),L.clip(),S?.scene)if(a===4){let Ae=1/Tr;L.drawImage(S.scene,Ve*((1-Ae)/2-J*xs*Ae),dt*((1-Ae)/2-me*xs*Ae),Ve*Ae,dt*Ae)}else if(a===3&&x?.transparent){let Ae=Math.min(.04,Math.max(-.04,J*.04)),ze=Math.min(.04,Math.max(-.04,me*.04));L.drawImage(S.scene,Ve*Ae,dt*ze,Ve,dt)}else{let Ae=a===2?7:0;L.drawImage(S.scene,-Ae*(1+J),-Ae*(1+me),Ve+2*Ae,dt+2*Ae)}else he(L);a===2?(Bd(L,Ve,dt,M,ee,J,me),e.isFoil&&K>0&&(L.save(),Qi(L,Ve,dt,K),Bd(L,Ve,dt,M,ee,J,me,!0),L.restore())):a===4?(Fg(L,J,me,ge,x?.transparent,S.featureCenter),Vg(L,J,me,ge)):(Sg(L,ge,J,me,Z),Mg(L,J,me,ge)),L.save(),a===2&&x?.transparent&&(L.shadowColor=M,L.shadowOffsetX=2+3*J,L.shadowOffsetY=-2-3*me,L.shadowBlur=3),x&&(a===4?(L.translate(Ve*(rl*J-.216),dt*(rl*me-.216)),L.scale(1+2*.216,1+2*.216),L.save(),L.shadowColor="rgba(41,43,66,.24)",L.shadowBlur=S.subject.width*.009,L.shadowOffsetX=(.007-J*.024)*L.canvas.width,L.shadowOffsetY=(.009-me*.024)*L.canvas.height,L.drawImage(S.subject,0,0,Ve,dt),L.restore(),P&&Ng(L,P,J,me,ge)):a===3&&x.transparent?(L.shadowColor="#ddbb7f",L.shadowBlur=2,L.drawImage(S.subject,-Ve*J*.02,-dt*me*.02,Ve,dt)):S?L.drawImage(S.subject,0,0,Ve,dt):H(L)),L.restore(),a===3&&bg(L,ge,J),S?L.drawImage(S.hud,0,0,Ve,dt):Yg(L,e,a),e.isFoil&&iv(L,e,a,K,ge),(e.isFoil||e.revealInk)&&ip(L,e,a,K,ve),np(L,e,a,ge,K),a===3&&H0(L,J,me,ge),L.restore()}function be(){if(S){if(S.accentColor=M,S.hasSubject=!!x?.transparent,S.scene&&he(yf(S.scene)),x){let L=yf(S.subject);if(L.clearRect(0,0,Ve,dt),L.save(),a===4){let J=1/(1+2*.216);L.scale(J,J),L.translate(Ve*.216,dt*.216)}H(L),a===4&&x.transparent&&F!==x&&(P=kg(S.subject,S.subjectFoil,!c),S.featureCenter=P.face,F=x),L.restore()}if(a===4&&!S.hasSubject&&(!p||x)&&(x||y)&&k!==(x||y)&&(S.featureCenter=zd(S.scene),k=x||y),a===3){let L=x||y,J=x?.transparent?null:y;L&&(L!==k||J!==z)&&(Z=yg(S.ssrGuide,x?.transparent?S.subject:S.scene,!!x?.transparent),k=L,z=J)}}c||ue(yf(w))}if(r){if(x=r.meta.hasFigure?{transparent:r.meta.transparent}:null,Z=r.meta.faceCenter,S.mask){let L=An(S.mask.width,S.mask.height);P={...S,face:S.featureCenter,reflection:L,ctx:L.getContext("2d")}}return{canvas:w,drawPaper:ue,dispose(){}}}let Ce=[];be(),p&&Ce.push(n.get(p).then(async L=>{if(!A)return;let J=jo(L,p===e.fallbackPortrait);if(!J&&a===2&&g&&g!==p&&(J=jo(await n.get(g),g===e.fallbackPortrait)),a>=3&&!J?.transparent&&e.cutoutUrl&&e.cutoutUrl!==p){let me=jo(await n.get(e.cutoutUrl),e.cutoutUrl===e.fallbackPortrait);me?.transparent&&(J=me)}if(!(!A||!J))return x=J,M=x?.accent||M,be(),s(),!!L})),a>2&&Ce.push(n.get(b||f).then(async L=>{let J=!!L;if(!L&&A&&e.previewUrl&&u&&(L=await n.get(u)),!L&&A&&b!==f&&(L=await n.get(f)),!(!A||!L))return y=L,be(),s(),J}));let Be=h||a>=3&&!c?ue:i==="front"&&e.isFoil?Jd(w,e,a):null;async function Oe(){if(!(await Promise.all(Ce)).every(Boolean)||!A)return null;if(a<3)return{images:{face:w}};let L={scene:S.scene,hud:S.hud};return x&&(L.subject=S.subject),P&&Object.assign(L,{mask:P.mask,silhouette:P.silhouette,starMask:P.starMask}),{images:L,meta:{hasFigure:!!x,transparent:!!x?.transparent,faceCenter:Z,featureCenter:S.featureCenter}}}return{canvas:w,layers:S,drawPaper:Be,snapshot:Oe,dispose(){A=!1}}}function rv(){let n=new Qd,e,t=new Map,i=new Map;return{anisotropy:1,detailWidth:1024,tableWidth:512,backMask(s){return t.has(s)||t.set(s,fg(s)),t.get(s)},sheet(s,r={},a=1024,o=()=>{},l){let c=["front","layers","inspect-front","webgl-front"].includes(s),h=Math.max(128,Math.round(a));if(l?.images.face){let H=l.images.face,ue=An(H.width,H.height);return ue.getContext("2d").drawImage(H,0,0),{canvas:ue,drawPaper:Jd(ue,r,jt(r)),dispose(){}}}if(c&&!r.mystery&&jt(r)>=2)return nS(n,r,h,s,o,l);let f=jt(r),u=!!(c&&!r.mystery&&r.isFoil),d=s==="inspect-front",m=f===0&&u,v=s==="webgl-front"&&(f===1||m)&&!r.mystery,g=u&&(d||s==="webgl-front");if(c&&(s=r.mystery?"hidden":"front"),s==="back"||s==="hidden"){let H=s==="hidden"||r.mystery?0:jt(r),ue=i.get(H);if(!ue||ue.width<h){ue=An(h,Math.ceil(h*dt/Ve));let be=ue.getContext("2d",{alpha:!1});be.scale(ue.width/Ve,ue.height/dt),hg(be,H),i.set(H,ue)}return{canvas:ue,dispose(){}}}let p=An(h,Math.ceil(h*dt/Ve)),b=p.getContext("2d",{alpha:!1}),M=Math.min(h,1024),_=()=>An(M,Math.round(M*dt/Ve)),E=v||m?_():null,S=null,w=null,A=!0,y=null,x=null,P=null,F=Math.max(1,Math.min(4,Number(r.seriesId)||1));function k(H,ue,be,Ce,Be=0,Oe=0){if(m&&be>0){let L=Math.round((Be*.93-Oe*.46)*640);if(w!==L){S??=_();let J=S.getContext("2d");J.setTransform(S.width/Ve,0,0,S.height/dt,0,0),J.clearRect(0,0,Ve,dt),tf(J,Be,Oe),J.globalCompositeOperation="destination-in",J.drawImage(E,0,0,Ve,dt),J.globalCompositeOperation="source-over",w=L}H.save(),Qi(H,Ve,dt,be),H.drawImage(S,0,0,Ve,dt),H.restore()}u&&iv(H,r,f,be,ue),ip(H,r,f,be,Ce)}let z=()=>{A&&(b.setTransform(p.width/Ve,0,0,p.height/dt,0,0),s==="pack"?jb(b,F,y):(f===0&&(e??=Zh(b)),Jb(b,r,x,P,u,e),E&&(m?rg(E,x,r.artStatus==="pending"):Ud(E,x,r.artStatus==="pending",v),w=null),u&&!g&&k(b,0,1)))};z();let Z=[];if(s==="pack"||s==="front"){let H="./assets/series-"+F+".webp",ue=r.artUrl!==H?r.artUrl:"",be=s==="pack"?"./assets/street/series-"+F+".png":r.cutoutUrl||ue,Ce=()=>{A&&(z(),o())};Z.push(n.get(be).then(async Be=>{let Oe=!be||!!Be,L=!Be&&A&&s==="front"&&ue?ue:be;return L!==be&&(Be=await n.get(L)),A&&Be&&(s==="pack"?y=Be:x=jo(Be,L===r.fallbackPortrait),Ce()),Oe})),s==="front"&&Ta[r.classId]&&Z.push(n.get("./assets/street/"+r.classId+".png").then(Be=>(A&&Be&&(P=Be,Ce()),!!Be)))}let ee=d&&(f===1||u||r.revealInk)?(H,ue,be,Ce,Be=1,Oe)=>{if(H.drawImage(p,0,0,Ve,dt),f===1){E||(E=_(),S=_(),Ud(E,x,r.artStatus==="pending",!1));let L=Math.round(-ue*474+be*245);L!==w&&(ag(E,S,L),w=L),H.drawImage(S,0,0,Ve,dt)}(u||r.revealInk)&&k(H,Ce,Be,Oe,ue,be),np(H,r,f,Ce,Be)}:u&&!g?Jd(p,r,f):null;async function he(){return(await Promise.all(Z)).every(Boolean)&&A?{images:{face:p}}:null}return{canvas:p,spotPlate:v?E:null,drawPaper:ee,snapshot:he,dispose(){A=!1,E=S=null}}},dispose(){i.clear(),t.clear(),n.dispose(),e=null}}}var iS=12963029,In=(n=0,e=0,t=0)=>new N(n,e,t),Dt=ha.clamp,En=ha.lerp,$n=n=>n*n*(3-2*n),Qn=Math.PI*2;function ul(n,e,t){let i=new Pi,s=-n/2,r=-e/2;return i.moveTo(s+t,r),i.lineTo(s+n-t,r),i.quadraticCurveTo(s+n,r,s+n,r+t),i.lineTo(s+n,r+e-t),i.quadraticCurveTo(s+n,r+e,s+n-t,r+e),i.lineTo(s+t,r+e),i.quadraticCurveTo(s,r+e,s,r+e-t),i.lineTo(s,r+t),i.quadraticCurveTo(s,r,s+t,r),i}function av(){let n=An(256,256),e=n.getContext("2d"),t=Cr(1654);e.fillStyle="#929292",e.fillRect(0,0,256,256);for(let s=0;s<256;s++){let r=Math.floor(95+t()*90);e.fillStyle="rgb("+[r,r,r].join(",")+")",e.fillRect(0,s,256,1);for(let a=0;a<4;a++)e.fillStyle="rgba(255,255,255,.13)",e.fillRect(t()*256,s,4+t()*28,1)}let i=new ri(n);return i.wrapS=i.wrapT=Rs,i.repeat.set(2,2),i}function ov(n,e){n.traverse(t=>{for(let i of[].concat(t.material||[]))for(let s of[...Object.values(i),...Object.values(i.uniforms||{}).map(r=>r.value)])s?.userData?.sharedCardBack||s?.isTexture&&!s.isRenderTargetTexture&&s.anisotropy!==e&&(s.anisotropy=e,s.needsUpdate=!0)})}function Aa(n=iS,e=.28){return new Ln({color:n,metalness:.78,roughness:e})}function gn(n,e,t,i=0,s=0,r=0){let a=new qt(e,t);return a.position.set(i,s,r),n.add(a),a}function sp(n,e,t,i,s,r,a=0,o=0,l=0,c=.025,{curveSegments:h=7,bevelSegments:f=3}={}){let u=new ps(ul(e,t,s),{depth:i,bevelEnabled:c>0,bevelSegments:f,steps:1,bevelSize:c,bevelThickness:c,curveSegments:h});u.translate(0,0,-i*.5);let d=gn(n,u,r,a,o,l);return d.castShadow=!0,d.receiveShadow=!0,d}function Xs(n,e,t,i=1){let s=[];for(let l of e)for(let c=1;c<l.length;c++)s.push(...l[c-1],...l[c]);let r=new $t;r.setAttribute("position",new bt(s,3));let a=new Ps({color:t,transparent:i<1,opacity:i,depthWrite:!1}),o=new oo(r,a);return n.add(o),o}function rp(n,e,t,i,s=0,r=0){return ul(n,e,t).getPoints(10).map(a=>[a.x+s,a.y+r,i])}function Ea(n){let e=new Set,t=new Set,i=new Set;n.traverse(s=>{if(s.geometry&&e.add(s.geometry),s.material)for(let r of[].concat(s.material))t.add(r);s.userData.cancelPrint?.(),s.userData.disposeTarget?.(),s.isInstancedMesh&&s.dispose()});for(let s of t)if(!s.userData.sharedCardBack){for(let r of Object.values(s))r?.isTexture&&i.add(r);for(let r of Object.values(s.uniforms||{}))r?.value?.isTexture&&i.add(r.value);s.dispose()}for(let s of e)s.dispose();for(let s of i)s.userData.sharedCardBack||s.dispose();n.clear()}function lv(n){let e=new rr;e.background=new ot(5923436);let t=[[-5,2,4,5,8,1,16777215,3.8],[4,2,3,1.4,7,1,14086143,3.7],[2,-4,4,7,.7,.7,13953018,1.7],[-2,6,-2,6,2,3,15069183,1.9],[0,0,-5,8,8,1,4607576,.8]];for(let[r,a,o,l,c,h,f,u]of t)gn(e,new Zi(l,c,h),new Zt({color:new ot(f).multiplyScalar(u)}),r,a,o);let i=new pa(n),s=i.fromScene(e,.025,.1,35);return i.dispose(),Ea(e),s}function cv(n,e,t){let o=t-.012,l=[[n/2-t,e/2-t],[-n/2+t,e/2-t],[-n/2+t,-e/2+t],[n/2-t,-e/2+t]],c=[];l.forEach(([M,_],E)=>{for(let S=0;S<=24;S++){let w=(E+S/24)*Math.PI/2;c.push([M,_,Math.cos(w),Math.sin(w)])}});let h=[0,0,.02],f=[.5,.5],u=[];for(let[M,[_,E,S,w]]of c.entries()){let A=_+o*S,y=E+o*w;h.push(A,y,.02),f.push(.5+A/(n-2*.012),.5+y/(e-2*.012)),u.push(0,M+1,(M+1)%c.length+1)}let d=new $t;d.setAttribute("position",new bt(h,3)),d.setAttribute("uv",new bt(f,2)),d.setIndex(u),d.computeVertexNormals();let m=[],v=[],g=[];function p(M,_){let E=_/8*Math.PI/2,S=_===8?0:Math.cos(E),w=Math.sin(E),A=o+.012*S,y=M*(.02-.012*(1-w)),x=m.length/3;for(let[P,[F,k,z,Z]]of c.entries()){if(m.push(F+A*z,k+A*Z,y),v.push(S*z,S*Z,w*M),x===0)continue;let ee=x-c.length+P,he=x-c.length+(P+1)%c.length;g.push(ee,he,ee+c.length,he,he+c.length,ee+c.length)}}for(let M=8;M>=0;M--)p(-1,M);for(let M=0;M<=8;M++)p(1,M);let b=new $t;return b.setAttribute("position",new bt(m,3)),b.setAttribute("normal",new bt(v,3)),b.setIndex(g),{face:d,rim:b}}var hv=`
${Xh}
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
  float frameTime=uTime*${Bs};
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
`;var fv=`
${V0}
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
`;var uv=`
varying vec2 printUV;
varying vec2 uTilt;
#if CARD_RANK == 3
varying vec2 ssrView;
#endif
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
#if CARD_RANK == 3
  ssrView = uTilt;
#endif
#if CARD_RANK >= 3
  // Even a stationary card in the binder sees a slowly moving studio reflection.
  float breathTime=uTime;
#if CARD_RANK == 4
#if UR_LAYER == 1
  breathTime *= ${Bs};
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
`,dv=`
varying vec2 printUV;
varying vec2 uTilt;
uniform float uRarityLevel;
uniform float uTime;
uniform float flash;
uniform float uSkillSweep;
vec4 skillLight(vec2 uv) {
  if (uSkillSweep <= 0. || uSkillSweep >= 1.) return vec4(0.);
  float d = abs(dot(uv, vec2(.65,.35)) - mix(-.12,1.12,uSkillSweep));
  float band = 1. - smoothstep(.012,.096,d);
  return vec4(mix(vec3(.84,.78,1.),vec3(1.,.98,.78),band), .70*band);
}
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
`,pv=dv+xa+L0+`
uniform sampler2D face;
uniform sampler2D spotPlate;
#if CARD_RANK == 0
${ef}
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
  vec4 sweep=skillLight(uv);
  color=mix(color,sweep.rgb,sweep.a);
  gl_FragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
  #include <colorspace_fragment>
}
`,mv=dv+xa+I0+`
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
${mg}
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
${fv}
#elif CARD_RANK == 4
${hv}
#endif

#if CARD_RANK == 4
vec2 subjectUV() {
  // Every pass samples the same moving silhouette, including shadow and outer glints.
  vec2 shift=clamp(subjectProjection*${3.6.toFixed(1)}+uTilt*${rl},-${.216},${.216});
  return (trimUV+shift+${.216})/(1.+2.*${.216});
}
vec4 urLayer(vec2 p) {
#if UR_LAYER == 0
  // Limit travel, not the sampled UV: an edge-on view never repeats the outer texel row.
  const float crop=${Tr}, bleed=(1.-crop)*.5;
  vec2 travel=clamp((p-trimUV)*crop-uTilt*${xs},-bleed,bleed);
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
  gl_FragColor=kiraOver(gl_FragColor,skillLight(trimUV));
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
  vec4 sweep=skillLight(p);
  color=mix(color,sweep.rgb,sweep.a);
#if CARD_RANK == 3
  color=ssrStarFinish(color,p);
#endif
  gl_FragColor = vec4(max(color, vec3(0.0)), 1.0);
#endif
  #include <colorspace_fragment>
}
`;function op(n){return"vec3("+n.slice(1).match(/../g).map(t=>{let i=parseInt(t,16)/255;return(i<=.04045?i/12.92:((i+.055)/1.055)**2.4).toFixed(6)}).join(",")+")"}var gv=`
uniform sampler2D machiningMap;
#if BACK_LEVEL == 3
const vec3 champagneValley=${op(Yt.valley)};
const vec3 champagneFace=${op(Yt.face)};
const vec3 champagnePeak=${op(Yt.peak)};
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
  float run=(corner.x+corner.y-${Os.start.toFixed(1)})/${Os.span.toFixed(1)};
#if BACK_LEVEL == 2
  float flowPhase=run-uTime*${Os.silverRate}-quadrant*${Os.stagger};
#else
  float flowPhase=1.-run-uTime*${Os.goldRate}-quadrant*${Os.stagger};
#endif
  float head=studioStrip(flowPhase,.036), tail=studioStrip(flowPhase+.044,.062);
  metal+=rail*(flash*.82*head+face*.28*tail)*(.55+.45*float(BACK_DETAIL));
  return mix(original,metal,tool.a);
}
`;var vv=`
${Xh}
float perimeterGlint(vec2 centered, float t) {
  float turns = atan(centered.y,centered.x+.000001)/6.2831853;
  return pow(abs(cos(6.2831853*(turns-t*.135))),19.);
}
`,rS=`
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
`,aS=`
uniform sampler2D baseMap, backMaskMap;
uniform sampler2D kiraBackPrint;
uniform float uFoilCue;
uniform float uTime, uRarityLevel;
varying vec2 printUV, uTilt;
${xa}
#if BACK_LEVEL == 0
${ef}
#endif
const float TAU = 6.28318530718;
#if BACK_LEVEL == 4
${vv}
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
${Q0}
#endif
#if BACK_LEVEL == 2 || BACK_LEVEL == 3
${gv}
#endif
#if BACK_LEVEL == 4
${W0}
${X0}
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
  color+=vec3(.97,.96,1.)*m.g*traceLight(uv,t)*.30;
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
    prism=mix(champagneFace,prism,.42);
  #if BACK_DETAIL == 1
    float openIce=(1.-texture2D(machiningMap,uv).a)*(1.-m.a)*(1.-metal);
    float crystalFlash=pow(max(0.,dot(normalize(vec3(crystal.xy*1.5,1.)),halfEye)),16.);
    float fire=openIce*(.16+.84*crystalFlash)+relief*metal;
    color+=mask*fire*prism*(stars(q,32.,71.,halfEye)*.92+kiraDust(uv,vec2(118.,164.),uTilt,uTime,.90,0.)*.46);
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
#if BACK_LEVEL == 3
    vec2 stamp=(px-vec2(402.,804.))/vec2(116.,22.);
    if(all(greaterThanEqual(stamp,vec2(0.))) && all(lessThanEqual(stamp,vec2(1.)))) {
      float mark=texture2D(kiraBackPrint,vec2(stamp.x,1.-stamp.y)).a;
      color=mix(color,mix(champagneFace,prism,.22),mark*mask);
    }
#elif BACK_LEVEL == 2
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
`;function lp(n,e){let t=new ea(n.data,n.width,n.height,Jn);return t.flipY=!0,t.minFilter=yi,t.magFilter=zn,t.generateMipmaps=!0,t.anisotropy=e,t.needsUpdate=!0,t}function xv(n,e,t,i,s,r,a){return new Ft({name:"CardBackHoloShader",defines:{BACK_LEVEL:i,BACK_DETAIL:Number(r)},uniforms:{baseMap:n,backMaskMap:{value:e},kiraBackPrint:{value:t},...a&&{machiningMap:{value:a}},uRarityLevel:{value:i},uTime:s,uIsFoil:{value:0},uFoilSweep:{value:1},uFoilCue:{value:0}},vertexShader:rS,fragmentShader:aS,toneMapped:!1})}function yv(n,e,t,i,s){n.onBeforeCompile=r=>{r.uniforms.uBackTime=e.uTime,r.uniforms.uIsFoil=e.uIsFoil,r.uniforms.uFoilSweep=e.uFoilSweep,r.uniforms.uBackSize={value:new Pe(i,s)},r.vertexShader=`varying vec2 vBackCoord; varying vec3 vBackView; uniform vec2 uBackSize;
`+r.vertexShader,r.vertexShader=r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vBackCoord=vec2(-position.x,position.y)/uBackSize;
      vec3 e=normalize(-modelViewMatrix[3].xyz);
      vBackView=vec3(-dot(e,normalize(modelViewMatrix[0].xyz)),dot(e,normalize(modelViewMatrix[1].xyz)),-dot(e,normalize(modelViewMatrix[2].xyz)));`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
      varying vec2 vBackCoord; varying vec3 vBackView; uniform float uBackTime;
      #define KIRA_CLOCK uBackTime
      #define KIRA_UR ${+(t===4)}
      ${xa}
      ${t===4?vv:""}`),r.fragmentShader=r.fragmentShader.replace("#include <metalnessmap_fragment>",`
      #include <metalnessmap_fragment>
      float rimSlash;
      float rimCoat=kiraSweepMask(vec2(-vBackCoord.x,vBackCoord.y)+.5,rimSlash);
      roughnessFactor=mix(roughnessFactor,.18,rimCoat);
      metalnessFactor=mix(metalnessFactor,.94,rimCoat);
    `),r.fragmentShader=r.fragmentShader.replace("#include <opaque_fragment>",`
      float back=smoothstep(-.04,.30,vBackView.z);
      float studio=dot(outgoingLight,vec3(.2126,.7152,.0722));
      #if KIRA_UR == 1
      float edgeTime=uBackTime*mix(${Bs},1.,back);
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
      ${t===2?"outgoingLight=mix(outgoingLight,vec3(value),backLip*(1.-rimCoat));":`vec3 backSteel=mix(vec3(.012,.010,.018),vec3(.49,.45,.38),smoothstep(.10,1.2,value));
           outgoingLight=mix(outgoingLight,backSteel,backLip*(1.-rimCoat));`}`:""}
      #include <opaque_fragment>`)},n.customProgramCacheKey=()=>"card-kira-bevel-"+t}function ns(n,e,t=!1){let i=new ri(n);return i.colorSpace=t?Fi:xn,i.premultiplyAlpha=t,i.anisotropy=e.anisotropy||1,i.minFilter=yi,i.magFilter=zn,i}function fp(n,e){let t=n.userData.cancelPrint;n.userData.cancelPrint=()=>{t?.(),e.dispose()}}function oS(n,e,t,i,s=1024){let r,a=e.sheet(t,i,s,()=>{r&&(r.needsUpdate=!0)});return fp(n,a),r=ns(a.canvas,e),r}function wv(n,e){let t=new Map,i={value:0},s=An(232,44),r=s.getContext("2d");r.scale(2,2),wf(r);let a=ns(s,n,!0);return{time:i,material(o,l,c){let h=o.mystery?0:jt(o),{canvas:f}=n.sheet("back",o,h>=3?l:Math.min(l,2048)),u=t.get(h);if(u?.baseMap.value.image!==f){let v=ns(f,n);if(h>=3&&(v.anisotropy=e),v.userData.sharedCardBack=!0,u)u.baseMap.value.dispose(),u.baseMap.value=v;else{let g=h===4?dg():h>=2?ug(h):null;u={baseMap:{value:v},mask:lp(n.backMask(h),v.anisotropy),machining:g?lp(g,v.anisotropy):null,materials:[]},h===3&&(u.mask.userData.sharedCardBack=!0,u.machining.userData.sharedCardBack=!0),t.set(h,u)}}let d=Number(h>=2&&c),m=u.materials[d];return m||(m=xv(u.baseMap,u.mask,a,h,i,d,u.machining),m.userData.sharedCardBack=!0,u.materials[d]=m),m},dispose(){for(let{baseMap:o,mask:l,machining:c,materials:h}of t.values()){for(let f of h)f?.dispose();o.value.dispose(),l.dispose(),c?.dispose()}t.clear(),a.dispose()}}}var cp,_v,Mv;function lS(n,e,t,i,s,r){let a={uTime:{value:0},uRarityLevel:{value:i},flash:{value:0},uSkillSweep:{value:0},seed:{value:Vi(t.id)%113},coating:{value:t.coating||0},uIsFoil:{value:+(!t.mystery&&!!t.isFoil)},uFoilSweep:{value:r},uStatPulse:{value:0},uFusionFlash:{value:0},uAscendProgress:{value:0},uMaxArrival:{value:+!!t.isMaxBreakNow},uRevealInk:{value:+!!t.revealInk},uNameSpan:{value:new Pe(0,1)},uKiraArrival:{value:0},kiraPrint:{value:null}};if(a.uIsFoil.value||t.revealInk){let o=sv(t,i,s,r);a.uNameSpan.value.fromArray(o.nameSpan);let l=ns(o.canvas,e,!0);a.kiraPrint.value=l,n.userData.paintFoil=(c,h)=>{o.paint(c,h)&&(l.needsUpdate=!0)}}if(i<2)if(t.mystery)a.face=e.cardBacks.material(t,s,!1).uniforms.baseMap;else{let o=e.sheet("webgl-front",t,s,()=>{a.face.value.needsUpdate=!0,a.spotPlate&&(a.spotPlate.value.needsUpdate=!0)});fp(n,o),a.face={value:ns(o.canvas,e)},o.spotPlate&&(a.spotPlate={value:ns(o.spotPlate,e,!0)})}else{let o=[],l=new ot,c=e.sheet("layers",t,s,()=>{for(let f of o)f.needsUpdate=!0;if(l.set(c.layers.accentColor),i===4&&c.layers.featureCenter){let{x:f,y:u,rx:d,ry:m}=c.layers.featureCenter;a.uFeatureCenter.value.set(f,1-u,d,m)}i>=3&&(a.uSeparateSubject.value=Number(c.layers.hasSubject))});fp(n,c);let h=(f,u,d)=>{let m=ns(u,e,d);o.push(m),a[f]={value:m}};if(l.set(c.layers.accentColor),a.accent={value:l},h("hud",c.layers.hud,!0),h("subject",c.layers.subject,!0),i>=3&&(h("scenePrint",c.layers.scene),a.uSeparateSubject={value:Number(c.layers.hasSubject)}),i===3&&(h("ssrRegistration",c.layers.ssrGuide,!0),cp??=bd().map(f=>{let u=ns(f,e,!0);return u.wrapS=u.wrapT=Rs,u}),a.ssrFirstStars={value:cp[0].clone()},a.ssrSecondStars={value:cp[1].clone()}),i===4){let f=c.layers.featureCenter||{x:.5,y:.3,rx:.082,ry:.057};a.uFeatureCenter={value:new rn(f.x,1-f.y,f.rx,f.ry)},h("subjectFoil",c.layers.subjectFoil,!0),_v??=ns(df(),e,!0),a.bezelPrint={value:_v.clone()},Mv??=ns(Hd(),e,!0),a.bezelEtching={value:Mv.clone()}}}return new Ft({name:["Printed Card","Printed Card","Printed Card","Champagne Violet Relief","Holographic Diffraction Foil"][i],defines:{CARD_RANK:i},uniforms:a,vertexShader:uv,fragmentShader:i<2?pv:mv})}function Pr(n,e={},{printWidth:t=n.detailWidth,backFacing:i=!1,fullBack:s=!0,sweep:r=1,foilCue:a=!1}={}){let o=new Ht,l=1.55,c=2.17,h=.065,f=e.mystery?0:jt(e),u=f===0?{color:2434860,metalness:0,roughness:.93}:f===1?{color:6911365,metalness:.76,roughness:.46}:{color:14278375,metalness:.83,roughness:.37},d=new Is({...u,clearcoat:f===0?0:.33,clearcoatRoughness:.32,iridescence:f===3?.56:0,iridescenceIOR:1.42,iridescenceThicknessRange:[150,465]}),{face:m,rim:v}=cv(l,c,h);gn(o,v,d).castShadow=!0;let g=lS(o,n,e,f,t,r),{uIsFoil:p,uFoilSweep:b}=g.uniforms;if((f>=2||p.value)&&yv(d,g.uniforms,f,l,c),f===4){let E=[-.045,0,.028,.042],S=["Scene","Bezel","Character Glints","Foreground and HUD"];E.forEach((w,A)=>{let y=A===0?g:new Ft({vertexShader:g.vertexShader,fragmentShader:g.fragmentShader,uniforms:g.uniforms,transparent:!0,depthWrite:!1});y.name="UR "+S[A],y.defines={CARD_RANK:4,UR_LAYER:A,UR_DEPTH:w.toFixed(3)},gn(o,m,y,0,0,w).castShadow=A===1})}else gn(o,m,g).castShadow=!0;let M=gn(o,m,d);M.quaternion.set(0,1,0,0),M.castShadow=!0;function _(){M.material=n.cardBacks.material(e,t,s),M.onBeforeRender=()=>{let E=M.material;E.uniforms.uIsFoil.value=p.value,E.uniforms.uFoilSweep.value=b.value,E.uniforms.uFoilCue.value=Number(a),E.uniformsNeedUpdate=!0}}return!s&&!i&&!e.mystery?o.userData.mountBack=_:_(),o.userData.surface=g.uniforms,o.userData.card=e,o}function dp(n,e){let t=n?.userData.surface.uFoilSweep;!t||t.value===e||(t.value=e,n.userData.paintFoil?.(e))}var bv=new N,cS=new N;function Tv(n,e,t){t.getWorldPosition(bv),n.traverseVisible(i=>{let s=i.userData;if(s.surface){let r=s.surface,a=r.uRarityLevel.value===0&&r.uFoilSweep.value>=1&&!(r.uKiraArrival.value>0&&r.uKiraArrival.value<1);r.uTime.value=a?0:e}s.mountBack&&i.worldToLocal(cS.copy(bv)).z<0&&(s.mountBack(),delete s.mountBack)})}var up=3.31;function hp(n,e){return 1-Math.abs(n*e%1*2-1)}function is(n,e,t){let i=n*2-1,s=e*2-1,r=Math.max(0,1-Math.abs(e-qn)/.014),a=i*(Ws*.5-.021*(1-s*s)-r*.048),o=Math.min(e,1-e),l=e===1?hp(n,43)*.045:e===0?-hp(n,43)*.032:0,c=Math.max(0,1-Math.abs(e-qn)/.012)*(hp(n,28)*.023+Math.sin(n*14)*.01),h=s*up*.5+l+c,f=Math.pow(Math.max(0,Math.sin(Math.PI*n)*Math.sin(Math.PI*e)),.57),u=1-Math.min(1,Math.exp(-o*27)),d=Math.exp(-Math.pow((Math.abs(i)-.76-.092*Math.sin(9*e+t))*14,2))*.044,m=Math.exp(-Math.pow((Math.abs(i)-.48-.38*Math.cos(5*e))*19,2))*.028,v=Math.sin(e*58+Math.cos(i*19))*Math.pow(Math.abs(i),2.7)*.018,g=Math.max(0,1-o/.084),p=.008*Math.cos(n*Math.PI*108),b=.025+g*p+(1-g)*(f*.201-(d+m-v)*u);return[a,h,t*Math.max(.012,b)]}var Av=[is(0,qn,1),is(1,qn,1),is(.5,1,1),is(.5,0,1)];function Sv(n,e,t){let s=Math.max(10,Math.round((e-n)*94)),r=[],a=[],o=[];for(let c=0;c<=s;c++)for(let h=0;h<=129;h++){let f=h/129,u=n+(e-n)*c/s;r.push(...is(f,u,t)),a.push(t>0?f:1-f,u)}for(let c=0;c<s;c++)for(let h=0;h<129;h++){let f=c*130+h,u=f+1,d=f+129+1,m=d+1;t>0?o.push(f,u,d,u,m,d):o.push(f,d,u,u,d,m)}let l=new $t;return l.setAttribute("position",new bt(r,3)),l.setAttribute("uv",new bt(a,2)),l.setIndex(o),l.computeVertexNormals(),l}function hS(n,e){let t=[],i=[],s=[];function r(l){let c=t.length/3;for(let[h,f]of l)t.push(...is(h,f,1),...is(h,f,-1)),n===qn&&s.push(h,h);for(let h=0;h+1<l.length;h++){let f=c+h*2;i.push(f,f+1,f+2,f+1,f+3,f+2)}}for(let l of[0,1])r(Array.from({length:65},(c,h)=>[l,n+(e-n)*h/64]));for(let l of[n,e])l!==qn&&r(Array.from({length:130},(c,h)=>[h/129,l]));let a=e===qn?-1:1;for(let l of[1,-1]){let c=t.length/3;for(let h=0;h<=129;h++){let[f,u,d]=is(h/129,qn,l);if(t.push(f,u,d,f,u+a*.045,d*.83),n===qn&&s.push(h/129,h/129),h<129){let m=c+h*2;i.push(m,m+1,m+2,m+1,m+3,m+2)}}}let o=new $t;return o.setAttribute("position",new bt(t,3)),o.setIndex(i),o.computeVertexNormals(),s.length&&(o.userData.sealColumns=s),o}function Ev(n){let e=up/2,t=up*(1-qn),i=n.children.map(({geometry:a})=>{let o=a.getAttribute("position"),l=a.getAttribute("uv"),c=o.array.slice(),h=a.userData.sealColumns??Float32Array.from({length:o.count},(f,u)=>l?o.getZ(u)>0?l.getX(u):1-l.getX(u):o.getX(u)/Ws+.5);return{geometry:a,position:o,base:c,columns:h}}),s=0,r=0;return a=>{if(!(a.start===s&&a.end===r)){s=a.start,r=a.end;for(let{geometry:o,position:l,base:c,columns:h}of i){for(let f=0;f<l.count;f++){let u=vf(h[f],a),d=c[f*3+1]-e,m=c[f*3+2],v=xf(u,Dt(-d/t,0,1)),g=Math.cos(v),p=Math.sin(v);l.setY(f,e+d*g+m*p+u*Ws*.14),l.setZ(f,m*g-d*p+u*Ws*.035)}l.needsUpdate=!0,o.getAttribute("normal")&&o.computeVertexNormals()}}}}function Tf(n,e){let t=new Ht,i=new Ht,s=new Ht;t.add(i,s);let r=oS(t,n,"pack",{seriesId:e}),a=new Is({map:r,color:16777215,metalness:.47,roughness:.31,clearcoat:.79,clearcoatRoughness:.22,iridescence:.28,iridescenceIOR:1.48,iridescenceThicknessRange:[170,455]}),o=new Is({map:r,color:16777215,metalness:.27,roughness:.34,clearcoat:.46,emissive:2760192,emissiveIntensity:.42}),l=new Is({color:12897495,metalness:.89,roughness:.31,clearcoat:.3,side:Pn}),c=new Ln({color:2567217,metalness:.74,roughness:.3});for(let[h,f,u,d]of[[i,0,qn,a],[s,qn,1,o]]){let m=gn(h,Sv(f,u,1),d);m.castShadow=!0,gn(h,Sv(f,u,-1),l),gn(h,hS(f,u),l)}sp(i,1.93,.026,.16,.011,c,0,1.18,0,.003);for(let h of[.033,.963]){let f=[];for(let u=0;u<54;u++){let d=(u+.5)/54,m=is(d,h-.026,1),v=is(d,h+.025,1);m[2]+=.002,v[2]+=.002,f.push([m,v])}Xs(h>.5?s:i,f,h>.5?13933312:6910850,.44)}return sp(i,.145,2.55,.018,.015,c,.17,-.09,-.206,.006),{pack:t,lower:i,strip:s}}var fS={saber:"melee",shielder:"melee",ranger:"ranged",caster:"magic",ex:"phase"};function pp(n){return n.cue?n.cue:["heal","relay","skip"].includes(n.type)?n.type:["burn","mine","poison"].includes(n.type)||n.type==="skill"&&n.text?.includes("\u5EF6\u65F6\u96F7\u5F15\u7206")?"dot":n.type==="overheat"||!(n.damage||n.absorbed||n.type==="dodge")?"status":n.actor===n.target?"dot":n.type==="burst"||n.type==="reflect"?"magic":fS[n.actorClass]||"melee"}var hn=.36,mp=140,Af=mp+1500,dl=.17,bi=n=>Math.max(0,Math.min(1,n)),uS=new Set(["status","heal","relay","skip"]);function Cv(n){let e=new Map(n.map(({key:s})=>[s,{from:s,to:s}])),t=new Set,i=new Set;return{progress:1,coversHealth:s=>i.has(s),retire(s){if(t.has(s))return!1;t.add(s);let r=n.find(h=>h.key===s).side,a=n.filter(h=>h.side===r),o=a.filter(h=>!t.has(h.key)),l=new Set;for(let h of e.values())h.from=h.to;let c=!1;for(let[h,f]of o.entries()){let u=e.get(f.key);u.to=a[h].key,l.add(u.to),c||=u.from!==u.to}for(let h of a)t.has(h.key)&&l.has(e.get(h.key).to)&&i.add(h.key);return this.progress=c?0:1,c},seats(s){let r=new Map(s.map(l=>[l.f.key,l])),a=this.progress*this.progress*(3-2*this.progress),o=(l,c)=>l+(c-l)*a;return s.map(({f:l})=>{let c=e.get(l.key),h=r.get(c.to);if(a===1||c.from===c.to)return{...h,f:l};let f=r.get(c.from);return{...h,f:l,x:o(f.x,h.x),y:o(f.y,h.y),z:o(f.z,h.z),roll:o(f.roll,h.roll),yaw:o(f.yaw,h.yaw),scale:o(f.scale,h.scale)}})}}}function Rv(n,e,t,i,s,r=0){let a={...n,actorClass:n.actorClass??e.classId,targetClass:n.targetClass??t.classId};a.absorbed===void 0&&!a.cue&&["hit","critical","combo","skill","assist","burst","reflect"].includes(a.type)&&(a.absorbed=Math.max(0,r-(a.shield??r)),a.blocked=!a.damage&&a.absorbed>0,a.shieldBroken=a.absorbed>0&&!a.shield),a.cue=pp(a),a.ward??=a.cue==="status"&&(a.type==="assist"||a.actor===a.target&&a.actorShield>0),a.quiet=uS.has(a.cue),a.ko=!!a.dead&&!a.quiet&&a.type!=="dodge",a.critical=!!a.critical||a.type==="critical",a.heavy=a.critical||a.advantage>1||a.shieldBroken||!a.quiet&&a.type==="skill";let o=a.ko||a.type==="burst";return a.duration=a.ko?2450:o?1200:a.quiet?400:a.heavy?850:620,a.statusEffects?.length&&(a.duration=Math.max(850,a.duration)),a.readTime=o?2100:a.heavy?1650:a.quiet?1400:1250,a.stop=a.quiet||a.type==="dodge"?0:a.ko?480:a.type==="burst"?110:a.critical||a.type==="skill"?75:a.shieldBroken||a.advantage>1?55:a.actorClass==="shielder"?42:30,a.followIn=a.cue==="ranged"&&a.type==="combo"&&i?.actor===a.actor&&i?.target===a.target&&pp({...i,actorClass:a.actorClass})==="ranged"&&!i.dead,a.followOut=a.cue==="ranged"&&s?.type==="combo"&&s.actor===a.actor&&s.target===a.target,a.tint=a.blocked||a.shieldBroken||a.ward||a.type==="reflect"?pn:a.type==="overheat"||a.cue==="dot"?"#ef684a":a.cue==="heal"||a.heavy?Vt:a.cue==="magic"?Gs:a.cue==="phase"||a.quiet?cn:pn,a}function gp(n,e,t,i=0,s=e*hn){let r=bi((n-s)/(e-s)),a=n<s?hn*bi(n/s):hn+(1-hn)*r,o=bi((n-s-t)/(e-s-t)),l=bi(a/.24),c=bi((a-.24)/(hn-.24)),h=a<hn?c**4:(1-o)**3,f=n-s,u=Math.min(t,110),d=f>0&&f<u?Math.sin(f*.25)*.009*(1-f/u):0,m=a<hn?a:hn+o*(1-hn),v=i?i+n:0,g=bi(v/Af),p=bi((v-Af)/Math.min(175,e*(1-dl))),b=(1-(1-g)**3)*(1-p);return{t:a,recovery:o,motionTime:m,tremor:d,castSweep:g,castExit:p,castLift:b,castEnter:bi(v/mp),castDrift:bi((v-mp)/1500),flight:bi((a-dl)/(hn-dl)),drive:h,brace:(1-(1-l)**2)*(1-c),after:r,recoil:a<hn?0:Math.exp(-7*o)*Math.cos(8*o)*(1-o)}}function Pv(n){let e=bi(n/.25),t=Math.min(1,e/.12)*(1-e)**2;return{opacity:t,width:1.6+2.8*(1-(1-e)**3),kickX:.13*Math.sin(e*16)*t,kickY:.085*Math.sin(e*23+.6)*t}}function Ef(n,e,t,i){let s=(i?.left||0)+n/2;return{left:-s/t,right:((i?.width??n)-s)/t,top:((i?.top||0)+e/2)/t}}var Cf={y:-1.06,pitch:.2,widthScale:.86},vp={y:-.7,pitch:.7,widthScale:.4};function pl(n,e){return n.y+.145/Math.cos(n.pitch)-e*Math.tan(n.pitch)}function Rf(n,e,t,i){return pl(n,e)+i*(1.085*Math.abs(Math.cos(t))+.775*Math.abs(Math.sin(t)))+.06}function Pf(n,e,t,i,s,r,a){let{drive:o,brace:l,recovery:c,recoil:h,t:f}=s,u=n.x,d=n.y,m=n.z,v=n.roll,g=n.scale,p=1,b=0,M=0;!r&&s.castLift&&i.casts?.some(x=>x.actor===n.f.key)&&(d+=.25*s.castLift);let _=t.x-e.x,E=t.y-e.y,S=Math.hypot(_,E)||1,w=_/S,A=E/S,y=r?.12:1;if(n.f.key===i.actor){let x=0,P=0,F=0,k=0;switch(i.cue){case"melee":{let z=i.actorClass==="shielder",Z=i.ko?.74*Math.abs(w)+1*Math.abs(A):.47;x=Math.max(.15,S-(e.scale+t.scale)*Z)*o-l*(z?.3:.18),P=z?0:o*.24,k=z?-.08*o:.19*l-.29*o,b=z?0:-.19*o*y,F=o*.3,g*=1+y*(z?.11:.04)*(o+l);break}case"ranged":{let z=i.followIn?.4:0,Z=i.followOut?.4:0,ee=i.followIn?-.4:.4,he=f<hn?1-(1-bi(f/.24))**2:1-c;P=f<hn?z+(ee-z)*he:Z+(ee-Z)*he,k=-P*.34;break}case"magic":F=.42*(l+o),d+=y*.16*(l+o),k=.09*l-.05*o;break;case"phase":x=S*.76*o,P=.4*o,F=.62*o,p-=y*.83*l;break;case"status":case"relay":case"heal":case"skip":F=.12*(l+o),d+=y*F;break}u+=y*(w*x-A*P),d+=y*(A*x+w*P),m+=y*F,v+=y*(k+s.tremor)}if(n.f.key===i.target&&!i.quiet)if(i.type==="dodge"){let x=f<hn?Math.sin(s.flight*Math.PI/2):1-c;u-=A*x*.43*y,d+=w*x*.43*y,v+=x*.2*y}else{let x=(i.heavy?.22:.12)*(i.ko&&!r&&f>=hn?1:h);if(u+=w*x*y,d+=A*x*y,v+=y*(s.tremor+(w||1)*h*.11),i.ko&&c>0){let P=Math.sign(t.x)||Math.sign(_)||(t.f.side==="player"?-1:1),F=r?c>=.25?Math.PI:0:Math.PI*c/.46;if(b+=P*F,!r){M=-Math.PI*c*(3.6-.7*c);let k=1.65*g,z=Math.min(F,Math.PI);u+=((P<0?a.left:a.right)+P*k-u)*c,d+=(a.top+k-d)*c,m+=g*.5*Math.sin(z),v-=P*.22*c}}}return n.grounded&&(d=Math.max(d,Rf(n.grounded,m,v,g))),{x:u,y:d,z:m,roll:v,scale:g,width:p,yaw:b,pitch:M}}var ml=new N;function Si(n,e,t,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;ml.copy(e),ml[i]=0,ml.normalize();let c=.5*a/(a+o),h=1-ml.angleTo(n)/l;return Math.sign(ml[t])===1?h*c:o/(a+o)+c+c*(1-h)}var If=class extends Zi{constructor(e=1,t=1,i=1,s=2,r=.1){if(s=s*2+1,r=Math.min(e/2,t/2,i/2,r),super(1,1,1,s,s,s),s===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new N,l=new N,c=new N(e,t,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,u=this.attributes.uv.array,d=h.length/6,m=new N,v=.5/s;for(let g=0,p=0;g<h.length;g+=3,p+=2)switch(o.fromArray(h,g),l.copy(o),l.x-=Math.sign(l.x)*v,l.y-=Math.sign(l.y)*v,l.z-=Math.sign(l.z)*v,l.normalize(),h[g+0]=c.x*Math.sign(o.x)+l.x*r,h[g+1]=c.y*Math.sign(o.y)+l.y*r,h[g+2]=c.z*Math.sign(o.z)+l.z*r,f[g+0]=l.x,f[g+1]=l.y,f[g+2]=l.z,Math.floor(g/d)){case 0:m.set(1,0,0),u[p+0]=Si(m,l,"z","y",r,i),u[p+1]=1-Si(m,l,"y","z",r,t);break;case 1:m.set(-1,0,0),u[p+0]=1-Si(m,l,"z","y",r,i),u[p+1]=1-Si(m,l,"y","z",r,t);break;case 2:m.set(0,1,0),u[p+0]=1-Si(m,l,"x","z",r,e),u[p+1]=Si(m,l,"z","x",r,i);break;case 3:m.set(0,-1,0),u[p+0]=1-Si(m,l,"x","z",r,e),u[p+1]=1-Si(m,l,"z","x",r,i);break;case 4:m.set(0,0,1),u[p+0]=1-Si(m,l,"x","y",r,e),u[p+1]=1-Si(m,l,"y","x",r,t);break;case 5:m.set(0,0,-1),u[p+0]=Si(m,l,"x","y",r,e),u[p+1]=1-Si(m,l,"y","x",r,t);break}}};var Ir=78,Lf=.225,xp=(n,e)=>[[e,18+e],[18+e,e],[n-e,e],[n-e,Ir-20-e],[n-20-e,Ir-e],[e,Ir-e]],yp=(n,e,t,i)=>[[n+4,e],[n+t,e],[n+t-4,e+i],[n,e+i]];function Df(n,e){let t=new Map;if(!e)return t;for(let i of["player","enemy"]){let h=function(f,u,d,m){c.push({points:f,color:u,top:d,depth:m})},s=n.find(f=>f.f.side===i);if(!s)continue;let{f:r}=s,a=i==="player";if(a?!Number.isInteger(r.stamina)||!(r.maxStamina>0):!r.mystery)continue;let o=a?438:385,l=a?r.stamina<=1?Vt:pn:"#af96ff",c=[];if(h(xp(o,0),"#9e9caf",0,13),h(xp(o,3),"#393547",2,2),h(xp(o,7),Mn,4,2),h([[11,24],[25,10],[83,10],[63,67],[11,67]],a?l:cn,7,3),a){h([[44,17],[60,17],[48,34],[61,34],[33,60],[40,42],[28,42]],Mn,9,2);let f=127/r.maxStamina;for(let u=0;u<r.maxStamina;u++)h(yp(91+u*f,52,f-3,9),u<r.stamina?l:"#554d61",6,2);r.stamina<=1&&h(yp(o-100,17,84,44),l,6,2)}else h([[22,31],[47,37],[66,25],[56,44],[41,53],[33,42]],mi,9,2),h(yp(90,59,o-123,3),cn,6,2);t.set(r.key,{w:o,layers:c,card:r,player:a,scale:s.scale*.0036})}return t}function Iv(n,{player:e,card:t,w:i}){n.textBaseline="middle",n.textAlign="left",n.fillStyle=mi;let s='"Microsoft YaHei",Arial,sans-serif';e?(n.font="800 31px "+s,n.fillText("\u7CBE\u529B",91,32),n.font="900 50px Consolas,monospace",n.textAlign="center",n.fillText(t.stamina+"/"+t.maxStamina,t.stamina<=1?265:315,40),t.stamina<=1&&(n.fillStyle=Mn,n.font="900 27px "+s,n.fillText(t.stamina===0?"\u8FC7\u70ED":"\u5FAE\u70ED",i-58,40))):(n.font="italic 900 34px Arial,sans-serif",n.fillText("CHALLENGER",92,37))}function Lv(n){let e=new Ht,t=new Ln({color:"#585467",metalness:.55,roughness:.42});for(let{points:o,color:l,top:c,depth:h}of n.layers){let f=new Pi(o.map(([v,g])=>new Pe(v-n.w/2,Ir/2-g))),u=new ps(f,{depth:h,bevelEnabled:!1}),d=new Zt({color:l,toneMapped:!1}),m=new qt(u,[d,t]);m.position.z=c-h,e.add(m)}let i=document.createElement("canvas");i.width=n.w*2,i.height=Ir*2;let s=i.getContext("2d");s.scale(2,2),Iv(s,n);let r=new ri(i);r.colorSpace=xn;let a=new qt(new Qt(n.w,Ir),new Zt({map:r,transparent:!0,depthWrite:!1,toneMapped:!1}));return a.position.z=9.5,e.add(a),e.scale.setScalar(n.scale),e.rotation.x=-.095,e}function Dv(n,e,t,i,s){n.save(),n.translate(t,i),n.scale(s*e.scale,s*e.scale),n.translate(-e.w/2,-Ir/2);function r(a,o,l){n.fillStyle=o,n.beginPath(),a.forEach(([c,h],f)=>{f===0?n.moveTo(c,h+l):n.lineTo(c,h+l)}),n.closePath(),n.fill()}for(let{points:a,color:o,depth:l,top:c}of e.layers)r(a,"#393545",(l-c)*.48),r(a,o,-c*.48);n.translate(0,-3),Iv(n,e),n.restore()}var dS={saber:"caster",caster:"shielder",shielder:"ranger",ranger:"saber"},pS='Consolas,"Courier New",monospace',yl='"Arial Black","Microsoft YaHei",Arial,sans-serif',Ot={x:-.08,y:.5,z:-.12,pitch:-.2,yaw:.54,roll:.25,scale:1.4,widthScale:1.14},Hi=new N(0,0,1).applyEuler(new si(Ot.pitch,Ot.yaw,Ot.roll)),Lr={width:6.4,y:-2.16},vl=1.16,Ca={yaw:-.31,z:.86},mS=[{x:-4.83,y:-.55,z:-2.22,roll:.2,yaw:.17,scale:.95},{x:-3.15,y:-.01,z:-1.78,roll:.19,yaw:.18,scale:1.03},{mounted:!0,x:Ot.x-.07,y:Ot.y+.07,z:1,roll:Ot.roll,yaw:Ot.yaw+Ca.yaw,scale:Ot.scale*vl},{x:3.02,y:.89,z:-1.68,roll:.28,yaw:.16,scale:1.06},{x:4.7,y:.91,z:-2.18,roll:.26,yaw:.14,scale:.94}];function Ra(n,e){return mS[2+n-Math.floor(e/2)]}function _l(n){return{width:n>=4?12.2:n>=2?8.9:7.4,height:6.38}}var _p=.7;function Ml(n,e={}){let t=n.filter(c=>c.side==="player"),i=n.filter(c=>c.side!=="player"),s=!!(e.preview||!i.length),r=[...n],a=(c,h)=>({id:"sealed-"+c+h,key:"sealed-"+c+h,side:c,mystery:!0,name:c==="player"?"\u5F85\u7F16\u961F":"\u6311\u6218\u8005",seriesId:1,rarity:"N",artIndex:0});if(s&&(t.length||r.push(a("player",0)),!i.length)){let c=e.mode==="royale"?4:Ks(e.mode)?3:1;for(let h=0;h<c;h++)r.push(a("enemy",h))}let o=r.filter(c=>c.side==="player"),l=r.filter(c=>c.side!=="player");return r.map((c,h)=>{let f=c.side==="player"?-1:1,u=f<0?o:l,d=u.indexOf(c);if(e.mode==="royale"&&r.length===5){let m=f<0?0:[-2,-1,1,2][d],v=Math.abs(m),g=1.12-v*.99,p=1.03-v*.05,b=-m*.034;return{f:c,x:m*1.51,y:Rf(Cf,g,b,p),z:g,scale:p,roll:b,yaw:-m*.105,grounded:Cf}}if(!s&&r.length>6){let m=h<4,v=h%4;return{f:c,x:(v-1.5)*1.91*(m?1:-1),y:(m?-.2:1.6)+Math.sin(Math.PI*v/3)*(m?-.06:.06),z:.3,scale:.69,roll:(v-1.5)*(m?.034:-.034),yaw:.025*(v-1.5)}}return u.length===1||d===0?{f:c,x:f*(u.length===1?2.05:1.83),y:!s&&u.length>1?.44:.14,z:.53,scale:u.length===1?1.4:1.2,roll:f*.055,yaw:-f*.19}:{f:c,x:f*(d===1?3.03:3.58),y:s?d===1?.54:-.64:d===1?1.64:.02,z:-.54-d*.13,scale:s?.83:.69,roll:f*(d===1?.09:.16),yaw:-f*.29}})}function Uf(n,e,t){return .32+(t?0:.04*Math.sin(n*1.55+e*2.3))}function kf(n,e){return Ks(e)?["player","enemy"].map(t=>n.find(i=>i.side===t)).filter(Boolean):n}function Nf(n,e,t=!1){return t&&n===5?e?{width:3.65,height:4.75}:{width:9.3,height:4.05}:t&&n>2?e?{width:3.2,height:6.08}:{width:4.85,height:3.25}:e?{width:n>2?3:1.84,height:t?5.32:4.67}:{width:n>2?4.6:3.46,height:2.43}}function Pa(n,e,t,i,s,r){let a=Math.sin(e),o=t*(1.085*Math.cos(e)+.775*Math.abs(a));return{x:s/2+i*(n.x+t*1.085*a),y:r/2+i*(o-n.y)}}function Bf(n,e,t,i=!1){let s=n.filter(({f:a})=>e.includes(a.key)).sort((a,o)=>a.x-o.x||a.y-o.y),r=0;return n.map(a=>{let o=s.indexOf(a);if(a.grounded){if(!t)return a;let h=o>=0,f=h?(o-.5)*1.62:(r++-1)*1.08,u=h?1.28:-1.3,d=h?.88:.61,m=-f*.025;return{...a,x:f,z:u,scale:d,roll:m,yaw:-f*.06,grounded:vp,y:Rf(vp,u,m,d)}}if(o>=0){let h=o===0?-1:1;return{...a,x:h*(t?.095:.84),y:t?-h*(i?1.46:1.135):0,z:.17,scale:1,yaw:-h*.05,roll:h*.026}}let l=r%2===0?-1:1,c=Math.floor(r++/2);return{...a,x:l*(t?1.16:1.96),y:(1-c)*(t?.93:.77),z:-.22,scale:t?.35:.3,yaw:0,roll:0}})}function Ia(n,e){let t=n?.f,i=e?.f;if(!t?.classId||!i?.classId||t.mystery||i.mystery)return{top:"VS",bottom:"\u5BF9\u624B\u5F85\u63ED\u6653",active:!1};let s=n.x>e.x||n.x===e.x&&n.y>e.y,r=Ta[t.classId],a=Ta[i.classId],o=t.classId==="ex"?1.1:dS[t.classId]===i.classId?1.25:1,l=o+(o>1&&t.advantageBonus||0);return{top:s?a+" \u2190 "+r:r+" \u2192 "+a,bottom:(l>1?"\u514B\u5236  \xD7":"\u4F24\u5BB3  \xD7")+l.toFixed(2),active:l>1}}function Fv(n){let e=new ri(n);return e.colorSpace=xn,e}function wi(n,e,t,i,s,r,a,o,l){let c=gn(n,new If(e,t,i,2,s),r,a,o,l);return c.castShadow=!0,c.receiveShadow=!0,c}function bl(n,e,t){let i=An(n,e),s=i.getContext("2d");return t(s,n,e),Fv(i)}function gS(n,e,t,i,s,r,a,o=!1){let l=bl(512,112,(c,h,f)=>{c.fillStyle=o?Vt:mi,c.beginPath(),c.moveTo(17,0),c.lineTo(h,0),c.lineTo(h-18,f),c.lineTo(0,f),c.fill(),c.fillStyle=Mn,c.font="900 54px "+yl,c.textBaseline="middle",c.fillText(a,26,f*.5,h-52)});return gn(n,new Qt(s,r),new Zt({map:l,transparent:!0,depthWrite:!1,toneMapped:!1}),e,t,i)}function xl(n){return new Zt({color:n,toneMapped:!1})}function kv(n,e,t,i,s){n.strokeStyle=s,n.lineWidth=Math.max(2,i*.16),n.beginPath(),n.arc(e,t,i,0,Math.PI*2),n.moveTo(e-i,t),n.lineTo(e+i,t),n.moveTo(e,t-i),n.lineTo(e,t+i),n.stroke()}function Ff(n,e,t,i,s){let r=bl(128,128,o=>{let l=o.createRadialGradient(64,64,4,64,64,62);l.addColorStop(0,"rgba(0,0,0,.9)"),l.addColorStop(.59,"rgba(0,0,0,.60)"),l.addColorStop(1,"rgba(0,0,0,0)"),o.fillStyle=l,o.fillRect(0,0,128,128)}),a=gn(n,new Qt(i,s),new Zt({map:r,transparent:!0,depthWrite:!1}),e,-1.73+t*.11,t);return a.rotation.x=-Math.PI/2+.06,a.renderOrder=1,a}function gl(n,e,t,i,s,r,a,o,l){let c=new Pi;[[-e/2+s,-t/2],[e/2-s,-t/2],[e/2,-t/2+s],[e/2,t/2-s],[e/2-s,t/2],[-e/2+s,t/2],[-e/2,t/2-s],[-e/2,-t/2+s]].forEach(([d,m],v)=>v?c.lineTo(d,m):c.moveTo(d,m)),c.closePath();let f=new ps(c,{depth:i,bevelEnabled:!0,bevelThickness:.018,bevelSize:.018,bevelSegments:2});f.translate(0,0,-i/2);let u=gn(n,f,r,a,o,l);return u.castShadow=u.receiveShadow=!0,u}function Mp(n,e,t,i=2.3,s=Aa(ts,.58)){let r=new Ht;r.position.y=t,r.rotation.set(.2,-.12,0),n.add(r);let a=new Ln({color:Mn,roughness:.66,metalness:.34});return wi(r,e,.22,i,.055,a,0,-.18,0),wi(r,e*.9,.22,i*.88,.038,s,0,.035,-.04),r}function vS(){return bl(512,768,(n,e,t)=>{n.fillStyle=Mn,n.fillRect(0,0,e,t),n.strokeStyle="#3a2e58",n.lineWidth=5;for(let i=-3;i<11;i++)n.beginPath(),n.moveTo(i*69,0),n.lineTo(i*69-215,t),n.stroke();n.save(),n.translate(83,570),n.rotate(-Math.PI/2),n.fillStyle=mi,n.font="italic 900 74px "+yl,n.fillText("PRISM",0,0),n.fillStyle=pn,n.font="700 20px "+pS,n.fillText("COLLECTOR   /   ARCHIVE",3,35),n.restore(),kv(n,56,693,16,Vt),n.lineWidth=3,n.strokeStyle=pn,n.beginPath(),n.moveTo(87,693),n.lineTo(174,693),n.stroke()})}function xS(n){let e=new Ht;e.position.set(Ot.x,Ot.y,Ot.z),e.rotation.set(Ot.pitch,Ot.yaw,Ot.roll),e.scale.setScalar(Ot.scale),e.scale.x*=Ot.widthScale,n.add(e);let t=av(),i=Aa(8293015,.39);i.bumpMap=t,i.bumpScale=.018;let s=Aa(11451332,.24),r=Aa(ts,.44),a=new Ln({color:Mn,roughness:.71,metalness:.22}),o=[xl(Vt),xl(cn)];gl(e,1.93,2.65,.69,.2,r,0,0,0);for(let h of[-1,1]){gl(e,1.99,2.72,.14,.21,i,0,0,h*.36);for(let f=0;f<6;f++)wi(e,.025,.068,.45,.01,a,h*.976,-.78+f*.23,0)}gl(e,1.67,2.4,.065,.15,s,0,0,.435),gl(e,1.59,2.32,.07,.13,a,0,0,.48),gn(e,new Qt(1.26,2.02),new Zt({map:vS(),toneMapped:!1}),0,0,.541);for(let h of[-1,1]){for(let f=0;f<5;f++){let u=wi(e,.16,.024,.014,.004,r,h*.84,h*(.42+f*.082),.446);u.rotation.z=-.52}wi(e,.04,.58,.13,.009,i,h*1.004,.53,-.12)}gl(e,2.02,.4,.81,.13,i,0,1.12,0),wi(e,1.81,.038,.05,.01,r,0,.88,.53);for(let h of[-1,1])wi(e,.038,.09,.84,.012,a,h*.994,.89,0),wi(e,.045,.2,.58,.016,r,h*1.005,-.72,0);let l=new ds(.072,.072,.022,16),c=new ds(.031,.031,.013,6);for(let h of[-1,1])for(let f of[-1,1])gn(e,l,r,h*.853,f*1.166,.445).rotation.x=Math.PI/2,gn(e,c,a,h*.853,f*1.166,.462).rotation.x=Math.PI/2;for(let h=0;h<3;h++)wi(e,.086,.23,.022,.008,o[h%2],.28+h*.146,-.9,.555).rotation.z=-.45;return e}function Sl(n,e){return{x:(n-1.5)*2.04,y:(n-1.5)*.21,z:n===e?.42:-.16}}function Nv(n,e,t){let i=new ot(mi),s=e.map((o,l)=>{let c=Sl(l,-1),h=new ot(Er[o.id-1]||Vt),f=Aa(ts,.58);f.emissive.copy(h);let u=Mp(n,2.11,c.y-1.5,1.65,f);u.position.x=c.x,u.rotation.y=-.18;let d=new Zt({color:mi,toneMapped:!1}),m=new Qt(1.14,.203);gn(u,m,d,0,-.16,.84);let v=bl(360,64,p=>{kv(p,34,32,13,Mn),p.fillStyle=Mn,p.font="900 37px "+yl,p.fillText("0"+o.id+"  /  "+o.price,68,46,262)});gn(u,m,new Zt({map:v,transparent:!0,depthWrite:!1,toneMapped:!1}),0,-.16,.844);let g=+(o.id===t);return d.color.lerpColors(i,h,g),f.emissiveIntensity=.12*g,{id:o.id,accent:h,stock:d,top:f,amount:g,previous:g}}),r=.24,a=r;return{select(o){if(o!==t){t=o,a=0;for(let l of s)l.previous=l.amount}},update(o,l){if(a===r)return;a=l?r:Math.min(r,a+o);let c=$n(a/r);for(let h of s)h.amount=En(h.previous,+(h.id===t),c),h.stock.color.lerpColors(i,h.accent,h.amount),h.top.emissiveIntensity=.12*h.amount}}}function yS(n){let e=Mp(n,9.8,-1.72,4.4);e.scale.x=.86;let t=[[[-4.36,.16,1.62],[-3.84,.16,1.91],[3.83,.16,1.91],[4.36,.16,1.62]]];Xs(e,t,cn).material.toneMapped=!1,wi(e,7.7,.036,.018,.005,xl(pn),0,-.075,2.205);for(let i=0;i<5;i++){let s=wi(e,.13,.063,.02,.005,xl(Vt),-.48+.23*i,-.17,2.21);s.rotation.z=-.26}for(let i of[-1,1])wi(e,1.18,.036,.025,.006,xl(i<0?cn:Vt),i*3.04,-.14,2.21);return e}function Of(n){let e=ul(1.565,2.185,.068);e.holes.push(ul(1.545,2.165,.063));let t=gn(n,new wo(e),new Zt({color:4410200,side:Pn,toneMapped:!1}));t.raycast=()=>{}}function _S(n){let e=bl(144,184,i=>{i.shadowColor="rgba(42,54,76,0.46)",i.shadowBlur=9,i.fillStyle="rgba(47,59,76,0.23)",i.fillRect(18,19,108,146)}),t=gn(n,new Qt(2.07,2.71),new Zt({map:e,transparent:!0,depthWrite:!1}),.034,-.05,-.11);return t.raycast=()=>{},t}function Uv(n,e,t,i,s){return i.map((r,a)=>{let o=Ra(a,i.length),l=(s-o.z)/s,c={...o,x:o.x*l,y:o.y*l,scale:o.scale*l},h=Pr(t,r,{printWidth:t.tableWidth,fullBack:!1});return h.userData.index=a,h.userData.slot=c,h.userData.focus=0,Of(h),o.mounted?(c.scale=vl,h.scale.set(vl/Ot.widthScale,vl,vl),h.position.z=Ca.z,h.rotation.y=Ca.yaw,e.add(h),h):(h.rotation.set(-.026,c.yaw,c.roll),h.scale.setScalar(c.scale),h.position.set(c.x,c.y,c.z),_S(h),n.add(h),h)})}function Bv(n,e,t){let i=new Ht,s=Ff(i,0,0,6.7,2.2);s.position.set(.08,Lr.y-.31,-.3),s.rotation.x=-1.12,s.material.opacity=.4;let r=Mp(i,Lr.width,Lr.y);r.rotation.y=.12;let a=Ff(r,Ot.x,.01,3.65,1.5);a.position.y=.152;let o=gS(r,-1.44,-.15,1.16,1.14,.15,"PRISM  /  05");o.rotation.x=-.04;let l=xS(i),c=new Ht;return i.add(c),{root:i,cassette:l,base:r,cards:Uv(c,l,n,e,t),refill(h){let f=new Ht;c.add(f);for(let u of this.cards)f.attach(u);return this.cards=Uv(c,l,n,h,t),f}}}function MS(){let n=An(650,350),e=n.getContext("2d"),t=Fv(n),i="";function s(r,a){let o=Ia(r,a),l=o.top+o.bottom;l!==i&&(i=l,e.clearRect(0,0,650,350),e.textAlign="center",e.fillStyle=Mn,e.beginPath(),e.moveTo(66,39),e.lineTo(641,39),e.lineTo(583,254),e.lineTo(8,254),e.fill(),e.strokeStyle=cn,e.lineWidth=5,e.stroke(),e.fillStyle=o.active?Vt:mi,e.font="italic 900 "+(o.top==="VS"?177:95)+"px "+yl,e.fillText(o.top,326,216,560),e.fillStyle=o.active?Vt:pn,e.fillRect(80,255,485,65),e.fillStyle=Mn,e.font="900 40px "+yl,e.fillText(o.bottom,325,303,460),t.needsUpdate=!0)}return{map:t,update:s}}function Ov(n,e,t={}){let i=new Ht,s=new Ht;i.add(s);let r=Ml(e,t),a=new Map,o=t.mode==="royale"&&r.length===5,l=!t.compact||o?yS(i):null;o&&(l.position.y=Cf.y);let c=Df(r,t.preview),h=t.compact?null:MS();if(h){let v=gn(i,new Qt(1.67,.94),new Zt({map:h.map,transparent:!0,depthWrite:!1,toneMapped:!1}),0,.15,.14);o?(v.position.set(0,1.83,0),v.scale.setScalar(.8)):r.length>6&&(v.scale.setScalar(.67),v.position.set(0,_p,.12))}let f=r.length>2?n.tableWidth:Math.min(1536,n.detailWidth);for(let[v,g]of r.entries()){let{f:p,x:b,y:M,z:_,roll:E,scale:S,yaw:w}=g,A=Pr(n,p,{printWidth:f,backFacing:!!p.mystery,fullBack:!1});s.add(A),A.position.set(b,M,_),A.rotation.set(-.018,w+(p.mystery?Math.PI:0),E),A.scale.setScalar(S),A.userData.index=p.mystery?-1:v;let y=null;if((t.preview||o)&&l&&!t.compact){let z=l.worldToLocal(new N(b,l.position.y,_));y=Ff(l,z.x,z.z,2.4*S,1.05*S),y.rotation.x=-Math.PI/2,y.position.y=.15,y.material.opacity=.29,A.traverse(Z=>{Z.castShadow=!1})}else l&&!t.compact&&(y=Ff(s,b,_,2.1*S,1.16*S));let x=Xs(A,[[[.7,.92,.068],[.51,.71,.068],[.53,.55,.068],[.32,.36,.068],[.38,.12,.068],[.15,-.02,.068]],[[.53,.55,.068],[.3,.61,.068],[.18,.53,.068]],[[-.68,-.41,.068],[-.46,-.26,.068],[-.49,-.13,.068],[-.31,-.01,.068]]],16742523,.4),P=Xs(A,[[[-.62,1.08,.093],[.77,1.08,.093],[.77,-.92,.093],[.61,-1.08,.093],[-.77,-1.08,.093],[-.77,.93,.093],[-.62,1.08,.093]]],pn,.82);P.visible=!1,x.visible=!1;let F=null,k=1.085*S+Lf;c.has(p.key)&&(F=Lv(c.get(p.key)),s.add(F),F.position.set(b,M+Uf(0,v,!0)-k,_+.16)),a.set(p.key,{card:A,slot:g,shadow:y,cracks:x,ward:P,yaw:w,tag:F,tagOffset:k,home:A.position.clone(),scale:S,angle:E,hp:p.hp||1,totalHp:p.hp||1})}let u=r.find(v=>v.f.side==="player"),d=r.find(v=>v.f.side==="enemy");h?.update(u,d);function m(v,g){for(let[p,b]of r.entries()){let{card:M,tag:_,tagOffset:E}=a.get(b.f.key);M.position.y=b.y+Uf(v,p,g),_&&(_.position.y=M.position.y-E)}}return{root:i,board:s,floor:l,entries:a,slots:r,matchup:h?.update,floatPreview:t.preview?m:null}}function zv(n){let e=Cr(3549),t=184,i=[],s=new Float32Array(t),r=new Float32Array(t),a=new Float32Array(t*3),o=new Float32Array(t*3),l=new Float32Array(t),c=new Float32Array(t),h=new $t;for(let[K,ve,Ae]of[["position",a,3],["color",o,3],["scale",l,1],["shape",c,1]])h.setAttribute(K,new Nn(ve,Ae).setUsage(Ku));for(let K=0;K<t;K++)a[K*3+2]=-50,i[K]=In();let f=new Ft({vertexShader:["attribute vec3 color; attribute float scale, shape; varying vec3 vColor; varying float vShape;","uniform float px;void main(){vColor=color;vShape=shape;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=max(.01,scale*px);}"].join(`
`),fragmentShader:["varying vec3 vColor;varying float vShape;void main(){vec2 p=abs(gl_PointCoord-.5)*2.;","vec2 q=gl_PointCoord-.5;float angle=vShape*3.14-.65;vec2 u=mat2(cos(angle),-sin(angle),sin(angle),cos(angle))*q;","float blade=1.-smoothstep(.045,.135,abs(u.x+u.y*.19));float cut=1.-smoothstep(.31,.52,abs(u.y));","float dotCore=1.-smoothstep(.12,.48,abs(q.x)+abs(q.y));float a=vShape>.82?dotCore:blade*cut;","a*=1.-smoothstep(.78,1.,length(p));if(a<.0001)discard;gl_FragColor=vec4(vColor*1.85,a);}"].join(`
`),transparent:!0,depthWrite:!1,blending:li,uniforms:{px:{value:1}}}),u=new lo(h,f);u.frustumCulled=!1,u.renderOrder=5,n.add(u);let d=0;function m(K,ve=Vt,Ae=44,ze=1,De=0,Se=null){let R=new ot(ve);for(let Ee=0;Ee<Ae;Ee++){let xe=d++%t,Re=e()*Qn,oe=(.6+e()*2.9)*ze,Qe=i[xe];if(Qe.set(Math.cos(Re)*oe,Math.sin(Re)*oe+De,(e()-.12)*2.8),Se){let I=Math.atan2(Se.y,Se.x)+(e()-.5)*.92;Qe.set(Math.cos(I)*oe,Math.sin(I)*oe,e()*.9)}a.set([K.x,K.y,K.z+.1],xe*3);let ce=e()*.62;o.set([R.r*(1-ce)+ce,R.g*(1-ce)+ce,R.b*(1-ce)+ce],xe*3),l[xe]=3+e()*8,c[xe]=e(),s[xe]=r[xe]=.35+e()*.66}h.attributes.color.needsUpdate=h.attributes.shape.needsUpdate=!0}function v(K,ve,Ae,ze,De){m(K,Ae,ze,De,0,ve)}let g=new $t().setFromPoints([In(),In()]),p=new Ps({color:cn,transparent:!0,opacity:0,depthWrite:!1,blending:li}),b=new na(g,p);b.frustumCulled=!1,n.add(b);let M=0,_=new Ft({uniforms:{tint:{value:new ot},life:{value:0}},vertexShader:"varying vec2 vUv; void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:["varying vec2 vUv;uniform vec3 tint;uniform float life;void main(){","float cross=vUv.y-.5;float r=abs(cross)*2.;float flare=pow(max(0.,1.-r),3.2);float runner=fract(vUv.x*6.-life*2.5);","float stripe=exp(-61.*abs(cross-.14*sin(vUv.x*9.+life*3.)))*(.48+.52*step(.22,runner));","float ribbon=exp(-100.*abs(cross+.30-.08*vUv.x));float taper=pow(max(0.,sin(3.14159*vUv.x)),.22);float a=(flare+stripe*.83+ribbon*.62)*taper*life;","a*=smoothstep(0.,.06,min(vUv.x,1.-vUv.x))*(1.-smoothstep(.82,1.,r));","if(a<.0001)discard;gl_FragColor=vec4(mix(tint,vec3(1.),flare*.8)*2.2,a);}"].join(`
`),transparent:!0,depthWrite:!1,blending:li,side:Pn}),E=new qt(new Qt(1,1),_);E.renderOrder=4,n.add(E);let S=.38;function w(K,ve,Ae,ze=.3,De=.38){let Se=b.geometry.attributes.position;Se.setXYZ(0,K.x,K.y,K.z+.12),Se.setXYZ(1,ve.x,ve.y,ve.z+.12),Se.needsUpdate=!0,p.color.set(Ae).multiplyScalar(2.2),p.opacity=1,M=S=De,E.position.lerpVectors(K,ve,.5),E.position.z+=.14,E.rotation.z=Math.atan2(ve.y-K.y,ve.x-K.x),E.scale.set(Math.hypot(ve.y-K.y,ve.x-K.x),ze,1),_.uniforms.tint.value.set(Ae),_.uniforms.life.value=1;let R=In();for(let Ee=0;Ee<13;Ee++)m(R.lerpVectors(K,ve,Ee/12),Ae,2,.21)}let A=new qt(E.geometry,_.clone());A.material.depthTest=!1,A.renderOrder=6,A.visible=!1,n.add(A);function y(K,ve,Ae,ze,De){if(A.visible=De>0&&De<=1,!A.visible)return;let Se=ze==="ranged"?Math.max(0,De-.28):0;A.position.lerpVectors(K,ve,(Se+De)/2),A.position.z=Math.max(K.z,ve.z)+.28,A.rotation.z=Math.atan2(ve.y-K.y,ve.x-K.x),A.scale.set(Math.hypot(ve.x-K.x,ve.y-K.y)*(De-Se),ze==="ranged"?.1:.28,1),A.material.uniforms.tint.value.set(Ae),A.material.uniforms.life.value=.85}let x=Array.from({length:2},()=>{let K=new Ft({uniforms:{tint:{value:new ot},life:{value:0}},vertexShader:_.vertexShader,fragmentShader:`varying vec2 vUv;uniform vec3 tint;uniform float life;
        void main(){float x=vUv.x;float taper=max(0.,sin(3.14159*x));
        float d=abs(vUv.y-.19-.62*taper);
        float blade=1.-smoothstep(.012,.08*taper+.014,d);
        float glow=exp(-22.*d)*taper;
        float sweep=smoothstep(x-.18,x,.45+2.6*(1.-life));
        float edge=min(min(x,1.-x),min(vUv.y,1.-vUv.y));
        float a=(blade+glow*.55)*life*sweep*taper*smoothstep(0.,.06,edge);
        if(a<.0001)discard;gl_FragColor=vec4(mix(tint,vec3(1.),blade)*1.8,a);}`,transparent:!0,depthWrite:!1,depthTest:!1,blending:li}),ve=new qt(E.geometry,K);return ve.renderOrder=7,ve.visible=!1,n.add(ve),ve}),P=0;function F(K,ve,Ae,ze){let De=x[P++%x.length];De.position.copy(K),De.position.z+=.28,De.rotation.z=ve,De.scale.set(ze*1.9,ze*.65,1),De.material.uniforms.tint.value.set(Ae),De.material.uniforms.life.value=1,De.visible=!0}let k=new Ft({uniforms:{tint:{value:new ot},life:{value:0}},vertexShader:"varying vec2 vUv;void main(){vUv=(uv-.5)*1.25;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:["varying vec2 vUv;uniform vec3 tint;uniform float life;uniform float diamond;void main(){float r=mix(length(vUv),abs(vUv.x)+abs(vUv.y),diamond)*2.;","float angle=atan(vUv.y,vUv.x);float arc=step(.27,fract(angle*1.59+life*.15));float outer=exp(-90.*abs(r-.87))*mix(.22,1.,arc);","float flare=exp(-17.*abs(r-.85));float inner=exp(-124.*abs(r-.70))*arc;","float a=life*(outer+.32*flare+inner*.62)*(1.-smoothstep(.95,1.23,r));","if(a<.0001)discard;gl_FragColor=vec4(tint*2.+.45,a);}"].join(`
`),transparent:!0,depthWrite:!1,blending:li});k.uniforms.diamond={value:0};let z=new qt(new Qt(1.25,1.25),k);z.renderOrder=4,n.add(z);let Z=0,ee=1,he=new To(.09,0),H=new ar(he,new Ln({color:pn,emissive:4334723,metalness:.72,roughness:.28,transparent:!0,opacity:1}),22);H.frustumCulled=!1,H.visible=!1,n.add(H);let ue=[],be=new vn,Ce=0;function Be(K,ve,Ae=2.4,ze=!1,De="ring"){if(k.uniforms.diamond.value=+(De==="diamond"),z.userData.flat=De==="ground",z.position.copy(K),z.position.z+=.21,ee=Ae,Z=.53,k.uniforms.tint.value.set(ve),ze){ue.length=0,H.visible=!0,Ce=.78;for(let Se=0;Se<H.count;Se++){let R=e()*Qn;ue.push({p:K.clone(),v:In(Math.cos(R)*(1+e()*2.8),Math.sin(R)*(1+e()*2.8),e()*1.7),r:e()*7,s:[.7+e()*1.7,.25+e()*.5,1+e()*3.3]})}}}let Oe=[];for(let K of[cn,Gs,Vt]){let ve=Xs(n,[rp(1.48,2.15,.09,0),rp(1.41,2.08,.08,.005)],K,.66);ve.visible=!1,Oe.push(ve)}let L=0;function J(K,ve,Ae){L=.48,Oe.forEach((ze,De)=>{ze.visible=!0,ze.position.copy(K),ze.position.y+=De*.19,ze.position.z+=.16+De*.02,ze.rotation.z=Ae+De*.078,ze.scale.setScalar(ve)})}function me(K,ve){for(let ze of x){let De=ze.material.uniforms.life;De.value=Math.max(0,De.value-K*3.8),ze.visible=De.value>0}let Ae=!1;for(let ze=0;ze<t;ze++){if(s[ze]<=0)continue;Ae=!0,s[ze]-=K;let De=i[ze],Se=ze*3;a[Se]+=De.x*K,a[Se+1]+=De.y*K,a[Se+2]+=De.z*K,De.y-=K*2.6,De.multiplyScalar(Math.exp(-K*1.4)),l[ze]=s[ze]>0?(3+c[ze]*10)*Dt(s[ze]/r[ze]*2,0,1):0}if(Ae&&(h.attributes.position.needsUpdate=h.attributes.scale.needsUpdate=!0),M=Math.max(0,M-K),p.opacity=M/S,E.visible=M>0,_.uniforms.life.value=Math.sqrt(M/S),Z=Math.max(0,Z-K),z.visible=Z>0,z.scale.setScalar(ee*(1-(Z/.53)**2)),z.userData.flat&&(z.scale.y*=.35),k.uniforms.life.value=Z/.53,L=Math.max(0,L-K),Oe.forEach((ze,De)=>{ze.visible=L>0,ze.material.opacity=(.36+De*.12)*L/.48}),Ce>0){Ce=Math.max(0,Ce-K),H.visible=Ce>0,H.material.opacity=Math.min(1,Ce*4);for(let ze=0;ze<ue.length;ze++){let De=ue[ze];De.p.addScaledVector(De.v,K),De.v.y-=K*3.2,be.position.copy(De.p),be.rotation.set(De.r+Ce*4,ze+Ce*7,De.r+Ce*5),be.scale.set(...De.s),be.updateMatrix(),H.setMatrixAt(ze,be.matrix)}H.instanceMatrix.needsUpdate=!0}f.uniforms.px.value=ve}function ge(){A.visible=!1;for(let K of x)K.material.uniforms.life.value=0;s.fill(0),l.fill(0),h.attributes.scale.needsUpdate=!0,M=Z=L=Ce=0,H.visible=!1}return{burst:m,beam:w,shock:Be,sparks:v,slash:F,projectile:y,afterimage:J,reset:ge,update:me}}var bp=new Map;function ys(n,e,t,i,s,r,a=0){n.save(),n.translate(e,t),n.rotate(a),n.scale(i,s);let o=n.createRadialGradient(0,0,0,0,0,1);for(let[l,c]of r)o.addColorStop(l,c);n.fillStyle=o,n.fillRect(-1,-1,2,2),n.restore()}function Tp(n){if(bp.has(n))return bp.get(n);let e=document.createElement("canvas");e.width=384,e.height=256;let t=e.getContext("2d");if(t.globalCompositeOperation="lighter",n==="impact"){let i=[[0,"#ffffff"],[.2,"#fffaffd8"],[.54,"#e8ddff64"],[1,"#d7cfff00"]],s=[[0,"#ffffff"],[.28,"#fffffff2"],[.66,"#fff8ff5a"],[1,"#ffffff00"]];ys(t,192,128,152,120,i),ys(t,192,128,191,15,s,-.07),ys(t,192,128,98,7,s,-.92),ys(t,192,128,48,45,s)}else{let i=n==="buff",s=i?Vt:Gs,r=i?"#ff9a19":"#884bff",a=[[0,s+"c0"],[.43,r+"85"],[1,r+"00"]],o=[[0,i?"#fff5c5":"#ffc4fc"],[.28,s+"cb"],[1,s+"00"]];ys(t,192,128,186,76,[[0,s+"46"],[.65,s+"24"],[1,s+"00"]]);for(let l of[-1,1]){let c=192+l*143;ys(t,c,130,44,117,a),ys(t,c,128,10,109,o,l*.035),ys(t,c-l*18,142+l*12,5,66,a,l*.08),ys(t,c+l*6,112,21,33,o)}}return bp.set(n,e),e}function Vv(n){let e=new ri(Tp(n));return e.colorSpace=xn,new Zt({map:e,transparent:!0,depthWrite:!1,blending:li,toneMapped:!1})}var Sp=2.04,wp=1.43;function Hv(n,e,t){return{y:(n==="buff"?1:-1)*(t?-.05:-.74+1.52*e),opacity:t?.6:Math.min(1,.32+e*6,(1-e)*4)}}function Gv(n,e,t,i,s,r){let a=Hv(e,t,i);n.save(),n.scale(s/1.55,r/2.17),n.globalCompositeOperation="lighter",n.globalAlpha*=a.opacity,n.drawImage(Tp(e),-Sp/2,-a.y-wp/2,Sp,wp),n.restore()}function Wv(n,e,t,i){let s=n.userData.statusInk??={},r=s[e];r||(r=s[e]=new qt(new Qt(Sp,wp),Vv(e)),n.add(r),r.renderOrder=12);let a=Hv(e,t,i);r.visible=t<1,r.position.set(0,a.y,.12),r.material.opacity=a.opacity}function Xv(n,e,t,i,s){n.save(),n.globalCompositeOperation="lighter",n.globalAlpha*=s,n.drawImage(Tp("impact"),e-i/2,t-i/3,i,i*2/3),n.restore()}function qv(n,e,t,i,s,r){let a=n.impactLight;!a&&r>0&&(a=n.impactLight=new qt(new Qt(1,2/3),Vv("impact")),a.material.depthTest=!1,a.renderOrder=18,n.board.add(a)),a&&(a.visible=r>0,a.material.opacity=r,a.position.set(e,t,i),a.scale.setScalar(s))}var zf=240,La=145,wl=.36,Tl=1.15,bS=[{start:.2,height:3.1,speed:1,drift:-.72,arc:.29,spin:-.44,restitution:.25,exitDelay:.025},{start:.36,height:3.9,speed:4,drift:.46,arc:-.43,spin:.29,restitution:.16,exitDelay:.066},{start:.245,height:4.35,speed:2,drift:.82,arc:.15,spin:.53,restitution:.22,exitDelay:0},{start:.32,height:2.85,speed:2,drift:-.32,arc:-.31,spin:-.24,restitution:.31,exitDelay:.042},{start:.43,height:4.65,speed:3,drift:-.19,arc:.18,spin:.19,restitution:.17,exitDelay:.012}];function SS(n){let{start:e,height:t,speed:i,drift:s,arc:r,spin:a,restitution:o,exitDelay:l}=n,c=Math.sqrt(i*i+2*La*t),h=(c-i)/La,f=e+h,u=[],d=[],m=f,v=c*o;for(let g=0;g<=Math.ceil(Tl*zf);g++){let p=g/zf,b=Math.max(0,p-e),M=p-f,_=M>=0,E,S,w=Math.max(0,1-b/h);if(!_)E=t-i*b-.5*La*b*b,S=a*w;else{for(;v>.35&&p>=m+2*v/La;)m+=2*v/La,v*=o;let y=p-m;E=v>.35?Math.max(0,v*y-.5*La*y*y):0,S=-a/h/31*Math.sin(31*M)*Math.exp(-21*M)}let A=w*w;if(u.push({visible:p>=e,landed:_,distance:E,x:s*A,y:r*A,roll:S,pitch:-.42*S,yaw:.65*S,flash:_?Math.max(0,1-M/.115):0,recoil:_?Math.sin(M*42)*Math.exp(-19*M):0}),g<=Math.ceil(wl*zf)){let y=Math.max(0,p-l);d.push({x:-(1.65+s*.6)*y-4*y*y,y:(4.1+r)*y-1.9*y*y,roll:(a*4.2+.36)*y})}}return{arrival:u,departure:d}}var Yv=bS.map(SS);function Da(n,e){let t=Vi(n.map(r=>r.id).join("|")),i=t%4,s=t&4?1:3;return n.map((r,a)=>{if(a===e)return Yv[4];let o=Yv[i];return i=(i+s)%4,o})}function $v(n,e){return n[Math.min(n.length-1,Math.max(0,Math.round(e*zf)))]}var Vf=(n,e)=>$v(e.departure,n),qs=(n,e)=>$v(e.arrival,n);var ei={width:1.65,height:2.34};function Hf(){let n=0,e=0,t=0,i=.3,s=!1;return{open(r,a){n=r-a*1.45,this.select(r)},select(r){e=n,t=r,i=0,s=!1},drag(r){s=!0,n=t-r},update(r,a){a?n=t:s||(i=Math.min(.3,i+r),n=En(e,t,$n(i/.3)))},slot(r){let a=r-n,o=Math.min(2,Math.abs(a));return{x:a*.67,y:-o*.032,z:-o*.44,yaw:-Dt(a,-1,1)*.15,roll:-Dt(a,-1,1)*.105,scale:1-o*.125}}}}function wS(n,e,t,i,s,r,a){let{t:o,flight:l,after:c}=s,h=t.x-e.x,f=t.y-e.y,u=Math.atan2(f,h);if(n.save(),!a&&o<hn&&(i.cue==="magic"||i.cue==="phase")&&(n.save(),n.translate(e.x,e.y),n.globalAlpha=.18+s.brace*.54,n.strokeStyle=i.cue==="phase"?pn:i.tint,n.lineWidth=r*.022,i.cue==="phase"?(n.rotate(-.09),n.strokeRect(-r*.67,-r,r*1.32,r*2)):(n.beginPath(),n.ellipse(0,i.type==="reflect"?0:r*.88,r*.63,r*.17,0,0,Qn),n.stroke()),n.restore()),o<=hn&&!a&&["magic","phase","ranged"].includes(i.cue)&&l>0){let d=i.cue==="ranged"?Math.max(0,l-.28):0,m=e.x+h*l,v=e.y+f*l,g=e.x+h*d,p=e.y+f*d,b=n.createLinearGradient(g,p,m,v);b.addColorStop(0,i.tint+"18"),b.addColorStop(.72,i.tint),b.addColorStop(1,"#fff"),n.strokeStyle=b,n.lineWidth=r*(i.cue==="ranged"?.045:.1),n.beginPath(),n.moveTo(g,p),n.lineTo(m,v),n.stroke()}if(o>=hn&&c<1&&i.type!=="dodge"&&!(i.cue==="status"&&i.statusEffects?.length)){let d=i.quiet&&!(i.type==="assist"&&i.ward)?e:t;n.translate(d.x,d.y),n.scale(r,r),n.globalAlpha=(1-c)*(a?.42:.94),n.strokeStyle=i.tint,n.fillStyle=i.tint,n.lineWidth=.033;let m=.21+.95*c;if(n.beginPath(),i.advantage>1&&!i.quiet)for(let v of[m,m*.78])n.moveTo(v,0),n.lineTo(0,v),n.lineTo(-v,0),n.lineTo(0,-v),n.closePath();else n.ellipse(0,0,m,i.actorClass==="shielder"&&!i.quiet?m*.36:m,0,0,Qn);if(n.stroke(),!a&&!i.quiet&&i.cue==="melee"&&i.actorClass==="saber"){n.save(),n.rotate(u-.54);for(let v=0;v<(i.critical?2:1);v++)n.rotate(v*1.4),n.beginPath(),n.moveTo(-.94,.2),n.quadraticCurveTo(-.18,-.6,.98,-.14),n.quadraticCurveTo(-.12,-.39,-.94,.2),n.fillStyle=v?i.tint:"#fff",n.fill();n.restore()}if(!a&&(!i.quiet||i.cue==="heal")){let v=i.ko||i.shieldBroken,g=v?16:10;for(let p=0;p<g;p++){let b=i.cue==="heal"?-Math.PI/2+Math.sin(p*4)*.48:v||i.cue==="dot"?p*2.4:u+Math.sin(p*4)*.48,M=.16+c*(.64+p%5*.22);n.save(),n.rotate(b),n.translate(M,0),n.fillStyle=p%3?i.tint:"#fff",n.beginPath(),n.moveTo(-.13,0),n.lineTo(.09,-.02),n.lineTo(.14,v?.062:.016),n.fill(),n.restore()}}}n.restore()}function TS(n,e,t,i,s,r,a,o){let l=t+i*.36,c=i*(a?.72:.64)*(o?.85:1);n.save(),n.translate(e,t);let h=n.createRadialGradient(0,0,0,0,0,c*2.6);h.addColorStop(0,"#17122bc7"),h.addColorStop(.55,"#17122ba6"),h.addColorStop(1,"#17122b00"),n.save(),n.translate(0,-l*.52),n.scale(1,l/(c*2.6)),n.globalAlpha=r.exposure*(.5+.5*r.strength),n.fillStyle=h,n.fillRect(-c*2.6,-c*2.6,c*5.2,c*5.2),n.restore();let f=l*r.head,u=l*r.tail;if(n.globalAlpha=r.exposure,n.strokeStyle="#fff4a4",n.lineWidth=Math.max(1,i*.009),n.beginPath(),n.moveTo(0,-u),n.lineTo(0,-l*r.pilot),n.stroke(),f>u&&r.strength>.001){let d=c*r.spread,m=n.createLinearGradient(-d,0,d,0),v=[[0,"#6d38ff00"],[.045,"#8a5cff38"],[.15,"#ffb80068"],[.37,"#ffcf7359"],[.48,"#ffebadcc"],[.52,"#fffdf0dc"],[.64,"#ffde9577"],[.84,"#fbb54044"],[.95,"#6d38ff2e"],[1,"#6d38ff00"]];for(let[g,p]of v)m.addColorStop(g,p);n.save(),n.beginPath(),n.moveTo(-d,-u),n.lineTo(-d,-Math.max(u,f*.84)),n.quadraticCurveTo(-d*.92,-f*.94,0,-f),n.quadraticCurveTo(d*.92,-f*.94,d,-Math.max(u,f*.84)),n.lineTo(d,-u),n.closePath(),n.clip(),n.globalAlpha=r.strength,n.fillStyle=m,n.fillRect(-d,-f,d*2,f-u),n.strokeStyle="#fff6cbb3",n.lineWidth=Math.max(1,i*.025);for(let g of[0,Math.PI]){n.beginPath();for(let p=0;p<=32;p++){let b=u+(f-u)*p/32,M=d*.92*Math.sin(b/l*9-s*14+g);p===0?n.moveTo(M,-b):n.lineTo(M,-b)}n.stroke()}n.strokeStyle="#fff4b5",n.lineWidth=i*.012;for(let g=0;g<9;g++){let p=(g/9+s*2.9)%1,b=d*Math.sin(g*2.4+p*3);n.beginPath(),n.moveTo(b,-f*p),n.lineTo(b+d*.035,-f*p+i*.32),n.stroke()}n.restore()}if(r.aftershock>.001){n.globalAlpha=r.aftershock,n.strokeStyle="#fff4bc",n.lineWidth=Math.max(1,i*.022);for(let d of[-1,1]){n.beginPath(),n.moveTo(d*c*.46,0);for(let m=1;m<=14;m++){let v=r.second*m/14;n.lineTo(d*c*(.46+1.06*Math.pow(v,.73)),-l*v)}n.stroke()}}n.strokeStyle="#ffdc6a",n.lineWidth=Math.max(1,i*.01),n.globalAlpha=r.exposure;for(let d of[.77,1,1.38])n.beginPath(),n.ellipse(0,0,d*c*r.charge,d*c*.205*r.charge,0,0,Math.PI*2),n.stroke();for(let d of a?[.285,.423,.62]:[.285,.423]){let m=Dt((s-d)/(d===.62?.2:.3),0,1);if(m<=0||m>=1)continue;n.globalAlpha=Math.sin(m*Math.PI),n.strokeStyle=d===.423?Vt:"#fff4b3";let v=c*(.46+.75*Math.sin(m*1.9));n.beginPath(),n.ellipse(0,-l*m*m,v,v*.19,0,0,Math.PI*2),n.stroke()}n.restore()}function Ap(n,e){let t=n.getContext("2d"),i="",s=null,r=0,a=0,o=0,l=0,c=0,h=[],f=[],u=[],d=0,m=null,v=new Set,g=!1,p=0,b=-1,M=[],_=new Map,E=null,S=null,w=[],A=[],y=new Map,x=new Map,P,F=[],k=[],z,Z,ee=0,he=0,H=new Path2D("M-.93 -1.3H.66L.87 -1.1V1.12L.62 1.47 -1.12 1.5 -1.31 1.29 -1.32 -.99 -1.08 -1.12Z"),ue=new Map,be=new Map,Ce=new Map,Be=Hf(),Oe=!1,L=0,J=0,me=0,ge=0,K=!1,ve=null,Ae=!1,ze=null,De=new Set,Se=new Map,R=B=>B?.phase==="foil"?.35*Math.sin(Qn*Dt((B.t-.95)/.7,0,1)):0,Ee=(B=!1)=>{if(!B&&Z){for(let se of Z.sheets)se?.dispose();Z=null}_.clear(),De.clear(),Se.clear(),P=null;for(let se of F)se.sheet.dispose();F=[],g=!1;for(let se of f)se?.dispose();f=[],h=[]};function xe(B,se){if(Z?.mode!==B||Z.key!==se)return!1;let D=Z;return Z=null,Ee(),f=D.sheets,!0}function Re(B,se,D,U,G){if(U<=0)return;t.save(),t.translate(-B/2,-se/2),t.scale(B/640,se/896),t.save(),Qi(t,640,896,U);let ae=t.createLinearGradient(0,0,640,896);ae.addColorStop(0,D===3?"#b8b4cf":"#bde9fd"),ae.addColorStop(.51,D===3?"#fffdf7":"#fff3cb"),ae.addColorStop(1,D===3?"#c4d5d6":"#edccff"),t.globalAlpha=G?.65+.25*Math.sin(a*3):.34,t.strokeStyle=ae,t.lineWidth=G?4:2;let Ie=D===2||D===3;if(Ie?K0(t,D,ae):t.strokeRect(9,9,622,878),t.globalAlpha=1,t.save(),D===3?t.translate(402,804):D===2?(t.translate(301,837),t.scale(.8,.8),t.beginPath(),t.rect(0,0,47,22),t.clip()):D===0?t.translate(438,823):t.translate(465,838),wf(t,D===4,Ie?D===2?"#494949":"#ddd3c0":void 0),t.restore(),D===3)for(let pe=0;pe<48;pe++){let j=65+pe*173%510,Ge=100+pe*233%690,Le=.5+.5*Math.cos(pe*2.7+a*1.4);t.globalAlpha=.78*Le**4,hi(t,j,Ge,1.2+2.8*Le,pe%3?"#ddd3c0":"#c6bccf")}if(G)for(let[pe,j]of[[29,35],[611,35],[29,861],[611,861]])t.globalAlpha=.6+.31*Math.sin(a*3+j+pe),hi(t,pe,j,13,ae);t.restore(),Ie||Xo(t,640,896,U),t.restore()}function oe(B,se,D,U,G,ae=0,Ie=null,pe=null,j=1,Ge=0,Le=0,Ze){if(t.save(),t.translate(se,D),t.rotate(ae),t.shadowColor=i==="arena"&&Ae?"transparent":"#02070fbb",t.shadowBlur=Math.abs(U)*.07,t.shadowOffsetY=G*.035,B.drawPaper&&Ie?(t.fillStyle="#15171a",t.fillRect(-U/2,-G/2,U,G),t.shadowColor="transparent",t.translate(-U/2,-G/2),t.scale(U/640,G/896),B.drawPaper(t,Ge,Le,a,j,Ze)):t.drawImage(B.canvas,-U/2,-G/2,U,G),pe&&!pe.mystery){t.shadowColor="transparent";let tt=jt(pe);Nd(t,U,G,tt,0,0,a,pe.isFoil?j:0),pe.isFoil&&Re(U,G,tt,j,pe.foilRevealMode==="direct")}t.restore()}function Qe(B,se,D,U,G,ae,Ie){let pe=Math.round(st*B.height);t.save(),t.translate(se,D+Ie.exit*G*1.25),t.rotate(ae-Ie.exit*.27),t.drawImage(B,0,pe,B.width,B.height-pe,-U/2,(st-.5)*G,U,(1-st)*G),t.restore(),t.save(),t.translate(se+Ie.direction*Ie.exit*U*.64,D-Ie.exit*U*.94),t.rotate(ae+Ie.direction*Ie.exit*.45);let j=ll*3,Ge=st*G,Le=U/j;t.fillStyle=pn;for(let Ze=0;Ze<j;Ze++){let tt=(Ze+.5)/j,gt=vf(tt,Ie),qe=(Ze/j-.5)*U,pt=-G/2-gt*U*.14,We=Ge*Math.cos(xf(gt,.72));t.drawImage(B,Ze*B.width/j,0,B.width/j,pe,qe,pt,Le,We),gt>0&&t.fillRect(qe,pt+We,Le,gt*Ge*.12)}t.restore()}function ce(B,se,D){t.beginPath(),B.forEach(([U,G],ae)=>ae?t.lineTo(U,G):t.moveTo(U,G)),t.closePath(),t.fillStyle=se,t.fill(),D&&(t.strokeStyle=D,t.lineWidth=1.5,t.stroke())}function I(B,se){ce([[B*.08,se*.74],[B*.88,se*.69],[B*.98,se*.87],[B*.16,se*.94]],ts,cn),ce([[B*.16,se*.94],[B*.98,se*.87],[B*.98,se*.89],[B*.16,se*.96]],Mn),ce([[B*.18,se*.9],[B*.71,se*.86],[B*.7,se*.865],[B*.18,se*.906]],Vt)}function T(B,se,D,U,G,ae=0){for(let Ie=0;Ie<2;Ie++){let pe=D*(1-Ie*.1),j=U,Ge=se-Ie*j*.68,Le=[[B-pe/2,Ge],[B+pe*.37,Ge+j*.14],[B+pe/2,Ge-j*.56],[B-pe*.38,Ge-j*.67]];if(ce(Le,"#3a3058"),Ie===1&&ae>0){t.save(),t.globalAlpha=ae*.19;let Ze=t.createLinearGradient(B,Ge-j*.67,B,Ge+j*.14);Ze.addColorStop(0,"transparent"),Ze.addColorStop(.82,G),ce(Le,Ze),t.restore()}ce([[B-pe/2,Ge],[B+pe*.37,Ge+j*.14],[B+pe*.37,Ge+j*.64],[B-pe/2,Ge+j*.48]],ts),ce([[B+pe*.37,Ge+j*.14],[B+pe/2,Ge-j*.56],[B+pe/2,Ge-j*.05],[B+pe*.37,Ge+j*.64]],Mn)}}function q(B,se,D){t.save(),t.translate(B,se),t.scale(D,D),t.rotate(-Ot.roll),t.scale(Math.cos(Ot.yaw)*Ot.widthScale,1);let U=t.createLinearGradient(-1,-1,1,1.3);for(let[G,ae]of[[0,mi],[.31,"#8c84a3"],[.53,"#eeeaf6"],[.81,"#817796"],[1,pn]])U.addColorStop(G,ae);t.fillStyle=ts,t.fill(H),P=new Path2D,P.addPath(H,t.getTransform()),ce([[-.93,-1.3],[.66,-1.3],[.87,-1.1],[.87,1.12],[.66,1.32],[-.9,1.32],[-1.08,1.13],[-1.08,-1.1]],U),t.fillStyle=Mn,t.fillRect(-.91,-1.1,1.58,2.2),t.fillStyle=pn,t.save(),t.translate(-.62,.6),t.rotate(-Math.PI/2),t.font="900 .26px Arial",t.fillText("PRISM",0,0),t.restore();for(let G of[-.93,.72])for(let ae of[-1.16,1.16])t.fillStyle=ts,t.beginPath(),t.arc(G,ae,.044,0,Qn),t.fill();for(let G=0;G<3;G++)t.fillStyle=G===2?Vt:cn,t.fillRect(.02+G*.15,.78,.07,.2);t.restore()}function ie(B,se,D,U,G,ae,Ie){t.save(),t.translate(B,se),t.rotate(G),t.globalAlpha=ae;let pe=1-ae;for(let j of[-1,1])for(let Ge of[-1,1]){let Le=j*D,Ze=Ge*U;t.strokeStyle=j===Ge?Vt:cn,t.lineWidth=Math.max(1.5,D*(Ie?.023:.014)),t.beginPath(),t.moveTo(Le*(.47+.08*pe),Ze*(.46+.06*pe)),t.lineTo(Le*(Ie?.72:.61),Ze*.59),t.stroke()}t.restore()}function we(B,se,D){let U=[];if(B){let G=Da(u,i==="binder"?Math.floor(u.length/2):0);for(let{index:ae}of k){let Ie=h[ae];!Ie||!f[ae]||(U.push({card:u[ae],sheet:f[ae],box:Ie,track:G[ae],mounted:i==="binder"&&Ra(ae,u.length).mounted}),f[ae]=null)}}Ee(),F=U,g=B&&Da(se,D)}function ne(B,se){if(F.length)for(let D of F){if(!!D.mounted!==se)continue;let U=Vf(r,D.track),[G,ae,Ie,pe,,j]=D.box;oe(D.sheet,G+U.x*B,ae-U.y*B,Ie,pe,j-U.roll,D.card)}}function et(B,se=0,D){xe("binder",D)||(we(i==="binder"&&se!==p,B,Math.floor(B.length/2)),f=B.map(U=>U?e.sheet("front",U,e.tableWidth):null)),z=D,p=se,b=-1,r=0,i="binder",u=B,k=B.map((U,G)=>({index:G,z:Ra(G,B.length).z})),k.push({index:-2,z:Ot.z}),k.sort((U,G)=>U.z-G.z)}function He(B,se,D=0,U){xe("carousel",U)||(we(i==="carousel"&&D!==0,B,0),f=B.map(G=>e.sheet(jt(G)===1||jt(G)===0&&G.isFoil?"inspect-front":"front",G,e.tableWidth))),z=U,i="carousel",r=0,u=B,Be.open(se,0)}function at(B,se=[]){Ee();let D=Number(B)||1;i="pack",r=0,ee=he=0,f=[D,...se].map(U=>e.sheet("pack",{seriesId:U},1024))}let st=1-qn,Te=-.04;function ke(B,se,D=0){let U=Math.min(se*.77,B*(f.length>1?.79:.97))*(1+D*.14);return{pw:U*2/3,ph:U}}function rt(B,se){if(i!=="pack")return null;let{pw:D,ph:U}=ke(B,se,he),G=Te+ee,ae=(Ie,pe)=>[B/2+Ie*Math.cos(G)-pe*Math.sin(G),se/2+Ie*Math.sin(G)+pe*Math.cos(G)];return mf(ae(-D/2,(st-.5)*U),ae(D/2,(st-.5)*U),ae(0,-U/2),ae(0,U/2))}function ft(B,se){Ee(),i!=="shop"&&(ue.clear(),ue.set(B,1)),i="shop",d=B,u=se,f=se.map(({id:D})=>e.sheet("pack",{seriesId:D},768))}let Ye=null;function yt(B){let se=h[u.findIndex(U=>U.id===B)];if(Ye=null,!se||!["binder","carousel","reveal"].includes(i))return;let D=n.getBoundingClientRect();Ye=[D.left+se[0],D.top+se[1],se[2]]}function lt(B,se=1,D=!1){let U=i==="inspect"&&u[0]?.id===B.id,G=U&&B.isFoil&&!u[0]?.isFoil&&se===0;if((i==="binder"||i==="carousel")&&(Z={mode:i,sheets:f,key:z},f=[]),Ee(!0),S=Ye,Ye=null,S){let ae=n.getBoundingClientRect();S[0]-=ae.left,S[1]-=ae.top}i="inspect",Oe=D,u=[B],w=[se],r=0,f=[e.sheet("inspect-front",B,e.detailWidth),e.sheet("back",B,Math.min(e.detailWidth,2048))],U?G&&(l=0,o=c=Math.round(o/Qn)*Qn):o=c=0}function Rt(B,se,D=[],U=!1){let G=i==="reveal"&&u.length===B.length&&u.every((ae,Ie)=>ae.id===B[Ie]?.id);Ee(),i="reveal",u=B,G||(r=0,A=[]);for(let ae of se)De.add(ae);K=U,U&&Be.open(se.at(-1)??0,0),w=D.slice(),f=[...B.map(ae=>e.sheet(ae.isFoil||ae.didLimitBreak?"inspect-front":"front",ae.didLimitBreak?{...ae,revealInk:!0}:ae,e.tableWidth)),...B.map(ae=>e.sheet("back",ae,e.tableWidth))]}function W(B,se={}){if(Ee(),i="arena",Ae=!!se.preview,ze=se.relayFormation,r=0,u=B,v=new Set,x.clear(),m=null,M=Ml(B,se),_=Df(M,Ae),ve=se.compact?{pair:["player","enemy"].map(D=>B.find(U=>U.side===D)?.key)}:null,y.clear(),!se.preview)for(let D of kf(B,se.mode))Ke(D);E=Ia(M.find(D=>D.f.side==="player"),M.find(D=>D.f.side==="enemy")),f=M.map(({f:D})=>e.sheet(D.mystery?"hidden":"front",D,e.tableWidth))}function Xe(B){x.set(B.actor,{hp:B.actorHp,shield:B.actorShield}),x.set(B.target,{hp:B.hp,shield:B.shield}),B.ko&&v.add(B.target)}function le(B){ve&&!ze&&B.some(se=>!ve.pair.includes(se))&&(ve.pair=B,ve.seats=null),E=Ia(...B.map(se=>M.find(D=>D.f.key===se)))}function ye(B,se){m={event:B,clock:se};let D=M.find(({f:G})=>G.key===B.actor),U=M.find(({f:G})=>G.key===B.target);if(B.ko){let G=M.length+M.indexOf(U);m.back=f[G]??=e.sheet("back",U.f,e.tableWidth)}le(B.matchupPair),B.shieldBefore!==void 0&&x.set(B.target,{...x.get(B.target),shield:B.shieldBefore}),Ke(D?.f),Ke(U?.f)}function Ke(B){B?.isFoil&&!B.mystery&&!y.has(B.key)&&y.set(B.key,r)}function $e(B,se,D,U,G=null,ae=0){let Ie=n.width/(s?.width??B),pe=B,j=se;t.setTransform(Ie,0,0,Ie,0,0),t.imageSmoothingQuality="high",t.clearRect(0,0,n.width/Ie,n.height/Ie),s&&t.translate(s.left,s.top),r+=D,a=U?0:r;let Ge=U?1:1-Math.exp(-D*12);if(L+=((U?0:me)-L)*Ge,J+=((U?0:ge)-J)*Ge,h=[],r>=wl||U){for(let Le of F)Le.sheet.dispose();F=[]}if((r>=Tl||U)&&(g=!1),i==="binder"){let Le=_l(u.length),Ze=Math.min(pe/Le.width,j/Le.height),tt=j/2-Lr.y*Ze;T(pe/2,tt,Lr.width*Ze,.32*Ze),t.save(),t.translate(pe/2+Ot.x*Ze,tt-.22*Ze),t.scale(1.3*Ze,.12*Ze);let gt=t.createRadialGradient(0,0,0,0,0,1);gt.addColorStop(0,"#120e2099"),gt.addColorStop(1,"#120e2000"),t.fillStyle=gt,t.fillRect(-1,-1,2,2),t.restore(),ne(j,!1);let qe=Math.floor(u.length/2);for(let Lt of k)Lt.index!==-2&&(Lt.drop=g&&qs(r,g[Lt.index]),Lt.z=Ra(Lt.index,u.length).z+Hi.z*(Lt.drop?.distance||0));k.sort((Lt,Pt)=>Lt.z-Pt.z);let pt=g&&g[qe]?qs(r,g[qe]).recoil*-.19*Ze:0,We=pe/2+Ot.x*Ze+Hi.x*pt,St=j/2-Ot.y*Ze-Hi.y*pt;for(let{index:Lt,drop:Pt}of k){if(Lt===-2){q(We,St,Ze*Ot.scale),ne(j,!0);continue}let Nt=Ra(Lt,u.length);if(Pt&&!Pt.visible)continue;let an=Nt.scale*(!g&&b===Lt&&!Nt.mounted?1.075:1),fn=(Pt?.distance||0)*Ze+(Nt.mounted?pt:0),C=pe/2+(Nt.x+(Pt?.x||0))*Ze+Hi.x*fn,O=j/2-(Nt.y+(Pt?.y||0))*Ze-Hi.y*fn,Q=Nt.yaw+(Pt?.yaw||0),te=Pt?.pitch||0,X=an*Ze*1.55*Math.cos(Q),de=an*Ze*2.17*Math.cos(te),Me=-Nt.roll-(Pt?.roll||0);Pt?.flash>0&&ie(C,O,X,de,Me,Pt.flash,Nt.mounted),oe(f[Lt],C,O,X,de,Me,u[Lt],null,1,Q,te),h[Lt]=[C,O,X,de,void 0,Me]}}else if(i==="carousel"){ne(j,!1),Be.update(D,U);let Le=Math.min(pe/ei.width,j/ei.height);k=u.map((Ze,tt)=>{let gt=Be.slot(tt),qe=g&&qs(r,g[tt]);return{...gt,index:tt,drop:qe,z:gt.z+Hi.z*(qe?.distance||0)}}).sort((Ze,tt)=>Ze.z-tt.z);for(let Ze of k){let{index:tt,scale:gt,drop:qe}=Ze;if(qe&&!qe.visible)continue;let pt=(qe?.distance||0)*Le,We=pe/2+(Ze.x+(qe?.x||0))*Le+Hi.x*pt,St=j/2-(Ze.y+(qe?.y||0))*Le-Hi.y*pt,Lt=Ze.yaw+L+(qe?.yaw||0),Pt=J+(qe?.pitch||0),Nt=1.55*gt*Le*Math.cos(Lt),an=2.17*gt*Le*Math.cos(Pt);if(We+Nt/2<0||We-Nt/2>pe)continue;let fn=-Ze.roll+L*.1-(qe?.roll||0);qe?.flash>0&&ie(We,St,Nt,an,fn,qe.flash,tt===0),oe(f[tt],We,St,Nt,an,fn,u[tt],null,1,Lt,Pt),h[tt]=[We,St,Nt,an,void 0,fn]}}else if(i==="shop"){let Le=Math.min(pe/9.26,j/4.7),Ze=U?1:D/.24;f.forEach((tt,gt)=>{let qe=Sl(gt,d-1),pt=pe/2+qe.x*Le,We=j/2-qe.y*Le,{id:St,price:Lt}=u[gt],Pt=St===d,Nt=Er[St-1]??Vt,an=Dt((ue.get(St)??0)+(Pt?Ze:-Ze),0,1);ue.set(St,an),T(pt,We+1.48*Le,2.14*Le,.31*Le,Nt,an);let fn=pt-.62*Le,C=We+1.46*Le,O=fn+.13*Le,Q=C+.115*Le,te=.052*Le;t.save(),t.fillStyle=mi,t.fillRect(fn,C,Le,.23*Le),t.globalAlpha=an,t.fillStyle=Nt,t.fillRect(fn,C,Le,.23*Le),t.globalAlpha=1,t.strokeStyle=Mn,t.lineWidth=Math.max(.75,.013*Le),t.beginPath(),t.arc(O,Q,te,0,Qn),t.moveTo(O-te,Q),t.lineTo(O+te,Q),t.moveTo(O,Q-te),t.lineTo(O,Q+te),t.stroke(),t.fillStyle=Mn,t.textAlign="center",t.textBaseline="middle",t.font="900 "+Math.max(7,.145*Le)+"px Consolas",t.fillText("0"+St+" / "+Lt,fn+.6*Le,Q,.75*Le),t.restore();let X=(gt+1===d?2.84:2.55)*Le;oe(tt,pt,We,X*2/3,X,.085),h[gt]=[pt,We,X*2/3,X]})}else if(i==="inspect"){o+=(c-o)*(U?1:1-Math.exp(-D*13));let Le=o+L+R(Se.get(0)),Ze=l+J,tt=(Oe?Math.min(pe/ei.width,j/ei.height)*2.17:Math.min(j*.87,pe*1.25))*Math.cos(J),gt=tt*(1024/1434),qe=Math.cos(Le);t.save();let pt=S&&!U?$n(Dt(r/.32,0,1)):1;if(t.translate(S?S[0]+(pe*.5-S[0])*pt:pe*.5,S?S[1]+(j*.5-S[1])*pt:j*.5),S){let Pt=S[2]/gt+(1-S[2]/gt)*pt;t.scale(Pt,Pt)}let We=w[0]??1,St=!U&&We>0&&We<.32?Math.sin(We*59)*(.32-We)*.075:0;t.rotate(l*.035+L*.1+St),h[0]=[pe/2,j/2,gt,tt];let Lt=Math.max(3,gt*Math.abs(qe));if(qe>.01&&f[0].drawPaper)t.save(),t.translate(-Lt/2,-tt/2),t.scale(Lt/640,tt/896),f[0].drawPaper(t,Math.sin(Le),Ze,a,We,Se.get(0)),t.restore();else{let Pt=f[qe>=0?0:1];oe(Pt,0,0,Lt,tt)}qe<-.01&&(Nd(t,Lt,tt,u[0].mystery?0:jt(u[0]),Math.sin(Le),Ze*.4,a,u[0].isFoil?We:0),!u[0].mystery&&u[0].isFoil&&Re(Lt,tt,jt(u[0]),We,!1)),t.restore()}else if(i==="pack"){if(G?.exit===1)return;he=ae;let{pw:Le,ph:Ze}=ke(pe,j),tt=G?.exit??0;for(let gt=f.length-1;gt>=0;gt--){let qe=gt===0?0:gt===1?-1:1;if(gt!==0)oe(f[gt],pe/2+qe*Le*.32,j/2-Ze*.025+tt*Ze*1.25,Le,Ze,qe*.21+Te+tt*.27);else{let pt=Te+ee,We=ke(pe,j,ae);G&&G.start!==G.end?Qe(f[gt].canvas,pe/2,j/2,We.pw,We.ph,pt,G):oe(f[gt],pe/2,j/2,We.pw,We.ph,pt)}}}else if(i==="reveal"){let Le=pe/j<1.1,Ze=Le?3:5,tt=Math.min(pe/ei.width,j/ei.height),gt=Math.min(pe/(Ze+.6),j/(Le?3.6:1.98)),qe=gt*1.5,pt=U?1:$n(Dt(r/.56,0,1));K&&Be.update(D,U),k=u.map((We,St)=>({index:St,...K?Be.slot(St):{}})),K&&k.sort((We,St)=>We.z-St.z);for(let We of k){let St=We.index,Lt=u[St],Pt=Le&&St>2?1:0,Nt=Pt?u.length-3:Math.min(Ze,u.length),an=K?tt*1.55*We.scale:gt,fn=K?tt*2.17*We.scale:qe,C=K?0:(St%Ze-(Nt-1)/2)*gt*1.1,O=pe/2+(K?We.x*tt:C*pt),Q=j/2+(K?-We.y*tt:Le?(Pt-.5)*qe*1.1:0);if(O+an/2<0||O-an/2>pe)continue;let te=r-(A[St]??-1),X=U||te>=.3?1:$n(Dt(te/.3,0,1)),de=De.has(St),Me=de&&X>=.5,_e=de?Math.max(2,an*Math.abs(Math.cos(X*Math.PI))*Math.cos(R(Se.get(St)))):an,Ue=w[St]??1,ct=!U&&Ue>0&&Ue<.32?Math.sin(Ue*59)*(.32-Ue)*.072:0,it=Se.get(St),nt=(it?.pillar?.lift??0)*fn/2.17;it?.pillar&&TS(t,O,Q+fn*.55,an,it.t,it.pillar,Lt.isMaxBreakNow,it.compact),oe(f[Me?St:St+u.length],O,Q-nt,_e,fn,(K?-We.roll:Le?0:(St-2)*.032)+ct,Me?Lt:null,Me?null:Lt,Ue,R(it),0,it);let ht={x:pe/2+C,bottom:K?j/2+tt*1.085:Q+qe/2,width:K?tt*1.55:gt};h[St]=[O,Q-nt,an,fn,ht]}}else if(i==="arena"){be.clear();let Le=ve&&!Ae?matchMedia("(orientation: portrait)").matches:pe/j<.86;ve&&(!ve.seats||ve.portrait!==Le)&&(ve.portrait=Le,ve.seats=Bf(M,ve.pair,Le,!Ae));let Ze=ve?.seats||M,tt=ze?.seats(Ze)??Ze,gt=ve?Nf(tt.length,Le,!Ae):{width:9.3,height:5.32},qe=Math.min(pe/gt.width,j/gt.height),pt=m?.clock.frame,We=m?.event,St=pt?.t??1,Lt=Ef(pe,j,qe,s),Pt=tt.find(de=>de.f.key===We?.actor),Nt=tt.find(de=>de.f.key===We?.target),an=m?.clock.impacted&&!We.quiet&&We.type!=="dodge",fn={},C={},O=tt[0]?.grounded;if(t.save(),an&&!U){let de=Nt.x-Pt.x,Me=Nt.y-Pt.y,_e=Math.hypot(de,Me)||1,Ue=qe*pt.recoil*(We.heavy||We.ko?.085:.025);if(t.translate(de/_e*Ue,-Me/_e*Ue),pt.burst&&t.translate(qe*pt.burst.kickX,-qe*pt.burst.kickY),We.heavy||We.ko||We.type==="burst"){let ct=.035*(1-pt.recovery);t.translate(-pe*ct/2,-j*ct/2),t.scale(1+ct,1+ct)}}if(O){let de=4.9*O.widthScale*qe,Me=j/2-pl(O,-1.8)*qe,_e=j/2-pl(O,1.8)*qe,Ue=pe/2-de,ct=pe/2+de;ce([[Ue+de*.1,Me],[ct-de*.1,Me],[ct,_e],[Ue,_e]],ts,cn),ce([[Ue,_e],[ct,_e],[ct,_e+.18*qe],[Ue,_e+.18*qe]],Mn)}else ve||I(pe,j);if(Ae&&!ve)for(let de of tt){t.save();let Me=O?j/2-pl(O,de.z)*qe:j*(.81-.025*de.x/4);t.translate(pe/2+de.x*qe,Me),t.scale(qe*de.scale*1.12,qe*de.scale*.11);let _e=t.createRadialGradient(0,0,0,0,0,1);_e.addColorStop(0,"rgba(0,0,0,.25)"),_e.addColorStop(.55,"rgba(0,0,0,.11)"),_e.addColorStop(1,"transparent"),t.fillStyle=_e,t.fillRect(-1,-1,2,2),t.restore()}let Q=!Ae&&tt.length>2,te=Q&&t.getTransform(),X=O||ze?[...tt.entries()].sort((de,Me)=>de[1].z-Me[1].z):tt.entries();for(let[de,Me]of X){let{f:_e}=Me,Ue=We?Pf(Me,Pt,Nt,We,pt,U,Lt):Me,ct=Ae?Uf(r,de,U):0,it=pe/2+qe*Ue.x,nt=j/2-qe*(Ue.y+ct),ht=qe*Ue.scale*1.55*(Ue.width??1),vt=qe*Ue.scale*2.17,tn=We?.type==="burst"?(We.members||[]).indexOf(_e.key):-1,Gt=tn>=0&&m.clock.elapsed>=0&&St<1&&!U;if(Gt){let V=Math.sin(Math.PI*pt.motionTime),Fe=We.type==="burst"?tn-1:Me.x<0?-1:1;it+=(pe/2+Fe*qe*(Le?.83:1.55)-it)*V,nt+=(j/2-qe*.4-nt)*V,ht+=(qe*(Le?.8:1.32)-ht)*V,vt=ht*1.4}Me===Pt&&Object.assign(fn,{x:it,y:nt});let It=Me===Nt&&We?.ko&&pt.recovery>0;if(Q)if(It||!Gt&&v.has(_e.key))Ce.set(_e.key,{...Pa(Me,Me.roll,Me.scale,qe,pe,j),width:Me.scale*1.55*qe});else{let V=Math.abs(Math.cos(Ue.roll)),Fe=Math.abs(Math.sin(Ue.roll)),Ne=nt+(vt*V+ht*Fe)/2;Ce.set(_e.key,{x:(te.a*it+te.e)/Ie-(s?.left??0),y:(te.d*Ne+te.f)/Ie-(s?.top??0),width:(ht*V+vt*Fe)*te.a/Ie})}if(Me===Nt&&Object.assign(C,It?{x:pe/2+Me.x*qe,y:j/2-Me.y*qe}:{x:it,y:nt}),!Gt&&v.has(_e.key))continue;if(We?.casts?.some(V=>V.actor===_e.key)&&pt.castExit<1&&be.set(_e.key,Pa(Me,Me.roll,Me.scale,qe,pe,j)),t.save(),It){let V=Math.cos(Ue.yaw),Fe=Math.cos(Ue.pitch),Ne=V*Fe<0;t.translate(it,nt),t.transform(V,-Math.sin(Ue.pitch)*Math.sin(Ue.yaw),0,Fe,0,0),t.rotate(-Ue.roll),Ne&&t.scale(-1,1),oe(Ne?m.back:f[de],0,0,ht,vt,0,Ne?null:_e,Ne?_e:null),t.restore();continue}oe(f[de],it,nt,ht,vt,-Ue.roll,_e);let mt=x.get(_e.key),un=m?.clock.impacted&&Me===Nt,Tt=un?We.shield:m?.clock.impacted&&Me===Pt?We.actorShield:mt?.shield,Y=un?We.hp:mt?.hp;if(t.save(),t.translate(it,nt),t.rotate(-Ue.roll),Tt>0){t.strokeStyle=pn,t.lineWidth=Math.max(1,qe*.019);let V=ht*.1;t.beginPath(),t.moveTo(-ht/2+V,-vt/2),t.lineTo(ht/2,-vt/2),t.lineTo(ht/2,vt/2-V),t.lineTo(ht/2-V,vt/2),t.lineTo(-ht/2,vt/2),t.lineTo(-ht/2,-vt/2+V),t.closePath(),t.stroke()}an&&Me===Nt&&(t.fillStyle="#fff",t.globalAlpha=We.ko?(U?.07:.3)*Math.max(0,1-pt.after*12)**2:(U?.09:.52)*(1-pt.after)**4,t.fillRect(-ht/2,-vt/2,ht,vt)),Y>0&&Y<_e.hp*.32&&(t.globalAlpha=.4+(un?.6*(1-pt.after)**3:0),t.strokeStyle="#ff989e",t.lineWidth=Math.max(1,qe*.022),t.beginPath(),t.moveTo(ht*.47,-vt*.45),t.lineTo(ht*.27,-vt*.31),t.lineTo(ht*.3,-vt*.23),t.lineTo(ht*.13,-vt*.1),t.stroke()),t.restore();let $=r-(y.get(_e.key)??-1),fe=!U&&pt?.castSweep>0&&pt.castSweep<1&&We.casts.some(V=>V.actor===_e.key);(fe||Gt||!U&&$<.46)&&(t.save(),t.translate(it,nt),t.rotate(-Ue.roll),t.translate(-ht/2,-vt/2),t.beginPath(),t.rect(0,0,ht,vt),t.clip(),t.globalAlpha*=fe?.7:.43,Xo(t,ht,vt,fe?pt.castSweep:Gt?St:$/.46),t.restore());let re=_.get(_e.key);if(m?.clock.impacted&&pt.after<1&&We.statusEffects?.length){t.save(),t.translate(it,nt),t.rotate(-Ue.roll);for(let V of We.statusEffects)V.target===_e.key&&Gv(t,V.kind,pt.after,U,ht,vt);t.restore()}re&&Dv(t,re,it,nt+vt/2+qe*Lf,qe),t.restore()}if(!ve){let de=j/2-(O?1.83:tt.length>6?_p:0)*qe,Me=E.top,_e=qe*(O?.8:tt.length>6?.67:1);t.textAlign="center",t.fillStyle=Mn,t.fillRect(pe/2-_e*.8,de-_e*.38,_e*1.6,_e*.7),t.fillStyle=cn,t.fillRect(pe/2-_e*.8,de-_e*.38,_e*1.6,_e*.035),t.fillStyle=E.active?Vt:mi,t.font="italic 900 "+_e*(Me==="VS"?.55:.28)+"px Arial,sans-serif",t.fillText(Me,pe/2,de+.02*_e,_e*1.5),t.fillStyle=Vt,t.font="700 "+Math.max(9,_e*.15)+"px Arial,sans-serif",t.fillText(E.bottom,pe/2,de+_e*.22,_e*1.5)}m&&(m.clock.elapsed>=0&&wS(t,fn,C,We,pt,qe,U),pt.burst?.opacity>0&&Xv(t,pe/2+qe*(Pt.x+Nt.x)/2,j/2-qe*(Pt.y+Nt.y)/2,qe*pt.burst.width,pt.burst.opacity),St>=1&&(Xe(We),m=null)),t.restore()}}return{clear(){Ee(),i="",u=[],t.setTransform(1,0,0,1,0,0),t.clearRect(0,0,n.width,n.height)},showBinder:et,cardFoot:B=>be.get(B),healthAnchor:B=>ze?.coversHealth(B)?null:Ce.get(B),plinthPosition(B,se){let D=_l(u.length),U=Math.min(B/D.width,se/D.height);return[B/2+1.45*U,se/2-(Lr.y+.12)*U]},showCarousel:He,selectCarousel:B=>Be.select(B),dragCarousel:B=>Be.drag(B),setTilt(B,se){me=B,ge=se},captureInspectionOrigin:yt,showInspect:lt,showPack:at,packSeal:rt,showShop:ft,revealPack:Rt,showArena:W,attack:ye,applySnapshot:Xe,showMatchup:le,draw:$e,turnSlot(B,se){A[B]=se?r-.31:r,De.add(B),K&&Be.select(B)},location(B){let se=h[B];if(!se)return null;let[D,U,G,ae,Ie]=se;return{x:D,y:U,width:G,statAnchor:Ie??{x:D,bottom:U+ae/2,width:G}}},revealFrame(B,se){w[B]=se?.sweep??1,se?Se.set(B,se):Se.delete(B)},setFoilSweep(B,se){w[B]=se},flip(){return c=Math.round(c/Math.PI)*Math.PI+Math.PI,Math.cos(c)<0},drag(B,se){if(i==="pack"){ee=Dt(ee+B*.0012+se*7e-4,-.22,.22);return}c+=B*.014,l=Dt(l+se*.012,-1,1)},pick(B,se){let D=U=>U&&Math.abs(B-U[0])<U[2]/2&&Math.abs(se-U[1])<U[3]/2;if(i==="binder"){for(let U=k.length-1;U>=0;U--){let{index:G}=k[U];if(G===-2){if(!P)continue;let Ze=t.getTransform().a;t.save(),t.resetTransform();let tt=t.isPointInPath(P,B*Ze,se*Ze);if(t.restore(),tt)return-2;continue}let ae=h[G];if(!ae)continue;let Ie=ae[5],pe=B-ae[0],j=se-ae[1],Ge=pe*Math.cos(Ie)+j*Math.sin(Ie),Le=j*Math.cos(Ie)-pe*Math.sin(Ie);if(Math.abs(Ge)<=ae[2]/2&&Math.abs(Le)<=ae[3]/2)return G}return-1}if(i==="carousel"||i==="reveal"&&K){for(let U=k.length-1;U>=0;U--){let{index:G}=k[U];if(D(h[G]))return G}return-1}return h.findIndex(D)},hover(B,se){return b=this.pick(B,se),b},dispose:Ee,resize(B,se,D,U,G=null){s=G,n.width=Math.max(1,(G?.width??B)*D),n.height=Math.max(1,(G?.height??se)*D)}}}var Ti=(n,e,t)=>Math.max(0,Math.min(1,(n-e)/(t-e))),_s=n=>n*n*(3-2*n),Ua=-1.19;function Kv(n,e){let t=_s(Ti(n,.02,.29)),i=Ti(n,.285,.54),s=e?Ti(n,.62,.815):0,r=_s(Ti(n,.8,.95)),a=_s(Ti(n,.285,.38))*(1-r),o=i*i*(2.35-1.35*i),l=Math.sin(s*Math.PI);return{charge:t,head:o,second:s,aftershock:l,release:r,strength:a,pilot:_s(Ti(n,.22,.38)),tail:.96*r*r,spread:.57+.43*_s(Ti(n,.32,.54))+.23*l,exposure:_s(Ti(n,.035,.25))*(1-r),lift:-.065*t*(1-_s(Ti(n,.285,.37)))+(.34*_s(Ti(n,.3,.49))+.11*l)*(1-_s(Ti(n,.69,.95)))}}var AS=`varying vec2 inkUV;
void main(){inkUV=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,ES=`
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
}`,CS=`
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
}`,RS=`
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
  vec3 dark=mix(vec3(.031,.018,.062),vec3(.17,.115,.038),halo*.55);
  float alpha=smoke+light*(1.-smoke);
  vec3 col=mix(dark*smoke,vec3(1.,.86,.38),light);
  gl_FragColor=vec4(col/max(alpha,.001),alpha);
}`,PS=`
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
}`;function Zv(n,e){let t=Object.fromEntries(["clock","charge","head","tail","pilot","second","exposure","strength","spread","release","overdrive"].map(h=>[h,{value:0}]));function i(h,f=AS){return new Ft({vertexShader:f,fragmentShader:h,uniforms:t,transparent:!0,depthWrite:!1})}let s=n(new Qt(1,1),i(RS)),r=n(new ds(1,1,1,40,22,!0),i(CS,ES)),a=n(new Qt(1,1),i(PS));a.position.set(0,Ua,.12);let o=Array.from({length:e?3:2},(h,f)=>{let u=n(new Ao(1,.024,6,72),new Zt({color:f===1?16762880:16770967,transparent:!0,depthWrite:!1}));return u.rotation.x=1.32,u});function l(h,f,u,d){t.clock.value=h;for(let p of["charge","head","tail","pilot","second","exposure","strength","spread","release"])t[p].value=f[p];t.overdrive.value=f.aftershock;let m=(e?1.13:1)*(d?.85:1);r.position.set(0,Ua,-.61),r.scale.set(m,u,.38),r.visible=f.head>.001&&f.strength>.001;let v=.68;s.position.set(0,Ua+(u-v)/2,-.99),s.scale.set(m*(d?3.35:5.7),u+v,1),s.visible=f.exposure>.001;let g=m*(2.85*f.charge+.52*f.strength+.28*f.aftershock);a.scale.set(g,g*.235,1),o.forEach((p,b)=>{let M=[.285,.423,.62][b],_=Ti(h,M,M+(b===2?.2:.3));if(p.visible=_>0&&_<1,!p.visible)return;let E=m*(.46+.75*Math.sin(_*1.9));p.position.set(0,Ua+u*_*_,-.45),p.scale.set(E,E*.73,E),p.material.opacity=Math.min(1,_*8,(1-_)*5)*.86})}function c(){for(let h of[s,r,a,...o])h.visible=!1}return{draw:l,hide:c}}var Jv=`varying vec2 vUv;
void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,IS=`varying vec2 vUv;uniform sampler2D plate;uniform float opacity;
void main(){vec4 ink=texture2D(plate,vUv);
  float rim=step(.48,max(abs(vUv.x-.5),abs(vUv.y-.5)));
  float luma=dot(ink.rgb,vec3(.21,.72,.07));
  gl_FragColor=vec4(mix(vec3(.30,.16,.019),vec3(1.,.91,.59),max(luma,rim)),opacity*(.35+.65*max(ink.a,rim)));
}`,Al=n=>Math.min(1,Math.max(0,n)),jv=[16730298,12827903,16767849,11497983,16514303],LS=[Vt,16774607,16768666,16777202,12888063],Gi=new vn;function Qv(n,e,t){let i=new Ht,s=[];function r(p,b,M){let _=M?new ar(p,b,M):new qt(p,b);return _.frustumCulled=!1,i.add(_),s.push(()=>{M&&_.dispose(),p.dispose(),b.dispose()}),_}let a=e==="foil",o=a?32:t?48:26,l=a?jv:LS,c=r(a?new bo(1):new ho(1,2,3),new Ln({metalness:a?.78:.24,roughness:.21,emissive:a?4469317:6837777,transparent:!0,depthWrite:!1}),o);for(let p=0;p<o;p++)c.setColorAt(p,new ot(l[p%l.length]).multiplyScalar(1.45));let h=r(new So(.955,1,a?44:4),new Zt({color:a?16568575:16767570,transparent:!0,depthWrite:!1,side:Pn})),f,u,d;if(a){let p=new sa([new N(-.5,-.46,0),new N(-.22,-.08,.14),new N(.24,.14,.03),new N(.59,.53,-.04)]);d=r(new Eo(p,14,.014,3,!1),new Zt({transparent:!0,depthWrite:!1}),6);for(let b=0;b<6;b++)d.setColorAt(b,new ot(jv[b%5]).multiplyScalar(1.8))}else{f=Zv(r,t);let p=n.userData.surface;u=r(new Qt(1.55,2.17),new Ft({vertexShader:Jv,fragmentShader:IS,uniforms:{plate:p.face||p.subject,opacity:{value:0}},transparent:!0,depthWrite:!1}))}let m=t&&!a?r(new Qt(3.65,3.65),new Ft({vertexShader:Jv,uniforms:{burst:{value:0}},transparent:!0,depthWrite:!1,fragmentShader:`varying vec2 vUv;uniform float burst;
    void main(){
      vec2 p=vUv-.5;float a=atan(p.y,p.x),r=length(p);
      float outer=exp(-abs(r-.27-.20*burst)*35.)*pow(abs(cos(8.*a)),24.);
      float inner=exp(-abs(r-.20-.16*burst)*42.)*pow(abs(sin(6.*a)),24.);
      vec3 gold=mix(vec3(1.,.73,.14),vec3(1.,.97,.79),inner);
      gl_FragColor=vec4(mix(gold,vec3(.76,.64,1.),outer*.12)*1.45,
        (outer+inner)*sin(3.14159*burst));
    }`})):null;m&&(m.position.z=.25);function v(p,b,M,_){m&&(m.material.uniforms.burst.value=Al((p-.57)/.38));let E=Al(a?(p-.18)/.81:(p-.31)/.64);c.visible=E>0&&E<1,c.material.opacity=Math.min(1,E*12,(1-E)*5);for(let w=0;c.visible&&w<o;w++){let A=w*2.39996,y=w*37%101/101,x=w%2?1:-1;if(a)Gi.position.set(Math.cos(A)*(.43+E*(.62+y))+.48*E,Math.sin(A)*(.64+E*(.45+y))+.61*E,.14+E*(.24+.64*y));else{let F=(y+E*(1.46+.57*y))%1,k=(_?.8:1)*(.74+.38*y+.13*F);Gi.position.set(x*k+.045*Math.sin(A+E*10),Ua+F*M*b.head,-.16+.2*Math.cos(A))}let P=.035+y*.054;Gi.scale.set(P*(a?1:.52),P*(a?1.7:2.3+3.2*y),P*.58),Gi.rotation.set(a?A+E*4:0,A+E*6,a?A+E*2:0),Gi.updateMatrix(),c.setMatrixAt(w,Gi.matrix)}c.instanceMatrix.needsUpdate=c.visible;let S=Al((p-(a?.54:.28))/(a?.34:.36));if(h.visible=S>0&&S<1,h.position.set(a?.53:0,a?.62:0,.19),h.scale.setScalar((a?.47:1.55)*Math.sqrt(S)+.04),h.material.opacity=(1-S)*.92,a){d.visible=c.visible,d.material.opacity=.82*Math.sin(E*Math.PI);for(let w=0;w<6;w++){let A=w*1.047;Gi.position.set(Math.cos(A)*(.6+E*.56),Math.sin(A)*(.86+E*.63),.22),Gi.rotation.set(0,A*.5,-.27+A*.16),Gi.scale.setScalar(.18+.83*E),Gi.updateMatrix(),d.setMatrixAt(w,Gi.matrix)}d.instanceMatrix.needsUpdate=!0}else{f.draw(p,b,M,_);let w=Al((p-.04)/.15),A=Al((p-.19)/.13),y=w*(1-A*A);u.visible=y>.001,u.position.set(.69*y,.47*y,.19),u.rotation.z=-.14*y,u.material.uniforms.opacity.value=.8*y}}function g(p){h.visible=!1,u&&(u.visible=!1),f?.hide(),m&&(m.visible=!1),c.material.opacity=Math.min(c.material.opacity,p),d&&(d.material.opacity=Math.min(d.material.opacity,p))}return{root:i,draw:v,fade:g,dispose(){i.removeFromParent();for(let p of s)p();i.clear()}}}var Ep=n=>Math.max(0,Math.min(1,n)),Gf=(n,e,t)=>Ep((n-e)/(t-e)),DS=n=>n*n*(3-2*n),US=1.5,FS=1.2,e1=.3,Fa=n=>!!(n.didLimitBreak&&(n.drawnIsFoil||n.didFoilUpgrade)),Xf=n=>n.isNew??n.gain==="new";function kS(n){let e=[];return Xf(n)&&e.push(["new",.82]),Fa(n)?[...e,["foil",1.65]]:(n.didLimitBreak?e.push(["ascend",.95]):n.overflowDust>0&&e.push(["dust",.67]),(n.drawnIsFoil||n.didFoilUpgrade)&&(n.overflowDust>0&&e.push(["pause",.22]),e.push(["foil",1.65])),e)}function Cp(n,e){let t=n.statStages,i=e==="foil",s=i&&!n.didLimitBreak;return{fromAtk:s?t.afterBreakAtk:t.beforeAtk,fromHp:s?t.afterBreakHp:t.beforeHp,toAtk:i?t.finalAtk:t.afterBreakAtk,toHp:i?t.finalHp:t.afterBreakHp}}function t1(n,e,t){let i=n.card,s=i.isFoil&&!i.didFoilUpgrade&&!i.isNew,r=e==="foil",a=e==="ascend",o=r?Gf(t,.18,.72)**1.75:Number(s&&!n.hasFoil),l=DS(r?Gf(t,.54,1.2):a?Gf(t,.3,.74):1),{fromAtk:c,fromHp:h,toAtk:f,toHp:u}=Cp(i,e),d=c+(f-c)*l,m=h+(u-h)*l,v=a&&t<.5||r&&t<.57?i.prevBreakLevel:i.newBreakLevel;return{phase:e,t,sweep:o,level:v,pillar:a?Kv(t,i.isMaxBreakNow):null,showFoil:r?t>=.57:!!o,atk:Math.round(d),hp:Math.round(m),statRoll:(r||a)&&(f>c||u>h)?{atk:d,hp:m,progress:l}:null,ascend:a?Gf(t,.3,.94):0,compact:n.compact}}var Wf=class{constructor({flip:e,frame:t,phase:i,settle:s,done:r}){Object.assign(this,{flip:e,frame:t,phase:i,settle:s,done:r}),this.tracks=[]}get active(){return this.tracks.length>0}play(e,{compact:t=!1,manual:i=!1,reduced:s=!1,append:r=!1}={}){r||this.finish();let a=this.active,o=performance.now(),l=0,c=e.map(({card:u,index:d})=>{let m=kS(u),v=m.every(([g])=>g==="new");return{card:u,index:d,origin:o,sequence:m,compact:t,manual:i,ordinaryFlip:v,hasFoil:m.some(([g])=>g==="foil"),flipAt:t&&v?l++*.055:0,flipped:!1,current:null}}),h=0;for(let u of c)t&&!u.ordinaryFlip&&(u.flipAt=(l?(l-1)*.055+.3:0)+h++*.115),u.rate=t?.6:1,u.start=u.flipAt+(i||Xf(u.card)||Fa(u.card)?0:u.card.foilRevealMode==="reversal"&&!u.card.didLimitBreak?.32:.14)*u.rate;if(this.tracks.push(...c),s){this.finish();return}if(a){for(let u of c)this.advance(u,0);return}let f=u=>{for(let d of this.tracks)this.advance(d,(u-d.origin)/1e3);this.tracks.every(d=>d.finished)?this.finish(!1):this.raf=requestAnimationFrame(f)};f(o)}advance(e,t){if(e.finished||t<e.flipAt)return;if(e.flipped||(e.flipped=!0,this.flip(e)),!e.sequence.length){this.settle(e),e.finished=!0;return}let i=t-e.start;if(i<0){this.frame(e,{...t1(e,"waiting",0),atk:e.card.statStages.beforeAtk,hp:e.card.statStages.beforeHp,level:e.card.prevBreakLevel});return}for(let[s,r]of e.sequence){let a=s==="ascend"||s==="foil",o=e.rate*(a?US:1),l=s==="pause"?r:r*o,c=l+(a?FS+e1:0);if(i<c){let h=r*Ep(i/l);e.current!==s&&(e.current=s,this.phase(e,s,l/r));let f=t1(e,s,h);a&&(f.statOpacity=Ep((c-i)/e1)),this.frame(e,f);return}i-=c}this.settle(e),e.finished=!0}finish(e=!0){if(!this.active)return!1;cancelAnimationFrame(this.raf);for(let t of this.tracks)e&&this.flip(t,!0),t.finished||this.settle(t,e);return this.tracks=[],this.done(),!0}};var n1=n=>Math.min(1,Math.max(0,n)),NS=n=>1-(1-n1(n))**3,i1=["#fff6ab","#ffcd43","#b56d17","#fffbea"],s1=["#fff1ff","#c3bcff","#9957ec","#ff83cc"];function Ys(n,e,t){n.beginPath(),n.moveTo(t[0],t[1]);for(let i=2;i<t.length;i+=2)n.lineTo(t[i],t[i+1]);n.closePath(),n.fillStyle=e,n.fill()}function BS(n,e){let t=n.createLinearGradient(0,-.72,.56,.69);t.addColorStop(0,e[3]),t.addColorStop(.26,e[1]),t.addColorStop(.5,e[2]),t.addColorStop(.83,e[0]),t.addColorStop(1,e[2]),Ys(n,t,[0,-1,.83,-.12,0,1]);let i=n.createLinearGradient(0,-1,.83,-.12);i.addColorStop(0,e[2]),i.addColorStop(.54,e[0]),i.addColorStop(1,e[1]),Ys(n,i,[0,-1,.83,-.12,.24,.05]),Ys(n,e[3],[0,-1,.24,.05,0,-.12]),Ys(n,e[0],[0,-.12,.24,.05,0,1]),Ys(n,e[1],[.24,.05,.83,-.12,.44,.23]),Ys(n,e[3],[.24,.05,.83,-.12,.31,.065]),Ys(n,e[2],[0,1,.24,.05,.13,.53])}function OS(n,e,t,i,s){n.save(),n.globalAlpha=i;for(let r=0;r<s;r++){n.save(),n.rotate(r*2.39996);let a=e*(.32+t*(.78+r%5*.14)),o=e*(.12+r%4*.1),l=e*(r%3===0?.024:.008);Ys(n,(r%2?i1:s1)[r%4],[a,0,a+o,-l,a+o*1.24,0]),n.restore()}n.restore()}function r1(n,e){let t=e.compact,i=document.createElement("div");i.className="double-reveal"+(t?" batch":""),i.setAttribute("aria-hidden","true");let s=document.createElement("canvas");i.append(s),n.append(i);let r=n.getBoundingClientRect(),a=s.width=t?320:720,o=s.height=t?448:a,l=s.getContext("2d");function c(h,f){let u=n1((h-.42)/.85);if(i.hidden=!f||u===0||u===1,i.hidden)return;i.style.left=f.x+"px",i.style.top=f.y+"px",i.style.width=(t?f.width:Math.min(f.width*2.25,r.width*1.2))+"px",i.style.opacity=String(Math.sin(u*Math.PI)),l.clearRect(0,0,a,o),l.save(),l.translate(a*.5,o*.5);let d=Math.min(a,o)*.41,m=NS(u);OS(l,d,m,1-u,t?12:28);for(let v of[-1,1]){l.save(),l.scale(v,1),l.translate(d*(.32+.38*m),d*.05);for(let g=0;g<3;g++)l.save(),l.rotate(.34+m*.44+g*.26),l.translate(d*(.08+g*.085)*m,-d*(.04+g*.085)*m),l.scale(d*(.29-g*.049),d*(.87-g*.16)),BS(l,v<0?i1:s1),l.restore();l.restore()}l.restore()}return{paint:c,remove:()=>i.remove()}}var ti=n=>Math.min(1,Math.max(0,n)),Jt=(n,e)=>{let t=document.createElement("div");return t.className=n,e&&(t.textContent=e),t};function a1(n,e,t,i){let s=Jt("stat-counter"),r=Jt("stat-caption",e);i>t&&r.append(Jt("stat-gain","+"+(i-t)));let a=Jt("stat-wheels"),o=String(i).length,l=Array.from({length:o},(c,h)=>{let f=Jt("stat-digit"),u=Jt("stat-strip");return f.append(u),a.append(f),{place:10**(o-1-h),strip:u,current:null}});return s.append(r,a),n.append(s),c=>{for(let h of l){let{current:f,next:u,offset:d}=pf(c,h.place);h.current!==f&&(h.strip.textContent=(f||"\xA0")+`
`+u,h.current=f),h.strip.style.transform="translateY("+-d+"em)"}}}function o1(n){let e=new Map;function t(r){let a=e.get(r);a?.root?.remove(),a?.statAnchor?.remove(),a?.doubleEffect?.remove(),e.delete(r),e.size||n.classList.remove("is-lit")}function i(r,a){if(t(r.index),a==="pause")return;if(a==="new"){let P=Jt("new-reveal"+(r.compact?" batch":""));P.dataset.slot=r.index,P.setAttribute("aria-hidden","true");let F=Jt("new-seal"),k=Jt("new-impact");for(let z=0;z<10;z++){let Z=Jt("new-ray");Z.style.setProperty("--angle",z*36+9+"deg"),k.append(Z)}F.append(Jt("new-word","NEW"),Jt("new-caption","\u9996\u6B21\u6536\u5F55")),P.append(k,F),n.append(P),e.set(r.index,{root:P,seal:F,rays:k});return}let o=r.card,l=a==="foil",c=a==="dust",h=l&&Fa(o),f=h?r1(n,r):null,u=Jt("reveal-card-fx "+a+(r.compact?" batch":""));u.dataset.slot=r.index;let d=c?null:Jt("reveal-stat-anchor "+a+(r.compact?" batch":"")),m=Jt("reveal-slug"),v=Jt("reveal-title",l?o.didFoilUpgrade?"\u2726 FOIL UPGRADE":"\u2726 KIRA FOIL":c?"\u6EE1\u7834\u8F6C\u5316":"LIMIT BREAK"),g=Jt("reveal-subtitle",h?o.isMaxBreakNow?"\u95EA\u5361 \xD7 \u6EE1\u7834":"\u95EA\u5361 \xD7 \u7A81\u7834":l?o.didFoilUpgrade?"\u95EA\u5361\u5347\u683C":"\u9540\u5F69\u95EA\u5361":c?"+"+o.overflowDust+" \u8679\u5F69\u95EA\u7C89":"\u754C\u9650\u7A81\u7834");m.append(v,g);let p=Jt("kira-die","\u2726 \u95EA / KIRA"),b=Jt("reveal-stat-jump"),M=Jt("reveal-register"),_=[],E=Jt("max-break-seal","\u2605 MAX LIMIT BREAK // \u6EE1\u7834\u8FBE\u6210 \xD71.25 \u2605"),S,w;if(c)o.dustMultiplier>1&&m.append(Jt("dust-mult","\xD7"+o.dustMultiplier));else{b.append(Jt("jump-mult",h?"\u7A81\u7834 "+o.prevBreakLevel+" \u2192 "+o.newBreakLevel:l?"\xD71.1":"\u5F53\u524D\u500D\u7387 \xD7"+(1+.05*o.newBreakLevel).toFixed(2)));let{fromAtk:P,fromHp:F,toAtk:k,toHp:z}=Cp(o,a);if(k>P||z>F){b.classList.add("has-gains");let Z=Jt("stat-pair");S=a1(Z,"ATK",P,k),w=a1(Z,"HP",F,z),b.append(Z)}}if(a==="ascend"){M.append(Jt("break-counter",o.prevBreakLevel+" \u2192 "+o.newBreakLevel));for(let P=1;P<=5;P++){let F=Jt("break-gem");M.append(F),_.push(F)}m.append(M),u.append(E,Jt("ascend-trails"))}let A=[];if(c)for(let P=0;P<8;P++){let F=Jt("dust-mote");u.append(F),A.push(F)}u.append(m),l&&u.append(p),n.append(u),d&&(d.dataset.slot=r.index,d.append(b),n.append(d));let y=n.getBoundingClientRect(),x=document.querySelector('.wallet [title="\u8679\u5F69\u95EA\u7C89"]')?.getBoundingClientRect();e.set(r.index,{layerWidth:y.width,root:u,heading:m,stamp:p,stats:b,statAnchor:d,crown:E,chain:_,dustMotes:A,atkCounter:S,hpCounter:w,doubleEffect:f,dustX:x?x.x+x.width/2-y.x:y.width,dustY:x?x.y+x.height/2-y.y:0})}function s(r,a,o){let l=e.get(r.index);if(l?.doubleEffect?.paint(a.t,o),l?.seal){let{root:x,seal:P,rays:F}=l,k=o?.statAnchor;x.hidden=!k&&r.compact,k&&(x.style.left=k.x+"px",x.style.top=k.bottom-k.width*.64+"px",x.style.width=k.width+"px");let z=ti(a.t/.16),Z=ti((a.t-.54)/.28),ee=1+.24*(1-z)**2-.07*Math.sin(Math.PI*z)-.34*Z*Z;P.style.transform="translate(-50%,-50%) translateY("+-63*Z+"%) rotate("+(-9+3*z)+"deg) scale("+ee+")",x.style.opacity=String(1-Z**3);let he=ti((a.t-.06)/.38);F.style.transform="scale("+(.6+.63*(1-(1-he)**3))+")",F.style.opacity=String(1-he*he);return}if(!l?.root||!o)return;let{root:c,heading:h,stamp:f,stats:u,crown:d,chain:m,dustMotes:v}=l,{phase:g,t:p}=a,b=g==="foil",M=g==="dust",_=o.width,E=_*1.4;c.style.left=o.x+"px",c.style.top=o.y+"px",c.style.width=_+"px",c.style.setProperty("--head-inset",Math.max(10,115+E/2-o.y)+"px");let S=ti(((b?1.65:M?.67:.95)-p)/(b?.18:.09));c.style.opacity=String(S);let w=ti((p-(b?.49:M?0:.2))/.105);if(h.style.opacity=String(w),h.style.transform="translateX(-50%) skewX(-10deg) rotate(-3deg) translateX("+(1-w)*-22+"px)",b){r.compact||(n.classList.add("is-lit"),n.style.setProperty("--spot-x",o.x+"px"),n.style.setProperty("--spot-y",o.y+"px"),n.style.setProperty("--spot-size",_*.92+"px"),n.style.setProperty("--spot-opacity",String(ti(p/.08)*ti((1.65-p)/.25))));let x=ti((p-.55)/.22);f.style.opacity=String(ti(x*5)*ti((.89-p)/.11)),f.style.transform="rotate(8deg) scale("+(1+1.2*(1-x)**3-.13*Math.sin(x*Math.PI*2))+")"}else if(M)v.forEach((x,P)=>{let F=ti((p-P*.017)/.49),k=(1-F)*Math.cos(P*2.4)*_*.51+(l.dustX-o.x)*F*F,z=(1-F)*Math.sin(P*2.4)*E*.46+(l.dustY-o.y)*F*F-E*.4*Math.sin(F*Math.PI);x.style.transform="translate("+k+"px,"+z+"px) rotate(45deg) scale("+(1-F)+")",x.style.opacity=String(Math.sin(Math.PI*F))});else{if(!r.compact){let P=o.x+_*.72+100<l.layerWidth?1:-1,F=Math.min(110,l.layerWidth/2),k=Math.max(F,Math.min(l.layerWidth-F,o.x+P*_*.67));h.style.left=_/2+k-o.x+"px"}c.style.setProperty("--rise",-E*.48*a.pillar.head+"px"),c.style.setProperty("--rise-alpha",String(Math.sin(Math.PI*ti((p-.3)/.65)))),m.forEach((P,F)=>{P.classList.toggle("lit",F<a.level);let k=ti((p-(r.card.isMaxBreakNow?.52+F*.064:.49))/.2),z=r.card.isMaxBreakNow||F===a.level-1?Math.sin(k*Math.PI):0;P.style.setProperty("--burst",String(z))});let x=r.card.isMaxBreakNow&&p>=.7;d.hidden=!x,c.classList.toggle("maxed",x)}if(M)return;let A=o.statAnchor;l.statAnchor.style.left=A.x+"px",l.statAnchor.style.width=A.width+"px",l.statAnchor.style.setProperty("--slot-bottom",A.bottom+"px"),a.statRoll&&l.atkCounter&&(l.atkCounter(a.statRoll.atk),l.hpCounter(a.statRoll.hp),u.classList.toggle("landed",a.statRoll.progress===1));let y=ti((p-(b?.37:.13))/.13);l.statAnchor.style.opacity=String(y*a.statOpacity)}return{mount:i,paint:s,clear:t}}function zS(n,e,t,i){let s=new Dh({canvas:n,context:t,alpha:!0,antialias:!0,powerPreference:"high-performance"});s.setClearColor(0,0),s.toneMapping=Li;let r=s.capabilities.getMaxAnisotropy();e.anisotropy=Math.min(16,r);let a=wv(e,r);e.cardBacks=a,s.shadowMap.enabled=!i,s.shadowMap.type=Ic;let o=new rr,l=new kn(26,1,.1,60);l.position.set(0,0,14),l.lookAt(0,0,0);let c=lv(s);o.environment=c.texture,o.environmentIntensity=1.05;let h=new hr(16054527,2.12);h.position.set(-3.8,5,7),h.castShadow=!i,h.shadow.mapSize.set(2048,2048),Object.assign(h.shadow.camera,{left:-6,right:6,top:5,bottom:-5}),h.shadow.bias=-7e-4,h.shadow.normalBias=.008,o.add(h);let f=new hr(14478591,1);f.position.set(4,-1,4),o.add(f);let u=new hr(16777215,1.4);u.position.set(2.5,4,-3),o.add(u),o.add(new Io(15528954,5069156,.77));let d=new Ht,m=new Ht,v=new Ht;o.add(d),d.add(m,v);let g=zv(v),p,b,M,_,S=!i&&s.extensions.has("EXT_color_buffer_float")?[...t.getInternalformatParameter(t.RENDERBUFFER,t.RGBA16F,t.SAMPLES)].filter(Y=>Y>=2&&Y<=8):[];if(S.length){let Y=new Rn(1,1,{type:Zn});p=new Nh(s,Y),_=new Bh(o,l),p.addPass(_),b=new va(new Pe(1,1),.21,.2,1.03),Object.assign(b.blendMaterial,{blending:Lc,blendSrc:aa,blendDst:aa,blendEquation:Ri,blendSrcAlpha:Dc,blendDstAlpha:aa,blendEquationAlpha:Ri}),p.addPass(b),M=new Oh,M.needsSwap=!1,p.addPass(M)}let w=1,A=1,y=1,x=null,P=1,F="",k=0,z=0,Z=5,ee=4,he=0,H=0,ue=0,be=0,Ce=0,Be=0,Oe=null,L=null,J=null,me=null,ge=[],K=null,ve=null,Ae=0,ze=0,De=-1,Se=9,R=null,Ee=null,xe=null,Re=null,oe=null,Qe=0,ce=[],I=null,T=null,q=0,ie=0,we=!1,ne=[],et=0,He=new Pe,at=new Do,st=new Pe,Te=In(),ke=In(),rt=Hf(),ft=In(),Ye=In(),yt=!1,lt=null,Rt=0,W=0,Xe=0,le=0;function ye(Y){Y&&(Y.removeFromParent(),Ea(Y))}function Ke(){if(F!=="binder"&&F!=="carousel")return;R&&ye(R.outgoing);let Y=new Ht;Y.add(...m.children),oe={mode:F,root:Y,book:Oe,picks:ne,key:Re}}function $e(){ye(oe?.root),oe=null}function B(Y,$){if(oe?.mode!==Y||oe.key!==$)return!1;let fe=oe;return oe=null,ae(Y),m.add(...fe.root.children),Oe=fe.book,ne=fe.picks,!0}let se=new Map,D=new Set,U=new Map;function G(){for(let Y of U.keys())Y.dispose();U.clear();for(let Y of se.values())Y.dispose();se.clear()}function ae(Y){Y!=="inspect"&&$e(),G(),D.clear(),Ea(m),g.reset(),n.style.cursor="";let $=Y==="pack"||Y==="shop";h.intensity=$?1.26:2.12,o.environmentIntensity=$?.82:1.05,l.position.set(0,0,14),l.zoom=1,l.lookAt(0,0,0),F=Y,z=0,et=0,Oe=L=J=me=K=ve=R=Ee=null,ge=[],ne=[],Ye.set(0,0,0),q=ie=0,De=-1,Ae=ze=ue=be=0,Y!=="inspect"&&(I=null)}function Ie(Y,$){Z=Y,ee=$,pe()}function pe(){l.aspect=w/A;let Y=j()*(A/y);if(l.fov=2*Math.atan(Y/28)*180/Math.PI,x){let{left:$,top:fe,width:re,height:V}=x;l.setViewOffset(w,y,-$,-fe,re,V)}else l.clearViewOffset()}function j(){return Math.max(ee,Z*y/w)}function Ge(Y,$,fe,re=0,V=null){if(w=Y,y=$,A=$+2*re,x=V,P=fe,s.setDrawingBufferSize(V?.width??w,V?.height??A,P),p){s.getDrawingBufferSize(st);let{x:Fe,y:Ne}=st,Je=Fe*Ne<=175e4?8:4,xt=Math.max(Math.min(...S),...S.filter(nn=>nn<=Je)),ut=p.readBuffer;ut.samples!==xt&&(ut.dispose(),ut.samples=xt),p.setSize(Fe,Ne)}F==="reveal"?Pt():F==="arena"&&lt&&lt.portrait!==X()?de():pe()}function Le(Y,$,fe){let re=Y.children.map(Ne=>Ne.userData.card),V=Da(re,fe?0:Math.floor(re.length/2)),Fe=Y.children.map((Ne,Je)=>({model:Ne,position:Ne.position.clone(),roll:Ne.rotation.z,track:V[Je]}));return{outgoing:Y,departing:Fe,elapsed:0,tracks:Da($,fe?0:Math.floor($.length/2))}}function Ze(Y,$=0,fe){let re=F==="binder"?Math.sign($-Qe):0;if(!B("binder",fe)&&Oe&&F==="binder"){R&&ye(R.outgoing);let Fe=Oe.refill(Y.slice(0,5));re?R=Le(Fe,Y,!1):(ye(Fe),R=null)}else F!=="binder"&&(ae("binder"),Oe=Bv(e,Y.slice(0,5),l.position.z),m.add(Oe.root));Re=fe,Qe=$,De=-1,Oe.cassette.userData.index=-2,ne=[...Oe.cards,...Oe.cassette.children.filter(Fe=>!Fe.userData.slot)];let V=_l(Oe.cards.length);Ie(V.width,V.height)}function tt(Y,$,fe=0,re){if(!B("carousel",re)){if(fe&&F==="carousel"){R&&ye(R.outgoing);let V=new Ht;m.add(V),V.add(...ne),R=Le(V,Y,!0)}else ae("carousel");ne=Y.map((V,Fe)=>{let Ne=Pr(e,V,{printWidth:e.tableWidth,fullBack:!1});return Ne.userData.index=Fe,Of(Ne),m.add(Ne),Ne})}Re=re,rt.open($,0),Ie(ei.width,ei.height)}function gt(Y=1,$=[]){ae("pack"),he=H=0;let fe=new Ht,re=new Ht,V=Tf(e,Y);for(let[Fe,Ne]of $.entries()){let Je=Tf(e,Ne);Je.pack.rotation.set(-.1,Fe?-.26:.2,Fe?-.23:.23),Je.pack.position.set(Fe?.7:-.73,Fe?.08:.02,-.35-Fe*.055),re.add(Je.pack)}V.pack.rotation.set(-.02,-.09,-.065),V.pack.position.z=.24,fe.add(re,V.pack),L={group:fe,background:re,...V,deformSeal:Ev(V.strip)},m.add(fe),Ie($.length?4.42:3.96,4.22)}function qe(Y,$){if(J?.editions!==$){ae("shop"),J={editions:$,...Nv(m,$,Y)};for(let[re,V]of $.entries()){let{pack:Fe}=Tf(e,V.id);Fe.rotation.set(-.03,-.22,-.09),Fe.userData.index=re,m.add(Fe),ne.push(Fe)}Ie(9.26,4.7)}J.select(Y);let fe=$.findIndex(re=>re.id===Y);for(let[re,V]of $.entries()){let Fe=ne[re],Ne=Sl(re,fe);Fe.position.set(Ne.x,Ne.y,Ne.z),Fe.scale.setScalar(V.id===Y?.92:.81)}}function pt(){return F!=="pack"||!L?null:mf(...Av.map(Y=>{let $=L.pack.localToWorld(Te.fromArray(Y)).project(l);return[(1+$.x)*w/2,(1-$.y)*A/2]}))}function We(Y){let $=Math.max(0,...Y.map(jt)),fe=al[$],re=m.worldToLocal(L.pack.localToWorld(In(0,1.34,.22)));g.beam(re,In(re.x+.47,re.y+3.4,re.z-.25),$>=2?fe:cn,1.39,.6),g.shock(re,fe,2.24),g.burst(re,fe,82,1.17,1.38)}function St(Y){let $=ne.find(Fe=>Fe.userData.card?.id===Y);if(xe=null,!$||!["binder","carousel","reveal"].includes(F))return;let fe=n.getBoundingClientRect(),re=$.getWorldPosition(In()).project(l),V=$.localToWorld(In(.775,0,0)).project(l);xe={x:fe.left+(re.x+1)*fe.width/2,y:fe.top+(1-re.y)*fe.height/2,width:Math.abs(V.x-re.x)*fe.width}}function Lt(Y,$=1,fe=!1){let re=F==="inspect"&&Y.id===I,V=re&&T==="pending",Fe=re&&Y.isFoil&&!ce[0]?.isFoil&&$===0,Ne=xe;if(xe=null,Ke(),ae("inspect"),!re){be=ue=0;let Je=Y.mystery||jt(Y)===2;he=Je?-.12:0,H=Je?-.06:0,Be=-.39,Ce=-.12}if(Fe&&(he=Be=Math.round(Be/Qn)*Qn,H=Ce=0),I=Y.id,T=Y.artStatus,ce=[Y],me=Pr(e,Y,{sweep:$}),Of(me),m.add(me),ne=[me],fe?Ie(ei.width,ei.height):Ie(2.12,2.79),Ne){let Je=n.getBoundingClientRect(),xt=j()/y;Ee={source:In((Ne.x-Je.left-Je.width/2)*xt,(Je.top+Je.height/2-Ne.y)*xt,0),scale:Ne.width*xt/1.55}}if(V&&Y.artStatus==="ready"){let Je=In(0,.08,.25),xt=al[jt(Y)];g.shock(Je,xt,2.8),g.burst(Je,xt,88,1.35)}}function Pt(){yt?Ie(ei.width,ei.height):w/y<1.12?Ie(5.85,5.47):Ie(9.15,3.58)}function Nt(Y){let $=w/y<1.12,fe=$?3:5,re=Math.floor(Y/fe),V=Math.min(fe,ge.length-re*fe),Fe=Y%fe-(V-1)/2;return{x:Fe*($?1.63:1.64),y:$?(.5-re)*2.38:Math.cos(Fe*.68)*.21,z:.06+Y*.014,roll:Fe*-.052}}function an(Y,$,fe=[],re=!1){let V=F==="reveal"&&Y.length===ce.length&&Y.every((Ne,Je)=>Ne.id===ce[Je]?.id),Fe=V?ge.map(Ne=>Ne.rotation.y):null;ae("reveal"),ce=Y;for(let Ne of $)D.add(Ne);yt=re,re&&rt.open($.at(-1)??0,0),V&&(z=1.1),ge=Y.map((Ne,Je)=>{let xt=Pr(e,Ne.didLimitBreak?{...Ne,revealInk:!0}:Ne,{printWidth:e.tableWidth,backFacing:!0,sweep:fe[Je]??1,foilCue:Ne.foilRevealMode==="direct"});return xt.userData.index=Je,xt.rotation.y=Fe?.[Je]??(D.has(Je)?0:Math.PI),xt.userData.flipAngle=xt.rotation.y,m.add(xt),xt}),ne=ge,Pt()}function fn(Y,$,fe){if(!$&&fe&&!we&&!D.has(Y)){let re=jt(ce[Y]),V=ge[Y].position;re>1&&g.shock(V,al[re],2.29),g.burst(V,al[re],re>1?47:18,re>1?.8:.56)}D.add(Y),$&&ge[Y]&&(ge[Y].userData.flipAngle=0),yt&&rt.select(Y)}function C(Y,$,fe){let re=F==="inspect"?me:ge[Y];if(!re)return;let V=re.userData,Fe=V.surface,Ne=["ascend","foil"].includes($?.phase)?$.phase:null;if(V.reveal?.phase!==$?.phase||!$){let ut=se.get(Y);if(fe&&ut?(ut.fade(1),U.set(ut,.1)):ut?.dispose(),se.delete(Y),Ne){let nn=Qv(re,Ne,V.card.isMaxBreakNow);v.add(nn.root),se.set(Y,nn)}}V.reveal=$,(!$||$.phase!=="ascend")&&(Fe.flash.value=0),Fe.uFusionFlash.value=$?.phase==="ascend"?Math.max(0,1-Math.abs($.t-.32)/.035):0;let Je=$?.phase==="foil",xt=$&&(Je||$.phase==="ascend")?Dt(($.t-(Je?.65:.43))/.4,0,1):0;Fe.uStatPulse.value=Math.sin(Math.PI*xt)*(Je?-1:1),Fe.uAscendProgress.value=$?.ascend??0,Fe.uFoilSweep.value=$?.sweep??1,V.paintFoil?.(Fe.uFoilSweep.value,$)}function O(Y){let $=F==="inspect"?me:ge[Y];if(!$)return null;let fe=$.getWorldPosition(Te).project(l),re=$.localToWorld(ke.set(.775,0,0)).project(l),V=F==="reveal"&&!yt?Nt(Y):{x:0,y:0,z:0},Fe=y/j()*l.position.z/(l.position.z-V.z);return{x:(1+fe.x)*w/2,y:(1-fe.y)*A/2-(A-y)/2,width:Math.max(1.1*y/j(),Math.abs(re.x-fe.x)*w),statAnchor:{x:w/2+V.x*Fe,bottom:y/2+(1.085-V.y)*Fe,width:1.55*Fe}}}function Q(Y,$){let fe=F==="inspect"?me:ge[Y],re=fe?.userData.surface;re?.uIsFoil.value&&(!we&&re.uFoilSweep.value===0&&$>0&&$<1&&(F==="inspect"&&(ie=Math.max(ie,.022)),g.burst(fe.position,pn,19,.62,.46)),dp(fe,$))}function te(Y,$={}){if(ae("arena"),K=Ov(e,Y,$),K.relay=$.relayFormation,K.seats=K.slots,m.add(K.root),lt=$.compact?{battle:!$.preview,pair:["player","enemy"].map(fe=>Y.find(re=>re.side===fe)?.key),portrait:null}:null,lt?de():(Ie(9.3,5.32),K.relay&&Me()),ne=[...K.entries.values()].map(fe=>fe.card),!$.preview)for(let fe of kf(Y,$.mode))_e(K.entries.get(fe.key))}function X(){return lt.battle?matchMedia("(orientation: portrait)").matches:w/y<.86}function de(){lt.portrait=X();let Y=Nf(K.slots.length,lt.portrait,lt.battle);Ie(Y.width,Y.height),K.seats=Bf(K.slots,lt.pair,lt.portrait,lt.battle);let $=K.seats[0]?.grounded;$&&(K.floor.scale.x=$.widthScale,K.floor.rotation.x=$.pitch,K.floor.position.y=$.y),Me()}function Me(){let Y=K.relay?.seats(K.seats)??K.seats;K.relayProgress=K.relay?.progress;for(let{f:$,x:fe,y:re,z:V,roll:Fe,scale:Ne,yaw:Je,grounded:xt}of Y){let ut=K.entries.get($.key);ut.grounded=xt,ut.home.set(fe,re,V),ut.scale=Ne,ut.angle=Fe,ut.yaw=Je,ut.card.position.copy(ut.home),ut.card.scale.setScalar(Ne),ut.card.rotation.set(-.018,Je+($.mystery?Math.PI:0),Fe),K.relay&&ut.shadow&&(ut.shadow.position.set(fe,-1.73+V*.11,V),ut.shadow.scale.setScalar(Ne/ut.slot.scale))}}function _e({card:Y,slot:$}){$.f.mystery||!$.f.isFoil||Y.userData.foilEntered||(Y.userData.foilArrival=z,Y.userData.foilEntered=!0)}function Ue(Y){for(let[$,fe,re]of[[Y.actor,Y.actorHp,Y.actorShield],[Y.target,Y.hp,Y.shield]]){let V=K.entries.get($);V&&(V.hp=fe??V.hp,V.ward.visible=re>0,V.cracks.visible=V.hp>0&&V.hp/V.totalHp<.32)}if(Y.ko){let $=K.entries.get(Y.target);$.card.visible=!1,$.shadow&&($.shadow.visible=!1)}}function ct(Y){lt&&!K.relay&&Y.some($=>!lt.pair.includes($))&&(lt.pair=Y,de()),K.matchup?.(...Y.map($=>K.entries.get($).slot))}function it(Y,$){let fe=K.entries.get(Y.actor),re=K.entries.get(Y.target);ct(Y.matchupPair),Y.shieldBefore!==void 0&&(re.ward.visible=Y.shieldBefore>0),_e(fe),_e(re);let V=(Y.type==="burst"?Y.members||[]:[]).map(Ne=>K.entries.get(Ne)).filter(Boolean).map(Ne=>({entry:Ne,visible:Ne.card.visible})),Fe=new Set((Y.casts||[]).map(Ne=>K.entries.get(Ne.actor)).filter(Boolean));ve={a:fe,b:re,e:Y,clock:$,cast:V,casters:Fe,moving:new Set([fe,re,...Fe])}}function nt(Y,$){if(!ve)return;let{a:fe,b:re,e:V,clock:Fe,cast:Ne,casters:Je,moving:xt}=ve,ut=Fe.frame,{t:nn,after:$s,recoil:Mt,recovery:zt,flight:At}=ut,Wt=_t=>({..._t.home,f:_t.slot.f,roll:_t.angle,scale:_t.scale,grounded:_t.grounded??_t.slot.grounded}),Bt=Wt(fe),Dn=Wt(re),ka=Ef(w,y,y/j(),x);for(let _t of xt){let on=Pf(_t===fe?Bt:_t===re?Dn:Wt(_t),Bt,Dn,V,ut,$,ka);Je.has(_t)&&(_t.card.userData.surface.uSkillSweep.value=$?0:ut.castSweep),_t.card.position.set(on.x,on.y,on.z),_t.card.rotation.z=on.roll,_t.card.rotation.y=_t.yaw+on.yaw,_t===re&&V.ko&&(_t.card.rotation.x=-.018+on.pitch,_t.shadow&&zt>0&&!$&&(_t.shadow.visible=!1)),_t.card.scale.set(on.scale*on.width,on.scale,on.scale)}if(Ne.length&&Fe.elapsed>=0){let _t=$?0:Math.sin(Math.PI*ut.motionTime);Ne.forEach(({entry:on,visible:Yf},l1)=>{let Ba=on.card;Ba.visible=!$&&nn<1||Yf;let c1=lt?.portrait?.83:1.55;Ba.position.set(En(on.home.x,(l1-1)*c1,_t),En(on.home.y+(!$&&Je.has(on)?.25*ut.castLift:0),.4,_t),on.home.z+_t*1.1),Ba.scale.setScalar(En(on.scale,lt?.portrait?.52:.85,_t)),Ba.rotation.z=on.angle*(1-_t),dp(Ba,$?1:nn)})}K.board.updateWorldMatrix(!0,!0),v.worldToLocal(fe.card.getWorldPosition(Te)),v.worldToLocal(re.card.getWorldPosition(ke));let qf=["ranged","magic","phase"].includes(V.cue)&&!$&&nn<=hn?At:0;if(g.projectile(Te,ke,V.tint,V.cue,qf),!$&&Fe.elapsed>=0&&!ve.charged&&nn<hn){if(ve.charged=!0,V.cue==="magic"){let _t=Te.clone();V.type!=="reflect"&&(_t.y-=fe.scale*.82),g.shock(_t,V.type==="reflect"?pn:cn,1.35)}V.cue==="phase"&&g.afterimage(Te,fe.scale,fe.angle)}if(Fe.contact){let _t=In(Dn.x-Bt.x,Dn.y-Bt.y,0).normalize(),on=$?.9:V.ko?3.1:V.heavy?2.55:1.8,Yf=V.quiet&&!(V.type==="assist"&&V.ward)?Te:ke;V.quiet?((V.cue!=="status"||!V.statusEffects?.length)&&g.shock(Yf,V.tint,on*.78),V.cue==="heal"&&g.burst(Te,Vt,$?5:20,.29,1.65)):V.type==="dodge"?$||g.afterimage(ke,re.scale,re.angle):(!$&&V.cue==="melee"&&V.actorClass!=="shielder"&&(g.slash(ke,Math.atan2(_t.y,_t.x)+.54,V.tint,V.heavy?1.34:1),V.critical&&g.slash(ke,Math.atan2(_t.y,_t.x)-.65,V.tint,1.12)),!$&&(V.type==="burst"||V.type==="reflect"||V.cue==="phase")&&g.beam(Te,ke,V.tint,.32,.16),g.shock(ke,V.tint,on,!$&&(V.ko||V.shieldBroken),V.advantage>1?"diamond":V.actorClass==="shielder"?"ground":"ring"),V.cue==="dot"?g.burst(ke,V.tint,$?5:30,.78,.4):g.sparks(ke,_t,V.advantage>1?Vt:V.tint,$?5:V.heavy?45:20,V.heavy?1.6:1))}if(Fe.impacted){for(let _t of V.statusEffects||[]){let on=K.entries.get(_t.target);on&&Wv(on.card,_t.kind,$s,$)}fe.ward.visible=V.actorShield>0,re.ward.visible=V.shield>0,re.cracks.visible=V.hp>0&&V.hp/re.totalHp<.32}let Dr=Fe.impacted&&!V.quiet&&V.type!=="dodge",El=Dr?(1-$s)**4:0;re.card.userData.surface.flash.value=V.ko?($?.08:.45)*Math.max(0,1-$s*12)**2*Number(Dr):El*($?.1:V.blocked?.28:.7),re.cracks.material.opacity=.4+.59*El;let Cl=!$&&Dr?Mt*(V.heavy||V.ko?.085:.025):0;if(Ye.set(Dn.x-Bt.x,Dn.y-Bt.y,0).normalize().multiplyScalar(Cl),V.ko){let _t=ut.burst;qv(K,(Bt.x+Dn.x)/2,(Bt.y+Dn.y)/2,Math.max(Bt.z,Dn.z)+.4,_t?.width||0,_t?.opacity||0),_t&&(Ye.x+=_t.kickX,Ye.y+=_t.kickY)}q=!$&&Dr&&(V.heavy||V.ko||V.type==="burst")?.035*(1-zt):0,nn>=1&&(Ue(V),ve=null)}function ht(Y,$){if(!R)return;if(R.elapsed+=Y,$||R.elapsed>=Tl){ye(R.outgoing),R=null;return}let{outgoing:fe,elapsed:re}=R;if(fe.visible=re<wl,!fe.visible)return;let V=j();for(let{model:Fe,position:Ne,roll:Je,track:xt}of R.departing){let ut=Vf(re,xt);Fe.position.set(Ne.x+ut.x*V,Ne.y+ut.y*V,Ne.z),Fe.rotation.z=Je+ut.roll}}function vt(Y,$){Se+=Y;let fe=1-Math.exp(-Y*6);l.position.x=En(l.position.x,$?0:Ae*.21,fe),l.position.y=En(l.position.y,$?0:-ze*.1,fe),l.lookAt(0,0,0);let re=R;Oe.cassette.rotation.z=Ot.roll,Oe.cassette.rotation.y=Ot.yaw+($?0:Ae*.065),Oe.cassette.rotation.x=Ot.pitch+($?0:ze*.04),ft.set(0,0,1).applyQuaternion(Oe.cassette.quaternion);let V=Math.floor(Oe.cards.length/2),Fe=re&&re.tracks[V]?qs(re.elapsed,re.tracks[V]).recoil:0;Oe.cassette.position.set(Ot.x,Ot.y+($?0:Math.sin(k*.81)*.028),Ot.z).addScaledVector(ft,-.19*Fe);for(let Ne of Oe.cards){let Je=Ne.userData,xt=Je.slot,ut=re&&qs(re.elapsed,re.tracks[Je.index]),nn=ut?.distance||0;Ne.visible=ut?.visible??!0;let $s=Je.index===De&&!re?1:0;Je.focus=En(Je.focus,$s,$?1:1-Math.exp(-Y*13));let Mt=Je.focus;if(Je.surface.flash.value=Mt*($?.15:.21+.25*Math.exp(-Math.pow(Se/.24,2))),ut&&(Je.surface.flash.value=Math.max(Je.surface.flash.value,ut.flash*(xt.mounted?.52:.23))),xt.mounted){let At=Oe.cassette.scale;Ne.position.set((ut?.x||0)/At.x,(ut?.y||0)/At.y,Ca.z+nn/At.z),Ne.rotation.set(ut?.pitch||0,Ca.yaw+(ut?.yaw||0),ut?.roll||0),ut?.landed&&!re.flashed&&(re.flashed=!0,Ne.getWorldPosition(ke),g.shock(ke,cn,1.85),ie=Math.max(ie,.065));continue}let zt=$?0:Math.sin(k*.85+Je.index*.77)*.026;Ne.position.set(xt.x+(ut?.x||0),xt.y+(ut?.y||0)+zt+Mt*.17,xt.z+Mt*.46).addScaledVector(ft,nn),Ne.rotation.set(-.026+Mt*ue+(ut?.pitch||0),xt.yaw+Mt*be+(ut?.yaw||0),xt.roll*(1-Mt*.35)+(ut?.roll||0)),Ne.scale.setScalar(xt.scale*(1+Mt*.075))}}function tn(Y,$,fe,re,V=null,Fe=0){k+=fe,z+=fe,we=re;let Ne=re?1:1-Math.exp(-fe*12);if(Rt=En(Rt,re?0:Xe,Ne),W=En(W,re?0:le,Ne),et=Dt(et+fe/.3,0,1),F==="pack"&&L)if(L.group.visible=V?.exit!==1,V)L.deformSeal(V),L.strip.position.set(V.direction*V.exit*Ws*.64,V.exit*Ws*.94,V.exit*.26),L.strip.rotation.z=-V.direction*V.exit*.45,L.lower.position.y=-V.exit*4.4,L.lower.rotation.z=V.exit*.27,L.background.position.y=-V.exit*4.4;else{let Mt=re?0:1-Fe;L.group.rotation.y=Math.sin(k*.48)*.13*Mt+he,L.group.rotation.x=Math.cos(k*.42)*.037*Mt+H,L.group.position.y=Math.sin(k*.81)*.045*Mt,L.pack.scale.setScalar(1+Fe*.14),L.deformSeal({start:0,end:0}),L.strip.position.set(0,0,0),L.strip.rotation.z=0,L.lower.position.set(0,0,0),L.lower.rotation.z=0,L.background.position.y=0}if(F==="inspect"&&me){let Mt=re?1:1-Math.exp(-fe*15),zt=!ce[0]?.mystery&&jt(ce[0])>=3,At=zt&&!re?1:0;Ce=En(Ce,H+ue+W+At*.021*Math.sin(k*.54),Mt),Be=En(Be,he+be+Rt+At*.038*Math.sin(k*.43),Mt),me.rotation.set(Ce,Be,zt||jt(ce[0])<2||Math.cos(Be)<0?0:.015),Ee||me.scale.setScalar(1);let Wt=Ee&&!re?$n(Dt(z/.32,0,1)):1,Bt=jt(ce[0])===0||jt(ce[0])===1&&!ce[0]?.isFoil,Dn=re||Bt||ce[0]?.rarity==="SSR"||Math.cos(Be)<0?0:Math.sin(k*.8)*.013;Ee?(me.position.copy(Ee.source).multiplyScalar(1-Wt),me.position.y+=Dn,me.scale.setScalar(En(Ee.scale,1,Wt)),Wt===1&&(Ee=null)):me.position.set(0,Dn,0)}if(ht(fe,re),F==="binder"&&Oe&&vt(fe,re),J?.update(fe,re),F==="carousel"&&(rt.update(fe,re),ne.forEach((Mt,zt)=>{let At=rt.slot(zt),Wt=R&&qs(R.elapsed,R.tracks[zt]);Mt.position.set(At.x+(Wt?.x||0),At.y+(Wt?.y||0),At.z).addScaledVector(Hi,Wt?.distance||0),Mt.visible=(Wt?.visible??!0)&&(!!R||Math.abs(At.x)<j()*w/y/2+.79),Mt.rotation.set(W+(Wt?.pitch||0),At.yaw+Rt+(Wt?.yaw||0),At.roll+(Wt?.roll||0)),Mt.userData.surface.flash.value=(Wt?.flash||0)*(zt===0?.48:.2),zt===0&&Wt?.landed&&!R.flashed&&(R.flashed=!0,ie=Math.max(ie,.037)),Mt.scale.setScalar(At.scale)})),F==="reveal"&&(yt&&rt.update(fe,re),ge.forEach((Mt,zt)=>{if(yt){let Wt=rt.slot(zt);Mt.visible=Math.abs(Wt.x)<j()*w/y/2+.79,Mt.position.set(Wt.x,Wt.y,Wt.z),Mt.rotation.z=Wt.roll,Mt.scale.setScalar(Wt.scale)}else{let Wt=Nt(zt),Bt=re?1:$n(Dt((z-zt*.045)/.6,0,1));Mt.position.set(Wt.x*Bt,En(-.26,Wt.y,Bt),Wt.z+.4*Math.sin(Bt*Math.PI)),Mt.rotation.z=En(-.18,Wt.roll,Bt)}let At=D.has(zt)?0:Math.PI;Mt.userData.flipAngle=En(Mt.userData.flipAngle,At,re?1:1-Math.exp(-fe*13)),Mt.rotation.y=Mt.userData.flipAngle,Mt.rotation.x=0,yt||Mt.scale.setScalar(1)})),F==="arena"){K.relay&&K.relayProgress!==K.relay.progress&&Me(),K.floatPreview?.(z,re);for(let{card:Mt}of K.entries.values()){let zt=Mt.userData.foilArrival;if(zt==null)continue;let At=re?1:Dt((z-zt)/.46,0,1);Mt.userData.surface.uKiraArrival.value=At,At===1&&delete Mt.userData.foilArrival}nt(fe,re)}q*=Math.exp(-fe*5),ie*=Math.exp(-fe*9);for(let[Mt,zt]of U)zt<=fe?(Mt.dispose(),U.delete(Mt)):(Mt.fade((zt-fe)/.1),U.set(Mt,zt-fe));let Je=0,xt=0,ut=0;for(let[Mt,zt]of se){let At=F==="inspect"?me:ge[Mt],{phase:Wt,t:Bt,compact:Dn,pillar:ka}=At.userData.reveal;zt.root.position.copy(At.position);let Na=Wt==="foil",qf=Math.min(1,Bt/.1,Math.max(0,((Na?1.65:.95)-Bt)/.21));if(F==="inspect"&&!Dn&&Na&&(Je=.105*$n(qf),xt=At.position.x,ut=At.position.y),Na){let Cl=Dt((Bt-.95)/.7,0,1);At.rotation.y+=Math.sin(Cl*Math.PI*2)*.4*Math.sin(Math.PI*Cl)**.22;let _t=Bt<.1?$n(Bt/.1):Bt<.18?1:Math.max(0,1-(Bt-.18)/.16);At.rotation.x-=.11*_t,Bt>=.1&&Bt<.18&&(zt.hold??={y:At.rotation.y,height:At.position.y},At.rotation.y=zt.hold.y,At.position.y=zt.hold.height),Bt>.18&&Bt<.72&&(At.position.x+=.014*Math.sin(Bt*88))}else At.position.y+=ka.lift*At.scale.y,F==="inspect"&&!Dn&&(ut=.09*ka.strength),Bt>.29&&Bt<.37&&(At.position.x+=.033*Math.sin(Bt*125),F==="inspect"&&(ie=Math.max(ie,.021))),At.userData.surface.flash.value=Math.max(0,1-Math.abs(Bt-.32)/.041);Na&&zt.root.position.copy(At.position),zt.root.scale.copy(At.scale);let Dr=j()*A/y*.56,El=Math.max(3.8,1.32+(Dr-zt.root.position.y)/At.scale.y);zt.draw(Bt,ka,El,Dn)}(F==="inspect"||F==="reveal")&&(l.position.x=xt*Je/(1+Je),l.position.y=Je?ut*Je/(1+Je):ut),l.zoom=1+q+Je,l.updateProjectionMatrix(),d.position.x=F==="arena"?Ye.x:Math.sin(k*74)*ie,d.position.y=F==="arena"?Ye.y:Math.cos(k*69)*ie*.52,m.scale.setScalar(re?1:.979+.021*$n(et)),a.time.value=re?0:k,Tv(m,a.time.value,l);let $s=!re&&ve?.e.ko&&ve.clock.impacted?.35+.65*Math.min(1,ve.clock.frame.recovery*2):1;g.update(fe*$s,P),p?p.render():s.render(o,l)}function Gt(Y,$){He.set(Y/w*2-1,1-$/A*2),at.setFromCamera(He,l);let re=at.intersectObjects(ne.filter(V=>V.visible),!0)[0]?.object;for(;re&&re.userData.index==null;)re=re.parent;return re?.userData.index??-1}function It(Y,$){if(F==="inspect"&&!ce[0]?.mystery&&(ce[0]?.isFoil||jt(ce[0])!==2||Math.cos(Be)<0)){let re=(Y-w*.5)/Math.min(w*.4,A*.32),V=($-A*.5)/Math.min(w*.56,A*.45),Fe=Y>=0&&Math.abs(re)<=1&&Math.abs(V)<=1;be=Fe?re*.14:0,ue=Fe?V*.1:0;return}if(F!=="binder")return;Ae=Y<0?0:Y/w*2-1,ze=$<0?0:$/A*2-1;let fe=Y<0||$<0?-1:Gt(Y,$);if(fe>=0){let re=Oe.cards[fe].getWorldPosition(Te).project(l);be=Dt((Ae-re.x)*1.7,-.18,.18),ue=Dt((ze+re.y)*.55,-.11,.11)}return n.style.cursor=fe>=0||fe===-2?"pointer":"",fe!==De&&(De=fe,Se=0),fe}function mt(Y,$){F==="inspect"&&(be=ue=0,he+=Y*.015,H=Dt(H+$*.011,-1.16,1.16)),F==="pack"&&(he=Dt(he+Y*.007,-.37,.37),H=Dt(H+$*.004,-.2,.2))}function un(){G(),$e(),Ea(m),a.dispose(),Ea(v),h.shadow.map?.dispose(),b?.dispose(),M?.dispose(),_?.dispose(),p?.dispose(),o.environment=null,c.dispose(),o.clear();let Y=t.isContextLost();s.dispose(),Y||s.forceContextLoss()}function Tt(Y){return(...$)=>{Y(...$),ov(m,e.anisotropy)}}return{showPack:Tt(gt),showShop:Tt(qe),packSeal:pt,playTear:We,clear(){ae(""),s.clear()},showBinder:Tt(Ze),cardFoot(Y){let $=K.entries.get(Y);if(!$?.card.visible)return null;let fe=l.position.z,re=y/j()*fe/(fe-$.home.z);return Pa($.home,$.angle,$.scale,re,w,y)},healthAnchor(Y){if(K.relay?.coversHealth(Y))return null;let $=K.entries.get(Y),fe=$.card;if(!fe.visible||ve?.e.ko&&ve.b===$&&ve.clock.frame.recovery>0){let Je=y/j()*14/(14-$.home.z);return{...Pa($.home,$.angle,$.scale,Je,w,y),width:1.55*Je*$.scale}}let re=x,V=1/0,Fe=-1/0,Ne=-1/0;for(let Je of[-.775,.775])for(let xt of[-1.085,1.085]){let ut=Te.set(Je,xt,.05).applyMatrix4(fe.matrixWorld).project(l),nn=(1+ut.x)*(re?.width??w)/2-(re?.left??0);V=Math.min(V,nn),Fe=Math.max(Fe,nn),Ne=Math.max(Ne,(1-ut.y)*(re?.height??y)/2-(re?.top??0))}return{x:(V+Fe)/2,y:Ne,width:Fe-V}},plinthPosition(){let Y=Oe.base.localToWorld(Te.set(1.5,.16,.44)).project(l);return[(1+Y.x)*w/2,(1-Y.y)*A/2]},showCarousel:Tt(tt),selectCarousel:Y=>rt.select(Y),dragCarousel:Y=>rt.drag(Y),setTilt(Y,$){Xe=Y,le=$},captureInspectionOrigin:St,showInspect:Tt(Lt),revealPack:Tt(an),turnSlot:fn,revealFrame:C,location:O,setFoilSweep:Q,showArena:Tt(te),attack:it,applySnapshot:Ue,showMatchup:ct,resize:Ge,draw:tn,pick:Gt,hover:It,drag:mt,dispose:un,flip(){return he=Math.round(he/Math.PI)*Math.PI+Math.PI,H=-.04,Math.cos(he)<0}}}function VS(n,{onCard:e,onTear:t,canTear:i,onTearStart:s,onTearMotion:r,onFlip:a,onCase:o,onHoverCard:l,onPlinthPosition:c,onHealthFrame:h,onSwipe:f,onRevealNext:u,onRevealSlot:d,onSkip:m}={}){let v=rv(),g=new AbortController,p=matchMedia("(prefers-reduced-motion: reduce)"),b=new Map,M=-1,_=new IntersectionObserver(D=>{for(let U of D){let G=b.get(U.target);G&&(G.visible=U.isIntersecting,U.isIntersecting&&p.matches&&G.paint(0))}}),E,S,w=null,A=!1,y=0,x="",P=[],F=0,k=0,z=!1,Z=!1,ee=1,he=[],H={},ue=!1,be=!0,Ce=!0,Be=0,Oe=0,L=1,J=1,me=0,ge=null,K=null,ve=!0,Ae=!1,ze=!1,De=null,Se=null,R=!1,Ee=1/0,xe=2048,Re=[],oe=null,Qe=null,ce=[],I=-1;function T(){let D=document.createElement("canvas");D.style.cssText="touch-action:none;outline-offset:-3px;",D.setAttribute("role","img"),D.setAttribute("aria-label","\u95EA\u5361\u6536\u85CF\u9986\u4E09\u7EF4\u821E\u53F0"),E?.replaceWith(D),D.isConnected||n.append(D),E=D}T();try{let D=E.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"high-performance"});if(D){let U=D.getExtension("WEBGL_debug_renderer_info"),G=U?D.getParameter(U.UNMASKED_RENDERER_WEBGL):"",ae=D.getParameter(D.MAX_TEXTURE_SIZE),Ie=/swiftshader|llvmpipe|software|microsoft basic render/i.test(G)||ae<8192;S=zS(E,v,D,Ie),Ee=Math.min(ae,D.getParameter(D.MAX_RENDERBUFFER_SIZE)),xe=Math.min(Ie?2048:3072,Math.floor(ae/1.4)),R=!0}}catch(D){console.warn("[\u95EA\u5361\u5BF9\u51B3] \u4E09\u7EF4\u821E\u53F0\u4F7F\u7528\u5370\u5237\u6A21\u5F0F",D.message)}S||(T(),S=Ap(E,v));let q=new Set,ie=new Map,we=["id","name","characterName","formPrefix","rarity","seriesId","number","classId","skillName","skillEffect","atk","hp","breaks","coating","isFoil","artLayout","artStatus","artProgress","artUrl","cutoutUrl","sceneSubjectUrl","fallbackPortrait","previewUrl","mystery","revealInk"];function ne(){let D=P.flatMap(U=>we.map(G=>U[G]));return(De?.width!==v.tableWidth||D.length!==De.values.length||D.some((U,G)=>U!==De.values[G]))&&(De={width:v.tableWidth,values:D}),De}function et(D,U=0){let G=D==="showShop"?[ee,P]:D==="showPack"?[ee,he]:D==="showArena"?[P,H]:D==="showInspect"?[P[0],ce[0],z]:D==="showCarousel"?[P,k,U,ne()]:D==="showBinder"?[P,F,ne()]:D==="revealPack"?[P,[...q],ce,Z]:[P];S[D](...G),ve=!0}function He(){if(x){et(x);for(let[D,U]of ie)S.revealFrame(D,U);if(x==="showArena"){for(let D of Re)S.applySnapshot(D);oe?S.attack(oe.e,oe):Re.length&&S.showMatchup(Re.at(-1).matchupPair)}}}function at(){w?.released&&(w.done=!0,w.resolve?.(),w.resolve=null)}function st(){at(),w=null}function Te(){w?.released?at():x==="showPack"&&le()}function ke(D=!0){let U=n.getBoundingClientRect();if(L=U.width,J=U.height,L<=0||J<=0){Te();return}let G=R&&(x==="showPack"||x==="revealPack"&&!Z);if(x==="showArena"&&!H.preview){let We=(n.closest("#game")||document.documentElement).getBoundingClientRect();ge={left:U.left-We.left,top:U.top-We.top,width:We.width,height:We.height}}else ge=null;E.classList.toggle("battle-viewport",!!ge);for(let We of["left","top","width","height"])if(ge){let St=ge[We]*(We==="left"||We==="top"?-1:1);E.style.setProperty(We,St+"px")}else E.style.removeProperty(We);me=G?Math.round(Dt(J*.14,56,104)):0,E.style.setProperty("--stage-light-outset",`${me}px`);let ae=ge?.width??L,Ie=ge?.height??J+2*me,pe=Math.min(Math.max(1.6,(devicePixelRatio||1)*1.2),3.5,Math.max(1,Math.sqrt(5e6/(ae*Ie))),Ee/Math.max(ae,Ie)),j=Math.min(L*.9,J*.66)*pe,Ge=z?j:Math.min(L*.8,J*.65)*pe,Ze=x==="showCarousel"||x==="revealPack"&&Z?j:Math.min(L*.34,J*.42)*pe,tt=Dt(Math.ceil(Ge*1.8/256)*256,1024,xe),gt=Dt(Math.ceil(Ze*1.5/128)*128,768,Math.min(1024,xe)),qe=x==="showInspect"?tt>v.detailWidth:gt>v.tableWidth;v.detailWidth=tt,v.tableWidth=gt;let pt=[L,J,pe,me,ge?.left,ge?.top,ge?.width,ge?.height];(!K||pt.some((We,St)=>We!==K[St]))&&(K=pt,S.resize(L,J,pe,me,ge),ve=!0),D&&qe&&x&&x!=="showPack"&&He()}function rt(D){if(ue)return;if(Be=requestAnimationFrame(rt),Ce&&!ze&&b.size){let Ge=p.matches?0:D/1e3;if(Ge<M||Ge-M>=1/24){for(let Le of b.values())Le.visible&&Le.paint(Ge);M=Ge}}let U=Ae&&!ve&&!w&&x!=="revealPack"&&(x!=="showArena"||H.preview);if(!Ce||!be||L<1||J<1||!x||U){Oe=0;return}let G=Oe?Math.min(.2,(D-Oe)/1e3):.016;Oe=D;let ae=w;if(x==="showPack"&&!ae){let Ge=Number(A);y=p.matches?Ge:Dt(y+(Ge?1:-1)*G/.3,0,1)}let Ie=ae?.released&&!ae.done?Math.min(G,.055):G,pe=ae?.pose??null;if(ae?.released){let Ge=ae.done||p.matches?1:Dt((D-ae.releasedAt)/300,0,1);pe=Wg(ae.pose,Ge)}let j=oe;if(Qe){let Ge=H.relayFormation;Ge.progress=p.matches?1:Math.min(1,Ge.progress+Ie/.3)}if(j){let Ge=j.contactTime,Le=Math.min(j.duration,j.elapsed+Ie*1e3);j.contact=!j.impacted&&Le>=Ge,j.elapsed=j.contact?Ge:Le,j.frame=gp(j.elapsed,j.duration,p.matches?0:j.stop,j.prelude,Ge),j.e.ko&&!p.matches&&(j.frame.burst=Pv(j.frame.recovery)),j.prelude&&!j.launched&&Le>=j.launchTime&&(j.launched=!0,j.onLaunch?.()),j.contact&&(j.impacted=!0,j.onImpact())}if(S.draw(L,J,Ie,p.matches,pe,$n(y)),ve=!1,x==="showArena"&&!H.preview&&P.length>2&&h?.(S.healthAnchor,L),Qe&&H.relayFormation.progress===1){let Ge=Qe;Qe=null,Ge()}if(j&&j===oe&&(j.prelude&&!j.stripDone&&(j.onCastFrame?.(j.frame,S.cardFoot),j.stripDone=j.frame.castExit===1),j.contact=!1,j.frame.t===1&&(Re.push(j.e),oe=null,j.e.ko&&H.relayFormation?.retire(j.e.target)?Qe=j.onComplete:j.onComplete())),x==="showBinder"&&c){let[Ge,Le]=S.plinthPosition(L,J);c(Math.round(Ge),Math.round(Le))}pe?.exit===1&&!ae.done&&at()}let ft=g.signal;function Ye(D){let U=E.getBoundingClientRect();return[D.clientX-U.left,D.clientY-U.top]}function yt(D,U){if(x==="showPack"){let ae=!w&&D>=0&&U>=0?S.packSeal(L,J):null;lt()&&Wd(ae,D,U)?E.style.cursor="grab":E.style.cursor=gf(ae,D,U)?"pointer":"";return}if(x==="revealPack"){E.style.cursor=D>=0&&U>=0&&S.pick(D,U)>=0?"pointer":"";return}let G=S.hover?.(D,U)??-1;G!==I&&(I=G,(x==="showBinder"||x==="showCarousel")&&G>=0&&l?.(G))}function lt(){return t&&(i?.()??!0)}function Rt(D,U){if(!w){if(!lt())return;let j=Wd(S.packSeal(L,J),D,U,Se.lastX,Se.lastY);if(!j)return;w={origin:j,lastMotion:performance.now(),released:!1,done:!1},E.style.cursor="grabbing",s?.()}let G=w.pose;w.pose=Gg(w.pose,w.origin,D,U);let ae=w.pose.end-w.pose.start,Ie=G?ae-(G.end-G.start):0,pe=performance.now();r?.(Ie*260/Math.max(8,pe-w.lastMotion),ae),w.lastMotion=pe}async function W(D){r?.(0,1),D.released=!0,D.releasedAt=performance.now(),E.style.cursor="",(!be||!Ce)&&at();try{await t()}finally{w===D&&st()}}function Xe(){let{id:D}=Se;Se=null,E.hasPointerCapture(D)&&E.releasePointerCapture(D),W(w)}function le(){let D=Se;D&&(Se=null,E.hasPointerCapture(D.id)&&E.releasePointerCapture(D.id),x==="showCarousel"&&S.selectCarousel(k),x==="showPack"&&!w?.released&&(r?.(0,0),st(),E.style.cursor=""))}function ye(D,U,G){let ae=U-D.lastX,Ie=G-D.lastY,pe=Math.max(1,Math.ceil(Math.hypot(ae,Ie)/Math.max(12,L/30)));for(let j=1;j<=pe;j++){let Ge=D.lastX+ae*j/pe,Le=D.lastY+Ie*j/pe;if(Ge<0||Ge>=L||Le<me||Le>=J+me)continue;let Ze=S.pick(Ge,Le);Ze>=0&&!q.has(Ze)&&d?.(Ze)&&(D.flipped=!0)}}function Ke(){E.addEventListener("pointerdown",U=>{if(U.button!==0||Se||w)return;let[G,ae]=Ye(U);ae<me||ae>=me+J||(Se={id:U.pointerId,x:G,y:ae,lastX:G,lastY:ae,max:0},E.setPointerCapture(U.pointerId),Se.sweeping=x==="revealPack"&&!Z&&U.pointerType==="mouse",Se.sweeping&&ye(Se,G,ae),x==="showPack"&&(Rt(G,ae),Se.packBody=!w&&gf(S.packSeal(L,J),G,ae)))},{signal:ft}),E.addEventListener("pointermove",U=>{let[G,ae]=Ye(U);if(!Se){yt(G,ae);return}if(Se.id===U.pointerId){if(Se.max=Math.max(Se.max,Math.hypot(G-Se.x,ae-Se.y)),Se.sweeping)ye(Se,G,ae);else if(x==="showPack")(G!==Se.lastX||ae!==Se.lastY)&&Rt(G,ae),!w&&Se.packBody&&Se.max>6&&S.drag(G-Se.lastX,ae-Se.lastY);else if(x==="showCarousel"){let Ie=G-Se.x;if(!p.matches&&Math.abs(Ie)>Math.abs(ae-Se.y)){let pe=Ie>0?k===0:k===P.length-1;S.dragCarousel(Dt(Ie/(L*.42),-1,1)*(pe?.45:1))}}else S.drag(G-Se.lastX,ae-Se.lastY);Se.lastX=G,Se.lastY=ae}},{signal:ft}),E.addEventListener("pointerup",U=>{if(!Se||U.pointerId!==Se.id)return;let[G,ae]=Ye(U),Ie=Se;if(x==="showPack"&&(G!==Ie.lastX||ae!==Ie.lastY)&&Rt(G,ae),x==="showPack"&&w){Xe();return}if(Ie.sweeping&&ye(Ie,G,ae),Se=null,E.hasPointerCapture(U.pointerId)&&E.releasePointerCapture(U.pointerId),x==="showPack"){Ie.packBody&&Math.max(Ie.max,Math.hypot(G-Ie.x,ae-Ie.y))<=8&&gf(S.packSeal(L,J),G,ae)&&(A=!A);return}if(Ie.flipped)return;let pe=Math.abs(G-Ie.x),j=Math.abs(ae-Ie.y),Ge=pe>=Math.max(30,L*.08)&&pe>j*1.25;if(x==="showCarousel"){if(S.selectCarousel(k),Ge){f?.(G<Ie.x?1:-1);return}}else if(x==="revealPack"&&Z&&Ge){u?.();return}if(Math.max(Ie.max,Math.hypot(pe,j))<=10){if(x!=="revealPack"&&m?.())return;if(x==="showInspect"){a?.(S.flip());return}let Le=S.pick(G,ae);Le>=0?e?.(Le):Le===-2&&x==="showBinder"&&o?.()}},{signal:ft}),E.addEventListener("pointerleave",()=>{w||yt(-1,-1)},{signal:ft});let D=U=>{if(Se?.id!==U.pointerId)return;let G=w?.pose;if(G&&G.end>G.start&&be&&Ce&&!document.hidden){(U.type==="pointercancel"||U.buttons===0)&&Xe();return}le()};E.addEventListener("lostpointercapture",D,{signal:ft}),E.addEventListener("pointercancel",D,{signal:ft}),E.addEventListener("webglcontextlost",U=>{ue||!R||(U.preventDefault(),le(),at(),R=!1,Ee=1/0,xe=2048,S.dispose(),T(),S=Ap(E,v),K=null,ke(),He(),Ke())},{signal:ft})}Ke(),window.addEventListener("pointerup",D=>{if(D.target===E||Se?.id!==D.pointerId||!w)return;let[U,G]=Ye(D);(U!==Se.lastX||G!==Se.lastY)&&Rt(U,G),Xe()},{signal:ft,capture:!0});let $e=new ResizeObserver(()=>ke());$e.observe(n);let B=new IntersectionObserver(D=>{be=D.some(U=>U.isIntersecting),be||Te()});B.observe(n),document.addEventListener("visibilitychange",()=>{Ce=!document.hidden,Oe=0,Ce||Te()},{signal:ft}),ke(),Be=requestAnimationFrame(rt);function se(D,U,G,ae=0){if(ue)return;(D!==x||x==="showPack")&&le(),st(),A=!1,y=0,q.clear(),ie.clear();let Ie=x==="showPack"||x==="revealPack";if(D!==x&&(Oe=0),D==="showInspect")ce=[p.matches?1:G];else if(D==="revealPack"){let j=D===x&&P.length===U.length&&P.every((Ge,Le)=>Ge.id===U[Le]?.id);for(let Ge of G)q.add(Ge);j||(ce=U.map((Ge,Le)=>!p.matches&&!q.has(Le)&&Ge.foilRevealMode==="reversal"?0:1))}else ce=[];D!==x&&(I=-1),x=D,P=U,(D==="showPack"||D==="showShop")&&(ee=G),D==="showBinder"&&(F=G),D==="showCarousel"&&(k=G),oe=Qe=null,D==="showArena"&&(Re=[]),(D==="showArena"||ge||D==="showInspect"||D==="showBinder"||D==="showCarousel"||D==="revealPack"||R&&Ie!==(D==="showPack"||D==="revealPack"))&&ke(!1),et(D,ae),!R&&L>0&&J>0&&S.draw(L,J,0,p.matches)}return{get renderer(){return R?"webgl":"canvas"},setCatalogOverlay(D,U=!1){Ae=D,ze=U,Oe=0},thumbnail(D,U,G){let ae=jt(D);if(D.mystery||ae===0||ae<3&&!D.isFoil)return v.sheet("front",D,U,void 0,G);let Ie=Vi(D.id),pe=!1,j=v.sheet("front",D,U,()=>Ze(p.matches?0:performance.now()/1e3,!0),G),Ge=An(j.canvas.width,j.canvas.height),Le=Ge.getContext("2d",{alpha:!1});Le.scale(Ge.width/640,Ge.height/896);function Ze(gt,qe=!1){let pt=ae>=3||zh(gt,Ie)>=0;!pt&&!pe&&!qe||(j.drawPaper(Le,0,0,gt),pe=pt)}function tt(){_.unobserve(Ge),b.delete(Ge),j.dispose()}return Ze(p.matches?0:performance.now()/1e3,!0),b.set(Ge,{visible:!1,paint:Ze,release:tt}),_.observe(Ge),{canvas:Ge,snapshot:j.snapshot,dispose:tt}},captureInspectionOrigin(D){S.captureInspectionOrigin(D)},showBinder:(D=[],U=0)=>se("showBinder",D,U),showCarousel:(D,U,G)=>se("showCarousel",D,U,G),selectCarousel(D){x==="showCarousel"&&(k=D,S.selectCarousel(D))},showInspect(D,U=1,G=!1){z=G,se("showInspect",[D],U)},setTilt(D,U){S.setTilt(D,U)},showPack(D=1,U=1){he=Array.isArray(U)?U.map(Number).filter(G=>Number.isInteger(G)&&G>=1&&G<=4).slice(0,2):Array(Dt(Math.trunc(Number(U)||1),1,3)-1).fill(D),se("showPack",[],D)},showShop:(D,U)=>se("showShop",U,D),tearPack(D){let U=w;return!U?.released||U.done?Promise.resolve():(S.playTear?.(D),new Promise(G=>{U.resolve=G}))},clear(){ue||(le(),st(),q.clear(),ie.clear(),x="",P=[],Re=[],oe=null,ce=[],I=-1,(me||ge)&&ke(!1),S.clear())},revealPack(D,U=[],G=!1){Z=G,se("revealPack",D,U)},turnSlot(D,U=!1,G=!1){q.add(D),S.turnSlot(D,U,G)},location(D){return S.location(D)},revealFrame(D,U,G){U?ie.set(D,U):ie.delete(D),ce[D]=U?.sweep??1,S.revealFrame(D,U,G)},setFoilSweep(D,U){if(ue||x!=="showInspect"&&x!=="revealPack"||!P[D]?.isFoil)return;let G=p.matches?1:Dt(U,0,1);ce[D]=G,S.setFoilSweep(D,G)},flip(){a?.(S.flip())},showArena(D,U={}){H=!U.preview&&Ks(U.mode)?{...U,relayFormation:Cv(D)}:U,se("showArena",D)},setArenaCompact(D){x!=="showArena"||H.compact===D||(H={...H,compact:D},ke(!1),He())},attack(D,{duration:U,speed:G=1,onCastFrame:ae,onLaunch:Ie,onImpact:pe,onComplete:j}){if(H.compact){let gt=n.getBoundingClientRect();(L!==gt.width||J!==gt.height)&&ke(!1)}let Ge=D.stop/(G>1?2:1),Le=D.ko?310/G:U*hn,Ze=Le*dl/hn,tt=D.casts?.length?Af-Ze:0;oe={e:D,duration:U,stop:Ge,contactTime:Le,launchTime:Ze,prelude:tt,elapsed:-tt,frame:gp(-tt,U,Ge,tt,Le),onCastFrame:ae,onLaunch:Ie,impacted:!1,contact:!1,onImpact:pe,onComplete:j},S.attack(D,oe)},dispose(){if(!ue){ue=!0,le(),st(),g.abort(),cancelAnimationFrame(Be),$e.disconnect(),B.disconnect();for(let D of b.values())D.release();_.disconnect(),S.dispose(),v.dispose(),E.remove()}}}}return m1(HS);})();

HoloStage.catalogPrintRevision="1149d824d42da9678ed27b38d2d30e605672987f4919b32a1a3672ff2371e541";

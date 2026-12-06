/*! 嘶啦！闪卡对决 | Three.js r176 | see scene-LICENSE.txt | rebuild with npm ci && npm run build in scene/ */
var HoloStage=(()=>{var id=Object.defineProperty;var n2=Object.getOwnPropertyDescriptor;var i2=Object.getOwnPropertyNames;var s2=Object.prototype.hasOwnProperty;var r2=(n,e)=>{for(var t in e)id(n,t,{get:e[t],enumerable:!0})},a2=(n,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of i2(e))!s2.call(n,s)&&s!==t&&id(n,s,{get:()=>e[s],enumerable:!(i=n2(e,s))||i.enumerable});return n};var o2=n=>a2(id({},"__esModule",{value:!0}),n);var lT={};r2(lT,{PackRevealChoreographer:()=>Ju,arenaSlots:()=>pc,battleCasts:()=>Lm,battlePresentation:()=>Tx,classNames:()=>Ds,createRevealOverlay:()=>Qx,createStage:()=>oT,curseDescription:()=>i0,curseSpecialistWeaken:()=>n0,isDoubleReveal:()=>Xm,isFoilReveal:()=>Is,isNewReveal:()=>ju,isTeamMode:()=>Rr,matchup:()=>bo,rollFoilStat:()=>ea,teamBondProgress:()=>sd,teamBonds:()=>e0});var Rr=n=>n==="relay"||n==="cup",l2=n=>n.rarity==="N"||n.rarity==="R",c2=n=>n.rarity==="SSR"||n.rarity==="UR";var Qm={daily:"\u65E5\u5E38\u7684\u9006\u88AD",festival:"\u76DB\u5178\u4F59\u97F5",armored:"\u706B\u529B\u538B\u5236",awakened:"\u4E56\u79BB\u9886\u57DF"};function sd(n){let e=[];function t(a,o,l,c=l.length,h=2,f=""){c&&e.push({id:a,name:o,members:l.map(u=>u.id),level:c,required:h,detail:f,active:c>=h})}for(let[a,o]of Object.entries(Qm))t(a,o,n.filter(l=>l.lineage===a));if(n.length<=3){let a=new Set(n.map(h=>h.classId));t("balanced","\u4E09\u8272\u5747\u8861",n,a.size,3);let o=[];for(let h of a){let f=n.filter(u=>u.classId===h);f.length>o.length&&(o=f)}t("specialist","\u540C\u9636\u7279\u5316",o,o.length,3,o[0]?.classId);let l=Math.min(2,n.filter(l2).length),c=Number(n.some(c2));t("ace","\u738B\u724C\u5E26\u5947\u5175",n,l+c,3,`N/R ${l}/2 \xB7 SSR/UR ${c}/1`)}for(let a of new Set(n.map(o=>o.characterId))){let o=n.filter(l=>l.characterId===a);t("parallel","\u5E73\u884C\u81EA\u6211",o,new Set(o.map(l=>l.formPrefix)).size,2,o[0].characterName)}let i=new Set,s=0,r="";for(let a of new Set(n.flatMap(o=>o.characterTraits||[]))){let o=n.filter(c=>c.characterTraits?.includes(a)),l=new Set(o.map(c=>c.characterId)).size;if(l>s&&(s=l,r=a),l>=2)for(let c of o)i.add(c)}return t("partners","\u9ED8\u5951\u642D\u6863",[...i],s,2,r),e}function e0(n){let e=sd(n).filter(i=>i.active).map(({id:i,name:s,level:r,members:a})=>({id:i,name:s,level:r,members:a})),t=e.find(i=>i.level===3&&(i.id in Qm||i.id==="parallel"));return{bonds:e,bonusPercent:Math.min(3,e.length)*15,burst:t?.id||null}}var Ds={saber:"\u7834\u950B",caster:"\u9B54\u5BFC",shielder:"\u91CD\u88C5",ranger:"\u6E38\u4FA0",ex:"\u5384\u5492"},h2={saber:"caster",caster:"shielder",shielder:"ranger",ranger:"saber"};function t0(n,e){return h2[n]===e?1.25:1}var f2=20,n0=30,i0=`\u7B2C 1\u30013\u30015\u2026\u6B21\u51FA\u624B\u547D\u4E2D\u65F6\uFF0C\u4F7F\u76EE\u6807\u4E0B\u56DE\u5408\u653B\u51FB\u964D\u4F4E ${f2}%\u3002\u53EF\u51C0\u5316\uFF0C\u4E0E\u666E\u901A\u8870\u5F31\u53D6\u8F83\u5F3A\u503C\u3002`;var O0=0,Gd=1,z0=2;var Wd=1,Sh=2,Ts=3,zs=0,hi=1,qn=2,is=0,ts=1,gi=2,qd=3,Xd=4,wh=5,ns=100,V0=101,H0=102,G0=103,W0=104,Th=200,Ka=201,q0=202,X0=203,Yc=204,$c=205,Y0=206,$0=207,K0=208,Z0=209,J0=210,j0=211,Q0=212,eg=213,tg=214,Ah=0,Eh=1,Ch=2,Fr=3,Rh=4,Ph=5,Ih=6,Lh=7,Yd=0,ng=1,ig=2,ss=0,Dh=1,Uh=2,kh=3,Fh=4,Nh=5,Bh=6,Oh=7;var $d=300,Xr=301,Yr=302,zh=303,Vh=304,yl=306,or=1e3,ar=1001,Kc=1002,mi=1003,sg=1004;var _l=1005;var oi=1006,Hh=1007;var zi=1008;var rs=1009,Kd=1010,Zd=1011,Za=1012,Gh=1013,fr=1014,as=1015,vi=1016,Wh=1017,qh=1018,Ja=1020,Jd=35902,jd=1021,Qd=1022,xi=1023,Ba=1026,ja=1027,Xh=1028,Yh=1029,ep=1030,$h=1031;var Kh=1033,Ml=33776,bl=33777,Sl=33778,wl=33779,Zh=35840,Jh=35841,jh=35842,Qh=35843,ef=36196,tf=37492,nf=37496,sf=37808,rf=37809,af=37810,of=37811,lf=37812,cf=37813,hf=37814,ff=37815,uf=37816,df=37817,pf=37818,mf=37819,gf=37820,vf=37821,Tl=36492,xf=36494,yf=36495,tp=36283,_f=36284,Mf=36285,bf=36286;var Vo=2300,Zc=2301,Xc=2302,Pd=2400,Id=2401,Ld=2402;var rg=3200,ag=3201;var np=0,og=1,os="",Rn="srgb",Nr="srgb-linear",Ho="linear",jt="srgb";var Ur=7680;var Dd=519,lg=512,cg=513,hg=514,ip=515,fg=516,ug=517,dg=518,pg=519,Ud=35044,Al=35048;var sp="300 es",xs=2e3,Go=2001;var Vs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Qn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],s0=1234567,No=Math.PI/180,Oa=180/Math.PI;function $r(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Qn[n&255]+Qn[n>>8&255]+Qn[n>>16&255]+Qn[n>>24&255]+"-"+Qn[e&255]+Qn[e>>8&255]+"-"+Qn[e>>16&15|64]+Qn[e>>24&255]+"-"+Qn[t&63|128]+Qn[t>>8&255]+"-"+Qn[t>>16&255]+Qn[t>>24&255]+Qn[i&255]+Qn[i>>8&255]+Qn[i>>16&255]+Qn[i>>24&255]).toLowerCase()}function Vt(n,e,t){return Math.max(e,Math.min(t,n))}function rp(n,e){return(n%e+e)%e}function u2(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function d2(n,e,t){return n!==e?(t-n)/(e-n):0}function Bo(n,e,t){return(1-t)*n+t*e}function p2(n,e,t,i){return Bo(n,e,1-Math.exp(-t*i))}function m2(n,e=1){return e-Math.abs(rp(n,e*2)-e)}function g2(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function v2(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function x2(n,e){return n+Math.floor(Math.random()*(e-n+1))}function y2(n,e){return n+Math.random()*(e-n)}function _2(n){return n*(.5-Math.random())}function M2(n){n!==void 0&&(s0=n);let e=s0+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function b2(n){return n*No}function S2(n){return n*Oa}function w2(n){return(n&n-1)===0&&n!==0}function T2(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function A2(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function E2(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),h=a((e+i)/2),f=r((e-i)/2),u=a((e-i)/2),d=r((i-e)/2),p=a((i-e)/2);switch(s){case"XYX":n.set(o*h,l*f,l*u,o*c);break;case"YZY":n.set(l*u,o*h,l*f,o*c);break;case"ZXZ":n.set(l*f,l*u,o*h,o*c);break;case"XZX":n.set(o*h,l*p,l*d,o*c);break;case"YXY":n.set(l*d,o*h,l*p,o*c);break;case"ZYZ":n.set(l*p,l*d,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Fa(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ai(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Qa={DEG2RAD:No,RAD2DEG:Oa,generateUUID:$r,clamp:Vt,euclideanModulo:rp,mapLinear:u2,inverseLerp:d2,lerp:Bo,damp:p2,pingpong:m2,smoothstep:g2,smootherstep:v2,randInt:x2,randFloat:y2,randFloatSpread:_2,seededRandom:M2,degToRad:b2,radToDeg:S2,isPowerOfTwo:w2,ceilPowerOfTwo:T2,floorPowerOfTwo:A2,setQuaternionFromProperEuler:E2,normalize:ai,denormalize:Fa},De=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Vt(this.x,e.x,t.x),this.y=Vt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Vt(this.x,e,t),this.y=Vt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Vt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Vt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ft=class n{constructor(e,t,i,s,r,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],f=i[7],u=i[2],d=i[5],p=i[8],v=s[0],m=s[3],g=s[6],w=s[1],M=s[4],x=s[7],P=s[2],S=s[5],b=s[8];return r[0]=a*v+o*w+l*P,r[3]=a*m+o*M+l*S,r[6]=a*g+o*x+l*b,r[1]=c*v+h*w+f*P,r[4]=c*m+h*M+f*S,r[7]=c*g+h*x+f*b,r[2]=u*v+d*w+p*P,r[5]=u*m+d*M+p*S,r[8]=u*g+d*x+p*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=h*a-o*c,u=o*l-h*r,d=c*r-a*l,p=t*f+i*u+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return e[0]=f*v,e[1]=(s*c-h*i)*v,e[2]=(o*i-s*a)*v,e[3]=u*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=d*v,e[7]=(i*l-c*t)*v,e[8]=(a*t-i*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(rd.makeScale(e,t)),this}rotate(e){return this.premultiply(rd.makeRotation(-e)),this}translate(e,t){return this.premultiply(rd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},rd=new Ft;function ap(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Wo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function mg(){let n=Wo("canvas");return n.style.display="block",n}var r0={};function El(n){n in r0||(r0[n]=!0,console.warn(n))}function gg(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function vg(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function xg(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var a0=new Ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),o0=new Ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function C2(){let n={enabled:!0,workingColorSpace:Nr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===jt&&(s.r=Os(s.r),s.g=Os(s.g),s.b=Os(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===jt&&(s.r=Na(s.r),s.g=Na(s.g),s.b=Na(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===os?Ho:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Nr]:{primaries:e,whitePoint:i,transfer:Ho,toXYZ:a0,fromXYZ:o0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Rn},outputColorSpaceConfig:{drawingBufferColorSpace:Rn}},[Rn]:{primaries:e,whitePoint:i,transfer:jt,toXYZ:a0,fromXYZ:o0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Rn}}}),n}var Yt=C2();function Os(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Na(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Sa,Jc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Sa===void 0&&(Sa=Wo("canvas")),Sa.width=e.width,Sa.height=e.height;let s=Sa.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Sa}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Wo("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Os(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Os(t[i]/255)*255):t[i]=Os(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},R2=0,za=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:R2++}),this.uuid=$r(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ad(s[a].image)):r.push(ad(s[a]))}else r=ad(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function ad(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Jc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var P2=0,li=class n extends Vs{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=ar,s=ar,r=oi,a=zi,o=xi,l=rs,c=n.DEFAULT_ANISOTROPY,h=os){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:P2++}),this.uuid=$r(),this.name="",this.source=new za(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new De(0,0),this.repeat=new De(1,1),this.center=new De(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ft,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isTextureArray=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isTextureArray=e.isTextureArray,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==$d)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case or:e.x=e.x-Math.floor(e.x);break;case ar:e.x=e.x<0?0:1;break;case Kc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case or:e.y=e.y-Math.floor(e.y);break;case ar:e.y=e.y<0?0:1;break;case Kc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};li.DEFAULT_IMAGE=null;li.DEFAULT_MAPPING=$d;li.DEFAULT_ANISOTROPY=1;var yn=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],p=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+v)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,x=(d+1)/2,P=(g+1)/2,S=(h+u)/4,b=(f+v)/4,T=(p+m)/4;return M>x&&M>P?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=S/i,r=b/i):x>P?x<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),i=S/s,r=T/s):P<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),i=b/r,s=T/r),this.set(i,s,r,t),this}let w=Math.sqrt((m-p)*(m-p)+(f-v)*(f-v)+(u-h)*(u-h));return Math.abs(w)<.001&&(w=1),this.x=(m-p)/w,this.y=(f-v)/w,this.z=(u-h)/w,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Vt(this.x,e.x,t.x),this.y=Vt(this.y,e.y,t.y),this.z=Vt(this.z,e.z,t.z),this.w=Vt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Vt(this.x,e,t),this.y=Vt(this.y,e,t),this.z=Vt(this.z,e,t),this.w=Vt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Vt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},jc=class extends Vs{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth?i.depth:1,this.scissor=new yn(0,0,e,t),this.scissorTest=!1,this.viewport=new yn(0,0,e,t);let s={width:e,height:t,depth:this.depth};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:oi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,multiview:!1},i);let r=new li(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new za(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wn=class extends jc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},qo=class extends li{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=mi,this.minFilter=mi,this.wrapR=ar,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Qc=class extends li{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=mi,this.minFilter=mi,this.wrapR=ar,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Hs=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3],u=r[a+0],d=r[a+1],p=r[a+2],v=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f;return}if(o===1){e[t+0]=u,e[t+1]=d,e[t+2]=p,e[t+3]=v;return}if(f!==v||l!==u||c!==d||h!==p){let m=1-o,g=l*u+c*d+h*p+f*v,w=g>=0?1:-1,M=1-g*g;if(M>Number.EPSILON){let P=Math.sqrt(M),S=Math.atan2(P,g*w);m=Math.sin(m*S)/P,o=Math.sin(o*S)/P}let x=o*w;if(l=l*m+u*x,c=c*m+d*x,h=h*m+p*x,f=f*m+v*x,m===1-o){let P=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=P,c*=P,h*=P,f*=P}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],f=r[a],u=r[a+1],d=r[a+2],p=r[a+3];return e[t]=o*p+h*f+l*d-c*u,e[t+1]=l*p+h*u+c*f-o*d,e[t+2]=c*p+h*d+o*u-l*f,e[t+3]=h*p-o*f-l*u-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),f=o(r/2),u=l(i/2),d=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"YZX":this._x=u*h*f+c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f-u*d*p;break;case"XZY":this._x=u*h*f-c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f+u*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],f=t[10],u=i+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(i>o&&i>f){let d=2*Math.sqrt(1+i-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-i-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-i-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Vt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let d=1-t;return this._w=d*a+t*this._w,this._x=d*i+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),f=Math.sin((1-t)*h)/c,u=Math.sin(t*h)/c;return this._w=a*f+this._w*u,this._x=i*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(l0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(l0.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*t-r*s),f=2*(r*i-a*t);return this.x=t+l*c+a*f-o*h,this.y=i+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Vt(this.x,e.x,t.x),this.y=Vt(this.y,e.y,t.y),this.z=Vt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Vt(this.x,e,t),this.y=Vt(this.y,e,t),this.z=Vt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Vt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return od.copy(this).projectOnVector(e),this.sub(od)}reflect(e){return this.sub(od.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Vt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},od=new O,l0=new Hs,ys=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ji.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ji.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ji.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ji):ji.fromBufferAttribute(r,a),ji.applyMatrix4(e.matrixWorld),this.expandByPoint(ji);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),_c.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),_c.copy(i.boundingBox)),_c.applyMatrix4(e.matrixWorld),this.union(_c)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ji),ji.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ro),Mc.subVectors(this.max,Ro),wa.subVectors(e.a,Ro),Ta.subVectors(e.b,Ro),Aa.subVectors(e.c,Ro),Qs.subVectors(Ta,wa),er.subVectors(Aa,Ta),Pr.subVectors(wa,Aa);let t=[0,-Qs.z,Qs.y,0,-er.z,er.y,0,-Pr.z,Pr.y,Qs.z,0,-Qs.x,er.z,0,-er.x,Pr.z,0,-Pr.x,-Qs.y,Qs.x,0,-er.y,er.x,0,-Pr.y,Pr.x,0];return!ld(t,wa,Ta,Aa,Mc)||(t=[1,0,0,0,1,0,0,0,1],!ld(t,wa,Ta,Aa,Mc))?!1:(bc.crossVectors(Qs,er),t=[bc.x,bc.y,bc.z],ld(t,wa,Ta,Aa,Mc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ji).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ji).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Us[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Us[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Us[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Us[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Us[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Us[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Us[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Us[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Us),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Us=[new O,new O,new O,new O,new O,new O,new O,new O],ji=new O,_c=new ys,wa=new O,Ta=new O,Aa=new O,Qs=new O,er=new O,Pr=new O,Ro=new O,Mc=new O,bc=new O,Ir=new O;function ld(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Ir.fromArray(n,r);let o=s.x*Math.abs(Ir.x)+s.y*Math.abs(Ir.y)+s.z*Math.abs(Ir.z),l=e.dot(Ir),c=t.dot(Ir),h=i.dot(Ir);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var I2=new ys,Po=new O,cd=new O,_s=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):I2.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Po.subVectors(e,this.center);let t=Po.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Po,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(cd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Po.copy(e.center).add(cd)),this.expandByPoint(Po.copy(e.center).sub(cd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},ks=new O,hd=new O,Sc=new O,tr=new O,fd=new O,wc=new O,ud=new O,Br=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ks)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ks.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ks.copy(this.origin).addScaledVector(this.direction,t),ks.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){hd.copy(e).add(t).multiplyScalar(.5),Sc.copy(t).sub(e).normalize(),tr.copy(this.origin).sub(hd);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Sc),o=tr.dot(this.direction),l=-tr.dot(Sc),c=tr.lengthSq(),h=Math.abs(1-a*a),f,u,d,p;if(h>0)if(f=a*l-o,u=a*o-l,p=r*h,f>=0)if(u>=-p)if(u<=p){let v=1/h;f*=v,u*=v,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u<=-p?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=p?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(hd).addScaledVector(Sc,u),d}intersectSphere(e,t){ks.subVectors(e.center,this.origin);let i=ks.dot(this.direction),s=ks.dot(ks)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(o=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,ks)!==null}intersectTriangle(e,t,i,s,r){fd.subVectors(t,e),wc.subVectors(i,e),ud.crossVectors(fd,wc);let a=this.direction.dot(ud),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;tr.subVectors(this.origin,e);let l=o*this.direction.dot(wc.crossVectors(tr,wc));if(l<0)return null;let c=o*this.direction.dot(fd.cross(tr));if(c<0||l+c>a)return null;let h=-o*tr.dot(ud);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Qt=class n{constructor(e,t,i,s,r,a,o,l,c,h,f,u,d,p,v,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,h,f,u,d,p,v,m)}set(e,t,i,s,r,a,o,l,c,h,f,u,d,p,v,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=f,g[14]=u,g[3]=d,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Ea.setFromMatrixColumn(e,0).length(),r=1/Ea.setFromMatrixColumn(e,1).length(),a=1/Ea.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=a*h,d=a*f,p=o*h,v=o*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=d+p*c,t[5]=u-v*c,t[9]=-o*l,t[2]=v-u*c,t[6]=p+d*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,d=l*f,p=c*h,v=c*f;t[0]=u+v*o,t[4]=p*o-d,t[8]=a*c,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=d*o-p,t[6]=v+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,d=l*f,p=c*h,v=c*f;t[0]=u-v*o,t[4]=-a*f,t[8]=p+d*o,t[1]=d+p*o,t[5]=a*h,t[9]=v-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,d=a*f,p=o*h,v=o*f;t[0]=l*h,t[4]=p*c-d,t[8]=u*c+v,t[1]=l*f,t[5]=v*c+u,t[9]=d*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,d=a*c,p=o*l,v=o*c;t[0]=l*h,t[4]=v-u*f,t[8]=p*f+d,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*f+p,t[10]=u-v*f}else if(e.order==="XZY"){let u=a*l,d=a*c,p=o*l,v=o*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=u*f+v,t[5]=a*h,t[9]=d*f-p,t[2]=p*f-d,t[6]=o*h,t[10]=v*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(L2,e,D2)}lookAt(e,t,i){let s=this.elements;return wi.subVectors(e,t),wi.lengthSq()===0&&(wi.z=1),wi.normalize(),nr.crossVectors(i,wi),nr.lengthSq()===0&&(Math.abs(i.z)===1?wi.x+=1e-4:wi.z+=1e-4,wi.normalize(),nr.crossVectors(i,wi)),nr.normalize(),Tc.crossVectors(wi,nr),s[0]=nr.x,s[4]=Tc.x,s[8]=wi.x,s[1]=nr.y,s[5]=Tc.y,s[9]=wi.y,s[2]=nr.z,s[6]=Tc.z,s[10]=wi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],f=i[5],u=i[9],d=i[13],p=i[2],v=i[6],m=i[10],g=i[14],w=i[3],M=i[7],x=i[11],P=i[15],S=s[0],b=s[4],T=s[8],y=s[12],_=s[1],A=s[5],L=s[9],D=s[13],N=s[2],B=s[6],V=s[10],Q=s[14],H=s[3],te=s[7],oe=s[11],_e=s[15];return r[0]=a*S+o*_+l*N+c*H,r[4]=a*b+o*A+l*B+c*te,r[8]=a*T+o*L+l*V+c*oe,r[12]=a*y+o*D+l*Q+c*_e,r[1]=h*S+f*_+u*N+d*H,r[5]=h*b+f*A+u*B+d*te,r[9]=h*T+f*L+u*V+d*oe,r[13]=h*y+f*D+u*Q+d*_e,r[2]=p*S+v*_+m*N+g*H,r[6]=p*b+v*A+m*B+g*te,r[10]=p*T+v*L+m*V+g*oe,r[14]=p*y+v*D+m*Q+g*_e,r[3]=w*S+M*_+x*N+P*H,r[7]=w*b+M*A+x*B+P*te,r[11]=w*T+M*L+x*V+P*oe,r[15]=w*y+M*D+x*Q+P*_e,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],f=e[6],u=e[10],d=e[14],p=e[3],v=e[7],m=e[11],g=e[15];return p*(+r*l*f-s*c*f-r*o*u+i*c*u+s*o*d-i*l*d)+v*(+t*l*d-t*c*u+r*a*u-s*a*d+s*c*h-r*l*h)+m*(+t*c*f-t*o*d-r*a*f+i*a*d+r*o*h-i*c*h)+g*(-s*o*h-t*l*f+t*o*u+s*a*f-i*a*u+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=e[9],u=e[10],d=e[11],p=e[12],v=e[13],m=e[14],g=e[15],w=f*m*c-v*u*c+v*l*d-o*m*d-f*l*g+o*u*g,M=p*u*c-h*m*c-p*l*d+a*m*d+h*l*g-a*u*g,x=h*v*c-p*f*c+p*o*d-a*v*d-h*o*g+a*f*g,P=p*f*l-h*v*l-p*o*u+a*v*u+h*o*m-a*f*m,S=t*w+i*M+s*x+r*P;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let b=1/S;return e[0]=w*b,e[1]=(v*u*r-f*m*r-v*s*d+i*m*d+f*s*g-i*u*g)*b,e[2]=(o*m*r-v*l*r+v*s*c-i*m*c-o*s*g+i*l*g)*b,e[3]=(f*l*r-o*u*r-f*s*c+i*u*c+o*s*d-i*l*d)*b,e[4]=M*b,e[5]=(h*m*r-p*u*r+p*s*d-t*m*d-h*s*g+t*u*g)*b,e[6]=(p*l*r-a*m*r-p*s*c+t*m*c+a*s*g-t*l*g)*b,e[7]=(a*u*r-h*l*r+h*s*c-t*u*c-a*s*d+t*l*d)*b,e[8]=x*b,e[9]=(p*f*r-h*v*r-p*i*d+t*v*d+h*i*g-t*f*g)*b,e[10]=(a*v*r-p*o*r+p*i*c-t*v*c-a*i*g+t*o*g)*b,e[11]=(h*o*r-a*f*r-h*i*c+t*f*c+a*i*d-t*o*d)*b,e[12]=P*b,e[13]=(h*v*s-p*f*s+p*i*u-t*v*u-h*i*m+t*f*m)*b,e[14]=(p*o*s-a*v*s-p*i*l+t*v*l+a*i*m-t*o*m)*b,e[15]=(a*f*s-h*o*s+h*i*l-t*f*l-a*i*u+t*o*u)*b,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,f=o+o,u=r*c,d=r*h,p=r*f,v=a*h,m=a*f,g=o*f,w=l*c,M=l*h,x=l*f,P=i.x,S=i.y,b=i.z;return s[0]=(1-(v+g))*P,s[1]=(d+x)*P,s[2]=(p-M)*P,s[3]=0,s[4]=(d-x)*S,s[5]=(1-(u+g))*S,s[6]=(m+w)*S,s[7]=0,s[8]=(p+M)*b,s[9]=(m-w)*b,s[10]=(1-(u+v))*b,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Ea.set(s[0],s[1],s[2]).length(),a=Ea.set(s[4],s[5],s[6]).length(),o=Ea.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Qi.copy(this);let c=1/r,h=1/a,f=1/o;return Qi.elements[0]*=c,Qi.elements[1]*=c,Qi.elements[2]*=c,Qi.elements[4]*=h,Qi.elements[5]*=h,Qi.elements[6]*=h,Qi.elements[8]*=f,Qi.elements[9]*=f,Qi.elements[10]*=f,t.setFromRotationMatrix(Qi),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=xs){let l=this.elements,c=2*r/(t-e),h=2*r/(i-s),f=(t+e)/(t-e),u=(i+s)/(i-s),d,p;if(o===xs)d=-(a+r)/(a-r),p=-2*a*r/(a-r);else if(o===Go)d=-a/(a-r),p=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=xs){let l=this.elements,c=1/(t-e),h=1/(i-s),f=1/(a-r),u=(t+e)*c,d=(i+s)*h,p,v;if(o===xs)p=(a+r)*f,v=-2*f;else if(o===Go)p=r*f,v=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=v,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Ea=new O,Qi=new Qt,L2=new O(0,0,0),D2=new O(1,1,1),nr=new O,Tc=new O,wi=new O,c0=new Qt,h0=new Hs,Ai=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Vt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Vt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Vt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Vt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Vt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Vt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return c0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(c0,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return h0.setFromEuler(this),this.setFromQuaternion(h0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ai.DEFAULT_ORDER="XYZ";var Va=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},U2=0,f0=new O,Ca=new Hs,Fs=new Qt,Ac=new O,Io=new O,k2=new O,F2=new Hs,u0=new O(1,0,0),d0=new O(0,1,0),p0=new O(0,0,1),m0={type:"added"},N2={type:"removed"},Ra={type:"childadded",child:null},dd={type:"childremoved",child:null},An=class n extends Vs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:U2++}),this.uuid=$r(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new O,t=new Ai,i=new Hs,s=new O(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Qt},normalMatrix:{value:new Ft}}),this.matrix=new Qt,this.matrixWorld=new Qt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Va,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ca.setFromAxisAngle(e,t),this.quaternion.multiply(Ca),this}rotateOnWorldAxis(e,t){return Ca.setFromAxisAngle(e,t),this.quaternion.premultiply(Ca),this}rotateX(e){return this.rotateOnAxis(u0,e)}rotateY(e){return this.rotateOnAxis(d0,e)}rotateZ(e){return this.rotateOnAxis(p0,e)}translateOnAxis(e,t){return f0.copy(e).applyQuaternion(this.quaternion),this.position.add(f0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(u0,e)}translateY(e){return this.translateOnAxis(d0,e)}translateZ(e){return this.translateOnAxis(p0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Fs.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ac.copy(e):Ac.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Io.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fs.lookAt(Io,Ac,this.up):Fs.lookAt(Ac,Io,this.up),this.quaternion.setFromRotationMatrix(Fs),s&&(Fs.extractRotation(s.matrixWorld),Ca.setFromRotationMatrix(Fs),this.quaternion.premultiply(Ca.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(m0),Ra.child=e,this.dispatchEvent(Ra),Ra.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(N2),dd.child=e,this.dispatchEvent(dd),dd.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Fs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Fs.multiply(e.parent.matrixWorld)),e.applyMatrix4(Fs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(m0),Ra.child=e,this.dispatchEvent(Ra),Ra.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Io,e,k2),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Io,F2,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?{min:o.boundingBox.min.toArray(),max:o.boundingBox.max.toArray()}:void 0,boundingSphere:o.boundingSphere?{radius:o.boundingSphere.radius,center:o.boundingSphere.center.toArray()}:void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:this.boundingSphere.center.toArray(),radius:this.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:this.boundingBox.min.toArray(),max:this.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),f=a(e.shapes),u=a(e.skeletons),d=a(e.animations),p=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};An.DEFAULT_UP=new O(0,1,0);An.DEFAULT_MATRIX_AUTO_UPDATE=!0;An.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var es=new O,Ns=new O,pd=new O,Bs=new O,Pa=new O,Ia=new O,g0=new O,md=new O,gd=new O,vd=new O,xd=new yn,yd=new yn,_d=new yn,rr=class n{constructor(e=new O,t=new O,i=new O){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),es.subVectors(e,t),s.cross(es);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){es.subVectors(s,t),Ns.subVectors(i,t),pd.subVectors(e,t);let a=es.dot(es),o=es.dot(Ns),l=es.dot(pd),c=Ns.dot(Ns),h=Ns.dot(pd),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-o*h)*u,p=(a*h-o*l)*u;return r.set(1-d-p,p,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Bs)===null?!1:Bs.x>=0&&Bs.y>=0&&Bs.x+Bs.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,Bs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Bs.x),l.addScaledVector(a,Bs.y),l.addScaledVector(o,Bs.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return xd.setScalar(0),yd.setScalar(0),_d.setScalar(0),xd.fromBufferAttribute(e,t),yd.fromBufferAttribute(e,i),_d.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(xd,r.x),a.addScaledVector(yd,r.y),a.addScaledVector(_d,r.z),a}static isFrontFacing(e,t,i,s){return es.subVectors(i,t),Ns.subVectors(e,t),es.cross(Ns).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return es.subVectors(this.c,this.b),Ns.subVectors(this.a,this.b),es.cross(Ns).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Pa.subVectors(s,i),Ia.subVectors(r,i),md.subVectors(e,i);let l=Pa.dot(md),c=Ia.dot(md);if(l<=0&&c<=0)return t.copy(i);gd.subVectors(e,s);let h=Pa.dot(gd),f=Ia.dot(gd);if(h>=0&&f<=h)return t.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(i).addScaledVector(Pa,a);vd.subVectors(e,r);let d=Pa.dot(vd),p=Ia.dot(vd);if(p>=0&&d<=p)return t.copy(r);let v=d*c-l*p;if(v<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(i).addScaledVector(Ia,o);let m=h*p-d*f;if(m<=0&&f-h>=0&&d-p>=0)return g0.subVectors(r,s),o=(f-h)/(f-h+(d-p)),t.copy(s).addScaledVector(g0,o);let g=1/(m+v+u);return a=v*g,o=u*g,t.copy(i).addScaledVector(Pa,a).addScaledVector(Ia,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},yg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ir={h:0,s:0,l:0},Ec={h:0,s:0,l:0};function Md(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var mt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Rn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Yt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=Yt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Yt.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=Yt.workingColorSpace){if(e=rp(e,1),t=Vt(t,0,1),i=Vt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Md(a,r,e+1/3),this.g=Md(a,r,e),this.b=Md(a,r,e-1/3)}return Yt.toWorkingColorSpace(this,s),this}setStyle(e,t=Rn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Rn){let i=yg[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Os(e.r),this.g=Os(e.g),this.b=Os(e.b),this}copyLinearToSRGB(e){return this.r=Na(e.r),this.g=Na(e.g),this.b=Na(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Rn){return Yt.fromWorkingColorSpace(ei.copy(this),e),Math.round(Vt(ei.r*255,0,255))*65536+Math.round(Vt(ei.g*255,0,255))*256+Math.round(Vt(ei.b*255,0,255))}getHexString(e=Rn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Yt.workingColorSpace){Yt.fromWorkingColorSpace(ei.copy(this),t);let i=ei.r,s=ei.g,r=ei.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Yt.workingColorSpace){return Yt.fromWorkingColorSpace(ei.copy(this),t),e.r=ei.r,e.g=ei.g,e.b=ei.b,e}getStyle(e=Rn){Yt.fromWorkingColorSpace(ei.copy(this),e);let t=ei.r,i=ei.g,s=ei.b;return e!==Rn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(ir),this.setHSL(ir.h+e,ir.s+t,ir.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ir),e.getHSL(Ec);let i=Bo(ir.h,Ec.h,t),s=Bo(ir.s,Ec.s,t),r=Bo(ir.l,Ec.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ei=new mt;mt.NAMES=yg;var B2=0,Ms=class extends Vs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:B2++}),this.uuid=$r(),this.name="",this.type="Material",this.blending=ts,this.side=zs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yc,this.blendDst=$c,this.blendEquation=ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new mt(0,0,0),this.blendAlpha=0,this.depthFunc=Fr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Dd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ur,this.stencilZFail=Ur,this.stencilZPass=Ur,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ts&&(i.blending=this.blending),this.side!==zs&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Yc&&(i.blendSrc=this.blendSrc),this.blendDst!==$c&&(i.blendDst=this.blendDst),this.blendEquation!==ns&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Fr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Dd&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ur&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ur&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ur&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},on=class extends Ms{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ai,this.combine=Yd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Un=new O,Cc=new De,O2=0,Gn=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:O2++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Ud,this.updateRanges=[],this.gpuType=as,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Cc.fromBufferAttribute(this,t),Cc.applyMatrix3(e),this.setXY(t,Cc.x,Cc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Un.fromBufferAttribute(this,t),Un.applyMatrix3(e),this.setXYZ(t,Un.x,Un.y,Un.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Un.fromBufferAttribute(this,t),Un.applyMatrix4(e),this.setXYZ(t,Un.x,Un.y,Un.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Un.fromBufferAttribute(this,t),Un.applyNormalMatrix(e),this.setXYZ(t,Un.x,Un.y,Un.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Un.fromBufferAttribute(this,t),Un.transformDirection(e),this.setXYZ(t,Un.x,Un.y,Un.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Fa(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ai(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Fa(t,this.array)),t}setX(e,t){return this.normalized&&(t=ai(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Fa(t,this.array)),t}setY(e,t){return this.normalized&&(t=ai(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Fa(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ai(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Fa(t,this.array)),t}setW(e,t){return this.normalized&&(t=ai(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=ai(t,this.array),i=ai(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=ai(t,this.array),i=ai(i,this.array),s=ai(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=ai(t,this.array),i=ai(i,this.array),s=ai(s,this.array),r=ai(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ud&&(e.usage=this.usage),e}};var Xo=class extends Gn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Yo=class extends Gn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Lt=class extends Gn{constructor(e,t,i){super(new Float32Array(e),t,i)}},z2=0,Oi=new Qt,bd=new An,La=new O,Ti=new ys,Lo=new ys,Hn=new O,en=class n extends Vs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:z2++}),this.uuid=$r(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ap(e)?Yo:Xo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ft().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Oi.makeRotationFromQuaternion(e),this.applyMatrix4(Oi),this}rotateX(e){return Oi.makeRotationX(e),this.applyMatrix4(Oi),this}rotateY(e){return Oi.makeRotationY(e),this.applyMatrix4(Oi),this}rotateZ(e){return Oi.makeRotationZ(e),this.applyMatrix4(Oi),this}translate(e,t,i){return Oi.makeTranslation(e,t,i),this.applyMatrix4(Oi),this}scale(e,t,i){return Oi.makeScale(e,t,i),this.applyMatrix4(Oi),this}lookAt(e){return bd.lookAt(e),bd.updateMatrix(),this.applyMatrix4(bd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(La).negate(),this.translate(La.x,La.y,La.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Lt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ys);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Ti.setFromBufferAttribute(r),this.morphTargetsRelative?(Hn.addVectors(this.boundingBox.min,Ti.min),this.boundingBox.expandByPoint(Hn),Hn.addVectors(this.boundingBox.max,Ti.max),this.boundingBox.expandByPoint(Hn)):(this.boundingBox.expandByPoint(Ti.min),this.boundingBox.expandByPoint(Ti.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _s);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let i=this.boundingSphere.center;if(Ti.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Lo.setFromBufferAttribute(o),this.morphTargetsRelative?(Hn.addVectors(Ti.min,Lo.min),Ti.expandByPoint(Hn),Hn.addVectors(Ti.max,Lo.max),Ti.expandByPoint(Hn)):(Ti.expandByPoint(Lo.min),Ti.expandByPoint(Lo.max))}Ti.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Hn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Hn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Hn.fromBufferAttribute(o,c),l&&(La.fromBufferAttribute(e,c),Hn.add(La)),s=Math.max(s,i.distanceToSquared(Hn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Gn(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let T=0;T<i.count;T++)o[T]=new O,l[T]=new O;let c=new O,h=new O,f=new O,u=new De,d=new De,p=new De,v=new O,m=new O;function g(T,y,_){c.fromBufferAttribute(i,T),h.fromBufferAttribute(i,y),f.fromBufferAttribute(i,_),u.fromBufferAttribute(r,T),d.fromBufferAttribute(r,y),p.fromBufferAttribute(r,_),h.sub(c),f.sub(c),d.sub(u),p.sub(u);let A=1/(d.x*p.y-p.x*d.y);isFinite(A)&&(v.copy(h).multiplyScalar(p.y).addScaledVector(f,-d.y).multiplyScalar(A),m.copy(f).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(A),o[T].add(v),o[y].add(v),o[_].add(v),l[T].add(m),l[y].add(m),l[_].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let T=0,y=w.length;T<y;++T){let _=w[T],A=_.start,L=_.count;for(let D=A,N=A+L;D<N;D+=3)g(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let M=new O,x=new O,P=new O,S=new O;function b(T){P.fromBufferAttribute(s,T),S.copy(P);let y=o[T];M.copy(y),M.sub(P.multiplyScalar(P.dot(y))).normalize(),x.crossVectors(S,y);let A=x.dot(l[T])<0?-1:1;a.setXYZW(T,M.x,M.y,M.z,A)}for(let T=0,y=w.length;T<y;++T){let _=w[T],A=_.start,L=_.count;for(let D=A,N=A+L;D<N;D+=3)b(e.getX(D+0)),b(e.getX(D+1)),b(e.getX(D+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Gn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let s=new O,r=new O,a=new O,o=new O,l=new O,c=new O,h=new O,f=new O;if(e)for(let u=0,d=e.count;u<d;u+=3){let p=e.getX(u+0),v=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,d=t.count;u<d;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Hn.fromBufferAttribute(e,t),Hn.normalize(),e.setXYZ(t,Hn.x,Hn.y,Hn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),d=0,p=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*h;for(let g=0;g<h;g++)u[p++]=c[d++]}return new Gn(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=e(u,i);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},v0=new Qt,Lr=new Br,Rc=new _s,x0=new O,Pc=new O,Ic=new O,Lc=new O,Sd=new O,Dc=new O,y0=new O,Uc=new O,Jt=class extends An{constructor(e=new en,t=new on){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Dc.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],f=r[l];h!==0&&(Sd.fromBufferAttribute(f,e),a?Dc.addScaledVector(Sd,h):Dc.addScaledVector(Sd.sub(t),h))}t.add(Dc)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Rc.copy(i.boundingSphere),Rc.applyMatrix4(r),Lr.copy(e.ray).recast(e.near),!(Rc.containsPoint(Lr.origin)===!1&&(Lr.intersectSphere(Rc,x0)===null||Lr.origin.distanceToSquared(x0)>(e.far-e.near)**2))&&(v0.copy(r).invert(),Lr.copy(e.ray).applyMatrix4(v0),!(i.boundingBox!==null&&Lr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Lr)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,v=u.length;p<v;p++){let m=u[p],g=a[m.materialIndex],w=Math.max(m.start,d.start),M=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let x=w,P=M;x<P;x+=3){let S=o.getX(x),b=o.getX(x+1),T=o.getX(x+2);s=kc(this,g,e,i,c,h,f,S,b,T),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let m=p,g=v;m<g;m+=3){let w=o.getX(m),M=o.getX(m+1),x=o.getX(m+2);s=kc(this,a,e,i,c,h,f,w,M,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,v=u.length;p<v;p++){let m=u[p],g=a[m.materialIndex],w=Math.max(m.start,d.start),M=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let x=w,P=M;x<P;x+=3){let S=x,b=x+1,T=x+2;s=kc(this,g,e,i,c,h,f,S,b,T),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=p,g=v;m<g;m+=3){let w=m,M=m+1,x=m+2;s=kc(this,a,e,i,c,h,f,w,M,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function V2(n,e,t,i,s,r,a,o){let l;if(e.side===hi?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===zs,o),l===null)return null;Uc.copy(o),Uc.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Uc);return c<t.near||c>t.far?null:{distance:c,point:Uc.clone(),object:n}}function kc(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,Pc),n.getVertexPosition(l,Ic),n.getVertexPosition(c,Lc);let h=V2(n,e,t,i,Pc,Ic,Lc,y0);if(h){let f=new O;rr.getBarycoord(y0,Pc,Ic,Lc,f),s&&(h.uv=rr.getInterpolatedAttribute(s,o,l,c,f,new De)),r&&(h.uv1=rr.getInterpolatedAttribute(r,o,l,c,f,new De)),a&&(h.normal=rr.getInterpolatedAttribute(a,o,l,c,f,new O),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new O,materialIndex:0};rr.getNormal(Pc,Ic,Lc,u.normal),h.face=u,h.barycoord=f}return h}var bs=class n extends en{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,d=0;p("z","y","x",-1,-1,i,t,e,a,r,0),p("z","y","x",1,-1,i,t,-e,a,r,1),p("x","z","y",1,1,e,i,t,s,a,2),p("x","z","y",1,-1,e,i,-t,s,a,3),p("x","y","z",1,-1,e,t,i,s,r,4),p("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Lt(c,3)),this.setAttribute("normal",new Lt(h,3)),this.setAttribute("uv",new Lt(f,2));function p(v,m,g,w,M,x,P,S,b,T,y){let _=x/b,A=P/T,L=x/2,D=P/2,N=S/2,B=b+1,V=T+1,Q=0,H=0,te=new O;for(let oe=0;oe<V;oe++){let _e=oe*A-D;for(let ze=0;ze<B;ze++){let Re=ze*_-L;te[v]=Re*w,te[m]=_e*M,te[g]=N,c.push(te.x,te.y,te.z),te[v]=0,te[m]=0,te[g]=S>0?1:-1,h.push(te.x,te.y,te.z),f.push(ze/b),f.push(1-oe/T),Q+=1}}for(let oe=0;oe<T;oe++)for(let _e=0;_e<b;_e++){let ze=u+_e+B*oe,Re=u+_e+B*(oe+1),ee=u+(_e+1)+B*(oe+1),G=u+(_e+1)+B*oe;l.push(ze,Re,G),l.push(Re,ee,G),H+=6}o.addGroup(d,H,y),d+=H,u+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Kr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function ni(n){let e={};for(let t=0;t<n.length;t++){let i=Kr(n[t]);for(let s in i)e[s]=i[s]}return e}function H2(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function op(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Yt.workingColorSpace}var qs={clone:Kr,merge:ni},G2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,W2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Gt=class extends Ms{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=G2,this.fragmentShader=W2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Kr(e.uniforms),this.uniformsGroups=H2(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},$o=class extends An{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qt,this.projectionMatrix=new Qt,this.projectionMatrixInverse=new Qt,this.coordinateSystem=xs}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},sr=new O,_0=new De,M0=new De,ti=class extends $o{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Oa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(No*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Oa*2*Math.atan(Math.tan(No*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){sr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(sr.x,sr.y).multiplyScalar(-e/sr.z),sr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(sr.x,sr.y).multiplyScalar(-e/sr.z)}getViewSize(e,t){return this.getViewBounds(e,_0,M0),t.subVectors(M0,_0)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(No*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Da=-90,Ua=1,eh=class extends An{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ti(Da,Ua,e,t);s.layers=this.layers,this.add(s);let r=new ti(Da,Ua,e,t);r.layers=this.layers,this.add(r);let a=new ti(Da,Ua,e,t);a.layers=this.layers,this.add(a);let o=new ti(Da,Ua,e,t);o.layers=this.layers,this.add(o);let l=new ti(Da,Ua,e,t);l.layers=this.layers,this.add(l);let c=new ti(Da,Ua,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===xs)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Go)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(f,u,d),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Ko=class extends li{constructor(e=[],t=Xr,i,s,r,a,o,l,c,h){super(e,t,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},th=class extends Wn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Ko(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:oi}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new bs(5,5,5),r=new Gt({name:"CubemapFromEquirect",uniforms:Kr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:hi,blending:is});r.uniforms.tEquirect.value=t;let a=new Jt(s,r),o=t.minFilter;return t.minFilter===zi&&(t.minFilter=oi),new eh(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},Kt=class extends An{constructor(){super(),this.isGroup=!0,this.type="Group"}},q2={type:"move"},Ha=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Kt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Kt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Kt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,i),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&u>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(q2)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Kt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var Or=class extends An{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ai,this.environmentIntensity=1,this.environmentRotation=new Ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Ga=class extends li{constructor(e=null,t=1,i=1,s,r,a,o,l,c=mi,h=mi,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Zo=class extends Gn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ka=new Qt,b0=new Qt,Fc=[],S0=new ys,X2=new Qt,Do=new Jt,Uo=new _s,zr=class extends Jt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Zo(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,X2)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ys),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ka),S0.copy(e.boundingBox).applyMatrix4(ka),this.boundingBox.union(S0)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new _s),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ka),Uo.copy(e.boundingSphere).applyMatrix4(ka),this.boundingSphere.union(Uo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Do.geometry=this.geometry,Do.material=this.material,Do.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Uo.copy(this.boundingSphere),Uo.applyMatrix4(i),e.ray.intersectsSphere(Uo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ka),b0.multiplyMatrices(i,ka),Do.matrixWorld=b0,Do.raycast(e,Fc);for(let a=0,o=Fc.length;a<o;a++){let l=Fc[a];l.instanceId=r,l.object=this,t.push(l)}Fc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Zo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ga(new Float32Array(s*this.count),s,this.count,Xh,as));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},wd=new O,Y2=new O,$2=new Ft,vs=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=wd.subVectors(i,t).cross(Y2.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(wd),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||$2.getNormalMatrix(e),s=this.coplanarPoint(wd).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Dr=new _s,Nc=new O,Wa=class{constructor(e=new vs,t=new vs,i=new vs,s=new vs,r=new vs,a=new vs){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=xs){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],f=s[6],u=s[7],d=s[8],p=s[9],v=s[10],m=s[11],g=s[12],w=s[13],M=s[14],x=s[15];if(i[0].setComponents(l-r,u-c,m-d,x-g).normalize(),i[1].setComponents(l+r,u+c,m+d,x+g).normalize(),i[2].setComponents(l+a,u+h,m+p,x+w).normalize(),i[3].setComponents(l-a,u-h,m-p,x-w).normalize(),i[4].setComponents(l-o,u-f,m-v,x-M).normalize(),t===xs)i[5].setComponents(l+o,u+f,m+v,x+M).normalize();else if(t===Go)i[5].setComponents(o,f,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Dr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Dr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Dr)}intersectsSprite(e){return Dr.center.set(0,0,0),Dr.radius=.7071067811865476,Dr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Dr)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Nc.x=s.normal.x>0?e.max.x:e.min.x,Nc.y=s.normal.y>0?e.max.y:e.min.y,Nc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Nc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var lr=class extends Ms{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new mt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},nh=new O,ih=new O,w0=new Qt,ko=new Br,Bc=new _s,Td=new O,T0=new O,qa=class extends An{constructor(e=new en,t=new lr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)nh.fromBufferAttribute(t,s-1),ih.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=nh.distanceTo(ih);e.setAttribute("lineDistance",new Lt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Bc.copy(i.boundingSphere),Bc.applyMatrix4(s),Bc.radius+=r,e.ray.intersectsSphere(Bc)===!1)return;w0.copy(s).invert(),ko.copy(e.ray).applyMatrix4(w0);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let v=d,m=p-1;v<m;v+=c){let g=h.getX(v),w=h.getX(v+1),M=Oc(this,e,ko,l,g,w,v);M&&t.push(M)}if(this.isLineLoop){let v=h.getX(p-1),m=h.getX(d),g=Oc(this,e,ko,l,v,m,p-1);g&&t.push(g)}}else{let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let v=d,m=p-1;v<m;v+=c){let g=Oc(this,e,ko,l,v,v+1,v);g&&t.push(g)}if(this.isLineLoop){let v=Oc(this,e,ko,l,p-1,d,p-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Oc(n,e,t,i,s,r,a){let o=n.geometry.attributes.position;if(nh.fromBufferAttribute(o,s),ih.fromBufferAttribute(o,r),t.distanceSqToSegment(nh,ih,Td,T0)>i)return;Td.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Td);if(!(c<e.near||c>e.far))return{distance:c,point:T0.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var A0=new O,E0=new O,Jo=class extends qa{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)A0.fromBufferAttribute(t,s),E0.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+A0.distanceTo(E0);e.setAttribute("lineDistance",new Lt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var sh=class extends Ms{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new mt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},C0=new Qt,kd=new Br,zc=new _s,Vc=new O,jo=class extends An{constructor(e=new en,t=new sh){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),zc.copy(i.boundingSphere),zc.applyMatrix4(s),zc.radius+=r,e.ray.intersectsSphere(zc)===!1)return;C0.copy(s).invert(),kd.copy(e.ray).applyMatrix4(C0);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,f=i.attributes.position;if(c!==null){let u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=u,v=d;p<v;p++){let m=c.getX(p);Vc.fromBufferAttribute(f,m),R0(Vc,m,l,s,e,t,this)}}else{let u=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let p=u,v=d;p<v;p++)Vc.fromBufferAttribute(f,p),R0(Vc,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function R0(n,e,t,i,s,r,a){let o=kd.distanceSqToPoint(n);if(o<t){let l=new O;kd.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Ei=class extends li{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Qo=class extends li{constructor(e,t,i=fr,s,r,a,o=mi,l=mi,c,h=Ba){if(h!==Ba&&h!==ja)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super(null,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new za(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}};var Gs=class n extends en{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],p=0,v=[],m=i/2,g=0;w(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Lt(f,3)),this.setAttribute("normal",new Lt(u,3)),this.setAttribute("uv",new Lt(d,2));function w(){let x=new O,P=new O,S=0,b=(t-e)/i;for(let T=0;T<=r;T++){let y=[],_=T/r,A=_*(t-e)+e;for(let L=0;L<=s;L++){let D=L/s,N=D*l+o,B=Math.sin(N),V=Math.cos(N);P.x=A*B,P.y=-_*i+m,P.z=A*V,f.push(P.x,P.y,P.z),x.set(B,b,V).normalize(),u.push(x.x,x.y,x.z),d.push(D,1-_),y.push(p++)}v.push(y)}for(let T=0;T<s;T++)for(let y=0;y<r;y++){let _=v[y][T],A=v[y+1][T],L=v[y+1][T+1],D=v[y][T+1];(e>0||y!==0)&&(h.push(_,A,D),S+=3),(t>0||y!==r-1)&&(h.push(A,L,D),S+=3)}c.addGroup(g,S,0),g+=S}function M(x){let P=p,S=new De,b=new O,T=0,y=x===!0?e:t,_=x===!0?1:-1;for(let L=1;L<=s;L++)f.push(0,m*_,0),u.push(0,_,0),d.push(.5,.5),p++;let A=p;for(let L=0;L<=s;L++){let N=L/s*l+o,B=Math.cos(N),V=Math.sin(N);b.x=y*V,b.y=m*_,b.z=y*B,f.push(b.x,b.y,b.z),u.push(0,_,0),S.x=B*.5+.5,S.y=V*.5*_+.5,d.push(S.x,S.y),p++}for(let L=0;L<s;L++){let D=P+L,N=A+L;x===!0?h.push(N,N+1,D):h.push(N+1,N,D),T+=3}c.addGroup(g,T,x===!0?1:2),g+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},el=class n extends Gs{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},rh=class n extends en{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new Lt(r,3)),this.setAttribute("normal",new Lt(r.slice(),3)),this.setAttribute("uv",new Lt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(w){let M=new O,x=new O,P=new O;for(let S=0;S<t.length;S+=3)d(t[S+0],M),d(t[S+1],x),d(t[S+2],P),l(M,x,P,w)}function l(w,M,x,P){let S=P+1,b=[];for(let T=0;T<=S;T++){b[T]=[];let y=w.clone().lerp(x,T/S),_=M.clone().lerp(x,T/S),A=S-T;for(let L=0;L<=A;L++)L===0&&T===S?b[T][L]=y:b[T][L]=y.clone().lerp(_,L/A)}for(let T=0;T<S;T++)for(let y=0;y<2*(S-T)-1;y++){let _=Math.floor(y/2);y%2===0?(u(b[T][_+1]),u(b[T+1][_]),u(b[T][_])):(u(b[T][_+1]),u(b[T+1][_+1]),u(b[T+1][_]))}}function c(w){let M=new O;for(let x=0;x<r.length;x+=3)M.x=r[x+0],M.y=r[x+1],M.z=r[x+2],M.normalize().multiplyScalar(w),r[x+0]=M.x,r[x+1]=M.y,r[x+2]=M.z}function h(){let w=new O;for(let M=0;M<r.length;M+=3){w.x=r[M+0],w.y=r[M+1],w.z=r[M+2];let x=m(w)/2/Math.PI+.5,P=g(w)/Math.PI+.5;a.push(x,1-P)}p(),f()}function f(){for(let w=0;w<a.length;w+=6){let M=a[w+0],x=a[w+2],P=a[w+4],S=Math.max(M,x,P),b=Math.min(M,x,P);S>.9&&b<.1&&(M<.2&&(a[w+0]+=1),x<.2&&(a[w+2]+=1),P<.2&&(a[w+4]+=1))}}function u(w){r.push(w.x,w.y,w.z)}function d(w,M){let x=w*3;M.x=e[x+0],M.y=e[x+1],M.z=e[x+2]}function p(){let w=new O,M=new O,x=new O,P=new O,S=new De,b=new De,T=new De;for(let y=0,_=0;y<r.length;y+=9,_+=6){w.set(r[y+0],r[y+1],r[y+2]),M.set(r[y+3],r[y+4],r[y+5]),x.set(r[y+6],r[y+7],r[y+8]),S.set(a[_+0],a[_+1]),b.set(a[_+2],a[_+3]),T.set(a[_+4],a[_+5]),P.copy(w).add(M).add(x).divideScalar(3);let A=m(P);v(S,_+0,w,A),v(b,_+2,M,A),v(T,_+4,x,A)}}function v(w,M,x,P){P<0&&w.x===1&&(a[M]=w.x-1),x.x===0&&x.z===0&&(a[M]=P/2/Math.PI+.5)}function m(w){return Math.atan2(w.z,-w.x)}function g(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var Ci=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],u=i[s+1]-h,d=(a-h)/u;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new De:new O);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new O,s=[],r=[],a=[],o=new O,l=new Qt;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new O)}r[0]=new O,a[0]=new O;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),u<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(Vt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Vt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Xa=class extends Ci{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new De){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ah=class extends Xa{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function lp(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+f)+(l-o)/f;u*=h,d*=h,s(a,o,u,d)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var Hc=new O,Ad=new lp,Ed=new lp,Cd=new lp,Ya=class extends Ci{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new O){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Hc.subVectors(s[0],s[1]).add(s[0]),c=Hc);let f=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Hc.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Hc),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),d),v=Math.pow(f.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(h),d);v<1e-4&&(v=1),p<1e-4&&(p=v),m<1e-4&&(m=v),Ad.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,p,v,m),Ed.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,p,v,m),Cd.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,p,v,m)}else this.curveType==="catmullrom"&&(Ad.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),Ed.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Cd.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return i.set(Ad.calc(l),Ed.calc(l),Cd.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new O().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function P0(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function K2(n,e){let t=1-n;return t*t*e}function Z2(n,e){return 2*(1-n)*n*e}function J2(n,e){return n*n*e}function Oo(n,e,t,i){return K2(n,e)+Z2(n,t)+J2(n,i)}function j2(n,e){let t=1-n;return t*t*t*e}function Q2(n,e){let t=1-n;return 3*t*t*n*e}function ey(n,e){return 3*(1-n)*n*n*e}function ty(n,e){return n*n*n*e}function zo(n,e,t,i,s){return j2(n,e)+Q2(n,t)+ey(n,i)+ty(n,s)}var tl=class extends Ci{constructor(e=new De,t=new De,i=new De,s=new De){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new De){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(zo(e,s.x,r.x,a.x,o.x),zo(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},oh=class extends Ci{constructor(e=new O,t=new O,i=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new O){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(zo(e,s.x,r.x,a.x,o.x),zo(e,s.y,r.y,a.y,o.y),zo(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},nl=class extends Ci{constructor(e=new De,t=new De){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new De){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new De){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},lh=class extends Ci{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},il=class extends Ci{constructor(e=new De,t=new De,i=new De){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new De){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Oo(e,s.x,r.x,a.x),Oo(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sl=class extends Ci{constructor(e=new O,t=new O,i=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new O){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Oo(e,s.x,r.x,a.x),Oo(e,s.y,r.y,a.y),Oo(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},rl=class extends Ci{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new De){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return i.set(P0(o,l.x,c.x,h.x,f.x),P0(o,l.y,c.y,h.y,f.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new De().fromArray(s))}return this}},ch=Object.freeze({__proto__:null,ArcCurve:ah,CatmullRomCurve3:Ya,CubicBezierCurve:tl,CubicBezierCurve3:oh,EllipseCurve:Xa,LineCurve:nl,LineCurve3:lh,QuadraticBezierCurve:il,QuadraticBezierCurve3:sl,SplineCurve:rl}),hh=class extends Ci{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ch[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new ch[s.type]().fromJSON(s))}return this}},al=class extends hh{constructor(e){super(),this.type="Path",this.currentPoint=new De,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new nl(this.currentPoint.clone(),new De(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new il(this.currentPoint.clone(),new De(e,t),new De(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new tl(this.currentPoint.clone(),new De(e,t),new De(i,s),new De(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new rl(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){let c=new Xa(e,t,i,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ss=class extends al{constructor(e){super(e),this.uuid=$r(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new al().fromJSON(s))}return this}};function ny(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=_g(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=oy(n,e,r,t)),n.length>80*t){o=1/0,l=1/0;let h=-1/0,f=-1/0;for(let u=t;u<s;u+=t){let d=n[u],p=n[u+1];d<o&&(o=d),p<l&&(l=p),d>h&&(h=d),p>f&&(f=p)}c=Math.max(h-o,f-l),c=c!==0?32767/c:0}return ol(r,a,t,o,l,c,0),a}function _g(n,e,t,i,s){let r;if(s===xy(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=I0(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=I0(a/i|0,n[a],n[a+1],r);return r&&$a(r,r.next)&&(cl(r),r=r.next),r}function Vr(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&($a(t,t.next)||Sn(t.prev,t,t.next)===0)){if(cl(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function ol(n,e,t,i,s,r,a){if(!n)return;!a&&r&&uy(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?sy(n,i,s,r):iy(n)){e.push(l.i,n.i,c.i),cl(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=ry(Vr(n),e),ol(n,e,t,i,s,r,2)):a===2&&ay(n,e,t,i,s,r):ol(Vr(n),e,t,i,s,r,1);break}}}function iy(n){let e=n.prev,t=n,i=n.next;if(Sn(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,h=Math.min(s,r,a),f=Math.min(o,l,c),u=Math.max(s,r,a),d=Math.max(o,l,c),p=i.next;for(;p!==e;){if(p.x>=h&&p.x<=u&&p.y>=f&&p.y<=d&&Fo(s,o,r,l,a,c,p.x,p.y)&&Sn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function sy(n,e,t,i){let s=n.prev,r=n,a=n.next;if(Sn(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,f=r.y,u=a.y,d=Math.min(o,l,c),p=Math.min(h,f,u),v=Math.max(o,l,c),m=Math.max(h,f,u),g=Fd(d,p,e,t,i),w=Fd(v,m,e,t,i),M=n.prevZ,x=n.nextZ;for(;M&&M.z>=g&&x&&x.z<=w;){if(M.x>=d&&M.x<=v&&M.y>=p&&M.y<=m&&M!==s&&M!==a&&Fo(o,h,l,f,c,u,M.x,M.y)&&Sn(M.prev,M,M.next)>=0||(M=M.prevZ,x.x>=d&&x.x<=v&&x.y>=p&&x.y<=m&&x!==s&&x!==a&&Fo(o,h,l,f,c,u,x.x,x.y)&&Sn(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;M&&M.z>=g;){if(M.x>=d&&M.x<=v&&M.y>=p&&M.y<=m&&M!==s&&M!==a&&Fo(o,h,l,f,c,u,M.x,M.y)&&Sn(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;x&&x.z<=w;){if(x.x>=d&&x.x<=v&&x.y>=p&&x.y<=m&&x!==s&&x!==a&&Fo(o,h,l,f,c,u,x.x,x.y)&&Sn(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function ry(n,e){let t=n;do{let i=t.prev,s=t.next.next;!$a(i,s)&&bg(i,t,t.next,s)&&ll(i,s)&&ll(s,i)&&(e.push(i.i,t.i,s.i),cl(t),cl(t.next),t=n=s),t=t.next}while(t!==n);return Vr(t)}function ay(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&my(a,o)){let l=Sg(a,o);a=Vr(a,a.next),l=Vr(l,l.next),ol(a,e,t,i,s,r,0),ol(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function oy(n,e,t,i){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,c=_g(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(py(c))}s.sort(ly);for(let r=0;r<s.length;r++)t=cy(s[r],t);return t}function ly(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function cy(n,e){let t=hy(n,e);if(!t)return e;let i=Sg(t,n);return Vr(i,i.next),Vr(t,t.next)}function hy(n,e){let t=e,i=n.x,s=n.y,r=-1/0,a;if($a(n,t))return t;do{if($a(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=i&&f>r&&(r=f,a=t.x<t.next.x?t:t.next,f===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&Mg(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){let f=Math.abs(s-t.y)/(i-t.x);ll(t,n)&&(f<h||f===h&&(t.x>a.x||t.x===a.x&&fy(a,t)))&&(a=t,h=f)}t=t.next}while(t!==o);return a}function fy(n,e){return Sn(n.prev,n,e.prev)<0&&Sn(e.next,n,n.next)<0}function uy(n,e,t,i){let s=n;do s.z===0&&(s.z=Fd(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,dy(s)}function dy(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function Fd(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function py(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Mg(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function Fo(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&Mg(n,e,t,i,s,r,a,o)}function my(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!gy(n,e)&&(ll(n,e)&&ll(e,n)&&vy(n,e)&&(Sn(n.prev,n,e.prev)||Sn(n,e.prev,e))||$a(n,e)&&Sn(n.prev,n,n.next)>0&&Sn(e.prev,e,e.next)>0)}function Sn(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function $a(n,e){return n.x===e.x&&n.y===e.y}function bg(n,e,t,i){let s=Wc(Sn(n,e,t)),r=Wc(Sn(n,e,i)),a=Wc(Sn(t,i,n)),o=Wc(Sn(t,i,e));return!!(s!==r&&a!==o||s===0&&Gc(n,t,e)||r===0&&Gc(n,i,e)||a===0&&Gc(t,n,i)||o===0&&Gc(t,e,i))}function Gc(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Wc(n){return n>0?1:n<0?-1:0}function gy(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&bg(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function ll(n,e){return Sn(n.prev,n,n.next)<0?Sn(n,e,n.next)>=0&&Sn(n,n.prev,e)>=0:Sn(n,e,n.prev)<0||Sn(n,n.next,e)<0}function vy(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Sg(n,e){let t=Nd(n.i,n.x,n.y),i=Nd(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function I0(n,e,t,i){let s=Nd(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function cl(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Nd(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function xy(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Bd=class{static triangulate(e,t,i=2){return ny(e,t,i)}},kr=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];L0(e),D0(i,e);let a=e.length;t.forEach(L0);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,D0(i,t[l]);let o=Bd.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function L0(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function D0(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Ws=class n extends en{constructor(e=new Ss([new De(.5,.5),new De(-.5,.5),new De(-.5,-.5),new De(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Lt(s,3)),this.setAttribute("uv",new Lt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,w=t.UVGenerator!==void 0?t.UVGenerator:yy,M,x=!1,P,S,b,T;g&&(M=g.getSpacedPoints(h),x=!0,u=!1,P=g.computeFrenetFrames(h,!1),S=new O,b=new O,T=new O),u||(m=0,d=0,p=0,v=0);let y=o.extractPoints(c),_=y.shape,A=y.holes;if(!kr.isClockWise(_)){_=_.reverse();for(let C=0,F=A.length;C<F;C++){let ne=A[C];kr.isClockWise(ne)&&(A[C]=ne.reverse())}}function D(C){let ne=10000000000000001e-36,fe=C[0];for(let se=1;se<=C.length;se++){let $e=se%C.length,ye=C[$e],I=ye.x-fe.x,E=ye.y-fe.y,j=I*I+E*E,me=Math.max(Math.abs(ye.x),Math.abs(ye.y),Math.abs(fe.x),Math.abs(fe.y)),ge=ne*me*me;if(j<=ge){C.splice($e,1),se--;continue}fe=ye}}D(_),A.forEach(D);let N=A.length,B=_;for(let C=0;C<N;C++){let F=A[C];_=_.concat(F)}function V(C,F,ne){return F||console.error("THREE.ExtrudeGeometry: vec does not exist"),C.clone().addScaledVector(F,ne)}let Q=_.length;function H(C,F,ne){let fe,se,$e,ye=C.x-F.x,I=C.y-F.y,E=ne.x-C.x,j=ne.y-C.y,me=ye*ye+I*I,ge=ye*j-I*E;if(Math.abs(ge)>Number.EPSILON){let ue=Math.sqrt(me),He=Math.sqrt(E*E+j*j),Fe=F.x-I/ue,pt=F.y+ye/ue,ct=ne.x-j/He,Ce=ne.y+E/He,Ne=((ct-Fe)*j-(Ce-pt)*E)/(ye*j-I*E);fe=Fe+ye*Ne-C.x,se=pt+I*Ne-C.y;let Ge=fe*fe+se*se;if(Ge<=2)return new De(fe,se);$e=Math.sqrt(Ge/2)}else{let ue=!1;ye>Number.EPSILON?E>Number.EPSILON&&(ue=!0):ye<-Number.EPSILON?E<-Number.EPSILON&&(ue=!0):Math.sign(I)===Math.sign(j)&&(ue=!0),ue?(fe=-I,se=ye,$e=Math.sqrt(me)):(fe=ye,se=I,$e=Math.sqrt(me/2))}return new De(fe/$e,se/$e)}let te=[];for(let C=0,F=B.length,ne=F-1,fe=C+1;C<F;C++,ne++,fe++)ne===F&&(ne=0),fe===F&&(fe=0),te[C]=H(B[C],B[ne],B[fe]);let oe=[],_e,ze=te.concat();for(let C=0,F=N;C<F;C++){let ne=A[C];_e=[];for(let fe=0,se=ne.length,$e=se-1,ye=fe+1;fe<se;fe++,$e++,ye++)$e===se&&($e=0),ye===se&&(ye=0),_e[fe]=H(ne[fe],ne[$e],ne[ye]);oe.push(_e),ze=ze.concat(_e)}let Re;if(m===0)Re=kr.triangulateShape(B,A);else{let C=[],F=[];for(let ne=0;ne<m;ne++){let fe=ne/m,se=d*Math.cos(fe*Math.PI/2),$e=p*Math.sin(fe*Math.PI/2)+v;for(let ye=0,I=B.length;ye<I;ye++){let E=V(B[ye],te[ye],$e);Ie(E.x,E.y,-se),fe===0&&C.push(E)}for(let ye=0,I=N;ye<I;ye++){let E=A[ye];_e=oe[ye];let j=[];for(let me=0,ge=E.length;me<ge;me++){let ue=V(E[me],_e[me],$e);Ie(ue.x,ue.y,-se),fe===0&&j.push(ue)}fe===0&&F.push(j)}}Re=kr.triangulateShape(C,F)}let ee=Re.length,G=p+v;for(let C=0;C<Q;C++){let F=u?V(_[C],ze[C],G):_[C];x?(b.copy(P.normals[0]).multiplyScalar(F.x),S.copy(P.binormals[0]).multiplyScalar(F.y),T.copy(M[0]).add(b).add(S),Ie(T.x,T.y,T.z)):Ie(F.x,F.y,0)}for(let C=1;C<=h;C++)for(let F=0;F<Q;F++){let ne=u?V(_[F],ze[F],G):_[F];x?(b.copy(P.normals[C]).multiplyScalar(ne.x),S.copy(P.binormals[C]).multiplyScalar(ne.y),T.copy(M[C]).add(b).add(S),Ie(T.x,T.y,T.z)):Ie(ne.x,ne.y,f/h*C)}for(let C=m-1;C>=0;C--){let F=C/m,ne=d*Math.cos(F*Math.PI/2),fe=p*Math.sin(F*Math.PI/2)+v;for(let se=0,$e=B.length;se<$e;se++){let ye=V(B[se],te[se],fe);Ie(ye.x,ye.y,f+ne)}for(let se=0,$e=A.length;se<$e;se++){let ye=A[se];_e=oe[se];for(let I=0,E=ye.length;I<E;I++){let j=V(ye[I],_e[I],fe);x?Ie(j.x,j.y+M[h-1].y,M[h-1].x+ne):Ie(j.x,j.y,f+ne)}}}le(),de();function le(){let C=s.length/3;if(u){let F=0,ne=Q*F;for(let fe=0;fe<ee;fe++){let se=Re[fe];st(se[2]+ne,se[1]+ne,se[0]+ne)}F=h+m*2,ne=Q*F;for(let fe=0;fe<ee;fe++){let se=Re[fe];st(se[0]+ne,se[1]+ne,se[2]+ne)}}else{for(let F=0;F<ee;F++){let ne=Re[F];st(ne[2],ne[1],ne[0])}for(let F=0;F<ee;F++){let ne=Re[F];st(ne[0]+Q*h,ne[1]+Q*h,ne[2]+Q*h)}}i.addGroup(C,s.length/3-C,0)}function de(){let C=s.length/3,F=0;pe(B,F),F+=B.length;for(let ne=0,fe=A.length;ne<fe;ne++){let se=A[ne];pe(se,F),F+=se.length}i.addGroup(C,s.length/3-C,1)}function pe(C,F){let ne=C.length;for(;--ne>=0;){let fe=ne,se=ne-1;se<0&&(se=C.length-1);for(let $e=0,ye=h+m*2;$e<ye;$e++){let I=Q*$e,E=Q*($e+1),j=F+fe+I,me=F+se+I,ge=F+se+E,ue=F+fe+E;xt(j,me,ge,ue)}}}function Ie(C,F,ne){l.push(C),l.push(F),l.push(ne)}function st(C,F,ne){Me(C),Me(F),Me(ne);let fe=s.length/3,se=w.generateTopUV(i,s,fe-3,fe-2,fe-1);Ee(se[0]),Ee(se[1]),Ee(se[2])}function xt(C,F,ne,fe){Me(C),Me(F),Me(fe),Me(F),Me(ne),Me(fe);let se=s.length/3,$e=w.generateSideWallUV(i,s,se-6,se-3,se-2,se-1);Ee($e[0]),Ee($e[1]),Ee($e[3]),Ee($e[1]),Ee($e[2]),Ee($e[3])}function Me(C){s.push(l[C*3+0]),s.push(l[C*3+1]),s.push(l[C*3+2])}function Ee(C){r.push(C.x),r.push(C.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return _y(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new ch[s.type]().fromJSON(s)),new n(i,e.options)}},yy={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],h=e[s*3+1];return[new De(r,a),new De(o,l),new De(c,h)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],h=e[i*3+1],f=e[i*3+2],u=e[s*3],d=e[s*3+1],p=e[s*3+2],v=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new De(a,1-l),new De(c,1-f),new De(u,1-p),new De(v,1-g)]:[new De(o,1-l),new De(h,1-f),new De(d,1-p),new De(m,1-g)]}};function _y(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Hr=class n extends rh{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},hn=class n extends en{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,f=e/o,u=t/l,d=[],p=[],v=[],m=[];for(let g=0;g<h;g++){let w=g*u-a;for(let M=0;M<c;M++){let x=M*f-r;p.push(x,-w,0),v.push(0,0,1),m.push(M/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let w=0;w<o;w++){let M=w+c*g,x=w+c*(g+1),P=w+1+c*(g+1),S=w+1+c*g;d.push(M,x,S),d.push(x,P,S)}this.setIndex(d),this.setAttribute("position",new Lt(p,3)),this.setAttribute("normal",new Lt(v,3)),this.setAttribute("uv",new Lt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},hl=class n extends en{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],h=[],f=e,u=(t-e)/s,d=new O,p=new De;for(let v=0;v<=s;v++){for(let m=0;m<=i;m++){let g=r+m/i*a;d.x=f*Math.cos(g),d.y=f*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,h.push(p.x,p.y)}f+=u}for(let v=0;v<s;v++){let m=v*(i+1);for(let g=0;g<i;g++){let w=g+m,M=w,x=w+i+1,P=w+i+2,S=w+1;o.push(M,x,S),o.push(x,P,S)}}this.setIndex(o),this.setAttribute("position",new Lt(l,3)),this.setAttribute("normal",new Lt(c,3)),this.setAttribute("uv",new Lt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var fl=class n extends en{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new O,f=new O,u=new O;for(let d=0;d<=i;d++)for(let p=0;p<=s;p++){let v=p/s*r,m=d/i*Math.PI*2;f.x=(e+t*Math.cos(m))*Math.cos(v),f.y=(e+t*Math.cos(m))*Math.sin(v),f.z=t*Math.sin(m),o.push(f.x,f.y,f.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),u.subVectors(f,h).normalize(),l.push(u.x,u.y,u.z),c.push(p/s),c.push(d/i)}for(let d=1;d<=i;d++)for(let p=1;p<=s;p++){let v=(s+1)*d+p-1,m=(s+1)*(d-1)+p-1,g=(s+1)*(d-1)+p,w=(s+1)*d+p;a.push(v,m,w),a.push(m,g,w)}this.setIndex(a),this.setAttribute("position",new Lt(o,3)),this.setAttribute("normal",new Lt(l,3)),this.setAttribute("uv",new Lt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var ul=class n extends en{constructor(e=new sl(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new O,l=new O,c=new De,h=new O,f=[],u=[],d=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new Lt(f,3)),this.setAttribute("normal",new Lt(u,3)),this.setAttribute("uv",new Lt(d,2));function v(){for(let M=0;M<t;M++)m(M);m(r===!1?t:0),w(),g()}function m(M){h=e.getPointAt(M/t,h);let x=a.normals[M],P=a.binormals[M];for(let S=0;S<=s;S++){let b=S/s*Math.PI*2,T=Math.sin(b),y=-Math.cos(b);l.x=y*x.x+T*P.x,l.y=y*x.y+T*P.y,l.z=y*x.z+T*P.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,f.push(o.x,o.y,o.z)}}function g(){for(let M=1;M<=t;M++)for(let x=1;x<=s;x++){let P=(s+1)*(M-1)+(x-1),S=(s+1)*M+(x-1),b=(s+1)*M+x,T=(s+1)*(M-1)+x;p.push(P,S,T),p.push(S,b,T)}}function w(){for(let M=0;M<=t;M++)for(let x=0;x<=s;x++)c.x=M/t,c.y=x/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new ch[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var dl=class extends Gt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ci=class extends Ms{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new mt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=np,this.normalScale=new De(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ai,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ws=class extends ci{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new De(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Vt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new mt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new mt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new mt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var fh=class extends Ms{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=rg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},uh=class extends Ms{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function qc(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function My(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Gr=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},dh=class extends Gr{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Pd,endingEnd:Pd}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Id:r=e,o=2*t-i;break;case Ld:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Id:a=e,l=2*i-t;break;case Ld:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(i-t)/(s-t),v=p*p,m=v*p,g=-u*m+2*u*v-u*p,w=(1+u)*m+(-1.5-2*u)*v+(-.5+u)*p+1,M=(-1-d)*m+(1.5+d)*v+.5*p,x=d*m-d*v;for(let P=0;P!==o;++P)r[P]=g*a[h+P]+w*a[c+P]+M*a[l+P]+x*a[f+P];return r}},ph=class extends Gr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(s-t),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},mh=class extends Gr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ri=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=qc(t,this.TimeBufferType),this.values=qc(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:qc(e.times,Array),values:qc(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new mh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ph(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new dh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Vo:t=this.InterpolantFactoryMethodDiscrete;break;case Zc:t=this.InterpolantFactoryMethodLinear;break;case Xc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vo;case this.InterpolantFactoryMethodLinear:return Zc;case this.InterpolantFactoryMethodSmooth:return Xc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&My(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Xc,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let f=o*i,u=f-i,d=f+i;for(let p=0;p!==i;++p){let v=t[f+p];if(v!==t[u+p]||v!==t[d+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*i,u=a*i;for(let d=0;d!==i;++d)t[u+d]=t[f+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Ri.prototype.ValueTypeName="";Ri.prototype.TimeBufferType=Float32Array;Ri.prototype.ValueBufferType=Float32Array;Ri.prototype.DefaultInterpolation=Zc;var cr=class extends Ri{constructor(e,t,i){super(e,t,i)}};cr.prototype.ValueTypeName="bool";cr.prototype.ValueBufferType=Array;cr.prototype.DefaultInterpolation=Vo;cr.prototype.InterpolantFactoryMethodLinear=void 0;cr.prototype.InterpolantFactoryMethodSmooth=void 0;var gh=class extends Ri{constructor(e,t,i,s){super(e,t,i,s)}};gh.prototype.ValueTypeName="color";var vh=class extends Ri{constructor(e,t,i,s){super(e,t,i,s)}};vh.prototype.ValueTypeName="number";var xh=class extends Gr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Hs.slerpFlat(r,0,a,c-o,a,c,l);return r}},pl=class extends Ri{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new xh(this.times,this.values,this.getValueSize(),e)}};pl.prototype.ValueTypeName="quaternion";pl.prototype.InterpolantFactoryMethodSmooth=void 0;var hr=class extends Ri{constructor(e,t,i){super(e,t,i)}};hr.prototype.ValueTypeName="string";hr.prototype.ValueBufferType=Array;hr.prototype.DefaultInterpolation=Vo;hr.prototype.InterpolantFactoryMethodLinear=void 0;hr.prototype.InterpolantFactoryMethodSmooth=void 0;var yh=class extends Ri{constructor(e,t,i,s){super(e,t,i,s)}};yh.prototype.ValueTypeName="vector";var _h=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null}}},wg=new _h,Mh=class{constructor(e){this.manager=e!==void 0?e:wg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Mh.DEFAULT_MATERIAL_NAME="__DEFAULT";var ml=class extends An{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new mt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},gl=class extends ml{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(An.DEFAULT_UP),this.updateMatrix(),this.groundColor=new mt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Rd=new Qt,U0=new O,k0=new O,Od=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new De(512,512),this.mapType=rs,this.map=null,this.mapPass=null,this.matrix=new Qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wa,this._frameExtents=new De(1,1),this._viewportCount=1,this._viewports=[new yn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;U0.setFromMatrixPosition(e.matrixWorld),t.position.copy(U0),k0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(k0),t.updateMatrixWorld(),Rd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Rd),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Rd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Wr=class extends $o{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},zd=class extends Od{constructor(){super(new Wr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},qr=class extends ml{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(An.DEFAULT_UP),this.updateMatrix(),this.target=new An,this.shadow=new zd}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var bh=class extends ti{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},vl=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=F0(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=F0();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function F0(){return performance.now()}var cp="\\[\\]\\.:\\/",by=new RegExp("["+cp+"]","g"),hp="[^"+cp+"]",Sy="[^"+cp.replace("\\.","")+"]",wy=/((?:WC+[\/:])*)/.source.replace("WC",hp),Ty=/(WCOD+)?/.source.replace("WCOD",Sy),Ay=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hp),Ey=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hp),Cy=new RegExp("^"+wy+Ty+Ay+Ey+"$"),Ry=["material","materials","bones","map"],Vd=class{constructor(e,t,i){let s=i||xn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},xn=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(by,"")}static parseTrackName(e){let t=Cy.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Ry.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xn.Composite=Vd;xn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xn.prototype.GetterByBindingType=[xn.prototype._getValue_direct,xn.prototype._getValue_array,xn.prototype._getValue_arrayElement,xn.prototype._getValue_toArray];xn.prototype.SetterByBindingTypeAndVersioning=[[xn.prototype._setValue_direct,xn.prototype._setValue_direct_setNeedsUpdate,xn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xn.prototype._setValue_array,xn.prototype._setValue_array_setNeedsUpdate,xn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xn.prototype._setValue_arrayElement,xn.prototype._setValue_arrayElement_setNeedsUpdate,xn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xn.prototype._setValue_fromArray,xn.prototype._setValue_fromArray_setNeedsUpdate,xn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var uT=new Float32Array(1);var N0=new Qt,xl=class{constructor(e,t,i=0,s=1/0){this.ray=new Br(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Va,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return N0.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(N0),this}intersectObject(e,t=!0,i=[]){return Hd(e,this,i,t),i.sort(B0),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Hd(e[s],this,i,t);return i.sort(B0),i}};function B0(n,e){return n.distance-e.distance}function Hd(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)Hd(r[a],e,t,!0)}}function fp(n,e,t,i){let s=Py(i);switch(t){case jd:return n*e;case Xh:return n*e/s.components*s.byteLength;case Yh:return n*e/s.components*s.byteLength;case ep:return n*e*2/s.components*s.byteLength;case $h:return n*e*2/s.components*s.byteLength;case Qd:return n*e*3/s.components*s.byteLength;case xi:return n*e*4/s.components*s.byteLength;case Kh:return n*e*4/s.components*s.byteLength;case Ml:case bl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Sl:case wl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Jh:case Qh:return Math.max(n,16)*Math.max(e,8)/4;case Zh:case jh:return Math.max(n,8)*Math.max(e,8)/2;case ef:case tf:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case nf:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case sf:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case rf:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case af:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case of:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case lf:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case cf:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case hf:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case ff:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case uf:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case df:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case pf:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case mf:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case gf:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case vf:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Tl:case xf:case yf:return Math.ceil(n/4)*Math.ceil(e/4)*16;case tp:case _f:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Mf:case bf:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Py(n){switch(n){case rs:case Kd:return{byteLength:1,components:1};case Za:case Zd:case vi:return{byteLength:2,components:1};case Wh:case qh:return{byteLength:2,components:4};case fr:case Gh:case as:return{byteLength:4,components:1};case Jd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"176"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="176");function $g(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Ly(n){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,f=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,l,c){let h=l.array,f=l.updateRanges;if(n.bindBuffer(c,o),f.length===0)n.bufferSubData(c,0,h);else{f.sort((d,p)=>d.start-p.start);let u=0;for(let d=1;d<f.length;d++){let p=f[u],v=f[d];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++u,f[u]=v)}f.length=u+1;for(let d=0,p=f.length;d<p;d++){let v=f[d];n.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Dy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Uy=`#ifdef USE_ALPHAHASH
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
#endif`,ky=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Fy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ny=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,By=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Oy=`#ifdef USE_AOMAP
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
#endif`,zy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Vy=`#ifdef USE_BATCHING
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
#endif`,Hy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Gy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Wy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Xy=`#ifdef USE_IRIDESCENCE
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
#endif`,Yy=`#ifdef USE_BUMPMAP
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
#endif`,$y=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ky=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Zy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Jy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jy=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Qy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,e_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,t_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,n_=`#define PI 3.141592653589793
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
} // validated`,i_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,s_=`vec3 transformedNormal = objectNormal;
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
#endif`,r_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,a_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,o_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,l_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,c_="gl_FragColor = linearToOutputTexel( gl_FragColor );",h_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,f_=`#ifdef USE_ENVMAP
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
#endif`,u_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,d_=`#ifdef USE_ENVMAP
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
#endif`,p_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,m_=`#ifdef USE_ENVMAP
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
#endif`,g_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,v_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,x_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,y_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,__=`#ifdef USE_GRADIENTMAP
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
}`,M_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,b_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,S_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,w_=`uniform bool receiveShadow;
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
#endif`,T_=`#ifdef USE_ENVMAP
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
#endif`,A_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,E_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,C_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,R_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,P_=`PhysicalMaterial material;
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
#endif`,I_=`struct PhysicalMaterial {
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
}`,L_=`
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
#endif`,D_=`#if defined( RE_IndirectDiffuse )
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
#endif`,U_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,k_=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,F_=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,N_=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,B_=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,O_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,z_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,V_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,H_=`#if defined( USE_POINTS_UV )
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
#endif`,G_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,W_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,q_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,X_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Y_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$_=`#ifdef USE_MORPHTARGETS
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
#endif`,K_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Z_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,J_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,j_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Q_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,eM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,tM=`#ifdef USE_NORMALMAP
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
#endif`,nM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,iM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,sM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,rM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,aM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,oM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,lM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,cM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,hM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,uM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,dM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,pM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,vM=`float getShadowMask() {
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
}`,xM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,yM=`#ifdef USE_SKINNING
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
#endif`,_M=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,MM=`#ifdef USE_SKINNING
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
#endif`,bM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,SM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,wM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,TM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,AM=`#ifdef USE_TRANSMISSION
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
#endif`,EM=`#ifdef USE_TRANSMISSION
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
#endif`,CM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,RM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,PM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,IM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,LM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,DM=`uniform sampler2D t2D;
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
}`,UM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kM=`#ifdef ENVMAP_TYPE_CUBE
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
}`,FM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,NM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,BM=`#include <common>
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
}`,OM=`#if DEPTH_PACKING == 3200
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
}`,zM=`#define DISTANCE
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
}`,VM=`#define DISTANCE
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
}`,HM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,GM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,WM=`uniform float scale;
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
}`,qM=`uniform vec3 diffuse;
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
}`,XM=`#include <common>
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
}`,YM=`uniform vec3 diffuse;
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
}`,$M=`#define LAMBERT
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
}`,KM=`#define LAMBERT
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
}`,ZM=`#define MATCAP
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
}`,JM=`#define MATCAP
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
}`,jM=`#define NORMAL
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
}`,QM=`#define NORMAL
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
}`,eb=`#define PHONG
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
}`,tb=`#define PHONG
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
}`,nb=`#define STANDARD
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
}`,ib=`#define STANDARD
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
}`,sb=`#define TOON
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
}`,rb=`#define TOON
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
}`,ab=`uniform float size;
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
}`,ob=`uniform vec3 diffuse;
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
}`,lb=`#include <common>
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
}`,cb=`uniform vec3 color;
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
}`,hb=`uniform float rotation;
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
}`,fb=`uniform vec3 diffuse;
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
}`,Ot={alphahash_fragment:Dy,alphahash_pars_fragment:Uy,alphamap_fragment:ky,alphamap_pars_fragment:Fy,alphatest_fragment:Ny,alphatest_pars_fragment:By,aomap_fragment:Oy,aomap_pars_fragment:zy,batching_pars_vertex:Vy,batching_vertex:Hy,begin_vertex:Gy,beginnormal_vertex:Wy,bsdfs:qy,iridescence_fragment:Xy,bumpmap_pars_fragment:Yy,clipping_planes_fragment:$y,clipping_planes_pars_fragment:Ky,clipping_planes_pars_vertex:Zy,clipping_planes_vertex:Jy,color_fragment:jy,color_pars_fragment:Qy,color_pars_vertex:e_,color_vertex:t_,common:n_,cube_uv_reflection_fragment:i_,defaultnormal_vertex:s_,displacementmap_pars_vertex:r_,displacementmap_vertex:a_,emissivemap_fragment:o_,emissivemap_pars_fragment:l_,colorspace_fragment:c_,colorspace_pars_fragment:h_,envmap_fragment:f_,envmap_common_pars_fragment:u_,envmap_pars_fragment:d_,envmap_pars_vertex:p_,envmap_physical_pars_fragment:T_,envmap_vertex:m_,fog_vertex:g_,fog_pars_vertex:v_,fog_fragment:x_,fog_pars_fragment:y_,gradientmap_pars_fragment:__,lightmap_pars_fragment:M_,lights_lambert_fragment:b_,lights_lambert_pars_fragment:S_,lights_pars_begin:w_,lights_toon_fragment:A_,lights_toon_pars_fragment:E_,lights_phong_fragment:C_,lights_phong_pars_fragment:R_,lights_physical_fragment:P_,lights_physical_pars_fragment:I_,lights_fragment_begin:L_,lights_fragment_maps:D_,lights_fragment_end:U_,logdepthbuf_fragment:k_,logdepthbuf_pars_fragment:F_,logdepthbuf_pars_vertex:N_,logdepthbuf_vertex:B_,map_fragment:O_,map_pars_fragment:z_,map_particle_fragment:V_,map_particle_pars_fragment:H_,metalnessmap_fragment:G_,metalnessmap_pars_fragment:W_,morphinstance_vertex:q_,morphcolor_vertex:X_,morphnormal_vertex:Y_,morphtarget_pars_vertex:$_,morphtarget_vertex:K_,normal_fragment_begin:Z_,normal_fragment_maps:J_,normal_pars_fragment:j_,normal_pars_vertex:Q_,normal_vertex:eM,normalmap_pars_fragment:tM,clearcoat_normal_fragment_begin:nM,clearcoat_normal_fragment_maps:iM,clearcoat_pars_fragment:sM,iridescence_pars_fragment:rM,opaque_fragment:aM,packing:oM,premultiplied_alpha_fragment:lM,project_vertex:cM,dithering_fragment:hM,dithering_pars_fragment:fM,roughnessmap_fragment:uM,roughnessmap_pars_fragment:dM,shadowmap_pars_fragment:pM,shadowmap_pars_vertex:mM,shadowmap_vertex:gM,shadowmask_pars_fragment:vM,skinbase_vertex:xM,skinning_pars_vertex:yM,skinning_vertex:_M,skinnormal_vertex:MM,specularmap_fragment:bM,specularmap_pars_fragment:SM,tonemapping_fragment:wM,tonemapping_pars_fragment:TM,transmission_fragment:AM,transmission_pars_fragment:EM,uv_pars_fragment:CM,uv_pars_vertex:RM,uv_vertex:PM,worldpos_vertex:IM,background_vert:LM,background_frag:DM,backgroundCube_vert:UM,backgroundCube_frag:kM,cube_vert:FM,cube_frag:NM,depth_vert:BM,depth_frag:OM,distanceRGBA_vert:zM,distanceRGBA_frag:VM,equirect_vert:HM,equirect_frag:GM,linedashed_vert:WM,linedashed_frag:qM,meshbasic_vert:XM,meshbasic_frag:YM,meshlambert_vert:$M,meshlambert_frag:KM,meshmatcap_vert:ZM,meshmatcap_frag:JM,meshnormal_vert:jM,meshnormal_frag:QM,meshphong_vert:eb,meshphong_frag:tb,meshphysical_vert:nb,meshphysical_frag:ib,meshtoon_vert:sb,meshtoon_frag:rb,points_vert:ab,points_frag:ob,shadow_vert:lb,shadow_frag:cb,sprite_vert:hb,sprite_frag:fb},at={common:{diffuse:{value:new mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ft}},envmap:{envMap:{value:null},envMapRotation:{value:new Ft},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ft},normalScale:{value:new De(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new mt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0},uvTransform:{value:new Ft}},sprite:{diffuse:{value:new mt(16777215)},opacity:{value:1},center:{value:new De(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}}},As={basic:{uniforms:ni([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.fog]),vertexShader:Ot.meshbasic_vert,fragmentShader:Ot.meshbasic_frag},lambert:{uniforms:ni([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new mt(0)}}]),vertexShader:Ot.meshlambert_vert,fragmentShader:Ot.meshlambert_frag},phong:{uniforms:ni([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new mt(0)},specular:{value:new mt(1118481)},shininess:{value:30}}]),vertexShader:Ot.meshphong_vert,fragmentShader:Ot.meshphong_frag},standard:{uniforms:ni([at.common,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.roughnessmap,at.metalnessmap,at.fog,at.lights,{emissive:{value:new mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag},toon:{uniforms:ni([at.common,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.gradientmap,at.fog,at.lights,{emissive:{value:new mt(0)}}]),vertexShader:Ot.meshtoon_vert,fragmentShader:Ot.meshtoon_frag},matcap:{uniforms:ni([at.common,at.bumpmap,at.normalmap,at.displacementmap,at.fog,{matcap:{value:null}}]),vertexShader:Ot.meshmatcap_vert,fragmentShader:Ot.meshmatcap_frag},points:{uniforms:ni([at.points,at.fog]),vertexShader:Ot.points_vert,fragmentShader:Ot.points_frag},dashed:{uniforms:ni([at.common,at.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ot.linedashed_vert,fragmentShader:Ot.linedashed_frag},depth:{uniforms:ni([at.common,at.displacementmap]),vertexShader:Ot.depth_vert,fragmentShader:Ot.depth_frag},normal:{uniforms:ni([at.common,at.bumpmap,at.normalmap,at.displacementmap,{opacity:{value:1}}]),vertexShader:Ot.meshnormal_vert,fragmentShader:Ot.meshnormal_frag},sprite:{uniforms:ni([at.sprite,at.fog]),vertexShader:Ot.sprite_vert,fragmentShader:Ot.sprite_frag},background:{uniforms:{uvTransform:{value:new Ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ot.background_vert,fragmentShader:Ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ft}},vertexShader:Ot.backgroundCube_vert,fragmentShader:Ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ot.cube_vert,fragmentShader:Ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ot.equirect_vert,fragmentShader:Ot.equirect_frag},distanceRGBA:{uniforms:ni([at.common,at.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ot.distanceRGBA_vert,fragmentShader:Ot.distanceRGBA_frag},shadow:{uniforms:ni([at.lights,at.fog,{color:{value:new mt(0)},opacity:{value:1}}]),vertexShader:Ot.shadow_vert,fragmentShader:Ot.shadow_frag}};As.physical={uniforms:ni([As.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ft},clearcoatNormalScale:{value:new De(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ft},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ft},sheen:{value:0},sheenColor:{value:new mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ft},transmissionSamplerSize:{value:new De},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ft},attenuationDistance:{value:0},attenuationColor:{value:new mt(0)},specularColor:{value:new mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ft},anisotropyVector:{value:new De},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ft}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag};var Sf={r:0,b:0,g:0},Zr=new Ai,ub=new Qt;function db(n,e,t,i,s,r,a){let o=new mt(0),l=r===!0?0:1,c,h,f=null,u=0,d=null;function p(M){let x=M.isScene===!0?M.background:null;return x&&x.isTexture&&(x=(M.backgroundBlurriness>0?t:e).get(x)),x}function v(M){let x=!1,P=p(M);P===null?g(o,l):P&&P.isColor&&(g(P,1),x=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?i.buffers.color.setClear(0,0,0,1,a):S==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(M,x){let P=p(x);P&&(P.isCubeTexture||P.mapping===yl)?(h===void 0&&(h=new Jt(new bs(1,1,1),new Gt({name:"BackgroundCubeMaterial",uniforms:Kr(As.backgroundCube.uniforms),vertexShader:As.backgroundCube.vertexShader,fragmentShader:As.backgroundCube.fragmentShader,side:hi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,b,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Zr.copy(x.backgroundRotation),Zr.x*=-1,Zr.y*=-1,Zr.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(Zr.y*=-1,Zr.z*=-1),h.material.uniforms.envMap.value=P,h.material.uniforms.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ub.makeRotationFromEuler(Zr)),h.material.toneMapped=Yt.getTransfer(P.colorSpace)!==jt,(f!==P||u!==P.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,f=P,u=P.version,d=n.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):P&&P.isTexture&&(c===void 0&&(c=new Jt(new hn(2,2),new Gt({name:"BackgroundMaterial",uniforms:Kr(As.background.uniforms),vertexShader:As.background.vertexShader,fragmentShader:As.background.fragmentShader,side:zs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=P,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=Yt.getTransfer(P.colorSpace)!==jt,P.matrixAutoUpdate===!0&&P.updateMatrix(),c.material.uniforms.uvTransform.value.copy(P.matrix),(f!==P||u!==P.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,f=P,u=P.version,d=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function g(M,x){M.getRGB(Sf,op(n)),i.buffers.color.setClear(Sf.r,Sf.g,Sf.b,x,a)}function w(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,x=1){o.set(M),l=x,g(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,g(o,l)},render:v,addToRenderList:m,dispose:w}}function pb(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(_,A,L,D,N){let B=!1,V=f(D,L,A);r!==V&&(r=V,c(r.object)),B=d(_,D,L,N),B&&p(_,D,L,N),N!==null&&e.update(N,n.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,x(_,A,L,D),N!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function l(){return n.createVertexArray()}function c(_){return n.bindVertexArray(_)}function h(_){return n.deleteVertexArray(_)}function f(_,A,L){let D=L.wireframe===!0,N=i[_.id];N===void 0&&(N={},i[_.id]=N);let B=N[A.id];B===void 0&&(B={},N[A.id]=B);let V=B[D];return V===void 0&&(V=u(l()),B[D]=V),V}function u(_){let A=[],L=[],D=[];for(let N=0;N<t;N++)A[N]=0,L[N]=0,D[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:L,attributeDivisors:D,object:_,attributes:{},index:null}}function d(_,A,L,D){let N=r.attributes,B=A.attributes,V=0,Q=L.getAttributes();for(let H in Q)if(Q[H].location>=0){let oe=N[H],_e=B[H];if(_e===void 0&&(H==="instanceMatrix"&&_.instanceMatrix&&(_e=_.instanceMatrix),H==="instanceColor"&&_.instanceColor&&(_e=_.instanceColor)),oe===void 0||oe.attribute!==_e||_e&&oe.data!==_e.data)return!0;V++}return r.attributesNum!==V||r.index!==D}function p(_,A,L,D){let N={},B=A.attributes,V=0,Q=L.getAttributes();for(let H in Q)if(Q[H].location>=0){let oe=B[H];oe===void 0&&(H==="instanceMatrix"&&_.instanceMatrix&&(oe=_.instanceMatrix),H==="instanceColor"&&_.instanceColor&&(oe=_.instanceColor));let _e={};_e.attribute=oe,oe&&oe.data&&(_e.data=oe.data),N[H]=_e,V++}r.attributes=N,r.attributesNum=V,r.index=D}function v(){let _=r.newAttributes;for(let A=0,L=_.length;A<L;A++)_[A]=0}function m(_){g(_,0)}function g(_,A){let L=r.newAttributes,D=r.enabledAttributes,N=r.attributeDivisors;L[_]=1,D[_]===0&&(n.enableVertexAttribArray(_),D[_]=1),N[_]!==A&&(n.vertexAttribDivisor(_,A),N[_]=A)}function w(){let _=r.newAttributes,A=r.enabledAttributes;for(let L=0,D=A.length;L<D;L++)A[L]!==_[L]&&(n.disableVertexAttribArray(L),A[L]=0)}function M(_,A,L,D,N,B,V){V===!0?n.vertexAttribIPointer(_,A,L,N,B):n.vertexAttribPointer(_,A,L,D,N,B)}function x(_,A,L,D){v();let N=D.attributes,B=L.getAttributes(),V=A.defaultAttributeValues;for(let Q in B){let H=B[Q];if(H.location>=0){let te=N[Q];if(te===void 0&&(Q==="instanceMatrix"&&_.instanceMatrix&&(te=_.instanceMatrix),Q==="instanceColor"&&_.instanceColor&&(te=_.instanceColor)),te!==void 0){let oe=te.normalized,_e=te.itemSize,ze=e.get(te);if(ze===void 0)continue;let Re=ze.buffer,ee=ze.type,G=ze.bytesPerElement,le=ee===n.INT||ee===n.UNSIGNED_INT||te.gpuType===Gh;if(te.isInterleavedBufferAttribute){let de=te.data,pe=de.stride,Ie=te.offset;if(de.isInstancedInterleavedBuffer){for(let st=0;st<H.locationSize;st++)g(H.location+st,de.meshPerAttribute);_.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let st=0;st<H.locationSize;st++)m(H.location+st);n.bindBuffer(n.ARRAY_BUFFER,Re);for(let st=0;st<H.locationSize;st++)M(H.location+st,_e/H.locationSize,ee,oe,pe*G,(Ie+_e/H.locationSize*st)*G,le)}else{if(te.isInstancedBufferAttribute){for(let de=0;de<H.locationSize;de++)g(H.location+de,te.meshPerAttribute);_.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let de=0;de<H.locationSize;de++)m(H.location+de);n.bindBuffer(n.ARRAY_BUFFER,Re);for(let de=0;de<H.locationSize;de++)M(H.location+de,_e/H.locationSize,ee,oe,_e*G,_e/H.locationSize*de*G,le)}}else if(V!==void 0){let oe=V[Q];if(oe!==void 0)switch(oe.length){case 2:n.vertexAttrib2fv(H.location,oe);break;case 3:n.vertexAttrib3fv(H.location,oe);break;case 4:n.vertexAttrib4fv(H.location,oe);break;default:n.vertexAttrib1fv(H.location,oe)}}}}w()}function P(){T();for(let _ in i){let A=i[_];for(let L in A){let D=A[L];for(let N in D)h(D[N].object),delete D[N];delete A[L]}delete i[_]}}function S(_){if(i[_.id]===void 0)return;let A=i[_.id];for(let L in A){let D=A[L];for(let N in D)h(D[N].object),delete D[N];delete A[L]}delete i[_.id]}function b(_){for(let A in i){let L=i[A];if(L[_.id]===void 0)continue;let D=L[_.id];for(let N in D)h(D[N].object),delete D[N];delete L[_.id]}}function T(){y(),a=!0,r!==s&&(r=s,c(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:T,resetDefaultState:y,dispose:P,releaseStatesOfGeometry:S,releaseStatesOfProgram:b,initAttributes:v,enableAttribute:m,disableUnusedAttributes:w}}function mb(n,e,t){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),t.update(h,i,1)}function a(c,h,f){f!==0&&(n.drawArraysInstanced(i,c,h,f),t.update(h,i,f))}function o(c,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,f);let d=0;for(let p=0;p<f;p++)d+=h[p];t.update(d,i,1)}function l(c,h,f,u){if(f===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<c.length;p++)a(c[p],h[p],u[p]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,h,0,u,0,f);let p=0;for(let v=0;v<f;v++)p+=h[v]*u[v];t.update(p,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function gb(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let b=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(b){return!(b!==xi&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(b){let T=b===vi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==rs&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==as&&!T)}function l(b){if(b==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.logarithmicDepthBuffer===!0,u=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),P=p>0,S=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:w,maxVaryings:M,maxFragmentUniforms:x,vertexTextures:P,maxSamples:S}}function vb(n){let e=this,t=null,i=0,s=!1,r=!1,a=new vs,o=new Ft,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||i!==0||s;return s=u,i=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,d){let p=f.clippingPlanes,v=f.clipIntersection,m=f.clipShadows,g=n.get(f);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let w=r?0:i,M=w*4,x=g.clippingState||null;l.value=x,x=h(p,u,M,d);for(let P=0;P!==M;++P)x[P]=t[P];g.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(f,u,d,p){let v=f!==null?f.length:0,m=null;if(v!==0){if(m=l.value,p!==!0||m===null){let g=d+v*4,w=u.matrixWorldInverse;o.getNormalMatrix(w),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,x=d;M!==v;++M,x+=4)a.copy(f[M]).applyMatrix4(w,o),a.normal.toArray(m,x),m[x+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function xb(n){let e=new WeakMap;function t(a,o){return o===zh?a.mapping=Xr:o===Vh&&(a.mapping=Yr),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===zh||o===Vh)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new th(l.height);return c.fromEquirectangularTexture(n,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var to=4,Tg=[.125,.215,.35,.446,.526,.582],Qr=20,up=new Wr,Ag=new mt,dp=null,pp=0,mp=0,gp=!1,jr=(1+Math.sqrt(5))/2,eo=1/jr,Eg=[new O(-jr,eo,0),new O(jr,eo,0),new O(-eo,0,jr),new O(eo,0,jr),new O(0,jr,-eo),new O(0,jr,eo),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],yb=new O,io=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=yb}=r;dp=this._renderer.getRenderTarget(),pp=this._renderer.getActiveCubeFace(),mp=this._renderer.getActiveMipmapLevel(),gp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(dp,pp,mp),this._renderer.xr.enabled=gp,e.scissorTest=!1,wf(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Xr||e.mapping===Yr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),dp=this._renderer.getRenderTarget(),pp=this._renderer.getActiveCubeFace(),mp=this._renderer.getActiveMipmapLevel(),gp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:oi,minFilter:oi,generateMipmaps:!1,type:vi,format:xi,colorSpace:Nr,depthBuffer:!1},s=Cg(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Cg(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=_b(r)),this._blurMaterial=Mb(r,e,t)}return s}_compileMaterial(e){let t=new Jt(this._lodPlanes[0],e);this._renderer.compile(t,up)}_sceneToCubeUV(e,t,i,s,r){let l=new ti(90,1,t,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,d=f.toneMapping;f.getClearColor(Ag),f.toneMapping=ss,f.autoClear=!1;let p=new on({name:"PMREM.Background",side:hi,depthWrite:!1,depthTest:!1}),v=new Jt(new bs,p),m=!1,g=e.background;g?g.isColor&&(p.color.copy(g),e.background=null,m=!0):(p.color.copy(Ag),m=!0);for(let w=0;w<6;w++){let M=w%3;M===0?(l.up.set(0,c[w],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[w],r.y,r.z)):M===1?(l.up.set(0,0,c[w]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[w],r.z)):(l.up.set(0,c[w],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[w]));let x=this._cubeSize;wf(s,M*x,w>2?x:0,x,x),f.setRenderTarget(s),m&&f.render(v,l),f.render(e,l)}v.geometry.dispose(),v.material.dispose(),f.toneMapping=d,f.autoClear=u,e.background=g}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Xr||e.mapping===Yr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pg()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Rg());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Jt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;wf(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,up)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Eg[(s-r-1)%Eg.length];this._blur(e,r-1,r,a,o)}t.autoClear=i}_blur(e,t,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new Jt(this._lodPlanes[s],c),u=c.uniforms,d=this._sizeLods[i]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Qr-1),v=r/p,m=isFinite(r)?1+Math.floor(h*v):Qr;m>Qr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Qr}`);let g=[],w=0;for(let b=0;b<Qr;++b){let T=b/v,y=Math.exp(-T*T/2);g.push(y),b===0?w+=y:b<m&&(w+=2*y)}for(let b=0;b<g.length;b++)g[b]=g[b]/w;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=g,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:M}=this;u.dTheta.value=p,u.mipInt.value=M-i;let x=this._sizeLods[s],P=3*x*(s>M-to?s-M+to:0),S=4*(this._cubeSize-x);wf(t,P,S,3*x,2*x),l.setRenderTarget(t),l.render(f,up)}};function _b(n){let e=[],t=[],i=[],s=n,r=n-to+1+Tg.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>n-to?l=Tg[a-n+to-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),h=-c,f=1+c,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,p=6,v=3,m=2,g=1,w=new Float32Array(v*p*d),M=new Float32Array(m*p*d),x=new Float32Array(g*p*d);for(let S=0;S<d;S++){let b=S%3*2/3-1,T=S>2?0:-1,y=[b,T,0,b+2/3,T,0,b+2/3,T+1,0,b,T,0,b+2/3,T+1,0,b,T+1,0];w.set(y,v*p*S),M.set(u,m*p*S);let _=[S,S,S,S,S,S];x.set(_,g*p*S)}let P=new en;P.setAttribute("position",new Gn(w,v)),P.setAttribute("uv",new Gn(M,m)),P.setAttribute("faceIndex",new Gn(x,g)),e.push(P),s>to&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Cg(n,e,t){let i=new Wn(n,e,t);return i.texture.mapping=yl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function wf(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Mb(n,e,t){let i=new Float32Array(Qr),s=new O(0,1,0);return new Gt({name:"SphericalGaussianBlur",defines:{n:Qr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ap(),fragmentShader:`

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
		`,blending:is,depthTest:!1,depthWrite:!1})}function Rg(){return new Gt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ap(),fragmentShader:`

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
		`,blending:is,depthTest:!1,depthWrite:!1})}function Pg(){return new Gt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ap(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:is,depthTest:!1,depthWrite:!1})}function Ap(){return`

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
	`}function bb(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===zh||l===Vh,h=l===Xr||l===Yr;if(c||h){let f=e.get(o),u=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return t===null&&(t=new io(n)),f=c?t.fromEquirectangular(o,f):t.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),f.texture;if(f!==void 0)return f.texture;{let d=o.image;return c&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new io(n)),f=c?t.fromEquirectangular(o):t.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function Sb(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&El("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function wb(n,e,t,i){let s={},r=new WeakMap;function a(f){let u=f.target;u.index!==null&&e.remove(u.index);for(let p in u.attributes)e.remove(u.attributes[p]);u.removeEventListener("dispose",a),delete s[u.id];let d=r.get(u);d&&(e.remove(d),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(f,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,t.memory.geometries++),u}function l(f){let u=f.attributes;for(let d in u)e.update(u[d],n.ARRAY_BUFFER)}function c(f){let u=[],d=f.index,p=f.attributes.position,v=0;if(d!==null){let w=d.array;v=d.version;for(let M=0,x=w.length;M<x;M+=3){let P=w[M+0],S=w[M+1],b=w[M+2];u.push(P,S,S,b,b,P)}}else if(p!==void 0){let w=p.array;v=p.version;for(let M=0,x=w.length/3-1;M<x;M+=3){let P=M+0,S=M+1,b=M+2;u.push(P,S,S,b,b,P)}}else return;let m=new(ap(u)?Yo:Xo)(u,1);m.version=v;let g=r.get(f);g&&e.remove(g),r.set(f,m)}function h(f){let u=r.get(f);if(u){let d=f.index;d!==null&&u.version<d.version&&c(f)}else c(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:h}}function Tb(n,e,t){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){n.drawElements(i,d,r,u*a),t.update(d,i,1)}function c(u,d,p){p!==0&&(n.drawElementsInstanced(i,d,r,u*a,p),t.update(d,i,p))}function h(u,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,p);let m=0;for(let g=0;g<p;g++)m+=d[g];t.update(m,i,1)}function f(u,d,p,v){if(p===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<u.length;g++)c(u[g]/a,d[g],v[g]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,r,u,0,v,0,p);let g=0;for(let w=0;w<p;w++)g+=d[w]*v[w];t.update(g,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function Ab(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Eb(n,e,t){let i=new WeakMap,s=new yn;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==f){let y=function(){b.dispose(),i.delete(o),o.removeEventListener("dispose",y)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],M=0;d===!0&&(M=1),p===!0&&(M=2),v===!0&&(M=3);let x=o.attributes.position.count*M,P=1;x>e.maxTextureSize&&(P=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let S=new Float32Array(x*P*4*f),b=new qo(S,x,P,f);b.type=as,b.needsUpdate=!0;let T=M*4;for(let _=0;_<f;_++){let A=m[_],L=g[_],D=w[_],N=x*P*4*_;for(let B=0;B<A.count;B++){let V=B*T;d===!0&&(s.fromBufferAttribute(A,B),S[N+V+0]=s.x,S[N+V+1]=s.y,S[N+V+2]=s.z,S[N+V+3]=0),p===!0&&(s.fromBufferAttribute(L,B),S[N+V+4]=s.x,S[N+V+5]=s.y,S[N+V+6]=s.z,S[N+V+7]=0),v===!0&&(s.fromBufferAttribute(D,B),S[N+V+8]=s.x,S[N+V+9]=s.y,S[N+V+10]=s.z,S[N+V+11]=D.itemSize===4?s.w:1)}}u={count:f,texture:b,size:new De(x,P)},i.set(o,u),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function Cb(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,f=e.get(l,h);if(s.get(f)!==c&&(e.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return f}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var Kg=new li,Ig=new Qo(1,1),Zg=new qo,Jg=new Qc,jg=new Ko,Lg=[],Dg=[],Ug=new Float32Array(16),kg=new Float32Array(9),Fg=new Float32Array(4);function so(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Lg[s];if(r===void 0&&(r=new Float32Array(s),Lg[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Nn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Bn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ef(n,e){let t=Dg[e];t===void 0&&(t=new Int32Array(e),Dg[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Rb(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Pb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nn(t,e))return;n.uniform2fv(this.addr,e),Bn(t,e)}}function Ib(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Nn(t,e))return;n.uniform3fv(this.addr,e),Bn(t,e)}}function Lb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nn(t,e))return;n.uniform4fv(this.addr,e),Bn(t,e)}}function Db(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Nn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Bn(t,e)}else{if(Nn(t,i))return;Fg.set(i),n.uniformMatrix2fv(this.addr,!1,Fg),Bn(t,i)}}function Ub(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Nn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Bn(t,e)}else{if(Nn(t,i))return;kg.set(i),n.uniformMatrix3fv(this.addr,!1,kg),Bn(t,i)}}function kb(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Nn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Bn(t,e)}else{if(Nn(t,i))return;Ug.set(i),n.uniformMatrix4fv(this.addr,!1,Ug),Bn(t,i)}}function Fb(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Nb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nn(t,e))return;n.uniform2iv(this.addr,e),Bn(t,e)}}function Bb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nn(t,e))return;n.uniform3iv(this.addr,e),Bn(t,e)}}function Ob(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nn(t,e))return;n.uniform4iv(this.addr,e),Bn(t,e)}}function zb(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Vb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nn(t,e))return;n.uniform2uiv(this.addr,e),Bn(t,e)}}function Hb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nn(t,e))return;n.uniform3uiv(this.addr,e),Bn(t,e)}}function Gb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nn(t,e))return;n.uniform4uiv(this.addr,e),Bn(t,e)}}function Wb(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Ig.compareFunction=ip,r=Ig):r=Kg,t.setTexture2D(e||r,s)}function qb(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Jg,s)}function Xb(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||jg,s)}function Yb(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Zg,s)}function $b(n){switch(n){case 5126:return Rb;case 35664:return Pb;case 35665:return Ib;case 35666:return Lb;case 35674:return Db;case 35675:return Ub;case 35676:return kb;case 5124:case 35670:return Fb;case 35667:case 35671:return Nb;case 35668:case 35672:return Bb;case 35669:case 35673:return Ob;case 5125:return zb;case 36294:return Vb;case 36295:return Hb;case 36296:return Gb;case 35678:case 36198:case 36298:case 36306:case 35682:return Wb;case 35679:case 36299:case 36307:return qb;case 35680:case 36300:case 36308:case 36293:return Xb;case 36289:case 36303:case 36311:case 36292:return Yb}}function Kb(n,e){n.uniform1fv(this.addr,e)}function Zb(n,e){let t=so(e,this.size,2);n.uniform2fv(this.addr,t)}function Jb(n,e){let t=so(e,this.size,3);n.uniform3fv(this.addr,t)}function jb(n,e){let t=so(e,this.size,4);n.uniform4fv(this.addr,t)}function Qb(n,e){let t=so(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function eS(n,e){let t=so(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function tS(n,e){let t=so(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function nS(n,e){n.uniform1iv(this.addr,e)}function iS(n,e){n.uniform2iv(this.addr,e)}function sS(n,e){n.uniform3iv(this.addr,e)}function rS(n,e){n.uniform4iv(this.addr,e)}function aS(n,e){n.uniform1uiv(this.addr,e)}function oS(n,e){n.uniform2uiv(this.addr,e)}function lS(n,e){n.uniform3uiv(this.addr,e)}function cS(n,e){n.uniform4uiv(this.addr,e)}function hS(n,e,t){let i=this.cache,s=e.length,r=Ef(t,s);Nn(i,r)||(n.uniform1iv(this.addr,r),Bn(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Kg,r[a])}function fS(n,e,t){let i=this.cache,s=e.length,r=Ef(t,s);Nn(i,r)||(n.uniform1iv(this.addr,r),Bn(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Jg,r[a])}function uS(n,e,t){let i=this.cache,s=e.length,r=Ef(t,s);Nn(i,r)||(n.uniform1iv(this.addr,r),Bn(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||jg,r[a])}function dS(n,e,t){let i=this.cache,s=e.length,r=Ef(t,s);Nn(i,r)||(n.uniform1iv(this.addr,r),Bn(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Zg,r[a])}function pS(n){switch(n){case 5126:return Kb;case 35664:return Zb;case 35665:return Jb;case 35666:return jb;case 35674:return Qb;case 35675:return eS;case 35676:return tS;case 5124:case 35670:return nS;case 35667:case 35671:return iS;case 35668:case 35672:return sS;case 35669:case 35673:return rS;case 5125:return aS;case 36294:return oS;case 36295:return lS;case 36296:return cS;case 35678:case 36198:case 36298:case 36306:case 35682:return hS;case 35679:case 36299:case 36307:return fS;case 35680:case 36300:case 36308:case 36293:return uS;case 36289:case 36303:case 36311:case 36292:return dS}}var xp=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=$b(t.type)}},yp=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=pS(t.type)}},_p=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},vp=/(\w+)(\])?(\[|\.)?/g;function Ng(n,e){n.seq.push(e),n.map[e.id]=e}function mS(n,e,t){let i=n.name,s=i.length;for(vp.lastIndex=0;;){let r=vp.exec(i),a=vp.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Ng(t,c===void 0?new xp(o,n,e):new yp(o,n,e));break}else{let f=t.map[o];f===void 0&&(f=new _p(o),Ng(t,f)),t=f}}}var no=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);mS(r,a,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function Bg(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var gS=37297,vS=0;function xS(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var Og=new Ft;function yS(n){Yt._getMatrix(Og,Yt.workingColorSpace,n);let e=`mat3( ${Og.elements.map(t=>t.toFixed(4))} )`;switch(Yt.getTransfer(n)){case Ho:return[e,"LinearTransferOETF"];case jt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function zg(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+xS(n.getShaderSource(e),a)}else return s}function _S(n,e){let t=yS(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function MS(n,e){let t;switch(e){case Dh:t="Linear";break;case Uh:t="Reinhard";break;case kh:t="Cineon";break;case Fh:t="ACESFilmic";break;case Bh:t="AgX";break;case Oh:t="Neutral";break;case Nh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Tf=new O;function bS(){Yt.getLuminanceCoefficients(Tf);let n=Tf.x.toFixed(4),e=Tf.y.toFixed(4),t=Tf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function SS(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Cl).join(`
`)}function wS(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function TS(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Cl(n){return n!==""}function Vg(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Hg(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var AS=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mp(n){return n.replace(AS,CS)}var ES=new Map;function CS(n,e){let t=Ot[e];if(t===void 0){let i=ES.get(e);if(i!==void 0)t=Ot[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Mp(t)}var RS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gg(n){return n.replace(RS,PS)}function PS(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Wg(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function IS(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Wd?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Sh?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ts&&(e="SHADOWMAP_TYPE_VSM"),e}function LS(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Xr:case Yr:e="ENVMAP_TYPE_CUBE";break;case yl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function DS(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Yr:e="ENVMAP_MODE_REFRACTION";break}return e}function US(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Yd:e="ENVMAP_BLENDING_MULTIPLY";break;case ng:e="ENVMAP_BLENDING_MIX";break;case ig:e="ENVMAP_BLENDING_ADD";break}return e}function kS(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function FS(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=IS(t),c=LS(t),h=DS(t),f=US(t),u=kS(t),d=SS(t),p=wS(r),v=s.createProgram(),m,g,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Cl).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Cl).join(`
`),g.length>0&&(g+=`
`)):(m=[Wg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Cl).join(`
`),g=[Wg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ss?"#define TONE_MAPPING":"",t.toneMapping!==ss?Ot.tonemapping_pars_fragment:"",t.toneMapping!==ss?MS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ot.colorspace_pars_fragment,_S("linearToOutputTexel",t.outputColorSpace),bS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Cl).join(`
`)),a=Mp(a),a=Vg(a,t),a=Hg(a,t),o=Mp(o),o=Vg(o,t),o=Hg(o,t),a=Gg(a),o=Gg(o),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",t.glslVersion===sp?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===sp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let M=w+m+a,x=w+g+o,P=Bg(s,s.VERTEX_SHADER,M),S=Bg(s,s.FRAGMENT_SHADER,x);s.attachShader(v,P),s.attachShader(v,S),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function b(A){if(n.debug.checkShaderErrors){let L=s.getProgramInfoLog(v).trim(),D=s.getShaderInfoLog(P).trim(),N=s.getShaderInfoLog(S).trim(),B=!0,V=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(B=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,P,S);else{let Q=zg(s,P,"vertex"),H=zg(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+L+`
`+Q+`
`+H)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(D===""||N==="")&&(V=!1);V&&(A.diagnostics={runnable:B,programLog:L,vertexShader:{log:D,prefix:m},fragmentShader:{log:N,prefix:g}})}s.deleteShader(P),s.deleteShader(S),T=new no(s,v),y=TS(s,v)}let T;this.getUniforms=function(){return T===void 0&&b(this),T};let y;this.getAttributes=function(){return y===void 0&&b(this),y};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(v,gS)),_},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=vS++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=P,this.fragmentShader=S,this}var NS=0,bp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Sp(e),t.set(e,i)),i}},Sp=class{constructor(e){this.id=NS++,this.code=e,this.usedTimes=0}};function BS(n,e,t,i,s,r,a){let o=new Va,l=new bp,c=new Set,h=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures,d=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(y){return c.add(y),y===0?"uv":`uv${y}`}function m(y,_,A,L,D){let N=L.fog,B=D.geometry,V=y.isMeshStandardMaterial?L.environment:null,Q=(y.isMeshStandardMaterial?t:e).get(y.envMap||V),H=Q&&Q.mapping===yl?Q.image.height:null,te=p[y.type];y.precision!==null&&(d=s.getMaxPrecision(y.precision),d!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",d,"instead."));let oe=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,_e=oe!==void 0?oe.length:0,ze=0;B.morphAttributes.position!==void 0&&(ze=1),B.morphAttributes.normal!==void 0&&(ze=2),B.morphAttributes.color!==void 0&&(ze=3);let Re,ee,G,le;if(te){let re=As[te];Re=re.vertexShader,ee=re.fragmentShader}else Re=y.vertexShader,ee=y.fragmentShader,l.update(y),G=l.getVertexShaderID(y),le=l.getFragmentShaderID(y);let de=n.getRenderTarget(),pe=n.state.buffers.depth.getReversed(),Ie=D.isInstancedMesh===!0,st=D.isBatchedMesh===!0,xt=!!y.map,Me=!!y.matcap,Ee=!!Q,C=!!y.aoMap,F=!!y.lightMap,ne=!!y.bumpMap,fe=!!y.normalMap,se=!!y.displacementMap,$e=!!y.emissiveMap,ye=!!y.metalnessMap,I=!!y.roughnessMap,E=y.anisotropy>0,j=y.clearcoat>0,me=y.dispersion>0,ge=y.iridescence>0,ue=y.sheen>0,He=y.transmission>0,Fe=E&&!!y.anisotropyMap,pt=j&&!!y.clearcoatMap,ct=j&&!!y.clearcoatNormalMap,Ce=j&&!!y.clearcoatRoughnessMap,Ne=ge&&!!y.iridescenceMap,Ge=ge&&!!y.iridescenceThicknessMap,ut=ue&&!!y.sheenColorMap,tt=ue&&!!y.sheenRoughnessMap,Pt=!!y.specularMap,yt=!!y.specularColorMap,Et=!!y.specularIntensityMap,Y=He&&!!y.transmissionMap,Je=He&&!!y.thicknessMap,ve=!!y.gradientMap,Ae=!!y.alphaMap,Xe=y.alphaTest>0,je=!!y.alphaHash,z=!!y.extensions,xe=ss;y.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(xe=n.toneMapping);let Se={shaderID:te,shaderType:y.type,shaderName:y.name,vertexShader:Re,fragmentShader:ee,defines:y.defines,customVertexShaderID:G,customFragmentShaderID:le,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:d,batching:st,batchingColor:st&&D._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&D.instanceColor!==null,instancingMorph:Ie&&D.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:de===null?n.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:Nr,alphaToCoverage:!!y.alphaToCoverage,map:xt,matcap:Me,envMap:Ee,envMapMode:Ee&&Q.mapping,envMapCubeUVHeight:H,aoMap:C,lightMap:F,bumpMap:ne,normalMap:fe,displacementMap:u&&se,emissiveMap:$e,normalMapObjectSpace:fe&&y.normalMapType===og,normalMapTangentSpace:fe&&y.normalMapType===np,metalnessMap:ye,roughnessMap:I,anisotropy:E,anisotropyMap:Fe,clearcoat:j,clearcoatMap:pt,clearcoatNormalMap:ct,clearcoatRoughnessMap:Ce,dispersion:me,iridescence:ge,iridescenceMap:Ne,iridescenceThicknessMap:Ge,sheen:ue,sheenColorMap:ut,sheenRoughnessMap:tt,specularMap:Pt,specularColorMap:yt,specularIntensityMap:Et,transmission:He,transmissionMap:Y,thicknessMap:Je,gradientMap:ve,opaque:y.transparent===!1&&y.blending===ts&&y.alphaToCoverage===!1,alphaMap:Ae,alphaTest:Xe,alphaHash:je,combine:y.combine,mapUv:xt&&v(y.map.channel),aoMapUv:C&&v(y.aoMap.channel),lightMapUv:F&&v(y.lightMap.channel),bumpMapUv:ne&&v(y.bumpMap.channel),normalMapUv:fe&&v(y.normalMap.channel),displacementMapUv:se&&v(y.displacementMap.channel),emissiveMapUv:$e&&v(y.emissiveMap.channel),metalnessMapUv:ye&&v(y.metalnessMap.channel),roughnessMapUv:I&&v(y.roughnessMap.channel),anisotropyMapUv:Fe&&v(y.anisotropyMap.channel),clearcoatMapUv:pt&&v(y.clearcoatMap.channel),clearcoatNormalMapUv:ct&&v(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&v(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Ne&&v(y.iridescenceMap.channel),iridescenceThicknessMapUv:Ge&&v(y.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&v(y.sheenColorMap.channel),sheenRoughnessMapUv:tt&&v(y.sheenRoughnessMap.channel),specularMapUv:Pt&&v(y.specularMap.channel),specularColorMapUv:yt&&v(y.specularColorMap.channel),specularIntensityMapUv:Et&&v(y.specularIntensityMap.channel),transmissionMapUv:Y&&v(y.transmissionMap.channel),thicknessMapUv:Je&&v(y.thicknessMap.channel),alphaMapUv:Ae&&v(y.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(fe||E),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!B.attributes.uv&&(xt||Ae),fog:!!N,useFog:y.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:pe,skinning:D.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:_e,morphTextureStride:ze,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&A.length>0,shadowMapType:n.shadowMap.type,toneMapping:xe,decodeVideoTexture:xt&&y.map.isVideoTexture===!0&&Yt.getTransfer(y.map.colorSpace)===jt,decodeVideoTextureEmissive:$e&&y.emissiveMap.isVideoTexture===!0&&Yt.getTransfer(y.emissiveMap.colorSpace)===jt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===qn,flipSided:y.side===hi,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:z&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(z&&y.extensions.multiDraw===!0||st)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Se.vertexUv1s=c.has(1),Se.vertexUv2s=c.has(2),Se.vertexUv3s=c.has(3),c.clear(),Se}function g(y){let _=[];if(y.shaderID?_.push(y.shaderID):(_.push(y.customVertexShaderID),_.push(y.customFragmentShaderID)),y.defines!==void 0)for(let A in y.defines)_.push(A),_.push(y.defines[A]);return y.isRawShaderMaterial===!1&&(w(_,y),M(_,y),_.push(n.outputColorSpace)),_.push(y.customProgramCacheKey),_.join()}function w(y,_){y.push(_.precision),y.push(_.outputColorSpace),y.push(_.envMapMode),y.push(_.envMapCubeUVHeight),y.push(_.mapUv),y.push(_.alphaMapUv),y.push(_.lightMapUv),y.push(_.aoMapUv),y.push(_.bumpMapUv),y.push(_.normalMapUv),y.push(_.displacementMapUv),y.push(_.emissiveMapUv),y.push(_.metalnessMapUv),y.push(_.roughnessMapUv),y.push(_.anisotropyMapUv),y.push(_.clearcoatMapUv),y.push(_.clearcoatNormalMapUv),y.push(_.clearcoatRoughnessMapUv),y.push(_.iridescenceMapUv),y.push(_.iridescenceThicknessMapUv),y.push(_.sheenColorMapUv),y.push(_.sheenRoughnessMapUv),y.push(_.specularMapUv),y.push(_.specularColorMapUv),y.push(_.specularIntensityMapUv),y.push(_.transmissionMapUv),y.push(_.thicknessMapUv),y.push(_.combine),y.push(_.fogExp2),y.push(_.sizeAttenuation),y.push(_.morphTargetsCount),y.push(_.morphAttributeCount),y.push(_.numDirLights),y.push(_.numPointLights),y.push(_.numSpotLights),y.push(_.numSpotLightMaps),y.push(_.numHemiLights),y.push(_.numRectAreaLights),y.push(_.numDirLightShadows),y.push(_.numPointLightShadows),y.push(_.numSpotLightShadows),y.push(_.numSpotLightShadowsWithMaps),y.push(_.numLightProbes),y.push(_.shadowMapType),y.push(_.toneMapping),y.push(_.numClippingPlanes),y.push(_.numClipIntersection),y.push(_.depthPacking)}function M(y,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),y.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reverseDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),y.push(o.mask)}function x(y){let _=p[y.type],A;if(_){let L=As[_];A=qs.clone(L.uniforms)}else A=y.uniforms;return A}function P(y,_){let A;for(let L=0,D=h.length;L<D;L++){let N=h[L];if(N.cacheKey===_){A=N,++A.usedTimes;break}}return A===void 0&&(A=new FS(n,_,y,r),h.push(A)),A}function S(y){if(--y.usedTimes===0){let _=h.indexOf(y);h[_]=h[h.length-1],h.pop(),y.destroy()}}function b(y){l.remove(y)}function T(){l.dispose()}return{getParameters:m,getProgramCacheKey:g,getUniforms:x,acquireProgram:P,releaseProgram:S,releaseShaderCache:b,programs:h,dispose:T}}function OS(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function zS(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function qg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Xg(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(f,u,d,p,v,m){let g=n[e];return g===void 0?(g={id:f.id,object:f,geometry:u,material:d,groupOrder:p,renderOrder:f.renderOrder,z:v,group:m},n[e]=g):(g.id=f.id,g.object=f,g.geometry=u,g.material=d,g.groupOrder=p,g.renderOrder=f.renderOrder,g.z=v,g.group=m),e++,g}function o(f,u,d,p,v,m){let g=a(f,u,d,p,v,m);d.transmission>0?i.push(g):d.transparent===!0?s.push(g):t.push(g)}function l(f,u,d,p,v,m){let g=a(f,u,d,p,v,m);d.transmission>0?i.unshift(g):d.transparent===!0?s.unshift(g):t.unshift(g)}function c(f,u){t.length>1&&t.sort(f||zS),i.length>1&&i.sort(u||qg),s.length>1&&s.sort(u||qg)}function h(){for(let f=e,u=n.length;f<u;f++){let d=n[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function VS(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Xg,n.set(i,[a])):s>=r.length?(a=new Xg,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function HS(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new O,color:new mt};break;case"SpotLight":t={position:new O,direction:new O,color:new mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new mt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new mt,groundColor:new mt};break;case"RectAreaLight":t={color:new mt,position:new O,halfWidth:new O,halfHeight:new O};break}return n[e.id]=t,t}}}function GS(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var WS=0;function qS(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function XS(n){let e=new HS,t=GS(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new O);let s=new O,r=new Qt,a=new Qt;function o(c){let h=0,f=0,u=0;for(let y=0;y<9;y++)i.probe[y].set(0,0,0);let d=0,p=0,v=0,m=0,g=0,w=0,M=0,x=0,P=0,S=0,b=0;c.sort(qS);for(let y=0,_=c.length;y<_;y++){let A=c[y],L=A.color,D=A.intensity,N=A.distance,B=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=L.r*D,f+=L.g*D,u+=L.b*D;else if(A.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(A.sh.coefficients[V],D);b++}else if(A.isDirectionalLight){let V=e.get(A);if(V.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let Q=A.shadow,H=t.get(A);H.shadowIntensity=Q.intensity,H.shadowBias=Q.bias,H.shadowNormalBias=Q.normalBias,H.shadowRadius=Q.radius,H.shadowMapSize=Q.mapSize,i.directionalShadow[d]=H,i.directionalShadowMap[d]=B,i.directionalShadowMatrix[d]=A.shadow.matrix,w++}i.directional[d]=V,d++}else if(A.isSpotLight){let V=e.get(A);V.position.setFromMatrixPosition(A.matrixWorld),V.color.copy(L).multiplyScalar(D),V.distance=N,V.coneCos=Math.cos(A.angle),V.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),V.decay=A.decay,i.spot[v]=V;let Q=A.shadow;if(A.map&&(i.spotLightMap[P]=A.map,P++,Q.updateMatrices(A),A.castShadow&&S++),i.spotLightMatrix[v]=Q.matrix,A.castShadow){let H=t.get(A);H.shadowIntensity=Q.intensity,H.shadowBias=Q.bias,H.shadowNormalBias=Q.normalBias,H.shadowRadius=Q.radius,H.shadowMapSize=Q.mapSize,i.spotShadow[v]=H,i.spotShadowMap[v]=B,x++}v++}else if(A.isRectAreaLight){let V=e.get(A);V.color.copy(L).multiplyScalar(D),V.halfWidth.set(A.width*.5,0,0),V.halfHeight.set(0,A.height*.5,0),i.rectArea[m]=V,m++}else if(A.isPointLight){let V=e.get(A);if(V.color.copy(A.color).multiplyScalar(A.intensity),V.distance=A.distance,V.decay=A.decay,A.castShadow){let Q=A.shadow,H=t.get(A);H.shadowIntensity=Q.intensity,H.shadowBias=Q.bias,H.shadowNormalBias=Q.normalBias,H.shadowRadius=Q.radius,H.shadowMapSize=Q.mapSize,H.shadowCameraNear=Q.camera.near,H.shadowCameraFar=Q.camera.far,i.pointShadow[p]=H,i.pointShadowMap[p]=B,i.pointShadowMatrix[p]=A.shadow.matrix,M++}i.point[p]=V,p++}else if(A.isHemisphereLight){let V=e.get(A);V.skyColor.copy(A.color).multiplyScalar(D),V.groundColor.copy(A.groundColor).multiplyScalar(D),i.hemi[g]=V,g++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=at.LTC_FLOAT_1,i.rectAreaLTC2=at.LTC_FLOAT_2):(i.rectAreaLTC1=at.LTC_HALF_1,i.rectAreaLTC2=at.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let T=i.hash;(T.directionalLength!==d||T.pointLength!==p||T.spotLength!==v||T.rectAreaLength!==m||T.hemiLength!==g||T.numDirectionalShadows!==w||T.numPointShadows!==M||T.numSpotShadows!==x||T.numSpotMaps!==P||T.numLightProbes!==b)&&(i.directional.length=d,i.spot.length=v,i.rectArea.length=m,i.point.length=p,i.hemi.length=g,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=x+P-S,i.spotLightMap.length=P,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=b,T.directionalLength=d,T.pointLength=p,T.spotLength=v,T.rectAreaLength=m,T.hemiLength=g,T.numDirectionalShadows=w,T.numPointShadows=M,T.numSpotShadows=x,T.numSpotMaps=P,T.numLightProbes=b,i.version=WS++)}function l(c,h){let f=0,u=0,d=0,p=0,v=0,m=h.matrixWorldInverse;for(let g=0,w=c.length;g<w;g++){let M=c[g];if(M.isDirectionalLight){let x=i.directional[f];x.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),f++}else if(M.isSpotLight){let x=i.spot[d];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),d++}else if(M.isRectAreaLight){let x=i.rectArea[p];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),x.halfWidth.set(M.width*.5,0,0),x.halfHeight.set(0,M.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),p++}else if(M.isPointLight){let x=i.point[u];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),u++}else if(M.isHemisphereLight){let x=i.hemi[v];x.direction.setFromMatrixPosition(M.matrixWorld),x.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:i}}function Yg(n){let e=new XS(n),t=[],i=[];function s(h){c.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function a(h){i.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function YS(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Yg(n),e.set(s,[o])):r>=a.length?(o=new Yg(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var $S=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,KS=`uniform sampler2D shadow_pass;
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
}`;function ZS(n,e,t){let i=new Wa,s=new De,r=new De,a=new yn,o=new fh({depthPacking:ag}),l=new uh,c={},h=t.maxTextureSize,f={[zs]:hi,[hi]:zs,[qn]:qn},u=new Gt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new De},radius:{value:4}},vertexShader:$S,fragmentShader:KS}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new en;p.setAttribute("position",new Gn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Jt(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Wd;let g=this.type;this.render=function(S,b,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;let y=n.getRenderTarget(),_=n.getActiveCubeFace(),A=n.getActiveMipmapLevel(),L=n.state;L.setBlending(is),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let D=g!==Ts&&this.type===Ts,N=g===Ts&&this.type!==Ts;for(let B=0,V=S.length;B<V;B++){let Q=S[B],H=Q.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let te=H.getFrameExtents();if(s.multiply(te),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/te.x),s.x=r.x*te.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/te.y),s.y=r.y*te.y,H.mapSize.y=r.y)),H.map===null||D===!0||N===!0){let _e=this.type!==Ts?{minFilter:mi,magFilter:mi}:{};H.map!==null&&H.map.dispose(),H.map=new Wn(s.x,s.y,_e),H.map.texture.name=Q.name+".shadowMap",H.camera.updateProjectionMatrix()}n.setRenderTarget(H.map),n.clear();let oe=H.getViewportCount();for(let _e=0;_e<oe;_e++){let ze=H.getViewport(_e);a.set(r.x*ze.x,r.y*ze.y,r.x*ze.z,r.y*ze.w),L.viewport(a),H.updateMatrices(Q,_e),i=H.getFrustum(),x(b,T,H.camera,Q,this.type)}H.isPointLightShadow!==!0&&this.type===Ts&&w(H,T),H.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(y,_,A)};function w(S,b){let T=e.update(v);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Wn(s.x,s.y)),u.uniforms.shadow_pass.value=S.map.texture,u.uniforms.resolution.value=S.mapSize,u.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(b,null,T,u,v,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(b,null,T,d,v,null)}function M(S,b,T,y){let _=null,A=T.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(A!==void 0)_=A;else if(_=T.isPointLight===!0?l:o,n.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let L=_.uuid,D=b.uuid,N=c[L];N===void 0&&(N={},c[L]=N);let B=N[D];B===void 0&&(B=_.clone(),N[D]=B,b.addEventListener("dispose",P)),_=B}if(_.visible=b.visible,_.wireframe=b.wireframe,y===Ts?_.side=b.shadowSide!==null?b.shadowSide:b.side:_.side=b.shadowSide!==null?b.shadowSide:f[b.side],_.alphaMap=b.alphaMap,_.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,_.map=b.map,_.clipShadows=b.clipShadows,_.clippingPlanes=b.clippingPlanes,_.clipIntersection=b.clipIntersection,_.displacementMap=b.displacementMap,_.displacementScale=b.displacementScale,_.displacementBias=b.displacementBias,_.wireframeLinewidth=b.wireframeLinewidth,_.linewidth=b.linewidth,T.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let L=n.properties.get(_);L.light=T}return _}function x(S,b,T,y,_){if(S.visible===!1)return;if(S.layers.test(b.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&_===Ts)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,S.matrixWorld);let D=e.update(S),N=S.material;if(Array.isArray(N)){let B=D.groups;for(let V=0,Q=B.length;V<Q;V++){let H=B[V],te=N[H.materialIndex];if(te&&te.visible){let oe=M(S,te,y,_);S.onBeforeShadow(n,S,b,T,D,oe,H),n.renderBufferDirect(T,null,D,oe,S,H),S.onAfterShadow(n,S,b,T,D,oe,H)}}}else if(N.visible){let B=M(S,N,y,_);S.onBeforeShadow(n,S,b,T,D,B,null),n.renderBufferDirect(T,null,D,B,S,null),S.onAfterShadow(n,S,b,T,D,B,null)}}let L=S.children;for(let D=0,N=L.length;D<N;D++)x(L[D],b,T,y,_)}function P(S){S.target.removeEventListener("dispose",P);for(let T in c){let y=c[T],_=S.target.uuid;_ in y&&(y[_].dispose(),delete y[_])}}}var JS={[Ah]:Eh,[Ch]:Ih,[Rh]:Lh,[Fr]:Ph,[Eh]:Ah,[Ih]:Ch,[Lh]:Rh,[Ph]:Fr};function jS(n,e){function t(){let Y=!1,Je=new yn,ve=null,Ae=new yn(0,0,0,0);return{setMask:function(Xe){ve!==Xe&&!Y&&(n.colorMask(Xe,Xe,Xe,Xe),ve=Xe)},setLocked:function(Xe){Y=Xe},setClear:function(Xe,je,z,xe,Se){Se===!0&&(Xe*=xe,je*=xe,z*=xe),Je.set(Xe,je,z,xe),Ae.equals(Je)===!1&&(n.clearColor(Xe,je,z,xe),Ae.copy(Je))},reset:function(){Y=!1,ve=null,Ae.set(-1,0,0,0)}}}function i(){let Y=!1,Je=!1,ve=null,Ae=null,Xe=null;return{setReversed:function(je){if(Je!==je){let z=e.get("EXT_clip_control");je?z.clipControlEXT(z.LOWER_LEFT_EXT,z.ZERO_TO_ONE_EXT):z.clipControlEXT(z.LOWER_LEFT_EXT,z.NEGATIVE_ONE_TO_ONE_EXT),Je=je;let xe=Xe;Xe=null,this.setClear(xe)}},getReversed:function(){return Je},setTest:function(je){je?de(n.DEPTH_TEST):pe(n.DEPTH_TEST)},setMask:function(je){ve!==je&&!Y&&(n.depthMask(je),ve=je)},setFunc:function(je){if(Je&&(je=JS[je]),Ae!==je){switch(je){case Ah:n.depthFunc(n.NEVER);break;case Eh:n.depthFunc(n.ALWAYS);break;case Ch:n.depthFunc(n.LESS);break;case Fr:n.depthFunc(n.LEQUAL);break;case Rh:n.depthFunc(n.EQUAL);break;case Ph:n.depthFunc(n.GEQUAL);break;case Ih:n.depthFunc(n.GREATER);break;case Lh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ae=je}},setLocked:function(je){Y=je},setClear:function(je){Xe!==je&&(Je&&(je=1-je),n.clearDepth(je),Xe=je)},reset:function(){Y=!1,ve=null,Ae=null,Xe=null,Je=!1}}}function s(){let Y=!1,Je=null,ve=null,Ae=null,Xe=null,je=null,z=null,xe=null,Se=null;return{setTest:function(re){Y||(re?de(n.STENCIL_TEST):pe(n.STENCIL_TEST))},setMask:function(re){Je!==re&&!Y&&(n.stencilMask(re),Je=re)},setFunc:function(re,Te,Ue){(ve!==re||Ae!==Te||Xe!==Ue)&&(n.stencilFunc(re,Te,Ue),ve=re,Ae=Te,Xe=Ue)},setOp:function(re,Te,Ue){(je!==re||z!==Te||xe!==Ue)&&(n.stencilOp(re,Te,Ue),je=re,z=Te,xe=Ue)},setLocked:function(re){Y=re},setClear:function(re){Se!==re&&(n.clearStencil(re),Se=re)},reset:function(){Y=!1,Je=null,ve=null,Ae=null,Xe=null,je=null,z=null,xe=null,Se=null}}}let r=new t,a=new i,o=new s,l=new WeakMap,c=new WeakMap,h={},f={},u=new WeakMap,d=[],p=null,v=!1,m=null,g=null,w=null,M=null,x=null,P=null,S=null,b=new mt(0,0,0),T=0,y=!1,_=null,A=null,L=null,D=null,N=null,B=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,Q=0,H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(H)[1]),V=Q>=1):H.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),V=Q>=2);let te=null,oe={},_e=n.getParameter(n.SCISSOR_BOX),ze=n.getParameter(n.VIEWPORT),Re=new yn().fromArray(_e),ee=new yn().fromArray(ze);function G(Y,Je,ve,Ae){let Xe=new Uint8Array(4),je=n.createTexture();n.bindTexture(Y,je),n.texParameteri(Y,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(Y,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let z=0;z<ve;z++)Y===n.TEXTURE_3D||Y===n.TEXTURE_2D_ARRAY?n.texImage3D(Je,0,n.RGBA,1,1,Ae,0,n.RGBA,n.UNSIGNED_BYTE,Xe):n.texImage2D(Je+z,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Xe);return je}let le={};le[n.TEXTURE_2D]=G(n.TEXTURE_2D,n.TEXTURE_2D,1),le[n.TEXTURE_CUBE_MAP]=G(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[n.TEXTURE_2D_ARRAY]=G(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),le[n.TEXTURE_3D]=G(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),de(n.DEPTH_TEST),a.setFunc(Fr),ne(!1),fe(Gd),de(n.CULL_FACE),C(is);function de(Y){h[Y]!==!0&&(n.enable(Y),h[Y]=!0)}function pe(Y){h[Y]!==!1&&(n.disable(Y),h[Y]=!1)}function Ie(Y,Je){return f[Y]!==Je?(n.bindFramebuffer(Y,Je),f[Y]=Je,Y===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=Je),Y===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=Je),!0):!1}function st(Y,Je){let ve=d,Ae=!1;if(Y){ve=u.get(Je),ve===void 0&&(ve=[],u.set(Je,ve));let Xe=Y.textures;if(ve.length!==Xe.length||ve[0]!==n.COLOR_ATTACHMENT0){for(let je=0,z=Xe.length;je<z;je++)ve[je]=n.COLOR_ATTACHMENT0+je;ve.length=Xe.length,Ae=!0}}else ve[0]!==n.BACK&&(ve[0]=n.BACK,Ae=!0);Ae&&n.drawBuffers(ve)}function xt(Y){return p!==Y?(n.useProgram(Y),p=Y,!0):!1}let Me={[ns]:n.FUNC_ADD,[V0]:n.FUNC_SUBTRACT,[H0]:n.FUNC_REVERSE_SUBTRACT};Me[G0]=n.MIN,Me[W0]=n.MAX;let Ee={[Th]:n.ZERO,[Ka]:n.ONE,[q0]:n.SRC_COLOR,[Yc]:n.SRC_ALPHA,[J0]:n.SRC_ALPHA_SATURATE,[K0]:n.DST_COLOR,[Y0]:n.DST_ALPHA,[X0]:n.ONE_MINUS_SRC_COLOR,[$c]:n.ONE_MINUS_SRC_ALPHA,[Z0]:n.ONE_MINUS_DST_COLOR,[$0]:n.ONE_MINUS_DST_ALPHA,[j0]:n.CONSTANT_COLOR,[Q0]:n.ONE_MINUS_CONSTANT_COLOR,[eg]:n.CONSTANT_ALPHA,[tg]:n.ONE_MINUS_CONSTANT_ALPHA};function C(Y,Je,ve,Ae,Xe,je,z,xe,Se,re){if(Y===is){v===!0&&(pe(n.BLEND),v=!1);return}if(v===!1&&(de(n.BLEND),v=!0),Y!==wh){if(Y!==m||re!==y){if((g!==ns||x!==ns)&&(n.blendEquation(n.FUNC_ADD),g=ns,x=ns),re)switch(Y){case ts:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case gi:n.blendFunc(n.ONE,n.ONE);break;case qd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Xd:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}else switch(Y){case ts:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case gi:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case qd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Xd:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}w=null,M=null,P=null,S=null,b.set(0,0,0),T=0,m=Y,y=re}return}Xe=Xe||Je,je=je||ve,z=z||Ae,(Je!==g||Xe!==x)&&(n.blendEquationSeparate(Me[Je],Me[Xe]),g=Je,x=Xe),(ve!==w||Ae!==M||je!==P||z!==S)&&(n.blendFuncSeparate(Ee[ve],Ee[Ae],Ee[je],Ee[z]),w=ve,M=Ae,P=je,S=z),(xe.equals(b)===!1||Se!==T)&&(n.blendColor(xe.r,xe.g,xe.b,Se),b.copy(xe),T=Se),m=Y,y=!1}function F(Y,Je){Y.side===qn?pe(n.CULL_FACE):de(n.CULL_FACE);let ve=Y.side===hi;Je&&(ve=!ve),ne(ve),Y.blending===ts&&Y.transparent===!1?C(is):C(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),a.setFunc(Y.depthFunc),a.setTest(Y.depthTest),a.setMask(Y.depthWrite),r.setMask(Y.colorWrite);let Ae=Y.stencilWrite;o.setTest(Ae),Ae&&(o.setMask(Y.stencilWriteMask),o.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),o.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),$e(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?de(n.SAMPLE_ALPHA_TO_COVERAGE):pe(n.SAMPLE_ALPHA_TO_COVERAGE)}function ne(Y){_!==Y&&(Y?n.frontFace(n.CW):n.frontFace(n.CCW),_=Y)}function fe(Y){Y!==O0?(de(n.CULL_FACE),Y!==A&&(Y===Gd?n.cullFace(n.BACK):Y===z0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):pe(n.CULL_FACE),A=Y}function se(Y){Y!==L&&(V&&n.lineWidth(Y),L=Y)}function $e(Y,Je,ve){Y?(de(n.POLYGON_OFFSET_FILL),(D!==Je||N!==ve)&&(n.polygonOffset(Je,ve),D=Je,N=ve)):pe(n.POLYGON_OFFSET_FILL)}function ye(Y){Y?de(n.SCISSOR_TEST):pe(n.SCISSOR_TEST)}function I(Y){Y===void 0&&(Y=n.TEXTURE0+B-1),te!==Y&&(n.activeTexture(Y),te=Y)}function E(Y,Je,ve){ve===void 0&&(te===null?ve=n.TEXTURE0+B-1:ve=te);let Ae=oe[ve];Ae===void 0&&(Ae={type:void 0,texture:void 0},oe[ve]=Ae),(Ae.type!==Y||Ae.texture!==Je)&&(te!==ve&&(n.activeTexture(ve),te=ve),n.bindTexture(Y,Je||le[Y]),Ae.type=Y,Ae.texture=Je)}function j(){let Y=oe[te];Y!==void 0&&Y.type!==void 0&&(n.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function me(){try{n.compressedTexImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ge(){try{n.compressedTexImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ue(){try{n.texSubImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function He(){try{n.texSubImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Fe(){try{n.compressedTexSubImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function pt(){try{n.compressedTexSubImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ct(){try{n.texStorage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Ce(){try{n.texStorage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Ne(){try{n.texImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Ge(){try{n.texImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ut(Y){Re.equals(Y)===!1&&(n.scissor(Y.x,Y.y,Y.z,Y.w),Re.copy(Y))}function tt(Y){ee.equals(Y)===!1&&(n.viewport(Y.x,Y.y,Y.z,Y.w),ee.copy(Y))}function Pt(Y,Je){let ve=c.get(Je);ve===void 0&&(ve=new WeakMap,c.set(Je,ve));let Ae=ve.get(Y);Ae===void 0&&(Ae=n.getUniformBlockIndex(Je,Y.name),ve.set(Y,Ae))}function yt(Y,Je){let Ae=c.get(Je).get(Y);l.get(Je)!==Ae&&(n.uniformBlockBinding(Je,Ae,Y.__bindingPointIndex),l.set(Je,Ae))}function Et(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},te=null,oe={},f={},u=new WeakMap,d=[],p=null,v=!1,m=null,g=null,w=null,M=null,x=null,P=null,S=null,b=new mt(0,0,0),T=0,y=!1,_=null,A=null,L=null,D=null,N=null,Re.set(0,0,n.canvas.width,n.canvas.height),ee.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:de,disable:pe,bindFramebuffer:Ie,drawBuffers:st,useProgram:xt,setBlending:C,setMaterial:F,setFlipSided:ne,setCullFace:fe,setLineWidth:se,setPolygonOffset:$e,setScissorTest:ye,activeTexture:I,bindTexture:E,unbindTexture:j,compressedTexImage2D:me,compressedTexImage3D:ge,texImage2D:Ne,texImage3D:Ge,updateUBOMapping:Pt,uniformBlockBinding:yt,texStorage2D:ct,texStorage3D:Ce,texSubImage2D:ue,texSubImage3D:He,compressedTexSubImage2D:Fe,compressedTexSubImage3D:pt,scissor:ut,viewport:tt,reset:Et}}function QS(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new De,h=new WeakMap,f,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(I,E){return d?new OffscreenCanvas(I,E):Wo("canvas")}function v(I,E,j){let me=1,ge=ye(I);if((ge.width>j||ge.height>j)&&(me=j/Math.max(ge.width,ge.height)),me<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let ue=Math.floor(me*ge.width),He=Math.floor(me*ge.height);f===void 0&&(f=p(ue,He));let Fe=E?p(ue,He):f;return Fe.width=ue,Fe.height=He,Fe.getContext("2d").drawImage(I,0,0,ue,He),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ge.width+"x"+ge.height+") to ("+ue+"x"+He+")."),Fe}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ge.width+"x"+ge.height+")."),I;return I}function m(I){return I.generateMipmaps}function g(I){n.generateMipmap(I)}function w(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(I,E,j,me,ge=!1){if(I!==null){if(n[I]!==void 0)return n[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ue=E;if(E===n.RED&&(j===n.FLOAT&&(ue=n.R32F),j===n.HALF_FLOAT&&(ue=n.R16F),j===n.UNSIGNED_BYTE&&(ue=n.R8)),E===n.RED_INTEGER&&(j===n.UNSIGNED_BYTE&&(ue=n.R8UI),j===n.UNSIGNED_SHORT&&(ue=n.R16UI),j===n.UNSIGNED_INT&&(ue=n.R32UI),j===n.BYTE&&(ue=n.R8I),j===n.SHORT&&(ue=n.R16I),j===n.INT&&(ue=n.R32I)),E===n.RG&&(j===n.FLOAT&&(ue=n.RG32F),j===n.HALF_FLOAT&&(ue=n.RG16F),j===n.UNSIGNED_BYTE&&(ue=n.RG8)),E===n.RG_INTEGER&&(j===n.UNSIGNED_BYTE&&(ue=n.RG8UI),j===n.UNSIGNED_SHORT&&(ue=n.RG16UI),j===n.UNSIGNED_INT&&(ue=n.RG32UI),j===n.BYTE&&(ue=n.RG8I),j===n.SHORT&&(ue=n.RG16I),j===n.INT&&(ue=n.RG32I)),E===n.RGB_INTEGER&&(j===n.UNSIGNED_BYTE&&(ue=n.RGB8UI),j===n.UNSIGNED_SHORT&&(ue=n.RGB16UI),j===n.UNSIGNED_INT&&(ue=n.RGB32UI),j===n.BYTE&&(ue=n.RGB8I),j===n.SHORT&&(ue=n.RGB16I),j===n.INT&&(ue=n.RGB32I)),E===n.RGBA_INTEGER&&(j===n.UNSIGNED_BYTE&&(ue=n.RGBA8UI),j===n.UNSIGNED_SHORT&&(ue=n.RGBA16UI),j===n.UNSIGNED_INT&&(ue=n.RGBA32UI),j===n.BYTE&&(ue=n.RGBA8I),j===n.SHORT&&(ue=n.RGBA16I),j===n.INT&&(ue=n.RGBA32I)),E===n.RGB&&j===n.UNSIGNED_INT_5_9_9_9_REV&&(ue=n.RGB9_E5),E===n.RGBA){let He=ge?Ho:Yt.getTransfer(me);j===n.FLOAT&&(ue=n.RGBA32F),j===n.HALF_FLOAT&&(ue=n.RGBA16F),j===n.UNSIGNED_BYTE&&(ue=He===jt?n.SRGB8_ALPHA8:n.RGBA8),j===n.UNSIGNED_SHORT_4_4_4_4&&(ue=n.RGBA4),j===n.UNSIGNED_SHORT_5_5_5_1&&(ue=n.RGB5_A1)}return(ue===n.R16F||ue===n.R32F||ue===n.RG16F||ue===n.RG32F||ue===n.RGBA16F||ue===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ue}function x(I,E){let j;return I?E===null||E===fr||E===Ja?j=n.DEPTH24_STENCIL8:E===as?j=n.DEPTH32F_STENCIL8:E===Za&&(j=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===fr||E===Ja?j=n.DEPTH_COMPONENT24:E===as?j=n.DEPTH_COMPONENT32F:E===Za&&(j=n.DEPTH_COMPONENT16),j}function P(I,E){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==mi&&I.minFilter!==oi?Math.log2(Math.max(E.width,E.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?E.mipmaps.length:1}function S(I){let E=I.target;E.removeEventListener("dispose",S),T(E),E.isVideoTexture&&h.delete(E)}function b(I){let E=I.target;E.removeEventListener("dispose",b),_(E)}function T(I){let E=i.get(I);if(E.__webglInit===void 0)return;let j=I.source,me=u.get(j);if(me){let ge=me[E.__cacheKey];ge.usedTimes--,ge.usedTimes===0&&y(I),Object.keys(me).length===0&&u.delete(j)}i.remove(I)}function y(I){let E=i.get(I);n.deleteTexture(E.__webglTexture);let j=I.source,me=u.get(j);delete me[E.__cacheKey],a.memory.textures--}function _(I){let E=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let me=0;me<6;me++){if(Array.isArray(E.__webglFramebuffer[me]))for(let ge=0;ge<E.__webglFramebuffer[me].length;ge++)n.deleteFramebuffer(E.__webglFramebuffer[me][ge]);else n.deleteFramebuffer(E.__webglFramebuffer[me]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[me])}else{if(Array.isArray(E.__webglFramebuffer))for(let me=0;me<E.__webglFramebuffer.length;me++)n.deleteFramebuffer(E.__webglFramebuffer[me]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let me=0;me<E.__webglColorRenderbuffer.length;me++)E.__webglColorRenderbuffer[me]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[me]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let j=I.textures;for(let me=0,ge=j.length;me<ge;me++){let ue=i.get(j[me]);ue.__webglTexture&&(n.deleteTexture(ue.__webglTexture),a.memory.textures--),i.remove(j[me])}i.remove(I)}let A=0;function L(){A=0}function D(){let I=A;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),A+=1,I}function N(I){let E=[];return E.push(I.wrapS),E.push(I.wrapT),E.push(I.wrapR||0),E.push(I.magFilter),E.push(I.minFilter),E.push(I.anisotropy),E.push(I.internalFormat),E.push(I.format),E.push(I.type),E.push(I.generateMipmaps),E.push(I.premultiplyAlpha),E.push(I.flipY),E.push(I.unpackAlignment),E.push(I.colorSpace),E.join()}function B(I,E){let j=i.get(I);if(I.isVideoTexture&&se(I),I.isRenderTargetTexture===!1&&I.version>0&&j.__version!==I.version){let me=I.image;if(me===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(me.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ee(j,I,E);return}}t.bindTexture(n.TEXTURE_2D,j.__webglTexture,n.TEXTURE0+E)}function V(I,E){let j=i.get(I);if(I.version>0&&j.__version!==I.version){ee(j,I,E);return}t.bindTexture(n.TEXTURE_2D_ARRAY,j.__webglTexture,n.TEXTURE0+E)}function Q(I,E){let j=i.get(I);if(I.version>0&&j.__version!==I.version){ee(j,I,E);return}t.bindTexture(n.TEXTURE_3D,j.__webglTexture,n.TEXTURE0+E)}function H(I,E){let j=i.get(I);if(I.version>0&&j.__version!==I.version){G(j,I,E);return}t.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture,n.TEXTURE0+E)}let te={[or]:n.REPEAT,[ar]:n.CLAMP_TO_EDGE,[Kc]:n.MIRRORED_REPEAT},oe={[mi]:n.NEAREST,[sg]:n.NEAREST_MIPMAP_NEAREST,[_l]:n.NEAREST_MIPMAP_LINEAR,[oi]:n.LINEAR,[Hh]:n.LINEAR_MIPMAP_NEAREST,[zi]:n.LINEAR_MIPMAP_LINEAR},_e={[lg]:n.NEVER,[pg]:n.ALWAYS,[cg]:n.LESS,[ip]:n.LEQUAL,[hg]:n.EQUAL,[dg]:n.GEQUAL,[fg]:n.GREATER,[ug]:n.NOTEQUAL};function ze(I,E){if(E.type===as&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===oi||E.magFilter===Hh||E.magFilter===_l||E.magFilter===zi||E.minFilter===oi||E.minFilter===Hh||E.minFilter===_l||E.minFilter===zi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,te[E.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,te[E.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,te[E.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,oe[E.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,oe[E.minFilter]),E.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,_e[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===mi||E.minFilter!==_l&&E.minFilter!==zi||E.type===as&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let j=e.get("EXT_texture_filter_anisotropic");n.texParameterf(I,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function Re(I,E){let j=!1;I.__webglInit===void 0&&(I.__webglInit=!0,E.addEventListener("dispose",S));let me=E.source,ge=u.get(me);ge===void 0&&(ge={},u.set(me,ge));let ue=N(E);if(ue!==I.__cacheKey){ge[ue]===void 0&&(ge[ue]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,j=!0),ge[ue].usedTimes++;let He=ge[I.__cacheKey];He!==void 0&&(ge[I.__cacheKey].usedTimes--,He.usedTimes===0&&y(E)),I.__cacheKey=ue,I.__webglTexture=ge[ue].texture}return j}function ee(I,E,j){let me=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(me=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(me=n.TEXTURE_3D);let ge=Re(I,E),ue=E.source;t.bindTexture(me,I.__webglTexture,n.TEXTURE0+j);let He=i.get(ue);if(ue.version!==He.__version||ge===!0){t.activeTexture(n.TEXTURE0+j);let Fe=Yt.getPrimaries(Yt.workingColorSpace),pt=E.colorSpace===os?null:Yt.getPrimaries(E.colorSpace),ct=E.colorSpace===os||Fe===pt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ct);let Ce=v(E.image,!1,s.maxTextureSize);Ce=$e(E,Ce);let Ne=r.convert(E.format,E.colorSpace),Ge=r.convert(E.type),ut=M(E.internalFormat,Ne,Ge,E.colorSpace,E.isVideoTexture);ze(me,E);let tt,Pt=E.mipmaps,yt=E.isVideoTexture!==!0,Et=He.__version===void 0||ge===!0,Y=ue.dataReady,Je=P(E,Ce);if(E.isDepthTexture)ut=x(E.format===ja,E.type),Et&&(yt?t.texStorage2D(n.TEXTURE_2D,1,ut,Ce.width,Ce.height):t.texImage2D(n.TEXTURE_2D,0,ut,Ce.width,Ce.height,0,Ne,Ge,null));else if(E.isDataTexture)if(Pt.length>0){yt&&Et&&t.texStorage2D(n.TEXTURE_2D,Je,ut,Pt[0].width,Pt[0].height);for(let ve=0,Ae=Pt.length;ve<Ae;ve++)tt=Pt[ve],yt?Y&&t.texSubImage2D(n.TEXTURE_2D,ve,0,0,tt.width,tt.height,Ne,Ge,tt.data):t.texImage2D(n.TEXTURE_2D,ve,ut,tt.width,tt.height,0,Ne,Ge,tt.data);E.generateMipmaps=!1}else yt?(Et&&t.texStorage2D(n.TEXTURE_2D,Je,ut,Ce.width,Ce.height),Y&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ce.width,Ce.height,Ne,Ge,Ce.data)):t.texImage2D(n.TEXTURE_2D,0,ut,Ce.width,Ce.height,0,Ne,Ge,Ce.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){yt&&Et&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Je,ut,Pt[0].width,Pt[0].height,Ce.depth);for(let ve=0,Ae=Pt.length;ve<Ae;ve++)if(tt=Pt[ve],E.format!==xi)if(Ne!==null)if(yt){if(Y)if(E.layerUpdates.size>0){let Xe=fp(tt.width,tt.height,E.format,E.type);for(let je of E.layerUpdates){let z=tt.data.subarray(je*Xe/tt.data.BYTES_PER_ELEMENT,(je+1)*Xe/tt.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ve,0,0,je,tt.width,tt.height,1,Ne,z)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ve,0,0,0,tt.width,tt.height,Ce.depth,Ne,tt.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ve,ut,tt.width,tt.height,Ce.depth,0,tt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else yt?Y&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ve,0,0,0,tt.width,tt.height,Ce.depth,Ne,Ge,tt.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ve,ut,tt.width,tt.height,Ce.depth,0,Ne,Ge,tt.data)}else{yt&&Et&&t.texStorage2D(n.TEXTURE_2D,Je,ut,Pt[0].width,Pt[0].height);for(let ve=0,Ae=Pt.length;ve<Ae;ve++)tt=Pt[ve],E.format!==xi?Ne!==null?yt?Y&&t.compressedTexSubImage2D(n.TEXTURE_2D,ve,0,0,tt.width,tt.height,Ne,tt.data):t.compressedTexImage2D(n.TEXTURE_2D,ve,ut,tt.width,tt.height,0,tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):yt?Y&&t.texSubImage2D(n.TEXTURE_2D,ve,0,0,tt.width,tt.height,Ne,Ge,tt.data):t.texImage2D(n.TEXTURE_2D,ve,ut,tt.width,tt.height,0,Ne,Ge,tt.data)}else if(E.isDataArrayTexture)if(yt){if(Et&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Je,ut,Ce.width,Ce.height,Ce.depth),Y)if(E.layerUpdates.size>0){let ve=fp(Ce.width,Ce.height,E.format,E.type);for(let Ae of E.layerUpdates){let Xe=Ce.data.subarray(Ae*ve/Ce.data.BYTES_PER_ELEMENT,(Ae+1)*ve/Ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ae,Ce.width,Ce.height,1,Ne,Ge,Xe)}E.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Ce.width,Ce.height,Ce.depth,Ne,Ge,Ce.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ut,Ce.width,Ce.height,Ce.depth,0,Ne,Ge,Ce.data);else if(E.isData3DTexture)yt?(Et&&t.texStorage3D(n.TEXTURE_3D,Je,ut,Ce.width,Ce.height,Ce.depth),Y&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Ce.width,Ce.height,Ce.depth,Ne,Ge,Ce.data)):t.texImage3D(n.TEXTURE_3D,0,ut,Ce.width,Ce.height,Ce.depth,0,Ne,Ge,Ce.data);else if(E.isFramebufferTexture){if(Et)if(yt)t.texStorage2D(n.TEXTURE_2D,Je,ut,Ce.width,Ce.height);else{let ve=Ce.width,Ae=Ce.height;for(let Xe=0;Xe<Je;Xe++)t.texImage2D(n.TEXTURE_2D,Xe,ut,ve,Ae,0,Ne,Ge,null),ve>>=1,Ae>>=1}}else if(Pt.length>0){if(yt&&Et){let ve=ye(Pt[0]);t.texStorage2D(n.TEXTURE_2D,Je,ut,ve.width,ve.height)}for(let ve=0,Ae=Pt.length;ve<Ae;ve++)tt=Pt[ve],yt?Y&&t.texSubImage2D(n.TEXTURE_2D,ve,0,0,Ne,Ge,tt):t.texImage2D(n.TEXTURE_2D,ve,ut,Ne,Ge,tt);E.generateMipmaps=!1}else if(yt){if(Et){let ve=ye(Ce);t.texStorage2D(n.TEXTURE_2D,Je,ut,ve.width,ve.height)}Y&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ne,Ge,Ce)}else t.texImage2D(n.TEXTURE_2D,0,ut,Ne,Ge,Ce);m(E)&&g(me),He.__version=ue.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function G(I,E,j){if(E.image.length!==6)return;let me=Re(I,E),ge=E.source;t.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+j);let ue=i.get(ge);if(ge.version!==ue.__version||me===!0){t.activeTexture(n.TEXTURE0+j);let He=Yt.getPrimaries(Yt.workingColorSpace),Fe=E.colorSpace===os?null:Yt.getPrimaries(E.colorSpace),pt=E.colorSpace===os||He===Fe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt);let ct=E.isCompressedTexture||E.image[0].isCompressedTexture,Ce=E.image[0]&&E.image[0].isDataTexture,Ne=[];for(let Ae=0;Ae<6;Ae++)!ct&&!Ce?Ne[Ae]=v(E.image[Ae],!0,s.maxCubemapSize):Ne[Ae]=Ce?E.image[Ae].image:E.image[Ae],Ne[Ae]=$e(E,Ne[Ae]);let Ge=Ne[0],ut=r.convert(E.format,E.colorSpace),tt=r.convert(E.type),Pt=M(E.internalFormat,ut,tt,E.colorSpace),yt=E.isVideoTexture!==!0,Et=ue.__version===void 0||me===!0,Y=ge.dataReady,Je=P(E,Ge);ze(n.TEXTURE_CUBE_MAP,E);let ve;if(ct){yt&&Et&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Je,Pt,Ge.width,Ge.height);for(let Ae=0;Ae<6;Ae++){ve=Ne[Ae].mipmaps;for(let Xe=0;Xe<ve.length;Xe++){let je=ve[Xe];E.format!==xi?ut!==null?yt?Y&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Xe,0,0,je.width,je.height,ut,je.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Xe,Pt,je.width,je.height,0,je.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):yt?Y&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Xe,0,0,je.width,je.height,ut,tt,je.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Xe,Pt,je.width,je.height,0,ut,tt,je.data)}}}else{if(ve=E.mipmaps,yt&&Et){ve.length>0&&Je++;let Ae=ye(Ne[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Je,Pt,Ae.width,Ae.height)}for(let Ae=0;Ae<6;Ae++)if(Ce){yt?Y&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,Ne[Ae].width,Ne[Ae].height,ut,tt,Ne[Ae].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Pt,Ne[Ae].width,Ne[Ae].height,0,ut,tt,Ne[Ae].data);for(let Xe=0;Xe<ve.length;Xe++){let z=ve[Xe].image[Ae].image;yt?Y&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Xe+1,0,0,z.width,z.height,ut,tt,z.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Xe+1,Pt,z.width,z.height,0,ut,tt,z.data)}}else{yt?Y&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,ut,tt,Ne[Ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Pt,ut,tt,Ne[Ae]);for(let Xe=0;Xe<ve.length;Xe++){let je=ve[Xe];yt?Y&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Xe+1,0,0,ut,tt,je.image[Ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Xe+1,Pt,ut,tt,je.image[Ae])}}}m(E)&&g(n.TEXTURE_CUBE_MAP),ue.__version=ge.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function le(I,E,j,me,ge,ue){let He=r.convert(j.format,j.colorSpace),Fe=r.convert(j.type),pt=M(j.internalFormat,He,Fe,j.colorSpace),ct=i.get(E),Ce=i.get(j);if(Ce.__renderTarget=E,!ct.__hasExternalTextures){let Ne=Math.max(1,E.width>>ue),Ge=Math.max(1,E.height>>ue);ge===n.TEXTURE_3D||ge===n.TEXTURE_2D_ARRAY?t.texImage3D(ge,ue,pt,Ne,Ge,E.depth,0,He,Fe,null):t.texImage2D(ge,ue,pt,Ne,Ge,0,He,Fe,null)}t.bindFramebuffer(n.FRAMEBUFFER,I),fe(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,me,ge,Ce.__webglTexture,0,ne(E)):(ge===n.TEXTURE_2D||ge>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ge<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,me,ge,Ce.__webglTexture,ue),t.bindFramebuffer(n.FRAMEBUFFER,null)}function de(I,E,j){if(n.bindRenderbuffer(n.RENDERBUFFER,I),E.depthBuffer){let me=E.depthTexture,ge=me&&me.isDepthTexture?me.type:null,ue=x(E.stencilBuffer,ge),He=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Fe=ne(E);fe(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Fe,ue,E.width,E.height):j?n.renderbufferStorageMultisample(n.RENDERBUFFER,Fe,ue,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,ue,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,He,n.RENDERBUFFER,I)}else{let me=E.textures;for(let ge=0;ge<me.length;ge++){let ue=me[ge],He=r.convert(ue.format,ue.colorSpace),Fe=r.convert(ue.type),pt=M(ue.internalFormat,He,Fe,ue.colorSpace),ct=ne(E);j&&fe(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ct,pt,E.width,E.height):fe(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ct,pt,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,pt,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function pe(I,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,I),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let me=i.get(E.depthTexture);me.__renderTarget=E,(!me.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),B(E.depthTexture,0);let ge=me.__webglTexture,ue=ne(E);if(E.depthTexture.format===Ba)fe(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ge,0,ue):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ge,0);else if(E.depthTexture.format===ja)fe(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ge,0,ue):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ge,0);else throw new Error("Unknown depthTexture format")}function Ie(I){let E=i.get(I),j=I.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==I.depthTexture){let me=I.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),me){let ge=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,me.removeEventListener("dispose",ge)};me.addEventListener("dispose",ge),E.__depthDisposeCallback=ge}E.__boundDepthTexture=me}if(I.depthTexture&&!E.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");let me=I.texture.mipmaps;me&&me.length>0?pe(E.__webglFramebuffer[0],I):pe(E.__webglFramebuffer,I)}else if(j){E.__webglDepthbuffer=[];for(let me=0;me<6;me++)if(t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[me]),E.__webglDepthbuffer[me]===void 0)E.__webglDepthbuffer[me]=n.createRenderbuffer(),de(E.__webglDepthbuffer[me],I,!1);else{let ge=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=E.__webglDepthbuffer[me];n.bindRenderbuffer(n.RENDERBUFFER,ue),n.framebufferRenderbuffer(n.FRAMEBUFFER,ge,n.RENDERBUFFER,ue)}}else{let me=I.texture.mipmaps;if(me&&me.length>0?t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),de(E.__webglDepthbuffer,I,!1);else{let ge=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ue),n.framebufferRenderbuffer(n.FRAMEBUFFER,ge,n.RENDERBUFFER,ue)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function st(I,E,j){let me=i.get(I);E!==void 0&&le(me.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),j!==void 0&&Ie(I)}function xt(I){let E=I.texture,j=i.get(I),me=i.get(E);I.addEventListener("dispose",b);let ge=I.textures,ue=I.isWebGLCubeRenderTarget===!0,He=ge.length>1;if(He||(me.__webglTexture===void 0&&(me.__webglTexture=n.createTexture()),me.__version=E.version,a.memory.textures++),ue){j.__webglFramebuffer=[];for(let Fe=0;Fe<6;Fe++)if(E.mipmaps&&E.mipmaps.length>0){j.__webglFramebuffer[Fe]=[];for(let pt=0;pt<E.mipmaps.length;pt++)j.__webglFramebuffer[Fe][pt]=n.createFramebuffer()}else j.__webglFramebuffer[Fe]=n.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){j.__webglFramebuffer=[];for(let Fe=0;Fe<E.mipmaps.length;Fe++)j.__webglFramebuffer[Fe]=n.createFramebuffer()}else j.__webglFramebuffer=n.createFramebuffer();if(He)for(let Fe=0,pt=ge.length;Fe<pt;Fe++){let ct=i.get(ge[Fe]);ct.__webglTexture===void 0&&(ct.__webglTexture=n.createTexture(),a.memory.textures++)}if(I.samples>0&&fe(I)===!1){j.__webglMultisampledFramebuffer=n.createFramebuffer(),j.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let Fe=0;Fe<ge.length;Fe++){let pt=ge[Fe];j.__webglColorRenderbuffer[Fe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,j.__webglColorRenderbuffer[Fe]);let ct=r.convert(pt.format,pt.colorSpace),Ce=r.convert(pt.type),Ne=M(pt.internalFormat,ct,Ce,pt.colorSpace,I.isXRRenderTarget===!0),Ge=ne(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ge,Ne,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Fe,n.RENDERBUFFER,j.__webglColorRenderbuffer[Fe])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(j.__webglDepthRenderbuffer=n.createRenderbuffer(),de(j.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ue){t.bindTexture(n.TEXTURE_CUBE_MAP,me.__webglTexture),ze(n.TEXTURE_CUBE_MAP,E);for(let Fe=0;Fe<6;Fe++)if(E.mipmaps&&E.mipmaps.length>0)for(let pt=0;pt<E.mipmaps.length;pt++)le(j.__webglFramebuffer[Fe][pt],I,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,pt);else le(j.__webglFramebuffer[Fe],I,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0);m(E)&&g(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(He){for(let Fe=0,pt=ge.length;Fe<pt;Fe++){let ct=ge[Fe],Ce=i.get(ct);t.bindTexture(n.TEXTURE_2D,Ce.__webglTexture),ze(n.TEXTURE_2D,ct),le(j.__webglFramebuffer,I,ct,n.COLOR_ATTACHMENT0+Fe,n.TEXTURE_2D,0),m(ct)&&g(n.TEXTURE_2D)}t.unbindTexture()}else{let Fe=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Fe=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Fe,me.__webglTexture),ze(Fe,E),E.mipmaps&&E.mipmaps.length>0)for(let pt=0;pt<E.mipmaps.length;pt++)le(j.__webglFramebuffer[pt],I,E,n.COLOR_ATTACHMENT0,Fe,pt);else le(j.__webglFramebuffer,I,E,n.COLOR_ATTACHMENT0,Fe,0);m(E)&&g(Fe),t.unbindTexture()}I.depthBuffer&&Ie(I)}function Me(I){let E=I.textures;for(let j=0,me=E.length;j<me;j++){let ge=E[j];if(m(ge)){let ue=w(I),He=i.get(ge).__webglTexture;t.bindTexture(ue,He),g(ue),t.unbindTexture()}}}let Ee=[],C=[];function F(I){if(I.samples>0){if(fe(I)===!1){let E=I.textures,j=I.width,me=I.height,ge=n.COLOR_BUFFER_BIT,ue=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,He=i.get(I),Fe=E.length>1;if(Fe)for(let ct=0;ct<E.length;ct++)t.bindFramebuffer(n.FRAMEBUFFER,He.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ct,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,He.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ct,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,He.__webglMultisampledFramebuffer);let pt=I.texture.mipmaps;pt&&pt.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,He.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,He.__webglFramebuffer);for(let ct=0;ct<E.length;ct++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ge|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ge|=n.STENCIL_BUFFER_BIT)),Fe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,He.__webglColorRenderbuffer[ct]);let Ce=i.get(E[ct]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ce,0)}n.blitFramebuffer(0,0,j,me,0,0,j,me,ge,n.NEAREST),l===!0&&(Ee.length=0,C.length=0,Ee.push(n.COLOR_ATTACHMENT0+ct),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Ee.push(ue),C.push(ue),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,C)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ee))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Fe)for(let ct=0;ct<E.length;ct++){t.bindFramebuffer(n.FRAMEBUFFER,He.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ct,n.RENDERBUFFER,He.__webglColorRenderbuffer[ct]);let Ce=i.get(E[ct]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,He.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ct,n.TEXTURE_2D,Ce,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,He.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let E=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function ne(I){return Math.min(s.maxSamples,I.samples)}function fe(I){let E=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function se(I){let E=a.render.frame;h.get(I)!==E&&(h.set(I,E),I.update())}function $e(I,E){let j=I.colorSpace,me=I.format,ge=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||j!==Nr&&j!==os&&(Yt.getTransfer(j)===jt?(me!==xi||ge!==rs)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),E}function ye(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=L,this.setTexture2D=B,this.setTexture2DArray=V,this.setTexture3D=Q,this.setTextureCube=H,this.rebindTextures=st,this.setupRenderTarget=xt,this.updateRenderTargetMipmap=Me,this.updateMultisampleRenderTarget=F,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=le,this.useMultisampledRTT=fe}function e3(n,e){function t(i,s=os){let r,a=Yt.getTransfer(s);if(i===rs)return n.UNSIGNED_BYTE;if(i===Wh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===qh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Jd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Kd)return n.BYTE;if(i===Zd)return n.SHORT;if(i===Za)return n.UNSIGNED_SHORT;if(i===Gh)return n.INT;if(i===fr)return n.UNSIGNED_INT;if(i===as)return n.FLOAT;if(i===vi)return n.HALF_FLOAT;if(i===jd)return n.ALPHA;if(i===Qd)return n.RGB;if(i===xi)return n.RGBA;if(i===Ba)return n.DEPTH_COMPONENT;if(i===ja)return n.DEPTH_STENCIL;if(i===Xh)return n.RED;if(i===Yh)return n.RED_INTEGER;if(i===ep)return n.RG;if(i===$h)return n.RG_INTEGER;if(i===Kh)return n.RGBA_INTEGER;if(i===Ml||i===bl||i===Sl||i===wl)if(a===jt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ml)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===bl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Sl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===wl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ml)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===bl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Sl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===wl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Zh||i===Jh||i===jh||i===Qh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Zh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Jh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===jh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Qh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ef||i===tf||i===nf)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ef||i===tf)return a===jt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===nf)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===sf||i===rf||i===af||i===of||i===lf||i===cf||i===hf||i===ff||i===uf||i===df||i===pf||i===mf||i===gf||i===vf)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===sf)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===rf)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===af)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===of)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===lf)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===cf)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===hf)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ff)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===uf)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===df)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===pf)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===mf)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===gf)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===vf)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Tl||i===xf||i===yf)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Tl)return a===jt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===xf)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===yf)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===tp||i===_f||i===Mf||i===bf)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Tl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===_f)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Mf)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===bf)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ja?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var t3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,n3=`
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

}`,wp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new li,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Gt({vertexShader:t3,fragmentShader:n3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Jt(new hn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Tp=class extends Vs{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,p=null,v=new wp,m=t.getContextAttributes(),g=null,w=null,M=[],x=[],P=new De,S=null,b=new ti;b.viewport=new yn;let T=new ti;T.viewport=new yn;let y=[b,T],_=new bh,A=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let G=M[ee];return G===void 0&&(G=new Ha,M[ee]=G),G.getTargetRaySpace()},this.getControllerGrip=function(ee){let G=M[ee];return G===void 0&&(G=new Ha,M[ee]=G),G.getGripSpace()},this.getHand=function(ee){let G=M[ee];return G===void 0&&(G=new Ha,M[ee]=G),G.getHandSpace()};function D(ee){let G=x.indexOf(ee.inputSource);if(G===-1)return;let le=M[G];le!==void 0&&(le.update(ee.inputSource,ee.frame,c||a),le.dispatchEvent({type:ee.type,data:ee.inputSource}))}function N(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",B);for(let ee=0;ee<M.length;ee++){let G=x[ee];G!==null&&(x[ee]=null,M[ee].disconnect(G))}A=null,L=null,v.reset(),e.setRenderTarget(g),d=null,u=null,f=null,s=null,w=null,Re.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){r=ee,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){o=ee,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ee){c=ee},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(ee){if(s=ee,s!==null){if(g=e.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",N),s.addEventListener("inputsourceschange",B),m.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(P),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let le=null,de=null,pe=null;m.depth&&(pe=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,le=m.stencil?ja:Ba,de=m.stencil?Ja:fr);let Ie={colorFormat:t.RGBA8,depthFormat:pe,scaleFactor:r};f=new XRWebGLBinding(s,t),u=f.createProjectionLayer(Ie),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),w=new Wn(u.textureWidth,u.textureHeight,{format:xi,type:rs,depthTexture:new Qo(u.textureWidth,u.textureHeight,de,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let le={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,le),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),w=new Wn(d.framebufferWidth,d.framebufferHeight,{format:xi,type:rs,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Re.setContext(s),Re.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function B(ee){for(let G=0;G<ee.removed.length;G++){let le=ee.removed[G],de=x.indexOf(le);de>=0&&(x[de]=null,M[de].disconnect(le))}for(let G=0;G<ee.added.length;G++){let le=ee.added[G],de=x.indexOf(le);if(de===-1){for(let Ie=0;Ie<M.length;Ie++)if(Ie>=x.length){x.push(le),de=Ie;break}else if(x[Ie]===null){x[Ie]=le,de=Ie;break}if(de===-1)break}let pe=M[de];pe&&pe.connect(le)}}let V=new O,Q=new O;function H(ee,G,le){V.setFromMatrixPosition(G.matrixWorld),Q.setFromMatrixPosition(le.matrixWorld);let de=V.distanceTo(Q),pe=G.projectionMatrix.elements,Ie=le.projectionMatrix.elements,st=pe[14]/(pe[10]-1),xt=pe[14]/(pe[10]+1),Me=(pe[9]+1)/pe[5],Ee=(pe[9]-1)/pe[5],C=(pe[8]-1)/pe[0],F=(Ie[8]+1)/Ie[0],ne=st*C,fe=st*F,se=de/(-C+F),$e=se*-C;if(G.matrixWorld.decompose(ee.position,ee.quaternion,ee.scale),ee.translateX($e),ee.translateZ(se),ee.matrixWorld.compose(ee.position,ee.quaternion,ee.scale),ee.matrixWorldInverse.copy(ee.matrixWorld).invert(),pe[10]===-1)ee.projectionMatrix.copy(G.projectionMatrix),ee.projectionMatrixInverse.copy(G.projectionMatrixInverse);else{let ye=st+se,I=xt+se,E=ne-$e,j=fe+(de-$e),me=Me*xt/I*ye,ge=Ee*xt/I*ye;ee.projectionMatrix.makePerspective(E,j,me,ge,ye,I),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert()}}function te(ee,G){G===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(G.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(s===null)return;let G=ee.near,le=ee.far;v.texture!==null&&(v.depthNear>0&&(G=v.depthNear),v.depthFar>0&&(le=v.depthFar)),_.near=T.near=b.near=G,_.far=T.far=b.far=le,(A!==_.near||L!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),A=_.near,L=_.far),b.layers.mask=ee.layers.mask|2,T.layers.mask=ee.layers.mask|4,_.layers.mask=b.layers.mask|T.layers.mask;let de=ee.parent,pe=_.cameras;te(_,de);for(let Ie=0;Ie<pe.length;Ie++)te(pe[Ie],de);pe.length===2?H(_,b,T):_.projectionMatrix.copy(b.projectionMatrix),oe(ee,_,de)};function oe(ee,G,le){le===null?ee.matrix.copy(G.matrixWorld):(ee.matrix.copy(le.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(G.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(G.projectionMatrix),ee.projectionMatrixInverse.copy(G.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=Oa*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(ee){l=ee,u!==null&&(u.fixedFoveation=ee),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=ee)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(_)};let _e=null;function ze(ee,G){if(h=G.getViewerPose(c||a),p=G,h!==null){let le=h.views;d!==null&&(e.setRenderTargetFramebuffer(w,d.framebuffer),e.setRenderTarget(w));let de=!1;le.length!==_.cameras.length&&(_.cameras.length=0,de=!0);for(let st=0;st<le.length;st++){let xt=le[st],Me=null;if(d!==null)Me=d.getViewport(xt);else{let C=f.getViewSubImage(u,xt);Me=C.viewport,st===0&&(e.setRenderTargetTextures(w,C.colorTexture,C.depthStencilTexture),e.setRenderTarget(w))}let Ee=y[st];Ee===void 0&&(Ee=new ti,Ee.layers.enable(st),Ee.viewport=new yn,y[st]=Ee),Ee.matrix.fromArray(xt.transform.matrix),Ee.matrix.decompose(Ee.position,Ee.quaternion,Ee.scale),Ee.projectionMatrix.fromArray(xt.projectionMatrix),Ee.projectionMatrixInverse.copy(Ee.projectionMatrix).invert(),Ee.viewport.set(Me.x,Me.y,Me.width,Me.height),st===0&&(_.matrix.copy(Ee.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),de===!0&&_.cameras.push(Ee)}let pe=s.enabledFeatures;if(pe&&pe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&f){let st=f.getDepthInformation(le[0]);st&&st.isValid&&st.texture&&v.init(e,st,s.renderState)}}for(let le=0;le<M.length;le++){let de=x[le],pe=M[le];de!==null&&pe!==void 0&&pe.update(de,G,c||a)}_e&&_e(ee,G),G.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:G}),p=null}let Re=new $g;Re.setAnimationLoop(ze),this.setAnimationLoop=function(ee){_e=ee},this.dispose=function(){}}},Jr=new Ai,i3=new Qt;function s3(n,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,op(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,w,M,x){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(m,g):g.isMeshToonMaterial?(r(m,g),f(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&d(m,g,x)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,w,M):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===hi&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===hi&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let w=e.get(g),M=w.envMap,x=w.envMapRotation;M&&(m.envMap.value=M,Jr.copy(x),Jr.x*=-1,Jr.y*=-1,Jr.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Jr.y*=-1,Jr.z*=-1),m.envMapRotation.value.setFromMatrix4(i3.makeRotationFromEuler(Jr)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,w,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*w,m.scale.value=M*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,w){m.ior.value=g.ior,g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===hi&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){let w=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function r3(n,e,t,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,M){let x=M.program;i.uniformBlockBinding(w,x)}function c(w,M){let x=s[w.id];x===void 0&&(p(w),x=h(w),s[w.id]=x,w.addEventListener("dispose",m));let P=M.program;i.updateUBOMapping(w,P);let S=e.render.frame;r[w.id]!==S&&(u(w),r[w.id]=S)}function h(w){let M=f();w.__bindingPointIndex=M;let x=n.createBuffer(),P=w.__size,S=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,P,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,x),x}function f(){for(let w=0;w<o;w++)if(a.indexOf(w)===-1)return a.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(w){let M=s[w.id],x=w.uniforms,P=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let S=0,b=x.length;S<b;S++){let T=Array.isArray(x[S])?x[S]:[x[S]];for(let y=0,_=T.length;y<_;y++){let A=T[y];if(d(A,S,y,P)===!0){let L=A.__offset,D=Array.isArray(A.value)?A.value:[A.value],N=0;for(let B=0;B<D.length;B++){let V=D[B],Q=v(V);typeof V=="number"||typeof V=="boolean"?(A.__data[0]=V,n.bufferSubData(n.UNIFORM_BUFFER,L+N,A.__data)):V.isMatrix3?(A.__data[0]=V.elements[0],A.__data[1]=V.elements[1],A.__data[2]=V.elements[2],A.__data[3]=0,A.__data[4]=V.elements[3],A.__data[5]=V.elements[4],A.__data[6]=V.elements[5],A.__data[7]=0,A.__data[8]=V.elements[6],A.__data[9]=V.elements[7],A.__data[10]=V.elements[8],A.__data[11]=0):(V.toArray(A.__data,N),N+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,L,A.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(w,M,x,P){let S=w.value,b=M+"_"+x;if(P[b]===void 0)return typeof S=="number"||typeof S=="boolean"?P[b]=S:P[b]=S.clone(),!0;{let T=P[b];if(typeof S=="number"||typeof S=="boolean"){if(T!==S)return P[b]=S,!0}else if(T.equals(S)===!1)return T.copy(S),!0}return!1}function p(w){let M=w.uniforms,x=0,P=16;for(let b=0,T=M.length;b<T;b++){let y=Array.isArray(M[b])?M[b]:[M[b]];for(let _=0,A=y.length;_<A;_++){let L=y[_],D=Array.isArray(L.value)?L.value:[L.value];for(let N=0,B=D.length;N<B;N++){let V=D[N],Q=v(V),H=x%P,te=H%Q.boundary,oe=H+te;x+=te,oe!==0&&P-oe<Q.storage&&(x+=P-oe),L.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=x,x+=Q.storage}}}let S=x%P;return S>0&&(x+=P-S),w.__size=x,w.__cache={},this}function v(w){let M={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(M.boundary=4,M.storage=4):w.isVector2?(M.boundary=8,M.storage=8):w.isVector3||w.isColor?(M.boundary=16,M.storage=12):w.isVector4?(M.boundary=16,M.storage=16):w.isMatrix3?(M.boundary=48,M.storage=48):w.isMatrix4?(M.boundary=64,M.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),M}function m(w){let M=w.target;M.removeEventListener("dispose",m);let x=a.indexOf(M.__bindingPointIndex);a.splice(x,1),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function g(){for(let w in s)n.deleteBuffer(s[w]);a=[],s={},r={}}return{bind:l,update:c,dispose:g}}var Af=class{constructor(e={}){let{canvas:t=mg(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=a;let p=new Uint32Array(4),v=new Int32Array(4),m=null,g=null,w=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ss,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,P=!1;this._outputColorSpace=Rn;let S=0,b=0,T=null,y=-1,_=null,A=new yn,L=new yn,D=null,N=new mt(0),B=0,V=t.width,Q=t.height,H=1,te=null,oe=null,_e=new yn(0,0,V,Q),ze=new yn(0,0,V,Q),Re=!1,ee=new Wa,G=!1,le=!1,de=new Qt,pe=new Qt,Ie=new O,st=new yn,xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Me=!1;function Ee(){return T===null?H:1}let C=i;function F(R,$){return t.getContext(R,$)}try{let R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"176"}`),t.addEventListener("webglcontextlost",Ae,!1),t.addEventListener("webglcontextrestored",Xe,!1),t.addEventListener("webglcontextcreationerror",je,!1),C===null){let $="webgl2";if(C=F($,R),C===null)throw F($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let ne,fe,se,$e,ye,I,E,j,me,ge,ue,He,Fe,pt,ct,Ce,Ne,Ge,ut,tt,Pt,yt,Et,Y;function Je(){ne=new Sb(C),ne.init(),yt=new e3(C,ne),fe=new gb(C,ne,e,yt),se=new jS(C,ne),fe.reverseDepthBuffer&&u&&se.buffers.depth.setReversed(!0),$e=new Ab(C),ye=new OS,I=new QS(C,ne,se,ye,fe,yt,$e),E=new xb(x),j=new bb(x),me=new Ly(C),Et=new pb(C,me),ge=new wb(C,me,$e,Et),ue=new Cb(C,ge,me,$e),ut=new Eb(C,fe,I),Ce=new vb(ye),He=new BS(x,E,j,ne,fe,Et,Ce),Fe=new s3(x,ye),pt=new VS,ct=new YS(ne),Ge=new db(x,E,j,se,ue,d,l),Ne=new ZS(x,ue,fe),Y=new r3(C,$e,fe,se),tt=new mb(C,ne,$e),Pt=new Tb(C,ne,$e),$e.programs=He.programs,x.capabilities=fe,x.extensions=ne,x.properties=ye,x.renderLists=pt,x.shadowMap=Ne,x.state=se,x.info=$e}Je();let ve=new Tp(x,C);this.xr=ve,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let R=ne.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=ne.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(R){R!==void 0&&(H=R,this.setSize(V,Q,!1))},this.getSize=function(R){return R.set(V,Q)},this.setSize=function(R,$,ie=!0){if(ve.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=R,Q=$,t.width=Math.floor(R*H),t.height=Math.floor($*H),ie===!0&&(t.style.width=R+"px",t.style.height=$+"px"),this.setViewport(0,0,R,$)},this.getDrawingBufferSize=function(R){return R.set(V*H,Q*H).floor()},this.setDrawingBufferSize=function(R,$,ie){V=R,Q=$,H=ie,t.width=Math.floor(R*ie),t.height=Math.floor($*ie),this.setViewport(0,0,R,$)},this.getCurrentViewport=function(R){return R.copy(A)},this.getViewport=function(R){return R.copy(_e)},this.setViewport=function(R,$,ie,ae){R.isVector4?_e.set(R.x,R.y,R.z,R.w):_e.set(R,$,ie,ae),se.viewport(A.copy(_e).multiplyScalar(H).round())},this.getScissor=function(R){return R.copy(ze)},this.setScissor=function(R,$,ie,ae){R.isVector4?ze.set(R.x,R.y,R.z,R.w):ze.set(R,$,ie,ae),se.scissor(L.copy(ze).multiplyScalar(H).round())},this.getScissorTest=function(){return Re},this.setScissorTest=function(R){se.setScissorTest(Re=R)},this.setOpaqueSort=function(R){te=R},this.setTransparentSort=function(R){oe=R},this.getClearColor=function(R){return R.copy(Ge.getClearColor())},this.setClearColor=function(){Ge.setClearColor(...arguments)},this.getClearAlpha=function(){return Ge.getClearAlpha()},this.setClearAlpha=function(){Ge.setClearAlpha(...arguments)},this.clear=function(R=!0,$=!0,ie=!0){let ae=0;if(R){let K=!1;if(T!==null){let Pe=T.texture.format;K=Pe===Kh||Pe===$h||Pe===Yh}if(K){let Pe=T.texture.type,Be=Pe===rs||Pe===fr||Pe===Za||Pe===Ja||Pe===Wh||Pe===qh,Qe=Ge.getClearColor(),We=Ge.getClearAlpha(),bt=Qe.r,At=Qe.g,gt=Qe.b;Be?(p[0]=bt,p[1]=At,p[2]=gt,p[3]=We,C.clearBufferuiv(C.COLOR,0,p)):(v[0]=bt,v[1]=At,v[2]=gt,v[3]=We,C.clearBufferiv(C.COLOR,0,v))}else ae|=C.COLOR_BUFFER_BIT}$&&(ae|=C.DEPTH_BUFFER_BIT),ie&&(ae|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(ae)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ae,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",je,!1),Ge.dispose(),pt.dispose(),ct.dispose(),ye.dispose(),E.dispose(),j.dispose(),ue.dispose(),Et.dispose(),Y.dispose(),He.dispose(),ve.dispose(),ve.removeEventListener("sessionstart",U),ve.removeEventListener("sessionend",J),X.stop()};function Ae(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function Xe(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;let R=$e.autoReset,$=Ne.enabled,ie=Ne.autoUpdate,ae=Ne.needsUpdate,K=Ne.type;Je(),$e.autoReset=R,Ne.enabled=$,Ne.autoUpdate=ie,Ne.needsUpdate=ae,Ne.type=K}function je(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function z(R){let $=R.target;$.removeEventListener("dispose",z),xe($)}function xe(R){Se(R),ye.remove(R)}function Se(R){let $=ye.get(R).programs;$!==void 0&&($.forEach(function(ie){He.releaseProgram(ie)}),R.isShaderMaterial&&He.releaseShaderCache(R))}this.renderBufferDirect=function(R,$,ie,ae,K,Pe){$===null&&($=xt);let Be=K.isMesh&&K.matrixWorld.determinant()<0,Qe=Ke(R,$,ie,ae,K);se.setMaterial(ae,Be);let We=ie.index,bt=1;if(ae.wireframe===!0){if(We=ge.getWireframeAttribute(ie),We===void 0)return;bt=2}let At=ie.drawRange,gt=ie.attributes.position,et=At.start*bt,ht=(At.start+At.count)*bt;Pe!==null&&(et=Math.max(et,Pe.start*bt),ht=Math.min(ht,(Pe.start+Pe.count)*bt)),We!==null?(et=Math.max(et,0),ht=Math.min(ht,We.count)):gt!=null&&(et=Math.max(et,0),ht=Math.min(ht,gt.count));let Ze=ht-et;if(Ze<0||Ze===1/0)return;Et.setup(K,ae,Qe,ie,We);let Dt,lt=tt;if(We!==null&&(Dt=me.get(We),lt=Pt,lt.setIndex(Dt)),K.isMesh)ae.wireframe===!0?(se.setLineWidth(ae.wireframeLinewidth*Ee()),lt.setMode(C.LINES)):lt.setMode(C.TRIANGLES);else if(K.isLine){let Mt=ae.linewidth;Mt===void 0&&(Mt=1),se.setLineWidth(Mt*Ee()),K.isLineSegments?lt.setMode(C.LINES):K.isLineLoop?lt.setMode(C.LINE_LOOP):lt.setMode(C.LINE_STRIP)}else K.isPoints?lt.setMode(C.POINTS):K.isSprite&&lt.setMode(C.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)El("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),lt.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(ne.get("WEBGL_multi_draw"))lt.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let Mt=K._multiDrawStarts,sn=K._multiDrawCounts,Nt=K._multiDrawCount,wn=We?me.get(We).bytesPerElement:1,Z=ye.get(ae).currentProgram.getUniforms();for(let W=0;W<Nt;W++)Z.setValue(C,"_gl_DrawID",W),lt.render(Mt[W]/wn,sn[W])}else if(K.isInstancedMesh)lt.renderInstances(et,Ze,K.count);else if(ie.isInstancedBufferGeometry){let Mt=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,sn=Math.min(ie.instanceCount,Mt);lt.renderInstances(et,Ze,sn)}else lt.render(et,Ze)};function re(R,$,ie){R.transparent===!0&&R.side===qn&&R.forceSinglePass===!1?(R.side=hi,R.needsUpdate=!0,it(R,$,ie),R.side=zs,R.needsUpdate=!0,it(R,$,ie),R.side=qn):it(R,$,ie)}this.compile=function(R,$,ie=null){ie===null&&(ie=R),g=ct.get(ie),g.init($),M.push(g),ie.traverseVisible(function(K){K.isLight&&K.layers.test($.layers)&&(g.pushLight(K),K.castShadow&&g.pushShadow(K))}),R!==ie&&R.traverseVisible(function(K){K.isLight&&K.layers.test($.layers)&&(g.pushLight(K),K.castShadow&&g.pushShadow(K))}),g.setupLights();let ae=new Set;return R.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let Pe=K.material;if(Pe)if(Array.isArray(Pe))for(let Be=0;Be<Pe.length;Be++){let Qe=Pe[Be];re(Qe,ie,K),ae.add(Qe)}else re(Pe,ie,K),ae.add(Pe)}),g=M.pop(),ae},this.compileAsync=function(R,$,ie=null){let ae=this.compile(R,$,ie);return new Promise(K=>{function Pe(){if(ae.forEach(function(Be){ye.get(Be).currentProgram.isReady()&&ae.delete(Be)}),ae.size===0){K(R);return}setTimeout(Pe,10)}ne.get("KHR_parallel_shader_compile")!==null?Pe():setTimeout(Pe,10)})};let Te=null;function Ue(R){Te&&Te(R)}function U(){X.stop()}function J(){X.start()}let X=new $g;X.setAnimationLoop(Ue),typeof self<"u"&&X.setContext(self),this.setAnimationLoop=function(R){Te=R,ve.setAnimationLoop(R),R===null?X.stop():X.start()},ve.addEventListener("sessionstart",U),ve.addEventListener("sessionend",J),this.render=function(R,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),ve.enabled===!0&&ve.isPresenting===!0&&(ve.cameraAutoUpdate===!0&&ve.updateCamera($),$=ve.getCamera()),R.isScene===!0&&R.onBeforeRender(x,R,$,T),g=ct.get(R,M.length),g.init($),M.push(g),pe.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),ee.setFromProjectionMatrix(pe),le=this.localClippingEnabled,G=Ce.init(this.clippingPlanes,le),m=pt.get(R,w.length),m.init(),w.push(m),ve.enabled===!0&&ve.isPresenting===!0){let Pe=x.xr.getDepthSensingMesh();Pe!==null&&ce(Pe,$,-1/0,x.sortObjects)}ce(R,$,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(te,oe),Me=ve.enabled===!1||ve.isPresenting===!1||ve.hasDepthSensing()===!1,Me&&Ge.addToRenderList(m,R),this.info.render.frame++,G===!0&&Ce.beginShadows();let ie=g.state.shadowsArray;Ne.render(ie,R,$),G===!0&&Ce.endShadows(),this.info.autoReset===!0&&this.info.reset();let ae=m.opaque,K=m.transmissive;if(g.setupLights(),$.isArrayCamera){let Pe=$.cameras;if(K.length>0)for(let Be=0,Qe=Pe.length;Be<Qe;Be++){let We=Pe[Be];Le(ae,K,R,We)}Me&&Ge.render(R);for(let Be=0,Qe=Pe.length;Be<Qe;Be++){let We=Pe[Be];dt(m,R,We,We.viewport)}}else K.length>0&&Le(ae,K,R,$),Me&&Ge.render(R),dt(m,R,$);T!==null&&b===0&&(I.updateMultisampleRenderTarget(T),I.updateRenderTargetMipmap(T)),R.isScene===!0&&R.onAfterRender(x,R,$),Et.resetDefaultState(),y=-1,_=null,M.pop(),M.length>0?(g=M[M.length-1],G===!0&&Ce.setGlobalState(x.clippingPlanes,g.state.camera)):g=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function ce(R,$,ie,ae){if(R.visible===!1)return;if(R.layers.test($.layers)){if(R.isGroup)ie=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update($);else if(R.isLight)g.pushLight(R),R.castShadow&&g.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||ee.intersectsSprite(R)){ae&&st.setFromMatrixPosition(R.matrixWorld).applyMatrix4(pe);let Be=ue.update(R),Qe=R.material;Qe.visible&&m.push(R,Be,Qe,ie,st.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||ee.intersectsObject(R))){let Be=ue.update(R),Qe=R.material;if(ae&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),st.copy(R.boundingSphere.center)):(Be.boundingSphere===null&&Be.computeBoundingSphere(),st.copy(Be.boundingSphere.center)),st.applyMatrix4(R.matrixWorld).applyMatrix4(pe)),Array.isArray(Qe)){let We=Be.groups;for(let bt=0,At=We.length;bt<At;bt++){let gt=We[bt],et=Qe[gt.materialIndex];et&&et.visible&&m.push(R,Be,et,ie,st.z,gt)}}else Qe.visible&&m.push(R,Be,Qe,ie,st.z,null)}}let Pe=R.children;for(let Be=0,Qe=Pe.length;Be<Qe;Be++)ce(Pe[Be],$,ie,ae)}function dt(R,$,ie,ae){let K=R.opaque,Pe=R.transmissive,Be=R.transparent;g.setupLightsView(ie),G===!0&&Ce.setGlobalState(x.clippingPlanes,ie),ae&&se.viewport(A.copy(ae)),K.length>0&&be(K,$,ie),Pe.length>0&&be(Pe,$,ie),Be.length>0&&be(Be,$,ie),se.buffers.depth.setTest(!0),se.buffers.depth.setMask(!0),se.buffers.color.setMask(!0),se.setPolygonOffset(!1)}function Le(R,$,ie,ae){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[ae.id]===void 0&&(g.state.transmissionRenderTarget[ae.id]=new Wn(1,1,{generateMipmaps:!0,type:ne.has("EXT_color_buffer_half_float")||ne.has("EXT_color_buffer_float")?vi:rs,minFilter:zi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Yt.workingColorSpace}));let Pe=g.state.transmissionRenderTarget[ae.id],Be=ae.viewport||A;Pe.setSize(Be.z*x.transmissionResolutionScale,Be.w*x.transmissionResolutionScale);let Qe=x.getRenderTarget();x.setRenderTarget(Pe),x.getClearColor(N),B=x.getClearAlpha(),B<1&&x.setClearColor(16777215,.5),x.clear(),Me&&Ge.render(ie);let We=x.toneMapping;x.toneMapping=ss;let bt=ae.viewport;if(ae.viewport!==void 0&&(ae.viewport=void 0),g.setupLightsView(ae),G===!0&&Ce.setGlobalState(x.clippingPlanes,ae),be(R,ie,ae),I.updateMultisampleRenderTarget(Pe),I.updateRenderTargetMipmap(Pe),ne.has("WEBGL_multisampled_render_to_texture")===!1){let At=!1;for(let gt=0,et=$.length;gt<et;gt++){let ht=$[gt],Ze=ht.object,Dt=ht.geometry,lt=ht.material,Mt=ht.group;if(lt.side===qn&&Ze.layers.test(ae.layers)){let sn=lt.side;lt.side=hi,lt.needsUpdate=!0,Ve(Ze,ie,ae,Dt,lt,Mt),lt.side=sn,lt.needsUpdate=!0,At=!0}}At===!0&&(I.updateMultisampleRenderTarget(Pe),I.updateRenderTargetMipmap(Pe))}x.setRenderTarget(Qe),x.setClearColor(N,B),bt!==void 0&&(ae.viewport=bt),x.toneMapping=We}function be(R,$,ie){let ae=$.isScene===!0?$.overrideMaterial:null;for(let K=0,Pe=R.length;K<Pe;K++){let Be=R[K],Qe=Be.object,We=Be.geometry,bt=Be.group,At=Be.material;At.allowOverride===!0&&ae!==null&&(At=ae),Qe.layers.test(ie.layers)&&Ve(Qe,$,ie,We,At,bt)}}function Ve(R,$,ie,ae,K,Pe){R.onBeforeRender(x,$,ie,ae,K,Pe),R.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),K.onBeforeRender(x,$,ie,ae,R,Pe),K.transparent===!0&&K.side===qn&&K.forceSinglePass===!1?(K.side=hi,K.needsUpdate=!0,x.renderBufferDirect(ie,$,ae,K,R,Pe),K.side=zs,K.needsUpdate=!0,x.renderBufferDirect(ie,$,ae,K,R,Pe),K.side=qn):x.renderBufferDirect(ie,$,ae,K,R,Pe),R.onAfterRender(x,$,ie,ae,K,Pe)}function it(R,$,ie){$.isScene!==!0&&($=xt);let ae=ye.get(R),K=g.state.lights,Pe=g.state.shadowsArray,Be=K.state.version,Qe=He.getParameters(R,K.state,Pe,$,ie),We=He.getProgramCacheKey(Qe),bt=ae.programs;ae.environment=R.isMeshStandardMaterial?$.environment:null,ae.fog=$.fog,ae.envMap=(R.isMeshStandardMaterial?j:E).get(R.envMap||ae.environment),ae.envMapRotation=ae.environment!==null&&R.envMap===null?$.environmentRotation:R.envMapRotation,bt===void 0&&(R.addEventListener("dispose",z),bt=new Map,ae.programs=bt);let At=bt.get(We);if(At!==void 0){if(ae.currentProgram===At&&ae.lightsStateVersion===Be)return nt(R,Qe),At}else Qe.uniforms=He.getUniforms(R),R.onBeforeCompile(Qe,x),At=He.acquireProgram(Qe,We),bt.set(We,At),ae.uniforms=Qe.uniforms;let gt=ae.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(gt.clippingPlanes=Ce.uniform),nt(R,Qe),ae.needsLights=Rt(R),ae.lightsStateVersion=Be,ae.needsLights&&(gt.ambientLightColor.value=K.state.ambient,gt.lightProbe.value=K.state.probe,gt.directionalLights.value=K.state.directional,gt.directionalLightShadows.value=K.state.directionalShadow,gt.spotLights.value=K.state.spot,gt.spotLightShadows.value=K.state.spotShadow,gt.rectAreaLights.value=K.state.rectArea,gt.ltc_1.value=K.state.rectAreaLTC1,gt.ltc_2.value=K.state.rectAreaLTC2,gt.pointLights.value=K.state.point,gt.pointLightShadows.value=K.state.pointShadow,gt.hemisphereLights.value=K.state.hemi,gt.directionalShadowMap.value=K.state.directionalShadowMap,gt.directionalShadowMatrix.value=K.state.directionalShadowMatrix,gt.spotShadowMap.value=K.state.spotShadowMap,gt.spotLightMatrix.value=K.state.spotLightMatrix,gt.spotLightMap.value=K.state.spotLightMap,gt.pointShadowMap.value=K.state.pointShadowMap,gt.pointShadowMatrix.value=K.state.pointShadowMatrix),ae.currentProgram=At,ae.uniformsList=null,At}function we(R){if(R.uniformsList===null){let $=R.currentProgram.getUniforms();R.uniformsList=no.seqWithValue($.seq,R.uniforms)}return R.uniformsList}function nt(R,$){let ie=ye.get(R);ie.outputColorSpace=$.outputColorSpace,ie.batching=$.batching,ie.batchingColor=$.batchingColor,ie.instancing=$.instancing,ie.instancingColor=$.instancingColor,ie.instancingMorph=$.instancingMorph,ie.skinning=$.skinning,ie.morphTargets=$.morphTargets,ie.morphNormals=$.morphNormals,ie.morphColors=$.morphColors,ie.morphTargetsCount=$.morphTargetsCount,ie.numClippingPlanes=$.numClippingPlanes,ie.numIntersection=$.numClipIntersection,ie.vertexAlphas=$.vertexAlphas,ie.vertexTangents=$.vertexTangents,ie.toneMapping=$.toneMapping}function Ke(R,$,ie,ae,K){$.isScene!==!0&&($=xt),I.resetTextureUnits();let Pe=$.fog,Be=ae.isMeshStandardMaterial?$.environment:null,Qe=T===null?x.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Nr,We=(ae.isMeshStandardMaterial?j:E).get(ae.envMap||Be),bt=ae.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,At=!!ie.attributes.tangent&&(!!ae.normalMap||ae.anisotropy>0),gt=!!ie.morphAttributes.position,et=!!ie.morphAttributes.normal,ht=!!ie.morphAttributes.color,Ze=ss;ae.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Ze=x.toneMapping);let Dt=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,lt=Dt!==void 0?Dt.length:0,Mt=ye.get(ae),sn=g.state.lights;if(G===!0&&(le===!0||R!==_)){let ke=R===_&&ae.id===y;Ce.setState(ae,R,ke)}let Nt=!1;ae.version===Mt.__version?(Mt.needsLights&&Mt.lightsStateVersion!==sn.state.version||Mt.outputColorSpace!==Qe||K.isBatchedMesh&&Mt.batching===!1||!K.isBatchedMesh&&Mt.batching===!0||K.isBatchedMesh&&Mt.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&Mt.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&Mt.instancing===!1||!K.isInstancedMesh&&Mt.instancing===!0||K.isSkinnedMesh&&Mt.skinning===!1||!K.isSkinnedMesh&&Mt.skinning===!0||K.isInstancedMesh&&Mt.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Mt.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Mt.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Mt.instancingMorph===!1&&K.morphTexture!==null||Mt.envMap!==We||ae.fog===!0&&Mt.fog!==Pe||Mt.numClippingPlanes!==void 0&&(Mt.numClippingPlanes!==Ce.numPlanes||Mt.numIntersection!==Ce.numIntersection)||Mt.vertexAlphas!==bt||Mt.vertexTangents!==At||Mt.morphTargets!==gt||Mt.morphNormals!==et||Mt.morphColors!==ht||Mt.toneMapping!==Ze||Mt.morphTargetsCount!==lt)&&(Nt=!0):(Nt=!0,Mt.__version=ae.version);let wn=Mt.currentProgram;Nt===!0&&(wn=it(ae,$,K));let Z=!1,W=!1,he=!1,q=wn.getUniforms(),k=Mt.uniforms;if(se.useProgram(wn.program)&&(Z=!0,W=!0,he=!0),ae.id!==y&&(y=ae.id,W=!0),Z||_!==R){se.buffers.depth.getReversed()?(de.copy(R.projectionMatrix),vg(de),xg(de),q.setValue(C,"projectionMatrix",de)):q.setValue(C,"projectionMatrix",R.projectionMatrix),q.setValue(C,"viewMatrix",R.matrixWorldInverse);let qe=q.map.cameraPosition;qe!==void 0&&qe.setValue(C,Ie.setFromMatrixPosition(R.matrixWorld)),fe.logarithmicDepthBuffer&&q.setValue(C,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(ae.isMeshPhongMaterial||ae.isMeshToonMaterial||ae.isMeshLambertMaterial||ae.isMeshBasicMaterial||ae.isMeshStandardMaterial||ae.isShaderMaterial)&&q.setValue(C,"isOrthographic",R.isOrthographicCamera===!0),_!==R&&(_=R,W=!0,he=!0)}if(K.isSkinnedMesh){q.setOptional(C,K,"bindMatrix"),q.setOptional(C,K,"bindMatrixInverse");let ke=K.skeleton;ke&&(ke.boneTexture===null&&ke.computeBoneTexture(),q.setValue(C,"boneTexture",ke.boneTexture,I))}K.isBatchedMesh&&(q.setOptional(C,K,"batchingTexture"),q.setValue(C,"batchingTexture",K._matricesTexture,I),q.setOptional(C,K,"batchingIdTexture"),q.setValue(C,"batchingIdTexture",K._indirectTexture,I),q.setOptional(C,K,"batchingColorTexture"),K._colorsTexture!==null&&q.setValue(C,"batchingColorTexture",K._colorsTexture,I));let Oe=ie.morphAttributes;if((Oe.position!==void 0||Oe.normal!==void 0||Oe.color!==void 0)&&ut.update(K,ie,wn),(W||Mt.receiveShadow!==K.receiveShadow)&&(Mt.receiveShadow=K.receiveShadow,q.setValue(C,"receiveShadow",K.receiveShadow)),ae.isMeshGouraudMaterial&&ae.envMap!==null&&(k.envMap.value=We,k.flipEnvMap.value=We.isCubeTexture&&We.isRenderTargetTexture===!1?-1:1),ae.isMeshStandardMaterial&&ae.envMap===null&&$.environment!==null&&(k.envMapIntensity.value=$.environmentIntensity),W&&(q.setValue(C,"toneMappingExposure",x.toneMappingExposure),Mt.needsLights&&Ct(k,he),Pe&&ae.fog===!0&&Fe.refreshFogUniforms(k,Pe),Fe.refreshMaterialUniforms(k,ae,H,Q,g.state.transmissionRenderTarget[R.id]),no.upload(C,we(Mt),k,I)),ae.isShaderMaterial&&ae.uniformsNeedUpdate===!0&&(no.upload(C,we(Mt),k,I),ae.uniformsNeedUpdate=!1),ae.isSpriteMaterial&&q.setValue(C,"center",K.center),q.setValue(C,"modelViewMatrix",K.modelViewMatrix),q.setValue(C,"normalMatrix",K.normalMatrix),q.setValue(C,"modelMatrix",K.matrixWorld),ae.isShaderMaterial||ae.isRawShaderMaterial){let ke=ae.uniformsGroups;for(let qe=0,vt=ke.length;qe<vt;qe++){let rt=ke[qe];Y.update(rt,wn),Y.bind(rt,wn)}}return wn}function Ct(R,$){R.ambientLightColor.needsUpdate=$,R.lightProbe.needsUpdate=$,R.directionalLights.needsUpdate=$,R.directionalLightShadows.needsUpdate=$,R.pointLights.needsUpdate=$,R.pointLightShadows.needsUpdate=$,R.spotLights.needsUpdate=$,R.spotLightShadows.needsUpdate=$,R.rectAreaLights.needsUpdate=$,R.hemisphereLights.needsUpdate=$}function Rt(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(R,$,ie){let ae=ye.get(R);ae.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,ae.__autoAllocateDepthBuffer===!1&&(ae.__useRenderToTexture=!1),ye.get(R.texture).__webglTexture=$,ye.get(R.depthTexture).__webglTexture=ae.__autoAllocateDepthBuffer?void 0:ie,ae.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,$){let ie=ye.get(R);ie.__webglFramebuffer=$,ie.__useDefaultFramebuffer=$===void 0};let Tt=C.createFramebuffer();this.setRenderTarget=function(R,$=0,ie=0){T=R,S=$,b=ie;let ae=!0,K=null,Pe=!1,Be=!1;if(R){let We=ye.get(R);if(We.__useDefaultFramebuffer!==void 0)se.bindFramebuffer(C.FRAMEBUFFER,null),ae=!1;else if(We.__webglFramebuffer===void 0)I.setupRenderTarget(R);else if(We.__hasExternalTextures)I.rebindTextures(R,ye.get(R.texture).__webglTexture,ye.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let gt=R.depthTexture;if(We.__boundDepthTexture!==gt){if(gt!==null&&ye.has(gt)&&(R.width!==gt.image.width||R.height!==gt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(R)}}let bt=R.texture;(bt.isData3DTexture||bt.isDataArrayTexture||bt.isCompressedArrayTexture)&&(Be=!0);let At=ye.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(At[$])?K=At[$][ie]:K=At[$],Pe=!0):R.samples>0&&I.useMultisampledRTT(R)===!1?K=ye.get(R).__webglMultisampledFramebuffer:Array.isArray(At)?K=At[ie]:K=At,A.copy(R.viewport),L.copy(R.scissor),D=R.scissorTest}else A.copy(_e).multiplyScalar(H).floor(),L.copy(ze).multiplyScalar(H).floor(),D=Re;if(ie!==0&&(K=Tt),se.bindFramebuffer(C.FRAMEBUFFER,K)&&ae&&se.drawBuffers(R,K),se.viewport(A),se.scissor(L),se.setScissorTest(D),Pe){let We=ye.get(R.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+$,We.__webglTexture,ie)}else if(Be){let We=ye.get(R.texture),bt=$;C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,We.__webglTexture,ie,bt)}else if(R!==null&&ie!==0){let We=ye.get(R.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,We.__webglTexture,ie)}y=-1},this.readRenderTargetPixels=function(R,$,ie,ae,K,Pe,Be){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Qe=ye.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Be!==void 0&&(Qe=Qe[Be]),Qe){se.bindFramebuffer(C.FRAMEBUFFER,Qe);try{let We=R.texture,bt=We.format,At=We.type;if(!fe.textureFormatReadable(bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!fe.textureTypeReadable(At)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=R.width-ae&&ie>=0&&ie<=R.height-K&&C.readPixels($,ie,ae,K,yt.convert(bt),yt.convert(At),Pe)}finally{let We=T!==null?ye.get(T).__webglFramebuffer:null;se.bindFramebuffer(C.FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(R,$,ie,ae,K,Pe,Be){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Qe=ye.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Be!==void 0&&(Qe=Qe[Be]),Qe)if($>=0&&$<=R.width-ae&&ie>=0&&ie<=R.height-K){se.bindFramebuffer(C.FRAMEBUFFER,Qe);let We=R.texture,bt=We.format,At=We.type;if(!fe.textureFormatReadable(bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!fe.textureTypeReadable(At))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let gt=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,gt),C.bufferData(C.PIXEL_PACK_BUFFER,Pe.byteLength,C.STREAM_READ),C.readPixels($,ie,ae,K,yt.convert(bt),yt.convert(At),0);let et=T!==null?ye.get(T).__webglFramebuffer:null;se.bindFramebuffer(C.FRAMEBUFFER,et);let ht=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await gg(C,ht,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,gt),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,Pe),C.deleteBuffer(gt),C.deleteSync(ht),Pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,$=null,ie=0){let ae=Math.pow(2,-ie),K=Math.floor(R.image.width*ae),Pe=Math.floor(R.image.height*ae),Be=$!==null?$.x:0,Qe=$!==null?$.y:0;I.setTexture2D(R,0),C.copyTexSubImage2D(C.TEXTURE_2D,ie,0,0,Be,Qe,K,Pe),se.unbindTexture()};let kt=C.createFramebuffer(),mn=C.createFramebuffer();this.copyTextureToTexture=function(R,$,ie=null,ae=null,K=0,Pe=null){Pe===null&&(K!==0?(El("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Pe=K,K=0):Pe=0);let Be,Qe,We,bt,At,gt,et,ht,Ze,Dt=R.isCompressedTexture?R.mipmaps[Pe]:R.image;if(ie!==null)Be=ie.max.x-ie.min.x,Qe=ie.max.y-ie.min.y,We=ie.isBox3?ie.max.z-ie.min.z:1,bt=ie.min.x,At=ie.min.y,gt=ie.isBox3?ie.min.z:0;else{let Oe=Math.pow(2,-K);Be=Math.floor(Dt.width*Oe),Qe=Math.floor(Dt.height*Oe),R.isDataArrayTexture?We=Dt.depth:R.isData3DTexture?We=Math.floor(Dt.depth*Oe):We=1,bt=0,At=0,gt=0}ae!==null?(et=ae.x,ht=ae.y,Ze=ae.z):(et=0,ht=0,Ze=0);let lt=yt.convert($.format),Mt=yt.convert($.type),sn;$.isData3DTexture?(I.setTexture3D($,0),sn=C.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(I.setTexture2DArray($,0),sn=C.TEXTURE_2D_ARRAY):(I.setTexture2D($,0),sn=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,$.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,$.unpackAlignment);let Nt=C.getParameter(C.UNPACK_ROW_LENGTH),wn=C.getParameter(C.UNPACK_IMAGE_HEIGHT),Z=C.getParameter(C.UNPACK_SKIP_PIXELS),W=C.getParameter(C.UNPACK_SKIP_ROWS),he=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,Dt.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Dt.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,bt),C.pixelStorei(C.UNPACK_SKIP_ROWS,At),C.pixelStorei(C.UNPACK_SKIP_IMAGES,gt);let q=R.isDataArrayTexture||R.isData3DTexture,k=$.isDataArrayTexture||$.isData3DTexture;if(R.isDepthTexture){let Oe=ye.get(R),ke=ye.get($),qe=ye.get(Oe.__renderTarget),vt=ye.get(ke.__renderTarget);se.bindFramebuffer(C.READ_FRAMEBUFFER,qe.__webglFramebuffer),se.bindFramebuffer(C.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let rt=0;rt<We;rt++)q&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,ye.get(R).__webglTexture,K,gt+rt),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,ye.get($).__webglTexture,Pe,Ze+rt)),C.blitFramebuffer(bt,At,Be,Qe,et,ht,Be,Qe,C.DEPTH_BUFFER_BIT,C.NEAREST);se.bindFramebuffer(C.READ_FRAMEBUFFER,null),se.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(K!==0||R.isRenderTargetTexture||ye.has(R)){let Oe=ye.get(R),ke=ye.get($);se.bindFramebuffer(C.READ_FRAMEBUFFER,kt),se.bindFramebuffer(C.DRAW_FRAMEBUFFER,mn);for(let qe=0;qe<We;qe++)q?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Oe.__webglTexture,K,gt+qe):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Oe.__webglTexture,K),k?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,ke.__webglTexture,Pe,Ze+qe):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,ke.__webglTexture,Pe),K!==0?C.blitFramebuffer(bt,At,Be,Qe,et,ht,Be,Qe,C.COLOR_BUFFER_BIT,C.NEAREST):k?C.copyTexSubImage3D(sn,Pe,et,ht,Ze+qe,bt,At,Be,Qe):C.copyTexSubImage2D(sn,Pe,et,ht,bt,At,Be,Qe);se.bindFramebuffer(C.READ_FRAMEBUFFER,null),se.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else k?R.isDataTexture||R.isData3DTexture?C.texSubImage3D(sn,Pe,et,ht,Ze,Be,Qe,We,lt,Mt,Dt.data):$.isCompressedArrayTexture?C.compressedTexSubImage3D(sn,Pe,et,ht,Ze,Be,Qe,We,lt,Dt.data):C.texSubImage3D(sn,Pe,et,ht,Ze,Be,Qe,We,lt,Mt,Dt):R.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,Pe,et,ht,Be,Qe,lt,Mt,Dt.data):R.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,Pe,et,ht,Dt.width,Dt.height,lt,Dt.data):C.texSubImage2D(C.TEXTURE_2D,Pe,et,ht,Be,Qe,lt,Mt,Dt);C.pixelStorei(C.UNPACK_ROW_LENGTH,Nt),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,wn),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Z),C.pixelStorei(C.UNPACK_SKIP_ROWS,W),C.pixelStorei(C.UNPACK_SKIP_IMAGES,he),Pe===0&&$.generateMipmaps&&C.generateMipmap(sn),se.unbindTexture()},this.copyTextureToTexture3D=function(R,$,ie=null,ae=null,K=0){return El('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,$,ie,ae,K)},this.initRenderTarget=function(R){ye.get(R).__webglFramebuffer===void 0&&I.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?I.setTextureCube(R,0):R.isData3DTexture?I.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?I.setTexture2DArray(R,0):I.setTexture2D(R,0),se.unbindTexture()},this.resetState=function(){S=0,b=0,T=null,se.reset(),Et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xs}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Yt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Yt._getUnpackColorSpace()}};var ro={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Pi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},a3=new Wr(-1,1,1,-1,0,1),Ep=class extends en{constructor(){super(),this.setAttribute("position",new Lt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Lt([0,2,0,0,2,0],2))}},o3=new Ep,ur=class{constructor(e){this._mesh=new Jt(o3,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,a3)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Cf=class extends Pi{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Gt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=qs.clone(e.uniforms),this.material=new Gt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new ur(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Rl=class extends Pi{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Rf=class extends Pi{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Pf=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new De);this._width=i.width,this._height=i.height,t=new Wn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:vi}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Cf(ro),this.copyPass.material.blending=is,this.clock=new vl}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Rl!==void 0&&(a instanceof Rl?i=!0:a instanceof Rf&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new De);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var If=class extends Pi{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new mt}render(e,t,i){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var Qg={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new mt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var ao=class n extends Pi{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new De(e.x,e.y):new De(256,256),this.clearColor=new mt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Wn(r,a,{type:vi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let f=new Wn(r,a,{type:vi});f.texture.name="UnrealBloomPass.h"+h,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let u=new Wn(r,a,{type:vi});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),a=Math.round(a/2)}let o=Qg;this.highPassUniforms=qs.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Gt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new De(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=qs.clone(ro.uniforms),this.blendMaterial=new Gt({uniforms:this.copyUniforms,vertexShader:ro.vertexShader,fragmentShader:ro.fragmentShader,blending:gi,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new mt,this._oldClearAlpha=1,this._basic=new on,this._fsQuad=new ur(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new De(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[];for(let i=0;i<e;i++)t.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new Gt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new De(.5,.5)},direction:{value:new De(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}_getCompositeMaterial(e){return new Gt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};ao.BlurDirectionX=new De(1,0);ao.BlurDirectionY=new De(0,1);var Pl={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Lf=class extends Pi{constructor(){super(),this.uniforms=qs.clone(Pl.uniforms),this.material=new dl({name:Pl.name,uniforms:this.uniforms,vertexShader:Pl.vertexShader,fragmentShader:Pl.fragmentShader}),this._fsQuad=new ur(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Yt.getTransfer(this._outputColorSpace)===jt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Dh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Uh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===kh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Fh?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Bh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Oh?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Nh&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var oo=`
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
`;function cs(n){let e=n<2?[[68,112],[607,648],[776,896]]:[[68,112],[747,896]],t=0,i=e.map(([o,l])=>{let c=o-t;return t+=l-o,{start:o,end:l,offset:c}}),s=n<2?596:730,r=n<2?686:813,a={start:s,end:r,offset:s-t-4};return{height:t+4+r-s,hudHeight:t,strips:i,nameStrip:a}}var t1=4.8,n1=1.15;function Df(n,e){if(n<=0)return-1;let t=(n+e%113*.031)%t1/n1;return t<=1?t:-1}function e1(n){let{height:e,strips:t}=cs(n);return t.map(({start:i,end:s,offset:r})=>`if(row>=${i}. && row<${s}.) ink=texture2D(kiraPrint,vec2(p.x,1.-(row-${r}.)/${e}.));`).join(`
  `)}var i1=(n=!1)=>`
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
  ${e1(0)}
#else
  ${e1(2)}
#endif
  ink.rgb=clamp(ink.rgb/max(ink.a,1./255.),0.,1.);
  ink=sRGBTransferEOTF(ink);
  float pulse=pow(.5+.5*cos(6.2831853*(p.x*.74+p.y*.39+dot(uTilt,vec2(.87,-.48))-uTime*.17)),8.);
  float faint=step(.89,uFoilSweep)*pulse${n?"*step(.5,uIsFoil)":""};
  // The printed lettering and counters keep their contrast under the prism.
  ink.rgb=kiraScreen(ink.rgb,ink.rgb*kiraSpectrum(p.x*1.4+uTilt.x)*faint*.45);
  if(uIsFoil>.5 && uFoilSweep>=.96 && uTime>0.) {
    float pass=mod(uTime+seed*.031,${t1})/${n1};
#if CARD_RANK < 2
    const float top=${cs(0).nameStrip.start}., bottom=${cs(0).nameStrip.end}.;
    const float offset=${cs(0).nameStrip.offset}., height=${cs(0).height}.;
#else
    const float top=${cs(2).nameStrip.start}., bottom=${cs(2).nameStrip.end}.;
    const float offset=${cs(2).nameStrip.offset}., height=${cs(2).height}.;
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
`,s1=i1(),r1=i1(!0);function ea(n,e,t){let i=n[e]??0,s=n[e==="atk"?"normalAtk":"normalHp"]??i,r=Math.max(0,Math.min(1,(t-.35)/.65));return Math.round(s+(i-s)*r*r*(3-2*r))}function Vi(n,e,t,i){let s=-.1+1.2*i,r=a=>(s-(1-a)*.35)/.65*e;n.beginPath(),n.moveTo(0,0),n.lineTo(r(0),0),n.lineTo(r(1),t),n.lineTo(0,t),n.closePath(),n.clip()}function Il(n,e,t,i){if(i<=0||i>=1)return;let s=-.1+1.2*i,r=o=>(s-(1-o)*.35)/.65*e,a=n.createLinearGradient(r(0),0,r(1),t);for(let[o,l]of[[0,"#f9d6ff"],[.24,"#e5ffff"],[.53,"#fff8d9"],[.78,"#d0e4ff"],[1,"#f9deff"]])a.addColorStop(o,l);n.save(),n.shadowColor="#e3d4ff",n.shadowBlur=12,n.globalAlpha*=Math.min(1,i*12,(1-i)*12),n.strokeStyle=a,n.lineWidth=e*.15,n.beginPath(),n.moveTo(r(0),0),n.lineTo(r(1),t),n.stroke(),n.lineWidth=e*.017,n.strokeStyle="#fffafa",n.stroke(),n.restore()}function ii(n,e,t,i,s){n.beginPath(),n.moveTo(e,t-i),n.quadraticCurveTo(e+i*.16,t-i*.16,e+i*.75,t),n.quadraticCurveTo(e+i*.16,t+i*.16,e,t+i),n.quadraticCurveTo(e-i*.16,t+i*.16,e-i*.75,t),n.quadraticCurveTo(e-i*.16,t-i*.16,e,t-i),n.fillStyle=s,n.fill()}var Ii=640,Li=896,c1=.73,h1=.27,dr=.22,Ff=.055,Cp=.2,f1=.78,Rp=.49,Dl=[[2.2,-3.3],[3.6,-5.3]],co=.045,u1=.13,d1=.62,Nf=.77,kf=["#60cdff","#64ffe5","#ffe584","#ff89cb","#af96ff"],Ll,a1;function l3(n,e,t,i,s,r){let a=kf[r],o=kf[(r+2)%kf.length];if(n.save(),n.translate(e,t),n.scale(Rp,Rp),n.rotate(s),i>9){let c=n.createRadialGradient(0,0,0,0,0,i);c.addColorStop(0,a+"de"),c.addColorStop(.27,a+"81"),c.addColorStop(.65,o+"24"),c.addColorStop(1,o+"00"),n.fillStyle=c,n.fillRect(-i,-i,i*2,i*2),n.save(),n.rotate(Math.PI/4),ii(n,0,0,i*.6,o),n.restore()}let l=n.createLinearGradient(-i*.36,-i*.65,i*.36,i*.65);l.addColorStop(0,a),l.addColorStop(.42,a),l.addColorStop(.54,"#fff8eb"),l.addColorStop(.68,o),l.addColorStop(1,o),ii(n,0,0,i,l),ii(n,0,0,i*.42,"#fffaff"),n.restore()}function Pp(){if(Ll)return Ll;Ll=Dl.map(()=>{let i=document.createElement("canvas");return i.width=Ii,i.height=Li,i});let n=Ll.map(i=>i.getContext("2d")),e=3917;function t(){return e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296}for(let[i,s,r,a]of[[9,13,7,23],[18,25,1.8,5]])for(let o=0;o<s;o++)for(let l=0;l<i;l++){let c=(l+t())*Ii/i,h=(o+t())*Li/s,f=r+a*t()**2,u=n[(l+o)%2],d=(t()-.5)*.95,p=Math.floor(t()*kf.length),v=f*Rp+1,m=[c],g=[h];c<v&&m.push(c+Ii),c>Ii-v&&m.push(c-Ii),h<v&&g.push(h+Li),h>Li-v&&g.push(h-Li);for(let w of m)for(let M of g)l3(u,w,M,f,d,p)}return Ll}var p1=`
varying vec2 ssrView;
uniform sampler2D ssrFirstStars, ssrSecondStars;
float ssrStarReflection(float distance,float phase) {
  float lobe=1.-smoothstep(0.,${dr},abs(distance));
  float glint=.76+.24*cos(phase+distance*21.);
  return lobe*glint;
}
vec3 ssrStarFinish(vec3 color,vec2 p) {
  float tilt=-ssrView.x+.30*ssrView.y, angle=abs(tilt);
  float visible=smoothstep(${co},${u1},angle)*(1.-smoothstep(${d1},${Nf},angle));
  if(visible<=0.) return color;
  float travel=(angle-${co})/(${Nf}-${co});
  float center=mix(-.12,1.12,travel)+.017*sin(uTime*1.32);
  float position=p.x*${c1}+(1.-p.y)*${h1};
  float d=(tilt<0.?1.-position:position)-center;
  vec2 travelUV=uTime/vec2(${Ii}.,-${Li}.);
  vec4 first=decodeInk(texture2D(ssrFirstStars,p-travelUV*vec2(${Dl[0].join(",")})));
  vec4 second=decodeInk(texture2D(ssrSecondStars,p-travelUV*vec2(${Dl[1].join(",")})));
  color=mix(color,first.rgb,first.a*visible*${Cp});
  color=mix(color,second.rgb,second.a*visible*${Cp});
  float phase=uTime*2.65+travel*18.;
  float a=ssrStarReflection(d-${Ff},phase);
  float b=ssrStarReflection(d+${Ff},phase+2.6);
  vec3 spectral=.5+.5*cos(d*17.+vec3(.1,2.2,4.3));
  float veil=1.-smoothstep(0.,${dr},abs(d));
  vec3 reflected=first.a*a*(first.rgb*1.12+.28*spectral)+second.a*b*(second.rgb*1.12+.28*spectral);
  return color+visible*(reflected*${f1}+.095*veil*veil*spectral);
}
`;function Uf(n,e,t){let i=Math.min(1,Math.max(0,(t-n)/(e-n)));return i*i*(3-2*i)}function o1(n,e,t){let i=t*c1/Ii,s=t*h1/Li,r=i*i+s*s,a=t>0?0:1,o=(e-dr-a)/r,l=(e+dr-a)/r;return n.createLinearGradient(o*i,o*s,l*i,l*s)}var lo;function l1(n,e,t){a1??=Pp().map(r=>n.createPattern(r,"repeat"));let i=Dl[e][0]*t%Ii,s=Dl[e][1]*t%Li;n.save(),n.translate(i,s),n.fillStyle=a1[e],n.fillRect(-i,-s,Ii,Li),n.restore()}function m1(n,e,t,i){let s=e+.3*t,r=Math.abs(s),a=Uf(co,u1,r)*(1-Uf(d1,Nf,r));if(a<=0)return;let o=(r-co)/(Nf-co),l=-.12+1.24*o+.017*Math.sin(i*1.32),c=Math.sign(s),h=i*2.65+o*18;lo||(lo=document.createElement("canvas"),lo.width=Ii,lo.height=Li);let f=lo.getContext("2d");n.save(),n.globalAlpha*=a,n.save(),n.globalAlpha*=Cp;for(let d=0;d<2;d++)l1(n,d,i);n.restore(),n.globalCompositeOperation="screen";let u=o1(n,l,c);for(let d=0;d<=12;d++){let p=d/12,v=(2*p-1)*dr,m=[.1,2.2,4.3].map(w=>Math.round(255*(.5+.5*Math.cos(v*17+w)))),g=1-Uf(0,dr,Math.abs(v));u.addColorStop(p,`rgba(${m.join(",")},${.22*g*g})`)}n.fillStyle=u,n.fillRect(0,0,Ii,Li),n.globalAlpha*=f1;for(let d=0;d<2;d++){f.clearRect(0,0,Ii,Li),l1(f,d,i),f.save(),f.globalCompositeOperation="destination-in";let p=o1(f,l+(d===0?Ff:-Ff),c);for(let v=0;v<=12;v++){let m=v/12,g=(2*m-1)*dr,w=1-Uf(0,dr,Math.abs(g)),M=.76+.24*Math.cos(h+2.6*d+g*21);p.addColorStop(m,`rgba(255,255,255,${w*M})`)}f.fillStyle=p,f.fillRect(0,0,Ii,Li),f.restore(),n.drawImage(lo,0,0)}n.restore()}var Ul=[[255,111,216],[56,242,255],[255,225,90],[185,124,255]],mr=1.5;function g1(n,e,t){let i=(e+t)*.5*1.5,s=(t-e)*.5*1.3;return{center:n,inner:i-s,outer:i+s}}var Ip=[g1(-.041,.035,.145),g1(.229,.019,.093)],c3=Ip.map(({center:n,inner:e,outer:t})=>`vec3(${n.toFixed(5)}, ${e.toFixed(5)}, ${t.toFixed(5)})`);function Di(n,e=1){let t=(n-Math.floor(n))*Ul.length,i=Math.floor(t),s=t-i,r=s*s*(3-2*s);return`rgba(${Ul[i].map((o,l)=>Math.round(o+r*(Ul[(i+1)%Ul.length][l]-o))).join(",")},${e})`}var pr=Ul.map(n=>"vec3("+n.map(e=>(e/255).toFixed(5)).join(",")+")"),Bf=`
vec3 opalSpectrum(float phase) {
  float x = fract(phase) * 4.;
  float f = smoothstep(0.,1.,fract(x));
  vec3 stone = x < 1. ? mix(${pr[0]},${pr[1]},f)
             : x < 2. ? mix(${pr[1]},${pr[2]},f)
             : x < 3. ? mix(${pr[2]},${pr[3]},f)
                      : mix(${pr[3]},${pr[0]},f);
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
  return opalBands(uv,tilt,frameTime,${c3.join(", ")});
}
`;var Lp=[[320,95,16],[320,785,15],[92,417,12],[548,417,13],[132,268,8],[508,268,8],[340.3,384.5,6.5],[396.4,427,8]],h3=Lp.map(([n,e,t])=>`jewelPin(pixel, vec2(${n.toFixed(2)},${e.toFixed(2)}), ${t.toFixed(1)}, aa)`).join(" + "),v1=`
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
  return ${h3};
}
`,x1=`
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
`;var f3={mirror:[.18,"#d5dbe4"],groove:[.38,"#4e586b"],rail:[.34,"#bec8d6"],satin:[.48,"#cdd5df"],pearl:[.92,"#edf0f6"],facet:[.24,"#f4f6fa"],trace:[.055,"#f6f9ff"],recess:[.52,"#79869a"],etch:[.64,"#66758b"]};function Dp(n,e){let t=n,i=n+e;return new Path2D(`M${i} ${t}H${640-i}L${640-t} ${i}V${896-i}L${640-i} ${896-t}H${i}L${t} ${896-i}V${i}Z`)}var u3="M19 37L37 19H104L116 31L99 48H81L48 81V99L31 116L19 104Z",d3="M23 38L38 23H102L109 30L95 44H79L44 79V96L30 109L23 102Z",p3="M38 129L129 38H202L169 71H143L71 143V228L38 261Z",m3="M174 75L207 42H307V68L278 97H202Z",g3="M38 278L75 241V163L108 130H141L96 175V268L58 306V365L38 385Z";function v3(){return[0,1,2].map(n=>{let e=n*8;return new Path2D(`M${50+e} ${75-e}L${104+e} ${129-e}V${167-e}L${154+e} ${217-e}H${185+e}L${218+e} ${250-e}V${300-e}`)})}function Up(n,e,t){n.translate(e<0?640:0,t<0?896:0),n.scale(e,t)}function ta(n,e,t){let i=new Path2D;return i.arc(n,e,t,0,Math.PI*2),i}var Of;function y1(){if(Of)return Of;let n=new Path2D(u3),e=new Path2D("M0 0H640V896H0Z M320 95L548 417L320 785L92 417Z");for(let t of[1,-1])for(let i of[1,-1])e.addPath(n,new DOMMatrix([t,0,0,i,t<0?640:0,i<0?896:0]));return Of={clasps:n,cap:new Path2D(d3),exposed:e,lip:Dp(8,14),rail:Dp(29,31),traces:v3(),plates:[[new Path2D(p3),45],[new Path2D(m3),0],[new Path2D(g3),-45]]},Of}function kp(n,e=!1){n.save(),n.lineJoin="round";let t=(l,c,h=0)=>{let[f,u]=f3[l],d=h==="contour"?255:Math.round((h+180)%180*254/180);return e?`rgb(${Math.round(c*255)},${d},${Math.round(f*255)})`:u};function i(l,c,h,f){n.fillStyle=t(c,h,f),n.fill(l)}function s(l,c,h,f,u){n.strokeStyle=t(h,f,u),n.lineWidth=c,n.stroke(l)}let r=y1(),a=new Path2D;a.rect(0,0,640,896),i(a,"mirror",.37,"contour");for(let[l,c,h,f]of[[2,14,"facet",.52],[4,14,"mirror",.68],[7,14,"mirror",.78],[12,14,"facet",.73],[14,15,"recess",.43],[15.5,16,"groove",.17],[20.5,18,"recess",.31],[22.5,22,"facet",.58],[25,27,"rail",.65],[33,35,"mirror",.59],[35,36,"groove",.25],[37,37,"pearl",.42]])i(Dp(l,c),h,f,"contour");s(r.rail,4.2,"recess",.32,"contour"),s(r.rail,2.3,"trace",.61,"contour");for(let l of[1,-1])for(let c of[1,-1]){n.save(),Up(n,l,c);let h=l*c*45;for(let[v,m]of r.plates){let g=m*l*c;s(v,3.4,"recess",.28,g),s(v,1.9,"facet",.52,g),i(v,"satin",.47,g)}let f=new Path2D("M39 388L62 365V326L109 279V192L145 156H185L239 102H282L303 81");s(f,1.8,"recess",.3,h),s(f,.65,"facet",.41,h);for(let[v,m]of r.traces.entries()){let g=v===0?6.1:4.5;s(m,g,"recess",.24,h),s(m,g-1.65,"mirror",.53,h),s(m,g-2.65,"trace",.68,h);let w=v*8,M=ta(218+w,300-w,3.5-v*.45);i(M,"recess",.3),s(M,1.6,"trace",.62,h)}let u=new Path2D;for(let v=0;v<23;v++){let m=138+v*9,g=v%5===0?6:3;u.moveTo(25,m),u.lineTo(25+g,m)}for(let v=0;v<17;v++){let m=140+v*8;u.moveTo(m,25),u.lineTo(m,v%4===0?31:28)}s(u,1.2,"etch",.39),s(r.clasps,4.8,"groove",.19,h),i(r.clasps,"mirror",.58,h),s(r.cap,3.4,"facet",.76,h),i(r.cap,"satin",.82,-h);let d=ta(44,44,13.5);i(d,"groove",.16),s(d,1.8,"facet",.78),i(ta(44,44,10.5),"rail",.56,h),s(ta(44,44,7),1.4,"recess",.25);let p=new Path2D("M32 44H40 M48 44H56 M44 32V40 M44 48V56");s(p,1.55,"etch",.19),i(ta(44,44,1.85),"facet",.8);for(let[v,m]of[[86,32],[32,86]])i(ta(v,m,5.2),"groove",.18),i(ta(v-.3,m-.5,3.4),"mirror",.62,h),s(new Path2D(`M${v-1.8} ${m+1.8}l3.6 -3.6`),1.45,"groove",.19);n.restore()}let o=new Path2D("M187 836L194 829H446L453 836L446 843H194Z");s(o,2.8,"recess",.28),i(o,"satin",.49),n.font='600 8px Consolas, "Liberation Mono", monospace',n.textAlign="center",n.textBaseline="middle",n.letterSpacing=".60px",n.fillStyle=t("etch",.24),n.fillText("UR // OPAL PRISM FOIL \xB7 LIMITED ARCHIVE",320,836.5),n.restore()}function _1(n,e,t,i){let s=y1();n.save();let r=n.createConicGradient(i*.24+e*2.4+t,320,448);for(let[a,o]of[[0,"#cbd4e0"],[.12,"#73839b"],[.15,"#fefeff"],[.18,"#b5e3ef"],[.34,"#dae0e8"],[.65,"#78869b"],[.69,"#fffaff"],[.72,"#ead1df"],[1,"#cbd4e0"]])r.addColorStop(a,o);n.lineWidth=6,n.strokeStyle=r,n.stroke(s.lip),n.globalCompositeOperation="soft-light";for(let a of[1,-1])for(let o of[1,-1]){n.save(),Up(n,a,o);for(let[l,c]of[...s.plates,[s.cap,-45]]){let h=c/45,f=60+a*e*190+o*t*60,u=n.createLinearGradient(f-54,78-h*54,f+54,78+h*54);for(let[d,p]of[[0,"#f7faff00"],[.33,"#64738a95"],[.48,"#d0dbe5a8"],[.54,"#ffffffed"],[1,"#fafcff18"]])u.addColorStop(d,p);n.fillStyle=u,n.fill(l)}n.restore()}n.globalCompositeOperation="source-over",n.clip(s.exposed,"evenodd"),n.strokeStyle="#fff6f4",n.lineWidth=2,n.setLineDash([36,560]),n.lineDashOffset=-i*115,n.stroke(s.rail);for(let a of[1,-1])for(let o of[1,-1]){n.save(),Up(n,a,o),n.strokeStyle=a===o?"#c0efff":"#ffdae7",n.lineWidth=2.6,n.setLineDash([33,410]),n.lineDashOffset=28-i*100;for(let l of s.traces)n.stroke(l);n.restore()}n.restore()}var Fp=new Map,gr={start:48,span:480,stagger:.21,silverRate:.26,goldRate:.2},tn={valley:"#6d6354",face:"#ddd3c0",peak:"#fffdf7"},x3={pit:[.92,"#101010","#100e18"],etch:[.86,"#292929","#332e40"],plate:[.76,"#363636","#161321"],wing:[.64,"#484848","#201b2c"],satin:[.43,"#888888","#241f33"],lip:[.25,"#dddddd",tn.face],edge:[.18,"#eeeeee",tn.peak],trace:[.06,"#c3c3c3",tn.face]};function kl(n,e,t,i,s){return new Path2D(`M${n+s} ${e}h${t-2*s}l${s} ${s}v${i-2*s}l-${s} ${s}h-${t-2*s}l-${s} -${s}v-${i-2*s}Z`)}function ho(n,e,t){let i=new Path2D;return i.arc(n,e,t,0,Math.PI*2),i}function y3(n){if(Fp.has(n))return Fp.get(n);let e=n===3,t=[],i=new DOMMatrix,s=1;function r(h,f,u,d=0,p=0){let v=new Path2D;v.addPath(typeof h=="string"?new Path2D(h):h,i);let m=d==="rim"?255:Math.round((d*s+180)%180*254/180),[g,w,M]=x3[f],x=+(i.a<0)+2*+(i.d<0);t.push({path:v,width:p,finish:f,ink:e?M:w,axis:m,corner:x,data:`rgb(${Math.round(u*255)},${m},${Math.round(g*255)})`})}function a(h,f,u,d,p){r(kl(h,h,640-h*2,896-h*2,f),d,p,"rim",u)}a(11,15,23,"pit",.16),a(8,15,14,"satin",.52),a(8,15,e?4:9,"lip",.75),a(4.5,15,1.8,"edge",.65),a(16,16,3.2,"etch",.27),a(e?27:23,24,e?15:10,"pit",.14),a(e?27:23,24,e?10:6.8,"satin",.48),a(e?27:23,24,e?3:4.2,e?"lip":"wing",.62),e&&(a(39,28,7.2,"pit",.2),a(39,28,4.3,"satin",.51),a(38,28,1.35,"edge",.66));function o(h,f,u,d){r(h,"pit",.17,d,5.4),r(h,"satin",u-.12,d,2.5),r(h,f,u,d)}function l(h,f,u){r(ho(h,f,u+1.6),"pit",.14),r(ho(h,f,u),"lip",.63),r(ho(h,f,u*.75),"satin",.55,45),r(`M${h-u*.39} ${f}l${u*.2} -${u*.33}h${u*.38}l${u*.2} ${u*.33}l-${u*.2} ${u*.33}h-${u*.38}Z`,"pit",.19)}for(let h of[1,-1])for(let f of[1,-1]){if(s=h*f,i=new DOMMatrix([h,0,0,f,h<0?640:0,f<0?896:0]),e)o("M47 186V140L139 47H291L257 77H164L116 123H109Z","wing",.45,38),o("M47 267L76 228V168L106 140L91 207V276L71 299V356L47 382Z","plate",.42,-58),o("M45 389L72 361V292L90 273V342L80 378V411L64 431H45Z","wing",.46,67),r("M46 391L70 367V386L53 409H46Z","satin",.57,-54),r("M49 418L65 400V379","etch",.29,62,1.8),o("M177 99L203 82H256L287 51H316V80L279 118H199Z","satin",.57,14),r("M201 107H273L302 78","etch",.3,14,1.6),r("M56 161L148 69H190","lip",.6,45,1.4);else{o("M32 153V112L112 32H268L238 61H159L83 138V183L54 212V151Z","plate",.47,43),o("M33 231L89 175V146L143 92H207L183 117H156L114 159V206L70 250V320L33 358Z","wing",.44,-53),r("M34 233L88 179V186L40 236V347L34 354Z","satin",.51,-53),o("M33 371L72 331V282L89 265V325L72 349V404L55 424H33Z","plate",.45,70),r("M35 374L69 339V350L42 380V415H35Z","wing",.54,-70),r("M43 402L62 383 M43 393L62 374 M43 384L62 365","etch",.32,-45,2.4),o("M153 80L190 44H254L266 32H316V67L274 107H180Z","plate",.43,0),r("M157 80L191 46H250L244 52H194L165 82Z","wing",.5,-44);for(let d=0;d<5;d++){let p=212+d*11;r(`M${p} 87l9 -9`,"etch",.32,45,2.2)}r("M35 367L78 324V255L118 215","etch",.23,-53,2)}for(let d=0;d<2;d++){let p=d*11,v=e?`M${66+p} ${60-p}L${122+p} ${116-p}V${151-p}L${162+p} ${191-p}H${190+p}L${212+p} ${213-p}`:`M${55+p} 82V${120-p}L${101+p} ${166-p}V${195-p}L${144+p} ${238-p}H${177+p}L${194+p} ${255-p}`;r(v,"pit",.17,45,e?6.8:8),r(v,"satin",.43,45,e?4.85:5.7),r(v,"trace",.7,45,e?2.65:3.1);let m=(e?212:194)+p,g=(e?213:255)-p;r(ho(m,g,4.8),"pit",.19),r(ho(m,g,3.25),"trace",.62),r(ho(m,g,1.35),"etch",.26)}let u=new Path2D;for(let d=0;d<(e?18:5);d++){let p=(e?144:147)+d*(e?6:12);u.moveTo(p,e?25:20),u.lineTo(p+(e?2:4),e?29:26)}r(u,"pit",.23,45,e?1.2:2.5),e?(o("M15 45L45 15H113L126 29L106 49L85 53L53 85L49 106L29 126L15 113Z","satin",.71,38),r("M18 108V46L46 18H111","lip",.82,-45,2.1),r("M34 96L46 80L81 45L98 33L108 33L90 47L49 89L39 107Z","wing",.51,65),r("M72 35L90 31 M35 72L31 90","edge",.81,45,1.6),l(52,52,6.5),r("M62 42L75 29 M42 62L29 75","pit",.23,-45,2)):(o("M15 37L37 15H95L108 27L86 49H67L49 67V86L27 108L15 95Z","satin",.69,45),r("M19 39L39 19H91L85 25H43L25 43V83L19 90Z","lip",.79,-45),r("M59 33H83 M33 59V83","etch",.29,0,3.3),l(40,40,10.2))}if(i=new DOMMatrix,s=1,e)r("M144 832H198 M442 832H496","etch",.27,0,1.6),r("M159 832H197 M443 832H481","edge",.4,0,.9);else{let h=kl(157,817,326,38,8);o(h,"satin",.56,0),r(kl(161,820,318,32,6),"lip",.65),r("M178 845H280 M360 845H462","etch",.33,0,1.05),l(168,836,3.5),l(472,836,3.5)}let c={cuts:t,title:e?"SSR // IMPERIAL RELIEF FOIL":"SR // OPTICAL DISC EDITION"};return Fp.set(n,c),c}function zf(n,e,t,i){t?(n.strokeStyle=i,n.lineWidth=t,n.stroke(e)):(n.fillStyle=i,n.fill(e))}function Vf(n,e,t=!1,i=null){let{cuts:s,title:r}=y3(e);n.save(),n.lineJoin="round";for(let a of s)zf(n,a.path,a.width,t?a.data:a.ink),i&&i(a);n.font='600 12px Consolas, "Liberation Mono", monospace',n.textAlign="center",n.textBaseline="middle",n.letterSpacing="1.0px",n.fillStyle=t?"rgb(160,0,230)":e===2?"#292929":tn.face,n.fillText(r,320,832),n.restore()}function M1(n,e,t,i,s){let r=e===2,a=t*2.2-i*1.3+.08*Math.sin(s*.65),o=n.createConicGradient(a,320,448);for(let[m,g,w]of[[0,"#484848",tn.valley],[.13,"#dddddd",tn.face],[.18,"#ffffff",tn.peak],[.27,"#535353",tn.valley],[.54,"#acacac",tn.face],[.66,"#ffffff",tn.peak],[.82,"#454545",tn.valley],[1,"#484848",tn.valley]])o.addColorStop(m,r?g:w);let{start:l,span:c,stagger:h,silverRate:f,goldRate:u}=gr,d=Array.from({length:4},(m,g)=>{let w=(s*(r?f:u)+g*h)%1,M=l+c*(r?w:1-w),x=r?1:-1,P=(M-62*x)/2,S=(M+34*x)/2,b=g%2===1,T=g>=2,y=n.createLinearGradient(b?640-P:P,T?896-P:P,b?640-S:S,T?896-S:S);return y.addColorStop(0,"transparent"),y.addColorStop(.39,r?"#d8d8d84d":"#ddd3c069"),y.addColorStop(.65,r?"#ffffff":tn.peak),y.addColorStop(1,"transparent"),y}),p=new Map,v=n.globalAlpha;Vf(n,e,!1,m=>{if(m.finish==="lip"||m.finish==="trace"||m.finish==="edge")n.globalAlpha=.56*v,zf(n,m.path,m.width,o),m.finish==="trace"&&(n.globalAlpha=.91*v,zf(n,m.path,m.width,d[m.corner]));else if(["plate","wing","satin"].includes(m.finish)){if(!p.has(m.axis)){let g=m.axis*Math.PI/254,w=Math.cos(g)*208,M=Math.sin(g)*208,x=n.createLinearGradient(320+(a-1)*w,448+(a-1)*M,320+(a+1)*w,448+(a+1)*M);for(let[P,S]of[[0,"#00000028"],[.29,"#00000052"],[.48,"#ffffff4d"],[.57,"#ffffff12"],[1,"#00000026"]])x.addColorStop(P,S);p.set(m.axis,x)}r||(n.globalAlpha=.31*v),zf(n,m.path,m.width,p.get(m.axis))}n.globalAlpha=v})}function b1(n,e,t){n.strokeStyle=t,n.lineWidth=1.8,n.stroke(kl(8,8,624,880,15)),e===2&&n.stroke(kl(158,818,324,36,8))}var Hi=320,Ui=434,na=44,hs=199,S1=4.25,Hf=2*Math.PI,Fl;function Np(){if(!Fl){Fl=new Path2D;for(let n=na;n<=hs;n+=S1)Fl.moveTo(Hi+n,Ui),Fl.arc(Hi,Ui,n,0,Hf)}return Fl}function w1(n){n.save(),n.globalAlpha*=.79;let e=n.createRadialGradient(Hi,Ui,na,Hi,Ui,hs);e.addColorStop(0,"#15181e"),e.addColorStop(.86,"#21262e"),e.addColorStop(1,"#12151a"),n.beginPath(),n.arc(Hi,Ui,hs,0,Hf),n.fillStyle=e,n.fill(),n.strokeStyle="#69707c",n.lineWidth=1,n.stroke(),n.strokeStyle="#424853",n.lineWidth=.8,n.stroke(Np()),n.restore(),n.save();let t=n.createLinearGradient(122,465,218,607);t.addColorStop(0,"#8c9bad00"),t.addColorStop(.38,"#b3becb"),t.addColorStop(.6,"#81909d"),t.addColorStop(1,"#8c9bad00"),n.strokeStyle=t,n.lineWidth=2.8,n.beginPath(),n.arc(Hi,Ui,hs,.65*Math.PI,.96*Math.PI),n.stroke(),n.restore()}function T1(n,e,t,i,s){let r=.37+e*2.4-t*1.65+.17*i;n.save(),n.beginPath(),n.arc(Hi,Ui,hs,0,Hf),n.moveTo(Hi+na,Ui),n.arc(Hi,Ui,na,0,Hf),n.clip("evenodd");let a=n.globalAlpha;n.globalAlpha=a*.46;let o=n.createConicGradient(-r,Hi,Ui);for(let l of[0,.5])for(let[c,h]of[[0,"#e4e8ef86"],[.022,"#d3d7dd48"],[.09,"#ffffff00"],[.41,"#ffffff00"],[.478,"#d3d7dd48"],[.5,"#e4e8ef86"]])o.addColorStop(l+c,h);if(n.fillStyle=o,n.fillRect(Hi-hs,Ui-hs,hs*2,hs*2),n.strokeStyle=o,n.lineWidth=1.3,n.stroke(Np()),s>0){Vi(n,640,896,s);let l=n.createConicGradient(-r,Hi,Ui);for(let c of[0,.5])for(let[h,f]of[[0,"#ffffff00"],[.018,"#ffcbe6"],[.04,"#9de5eb"],[.055,"#f7deb1"],[.076,"#c6b3ee"],[.1,"#ffffff00"],[.4,"#ffffff00"],[.424,"#c6b3ee"],[.445,"#f7deb1"],[.46,"#9de5eb"],[.482,"#ffcbe6"],[.5,"#ffffff00"]])l.addColorStop(c+h,f);n.strokeStyle=l,n.globalAlpha=a*.56,n.stroke(Np())}n.restore()}var A1=`
// q is in card widths, centered on the disc. The logo mask excludes the raised silver ink.
vec3 srBackFinish(vec3 ink, vec4 m, vec2 uv, float rake, float brush, float relief) {
  vec2 q=(uv-vec2(.5,${1-Ui/896}))*vec2(1.,1.4);
  float r=length(q), px=r*640.;
  vec2 radial=q/max(r,.00001);
  float axis=.37+dot(uTilt,vec2(2.4,-1.65))+.17*uTime;
  float incidence=abs(dot(radial,vec2(cos(axis),sin(axis))));
  float fan=pow(incidence,10.), peak=pow(incidence,66.);
  float trackPhase=(px-${na}.)*TAU/${S1};
  float groove=.5+.5*cos(trackPhase)*(1.-smoothstep(1.,3.14,fwidth(trackPhase)));
  float disc=smoothstep(${na-1}.,${na+2}.,px)*(1.-smoothstep(${hs-2}.,${hs}.,px))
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
`;var Bp=new WeakMap,Nl=new WeakMap,C1=5;function E1(n){return n?"#"+n.slice(1,4).map(e=>Math.round(e/n[4]).toString(16).padStart(2,"0")).join(""):""}function _3(n){if(Nl.has(n))return Nl.get(n);let e=document.createElement("canvas"),t=Math.min(1,1024/Math.max(n.width,n.height)),i=e.width=Math.max(1,Math.round(n.width*t)),s=e.height=Math.max(1,Math.round(n.height*t)),r=e.getContext("2d",{willReadFrequently:!0});r.drawImage(n,0,0,i,s);let a=r.getImageData(0,0,i,s),o=a.data,l=new Int32Array(i*s),c=0,h=0,f=0;function u(p){let v=p*4;o[v+3]!==255||Math.min(o[v],o[v+1],o[v+2])<232||(o[v+3]=0,l[c++]=p)}function d(p){h++,o[p*4+3]<255?f++:u(p)}for(let p=0;p<i;p++)d(p),s>1&&d((s-1)*i+p);for(let p=1;p<s-1;p++)d(p*i),i>1&&d(p*i+i-1);if(f||c*2<h)return Nl.set(n,n),n;for(let p=0;p<c;p++){let v=l[p],m=v%i;m>0&&u(v-1),m+1<i&&u(v+1),v>=i&&u(v-i),v+i<i*s&&u(v+i)}return c===l.length?(Nl.set(n,n),n):(r.putImageData(a,0,0),Nl.set(n,e),e)}function Bl(n,e=!1){if(!n?.width)return null;if(e&&(n=_3(n)),Bp.has(n))return Bp.get(n);let t=Math.min(1,320/Math.max(n.width,n.height)),i=document.createElement("canvas"),s=i.width=Math.max(1,Math.round(n.width*t)),r=i.height=Math.max(1,Math.round(n.height*t)),a=i.getContext("2d",{willReadFrequently:!0});a.drawImage(n,0,0,s,r);let l=a.getImageData(0,0,s,r).data,c=0;for(let b=3;b<l.length;b+=52)l[b]<48&&c++;let h=c>s*r/13*.015,f=s,u=-1,d=r,p=-1,v=new Map;for(let b=0;b<r;b++)for(let T=0;T<s;T++){let y=(b*s+T)*4;if(l[y+3]<110)continue;f=Math.min(f,T),u=Math.max(u,T),d=Math.min(d,b),p=Math.max(p,b);let _=l[y],A=l[y+1],L=l[y+2],D=Math.max(_,A,L)-Math.min(_,A,L);if(D<28||Math.max(_,A,L)<55)continue;let N=(_>>5)*64+(A>>5)*8+(L>>5),B=v.get(N)||[0,0,0,0,0];B[0]+=D*D,B[1]+=_,B[2]+=A,B[3]+=L,B[4]++,v.set(N,B)}let m=[...v.values()].sort((b,T)=>T[0]-b[0])[0],g,w=0;for(let b of v.values()){let[T,y,_,A,L]=b,D=y/L,N=_/L,B=A/L,V=D-Math.max(N,B),Q=D-Math.min(N,B),H=V>0&&V<D*.58&&B>=N-Q*.72&&B<=N+Q*.4,te=T*(H?.27:1);te>w&&(w=te,g=b)}let M=!1;if(h&&d===0){a.clearRect(0,0,s,1),a.drawImage(n,0,0,n.width,1,0,0,s,1);let b=a.getImageData(0,0,s,1).data,T=0;for(let y=3;y<b.length;y+=4)b[y]>=110&&T++;M=T>=Math.max(2,Math.ceil(s*.02))}let x=Math.floor(Math.max(0,f-1)*n.width/s),P=Math.floor(Math.max(0,d-1)*n.height/r),S=u<0?null:{image:n,transparent:h,accent:E1(m),discAccent:E1(g),croppedTop:M,x,y:P,w:Math.ceil(Math.min(s,u+2)*n.width/s)-x,h:Math.ceil(Math.min(r,p+2)*n.height/r)-P};return Bp.set(n,S),S}function Op(n,e,t,i,s,r,a,o,l,c){n.imageSmoothingQuality="high",n.drawImage(e.image,t,i,s,r,a,o,l,c)}function Ol(n,e,t,i,s,r,a=i){let o=e.image,l=Math.max(s/o.width,r/o.height),c=s/l,h=r/l,f=Math.max(0,(o.height-h)*.035),u=e.transparent?Math.min(f,e.y):f,d=i;if(e.transparent){let v=i+(u-f)*l-C1;d=e.croppedTop?a:Math.max(a,v)}let p=Math.min(o.height-u,(i+r-d)/l);Op(n,e,Math.max(0,(o.width-c)/2),u,c,p,t,d,s,p*l)}function R1(n,e,t,i,s,r){let a=Math.min(Math.max(s/e.w,r/e.h),s*1.17/e.w),o=e.w*a;Op(n,e,e.x,e.y,e.w,e.h,t+(s-o)/2,i,o,e.h*a)}function zp(n,e,t,i,s,r,a){if(!e)return;let o=e.transparent?Math.min(e.h,e.w*1.86):e.h,l=Math.min(s/e.w,r/o),c=e.w*l,h=o*l,f=i+Math.min(r*.11,(r-h)/2),u=a!==void 0&&e.transparent,d=u?e.croppedTop?a:Math.max(a,f-C1):f,p=u?e.h:o;Op(n,e,e.x,e.y,e.w,p,t+(s-c)/2,d,c,p*l)}var Gp="#8ed2ff",D1="M12 597H167L210 568H535L565 543H628",U1=18,Gf=new Path2D(`M314.2 ${U1}H486L456 112H622V543H565L535 568H210L167 597H18V72H290Z`),Wp=new Path2D("M0 0H640V896H0Z");Wp.addPath(Gf);var M3=new Path2D("M2 2H638V894H2Z M44 12H608L628 32V852L596 884H44L12 852V44Z"),b3=new Path2D("M12 72H18V595H12Z M314 12H488L486 18H312Z M622 112H628V543H622Z"),S3="M17 77V570L29 585 M316 17H485 M622 115V528L610 539 M44 12L12 44 M12 852L44 884 M596 884L628 852",w3=new Path2D(D1+"V884H12Z"),T3=new Path2D("M12 594H166L209 565H534L564 540H628V546H566L536 571H211L168 600H12Z"),A3=new Path2D("M14 14H316L290 72H14Z"),E3=new Path2D("M488 12H628V112H456Z"),C3=new Path2D("M506 17H621L605 70H490Z"),R3=new Path2D("M12 791H36L46 797H594L604 791H628V805H605L595 802H45L35 805H12Z"),P3=new Path2D("M300 821H336L340 825V853L336 857H304L300 853Z M304 825H336V853H304Z"),Hp=new Path2D("M60 88H580L590 98V546L580 556H60L50 546V98Z"),P1=new Path2D("M46 104V94L56 84H84L80 91H60L53 98V104Z M556 84H584L594 94V104H587V98L580 91H560Z M46 540H53V546L60 553H80L84 560H56L46 550Z M587 540H594V550L584 560H556L560 553H580L587 546Z"),k1=[[18,23],[627,13],[18,875],[622,875]],I3=[[0,"#596679"],[.29,"#8e9eaf"],[.49,"#c8d4e0"],[.56,"#9aa8ba"],[.74,"#728194"],[1,"#536073"]],L3=[[0,"#596679"],[.25,"#b6c5d4"],[.45,"#edf4fb"],[.51,"#c2cfdd"],[.76,"#8e9eaf"],[1,"#c8d4e0"]],D3=[[0,"#a8b6c8"],[.28,"#dde5ef"],[.56,"#bac6d6"],[.73,"#d5e0ec"],[1,"#95a5b9"]],I1={saber:"M-112 85L71 -100L112 -118L96 -74L-85 110ZM-90 50L-49 91",caster:"M0 -120L69 -24L0 33L-69 -24ZM0 33V116M-97 11L-72 60L-27 78M97 11L72 60L27 78",shielder:"M0 -116L102 -76L84 27L48 83L0 119L-48 83L-84 27L-102 -76ZM0 -84V81",ranger:"M-104 -76Q72 -85 89 101L8 5ZM-75 89L90 -77M42 -73L96 -84L85 -32",ex:"M0 -118L112 -13L0 119L-112 -13ZM-112 -13H112M0 -118L-38 -13L0 119L38 -13Z"};function kn(n,e,t,i){n.strokeStyle=t,n.lineWidth=i,n.stroke(new Path2D(e))}function Gi(n,e,t,i,s,r){let a=n.createLinearGradient(e,t,i,s);for(let[o,l]of r)a.addColorStop(o,l);return a}function fs(n,e,t,i="nonzero"){n.fillStyle=t,n.fill(e,i)}var Vp=new Map;function F1(n,e,t,i=2.4){if(!Vp.has(i)){let a=[new Path2D,new Path2D],o=71243;for(let l=0;l<955;l+=i)o=Math.imul(o,1664525)+1013904223>>>0,a[o>>>8&1].rect((o>>>18)%930-270,l,65+(o>>>6)%520,.78);Vp.set(i,a)}let[s,r]=Vp.get(i);n.save(),n.transform(1,-.09,0,1,0,0),fs(n,s,t),fs(n,r,e),n.restore()}function L1(n,e,t,i,s="nonzero"){n.save(),n.clip(e,s),n.fillStyle=t,n.fillRect(0,0,640,896),n.globalAlpha=i,F1(n,"#e2f0ff","#182230"),n.restore()}function N1(n,e,t,i,s){n.beginPath(),n.arc(e,t,i,0,Math.PI*2),n.strokeStyle=s,n.lineWidth=1.05,n.stroke()}function Wf(n){let e=document.createElement("canvas");e.width=e.height=96;let t=e.getContext("2d"),i=t.createImageData(96,96),s=314159;for(let r=0;r<96;r++)for(let a=0;a<96;a++){s=Math.imul(s,1664525)+1013904223>>>0;let o=(r*96+a)*4,l=s>>>31?255:0;i.data[o]=i.data[o+1]=i.data[o+2]=l,i.data[o+3]=2+(s>>>26)*.19+((a+r)%8<2?3:0)}return t.putImageData(i,0,0),n.createPattern(e,"repeat")}function qf(n,e,t,i,s){n.fillStyle=s,n.beginPath();for(let r=0;r<i;r+=7)for(let a=r%14?3.5:0;a<=640;a+=7){let o=1-Math.abs(r+.71*a-e)/t;if(o<=.04)continue;let l=2.1*Math.sqrt(o);n.moveTo(a+l,r),n.arc(a,r,l,0,Math.PI*2)}n.fill()}function U3(n,e,t){n.fillStyle="#2f333d",n.fill(new Path2D("M0 380L190 245H230L0 408Z M640 106L548 170H495L640 69Z")),qf(n,518,95,608,"#626872"),kn(n,"M32 134V463L51 482 M607 128V189 M607 405V485L587 505 M40 477L120 420 M533 177L601 129","#636a76",1),n.beginPath();for(let i=0;i<34;i++){let s=151+i*9;n.moveTo(32,s),n.lineTo(32+(i%5===0?12:4),s)}n.stroke(),n.save(),n.translate(607,204),n.rotate(Math.PI/2),n.font="600 13px Consolas, monospace",n.textAlign="left",n.fillStyle="#a2a8b1",n.fillText("ARCHIVE // UNIT-"+String(e.seriesId||1).padStart(2,"0"),0,0),n.restore();for(let[i,s]of[[32,120],[603,505],[100,500]])kn(n,`M${i-7} ${s}h14 M${i} ${s-7}v14`,"#9298a3",1);n.globalAlpha=.58,n.fillStyle=t,n.fillRect(0,0,640,612)}function B1(n){n.save(),n.strokeStyle="#424751",n.lineWidth=1,n.strokeRect(3.5,3.5,633,889),n.strokeRect(6.5,6.5,627,883),kn(n,"M259 39l9 -13 M267 39l9 -13 M275 39l9 -13","#454953",2.3),n.setLineDash([2,5]),kn(n,"M18 606H165L210 576H533L565 552H622","#a2a6ad",1.2),n.restore()}function O1(n,e,t,i){if(t===1){n.fillStyle="#0c1016",n.fillRect(0,0,640,896),n.save(),ia(n),n.fillStyle=Gi(n,45,24,565,595,[[0,"#1c2531"],[1,"#10151d"]]),n.fillRect(0,0,640,600),n.fillStyle=Gi(n,155,145,380,570,[[0,"#738eab00"],[.42,"#738eab2b"],[.53,"#9ebbd834"],[1,"#738eab00"]]),n.fillRect(0,0,640,600),F1(n,"#bad1eb11","#05091037",3.6),n.save(),n.translate(247,284),n.scale(2.06,2.06),n.lineJoin="bevel";let r=I1[e.classId]||I1.ex;kn(n,r,"#060a11a6",8),n.translate(-1,-1),kn(n,r,"#a4bfd73d",6),n.restore(),kn(n,"M35 116V93H57 M583 128H605V151 M35 558V580H57 M583 526H604V504","#8ca7bf9c",1.2),n.restore();return}let s=n.createLinearGradient(42,0,555,612);s.addColorStop(0,"#23262d"),s.addColorStop(1,"#16181e"),n.fillStyle=s,n.fillRect(0,0,640,896),n.save(),n.beginPath(),n.rect(0,0,640,601),n.clip(),U3(n,e,i),n.restore()}var k3="M0 601H167L210 572H535L565 547H640V805H0Z";function qp(n,e){if(e===0){fs(n,new Path2D(k3),"#0b0b0c");return}n.save(),n.clip(w3),n.fillStyle=Gi(n,130,560,425,885,[[0,"#1a222d"],[.31,"#121720"],[1,"#0d1118"]]),n.fillRect(12,543,616,341),n.fillStyle="#05091035";for(let t=31;t<628;t+=37)n.fillRect(t,543,8,341);n.beginPath();for(let t=-190;t<850;t+=5)n.moveTo(t,543),n.lineTo(t-211,884);n.lineWidth=.8,n.strokeStyle="#bfcfe01a",n.stroke(),n.restore()}function ia(n){n.clip(Gf)}function z1(n){n.save(),ia(n),n.lineJoin="bevel",n.strokeStyle="#05080dc0",n.lineWidth=4,n.stroke(Gf),n.strokeStyle="#05080d58",n.lineWidth=12,n.stroke(Gf),n.restore()}function Xp(n,e,t){let i=t||Gi(n,20,0,606,865,I3),s=[[M3,i,"evenodd"],[T3,i],[R3,i],[P3,i,"evenodd"],[A3,t||Gi(n,21,19,304,65,D3)],[C3,t||Gi(n,490,67,621,16,L3)]];for(let[r,a,o]of s)t?fs(n,r,a,o):L1(n,r,a,.16,o);e&&(n.save(),ia(n),t?fs(n,P1,t):L1(n,P1,i,.16),n.restore())}function V1(n,e){n.save(),fs(n,b3,Gi(n,12,0,628,375,[[0,"#435063"],[.11,"#111923"],[.48,"#566579"],[1,"#1b2431"]])),fs(n,E3,Gi(n,480,14,606,112,[[0,"#394453"],[.42,"#101821"],[1,"#0b111a"]])),kn(n,D1,"#070b10",11),Xp(n,e),kn(n,"M44 12H608L628 32V852L596 884H44L12 852V44Z","#101720",1.6),kn(n,"M3.5 23V873L23 892.5H617L636.5 873V23L617 3.5H23Z","#dbebfc66",1),fs(n,new Path2D("M488 77H626V93H482Z"),"#080c12"),kn(n,"M483 93H626","#778697",1),kn(n,"M478 72L493 29M482 72L493 41","#647388",1.1),kn(n,"M513 23h21m-24 4h9 M586 63h14","#3d4c60",1.25),kn(n,"M19 69H160m6 0h13",Gp,2.4),n.font="900 46px Bahnschrift, Arial, sans-serif",n.textAlign="center",n.textBaseline="alphabetic",n.fillStyle="#f2f7fd",n.fillText("R",556.8,60),n.fillStyle="#10151d",n.fillText("R",556,59);for(let[t,i]of k1)N1(n,t,i,3.8,"#3b4858"),fs(n,new Path2D(`M${t-2.3} ${i-1.3}l2.3 -1.4 2.3 1.4v2.6l-2.3 1.4-2.3-1.4Z`),"#161e2a");kn(n,"M279 889H361 M302 887V891 M311 887V891 M320 886V892 M329 887V891 M338 887V891","#364456",1.25),n.restore()}function Xf(n,e){n.save(),n.lineJoin="bevel",kn(n,S3,e,1.5),kn(n,"M22 14H316L290 72 M490 70L506 17H621 M605 70H568 M37 608H111L100 671H25Z",e,1.5),kn(n,"M19 594H166L209 565H534L564 540H621 M37 792L46 797H594L603 792 M304 821H336L340 825",e,1.35),kn(n,"M75 683.5H608 M320 810V819 M320 858V868 M289 891H351",e,1);for(let[t,i]of k1)N1(n,t,i,3.2,e);for(let t=0;t<8;t++){let i=537+t*8;kn(n,`M${i} 678l-3 ${t%3?5:9}`,e,1.4)}n.restore()}function Yf(n,e,t=0){if(t===1){n.save(),ia(n),e.transparent?Ol(n,e,18,22,604,575,U1+2):(n.clip(Hp),Ol(n,e,50,88,540,468)),n.restore();return}e.transparent?Ol(n,e,0,19,640,597,10):Ol(n,e,58,92,524,490)}function H1(n){n.save(),ia(n),n.lineJoin="bevel",n.strokeStyle="#0a0f17",n.lineWidth=6,n.stroke(Hp),n.strokeStyle="#7f90a4",n.lineWidth=1.2,n.stroke(Hp),n.restore()}function G1(n,e,t){let i=n.getContext("2d");i.save(),i.scale(n.width/640,n.height/896),i.clearRect(0,0,640,896),i.fillStyle="#fff",t||(i.fill(new Path2D("M0 66H286L311 0H493L461 99H640V539H564L537 563H209L166 592H0Z")),i.globalCompositeOperation="destination-out",e?Yf(i,e):i.fillRect(166,230,304,177),i.globalCompositeOperation="source-over"),i.strokeStyle="#fff",i.lineWidth=7,i.strokeRect(3.5,3.5,633,889),i.restore()}function F3(n,e,t){!e||t||(Yf(n,e,1),n.globalCompositeOperation="source-in",n.fillStyle="#000",n.fillRect(0,0,640,896),n.globalCompositeOperation="source-over")}function Yp(n,e,t,i=!1){let s=n.getContext("2d");s.save(),s.scale(n.width/640,n.height/896),s.clearRect(0,0,640,896);let r=!!(e&&!e.transparent);F3(s,e,t),i&&(s.globalCompositeOperation="destination-out"),fs(s,Wp,"#0000ff","evenodd"),Xp(s,r,"#ff0000"),Xf(s,"#00ff00"),s.restore()}function W1(n,e,t,i){let s=580+t,r=e.getContext("2d");r.save(),r.setTransform(e.width/640,0,0,e.height/896,0,0),r.clearRect(0,0,640,896),r.drawImage(n,0,0,640,896),r.globalCompositeOperation="source-in";let a=Gi(r,s-92,315,s+90,223,[[0,"#eaf5ff00"],[.35,"#eaf5ff0a"],[.5,"#eff8ff3b"],[.57,"#eaf5ff18"],[1,"#eaf5ff00"]]);r.fillStyle=a,r.fillRect(0,0,640,896),r.globalCompositeOperation="source-over";let o=Gi(r,s-400,640,s+100,480,[[0,"#b8d7ff00"],[.53,"#b8d7ff08"],[1,"#b8d7ff00"]]);fs(r,Wp,o,"evenodd");let l=Gi(r,s-385,310,s+82,170,[[0,"#dcf0ff00"],[.3,"#dcf0ff13"],[.52,"#eff8ff3d"],[.63,"#d6edff2a"],[1,"#dcf0ff00"]]);Xp(r,i,l);let c=Gi(r,s-380,310,s+20,108,[[0,"#65748719"],[.31,"#99a8bb44"],[.48,"#f4f8ffe6"],[.54,"#ccd6e175"],[.78,"#58647633"],[1,"#95a3b719"]]);Xf(r,c),r.restore()}var N3=25.6.toFixed(1),$f=`
vec3 archiveFoil(vec3 ink, vec2 uv, vec2 tilt, float coverage, float strength) {
  vec2 paper = uv * vec2(1.,1.4);
  vec2 grid = vec2(paper.x + paper.y, paper.x - paper.y) * ${N3};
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
`;function Kf(n,e,t,i=!1){n.save();let s=320+(e*.93-t*.46)*640/.81,r=n.createLinearGradient(s-156,522,s+156,354);for(let[a,o]of[[0,"#bfcedc30"],[.24,"#c8cedb48"],[.48,"#e5dcee91"],[.59,"#deedf58a"],[.78,"#d1dfeb48"],[1,"#c7cfdd30"]])r.addColorStop(a,o);n.globalAlpha*=i?.52:.85,n.strokeStyle=r,n.lineWidth=1.65,n.beginPath();for(let a=-900;a<1550;a+=25)n.moveTo(a,0),n.lineTo(a+896,896),n.moveTo(a,0),n.lineTo(a-896,896);n.stroke();for(let a=0;a<70;a++){let o=(a*281+37)%640,l=(a*157+a*a*3+19)%896,c=(o/640-.5)*.81+(.5-l/896)*.62-e*.93+t*.46,h=Math.exp(-c*c/.042);if(h<.08)continue;n.fillStyle=`rgba(231,237,249,${.2+.59*h})`;let f=1.4+a%5*.43;n.beginPath(),n.moveTo(o,l-f*1.6),n.lineTo(o+f*.3,l-f*.3),n.lineTo(o+f,l),n.lineTo(o+f*.3,l+f*.3),n.lineTo(o,l+f*1.6),n.lineTo(o-f*.3,l+f*.3),n.lineTo(o-f,l),n.lineTo(o-f*.3,l-f*.3),n.closePath(),n.fill()}n.restore()}var _n=640,Pn=896,vr=[[126,446,234,307,372,307,344,342,253,342,180,436,232,436,300,350,350,350,264,460,140,460],[285,516,375,400,501,400,516,416,407,557,269,557,296,522,387,522,463,424,409,424,336,516],[198,490,212,472,427,374,414,392]],jf=[38,94,94,38,525,38,602,115,602,790,535,858,116,858,38,780];function $t(n,e,t,i,s=1){n.beginPath(),n.moveTo(e[0],e[1]);for(let r=2;r<e.length;r+=2)n.lineTo(e[r],e[r+1]);n.closePath(),t&&(n.fillStyle=t,n.fill()),i&&(n.strokeStyle=i,n.lineWidth=s,n.stroke())}function fi(n,e,t,i=1){if(t){n.beginPath(),n.moveTo(e[0],e[1]);for(let s=2;s<e.length;s+=2)n.lineTo(e[s],e[s+1]);n.lineWidth=i,n.strokeStyle=t,n.stroke()}}function X1(n,e){n.save();for(let[t,i]of[[44,45],[596,45],[44,851],[596,851]])n.strokeStyle=e,n.lineWidth=1.5,n.beginPath(),n.arc(t,i,7,0,2*Math.PI),n.stroke(),fi(n,[t-13,i,t+13,i],e),fi(n,[t,i-13,t,i+13],e);n.restore()}function B3(n){return[58+n,308,58+n,202+n,135+n,125+n,301+n,125+n,329+n,97+n]}var yi=[["#20262b","#2c343b","#424a50","#586269"],["#29323b","#43515b","#667480","#96a7b1"],["#5b6575","#9da5b2","#dce3ee","#ffffff"],["#100d18",tn.valley,tn.face,tn.peak],["#6d7892","#adb7c9","#e2e6ed","#fffdf6"]],O3=[["#30363d","#151a20","#222930","#101419"],["#202020","#1b1b1b","#161616","#101010"],["#1a122b","#0d0916","#181124","#100c18"],["#f2f5fc","#eff2fa","#e1e6ef","#d1d9e8"]],q1=[.8,.84,.6,.49,.39];function xr(n,e){n.translate(320,434),n.scale(q1[e],q1[e]),n.translate(-320,-434)}function sa(n,e,t){if(e===2)return;let[i,s,r,a]=t;if(e===3){for(let o of[-1,1]){n.save(),n.translate(320,0),n.scale(o,1),$t(n,[10,178,174,231,238,303,204,408,181,355,207,308,152,255,10,208],s,r,2),$t(n,[15,180,175,232,235,302,218,305,164,249,15,198],r),$t(n,[175,240,222,294,203,295,164,250],a),$t(n,[220,438,195,560,135,618,8,707,36,649,149,557,181,494],s,r,2),$t(n,[195,554,188,573,12,707,73,638],r),fi(n,[228,434,206,560,135,631,13,716],a,2.5);for(let l=0;l<4;l++){let c=125+10*l,h=270+l*4;fi(n,[c,h,c+7,h+11],a,2)}n.restore()}return}for(let o of[-1,1]){n.save(),n.translate(320,0),n.scale(o,1),$t(n,[0,95,107,263,62,333,0,257],o>0?r:s,r,2),$t(n,[0,95,63,333,0,257],o>0?s:i),$t(n,[117,258,228,417,146,502,97,414,65,338],o>0?i:s,r,2),$t(n,[117,258,227,417,188,430,158,361],r),$t(n,[193,445,232,425,104,633,67,599],s,r,2),$t(n,[98,639,0,785,0,598,56,560],o>0?s:r,r,2),$t(n,[65,607,0,785,6,660],o>0?i:s),$t(n,[188,268,273,379,247,396,218,329],s,r,2),$t(n,[231,525,253,495,210,595,175,627],s,r,1.5),fi(n,[0,95,106,263,164,340],a,3),fi(n,[228,431,103,636,0,785],a,2);for(let l=1;l<8;l++){let c=10*l;fi(n,[1,111+c*1.5,c*.65,212+c],r,1.1)}n.restore()}}function Y1(n,e=0,t=0){let i=n.createRadialGradient(320-e*48,434-t*48,12,320,434,300);i.addColorStop(0,"#b2bdd4"),i.addColorStop(1,"#cbd4e4"),Qf(n,4,i),n.save(),n.clip();for(let[s,r]of[[21,"#4351720b"],[12,"#43517213"],[5,"#43517220"]])n.strokeStyle=r,n.lineWidth=s,n.stroke();n.restore()}function Kp(n,e,t=0,i=0){$t(n,jf,null,e||"#606875",2.4),n.save(),n.translate(320,448),n.scale(.974,.981),n.translate(-320,-448),$t(n,jf,null,e||"#424955",1.4),n.restore(),X1(n,e||"#8a929d"),n.save(),xr(n,0);for(let[s,r]of vr.entries())e||(n.save(),n.translate(-1.1+t*1.6,-1.8-i*1.6),$t(n,r,"#0d1015","#14171c",2),n.restore()),$t(n,r,e||["#838d9c","#78828f","#8a93a2"][s]);n.restore(),n.textAlign="center",n.textBaseline="alphabetic",n.font="600 17px Consolas, monospace",n.fillStyle=e||"#a1a8b3",n.fillText("N // STANDARD ARCHIVE",320,788);for(let s=0;s<29;s++)n.fillRect(265+s*3.8,801,s%3===0?2.2:1.1,s%5===0?12:8)}function Vl(n,e,t){if(!e)return Kp(n,t);$t(n,jf,null,t,e?2.5:2),X1(n,t),n.save(),xr(n,e);for(let i of vr)$t(n,i,t);n.restore(),n.textAlign="center",n.textBaseline="alphabetic",n.font="600 15px Consolas, monospace",n.fillStyle=t,n.fillText("R // TITANIUM EDITION",320,806)}function z3(n,e){if(!e){n.fillStyle="#1b1e24",n.fillRect(0,0,_n,Pn),$t(n,[0,0,478,0,0,335],"#262a33"),$t(n,[640,466,640,896,68,896],"#262a33"),qf(n,321,42,338,"#464d58"),qf(n,924,46,896,"#383e49");for(let s=0;s<5;s++){let r=109+s*11;fi(n,[r,78,r+10,63],"#737c89",3),fi(n,[665-r,764,655-r,779],"#737c89",3)}n.save(),n.globalAlpha=.58,n.fillStyle=Wf(n),n.fillRect(0,0,_n,Pn),n.restore(),Kp(n);return}let t=n.createLinearGradient(32,32,586,850);if(t.addColorStop(0,"#232a35"),t.addColorStop(1,"#151a22"),n.fillStyle=t,n.fillRect(0,0,_n,Pn),e){n.save(),n.transform(1,-.09,0,1,0,0);let s=71243;for(let r=0;r<960;r+=1.7){s=Math.imul(s,1664525)+1013904223>>>0;let a=(s>>>18)%930-270;n.fillStyle=s&256?"#d0e0f415":"#03060b4d",n.fillRect(a,r,65+(s>>>6)%520,.78)}n.restore()}n.save(),n.translate(.8,1.1),Vl(n,e,"#090e14"),n.translate(-1.6,-2.2),Vl(n,e,"#4f5d6e"),n.restore();let i=n.createLinearGradient(142,190,498,640);for(let[s,r]of[[0,"#596679"],[.37,"#8e9eaf"],[.5,"#c1ccd8"],[.64,"#728194"],[1,"#536073"]])i.addColorStop(s,r);Vl(n,e,i)}function $1(n,e){if(n.save(),e<2){z3(n,e),n.restore();return}let t=e===2||e===4?n.createRadialGradient(320,420,16,320,448,547):n.createLinearGradient(30,0,585,Pn),i=O3[Math.max(0,e-1)];t.addColorStop(0,i[0]),t.addColorStop(.28,i[1]),t.addColorStop(.65,i[2]),t.addColorStop(1,i[3]),n.fillStyle=t,n.fillRect(0,0,_n,Pn),n.save(),e===4?kp(n):(Vf(n,e),e===2&&w1(n)),n.restore(),sa(n,e,yi[e]),e===4&&Y1(n),$p(n,e),n.restore()}function $p(n,e){let t=e>=2;n.save(),xr(n,e);let i=n.createLinearGradient(110,270,477,578);i.addColorStop(0,t?yi[e][2]:"#56606a"),i.addColorStop(.35,t?yi[e][0]:"#323b44"),i.addColorStop(.52,t?yi[e][3]:yi[e][2]),i.addColorStop(.7,t?yi[e][1]:"#38414b"),i.addColorStop(1,t?yi[e][0]:"#252d35");for(let r of vr)n.save(),n.translate(1.5,4),$t(n,r,t?yi[e][0]:"#090c10",t?yi[e][0]:"#0e1318",2),n.restore(),$t(n,r,i,yi[e][2],1.7);let s=t?yi[e][3]:e===1?"#798590":"#565f69";fi(n,[126,446,234,307,370,307],s,2.5),fi(n,[516,416,407,557,271,557],s,2),e>=2&&(fi(n,[218,326,234,307,279,307],e===2?yi[2][3]:e===4?"#efdfc9":tn.peak,2),fi(n,[449,502,407,557,375,557],e===2?yi[2][2]:e===4?"#c8d8e8":tn.face,1.5)),n.restore()}function Qf(n,e,t){e===3?$t(n,[320,207,466,259,522,315,492,493,463,555,320,662,177,555,148,493,118,315,174,259],t):e===4&&$t(n,[320,137,523,434,320,731,117,434],t)}function K1(n){let e=n===3?1536:768,t=Math.round(e*Pn/_n),i=document.createElement("canvas");i.width=e,i.height=t;let s=i.getContext("2d",{willReadFrequently:!0,alpha:!1});s.scale(e/_n,t/Pn);let r=new Uint8Array(e*t*4);function a(o,l){s.fillStyle="#000",s.fillRect(0,0,_n,Pn),l();let c=s.getImageData(0,0,e,t).data;for(let h=0;h<c.length;h+=4)r[h+o]=c[h]}return a(0,()=>{if(n<2)return Vl(s,n,"#fff");n!==2&&n!==3&&$t(s,jf,null,"#767676",3),sa(s,n,["#383838","#666666","#979797","#b4b4b4"]),s.save(),xr(s,n);for(let o of vr)$t(s,o,"#fff","#eee",1.7);s.restore()}),n===4&&(a(1,()=>fi(s,B3(0),"#fff",1.3)),a(2,()=>{s.save(),xr(s,4);for(let o of vr)$t(s,o,"#fff");s.restore()})),n===3&&a(2,()=>{let o=s.createLinearGradient(30,200,610,695);for(let[l,c]of[[0,"#acacac"],[.42,"#565656"],[.67,"#484848"],[1,"#a0a0a0"]])o.addColorStop(l,c);s.fillStyle=o,s.fillRect(0,0,_n,Pn),sa(s,n,["#666","#888","#bdbdbd","#aaa"])}),n>=3&&a(3,()=>Qf(s,n,"#fff")),{data:r,width:e,height:t}}function Z1(n){let e=document.createElement("canvas");e.width=n===3?1280:960,e.height=e.width*Pn/_n;let t=e.getContext("2d",{willReadFrequently:!0});t.scale(e.width/_n,e.height/Pn),Vf(t,n,!0),t.globalCompositeOperation="destination-out",sa(t,n,["#fff","#fff","#fff","#fff"]),n===3?Qf(t,n,"#fff"):(t.beginPath(),t.arc(320,434,199,0,2*Math.PI),t.fillStyle="#fff",t.fill());let{data:i,width:s,height:r}=t.getImageData(0,0,e.width,e.height);return{data:new Uint8Array(i.buffer),width:s,height:r}}function J1(){let n=document.createElement("canvas");n.width=960,n.height=1344;let e=n.getContext("2d",{willReadFrequently:!0});e.scale(n.width/_n,n.height/Pn),kp(e,!0),e.globalCompositeOperation="destination-out",sa(e,4,["#fff","#fff","#fff","#fff"]),$t(e,[320,124,533,434,320,744,107,434],"#fff");let{data:t,width:i,height:s}=e.getImageData(0,0,n.width,n.height);return{data:new Uint8Array(t.buffer),width:i,height:s}}var Zf,Jf;function V3(n,e,t,i){if(!Zf){Zf=new Path2D,Jf=new Path2D;let c=293,h=()=>(c=Math.imul(c,1664525)+1013904223>>>0)/4294967296;for(let f=0;f<Pn;f+=6)for(let u=0;u<_n;u+=6){if(h()<.4)continue;let d=u+h()*5,p=f+h()*5;Zf.rect(d,p,.48+h()*.42,.65)}for(let f=-_n;f<Pn+_n;f+=3.4)Jf.moveTo(0,f),Jf.lineTo(_n,f+_n*.66)}n.save(),n.beginPath(),n.rect(0,0,_n,Pn),n.moveTo(320,95),n.lineTo(548,417),n.lineTo(320,785),n.lineTo(92,417),n.closePath(),n.clip("evenodd");let s=.72/_n,r=-.68/Pn,a=s*s+r*r,o=.02+.85*e-.38*t+.1*Math.sin(i*.65),l=n.createLinearGradient((o-.54)*s/a,(o-.54)*r/a,(o+.54)*s/a,(o+.54)*r/a);for(let c=0;c<=24;c++){let h=(c/24-.5)*1.08,f=.13*Math.exp(-((h/.22)**2))+.1*Math.exp(-(((h+.027)/.085)**2));l.addColorStop(c/24,"rgba("+(h<0?"213,234,255":"255,231,239")+","+f+")")}n.fillStyle=l,n.fillRect(0,0,_n,Pn),n.strokeStyle=l,n.lineWidth=.5,n.stroke(Jf),n.fill(Zf),n.restore()}function H3(n,e,t,i){n.save();for(let[s,r,a]of Lp){let o=.71*(s/_n-r/Pn),l=o-.76*e+.43*t-.085*Math.sin(i*.57),c=o-.86*e+.46*t-.065*Math.sin(i*.51),f=Math.max(Math.exp(-((c/.088)**2)),Math.exp(-(((l+.037)/.095)**2)),.79*Math.exp(-(((l-.208)/.059)**2)))**3*(.44+.56*Math.min(1,Math.hypot(e,t)*3));if(!(f<.02)){n.save(),n.translate(s,r);for(let[u,d,p]of[[0,a,f],[Math.PI/4,a*.42,f*.45]])n.save(),n.rotate(u),n.globalAlpha=p,$t(n,[0,-d,.65,-.65,d,0,.65,.65,0,d,-.65,.65,-d,0,-.65,-.65],"#fffffc"),n.restore();n.restore()}}n.restore()}var zl;function G3(n,e,t,i){if(!zl){zl=Array.from({length:16},()=>new Path2D);let a=21973,o=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296,l=Array.from({length:17},(c,h)=>Array.from({length:13},(f,u)=>[(u-1+o()*.63)*64,(h-1+o()*.63)*64]));for(let c=1;c<l.length;c++)for(let h=1;h<l[c].length;h++){let f=zl[Math.floor(o()*zl.length)];f.moveTo(...l[c-1][h-1]),f.lineTo(...l[c-1][h]),f.lineTo(...l[c][h]),f.lineTo(...l[c][h-1]),f.closePath()}}let s=Math.min(1,Math.hypot(e,t)*3),r=.5+.5*Math.cos(i*.59);n.save(),n.fillStyle="#4a257a";for(let[a,o]of zl.entries()){let l=.5+.5*Math.cos(a*Math.PI/8+e*4.8+t*3.2);n.globalAlpha=.018+.038*l+(.06*r+.57*s)*l**15,n.fill(o)}n.restore()}function Zp(n,e,t,i,s,r,a=0,o=0){n.save(),n.translate(-e/2,-t/2),n.scale(e/_n,t/Pn);let l=s*.9+r*.45,c=2*Math.PI;if(i<2){if(i===0)o>0&&(n.save(),Vi(n,_n,Pn,o),Kf(n,-s,r,!0),n.restore()),Kp(n,null,s,r);else{let h=395+l*640,f=n.createLinearGradient(300,h-202,328,h+198);for(let[d,p]of[[0,"#afc6e000"],[.5,"#afc6e020"],[1,"#afc6e000"]])f.addColorStop(d,p);n.fillStyle=f,n.fillRect(0,0,_n,Pn);let u=n.createLinearGradient(94+l*490,364,542+l*490,203);for(let[d,p]of[[0,"#607186"],[.27,"#8f9fb0"],[.48,"#f4f8ff"],[.57,"#cbd7e3"],[.81,"#66778b"],[1,"#8594a4"]])u.addColorStop(d,p);Vl(n,i,u)}n.restore();return}if(i===4)V3(n,s,r,a),_1(n,s,r,a);else if(i>=2){if(i===3&&G3(n,s,r,a),M1(n,i,s,r,a),i===3){let h=l*410+16*Math.sin(a*.56),f=n.createLinearGradient(90+h,315,423+h,531);for(let[u,d]of[[0,tn.valley],[.35,tn.face],[.49,tn.peak],[.66,tn.valley],[1,tn.face]])f.addColorStop(u,d);sa(n,i,[yi[i][0],f,tn.face,tn.peak])}if(i===2){T1(n,s,r,a,o),$p(n,i);let h=320+s*440-r*210,f=n.createLinearGradient(h-85,445,h+85,484);f.addColorStop(0,"transparent"),f.addColorStop(.48,"#f5f7fb9c"),f.addColorStop(1,"transparent"),n.save(),xr(n,i);for(let u of vr)$t(n,u,f);n.restore()}}if(i>=3){if(i===4){let h=s*105+r*70+38*Math.sin(a*.39),f=n.createLinearGradient(248+h,486,391+h,385);f.addColorStop(0,Di(0,0)),f.addColorStop(.4,Di(.14+s*.9,.87)),f.addColorStop(.62,Di(.47+s*.9,.7)),f.addColorStop(1,Di(0,0)),sa(n,i,[null,f,f,f])}if(n.save(),i===4?Y1(n,s,r):Qf(n,i,"#15101e"),n.clip(),n.translate(320,434),i===4)for(let h=0;h<4;h++){let f=(h/4+a*.2)%1,u=28+f*257;n.save(),n.translate(-s*(1-f)*54,-r*(1-f)*54),n.globalAlpha=.84*Math.sin(Math.PI*f),$t(n,[0,-u,u*.69,0,0,u,-u*.69,0],null,f>.55?"#ffffff":"#ebd8ff",1.8),n.restore()}for(let[h,f,u]of[[134,.29,i===3?tn.face:"#f8fbff"],[103,-.37,i===3?"#57455e":"#fffaf3"]]){n.save(),n.translate(-s*h*.13,-r*h*.13),n.rotate(a*f),i===4&&(n.globalAlpha=.88),n.strokeStyle=u,n.lineWidth=i===4?1.35:.95,n.setLineDash([9,6]),n.beginPath(),n.arc(0,0,h,0,c),n.stroke(),n.setLineDash([]);for(let d=0;d<48;d++)fi(n,[0,h+6,0,h+(d%4===0?15:10)],u,i===3?1.15:1.9),n.rotate(c/48);i===4&&(n.strokeStyle=h>110?"#b4f4ff":"#e1ccff",n.lineWidth=2.3,n.beginPath(),n.arc(0,0,h,a*.55+h,a*.55+h+.45),n.stroke()),n.restore()}if(i===4){n.save(),n.filter="blur("+Math.max(.7,e/_n*3.6)+"px)",n.translate(-320+2.5-s*42,-421+r*42),xr(n,4);for(let h of vr)$t(n,h,"#44547155");n.restore()}if(n.restore(),$p(n,i),i===4){let h=s*115+36*Math.sin(a*.57),f=n.createLinearGradient(230+h,474,394+h,389);f.addColorStop(0,Di(0,0)),f.addColorStop(.45,Di(a*.1+s,.76)),f.addColorStop(1,Di(0,0)),n.save(),xr(n,i);for(let u of vr)$t(n,u,f);n.restore(),H3(n,s,r,a)}}n.restore()}var tm=.785,Q1=.412,Es=.568,fo=.126,ev=.17,eu=86,uo=.69,tu=-.18,Hl=.08,us=640,ra=896,Qp=6,nu=14,Xs=20,aa="#38eadc",tv=nu+2,nv=`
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
  vec2 corner = (.5 - abs(p - .5)) * vec2(${us}.0,${ra}.0);
  // Distances to the two sides and their miter, in master-print pixels.
  float miter = (corner.x + corner.y - ${Xs}.0) * .5;
  float edge = min(min(corner.x, corner.y), miter);
  float outerRail = engravedLine((edge - ${Qp}.0) / ${us}.0,.00135);
  float innerRail = engravedLine((edge - ${nu}.0) / ${us}.0,.00085);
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
  vec2 hub = vec2(${tm},1.0 - ${Q1});
  vec2 q = (uv - hub) * vec2(1.0, 1.4);
  q.x -= q.y * ${ev};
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
  float stripCoord = uv.x - uv.y * ${uo};
  float swath = smoothstep(${tu}, ${tu+.008}, stripCoord) * (1.0 - smoothstep(${Hl-.008}, ${Hl}, stripCoord));
  float hatch = grooveLine((uv.x * 0.92 + uv.y * 1.4) * 30.0, 0.095);
  float brush = grooveLine((uv.y * 1.4 + uv.x * .14) * 206.,.12);
  vec3 ground = mix(vec3(.010,.014,.020),vec3(.028,.038,.055),smoothstep(.05,1.03,uv.y * .74 + uv.x * .41));
  ground += silver * brush * .012;
  vec3 enamel = mix(pigment,ice,.17);
  ground = mix(ground,ground * .66 + enamel * (.115 + .060 * hatch),swath);
  float beam = (stripCoord - srCoatingCenter(uTilt)) * 26.;
  float sheen = exp(-beam * beam);
  ground += mix(pigment,ice,sheen * .72) * swath * sheen * (.036 + .077 * min(length(uTilt),1.));
  float insideRail = engravedLine(stripCoord + .174,.0013) + engravedLine(stripCoord - .074,.0013);
  float outsideRail = engravedLine(stripCoord + .182,.0009) + engravedLine(stripCoord - .082,.0009);
  ground += ice * insideRail * .24 + pigment * outsideRail * .28;
  vec2 openSide = vec2(1. - hub.x,0.);
  ground += silver * (.18 * srRegisterMark(uv,vec2(openSide.x,.30))
                    + .12 * srRegisterMark(uv,vec2(openSide.x,.73)));

  // Two reflected fans run across the radial grooves of the nickel master.
  float die = 1.0 - smoothstep(${Es-.004}, ${Es}, r);
  float cutTrack = smoothstep(${fo}, ${fo+.004}, r) * die;
  float groove = grooveLine(r * ${eu}.0 + 0.10 * sin(a * 4.0 + registerPhase), 0.12);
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
  float labelEdge = engravedLine(r - ${fo}, 0.0017) + engravedLine(r - 0.113, 0.0009);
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
    vec3 spectrum=mix(vec3(.20,.25,.37),dyeBand,.74);
    float foundation=cutTrack*diffraction*(.26+.43*groove)*(1.-smoothstep(.52,${Es},r));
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
`;function iv(n,e,t){n.translate(e*tm,t*Q1),n.transform(1,0,-ev,1,0,0),n.scale(e,-e)}function Jp(n,e,t,i){n.strokeStyle=t,n.lineWidth=i,n.beginPath(),n.arc(0,0,e,0,Math.PI*2),n.stroke()}function em(n,e,t,i){n.moveTo((i+uo)*e,0),n.lineTo(i*e,t)}function sv(n,e,t){n.beginPath(),em(n,e,t,tu),n.lineTo(Hl*e,t),n.lineTo((Hl+uo)*e,0),n.closePath()}function W3(n,e,t){let i=e*(1-tm),s=e/us;n.strokeStyle="#c3d6e575",n.lineWidth=s,n.beginPath();for(let r of[t*.27,t*.7]){n.moveTo(i-8*s,r),n.lineTo(i+8*s,r),n.moveTo(i,r-8*s),n.lineTo(i,r+8*s);for(let a of[-28,-22,-16,16,22,28])n.moveTo(i-3*s,r+a*s),n.lineTo(i+3*s,r+a*s)}n.stroke()}function rv(n){let e=n.slice(1).match(/../g).map(i=>parseInt(i,16)),t=220/Math.max(96,...e);return"#"+e.map(i=>Math.round(i*t).toString(16).padStart(2,"0")).join("")}function av(n,e,t,i,s){let r=s%113,a=r%11*.27,o=e/us,l=rv(i);n.save();let c=n.createLinearGradient(e*.9,0,0,t);c.addColorStop(0,"#262e39"),c.addColorStop(1,"#181e27"),n.fillStyle=c,n.fillRect(0,0,e,t),n.strokeStyle="#d8edff18",n.lineWidth=.65*o,n.beginPath();for(let f=-e*.14;f<t;f+=3.2*o)n.moveTo(0,f),n.lineTo(e,f+e*.14);n.stroke(),sv(n,e,t),n.fillStyle=l+"4d",n.fill(),n.save(),n.clip(),n.strokeStyle="#e8f3fa2f",n.lineWidth=1.2*o,n.beginPath();for(let f=0;f<t+e;f+=22*o)n.moveTo(0,f),n.lineTo(e,f-e*.92);n.stroke(),n.restore();for(let[f,u,d]of[[.006,"#e8f3fa7a",1.7],[-.002,l+"86",1.2]])n.strokeStyle=u,n.lineWidth=d*o,n.beginPath(),em(n,e,t,tu+f),em(n,e,t,Hl-f),n.stroke();W3(n,e,t),iv(n,e,t);let h=n.createLinearGradient(-Es,-Es,Es,Es);h.addColorStop(0,"#3b4654"),h.addColorStop(.47,"#596978"),h.addColorStop(1,"#343e4b"),n.fillStyle=h,n.beginPath(),n.arc(0,0,Es,0,Math.PI*2),n.fill(),n.fillStyle=l+"78",n.fill();for(let f=Math.ceil(fo*eu);f<Es*eu;f++)Jp(n,f/eu,f%5===0?"#d5e5ed41":l+"4c",.0018);Jp(n,.0715,"#9fb2c466",.027);for(let[f,u]of[[.058,.0027],[.085,.0018],[.113,.0017],[fo,.0028],[.539,.0025],[.552,.002]])Jp(n,f,"#e8f3fa92",u);for(let f of[-1,1]){n.beginPath();for(let u=0;u<=360;u++){let d=Math.PI*u/180,p=.477+.008*Math.sin(d*5+a)+f*.021*Math.sin(d*16+a+(f>0?0:.34)),v=p*Math.cos(d),m=p*Math.sin(d);u===0?n.moveTo(v,m):n.lineTo(v,m)}n.strokeStyle=f>0?"#e8f3faaa":aa+"82",n.lineWidth=.002,n.stroke()}n.beginPath();for(let f=0;f<96;f++){if((f/32+a*.17)%1<.33)continue;let u=Math.PI*2*f/96-Math.PI,d=f%8===0?.596:.587;n.moveTo(Math.cos(u)*.577,Math.sin(u)*.577),n.lineTo(Math.cos(u)*d,Math.sin(u)*d)}n.strokeStyle="#dae4e5a6",n.lineWidth=.0025,n.stroke(),n.restore()}function nm(n,e,t,i,s,r,a,o=!1){let l=s%113,c=rv(i);if(!o){let f=-.05+Math.max(-.1,Math.min(.1,r*.34-a*.2)),u=[1/e,uo/t],d=u[0]**2+u[1]**2,p=(f+uo-.078)/d,v=(f+uo+.078)/d,m=n.createLinearGradient(p*u[0],p*u[1],v*u[0],v*u[1]);m.addColorStop(0,c+"00"),m.addColorStop(.32,c+"29"),m.addColorStop(.5,"#e8f3fa44"),m.addColorStop(.68,c+"29"),m.addColorStop(1,c+"00"),n.save(),sv(n,e,t),n.clip(),n.fillStyle=m,n.globalAlpha*=.46+.54*Math.min(1,Math.hypot(r,a)),n.fillRect(0,0,e,t),n.restore()}n.save(),iv(n,e,t);let h=.67+l%11*.27*.19+r*1.48-a*.97;if(n.beginPath(),n.arc(0,0,Es,0,Math.PI*2),n.arc(0,0,fo,0,Math.PI*2,!0),o){let f=n.createConicGradient(h-.54,0,0),u=[[0,"#cb84ff00"],[.027,"#d592fd69"],[.054,"#84eafb80"],[.085,"#bcfbb273"],[.111,"#ffe38873"],[.141,"#fd9ad360"],[.172,"#fd9ad300"]];for(let d of[0,.5])for(let[p,v]of u)f.addColorStop(d+p,v);f.addColorStop(1,"#cb84ff00"),n.fillStyle=f}else{let f=n.createConicGradient(h,0,0);for(let u of[0,.5])for(let[d,p]of[[0,"#e8f3fa91"],[.024,"#c3d9ea66"],[.075,c+"76"],[.14,c+"2a"],[.25,c+"00"],[.36,c+"2a"],[.425,c+"76"],[.476,"#c3d9ea66"]])f.addColorStop(u+d,p);f.addColorStop(1,"#e8f3fa91"),n.fillStyle=f}n.fill("evenodd"),n.restore()}function jp(n){let e=new Path2D,t=n,i=us-n,s=n,r=ra-n;return e.moveTo(t+Xs,s),e.lineTo(i-Xs,s),e.lineTo(i,s+Xs),e.lineTo(i,r-Xs),e.lineTo(i-Xs,r),e.lineTo(t+Xs,r),e.lineTo(t,r-Xs),e.lineTo(t,s+Xs),e.closePath(),e}var j1;function ov(n,e,t,i=0,s=0,r=0,a=!1,o=1){j1??=[jp(Qp),jp((Qp+nu)/2),jp(nu)];let[l,c,h]=j1;n.save(),n.scale(e/us,t/ra),n.lineJoin="round",n.strokeStyle="#111821cc",n.lineWidth=8,n.stroke(c);let f=.38+Math.max(-.25,Math.min(.25,i*.37-s*.22)),u=n.createLinearGradient(0,ra,us,0);u.addColorStop(0,"#8094a6"),u.addColorStop(f,"#e8f3fa"),u.addColorStop(1,"#9fb2c4"),n.strokeStyle=u,n.lineWidth=1.7,n.stroke(l),n.lineWidth=1.1,n.stroke(h);let d=new Path2D;for(let p of[1,-1])for(let v of[1,-1]){let m=p<0?us:0,g=v<0?ra:0;d.moveTo(m+p*31,g+v*12),d.lineTo(m+p*12,g+v*31),n.save(),n.translate(m,g),n.scale(p,v),n.beginPath(),n.moveTo(32,7),n.lineTo(27,7),n.lineTo(7,27),n.lineTo(7,32),n.lineTo(13,32),n.lineTo(32,13),n.closePath();let w=n.createLinearGradient(5,5,26,26);w.addColorStop(0,"#e8f3fa"),w.addColorStop(.48,"#8197a9"),w.addColorStop(1,"#414e5d"),n.fillStyle=w,n.fill(),n.strokeStyle="#263543",n.lineWidth=1,n.beginPath(),n.moveTo(23,15),n.lineTo(27,11),n.moveTo(28,14),n.lineTo(31,11),n.moveTo(15,23),n.lineTo(11,27),n.moveTo(14,28),n.lineTo(11,31),n.stroke(),n.fillStyle="#d5e6ef",n.beginPath(),n.arc(17,17,1.65,0,Math.PI*2),n.fill();let M=.48+.24*Math.sin(r*.72+p*1.5-v*2+i*p*2+s*v);n.globalAlpha*=M,n.strokeStyle=aa,n.lineWidth=1.6,n.beginPath(),n.moveTo(6,32),n.lineTo(6,26),n.lineTo(26,6),n.lineTo(32,6),n.stroke(),n.restore()}if(a&&o>0){Vi(n,us,ra,o);let p=n.createLinearGradient(0,ra,us,0);p.addColorStop(0,"#85e9ff18"),p.addColorStop(f*.7,"#a1aafd86"),p.addColorStop(f,"#cbfaffbd"),p.addColorStop((f+1)/2,"#93f9e07d"),p.addColorStop(1,"#d0b7ff2b"),n.strokeStyle=p,n.lineWidth=2.3,n.stroke(l),n.lineWidth=1.3,n.stroke(h),n.stroke(d)}n.restore()}var Ys=n=>Math.min(1,Math.max(0,n));function lv(){let n=document.createElement("canvas");return n.width=160,n.height=224,n}function cv(n,e,t){let i=n.width,s=n.height,r=n.getContext("2d",{willReadFrequently:!0});r.clearRect(0,0,i,s),r.drawImage(e,0,0,i,s);let a=r.getImageData(0,0,i,s),o=a.data,l=i*s,c=new Float32Array(l),h=new Float32Array((i+1)*(s+1));for(let b=0;b<s;b++){let T=0;for(let y=0;y<i;y++){let _=b*i+y,A=_*4,L=o[A],D=o[A+1],N=o[A+2];c[_]=Ys((L-D-2)/16)*Ys((L-N+1)/16)*Ys((D-N+29)/26)*Ys((L-65)/70)*Ys((115-L+D)/45)*o[A+3]/255,T+=c[_],h[(b+1)*(i+1)+y+1]=h[b*(i+1)+y+1]+T}}let f=.5,u=.245,d=.13,p=8,v=7,m=i+1;for(let b=15;b<s*.59;b+=2)for(let T=18;T<i-18;T+=2){let y=(b-v)*m,_=(b+v)*m,L=(h[_+T+p]-h[y+T+p]-h[_+T-p]+h[y+T-p])/(4*p*v)*(.44+.56*Math.exp(-((T/i-.5)**2/.1+(b/s-.23)**2/.065)));L>d&&(d=L,f=T/i,u=b/s)}let g=new Float32Array(l),w=new Float32Array(l),M=new Float32Array(l),x=new Float32Array(l),P=new Float32Array(l);function S(b,T){return 1+31*(Math.max(Math.abs(o[b]-o[T]),Math.abs(o[b+1]-o[T+1]),Math.abs(o[b+2]-o[T+2]))/255)}for(let b=0;b<s;b++)for(let T=0;T<i;T++){let y=b*i+T,_=T/i-f,A=b/s-u,L=Math.hypot(_/.146,(A+.012)/.108);if(P[y]=Ys((1.37-L)*3.4),t)continue;let D=A<-.06?.15:.22+.07*Math.sin(Math.PI*Ys(A/.72)),N=Math.hypot(_/D,(A-.15)/.57);g[y]=L<.63||A>0&&A<.62&&Math.abs(_)<.046?0:1e4,w[y]=N>1.7||T<3||T>=i-3||b>=s-2?0:1e4,T&&(M[y]=S(y*4,(y-1)*4)),b&&(x[y]=S(y*4,(y-i)*4))}if(!t)for(let b of[g,w])for(let T=0;T<3;T++){for(let y=0;y<l;y++)y%i&&(b[y]=Math.min(b[y],b[y-1]+M[y])),y>=i&&(b[y]=Math.min(b[y],b[y-i]+x[y]));for(let y=l-1;y>=0;y--)y%i<i-1&&(b[y]=Math.min(b[y],b[y+1]+M[y+1])),y<l-i&&(b[y]=Math.min(b[y],b[y+i]+x[y+i]))}for(let b=0;b<l;b++){let T=b*4;o[T]=t?o[T+3]:255*Ys(.5+(w[b]-g[b])/37),o[T+1]=255*Math.max(P[b],Ys(c[b]*1.65)),o[T+2]=0,o[T+3]=255}return r.putImageData(a,0,0),{x:f,y:u}}function iu(n,e,t,i,s){let r=new Path2D;return r.moveTo(n+s,e),r.lineTo(n+t-s,e),r.lineTo(n+t,e+s),r.lineTo(n+t,e+i-s),r.lineTo(n+t-s,e+i),r.lineTo(n+s,e+i),r.lineTo(n,e+i-s),r.lineTo(n,e+s),r.closePath(),r}var su,Gl;function hv(){Gl||(su=iu(24,24,592,848,23),Gl=iu(0,0,640,896,11),Gl.addPath(su))}function fv(n,e,t,i){hv(),n.save();let s=54*Math.sin(i*.37)+e*102+t*63,r=n.createLinearGradient(0,s-60,570,870+s);for(let[a,o]of[[0,"#673792"],[.15,"#edc879"],[.26,"#705380"],[.45,"#442263"],[.58,"#ffdf91"],[.74,"#9862b7"],[.9,"#d5ae68"],[1,"#44234f"]])r.addColorStop(a,o);n.fillStyle=r,n.fill(Gl,"evenodd"),n.save(),n.clip(Gl,"evenodd"),n.strokeStyle="#ffdf9f77",n.lineWidth=1;for(let a=-896;a<640;a+=13)n.beginPath(),n.moveTo(a,0),n.lineTo(a+896,896),n.stroke();n.restore(),n.strokeStyle="#f8d484",n.lineWidth=2.2,n.stroke(su),n.strokeStyle="#351b47",n.lineWidth=2.6,n.stroke(iu(19,19,602,858,25)),n.strokeStyle="#ffdf9c",n.lineWidth=1.3,n.stroke(iu(4,4,632,888,16)),n.restore()}function uv(n,e,t){let l=n.createLinearGradient(510,27,618,63),c=.5+.2*Math.sin(e*.55+t*4);l.addColorStop(0,"#9366b4"),l.addColorStop(c,"#ffdf92"),l.addColorStop(1,"#bf8f58"),n.save(),n.fillStyle=l,n.beginPath(),n.moveTo(537,27),n.lineTo(612,27),n.lineTo(599,73),n.lineTo(524,73),n.closePath(),n.fill(),n.fillStyle=l,n.fillRect(34,724,182,1.5),n.restore()}function dv(n,e,t,i,s){if(hv(),n.save(),n.clip(su),s){let r=new Path2D;r.rect(0,0,640,896),r.moveTo(s.x*640+99,s.y*896),r.ellipse(s.x*640,s.y*896,99,112,0,0,2*Math.PI),n.clip(r,"evenodd")}n.globalCompositeOperation="screen";for(let r=0;r<3;r++){let a=90+r*207+32*Math.sin(e*.38+r)+t*16,o=n.createLinearGradient(a,0,a+114,65);o.addColorStop(0,"#ffe08a00"),o.addColorStop(.49,r===1?"#bf86ff26":"#ffe08a2c"),o.addColorStop(1,"#ffe08a00"),n.fillStyle=o,n.beginPath(),n.moveTo(a,0),n.lineTo(a+104,0),n.lineTo(a-125,685),n.lineTo(a-325,685),n.fill()}for(let r=0;r<22;r++){let a=(r*97+55*Math.sin(r))%600+12+t*(r%3?18:38),o=856-(r*193+e*(8+r%9)+i*18)%844;n.fillStyle=r%3?"#ffe39dad":"#b967ff48",n.beginPath(),n.ellipse(a,o,r%3?2.8:6,r%3?1.3:6,e*.35+r,0,2*Math.PI),n.fill()}n.restore()}var oa=Math.PI*2,la=640,$s=896,ql=.71/la,Xl=-.71/$s;function pv(n,e,t){return-.76*n+.43*e+.085*Math.sin(t*.57)}function ru(n,e,t,i,s,r=-.037,a=.95,o=s*.24){let l=pv(e,t,i)+r,c=ql*ql+Xl*Xl,h=(l-s)/c,f=(l+s)/c,u=n.createLinearGradient(h*ql,h*Xl,f*ql,f*Xl);for(let d=0;d<=16;d++){let p=d/16,v=Math.abs(2*p-1)*s,m=Math.min(1,Math.max(0,(v-o)/(s-o)));u.addColorStop(p,Di(p*.66-e*1.21+t*.78+.12*Math.sin(i*.57)+r,a*(1-m*m*(3-2*m))))}return u}var Wl,po;function au(n,e="rgba(72,75,89,.045)"){if(!Wl){Wl=new Path2D;for(let t=-$s;t<la;t+=3.6)Wl.moveTo(t,0),Wl.lineTo(t+$s,$s)}n.strokeStyle=e,n.lineWidth=.65,n.stroke(Wl)}function mv(n,e){if(!po){po=document.createElement("canvas"),po.width=po.height=96;let t=po.getContext("2d");for(let i=0;i<105;i++)t.fillStyle=i%3?"#ffffffb0":"#f7e8c6a8",t.beginPath(),t.arc(In(i,7)*96,In(i,12)*96,.38+.65*In(i,22),0,oa),t.fill()}n.save(),n.globalAlpha*=.64+.16*Math.sin(e*.67),n.fillStyle=n.createPattern(po,"repeat"),n.fillRect(0,0,la,$s),n.restore()}function In(n,e){let t=Math.sin(n*12.9898+e*78.233)*43758.5453;return t-Math.floor(t)}var gv=[];for(let[n,e,t]of[[14,20,3],[24,33,17]])for(let i=0;i<e;i++)for(let s=-1;s<n;s++)In(s+t,i+2)<.48||gv.push({x:(s+i%2*.43+.19)*la/n,y:(i+.16)*$s/e,w:(.28+.22*In(s+t,i+21))*la/n,h:(.28+.21*In(s,i+t))*$s/e,phase:In(s+t,i),threshold:.61+.2*In(i+t,s),strength:n===14?.45:.32});var vv=[];for(let n=0;n<13;n++)for(let e=0;e<9;e++)In(e+5,n)<.42||vv.push({x:(e+.18+.59*In(e,n+2))*la/9,y:(n+.22+.55*In(e,n+3))*$s/13,nx:(In(e+3,n)-.5)*1.1,ny:(In(e+9,n)-.5)*1.1,size:4.5+5*In(e+1,n+1)});function xv(n,e,t,i,s){for(let r of vv){let a=r.nx+e*.57+.09-.06*Math.sin(i*.53),o=r.ny-t*.57-.15,l=(.29+.71*Math.exp(-11*(a*a+o*o)))*s*(.57+.43*Math.sin(i*.94+r.nx*16));if(l<.14)continue;let c=r.size*Math.sqrt(l);n.fillStyle="rgba(255,250,255,"+Math.min(1,l)+")",n.beginPath(),n.moveTo(r.x,r.y-c),n.quadraticCurveTo(r.x,r.y,r.x+c*.76,r.y),n.quadraticCurveTo(r.x,r.y,r.x,r.y+c),n.quadraticCurveTo(r.x,r.y,r.x-c*.76,r.y),n.quadraticCurveTo(r.x,r.y,r.x,r.y-c),n.fill()}}function yv(n,e,t,i){let s=-1.18*e-.84*t+.1*Math.sin(i*.5);for(let r of gv){let a=.5+.5*Math.cos(oa*(r.phase-s));if(a<=r.threshold)continue;let o=Math.abs(ql*r.x+Xl*r.y-pv(e,t,i));if(o>=.31)continue;let l=Math.max(0,1-o/.31),c=Math.min(1,(a-r.threshold)/(.96-r.threshold))*r.strength*l;n.fillStyle=Di(r.phase-e*1.2+t*.6,c),n.fillRect(r.x,r.y,r.w,r.h)}}function _v(n,e,t){for(let i=0;i<225;i++){let s=In(i,71),r=In(i,12)*la+3*Math.sin(e*.37+s*oa)+t*9,a=$s*(1-(In(i,61)+e*(.002+.004*s))%1),o=.2+.48*(.5+.5*Math.cos(e*.87+s*oa))**2;n.fillStyle="rgba(223,235,249,"+o+")",n.beginPath(),n.arc(r,a,.7+1.1*s,0,oa),n.fill()}}var Mv=[];for(let n=0;n<58;n++)for(let e=0;e<42;e++){if(In(e+7,n)<.78)continue;let t=In(e,n+33);Mv.push({x:(e+.23+.54*In(e+51,n))/42,y:(n+.23+.54*In(e,n+82))/58,pick:t,color:["#88edff","#ff95ce","#ffdc96","#f5faff"][Math.floor(t*4)]})}function im(n,e,t,i,s,r,a){for(let o of Mv){let l=Math.hypot((o.x-i.x)/i.rx,(o.y-i.y)/i.ry),c=.15+.85*Math.min(1,Math.max(0,(l-.62)/.52)),h=.5+.5*Math.cos(o.pick*oa-s*14+r*10+a*2.2);n.globalAlpha=c*(.14+.86*h**3);let f=e*(.074+.052*o.pick)/42;n.fillStyle=o.color,n.beginPath(),n.arc(o.x*e,o.y*t,f,0,oa),n.fill()}}var Yl=.11520000000000001,Ks=.085,ca=1/1.18;var ou=n=>Math.min(1,Math.max(0,n)),bv=(n,e,t)=>.213*n+.715*e+.072*t;function sm(n){let e=document.createElement("canvas"),t=160,i=224;e.width=t,e.height=i;let s=e.getContext("2d",{willReadFrequently:!0});s.drawImage(n,0,0,t,i);let r=s.getImageData(0,0,t,i).data,a=new Uint8Array(t*i),o=new Int32Array(t*i),l=null;for(let c of[184,102]){for(let h=0;h<a.length;h++){let f=h*4,u=r[f],d=r[f+1],p=r[f+2],v=u-d,m=d-p;a[h]=r[f+3]>180&&u>c&&v>9&&v<90&&u-p>16&&m<.7*v+1&&m>-5}for(let h=0;h<a.length;h++){if(!a[h])continue;let f=t,u=0,d=i,p=0,v=1,m=0,g=0;o[0]=h,a[h]=0;let w=T=>{a[T]&&(a[T]=0,o[v++]=T)};for(let T=0;T<v;T++){let y=o[T],_=y%t,A=Math.floor(y/t);m+=_,g+=A,f=Math.min(f,_),u=Math.max(u,_),d=Math.min(d,A),p=Math.max(p,A),_>0&&w(y-1),_+1<t&&w(y+1),A>0&&w(y-t),A+1<i&&w(y+t)}let M=m/v/t,x=g/v/i;if(v<60||M<.15||M>.85||x<.1||x>.57||p-d>i*.4)continue;let P=Math.sqrt(v)*Math.exp(-((M-.48)**2/.13+(x-.32)**2/.12));if(l&&P<=l.score)continue;let S=Math.max(.057,Math.min(.205,(u-f+10)/(2*t))),b=Math.max(.044,Math.min(.12,(p-d+10)/(2*i)));l={x:(f+u)*.5/t,y:(d+.4*(p-d))/i,rx:S,ry:b,score:P}}if(l)break}return l||{x:.5,y:.31,rx:.082,ry:.057}}function Sv(n,e){let t=n.width,i=n.height,s=n.getContext("2d",{willReadFrequently:!0});s.clearRect(0,0,t,i),s.drawImage(e,0,0,t,i);let r=s.getImageData(0,0,t,i),a=r.data,o=sm(e),l=document.createElement("canvas");l.width=Math.min(32,t),l.height=Math.round(l.width*i/t),l.getContext("2d").drawImage(n,0,0,l.width,l.height),s.clearRect(0,0,t,i),s.drawImage(l,0,0,t,i);let c=s.getImageData(0,0,t,i).data,h=new Float32Array(t*i);for(let u=0;u<i;u++)for(let d=0;d<t;d++){let p=u*t+d,v=4*p,m=d/t,g=u/i,w=bv(c[v],c[v+1],c[v+2])/255;h[p]=1.3*Math.sin(5.7*m+1.35*Math.sin(4.6*g))+.97*Math.cos(5.2*g-2*m)+.49*w}let f=.064;for(let u=0;u<i;u++)for(let d=0;d<t;d++){let p=u*t+d,v=p*4,m=a[v+3];if(m===0)continue;let g=a[v],w=a[v+1],M=a[v+2],x=bv(g,w,M),P=d/t,S=u/i,b=h[p],T=b-Math.floor(b)-.5,y=Math.round(T/f+1.5);if(a[v+3]=0,y<0||y>3)continue;let _=h[u*t+Math.min(t-1,d+1)]-h[u*t+Math.max(0,d-1)],A=h[Math.min(i-1,u+1)*t+d]-h[Math.max(0,u-1)*t+d],L=Math.max(.0034,.5*Math.hypot(_,A*i/t)),D=(T-(y-1.5)*f)/L,N=t/640,B=ou(1.08-Math.abs(D-.52*N)/(1.05*N+.42)),V=ou(1.04-Math.abs(D+.89*N)/(.87*N+.42)),Q=Math.max(B,V);if(!Q)continue;let H=ou((.4+.48*Math.sin(12.1*P-8.4*S+.8*Math.sin(6.2*S)+Math.floor(b)*1.27)-.08*Math.abs(y-1.5))*2.1),te=Math.hypot((P-o.x)/o.rx,(S-o.y)/o.ry),oe=H*(.15+.85*ou((te-.62)/.52));if(oe<.018)continue;let _e=(B*(15+.17*Math.min(x,255-x))-V*(13+.2*x))/Q,ze=.5+.5*Math.sin(5.4*P+3.5*S+.48*y),Re=-40+80*ze,ee=48-18*ze,G=-(.213*Re+.072*ee)/.715,le=.38+.53*B/Q;a[v]=g+_e+le*Re,a[v+1]=w+_e+le*G,a[v+2]=M+_e+le*ee,a[v+3]=m*oe*Q}return s.putImageData(r,0,0),o}var ui=640,di=896;function Tv(n,e,t,i,s,r){let a=1/ca;if(n.save(),n.translate(ui*((1-a)/2-e*Ks*a),di*((1-a)/2-t*Ks*a)),n.scale(a,a),!s&&r){n.save(),n.beginPath(),n.ellipse(r.x*ui,(r.y+.18)*di,ui*.24,di*.46,0,0,Math.PI*2),n.clip(),im(n,ui,di,r,e,t,i),n.restore();let l=new Path2D;l.rect(0,0,ui,di),l.moveTo((r.x+r.rx)*ui,r.y*di),l.ellipse(r.x*ui,r.y*di,r.rx*ui,r.ry*di,0,0,Math.PI*2),n.clip(l,"evenodd")}n.globalCompositeOperation="screen";let o=n.createLinearGradient(0,0,ui,di*.73);for(let l=0;l<=8;l++)o.addColorStop(l/8,Di(l/8-e*1.6+t*.78+.09*Math.sin(i*.56),.18+.09*Math.sin(l*.73)**2));n.fillStyle=o,n.fillRect(0,0,ui,di),yv(n,e,t,i),n.globalAlpha*=.18,au(n,ru(n,e,t,i,.24)),n.restore()}function Av(n,e,t){let i=Sv(e,n);if(!t)return{face:i};let s=document.createElement("canvas");s.width=e.width,s.height=e.height,s.getContext("2d").drawImage(n,0,0,e.width,e.height);let r=document.createElement("canvas");r.width=e.width,r.height=e.height;let a=document.createElement("canvas");a.width=160,a.height=224;let o=a.getContext("2d",{willReadFrequently:!0});o.drawImage(n,0,0,160,224);let l=o.getImageData(0,0,160,224),c=l.data,h=new Uint8ClampedArray(35840);for(let u=0;u<h.length;u++)h[u]=c[u*4+3];let f=(u,d)=>h[Math.min(223,Math.max(0,d))*160+Math.min(159,Math.max(0,u))];for(let u=0;u<224;u++)for(let d=0;d<160;d++){let p=(u*160+d)*4,v=f(d,u),m=Math.max(f(d-6,u-6),f(d+6,u-6),f(d-6,u+6),f(d+6,u+6)),g=Math.min(f(d-3,u),f(d+3,u),f(d,u-3),f(d,u+3)),w=Math.hypot((d/160-i.x)/i.rx,(u/224-i.y)/i.ry),M=.15+.85*Math.min(1,Math.max(0,(w-.62)/.52));c[p+3]=Math.max(m*(1-v/255),Math.max(0,v-g))*M}return o.putImageData(l,0,0),{face:i,mask:e,silhouette:s,reflection:r,starMask:a,ctx:r.getContext("2d")}}function wv(n,e,t,i,s){let{silhouette:r,reflection:a,ctx:o}=e,l=r.width,c=r.height;o.globalCompositeOperation="copy",o.drawImage(r,t*.35,i*.35),o.globalCompositeOperation="destination-out",o.drawImage(r,-t*.65,-i*.65),o.globalCompositeOperation="source-in",o.fillStyle=s,o.fillRect(0,0,l,c),n.drawImage(a,0,0,ui,di)}function Ev(n,e,t,i,s){let{mask:r,reflection:a,ctx:o}=e,l=r.width,c=r.height,h=.84+.64*t+.34*i+.23*Math.sin(s*.45),f=1.1/l,u=.62/c,d=f*f+u*u,p=(h-.49)/d,v=(h+.49)/d,m=o.createLinearGradient(p*f,p*u,v*f,v*u);m.addColorStop(0,"rgba(0,0,0,.15)"),m.addColorStop(.36/.98,"#000"),m.addColorStop(.62/.98,"#000"),m.addColorStop(1,"rgba(0,0,0,.15)"),o.globalCompositeOperation="copy",o.drawImage(r,0,0),o.globalCompositeOperation="destination-in",o.fillStyle=m,o.fillRect(0,0,l,c),n.save(),n.globalAlpha*=.36,n.drawImage(a,0,0,ui,di),n.restore();let g=-1.97-s*.33+t*2.6+i*1.7,w=Math.max(1,l*.0033),M=Math.cos(g)*w,x=Math.sin(g)*w;wv(n,e,M,x,"#e5edf67a"),wv(n,e,-M,-x,"#eadcdb4f"),o.clearRect(0,0,l,c),o.save(),o.globalCompositeOperation="source-over",im(o,l,c,e.face,t,i,s),o.restore(),o.globalCompositeOperation="destination-in",o.drawImage(e.silhouette,0,0),n.drawImage(a,0,0,ui,di),o.clearRect(0,0,l,c),o.save(),o.globalCompositeOperation="source-over",o.scale(l/ui,c/di),_v(o,s,t),xv(o,t,i,s,1.05),o.restore(),o.globalCompositeOperation="destination-in",o.drawImage(e.starMask,0,0,l,c),n.drawImage(a,0,0,ui,di)}var ds=640,ps=896,Cv="M51 71H147Q153 71 158 67L182 48Q186 45 192 45H509L528 61H585Q608 61 608 84V780Q608 795 596 804L568 825H488L468 846H66Q32 846 32 811V104Q32 89 42 79Z",Rv=["#708aa7","#69b6c4","#fbfdff"],yr,ha,mo,Pv;function rm(n,e,t,i,s,r){let a=n.createLinearGradient(e,t,i,s);for(let[o,l]of r)a.addColorStop(o,l);return a}function lu(n,e,t,i){n.strokeStyle=t,n.lineWidth=i,n.stroke(e)}function q3(){let n=Rv.map(()=>new Path2D),e=new Path2D("M-1.2 0Q-1.2 -4.3 1.4 -7.5Q3.6 -10.5 5.1 -11Q3.5 -7.5 2.5 -3.8L0.8 4.8Q0.1 7.1 -1.6 8.2Z");for(let[t,i,s,r,a]of[[101,18,0,16,5.1],[332,24,0,25,5],[625,168,90,22,5.4],[621,451,90,32,5.6],[534,871,180,21,5.3],[239,868,180,22,5.1],[15,632,-90,24,5.6],[17,283,-90,25,5.2]]){let o=new DOMMatrix().translate(t,i).rotate(s);for(let l=0;l<r;l++){let c=l/(r-1),h=Math.sin(Math.PI*c),f=(l-(r-1)*.5)*a,d=o.translate(f,2.5*Math.sin(c*Math.PI*2)).rotate(25*(c-.5)).scale(.9,.35+.76*h);n[l%7<3?1:0].addPath(e,d),n[2].addPath(e,d.translate(1.9,-.3).scale(.5,.93))}}return n}function cu(){if(yr)return yr;yr=document.createElement("canvas"),yr.width=ds*2,yr.height=ps*2;let n=yr.getContext("2d");n.scale(2,2);let e=new Path2D(Cv);mo=new Path2D(e),mo.rect(0,0,ds,ps),n.save(),n.clip(mo,"evenodd"),n.fillStyle=rm(n,0,0,ds*.94,ps*.67,[[0,"#d2e8ed"],[.21,"#f2f6f6"],[.44,"#d7e2ed"],[.64,"#edf3f6"],[.81,"#ccdee4"],[1,"#f0f5f4"]]),n.fillRect(0,0,ds,ps),n.fillStyle=rm(n,0,0,ds,ps,[[0,"#ffffffd9"],[.5,"#9db7c461"],[1,"#e6f6f9aa"]]),n.fill(new Path2D("M0 0H198L174 10H37L9 36V323L0 339Z M640 896H440L461 886H600L630 859V609L640 588Z"));let t=rm(n,0,0,ds,ps*.74,[[0,"#8299a7"],[.28,"#b7cbd2"],[.48,"#f5faf9"],[.69,"#91a6b8"],[1,"#b6cbd1"]]);return lu(n,e,t,9),lu(n,e,"#f4fafb",4),lu(n,e,"#5b7384",1.6),n.restore(),Pv=q3(),yr}function am(){if(ha)return ha;cu(),ha=document.createElement("canvas"),ha.width=ds,ha.height=ps;let n=ha.getContext("2d");return n.clip(mo,"evenodd"),Pv.forEach((e,t)=>{n.fillStyle=Rv[t],n.fill(e)}),ha}function Iv(n,e,t,i){cu(),n.save(),n.clip(mo,"evenodd"),n.drawImage(yr,0,0,ds,ps);let s=i*mr;for(let[r,a]of Ip.entries()){let o=r===0?.95:.79+.16*Math.abs(e);n.fillStyle=ru(n,e,t,s,a.outer,a.center,o,a.inner),n.fillRect(0,0,ds,ps)}au(n),n.globalCompositeOperation="screen",n.globalAlpha*=.1,n.drawImage(am(),0,0,ds,ps),n.restore(),n.save(),n.clip(mo,"evenodd"),lu(n,new Path2D(Cv),"#f4f6ffb0",3),n.strokeStyle="#fff9",n.lineWidth=1.8,n.strokeRect(.9,.9,ds-1.8,ps-1.8),mv(n,i),n.restore()}function hu(n,e){let t=Math.floor(n),i=Math.floor(t/e),s=(t+1)%e===0?n-t:0;return{current:i||e===1?String(i%10):"",next:String((i+1)%10),offset:s}}var Ln="#120e20",Cs="#251e3d",ki="#f2f0f7",qt="#d6d2e6",Wt="#ffc800",Lv="#fff000",wt="#6d38ff",si="#e62e8a",fa=["#f5b800","#e6324b","#2b66ff",si],$l=[qt,"#c8baf1","#8a5cff","#d0a6ff",Wt],y5={hit:"#ffb800",dodge:wt,skill:si,critical:Wt,burn:fa[1]};var{clamp:Kl,lerp:X3,smoothstep:Y3}=Qa,om=n=>Y3(n,0,1),pi=.894,_r=2.18,Zl=34;function fu(n,e,t,i){let s=Math.hypot(e[0]-n[0],e[1]-n[1]),r=(e[0]-n[0])/s,a=(e[1]-n[1])/s,o=(t[0]-n[0])*a-(t[1]-n[1])*r,l=(i[1]-n[1])*r-(i[0]-n[0])*a;return{left:n,width:s,height:o,bodyDepth:l,ux:r,uy:a}}function uu(n,e,t){if(!n?.width)return!1;let{left:i,width:s,bodyDepth:r,ux:a,uy:o}=n,l=e-i[0],c=t-i[1],h=l*a+c*o,f=c*a-l*o;return h>=0&&h<=s&&f>0&&f<=r}function lm(n,e,t,i=e,s=t){if(!n?.width)return null;let{left:r,width:a,height:o,ux:l,uy:c}=n,h=i-r[0],f=s-r[1],u=e-i,d=t-s,p=5,v=0,m=1;for(let[w,M,x,P]of[[h*l+f*c,u*l+d*c,-p,a+p],[h*c-f*l,u*c-d*l,-p,o+p]]){if(!M){if(w<x||w>P)return null;continue}let S=(x-w)/M,b=(P-w)/M;if(v=Math.max(v,Math.min(S,b)),m=Math.min(m,Math.max(S,b)),v>m)return null}let g=(h+u*v)*l+(f+d*v)*c;return{width:a,ux:l,uy:c,left:r,grip:Kl(g/a,0,1)}}function Dv(n,e,t,i){let{left:s,width:r,ux:a,uy:o,grip:l}=e,c=(t-s[0])*a+(i-s[1])*o,h=c-l*r,f=n?.direction||(Math.abs(h)<2?0:Math.sign(h));if(!f)return{start:l,end:l,exit:0,direction:f};let u=Kl(c/r,0,1);return f>0?{start:0,end:Math.max(n?.end??l,u),exit:0,direction:f}:{start:Math.min(n?.start??l,u),end:1,exit:0,direction:f}}function Uv(n,e){let t=n.direction||1,i=n.start,s=1-n.end,r=i+s,a=.62*r,o=0,l=1;if(e<a){let c=r*om(e/a);o=Kl(i-(t<0?c:Math.max(0,c-s)),0,1),l=Kl(n.end+(t>0?c:Math.max(0,c-i)),0,1)}return{start:o,end:l,exit:om(Kl((e-a)/(1-a),0,1)),direction:t}}function du(n,{start:e,end:t}){let i=t-e;if(n<e||n>t||i<=0)return 0;let s=Math.min(.18,i*.52),r=e===0?1:(n-e)/s,a=t===1?1:(t-n)/s;return Math.min(1,i*9)*om(Math.min(1,r,a))}function pu(n,e){return n*X3(.48,1.34,e)}var $3=["N","R","SR","SSR","UR"],K3=["#cbd1dc",Gp,aa,"#cf9bff","#e1fa51"],Z3=["\u65E5\u5E38\u4E0E\u5FAE\u5149","\u534E\u5F69\u793C\u88C5","\u5F02\u754C\u6B66\u88C5","\u4E56\u79BB\u4E0E\u79D8\u85CF"],J3=["#caff18","#ff6f8c","#35efff","#c39aff"],Ye=640,_t=896,Xn="#0a0c10",vm="#191d24",cm="#cfd6e2",Ni="#f4f6fa",hm="#ccff00",j3="#00f0ff",Ov='"Deck Display","Bahnschrift","Arial","Microsoft YaHei","PingFang SC",system-ui,sans-serif',vu='"Cascadia Mono","Consolas","SFMono-Regular",monospace';function jl(n){let e=String(n.name||"\u95EA\u5361"),t=n.formPrefix||e.match(/^([^·]+型)·/)?.[1]||"",i=t&&e.startsWith(t)?e.slice(t.length).replace(/^·/,""):"";return{prefix:t,name:n.characterName||i||e}}function fn(n){return Math.max(0,$3.indexOf(n?.rarity))}function Wi(n){let e=2166136261;for(let t of String(n))e=Math.imul(e^t.charCodeAt(0),16777619);return e>>>0}function Mr(n=871){return()=>(n=Math.imul(n,1664525)+1013904223>>>0,n/4294967296)}function On(n,e){let t=document.createElement("canvas");return t.width=n,t.height=e,t}function dn(n,e,t,i,s,r){n.fillStyle=e,n.fillRect(t,i,s,r)}function $n(n,e,t){n.fillStyle=t,n.beginPath(),n.moveTo(e[0],e[1]);for(let i=2;i<e.length;i+=2)n.lineTo(e[i],e[i+1]);n.closePath(),n.fill()}function Bi(n,e,t,i,s,r,a=12){$n(n,[e+a,t,e+i,t,e+i-a,t+s,e,t+s],r)}function ua(n,e,t=700,i=Ov){n.font=t+" "+e+"px "+i}function pn(n,e,t,i,s,r=Ni,a={}){ua(n,s,a.weight??800,a.mono?vu:Ov),n.fillStyle=r,n.textAlign=a.align??"left",n.textBaseline="alphabetic",a.width?n.fillText(String(e??""),t,i,a.width):n.fillText(String(e??""),t,i)}function Fv(n,e,t){let i=[],s="";for(let r of String(e??""))(r===`
`||s&&n.measureText(s+r).width>t&&!/[，。！？、；：”’）]/u.test(r))&&(i.push(s),s="",r===`
`)||(s+=r);return s&&i.push(s),i}function zv(n,e,t,i,s,r){let a,o;do{if(ua(n,s,r),a=Fv(n,e,t),o=s*1.27,a.length*o<=i||s<=12)break;s--}while(s>0);if(a.length===2&&!String(e).includes(`
`)&&n.measureText(a[1]).width<t*.32){let l=n.measureText(String(e)).width,c=Fv(n,e,Math.min(t,l*.59));c.length===2&&(a=c)}return{lines:a,step:Math.min(o,i/Math.max(1,a.length))}}function Vv(n,{lines:e,step:t},i,s,r,a){n.fillStyle=a,n.textAlign="left",n.textBaseline="top",e.forEach((o,l)=>n.fillText(o,i,s+l*t,r)),n.textBaseline="alphabetic"}function Hv(n,e,t,i,s,r,a,o,l=500){Vv(n,zv(n,e,s,r,a,l),t,i,s,o)}function Jl(n,e,t,i,s,r,a){let o=Mr(r),l=[],c=0;for(let h=0;h<32;h++){let f=1+Math.floor(o()*4),u=1+Math.floor(o()*2);l.push([c,f]),c+=f+u}n.fillStyle=a;for(let[h,f]of l)n.fillRect(e+h*i/c,t,f*i/c,s)}function Q3(n,e,t,i,s,r,a=17){n.save(),n.beginPath(),n.rect(e,t,i,s),n.clip();for(let o=-s;o<i+s;o+=a)Bi(n,e+o,t,a*.52+s*.36,s,r,s*.36);n.restore()}function Gv(n,e,t,i,s,r,a=13){n.fillStyle=r;for(let o=0;o*a<s;o++)for(let l=0;l*a<i;l++){let c=l*a+o%2*a*.5,h=.8+2.3*(1-c/i);n.beginPath(),n.arc(e+c,t+o*a,Math.max(.6,h),0,Math.PI*2),n.fill()}}function fm(n,e,t,i,s){let r=n.createLinearGradient(e,t,e+i,t+s);for(let[a,o]of[[0,"#666e7a"],[.21,"#f0f4fb"],[.34,"#a3acb9"],[.48,"#737b87"],[.51,"#d9dfe7"],[.73,"#f4f6fa"],[1,"#79828f"]])r.addColorStop(a,o);return r}function ew(n,e,t){dn(n,vm,0,0,Ye,_t),$n(n,[0,40,368,0,150,678,0,724],"#292f38"),$n(n,[640,190,640,850,251,896],"#101317");let i=Mr(e);for(let s=0;s<64;s++){let r=i()*Ye;dn(n,"rgba(226,233,246,.055)",r,0,.7,_t)}Gv(n,13,89,208,459,"#e1e8f51a",16),Bi(n,35,462,111,9,t,4)}function Wv(n,e,t,i,s,r=!0){n.save(),n.translate(e,t),n.scale(i,i);let a=[0,62,51,0,226,0,175,62,113,62,148,20,118,20,84,62],o=[41,152,92,89,151,89,117,132,147,132,181,89,267,89,215,152];r&&(n.translate(5,7),$n(n,a,Xn),$n(n,o,Xn),n.translate(-5,-7)),$n(n,a,s),$n(n,o,s),$n(n,[23,89,40,69,236,69,219,89],hm),n.restore()}function um(n,e,t,i,s,r,a=.24){if(!e?.width||!e.height)return;let o=Math.max(s/e.width,r/e.height),l=s/o,c=r/o;n.drawImage(e,(e.width-l)*.5,(e.height-c)*a,l,c,t,i,s,r)}function tw(n,e,t,i,s,r){let a=Math.min(s/e.width,r/e.height),o=e.width*a,l=e.height*a;n.drawImage(e,t+(s-o)/2,i+(r-l)/2,o,l)}function qv(n,e,t,i,s,r,a,o,l="left"){if(t==null||Number.isInteger(t)){pn(n,e,i,s,r,a,{mono:!0,width:o,align:l});return}let c=String(Math.ceil(t)).length;ua(n,r,800,vu);let h=Math.min(n.measureText("0").width,o/c),f=l==="right"?i-c*h:i;n.save(),n.beginPath(),n.rect(f,s-r*.82,c*h,r),n.clip(),n.fillStyle=a,n.textAlign="center",n.textBaseline="alphabetic";for(let u=0;u<c;u++){let{current:d,next:p,offset:v}=hu(t,10**(c-u-1)),m=f+(u+.5)*h,g=s-v*r;n.fillText(d,m,g,h),v&&n.fillText(p,m,g+r,h)}n.restore()}function gu(n,e,t,i,s,r=!1,a){let o=String(a==null?t??0:Math.ceil(a));ua(n,48,800,vu);let l=Math.min(132,n.measureText(o).width),c=49,h=r?24:11,f=i-(c+h+l)/2;Bi(n,f,s-28,c,29,vm,5),pn(n,e,f+c/2,s-7,16,Ni,{mono:!0,align:"center"}),r&&ii(n,f+c+12,s-15,9,"#f7e4ff"),qv(n,t??0,a,f+c+h,s+2,48,r?Ql(n,f,s):Ni,l)}function Nv(n,e,t,i){i===0?(dn(n,"#5c636d",0,797,Ye,99),dn(n,"#0b0b0c",0,800,Ye,85),dn(n,"#929ba7",319,812,2,56),dn(n,"#171a1f",309,823,22,33)):dn(n,"#080c12",302,823,36,32),Jl(n,303,831,34,15,878,"#747b87"),t||(gu(n,"ATK",e.atk,161,853),gu(n,"HP",e.hp,479,853)),i===0&&dn(n,Xn,0,885,Ye,11)}function Ql(n,e,t){let i=n.createLinearGradient(e,t-28,e+85,t+6);for(let[s,r]of[[0,"#ffffff"],[.29,"#c8e5ff"],[.5,"#fffdf6"],[.66,"#f4d8fa"],[.79,"#f8f9ff"],[1,"#ffe6be"]])i.addColorStop(s,r);return i}function xu(n,e,t,i=!1){let s=Math.min(5,Math.max(0,Number(e.breaks)||0)),r=t<2?617:Ye-(t===4?45:31),a=t<2?85:86,o=t<2?31:16,l=t<2?8:5.8,c=t<2?7:5.8;n.save();for(let h=0;h<5;h++){let f=r-(4-h)*o;n.beginPath(),n.moveTo(f,a-c),n.lineTo(f+l,a),n.lineTo(f,a+c),n.lineTo(f-l,a),n.closePath(),h<s?(n.fillStyle=i?Ql(n,f-28,a):t>=3?"#ffe1a8":"#e2edf9",s===5&&(n.shadowColor=i?"#daa6ff":t>=3?"#ffe1a8":"#b8d4ef",n.shadowBlur=Math.max(2,3*Math.abs(n.getTransform().a))),n.fill(),n.strokeStyle=i?"#fcf5ff":"#ffffffaa",n.lineWidth=.8):(n.strokeStyle="#abbacd99",n.lineWidth=1.45),n.stroke()}n.restore()}var dm=14,Xv=5;function xm(n,e,t,i){let s=t<2,r=t===4?45:32,a=s?123:r,o=s?666:798,l=s?53:44,h=(s?479:Ye-r*2-180)-(i?dm*2+Xv:0);ua(n,l,900);let f=n.measureText(e).width,d=s&&(f>580||i&&e.includes(`
`))?zv(n,e,h,65,40,850):null,p=d?n.measureText(d.lines[0]||"").width:f,v=d?Math.max(...d.lines.map(m=>n.measureText(m).width)):f;return{x:a,y:o,size:l,width:h,wrapped:d,inkWidth:Math.min(v,h),end:a+Math.min(p,h)}}function yu(n,e,t,i,s=Ni,r=xm(n,e,t,i)){let{x:a,y:o,size:l,width:c,wrapped:h}=r;return h?Vv(n,h,a,613,c,s):pn(n,e,a,o,l,s,{weight:900,width:c}),r}function ym(n,e,t,i,s){if(t===0||!e.isFoil||s<.96)return;let r=Df(i,Wi(e.id));if(r<0)return;let a=jl(e).name,o=xm(n,a,t,!0);if(!o.inkWidth)return;let l=o.x+(1.84*r-.42)*o.inkWidth,c=o.inkWidth*.34,h=t<2?641:771.5,f=n.createLinearGradient(l-c,h-c*.24,l+c,h+c*.24);for(let[u,d]of[[0,"#66efff00"],[.22,"#66efff"],[.38,"#fff5c4"],[.52,"#c280ff"],[.76,"#ff87c7"],[1,"#ff87c700"]])f.addColorStop(u,d);yu(n,a,t,!0,f,o)}function pm(n,e,t){return(i,s,r,a,o=1)=>{i.drawImage(n,0,0,Ye,_t),ym(i,e,t,a,o)}}function nw(n,e,t,i){let s=Math.max(0,Math.min(1,(i-.86)/.11));if(!s)return;let{end:r}=xm(n,jl(e).name,t,!0),a=r+Xv+dm*.75,o=t<2?628:767,l=dm*(1+Math.sin(Math.PI*s)*.13),c=n.createLinearGradient(a-l*.72,o-l,a+l*.72,o+l);for(let[h,f]of[[0,"#96f7ff"],[.27,"#c2eeff"],[.5,"#fffaf3"],[.71,"#ffd8fb"],[.86,"#d5a2f8"],[1,"#ffe3a3"]])c.addColorStop(h,f);n.save(),n.globalAlpha*=s,ii(n,a,o,l,c),n.restore()}function mm(n,e,t,i,s=!1,r){if(s){ua(n,29,800,vu);let a=Math.min(93,n.measureText(String(e)).width);ii(n,t-a-11,i-10,6,"#f3dfff")}qv(n,e??0,r,t,i+2,29,s?Ql(n,t-76,i):Ni,s?93:100,"right")}function iw(n,e,t,i,s,r){let[a,o]=s,l=i>=.48;if(i>=.96&&e.isFoil){let c=t===4?Ye-45:Ye-24;Bi(n,c-91,95,91,16,Ql(n,c-88,104),4),pn(n,"\u2726 \u95EA / KIRA",c-45,107,12,Xn,{mono:!0,align:"center",width:80})}if(nw(n,e,t,i),i>=.96&&e.breaks>=5&&xu(n,e,t,!0),t<2)gu(n,"ATK",a,161,853,l,r?.atk),gu(n,"HP",o,479,853,l,r?.hp);else{let c=Ye-(t===4?45:32);mm(n,a,c,803,l,r?.atk),mm(n,o,c,840,l,r?.hp)}}function _m(n,e,t,i,s){let r=s?.level??e.breaks,a=s?[s.atk,s.hp]:[ea(e,"atk",i),ea(e,"hp",i)],o={...e,breaks:r};iw(n,o,t,e.isFoil?i:0,a,s?.statRoll),e.revealInk&&!(e.isFoil&&i>=.96&&r===5)&&xu(n,o,t)}function Yv(n,e,t,i,s){if(!(i<=0)){if(n.save(),Vi(n,Ye,_t,i),t===1){let r=n.createLinearGradient(0,0,Ye,_t*.76);r.addColorStop(0,"#a7c9ed99"),r.addColorStop(.32+.19*Math.sin(s*.63),"#f2ddffb0"),r.addColorStop(1,"#d4f4ff62"),n.strokeStyle=r,n.lineWidth=5,n.strokeRect(3,3,Ye-6,_t-6)}if(t===2){let r=Mr(Wi(e.id)%541+62);for(let a=0;a<11;a++){let o=Ye*(.055+.13*r()),l=a%2===0?o:Ye-o,c=121+575*r(),h=1.3+1.25*r();n.globalAlpha=.24+.29*(.5+.5*Math.sin(a*3.4+s*.95)),ii(n,l,c,h,a%3===0?"#d7cfff":"#c7f5ff")}}else if(t!==0){let r=Mr(Wi(e.id)%541+62);for(let a=0;a<(t===4?9:14);a++){let o=Ye*(.04+.92*r()),l=r(),c=1.2+2.2*r(),h=114+(l+s*(t===4?.033:.016))%1*570;t>=3&&o>182&&o<452&&h<435||(n.globalAlpha=.27+.52*(.5+.5*Math.sin(a*3.4+s)),ii(n,o,h,c,["#f9e1ff","#c6efff","#fff6ca"][a%3]))}}n.restore(),Il(n,Ye,_t,i)}}function $v(n,e,t,i){let s=Math.min(1.6,t/Ye),{height:r,hudHeight:a,strips:o,nameStrip:l}=cs(e),c=On(Math.round(Ye*s),Math.round(r*s)),h=c.getContext("2d"),f=[0,1],u=Math.round(a*c.height/r);if(n.isFoil){h.save(),h.scale(c.width/Ye,c.height/r),h.translate(0,-l.offset);let{x:v,inkWidth:m}=yu(h,jl(n).name,e,!0);f=[v,m],h.restore()}let d;function p(v,m){let g=m?[m.atk,m.hp]:[ea(n,"atk",v),ea(n,"hp",v)],w=m?.level??n.breaks,M=m?.statRoll,x=[w,...g,M&&Math.round(M.atk*16),M&&Math.round(M.hp*16),v>=.48,v>=.96,Math.round(Math.max(0,Math.min(1,(v-.86)/.11))*20)].join(":");if(d===x)return!1;d=x,h.resetTransform(),h.clearRect(0,0,c.width,u);for(let{start:P,end:S,offset:b}of o)h.save(),h.setTransform(c.width/Ye,0,0,c.height/r,0,0),h.beginPath(),h.rect(0,P-b,Ye,S-P),h.clip(),h.translate(0,-b),_m(h,n,e,v,m),h.restore();return!0}return p(i),{canvas:c,paint:p,nameSpan:f}}function _u(n,e=!1,t=e?"#667184":Ql(n,8,18)){ii(n,7,11,5.5,t),pn(n,"KIRA EDITION",17,15,12,t,{mono:!0,width:99})}function sw(n,e,t){t===0&&(n.strokeStyle="#fafafa",n.lineWidth=9,n.strokeRect(4.5,4.5,Ye-9,_t-9),B1(n)),e.revealInk||xu(n,e,t)}function rw(n,e,t,i,s,r){let a=fn(e),o=Wi(e.id||e.name),l=K3[a],c=Number(e.seriesId)||1,h=s||e.revealInk,f=!!(t&&!t.transparent);if(O1(n,e,a,r),t?Yf(n,t,a):a===0&&Wv(n,172,234,1.1,"#667079"),a===1&&f&&H1(n),e.artStatus==="pending"){n.save(),a===1&&ia(n),dn(n,e.previewUrl?"#08323d40":"#071b28bb",0,0,Ye,608);for(let m=110;m<572;m+=11)dn(n,"rgba(19,236,246,.15)",0,m,Ye,1);let p=Math.round(Math.max(0,Math.min(1,Number(e.artProgress)||0))*100),v=442-p*2.8;dn(n,"#11e8ff65",0,v-10,Ye,10),dn(n,"#b5ffff",0,v,Ye,2),Bi(n,30,454,250,59,Xn),Jl(n,56,466,96,22,o,hm),pn(n,p+"%",253,489,27,j3,{mono:!0,align:"right"}),pn(n,"\u663E\u5F71\u4E2D",59,506,12,Ni),n.restore()}a===1?(z1(n),qp(n,a),Nv(n,e,h,a),V1(n,f)):$n(n,[0,0,311,0,286,66,0,66],Ni),Jl(n,a===1?25:20,a===1?25:14,75,33,o,Xn),pn(n,"SERIES 0"+c,a===1?111:106,a===1?33:27,13,vm,{mono:!0}),pn(n,e.number||"\u2014",a===1?110:105,a===1?58:52,24,Xn,{mono:!0,width:154}),a===0&&($n(n,[493,0,640,0,640,99,461,99],Xn),Bi(n,493,11,132,62,"#e7e7e7",17),pn(n,"N",558,59,46,Xn,{align:"center",weight:900}),qp(n,a),$n(n,[0,592,166,592,209,563,537,563,564,539,640,539,640,545,568,545,540,569,212,569,169,598,0,598],l));let{prefix:u,name:d}=jl(e);if(Bi(n,24,607,88,65,"#2a303a",11),i?tw(n,i,27,594,82,82):pn(n,Ds[e.classId]||"\u7279\u6B8A",69,646,25,Ni,{align:"center"}),u){ua(n,17,800);let p=Math.min(190,Math.max(69,n.measureText(u).width+22));Bi(n,126,587,p,25,l,6),pn(n,u,137,605,16,Xn,{width:p-21})}yu(n,d,a,e.isFoil),dn(n,"#424a56",31,683,577,2),a===1?$n(n,[31,683,75,683,72,687,31,687],l):dn(n,hm,31,683,43,3),pn(n,"SKILL",33,716,15,cm,{mono:!0}),pn(n,e.skillName||"\u2014",106,719,29,Ni,{width:489,weight:850}),Hv(n,e.skillEffect,32,735,576,55,22,"#e0e5ec"),a===1?Xf(n,fm(n,0,_t,Ye,-_t)):Nv(n,e,h,a),sw(n,e,a)}function aw(n,e,t){let i=fa[e-1];ew(n,93+e,i),dn(n,fm(n,-94,-70,940,990),0,0,Ye,_t),$n(n,[0,47,543,47,380,739,0,837],Xn),t?um(n,t,9,89,622,720,0):Wv(n,94,281,1.68,fm(n,0,0,311,182)),$n(n,[0,681,179,681,211,652,640,652,640,864,0,864],Xn),Bi(n,24,687,132,25,i,7),pn(n,"SERIES 0"+e,39,706,18,Xn,{mono:!0}),pn(n,Z3[e-1],26,771,59,Ni,{width:529,weight:900}),pn(n,"05 CARDS",33,810,21,cm,{mono:!0}),Jl(n,425,786,179,28,e*79,cm),dn(n,Lv,0,0,Ye,91),n.strokeStyle="#391498",n.lineWidth=5,n.strokeRect(2.5,2.5,Ye-5,86),dn(n,Xn,0,86,Ye,5),Q3(n,14,18,83,36,Xn,15),pn(n,"\u6495\u5F00",117,53,30,Xn),pn(n,"TEAR   >>>",602,52,24,Xn,{mono:!0,align:"right"});for(let s=0;s<Zl;s++)dn(n,Xn,(s+.5)*Ye/Zl-4.5,72,9,4);dn(n,"#acb4bf",0,827,Ye,69);for(let s=2;s<Ye;s+=7)dn(n,s%2?"#7d8794":"#d4dce5",s,832,2,61)}var gm=class{constructor(){this.images=new Map}get(e){if(!e)return Promise.resolve(null);if(this.images.has(e))return this.images.get(e);let t=new Image;t.crossOrigin="anonymous",t.decoding="async";let i=new Promise(s=>{let r=()=>{this.images.get(e)===i&&this.images.delete(e),s(null)};t.onload=()=>t.decode().then(()=>s(t),r),t.onerror=r});return t.src=e,this.images.set(e,i),this.images.size>48&&this.images.delete(this.images.keys().next().value),i}dispose(){this.images.clear()}};function ow(n,e){let t=1.2432432432432432;n.save(),n.translate(e-45*t,27),n.scale(t,t),n.transform(1,0,-Math.tan(Math.PI/18),1,0,0);let i=n.createLinearGradient(-3.1,6.6,48.1,30.4);i.addColorStop(0,"#8cf2e7"),i.addColorStop(.5,"#e7b7ff"),i.addColorStop(1,"#f0ff79"),dn(n,i,0,0,45,37);let s=new Path2D("M11.1 11.5H13.6V21.2Q13.6 24.1 16.1 24.1Q18.6 24.1 18.6 21.2V11.5H21.1V21.4Q21.1 26.7 16.1 26.7Q11.1 26.7 11.1 21.4Z M24.1 11.5H29.5Q34.6 11.5 34.6 16.1Q34.6 19 31.7 20.2L34.8 26.4H32.0L29 20.8H26.6V26.4H24.1Z M26.6 13.8V18.3H29.4Q32 18.3 32 16.1Q32 13.8 29.4 13.8Z");for(let[r,a]of[[-.68,"#397bd2"],[.68,"#c96643"],[0,"#161a1e"]])n.save(),n.translate(r,0),n.fillStyle=a,n.fill(s,"evenodd"),n.restore();n.restore()}var go;function lw(){if(go)return go;go=On(Ye,Math.ceil(_t*.22));let n=go.getContext("2d"),e=go.height,t=n.createLinearGradient(0,0,0,e);for(let[s,r]of[[0,0],[.32,.48],[.86,.88],[.91,.84],[.99,0]])t.addColorStop(s,`rgba(10,12,15,${r})`);n.fillStyle=t,n.fillRect(0,0,Ye,e);let i=n.createLinearGradient(0,0,Ye,0);for(let[s,r]of[[.018,0],[.061,1],[.939,1],[.982,0]])i.addColorStop(s,`rgba(0,0,0,${r})`);return n.globalCompositeOperation="destination-in",n.fillStyle=i,n.fillRect(0,0,Ye,e),go}function cw(n,e){let t=e-84,i=n.createLinearGradient(t,23,t+69,78);for(let[s,r]of[[0,"#e8f3fa"],[.37,"#a4b9c9"],[.56,"#879bab"],[.81,"#c1d9e6"],[1,"#b1f1ed"]])i.addColorStop(s,r);Bi(n,t,27,88,46,i,13),n.strokeStyle="#bdf9f2",n.lineWidth=1.5,n.stroke(),n.save(),n.clip(),n.strokeStyle="#e8f3fa48",n.lineWidth=.8,n.beginPath();for(let s=25;s<75;s+=2.6)n.moveTo(t,s),n.lineTo(t+88,s-3);n.stroke(),dn(n,aa,t,71,88,1.6),n.restore(),pn(n,"SR",e-38,61,30,"#edf9ff",{align:"center",weight:900,mono:!0}),pn(n,"SR",e-38,60,30,"#121b22",{align:"center",weight:900,mono:!0})}function hw(n,e,t){let i=n.createLinearGradient(0,726,0,876);i.addColorStop(0,"#313d4d8a"),i.addColorStop(1,"#171f2bb9"),$n(n,[34,726,616,726,616,866,606,876,24,876,24,736],i),n.lineWidth=1,n.strokeStyle="#9fb2c43e",n.stroke(),dn(n,"#a3b8c7a6",e+4,727,t-e-7,1),dn(n,aa,e+4,726,50,2);for(let s=t-3;s>t-33;s-=6)dn(n,"#c0d7e799",s,729,1,4);for(let s of[803,840])Bi(n,t-152,s-15,42,20,"#17202ad9",4),n.strokeStyle="#89a1b25e",n.lineWidth=1,n.stroke()}function Bv(n,e,t){let i=t===4?45:32,s=Ye-i,r="#e5ff00",a=Wi(e.id||e.name);if(t===4)n.drawImage(lw(),0,_t*.78,Ye,_t*.22);else{let c=n.createLinearGradient(0,_t*.78,0,_t);c.addColorStop(0,"rgba(10,12,15,0)"),c.addColorStop(.32,t===2?"#151d2852":"rgba(10,12,15,.48)"),c.addColorStop(1,t===2?"#101823bf":"rgba(10,12,15,.88)"),dn(n,c,0,_t*.78,Ye,_t*.22)}Bi(n,i-5,29,154,37,t===2?"#17202ad9":"#0a0c10b8",8),t===2&&(n.lineWidth=1.15,n.strokeStyle="#9fb2c4b8",n.stroke(),n.strokeStyle=aa,n.beginPath(),n.moveTo(i-3,53),n.lineTo(i+3,29),n.lineTo(i+39,29),n.stroke()),Jl(n,i+8,41,36,12,a,"#e9edf2"),pn(n,e.number||"\u2014",i+53,55,17,Ni,{mono:!0,width:85}),t===4?ow(n,s+4):t===3?pn(n,"SSR",s-38,60,30,"#23152b",{align:"center",weight:900,mono:!0}):cw(n,s),e.revealInk||xu(n,e,t),t===2?hw(n,i,s):t===3&&Bi(n,i-11,724,s-i+22,140,"#bcd7d916",12),n.save(),n.shadowColor="#040509",n.shadowBlur=5;let{prefix:o,name:l}=jl(e);pn(n,[o,Ds[e.classId]].filter(Boolean).join("  /  "),i,751,16,r,{width:295}),yu(n,l,t,e.isFoil),pn(n,e.skillName||"",i,831,23,Ni,{width:s-i-176}),Hv(n,e.skillEffect||"",i,843,s-i-174,31,16,"#ebeff4",600);for(let[c,[h,f]]of[["ATK",e.atk],["HP",e.hp]].entries()){let u=803+c*37;pn(n,h,s-145,u,15,r,{mono:!0}),!e.isFoil&&!e.revealInk&&mm(n,f,s,u)}e.artStatus==="pending"&&pn(n,"\u663E\u5F71 "+Math.round(100*(e.artProgress||0))+"%",i,93,17,Ni,{mono:!0}),n.restore()}function fw(n,e){dn(n,"#0e141c",0,0,Ye,_t);let t=n.createRadialGradient(402,302,9,402,302,640);t.addColorStop(0,e+"a3"),t.addColorStop(1,e+"03"),dn(n,t,0,0,Ye,_t),n.lineWidth=1,n.strokeStyle="#dff4fc2e",n.beginPath();for(let i=-680;i<=Ye;i+=49)n.moveTo(i,0),n.lineTo(i+670,_t);for(let i=55;i<_t;i+=55)n.moveTo(0,i),n.lineTo(Ye,i);n.stroke(),$n(n,[0,107,130,0,308,0,0,374],e+"42"),$n(n,[0,513,483,0,506,0,0,560],"#caf9fa26"),Gv(n,6,248,145,410,"#e5f6ff51",11)}function mu(n){let e=n.getContext("2d");return e.imageSmoothingQuality="high",e.setTransform(n.width/Ye,0,0,n.height/_t,0,0),e}function uw(n,e,t,i,s,r){let a=fn(e),o=Math.max(1,Math.min(4,Number(e.seriesId)||1)),l=(G=t)=>On(G,Math.ceil(G*_t/Ye)),c=i==="layers",h=i==="inspect-front",f="./assets/series-"+o+".webp",u=e.artUrl||"",d=!e.artLayout&&(e.artStatus==="ready"||u.includes("/game-media/")),p=e.artLayout==="scene"||d||a===3&&e.previewUrl&&e.artLayout!=="layered",v=a===2||!p,m=u===f?"":u,g=v?e.sceneSubjectUrl||e.cutoutUrl||(!e.artLayout||a===2?m:""):"",w=a===2?"":e.previewUrl||(e.artLayout||p?u:f),M=a===2?"#657785":J3[o-1],x=Math.min(t,2048),P=a===4?Math.min(Math.max(2048,t),Math.ceil(x*(1+2*.216)/(1+2*.06))):x,S=r?{...r.images,featureCenter:r.meta.featureCenter}:c||h||a>=3?{hud:l(),subject:g?l(P):On(1,1),subjectFoil:a===4?g?l(Math.min(640,x)):On(1,1):null,ssrGuide:a===3?lv():null,scene:a>2||h?l(x):null,accentColor:M}:null,b=r||c?S.hud:l();S&&!r&&Bv(mu(S.hud),e,a);let T=!0,y=null,_=null,A=null,L=null,D=null,N=null,B={x:.5,y:.25},V=Wi(e.id);function Q(G){a===4&&_&&!_.transparent?um(G,_.image,0,0,Ye,_t,.12):a===2?av(G,Ye,_t,M,V):y?um(G,y,0,0,Ye,_t,.12):fw(G,M),a===3&&_&&!_.transparent&&zp(G,_,35,30,Ye-70,_t*1.02)}function H(G){if(!_||a===3&&!_.transparent)return;if(a===4){if(_.transparent){let de=.06,pe=_t*.03;R1(G,_,-Ye*de,pe,Ye*(1+2*de),_t*(1+de)-pe)}return}let le=_.transparent?0:35;zp(G,_,le,30,Ye-2*le,_t*1.02,a===2?tv:void 0)}function te(G,le=0,de=0,pe=0,Ie=1,st){if(a===4){let xt=(1-ca)/(2*Ks);le=Math.max(-xt,Math.min(xt,le)),de=Math.max(-xt,Math.min(xt,de))}if(G.save(),G.beginPath(),G.rect(0,0,Ye,_t),G.clip(),S?.scene)if(a===4){let xt=1/ca;G.drawImage(S.scene,Ye*((1-xt)/2-le*Ks*xt),_t*((1-xt)/2-de*Ks*xt),Ye*xt,_t*xt)}else if(a===3&&_?.transparent){let xt=Math.min(.04,Math.max(-.04,le*.04)),Me=Math.min(.04,Math.max(-.04,de*.04));G.drawImage(S.scene,Ye*xt,_t*Me,Ye,_t)}else{let xt=a===2?7:0;G.drawImage(S.scene,-xt*(1+le),-xt*(1+de),Ye+2*xt,_t+2*xt)}else Q(G);if(a===2?(nm(G,Ye,_t,M,V,le,de),e.isFoil&&Ie>0&&(G.save(),Vi(G,Ye,_t,Ie),nm(G,Ye,_t,M,V,le,de,!0),G.restore()),ov(G,Ye,_t,le,de,pe,e.isFoil,Ie)):a===4?(Tv(G,le,de,pe,_?.transparent,S.featureCenter),Iv(G,le,de,pe)):(dv(G,pe,le,de,B),fv(G,le,de,pe)),G.save(),a===2&&_?.transparent){let xt=G.getTransform().a;G.shadowColor="#080e19a6",G.shadowOffsetX=-(6+5*le)*xt,G.shadowOffsetY=-(4-5*de)*xt,G.shadowBlur=11*xt}_&&(a===4?(G.translate(Ye*(Yl*le-.216),_t*(Yl*de-.216)),G.scale(1+2*.216,1+2*.216),G.save(),G.shadowColor="rgba(41,43,66,.24)",G.shadowBlur=S.subject.width*.009,G.shadowOffsetX=(.007-le*.024)*G.canvas.width,G.shadowOffsetY=(.009-de*.024)*G.canvas.height,G.drawImage(S.subject,0,0,Ye,_t),G.restore(),A&&Ev(G,A,le,de,pe)):a===3&&_.transparent?(G.shadowColor="#ddbb7f",G.shadowBlur=2,G.drawImage(S.subject,-Ye*le*.02,-_t*de*.02,Ye,_t)):S?G.drawImage(S.subject,0,0,Ye,_t):H(G)),G.restore(),a===3&&uv(G,pe,le),S?G.drawImage(S.hud,0,0,Ye,_t):Bv(G,e,a),e.isFoil&&Yv(G,e,a,Ie,pe),(e.isFoil||e.revealInk)&&_m(G,e,a,Ie,st),ym(G,e,a,pe,Ie),a===3&&m1(G,le,de,pe),G.restore()}function oe(){if(S){if(S.accentColor=M,S.hasSubject=!!_?.transparent,S.scene&&Q(mu(S.scene)),_){let G=mu(S.subject);if(G.clearRect(0,0,Ye,_t),G.save(),a===4){let le=1/(1+2*.216);G.scale(le,le),G.translate(Ye*.216,_t*.216)}H(G),a===4&&_.transparent&&L!==_&&(A=Av(S.subject,S.subjectFoil,!c),S.featureCenter=A.face,L=_),G.restore()}if(a===4&&!S.hasSubject&&(!g||_)&&(_||y)&&D!==(_||y)&&(S.featureCenter=sm(S.scene),D=_||y),a===3){let G=_||y,le=_?.transparent?null:y;G&&(G!==D||le!==N)&&(B=cv(S.ssrGuide,_?.transparent?S.subject:S.scene,!!_?.transparent),D=G,N=le)}}c||te(mu(b))}if(r){if(_=r.meta.hasFigure?{transparent:r.meta.transparent}:null,B=r.meta.faceCenter,S.mask){let G=On(S.mask.width,S.mask.height);A={...S,face:S.featureCenter,reflection:G,ctx:G.getContext("2d")}}return{canvas:b,drawPaper:te,dispose(){}}}let _e=[];oe(),g&&_e.push(n.get(g).then(async G=>{if(!T)return;let le=Bl(G,g===e.fallbackPortrait);if(!le&&a===2&&m&&m!==g&&(le=Bl(await n.get(m),m===e.fallbackPortrait)),a>=3&&!le?.transparent&&e.cutoutUrl&&e.cutoutUrl!==g){let de=Bl(await n.get(e.cutoutUrl),e.cutoutUrl===e.fallbackPortrait);de?.transparent&&(le=de)}if(!(!T||!le))return _=le,M=(a===2?_.discAccent:_.accent)||M,oe(),s(),!!G})),a>2&&_e.push(n.get(w||f).then(async G=>{let le=!!G;if(!G&&T&&e.previewUrl&&u&&(G=await n.get(u)),!G&&T&&w!==f&&(G=await n.get(f)),!(!T||!G))return y=G,oe(),s(),le}));let ze=h||a>=3&&!c?te:i==="front"&&e.isFoil?pm(b,e,a):null,Re=()=>Promise.all(_e);async function ee(){if(!(await Re()).every(Boolean)||!T)return null;if(a<3)return{images:{face:b}};let G={scene:S.scene,hud:S.hud};return _&&(G.subject=S.subject),A&&Object.assign(G,{mask:A.mask,silhouette:A.silhouette,starMask:A.starMask}),{images:G,meta:{hasFigure:!!_,transparent:!!_?.transparent,faceCenter:B,featureCenter:S.featureCenter}}}return{canvas:b,layers:S,drawPaper:ze,ready:Re,snapshot:ee,dispose(){T=!1}}}function Kv(){let n=new gm,e,t=new Map,i=new Map;return{anisotropy:1,detailWidth:1024,tableWidth:512,backMask(s){return t.has(s)||t.set(s,K1(s)),t.get(s)},sheet(s,r={},a=1024,o=()=>{},l){let c=["front","layers","inspect-front","webgl-front"].includes(s),h=Math.max(128,Math.round(a));if(l?.images.face){let te=l.images.face,oe=On(te.width,te.height);return oe.getContext("2d").drawImage(te,0,0),{canvas:oe,drawPaper:pm(oe,r,fn(r)),dispose(){}}}if(c&&!r.mystery&&fn(r)>=2)return uw(n,r,h,s,o,l);let f=fn(r),u=!!(c&&!r.mystery&&r.isFoil),d=s==="inspect-front",p=f===0&&u,v=s==="webgl-front"&&(f===1||p)&&!r.mystery,m=u&&(d||s==="webgl-front");if(c&&(s=r.mystery?"hidden":"front"),s==="back"||s==="hidden"){let te=s==="hidden"||r.mystery?0:fn(r),oe=i.get(te);if(!oe||oe.width<h){oe=On(h,Math.ceil(h*_t/Ye));let _e=oe.getContext("2d",{alpha:!1});_e.scale(oe.width/Ye,oe.height/_t),$1(_e,te),i.set(te,oe)}return{canvas:oe,dispose(){}}}let g=On(h,Math.ceil(h*_t/Ye)),w=g.getContext("2d",{alpha:!1}),M=Math.min(h,1024),x=()=>On(M,Math.round(M*_t/Ye)),P=v||p?x():null,S=null,b=null,T=!0,y=null,_=null,A=null,L=Math.max(1,Math.min(4,Number(r.seriesId)||1));function D(te,oe,_e,ze,Re=0,ee=0){if(p&&_e>0){let G=Math.round((Re*.93-ee*.46)*640);if(b!==G){S??=x();let le=S.getContext("2d");le.setTransform(S.width/Ye,0,0,S.height/_t,0,0),le.clearRect(0,0,Ye,_t),Kf(le,Re,ee),le.globalCompositeOperation="destination-in",le.drawImage(P,0,0,Ye,_t),le.globalCompositeOperation="source-over",b=G}te.save(),Vi(te,Ye,_t,_e),te.drawImage(S,0,0,Ye,_t),te.restore()}u&&Yv(te,r,f,_e,oe),_m(te,r,f,_e,ze)}let N=()=>{T&&(w.setTransform(g.width/Ye,0,0,g.height/_t,0,0),s==="pack"?aw(w,L,y):(f===0&&(e??=Wf(w)),rw(w,r,_,A,u,e),P&&(p?G1(P,_,r.artStatus==="pending"):Yp(P,_,r.artStatus==="pending",d),b=null),u&&!m&&D(w,0,1)))};N();let B=[];if(s==="pack"||s==="front"){let te="./assets/series-"+L+".webp",oe=r.artUrl!==te?r.artUrl:"",_e=s==="pack"?"./assets/street/series-"+L+".png":r.cutoutUrl||oe,ze=()=>{T&&(N(),o())};B.push(n.get(_e).then(async Re=>{let ee=!_e||!!Re,G=!Re&&T&&s==="front"&&oe?oe:_e;return G!==_e&&(Re=await n.get(G)),T&&Re&&(s==="pack"?y=Re:_=Bl(Re,G===r.fallbackPortrait),ze()),ee})),s==="front"&&Ds[r.classId]&&B.push(n.get("./assets/street/"+r.classId+".png").then(Re=>(T&&Re&&(A=Re,ze()),!!Re)))}let V=d&&(f===1||u||r.revealInk)?(te,oe,_e,ze,Re=1,ee)=>{if(te.drawImage(g,0,0,Ye,_t),f===1){P||(P=x(),S=x(),Yp(P,_,r.artStatus==="pending",!0));let G=Math.round(-oe*474+_e*245);G!==b&&(W1(P,S,G,!!(_&&!_.transparent)),b=G),te.drawImage(S,0,0,Ye,_t)}(u||r.revealInk)&&D(te,ze,Re,ee,oe,_e),ym(te,r,f,ze,Re)}:u&&!m?pm(g,r,f):null,Q=()=>Promise.all(B);async function H(){return(await Q()).every(Boolean)&&T?{images:{face:g}}:null}return{canvas:g,spotPlate:v?P:null,drawPaper:V,ready:Q,snapshot:H,dispose(){T=!1,P=S=null}}},dispose(){i.clear(),t.clear(),n.dispose(),e=null}}}var dw=12963029,Mn=(n=0,e=0,t=0)=>new O(n,e,t),Ut=Qa.clamp,zn=Qa.lerp,_i=n=>n*n*(3-2*n),Mi=Math.PI*2;function Zv(n,e,t){let i=new Ss,s=-n/2,r=-e/2;return i.moveTo(s+t,r),i.lineTo(s+n-t,r),i.quadraticCurveTo(s+n,r,s+n,r+t),i.lineTo(s+n,r+e-t),i.quadraticCurveTo(s+n,r+e,s+n-t,r+e),i.lineTo(s+t,r+e),i.quadraticCurveTo(s,r+e,s,r+e-t),i.lineTo(s,r+t),i.quadraticCurveTo(s,r,s+t,r),i}function Jv(){let n=On(256,256),e=n.getContext("2d"),t=Mr(1654);e.fillStyle="#929292",e.fillRect(0,0,256,256);for(let s=0;s<256;s++){let r=Math.floor(95+t()*90);e.fillStyle="rgb("+[r,r,r].join(",")+")",e.fillRect(0,s,256,1);for(let a=0;a<4;a++)e.fillStyle="rgba(255,255,255,.13)",e.fillRect(t()*256,s,4+t()*28,1)}let i=new Ei(n);return i.wrapS=i.wrapT=or,i.repeat.set(2,2),i}function jv(n,e){n.traverse(t=>{for(let i of[].concat(t.material||[]))for(let s of[...Object.values(i),...Object.values(i.uniforms||{}).map(r=>r.value)])s?.userData?.sharedCardBack||s?.isTexture&&!s.isRenderTargetTexture&&s.anisotropy!==e&&(s.anisotropy=e,s.needsUpdate=!0)})}function vo(n=dw,e=.28){return new ci({color:n,metalness:.78,roughness:e})}function En(n,e,t,i=0,s=0,r=0){let a=new Jt(e,t);return a.position.set(i,s,r),n.add(a),a}function Mm(n,e,t,i,s,r,a=0,o=0,l=0,c=.025,{curveSegments:h=7,bevelSegments:f=3}={}){let u=new Ws(Zv(e,t,s),{depth:i,bevelEnabled:c>0,bevelSegments:f,steps:1,bevelSize:c,bevelThickness:c,curveSegments:h});u.translate(0,0,-i*.5);let d=En(n,u,r,a,o,l);return d.castShadow=!0,d.receiveShadow=!0,d}function br(n,e,t,i=1){let s=[];for(let l of e)for(let c=1;c<l.length;c++)s.push(...l[c-1],...l[c]);let r=new en;r.setAttribute("position",new Lt(s,3));let a=new lr({color:t,transparent:i<1,opacity:i,depthWrite:!1}),o=new Jo(r,a);return n.add(o),o}function bm(n,e,t,i,s=0,r=0){return Zv(n,e,t).getPoints(10).map(a=>[a.x+s,a.y+r,i])}function xo(n){let e=new Set,t=new Set,i=new Set;n.traverse(s=>{if(s.geometry&&e.add(s.geometry),s.material)for(let r of[].concat(s.material))t.add(r);s.userData.cancelPrint?.(),s.userData.disposeTarget?.(),s.isInstancedMesh&&s.dispose()});for(let s of t)if(!s.userData.sharedCardBack){for(let r of Object.values(s))r?.isTexture&&i.add(r);for(let r of Object.values(s.uniforms||{}))r?.value?.isTexture&&i.add(r.value);s.dispose()}for(let s of e)s.dispose();for(let s of i)s.userData.sharedCardBack||s.dispose();n.clear()}function Qv(n){let e=new Or;e.background=new mt(5923436);let t=[[-5,2,4,5,8,1,16777215,3.8],[4,2,3,1.4,7,1,14086143,3.7],[2,-4,4,7,.7,.7,13953018,1.7],[-2,6,-2,6,2,3,15069183,1.9],[0,0,-5,8,8,1,4607576,.8]];for(let[r,a,o,l,c,h,f,u]of t)En(e,new bs(l,c,h),new on({color:new mt(f).multiplyScalar(u)}),r,a,o);let i=new io(n),s=i.fromScene(e,.025,.1,35);return i.dispose(),xo(e),s}function ex(n,e,t){let o=t-.012,l=[[n/2-t,e/2-t],[-n/2+t,e/2-t],[-n/2+t,-e/2+t],[n/2-t,-e/2+t]],c=[];l.forEach(([M,x],P)=>{for(let S=0;S<=24;S++){let b=(P+S/24)*Math.PI/2;c.push([M,x,Math.cos(b),Math.sin(b)])}});let h=[0,0,.02],f=[.5,.5],u=[];for(let[M,[x,P,S,b]]of c.entries()){let T=x+o*S,y=P+o*b;h.push(T,y,.02),f.push(.5+T/(n-2*.012),.5+y/(e-2*.012)),u.push(0,M+1,(M+1)%c.length+1)}let d=new en;d.setAttribute("position",new Lt(h,3)),d.setAttribute("uv",new Lt(f,2)),d.setIndex(u),d.computeVertexNormals();let p=[],v=[],m=[];function g(M,x){let P=x/8*Math.PI/2,S=x===8?0:Math.cos(P),b=Math.sin(P),T=o+.012*S,y=M*(.02-.012*(1-b)),_=p.length/3;for(let[A,[L,D,N,B]]of c.entries()){if(p.push(L+T*N,D+T*B,y),v.push(S*N,S*B,b*M),_===0)continue;let V=_-c.length+A,Q=_-c.length+(A+1)%c.length;m.push(V,Q,V+c.length,Q,Q+c.length,V+c.length)}}for(let M=8;M>=0;M--)g(-1,M);for(let M=0;M<=8;M++)g(1,M);let w=new en;return w.setAttribute("position",new Lt(p,3)),w.setAttribute("normal",new Lt(v,3)),w.setIndex(m),{face:d,rim:w}}var tx=`
${Bf}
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
  float frameTime=uTime*${mr};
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
`;var nx=`
${p1}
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
`;var ix=`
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
  breathTime *= ${mr};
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
`,sx=`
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
uniform float coating;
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
`,rx=sx+oo+r1+`
uniform sampler2D face;
uniform sampler2D spotPlate;
#if CARD_RANK == 0
${$f}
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
    vec3 silver=kiraSpectrum(rake*.9+uv.x*.8);
    vec3 particles=kiraDust(uv,vec2(16.,22.),uTilt,uTime,.982,0.);
    float guard=1.-smoothstep(.20,.86,dot(color,vec3(.213,.715,.072)));
  #if CARD_RANK == 0
    color=archiveFoil(color,uv,uTilt,coat*texture2D(spotPlate,uv).a,1.);
  #else
    float pearl=exp(-abs(rake+.032)*23.);
    float corner=smoothstep(.31,.49,abs(uv.x-.5))*smoothstep(.24,.48,abs(uv.y-.5));
    float relief=clamp(length(vec2(dFdx(color.r),dFdy(color.r)))/max(fwidth(uv.y)*120.,.028),0.,1.);
    float stockGuard = 1. - .42 * brushedMask;
    color=kiraScreen(color,coat*stockGuard*(silver*pearl*(.12*relief+.34*corner+.19*border)+particles*(.13+.35*corner)));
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
`,ax=sx+oo+s1+`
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
${nv}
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
             * (.31 + .46 * length(uTilt)) * (1.0 + coating * .08);
  float rake = dot(p - .5,vec2(.82,.57)) - dot(uTilt,vec2(.92,-.48));
  float softbox = (rake - .24) / .14;
  float face = 1. - smoothstep(.60,1.26,length((p - vec2(.50,.72)) / vec2(.27,.31)));
  actor.rgb += (1. - actor.rgb) * srIce() * exp(-softbox * softbox) * (.034 - .025 * face);
  return mix(metal, actor.rgb, actor.a);
}
#endif

#if CARD_RANK == 3
${nx}
#elif CARD_RANK == 4
${tx}
#endif

#if CARD_RANK == 4
vec2 subjectUV() {
  // Every pass samples the same moving silhouette, including shadow and outer glints.
  vec2 shift=clamp(subjectProjection*${3.6.toFixed(1)}+uTilt*${Yl},-${.216},${.216});
  return (trimUV+shift+${.216})/(1.+2.*${.216});
}
vec4 urLayer(vec2 p) {
#if UR_LAYER == 0
  // Limit travel, not the sampled UV: an edge-on view never repeats the outer texel row.
  const float crop=${ca}, bleed=(1.-crop)*.5;
  vec2 travel=clamp((p-trimUV)*crop-uTilt*${Ks},-bleed,bleed);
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
    vec3 dust = kiraDust(p,vec2(20.,28.),uTilt,uTime,.966,0.);
    color = kiraScreen(color,dust * coat * sides * inset * window * .67);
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
`;function wm(n){return"vec3("+n.slice(1).match(/../g).map(t=>{let i=parseInt(t,16)/255;return(i<=.04045?i/12.92:((i+.055)/1.055)**2.4).toFixed(6)}).join(",")+")"}var ox=`
uniform sampler2D machiningMap;
#if BACK_LEVEL == 3
const vec3 champagneValley=${wm(tn.valley)};
const vec3 champagneFace=${wm(tn.face)};
const vec3 champagnePeak=${wm(tn.peak)};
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
  float run=(corner.x+corner.y-${gr.start.toFixed(1)})/${gr.span.toFixed(1)};
#if BACK_LEVEL == 2
  float flowPhase=run-uTime*${gr.silverRate}-quadrant*${gr.stagger};
#else
  float flowPhase=1.-run-uTime*${gr.goldRate}-quadrant*${gr.stagger};
#endif
  float head=studioStrip(flowPhase,.036), tail=studioStrip(flowPhase+.044,.062);
  metal+=rail*(flash*.82*head+face*.28*tail)*(.55+.45*float(BACK_DETAIL));
  return mix(original,metal,tool.a);
}
`;var lx=`
${Bf}
float perimeterGlint(vec2 centered, float t) {
  float turns = atan(centered.y,centered.x+.000001)/6.2831853;
  return pow(abs(cos(6.2831853*(turns-t*.135))),19.);
}
`,mw=`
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
`,gw=`
uniform sampler2D baseMap, backMaskMap;
uniform sampler2D kiraBackPrint;
uniform float uFoilCue;
uniform float uTime, uRarityLevel;
varying vec2 printUV, uTilt;
${oo}
#if BACK_LEVEL == 0
${$f}
#endif
const float TAU = 6.28318530718;
#if BACK_LEVEL == 4
${lx}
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
${A1}
#endif
#if BACK_LEVEL == 2 || BACK_LEVEL == 3
${ox}
#endif
#if BACK_LEVEL == 4
${v1}
${x1}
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
`;function Tm(n,e){let t=new Ga(n.data,n.width,n.height,xi);return t.flipY=!0,t.minFilter=zi,t.magFilter=oi,t.generateMipmaps=!0,t.anisotropy=e,t.needsUpdate=!0,t}function cx(n,e,t,i,s,r,a){return new Gt({name:"CardBackHoloShader",defines:{BACK_LEVEL:i,BACK_DETAIL:Number(r)},uniforms:{baseMap:n,backMaskMap:{value:e},kiraBackPrint:{value:t},...a&&{machiningMap:{value:a}},uRarityLevel:{value:i},uTime:s,uIsFoil:{value:0},uFoilSweep:{value:1},uFoilCue:{value:0}},vertexShader:mw,fragmentShader:gw,toneMapped:!1})}function hx(n,e,t,i,s){n.onBeforeCompile=r=>{r.uniforms.uBackTime=e.uTime,r.uniforms.uIsFoil=e.uIsFoil,r.uniforms.uFoilSweep=e.uFoilSweep,r.uniforms.uBackSize={value:new De(i,s)},r.vertexShader=`varying vec2 vBackCoord; varying vec3 vBackView; uniform vec2 uBackSize;
`+r.vertexShader,r.vertexShader=r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vBackCoord=vec2(-position.x,position.y)/uBackSize;
      vec3 e=normalize(-modelViewMatrix[3].xyz);
      vBackView=vec3(-dot(e,normalize(modelViewMatrix[0].xyz)),dot(e,normalize(modelViewMatrix[1].xyz)),-dot(e,normalize(modelViewMatrix[2].xyz)));`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
      varying vec2 vBackCoord; varying vec3 vBackView; uniform float uBackTime;
      #define KIRA_CLOCK uBackTime
      #define KIRA_UR ${+(t===4)}
      ${oo}
      ${t===4?lx:""}`),r.fragmentShader=r.fragmentShader.replace("#include <metalnessmap_fragment>",`
      #include <metalnessmap_fragment>
      float rimSlash;
      float rimCoat=kiraSweepMask(vec2(-vBackCoord.x,vBackCoord.y)+.5,rimSlash);
      roughnessFactor=mix(roughnessFactor,.18,rimCoat);
      metalnessFactor=mix(metalnessFactor,.94,rimCoat);
    `),r.fragmentShader=r.fragmentShader.replace("#include <opaque_fragment>",`
      float back=smoothstep(-.04,.30,vBackView.z);
      float studio=dot(outgoingLight,vec3(.2126,.7152,.0722));
      #if KIRA_UR == 1
      float edgeTime=uBackTime*mix(${mr},1.,back);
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
           outgoingLight=mix(outgoingLight,backSteel,backLip*(1.-rimCoat));
           // A long bevel can reflect the studio light along its entire length at grazing angles.
           // Keep that reflection on the metal, below the stage bloom threshold.
           outgoingLight/=max(1.,max3(outgoingLight));`}`:""}
      #include <opaque_fragment>`)},n.customProgramCacheKey=()=>"card-kira-bevel-"+t}function Rs(n,e,t=!1){let i=new Ei(n);return i.colorSpace=t?os:Rn,i.premultiplyAlpha=t,i.anisotropy=e.anisotropy||1,i.minFilter=zi,i.magFilter=oi,i}function Cm(n,e){let t=n.userData.cancelPrint;n.userData.cancelPrint=()=>{t?.(),e.dispose()}}function vw(n,e,t,i,s=1024){let r,a=e.sheet(t,i,s,()=>{r&&(r.needsUpdate=!0)});return Cm(n,a),r=Rs(a.canvas,e),r}function gx(n,e){let t=new Map,i={value:0},s=On(232,44),r=s.getContext("2d");r.scale(2,2),_u(r);let a=Rs(s,n,!0);return{time:i,material(o,l,c){let h=o.mystery?0:fn(o),{canvas:f}=n.sheet("back",o,h>=3?l:Math.min(l,2048)),u=t.get(h);if(u?.baseMap.value.image!==f){let v=Rs(f,n);if(h>=3&&(v.anisotropy=e),v.userData.sharedCardBack=!0,u)u.baseMap.value.dispose(),u.baseMap.value=v;else{let m=h===4?J1():h>=2?Z1(h):null;u={baseMap:{value:v},mask:Tm(n.backMask(h),v.anisotropy),machining:m?Tm(m,v.anisotropy):null,materials:[]},h===3&&(u.mask.userData.sharedCardBack=!0,u.machining.userData.sharedCardBack=!0),t.set(h,u)}}let d=Number(h>=2&&c),p=u.materials[d];return p||(p=cx(u.baseMap,u.mask,a,h,i,d,u.machining),p.userData.sharedCardBack=!0,u.materials[d]=p),p},dispose(){for(let{baseMap:o,mask:l,machining:c,materials:h}of t.values()){for(let f of h)f?.dispose();o.value.dispose(),l.dispose(),c?.dispose()}t.clear(),a.dispose()}}}var Am,fx,ux;function xw(n,e,t,i,s,r,a){let o={uTime:{value:0},uRarityLevel:{value:i},flash:{value:0},uSkillSweep:{value:0},uSkillWeight:{value:1},seed:{value:Wi(t.id)%113},coating:{value:t.coating||0},uIsFoil:{value:+(!t.mystery&&!!t.isFoil)},uFoilSweep:{value:r},uStatPulse:{value:0},uFusionFlash:{value:0},uAscendProgress:{value:0},uMaxArrival:{value:+!!t.isMaxBreakNow},uRevealInk:{value:+!!t.revealInk},uNameSpan:{value:new De(0,1)},uKiraArrival:{value:0},uNewPulse:{value:0},kiraPrint:{value:null}};if(o.uIsFoil.value||t.revealInk){let l=$v(t,i,s,r);o.uNameSpan.value.fromArray(l.nameSpan);let c=Rs(l.canvas,e,!0);o.kiraPrint.value=c,n.userData.paintFoil=(h,f)=>{l.paint(h,f)&&(c.needsUpdate=!0)}}if(i<2)if(t.mystery)o.face=e.cardBacks.material(t,s,!1).uniforms.baseMap;else{let l=a??e.sheet("webgl-front",t,s,()=>{o.face.value.needsUpdate=!0,o.spotPlate&&(o.spotPlate.value.needsUpdate=!0)});Cm(n,l),o.face={value:Rs(l.canvas,e)},l.spotPlate&&(o.spotPlate={value:Rs(l.spotPlate,e,!0)})}else{let l=[],c=new mt,h=a??e.sheet("layers",t,s,()=>{for(let u of l)u.needsUpdate=!0;if(c.set(h.layers.accentColor),i===4&&h.layers.featureCenter){let{x:u,y:d,rx:p,ry:v}=h.layers.featureCenter;o.uFeatureCenter.value.set(u,1-d,p,v)}i>=3&&(o.uSeparateSubject.value=Number(h.layers.hasSubject))});Cm(n,h);let f=(u,d,p)=>{let v=Rs(d,e,p);l.push(v),o[u]={value:v}};if(c.set(h.layers.accentColor),o.accent={value:c},f("hud",h.layers.hud,!0),f("subject",h.layers.subject,!0),i>=3&&(f("scenePrint",h.layers.scene),o.uSeparateSubject={value:Number(h.layers.hasSubject)}),i===3&&(f("ssrRegistration",h.layers.ssrGuide,!0),Am??=Pp().map(u=>{let d=Rs(u,e,!0);return d.wrapS=d.wrapT=or,d}),o.ssrFirstStars={value:Am[0].clone()},o.ssrSecondStars={value:Am[1].clone()}),i===4){let u=h.layers.featureCenter||{x:.5,y:.3,rx:.082,ry:.057};o.uFeatureCenter={value:new yn(u.x,1-u.y,u.rx,u.ry)},f("subjectFoil",h.layers.subjectFoil,!0),fx??=Rs(cu(),e,!0),o.bezelPrint={value:fx.clone()},ux??=Rs(am(),e,!0),o.bezelEtching={value:ux.clone()}}}return new Gt({name:["Printed Card","Printed Card","Printed Card","Champagne Violet Relief","Holographic Diffraction Foil"][i],defines:{CARD_RANK:i},uniforms:o,vertexShader:ix,fragmentShader:i<2?rx:ax})}function da(n,e={},{printWidth:t=n.detailWidth,backFacing:i=!1,fullBack:s=!0,sweep:r=1,foilCue:a=!1,frontSheet:o}={}){let l=new Kt,c=1.55,h=2.17,f=.065,u=e.mystery?0:fn(e),d=u===0?{color:2434860,metalness:0,roughness:.93}:u===1?{color:7964310,metalness:.76,roughness:.46}:{color:14278375,metalness:.83,roughness:.37},p=new ws({...d,clearcoat:u===0?0:.33,clearcoatRoughness:.32,iridescence:u===3?.56:0,iridescenceIOR:1.42,iridescenceThicknessRange:[150,465]}),{face:v,rim:m}=ex(c,h,f);En(l,m,p).castShadow=!0;let g=xw(l,n,e,u,t,r,o),{uIsFoil:w,uFoilSweep:M}=g.uniforms;if((u>=2||w.value)&&hx(p,g.uniforms,u,c,h),u===4){let S=[-.045,0,.028,.042],b=["Scene","Bezel","Character Glints","Foreground and HUD"];S.forEach((T,y)=>{let _=y===0?g:new Gt({vertexShader:g.vertexShader,fragmentShader:g.fragmentShader,uniforms:g.uniforms,transparent:!0,depthWrite:!1});_.name="UR "+b[y],_.defines={CARD_RANK:4,UR_LAYER:y,UR_DEPTH:T.toFixed(3)},En(l,v,_,0,0,T).castShadow=y===1})}else En(l,v,g).castShadow=!0;let x=En(l,v,p);x.quaternion.set(0,1,0,0),x.castShadow=!0;function P(){x.material=n.cardBacks.material(e,t,s),x.onBeforeRender=()=>{let S=x.material;S.uniforms.uIsFoil.value=w.value,S.uniforms.uFoilSweep.value=M.value,S.uniforms.uFoilCue.value=Number(a),S.uniformsNeedUpdate=!0}}return!s&&!i&&!e.mystery?l.userData.mountBack=P:P(),l.userData.surface=g.uniforms,l.userData.card=e,l}function Pm(n,e){let t=n?.userData.surface.uFoilSweep;!t||t.value===e||(t.value=e,n.userData.paintFoil?.(e))}var dx=new O,yw=new O;function vx(n,e,t){t.getWorldPosition(dx),n.traverseVisible(i=>{let s=i.userData;if(s.surface){let r=s.surface,a=r.uRarityLevel.value===0&&r.uFoilSweep.value>=1&&!(r.uKiraArrival.value>0&&r.uKiraArrival.value<1);r.uTime.value=a?0:e}s.mountBack&&i.worldToLocal(yw.copy(dx)).z<0&&(s.mountBack(),delete s.mountBack)})}var Rm=3.31;function Em(n,e){return 1-Math.abs(n*e%1*2-1)}function Ps(n,e,t){let i=n*2-1,s=e*2-1,r=Math.max(0,1-Math.abs(e-pi)/.014),a=i*(_r*.5-.021*(1-s*s)-r*.048),o=Math.min(e,1-e),l=e===1?Em(n,43)*.045:e===0?-Em(n,43)*.032:0,c=Math.max(0,1-Math.abs(e-pi)/.012)*(Em(n,28)*.023+Math.sin(n*14)*.01),h=s*Rm*.5+l+c,f=Math.pow(Math.max(0,Math.sin(Math.PI*n)*Math.sin(Math.PI*e)),.57),u=1-Math.min(1,Math.exp(-o*27)),d=Math.exp(-Math.pow((Math.abs(i)-.76-.092*Math.sin(9*e+t))*14,2))*.044,p=Math.exp(-Math.pow((Math.abs(i)-.48-.38*Math.cos(5*e))*19,2))*.028,v=Math.sin(e*58+Math.cos(i*19))*Math.pow(Math.abs(i),2.7)*.018,m=Math.max(0,1-o/.084),g=.008*Math.cos(n*Math.PI*108),w=.025+m*g+(1-m)*(f*.201-(d+p-v)*u);return[a,h,t*Math.max(.012,w)]}var xx=[Ps(0,pi,1),Ps(1,pi,1),Ps(.5,1,1),Ps(.5,0,1)];function px(n,e,t){let s=Math.max(10,Math.round((e-n)*94)),r=[],a=[],o=[];for(let c=0;c<=s;c++)for(let h=0;h<=129;h++){let f=h/129,u=n+(e-n)*c/s;r.push(...Ps(f,u,t)),a.push(t>0?f:1-f,u)}for(let c=0;c<s;c++)for(let h=0;h<129;h++){let f=c*130+h,u=f+1,d=f+129+1,p=d+1;t>0?o.push(f,u,d,u,p,d):o.push(f,d,u,u,d,p)}let l=new en;return l.setAttribute("position",new Lt(r,3)),l.setAttribute("uv",new Lt(a,2)),l.setIndex(o),l.computeVertexNormals(),l}function _w(n,e){let t=[],i=[],s=[];function r(l){let c=t.length/3;for(let[h,f]of l)t.push(...Ps(h,f,1),...Ps(h,f,-1)),n===pi&&s.push(h,h);for(let h=0;h+1<l.length;h++){let f=c+h*2;i.push(f,f+1,f+2,f+1,f+3,f+2)}}for(let l of[0,1])r(Array.from({length:65},(c,h)=>[l,n+(e-n)*h/64]));for(let l of[n,e])l!==pi&&r(Array.from({length:130},(c,h)=>[h/129,l]));let a=e===pi?-1:1;for(let l of[1,-1]){let c=t.length/3;for(let h=0;h<=129;h++){let[f,u,d]=Ps(h/129,pi,l);if(t.push(f,u,d,f,u+a*.045,d*.83),n===pi&&s.push(h/129,h/129),h<129){let p=c+h*2;i.push(p,p+1,p+2,p+1,p+3,p+2)}}}let o=new en;return o.setAttribute("position",new Lt(t,3)),o.setIndex(i),o.computeVertexNormals(),s.length&&(o.userData.sealColumns=s),o}function yx(n){let e=Rm/2,t=Rm*(1-pi),i=n.children.map(({geometry:a})=>{let o=a.getAttribute("position"),l=a.getAttribute("uv"),c=o.array.slice(),h=a.userData.sealColumns??Float32Array.from({length:o.count},(f,u)=>l?o.getZ(u)>0?l.getX(u):1-l.getX(u):o.getX(u)/_r+.5);return{geometry:a,position:o,base:c,columns:h}}),s=0,r=0;return a=>{if(!(a.start===s&&a.end===r)){s=a.start,r=a.end;for(let{geometry:o,position:l,base:c,columns:h}of i){for(let f=0;f<l.count;f++){let u=du(h[f],a),d=c[f*3+1]-e,p=c[f*3+2],v=pu(u,Ut(-d/t,0,1)),m=Math.cos(v),g=Math.sin(v);l.setY(f,e+d*m+p*g+u*_r*.14),l.setZ(f,p*m-d*g+u*_r*.035)}l.needsUpdate=!0,o.getAttribute("normal")&&o.computeVertexNormals()}}}}var mx;function Mu(n,e){let t=new Kt,i=new Kt,s=new Kt;t.add(i,s);let r=vw(t,n,"pack",{seriesId:e}),a=new ws({map:r,color:16777215,metalness:.47,roughness:.31,clearcoat:.79,clearcoatRoughness:.22,iridescence:.28,iridescenceIOR:1.48,iridescenceThicknessRange:[170,455]}),o=new ws({map:r,color:16777215,metalness:.27,roughness:.34,clearcoat:.46,emissive:2760192,emissiveIntensity:.42}),l=new ws({color:12897495,metalness:.89,roughness:.31,clearcoat:.3,side:qn}),c=new ci({color:2567217,metalness:.74,roughness:.3});mx??=[[0,pi],[pi,1]].map(([h,f])=>({front:px(h,f,1),back:px(h,f,-1),edge:_w(h,f)}));for(let[h,[f,u]]of[[i,a],[s,o]].entries()){let{front:d,back:p,edge:v}=mx[h],m=En(f,d.clone(),u);m.castShadow=!0,En(f,p.clone(),l),En(f,v.clone(),l)}Mm(i,1.93,.026,.16,.011,c,0,1.18,0,.003);for(let h of[.033,.963]){let f=[];for(let u=0;u<54;u++){let d=(u+.5)/54,p=Ps(d,h-.026,1),v=Ps(d,h+.025,1);p[2]+=.002,v[2]+=.002,f.push([p,v])}br(h>.5?s:i,f,h>.5?13933312:6910850,.44)}return Mm(i,.145,2.55,.018,.015,c,.17,-.09,-.206,.006),{pack:t,lower:i,strip:s}}var Mw={saber:"melee",shielder:"melee",ranger:"ranged",caster:"magic",ex:"phase"};function Im(n){return n.type==="reflect"?"reflect":n.cue?n.cue:["heal","relay","skip"].includes(n.type)?n.type:["burn","mine","poison"].includes(n.type)||n.type==="skill"&&n.text?.includes("\u5EF6\u65F6\u96F7\u5F15\u7206")?"dot":n.type==="overheat"||!(n.damage||n.absorbed||n.type==="dodge")?"status":n.actor===n.target?"dot":n.type==="burst"?"magic":Mw[n.actorClass]||"melee"}var Mx="#eef4ff",Ar="#ffb830",Zs="#4be8c8",bi="#49d2ff",qi="#ffd24c",Yn="#fff6d6",wr="#bcefff",bu="#eaf8ff",Sr=Math.PI*2,vn=(n,e,t=1)=>[n*Math.cos(e),n*Math.sin(e)*t],nn=(n,e=32,t=0,i=1)=>Array.from({length:e+1},(s,r)=>vn(n,t+r/e*Sr,i)),ms=(n,e,t=4,i=.31)=>Array.from({length:2*t+1},(s,r)=>vn(r%2?n*i:n,e+r*Math.PI/t)),ot=(n,e,t,i,s,r=!1)=>n(e,t,i,s,r,!0),Kn="#e62e8a",Tr="#150628";function Su(n,e,t,i,s,r=""){let a=i.role==="secondary",o=r==="ex",l=!a&&(t==="SSR"||t==="UR"||t==="burst"),c=o?wt:i.castStyle==="support"?Wt:i.castStyle==="trick"?si:s,h=o?Kn:si,{progress:f,lift:u,weight:d,gesture:p}=e,v=u*d,m=1+(a?.18:.46)*(1-f),g=Math.max(0,(f-.84)/.16)**2;for(let M=0;M<(l||o?2:1);M++){let x=M?-p*.23:l||o?.16*(1-f):0,P=m+.13*M,S=([b,T])=>[b*Math.cos(x)-T*Math.sin(x),b*Math.sin(x)+T*Math.cos(x)];for(let b of[-1,1])for(let T of[-1,1]){let y=b*.83*P,_=T*1.15*P,A=[[y-b*.3,_],[y,_],[y,_-T*.28]].map(S);n(A,M?h:c,.065,v*.46),ot(n,A,o&&M?"#f0c6ff":qt,.018,v*(.48+.39*g))}}let w=.13+.14*(1-f);if(ot(n,[[-w,0],[w,0]],qt,.013,v*(.19+.57*g)),ot(n,[[0,-w],[0,w]],qt,.013,v*(.19+.57*g)),o){let M=.92+.26*(1-f),x=f*1.15,P=nn(M,4,x).map(([S,b])=>[S*.86+b*.14,b*1.12]);n(P,Tr,.085,v*.58),ot(n,P,wt,.024,v*(.62+.35*g)),ot(n,nn(M*.84,4,-x*.8).map(([S,b])=>[S*.86-b*.12,b*1.08]),Kn,.018,v*(.54+.38*g)),ot(n,nn(.92+.18*(1-f),36,-f*2.4,.92),wt,.016,v*(.42+.45*g));for(let S=0;S<4;S++){let b=S*Sr/4+x*.5,T=M*1.14,y=M*.82;ot(n,[vn(T,b),vn(y,b)],S%2?Kn:"#e3b8ff",.022,v*(.45+.5*g))}}if(l&&!o&&ot(n,nn(.83+.24*(1-f),36,-f*3,.86),c,.018,v*(.27+.5*g)),l||o||i.castStyle==="support"){let M=o?l?12:8:l?10:5;for(let x=0;x<M;x++){let P=(f*(o?2.4:2.1)+x*.38197)%1,S=Math.cos(x*2.4+f)*(.64+P*.38),b=-1.07+P*2.24,T=o?nn(.052+.026*g,4,P*5).map(([y,_])=>[S+y,b+_]):ms(.043+.032*g,P*7).map(([y,_])=>[S+y,b+_]);ot(n,T,o?x%2?Kn:"#d29dff":x%2?Wt:c,.015,v*Math.sin(P*Math.PI))}}}function wu(n,e,t,i){if(e==="magic"){let s=o=>o.map(([l,c])=>[l*.47,c+l*.15]),r=t*.72,a=Math.max(0,1-Math.abs(1-t)*5);n(s(nn(.71,40)),"#10476b",0,i*.26,!0),ot(n,s(nn(.73,40)),bi,.025,i),ot(n,s(nn(.53,36)),qi,.016,i*.8),ot(n,s(ms(.5,r,8,.71)),Yn,.016,i*.82);for(let o=0;o<24;o++){let l=o*Sr/24+r;ot(n,s([vn(.62,l),vn(o%3?.66:.7,l)]),o%3?bi:Yn,.014,i)}ot(n,s(ms(.24,-r)),Yn,.018,i,!0),ot(n,s(nn(.78+.07*a,40)),Yn,.022,i*a)}else if(e==="phase"){let s=(l,c)=>l.map(([h,f])=>[h*c+f*.26,f*.5]),r=Math.min(1,.35+t*.75),a=Math.max(0,1-Math.abs(1-t)*4),o=s(nn(.84*r,4,t*.42),1.24);n(o,Tr,0,i*.94,!0),n(s(nn(.94*r,4,t*.42),1.28),"#260a47",.082,i*.65),ot(n,o,wt,.054,i),ot(n,s(nn(.67*r,4,-t*.36),1.08),Kn,.034,i),ot(n,s(nn(.44*r,4,t*.65),.92),"#f2d8ff",.018,i*(.75+.25*a)),ot(n,s(ms(.62*r,t*.9,4,.28),1.15),wt,.022,i*.86),ot(n,[[-.44*r,.14],[-.15,-.07],[.08,.06],[.42*r,-.15]],"#f0b8ff",.022,i*.88);for(let l of[-1,0,1]){let c=l*.26*r;ot(n,[[c,-.12],[c*.55,-.42-.16*a],[0,-.58-.18*a]],l===0?"#ffe0ff":Kn,l===0?.024:.016,i*.84)}a>.01&&ot(n,s(nn(.92+.14*a,4,t*.42),1.28),"#ffe6ff",.026,i*a)}else{let s=[[-.52,.6],[.38,.6],[.62,.34],[.49,-.32],[0,-.71],[-.49,-.32],[-.62,.34],[-.52,.6]];n(s,wt,0,i*.26,!0),ot(n,s,Ar,.042,i*.74),ot(n,s.map(([r,a])=>[r*.88,a*.88]),qt,.022,i),ot(n,[[-.25,0],[0,.23],[.25,0],[0,-.23],[-.25,0]],qt,.023,i)}}function Tu(n,e,t,i,s=1.2){if(e==="ranged"){let r=(a,o)=>{let l=c=>c.map(([h,f])=>[h-a,f]);n(l([[-.79,0],[.1,0]]),"#176b62",.074,.72*o),ot(n,l([[-.76,0],[.07,0]]),Zs,.037,o),ot(n,l([[-.14,0],[-.01,.071],[.135,0],[-.01,-.071]]),Yn,0,o,!0);for(let c of[-1,1])ot(n,l([[-.82,c*.08],[-.63,c*.064],[-.52,0]]),Zs,.02,.82*o)};i&&t>.26&&r(.32,.32),r(0,1);return}if(e==="reflect"){for(let r of[0,.23,.46])ot(n,nn(.21,4).map(([a,o])=>[a-r,o*1.47]),Ar,.04,1-r),ot(n,nn(.16,4).map(([a,o])=>[a-r,o*1.47]),qt,.02,1-r);return}if(e==="phase"){let r=Math.max(.75,t*s);n([[-r,0],[.22,0]],Tr,.22,.88),ot(n,[[-r,0],[.26,0]],wt,.105,.86),ot(n,[[-r*.92,0],[.3,0]],"#f6d8ff",.034,.98);let a=[[-.82,.03],[-.38,.22],[-.06,.24],[.36,0],[-.06,-.24],[-.38,-.22],[-.82,.03]];n(a,Tr,0,.96,!0),ot(n,a,wt,.046,.95),ot(n,[[-.56,0],[-.2,.11],[.22,0],[-.2,-.11],[-.56,0]],Kn,.03,.94);for(let o of[.26,.64]){let l=-r*o;ot(n,nn(.26*(1-o*.3),4,o*2+t*4).map(([c,h])=>[l+c*.35,h*1.45]),o<.5?Kn:wt,.026,.84)}for(let o of[-1,1]){let l=Array.from({length:10},(c,h)=>[-h*r/9,o*(.24-h*.014)+.046*Math.sin(h*4.7+t*24)]);ot(n,l,o<0?Kn:wt,.028,.86);for(let c=1;c<5;c++){let h=-c*r*.22,f=o*(.26+.06*Math.sin(c*4+t*10));ot(n,[[h,f],[h-.09,f-.04]],"#dcb0ff",.016,1-c*.16)}}return}n([[-.88,0],[-.3,.15],[.16,.095],[.29,0],[.16,-.095],[-.3,-.15]],"#176e9d",0,.78,!0),ot(n,[[-.76,0],[-.28,.081],[.24,0],[-.28,-.081]],bi,0,.82,!0),ot(n,[[-.5,0],[.015,.043],[.28,0],[.015,-.043]],Yn,0,.99,!0),ot(n,ms(.19,t*5),qi,.018,.86);for(let r of[-1,1]){ot(n,[[-.24,r*.14],[-.7,r*.14],[-.94,r*.23]],bi,.018,.77),ot(n,[[-.36,r*.21],[-.59,r*.21]],qi,.013,.63);for(let a=0;a<3;a++){let o=-.43-a*.25,l=r*(.19+a*.045);ot(n,ms(.043-a*.007,0).map(([c,h])=>[o+c,l+h]),Yn,.011,.79-a*.17)}}}var bw=Array.from({length:11},(n,e)=>{let t=(e+.19*Math.sin(e*712))*Sr/11,[i,s]=vn(1,t),r=.96/Math.max(Math.abs(i)/.775,Math.abs(s)/1.085),a=vn(r,t),o=vn(r*.43,t+Math.sin(e*9)*.25),l=vn(r*.71,t-.09);return[[[0,0],o,l,a],[o,vn(r*.72,t+.23),vn(r*.89,t+.31)],[l,vn(r*.88,t-.25)]]}).flat(),ec=[[[-.91,-.43],[1,-.27],[-.27,.84]],[[-.85,-.58],[.53,-.43],[.91,.69],[-.49,.36]],[[-.73,-.35],[.89,-.76],[.26,.88]]],_x=["#ffffff","#e4f6ff","#b8e8ff"];function Au(n,e){if(n.isFoil||n.rarity==="SSR"||n.rarity==="UR"){if(e%13===0)return"#fff1cc";if(e%11===0)return"#b8eff8"}return _x[e%_x.length]}var tc=n=>Math.abs(Math.cos(n))**6;function nc(n,e,t){let i=Math.max(0,1-t/.31),s=Math.min(1,.43+e*15);for(let r of bw){let a=r.map(([o,l])=>[o*s,l*s]);n(a,"#28344a",.024,i*.58),ot(n,a,wr,.02,i*.67),ot(n,a,"#ffffff",.011,i*.89)}for(let r=0;r<5;r++){let a=r*2.4;ot(n,[vn(.028,a),vn(.16*s,a+.12),vn(.09*s,a+.52)],r%2?wr:"#ffffff",0,i*.63,!0)}}var yo=[[-.6,1.09],[.6,1.09],[.79,.89],[.79,-.89],[.6,-1.09],[-.6,-1.09],[-.79,-.89],[-.79,.89],[-.6,1.09]],ic=[-1,1].flatMap(n=>[-1,1].map(e=>[[.4*n,1.04*e],[.58*n,1.04*e],[.74*n,.87*e],[.74*n,.72*e]])),sc=(n,e)=>e?.78:.78+.1*Math.sin(n*1.9);function Eu(n,e){let t=Math.min(1,e*3.8),i=(1-t)**2;ot(n,yo.map(([s,r])=>[s*(1+t*.43),r*(1+t*.3)]),wr,.026,i*.78);for(let s of ic)ot(n,s,"#ffffff",.027,i)}function Cu(n,e,t){for(let s=0;s<3;s++){let r=(s-1)*.22,a=e*1.45+s*2.1,o=Array.from({length:9},(l,c)=>{let h=c/8;return[(h-.5)*1.62,-.92+.14*Math.sin(h*5+a)+r*.32]});n(o,Tr,.135,t*.64),ot(n,o,s===1?Kn:"#9e62ff",.022,t*.68)}let i=e*.85;ot(n,nn(.74,24,i,.26).map(([s,r])=>[s,r-.88]),wt,.018,t*.74),ot(n,nn(.54,4,-i*1.2,.3).map(([s,r])=>[s,r-.88]),Kn,.016,t*.68);for(let s=0;s<6;s++){let r=s%2?-1:1,a=(e*.48+s*.167)%1,o=Math.sin(a*Math.PI)*t,l=Array.from({length:9},(f,u)=>{let d=u/8;return[r*(.68+.11*Math.sin(d*4.5+a*4.2+s)+.05*d),-.96+a*1.65+(d-.4)*.54]});n(l,Tr,.084,o*.72),ot(n,l,s%3===0?Kn:"#a66bff",.019,o*.84);let[c,h]=l[6];ot(n,nn(.055,4,a*4+s).map(([f,u])=>[c+f,h+u]),s%2?"#e9b8ff":Kn,.016,o*.88)}}function Ru(n,e,t,i,s,r){let a=[bi,qi,wt][r%3],o=i*(r%2?-1.4:1.4),l=.52+.13*i;ot(n,nn(l,24,o,.79),a,.021,s),ot(n,ms(l*.86,o,6,.72),Yn,.014,.74*s);let c=Math.hypot(e,t)||1,h=(r-1)*.22;ot(n,[[0,0],[e*.62-t/c*h,t*.62+e/c*h],[e,t]],a,.032,.92*s),ot(n,[[e*.65,t*.65],[e,t]],Yn,.013,.82*s)}function Pu(n,e,t,i){let{cue:s,dotType:r,tint:a}=e,o=(1-t)**1.5;if((e.critical||e.advantage>1)&&ot(n,ms(.38+t*.54,i,6,.47),e.edgeTint,.021,o**2),e.type==="burst"){let l=.71+t*2.18;for(let[c,h]of[qi,bi,wt].entries()){let f=l*(1-c*.15);ot(n,ms(f,t*(c%2?-4:4)+c*.16,8,.74),h,.035,o)}for(let c=0;c<12;c++){let h=c*Sr/12+t*.84;ot(n,[vn(l*.66,h),vn(l*(1.12+c%3*.14),h+.12)],c%3?bi:Yn,.022,o)}return}if(e.shieldBroken){n(nn(.6+t*2.18,6,t*3),qt,.034,o);for(let l=0;l<9;l++){let c=l*Sr/9,[h,f]=vn(.52+t*(1.7+l%4*.3),c);n(nn(.15,6,c+t*7).map(([u,d])=>[h+u,f+d]),l%3?qt:wt,.023,o)}}if(s==="dot"&&r==="burn")for(let l=0;l<13;l++){let c=(t*2.2+l*.38197)%1,h=.7*Math.sin(l*11+c*4),f=-.9+c*1.95;n([[h-.04,f-.09],[h,f],[h+.027,f+.11]],l%3?a:"#ffb749",.031,o*Math.sin(c*Math.PI))}else if(s==="dot"&&r==="mine"){let l=.38+t*1.77;n(nn(l,24,0,.74),Wt,.075,o);for(let c of[0,Math.PI/2])n([vn(-.57,c),vn(.57,c)],"#fff6cd",.044,Math.max(0,1-t*10))}else if(s==="phase"){if(t<.24){let c=1-t/.24;n(nn(.62+t*2.1,4,t*3).map(([h,f])=>[h*1.05,f*1.25]),Tr,0,c*.78,!0)}ot(n,nn(.52+t*1.92,4,t*5.2),wt,.048,o),ot(n,nn(.38+t*1.54,4,-t*3.8),Kn,.032,o);let l=1.05-Math.min(.22,t*.8);for(let c of[-1,1])for(let h of[-1,1]){let f=c*.58*l,u=h*.78*l;ot(n,[[f-c*.26,u],[f,u],[f,u-h*.26]],c===h?wt:Kn,.028,o*.9)}if(t<.58){let c=(1-t/.58)**.75;ot(n,nn(.42,4,.18).map(([h,f])=>[h*.9+f*.16,f*1.15]),"#f0c8ff",.022,c*.85),ot(n,[[-.32,-.38],[.32,.38]],Kn,.02,c*.82),ot(n,[[-.32,.38],[.32,-.38]],wt,.02,c*.82)}for(let c=0;c<8;c++){let h=c*Sr/8+.2,f=.44+t*1.75,u=[vn(f,h),vn(f+.18,h+.13),vn(f+.22,h-.07),vn(f+.38,h+.03)];n(u,Tr,.052,o*.65),ot(n,u,c%2?Kn:wt,.022,o)}}else if(s==="magic"&&e.type!=="burst"){ot(n,ms(.71+t*1.35,t*1.3,8,.8),bi,.028,o),ot(n,nn(.43+t*1.2,32),Yn,.023,o);for(let l=0;l<8;l++){let[c,h]=vn(.53+t*(1.25+l%2*.27),l*Sr/8);ot(n,ms(.095,l+t*4,8,.4).map(([f,u])=>[c+f,h+u]),l%2?Yn:qi,.014,o)}}else if(s==="melee"&&e.actorClass==="shielder")for(let l of[.42,.64])ot(n,nn(l+t*1.63,18,0,.33).map(([c,h])=>[c,h-.58]),l<.5?qt:Ar,.035,o);else s==="ranged"&&ot(n,nn(.26+t*.76,20,i,.85),Zs,.025,o)}var ln=.36,Zn=.17,Vn=n=>Math.max(0,Math.min(1,n)),rc=n=>{let e=Vn(n);return e*e*(3-2*e)},Sw=new Set(["status","heal","relay","skip"]),ww=new Set(["defend","struck","low","lethal"]),bx=/防反|反击|反震|装死|锁血|掀桌|猜拳|硬币|赌命|不死|绝境/,Tw={saber:Mx,shielder:qt,ranger:Zs,caster:bi,ex:wt},Aw={saber:Wt,shielder:Ar,ranger:Yn,caster:qi,ex:si};function Lm(n){return(n.casts||[]).map(e=>{let t=e.gambleWon!==void 0||n.gambleWon!==void 0&&e.actor===n.actor,i=t||ww.has(e.timing)||n.type==="reflect"||e.actor!==n.actor||bx.test(e.title||"")||!e.timing&&bx.test(n.text||""),s=!n.damage&&(e.timing==="opening"||n.ward||n.cue==="heal"||n.cue==="status"&&!n.statusEffects?.some(a=>a.kind==="debuff")),r=n.type==="burst"?"offensive":i?"trick":s?"support":"offensive";return{...e,castStyle:r,gamble:t,role:e.actor===n.actor?"primary":"secondary"}})}function Sx(n,e=1){let t=n.casts||[],i=1/(1+Math.max(0,e-1)*.72),s=t.some(a=>a.castStyle!=="support"),r=n.type==="burst"?1500:s?1400:790;return{entrance:140*i,release:t.length?r*i:0,exit:175*i}}function ac(n,e,t){let i=e.x-n.x,s=e.y-n.y,r=Math.hypot(i,s)||1,a=t.type==="dodge"&&/马枪炮/.test(t.text||"");return{x:e.x+(i*.32+s*.48)/r,y:e.y+(s*.32-i*.48)/r-(a?.38:0),z:e.z}}function Iu(n,e,t,i,s,r){if(i==="phase"){let h=Math.max(0,r-s.y),f=Math.min(1.36*s.scale,Math.max(.72*s.scale,h-.46*s.scale));return{x:s.x,y:s.y+f,z:s.z}}let a=e.x-n.x,o=e.y-n.y,l=Math.hypot(a,o)||1,c=t*(i==="magic"?.56:.42);return{x:n.x+a/l*c,y:n.y+o/l*c,z:n.z}}function wx(n){let e=new Map(n.map(({key:s})=>[s,{from:s,to:s}])),t=new Set,i=new Set;return{progress:1,coversHealth:s=>i.has(s),retire(s){if(t.has(s))return!1;t.add(s);let r=n.find(h=>h.key===s).side,a=n.filter(h=>h.side===r),o=a.filter(h=>!t.has(h.key)),l=new Set;for(let h of e.values())h.from=h.to;let c=!1;for(let[h,f]of o.entries()){let u=e.get(f.key);u.to=a[h].key,l.add(u.to),c||=u.from!==u.to}for(let h of a)t.has(h.key)&&l.has(e.get(h.key).to)&&i.add(h.key);return this.progress=c?0:1,c},seats(s){let r=new Map(s.map(l=>[l.f.key,l])),a=this.progress*this.progress*(3-2*this.progress),o=(l,c)=>l+(c-l)*a;return s.map(({f:l})=>{let c=e.get(l.key),h=r.get(c.to);if(a===1||c.from===c.to)return{...h,f:l};let f=r.get(c.from);return{...h,f:l,x:o(f.x,h.x),y:o(f.y,h.y),z:o(f.z,h.z),roll:o(f.roll,h.roll),yaw:o(f.yaw,h.yaw),scale:o(f.scale,h.scale)}})}}}function Tx(n,e,t,i,s,r=0){let a={...n,actorClass:n.actorClass??e.classId,targetClass:n.targetClass??t.classId};a.absorbed===void 0&&!a.cue&&["hit","critical","combo","skill","assist","burst","reflect"].includes(a.type)&&(a.absorbed=Math.max(0,r-(a.shield??r)),a.blocked=!a.damage&&a.absorbed>0,a.shieldBroken=a.absorbed>0&&!a.shield),a.cue=Im(a),a.ward??=a.cue==="status"&&(a.type==="assist"||a.actor===a.target&&a.actorShield>0),a.quiet=Sw.has(a.cue),a.ko=!!a.dead&&!a.quiet&&a.type!=="dodge",a.critical=!!a.critical||a.type==="critical",a.heavy=a.critical||a.advantage>1||a.shieldBroken||!a.quiet&&a.type==="skill";let o=a.ko||a.type==="burst";return a.duration=a.ko?2450:o?1200:a.quiet?400:a.heavy?850:620,a.statusEffects?.length&&(a.duration=Math.max(850,a.duration)),a.readTime=o?2100:a.heavy?1650:a.quiet?1400:1250,a.stop=a.quiet||a.type==="dodge"?0:a.ko?480:a.type==="burst"?110:a.cue==="melee"&&a.actorClass==="shielder"?a.heavy?85:56:a.cue==="melee"&&a.actorClass==="saber"?a.heavy?72:26:a.heavy?55:30,a.followIn=a.cue==="ranged"&&a.type==="combo"&&i?.actor===a.actor&&i?.target===a.target&&Im({...i,actorClass:a.actorClass})==="ranged"&&!i.dead,a.followOut=a.cue==="ranged"&&s?.type==="combo"&&s.actor===a.actor&&s.target===a.target,a.dotType??=a.cue==="dot"?/延时雷/.test(a.text||"")?"mine":a.type:void 0,a.tint=a.cue==="dot"?{burn:"#ff543e",mine:"#ffab33"}[a.dotType]||si:a.type==="overheat"?"#ef684a":a.cue==="heal"||a.type==="burst"?qi:a.ward||a.cue==="reflect"?qt:Tw[a.actorClass]||qt,a.edgeTint=a.type==="burst"?Yn:a.cue==="reflect"?Ar:a.critical?"#ffffff":a.advantage>1?qi:Aw[a.actorClass]||Yn,a.casts=n.casts===void 0?void 0:Lm(a),a}function Dm(n,e,t,i,s=e*ln){let r=Vn((n-s)/(e-s)),a=n<s?ln*Vn(n/s):ln+(1-ln)*r,o=Vn((n-s-t)/(e-s-t)),l=Vn(a/.24),c=Vn((a-.24)/(ln-.24)),h=a<ln?c**4:(1-o)**3,f=n-s,u=Math.min(t,110),d=f>0&&f<u?Math.sin(f*.25)*.009*(1-f/u):0,p=a<ln?a:ln+o*(1-ln),v=i.release?i.prelude+n:0,m=i.release?Vn(v/i.entrance):0,g=i.release?Vn((v-i.entrance)/(i.release-i.entrance)):0,w=i.release?Vn((v-i.release)/i.exit):1,M=i.release?Vn(v/i.release):0;return{t:a,recovery:o,motionTime:p,tremor:d,castExit:w,castEnter:m,castDrift:g,castProgress:M,flight:Vn((a-Zn)/(ln-Zn)),drive:h,brace:(1-(1-l)**2)*(1-c),after:r,recoil:a<ln?0:Math.exp(-7*o)*Math.cos(8*o)*(1-o)}}function pa(n,e){let t=e.role==="secondary",i=t?.18:0,s=Vn((n.castProgress-i)/(1-i)),r=rc(s/.3)*(1-rc(n.castExit)),a=rc((s-.3)/.7);return{progress:s,lift:r,gesture:a,weight:t?.62:1,sweep:n.castExit<1?.82*s+.18*n.castExit:0}}function Lu(n,e,t,i,s){let r=t.t<ln?Math.sin(Math.PI*Vn(t.t/ln))*.88:0,a=n.classId==="ex"&&(i?Math.max(i.lift*i.weight,r):e.cue==="phase"?r:0),l=s&&(e.cue==="phase"&&e.type!=="dodge"&&e.target===n.key||e.statusEffects?.some(c=>c.kind==="debuff"&&c.target===n.key))?Math.min(1,.8+t.after*5)*(1-t.after)**1.05:0;return Math.max(a,l)}function Ax(n){let e=Vn(n/.25),t=Math.min(1,e/.12)*(1-e)**2;return{opacity:t,width:1.6+2.8*(1-(1-e)**3),kickX:.13*Math.sin(e*16)*t,kickY:.085*Math.sin(e*23+.6)*t}}function Du(n,e,t,i){let s=(i?.left||0)+n/2;return{left:-s/t,right:((i?.width??n)-s)/t,top:((i?.top||0)+e/2)/t}}var Uu={y:-1.06,pitch:.2,widthScale:.86},Um={y:-.7,pitch:.7,widthScale:.4};function oc(n,e){return n.y+.145/Math.cos(n.pitch)-e*Math.tan(n.pitch)}function ku(n,e,t,i){return oc(n,e)+i*(1.085*Math.abs(Math.cos(t))+.775*Math.abs(Math.sin(t)))+.06}function Fu(n,e,t,i,s,r,a,o=i.casts?.find(l=>l.actor===n.f.key)){let{drive:l,brace:c,recovery:h,recoil:f,t:u}=s,d=n.x,p=n.y,v=n.z,m=n.roll,g=n.scale,w=1,M=0,x=0,S=i.type==="dodge"&&n.f.key===i.actor?ac(e,t,i):t,b=S.x-e.x,T=S.y-e.y,y=Math.hypot(b,T)||1,_=b/y,A=T/y,L=r?.12:1,D=!r&&o&&pa(s,o);if(D&&D.lift>0){let{lift:N,gesture:B,weight:V}=D,Q=o.castStyle==="support",H=o.castStyle==="trick",te=N*V,oe=(Math.sign(_)||(n.f.side==="player"?1:-1))*(o.role==="secondary"?-1:1);if(p+=N*(o.role==="secondary"?.5:1)*(Q?.34:H?.26:.29),v+=.2*te,g*=1+.05*te,Q)m-=n.roll*te,M+=oe*.19*Math.sin(Math.PI*B)*te;else if(H)o.gamble?M+=oe*Math.PI*2*B:(d-=oe*.16*B*te,M-=oe*.21*B*te);else{let _e=.105*Math.sin(Math.PI*B)-.14*rc((B-.46)/.54);x+=_e*te,v+=.08*rc((B-.48)/.52)*te}}if(n.f.key===i.actor){let N=0,B=0,V=0,Q=0;switch(i.cue){case"melee":{let H=i.actorClass==="shielder",te=i.ko?.74*Math.abs(_)+1*Math.abs(A):.47,oe=H?.26:.22,_e=Vn((u-oe)/(ln-oe)),ze=(1-(1-Vn(u/oe))**2)*(1-_e),Re=u<ln?H?_e**2.65:_e**1.8:(1-h)**(H?2:4);N=Math.max(.15,y-(e.scale+t.scale)*te)*Re-ze*(H?.055:.19),B=H?0:Re*(.19+.15*Math.sin(Math.PI*Re/2)),Q=H?0:.18*ze-.37*Re,M-=H?0:.26*Re*L,x-=L*(H?.19:.07)*Re,p-=H?.16*ze*L:-.22*Re*L,V=Re*(H?.1:.31),g*=1+L*(H?.16*ze+.1*Re:.04*(Re+ze));break}case"ranged":{let H=Math.sin(Math.PI*Vn(u/Zn)),te=Vn((s.motionTime-Zn)/.28),oe=Math.sin(Math.PI*Math.min(1,te*3))*(1-te);N=-.11*oe,Q=(_||1)*(.13*H-.075*oe+(i.followIn||i.followOut?.045*Math.sin(Math.PI*u):0)),g*=1-.035*H*L;break}case"magic":V=.31*(c+l),p+=L*.24*(c+l),x+=L*(.12*c-.09*l),Q=.06*c-.035*l;break;case"phase":V=.26*(c+l),p+=L*.19*(c+l),w-=L*.12*c,x-=L*.055*l;break;case"reflect":V=.13*(c+l),x-=L*.14*l,g*=1+.07*L*(c+l);break;case"status":case"relay":case"heal":case"skip":V=.12*(c+l),p+=L*V;break}d+=L*(_*N-A*B),p+=L*(A*N+_*B),v+=L*V,m+=L*(Q+(i.cue==="phase"?0:s.tremor))}if(n.f.key===i.target&&!i.quiet)if(i.type==="dodge"){let N=Vn((u-.15)/(ln-.15)),B=u<ln?N*N*(3-2*N):(1-h)**2;d-=A*B*.56*L,p+=_*B*.56*L,m+=B*.26*L}else{let N=(i.ko?.22:i.cue==="melee"&&i.actorClass==="shielder"?.29:i.heavy?.22:.12)*(i.ko&&!r&&u>=ln?1:f);if(d+=_*N*L,p+=A*N*L,m+=L*(s.tremor+(_||1)*f*.11),i.ko&&h>0){let B=Math.sign(t.x)||Math.sign(b)||(t.f.side==="player"?-1:1),V=r?h>=.25?Math.PI:0:Math.PI*h/.46;if(M+=B*V,!r){x=-Math.PI*h*(3.6-.7*h);let Q=1.65*g,H=Math.min(V,Math.PI);d+=((B<0?a.left:a.right)+B*Q-d)*h,p+=(a.top+Q-p)*h,v+=g*.5*Math.sin(H),m-=B*.22*h}}}return n.grounded&&(p=Math.max(p,ku(n.grounded,v,m,g))),{x:d,y:p,z:v,roll:m,scale:g,width:w,yaw:M,pitch:x}}var lc=new O;function Xi(n,e,t,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;lc.copy(e),lc[i]=0,lc.normalize();let c=.5*a/(a+o),h=1-lc.angleTo(n)/l;return Math.sign(lc[t])===1?h*c:o/(a+o)+c+c*(1-h)}var Nu=class extends bs{constructor(e=1,t=1,i=1,s=2,r=.1){if(s=s*2+1,r=Math.min(e/2,t/2,i/2,r),super(1,1,1,s,s,s),s===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new O,l=new O,c=new O(e,t,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,u=this.attributes.uv.array,d=h.length/6,p=new O,v=.5/s;for(let m=0,g=0;m<h.length;m+=3,g+=2)switch(o.fromArray(h,m),l.copy(o),l.x-=Math.sign(l.x)*v,l.y-=Math.sign(l.y)*v,l.z-=Math.sign(l.z)*v,l.normalize(),h[m+0]=c.x*Math.sign(o.x)+l.x*r,h[m+1]=c.y*Math.sign(o.y)+l.y*r,h[m+2]=c.z*Math.sign(o.z)+l.z*r,f[m+0]=l.x,f[m+1]=l.y,f[m+2]=l.z,Math.floor(m/d)){case 0:p.set(1,0,0),u[g+0]=Xi(p,l,"z","y",r,i),u[g+1]=1-Xi(p,l,"y","z",r,t);break;case 1:p.set(-1,0,0),u[g+0]=1-Xi(p,l,"z","y",r,i),u[g+1]=1-Xi(p,l,"y","z",r,t);break;case 2:p.set(0,1,0),u[g+0]=1-Xi(p,l,"x","z",r,e),u[g+1]=Xi(p,l,"z","x",r,i);break;case 3:p.set(0,-1,0),u[g+0]=1-Xi(p,l,"x","z",r,e),u[g+1]=1-Xi(p,l,"z","x",r,i);break;case 4:p.set(0,0,1),u[g+0]=1-Xi(p,l,"x","y",r,e),u[g+1]=1-Xi(p,l,"y","x",r,t);break;case 5:p.set(0,0,-1),u[g+0]=Xi(p,l,"x","y",r,e),u[g+1]=1-Xi(p,l,"y","x",r,t);break}}};var ma=78,Bu=.225,km=(n,e)=>[[e,18+e],[18+e,e],[n-e,e],[n-e,ma-20-e],[n-20-e,ma-e],[e,ma-e]],Fm=(n,e,t,i)=>[[n+4,e],[n+t,e],[n+t-4,e+i],[n,e+i]];function Ou(n,e){let t=new Map;if(!e)return t;for(let i of["player","enemy"]){let h=function(f,u,d,p){c.push({points:f,color:u,top:d,depth:p})},s=n.find(f=>f.f.side===i);if(!s)continue;let{f:r}=s,a=i==="player";if(a?!Number.isInteger(r.stamina)||!(r.maxStamina>0):!r.mystery)continue;let o=a?438:385,l=a?r.stamina<=1?Wt:qt:"#af96ff",c=[];if(h(km(o,0),"#9e9caf",0,13),h(km(o,3),"#393547",2,2),h(km(o,7),Ln,4,2),h([[11,24],[25,10],[83,10],[63,67],[11,67]],a?l:wt,7,3),a){h([[44,17],[60,17],[48,34],[61,34],[33,60],[40,42],[28,42]],Ln,9,2);let f=127/r.maxStamina;for(let u=0;u<r.maxStamina;u++)h(Fm(91+u*f,52,f-3,9),u<r.stamina?l:"#554d61",6,2);r.stamina<=1&&h(Fm(o-100,17,84,44),l,6,2)}else h([[22,31],[47,37],[66,25],[56,44],[41,53],[33,42]],ki,9,2),h(Fm(90,59,o-123,3),wt,6,2);t.set(r.key,{w:o,layers:c,card:r,player:a,scale:s.scale*.0036})}return t}function Ex(n,{player:e,card:t,w:i}){n.textBaseline="middle",n.textAlign="left",n.fillStyle=ki;let s='"Microsoft YaHei",Arial,sans-serif';e?(n.font="800 31px "+s,n.fillText("\u7CBE\u529B",91,32),n.font="900 50px Consolas,monospace",n.textAlign="center",n.fillText(t.stamina+"/"+t.maxStamina,t.stamina<=1?265:315,40),t.stamina<=1&&(n.fillStyle=Ln,n.font="900 27px "+s,n.fillText(t.stamina===0?"\u8FC7\u70ED":"\u5FAE\u70ED",i-58,40))):(n.font="italic 900 34px Arial,sans-serif",n.fillText("CHALLENGER",92,37))}function Cx(n){let e=new Kt,t=new ci({color:"#585467",metalness:.55,roughness:.42});for(let{points:o,color:l,top:c,depth:h}of n.layers){let f=new Ss(o.map(([v,m])=>new De(v-n.w/2,ma/2-m))),u=new Ws(f,{depth:h,bevelEnabled:!1}),d=new on({color:l,toneMapped:!1}),p=new Jt(u,[d,t]);p.position.z=c-h,e.add(p)}let i=document.createElement("canvas");i.width=n.w*2,i.height=ma*2;let s=i.getContext("2d");s.scale(2,2),Ex(s,n);let r=new Ei(i);r.colorSpace=Rn;let a=new Jt(new hn(n.w,ma),new on({map:r,transparent:!0,depthWrite:!1,toneMapped:!1}));return a.position.z=9.5,e.add(a),e.scale.setScalar(n.scale),e.rotation.x=-.095,e}function Rx(n,e,t,i,s){n.save(),n.translate(t,i),n.scale(s*e.scale,s*e.scale),n.translate(-e.w/2,-ma/2);function r(a,o,l){n.fillStyle=o,n.beginPath(),a.forEach(([c,h],f)=>{f===0?n.moveTo(c,h+l):n.lineTo(c,h+l)}),n.closePath(),n.fill()}for(let{points:a,color:o,depth:l,top:c}of e.layers)r(a,"#393545",(l-c)*.48),r(a,o,-c*.48);n.translate(0,-3),Ex(n,e),n.restore()}var Ew='Consolas,"Courier New",monospace',uc='"Arial Black","Microsoft YaHei",Arial,sans-serif',Zt={x:-.08,y:.5,z:-.12,pitch:-.2,yaw:.54,roll:.25,scale:1.4,widthScale:1.14},gs=new O(0,0,1).applyEuler(new Ai(Zt.pitch,Zt.yaw,Zt.roll)),ga={width:6.4,y:-2.16},hc=1.16,_o={yaw:-.31,z:.86},Cw=[{x:-4.83,y:-.55,z:-2.22,roll:.2,yaw:.17,scale:.95},{x:-3.15,y:-.01,z:-1.78,roll:.19,yaw:.18,scale:1.03},{mounted:!0,x:Zt.x-.07,y:Zt.y+.07,z:1,roll:Zt.roll,yaw:Zt.yaw+_o.yaw,scale:Zt.scale*hc},{x:3.02,y:.89,z:-1.68,roll:.28,yaw:.16,scale:1.06},{x:4.7,y:.91,z:-2.18,roll:.26,yaw:.14,scale:.94}];function va(n,e){return Cw[2+n-Math.floor(e/2)]}function dc(n){return{width:n>=4?12.2:n>=2?8.9:7.4,height:6.38}}var Nm=.7;function pc(n,e={}){let t=n.filter(c=>c.side==="player"),i=n.filter(c=>c.side!=="player"),s=!!(e.preview||!i.length),r=[...n],a=(c,h)=>({id:"sealed-"+c+h,key:"sealed-"+c+h,side:c,mystery:!0,name:c==="player"?"\u5F85\u7F16\u961F":"\u6311\u6218\u8005",seriesId:1,rarity:"N",artIndex:0});if(s&&(t.length||r.push(a("player",0)),!i.length)){let c=e.mode==="royale"?4:Rr(e.mode)?3:1;for(let h=0;h<c;h++)r.push(a("enemy",h))}let o=r.filter(c=>c.side==="player"),l=r.filter(c=>c.side!=="player");return r.map((c,h)=>{let f=c.side==="player"?-1:1,u=f<0?o:l,d=u.indexOf(c);if(e.mode==="royale"&&r.length===5){let p=f<0?0:[-2,-1,1,2][d],v=Math.abs(p),m=1.12-v*.99,g=1.03-v*.05,w=-p*.034;return{f:c,x:p*1.51,y:ku(Uu,m,w,g),z:m,scale:g,roll:w,yaw:-p*.105,grounded:Uu}}if(!s&&r.length>6){let p=h<4,v=h%4;return{f:c,x:(v-1.5)*1.91*(p?1:-1),y:(p?-.2:1.6)+Math.sin(Math.PI*v/3)*(p?-.06:.06),z:.3,scale:.69,roll:(v-1.5)*(p?.034:-.034),yaw:.025*(v-1.5)}}return u.length===1||d===0?{f:c,x:f*(u.length===1?2.05:1.83),y:!s&&u.length>1?.44:.14,z:.53,scale:u.length===1?1.4:1.2,roll:f*.055,yaw:-f*.19}:{f:c,x:f*(d===1?3.03:3.58),y:s?d===1?.54:-.64:d===1?1.64:.02,z:-.54-d*.13,scale:s?.83:.69,roll:f*(d===1?.09:.16),yaw:-f*.29}})}function zu(n,e,t){return .32+(t?0:.04*Math.sin(n*1.55+e*2.3))}function Hu(n,e){return Rr(e)?["player","enemy"].map(t=>n.find(i=>i.side===t)).filter(Boolean):n}function Gu(n,e,t=!1){return t&&n===5?e?{width:3.65,height:4.75}:{width:9.3,height:4.05}:t&&n>2?e?{width:3.2,height:6.08}:{width:4.85,height:3.25}:e?{width:n>2?3:1.84,height:t?5.32:4.67}:{width:n>2?4.6:3.46,height:2.43}}function Mo(n,e,t,i,s,r){let a=Math.sin(e),o=t*(1.085*Math.cos(e)+.775*Math.abs(a));return{x:s/2+i*(n.x+t*1.085*a),y:r/2+i*(o-n.y)}}var Wu=[[-1,-1],[1,-1],[1,1],[-1,1]];function qu(n,e){let t=n.map(([s])=>s),i=n.map(([,s])=>s);return{corners:n,depth:e,left:Math.min(...t),right:Math.max(...t),top:Math.min(...i),bottom:Math.max(...i)}}function Xu(n,e,t,i=!1){let s=n.filter(({f:a})=>e.includes(a.key)).sort((a,o)=>a.x-o.x||a.y-o.y),r=0;return n.map(a=>{let o=s.indexOf(a);if(a.grounded){if(!t)return a;let h=o>=0,f=h?(o-.5)*1.62:(r++-1)*1.08,u=h?1.28:-1.3,d=h?.88:.61,p=-f*.025;return{...a,x:f,z:u,scale:d,roll:p,yaw:-f*.06,grounded:Um,y:ku(Um,u,p,d)}}if(o>=0){let h=o===0?-1:1;return{...a,x:h*(t?.095:.84),y:t?-h*(i?1.46:1.135):0,z:.17,scale:1,yaw:-h*.05,roll:h*.026}}let l=r%2===0?-1:1,c=Math.floor(r++/2);return{...a,x:l*(t?1.16:1.96),y:(1-c)*(t?.93:.77),z:-.22,scale:t?.35:.3,yaw:0,roll:0}})}function bo(n,e){let t=n?.f,i=e?.f;if(!t?.classId||!i?.classId||t.mystery||i.mystery)return{top:"VS",bottom:"\u5BF9\u624B\u5F85\u63ED\u6653",active:!1};let s=n.x>e.x||n.x===e.x&&n.y>e.y,r=Ds[t.classId],a=Ds[i.classId],o=t0(t.classId,i.classId),l=o+(o>1&&t.advantageBonus||0);return{top:s?a+" \u2190 "+r:r+" \u2192 "+a,bottom:(l>1?"\u514B\u5236  \xD7":"\u4F24\u5BB3  \xD7")+l.toFixed(2),active:l>1}}function Ix(n){let e=new Ei(n);return e.colorSpace=Rn,e}function Yi(n,e,t,i,s,r,a,o,l){let c=En(n,new Nu(e,t,i,2,s),r,a,o,l);return c.castShadow=!0,c.receiveShadow=!0,c}function mc(n,e,t){let i=On(n,e),s=i.getContext("2d");return t(s,n,e),Ix(i)}function Rw(n,e,t,i,s,r,a,o=!1){let l=mc(512,112,(c,h,f)=>{c.fillStyle=o?Wt:ki,c.beginPath(),c.moveTo(17,0),c.lineTo(h,0),c.lineTo(h-18,f),c.lineTo(0,f),c.fill(),c.fillStyle=Ln,c.font="900 54px "+uc,c.textBaseline="middle",c.fillText(a,26,f*.5,h-52)});return En(n,new hn(s,r),new on({map:l,transparent:!0,depthWrite:!1,toneMapped:!1}),e,t,i)}function fc(n){return new on({color:n,toneMapped:!1})}function Lx(n,e,t,i,s){n.strokeStyle=s,n.lineWidth=Math.max(2,i*.16),n.beginPath(),n.arc(e,t,i,0,Math.PI*2),n.moveTo(e-i,t),n.lineTo(e+i,t),n.moveTo(e,t-i),n.lineTo(e,t+i),n.stroke()}function Vu(n,e,t,i,s){let r=mc(128,128,o=>{let l=o.createRadialGradient(64,64,4,64,64,62);l.addColorStop(0,"rgba(0,0,0,.9)"),l.addColorStop(.59,"rgba(0,0,0,.60)"),l.addColorStop(1,"rgba(0,0,0,0)"),o.fillStyle=l,o.fillRect(0,0,128,128)}),a=En(n,new hn(i,s),new on({map:r,transparent:!0,depthWrite:!1}),e,-1.73+t*.11,t);return a.rotation.x=-Math.PI/2+.06,a.renderOrder=1,a}function cc(n,e,t,i,s,r,a,o,l){let c=new Ss;[[-e/2+s,-t/2],[e/2-s,-t/2],[e/2,-t/2+s],[e/2,t/2-s],[e/2-s,t/2],[-e/2+s,t/2],[-e/2,t/2-s],[-e/2,-t/2+s]].forEach(([d,p],v)=>v?c.lineTo(d,p):c.moveTo(d,p)),c.closePath();let f=new Ws(c,{depth:i,bevelEnabled:!0,bevelThickness:.018,bevelSize:.018,bevelSegments:2});f.translate(0,0,-i/2);let u=En(n,f,r,a,o,l);return u.castShadow=u.receiveShadow=!0,u}function Bm(n,e,t,i=2.3,s=vo(Cs,.58)){let r=new Kt;r.position.y=t,r.rotation.set(.2,-.12,0),n.add(r);let a=new ci({color:Ln,roughness:.66,metalness:.34});return Yi(r,e,.22,i,.055,a,0,-.18,0),Yi(r,e*.9,.22,i*.88,.038,s,0,.035,-.04),r}function Pw(){return mc(512,768,(n,e,t)=>{n.fillStyle=Ln,n.fillRect(0,0,e,t),n.strokeStyle="#3a2e58",n.lineWidth=5;for(let i=-3;i<11;i++)n.beginPath(),n.moveTo(i*69,0),n.lineTo(i*69-215,t),n.stroke();n.save(),n.translate(83,570),n.rotate(-Math.PI/2),n.fillStyle=ki,n.font="italic 900 74px "+uc,n.fillText("PRISM",0,0),n.fillStyle=qt,n.font="700 20px "+Ew,n.fillText("COLLECTOR   /   ARCHIVE",3,35),n.restore(),Lx(n,56,693,16,Wt),n.lineWidth=3,n.strokeStyle=qt,n.beginPath(),n.moveTo(87,693),n.lineTo(174,693),n.stroke()})}function Iw(n){let e=new Kt;e.position.set(Zt.x,Zt.y,Zt.z),e.rotation.set(Zt.pitch,Zt.yaw,Zt.roll),e.scale.setScalar(Zt.scale),e.scale.x*=Zt.widthScale,n.add(e);let t=Jv(),i=vo(8293015,.39);i.bumpMap=t,i.bumpScale=.018;let s=vo(11451332,.24),r=vo(Cs,.44),a=new ci({color:Ln,roughness:.71,metalness:.22}),o=[fc(Wt),fc(wt)];cc(e,1.93,2.65,.69,.2,r,0,0,0);for(let h of[-1,1]){cc(e,1.99,2.72,.14,.21,i,0,0,h*.36);for(let f=0;f<6;f++)Yi(e,.025,.068,.45,.01,a,h*.976,-.78+f*.23,0)}cc(e,1.67,2.4,.065,.15,s,0,0,.435),cc(e,1.59,2.32,.07,.13,a,0,0,.48),En(e,new hn(1.26,2.02),new on({map:Pw(),toneMapped:!1}),0,0,.541);for(let h of[-1,1]){for(let f=0;f<5;f++){let u=Yi(e,.16,.024,.014,.004,r,h*.84,h*(.42+f*.082),.446);u.rotation.z=-.52}Yi(e,.04,.58,.13,.009,i,h*1.004,.53,-.12)}cc(e,2.02,.4,.81,.13,i,0,1.12,0),Yi(e,1.81,.038,.05,.01,r,0,.88,.53);for(let h of[-1,1])Yi(e,.038,.09,.84,.012,a,h*.994,.89,0),Yi(e,.045,.2,.58,.016,r,h*1.005,-.72,0);let l=new Gs(.072,.072,.022,16),c=new Gs(.031,.031,.013,6);for(let h of[-1,1])for(let f of[-1,1])En(e,l,r,h*.853,f*1.166,.445).rotation.x=Math.PI/2,En(e,c,a,h*.853,f*1.166,.462).rotation.x=Math.PI/2;for(let h=0;h<3;h++)Yi(e,.086,.23,.022,.008,o[h%2],.28+h*.146,-.9,.555).rotation.z=-.45;return e}function gc(n,e){return{x:(n-1.5)*2.04,y:(n-1.5)*.21,z:n===e?.42:-.16}}function Dx(n,e,t){let i=new mt(ki),s=e.map((o,l)=>{let c=gc(l,-1),h=new mt(fa[o.id-1]||Wt),f=vo(Cs,.58);f.emissive.copy(h);let u=Bm(n,2.11,c.y-1.5,1.65,f);u.position.x=c.x,u.rotation.y=-.18;let d=new on({color:ki,toneMapped:!1}),p=new hn(1.14,.203);En(u,p,d,0,-.16,.84);let v=mc(360,64,g=>{Lx(g,34,32,13,Ln),g.fillStyle=Ln,g.font="900 37px "+uc,g.fillText("0"+o.id+"  /  "+o.price,68,46,262)});En(u,p,new on({map:v,transparent:!0,depthWrite:!1,toneMapped:!1}),0,-.16,.844);let m=+(o.id===t);return d.color.lerpColors(i,h,m),f.emissiveIntensity=.12*m,{id:o.id,accent:h,stock:d,top:f,amount:m,previous:m}}),r=.24,a=r;return{select(o){if(o!==t){t=o,a=0;for(let l of s)l.previous=l.amount}},update(o,l){if(a===r)return;a=l?r:Math.min(r,a+o);let c=_i(a/r);for(let h of s)h.amount=zn(h.previous,+(h.id===t),c),h.stock.color.lerpColors(i,h.accent,h.amount),h.top.emissiveIntensity=.12*h.amount}}}function Lw(n){let e=Bm(n,9.8,-1.72,4.4);e.scale.x=.86;let t=[[[-4.36,.16,1.62],[-3.84,.16,1.91],[3.83,.16,1.91],[4.36,.16,1.62]]];br(e,t,wt).material.toneMapped=!1,Yi(e,7.7,.036,.018,.005,fc(qt),0,-.075,2.205);for(let i=0;i<5;i++){let s=Yi(e,.13,.063,.02,.005,fc(Wt),-.48+.23*i,-.17,2.21);s.rotation.z=-.26}for(let i of[-1,1])Yi(e,1.18,.036,.025,.006,fc(i<0?wt:Wt),i*3.04,-.14,2.21);return e}function Dw(n){let e=mc(144,184,i=>{i.shadowColor="rgba(42,54,76,0.46)",i.shadowBlur=9,i.fillStyle="rgba(47,59,76,0.23)",i.fillRect(18,19,108,146)}),t=En(n,new hn(2.07,2.71),new on({map:e,transparent:!0,depthWrite:!1}),.034,-.05,-.11);return t.raycast=()=>{},t}function Px(n,e,t,i,s,r=[]){return i.map((a,o)=>{let l=va(o,i.length),c=(s-l.z)/s,h={...l,x:l.x*c,y:l.y*c,scale:l.scale*c},f=r[o]??da(t,a,{printWidth:t.tableWidth,fullBack:!1});return f.userData.card=a,f.userData.index=o,f.userData.slot=h,f.userData.focus=0,l.mounted?(h.scale=hc,f.scale.set(hc/Zt.widthScale,hc,hc),f.position.set(0,0,_o.z),f.rotation.set(0,_o.yaw,0),e.add(f),f):(f.rotation.set(-.026,h.yaw,h.roll),f.scale.setScalar(h.scale),f.position.set(h.x,h.y,h.z),r[o]||Dw(f),n.add(f),f)})}function Ux(n,e,t){let i=new Kt,s=Vu(i,0,0,6.7,2.2);s.position.set(.08,ga.y-.31,-.3),s.rotation.x=-1.12,s.material.opacity=.4;let r=Bm(i,ga.width,ga.y);r.rotation.y=.12;let a=Vu(r,Zt.x,.01,3.65,1.5);a.position.y=.152;let o=Rw(r,-1.44,-.15,1.16,1.14,.15,"PRISM  /  05");o.rotation.x=-.04;let l=Iw(i),c=new Kt;return i.add(c),{root:i,cassette:l,base:r,cards:Px(c,l,n,e,t),refill(h,f=[]){let u=new Kt;c.add(u);let d=f.map((p,v)=>{let m=this.cards[p];return m&&m.userData.slot.mounted===va(v,h.length).mounted?m:null});for(let p of this.cards)d.includes(p)||u.attach(p);return this.cards=Px(c,l,n,h,t,d),u}}}function Uw(){let n=On(650,350),e=n.getContext("2d"),t=Ix(n),i="";function s(r,a){let o=bo(r,a),l=o.top+o.bottom;l!==i&&(i=l,e.clearRect(0,0,650,350),e.textAlign="center",e.fillStyle=Ln,e.beginPath(),e.moveTo(66,39),e.lineTo(641,39),e.lineTo(583,254),e.lineTo(8,254),e.fill(),e.strokeStyle=wt,e.lineWidth=5,e.stroke(),e.fillStyle=o.active?Wt:ki,e.font="italic 900 "+(o.top==="VS"?177:95)+"px "+uc,e.fillText(o.top,326,216,560),e.fillStyle=o.active?Wt:qt,e.fillRect(80,255,485,65),e.fillStyle=Ln,e.font="900 40px "+uc,e.fillText(o.bottom,325,303,460),t.needsUpdate=!0)}return{map:t,update:s}}function kx(n,e,t={}){let i=new Kt,s=new Kt;i.add(s);let r=pc(e,t),a=new Map,o=t.mode==="royale"&&r.length===5,l=!t.compact||o?Lw(i):null;o&&(l.position.y=Uu.y);let c=Ou(r,t.preview),h=t.compact?null:Uw();if(h){let v=En(i,new hn(1.67,.94),new on({map:h.map,transparent:!0,depthWrite:!1,toneMapped:!1}),0,.15,.14);o?(v.position.set(0,1.83,0),v.scale.setScalar(.8)):r.length>6&&(v.scale.setScalar(.67),v.position.set(0,Nm,.12))}let f=r.length>2?n.tableWidth:Math.min(1536,n.detailWidth);for(let[v,m]of r.entries()){let{f:g,x:w,y:M,z:x,roll:P,scale:S,yaw:b}=m,T=da(n,g,{printWidth:f,backFacing:!!g.mystery,fullBack:!1});s.add(T),T.position.set(w,M,x),T.rotation.set(-.018,b+(g.mystery?Math.PI:0),P),T.scale.setScalar(S),T.userData.index=g.mystery?-1:v;let y=null;if((t.preview||o)&&l&&!t.compact){let N=l.worldToLocal(new O(w,l.position.y,x));y=Vu(l,N.x,N.z,2.4*S,1.05*S),y.rotation.x=-Math.PI/2,y.position.y=.15,y.material.opacity=.29,T.traverse(B=>{B.castShadow=!1})}else l&&!t.compact&&(y=Vu(s,w,x,2.1*S,1.16*S));let _=br(T,[[[.7,.92,.068],[.51,.71,.068],[.53,.55,.068],[.32,.36,.068],[.38,.12,.068],[.15,-.02,.068]],[[.53,.55,.068],[.3,.61,.068],[.18,.53,.068]],[[-.68,-.41,.068],[-.46,-.26,.068],[-.49,-.13,.068],[-.31,-.01,.068]]],16742523,.4),A=br(T,[yo,...ic].map(N=>N.map(([B,V])=>[B,V,.1])),qt,.78);A.visible=!1,_.visible=!1;let L=null,D=1.085*S+Bu;c.has(g.key)&&(L=Cx(c.get(g.key)),s.add(L),L.position.set(w,M+zu(0,v,!0)-D,x+.16)),a.set(g.key,{card:T,slot:m,shadow:y,cracks:_,ward:A,yaw:b,tag:L,tagOffset:D,home:T.position.clone(),scale:S,angle:P,hp:g.hp||1,totalHp:g.hp||1})}let u=r.find(v=>v.f.side==="player"),d=r.find(v=>v.f.side==="enemy");h?.update(u,d);function p(v,m){for(let[g,w]of r.entries()){let{card:M,tag:x,tagOffset:P}=a.get(w.f.key);M.position.y=w.y+zu(v,g,m),x&&(x.position.y=M.position.y-P)}}return{root:i,board:s,floor:l,entries:a,slots:r,matchup:h?.update,floatPreview:t.preview?p:null}}function Fx(n){let e=Mr(3549),t=184,i=[],s=new Float32Array(t),r=new Float32Array(t),a=new Float32Array(t*3),o=new Float32Array(t*3),l=new Float32Array(t),c=new Float32Array(t),h=new en;for(let[Me,Ee,C]of[["position",a,3],["color",o,3],["scale",l,1],["shape",c,1]])h.setAttribute(Me,new Gn(Ee,C).setUsage(Al));for(let Me=0;Me<t;Me++)a[Me*3+2]=-50,i[Me]=Mn();let f=new Gt({vertexShader:["attribute vec3 color; attribute float scale, shape; varying vec3 vColor; varying float vShape;","uniform float px;void main(){vColor=color;vShape=shape;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=max(.01,scale*px);}"].join(`
`),fragmentShader:["varying vec3 vColor;varying float vShape;void main(){vec2 p=abs(gl_PointCoord-.5)*2.;","vec2 q=gl_PointCoord-.5;float angle=vShape*3.14-.65;vec2 u=mat2(cos(angle),-sin(angle),sin(angle),cos(angle))*q;","float blade=1.-smoothstep(.045,.135,abs(u.x+u.y*.19));float cut=1.-smoothstep(.31,.52,abs(u.y));","float dotCore=1.-smoothstep(.12,.48,abs(q.x)+abs(q.y));float a=vShape>.82?dotCore:blade*cut;","a*=1.-smoothstep(.78,1.,length(p));if(a<.0001)discard;gl_FragColor=vec4(vColor*1.85,a);}"].join(`
`),transparent:!0,depthWrite:!1,blending:gi,uniforms:{px:{value:1}}}),u=new jo(h,f);u.frustumCulled=!1,u.renderOrder=5,n.add(u);let d=0;function p(Me,Ee=Wt,C=44,F=1,ne=0,fe=null){let se=new mt(Ee);for(let $e=0;$e<C;$e++){let ye=d++%t,I=e()*Mi,E=(.6+e()*2.9)*F,j=i[ye];if(j.set(Math.cos(I)*E,Math.sin(I)*E+ne,(e()-.12)*2.8),fe){let ge=Math.atan2(fe.y,fe.x)+(e()-.5)*(fe.spread??.92);j.set(Math.cos(ge)*E,Math.sin(ge)*E,e()*.9)}a.set([Me.x,Me.y,Me.z+.1],ye*3);let me=e()*.62;o.set([se.r*(1-me)+me,se.g*(1-me)+me,se.b*(1-me)+me],ye*3),l[ye]=3+e()*8,c[ye]=e(),s[ye]=r[ye]=.35+e()*.66}h.attributes.color.needsUpdate=h.attributes.shape.needsUpdate=!0}function v(Me,Ee,C,F,ne){p(Me,C,F,ne,0,Ee)}let m=new en().setFromPoints([Mn(),Mn()]),g=new lr({color:wt,transparent:!0,opacity:0,depthWrite:!1,blending:gi}),w=new qa(m,g);w.frustumCulled=!1,n.add(w);let M=0,x=new Gt({uniforms:{tint:{value:new mt},life:{value:0}},vertexShader:"varying vec2 vUv; void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:["varying vec2 vUv;uniform vec3 tint;uniform float life;void main(){","float cross=vUv.y-.5;float r=abs(cross)*2.;float flare=pow(max(0.,1.-r),3.2);float runner=fract(vUv.x*6.-life*2.5);","float stripe=exp(-61.*abs(cross-.14*sin(vUv.x*9.+life*3.)))*(.48+.52*step(.22,runner));","float ribbon=exp(-100.*abs(cross+.30-.08*vUv.x));float taper=pow(max(0.,sin(3.14159*vUv.x)),.22);float a=(flare+stripe*.83+ribbon*.62)*taper*life;","a*=smoothstep(0.,.06,min(vUv.x,1.-vUv.x))*(1.-smoothstep(.82,1.,r));","if(a<.0001)discard;gl_FragColor=vec4(mix(tint,vec3(1.),flare*.8)*2.2,a);}"].join(`
`),transparent:!0,depthWrite:!1,blending:gi,side:qn}),P=new Jt(new hn(1,1),x);P.renderOrder=4,n.add(P);let S=.38;function b(Me,Ee,C,F=.3,ne=.38){let fe=w.geometry.attributes.position;fe.setXYZ(0,Me.x,Me.y,Me.z+.12),fe.setXYZ(1,Ee.x,Ee.y,Ee.z+.12),fe.needsUpdate=!0,g.color.set(C).multiplyScalar(2.2),g.opacity=1,M=S=ne,P.position.lerpVectors(Me,Ee,.5),P.position.z+=.14,P.rotation.z=Math.atan2(Ee.y-Me.y,Ee.x-Me.x),P.scale.set(Math.hypot(Ee.y-Me.y,Ee.x-Me.x),F,1),x.uniforms.tint.value.set(C),x.uniforms.life.value=1;let se=Mn();for(let $e=0;$e<13;$e++)p(se.lerpVectors(Me,Ee,$e/12),C,2,.21)}let T=[!1,!0].map(Me=>{let Ee=new en,C=new Gn(new Float32Array(12e3*3),3).setUsage(Al),F=new Gn(new Float32Array(12e3*4),4).setUsage(Al);Ee.setAttribute("position",C),Ee.setAttribute("ink",F),Ee.setDrawRange(0,0);let ne=new Jt(Ee,new Gt({uniforms:{inkGain:{value:Me?2.35:1}},vertexShader:`attribute vec4 ink; varying vec4 vInk;
        void main() { vInk=ink; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec4 vInk; uniform float inkGain;
        void main() { gl_FragColor=vec4(vInk.rgb * inkGain, vInk.a);
        #include <colorspace_fragment>
        }`,blending:Me?gi:ts,transparent:!0,depthTest:!1,depthWrite:!1,side:qn,forceSinglePass:!0}));return ne.frustumCulled=!1,ne.renderOrder=Me?9:8,n.add(ne),{geometry:Ee,positions:C,colors:F,count:0}}),y=new mt,_=Mn(),A=Mn();function L(Me,Ee=1,C=0,F=null){let ne=F&&new Qt().copy(n.matrixWorld).invert().multiply(F.matrixWorld),fe=Math.cos(C),se=Math.sin(C);return($e,ye,I,E,j=!1,me=!1)=>{if(E<.005)return;y.set(ye);let ge=T[Number(me)];function ue(He,Fe){ne?_.set(He,Fe,.18).applyMatrix4(ne):_.set(Me.x+Ee*(He*fe-Fe*se),Me.y+Ee*(He*se+Fe*fe),Me.z+.31),ge.positions.setXYZ(ge.count,_.x,_.y,_.z),ge.colors.setXYZW(ge.count++,y.r,y.g,y.b,E)}for(let He=1;He<$e.length&&!(ge.count+6>ge.positions.count);He++){let[Fe,pt]=$e[He-1],[ct,Ce]=$e[He];if(j)He>1&&(ue(...$e[0]),ue(Fe,pt),ue(ct,Ce));else{let Ne=Math.hypot(ct-Fe,Ce-pt)||1,Ge=(pt-Ce)*I/(2*Ne),ut=(ct-Fe)*I/(2*Ne);ue(Fe+Ge,pt+ut),ue(Fe-Ge,pt-ut),ue(ct+Ge,Ce+ut),ue(Fe-Ge,pt-ut),ue(ct-Ge,Ce-ut),ue(ct+Ge,Ce+ut)}}}}function D(Me,Ee,C,F,ne,fe){if(F<=0||F>1)return;A.lerpVectors(Me,Ee,F),A.z=Math.max(Me.z,Ee.z);let se=Math.hypot(Ee.x-Me.x,Ee.y-Me.y)/Math.max(.01,fe);Tu(L(A,fe,Math.atan2(Ee.y-Me.y,Ee.x-Me.x)),C,F,ne,se)}let N=Array.from({length:2},()=>{let Me=new Gt({uniforms:{tint:{value:new mt},life:{value:0}},vertexShader:x.vertexShader,fragmentShader:`varying vec2 vUv;uniform vec3 tint;uniform float life;
        void main(){float x=vUv.x;float taper=max(0.,sin(3.14159*x));
        float d=abs(vUv.y-.19-.62*taper);
        float blade=1.-smoothstep(.009,.055*taper+.011,d);
        float glow=exp(-19.*d)*taper;
        float sweep=smoothstep(x-.18,x,.45+2.6*(1.-life));
        float edge=min(min(x,1.-x),min(vUv.y,1.-vUv.y));
        float a=(blade+glow*.55)*life*sweep*taper*smoothstep(0.,.06,edge);
        if(a<.0001)discard;gl_FragColor=vec4(mix(tint,vec3(1.),blade)*1.8,a);}`,transparent:!0,depthWrite:!1,depthTest:!1,blending:gi}),Ee=new Jt(P.geometry,Me);return Ee.renderOrder=7,Ee.visible=!1,n.add(Ee),Ee}),B=0;function V(Me,Ee,C,F){let ne=N[B++%N.length];ne.position.copy(Me),ne.position.z+=.28,ne.rotation.z=Ee,ne.scale.set(F*1.9,F*.65,1),ne.material.uniforms.tint.value.set(C),ne.material.uniforms.life.value=1,ne.visible=!0}let Q=new Gt({uniforms:{tint:{value:new mt},life:{value:0}},vertexShader:"varying vec2 vUv;void main(){vUv=(uv-.5)*1.25;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:["varying vec2 vUv;uniform vec3 tint;uniform float life;uniform float diamond;void main(){float r=mix(length(vUv),abs(vUv.x)+abs(vUv.y),diamond)*2.;","float angle=atan(vUv.y,vUv.x);float arc=step(.27,fract(angle*1.59+life*.15));float outer=exp(-90.*abs(r-.87))*mix(.22,1.,arc);","float flare=exp(-17.*abs(r-.85));float inner=exp(-124.*abs(r-.70))*arc;","float a=life*(outer+.32*flare+inner*.62)*(1.-smoothstep(.95,1.23,r));","if(a<.0001)discard;gl_FragColor=vec4(tint*2.+.45,a);}"].join(`
`),transparent:!0,depthWrite:!1,blending:gi});Q.uniforms.diamond={value:0};let H=new Jt(new hn(1.25,1.25),Q);H.renderOrder=4,n.add(H);let te=0,oe=1,_e=ec.map(Me=>{let Ee=new en,C=[],F=(fe,se)=>C.push(Me[fe][0]*.105,Me[fe][1]*.091,se);for(let fe=1;fe<Me.length-1;fe++)F(0,.01),F(fe,.01),F(fe+1,.01),F(0,-.01),F(fe+1,-.01),F(fe,-.01);for(let fe=0;fe<Me.length;fe++){let se=(fe+1)%Me.length;F(fe,.01),F(fe,-.01),F(se,-.01),F(fe,.01),F(se,-.01),F(se,.01)}Ee.setAttribute("position",new Lt(C,3)),Ee.computeVertexNormals();let ne=new zr(Ee,new ws({metalness:.36,roughness:.13,clearcoat:.82,clearcoatRoughness:.09,transparent:!0,opacity:.73,side:qn,depthWrite:!1,forceSinglePass:!0}),20);return ne.frustumCulled=!1,ne.visible=!1,n.add(ne),ne}),ze=[],Re=new An,ee=0;function G(Me,Ee){ze.length=0,ee=.88;for(let C of _e){C.visible=!0;for(let F=0;F<C.count;F++){let ne=e()*Mi,fe=1.1+e()*4.2,se=new mt(Au(Ee,ze.length));C.setColorAt(F,se),ze.push({mesh:C,i:F,p:Me.clone().add(Mn((e()-.5)*.57,(e()-.5)*.82,.22)),v:Mn(Math.cos(ne)*fe,Math.sin(ne)*fe+.55,e()*1.7),r:e()*7,spin:7+e()*13,color:se,s:[.46+e()*1.4,.42+e()*.82,.52+e()*.88]})}C.instanceColor.needsUpdate=!0}}function le(Me,Ee,C=2.4,F="ring"){Q.uniforms.diamond.value=+(F==="diamond"),H.userData.flat=F==="ground",H.position.copy(Me),H.position.z+=.21,oe=C,te=.53,Q.uniforms.tint.value.set(Ee)}let de=[];for(let Me of[wt,si,Wt]){let Ee=br(n,[bm(1.48,2.15,.09,0),bm(1.41,2.08,.08,.005)],Me,.66);Ee.visible=!1,de.push(Ee)}let pe=0;function Ie(Me,Ee,C,F=wt,ne=!1){pe=.48,de.forEach((fe,se)=>{fe.visible=!ne||!se,fe.userData.active=fe.visible,fe.material.color.set(se===0?F:se===1?qt:si),fe.position.copy(Me),fe.position.y+=se*.19,fe.position.z+=.16+se*.02,fe.rotation.z=C+se*.078,fe.scale.setScalar(Ee)})}function st(Me,Ee){for(let F of T){if(F.geometry.setDrawRange(0,F.count),F.count)for(let ne of[F.positions,F.colors])ne.clearUpdateRanges(),ne.addUpdateRange(0,F.count*ne.itemSize),ne.needsUpdate=!0;F.count=0}for(let F of N){let ne=F.material.uniforms.life;ne.value=Math.max(0,ne.value-Me*3.8),F.visible=ne.value>0}let C=!1;for(let F=0;F<t;F++){if(s[F]<=0)continue;C=!0,s[F]-=Me;let ne=i[F],fe=F*3;a[fe]+=ne.x*Me,a[fe+1]+=ne.y*Me,a[fe+2]+=ne.z*Me,ne.y-=Me*2.6,ne.multiplyScalar(Math.exp(-Me*1.4)),l[F]=s[F]>0?(3+c[F]*10)*Ut(s[F]/r[F]*2,0,1):0}if(C&&(h.attributes.position.needsUpdate=h.attributes.scale.needsUpdate=!0),M=Math.max(0,M-Me),g.opacity=M/S,P.visible=M>0,x.uniforms.life.value=Math.sqrt(M/S),te=Math.max(0,te-Me),H.visible=te>0,H.scale.setScalar(oe*(1-(te/.53)**2)),H.userData.flat&&(H.scale.y*=.35),Q.uniforms.life.value=te/.53,pe=Math.max(0,pe-Me),de.forEach((F,ne)=>{F.visible=pe>0&&F.userData.active,F.material.opacity=(.36+ne*.12)*pe/.48}),ee>0){ee=Math.max(0,ee-Me);for(let F of _e)F.visible=ee>0,F.material.opacity=.73*Math.min(1,ee*4);for(let F of ze){F.p.addScaledVector(F.v,Me),F.v.y-=Me*3.2,Re.position.copy(F.p);let ne=.88-ee,fe=F.r+ne*F.spin;Re.rotation.set(fe,F.i+ne*F.spin*.7,fe*.63),Re.scale.set(...F.s),Re.updateMatrix(),F.mesh.setMatrixAt(F.i,Re.matrix),F.mesh.setColorAt(F.i,y.copy(F.color).multiplyScalar(.6+1.54*tc(fe)))}for(let F of _e)F.instanceMatrix.needsUpdate=!0,F.instanceColor.needsUpdate=!0}f.uniforms.px.value=Ee}function xt(){for(let Me of T)Me.count=0,Me.geometry.setDrawRange(0,0);for(let Me of N)Me.material.uniforms.life.value=0;s.fill(0),l.fill(0),h.attributes.scale.needsUpdate=!0,M=te=pe=ee=0;for(let Me of _e)Me.visible=!1}return{burst:p,beam:b,shock:le,sparks:v,slash:V,projectile:D,inkAt:L,shatter:G,afterimage:Ie,reset:xt,update:st}}var Om=new Map;function Dn(n,e,t,i,s,r,a=0){n.save(),n.translate(e,t),n.rotate(a),n.scale(i,s);let o=n.createRadialGradient(0,0,0,0,0,1);for(let[l,c]of r)o.addColorStop(l,c);n.fillStyle=o,n.fillRect(-1,-1,2,2),n.restore()}function vc(n){if(Om.has(n))return Om.get(n);let e=document.createElement("canvas");e.width=384,e.height=256;let t=e.getContext("2d");if(t.globalCompositeOperation="lighter",n==="impact"){let i=[[0,"#ffffff"],[.2,"#fffaffd8"],[.54,"#e8ddff64"],[1,"#d7cfff00"]],s=[[0,"#ffffff"],[.28,"#fffffff2"],[.66,"#fff8ff5a"],[1,"#ffffff00"]];Dn(t,192,128,152,120,i),Dn(t,192,128,191,15,s,-.07),Dn(t,192,128,98,7,s,-.92),Dn(t,192,128,48,45,s)}else if(n==="curse"){t.globalCompositeOperation="source-over";let i=[[0,"#180630e0"],[.46,"#391368a8"],[.78,"#551c914d"],[1,"#260a4700"]],s=[[0,"#4c145acc"],[.52,"#7d207c70"],[1,"#310a4400"]];Dn(t,192,242,204,56,i),Dn(t,118,232,134,48,s,-.14),Dn(t,266,232,134,48,s,.14);for(let r of[-1,1]){let a=192+r*168;Dn(t,a,142,54,130,i),Dn(t,a-18*r,206,56,74,s,r*.22),Dn(t,a-10*r,76,40,74,i,-r*.15)}Dn(t,192,10,174,24,[[0,"#300f5988"],[.65,"#3b146e38"],[1,"#20083c00"]])}else if(n==="curseGlow"){let i=[[0,"#9e5eff96"],[.44,"#7030ec4c"],[1,"#4f1db800"]],s=[[0,"#e62e8a7e"],[.48,"#a41c6438"],[1,"#68104000"]];Dn(t,192,238,172,42,i),Dn(t,192,248,128,28,s);for(let r of[-1,1]){let a=192+r*166;Dn(t,a,152,34,106,i,r*.06),Dn(t,a-12*r,196,26,62,s,r*.18),Dn(t,a-6*r,94,22,58,i,-r*.12)}}else{let i=n==="buff",s=i?Wt:si,r=i?"#ff9a19":"#884bff",a=[[0,s+"c0"],[.43,r+"85"],[1,r+"00"]],o=[[0,i?"#fff5c5":"#ffc4fc"],[.28,s+"cb"],[1,s+"00"]];Dn(t,192,128,186,76,[[0,s+"46"],[.65,s+"24"],[1,s+"00"]]);for(let l of[-1,1]){let c=192+l*143;Dn(t,c,130,44,117,a),Dn(t,c,128,10,109,o,l*.035),Dn(t,c-l*18,142+l*12,5,66,a,l*.08),Dn(t,c+l*6,112,21,33,o)}}return Om.set(n,e),e}function zm(n){let e=new Ei(vc(n));return e.colorSpace=Rn,new on({map:e,transparent:!0,depthWrite:!1,blending:n==="curse"?ts:gi,toneMapped:!1})}var kw=2.04,Fw=1.43,Yu=n=>n==="curse"||n==="curseGlow"?[1.62,2.24]:[kw,Fw];function Nx(n,e,t){return{y:(n==="buff"?1:-1)*(t?-.05:-.74+1.52*e),opacity:t?.6:Math.min(1,.32+e*6,(1-e)*4)}}function Vm(n,e,t,i,s,r,a,o=0){if(e==="curse"){let[f,u]=Yu("curse"),d=i?.85:.74+.26*Math.sin(o*5.2);n.save(),n.scale(s/1.55,r/2.17),n.globalCompositeOperation="source-over",n.globalAlpha*=a,n.drawImage(vc("curse"),-f/2,-u/2,f,u),n.globalCompositeOperation="lighter",n.globalAlpha*=d,n.drawImage(vc("curseGlow"),-f/2,-u/2,f,u),n.restore();return}let l=Nx(e,t,i),[c,h]=Yu(e);n.save(),n.scale(s/1.55,r/2.17),n.globalCompositeOperation="lighter",n.globalAlpha*=l.opacity,n.drawImage(vc(e),-c/2,-l.y-h/2,c,h),n.restore()}function Hm(n,e,t,i,s,r=0){let a=e==="curse",o=n.userData.statusInk??={};if(a){let h=s>.005;if(!h&&!o.curse&&!o.curseGlow)return;for(let[f,u,d,p]of[["curse",7,.1,1],["curseGlow",10,.13,i?.85:.74+.26*Math.sin(r*5.2)]]){let v=o[f];if(!v){if(!h)continue;v=o[f]=new Jt(new hn(...Yu(f)),zm(f)),n.add(v),v.renderOrder=u}v.visible=h,v.position.set(0,0,d),v.material.opacity=s*p}return}let l=o[e];l||(l=o[e]=new Jt(new hn(...Yu(e)),zm(e)),n.add(l),l.renderOrder=12);let c=Nx(e,t,i);l.visible=t<1,l.position.set(0,c.y,.12),l.material.opacity=c.opacity}function Bx(n,e,t,i,s){n.save(),n.globalCompositeOperation="lighter",n.globalAlpha*=s,n.drawImage(vc("impact"),e-i/2,t-i/3,i,i*2/3),n.restore()}function Ox(n,e,t,i,s,r){let a=n.impactLight;!a&&r>0&&(a=n.impactLight=new Jt(new hn(1,2/3),zm("impact")),a.material.depthTest=!1,a.renderOrder=18,n.board.add(a)),a&&(a.visible=r>0,a.material.opacity=r,a.position.set(e,t,i),a.scale.setScalar(s))}var $u=240,So=145,xc=.36,yc=1.15,Nw=[{start:.2,height:3.1,speed:1,drift:-.72,arc:.29,spin:-.44,restitution:.25,exitDelay:.025},{start:.36,height:3.9,speed:4,drift:.46,arc:-.43,spin:.29,restitution:.16,exitDelay:.066},{start:.245,height:4.35,speed:2,drift:.82,arc:.15,spin:.53,restitution:.22,exitDelay:0},{start:.32,height:2.85,speed:2,drift:-.32,arc:-.31,spin:-.24,restitution:.31,exitDelay:.042},{start:.43,height:4.65,speed:3,drift:-.19,arc:.18,spin:.19,restitution:.17,exitDelay:.012}];function Bw(n){let{start:e,height:t,speed:i,drift:s,arc:r,spin:a,restitution:o,exitDelay:l}=n,c=Math.sqrt(i*i+2*So*t),h=(c-i)/So,f=e+h,u=[],d=[],p=f,v=c*o;for(let m=0;m<=Math.ceil(yc*$u);m++){let g=m/$u,w=Math.max(0,g-e),M=g-f,x=M>=0,P,S,b=Math.max(0,1-w/h);if(!x)P=t-i*w-.5*So*w*w,S=a*b;else{for(;v>.35&&g>=p+2*v/So;)p+=2*v/So,v*=o;let y=g-p;P=v>.35?Math.max(0,v*y-.5*So*y*y):0,S=-a/h/31*Math.sin(31*M)*Math.exp(-21*M)}let T=b*b;if(u.push({visible:g>=e,landed:x,distance:P,x:s*T,y:r*T,roll:S,pitch:-.42*S,yaw:.65*S,flash:x?Math.max(0,1-M/.115):0,recoil:x?Math.sin(M*42)*Math.exp(-19*M):0}),m<=Math.ceil(xc*$u)){let y=Math.max(0,g-l);d.push({x:-(1.65+s*.6)*y-4*y*y,y:(4.1+r)*y-1.9*y*y,roll:(a*4.2+.36)*y})}}return{arrival:u,departure:d}}var zx=Nw.map(Bw);function wo(n,e){let t=Wi(n.map(r=>r.id).join("|")),i=t%4,s=t&4?1:3;return n.map((r,a)=>{if(a===e)return zx[4];let o=zx[i];return i=(i+s)%4,o})}function Vx(n,e){return n[Math.min(n.length-1,Math.max(0,Math.round(e*$u)))]}var Ku=(n,e)=>Vx(e.departure,n),Er=(n,e)=>Vx(e.arrival,n);var $i=(n,e,t)=>Math.max(0,Math.min(1,(n-e)/(t-e))),Js=n=>n*n*(3-2*n),xa=-1.19;function Zu(n,e){let t=Js($i(n,.02,.29)),i=$i(n,.285,.54),s=e?$i(n,.58,.815):0,r=Js($i(n,.8,.95)),a=Js($i(n,.285,.38))*(1-r),o=i*i*(2.35-1.35*i),l=Math.sin(s*Math.PI);return{charge:t,head:o,second:s,aftershock:l,release:r,strength:a,pilot:Js($i(n,.22,.38)),tail:.96*r*r,spread:.57+.43*Js($i(n,.32,.54))+.23*l,exposure:Js($i(n,.035,.25))*(1-r),lift:-.065*t*(1-Js($i(n,.285,.37)))+(.34*Js($i(n,.3,.49))+.11*l)*(1-Js($i(n,.69,.95)))}}var Ow=`varying vec2 inkUV;
void main(){inkUV=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,zw=`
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
}`,Vw=`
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
}`,Hw=`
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
}`,Gw=`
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
}`;function Gm(n,e,{smoke:t=!0}={}){let i=Object.fromEntries(["clock","charge","head","tail","pilot","second","exposure","strength","spread","release","overdrive"].map(f=>[f,{value:0}]));i.smokeOpacity={value:Number(t)};function s(f,u=Ow){return new Gt({vertexShader:u,fragmentShader:f,uniforms:i,transparent:!0,depthWrite:!1})}let r=n(new hn(1,1),s(Hw)),a=n(new Gs(1,1,1,40,22,!0),s(Vw,zw)),o=n(new hn(1,1),s(Gw));o.position.set(0,xa,.12);let l=Array.from({length:e?3:2},(f,u)=>{let d=n(new fl(1,.024,6,72),new on({color:u===1?16762880:16770967,transparent:!0,depthWrite:!1}));return d.rotation.x=1.32,d});function c(f,u,d,p){i.clock.value=f;for(let w of["charge","head","tail","pilot","second","exposure","strength","spread","release"])i[w].value=u[w];i.overdrive.value=u.aftershock;let v=(e?1.13:1)*(p?.85:1);a.position.set(0,xa,-.61),a.scale.set(v,d,.38),a.visible=u.head>.001&&u.strength>.001;let m=.68;r.position.set(0,xa+(d-m)/2,-.99),r.scale.set(v*(p?3.35:5.7),d+m,1),r.visible=u.exposure>.001;let g=v*(2.85*u.charge+.52*u.strength+.28*u.aftershock);o.scale.set(g,g*.235,1),l.forEach((w,M)=>{let x=[.285,.423,.62][M],P=$i(f,x,x+(M===2?.2:.3));if(w.visible=P>0&&P<1,!w.visible)return;let S=v*(.46+.75*Math.sin(P*1.9));w.position.set(0,xa+d*P*P,-.45),w.scale.set(S,S*.73,S),w.material.opacity=Math.min(1,P*8,(1-P)*5)*.86})}function h(){for(let f of[r,a,o,...l])f.visible=!1}return{draw:c,hide:h}}var Wm=n=>Math.max(0,Math.min(1,n)),Ki=(n,e,t)=>Wm((n-e)/(t-e)),ya=n=>n*n*(3-2*n),Hx=1.5,Ww=1.2,Gx=.3,qm=.92,qx=.95,ju=n=>n.isNew??n.gain==="new",Is=n=>!!(n.didFoilUpgrade||ju(n)&&n.drawnIsFoil),Xm=n=>!!(n.didLimitBreak&&Is(n));function qw(n){if(Xm(n))return[["cutin",qm],["double",1.68]];let e=[];return ju(n)&&e.push(["new",.82]),n.didLimitBreak&&e.push(["ascend",qx]),Is(n)&&e.push(["foil",1.65]),e}function Ym(n,e){let t=n.statStages,i=e==="foil";return{fromAtk:i?t.afterBreakAtk:t.beforeAtk,fromHp:i?t.afterBreakHp:t.beforeHp,toAtk:i||e==="double"?t.finalAtk:t.afterBreakAtk,toHp:i||e==="double"?t.finalHp:t.afterBreakHp}}function Wx(n,e,t,i){let s=n.card,r=e==="double",a=e==="foil"||r,o=e==="ascend"||r,l=e==="new",c=e==="cutin",h=a?Ki(t,r?.24:.18,r?.84:.72)**1.75:+!n.hasFoil,f=s.statStages,{fromAtk:u,fromHp:d,toAtk:p,toHp:v}=Ym(s,e),m=ya(Ki(t,.3,r?.68:.74)),g=ya(Ki(t,r?.68:.54,1.2)),w=a?g:o?m:0,M=r?f.afterBreakAtk:u,x=r?f.afterBreakHp:d,P=u+(M-u)*m+(p-M)*w,S=d+(x-d)*m+(v-x)*w,b=o?Zu(t,s.isMaxBreakNow):null,T=l?Math.sin(Math.PI*Ki(t,0,.53)):0,y=o?Math.max(0,1-Math.abs(t-.32)/.065):0,_=ya(Ki(t,.285,.35))*(1-ya(Ki(t,.4,.95))),A=a?ya(Ki(t,.18,.66))*(1-ya(Ki(t,1.2,i))):0,L=a?Ki(t,.85,i):0,D=c?ya(Ki(t,0,.24)):0;return{phase:e,t,length:i,sweep:h,pillar:b,impact:y,charge:D,level:s.didLimitBreak&&(!o||t<.49)?s.prevBreakLevel:s.newBreakLevel,showFoil:a?t>=(r?.68:.57):!!(s.isFoil&&!n.hasFoil),atk:Math.round(P),hp:Math.round(S),statRoll:(a||o)&&(p>u||v>d)?{atk:P,hp:S,progress:w}:null,ascend:o?Ki(t,.3,.94):0,newPulse:l?Ki(t,0,.62):0,lift:(b?.lift??0)+.23*T-.095*D,depth:.42*T+(o?.53*_-.13*b.charge*(1-_)*(1-b.release):0)+.24*A-.16*D,rock:Math.sin(L*Math.PI*2)*.4*Math.sin(Math.PI*L)**.22,push:.065*A+.045*y,shake:.026*y+(l&&["SR","SSR","UR"].includes(s.rarity)?.015*T:0),compact:n.compact}}var Ju=class{constructor({flip:e,frame:t,phase:i,settle:s,done:r}){Object.assign(this,{flip:e,frame:t,phase:i,settle:s,done:r}),this.tracks=[],this.sweeping=!1}get active(){return this.tracks.length>0}setSweeping(e){if(this.sweeping=e,e)return;let t=performance.now();for(let i of this.tracks)i.breakOnly&&!i.current&&(i.start=Math.max(i.start,(t-i.origin)/1e3))}play(e,{compact:t=!1,manual:i=!1,reduced:s=!1,append:r=!1}={}){r||this.finish();let a=this.active,o=performance.now(),l=0,c=e.map(({card:p,index:v})=>{let m=qw(p),g=m.length===0,w=g||m.length===1&&m[0][0]==="new";return{card:p,index:v,origin:o,sequence:m,compact:t,manual:i,ordinaryFlip:g,quickCascade:w,hasFoil:Is(p),cutIn:m[0]?.[0]==="cutin",breakOnly:m[0]?.[0]==="ascend",flipAt:t&&w?l++*.055:0,flipped:!1,current:null}}),h=0;for(let p of c){t&&!p.quickCascade&&(p.flipAt=(l?(l-1)*.055+.3:0)+h++*.115),p.rate=t?.6:1;let v=i||p.ordinaryFlip?0:p.hasFoil&&p.card.foilRevealMode==="reversal"?.32:.15;p.start=p.flipAt+v}let f=-1/0,u=-1/0;for(let p of this.tracks)p.finished||(p.cutIn&&(f=Math.max(f,p.origin+(p.start+qm*p.rate)*1e3)),p.current==="ascend"&&(u=Math.max(u,p.origin+(p.start+qx*p.rate*Hx)*1e3)));for(let p of c)p.cutIn&&(p.start=Math.max(p.start,(Math.max(f,u)-p.origin)/1e3),f=p.origin+(p.start+qm*p.rate)*1e3);this.tracks.push(...c);for(let p of this.tracks)p.breakOnly&&!p.current&&(p.start=Math.max(p.start,(f-p.origin)/1e3));if(s){this.finish();return}if(a){for(let p of c)this.advance(p,0);return}let d=p=>{for(let v of this.tracks)v.cutIn&&this.advance(v,(p-v.origin)/1e3);for(let v of this.tracks)v.cutIn||this.advance(v,(p-v.origin)/1e3);this.tracks.every(v=>v.finished)?this.finish(!1):this.raf=requestAnimationFrame(d)};d(o)}advance(e,t){if(e.finished||t<e.flipAt)return;if(e.flipped||(e.flipped=!0,this.flip(e)),!e.sequence.length){this.settle(e),e.finished=!0;return}let i=t-e.start;if(i<0||this.sweeping&&e.breakOnly&&!e.current){this.frame(e,{...Wx(e,"waiting",0),atk:e.card.statStages.beforeAtk,hp:e.card.statStages.beforeHp,level:e.card.prevBreakLevel});return}for(let[s,r]of e.sequence){let a=s==="ascend"||s==="foil",o=a||s==="double",l=r*e.rate*(a?Hx:1),c=l+(o?Ww+Gx:0);if(i<c){let h=r*Wm(i/l);e.current!==s&&(e.current=s,this.phase(e,s,l/r));let f=Wx(e,s,h,r);o&&(f.statOpacity=Wm((c-i)/Gx)),this.frame(e,f);return}i-=c}this.settle(e),e.finished=!0}finish(e=!0){if(!this.active)return!1;cancelAnimationFrame(this.raf);for(let t of this.tracks)e&&this.flip(t,!0),t.finished||this.settle(t,e);return this.tracks=[],this.done(),!0}};var Si={width:1.65,height:2.34};function Qu(){let n=0,e=0,t=0,i=.3,s=!1;return{open(r,a){n=r-a*1.45,this.select(r)},select(r){e=n,t=r,i=0,s=!1},drag(r){s=!0,n=t-r},update(r,a){a?n=t:s||(i=Math.min(.3,i+r),n=zn(e,t,_i(i/.3)))},slot(r){let a=r-n,o=Math.min(2,Math.abs(a));return{x:a*.67,y:-o*.032,z:-o*.44,yaw:-Ut(a,-1,1)*.15,roll:-Ut(a,-1,1)*.105,scale:1-o*.125}}}}function js(n,e,t,i,s=0){let r=Math.cos(s),a=Math.sin(s);return(o,l,c,h,f=!1,u=!1)=>{if(!(h<.005)){n.save(),n.translate(e,t),n.transform(i*r,-i*a,-i*a,-i*r,0,0),n.globalAlpha*=Math.min(1,h),n.beginPath();for(let[d,[p,v]]of o.entries())d?n.lineTo(p,v):n.moveTo(p,v);if(f)n.fillStyle=l,n.fill();else{if(n.strokeStyle=l,u){let d=n.globalAlpha;n.globalAlpha=d*.3,n.lineWidth=c+.033,n.stroke(),n.globalAlpha=d}n.lineWidth=c,n.stroke()}n.restore()}}}function Xw(n,e,t,i,s,r,a,o,l,c,h,f){let{t:u,flight:d,after:p,recovery:v}=l,m=t.x-e.x,g=t.y-e.y,w=Math.atan2(g,m),M=o.cue==="melee"&&o.actorClass==="shielder",x=o.type==="dodge",P=c*(e.scale??1),S=Iu({x:e.x,y:-e.y},{x:t.x,y:-t.y},P,o.cue,{x:i.x,y:-i.y,scale:c*f.scale},a);S.y*=-1;let b=Math.atan2(S.y-t.y,t.x-S.x),T=e;if(!h){let A=r.filter(Boolean);if(A.length&&u>0&&u<.7){T={x:A.reduce((Q,H)=>Q+H.x,0)/A.length,y:A.reduce((Q,H)=>Q+H.y,0)/A.length-c*.28};let V=Math.sin(Math.PI*Math.min(1,u/.7));r.forEach((Q,H)=>{if(!Q)return;let te=Math.max(.55,Q.scale)*c;Ru(js(n,Q.x,Q.y,te),(T.x-Q.x)/te,(Q.y-T.y)/te,u,V,H)})}let L=c*(f.scale??1),D=M?"shield":o.type!=="burst"&&["magic","phase","reflect"].includes(o.cue)&&o.cue,N=D==="phase"&&o.casts?.some(V=>V.actor===o.actor)&&l.castProgress>=.42;if(D&&(u<ln||D==="phase"&&p<.32)){let V=Math.max(N?Ut((l.castProgress-.42)/.58,0,1)*.72:0,Ut((u-.02)/(Zn-.02),0,1)),Q=p>0?Ut(1-p/.32,0,1)*(1-d*.58):1-d*.58,H=D==="phase"?V*Q:(M?Ut((u-Zn)*12,0,1):.38*l.castProgress+.62*l.brace)*(1-d*.58),te=o.cue==="phase"?Math.max(.62*L,Math.min(L*1.15,(a+S.y)*2.35)):P,oe=o.cue==="magic"?b:M?-.18*Math.sign(m):0;H>.01&&wu(js(n,S.x,S.y,te,oe),D,Math.max(l.castDrift,Math.min(1,u/Zn)),H)}if(u<=ln&&d>0&&o.type!=="burst"&&["ranged","magic","phase","reflect"].includes(o.cue)){let V=S.x+(t.x-S.x)*d,Q=S.y+(t.y-S.y)*d,H=o.cue==="phase"?L:P,te=Math.hypot(t.x-S.x,t.y-S.y)/Math.max(.01,H);Tu(js(n,V,Q,H,b),o.cue,d,o.heavy,te)}if((o.cue==="ranged"||o.cue==="reflect")&&u>=Zn&&u<ln+.035){let V=Math.min(1,(u-Zn)/(.035+ln-Zn)),Q=(.2+V*.52)*P;n.save(),n.globalAlpha=(1-V)*.86,n.strokeStyle=o.cue==="reflect"?Ar:Zs,n.lineWidth=c*.023,n.beginPath(),n.ellipse(S.x,S.y,Q,Q*.61,w+Math.PI/2,0,Mi),n.stroke(),n.restore()}let B=x?i:e;if((x||o.cue==="phase")&&u>=.18&&u<.59){n.save(),n.translate(B.x,B.y),n.rotate(B.roll??-.08),n.globalAlpha=(x?.66:.36)*(1-(u-.18)/.41),n.strokeStyle=x?"#b29bff":wt,n.lineWidth=c*.036;let V=c*(B.scale??1);n.strokeRect(-V*.76,-V*1.08,V*1.52,V*2.16),n.strokeStyle=qt,n.lineWidth=c*.013,n.strokeRect(-V*.71,-V*1.03,V*1.42,V*2.06),n.restore()}}let y=o.cue==="status"&&o.statusEffects?.some(A=>A.kind==="debuff");if(u<ln||p>=1||o.cue==="status"&&o.statusEffects?.length&&!y)return;if(!h&&o.ko&&v>0){Yw(n,i,s,c,v,f);return}let _=o.quiet&&!(o.type==="assist"&&o.ward)&&!y?e:t;if(!h&&!x&&!y&&Pu(js(n,_.x,_.y,c*(f.scale??1)),o,p,-w),n.save(),n.translate(_.x,_.y),n.scale(c,c),n.globalAlpha=(1-p)*(h?.42:y?.86:.94),n.strokeStyle=y?wt:o.tint,n.lineWidth=.033,!x||M&&!h){let A=(x?.14:y?.26:.21)+(x||o.cue==="ranged"?.57:y?.88:.95)*p;if(n.beginPath(),(o.cue==="phase"||o.cue==="reflect")&&!o.quiet||y)for(let L of[A,A*(y?.72:.78)])n.moveTo(L,0),n.lineTo(0,L),n.lineTo(-L,0),n.lineTo(0,-L),n.closePath();else n.ellipse(0,0,A,M?A*.36:A,0,0,Mi);if(n.stroke(),y&&!h){let L=.18+.64*p;n.save(),n.rotate(.42+p*.7),n.strokeStyle=si,n.lineWidth=.024,n.beginPath(),n.moveTo(L,0),n.lineTo(0,L),n.lineTo(-L,0),n.lineTo(0,-L),n.closePath(),n.stroke(),n.restore()}}if(!h&&o.type==="burst"){let A=t.x-T.x,L=t.y-T.y,D=Math.hypot(A,L)/c;n.save(),n.rotate(Math.atan2(L,A));let N=n.createLinearGradient(-D,0,0,0);N.addColorStop(0,"#a977ff20"),N.addColorStop(.42,bi),N.addColorStop(1,Yn),n.globalAlpha*=Math.max(0,1-p*5),n.strokeStyle=N,n.lineWidth=.23,n.beginPath(),n.moveTo(-D,0),n.lineTo(0,0),n.stroke(),n.strokeStyle="#fffad0",n.lineWidth=.055,n.beginPath(),n.moveTo(-D,0),n.lineTo(0,0),n.stroke(),n.restore()}if(!h&&!o.quiet&&o.cue==="melee"&&!M){n.save(),n.rotate(w-.54),n.scale(x?.73:1,x?.73:1);for(let A=0;A<(o.heavy&&!x?2:1);A++)n.rotate(A*1.4),n.beginPath(),n.moveTo(-.94,.17),n.quadraticCurveTo(-.18,-.64,.98,-.14),n.quadraticCurveTo(-.12,-.4,-.94,.17),n.fillStyle=A?o.edgeTint:o.tint,n.fill();n.restore()}if(!h&&(!o.quiet||o.cue==="heal"||y)){let A=y||o.cue==="phase"&&!x&&!o.quiet,L=x?5:y?14:o.shieldBroken||M||o.dotType==="mine"?24:A?20:15;for(let D=0;D<L;D++){let N=A?-Math.PI/2+Math.sin(D*3.7+p*4.2)*.72:o.cue==="heal"||o.dotType==="burn"?-Math.PI/2+Math.sin(D*4)*.48:M||o.cue==="dot"?D*2.4:w+Math.sin(D*4)*(o.cue==="ranged"?.18:.53),B=(A?.16:.13)+p*(x?.45:A?.82+D%5*.28:.76+D%5*.26);n.save(),n.rotate(N),n.translate(B,0),n.fillStyle=A?D%2?wt:si:D%3?o.tint:o.edgeTint,n.beginPath(),n.moveTo(-.15,0),n.lineTo(.09,-.02),n.lineTo(.14,.016),n.fill(),n.restore()}}n.restore()}function Yw(n,e,t,i,s,r){n.save();let a=Math.max(0,1-s/.72);for(let o=0;o<60;o++){let l=o*2.399963,c=(.31+o%11*.18)*s*2.8,h=e.x+Math.cos(l)*i*c,f=e.y+i*(Math.sin(l)*c+s**2*1.7),u=i*(.028+o%7*.009);n.save(),n.translate(h,f);let d=l+s*(o%2?36:-28),p=tc(d+o);n.rotate(d),n.scale(1,.13+.87*Math.abs(Math.cos(d+o))),n.beginPath();let v=ec[o%ec.length];n.moveTo(v[0][0]*u,v[0][1]*u);for(let[m,g]of v.slice(1))n.lineTo(m*u,g*u);n.closePath(),n.globalAlpha=a*(.28+.47*p),n.fillStyle=Au(r,o),n.fill(),n.globalAlpha=a*(.51+.43*p),n.strokeStyle=p>.38?"#ffffff":wr,n.lineWidth=i*.008,n.stroke(),n.restore()}if(s<.7)for(let o=1;o<=12;o++){let l=.012*o,c=Math.max(0,s-l)/s;n.globalAlpha=(1-o/13)*(1-s/.7)*(.52+.48*tc(s*30+o)),n.fillStyle=o%3?bu:"#ffffff";let h=e.x+(t.x-e.x)*c+Math.sin(o*7)*i*.19,f=e.y+(t.y-e.y)*c+Math.cos(o*9)*i*.15;n.beginPath(),n.moveTo(h-i*.02,f),n.lineTo(h+i*.024,f-i*.01),n.lineTo(h+i*.013,f+i*.013),n.fill()}n.restore()}function $w(n,e,t,i,s,r,a,o,l){let c=t+i*.36,h=i*(a?.72:.64)*(o?.85:1);if(n.save(),n.translate(e,t),l){let d=n.createRadialGradient(0,0,0,0,0,h*2.6);d.addColorStop(0,"#17122bc7"),d.addColorStop(.55,"#17122ba6"),d.addColorStop(1,"#17122b00"),n.save(),n.translate(0,-c*.52),n.scale(1,c/(h*2.6)),n.globalAlpha=r.exposure*(.5+.5*r.strength),n.fillStyle=d,n.fillRect(-h*2.6,-h*2.6,h*5.2,h*5.2),n.restore()}let f=c*r.head,u=c*r.tail;if(n.globalAlpha=r.exposure,n.strokeStyle="#fff4a4",n.lineWidth=Math.max(1,i*.009),n.beginPath(),n.moveTo(0,-u),n.lineTo(0,-c*r.pilot),n.stroke(),f>u&&r.strength>.001){let d=h*r.spread,p=n.createLinearGradient(-d,0,d,0),v=[[0,"#6d38ff00"],[.045,"#8a5cff38"],[.15,"#ffb80068"],[.37,"#ffcf7359"],[.48,"#ffebadcc"],[.52,"#fffdf0dc"],[.64,"#ffde9577"],[.84,"#fbb54044"],[.95,"#6d38ff2e"],[1,"#6d38ff00"]];for(let[m,g]of v)p.addColorStop(m,g);n.save(),n.beginPath(),n.moveTo(-d,-u),n.lineTo(-d,-Math.max(u,f*.84)),n.quadraticCurveTo(-d*.92,-f*.94,0,-f),n.quadraticCurveTo(d*.92,-f*.94,d,-Math.max(u,f*.84)),n.lineTo(d,-u),n.closePath(),n.clip(),n.globalAlpha=r.strength,n.fillStyle=p,n.fillRect(-d,-f,d*2,f-u),n.strokeStyle="#fff6cbb3",n.lineWidth=Math.max(1,i*.025);for(let m of[0,Math.PI]){n.beginPath();for(let g=0;g<=32;g++){let w=u+(f-u)*g/32,M=d*.92*Math.sin(w/c*9-s*14+m);g===0?n.moveTo(M,-w):n.lineTo(M,-w)}n.stroke()}n.strokeStyle="#fff4b5",n.lineWidth=i*.012;for(let m=0;m<9;m++){let g=(m/9+s*2.9)%1,w=d*Math.sin(m*2.4+g*3);n.beginPath(),n.moveTo(w,-f*g),n.lineTo(w+d*.035,-f*g+i*.32),n.stroke()}n.restore()}if(r.aftershock>.001){n.globalAlpha=r.aftershock,n.strokeStyle="#fff4bc",n.lineWidth=Math.max(1,i*.022);for(let d of[-1,1]){n.beginPath(),n.moveTo(d*h*.46,0);for(let p=1;p<=14;p++){let v=r.second*p/14;n.lineTo(d*h*(.46+1.06*Math.pow(v,.73)),-c*v)}n.stroke()}}n.strokeStyle="#ffdc6a",n.lineWidth=Math.max(1,i*.01),n.globalAlpha=r.exposure;for(let d of[.77,1,1.38])n.beginPath(),n.ellipse(0,0,d*h*r.charge,d*h*.205*r.charge,0,0,Math.PI*2),n.stroke();for(let d of a?[.285,.423,.58]:[.285,.423]){let p=Ut((s-d)/(d===.58?.2:.3),0,1);if(p<=0||p>=1)continue;n.globalAlpha=Math.sin(p*Math.PI),n.strokeStyle=d===.423?Wt:"#fff4b3";let v=h*(.46+.75*Math.sin(p*1.9));n.beginPath(),n.ellipse(0,-c*p*p,v,v*.19,0,0,Math.PI*2),n.stroke()}for(let[d,p]of["#ffdb68","#8f5cff"].entries()){let v=Ut((s-.285-d*.035)/.43,0,1);if(v===0||v===1)continue;let m=h*Math.sqrt(v)*(1.8+.3*d),g=-i*.68;n.globalAlpha=(1-v)*.86,n.strokeStyle=p,n.beginPath(),n.moveTo(-m,g),n.lineTo(0,g-m),n.lineTo(m,g),n.lineTo(0,g+m),n.closePath(),n.stroke()}n.restore()}function Kw(n,e,t,i,s,{phase:r,t:a,charge:o}){let l=r==="new",c=r==="cutin",u=Ut((a-(l||c?.035:r==="double"?.32:.48))/(l?.65:c?.885:1.08),0,1);if(u===0||u===1||r==="ascend"||r==="waiting")return;let d=l?["#ffe64d","#ccff00","#8f5cff","#fff9c7"]:["#ffc971","#ff83cc","#b899ff","#f8fbff"];n.save(),n.translate(e,t),n.globalAlpha=Math.sin(u*Math.PI)**.65;let p=i*(.47+.31*Math.sqrt(u)),v=l?20+s*3:c?18:28;for(let m=0;m<v;m++){let g=m*37%101/101,w=m*2.39996+(c?o*2+a*3:0),M=c?i*(.81-.37*u)*(.6+.5*g):p*(.75+.65*g),x=c?i*(.6-g*.77):l?0:(m%2?1:-1)*i*.24*u;ii(n,Math.cos(w)*M+x*.35,Math.sin(w)*M*1.26+x,i*(.014+.028*g),d[m%4])}if(n.lineWidth=Math.max(1,i*.012),l){let m=p*1.4,g=p*.15;n.strokeStyle=d[0],n.shadowColor=d[2],n.shadowBlur=i*.06,n.beginPath(),n.moveTo(-p+g,-m),n.lineTo(p-g,-m),n.lineTo(p,-m+g),n.lineTo(p,m-g),n.lineTo(p-g,m),n.lineTo(-p+g,m),n.lineTo(-p,m-g),n.lineTo(-p,-m+g),n.closePath(),n.stroke()}else{let m=n.createLinearGradient(-p,p,p,-p);d.forEach((g,w)=>m.addColorStop(w/3,g)),n.strokeStyle=m,n.beginPath(),n.ellipse(0,c?i*.68:0,p*.91,p*(c?.19:.89),0,0,Mi),n.stroke(),c||ii(n,0,0,p*.51*(1-u),"#fff7e5")}n.restore()}function $m(n,e){let t=n.getContext("2d"),i="",s=null,r=0,a=0,o=0,l=0,c=0,h=[],f=[],u=[],d=0,p=null,v=new Set,m=!1,g=0,w=-1,M=[],x=new Map,P=null,S=null,b=[],T=[],y=new Map,_=new Map,A,L=[],D=[],N,B,V=0,Q=0,H=new Path2D("M-.93 -1.3H.66L.87 -1.1V1.12L.62 1.47 -1.12 1.5 -1.31 1.29 -1.32 -.99 -1.08 -1.12Z"),te=new Map,oe=new Map,_e=new Map,ze=Qu(),Re=!1,ee=0,G=0,le=0,de=0,pe=!1,Ie=null,st=!1,xt=null,Me=new Set,Ee=new Map,C=z=>z?.rock??0,F=(z=!1)=>{if(!z&&B){for(let xe of B.sheets)xe?.dispose();B=null}x.clear(),Me.clear(),Ee.clear(),A=null;for(let xe of L)xe.sheet.dispose();L=[],m=!1;for(let xe of f)xe?.dispose();f=[],h=[]};function ne(z,xe){if(B?.mode!==z||B.key!==xe)return!1;let Se=B;return B=null,F(),f=Se.sheets,!0}function fe(z,xe,Se,re,Te){if(re<=0)return;t.save(),t.translate(-z/2,-xe/2),t.scale(z/640,xe/896),t.save(),Vi(t,640,896,re);let Ue=t.createLinearGradient(0,0,640,896);Ue.addColorStop(0,Se===3?"#b8b4cf":"#bde9fd"),Ue.addColorStop(.51,Se===3?"#fffdf7":"#fff3cb"),Ue.addColorStop(1,Se===3?"#c4d5d6":"#edccff"),t.globalAlpha=Te?.65+.25*Math.sin(a*3):.34,t.strokeStyle=Ue,t.lineWidth=Te?4:2;let U=Se===2||Se===3;if(U?b1(t,Se,Ue):t.strokeRect(9,9,622,878),t.globalAlpha=1,t.save(),Se===3?t.translate(402,804):Se===2?(t.translate(301,837),t.scale(.8,.8),t.beginPath(),t.rect(0,0,47,22),t.clip()):Se===0?t.translate(438,823):t.translate(465,838),_u(t,Se===4,U?Se===2?"#494949":"#ddd3c0":void 0),t.restore(),Se===3)for(let J=0;J<48;J++){let X=65+J*173%510,ce=100+J*233%690,dt=.5+.5*Math.cos(J*2.7+a*1.4);t.globalAlpha=.78*dt**4,ii(t,X,ce,1.2+2.8*dt,J%3?"#ddd3c0":"#c6bccf")}if(Te)for(let[J,X]of[[29,35],[611,35],[29,861],[611,861]])t.globalAlpha=.6+.31*Math.sin(a*3+X+J),ii(t,J,X,13,Ue);t.restore(),U||Il(t,640,896,re),t.restore()}function se(z,xe,Se,re,Te,Ue=0,U=null,J=null,X=1,ce=0,dt=0,Le){if(t.save(),t.translate(xe,Se),t.rotate(Ue),t.shadowColor=i==="arena"&&st?"transparent":"#02070fbb",t.shadowBlur=Math.abs(re)*.07,t.shadowOffsetY=Te*.035,z.drawPaper&&U?(t.fillStyle="#15171a",t.fillRect(-re/2,-Te/2,re,Te),t.shadowColor="transparent",t.translate(-re/2,-Te/2),t.scale(re/640,Te/896),z.drawPaper(t,ce,dt,a,X,Le)):t.drawImage(z.canvas,-re/2,-Te/2,re,Te),J&&!J.mystery){t.shadowColor="transparent";let Ve=fn(J);Zp(t,re,Te,Ve,0,0,a,J.isFoil?X:0),J.isFoil&&fe(re,Te,Ve,X,Is(J)&&J.foilRevealMode==="direct")}let be=Le?.newPulse;if(U&&be>0&&be<1){t.restore(),t.save(),t.translate(xe,Se),t.rotate(Ue);let Ve=t.createLinearGradient(-re/2,Te/2,re/2,-Te/2),it=(we,nt)=>Ve.addColorStop(Ut(be+we,0,1),nt);it(-.15,"#fff8bf00"),it(-.045,"#fff19669"),it(0,"#f4faffb2"),it(.12,"#fff8bf00"),t.globalAlpha=Math.sin(be*Math.PI),t.fillStyle=Ve,t.fillRect(-re/2,-Te/2,re,Te),t.strokeStyle="#ffef9b",t.lineWidth=Math.max(1,re*.012),t.strokeRect(-re/2+t.lineWidth,-Te/2+t.lineWidth,re-2*t.lineWidth,Te-2*t.lineWidth)}t.restore()}function $e(z,xe,Se,re,Te,Ue,U){let J=Math.round(ct*z.height);t.save(),t.translate(xe,Se+U.exit*Te*1.25),t.rotate(Ue-U.exit*.27),t.drawImage(z,0,J,z.width,z.height-J,-re/2,(ct-.5)*Te,re,(1-ct)*Te),t.restore(),t.save(),t.translate(xe+U.direction*U.exit*re*.64,Se-U.exit*re*.94),t.rotate(Ue+U.direction*U.exit*.45);let X=Zl*3,ce=ct*Te,dt=re/X;t.fillStyle=qt;for(let Le=0;Le<X;Le++){let be=(Le+.5)/X,Ve=du(be,U),it=(Le/X-.5)*re,we=-Te/2-Ve*re*.14,nt=ce*Math.cos(pu(Ve,.72));t.drawImage(z,Le*z.width/X,0,z.width/X,J,it,we,dt,nt),Ve>0&&t.fillRect(it,we+nt,dt,Ve*ce*.12)}t.restore()}function ye(z,xe,Se){t.beginPath(),z.forEach(([re,Te],Ue)=>Ue?t.lineTo(re,Te):t.moveTo(re,Te)),t.closePath(),t.fillStyle=xe,t.fill(),Se&&(t.strokeStyle=Se,t.lineWidth=1.5,t.stroke())}function I(z,xe){ye([[z*.08,xe*.74],[z*.88,xe*.69],[z*.98,xe*.87],[z*.16,xe*.94]],Cs,wt),ye([[z*.16,xe*.94],[z*.98,xe*.87],[z*.98,xe*.89],[z*.16,xe*.96]],Ln),ye([[z*.18,xe*.9],[z*.71,xe*.86],[z*.7,xe*.865],[z*.18,xe*.906]],Wt)}function E(z,xe,Se,re,Te,Ue=0){for(let U=0;U<2;U++){let J=Se*(1-U*.1),X=re,ce=xe-U*X*.68,dt=[[z-J/2,ce],[z+J*.37,ce+X*.14],[z+J/2,ce-X*.56],[z-J*.38,ce-X*.67]];if(ye(dt,"#3a3058"),U===1&&Ue>0){t.save(),t.globalAlpha=Ue*.19;let Le=t.createLinearGradient(z,ce-X*.67,z,ce+X*.14);Le.addColorStop(0,"transparent"),Le.addColorStop(.82,Te),ye(dt,Le),t.restore()}ye([[z-J/2,ce],[z+J*.37,ce+X*.14],[z+J*.37,ce+X*.64],[z-J/2,ce+X*.48]],Cs),ye([[z+J*.37,ce+X*.14],[z+J/2,ce-X*.56],[z+J/2,ce-X*.05],[z+J*.37,ce+X*.64]],Ln)}}function j(z,xe,Se){t.save(),t.translate(z,xe),t.scale(Se,Se),t.rotate(-Zt.roll),t.scale(Math.cos(Zt.yaw)*Zt.widthScale,1);let re=t.createLinearGradient(-1,-1,1,1.3);for(let[Te,Ue]of[[0,ki],[.31,"#8c84a3"],[.53,"#eeeaf6"],[.81,"#817796"],[1,qt]])re.addColorStop(Te,Ue);t.fillStyle=Cs,t.fill(H),A=new Path2D,A.addPath(H,t.getTransform()),ye([[-.93,-1.3],[.66,-1.3],[.87,-1.1],[.87,1.12],[.66,1.32],[-.9,1.32],[-1.08,1.13],[-1.08,-1.1]],re),t.fillStyle=Ln,t.fillRect(-.91,-1.1,1.58,2.2),t.fillStyle=qt,t.save(),t.translate(-.62,.6),t.rotate(-Math.PI/2),t.font="900 .26px Arial",t.fillText("PRISM",0,0),t.restore();for(let Te of[-.93,.72])for(let Ue of[-1.16,1.16])t.fillStyle=Cs,t.beginPath(),t.arc(Te,Ue,.044,0,Mi),t.fill();for(let Te=0;Te<3;Te++)t.fillStyle=Te===2?Wt:wt,t.fillRect(.02+Te*.15,.78,.07,.2);t.restore()}function me(z,xe,Se,re,Te,Ue,U){t.save(),t.translate(z,xe),t.rotate(Te),t.globalAlpha=Ue;let J=1-Ue;for(let X of[-1,1])for(let ce of[-1,1]){let dt=X*Se,Le=ce*re;t.strokeStyle=X===ce?Wt:wt,t.lineWidth=Math.max(1.5,Se*(U?.023:.014)),t.beginPath(),t.moveTo(dt*(.47+.08*J),Le*(.46+.06*J)),t.lineTo(dt*(U?.72:.61),Le*.59),t.stroke()}t.restore()}function ge(z,xe,Se){let re=[];if(z){let Te=wo(u,i==="binder"?Math.floor(u.length/2):0);for(let{index:Ue}of D){let U=h[Ue];!U||!f[Ue]||(re.push({card:u[Ue],sheet:f[Ue],box:U,track:Te[Ue],mounted:i==="binder"&&va(Ue,u.length).mounted}),f[Ue]=null)}}F(),L=re,m=z&&wo(xe,Se)}function ue(z,xe){if(L.length)for(let Se of L){if(!!Se.mounted!==xe)continue;let re=Ku(r,Se.track),[Te,Ue,U,J,,X]=Se.box;se(Se.sheet,Te+re.x*z,Ue-re.y*z,U,J,X-re.roll,Se.card)}}function He(z,xe=0,Se){ne("binder",Se)||(ge(i==="binder"&&xe!==g,z,Math.floor(z.length/2)),f=z.map(re=>re?e.sheet("front",re,e.tableWidth):null)),N=Se,g=xe,w=-1,r=0,i="binder",u=z,D=z.map((re,Te)=>({index:Te,z:va(Te,z.length).z})),D.push({index:-2,z:Zt.z}),D.sort((re,Te)=>re.z-Te.z)}function Fe(z,xe,Se=0,re){ne("carousel",re)||(ge(i==="carousel"&&Se!==0,z,0),f=z.map(Te=>e.sheet(fn(Te)===1||fn(Te)===0&&Te.isFoil?"inspect-front":"front",Te,e.tableWidth))),N=re,i="carousel",r=0,u=z,ze.open(xe,0)}function pt(z,xe=[]){F();let Se=Number(z)||1;i="pack",r=0,V=Q=0,f=[Se,...xe].map(re=>e.sheet("pack",{seriesId:re},1024))}let ct=1-pi,Ce=-.04;function Ne(z,xe,Se=0){let re=Math.min(xe*.77,z*(f.length>1?.79:.97))*(1+Se*.14);return{pw:re*2/3,ph:re}}function Ge(z,xe){if(i!=="pack")return null;let{pw:Se,ph:re}=Ne(z,xe,Q),Te=Ce+V,Ue=(U,J)=>[z/2+U*Math.cos(Te)-J*Math.sin(Te),xe/2+U*Math.sin(Te)+J*Math.cos(Te)];return fu(Ue(-Se/2,(ct-.5)*re),Ue(Se/2,(ct-.5)*re),Ue(0,-re/2),Ue(0,re/2))}function ut(z,xe){F(),i!=="shop"&&(te.clear(),te.set(z,1)),i="shop",d=z,u=xe,f=xe.map(({id:Se})=>e.sheet("pack",{seriesId:Se},768))}let tt=null;function Pt(z,xe){let Se=h[xe??u.findIndex(Te=>Te.id===z)];if(tt=null,!Se||!["binder","carousel","reveal"].includes(i))return;let re=n.getBoundingClientRect();tt=[re.left+Se[0],re.top+Se[1],Se[2]]}function yt(z,xe=1,Se=!1,re=!1,Te){let Ue=i==="inspect"&&u[0]?.id===z.id,U=Ue&&z.isFoil&&!u[0]?.isFoil&&xe===0;if((i==="binder"||i==="carousel")&&(B={mode:i,sheets:f,key:N},f=[]),F(!0),S=tt,tt=null,S){let J=n.getBoundingClientRect();S[0]-=J.left,S[1]-=J.top}i="inspect",Re=Se,u=[z],b=[xe],r=0,f=[Te??e.sheet("inspect-front",z,e.detailWidth),e.sheet("back",z,Math.min(e.detailWidth,2048))],!Ue||re?(o=c=0,re&&(l=0)):U&&(l=0,o=c=Math.round(o/Mi)*Mi)}function Et(z,xe,Se=[],re=!1){let Te=i==="reveal"&&u.length===z.length&&u.every((Ue,U)=>Ue.id===z[U]?.id);F(),i="reveal",u=z,Te||(r=0,T=[]);for(let Ue of xe)Me.add(Ue);pe=re,re&&ze.open(xe.at(-1)??0,0),b=Se.slice(),f=[...z.map(Ue=>e.sheet(Ue.isFoil||Ue.didLimitBreak?"inspect-front":"front",Ue.didLimitBreak?{...Ue,revealInk:!0}:Ue,e.tableWidth)),...z.map(Ue=>e.sheet("back",Ue,e.tableWidth))]}function Y(z,xe={}){if(F(),i="arena",st=!!xe.preview,xt=xe.relayFormation,r=0,u=z,v=new Set,_.clear(),p=null,M=pc(z,xe),x=Ou(M,st),Ie=xe.compact?{pair:["player","enemy"].map(Se=>z.find(re=>re.side===Se)?.key)}:null,y.clear(),!xe.preview)for(let Se of Hu(z,xe.mode))Xe(Se);P=bo(M.find(Se=>Se.f.side==="player"),M.find(Se=>Se.f.side==="enemy")),f=M.map(({f:Se})=>e.sheet(Se.mystery?"hidden":"front",Se,e.tableWidth))}function Je(z){_.set(z.actor,{hp:z.actorHp,shield:z.actorShield}),_.set(z.target,{hp:z.hp,shield:z.shield}),z.ko&&v.add(z.target)}function ve(z){Ie&&!xt&&z.some(xe=>!Ie.pair.includes(xe))&&(Ie.pair=z,Ie.seats=null),P=bo(...z.map(xe=>M.find(Se=>Se.f.key===xe)))}function Ae(z,xe){let Se=new Map;p={event:z,clock:xe,backs:Se};let re=M.find(({f:U})=>U.key===z.actor),Te=M.find(({f:U})=>U.key===z.target),Ue=new Set((z.casts||[]).filter(U=>U.gamble).map(U=>U.actor));z.ko&&Ue.add(z.target);for(let U of Ue){let J=M.findIndex(({f:ce})=>ce.key===U);if(J<0)continue;let X=M.length+J;Se.set(U,f[X]??=e.sheet("back",M[J].f,e.tableWidth))}ve(z.matchupPair),z.shieldBefore!==void 0&&_.set(z.target,{..._.get(z.target),shield:z.shieldBefore}),Xe(re?.f),Xe(Te?.f)}function Xe(z){z?.isFoil&&!z.mystery&&!y.has(z.key)&&y.set(z.key,r)}function je(z,xe,Se,re,Te=null,Ue=0,U=0){let J=n.width/(s?.width??z),X=z,ce=xe;t.setTransform(J,0,0,J,0,0),t.imageSmoothingQuality="high",t.clearRect(0,0,n.width/J,n.height/J),s&&t.translate(s.left,s.top),r+=Se,a=re?0:r;let dt=re?1:1-Math.exp(-Se*12);if(ee+=((re?0:le)-ee)*dt,G+=((re?0:de)-G)*dt,h=[],r>=xc||re){for(let Le of L)Le.sheet.dispose();L=[]}if((r>=yc||re)&&(m=!1),i==="binder"){let Le=dc(u.length),be=Math.min(X/Le.width,ce/Le.height),Ve=ce/2-ga.y*be;E(X/2,Ve,ga.width*be,.32*be),t.save(),t.translate(X/2+Zt.x*be,Ve-.22*be),t.scale(1.3*be,.12*be);let it=t.createRadialGradient(0,0,0,0,0,1);it.addColorStop(0,"#120e2099"),it.addColorStop(1,"#120e2000"),t.fillStyle=it,t.fillRect(-1,-1,2,2),t.restore(),ue(ce,!1);let we=Math.floor(u.length/2);for(let Rt of D)Rt.index!==-2&&(Rt.drop=m&&Er(r,m[Rt.index]),Rt.z=va(Rt.index,u.length).z+gs.z*(Rt.drop?.distance||0));D.sort((Rt,Tt)=>Rt.z-Tt.z);let nt=m&&m[we]?Er(r,m[we]).recoil*-.19*be:0,Ke=X/2+Zt.x*be+gs.x*nt,Ct=ce/2-Zt.y*be-gs.y*nt;for(let{index:Rt,drop:Tt}of D){if(Rt===-2){j(Ke,Ct,be*Zt.scale),ue(ce,!0);continue}let kt=va(Rt,u.length);if(Tt&&!Tt.visible)continue;let mn=kt.scale*(!m&&w===Rt&&!kt.mounted?1.075:1),R=(Tt?.distance||0)*be+(kt.mounted?nt:0),$=X/2+(kt.x+(Tt?.x||0))*be+gs.x*R,ie=ce/2-(kt.y+(Tt?.y||0))*be-gs.y*R,ae=kt.yaw+(Tt?.yaw||0),K=Tt?.pitch||0,Pe=mn*be*1.55*Math.cos(ae),Be=mn*be*2.17*Math.cos(K),Qe=-kt.roll-(Tt?.roll||0);Tt?.flash>0&&me($,ie,Pe,Be,Qe,Tt.flash,kt.mounted),se(f[Rt],$,ie,Pe,Be,Qe,u[Rt],null,1,ae,K),h[Rt]=[$,ie,Pe,Be,void 0,Qe]}}else if(i==="carousel"){ue(ce,!1),ze.update(Se,re);let Le=Math.min(X/Si.width,ce/Si.height);D=u.map((be,Ve)=>{let it=ze.slot(Ve),we=m&&Er(r,m[Ve]);return{...it,index:Ve,drop:we,z:it.z+gs.z*(we?.distance||0)}}).sort((be,Ve)=>be.z-Ve.z);for(let be of D){let{index:Ve,scale:it,drop:we}=be;if(we&&!we.visible)continue;let nt=(we?.distance||0)*Le,Ke=X/2+(be.x+(we?.x||0))*Le+gs.x*nt,Ct=ce/2-(be.y+(we?.y||0))*Le-gs.y*nt,Rt=be.yaw+ee+(we?.yaw||0),Tt=G+(we?.pitch||0),kt=1.55*it*Le*Math.cos(Rt),mn=2.17*it*Le*Math.cos(Tt);if(Ke+kt/2<0||Ke-kt/2>X)continue;let R=-be.roll+ee*.1-(we?.roll||0);we?.flash>0&&me(Ke,Ct,kt,mn,R,we.flash,Ve===0),se(f[Ve],Ke,Ct,kt,mn,R,u[Ve],null,1,Rt,Tt),h[Ve]=[Ke,Ct,kt,mn,void 0,R]}}else if(i==="shop"){let Le=Math.min(X/9.26,ce/4.7),be=re?1:Se/.24;f.forEach((Ve,it)=>{let we=gc(it,d-1),nt=X/2+we.x*Le,Ke=ce/2-we.y*Le,{id:Ct,price:Rt}=u[it],Tt=Ct===d,kt=fa[Ct-1]??Wt,mn=Ut((te.get(Ct)??0)+(Tt?be:-be),0,1);te.set(Ct,mn),E(nt,Ke+1.48*Le,2.14*Le,.31*Le,kt,mn);let R=nt-.62*Le,$=Ke+1.46*Le,ie=R+.13*Le,ae=$+.115*Le,K=.052*Le;t.save(),t.fillStyle=ki,t.fillRect(R,$,Le,.23*Le),t.globalAlpha=mn,t.fillStyle=kt,t.fillRect(R,$,Le,.23*Le),t.globalAlpha=1,t.strokeStyle=Ln,t.lineWidth=Math.max(.75,.013*Le),t.beginPath(),t.arc(ie,ae,K,0,Mi),t.moveTo(ie-K,ae),t.lineTo(ie+K,ae),t.moveTo(ie,ae-K),t.lineTo(ie,ae+K),t.stroke(),t.fillStyle=Ln,t.textAlign="center",t.textBaseline="middle",t.font="900 "+Math.max(7,.145*Le)+"px Consolas",t.fillText("0"+Ct+" / "+Rt,R+.6*Le,ae,.75*Le),t.restore();let Pe=(it+1===d?2.84:2.55)*Le;se(Ve,nt,Ke,Pe*2/3,Pe,.085),h[it]=[nt,Ke,Pe*2/3,Pe]})}else if(i==="inspect"){o+=(c-o)*(re?1:1-Math.exp(-Se*13));let Le=o+U+ee+C(Ee.get(0)),be=l+G,Ve=(Re?Math.min(X/Si.width,ce/Si.height)*2.17:Math.min(ce*.87,X*1.25))*Math.cos(G),it=Ve*(1024/1434),we=Math.cos(Le);t.save();let nt=S&&!re?_i(Ut(r/.32,0,1)):1;if(t.translate(S?S[0]+(X*.5-S[0])*nt:X*.5,S?S[1]+(ce*.5-S[1])*nt:ce*.5),S){let Tt=S[2]/it+(1-S[2]/it)*nt;t.scale(Tt,Tt)}let Ke=b[0]??1,Ct=!re&&Ke>0&&Ke<.32?Math.sin(Ke*59)*(.32-Ke)*.075:0;t.rotate(l*.035+ee*.1+Ct),h[0]=[X/2,ce/2,it,Ve];let Rt=Math.max(3,it*Math.abs(we));if(we>.01&&f[0].drawPaper)t.save(),t.translate(-Rt/2,-Ve/2),t.scale(Rt/640,Ve/896),f[0].drawPaper(t,Math.sin(Le),be,a,Ke,Ee.get(0)),t.restore();else{let Tt=f[we>=0?0:1];se(Tt,0,0,Rt,Ve)}we<-.01&&(Zp(t,Rt,Ve,u[0].mystery?0:fn(u[0]),Math.sin(Le),be*.4,a,u[0].isFoil?Ke:0),!u[0].mystery&&u[0].isFoil&&fe(Rt,Ve,fn(u[0]),Ke,!1)),t.restore()}else if(i==="pack"){if(Te?.exit===1)return;Q=Ue;let{pw:Le,ph:be}=Ne(X,ce),Ve=Te?.exit??0;for(let it=f.length-1;it>=0;it--){let we=it===0?0:it===1?-1:1;if(it!==0)se(f[it],X/2+we*Le*.32,ce/2-be*.025+Ve*be*1.25,Le,be,we*.21+Ce+Ve*.27);else{let nt=Ce+V,Ke=Ne(X,ce,Ue);Te&&Te.start!==Te.end?$e(f[it].canvas,X/2,ce/2,Ke.pw,Ke.ph,nt,Te):se(f[it],X/2,ce/2,Ke.pw,Ke.ph,nt)}}}else if(i==="reveal"){let Le=X/ce<1.1,be=Le?3:5,Ve=Math.min(X/Si.width,ce/Si.height),it=Math.min(X/(be+.6),ce/(Le?3.6:1.98)),we=it*1.5,nt=re?1:_i(Ut(r/.56,0,1));pe&&ze.update(Se,re),D=u.map((Ke,Ct)=>({index:Ct,...pe?ze.slot(Ct):{}})),pe&&D.sort((Ke,Ct)=>Ke.z-Ct.z);for(let Ke of D){let Ct=Ke.index,Rt=u[Ct],Tt=Le&&Ct>2?1:0,kt=Tt?u.length-3:Math.min(be,u.length),mn=pe?Ve*1.55*Ke.scale:it,R=pe?Ve*2.17*Ke.scale:we,$=pe?0:(Ct%be-(kt-1)/2)*it*1.1,ie=X/2+(pe?Ke.x*Ve:$*nt),ae=ce/2+(pe?-Ke.y*Ve:Le?(Tt-.5)*we*1.1:0);if(ie+mn/2<0||ie-mn/2>X)continue;let K=r-(T[Ct]??-1),Pe=re||K>=.3?1:_i(Ut(K/.3,0,1)),Be=Me.has(Ct),Qe=Be&&Pe>=.5,We=Ee.get(Ct),bt=1+(We?.depth??0)*(pe||u.length>1?.094:.16)+(We?.push??0)*.48,At=Be?Math.max(2,mn*bt*Math.abs(Math.cos(Pe*Math.PI))*Math.cos(C(We))):mn,gt=b[Ct]??1,et=!re&&gt>0&&gt<.32?Math.sin(gt*59)*(.32-gt)*.072:0,ht=(We?.lift??0)*R/2.17,Ze=(We?.shake??0)*Math.sin(r*103)*mn*.36;We?.pillar&&$w(t,ie,ae+R*.55,mn,We.t,We.pillar,Rt.isMaxBreakNow,We.compact,We.phase==="ascend"),se(f[Qe?Ct:Ct+u.length],ie+Ze,ae-ht,At,R*bt,(pe?-Ke.roll:Le?0:(Ct-2)*.032)+et,Qe?Rt:null,Qe?null:Rt,gt,C(We),0,We),We&&Kw(t,ie+Ze,ae-ht,mn,fn(Rt),We);let Dt={x:X/2+$,bottom:pe?ce/2+Ve*1.085:ae+we/2,width:pe?Ve*1.55:it};h[Ct]=[ie+Ze,ae-ht,mn*bt,R*bt,Dt]}}else if(i==="arena"){let bt=function(et,ht,Ze,Dt){return qu(Wu.map(([lt,Mt])=>{let sn=lt*ht/2,Nt=Mt*Ze/2;return[(et.a*sn+et.c*Nt+et.e)/J-(s?.left??0),(et.b*sn+et.d*Nt+et.f)/J-(s?.top??0)]}),Dt)};oe.clear(),_e.clear();let Le=Ie&&!st?matchMedia("(orientation: portrait)").matches:X/ce<.86;Ie&&(!Ie.seats||Ie.portrait!==Le)&&(Ie.portrait=Le,Ie.seats=Xu(M,Ie.pair,Le,!st));let be=Ie?.seats||M,Ve=xt?.seats(be)??be,it=Ie?Gu(Ve.length,Le,!st):{width:9.3,height:5.32},we=Math.min(X/it.width,ce/it.height),nt=p?.clock.frame,Ke=p?.event,Ct=nt?.t??1,Rt=Du(X,ce,we,s),Tt=Ve.find(et=>et.f.key===Ke?.actor),kt=Ve.find(et=>et.f.key===Ke?.target),mn=p?.clock.impacted&&!Ke.quiet&&Ke.type!=="dodge",R={},$={},ie={},ae=[],K=et=>({x:X/2+et.x*we,y:ce/2-et.y*we,scale:et.scale,roll:-et.roll}),Pe=kt&&K(kt),Be=Ve[0]?.grounded;if(t.save(),mn&&!re){let et=kt.x-Tt.x,ht=kt.y-Tt.y,Ze=Math.hypot(et,ht)||1,Dt=we*nt.recoil*(Ke.heavy||Ke.ko?.085:.025);if(t.translate(et/Ze*Dt,-ht/Ze*Dt),nt.burst&&t.translate(we*nt.burst.kickX,-we*nt.burst.kickY),Ke.heavy||Ke.ko||Ke.type==="burst"){let lt=.035*(1-nt.recovery);t.translate(-X*lt/2,-ce*lt/2),t.scale(1+lt,1+lt)}}if(Be){let et=4.9*Be.widthScale*we,ht=ce/2-oc(Be,-1.8)*we,Ze=ce/2-oc(Be,1.8)*we,Dt=X/2-et,lt=X/2+et;ye([[Dt+et*.1,ht],[lt-et*.1,ht],[lt,Ze],[Dt,Ze]],Cs,wt),ye([[Dt,Ze],[lt,Ze],[lt,Ze+.18*we],[Dt,Ze+.18*we]],Ln)}else Ie||I(X,ce);if(st&&!Ie)for(let et of Ve){t.save();let ht=Be?ce/2-oc(Be,et.z)*we:ce*(.81-.025*et.x/4);t.translate(X/2+et.x*we,ht),t.scale(we*et.scale*1.12,we*et.scale*.11);let Ze=t.createRadialGradient(0,0,0,0,0,1);Ze.addColorStop(0,"rgba(0,0,0,.25)"),Ze.addColorStop(.55,"rgba(0,0,0,.11)"),Ze.addColorStop(1,"transparent"),t.fillStyle=Ze,t.fillRect(-1,-1,2,2),t.restore()}let Qe=!st&&Ve.length>2,We=Qe&&t.getTransform(),At=Be||xt?[...Ve.entries()].sort((et,ht)=>et[1].z-ht[1].z):Ve.entries(),gt=0;for(let[et,ht]of At){gt++;let{f:Ze}=ht,Dt=Ke?.casts?.find(ft=>ft.actor===Ze.key),lt=Ke?Fu(ht,Tt,kt,Ke,nt,re,Rt,Dt):ht,Mt=st?zu(r,et,re):0,sn=!re&&Dt&&pa(nt,Dt),Nt=ht===kt&&Ke?.ko&&nt.recovery>0,wn=Nt?0:(lt.z-ht.z)*.12,Z=lt.scale*(1+wn*.38),W=X/2+we*lt.x,he=ce/2-we*(lt.y+Mt+wn),q=we*Z*1.55*(lt.width??1),k=we*Z*2.17,Oe=Ke?.type==="burst"?(Ke.members||[]).indexOf(Ze.key):-1,ke=Oe>=0&&p.clock.elapsed>=0&&Ct<1&&!re;if(ke){let ft=Math.sin(Math.PI*nt.motionTime),zt=Ke.type==="burst"?Oe-1:ht.x<0?-1:1;W+=(X/2+zt*we*(Le?.83:1.55)-W)*ft,he+=(ce/2-we*.4-he)*ft,q+=(we*(Le?.8:1.32)-q)*ft,k=q*1.4,ae[Oe]={x:W,y:he,scale:q/(1.55*we)}}if(ht===Tt&&Object.assign(R,{x:W,y:he,scale:lt.scale}),Qe)if(Nt||!ke&&v.has(Ze.key))_e.set(Ze.key,{...Mo(ht,ht.roll,ht.scale,we,X,ce),width:ht.scale*1.55*we,depth:gt});else{let ft=Math.abs(Math.cos(lt.roll)),zt=Math.abs(Math.sin(lt.roll)),Fn=he+(k*ft+q*zt)/2;_e.set(Ze.key,{x:(We.a*W+We.e)/J-(s?.left??0),y:(We.d*Fn+We.f)/J-(s?.top??0),width:(q*ft+k*zt)*We.a/J,depth:gt})}if(ht===kt&&(Object.assign($,Nt?Pe:{x:W,y:he}),Nt&&Object.assign(ie,{x:W,y:he})),!ke&&v.has(Ze.key))continue;if(Dt&&nt.castExit<1&&oe.set(Ze.key,Mo(ht,ht.roll,ht.scale,we,X,ce)),t.save(),Nt){let ft=Math.cos(lt.yaw),zt=Math.cos(lt.pitch),Fn=ft*zt<0;t.translate(W,he),t.transform(ft,-Math.sin(lt.pitch)*Math.sin(lt.yaw),0,zt,0,0),t.rotate(-lt.roll),Fn&&t.scale(-1,1),Qe&&(_e.get(Ze.key).silhouette=bt(t.getTransform(),q,k,gt)),se(Fn?p.backs.get(Ze.key):f[et],0,0,q,k,0,Fn?null:Ze,Fn?Ze:null),!re&&!Fn&&nt.recovery<.31&&nc(js(t,0,0,we*Z),nt.after,nt.recovery),t.restore();continue}let qe=Math.cos(lt.yaw||0),vt=Dt?.gamble&&qe<0;if(q*=Math.max(.016,Math.abs(qe)),k*=Math.cos(lt.pitch||0),Qe){let ft=We.translate(W,he).rotate(-lt.roll*180/Math.PI);_e.get(Ze.key).silhouette=bt(ft,q,k,gt)}se(vt?p.backs.get(Ze.key):f[et],W,he,q,k,-lt.roll,vt?null:Ze,vt?Ze:null,1,lt.yaw,lt.pitch),st&&h.push([W,he,q,k,Ze.mystery?-1:et,-lt.roll]);let rt=_.get(Ze.key),Bt=p?.clock.impacted&&ht===kt,gn=Bt?Ke.shield:p?.clock.impacted&&ht===Tt?Ke.actorShield:rt?.shield,un=Bt?Ke.hp:rt?.hp;t.save(),t.translate(W,he),t.rotate(-lt.roll);let Ji=Bt&&Ke.absorbed>0&&!Ke.shieldBroken;if(gn>0||!re&&Bt&&Ke.shieldBroken&&nt.after<.11){let ft=gn>0?Math.max(sc(r,re),Ji?1-nt.after*3:0):Math.max(0,1-nt.after/.11);t.save(),t.scale(q/1.55,k/2.17);let zt=js(t,0,0,1);zt(yo,"#4c6576",.04,ft*.64),zt(yo,qt,.02,ft);for(let Fn of ic)zt(Fn,wr,.032,ft);!re&&Ji&&nt.after<.27&&Eu(zt,nt.after),t.restore()}mn&&ht===kt&&(t.fillStyle="#fff",t.globalAlpha=Ke.ko?(re?.07:.3)*Math.max(0,1-nt.after*12)**2:(re?.09:.52)*(1-nt.after)**4,t.fillRect(-q/2,-k/2,q,k),t.globalAlpha=1,!re&&Ke.ko&&nc(js(t,0,0,we*Z),nt.after,0)),un>0&&un<Ze.hp*.32&&(t.globalAlpha=.4+(Bt?.6*(1-nt.after)**3:0),t.strokeStyle="#ff989e",t.lineWidth=Math.max(1,we*.022),t.beginPath(),t.moveTo(q*.47,-k*.45),t.lineTo(q*.27,-k*.31),t.lineTo(q*.3,-k*.23),t.lineTo(q*.13,-k*.1),t.stroke()),t.restore();let It=r-(y.get(Ze.key)??-1),rn=sn&&sn.lift>0;!vt&&(rn||ke||!re&&It<.46)&&(t.save(),t.translate(W,he),t.rotate(-lt.roll),t.translate(-q/2,-k/2),t.beginPath(),t.rect(0,0,q,k),t.clip(),t.globalAlpha*=rn?(.6+.32*sn.progress)*sn.weight:.43,Il(t,q,k,rn?sn.sweep:ke?Ct:It/.46),t.restore()),rn&&Su(js(t,W,he,we*Z,lt.roll),sn,Ke.type==="burst"?"burst":Ze.rarity,Dt,Ke.tint,Ze.classId);let Xt=x.get(Ze.key);if(Ke&&!vt){let ft=Lu(Ze,Ke,nt,sn,p.clock.impacted),zt=p.clock.impacted&&nt.after<1&&Ke.statusEffects?.some(Fn=>Fn.target===Ze.key&&Fn.kind==="buff");t.save(),t.translate(W,he),t.rotate(-lt.roll),ft>0&&(Vm(t,"curse",nt.after,re,q,k,ft*(re?.52:1),r),re||(t.save(),t.scale(q/1.55,k/2.17),Cu(js(t,0,0,1),r,ft),t.restore())),zt&&Vm(t,"buff",nt.after,re,q,k),t.restore()}Xt&&Rx(t,Xt,W,he+k/2+we*Bu,we),t.restore()}if(!Ie){let et=ce/2-(Be?1.83:Ve.length>6?Nm:0)*we,ht=P.top,Ze=we*(Be?.8:Ve.length>6?.67:1);t.textAlign="center",t.fillStyle=Ln,t.fillRect(X/2-Ze*.8,et-Ze*.38,Ze*1.6,Ze*.7),t.fillStyle=wt,t.fillRect(X/2-Ze*.8,et-Ze*.38,Ze*1.6,Ze*.035),t.fillStyle=P.active?Wt:ki,t.font="italic 900 "+Ze*(ht==="VS"?.55:.28)+"px Arial,sans-serif",t.fillText(ht,X/2,et+.02*Ze,Ze*1.5),t.fillStyle=Wt,t.font="700 "+Math.max(9,Ze*.15)+"px Arial,sans-serif",t.fillText(P.bottom,X/2,et+Ze*.22,Ze*1.5)}if(p){let et=Ke.type==="dodge"?K(ac(Tt,kt,Ke)):$;Xw(t,R,et,Pe,ie,ae,s?.top||0,Ke,nt,we,re,{...kt.f,scale:kt.scale}),nt.burst?.opacity>0&&Bx(t,X/2+we*(Tt.x+kt.x)/2,ce/2-we*(Tt.y+kt.y)/2,we*nt.burst.width,nt.burst.opacity),Ct>=1&&(Je(Ke),p=null)}t.restore()}}return{clear(){F(),i="",u=[],t.setTransform(1,0,0,1,0,0),t.clearRect(0,0,n.width,n.height)},showBinder:He,cardFoot:z=>oe.get(z),healthAnchor:z=>xt?.coversHealth(z)?null:_e.get(z),plinthPosition(z,xe){let Se=dc(u.length),re=Math.min(z/Se.width,xe/Se.height);return[z/2+1.45*re,xe/2-(ga.y+.12)*re]},showCarousel:Fe,selectCarousel:z=>ze.select(z),dragCarousel:z=>ze.drag(z),setTilt(z,xe){le=z,de=xe},captureInspectionOrigin:Pt,showInspect:yt,showPack:pt,packSeal:Ge,showShop:ut,revealPack:Et,showArena:Y,attack:Ae,applySnapshot:Je,showMatchup:ve,draw:je,turnSlot(z,xe){T[z]=xe?r-.31:r,Me.add(z),pe&&ze.select(z)},location(z){let xe=h[z];if(!xe)return null;let[Se,re,Te,Ue,U]=xe;return{x:Se,y:re,width:Te,statAnchor:U??{x:Se,bottom:re+Ue/2,width:Te}}},revealFrame(z,xe){b[z]=xe?.sweep??1,xe?Ee.set(z,xe):Ee.delete(z)},setFoilSweep(z,xe){b[z]=xe},flip(){return c=Math.round(c/Math.PI)*Math.PI+Math.PI,Math.cos(c)<0},drag(z,xe){if(i==="pack"){V=Ut(V+z*.0012+xe*7e-4,-.22,.22);return}c+=z*.014,l=Ut(l+xe*.012,-1,1)},pick(z,xe){let Se=Te=>Te&&Math.abs(z-Te[0])<Te[2]/2&&Math.abs(xe-Te[1])<Te[3]/2,re=Te=>{if(!Te)return!1;let[Ue,U,J,X,,ce]=Te,dt=z-Ue,Le=xe-U,be=dt*Math.cos(ce)+Le*Math.sin(ce),Ve=Le*Math.cos(ce)-dt*Math.sin(ce);return Math.abs(be)<=J/2&&Math.abs(Ve)<=X/2};if(i==="arena")return h.findLast(re)?.[4]??-1;if(i==="binder"){for(let Te=D.length-1;Te>=0;Te--){let{index:Ue}=D[Te];if(Ue===-2){if(!A)continue;let U=t.getTransform().a;t.save(),t.resetTransform();let J=t.isPointInPath(A,z*U,xe*U);if(t.restore(),J)return-2;continue}if(re(h[Ue]))return Ue}return-1}if(i==="carousel"||i==="reveal"&&pe){for(let Te=D.length-1;Te>=0;Te--){let{index:Ue}=D[Te];if(Se(h[Ue]))return Ue}return-1}return h.findIndex(Se)},hover(z,xe){return w=this.pick(z,xe),w},dispose:F,resize(z,xe,Se,re,Te=null){s=Te,n.width=Math.max(1,(Te?.width??z)*Se),n.height=Math.max(1,(Te?.height??xe)*Se)}}}var ed=`varying vec2 vUv;
void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,Zw=`varying vec2 vUv;uniform sampler2D plate;uniform float opacity;
void main(){vec4 ink=texture2D(plate,vUv);
  float rim=step(.48,max(abs(vUv.x-.5),abs(vUv.y-.5)));
  float luma=dot(ink.rgb,vec3(.21,.72,.07));
  gl_FragColor=vec4(mix(vec3(.30,.16,.019),vec3(1.,.91,.59),max(luma,rim)),opacity*(.35+.65*max(ink.a,rim)));
}`,Zi=n=>Math.min(1,Math.max(0,n)),Km=[16730298,12827903,16767849,11497983,16514303],Yx=[Wt,16774607,16768666,16777202,12888063],Cn=new An,Xx=[16770637,13434624,16054015,9395455];function Jw(n,e){let t=20+e*3,i=n(new Hr(1),new on({transparent:!0,depthWrite:!1}),t);for(let r=0;r<t;r++)i.setColorAt(r,new mt(Xx[r%Xx.length]));let s=n(new hn(1.72,2.4),new Gt({vertexShader:ed,uniforms:{progress:{value:0}},transparent:!0,depthWrite:!1,fragmentShader:`varying vec2 vUv;uniform float progress;
    void main(){
      vec2 p=abs(vUv-.5);
      float chamfer=max(max(p.x,p.y),.57*(p.x+p.y));
      float ink=1.-smoothstep(.003,.013,abs(chamfer-.443));
      float violet=1.-smoothstep(.003,.011,abs(chamfer-.474));
      float screen=1.-smoothstep(.11,.25,length(fract(vUv*vec2(41.,57.))-.5));
      float halo=screen*(1.-smoothstep(.38,.69,length(p)))*.40;
      gl_FragColor=vec4(mix(vec3(1.,.9,.23),vec3(.56,.36,1.),violet),
        (ink+violet*.82+halo)*(1.-progress));
    }`}));return s.position.z=-.1,r=>{let a=Zi((r-.05)/.5);s.visible=a>0&&a<1,s.scale.setScalar(.96+.61*Math.sqrt(a)),s.material.uniforms.progress.value=a;let o=Zi((r-.035)/.65);i.visible=o>0&&o<1,i.material.opacity=Math.sin(o*Math.PI)**.65;for(let l=0;i.visible&&l<t;l++){let c=l*2.39996,h=l*37%101/101,f=.64+Math.sqrt(o)*(.43+h*.72);Cn.position.set(Math.cos(c)*f,Math.sin(c)*f*1.3,.1+h*.52*o);let u=.028+h*.042;Cn.scale.set(u,u*(l%3===0?2.8:1.2),u),Cn.rotation.set(c,c+o*4,c+o*3),Cn.updateMatrix(),i.setMatrixAt(l,Cn.matrix)}i.instanceMatrix.needsUpdate=i.visible}}function jw(n,e){let t=Gm(n,e,{smoke:!1}),i=24,s=n(new Hr(.055),new on({transparent:!0,depthWrite:!1}),i);for(let r=0;r<i;r++)s.setColorAt(r,new mt((r%2?Km:Yx)[r%5]));return(r,a,o,l)=>{let c=.28*Zi(r/.92);t.draw(c,Zu(c,e),o,l),s.material.opacity=Zi(r/.19)*Zi((.92-r)/.14);for(let h=0;h<i;h++){let f=h/i,u=f*Math.PI*6+r*8,d=(.62+f*.65)*(1-.46*r);Cn.position.set(d*Math.cos(u),xa+f*(1.7+r),d*Math.sin(u)),Cn.rotation.set(u,f,u),Cn.scale.setScalar(.6+f),Cn.updateMatrix(),s.setMatrixAt(h,Cn.matrix)}s.instanceMatrix.needsUpdate=!0}}var Qw=`varying vec2 vUv;uniform float burst;
void main(){
  vec2 p=vUv-.5; float r=length(p),a=atan(p.y,p.x);
  float wave=exp(-abs(r-mix(.04,.48,burst))*73.);
  float fresnel=pow(abs(cos(a*2.+burst*3.)),4.);
  float cross=pow(abs(cos(2.*(a-.12))),26.)*exp(-r*6.);
  float pin=exp(-r*26.);
  vec3 ink=.64+.36*cos(vec3(0.,2.1,4.2)+a*1.55+r*14.+burst*3.);
  float aOut=(wave*(.48+.52*fresnel)+.84*cross+.5*pin)*sin(3.14159*burst);
  gl_FragColor=vec4(mix(ink,vec3(1.,.98,1.),clamp(cross+pin,0.,1.))*1.32,aOut);
}`;function td(n,e,t,i,{smoke:s=!0}={}){if(e==="double"){let x=new Kt,P=td(n,"ascend",t,i,{smoke:!1}),S=td(n,"foil",!1,i);return x.add(P.root,S.root),{root:x,draw(b,T,y,_){P.draw(b,T,y,_),S.draw(b+.15,T,y,_)},dispose(){P.dispose(),S.dispose(),x.removeFromParent()}}}let r=new Kt,a=[];function o(x,P,S){let b=S?new zr(x,P,S):new Jt(x,P);return b.frustumCulled=!1,r.add(b),a.push(()=>{S&&b.dispose(),x.dispose(),P.dispose()}),b}let l=x=>({root:r,draw:x,dispose(){r.removeFromParent();for(let P of a)P();r.clear()}});if(e==="new")return l(Jw(o,i));if(e==="cutin")return l(jw(o,t));let c=e==="foil",h=c?32:t?48:26,f=c?Km:Yx,u=o(c?new Hr(1):new el(1,2,3),new ci({metalness:c?.78:.24,roughness:.21,emissive:c?4469317:6837777,transparent:!0,depthWrite:!1}),h);for(let x=0;x<h;x++)u.setColorAt(x,new mt(f[x%f.length]).multiplyScalar(1.45));let d=c?[]:[16767570,9395455].map(x=>o(new hl(.959,1,4),new on({color:x,transparent:!0,depthWrite:!1,side:qn}))),p,v,m,g;if(c){g=o(new hn(3.42,3.42),new Gt({vertexShader:ed,fragmentShader:Qw,uniforms:{burst:{value:0}},transparent:!0,depthWrite:!1})),g.position.z=.28;let x=new Ya([new O(-.5,-.46,0),new O(-.22,-.08,.14),new O(.24,.14,.03),new O(.59,.53,-.04)]);m=o(new ul(x,14,.014,3,!1),new on({transparent:!0,depthWrite:!1}),6);for(let P=0;P<6;P++)m.setColorAt(P,new mt(Km[P%5]).multiplyScalar(1.8))}else{p=Gm(o,t,{smoke:s});let x=n.userData.surface;v=[-1,1].map(()=>o(new hn(1.55,2.17),new Gt({vertexShader:ed,fragmentShader:Zw,uniforms:{plate:x.face||x.subject,opacity:{value:0}},transparent:!0,depthWrite:!1})))}let w=t&&!c?o(new hn(3.65,3.65),new Gt({vertexShader:ed,uniforms:{burst:{value:0}},transparent:!0,depthWrite:!1,fragmentShader:`varying vec2 vUv;uniform float burst;
    void main(){
      vec2 p=vUv-.5;float a=atan(p.y,p.x),r=length(p);
      float outer=exp(-abs(r-.27-.20*burst)*35.)*pow(abs(cos(8.*a)),24.);
      float inner=exp(-abs(r-.20-.16*burst)*42.)*pow(abs(sin(6.*a)),24.);
      vec3 gold=mix(vec3(1.,.73,.14),vec3(1.,.97,.79),inner);
      gl_FragColor=vec4(mix(gold,vec3(.76,.64,1.),outer*.12)*1.45,
        (outer+inner)*sin(3.14159*burst));
    }`})):null;w&&(w.position.z=.25);function M(x,P,S,b){w&&(w.material.uniforms.burst.value=Zi((x-.57)/.38));let T=Zi(c?(x-.22)/1.34:(x-.31)/.64),y=t&&!c?Zi((x-.58)/.36):0;u.visible=T>0&&T<1,u.material.opacity=Math.min(1,T*12,(1-T)*5);for(let _=0;u.visible&&_<h;_++){let A=_*2.39996,L=_*37%101/101,D=_%2?1:-1;if(c){let B=D*(.24+L*.84)*T;Cn.position.set(Math.cos(A)*(.34+T*(.34+L*.28))+B,Math.sin(A)*(.49+T*(.4+L*.3))+B,.16+T*(.21+.43*L))}else if(t&&_>=h-18){let B=.48+Math.sqrt(y)*(1.02+L*.63);Cn.position.set(Math.cos(A)*B,Math.sin(A)*B*1.12,.2+L*.55*y)}else{let B=(L+T*(1.46+.57*L))%1,V=(b?.8:1)*(.74+.38*L+.13*B);Cn.position.set(D*V+.045*Math.sin(A+T*10),xa+B*S*P.head,-.16+.2*Math.cos(A))}let N=(.035+L*.054)*(t&&!c&&_>=h-18?Math.sin(y*Math.PI):1);Cn.scale.set(N*(c?1:.52),N*(c?1.7:2.3+3.2*L),N*.58),Cn.rotation.set(c?A+T*4:0,A+T*6,c?A+T*2:0),Cn.updateMatrix(),u.setMatrixAt(_,Cn.matrix)}if(u.instanceMatrix.needsUpdate=u.visible,c){let _=Zi((x-.48)/.52);g.visible=_>0&&_<1,g.material.uniforms.burst.value=_,m.visible=u.visible,m.material.opacity=.82*Math.sin(T*Math.PI);for(let A=0;A<6;A++){let L=A*1.047;Cn.position.set(Math.cos(L)*(.6+T*.56),Math.sin(L)*(.86+T*.63),.22),Cn.rotation.set(0,L*.5,-.27+L*.16),Cn.scale.setScalar(.18+.83*T),Cn.updateMatrix(),m.setMatrixAt(A,Cn.matrix)}m.instanceMatrix.needsUpdate=!0}else{d.forEach((D,N)=>{let B=Zi((x-.285-N*.035)/.43);D.visible=B>0&&B<1,D.position.z=.21-N*.04,D.scale.set((1.54+N*.22)*Math.sqrt(B)+.06,(1.83+N*.25)*Math.sqrt(B)+.08,1),D.material.opacity=(1-B)*.94}),p.draw(x,P,S,b);let _=Zi((x-.03)/.16),A=Zi((x-.175)/.115),L=_*(1-A*A);v.forEach((D,N)=>{let B=N===0?-1:1;D.visible=L>.001,D.position.set(B*.8*L,.54*L,.17+N*.02),D.rotation.z=-B*.21*L,D.material.uniforms.opacity.value=.7*L})}}return l(M)}var $x=n=>Math.min(1,Math.max(0,n)),eT=n=>1-(1-$x(n))**3,Kx=["#fff6ab","#ffcd43","#b56d17","#fffbea"],Zx=["#fff1ff","#c3bcff","#9957ec","#ff83cc"];function Cr(n,e,t){n.beginPath(),n.moveTo(t[0],t[1]);for(let i=2;i<t.length;i+=2)n.lineTo(t[i],t[i+1]);n.closePath(),n.fillStyle=e,n.fill()}function tT(n,e){let t=n.createLinearGradient(0,-.72,.56,.69);t.addColorStop(0,e[3]),t.addColorStop(.26,e[1]),t.addColorStop(.5,e[2]),t.addColorStop(.83,e[0]),t.addColorStop(1,e[2]),Cr(n,t,[0,-1,.83,-.12,0,1]);let i=n.createLinearGradient(0,-1,.83,-.12);i.addColorStop(0,e[2]),i.addColorStop(.54,e[0]),i.addColorStop(1,e[1]),Cr(n,i,[0,-1,.83,-.12,.24,.05]),Cr(n,e[3],[0,-1,.24,.05,0,-.12]),Cr(n,e[0],[0,-.12,.24,.05,0,1]),Cr(n,e[1],[.24,.05,.83,-.12,.44,.23]),Cr(n,e[3],[.24,.05,.83,-.12,.31,.065]),Cr(n,e[2],[0,1,.24,.05,.13,.53])}function nT(n,e,t,i,s){n.save(),n.globalAlpha=i;for(let r=0;r<s;r++){n.save(),n.rotate(r*2.39996);let a=e*(.32+t*(.78+r%5*.14)),o=e*(.12+r%4*.1),l=e*(r%3===0?.024:.008);Cr(n,(r%2?Kx:Zx)[r%4],[a,0,a+o,-l,a+o*1.24,0]),n.restore()}n.restore()}function Jx(n,e){let t=e.compact,i=document.createElement("div");i.className="double-reveal"+(t?" batch":""),i.setAttribute("aria-hidden","true");let s=document.createElement("canvas");i.append(s),n.append(i);let r=s.width=t?320:720,a=s.height=t?448:r,o=s.getContext("2d");function l(c,h){let f=$x((c-.32)/1.03),u=h?Math.min(h.x,n.clientWidth-h.x,r/a*h.y,r/a*(n.clientHeight-h.y)):0,d=h?Math.min(h.width*(t?1.55:2.75),2*(u-3)):0;if(i.hidden=d<=0||f===0||f===1,i.hidden)return;i.style.left=h.x+"px",i.style.top=h.y+"px",i.style.width=d+"px",i.style.opacity=String(Math.sin(f*Math.PI)),o.clearRect(0,0,r,a),o.save(),o.translate(r*.5,a*.5);let p=Math.min(r,a)*.225,v=eT(Math.min(1,f*2.2));nT(o,p,v,1-f,t?16:36);for(let m of[-1,1]){o.save(),o.scale(m,1),o.translate(p*(.32+.38*v),p*.05);for(let g=0;g<4;g++)o.save(),o.rotate(.34+v*.44+g*.26),o.translate(p*(.08+g*.085)*v,-p*(.04+g*.085)*v),o.scale(p*(.29-g*.049),p*(.87-g*.16)),tT(o,m<0?Kx:Zx),o.restore();o.restore()}o.restore()}return{paint:l,remove:()=>i.remove()}}var Jn=n=>Math.min(1,Math.max(0,n)),Ht=(n,e)=>{let t=document.createElement("div");return t.className=n,e&&(t.textContent=e),t};function jx(n,e,t,i){let s=Ht("stat-counter"),r=Ht("stat-caption",e);i>t&&r.append(Ht("stat-gain","+"+(i-t)));let a=Ht("stat-wheels"),o=String(i).length,l=Array.from({length:o},(c,h)=>{let f=Ht("stat-digit"),u=Ht("stat-strip");return f.append(u),a.append(f),{place:10**(o-1-h),strip:u,current:null}});return s.append(r,a),n.append(s),c=>{for(let h of l){let{current:f,next:u,offset:d}=hu(c,h.place);h.current!==f&&(h.strip.textContent=(f||"\xA0")+`
`+u,h.current=f),h.strip.style.transform="translateY("+-d+"em)"}}}function iT(n,e){let t=n.isMaxBreakNow,i=Ht("double-cutin"),s=["upper","lower"].map(a=>{let o=Ht("double-cutin-half "+a),l=Ht("double-cutin-panel"),c=Ht("double-cutin-portrait"),h=document.createElement("img"),f="./assets/series-"+n.seriesId+".webp";h.alt="",h.src=e?.(n)||f,h.addEventListener("error",()=>{h.src=f},{once:!0}),c.append(h);let u=Ht("double-cutin-copy");return u.append(Ht("double-cutin-tag",t?"JACKPOT // MAX BREAK \xD7 KIRA":"JACKPOT // DOUBLE TRIGGER"),Ht("double-cutin-title","LIMIT BREAK \xD7 KIRA FOIL"),Ht("double-cutin-subtitle",t?"\u6EE1\u7834\u8FBE\u6210 \xD7 \u9540\u5F69\u95EA\u5361":"\u754C\u9650\u7A81\u7834 \xD7 \u9540\u5F69\u95EA\u5361"),Ht("double-cutin-card",n.name),Ht("double-cutin-level","\u25C6 "+n.prevBreakLevel+" \u2192 "+n.newBreakLevel+" \u25C6")),l.append(c,u),o.append(l),i.append(o),o});function r(a,o){let c=1-(1-Jn(a/.19))**3,h=Jn((a-o+.3)/.3),f=1+.045*Jn(a/o);i.style.opacity=String(1-h**2),i.style.setProperty("--entry-x",-120*(1-c)+"%"),i.style.setProperty("--push",String(f)),s.forEach((u,d)=>{let p=d===0?-1:1;u.style.transform="translate("+p*105*h+"%, "+p*35*h+"%)"})}return{root:i,paint:r}}function Qx(n,e){let t=new Map;function i(){let o;for(let l of t.values())l.spot?.opacity>(o?.opacity??0)&&(o=l.spot);n.classList.toggle("is-lit",!!o),o&&(n.style.setProperty("--spot-x",o.box.x+"px"),n.style.setProperty("--spot-y",o.box.y+"px"),n.style.setProperty("--spot-size",o.box.width*.82+"px"),n.style.setProperty("--spot-opacity",String(o.opacity)),n.style.setProperty("--spot-ink",o.foil?"#57478c":"#675131"))}function s(o){let l=t.get(o);l?.root?.remove(),l?.statAnchor?.remove(),l?.doubleEffect?.remove(),t.delete(o),i()}function r(o,l){let c=o.card,h=l==="double";if(s(o.index),l==="cutin"){let B=iT(c,e);B.root.dataset.slot=o.index,n.append(B.root),t.set(o.index,B);return}if(l==="new"){let B=Ht("new-reveal"+(o.compact?" batch":""));B.dataset.slot=o.index,B.hidden=!0;let V=Ht("new-seal"),Q=Ht("new-impact"),H=Ht("new-register");for(let oe=0;oe<16;oe++){let _e=Ht("new-ray");_e.style.setProperty("--angle",oe*22.5+9+"deg"),Q.append(_e)}for(let oe=0;oe<4;oe++)H.append(Ht("new-corner"));let te=Ht("new-caption","// \u9996\u6B21\u6536\u5F55");te.append(Ht("new-rank",c.rarity)),V.append(Ht("new-word","NEW"),te),B.append(Q,H,V),n.append(B),t.set(o.index,{root:B,seal:V,rays:Q});return}let f=l==="foil"||h,u=l==="ascend"||h,d=h?Jx(n,o):null,p=l+(o.compact?" batch":""),v=Ht("reveal-card-fx "+p),m=Ht("reveal-stat-anchor "+p);v.dataset.slot=m.dataset.slot=o.index,v.hidden=!0;let g=Ht("reveal-slug"),w=Ht("reveal-title",h?"LIMIT BREAK \xD7 KIRA":f?c.didFoilUpgrade?"\u2726 FOIL UPGRADE":"\u2726 KIRA FOIL":"LIMIT BREAK"),M=Ht("reveal-subtitle",h?c.isMaxBreakNow?"\u6EE1\u7834\u8FBE\u6210 \xD7 \u9540\u5F69\u95EA\u5361":"\u754C\u9650\u7A81\u7834 \xD7 \u9540\u5F69\u95EA\u5361":f?c.didFoilUpgrade?"\u95EA\u5361\u5347\u683C":"\u9540\u5F69\u95EA\u5361":"\u754C\u9650\u7A81\u7834");g.append(w,M);let x=Ht("kira-die","\u2726 \u95EA / KIRA"),P=Ht("reveal-stat-jump"),S=Ht("reveal-register"),b=[],T=Ht("max-break-seal","\u2605 MAX LIMIT BREAK \u2605");T.hidden=!0,P.append(Ht("jump-mult",h?"\u7A81\u7834 "+c.prevBreakLevel+"\u2192"+c.newBreakLevel+" \xB7 \u95EA\u5361 \xD71.1":f?"\xD71.1":"\u5F53\u524D\u500D\u7387 \xD7"+(1+.05*c.newBreakLevel).toFixed(2)));let{fromAtk:y,fromHp:_,toAtk:A,toHp:L}=Ym(c,l),D={};if(A>y||L>_){P.classList.add("has-gains");let B=Ht("stat-pair");D.atk=jx(B,"ATK",y,A),D.hp=jx(B,"HP",_,L),P.append(B)}if(u){S.append(Ht("break-counter",c.prevBreakLevel+" \u2192 "+c.newBreakLevel));for(let B=1;B<=5;B++){let V=Ht("break-gem");S.append(V),b.push(V)}g.append(S),v.append(T,Ht("ascend-trails"))}v.append(g),f&&v.append(x),n.append(v),m.append(P),n.append(m);let N=n.getBoundingClientRect();t.set(o.index,{layerWidth:N.width,root:v,heading:g,stamp:x,stats:P,statAnchor:m,crown:T,chain:b,counters:D,doubleEffect:d})}function a(o,l,c){let h=t.get(o.index);if(!h)return;let{phase:f,t:u,length:d}=l,p=f==="double",v=f==="foil"||p,m=f==="ascend"||p;if(f==="cutin"){h.paint(u,d);return}if(!h.root||!c)return;h.root.hidden=u>=d,h.doubleEffect?.paint(u,c);let{root:g,seal:w,rays:M,heading:x,stamp:P,stats:S,crown:b,chain:T,counters:y,statAnchor:_}=h,A=c.width,L=A*1.4;g.style.left=c.x+"px",g.style.top=c.y+"px",g.style.width=A+"px";let D=Jn((d-u)/(v?.24:.17)),N=f==="new"&&["SR","SSR","UR"].includes(o.card.rarity);if(h.spot=!p&&(v||m)||N?{box:c,foil:v,opacity:Jn(u/.14)*D*(N?.49:o.compact?.72:.93)}:null,i(),w){let H=Jn(u/.18),te=Jn((u-.55)/.27),oe=1+.55*(1-H)**3-.11*Math.sin(Math.PI*H)-.15*te;w.style.transform="translate(-50%,-50%) rotate("+(-13+6*H)+"deg) scale("+oe+")",g.style.opacity=String(Jn(u/.035)*D);let _e=Jn((u-.035)/.5);M.style.transform="scale("+(.64+.68*(1-(1-_e)**3))+")",M.style.opacity=String(1-_e*_e);return}g.style.setProperty("--head-inset",Math.max(10,115+L/2-c.y)+"px"),g.style.opacity=String(D);let B=Jn((u-(p?.15:v?.49:.2))/.105);if(x.style.opacity=String(B),x.style.transform="translateX(-50%) skewX(-10deg) rotate(-3deg) translateX("+(1-B)*-22+"px)",v){let H=Jn((u-(p?.36:.55))/.22);P.style.opacity=String(Jn(H*5)*Jn((d-u)/.26)),P.style.transform="rotate(8deg) scale("+(1+1.2*(1-H)**3-.13*Math.sin(H*Math.PI*2))+")"}if(m){if(!p&&!o.compact&&A>185&&h.layerWidth>560){let te=c.x+A*.72+100<h.layerWidth?1:-1,oe=Math.max(110,Math.min(h.layerWidth-110,c.x+te*A*.67));x.style.left=A/2+oe-c.x+"px"}g.style.setProperty("--rise",-L*.48*l.pillar.head+"px"),g.style.setProperty("--rise-alpha",String(Math.sin(Math.PI*Jn((u-.3)/.65)))),T.forEach((te,oe)=>{let _e=oe===o.card.newBreakLevel-1&&l.level<o.card.newBreakLevel,ze=Jn((u-(o.card.isMaxBreakNow?.51+oe*.052:.49))/.19),Re=o.card.isMaxBreakNow||oe===l.level-1?Math.sin(ze*Math.PI):0;te.classList.toggle("lit",oe<l.level),te.classList.toggle("pending",_e),te.style.setProperty("--pending",String(.42+.58*Math.abs(Math.sin(u*17)))),te.style.setProperty("--burst",String(Re))});let H=o.card.isMaxBreakNow&&u>=.67;if(b.hidden=!H,g.classList.toggle("maxed",H),H){let te=Jn((u-.67)/.19);b.style.setProperty("--slam",String(1+.9*(1-te)**3-.1*Math.sin(te*Math.PI)))}}let V=c.statAnchor;_.style.left=V.x+"px",_.style.width=V.width+"px",_.style.setProperty("--slot-bottom",V.bottom+"px"),l.statRoll&&y.atk&&(y.atk(l.statRoll.atk),y.hp(l.statRoll.hp),S.classList.toggle("landed",l.statRoll.progress===1));let Q=Jn((u-(v&&!p?.37:.13))/.13);_.style.opacity=String(Q*l.statOpacity)}return{mount:r,paint:a,clear:s}}var sT=.24,rT=.56;function aT(n,e,t,i){let s=new Af({canvas:n,context:t,alpha:!0,antialias:!0,powerPreference:"high-performance"});s.setClearColor(0,0),s.toneMapping=ss;let r=s.capabilities.getMaxAnisotropy();e.anisotropy=Math.min(16,r);let a=gx(e,r);e.cardBacks=a,s.shadowMap.enabled=!i,s.shadowMap.type=Sh;let o=new Or,l=new ti(26,1,.1,60);l.position.set(0,0,14),l.lookAt(0,0,0);let c=Qv(s);o.environment=c.texture,o.environmentIntensity=1.05;let h=new qr(16054527,2.12);h.position.set(-3.8,5,7),h.castShadow=!i,h.shadow.mapSize.set(2048,2048),Object.assign(h.shadow.camera,{left:-6,right:6,top:5,bottom:-5}),h.shadow.bias=-7e-4,h.shadow.normalBias=.008,o.add(h);let f=new qr(14478591,1);f.position.set(4,-1,4),o.add(f);let u=new qr(16777215,1.4);u.position.set(2.5,4,-3),o.add(u),o.add(new gl(15528954,5069156,.77));let d=new Kt,p=new Kt,v=new Kt;o.add(d),d.add(p,v);let m=Fx(v),g,w,M,x,S=!i&&s.extensions.has("EXT_color_buffer_float")?[...t.getInternalformatParameter(t.RENDERBUFFER,t.RGBA16F,t.SAMPLES)].filter(Z=>Z>=2&&Z<=8):[];if(S.length){let Z=new Wn(1,1,{type:vi});g=new Pf(s,Z),x=new If(o,l),g.addPass(x),w=new ao(new De(1,1),.21,.2,1.03),Object.assign(w.blendMaterial,{blending:wh,blendSrc:Ka,blendDst:Ka,blendEquation:ns,blendSrcAlpha:Th,blendDstAlpha:Ka,blendEquationAlpha:ns}),g.addPass(w),M=new Lf,M.needsSwap=!1,g.addPass(M)}let b=1,T=1,y=1,_=null,A=1,L="",D=0,N=0,B=5,V=4,Q=0,H=0,te=0,oe=0,_e=0,ze=0,Re=null,ee=null,G=null,le=null,de=[],pe=null,Ie=null,st=0,xt=0,Me=-1,Ee=9,C=null,F=null,ne=null,fe=null,se=null,$e=null,ye=0,I=[],E=null,j=null,me=0,ge=0,ue=!1,He=[],Fe=0,pt=new De,ct=new xl,Ce=new De,Ne=Mn(),Ge=Mn(),ut=Qu(),tt=Mn(),Pt=Mn(),yt=!1,Et=null,Y=0,Je=0,ve=0,Ae=0;function Xe(Z){Z&&(Z.removeFromParent(),xo(Z))}function je(){z(),C&&Xe(C.outgoing);let Z=new Kt;Z.add(...p.children),se={mode:L,root:Z,book:Re,picks:He,key:fe}}function z(){Xe(se?.root),se=null}function xe(Z,W){if(se?.mode!==Z||Z==="carousel"&&se.key!==W)return null;let he=se;return se=null,Ue(Z),p.add(...he.root.children),Re=he.book,He=he.picks,he}let Se=new Map,re=new Set;function Te(){for(let Z of Se.values())Z.dispose();Se.clear()}function Ue(Z){(L==="binder"&&Z!=="binder"&&Z!=="carousel"||L==="carousel"&&Z==="inspect")&&je(),(Z==="binder"||Z==="carousel"||Z!=="inspect"&&se?.mode==="carousel")&&z(),G?.root.removeFromParent(),Te(),re.clear(),xo(p),m.reset(),n.style.cursor="";let k=Z==="pack"||Z==="shop";h.intensity=k?1.26:2.12,o.environmentIntensity=k?.82:1.05,l.position.set(0,0,14),l.zoom=1,l.lookAt(0,0,0),L=Z,N=0,Fe=0,Re=ee=G=le=pe=Ie=C=F=null,de=[],He=[],Pt.set(0,0,0),me=ge=0,Me=-1,st=xt=te=oe=0,Z!=="inspect"&&(E=null)}function U(Z,W){B=Z,V=W,J()}function J(){l.aspect=b/T;let Z=X()*(T/y);if(l.fov=2*Math.atan(Z/28)*180/Math.PI,_){let{left:W,top:he,width:q,height:k}=_;l.setViewOffset(b,y,-W,-he,q,k)}else l.clearViewOffset()}function X(){return Math.max(V,B*y/b)}function ce(Z,W,he,q=0,k=null){if(b=Z,y=W,T=W+2*q,_=k,A=he,s.setDrawingBufferSize(k?.width??b,k?.height??T,A),g){s.getDrawingBufferSize(Ce);let{x:Oe,y:ke}=Ce,qe=Oe*ke<=175e4?8:4,vt=Math.max(Math.min(...S),...S.filter(Bt=>Bt<=qe)),rt=g.readBuffer;rt.samples!==vt&&(rt.dispose(),rt.samples=vt),g.setSize(Oe,ke)}L==="reveal"?Rt():L==="arena"&&Et&&Et.portrait!==K()?Pe():J()}function dt(Z,W,he){let q=Z.children.map(ke=>ke.userData.card),k=wo(q,he?0:Math.floor(q.length/2)),Oe=Z.children.map((ke,qe)=>({model:ke,position:ke.position.clone(),roll:ke.rotation.z,track:k[qe]}));return{outgoing:Z,departing:Oe,elapsed:0,tracks:wo(W,he?0:Math.floor(W.length/2))}}function Le(Z,W=0,he){let q=L==="binder",k=q?Math.sign(W-ye):0,Oe=q?fe:xe("binder",he)?.key;if(!Re)Ue("binder"),Re=Ux(e,Z.slice(0,5),l.position.z),p.add(Re.root);else if(k||Oe!==he){C&&Xe(C.outgoing);let qe=!k&&Oe?.width===he.width?he.slots.map(rt=>Oe.slots.indexOf(rt)):[],vt=Re.refill(Z.slice(0,5),qe);k?C=dt(vt,Z,!1):(Xe(vt),C=null)}fe=he,ye=W,Me=-1,Re.cassette.userData.index=-2,He=[...Re.cards,...Re.cassette.children.filter(qe=>!qe.userData.slot)];let ke=dc(Re.cards.length);U(ke.width,ke.height)}function be(Z,W,he=0,q){if(!xe("carousel",q)){if(he&&L==="carousel"){C&&Xe(C.outgoing);let k=new Kt;p.add(k),k.add(...He),C=dt(k,Z,!0)}else Ue("carousel");He=Z.map((k,Oe)=>{let ke=da(e,k,{printWidth:e.tableWidth,fullBack:!1});return ke.userData.index=Oe,p.add(ke),ke})}fe=q,ut.open(W,0),U(Si.width,Si.height)}function Ve(Z=1,W=[]){Ue("pack"),Q=H=0;let he=new Kt,q=new Kt,k=Mu(e,Z);for(let[Oe,ke]of W.entries()){let qe=Mu(e,ke);qe.pack.rotation.set(-.1,Oe?-.26:.2,Oe?-.23:.23),qe.pack.position.set(Oe?.7:-.73,Oe?.08:.02,-.35-Oe*.055),q.add(qe.pack)}k.pack.rotation.set(-.02,-.09,-.065),k.pack.position.z=.24,he.add(q,k.pack),ee={group:he,background:q,...k,deformSeal:yx(k.strip)},p.add(he),U(W.length?4.42:3.96,4.22)}function it(Z,W){let he=JSON.stringify(W.map(({id:k,price:Oe})=>[k,Oe]));if(G?.key!==he){if(Ue("shop"),$e?.key!==he){Xe($e?.root);let k=new Kt,Oe=Dx(k,W,Z),ke=W.map(({id:qe},vt)=>{let{pack:rt}=Mu(e,qe);return rt.rotation.set(-.03,-.22,-.09),rt.userData.index=vt,k.add(rt),rt});$e={key:he,root:k,items:ke,...Oe}}G=$e,He=G.items,p.add(G.root),U(9.26,4.7)}G.select(Z);let q=W.findIndex(k=>k.id===Z);for(let[k,Oe]of W.entries()){let ke=He[k],qe=gc(k,q);ke.position.set(qe.x,qe.y,qe.z),ke.scale.setScalar(Oe.id===Z?.92:.81)}}function we(){return L!=="pack"||!ee?null:fu(...xx.map(Z=>{let W=ee.pack.localToWorld(Ne.fromArray(Z)).project(l);return[(1+W.x)*b/2,(1-W.y)*T/2]}))}function nt(Z){let W=Math.max(0,...Z.map(fn)),he=$l[W],q=p.worldToLocal(ee.pack.localToWorld(Mn(0,1.34,.22)));m.beam(q,Mn(q.x+.47,q.y+3.4,q.z-.25),W>=2?he:wt,1.39,.6),m.shock(q,he,2.24),m.burst(q,he,82,1.17,1.38)}function Ke(Z,W){let he=W===void 0?He.find(ke=>ke.userData.card?.id===Z):de[W];if(ne=null,!he||!["binder","carousel","reveal"].includes(L))return;let q=n.getBoundingClientRect(),k=he.getWorldPosition(Mn()).project(l),Oe=he.localToWorld(Mn(.775,0,0)).project(l);ne={x:q.left+(k.x+1)*q.width/2,y:q.top+(1-k.y)*q.height/2,width:Math.abs(Oe.x-k.x)*q.width}}function Ct(Z,W=1,he=!1,q=!1,k){let Oe=L==="inspect"&&Z.id===E,ke=Oe&&j==="pending",qe=Oe&&Z.isFoil&&!I[0]?.isFoil&&W===0,vt=ne;if(ne=null,Ue("inspect"),!Oe||q){oe=te=0;let rt=Z.mystery||fn(Z)===2;Q=rt?-.12:0,H=rt?-.06:0,ze=q?Q:-.39,_e=q?H:-.12}if(qe&&(Q=ze=Math.round(ze/Mi)*Mi,H=_e=0),E=Z.id,j=Z.artStatus,I=[Z],le=da(e,Z,{sweep:W,frontSheet:k}),p.add(le),He=[le],he?U(Si.width,Si.height):U(2.12,2.79),vt){let rt=n.getBoundingClientRect(),Bt=X()/y;F={source:Mn((vt.x-rt.left-rt.width/2)*Bt,(rt.top+rt.height/2-vt.y)*Bt,0),scale:vt.width*Bt/1.55}}if(ke&&Z.artStatus==="ready"){let rt=Mn(0,.08,.25),Bt=$l[fn(Z)];m.shock(rt,Bt,2.8),m.burst(rt,Bt,88,1.35)}}function Rt(){yt?U(Si.width,Si.height):b/y<1.12?U(5.85,5.47):U(9.15,3.58)}function Tt(Z){let W=b/y<1.12,he=W?3:5,q=Math.floor(Z/he),k=Math.min(he,de.length-q*he),Oe=Z%he-(k-1)/2;return{x:Oe*(W?1.63:1.64),y:W?(.5-q)*2.38:Math.cos(Oe*.68)*.21,z:.06+Z*.014,roll:Oe*-.052}}function kt(Z,W,he=[],q=!1){let k=L==="reveal"&&Z.length===I.length&&Z.every((ke,qe)=>ke.id===I[qe]?.id),Oe=k?de.map(ke=>ke.rotation.y):null;Ue("reveal"),I=Z;for(let ke of W)re.add(ke);yt=q,q&&ut.open(W.at(-1)??0,0),k&&(N=1.1),de=Z.map((ke,qe)=>{let vt=da(e,ke.didLimitBreak?{...ke,revealInk:!0}:ke,{printWidth:e.tableWidth,backFacing:!0,sweep:he[qe]??1,foilCue:Is(ke)&&ke.foilRevealMode==="direct"});return vt.userData.index=qe,vt.rotation.y=Oe?.[qe]??(re.has(qe)?0:Math.PI),vt.userData.flipAngle=vt.rotation.y,p.add(vt),vt}),He=de,Rt()}function mn(Z,W,he){if(!W&&he&&!ue&&!re.has(Z)){let q=fn(I[Z]),k=de[Z].position;q>1&&m.shock(k,$l[q],2.29),m.burst(k,$l[q],q>1?47:18,q>1?.8:.56)}re.add(Z),W&&de[Z]&&(de[Z].userData.flipAngle=0),yt&&ut.select(Z)}function R(Z,W){let he=L==="inspect"?le:de[Z];if(!he)return;let q=he.userData,k=q.surface,Oe=W?.phase==="waiting"?null:W?.phase;if((q.reveal?.phase!==W?.phase||!W)&&(Se.get(Z)?.dispose(),Se.delete(Z),Oe)){let rt=td(he,Oe,q.card.isMaxBreakNow,fn(q.card));v.add(rt.root),Se.set(Z,rt)}q.reveal=W,k.flash.value=W?.impact??0,k.uFusionFlash.value=(W?.impact??0)**2;let ke=W?.phase==="foil"||W?.phase==="double",qe=W?.statRoll?.progress??0;k.uStatPulse.value=Math.sin(Math.PI*qe)*(ke?-1:1),k.uAscendProgress.value=W?.ascend??0,k.uNewPulse.value=W?.newPulse??0,k.uFoilSweep.value=W?.sweep??1,q.paintFoil?.(k.uFoilSweep.value,W)}function $(Z){let W=L==="inspect"?le:de[Z];if(!W)return null;let he=W.getWorldPosition(Ne).project(l),q=W.localToWorld(Ge.set(.775,0,0)).project(l),k=L==="reveal"&&!yt?Tt(Z):{x:0,y:0,z:0},Oe=y/X()*l.position.z/(l.position.z-k.z);return{x:(1+he.x)*b/2,y:(1-he.y)*T/2-(T-y)/2,width:Math.max(1.1*y/X(),Math.abs(q.x-he.x)*b),statAnchor:{x:b/2+k.x*Oe,bottom:y/2+(1.085-k.y)*Oe,width:1.55*Oe}}}function ie(Z,W){let he=L==="inspect"?le:de[Z],q=he?.userData.surface;q?.uIsFoil.value&&(!ue&&q.uFoilSweep.value===0&&W>0&&W<1&&(L==="inspect"&&(ge=Math.max(ge,.022)),m.burst(he.position,qt,19,.62,.46)),Pm(he,W))}function ae(Z,W={}){if(Ue("arena"),pe=kx(e,Z,W),pe.relay=W.relayFormation,pe.seats=pe.slots,p.add(pe.root),Et=W.compact?{battle:!W.preview,pair:["player","enemy"].map(he=>Z.find(q=>q.side===he)?.key),portrait:null}:null,Et?Pe():(U(9.3,5.32),pe.relay&&Be()),He=[...pe.entries.values()].map(he=>he.card),!W.preview)for(let he of Hu(Z,W.mode))Qe(pe.entries.get(he.key))}function K(){return Et.battle?matchMedia("(orientation: portrait)").matches:b/y<.86}function Pe(){Et.portrait=K();let Z=Gu(pe.slots.length,Et.portrait,Et.battle);U(Z.width,Z.height),pe.seats=Xu(pe.slots,Et.pair,Et.portrait,Et.battle);let W=pe.seats[0]?.grounded;W&&(pe.floor.scale.x=W.widthScale,pe.floor.rotation.x=W.pitch,pe.floor.position.y=W.y),Be()}function Be(){let Z=pe.relay?.seats(pe.seats)??pe.seats;pe.relayProgress=pe.relay?.progress;for(let{f:W,x:he,y:q,z:k,roll:Oe,scale:ke,yaw:qe,grounded:vt}of Z){let rt=pe.entries.get(W.key);rt.grounded=vt,rt.home.set(he,q,k),rt.scale=ke,rt.angle=Oe,rt.yaw=qe,rt.card.position.copy(rt.home),rt.card.scale.setScalar(ke),rt.card.rotation.set(-.018,qe+(W.mystery?Math.PI:0),Oe),pe.relay&&rt.shadow&&(rt.shadow.position.set(he,-1.73+k*.11,k),rt.shadow.scale.setScalar(ke/rt.slot.scale))}}function Qe({card:Z,slot:W}){W.f.mystery||!W.f.isFoil||Z.userData.foilEntered||(Z.userData.foilArrival=N,Z.userData.foilEntered=!0)}function We(Z){for(let[W,he,q]of[[Z.actor,Z.actorHp,Z.actorShield],[Z.target,Z.hp,Z.shield]]){let k=pe.entries.get(W);k&&(k.hp=he??k.hp,k.ward.visible=q>0,k.cracks.visible=k.hp>0&&k.hp/k.totalHp<.32)}if(Z.ko){let W=pe.entries.get(Z.target);W.card.visible=!1,W.shadow&&(W.shadow.visible=!1)}}function bt(Z){Et&&!pe.relay&&Z.some(W=>!Et.pair.includes(W))&&(Et.pair=Z,Pe()),pe.matchup?.(...Z.map(W=>pe.entries.get(W).slot))}function At(Z,W){let he=pe.entries.get(Z.actor),q=pe.entries.get(Z.target);bt(Z.matchupPair),Z.shieldBefore!==void 0&&(q.ward.visible=Z.shieldBefore>0),Qe(he),Qe(q);let k=(Z.type==="burst"?Z.members||[]:[]).map(qe=>pe.entries.get(qe)).filter(Boolean).map(qe=>({entry:qe,visible:qe.card.visible})),Oe=new Map;for(let qe of Z.casts||[]){let vt=pe.entries.get(qe.actor);vt&&!Oe.has(vt)&&Oe.set(vt,qe)}let ke=new Set([he,q,...Oe.keys()]);for(let qe of Z.statusEffects||[]){let vt=pe.entries.get(qe.target);vt&&ke.add(vt)}Ie={a:he,b:q,e:Z,clock:W,burstMembers:k,casters:Oe,afflicted:ke,moving:new Set([he,q,...Oe.keys()])}}function gt(Z,W){if(!Ie)return;let{a:he,b:q,e:k,clock:Oe,burstMembers:ke,casters:qe,afflicted:vt,moving:rt}=Ie,Bt=Oe.frame,{t:gn,after:un,recoil:Ji,recovery:It,flight:rn}=Bt,Xt=St=>({...St.home,f:St.slot.f,roll:St.angle,scale:St.scale,grounded:St.grounded??St.slot.grounded}),ft=Xt(he),zt=Xt(q),Fn=Du(b,y,y/X(),_);for(let St of rt){let an=qe.get(St),bn=Fu(St===he?ft:St===q?zt:Xt(St),ft,zt,k,Bt,W,Fn,an);if(an){let cn=pa(Bt,an);St.card.userData.surface.uSkillSweep.value=W?0:cn.sweep,St.card.userData.surface.uSkillWeight.value=cn.weight}St.card.position.set(bn.x,bn.y,bn.z),St.card.rotation.z=bn.roll,St.card.rotation.y=St.yaw+bn.yaw,St.card.rotation.x=-.018+bn.pitch,St===q&&k.ko&&St.shadow&&It>0&&!W&&(St.shadow.visible=!1),St.card.scale.set(bn.scale*bn.width,bn.scale,bn.scale)}if(ke.length&&Oe.elapsed>=0){let St=W?0:Math.sin(Math.PI*Bt.motionTime);ke.forEach(({entry:an,visible:bn},cn)=>{let Tn=an.card;Tn.visible=!W&&gn<1||bn;let Co=Et?.portrait?.83:1.55,t2=(cn-1)*Co;rt.has(an)||(Tn.position.copy(an.home),Tn.scale.setScalar(an.scale),Tn.rotation.z=an.angle),Tn.position.set(zn(Tn.position.x,t2,St),zn(Tn.position.y,.4,St),Tn.position.z+St*1.1),Tn.scale.setScalar(zn(Tn.scale.y,Et?.portrait?.52:.85,St)),Tn.rotation.z*=1-St,Pm(Tn,W?1:gn)})}pe.board.updateWorldMatrix(!0,!0),v.worldToLocal(he.card.getWorldPosition(Ne)),v.worldToLocal(q.card.getWorldPosition(Ge));let jn=Mn(zt.x-ft.x,zt.y-ft.y,0).normalize(),To=k.type==="dodge",ri=k.cue==="melee"&&k.actorClass==="shielder",_a=St=>v.worldToLocal(pe.board.localToWorld(Mn(St.x,St.y,St.z))),Ma=To&&_a(ac(ft,zt,k)),ba=Ma||Ge,nd=_a(zt);nd.scale=q.scale;let Zm=Fn.top*(l.position.z-nd.z-.4)/l.position.z-.06,Ls=Iu(Ne,ba,he.scale,k.cue,nd,Zm),Jm=Math.atan2(ba.y-Ls.y,ba.x-Ls.x),Ao=Ne;if(!W){for(let[an,bn]of qe){let cn=pa(Bt,bn);cn.lift>0&&Su(m.inkAt(null,1,0,an.card),cn,k.type==="burst"?"burst":an.slot.f.rarity,bn,k.tint,an.slot.f.classId)}if(!Ie.curseCharged&&he.slot.f.classId==="ex"&&qe.has(he)&&Bt.castProgress>=.68&&(Ie.curseCharged=!0,m.shock(Ne,wt,1.65*he.scale,"diamond"),m.burst(Ne,wt,20,.95,1.05),m.burst(Ne,MAGENTA,14,.82,.85)),ke.length&&Oe.elapsed>=0&&gn<.7){let an=ke.map(({entry:cn})=>v.worldToLocal(cn.card.getWorldPosition(Mn())));Ao=an.reduce((cn,Tn)=>cn.add(Tn),Mn()).multiplyScalar(1/an.length),Ao.y+=.28;let bn=Math.sin(Math.PI*Math.min(1,gn/.7));an.forEach((cn,Tn)=>{let Co=Math.max(.55,ke[Tn].entry.card.scale.y);Ru(m.inkAt(cn,Co),(Ao.x-cn.x)/Co,(Ao.y-cn.y)/Co,gn,bn,Tn)})}let St=ri?"shield":k.type!=="burst"&&["magic","phase","reflect"].includes(k.cue)&&k.cue;if(St&&(gn<ln||St==="phase"&&un<.32)){let an=0;if(St==="phase"){let Tn=qe.has(he)&&Bt.castProgress>=.42?Math.sin(Math.PI/2*Math.min(1,(Bt.castProgress-.42)/.58))*.72:0;an=gn<ln?Math.max(Tn,Ut((gn-.02)/(Zn-.02),0,1))*(1-rn*.32):(1-un/.32)*.68}else an=(ri?Ut((gn-Zn)*12,0,1):.38*Bt.castProgress+.62*Bt.brace)*(1-rn*.58);let bn=k.cue==="phase"?Math.max(.62*q.scale,Math.min(q.scale*1.15,(Zm-Ls.y)*2.35)):he.scale,cn=ri?-.18*jn.x:k.cue==="magic"?Jm:0;an>.01&&wu(m.inkAt(Ls,bn,cn),St,Math.max(Bt.castDrift,Math.min(1,gn/Zn)),an)}k.type!=="burst"&&["ranged","magic","phase","reflect"].includes(k.cue)&&gn<=ln&&m.projectile(Ls,ba,k.cue,rn,k.heavy,k.cue==="phase"?q.scale:he.scale),!Ie.launched&&gn>=Zn&&(Ie.launched=!0,k.cue==="ranged"&&m.shock(Ls,Zs,.75),k.cue==="phase"&&(m.afterimage(Ne,he.scale,he.angle,wt,!0),m.shock(Ls,MAGENTA,1.35*q.scale,"diamond"),m.burst(Ls,wt,16,.88,-.95)),k.cue==="reflect"&&m.shock(Ls,Wt,1.15,"diamond")),To&&!Ie.evaded&&gn>=.18&&(Ie.evaded=!0,m.afterimage(_a(zt),q.scale,q.angle,"#d4beff",!0))}if(Oe.contact){let St=W?.9:k.ko?3.1:k.heavy?2.55:1.8,an=k.quiet&&!(k.type==="assist"&&k.ward)?Ne:Ge,bn=k.cue==="status"&&k.statusEffects?.some(cn=>cn.kind==="debuff");if(k.quiet)bn?(m.shock(Ge,wt,1.65*q.scale,"diamond"),W||(m.burst(Ge,MAGENTA,18,.92,1.25),m.burst(Ge,wt,18,1.05,1.45))):(k.cue!=="status"||!k.statusEffects?.length)&&m.shock(an,k.tint,St*.78),k.cue==="heal"&&m.burst(Ne,Wt,W?5:20,.29,1.65);else if(To)!W&&k.cue==="melee"&&(ri?m.shock(Ma,qt,.93,"ground"):m.slash(Ma,Math.atan2(jn.y,jn.x)+.54,qt,.72)),m.sparks(Ma,jn,qt,W?3:9,.62);else if(!W&&k.cue==="melee"&&!ri&&(m.slash(Ge,Math.atan2(jn.y,jn.x)+.54,k.tint,k.heavy?1.34:1),k.heavy&&m.slash(Ge,Math.atan2(jn.y,jn.x)-.65,k.edgeTint,1.12)),!W&&k.type==="burst"&&(m.beam(Ao,Ge,qi,.69,.27),m.burst(Ge,bi,36,1.6,.73)),m.shock(Ge,k.tint,St*(k.cue==="ranged"||k.cue==="melee"&&!ri?.74:1),ri?"ground":k.cue==="phase"||k.cue==="reflect"?"diamond":"ring"),k.cue==="phase")m.burst(Ge,wt,W?5:22,1.05,1.25),m.burst(Ge,MAGENTA,W?4:18,.95,1.55);else if(k.cue==="dot"||ri||k.cue==="magic"){let cn=k.dotType==="burn";m.burst(Ge,k.tint,W?5:ri||k.dotType==="mine"?42:27,ri?1.35:.86,cn?2.9:.55)}else{let cn=Math.atan2(jn.y,jn.x)+(k.cue==="melee"?.48:0),Tn={x:Math.cos(cn),y:Math.sin(cn),spread:k.cue==="ranged"?.3:.75};m.sparks(Ge,Tn,k.tint,W?5:k.heavy?29:24,k.cue==="ranged"||k.heavy?1.7:1.2),!W&&k.heavy&&m.sparks(Ge,Tn,k.edgeTint,11,1.82)}}if(Oe.impacted){for(let St of k.statusEffects||[]){let an=pe.entries.get(St.target);an&&St.kind==="buff"&&Hm(an.card,"buff",un,W)}he.ward.visible=k.actorShield>0,q.ward.visible=k.shield>0||!W&&k.shieldBroken&&un<.11,q.ward.material.opacity=k.shieldBroken&&!k.shield?.96*Math.max(0,1-un/.11):Math.max(sc(N,W),k.absorbed>0&&!k.shieldBroken?1-un*3:0),q.cracks.visible=k.hp>0&&k.hp/q.totalHp<.32}for(let St of vt){let an=qe.get(St),bn=!W&&an&&pa(Bt,an),cn=k.ko&&St===q&&Oe.koReleased?0:Lu(St.slot.f,k,Bt,bn,Oe.impacted);(cn>0||St.card.userData.statusInk?.curse)&&(Hm(St.card,"curse",un,W,cn*(W?.52:1),N),!W&&cn>0&&Cu(m.inkAt(null,1,0,St.card),N,cn))}let Eo=Oe.impacted&&!k.quiet&&k.type!=="dodge",jm=Eo?(1-un)**4:0;q.card.userData.surface.flash.value=k.ko?(W?.08:.45)*Math.max(0,1-un*12)**2*Number(Eo):jm*(W?.1:k.blocked?.28:.7),q.cracks.material.opacity=.4+.59*jm,!W&&Eo&&un<1&&((!k.ko||!Oe.koReleased)&&Pu(m.inkAt(Ge,q.scale),k,un,Jm),k.absorbed>0&&!k.shieldBroken&&un<.27&&Eu(m.inkAt(null,1,0,q.card),un),k.ko&&It<.31&&nc(m.inkAt(null,1,0,q.card),un,It),k.ko&&Oe.koReleased&&!Ie.shattered&&(Ie.shattered=!0,m.shatter(Ge,q.slot.f),m.shock(Ge,wr,1.42)),k.ko&&It>0&&It<.7&&(Ie.trail=(Ie.trail??.05)+Z,Ie.trail>=.042&&(Ie.trail%=.042,m.burst(Ge,bu,4,.54,-.28))));let e2=!W&&Eo?Ji*(ri?.13:k.heavy||k.ko?.085:.025):0;if(Pt.set(zt.x-ft.x,zt.y-ft.y,0).normalize().multiplyScalar(e2),k.ko){let St=Bt.burst;Ox(pe,(ft.x+zt.x)/2,(ft.y+zt.y)/2,Math.max(ft.z,zt.z)+.4,St?.width||0,St?.opacity||0),St&&(Pt.x+=St.kickX,Pt.y+=St.kickY)}me=!W&&Eo&&(k.heavy||k.ko||k.type==="burst")?.035*(1-It):0,gn>=1&&(We(k),Ie=null)}function et(Z,W){if(!C)return;if(C.elapsed+=Z,W||C.elapsed>=yc){Xe(C.outgoing),C=null;return}let{outgoing:he,elapsed:q}=C;if(he.visible=q<xc,!he.visible)return;let k=X();for(let{model:Oe,position:ke,roll:qe,track:vt}of C.departing){let rt=Ku(q,vt);Oe.position.set(ke.x+rt.x*k,ke.y+rt.y*k,ke.z),Oe.rotation.z=qe+rt.roll}}function ht(Z,W){Ee+=Z;let he=1-Math.exp(-Z*6);l.position.x=zn(l.position.x,W?0:st*.21,he),l.position.y=zn(l.position.y,W?0:-xt*.1,he),l.lookAt(0,0,0);let q=C;Re.cassette.rotation.z=Zt.roll,Re.cassette.rotation.y=Zt.yaw+(W?0:st*.065),Re.cassette.rotation.x=Zt.pitch+(W?0:xt*.04),tt.set(0,0,1).applyQuaternion(Re.cassette.quaternion);let k=Math.floor(Re.cards.length/2),Oe=q&&q.tracks[k]?Er(q.elapsed,q.tracks[k]).recoil:0;Re.cassette.position.set(Zt.x,Zt.y+(W?0:Math.sin(D*.81)*.028),Zt.z).addScaledVector(tt,-.19*Oe);for(let ke of Re.cards){let qe=ke.userData,vt=qe.slot,rt=q&&Er(q.elapsed,q.tracks[qe.index]),Bt=rt?.distance||0;ke.visible=rt?.visible??!0;let gn=qe.index===Me&&!q?1:0;qe.focus=zn(qe.focus,gn,W?1:1-Math.exp(-Z*13));let un=qe.focus;if(qe.surface.flash.value=un*(W?.15:.21+.25*Math.exp(-Math.pow(Ee/.24,2))),rt&&(qe.surface.flash.value=Math.max(qe.surface.flash.value,rt.flash*(vt.mounted?.52:.23))),vt.mounted){let It=Re.cassette.scale;ke.position.set((rt?.x||0)/It.x,(rt?.y||0)/It.y,_o.z+Bt/It.z),ke.rotation.set(rt?.pitch||0,_o.yaw+(rt?.yaw||0),rt?.roll||0),rt?.landed&&!q.flashed&&(q.flashed=!0,ke.getWorldPosition(Ge),m.shock(Ge,wt,1.85),ge=Math.max(ge,.065));continue}let Ji=W?0:Math.sin(D*.85+qe.index*.77)*.026;ke.position.set(vt.x+(rt?.x||0),vt.y+(rt?.y||0)+Ji+un*.17,vt.z+un*.46).addScaledVector(tt,Bt),ke.rotation.set(-.026+un*te+(rt?.pitch||0),vt.yaw+un*oe+(rt?.yaw||0),vt.roll*(1-un*.35)+(rt?.roll||0)),ke.scale.setScalar(vt.scale*(1+un*.075))}}function Ze(Z,W,he,q,k=null,Oe=0,ke=0){D+=he,N+=he,ue=q;let qe=q?1:1-Math.exp(-he*12);if(Y=zn(Y,q?0:ve,qe),Je=zn(Je,q?0:Ae,qe),Fe=Ut(Fe+he/.3,0,1),L==="pack"&&ee)if(ee.group.visible=k?.exit!==1,k)ee.deformSeal(k),ee.strip.position.set(k.direction*k.exit*_r*.64,k.exit*_r*.94,k.exit*.26),ee.strip.rotation.z=-k.direction*k.exit*.45,ee.lower.position.y=-k.exit*4.4,ee.lower.rotation.z=k.exit*.27,ee.background.position.y=-k.exit*4.4;else{let It=q?0:1-Oe;ee.group.rotation.y=Math.sin(D*.48)*.13*It+Q,ee.group.rotation.x=Math.cos(D*.42)*.037*It+H,ee.group.position.y=Math.sin(D*.81)*.045*It,ee.pack.scale.setScalar(1+Oe*.14),ee.deformSeal({start:0,end:0}),ee.strip.position.set(0,0,0),ee.strip.rotation.z=0,ee.lower.position.set(0,0,0),ee.lower.rotation.z=0,ee.background.position.y=0}if(L==="inspect"&&le){let It=q?1:1-Math.exp(-he*15),rn=!I[0]?.mystery&&fn(I[0])>=3,Xt=rn&&!q?1:0;_e=zn(_e,H+te+Je+Xt*.021*Math.sin(D*.54),It),ze=zn(ze,Q+oe+Y+Xt*.038*Math.sin(D*.43),It);let ft=ze+ke;le.rotation.set(_e,ft,rn||fn(I[0])<2||Math.cos(ft)<0?0:.015),F||le.scale.setScalar(1);let zt=F&&!q?_i(Ut(N/.32,0,1)):1,Fn=fn(I[0])===0||fn(I[0])===1&&!I[0]?.isFoil,jn=q||Fn||I[0]?.rarity==="SSR"||Math.cos(ft)<0?0:Math.sin(D*.8)*.013;F?(le.position.copy(F.source).multiplyScalar(1-zt),le.position.y+=jn,le.scale.setScalar(zn(F.scale,1,zt)),zt===1&&(F=null)):le.position.set(0,jn,0)}if(et(he,q),L==="binder"&&Re&&ht(he,q),G?.update(he,q),L==="carousel"&&(ut.update(he,q),He.forEach((It,rn)=>{let Xt=ut.slot(rn),ft=C&&Er(C.elapsed,C.tracks[rn]);It.position.set(Xt.x+(ft?.x||0),Xt.y+(ft?.y||0),Xt.z).addScaledVector(gs,ft?.distance||0),It.visible=(ft?.visible??!0)&&(!!C||Math.abs(Xt.x)<X()*b/y/2+.79),It.rotation.set(Je+(ft?.pitch||0),Xt.yaw+Y+(ft?.yaw||0),Xt.roll+(ft?.roll||0)),It.userData.surface.flash.value=(ft?.flash||0)*(rn===0?.48:.2),rn===0&&ft?.landed&&!C.flashed&&(C.flashed=!0,ge=Math.max(ge,.037)),It.scale.setScalar(Xt.scale)})),L==="reveal"&&(yt&&ut.update(he,q),de.forEach((It,rn)=>{if(yt){let ft=ut.slot(rn);It.visible=Math.abs(ft.x)<X()*b/y/2+.79,It.position.set(ft.x,ft.y,ft.z),It.rotation.z=ft.roll,It.scale.setScalar(ft.scale)}else{let ft=Tt(rn),zt=q?1:_i(Ut((N-rn*.045)/.6,0,1));It.position.set(ft.x*zt,zn(-.26,ft.y,zt),ft.z+.4*Math.sin(zt*Math.PI)),It.rotation.z=zn(-.18,ft.roll,zt)}let Xt=re.has(rn)?0:Math.PI;It.userData.flipAngle=zn(It.userData.flipAngle,Xt,q?1:1-Math.exp(-he*13)),It.rotation.y=It.userData.flipAngle,It.rotation.x=0,yt||It.scale.setScalar(1)})),L==="arena"){pe.relay&&pe.relayProgress!==pe.relay.progress&&Be(),pe.floatPreview?.(N,q);for(let{card:It,ward:rn}of pe.entries.values()){rn.visible&&(rn.material.opacity=sc(N,q));let Xt=It.userData.foilArrival;if(Xt==null)continue;let ft=q?1:Ut((N-Xt)/.46,0,1);It.userData.surface.uKiraArrival.value=ft,ft===1&&delete It.userData.foilArrival}gt(he,q)}me*=Math.exp(-he*5),ge*=Math.exp(-he*9);let vt=0,rt=0,Bt=0,gn=0;for(let[It,rn]of Se){let Xt=L==="inspect"?le:de[It],ft=Xt.userData.reveal,{phase:zt,t:Fn,compact:jn,pillar:To}=ft,ri=L==="inspect"?1:jn||de.length>1?.58:.8;rn.root.position.copy(Xt.position);let _a=ft.push*ri;_a>vt&&(vt=_a,rt=Xt.position.x,Bt=Xt.position.y),gn=Math.max(gn,ft.shake*ri),Xt.position.y+=ft.lift*Xt.scale.y,Xt.position.z+=ft.depth*ri,Xt.rotation.y+=ft.rock,Xt.rotation.x-=.08*ft.charge+.12*ft.rock,(zt==="foil"||zt==="new")&&rn.root.position.copy(Xt.position),rn.root.scale.copy(Xt.scale);let Ma=X()*T/y*.56,ba=Math.max(3.8,1.32+(Ma-rn.root.position.y)/Xt.scale.y);rn.draw(Fn,To,ba,jn||L==="reveal"&&de.length>1)}(L==="inspect"||L==="reveal")&&(l.position.x=rt*vt/(1+vt),l.position.y=vt?Bt*vt/(1+vt):Bt),l.zoom=1+me+vt,l.updateProjectionMatrix(),d.position.x=L==="arena"?Pt.x:Math.sin(D*74)*(ge+gn),d.position.y=L==="arena"?Pt.y:Math.cos(D*69)*(ge+gn)*.52,p.scale.setScalar(q?1:.979+.021*_i(Fe)),a.time.value=q?0:D,vx(p,a.time.value,l);let Ji=!q&&Ie?.e.ko&&Ie.clock.impacted?.35+.65*Math.min(1,Ie.clock.frame.recovery*2):1;m.update(he*Ji,A),g?g.render():s.render(o,l)}function Dt(Z,W){pt.set(Z/b*2-1,1-W/T*2),ct.setFromCamera(pt,l);let q=ct.intersectObjects(He.filter(k=>k.visible),!0)[0]?.object;for(;q&&q.userData.index==null;)q=q.parent;return q?.userData.index??-1}function lt(Z,W){let he=I[0];if(Z===void 0||!he||he.mystery||!he.isFoil&&fn(he)===2&&Math.cos(ze)>=0){oe=te=0;return}let q=y/X(),k=(Z-b/2)/q,Oe=(W-T/2)/q,ke=k/(k<0?1.6:1.8),qe=Oe/(Oe<0?1.87:1.55),vt=Math.abs(ke)<=1&&Math.abs(qe)<=1;oe=vt?ke*.28:0,te=vt?qe*.2:0}function Mt(Z,W){if(L!=="binder")return;st=Z<0?0:Z/b*2-1,xt=W<0?0:W/T*2-1;let he=Z<0||W<0?-1:Dt(Z,W);if(he>=0){let q=Re.cards[he].getWorldPosition(Ne).project(l);oe=Ut((st-q.x)*1.7,-.18,.18),te=Ut((xt+q.y)*.55,-.11,.11)}return n.style.cursor=he>=0||he===-2?"pointer":"",he!==Me&&(Me=he,Ee=0),he}function sn(Z,W){L==="inspect"&&(oe=te=0,Q+=Z*.015,H=Ut(H+W*.011,-1.16,1.16)),L==="pack"&&(Q=Ut(Q+Z*.007,-.37,.37),H=Ut(H+W*.004,-.2,.2))}function Nt(){Te(),z(),Xe($e?.root),xo(p),a.dispose(),xo(v),h.shadow.map?.dispose(),w?.dispose(),M?.dispose(),x?.dispose(),g?.dispose(),o.environment=null,c.dispose(),o.clear();let Z=t.isContextLost();s.dispose(),Z||s.forceContextLoss()}function wn(Z){return(...W)=>{Z(...W),jv(p,e.anisotropy)}}return{showPack:wn(Ve),showShop:wn(it),packSeal:we,playTear:nt,clear(){Ue(""),s.clear()},showBinder:wn(Le),cardFoot(Z){let W=pe.entries.get(Z);if(!W?.card.visible)return null;let he=l.position.z,q=y/X()*he/(he-W.home.z);return Mo(W.home,W.angle,W.scale,q,b,y)},healthAnchor(Z){if(pe.relay?.coversHealth(Z))return null;let W=pe.entries.get(Z),he=W.card,q=_,k=he.matrixWorld,Oe=he.visible?qu(Wu.map(([Bt,gn])=>{let un=k.elements[10]<0?-.05:.05,Ji=Ne.set(Bt*.775,gn*1.085,un).applyMatrix4(k).project(l);return[(1+Ji.x)*(q?.width??b)/2-(q?.left??0),(1-Ji.y)*(q?.height??y)/2-(q?.top??0)]}),k.elements[14]):null;if(!he.visible||Ie?.e.ko&&Ie.b===W&&Ie.clock.frame.recovery>0){let Bt=y/X()*14/(14-W.home.z);return{...Mo(W.home,W.angle,W.scale,Bt,b,y),width:1.55*Bt*W.scale,depth:W.home.z,silhouette:Oe}}let{left:ke,right:qe,bottom:vt,depth:rt}=Oe;return{x:(ke+qe)/2,y:vt,width:qe-ke,depth:rt,silhouette:Oe}},plinthPosition(){let Z=Re.base.localToWorld(Ne.set(1.5,.16,.44)).project(l);return[(1+Z.x)*b/2,(1-Z.y)*T/2]},showCarousel:wn(be),selectCarousel:Z=>ut.select(Z),dragCarousel:Z=>ut.drag(Z),setTilt(Z,W){ve=Z,Ae=W},captureInspectionOrigin:Ke,showInspect:wn(Ct),revealPack:wn(kt),turnSlot:mn,revealFrame:R,location:$,setFoilSweep:ie,showArena:wn(ae),attack:At,applySnapshot:We,showMatchup:bt,resize:ce,draw:Ze,pick:Dt,hover:Mt,hoverInspect:lt,drag:sn,dispose:Nt,flip(){return Q=Math.round(Q/Math.PI)*Math.PI+Math.PI,H=-.04,Math.cos(Q)<0}}}function oT(n,{onCard:e,onTear:t,canTear:i,onTearStart:s,onTearMotion:r,onFlip:a,onCase:o,onHoverCard:l,onPlinthPosition:c,onHealthFrame:h,onSwipe:f,onRevealNext:u,onRevealSlot:d,onRevealSweep:p,onSkip:v}={}){let m=Kv(),g=new AbortController,w=matchMedia("(prefers-reduced-motion: reduce)"),M=new Map,x=-1,P=new IntersectionObserver(U=>{for(let J of U){let X=M.get(J.target);X&&(X.visible=J.isIntersecting,J.isIntersecting&&w.matches&&X.paint(0))}}),S,b,T=null,y=!1,_=0,A="",L=[],D=0,N=0,B=!1,V=null,Q=!1,H=1,te=[],oe={},_e=!1,ze=!0,Re=!0,ee=0,G=0,le=1,de=1,pe=0,Ie=null,st=null,xt=!0,Me=!1,Ee=!1,C=null,F=null,ne=!1,fe=1/0,se=2048,$e=[],ye=null,I=null,E=[],j=-1;function me(){let U=document.createElement("canvas");U.style.cssText="touch-action:none;outline-offset:-3px;",U.setAttribute("role","img"),U.setAttribute("aria-label","\u95EA\u5361\u6536\u85CF\u9986\u4E09\u7EF4\u821E\u53F0"),S?.replaceWith(U),U.isConnected||n.append(U),S=U}me();try{let U=S.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"high-performance"});if(U){let J=U.getExtension("WEBGL_debug_renderer_info"),X=J?U.getParameter(J.UNMASKED_RENDERER_WEBGL):"",ce=U.getParameter(U.MAX_TEXTURE_SIZE),dt=/swiftshader|llvmpipe|software|microsoft basic render/i.test(X)||ce<8192;b=aT(S,m,U,dt),fe=Math.min(ce,U.getParameter(U.MAX_RENDERBUFFER_SIZE)),se=Math.min(dt?2048:3072,Math.floor(ce/1.4)),ne=!0}}catch(U){console.warn("[\u95EA\u5361\u5BF9\u51B3] \u4E09\u7EF4\u821E\u53F0\u4F7F\u7528\u5370\u5237\u6A21\u5F0F",U.message)}b||(me(),b=$m(S,m));let ge=new Set,ue=new Map,He=["id","name","characterName","formPrefix","rarity","seriesId","number","classId","skillName","skillEffect","atk","hp","breaks","coating","isFoil","artLayout","artStatus","artProgress","artUrl","cutoutUrl","sceneSubjectUrl","fallbackPortrait","previewUrl","mystery","revealInk"];function Fe(){let U=L.map(J=>{let X=He.map(ce=>J[ce]);return C?.slots.find(ce=>X.every((dt,Le)=>dt===ce[Le]))??X});return(C?.width!==m.tableWidth||U.length!==C.slots.length||U.some((J,X)=>J!==C.slots[X]))&&(C={width:m.tableWidth,slots:U}),C}function pt(U,J=0,X){let ce=U==="showShop"?[H,L]:U==="showPack"?[H,te]:U==="showArena"?[L,oe]:U==="showInspect"?[L[0],E[0],B,!!J,X]:U==="showCarousel"?[L,N,J,Fe()]:U==="showBinder"?[L,D,Fe()]:U==="revealPack"?[L,[...ge],E,Q]:[L];b[U](...ce),xt=!0}function ct(){if(A){pt(A);for(let[U,J]of ue)b.revealFrame(U,J);if(A==="showArena"){for(let U of $e)b.applySnapshot(U);ye?b.attack(ye.e,ye):$e.length&&b.showMatchup($e.at(-1).matchupPair)}}}function Ce(){V?.finish(),V=null}function Ne(){T?.released&&(T.done=!0,T.resolve?.(),T.resolve=null)}function Ge(){Ne(),T=null}function ut(){T?.released?Ne():A==="showPack"&&je()}function tt(U=!0){let J=n.getBoundingClientRect();if(le=J.width,de=J.height,le<=0||de<=0){ut();return}let X=ne&&(A==="showPack"||A==="revealPack"&&!Q);if(A==="showArena"&&!oe.preview){let Tt=(n.closest("#game")||document.documentElement).getBoundingClientRect();Ie={left:J.left-Tt.left,top:J.top-Tt.top,width:Tt.width,height:Tt.height}}else Ie=null;S.classList.toggle("battle-viewport",!!Ie);for(let Tt of["left","top","width","height"])if(Ie){let kt=Ie[Tt]*(Tt==="left"||Tt==="top"?-1:1);S.style.setProperty(Tt,kt+"px")}else S.style.removeProperty(Tt);pe=X?Math.round(Ut(de*.14,56,104)):0,S.style.setProperty("--stage-light-outset",`${pe}px`);let ce=Ie?.width??le,dt=Ie?.height??de+2*pe,Le=Math.min(Math.max(1.6,(devicePixelRatio||1)*1.2),3.5,Math.max(1,Math.sqrt(5e6/(ce*dt))),fe/Math.max(ce,dt)),be=Math.min(le*.9,de*.66)*Le,Ve=B?be:Math.min(le*.8,de*.65)*Le,we=A==="showCarousel"||A==="revealPack"&&Q?be:Math.min(le*.34,de*.42)*Le,nt=Ut(Math.ceil(Ve*1.8/256)*256,1024,se),Ke=Ut(Math.ceil(we*1.5/128)*128,768,Math.min(1024,se)),Ct=A==="showInspect"?nt>m.detailWidth:Ke>m.tableWidth;m.detailWidth=nt,m.tableWidth=Ke;let Rt=[le,de,Le,pe,Ie?.left,Ie?.top,Ie?.width,Ie?.height];(!st||Rt.some((Tt,kt)=>Tt!==st[kt]))&&(st=Rt,b.resize(le,de,Le,pe,Ie),xt=!0),U&&Ct&&A&&A!=="showPack"&&ct()}function Pt(U){if(_e)return;if(ee=requestAnimationFrame(Pt),Re&&!Ee&&M.size){let we=w.matches?0:U/1e3;if(we<x||we-x>=1/24){for(let nt of M.values())nt.visible&&nt.paint(we);x=we}}let J=Me&&!xt&&!T&&A!=="revealPack"&&(A!=="showArena"||oe.preview);if(!Re||!ze||le<1||de<1||!A||J){G=0;return}let X=G?Math.min(.2,(U-G)/1e3):.016;G=U;let ce=T;if(A==="showPack"&&!ce){let we=Number(y);_=w.matches?we:Ut(_+(we?1:-1)*X/.3,0,1)}let dt=ce?.released&&!ce.done?Math.min(X,.055):X,Le=ce?.pose??null;if(ce?.released){let we=ce.done||w.matches?1:Ut((U-ce.releasedAt)/300,0,1);Le=Uv(ce.pose,we)}let be=ye;if(I){let we=oe.relayFormation;we.progress=w.matches?1:Math.min(1,we.progress+dt/.3)}if(be){let we=be.contactTime,nt=Math.min(be.duration,be.elapsed+dt*1e3);be.contact=!be.impacted&&nt>=we,be.elapsed=be.contact?we:nt,be.frame=Dm(be.elapsed,be.duration,w.matches?0:be.stop,be.timing,we),be.e.ko&&!w.matches&&(be.frame.burst=Ax(be.frame.recovery)),!be.launched&&be.elapsed>=be.launchTime&&(be.launched=!0,be.onLaunch?.()),be.contact&&(be.impacted=!0,be.onImpact()),be.e.ko&&!be.koReleased&&be.frame.recovery>0&&(be.koReleased=!0,be.onKnockoutRelease?.())}let Ve=0,it=!1;if(V){V.elapsed=V.elapsed===null?0:V.elapsed+Math.min(X,.08);let we=w.matches?1:Ut((V.elapsed-sT)/rT,0,1);Ve=V.direction*Math.PI*(1-_i(we)),it=we===1}if(b.draw(le,de,dt,w.matches,Le,_i(_),Ve),it&&Ce(),xt=!1,A==="showArena"&&!oe.preview&&L.length>2&&h?.(b.healthAnchor,le,de),I&&oe.relayFormation.progress===1){let we=I;I=null,we()}if(be&&be===ye&&(be.prelude&&!be.stripDone&&(be.onCastFrame?.(be.frame,b.cardFoot),be.stripDone=be.frame.castExit===1),be.contact=!1,be.frame.t===1&&($e.push(be.e),ye=null,be.e.ko&&oe.relayFormation?.retire(be.e.target)?I=be.onComplete:be.onComplete())),A==="showBinder"&&c){let[we,nt]=b.plinthPosition(le,de);c(Math.round(we),Math.round(nt))}Le?.exit===1&&!ce.done&&Ne()}let yt=g.signal;function Et(U){let J=S.getBoundingClientRect();return[U.clientX-J.left,U.clientY-J.top]}function Y(U,J){if(A==="showPack"){let ce=!T&&U>=0&&J>=0?b.packSeal(le,de):null;Je()&&lm(ce,U,J)?S.style.cursor="grab":S.style.cursor=uu(ce,U,J)?"pointer":"";return}if(A==="revealPack"||A==="showArena"&&oe.preview){S.style.cursor=U>=0&&J>=0&&b.pick(U,J)>=0?"pointer":"";return}let X=b.hover?.(U,J)??-1;X!==j&&(j=X,(A==="showBinder"||A==="showCarousel")&&X>=0&&l?.(X))}function Je(){return t&&(i?.()??!0)}function ve(U,J){if(!T){if(!Je())return;let be=lm(b.packSeal(le,de),U,J,F.lastX,F.lastY);if(!be)return;T={origin:be,lastMotion:performance.now(),released:!1,done:!1},S.style.cursor="grabbing",s?.()}let X=T.pose;T.pose=Dv(T.pose,T.origin,U,J);let ce=T.pose.end-T.pose.start,dt=X?ce-(X.end-X.start):0,Le=performance.now();r?.(dt*260/Math.max(8,Le-T.lastMotion),ce),T.lastMotion=Le}async function Ae(U){r?.(0,1),U.released=!0,U.releasedAt=performance.now(),S.style.cursor="",(!ze||!Re)&&Ne();try{await t()}finally{T===U&&Ge()}}function Xe(){let{id:U}=F;F=null,S.hasPointerCapture(U)&&S.releasePointerCapture(U),Ae(T)}function je(){let U=F;U&&(F=null,S.hasPointerCapture(U.id)&&S.releasePointerCapture(U.id),U.sweeping&&p?.(!1),A==="showCarousel"&&b.selectCarousel(N),A==="showPack"&&!T?.released&&(r?.(0,0),Ge(),S.style.cursor=""))}function z(U,J,X){let ce=J-U.lastX,dt=X-U.lastY,Le=Math.max(1,Math.ceil(Math.hypot(ce,dt)/Math.max(12,le/30)));for(let be=1;be<=Le;be++){let Ve=U.lastX+ce*be/Le,it=U.lastY+dt*be/Le;if(Ve<0||Ve>=le||it<pe||it>=de+pe)continue;let we=b.pick(Ve,it);we>=0&&!ge.has(we)&&d?.(we)&&(U.flipped=!0)}}function xe(){S.addEventListener("pointerdown",J=>{if(J.button!==0||F||T||V)return;let[X,ce]=Et(J);ce<pe||ce>=pe+de||(F={id:J.pointerId,x:X,y:ce,lastX:X,lastY:ce,max:0},S.setPointerCapture(J.pointerId),F.sweeping=A==="revealPack"&&!Q&&J.pointerType==="mouse",F.sweeping&&(p?.(!0),z(F,X,ce)),A==="showPack"&&(ve(X,ce),F.packBody=!T&&uu(b.packSeal(le,de),X,ce)))},{signal:yt}),S.addEventListener("pointermove",J=>{if(!F&&A==="showInspect")return;let[X,ce]=Et(J);if(!F){Y(X,ce);return}if(F.id===J.pointerId){if(F.max=Math.max(F.max,Math.hypot(X-F.x,ce-F.y)),F.sweeping)z(F,X,ce);else if(A==="showPack")(X!==F.lastX||ce!==F.lastY)&&ve(X,ce),!T&&F.packBody&&F.max>6&&b.drag(X-F.lastX,ce-F.lastY);else if(A==="showCarousel"){let dt=X-F.x;if(!w.matches&&Math.abs(dt)>Math.abs(ce-F.y)){let Le=dt>0?N===0:N===L.length-1;b.dragCarousel(Ut(dt/(le*.42),-1,1)*(Le?.45:1))}}else b.drag(X-F.lastX,ce-F.lastY);F.lastX=X,F.lastY=ce}},{signal:yt}),S.addEventListener("pointerup",J=>{if(!F||J.pointerId!==F.id)return;let[X,ce]=Et(J),dt=F;if(A==="showPack"&&(X!==dt.lastX||ce!==dt.lastY)&&ve(X,ce),A==="showPack"&&T){Xe();return}if(dt.sweeping&&(z(dt,X,ce),p?.(!1)),F=null,S.hasPointerCapture(J.pointerId)&&S.releasePointerCapture(J.pointerId),A==="showPack"){dt.packBody&&Math.max(dt.max,Math.hypot(X-dt.x,ce-dt.y))<=8&&uu(b.packSeal(le,de),X,ce)&&(y=!y);return}if(dt.flipped)return;let Le=Math.abs(X-dt.x),be=Math.abs(ce-dt.y),Ve=Le>=Math.max(30,le*.08)&&Le>be*1.25;if(A==="showCarousel"){if(b.selectCarousel(N),Ve){f?.(X<dt.x?1:-1);return}}else if(A==="revealPack"&&Q&&Ve){u?.();return}if(Math.max(dt.max,Math.hypot(Le,be))<=10){if(A!=="revealPack"&&v?.())return;if(A==="showInspect"){V||a?.(b.flip());return}let it=b.pick(X,ce);it>=0?e?.(it):it===-2&&A==="showBinder"?o?.():A==="revealPack"&&v?.()}},{signal:yt}),S.addEventListener("pointerleave",()=>{T||Y(-1,-1)},{signal:yt});let U=J=>{if(F?.id!==J.pointerId)return;let X=T?.pose;if(X&&X.end>X.start&&ze&&Re&&!document.hidden){(J.type==="pointercancel"||J.buttons===0)&&Xe();return}je()};S.addEventListener("lostpointercapture",U,{signal:yt}),S.addEventListener("pointercancel",U,{signal:yt}),S.addEventListener("webglcontextlost",J=>{_e||!ne||(J.preventDefault(),je(),Ne(),ne=!1,fe=1/0,se=2048,b.dispose(),me(),b=$m(S,m),st=null,tt(),ct(),xe())},{signal:yt})}xe();let Se=n.closest("#game")??n;Se.addEventListener("pointermove",U=>{A!=="showInspect"||!b.hoverInspect||F||U.pointerType==="touch"||(U.buttons||U.target.closest("dialog[open]")?b.hoverInspect():b.hoverInspect(...Et(U)))},{signal:yt,passive:!0}),Se.addEventListener("pointerleave",()=>{A==="showInspect"&&b.hoverInspect?.()},{signal:yt}),window.addEventListener("pointerup",U=>{if(U.target===S||F?.id!==U.pointerId||!T)return;let[J,X]=Et(U);(J!==F.lastX||X!==F.lastY)&&ve(J,X),Xe()},{signal:yt,capture:!0});let re=new ResizeObserver(()=>tt());re.observe(n);let Te=new IntersectionObserver(U=>{ze=U.some(J=>J.isIntersecting),ze||ut()});Te.observe(n),document.addEventListener("visibilitychange",()=>{Re=!document.hidden,G=0,Re||ut()},{signal:yt}),tt(),ee=requestAnimationFrame(Pt);function Ue(U,J,X,ce=0,dt){if(_e)return;(U!==A||A==="showPack"||U==="showInspect"&&ce)&&je(),Ge(),y=!1,_=0,ge.clear(),ue.clear();let Le=A==="showPack"||A==="revealPack";if(U!==A&&(G=0),(U!=="showInspect"||U!==A||ce||L[0]?.id!==J[0]?.id||X===0)&&Ce(),U==="showInspect"){if(E=[w.matches?1:X],ce&&!w.matches){let Ve,it=new Promise(we=>{Ve=we});V={direction:ce,elapsed:null,done:it,finish:Ve}}}else if(U==="revealPack"){let Ve=U===A&&L.length===J.length&&L.every((it,we)=>it.id===J[we]?.id);for(let it of X)ge.add(it);Ve||(E=J.map((it,we)=>!w.matches&&!ge.has(we)&&Is(it)&&it.foilRevealMode==="reversal"?0:1))}else E=[];U!==A&&(j=-1),A=U,L=J,(U==="showPack"||U==="showShop")&&(H=X),U==="showBinder"&&(D=X),U==="showCarousel"&&(N=X),ye=I=null,U==="showArena"&&($e=[]),(U==="showArena"||Ie||U==="showInspect"||U==="showBinder"||U==="showCarousel"||U==="revealPack"||ne&&Le!==(U==="showPack"||U==="revealPack"))&&tt(!1),pt(U,ce,dt),!ne&&le>0&&de>0&&!V&&b.draw(le,de,0,w.matches)}return{get renderer(){return ne?"webgl":"canvas"},setCatalogOverlay(U,J=!1){Me=U,Ee=J,G=0},thumbnail(U,J,X){let ce=fn(U);if(U.mystery||ce===0||ce<3&&!U.isFoil)return m.sheet("front",U,J,void 0,X);let dt=Wi(U.id),Le=!1,be=m.sheet("front",U,J,()=>we(w.matches?0:performance.now()/1e3,!0),X),Ve=On(be.canvas.width,be.canvas.height),it=Ve.getContext("2d",{alpha:!1});it.scale(Ve.width/640,Ve.height/896);function we(Ke,Ct=!1){let Rt=ce>=3||Df(Ke,dt)>=0;!Rt&&!Le&&!Ct||(be.drawPaper(it,0,0,Ke),Le=Rt)}function nt(){P.unobserve(Ve),M.delete(Ve),be.dispose()}return we(w.matches?0:performance.now()/1e3,!0),M.set(Ve,{visible:!1,paint:we,release:nt}),P.observe(Ve),{canvas:Ve,snapshot:be.snapshot,dispose:nt}},captureInspectionOrigin(U,J){b.captureInspectionOrigin(U,J)},showBinder:(U=[],J=0)=>Ue("showBinder",U,J),showCarousel:(U,J,X)=>Ue("showCarousel",U,J,X),selectCarousel(U){A==="showCarousel"&&(N=U,b.selectCarousel(U))},prepareInspect(U){let J=ne?"webgl":"canvas",X=ne?fn(U)>=2?"layers":"webgl-front":"inspect-front",ce=m.sheet(X,U,m.detailWidth);return{renderer:J,sheet:ce,ready:ce.ready?.()}},inspectionTurnDone(){return V?.done},showInspect(U,J=1,X=!1,ce=0,dt){B=X,Ue("showInspect",[U],J,ce,dt)},setTilt(U,J){b.setTilt(U,J)},showPack(U=1,J=1){te=Array.isArray(J)?J.map(Number).filter(X=>Number.isInteger(X)&&X>=1&&X<=4).slice(0,2):Array(Ut(Math.trunc(Number(J)||1),1,3)-1).fill(U),Ue("showPack",[],U)},showShop:(U,J)=>Ue("showShop",J,U),tearPack(U){let J=T;return!J?.released||J.done?Promise.resolve():(b.playTear?.(U),new Promise(X=>{J.resolve=X}))},clear(){Ce(),!_e&&(je(),Ge(),ge.clear(),ue.clear(),A="",L=[],$e=[],ye=null,E=[],j=-1,(pe||Ie)&&tt(!1),b.clear())},revealPack(U,J=[],X=!1){Q=X,Ue("revealPack",U,J)},turnSlot(U,J=!1,X=!1){ge.add(U),b.turnSlot(U,J,X)},location(U){return b.location(U)},revealFrame(U,J){J?ue.set(U,J):ue.delete(U),E[U]=J?.sweep??1,b.revealFrame(U,J)},setFoilSweep(U,J){if(_e||A!=="showInspect"&&A!=="revealPack"||!L[U]?.isFoil)return;let X=w.matches?1:Ut(J,0,1);E[U]=X,b.setFoilSweep(U,X)},flip(){V||a?.(b.flip())},showArena(U,J={}){oe=!J.preview&&Rr(J.mode)?{...J,relayFormation:wx(U)}:J,Ue("showArena",U)},setArenaCompact(U){A!=="showArena"||oe.compact===U||(oe={...oe,compact:U},tt(!1),ct())},attack(U,{duration:J,speed:X=1,onCastFrame:ce,onLaunch:dt,onImpact:Le,onKnockoutRelease:be,onComplete:Ve}){if(oe.compact){let Rt=n.getBoundingClientRect();(le!==Rt.width||de!==Rt.height)&&tt(!1)}let it=U.stop/X,we=U.ko?310/X:J*ln,nt=we*Zn/ln,Ke=Sx(U,X),Ct=Math.max(0,Ke.release-nt);Ke.prelude=Ct,ye={e:U,duration:J,stop:it,contactTime:we,launchTime:nt,prelude:Ct,timing:Ke,elapsed:-Ct,frame:Dm(-Ct,J,it,Ke,we),onCastFrame:ce,onLaunch:dt,impacted:!1,contact:!1,koReleased:!1,onImpact:Le,onKnockoutRelease:be,onComplete:Ve},b.attack(U,ye)},dispose(){if(Ce(),!_e){_e=!0,je(),Ge(),g.abort(),cancelAnimationFrame(ee),re.disconnect(),Te.disconnect();for(let U of M.values())U.release();P.disconnect(),b.dispose(),m.dispose(),S.remove()}}}}return o2(lT);})();

HoloStage.catalogPrintRevision="1c416f31fc35dcfd27a43f447b5ce2f3fb775527414f518bcb522fd3b68899d2";

/*! 嘶啦！闪卡对决 | Three.js r176 | see scene-LICENSE.txt | rebuild with npm ci && npm run build in scene/ */
var HoloStage=(()=>{var Vd=Object.defineProperty;var Ty=Object.getOwnPropertyDescriptor;var Ay=Object.getOwnPropertyNames;var Ey=Object.prototype.hasOwnProperty;var Cy=(n,e)=>{for(var t in e)Vd(n,t,{get:e[t],enumerable:!0})},Ry=(n,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of Ay(e))!Ey.call(n,s)&&s!==t&&Vd(n,s,{get:()=>e[s],enumerable:!(i=Ty(e,s))||i.enumerable});return n};var Py=n=>Ry(Vd({},"__esModule",{value:!0}),n);var J5={};Cy(J5,{PackRevealChoreographer:()=>Fd,arenaSlots:()=>Zc,battleCasts:()=>A0,battlePresentation:()=>Dx,classNames:()=>Qi,createRevealOverlay:()=>by,createStage:()=>j5,curseDescription:()=>rg,curseSpecialistWeaken:()=>sg,isDoubleReveal:()=>z0,isFoilReveal:()=>js,isNewReveal:()=>to,isTeamMode:()=>ao,matchup:()=>ol,rollFoilStat:()=>Io,teamBondProgress:()=>Hd,teamBonds:()=>ng});var ao=n=>n==="relay"||n==="cup",Iy=n=>n.rarity==="N"||n.rarity==="R",Ly=n=>n.rarity==="SSR"||n.rarity==="UR";var tg={daily:"\u65E5\u5E38\u7684\u9006\u88AD",festival:"\u76DB\u5178\u4F59\u97F5",armored:"\u706B\u529B\u538B\u5236",awakened:"\u4E56\u79BB\u9886\u57DF"};function Hd(n){let e=[];function t(o,a,l,h=l.length,c=2,f=""){h&&e.push({id:o,name:a,members:l.map(u=>u.id),level:h,required:c,detail:f,active:h>=c})}for(let[o,a]of Object.entries(tg))t(o,a,n.filter(l=>l.lineage===o));if(n.length<=3){let o=new Set(n.map(c=>c.classId));t("balanced","\u4E09\u8272\u5747\u8861",n,o.size,3);let a=[];for(let c of o){let f=n.filter(u=>u.classId===c);f.length>a.length&&(a=f)}t("specialist","\u540C\u9636\u7279\u5316",a,a.length,3,a[0]?.classId);let l=Math.min(2,n.filter(Iy).length),h=Number(n.some(Ly));t("ace","\u738B\u724C\u5E26\u5947\u5175",n,l+h,3,`N/R ${l}/2 \xB7 SSR/UR ${h}/1`)}for(let o of new Set(n.map(a=>a.characterId))){let a=n.filter(l=>l.characterId===o);t("parallel","\u5E73\u884C\u81EA\u6211",a,new Set(a.map(l=>l.formPrefix)).size,2,a[0].characterName)}let i=new Set,s=0,r="";for(let o of new Set(n.flatMap(a=>a.characterTraits||[]))){let a=n.filter(h=>h.characterTraits?.includes(o)),l=new Set(a.map(h=>h.characterId)).size;if(l>s&&(s=l,r=o),l>=2)for(let h of a)i.add(h)}return t("partners","\u9ED8\u5951\u642D\u6863",[...i],s,2,r),e}function ng(n){let e=Hd(n).filter(i=>i.active).map(({id:i,name:s,level:r,members:o})=>({id:i,name:s,level:r,members:o})),t=e.find(i=>i.level===3&&(i.id in tg||i.id==="parallel"));return{bonds:e,bonusPercent:Math.min(3,e.length)*15,burst:t?.id||null}}var Qi={saber:"\u7834\u950B",caster:"\u9B54\u5BFC",shielder:"\u91CD\u88C5",ranger:"\u6E38\u4FA0",ex:"\u5384\u5492"},Dy={saber:"caster",caster:"shielder",shielder:"ranger",ranger:"saber"};function ig(n,e){return Dy[n]===e?1.25:1}var ky=20,sg=30,rg=`\u7B2C 1\u30013\u30015\u2026\u6B21\u51FA\u624B\u547D\u4E2D\u65F6\uFF0C\u4F7F\u76EE\u6807\u4E0B\u56DE\u5408\u653B\u51FB\u964D\u4F4E ${ky}%\u3002\u53EF\u51C0\u5316\uFF0C\u4E0E\u666E\u901A\u8870\u5F31\u53D6\u8F83\u5F3A\u503C\u3002`;var Hg=0,Rp=1,Gg=2;var Pp=1,of=2,Xs=3,_s=0,Si=1,Pn=2,ws=0,Ms=1,Ii=2,Ip=3,Lp=4,af=5,bs=100,Wg=101,Xg=102,qg=103,Yg=104,lf=200,Pa=201,$g=202,Kg=203,Rh=204,Ph=205,Zg=206,jg=207,Jg=208,Qg=209,e1=210,t1=211,n1=212,i1=213,s1=214,cf=0,hf=1,ff=2,po=3,uf=4,df=5,pf=6,mf=7,Dp=0,r1=1,o1=2,Ts=0,gf=1,vf=2,xf=3,yf=4,_f=5,Mf=6,bf=7;var kp=300,So=301,wo=302,Sf=303,wf=304,oc=306,Lr=1e3,Ir=1001,Ih=1002,Pi=1003,a1=1004;var ac=1005;var Qn=1006,Tf=1007;var ns=1008;var As=1009,Fp=1010,Up=1011,Ia=1012,Af=1013,Ur=1014,Es=1015,Li=1016,Ef=1017,Cf=1018,La=1020,Np=35902,Bp=1021,Op=1022,Di=1023,va=1026,Da=1027,Rf=1028,Pf=1029,zp=1030,If=1031;var Lf=1033,lc=33776,cc=33777,hc=33778,fc=33779,Df=35840,kf=35841,Ff=35842,Uf=35843,Nf=36196,Bf=37492,Of=37496,zf=37808,Vf=37809,Hf=37810,Gf=37811,Wf=37812,Xf=37813,qf=37814,Yf=37815,$f=37816,Kf=37817,Zf=37818,jf=37819,Jf=37820,Qf=37821,uc=36492,eu=36494,tu=36495,Vp=36283,nu=36284,iu=36285,su=36286;var Cl=2300,Lh=2301,Ch=2302,mp=2400,gp=2401,vp=2402;var l1=3200,c1=3201;var Hp=0,h1=1,Cs="",Cn="srgb",or="srgb-linear",Rl="linear",hn="srgb";var uo=7680;var xp=519,f1=512,u1=513,d1=514,Gp=515,p1=516,m1=517,g1=518,v1=519,yp=35044,fr=35048;var Wp="300 es",Ns=2e3,Pl=2001;var ar=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},fi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],og=1234567,wl=Math.PI/180,xa=180/Math.PI;function To(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(fi[n&255]+fi[n>>8&255]+fi[n>>16&255]+fi[n>>24&255]+"-"+fi[e&255]+fi[e>>8&255]+"-"+fi[e>>16&15|64]+fi[e>>24&255]+"-"+fi[t&63|128]+fi[t>>8&255]+"-"+fi[t>>16&255]+fi[t>>24&255]+fi[i&255]+fi[i>>8&255]+fi[i>>16&255]+fi[i>>24&255]).toLowerCase()}function Ht(n,e,t){return Math.max(e,Math.min(t,n))}function Xp(n,e){return(n%e+e)%e}function Fy(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Uy(n,e,t){return n!==e?(t-n)/(e-n):0}function Tl(n,e,t){return(1-t)*n+t*e}function Ny(n,e,t,i){return Tl(n,e,1-Math.exp(-t*i))}function By(n,e=1){return e-Math.abs(Xp(n,e*2)-e)}function Oy(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function zy(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Vy(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Hy(n,e){return n+Math.random()*(e-n)}function Gy(n){return n*(.5-Math.random())}function Wy(n){n!==void 0&&(og=n);let e=og+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Xy(n){return n*wl}function qy(n){return n*xa}function Yy(n){return(n&n-1)===0&&n!==0}function $y(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Ky(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Zy(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),h=r((e+i)/2),c=o((e+i)/2),f=r((e-i)/2),u=o((e-i)/2),d=r((i-e)/2),p=o((i-e)/2);switch(s){case"XYX":n.set(a*c,l*f,l*u,a*h);break;case"YZY":n.set(l*u,a*c,l*f,a*h);break;case"ZXZ":n.set(l*f,l*u,a*c,a*h);break;case"XZX":n.set(a*c,l*p,l*d,a*h);break;case"YXY":n.set(l*d,a*c,l*p,a*h);break;case"ZYZ":n.set(l*p,l*d,a*c,a*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ma(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function _i(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var ka={DEG2RAD:wl,RAD2DEG:xa,generateUUID:To,clamp:Ht,euclideanModulo:Xp,mapLinear:Fy,inverseLerp:Uy,lerp:Tl,damp:Ny,pingpong:By,smoothstep:Oy,smootherstep:zy,randInt:Vy,randFloat:Hy,randFloatSpread:Gy,seededRandom:Wy,degToRad:Xy,radToDeg:qy,isPowerOfTwo:Yy,ceilPowerOfTwo:$y,floorPowerOfTwo:Ky,setQuaternionFromProperEuler:Zy,normalize:_i,denormalize:ma},Ne=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ht(this.x,e.x,t.x),this.y=Ht(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ht(this.x,e,t),this.y=Ht(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ht(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ht(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Nt=class n{constructor(e,t,i,s,r,o,a,l,h){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,h)}set(e,t,i,s,r,o,a,l,h){let c=this.elements;return c[0]=e,c[1]=s,c[2]=a,c[3]=t,c[4]=r,c[5]=l,c[6]=i,c[7]=o,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],h=i[1],c=i[4],f=i[7],u=i[2],d=i[5],p=i[8],v=s[0],m=s[3],g=s[6],_=s[1],x=s[4],y=s[7],T=s[2],b=s[5],w=s[8];return r[0]=o*v+a*_+l*T,r[3]=o*m+a*x+l*b,r[6]=o*g+a*y+l*w,r[1]=h*v+c*_+f*T,r[4]=h*m+c*x+f*b,r[7]=h*g+c*y+f*w,r[2]=u*v+d*_+p*T,r[5]=u*m+d*x+p*b,r[8]=u*g+d*y+p*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],h=e[7],c=e[8];return t*o*c-t*a*h-i*r*c+i*a*l+s*r*h-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],h=e[7],c=e[8],f=c*o-a*h,u=a*l-c*r,d=h*r-o*l,p=t*f+i*u+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return e[0]=f*v,e[1]=(s*h-c*i)*v,e[2]=(a*i-s*o)*v,e[3]=u*v,e[4]=(c*t-s*l)*v,e[5]=(s*r-a*t)*v,e[6]=d*v,e[7]=(i*l-h*t)*v,e[8]=(o*t-i*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),h=Math.sin(r);return this.set(i*l,i*h,-i*(l*o+h*a)+o+e,-s*h,s*l,-s*(-h*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Gd.makeScale(e,t)),this}rotate(e){return this.premultiply(Gd.makeRotation(-e)),this}translate(e,t){return this.premultiply(Gd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Gd=new Nt;function qp(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ya(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function x1(){let n=ya("canvas");return n.style.display="block",n}var ag={};function dc(n){n in ag||(ag[n]=!0,console.warn(n))}function y1(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function _1(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function M1(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var lg=new Nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),cg=new Nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function jy(){let n={enabled:!0,workingColorSpace:or,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===hn&&(s.r=rr(s.r),s.g=rr(s.g),s.b=rr(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===hn&&(s.r=ga(s.r),s.g=ga(s.g),s.b=ga(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Cs?Rl:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[or]:{primaries:e,whitePoint:i,transfer:Rl,toXYZ:lg,fromXYZ:cg,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Cn},outputColorSpaceConfig:{drawingBufferColorSpace:Cn}},[Cn]:{primaries:e,whitePoint:i,transfer:hn,toXYZ:lg,fromXYZ:cg,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Cn}}}),n}var Kt=jy();function rr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ga(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var na,Dh=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{na===void 0&&(na=ya("canvas")),na.width=e.width,na.height=e.height;let s=na.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=na}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ya("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=rr(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(rr(t[i]/255)*255):t[i]=rr(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Jy=0,_a=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Jy++}),this.uuid=To(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Wd(s[o].image)):r.push(Wd(s[o]))}else r=Wd(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Wd(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Dh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Qy=0,Mi=class n extends ar{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Ir,s=Ir,r=Qn,o=ns,a=Di,l=As,h=n.DEFAULT_ANISOTROPY,c=Cs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qy++}),this.uuid=To(),this.name="",this.source=new _a(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ne(0,0),this.repeat=new Ne(1,1),this.center=new Ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Nt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isTextureArray=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isTextureArray=e.isTextureArray,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==kp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Lr:e.x=e.x-Math.floor(e.x);break;case Ir:e.x=e.x<0?0:1;break;case Ih:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Lr:e.y=e.y-Math.floor(e.y);break;case Ir:e.y=e.y<0?0:1;break;case Ih:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Mi.DEFAULT_IMAGE=null;Mi.DEFAULT_MAPPING=kp;Mi.DEFAULT_ANISOTROPY=1;var an=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,h=l[0],c=l[4],f=l[8],u=l[1],d=l[5],p=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(c-u)<.01&&Math.abs(f-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(c+u)<.1&&Math.abs(f+v)<.1&&Math.abs(p+m)<.1&&Math.abs(h+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(h+1)/2,y=(d+1)/2,T=(g+1)/2,b=(c+u)/4,w=(f+v)/4,A=(p+m)/4;return x>y&&x>T?x<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(x),s=b/i,r=w/i):y>T?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=b/s,r=A/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=w/r,s=A/r),this.set(i,s,r,t),this}let _=Math.sqrt((m-p)*(m-p)+(f-v)*(f-v)+(u-c)*(u-c));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(f-v)/_,this.z=(u-c)/_,this.w=Math.acos((h+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ht(this.x,e.x,t.x),this.y=Ht(this.y,e.y,t.y),this.z=Ht(this.z,e.z,t.z),this.w=Ht(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ht(this.x,e,t),this.y=Ht(this.y,e,t),this.z=Ht(this.z,e,t),this.w=Ht(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ht(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},kh=class extends ar{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth?i.depth:1,this.scissor=new an(0,0,e,t),this.scissorTest=!1,this.viewport=new an(0,0,e,t);let s={width:e,height:t,depth:this.depth};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,multiview:!1},i);let r=new Mi(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new _a(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hn=class extends kh{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Il=class extends Mi{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Pi,this.minFilter=Pi,this.wrapR=Ir,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Fh=class extends Mi{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Pi,this.minFilter=Pi,this.wrapR=Ir,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var lr=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],h=i[s+1],c=i[s+2],f=i[s+3],u=r[o+0],d=r[o+1],p=r[o+2],v=r[o+3];if(a===0){e[t+0]=l,e[t+1]=h,e[t+2]=c,e[t+3]=f;return}if(a===1){e[t+0]=u,e[t+1]=d,e[t+2]=p,e[t+3]=v;return}if(f!==v||l!==u||h!==d||c!==p){let m=1-a,g=l*u+h*d+c*p+f*v,_=g>=0?1:-1,x=1-g*g;if(x>Number.EPSILON){let T=Math.sqrt(x),b=Math.atan2(T,g*_);m=Math.sin(m*b)/T,a=Math.sin(a*b)/T}let y=a*_;if(l=l*m+u*y,h=h*m+d*y,c=c*m+p*y,f=f*m+v*y,m===1-a){let T=1/Math.sqrt(l*l+h*h+c*c+f*f);l*=T,h*=T,c*=T,f*=T}}e[t]=l,e[t+1]=h,e[t+2]=c,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],h=i[s+2],c=i[s+3],f=r[o],u=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+c*f+l*d-h*u,e[t+1]=l*p+c*u+h*f-a*d,e[t+2]=h*p+c*d+a*u-l*f,e[t+3]=c*p-a*f-l*u-h*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,h=a(i/2),c=a(s/2),f=a(r/2),u=l(i/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=u*c*f+h*d*p,this._y=h*d*f-u*c*p,this._z=h*c*p+u*d*f,this._w=h*c*f-u*d*p;break;case"YXZ":this._x=u*c*f+h*d*p,this._y=h*d*f-u*c*p,this._z=h*c*p-u*d*f,this._w=h*c*f+u*d*p;break;case"ZXY":this._x=u*c*f-h*d*p,this._y=h*d*f+u*c*p,this._z=h*c*p+u*d*f,this._w=h*c*f-u*d*p;break;case"ZYX":this._x=u*c*f-h*d*p,this._y=h*d*f+u*c*p,this._z=h*c*p-u*d*f,this._w=h*c*f+u*d*p;break;case"YZX":this._x=u*c*f+h*d*p,this._y=h*d*f+u*c*p,this._z=h*c*p-u*d*f,this._w=h*c*f-u*d*p;break;case"XZY":this._x=u*c*f-h*d*p,this._y=h*d*f-u*c*p,this._z=h*c*p+u*d*f,this._w=h*c*f+u*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],h=t[2],c=t[6],f=t[10],u=i+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(c-l)*d,this._y=(r-h)*d,this._z=(o-s)*d}else if(i>a&&i>f){let d=2*Math.sqrt(1+i-a-f);this._w=(c-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+h)/d}else if(a>f){let d=2*Math.sqrt(1+a-i-f);this._w=(r-h)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+c)/d}else{let d=2*Math.sqrt(1+f-i-a);this._w=(o-s)/d,this._x=(r+h)/d,this._y=(l+c)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ht(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,h=t._z,c=t._w;return this._x=i*c+o*a+s*h-r*l,this._y=s*c+o*l+r*a-i*h,this._z=r*c+o*h+i*l-s*a,this._w=o*c-i*a-s*l-r*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*i+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let h=Math.sqrt(l),c=Math.atan2(h,a),f=Math.sin((1-t)*c)/h,u=Math.sin(t*c)/h;return this._w=o*f+this._w*u,this._x=i*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(hg.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(hg.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,h=2*(o*s-a*i),c=2*(a*t-r*s),f=2*(r*i-o*t);return this.x=t+l*h+o*f-a*c,this.y=i+l*c+a*h-r*f,this.z=s+l*f+r*c-o*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ht(this.x,e.x,t.x),this.y=Ht(this.y,e.y,t.y),this.z=Ht(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ht(this.x,e,t),this.y=Ht(this.y,e,t),this.z=Ht(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ht(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Xd.copy(this).projectOnVector(e),this.sub(Xd)}reflect(e){return this.sub(Xd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ht(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Xd=new O,hg=new lr,Os=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(vs.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(vs.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=vs.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,vs):vs.fromBufferAttribute(r,o),vs.applyMatrix4(e.matrixWorld),this.expandByPoint(vs);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),nh.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),nh.copy(i.boundingBox)),nh.applyMatrix4(e.matrixWorld),this.union(nh)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,vs),vs.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ml),ih.subVectors(this.max,ml),ia.subVectors(e.a,ml),sa.subVectors(e.b,ml),ra.subVectors(e.c,ml),wr.subVectors(sa,ia),Tr.subVectors(ra,sa),lo.subVectors(ia,ra);let t=[0,-wr.z,wr.y,0,-Tr.z,Tr.y,0,-lo.z,lo.y,wr.z,0,-wr.x,Tr.z,0,-Tr.x,lo.z,0,-lo.x,-wr.y,wr.x,0,-Tr.y,Tr.x,0,-lo.y,lo.x,0];return!qd(t,ia,sa,ra,ih)||(t=[1,0,0,0,1,0,0,0,1],!qd(t,ia,sa,ra,ih))?!1:(sh.crossVectors(wr,Tr),t=[sh.x,sh.y,sh.z],qd(t,ia,sa,ra,ih))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vs).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vs).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(er[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),er[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),er[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),er[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),er[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),er[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),er[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),er[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(er),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},er=[new O,new O,new O,new O,new O,new O,new O,new O],vs=new O,nh=new Os,ia=new O,sa=new O,ra=new O,wr=new O,Tr=new O,lo=new O,ml=new O,ih=new O,sh=new O,co=new O;function qd(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){co.fromArray(n,r);let a=s.x*Math.abs(co.x)+s.y*Math.abs(co.y)+s.z*Math.abs(co.z),l=e.dot(co),h=t.dot(co),c=i.dot(co);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>a)return!1}return!0}var e_=new Os,gl=new O,Yd=new O,zs=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):e_.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;gl.subVectors(e,this.center);let t=gl.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(gl,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Yd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(gl.copy(e.center).add(Yd)),this.expandByPoint(gl.copy(e.center).sub(Yd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},tr=new O,$d=new O,rh=new O,Ar=new O,Kd=new O,oh=new O,Zd=new O,mo=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,tr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=tr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(tr.copy(this.origin).addScaledVector(this.direction,t),tr.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){$d.copy(e).add(t).multiplyScalar(.5),rh.copy(t).sub(e).normalize(),Ar.copy(this.origin).sub($d);let r=e.distanceTo(t)*.5,o=-this.direction.dot(rh),a=Ar.dot(this.direction),l=-Ar.dot(rh),h=Ar.lengthSq(),c=Math.abs(1-o*o),f,u,d,p;if(c>0)if(f=o*l-a,u=o*a-l,p=r*c,f>=0)if(u>=-p)if(u<=p){let v=1/c;f*=v,u*=v,d=f*(f+o*u+2*a)+u*(o*f+u+2*l)+h}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+h;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+h;else u<=-p?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+h):u<=p?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+h):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+h);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy($d).addScaledVector(rh,u),d}intersectSphere(e,t){tr.subVectors(e.center,this.origin);let i=tr.dot(this.direction),s=tr.dot(tr)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,h=1/this.direction.x,c=1/this.direction.y,f=1/this.direction.z,u=this.origin;return h>=0?(i=(e.min.x-u.x)*h,s=(e.max.x-u.x)*h):(i=(e.max.x-u.x)*h,s=(e.min.x-u.x)*h),c>=0?(r=(e.min.y-u.y)*c,o=(e.max.y-u.y)*c):(r=(e.max.y-u.y)*c,o=(e.min.y-u.y)*c),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(a=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,tr)!==null}intersectTriangle(e,t,i,s,r){Kd.subVectors(t,e),oh.subVectors(i,e),Zd.crossVectors(Kd,oh);let o=this.direction.dot(Zd),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ar.subVectors(this.origin,e);let l=a*this.direction.dot(oh.crossVectors(Ar,oh));if(l<0)return null;let h=a*this.direction.dot(Kd.cross(Ar));if(h<0||l+h>o)return null;let c=-a*Ar.dot(Zd);return c<0?null:this.at(c/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ln=class n{constructor(e,t,i,s,r,o,a,l,h,c,f,u,d,p,v,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,h,c,f,u,d,p,v,m)}set(e,t,i,s,r,o,a,l,h,c,f,u,d,p,v,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=h,g[6]=c,g[10]=f,g[14]=u,g[3]=d,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/oa.setFromMatrixColumn(e,0).length(),r=1/oa.setFromMatrixColumn(e,1).length(),o=1/oa.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),h=Math.sin(s),c=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=o*c,d=o*f,p=a*c,v=a*f;t[0]=l*c,t[4]=-l*f,t[8]=h,t[1]=d+p*h,t[5]=u-v*h,t[9]=-a*l,t[2]=v-u*h,t[6]=p+d*h,t[10]=o*l}else if(e.order==="YXZ"){let u=l*c,d=l*f,p=h*c,v=h*f;t[0]=u+v*a,t[4]=p*a-d,t[8]=o*h,t[1]=o*f,t[5]=o*c,t[9]=-a,t[2]=d*a-p,t[6]=v+u*a,t[10]=o*l}else if(e.order==="ZXY"){let u=l*c,d=l*f,p=h*c,v=h*f;t[0]=u-v*a,t[4]=-o*f,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*c,t[9]=v-u*a,t[2]=-o*h,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let u=o*c,d=o*f,p=a*c,v=a*f;t[0]=l*c,t[4]=p*h-d,t[8]=u*h+v,t[1]=l*f,t[5]=v*h+u,t[9]=d*h-p,t[2]=-h,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let u=o*l,d=o*h,p=a*l,v=a*h;t[0]=l*c,t[4]=v-u*f,t[8]=p*f+d,t[1]=f,t[5]=o*c,t[9]=-a*c,t[2]=-h*c,t[6]=d*f+p,t[10]=u-v*f}else if(e.order==="XZY"){let u=o*l,d=o*h,p=a*l,v=a*h;t[0]=l*c,t[4]=-f,t[8]=h*c,t[1]=u*f+v,t[5]=o*c,t[9]=d*f-p,t[2]=p*f-d,t[6]=a*c,t[10]=v*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(t_,e,n_)}lookAt(e,t,i){let s=this.elements;return Vi.subVectors(e,t),Vi.lengthSq()===0&&(Vi.z=1),Vi.normalize(),Er.crossVectors(i,Vi),Er.lengthSq()===0&&(Math.abs(i.z)===1?Vi.x+=1e-4:Vi.z+=1e-4,Vi.normalize(),Er.crossVectors(i,Vi)),Er.normalize(),ah.crossVectors(Vi,Er),s[0]=Er.x,s[4]=ah.x,s[8]=Vi.x,s[1]=Er.y,s[5]=ah.y,s[9]=Vi.y,s[2]=Er.z,s[6]=ah.z,s[10]=Vi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],h=i[12],c=i[1],f=i[5],u=i[9],d=i[13],p=i[2],v=i[6],m=i[10],g=i[14],_=i[3],x=i[7],y=i[11],T=i[15],b=s[0],w=s[4],A=s[8],S=s[12],M=s[1],R=s[5],k=s[9],I=s[13],F=s[2],V=s[6],H=s[10],ae=s[14],z=s[3],ie=s[7],ue=s[11],Te=s[15];return r[0]=o*b+a*M+l*F+h*z,r[4]=o*w+a*R+l*V+h*ie,r[8]=o*A+a*k+l*H+h*ue,r[12]=o*S+a*I+l*ae+h*Te,r[1]=c*b+f*M+u*F+d*z,r[5]=c*w+f*R+u*V+d*ie,r[9]=c*A+f*k+u*H+d*ue,r[13]=c*S+f*I+u*ae+d*Te,r[2]=p*b+v*M+m*F+g*z,r[6]=p*w+v*R+m*V+g*ie,r[10]=p*A+v*k+m*H+g*ue,r[14]=p*S+v*I+m*ae+g*Te,r[3]=_*b+x*M+y*F+T*z,r[7]=_*w+x*R+y*V+T*ie,r[11]=_*A+x*k+y*H+T*ue,r[15]=_*S+x*I+y*ae+T*Te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],h=e[13],c=e[2],f=e[6],u=e[10],d=e[14],p=e[3],v=e[7],m=e[11],g=e[15];return p*(+r*l*f-s*h*f-r*a*u+i*h*u+s*a*d-i*l*d)+v*(+t*l*d-t*h*u+r*o*u-s*o*d+s*h*c-r*l*c)+m*(+t*h*f-t*a*d-r*o*f+i*o*d+r*a*c-i*h*c)+g*(-s*a*c-t*l*f+t*a*u+s*o*f-i*o*u+i*l*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],h=e[7],c=e[8],f=e[9],u=e[10],d=e[11],p=e[12],v=e[13],m=e[14],g=e[15],_=f*m*h-v*u*h+v*l*d-a*m*d-f*l*g+a*u*g,x=p*u*h-c*m*h-p*l*d+o*m*d+c*l*g-o*u*g,y=c*v*h-p*f*h+p*a*d-o*v*d-c*a*g+o*f*g,T=p*f*l-c*v*l-p*a*u+o*v*u+c*a*m-o*f*m,b=t*_+i*x+s*y+r*T;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/b;return e[0]=_*w,e[1]=(v*u*r-f*m*r-v*s*d+i*m*d+f*s*g-i*u*g)*w,e[2]=(a*m*r-v*l*r+v*s*h-i*m*h-a*s*g+i*l*g)*w,e[3]=(f*l*r-a*u*r-f*s*h+i*u*h+a*s*d-i*l*d)*w,e[4]=x*w,e[5]=(c*m*r-p*u*r+p*s*d-t*m*d-c*s*g+t*u*g)*w,e[6]=(p*l*r-o*m*r-p*s*h+t*m*h+o*s*g-t*l*g)*w,e[7]=(o*u*r-c*l*r+c*s*h-t*u*h-o*s*d+t*l*d)*w,e[8]=y*w,e[9]=(p*f*r-c*v*r-p*i*d+t*v*d+c*i*g-t*f*g)*w,e[10]=(o*v*r-p*a*r+p*i*h-t*v*h-o*i*g+t*a*g)*w,e[11]=(c*a*r-o*f*r-c*i*h+t*f*h+o*i*d-t*a*d)*w,e[12]=T*w,e[13]=(c*v*s-p*f*s+p*i*u-t*v*u-c*i*m+t*f*m)*w,e[14]=(p*a*s-o*v*s-p*i*l+t*v*l+o*i*m-t*a*m)*w,e[15]=(o*f*s-c*a*s+c*i*l-t*f*l-o*i*u+t*a*u)*w,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,h=r*o,c=r*a;return this.set(h*o+i,h*a-s*l,h*l+s*a,0,h*a+s*l,c*a+i,c*l-s*o,0,h*l-s*a,c*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,h=r+r,c=o+o,f=a+a,u=r*h,d=r*c,p=r*f,v=o*c,m=o*f,g=a*f,_=l*h,x=l*c,y=l*f,T=i.x,b=i.y,w=i.z;return s[0]=(1-(v+g))*T,s[1]=(d+y)*T,s[2]=(p-x)*T,s[3]=0,s[4]=(d-y)*b,s[5]=(1-(u+g))*b,s[6]=(m+_)*b,s[7]=0,s[8]=(p+x)*w,s[9]=(m-_)*w,s[10]=(1-(u+v))*w,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=oa.set(s[0],s[1],s[2]).length(),o=oa.set(s[4],s[5],s[6]).length(),a=oa.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],xs.copy(this);let h=1/r,c=1/o,f=1/a;return xs.elements[0]*=h,xs.elements[1]*=h,xs.elements[2]*=h,xs.elements[4]*=c,xs.elements[5]*=c,xs.elements[6]*=c,xs.elements[8]*=f,xs.elements[9]*=f,xs.elements[10]*=f,t.setFromRotationMatrix(xs),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=Ns){let l=this.elements,h=2*r/(t-e),c=2*r/(i-s),f=(t+e)/(t-e),u=(i+s)/(i-s),d,p;if(a===Ns)d=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===Pl)d=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=c,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Ns){let l=this.elements,h=1/(t-e),c=1/(i-s),f=1/(o-r),u=(t+e)*h,d=(i+s)*c,p,v;if(a===Ns)p=(o+r)*f,v=-2*f;else if(a===Pl)p=r*f,v=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=v,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},oa=new O,xs=new ln,t_=new O(0,0,0),n_=new O(1,1,1),Er=new O,ah=new O,Vi=new O,fg=new ln,ug=new lr,Gi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],h=s[5],c=s[9],f=s[2],u=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Ht(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ht(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ht(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(Ht(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-c,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return fg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(fg,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ug.setFromEuler(this),this.setFromQuaternion(ug,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Gi.DEFAULT_ORDER="XYZ";var Ma=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},i_=0,dg=new O,aa=new lr,nr=new ln,lh=new O,vl=new O,s_=new O,r_=new lr,pg=new O(1,0,0),mg=new O(0,1,0),gg=new O(0,0,1),vg={type:"added"},o_={type:"removed"},la={type:"childadded",child:null},jd={type:"childremoved",child:null},Rn=class n extends ar{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:i_++}),this.uuid=To(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new O,t=new Gi,i=new lr,s=new O(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ln},normalMatrix:{value:new Nt}}),this.matrix=new ln,this.matrixWorld=new ln,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ma,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return aa.setFromAxisAngle(e,t),this.quaternion.multiply(aa),this}rotateOnWorldAxis(e,t){return aa.setFromAxisAngle(e,t),this.quaternion.premultiply(aa),this}rotateX(e){return this.rotateOnAxis(pg,e)}rotateY(e){return this.rotateOnAxis(mg,e)}rotateZ(e){return this.rotateOnAxis(gg,e)}translateOnAxis(e,t){return dg.copy(e).applyQuaternion(this.quaternion),this.position.add(dg.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(pg,e)}translateY(e){return this.translateOnAxis(mg,e)}translateZ(e){return this.translateOnAxis(gg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(nr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?lh.copy(e):lh.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),vl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?nr.lookAt(vl,lh,this.up):nr.lookAt(lh,vl,this.up),this.quaternion.setFromRotationMatrix(nr),s&&(nr.extractRotation(s.matrixWorld),aa.setFromRotationMatrix(nr),this.quaternion.premultiply(aa.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(vg),la.child=e,this.dispatchEvent(la),la.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(o_),jd.child=e,this.dispatchEvent(jd),jd.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),nr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),nr.multiply(e.parent.matrixWorld)),e.applyMatrix4(nr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(vg),la.child=e,this.dispatchEvent(la),la.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vl,e,s_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vl,r_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?{min:a.boundingBox.min.toArray(),max:a.boundingBox.max.toArray()}:void 0,boundingSphere:a.boundingSphere?{radius:a.boundingSphere.radius,center:a.boundingSphere.center.toArray()}:void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:this.boundingSphere.center.toArray(),radius:this.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:this.boundingBox.min.toArray(),max:this.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let f=l[h];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,h=this.material.length;l<h;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),h=o(e.textures),c=o(e.images),f=o(e.shapes),u=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),c.length>0&&(i.images=c),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){let l=[];for(let h in a){let c=a[h];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Rn.DEFAULT_UP=new O(0,1,0);Rn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ys=new O,ir=new O,Jd=new O,sr=new O,ca=new O,ha=new O,xg=new O,Qd=new O,ep=new O,tp=new O,np=new an,ip=new an,sp=new an,Pr=class n{constructor(e=new O,t=new O,i=new O){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),ys.subVectors(e,t),s.cross(ys);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){ys.subVectors(s,t),ir.subVectors(i,t),Jd.subVectors(e,t);let o=ys.dot(ys),a=ys.dot(ir),l=ys.dot(Jd),h=ir.dot(ir),c=ir.dot(Jd),f=o*h-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(h*l-a*c)*u,p=(o*c-a*l)*u;return r.set(1-d-p,p,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,sr)===null?!1:sr.x>=0&&sr.y>=0&&sr.x+sr.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,sr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,sr.x),l.addScaledVector(o,sr.y),l.addScaledVector(a,sr.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return np.setScalar(0),ip.setScalar(0),sp.setScalar(0),np.fromBufferAttribute(e,t),ip.fromBufferAttribute(e,i),sp.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(np,r.x),o.addScaledVector(ip,r.y),o.addScaledVector(sp,r.z),o}static isFrontFacing(e,t,i,s){return ys.subVectors(i,t),ir.subVectors(e,t),ys.cross(ir).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ys.subVectors(this.c,this.b),ir.subVectors(this.a,this.b),ys.cross(ir).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;ca.subVectors(s,i),ha.subVectors(r,i),Qd.subVectors(e,i);let l=ca.dot(Qd),h=ha.dot(Qd);if(l<=0&&h<=0)return t.copy(i);ep.subVectors(e,s);let c=ca.dot(ep),f=ha.dot(ep);if(c>=0&&f<=c)return t.copy(s);let u=l*f-c*h;if(u<=0&&l>=0&&c<=0)return o=l/(l-c),t.copy(i).addScaledVector(ca,o);tp.subVectors(e,r);let d=ca.dot(tp),p=ha.dot(tp);if(p>=0&&d<=p)return t.copy(r);let v=d*h-l*p;if(v<=0&&h>=0&&p<=0)return a=h/(h-p),t.copy(i).addScaledVector(ha,a);let m=c*p-d*f;if(m<=0&&f-c>=0&&d-p>=0)return xg.subVectors(r,s),a=(f-c)/(f-c+(d-p)),t.copy(s).addScaledVector(xg,a);let g=1/(m+v+u);return o=v*g,a=u*g,t.copy(i).addScaledVector(ca,o).addScaledVector(ha,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},b1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Cr={h:0,s:0,l:0},ch={h:0,s:0,l:0};function rp(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var ft=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Cn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Kt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=Kt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Kt.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=Kt.workingColorSpace){if(e=Xp(e,1),t=Ht(t,0,1),i=Ht(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=rp(o,r,e+1/3),this.g=rp(o,r,e),this.b=rp(o,r,e-1/3)}return Kt.toWorkingColorSpace(this,s),this}setStyle(e,t=Cn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Cn){let i=b1[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=rr(e.r),this.g=rr(e.g),this.b=rr(e.b),this}copyLinearToSRGB(e){return this.r=ga(e.r),this.g=ga(e.g),this.b=ga(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Cn){return Kt.fromWorkingColorSpace(ui.copy(this),e),Math.round(Ht(ui.r*255,0,255))*65536+Math.round(Ht(ui.g*255,0,255))*256+Math.round(Ht(ui.b*255,0,255))}getHexString(e=Cn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Kt.workingColorSpace){Kt.fromWorkingColorSpace(ui.copy(this),t);let i=ui.r,s=ui.g,r=ui.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,h,c=(a+o)/2;if(a===o)l=0,h=0;else{let f=o-a;switch(h=c<=.5?f/(o+a):f/(2-o-a),o){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return e.h=l,e.s=h,e.l=c,e}getRGB(e,t=Kt.workingColorSpace){return Kt.fromWorkingColorSpace(ui.copy(this),t),e.r=ui.r,e.g=ui.g,e.b=ui.b,e}getStyle(e=Cn){Kt.fromWorkingColorSpace(ui.copy(this),e);let t=ui.r,i=ui.g,s=ui.b;return e!==Cn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Cr),this.setHSL(Cr.h+e,Cr.s+t,Cr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Cr),e.getHSL(ch);let i=Tl(Cr.h,ch.h,t),s=Tl(Cr.s,ch.s,t),r=Tl(Cr.l,ch.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ui=new ft;ft.NAMES=b1;var a_=0,Vs=class extends ar{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:a_++}),this.uuid=To(),this.name="",this.type="Material",this.blending=Ms,this.side=_s,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Rh,this.blendDst=Ph,this.blendEquation=bs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ft(0,0,0),this.blendAlpha=0,this.depthFunc=po,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=uo,this.stencilZFail=uo,this.stencilZPass=uo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ms&&(i.blending=this.blending),this.side!==_s&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Rh&&(i.blendSrc=this.blendSrc),this.blendDst!==Ph&&(i.blendDst=this.blendDst),this.blendEquation!==bs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==po&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==xp&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==uo&&(i.stencilFail=this.stencilFail),this.stencilZFail!==uo&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==uo&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},nn=class extends Vs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gi,this.combine=Dp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Vn=new O,hh=new Ne,l_=0,Jn=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:l_++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=yp,this.updateRanges=[],this.gpuType=Es,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)hh.fromBufferAttribute(this,t),hh.applyMatrix3(e),this.setXY(t,hh.x,hh.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Vn.fromBufferAttribute(this,t),Vn.applyMatrix3(e),this.setXYZ(t,Vn.x,Vn.y,Vn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Vn.fromBufferAttribute(this,t),Vn.applyMatrix4(e),this.setXYZ(t,Vn.x,Vn.y,Vn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Vn.fromBufferAttribute(this,t),Vn.applyNormalMatrix(e),this.setXYZ(t,Vn.x,Vn.y,Vn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Vn.fromBufferAttribute(this,t),Vn.transformDirection(e),this.setXYZ(t,Vn.x,Vn.y,Vn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=ma(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=_i(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ma(t,this.array)),t}setX(e,t){return this.normalized&&(t=_i(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ma(t,this.array)),t}setY(e,t){return this.normalized&&(t=_i(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ma(t,this.array)),t}setZ(e,t){return this.normalized&&(t=_i(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ma(t,this.array)),t}setW(e,t){return this.normalized&&(t=_i(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=_i(t,this.array),i=_i(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=_i(t,this.array),i=_i(i,this.array),s=_i(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=_i(t,this.array),i=_i(i,this.array),s=_i(s,this.array),r=_i(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==yp&&(e.usage=this.usage),e}};var Ll=class extends Jn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Dl=class extends Jn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Rt=class extends Jn{constructor(e,t,i){super(new Float32Array(e),t,i)}},c_=0,es=new ln,op=new Rn,fa=new O,Hi=new Os,xl=new Os,jn=new O,Zt=class n extends ar{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:c_++}),this.uuid=To(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(qp(e)?Dl:Ll)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Nt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return es.makeRotationFromQuaternion(e),this.applyMatrix4(es),this}rotateX(e){return es.makeRotationX(e),this.applyMatrix4(es),this}rotateY(e){return es.makeRotationY(e),this.applyMatrix4(es),this}rotateZ(e){return es.makeRotationZ(e),this.applyMatrix4(es),this}translate(e,t,i){return es.makeTranslation(e,t,i),this.applyMatrix4(es),this}scale(e,t,i){return es.makeScale(e,t,i),this.applyMatrix4(es),this}lookAt(e){return op.lookAt(e),op.updateMatrix(),this.applyMatrix4(op.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fa).negate(),this.translate(fa.x,fa.y,fa.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Rt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Os);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Hi.setFromBufferAttribute(r),this.morphTargetsRelative?(jn.addVectors(this.boundingBox.min,Hi.min),this.boundingBox.expandByPoint(jn),jn.addVectors(this.boundingBox.max,Hi.max),this.boundingBox.expandByPoint(jn)):(this.boundingBox.expandByPoint(Hi.min),this.boundingBox.expandByPoint(Hi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let i=this.boundingSphere.center;if(Hi.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];xl.setFromBufferAttribute(a),this.morphTargetsRelative?(jn.addVectors(Hi.min,xl.min),Hi.expandByPoint(jn),jn.addVectors(Hi.max,xl.max),Hi.expandByPoint(jn)):(Hi.expandByPoint(xl.min),Hi.expandByPoint(xl.max))}Hi.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)jn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(jn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let h=0,c=a.count;h<c;h++)jn.fromBufferAttribute(a,h),l&&(fa.fromBufferAttribute(e,h),jn.add(fa)),s=Math.max(s,i.distanceToSquared(jn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Jn(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let A=0;A<i.count;A++)a[A]=new O,l[A]=new O;let h=new O,c=new O,f=new O,u=new Ne,d=new Ne,p=new Ne,v=new O,m=new O;function g(A,S,M){h.fromBufferAttribute(i,A),c.fromBufferAttribute(i,S),f.fromBufferAttribute(i,M),u.fromBufferAttribute(r,A),d.fromBufferAttribute(r,S),p.fromBufferAttribute(r,M),c.sub(h),f.sub(h),d.sub(u),p.sub(u);let R=1/(d.x*p.y-p.x*d.y);isFinite(R)&&(v.copy(c).multiplyScalar(p.y).addScaledVector(f,-d.y).multiplyScalar(R),m.copy(f).multiplyScalar(d.x).addScaledVector(c,-p.x).multiplyScalar(R),a[A].add(v),a[S].add(v),a[M].add(v),l[A].add(m),l[S].add(m),l[M].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let A=0,S=_.length;A<S;++A){let M=_[A],R=M.start,k=M.count;for(let I=R,F=R+k;I<F;I+=3)g(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let x=new O,y=new O,T=new O,b=new O;function w(A){T.fromBufferAttribute(s,A),b.copy(T);let S=a[A];x.copy(S),x.sub(T.multiplyScalar(T.dot(S))).normalize(),y.crossVectors(b,S);let R=y.dot(l[A])<0?-1:1;o.setXYZW(A,x.x,x.y,x.z,R)}for(let A=0,S=_.length;A<S;++A){let M=_[A],R=M.start,k=M.count;for(let I=R,F=R+k;I<F;I+=3)w(e.getX(I+0)),w(e.getX(I+1)),w(e.getX(I+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Jn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let s=new O,r=new O,o=new O,a=new O,l=new O,h=new O,c=new O,f=new O;if(e)for(let u=0,d=e.count;u<d;u+=3){let p=e.getX(u+0),v=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),c.subVectors(o,r),f.subVectors(s,r),c.cross(f),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,v),h.fromBufferAttribute(i,m),a.add(c),l.add(c),h.add(c),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,h.x,h.y,h.z)}else for(let u=0,d=t.count;u<d;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),c.subVectors(o,r),f.subVectors(s,r),c.cross(f),i.setXYZ(u+0,c.x,c.y,c.z),i.setXYZ(u+1,c.x,c.y,c.z),i.setXYZ(u+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)jn.fromBufferAttribute(e,t),jn.normalize(),e.setXYZ(t,jn.x,jn.y,jn.z)}toNonIndexed(){function e(a,l){let h=a.array,c=a.itemSize,f=a.normalized,u=new h.constructor(l.length*c),d=0,p=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*c;for(let g=0;g<c;g++)u[p++]=h[d++]}return new Jn(u,c,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],h=e(l,i);t.setAttribute(a,h)}let r=this.morphAttributes;for(let a in r){let l=[],h=r[a];for(let c=0,f=h.length;c<f;c++){let u=h[c],d=e(u,i);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let h=o[a];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(e[h]=l[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let h=i[l];e.data.attributes[l]=h.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let f=0,u=h.length;f<u;f++){let d=h[f];c.push(d.toJSON(e.data))}c.length>0&&(s[l]=c,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let h in s){let c=s[h];this.setAttribute(h,c.clone(t))}let r=e.morphAttributes;for(let h in r){let c=[],f=r[h];for(let u=0,d=f.length;u<d;u++)c.push(f[u].clone(t));this.morphAttributes[h]=c}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let h=0,c=o.length;h<c;h++){let f=o[h];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},yg=new ln,ho=new mo,fh=new zs,_g=new O,uh=new O,dh=new O,ph=new O,ap=new O,mh=new O,Mg=new O,gh=new O,sn=class extends Rn{constructor(e=new Zt,t=new nn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){mh.set(0,0,0);for(let l=0,h=r.length;l<h;l++){let c=a[l],f=r[l];c!==0&&(ap.fromBufferAttribute(f,e),o?mh.addScaledVector(ap,c):mh.addScaledVector(ap.sub(t),c))}t.add(mh)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),fh.copy(i.boundingSphere),fh.applyMatrix4(r),ho.copy(e.ray).recast(e.near),!(fh.containsPoint(ho.origin)===!1&&(ho.intersectSphere(fh,_g)===null||ho.origin.distanceToSquared(_g)>(e.far-e.near)**2))&&(yg.copy(r).invert(),ho.copy(e.ray).applyMatrix4(yg),!(i.boundingBox!==null&&ho.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ho)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,v=u.length;p<v;p++){let m=u[p],g=o[m.materialIndex],_=Math.max(m.start,d.start),x=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let y=_,T=x;y<T;y+=3){let b=a.getX(y),w=a.getX(y+1),A=a.getX(y+2);s=vh(this,g,e,i,h,c,f,b,w,A),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let m=p,g=v;m<g;m+=3){let _=a.getX(m),x=a.getX(m+1),y=a.getX(m+2);s=vh(this,o,e,i,h,c,f,_,x,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,v=u.length;p<v;p++){let m=u[p],g=o[m.materialIndex],_=Math.max(m.start,d.start),x=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let y=_,T=x;y<T;y+=3){let b=y,w=y+1,A=y+2;s=vh(this,g,e,i,h,c,f,b,w,A),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=p,g=v;m<g;m+=3){let _=m,x=m+1,y=m+2;s=vh(this,o,e,i,h,c,f,_,x,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function h_(n,e,t,i,s,r,o,a){let l;if(e.side===Si?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===_s,a),l===null)return null;gh.copy(a),gh.applyMatrix4(n.matrixWorld);let h=t.ray.origin.distanceTo(gh);return h<t.near||h>t.far?null:{distance:h,point:gh.clone(),object:n}}function vh(n,e,t,i,s,r,o,a,l,h){n.getVertexPosition(a,uh),n.getVertexPosition(l,dh),n.getVertexPosition(h,ph);let c=h_(n,e,t,i,uh,dh,ph,Mg);if(c){let f=new O;Pr.getBarycoord(Mg,uh,dh,ph,f),s&&(c.uv=Pr.getInterpolatedAttribute(s,a,l,h,f,new Ne)),r&&(c.uv1=Pr.getInterpolatedAttribute(r,a,l,h,f,new Ne)),o&&(c.normal=Pr.getInterpolatedAttribute(o,a,l,h,f,new O),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));let u={a,b:l,c:h,normal:new O,materialIndex:0};Pr.getNormal(uh,dh,ph,u.normal),c.face=u,c.barycoord=f}return c}var ts=class n extends Zt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],h=[],c=[],f=[],u=0,d=0;p("z","y","x",-1,-1,i,t,e,o,r,0),p("z","y","x",1,-1,i,t,-e,o,r,1),p("x","z","y",1,1,e,i,t,s,o,2),p("x","z","y",1,-1,e,i,-t,s,o,3),p("x","y","z",1,-1,e,t,i,s,r,4),p("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Rt(h,3)),this.setAttribute("normal",new Rt(c,3)),this.setAttribute("uv",new Rt(f,2));function p(v,m,g,_,x,y,T,b,w,A,S){let M=y/w,R=T/A,k=y/2,I=T/2,F=b/2,V=w+1,H=A+1,ae=0,z=0,ie=new O;for(let ue=0;ue<H;ue++){let Te=ue*R-I;for(let Ke=0;Ke<V;Ke++){let Be=Ke*M-k;ie[v]=Be*_,ie[m]=Te*x,ie[g]=F,h.push(ie.x,ie.y,ie.z),ie[v]=0,ie[m]=0,ie[g]=b>0?1:-1,c.push(ie.x,ie.y,ie.z),f.push(Ke/w),f.push(1-ue/A),ae+=1}}for(let ue=0;ue<A;ue++)for(let Te=0;Te<w;Te++){let Ke=u+Te+V*ue,Be=u+Te+V*(ue+1),te=u+(Te+1)+V*(ue+1),N=u+(Te+1)+V*ue;l.push(Ke,Be,N),l.push(Be,te,N),z+=6}a.addGroup(d,z,S),d+=z,u+=ae}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ao(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function di(n){let e={};for(let t=0;t<n.length;t++){let i=Ao(n[t]);for(let s in i)e[s]=i[s]}return e}function f_(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Yp(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Kt.workingColorSpace}var ur={clone:Ao,merge:di},u_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,d_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ut=class extends Vs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=u_,this.fragmentShader=d_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ao(e.uniforms),this.uniformsGroups=f_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},kl=class extends Rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ln,this.projectionMatrix=new ln,this.projectionMatrixInverse=new ln,this.coordinateSystem=Ns}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Rr=new O,bg=new Ne,Sg=new Ne,si=class extends kl{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=xa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(wl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return xa*2*Math.atan(Math.tan(wl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Rr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Rr.x,Rr.y).multiplyScalar(-e/Rr.z),Rr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Rr.x,Rr.y).multiplyScalar(-e/Rr.z)}getViewSize(e,t){return this.getViewBounds(e,bg,Sg),t.subVectors(Sg,bg)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(wl*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/h,s*=o.width/l,i*=o.height/h}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ua=-90,da=1,Uh=class extends Rn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new si(ua,da,e,t);s.layers=this.layers,this.add(s);let r=new si(ua,da,e,t);r.layers=this.layers,this.add(r);let o=new si(ua,da,e,t);o.layers=this.layers,this.add(o);let a=new si(ua,da,e,t);a.layers=this.layers,this.add(a);let l=new si(ua,da,e,t);l.layers=this.layers,this.add(l);let h=new si(ua,da,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let h of t)this.remove(h);if(e===Ns)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Pl)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,h,c]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,h),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,s),e.render(t,c),e.setRenderTarget(f,u,d),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Fl=class extends Mi{constructor(e=[],t=So,i,s,r,o,a,l,h,c){super(e,t,i,s,r,o,a,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Nh=class extends Hn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Fl(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Qn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ts(5,5,5),r=new Ut({name:"CubemapFromEquirect",uniforms:Ao(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Si,blending:ws});r.uniforms.tEquirect.value=t;let o=new sn(s,r),a=t.minFilter;return t.minFilter===ns&&(t.minFilter=Qn),new Uh(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},Bt=class extends Rn{constructor(){super(),this.isGroup=!0,this.type="Group"}},p_={type:"move"},ba=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Bt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Bt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Bt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){o=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,i),g=this._getHandJoint(h,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let c=h.joints["index-finger-tip"],f=h.joints["thumb-tip"],u=c.position.distanceTo(f.position),d=.02,p=.005;h.inputState.pinching&&u>d+p?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&u<=d-p&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(p_)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Bt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var go=class extends Rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gi,this.environmentIntensity=1,this.environmentRotation=new Gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Sa=class extends Mi{constructor(e=null,t=1,i=1,s,r,o,a,l,h=Pi,c=Pi,f,u){super(null,o,a,l,h,c,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var vo=class extends Jn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},pa=new ln,wg=new ln,xh=[],Tg=new Os,m_=new ln,yl=new sn,_l=new zs,Ss=class extends sn{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new vo(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,m_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Os),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,pa),Tg.copy(e.boundingBox).applyMatrix4(pa),this.boundingBox.union(Tg)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new zs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,pa),_l.copy(e.boundingSphere).applyMatrix4(pa),this.boundingSphere.union(_l)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(yl.geometry=this.geometry,yl.material=this.material,yl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_l.copy(this.boundingSphere),_l.applyMatrix4(i),e.ray.intersectsSphere(_l)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,pa),wg.multiplyMatrices(i,pa),yl.matrixWorld=wg,yl.raycast(e,xh);for(let o=0,a=xh.length;o<a;o++){let l=xh[o];l.instanceId=r,l.object=this,t.push(l)}xh.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new vo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Sa(new Float32Array(s*this.count),s,this.count,Rf,Es));let r=this.morphTexture.source.data.data,o=0;for(let h=0;h<i.length;h++)o+=i[h];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},lp=new O,g_=new O,v_=new Nt,Us=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=lp.subVectors(i,t).cross(g_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(lp),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||v_.getNormalMatrix(e),s=this.coplanarPoint(lp).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},fo=new zs,yh=new O,wa=class{constructor(e=new Us,t=new Us,i=new Us,s=new Us,r=new Us,o=new Us){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ns){let i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],h=s[4],c=s[5],f=s[6],u=s[7],d=s[8],p=s[9],v=s[10],m=s[11],g=s[12],_=s[13],x=s[14],y=s[15];if(i[0].setComponents(l-r,u-h,m-d,y-g).normalize(),i[1].setComponents(l+r,u+h,m+d,y+g).normalize(),i[2].setComponents(l+o,u+c,m+p,y+_).normalize(),i[3].setComponents(l-o,u-c,m-p,y-_).normalize(),i[4].setComponents(l-a,u-f,m-v,y-x).normalize(),t===Ns)i[5].setComponents(l+a,u+f,m+v,y+x).normalize();else if(t===Pl)i[5].setComponents(a,f,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),fo.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),fo.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(fo)}intersectsSprite(e){return fo.center.set(0,0,0),fo.radius=.7071067811865476,fo.applyMatrix4(e.matrixWorld),this.intersectsSphere(fo)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(yh.x=s.normal.x>0?e.max.x:e.min.x,yh.y=s.normal.y>0?e.max.y:e.min.y,yh.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(yh)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Hs=class extends Vs{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ft(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Bh=new O,Oh=new O,Ag=new ln,Ml=new mo,_h=new zs,cp=new O,Eg=new O,xo=class extends Rn{constructor(e=new Zt,t=new Hs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Bh.fromBufferAttribute(t,s-1),Oh.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Bh.distanceTo(Oh);e.setAttribute("lineDistance",new Rt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),_h.copy(i.boundingSphere),_h.applyMatrix4(s),_h.radius+=r,e.ray.intersectsSphere(_h)===!1)return;Ag.copy(s).invert(),Ml.copy(e.ray).applyMatrix4(Ag);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,h=this.isLineSegments?2:1,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let v=d,m=p-1;v<m;v+=h){let g=c.getX(v),_=c.getX(v+1),x=Mh(this,e,Ml,l,g,_,v);x&&t.push(x)}if(this.isLineLoop){let v=c.getX(p-1),m=c.getX(d),g=Mh(this,e,Ml,l,v,m,p-1);g&&t.push(g)}}else{let d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let v=d,m=p-1;v<m;v+=h){let g=Mh(this,e,Ml,l,v,v+1,v);g&&t.push(g)}if(this.isLineLoop){let v=Mh(this,e,Ml,l,p-1,d,p-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Mh(n,e,t,i,s,r,o){let a=n.geometry.attributes.position;if(Bh.fromBufferAttribute(a,s),Oh.fromBufferAttribute(a,r),t.distanceSqToSegment(Bh,Oh,cp,Eg)>i)return;cp.applyMatrix4(n.matrixWorld);let h=e.ray.origin.distanceTo(cp);if(!(h<e.near||h>e.far))return{distance:h,point:Eg.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var Cg=new O,Rg=new O,Ul=class extends xo{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Cg.fromBufferAttribute(t,s),Rg.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Cg.distanceTo(Rg);e.setAttribute("lineDistance",new Rt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Nl=class extends xo{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},zh=class extends Vs{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ft(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Pg=new ln,_p=new mo,bh=new zs,Sh=new O,Bl=class extends Rn{constructor(e=new Zt,t=new zh){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),bh.copy(i.boundingSphere),bh.applyMatrix4(s),bh.radius+=r,e.ray.intersectsSphere(bh)===!1)return;Pg.copy(s).invert(),_p.copy(e.ray).applyMatrix4(Pg);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,h=i.index,f=i.attributes.position;if(h!==null){let u=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let p=u,v=d;p<v;p++){let m=h.getX(p);Sh.fromBufferAttribute(f,m),Ig(Sh,m,l,s,e,t,this)}}else{let u=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let p=u,v=d;p<v;p++)Sh.fromBufferAttribute(f,p),Ig(Sh,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ig(n,e,t,i,s,r,o){let a=_p.distanceSqToPoint(n);if(a<t){let l=new O;_p.closestPointToPoint(n,l),l.applyMatrix4(i);let h=s.ray.origin.distanceTo(l);if(h<s.near||h>s.far)return;r.push({distance:h,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var ei=class extends Mi{constructor(e,t,i,s,r,o,a,l,h){super(e,t,i,s,r,o,a,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ol=class extends Mi{constructor(e,t,i=Ur,s,r,o,a=Pi,l=Pi,h,c=va){if(c!==va&&c!==Da)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super(null,s,r,o,a,l,c,i,h),this.isDepthTexture=!0,this.image={width:e,height:t},this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new _a(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}};var cr=class n extends Zt{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let h=this;s=Math.floor(s),r=Math.floor(r);let c=[],f=[],u=[],d=[],p=0,v=[],m=i/2,g=0;_(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(c),this.setAttribute("position",new Rt(f,3)),this.setAttribute("normal",new Rt(u,3)),this.setAttribute("uv",new Rt(d,2));function _(){let y=new O,T=new O,b=0,w=(t-e)/i;for(let A=0;A<=r;A++){let S=[],M=A/r,R=M*(t-e)+e;for(let k=0;k<=s;k++){let I=k/s,F=I*l+a,V=Math.sin(F),H=Math.cos(F);T.x=R*V,T.y=-M*i+m,T.z=R*H,f.push(T.x,T.y,T.z),y.set(V,w,H).normalize(),u.push(y.x,y.y,y.z),d.push(I,1-M),S.push(p++)}v.push(S)}for(let A=0;A<s;A++)for(let S=0;S<r;S++){let M=v[S][A],R=v[S+1][A],k=v[S+1][A+1],I=v[S][A+1];(e>0||S!==0)&&(c.push(M,R,I),b+=3),(t>0||S!==r-1)&&(c.push(R,k,I),b+=3)}h.addGroup(g,b,0),g+=b}function x(y){let T=p,b=new Ne,w=new O,A=0,S=y===!0?e:t,M=y===!0?1:-1;for(let k=1;k<=s;k++)f.push(0,m*M,0),u.push(0,M,0),d.push(.5,.5),p++;let R=p;for(let k=0;k<=s;k++){let F=k/s*l+a,V=Math.cos(F),H=Math.sin(F);w.x=S*H,w.y=m*M,w.z=S*V,f.push(w.x,w.y,w.z),u.push(0,M,0),b.x=V*.5+.5,b.y=H*.5*M+.5,d.push(b.x,b.y),p++}for(let k=0;k<s;k++){let I=T+k,F=R+k;y===!0?c.push(F,F+1,I):c.push(F+1,F,I),A+=3}h.addGroup(g,A,y===!0?1:2),g+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},zl=class n extends cr{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Vh=class n extends Zt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),h(i),c(),this.setAttribute("position",new Rt(r,3)),this.setAttribute("normal",new Rt(r.slice(),3)),this.setAttribute("uv",new Rt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let x=new O,y=new O,T=new O;for(let b=0;b<t.length;b+=3)d(t[b+0],x),d(t[b+1],y),d(t[b+2],T),l(x,y,T,_)}function l(_,x,y,T){let b=T+1,w=[];for(let A=0;A<=b;A++){w[A]=[];let S=_.clone().lerp(y,A/b),M=x.clone().lerp(y,A/b),R=b-A;for(let k=0;k<=R;k++)k===0&&A===b?w[A][k]=S:w[A][k]=S.clone().lerp(M,k/R)}for(let A=0;A<b;A++)for(let S=0;S<2*(b-A)-1;S++){let M=Math.floor(S/2);S%2===0?(u(w[A][M+1]),u(w[A+1][M]),u(w[A][M])):(u(w[A][M+1]),u(w[A+1][M+1]),u(w[A+1][M]))}}function h(_){let x=new O;for(let y=0;y<r.length;y+=3)x.x=r[y+0],x.y=r[y+1],x.z=r[y+2],x.normalize().multiplyScalar(_),r[y+0]=x.x,r[y+1]=x.y,r[y+2]=x.z}function c(){let _=new O;for(let x=0;x<r.length;x+=3){_.x=r[x+0],_.y=r[x+1],_.z=r[x+2];let y=m(_)/2/Math.PI+.5,T=g(_)/Math.PI+.5;o.push(y,1-T)}p(),f()}function f(){for(let _=0;_<o.length;_+=6){let x=o[_+0],y=o[_+2],T=o[_+4],b=Math.max(x,y,T),w=Math.min(x,y,T);b>.9&&w<.1&&(x<.2&&(o[_+0]+=1),y<.2&&(o[_+2]+=1),T<.2&&(o[_+4]+=1))}}function u(_){r.push(_.x,_.y,_.z)}function d(_,x){let y=_*3;x.x=e[y+0],x.y=e[y+1],x.z=e[y+2]}function p(){let _=new O,x=new O,y=new O,T=new O,b=new Ne,w=new Ne,A=new Ne;for(let S=0,M=0;S<r.length;S+=9,M+=6){_.set(r[S+0],r[S+1],r[S+2]),x.set(r[S+3],r[S+4],r[S+5]),y.set(r[S+6],r[S+7],r[S+8]),b.set(o[M+0],o[M+1]),w.set(o[M+2],o[M+3]),A.set(o[M+4],o[M+5]),T.copy(_).add(x).add(y).divideScalar(3);let R=m(T);v(b,M+0,_,R),v(w,M+2,x,R),v(A,M+4,y,R)}}function v(_,x,y,T){T<0&&_.x===1&&(o[x]=_.x-1),y.x===0&&y.z===0&&(o[x]=T/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var Wi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,l=r-1,h;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),h=i[s]-o,h<0)a=s+1;else if(h>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let c=i[s],u=i[s+1]-c,d=(o-c)/u;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new Ne:new O);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new O,s=[],r=[],o=[],a=new O,l=new ln;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new O)}r[0]=new O,o[0]=new O;let h=Number.MAX_VALUE,c=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);c<=h&&(h=c,i.set(1,0,0)),f<=h&&(h=f,i.set(0,1,0)),u<=h&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Ht(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Ht(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ta=class extends Wi{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Ne){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),h=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let c=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=h-this.aY;l=u*c-d*f+this.aX,h=u*f+d*c+this.aY}return i.set(l,h)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Hh=class extends Ta{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function $p(){let n=0,e=0,t=0,i=0;function s(r,o,a,l){n=r,e=a,t=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,h){s(o,a,h*(a-r),h*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,h,c,f){let u=(o-r)/h-(a-r)/(h+c)+(a-o)/c,d=(a-o)/c-(l-o)/(c+f)+(l-a)/f;u*=c,d*=c,s(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var wh=new O,hp=new $p,fp=new $p,up=new $p,Aa=class extends Wi{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new O){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let h,c;this.closed||a>0?h=s[(a-1)%r]:(wh.subVectors(s[0],s[1]).add(s[0]),h=wh);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?c=s[(a+2)%r]:(wh.subVectors(s[r-1],s[r-2]).add(s[r-1]),c=wh),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(h.distanceToSquared(f),d),v=Math.pow(f.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(c),d);v<1e-4&&(v=1),p<1e-4&&(p=v),m<1e-4&&(m=v),hp.initNonuniformCatmullRom(h.x,f.x,u.x,c.x,p,v,m),fp.initNonuniformCatmullRom(h.y,f.y,u.y,c.y,p,v,m),up.initNonuniformCatmullRom(h.z,f.z,u.z,c.z,p,v,m)}else this.curveType==="catmullrom"&&(hp.initCatmullRom(h.x,f.x,u.x,c.x,this.tension),fp.initCatmullRom(h.y,f.y,u.y,c.y,this.tension),up.initCatmullRom(h.z,f.z,u.z,c.z,this.tension));return i.set(hp.calc(l),fp.calc(l),up.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new O().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Lg(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,l=n*a;return(2*t-2*i+r+o)*l+(-3*t+3*i-2*r-o)*a+r*n+t}function x_(n,e){let t=1-n;return t*t*e}function y_(n,e){return 2*(1-n)*n*e}function __(n,e){return n*n*e}function Al(n,e,t,i){return x_(n,e)+y_(n,t)+__(n,i)}function M_(n,e){let t=1-n;return t*t*t*e}function b_(n,e){let t=1-n;return 3*t*t*n*e}function S_(n,e){return 3*(1-n)*n*n*e}function w_(n,e){return n*n*n*e}function El(n,e,t,i,s){return M_(n,e)+b_(n,t)+S_(n,i)+w_(n,s)}var Vl=class extends Wi{constructor(e=new Ne,t=new Ne,i=new Ne,s=new Ne){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new Ne){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(El(e,s.x,r.x,o.x,a.x),El(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Gh=class extends Wi{constructor(e=new O,t=new O,i=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new O){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(El(e,s.x,r.x,o.x,a.x),El(e,s.y,r.y,o.y,a.y),El(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Hl=class extends Wi{constructor(e=new Ne,t=new Ne){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ne){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ne){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wh=class extends Wi{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Gl=class extends Wi{constructor(e=new Ne,t=new Ne,i=new Ne){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Ne){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Al(e,s.x,r.x,o.x),Al(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wl=class extends Wi{constructor(e=new O,t=new O,i=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new O){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Al(e,s.x,r.x,o.x),Al(e,s.y,r.y,o.y),Al(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xl=class extends Wi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ne){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],h=s[o],c=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return i.set(Lg(a,l.x,h.x,c.x,f.x),Lg(a,l.y,h.y,c.y,f.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new Ne().fromArray(s))}return this}},Xh=Object.freeze({__proto__:null,ArcCurve:Hh,CatmullRomCurve3:Aa,CubicBezierCurve:Vl,CubicBezierCurve3:Gh,EllipseCurve:Ta,LineCurve:Hl,LineCurve3:Wh,QuadraticBezierCurve:Gl,QuadraticBezierCurve3:Wl,SplineCurve:Xl}),qh=class extends Wi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Xh[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),h=l===0?0:1-o/l;return a.getPointAt(h,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let h=0;h<l.length;h++){let c=l[h];i&&i.equals(c)||(t.push(c),i=c)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Xh[s.type]().fromJSON(s))}return this}},ql=class extends qh{constructor(e){super(),this.type="Path",this.currentPoint=new Ne,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Hl(this.currentPoint.clone(),new Ne(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Gl(this.currentPoint.clone(),new Ne(e,t),new Ne(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new Vl(this.currentPoint.clone(),new Ne(e,t),new Ne(i,s),new Ne(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Xl(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,l){let h=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+h,t+c,i,s,r,o,a,l),this}absellipse(e,t,i,s,r,o,a,l){let h=new Ta(e,t,i,s,r,o,a,l);if(this.curves.length>0){let f=h.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(h);let c=h.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Xi=class extends ql{constructor(e){super(e),this.uuid=To(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new ql().fromJSON(s))}return this}};function T_(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=S1(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,h;if(i&&(r=P_(n,e,r,t)),n.length>80*t){a=1/0,l=1/0;let c=-1/0,f=-1/0;for(let u=t;u<s;u+=t){let d=n[u],p=n[u+1];d<a&&(a=d),p<l&&(l=p),d>c&&(c=d),p>f&&(f=p)}h=Math.max(c-a,f-l),h=h!==0?32767/h:0}return Yl(r,o,t,a,l,h,0),o}function S1(n,e,t,i,s){let r;if(s===V_(n,e,t,i)>0)for(let o=e;o<t;o+=i)r=Dg(o/i|0,n[o],n[o+1],r);else for(let o=t-i;o>=e;o-=i)r=Dg(o/i|0,n[o],n[o+1],r);return r&&Ea(r,r.next)&&(Kl(r),r=r.next),r}function yo(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Ea(t,t.next)||Ln(t.prev,t,t.next)===0)){if(Kl(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Yl(n,e,t,i,s,r,o){if(!n)return;!o&&r&&F_(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,h=n.next;if(r?E_(n,i,s,r):A_(n)){e.push(l.i,n.i,h.i),Kl(n),n=h.next,a=h.next;continue}if(n=h,n===a){o?o===1?(n=C_(yo(n),e),Yl(n,e,t,i,s,r,2)):o===2&&R_(n,e,t,i,s,r):Yl(yo(n),e,t,i,s,r,1);break}}}function A_(n){let e=n.prev,t=n,i=n.next;if(Ln(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,l=t.y,h=i.y,c=Math.min(s,r,o),f=Math.min(a,l,h),u=Math.max(s,r,o),d=Math.max(a,l,h),p=i.next;for(;p!==e;){if(p.x>=c&&p.x<=u&&p.y>=f&&p.y<=d&&Sl(s,a,r,l,o,h,p.x,p.y)&&Ln(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function E_(n,e,t,i){let s=n.prev,r=n,o=n.next;if(Ln(s,r,o)>=0)return!1;let a=s.x,l=r.x,h=o.x,c=s.y,f=r.y,u=o.y,d=Math.min(a,l,h),p=Math.min(c,f,u),v=Math.max(a,l,h),m=Math.max(c,f,u),g=Mp(d,p,e,t,i),_=Mp(v,m,e,t,i),x=n.prevZ,y=n.nextZ;for(;x&&x.z>=g&&y&&y.z<=_;){if(x.x>=d&&x.x<=v&&x.y>=p&&x.y<=m&&x!==s&&x!==o&&Sl(a,c,l,f,h,u,x.x,x.y)&&Ln(x.prev,x,x.next)>=0||(x=x.prevZ,y.x>=d&&y.x<=v&&y.y>=p&&y.y<=m&&y!==s&&y!==o&&Sl(a,c,l,f,h,u,y.x,y.y)&&Ln(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;x&&x.z>=g;){if(x.x>=d&&x.x<=v&&x.y>=p&&x.y<=m&&x!==s&&x!==o&&Sl(a,c,l,f,h,u,x.x,x.y)&&Ln(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;y&&y.z<=_;){if(y.x>=d&&y.x<=v&&y.y>=p&&y.y<=m&&y!==s&&y!==o&&Sl(a,c,l,f,h,u,y.x,y.y)&&Ln(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function C_(n,e){let t=n;do{let i=t.prev,s=t.next.next;!Ea(i,s)&&T1(i,t,t.next,s)&&$l(i,s)&&$l(s,i)&&(e.push(i.i,t.i,s.i),Kl(t),Kl(t.next),t=n=s),t=t.next}while(t!==n);return yo(t)}function R_(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&B_(o,a)){let l=A1(o,a);o=yo(o,o.next),l=yo(l,l.next),Yl(o,e,t,i,s,r,0),Yl(l,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function P_(n,e,t,i){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*i,l=r<o-1?e[r+1]*i:n.length,h=S1(n,a,l,i,!1);h===h.next&&(h.steiner=!0),s.push(N_(h))}s.sort(I_);for(let r=0;r<s.length;r++)t=L_(s[r],t);return t}function I_(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function L_(n,e){let t=D_(n,e);if(!t)return e;let i=A1(t,n);return yo(i,i.next),yo(t,t.next)}function D_(n,e){let t=e,i=n.x,s=n.y,r=-1/0,o;if(Ea(n,t))return t;do{if(Ea(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=i&&f>r&&(r=f,o=t.x<t.next.x?t:t.next,f===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,h=o.y,c=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&w1(s<h?i:r,s,l,h,s<h?r:i,s,t.x,t.y)){let f=Math.abs(s-t.y)/(i-t.x);$l(t,n)&&(f<c||f===c&&(t.x>o.x||t.x===o.x&&k_(o,t)))&&(o=t,c=f)}t=t.next}while(t!==a);return o}function k_(n,e){return Ln(n.prev,n,e.prev)<0&&Ln(e.next,n,n.next)<0}function F_(n,e,t,i){let s=n;do s.z===0&&(s.z=Mp(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,U_(s)}function U_(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let o=i,a=0;for(let h=0;h<t&&(a++,o=o.nextZ,!!o);h++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,t*=2}while(e>1);return n}function Mp(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function N_(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function w1(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function Sl(n,e,t,i,s,r,o,a){return!(n===o&&e===a)&&w1(n,e,t,i,s,r,o,a)}function B_(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!O_(n,e)&&($l(n,e)&&$l(e,n)&&z_(n,e)&&(Ln(n.prev,n,e.prev)||Ln(n,e.prev,e))||Ea(n,e)&&Ln(n.prev,n,n.next)>0&&Ln(e.prev,e,e.next)>0)}function Ln(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Ea(n,e){return n.x===e.x&&n.y===e.y}function T1(n,e,t,i){let s=Ah(Ln(n,e,t)),r=Ah(Ln(n,e,i)),o=Ah(Ln(t,i,n)),a=Ah(Ln(t,i,e));return!!(s!==r&&o!==a||s===0&&Th(n,t,e)||r===0&&Th(n,i,e)||o===0&&Th(t,n,i)||a===0&&Th(t,e,i))}function Th(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Ah(n){return n>0?1:n<0?-1:0}function O_(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&T1(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function $l(n,e){return Ln(n.prev,n,n.next)<0?Ln(n,e,n.next)>=0&&Ln(n,n.prev,e)>=0:Ln(n,e,n.prev)<0||Ln(n,n.next,e)<0}function z_(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function A1(n,e){let t=bp(n.i,n.x,n.y),i=bp(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Dg(n,e,t,i){let s=bp(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Kl(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function bp(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function V_(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Sp=class{static triangulate(e,t,i=2){return T_(e,t,i)}},Bs=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];kg(e),Fg(i,e);let o=e.length;t.forEach(kg);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Fg(i,t[l]);let a=Sp.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function kg(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Fg(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var hr=class n extends Zt{constructor(e=new Xi([new Ne(.5,.5),new Ne(-.5,.5),new Ne(-.5,-.5),new Ne(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let h=e[a];o(h)}this.setAttribute("position",new Rt(s,3)),this.setAttribute("uv",new Rt(r,2)),this.computeVertexNormals();function o(a){let l=[],h=t.curveSegments!==void 0?t.curveSegments:12,c=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:H_,x,y=!1,T,b,w,A;g&&(x=g.getSpacedPoints(c),y=!0,u=!1,T=g.computeFrenetFrames(c,!1),b=new O,w=new O,A=new O),u||(m=0,d=0,p=0,v=0);let S=a.extractPoints(h),M=S.shape,R=S.holes;if(!Bs.isClockWise(M)){M=M.reverse();for(let P=0,Z=R.length;P<Z;P++){let J=R[P];Bs.isClockWise(J)&&(R[P]=J.reverse())}}function I(P){let J=10000000000000001e-36,re=P[0];for(let q=1;q<=P.length;q++){let $e=q%P.length,Se=P[$e],L=Se.x-re.x,E=Se.y-re.y,G=L*L+E*E,ge=Math.max(Math.abs(Se.x),Math.abs(Se.y),Math.abs(re.x),Math.abs(re.y)),_e=J*ge*ge;if(G<=_e){P.splice($e,1),q--;continue}re=Se}}I(M),R.forEach(I);let F=R.length,V=M;for(let P=0;P<F;P++){let Z=R[P];M=M.concat(Z)}function H(P,Z,J){return Z||console.error("THREE.ExtrudeGeometry: vec does not exist"),P.clone().addScaledVector(Z,J)}let ae=M.length;function z(P,Z,J){let re,q,$e,Se=P.x-Z.x,L=P.y-Z.y,E=J.x-P.x,G=J.y-P.y,ge=Se*Se+L*L,_e=Se*G-L*E;if(Math.abs(_e)>Number.EPSILON){let pe=Math.sqrt(ge),Ze=Math.sqrt(E*E+G*G),Ve=Z.x-L/pe,Qe=Z.y+Se/pe,pt=J.x-G/Ze,ke=J.y+E/Ze,ot=((pt-Ve)*G-(ke-Qe)*E)/(Se*G-L*E);re=Ve+Se*ot-P.x,q=Qe+L*ot-P.y;let qe=re*re+q*q;if(qe<=2)return new Ne(re,q);$e=Math.sqrt(qe/2)}else{let pe=!1;Se>Number.EPSILON?E>Number.EPSILON&&(pe=!0):Se<-Number.EPSILON?E<-Number.EPSILON&&(pe=!0):Math.sign(L)===Math.sign(G)&&(pe=!0),pe?(re=-L,q=Se,$e=Math.sqrt(ge)):(re=Se,q=L,$e=Math.sqrt(ge/2))}return new Ne(re/$e,q/$e)}let ie=[];for(let P=0,Z=V.length,J=Z-1,re=P+1;P<Z;P++,J++,re++)J===Z&&(J=0),re===Z&&(re=0),ie[P]=z(V[P],V[J],V[re]);let ue=[],Te,Ke=ie.concat();for(let P=0,Z=F;P<Z;P++){let J=R[P];Te=[];for(let re=0,q=J.length,$e=q-1,Se=re+1;re<q;re++,$e++,Se++)$e===q&&($e=0),Se===q&&(Se=0),Te[re]=z(J[re],J[$e],J[Se]);ue.push(Te),Ke=Ke.concat(Te)}let Be;if(m===0)Be=Bs.triangulateShape(V,R);else{let P=[],Z=[];for(let J=0;J<m;J++){let re=J/m,q=d*Math.cos(re*Math.PI/2),$e=p*Math.sin(re*Math.PI/2)+v;for(let Se=0,L=V.length;Se<L;Se++){let E=H(V[Se],ie[Se],$e);Re(E.x,E.y,-q),re===0&&P.push(E)}for(let Se=0,L=F;Se<L;Se++){let E=R[Se];Te=ue[Se];let G=[];for(let ge=0,_e=E.length;ge<_e;ge++){let pe=H(E[ge],Te[ge],$e);Re(pe.x,pe.y,-q),re===0&&G.push(pe)}re===0&&Z.push(G)}}Be=Bs.triangulateShape(P,Z)}let te=Be.length,N=p+v;for(let P=0;P<ae;P++){let Z=u?H(M[P],Ke[P],N):M[P];y?(w.copy(T.normals[0]).multiplyScalar(Z.x),b.copy(T.binormals[0]).multiplyScalar(Z.y),A.copy(x[0]).add(w).add(b),Re(A.x,A.y,A.z)):Re(Z.x,Z.y,0)}for(let P=1;P<=c;P++)for(let Z=0;Z<ae;Z++){let J=u?H(M[Z],Ke[Z],N):M[Z];y?(w.copy(T.normals[P]).multiplyScalar(J.x),b.copy(T.binormals[P]).multiplyScalar(J.y),A.copy(x[P]).add(w).add(b),Re(A.x,A.y,A.z)):Re(J.x,J.y,f/c*P)}for(let P=m-1;P>=0;P--){let Z=P/m,J=d*Math.cos(Z*Math.PI/2),re=p*Math.sin(Z*Math.PI/2)+v;for(let q=0,$e=V.length;q<$e;q++){let Se=H(V[q],ie[q],re);Re(Se.x,Se.y,f+J)}for(let q=0,$e=R.length;q<$e;q++){let Se=R[q];Te=ue[q];for(let L=0,E=Se.length;L<E;L++){let G=H(Se[L],Te[L],re);y?Re(G.x,G.y+x[c-1].y,x[c-1].x+J):Re(G.x,G.y,f+J)}}}ye(),fe();function ye(){let P=s.length/3;if(u){let Z=0,J=ae*Z;for(let re=0;re<te;re++){let q=Be[re];de(q[2]+J,q[1]+J,q[0]+J)}Z=c+m*2,J=ae*Z;for(let re=0;re<te;re++){let q=Be[re];de(q[0]+J,q[1]+J,q[2]+J)}}else{for(let Z=0;Z<te;Z++){let J=Be[Z];de(J[2],J[1],J[0])}for(let Z=0;Z<te;Z++){let J=Be[Z];de(J[0]+ae*c,J[1]+ae*c,J[2]+ae*c)}}i.addGroup(P,s.length/3-P,0)}function fe(){let P=s.length/3,Z=0;Le(V,Z),Z+=V.length;for(let J=0,re=R.length;J<re;J++){let q=R[J];Le(q,Z),Z+=q.length}i.addGroup(P,s.length/3-P,1)}function Le(P,Z){let J=P.length;for(;--J>=0;){let re=J,q=J-1;q<0&&(q=P.length-1);for(let $e=0,Se=c+m*2;$e<Se;$e++){let L=ae*$e,E=ae*($e+1),G=Z+re+L,ge=Z+q+L,_e=Z+q+E,pe=Z+re+E;Ce(G,ge,_e,pe)}}}function Re(P,Z,J){l.push(P),l.push(Z),l.push(J)}function de(P,Z,J){ce(P),ce(Z),ce(J);let re=s.length/3,q=_.generateTopUV(i,s,re-3,re-2,re-1);Ae(q[0]),Ae(q[1]),Ae(q[2])}function Ce(P,Z,J,re){ce(P),ce(Z),ce(re),ce(Z),ce(J),ce(re);let q=s.length/3,$e=_.generateSideWallUV(i,s,q-6,q-3,q-2,q-1);Ae($e[0]),Ae($e[1]),Ae($e[3]),Ae($e[1]),Ae($e[2]),Ae($e[3])}function ce(P){s.push(l[P*3+0]),s.push(l[P*3+1]),s.push(l[P*3+2])}function Ae(P){r.push(P.x),r.push(P.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return G_(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];i.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Xh[s.type]().fromJSON(s)),new n(i,e.options)}},H_={generateTopUV:function(n,e,t,i,s){let r=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],h=e[s*3],c=e[s*3+1];return[new Ne(r,o),new Ne(a,l),new Ne(h,c)]},generateSideWallUV:function(n,e,t,i,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],h=e[i*3],c=e[i*3+1],f=e[i*3+2],u=e[s*3],d=e[s*3+1],p=e[s*3+2],v=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(a-c)<Math.abs(o-h)?[new Ne(o,1-l),new Ne(h,1-f),new Ne(u,1-p),new Ne(v,1-g)]:[new Ne(a,1-l),new Ne(c,1-f),new Ne(d,1-p),new Ne(m,1-g)]}};function G_(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Gs=class n extends Vh{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},jt=class n extends Zt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),h=a+1,c=l+1,f=e/a,u=t/l,d=[],p=[],v=[],m=[];for(let g=0;g<c;g++){let _=g*u-o;for(let x=0;x<h;x++){let y=x*f-r;p.push(y,-_,0),v.push(0,0,1),m.push(x/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<a;_++){let x=_+h*g,y=_+h*(g+1),T=_+1+h*(g+1),b=_+1+h*g;d.push(x,y,b),d.push(y,T,b)}this.setIndex(d),this.setAttribute("position",new Rt(p,3)),this.setAttribute("normal",new Rt(v,3)),this.setAttribute("uv",new Rt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Zl=class n extends Zt{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],h=[],c=[],f=e,u=(t-e)/s,d=new O,p=new Ne;for(let v=0;v<=s;v++){for(let m=0;m<=i;m++){let g=r+m/i*o;d.x=f*Math.cos(g),d.y=f*Math.sin(g),l.push(d.x,d.y,d.z),h.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,c.push(p.x,p.y)}f+=u}for(let v=0;v<s;v++){let m=v*(i+1);for(let g=0;g<i;g++){let _=g+m,x=_,y=_+i+1,T=_+i+2,b=_+1;a.push(x,y,b),a.push(y,T,b)}}this.setIndex(a),this.setAttribute("position",new Rt(l,3)),this.setAttribute("normal",new Rt(h,3)),this.setAttribute("uv",new Rt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},jl=class n extends Zt{constructor(e=new Xi([new Ne(0,.5),new Ne(-.5,-.5),new Ne(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)h(e);else for(let c=0;c<e.length;c++)h(e[c]),this.addGroup(a,l,c),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new Rt(s,3)),this.setAttribute("normal",new Rt(r,3)),this.setAttribute("uv",new Rt(o,2));function h(c){let f=s.length/3,u=c.extractPoints(t),d=u.shape,p=u.holes;Bs.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,g=p.length;m<g;m++){let _=p[m];Bs.isClockWise(_)===!0&&(p[m]=_.reverse())}let v=Bs.triangulateShape(d,p);for(let m=0,g=p.length;m<g;m++){let _=p[m];d=d.concat(_)}for(let m=0,g=d.length;m<g;m++){let _=d[m];s.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let m=0,g=v.length;m<g;m++){let _=v[m],x=_[0]+f,y=_[1]+f,T=_[2]+f;i.push(x,y,T),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return W_(t,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];i.push(o)}return new n(i,e.curveSegments)}};function W_(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}var Dr=class n extends Zt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],h=[],c=new O,f=new O,u=new O;for(let d=0;d<=i;d++)for(let p=0;p<=s;p++){let v=p/s*r,m=d/i*Math.PI*2;f.x=(e+t*Math.cos(m))*Math.cos(v),f.y=(e+t*Math.cos(m))*Math.sin(v),f.z=t*Math.sin(m),a.push(f.x,f.y,f.z),c.x=e*Math.cos(v),c.y=e*Math.sin(v),u.subVectors(f,c).normalize(),l.push(u.x,u.y,u.z),h.push(p/s),h.push(d/i)}for(let d=1;d<=i;d++)for(let p=1;p<=s;p++){let v=(s+1)*d+p-1,m=(s+1)*(d-1)+p-1,g=(s+1)*(d-1)+p,_=(s+1)*d+p;o.push(v,m,_),o.push(m,g,_)}this.setIndex(o),this.setAttribute("position",new Rt(a,3)),this.setAttribute("normal",new Rt(l,3)),this.setAttribute("uv",new Rt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Jl=class n extends Zt{constructor(e=new Wl(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new O,l=new O,h=new Ne,c=new O,f=[],u=[],d=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new Rt(f,3)),this.setAttribute("normal",new Rt(u,3)),this.setAttribute("uv",new Rt(d,2));function v(){for(let x=0;x<t;x++)m(x);m(r===!1?t:0),_(),g()}function m(x){c=e.getPointAt(x/t,c);let y=o.normals[x],T=o.binormals[x];for(let b=0;b<=s;b++){let w=b/s*Math.PI*2,A=Math.sin(w),S=-Math.cos(w);l.x=S*y.x+A*T.x,l.y=S*y.y+A*T.y,l.z=S*y.z+A*T.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=c.x+i*l.x,a.y=c.y+i*l.y,a.z=c.z+i*l.z,f.push(a.x,a.y,a.z)}}function g(){for(let x=1;x<=t;x++)for(let y=1;y<=s;y++){let T=(s+1)*(x-1)+(y-1),b=(s+1)*x+(y-1),w=(s+1)*x+y,A=(s+1)*(x-1)+y;p.push(T,b,A),p.push(b,w,A)}}function _(){for(let x=0;x<=t;x++)for(let y=0;y<=s;y++)h.x=x/t,h.y=y/s,d.push(h.x,h.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Xh[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Ql=class extends Ut{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},bi=class extends Vs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hp,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ws=class extends bi{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ne(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ht(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ft(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ft(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ft(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Yh=class extends Vs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=l1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},$h=class extends Vs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Eh(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function X_(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var _o=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Kh=class extends _o{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:mp,endingEnd:mp}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case gp:r=e,a=2*t-i;break;case vp:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case gp:o=e,l=2*i-t;break;case vp:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let h=(i-t)*.5,c=this.valueSize;this._weightPrev=h/(t-a),this._weightNext=h/(l-i),this._offsetPrev=r*c,this._offsetNext=o*c}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,h=l-a,c=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(i-t)/(s-t),v=p*p,m=v*p,g=-u*m+2*u*v-u*p,_=(1+u)*m+(-1.5-2*u)*v+(-.5+u)*p+1,x=(-1-d)*m+(1.5+d)*v+.5*p,y=d*m-d*v;for(let T=0;T!==a;++T)r[T]=g*o[c+T]+_*o[h+T]+x*o[l+T]+y*o[f+T];return r}},Zh=class extends _o{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,h=l-a,c=(i-t)/(s-t),f=1-c;for(let u=0;u!==a;++u)r[u]=o[h+u]*f+o[l+u]*c;return r}},jh=class extends _o{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},qi=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Eh(t,this.TimeBufferType),this.values=Eh(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Eh(e.times,Array),values:Eh(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new jh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Zh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Kh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Cl:t=this.InterpolantFactoryMethodDiscrete;break;case Lh:t=this.InterpolantFactoryMethodLinear;break;case Ch:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Cl;case this.InterpolantFactoryMethodLinear:return Lh;case this.InterpolantFactoryMethodSmooth:return Ch}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&X_(s))for(let a=0,l=s.length;a!==l;++a){let h=s[a];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ch,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,h=e[a],c=e[a+1];if(h!==c&&(a!==1||h!==e[0]))if(s)l=!0;else{let f=a*i,u=f-i,d=f+i;for(let p=0;p!==i;++p){let v=t[f+p];if(v!==t[u+p]||v!==t[d+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*i,u=o*i;for(let d=0;d!==i;++d)t[u+d]=t[f+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,h=0;h!==i;++h)t[l+h]=t[a+h];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};qi.prototype.ValueTypeName="";qi.prototype.TimeBufferType=Float32Array;qi.prototype.ValueBufferType=Float32Array;qi.prototype.DefaultInterpolation=Lh;var kr=class extends qi{constructor(e,t,i){super(e,t,i)}};kr.prototype.ValueTypeName="bool";kr.prototype.ValueBufferType=Array;kr.prototype.DefaultInterpolation=Cl;kr.prototype.InterpolantFactoryMethodLinear=void 0;kr.prototype.InterpolantFactoryMethodSmooth=void 0;var Jh=class extends qi{constructor(e,t,i,s){super(e,t,i,s)}};Jh.prototype.ValueTypeName="color";var Qh=class extends qi{constructor(e,t,i,s){super(e,t,i,s)}};Qh.prototype.ValueTypeName="number";var ef=class extends _o{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),h=e*a;for(let c=h+a;h!==c;h+=4)lr.slerpFlat(r,0,o,h-a,o,h,l);return r}},ec=class extends qi{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new ef(this.times,this.values,this.getValueSize(),e)}};ec.prototype.ValueTypeName="quaternion";ec.prototype.InterpolantFactoryMethodSmooth=void 0;var Fr=class extends qi{constructor(e,t,i){super(e,t,i)}};Fr.prototype.ValueTypeName="string";Fr.prototype.ValueBufferType=Array;Fr.prototype.DefaultInterpolation=Cl;Fr.prototype.InterpolantFactoryMethodLinear=void 0;Fr.prototype.InterpolantFactoryMethodSmooth=void 0;var tf=class extends qi{constructor(e,t,i,s){super(e,t,i,s)}};tf.prototype.ValueTypeName="vector";var wp={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},nf=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(c){a++,r===!1&&s.onStart!==void 0&&s.onStart(c,o,a),r=!0},this.itemEnd=function(c){o++,s.onProgress!==void 0&&s.onProgress(c,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,f){return h.push(c,f),this},this.removeHandler=function(c){let f=h.indexOf(c);return f!==-1&&h.splice(f,2),this},this.getHandler=function(c){for(let f=0,u=h.length;f<u;f+=2){let d=h[f],p=h[f+1];if(d.global&&(d.lastIndex=0),d.test(c))return p}return null}}},E1=new nf,tc=class{constructor(e){this.manager=e!==void 0?e:E1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};tc.DEFAULT_MATERIAL_NAME="__DEFAULT";var nc=class extends tc{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=wp.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=ya("img");function l(){c(),wp.add(e,this),t&&t(this),r.manager.itemEnd(e)}function h(f){c(),s&&s(f),r.manager.itemError(e),r.manager.itemEnd(e)}function c(){a.removeEventListener("load",l,!1),a.removeEventListener("error",h,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",h,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}};var Ca=class extends Rn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ft(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ic=class extends Ca{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Rn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ft(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},dp=new ln,Ug=new O,Ng=new O,sf=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ne(512,512),this.mapType=As,this.map=null,this.mapPass=null,this.matrix=new ln,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wa,this._frameExtents=new Ne(1,1),this._viewportCount=1,this._viewports=[new an(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Ug.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ug),Ng.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ng),t.updateMatrixWorld(),dp.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(dp),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(dp)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Bg=new ln,bl=new O,pp=new O,Tp=class extends sf{constructor(){super(new si(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ne(4,2),this._viewportCount=6,this._viewports=[new an(2,1,1,1),new an(0,1,1,1),new an(3,1,1,1),new an(1,1,1,1),new an(3,0,1,1),new an(1,0,1,1)],this._cubeDirections=[new O(1,0,0),new O(-1,0,0),new O(0,0,1),new O(0,0,-1),new O(0,1,0),new O(0,-1,0)],this._cubeUps=[new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,0,1),new O(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),bl.setFromMatrixPosition(e.matrixWorld),i.position.copy(bl),pp.copy(i.position),pp.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(pp),i.updateMatrixWorld(),s.makeTranslation(-bl.x,-bl.y,-bl.z),Bg.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Bg)}},Ra=class extends Ca{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Tp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Mo=class extends kl{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ap=class extends sf{constructor(){super(new Mo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},bo=class extends Ca{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Rn.DEFAULT_UP),this.updateMatrix(),this.target=new Rn,this.shadow=new Ap}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var rf=class extends si{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},sc=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Og(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Og();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function Og(){return performance.now()}var Kp="\\[\\]\\.:\\/",q_=new RegExp("["+Kp+"]","g"),Zp="[^"+Kp+"]",Y_="[^"+Kp.replace("\\.","")+"]",$_=/((?:WC+[\/:])*)/.source.replace("WC",Zp),K_=/(WCOD+)?/.source.replace("WCOD",Y_),Z_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Zp),j_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Zp),J_=new RegExp("^"+$_+K_+Z_+j_+"$"),Q_=["material","materials","bones","map"],Ep=class{constructor(e,t,i){let s=i||wn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},wn=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(q_,"")}static parseTrackName(e){let t=J_.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Q_.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let h=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===h){h=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(h!==void 0){if(e[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let o=e[s];if(o===void 0){let h=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};wn.Composite=Ep;wn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};wn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};wn.prototype.GetterByBindingType=[wn.prototype._getValue_direct,wn.prototype._getValue_array,wn.prototype._getValue_arrayElement,wn.prototype._getValue_toArray];wn.prototype.SetterByBindingTypeAndVersioning=[[wn.prototype._setValue_direct,wn.prototype._setValue_direct_setNeedsUpdate,wn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wn.prototype._setValue_array,wn.prototype._setValue_array_setNeedsUpdate,wn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wn.prototype._setValue_arrayElement,wn.prototype._setValue_arrayElement_setNeedsUpdate,wn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wn.prototype._setValue_fromArray,wn.prototype._setValue_fromArray_setNeedsUpdate,wn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var nA=new Float32Array(1);var zg=new ln,rc=class{constructor(e,t,i=0,s=1/0){this.ray=new mo(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Ma,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return zg.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(zg),this}intersectObject(e,t=!0,i=[]){return Cp(e,this,i,t),i.sort(Vg),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Cp(e[s],this,i,t);return i.sort(Vg),i}};function Vg(n,e){return n.distance-e.distance}function Cp(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Cp(r[o],e,t,!0)}}function jp(n,e,t,i){let s=eM(i);switch(t){case Bp:return n*e;case Rf:return n*e/s.components*s.byteLength;case Pf:return n*e/s.components*s.byteLength;case zp:return n*e*2/s.components*s.byteLength;case If:return n*e*2/s.components*s.byteLength;case Op:return n*e*3/s.components*s.byteLength;case Di:return n*e*4/s.components*s.byteLength;case Lf:return n*e*4/s.components*s.byteLength;case lc:case cc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case hc:case fc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case kf:case Uf:return Math.max(n,16)*Math.max(e,8)/4;case Df:case Ff:return Math.max(n,8)*Math.max(e,8)/2;case Nf:case Bf:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Of:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case zf:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Vf:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Hf:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Gf:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Wf:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Xf:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case qf:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Yf:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case $f:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Kf:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Zf:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case jf:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Jf:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Qf:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case uc:case eu:case tu:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Vp:case nu:return Math.ceil(n/4)*Math.ceil(e/4)*8;case iu:case su:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function eM(n){switch(n){case As:case Fp:return{byteLength:1,components:1};case Ia:case Up:case Li:return{byteLength:2,components:1};case Ef:case Cf:return{byteLength:2,components:4};case Ur:case Af:case Es:return{byteLength:4,components:1};case Np:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"176"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="176");function j1(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function nM(n){let e=new WeakMap;function t(a,l){let h=a.array,c=a.usage,f=h.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,h,c),a.onUploadCallback();let d;if(h instanceof Float32Array)d=n.FLOAT;else if(h instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)d=n.SHORT;else if(h instanceof Uint32Array)d=n.UNSIGNED_INT;else if(h instanceof Int32Array)d=n.INT;else if(h instanceof Int8Array)d=n.BYTE;else if(h instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:d,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,h){let c=l.array,f=l.updateRanges;if(n.bindBuffer(h,a),f.length===0)n.bufferSubData(h,0,c);else{f.sort((d,p)=>d.start-p.start);let u=0;for(let d=1;d<f.length;d++){let p=f[u],v=f[d];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++u,f[u]=v)}f.length=u+1;for(let d=0,p=f.length;d<p;d++){let v=f[d];n.bufferSubData(h,v.start*c.BYTES_PER_ELEMENT,c,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let c=e.get(a);(!c||c.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let h=e.get(a);if(h===void 0)e.set(a,t(a,l));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,a,l),h.version=a.version}}return{get:s,remove:r,update:o}}var iM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sM=`#ifdef USE_ALPHAHASH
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
#endif`,rM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,oM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,aM=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,lM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cM=`#ifdef USE_AOMAP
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
#endif`,hM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,fM=`#ifdef USE_BATCHING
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
#endif`,uM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,dM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,pM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,mM=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,gM=`#ifdef USE_IRIDESCENCE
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
#endif`,vM=`#ifdef USE_BUMPMAP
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
#endif`,xM=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,yM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_M=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,MM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,bM=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,SM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,wM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,TM=`#if defined( USE_COLOR_ALPHA )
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
#endif`,AM=`#define PI 3.141592653589793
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
} // validated`,EM=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,CM=`vec3 transformedNormal = objectNormal;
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
#endif`,RM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,PM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,IM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,LM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,DM="gl_FragColor = linearToOutputTexel( gl_FragColor );",kM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,FM=`#ifdef USE_ENVMAP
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
#endif`,UM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,NM=`#ifdef USE_ENVMAP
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
#endif`,BM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,OM=`#ifdef USE_ENVMAP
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
#endif`,zM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,VM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,HM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,GM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,WM=`#ifdef USE_GRADIENTMAP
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
}`,XM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,YM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$M=`uniform bool receiveShadow;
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
#endif`,KM=`#ifdef USE_ENVMAP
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
#endif`,ZM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,JM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,QM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,eb=`PhysicalMaterial material;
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
#endif`,tb=`struct PhysicalMaterial {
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
}`,nb=`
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
#endif`,ib=`#if defined( RE_IndirectDiffuse )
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
#endif`,sb=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,rb=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ob=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ab=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lb=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,fb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ub=`#if defined( USE_POINTS_UV )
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
#endif`,db=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,pb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,mb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gb=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,vb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xb=`#ifdef USE_MORPHTARGETS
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
#endif`,yb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_b=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Mb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,bb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Tb=`#ifdef USE_NORMALMAP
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
#endif`,Ab=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Eb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Cb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Rb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Pb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ib=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Lb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Db=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,kb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Fb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ub=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Nb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Bb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ob=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Vb=`float getShadowMask() {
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
}`,Hb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Gb=`#ifdef USE_SKINNING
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
#endif`,Wb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Xb=`#ifdef USE_SKINNING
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
#endif`,qb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Yb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$b=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Kb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Zb=`#ifdef USE_TRANSMISSION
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
#endif`,jb=`#ifdef USE_TRANSMISSION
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
#endif`,Jb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,eS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,nS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,iS=`uniform sampler2D t2D;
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
}`,sS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rS=`#ifdef ENVMAP_TYPE_CUBE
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
}`,oS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,aS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lS=`#include <common>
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
}`,cS=`#if DEPTH_PACKING == 3200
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
}`,hS=`#define DISTANCE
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
}`,fS=`#define DISTANCE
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
}`,uS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,dS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pS=`uniform float scale;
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
}`,mS=`uniform vec3 diffuse;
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
}`,gS=`#include <common>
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
}`,vS=`uniform vec3 diffuse;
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
}`,xS=`#define LAMBERT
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
}`,yS=`#define LAMBERT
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
}`,_S=`#define MATCAP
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
}`,MS=`#define MATCAP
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
}`,bS=`#define NORMAL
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
}`,SS=`#define NORMAL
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
}`,wS=`#define PHONG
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
}`,TS=`#define PHONG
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
}`,AS=`#define STANDARD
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
}`,ES=`#define STANDARD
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
}`,CS=`#define TOON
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
}`,RS=`#define TOON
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
}`,PS=`uniform float size;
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
}`,IS=`uniform vec3 diffuse;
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
}`,LS=`#include <common>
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
}`,DS=`uniform vec3 color;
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
}`,kS=`uniform float rotation;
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
}`,FS=`uniform vec3 diffuse;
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
}`,zt={alphahash_fragment:iM,alphahash_pars_fragment:sM,alphamap_fragment:rM,alphamap_pars_fragment:oM,alphatest_fragment:aM,alphatest_pars_fragment:lM,aomap_fragment:cM,aomap_pars_fragment:hM,batching_pars_vertex:fM,batching_vertex:uM,begin_vertex:dM,beginnormal_vertex:pM,bsdfs:mM,iridescence_fragment:gM,bumpmap_pars_fragment:vM,clipping_planes_fragment:xM,clipping_planes_pars_fragment:yM,clipping_planes_pars_vertex:_M,clipping_planes_vertex:MM,color_fragment:bM,color_pars_fragment:SM,color_pars_vertex:wM,color_vertex:TM,common:AM,cube_uv_reflection_fragment:EM,defaultnormal_vertex:CM,displacementmap_pars_vertex:RM,displacementmap_vertex:PM,emissivemap_fragment:IM,emissivemap_pars_fragment:LM,colorspace_fragment:DM,colorspace_pars_fragment:kM,envmap_fragment:FM,envmap_common_pars_fragment:UM,envmap_pars_fragment:NM,envmap_pars_vertex:BM,envmap_physical_pars_fragment:KM,envmap_vertex:OM,fog_vertex:zM,fog_pars_vertex:VM,fog_fragment:HM,fog_pars_fragment:GM,gradientmap_pars_fragment:WM,lightmap_pars_fragment:XM,lights_lambert_fragment:qM,lights_lambert_pars_fragment:YM,lights_pars_begin:$M,lights_toon_fragment:ZM,lights_toon_pars_fragment:jM,lights_phong_fragment:JM,lights_phong_pars_fragment:QM,lights_physical_fragment:eb,lights_physical_pars_fragment:tb,lights_fragment_begin:nb,lights_fragment_maps:ib,lights_fragment_end:sb,logdepthbuf_fragment:rb,logdepthbuf_pars_fragment:ob,logdepthbuf_pars_vertex:ab,logdepthbuf_vertex:lb,map_fragment:cb,map_pars_fragment:hb,map_particle_fragment:fb,map_particle_pars_fragment:ub,metalnessmap_fragment:db,metalnessmap_pars_fragment:pb,morphinstance_vertex:mb,morphcolor_vertex:gb,morphnormal_vertex:vb,morphtarget_pars_vertex:xb,morphtarget_vertex:yb,normal_fragment_begin:_b,normal_fragment_maps:Mb,normal_pars_fragment:bb,normal_pars_vertex:Sb,normal_vertex:wb,normalmap_pars_fragment:Tb,clearcoat_normal_fragment_begin:Ab,clearcoat_normal_fragment_maps:Eb,clearcoat_pars_fragment:Cb,iridescence_pars_fragment:Rb,opaque_fragment:Pb,packing:Ib,premultiplied_alpha_fragment:Lb,project_vertex:Db,dithering_fragment:kb,dithering_pars_fragment:Fb,roughnessmap_fragment:Ub,roughnessmap_pars_fragment:Nb,shadowmap_pars_fragment:Bb,shadowmap_pars_vertex:Ob,shadowmap_vertex:zb,shadowmask_pars_fragment:Vb,skinbase_vertex:Hb,skinning_pars_vertex:Gb,skinning_vertex:Wb,skinnormal_vertex:Xb,specularmap_fragment:qb,specularmap_pars_fragment:Yb,tonemapping_fragment:$b,tonemapping_pars_fragment:Kb,transmission_fragment:Zb,transmission_pars_fragment:jb,uv_pars_fragment:Jb,uv_pars_vertex:Qb,uv_vertex:eS,worldpos_vertex:tS,background_vert:nS,background_frag:iS,backgroundCube_vert:sS,backgroundCube_frag:rS,cube_vert:oS,cube_frag:aS,depth_vert:lS,depth_frag:cS,distanceRGBA_vert:hS,distanceRGBA_frag:fS,equirect_vert:uS,equirect_frag:dS,linedashed_vert:pS,linedashed_frag:mS,meshbasic_vert:gS,meshbasic_frag:vS,meshlambert_vert:xS,meshlambert_frag:yS,meshmatcap_vert:_S,meshmatcap_frag:MS,meshnormal_vert:bS,meshnormal_frag:SS,meshphong_vert:wS,meshphong_frag:TS,meshphysical_vert:AS,meshphysical_frag:ES,meshtoon_vert:CS,meshtoon_frag:RS,points_vert:PS,points_frag:IS,shadow_vert:LS,shadow_frag:DS,sprite_vert:kS,sprite_frag:FS},ct={common:{diffuse:{value:new ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Nt},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Nt}},envmap:{envMap:{value:null},envMapRotation:{value:new Nt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Nt},normalScale:{value:new Ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0},uvTransform:{value:new Nt}},sprite:{diffuse:{value:new ft(16777215)},opacity:{value:1},center:{value:new Ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Nt},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0}}},qs={basic:{uniforms:di([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.fog]),vertexShader:zt.meshbasic_vert,fragmentShader:zt.meshbasic_frag},lambert:{uniforms:di([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new ft(0)}}]),vertexShader:zt.meshlambert_vert,fragmentShader:zt.meshlambert_frag},phong:{uniforms:di([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new ft(0)},specular:{value:new ft(1118481)},shininess:{value:30}}]),vertexShader:zt.meshphong_vert,fragmentShader:zt.meshphong_frag},standard:{uniforms:di([ct.common,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.roughnessmap,ct.metalnessmap,ct.fog,ct.lights,{emissive:{value:new ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag},toon:{uniforms:di([ct.common,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.gradientmap,ct.fog,ct.lights,{emissive:{value:new ft(0)}}]),vertexShader:zt.meshtoon_vert,fragmentShader:zt.meshtoon_frag},matcap:{uniforms:di([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,{matcap:{value:null}}]),vertexShader:zt.meshmatcap_vert,fragmentShader:zt.meshmatcap_frag},points:{uniforms:di([ct.points,ct.fog]),vertexShader:zt.points_vert,fragmentShader:zt.points_frag},dashed:{uniforms:di([ct.common,ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:zt.linedashed_vert,fragmentShader:zt.linedashed_frag},depth:{uniforms:di([ct.common,ct.displacementmap]),vertexShader:zt.depth_vert,fragmentShader:zt.depth_frag},normal:{uniforms:di([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,{opacity:{value:1}}]),vertexShader:zt.meshnormal_vert,fragmentShader:zt.meshnormal_frag},sprite:{uniforms:di([ct.sprite,ct.fog]),vertexShader:zt.sprite_vert,fragmentShader:zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:zt.background_vert,fragmentShader:zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Nt}},vertexShader:zt.backgroundCube_vert,fragmentShader:zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:zt.cube_vert,fragmentShader:zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:zt.equirect_vert,fragmentShader:zt.equirect_frag},distanceRGBA:{uniforms:di([ct.common,ct.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:zt.distanceRGBA_vert,fragmentShader:zt.distanceRGBA_frag},shadow:{uniforms:di([ct.lights,ct.fog,{color:{value:new ft(0)},opacity:{value:1}}]),vertexShader:zt.shadow_vert,fragmentShader:zt.shadow_frag}};qs.physical={uniforms:di([qs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Nt},clearcoatNormalScale:{value:new Ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Nt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Nt},sheen:{value:0},sheenColor:{value:new ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Nt},transmissionSamplerSize:{value:new Ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Nt},attenuationDistance:{value:0},attenuationColor:{value:new ft(0)},specularColor:{value:new ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Nt},anisotropyVector:{value:new Ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Nt}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag};var ru={r:0,b:0,g:0},Eo=new Gi,US=new ln;function NS(n,e,t,i,s,r,o){let a=new ft(0),l=r===!0?0:1,h,c,f=null,u=0,d=null;function p(x){let y=x.isScene===!0?x.background:null;return y&&y.isTexture&&(y=(x.backgroundBlurriness>0?t:e).get(y)),y}function v(x){let y=!1,T=p(x);T===null?g(a,l):T&&T.isColor&&(g(T,1),y=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?i.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(x,y){let T=p(y);T&&(T.isCubeTexture||T.mapping===oc)?(c===void 0&&(c=new sn(new ts(1,1,1),new Ut({name:"BackgroundCubeMaterial",uniforms:Ao(qs.backgroundCube.uniforms),vertexShader:qs.backgroundCube.vertexShader,fragmentShader:qs.backgroundCube.fragmentShader,side:Si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,w,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c)),Eo.copy(y.backgroundRotation),Eo.x*=-1,Eo.y*=-1,Eo.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Eo.y*=-1,Eo.z*=-1),c.material.uniforms.envMap.value=T,c.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(US.makeRotationFromEuler(Eo)),c.material.toneMapped=Kt.getTransfer(T.colorSpace)!==hn,(f!==T||u!==T.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,f=T,u=T.version,d=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):T&&T.isTexture&&(h===void 0&&(h=new sn(new jt(2,2),new Ut({name:"BackgroundMaterial",uniforms:Ao(qs.background.uniforms),vertexShader:qs.background.vertexShader,fragmentShader:qs.background.fragmentShader,side:_s,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=T,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.toneMapped=Kt.getTransfer(T.colorSpace)!==hn,T.matrixAutoUpdate===!0&&T.updateMatrix(),h.material.uniforms.uvTransform.value.copy(T.matrix),(f!==T||u!==T.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,f=T,u=T.version,d=n.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null))}function g(x,y){x.getRGB(ru,Yp(n)),i.buffers.color.setClear(ru.r,ru.g,ru.b,y,o)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,y=1){a.set(x),l=y,g(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,g(a,l)},render:v,addToRenderList:m,dispose:_}}function BS(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function a(M,R,k,I,F){let V=!1,H=f(I,k,R);r!==H&&(r=H,h(r.object)),V=d(M,I,k,F),V&&p(M,I,k,F),F!==null&&e.update(F,n.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,y(M,R,k,I),F!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return n.createVertexArray()}function h(M){return n.bindVertexArray(M)}function c(M){return n.deleteVertexArray(M)}function f(M,R,k){let I=k.wireframe===!0,F=i[M.id];F===void 0&&(F={},i[M.id]=F);let V=F[R.id];V===void 0&&(V={},F[R.id]=V);let H=V[I];return H===void 0&&(H=u(l()),V[I]=H),H}function u(M){let R=[],k=[],I=[];for(let F=0;F<t;F++)R[F]=0,k[F]=0,I[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:k,attributeDivisors:I,object:M,attributes:{},index:null}}function d(M,R,k,I){let F=r.attributes,V=R.attributes,H=0,ae=k.getAttributes();for(let z in ae)if(ae[z].location>=0){let ue=F[z],Te=V[z];if(Te===void 0&&(z==="instanceMatrix"&&M.instanceMatrix&&(Te=M.instanceMatrix),z==="instanceColor"&&M.instanceColor&&(Te=M.instanceColor)),ue===void 0||ue.attribute!==Te||Te&&ue.data!==Te.data)return!0;H++}return r.attributesNum!==H||r.index!==I}function p(M,R,k,I){let F={},V=R.attributes,H=0,ae=k.getAttributes();for(let z in ae)if(ae[z].location>=0){let ue=V[z];ue===void 0&&(z==="instanceMatrix"&&M.instanceMatrix&&(ue=M.instanceMatrix),z==="instanceColor"&&M.instanceColor&&(ue=M.instanceColor));let Te={};Te.attribute=ue,ue&&ue.data&&(Te.data=ue.data),F[z]=Te,H++}r.attributes=F,r.attributesNum=H,r.index=I}function v(){let M=r.newAttributes;for(let R=0,k=M.length;R<k;R++)M[R]=0}function m(M){g(M,0)}function g(M,R){let k=r.newAttributes,I=r.enabledAttributes,F=r.attributeDivisors;k[M]=1,I[M]===0&&(n.enableVertexAttribArray(M),I[M]=1),F[M]!==R&&(n.vertexAttribDivisor(M,R),F[M]=R)}function _(){let M=r.newAttributes,R=r.enabledAttributes;for(let k=0,I=R.length;k<I;k++)R[k]!==M[k]&&(n.disableVertexAttribArray(k),R[k]=0)}function x(M,R,k,I,F,V,H){H===!0?n.vertexAttribIPointer(M,R,k,F,V):n.vertexAttribPointer(M,R,k,I,F,V)}function y(M,R,k,I){v();let F=I.attributes,V=k.getAttributes(),H=R.defaultAttributeValues;for(let ae in V){let z=V[ae];if(z.location>=0){let ie=F[ae];if(ie===void 0&&(ae==="instanceMatrix"&&M.instanceMatrix&&(ie=M.instanceMatrix),ae==="instanceColor"&&M.instanceColor&&(ie=M.instanceColor)),ie!==void 0){let ue=ie.normalized,Te=ie.itemSize,Ke=e.get(ie);if(Ke===void 0)continue;let Be=Ke.buffer,te=Ke.type,N=Ke.bytesPerElement,ye=te===n.INT||te===n.UNSIGNED_INT||ie.gpuType===Af;if(ie.isInterleavedBufferAttribute){let fe=ie.data,Le=fe.stride,Re=ie.offset;if(fe.isInstancedInterleavedBuffer){for(let de=0;de<z.locationSize;de++)g(z.location+de,fe.meshPerAttribute);M.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let de=0;de<z.locationSize;de++)m(z.location+de);n.bindBuffer(n.ARRAY_BUFFER,Be);for(let de=0;de<z.locationSize;de++)x(z.location+de,Te/z.locationSize,te,ue,Le*N,(Re+Te/z.locationSize*de)*N,ye)}else{if(ie.isInstancedBufferAttribute){for(let fe=0;fe<z.locationSize;fe++)g(z.location+fe,ie.meshPerAttribute);M.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let fe=0;fe<z.locationSize;fe++)m(z.location+fe);n.bindBuffer(n.ARRAY_BUFFER,Be);for(let fe=0;fe<z.locationSize;fe++)x(z.location+fe,Te/z.locationSize,te,ue,Te*N,Te/z.locationSize*fe*N,ye)}}else if(H!==void 0){let ue=H[ae];if(ue!==void 0)switch(ue.length){case 2:n.vertexAttrib2fv(z.location,ue);break;case 3:n.vertexAttrib3fv(z.location,ue);break;case 4:n.vertexAttrib4fv(z.location,ue);break;default:n.vertexAttrib1fv(z.location,ue)}}}}_()}function T(){A();for(let M in i){let R=i[M];for(let k in R){let I=R[k];for(let F in I)c(I[F].object),delete I[F];delete R[k]}delete i[M]}}function b(M){if(i[M.id]===void 0)return;let R=i[M.id];for(let k in R){let I=R[k];for(let F in I)c(I[F].object),delete I[F];delete R[k]}delete i[M.id]}function w(M){for(let R in i){let k=i[R];if(k[M.id]===void 0)continue;let I=k[M.id];for(let F in I)c(I[F].object),delete I[F];delete k[M.id]}}function A(){S(),o=!0,r!==s&&(r=s,h(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:S,dispose:T,releaseStatesOfGeometry:b,releaseStatesOfProgram:w,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function OS(n,e,t){let i;function s(h){i=h}function r(h,c){n.drawArrays(i,h,c),t.update(c,i,1)}function o(h,c,f){f!==0&&(n.drawArraysInstanced(i,h,c,f),t.update(c,i,f))}function a(h,c,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,h,0,c,0,f);let d=0;for(let p=0;p<f;p++)d+=c[p];t.update(d,i,1)}function l(h,c,f,u){if(f===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<h.length;p++)o(h[p],c[p],u[p]);else{d.multiDrawArraysInstancedWEBGL(i,h,0,c,0,u,0,f);let p=0;for(let v=0;v<f;v++)p+=c[v]*u[v];t.update(p,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function zS(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let w=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(w){return!(w!==Di&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let A=w===Li&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==As&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Es&&!A)}function l(w){if(w==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp",c=l(h);c!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let f=t.logarithmicDepthBuffer===!0,u=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),x=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=p>0,b=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:f,reverseDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:x,maxFragmentUniforms:y,vertexTextures:T,maxSamples:b}}function VS(n){let e=this,t=null,i=0,s=!1,r=!1,o=new Us,a=new Nt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||i!==0||s;return s=u,i=f.length,d},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=c(f,u,0)},this.setState=function(f,u,d){let p=f.clippingPlanes,v=f.clipIntersection,m=f.clipShadows,g=n.get(f);if(!s||p===null||p.length===0||r&&!m)r?c(null):h();else{let _=r?0:i,x=_*4,y=g.clippingState||null;l.value=y,y=c(p,u,x,d);for(let T=0;T!==x;++T)y[T]=t[T];g.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function h(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function c(f,u,d,p){let v=f!==null?f.length:0,m=null;if(v!==0){if(m=l.value,p!==!0||m===null){let g=d+v*4,_=u.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let x=0,y=d;x!==v;++x,y+=4)o.copy(f[x]).applyMatrix4(_,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function HS(n){let e=new WeakMap;function t(o,a){return a===Sf?o.mapping=So:a===wf&&(o.mapping=wo),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Sf||a===wf)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let h=new Nh(l.height);return h.fromEquirectangularTexture(n,o),e.set(o,h),o.addEventListener("dispose",s),t(h.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Ua=4,C1=[.125,.215,.35,.446,.526,.582],Po=20,Jp=new Mo,R1=new ft,Qp=null,em=0,tm=0,nm=!1,Ro=(1+Math.sqrt(5))/2,Fa=1/Ro,P1=[new O(-Ro,Fa,0),new O(Ro,Fa,0),new O(-Fa,0,Ro),new O(Fa,0,Ro),new O(0,Ro,-Fa),new O(0,Ro,Fa),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],GS=new O,Ba=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=GS}=r;Qp=this._renderer.getRenderTarget(),em=this._renderer.getActiveCubeFace(),tm=this._renderer.getActiveMipmapLevel(),nm=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=D1(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=L1(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Qp,em,tm),this._renderer.xr.enabled=nm,e.scissorTest=!1,ou(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===So||e.mapping===wo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Qp=this._renderer.getRenderTarget(),em=this._renderer.getActiveCubeFace(),tm=this._renderer.getActiveMipmapLevel(),nm=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Qn,minFilter:Qn,generateMipmaps:!1,type:Li,format:Di,colorSpace:or,depthBuffer:!1},s=I1(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=I1(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=WS(r)),this._blurMaterial=XS(r,e,t)}return s}_compileMaterial(e){let t=new sn(this._lodPlanes[0],e);this._renderer.compile(t,Jp)}_sceneToCubeUV(e,t,i,s,r){let l=new si(90,1,t,i),h=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,d=f.toneMapping;f.getClearColor(R1),f.toneMapping=Ts,f.autoClear=!1;let p=new nn({name:"PMREM.Background",side:Si,depthWrite:!1,depthTest:!1}),v=new sn(new ts,p),m=!1,g=e.background;g?g.isColor&&(p.color.copy(g),e.background=null,m=!0):(p.color.copy(R1),m=!0);for(let _=0;_<6;_++){let x=_%3;x===0?(l.up.set(0,h[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+c[_],r.y,r.z)):x===1?(l.up.set(0,0,h[_]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+c[_],r.z)):(l.up.set(0,h[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+c[_]));let y=this._cubeSize;ou(s,x*y,_>2?y:0,y,y),f.setRenderTarget(s),m&&f.render(v,l),f.render(e,l)}v.geometry.dispose(),v.material.dispose(),f.toneMapping=d,f.autoClear=u,e.background=g}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===So||e.mapping===wo;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=D1()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=L1());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new sn(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;ou(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,Jp)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=P1[(s-r-1)%P1.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let l=this._renderer,h=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,f=new sn(this._lodPlanes[s],h),u=h.uniforms,d=this._sizeLods[i]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Po-1),v=r/p,m=isFinite(r)?1+Math.floor(c*v):Po;m>Po&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Po}`);let g=[],_=0;for(let w=0;w<Po;++w){let A=w/v,S=Math.exp(-A*A/2);g.push(S),w===0?_+=S:w<m&&(_+=2*S)}for(let w=0;w<g.length;w++)g[w]=g[w]/_;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=g,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:x}=this;u.dTheta.value=p,u.mipInt.value=x-i;let y=this._sizeLods[s],T=3*y*(s>x-Ua?s-x+Ua:0),b=4*(this._cubeSize-y);ou(t,T,b,3*y,2*y),l.setRenderTarget(t),l.render(f,Jp)}};function WS(n){let e=[],t=[],i=[],s=n,r=n-Ua+1+C1.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>n-Ua?l=C1[o-n+Ua-1]:o===0&&(l=0),i.push(l);let h=1/(a-2),c=-h,f=1+h,u=[c,c,f,c,f,f,c,c,f,f,c,f],d=6,p=6,v=3,m=2,g=1,_=new Float32Array(v*p*d),x=new Float32Array(m*p*d),y=new Float32Array(g*p*d);for(let b=0;b<d;b++){let w=b%3*2/3-1,A=b>2?0:-1,S=[w,A,0,w+2/3,A,0,w+2/3,A+1,0,w,A,0,w+2/3,A+1,0,w,A+1,0];_.set(S,v*p*b),x.set(u,m*p*b);let M=[b,b,b,b,b,b];y.set(M,g*p*b)}let T=new Zt;T.setAttribute("position",new Jn(_,v)),T.setAttribute("uv",new Jn(x,m)),T.setAttribute("faceIndex",new Jn(y,g)),e.push(T),s>Ua&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function I1(n,e,t){let i=new Hn(n,e,t);return i.texture.mapping=oc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ou(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function XS(n,e,t){let i=new Float32Array(Po),s=new O(0,1,0);return new Ut({name:"SphericalGaussianBlur",defines:{n:Po,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:um(),fragmentShader:`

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
		`,blending:ws,depthTest:!1,depthWrite:!1})}function L1(){return new Ut({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:um(),fragmentShader:`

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
		`,blending:ws,depthTest:!1,depthWrite:!1})}function D1(){return new Ut({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:um(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ws,depthTest:!1,depthWrite:!1})}function um(){return`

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
	`}function qS(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,h=l===Sf||l===wf,c=l===So||l===wo;if(h||c){let f=e.get(a),u=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return t===null&&(t=new Ba(n)),f=h?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{let d=a.image;return h&&d&&d.height>0||c&&d&&s(d)?(t===null&&(t=new Ba(n)),f=h?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let l=0,h=6;for(let c=0;c<h;c++)a[c]!==void 0&&l++;return l===h}function r(a){let l=a.target;l.removeEventListener("dispose",r);let h=e.get(l);h!==void 0&&(e.delete(l),h.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function YS(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&dc("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function $S(n,e,t,i){let s={},r=new WeakMap;function o(f){let u=f.target;u.index!==null&&e.remove(u.index);for(let p in u.attributes)e.remove(u.attributes[p]);u.removeEventListener("dispose",o),delete s[u.id];let d=r.get(u);d&&(e.remove(d),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(f,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,t.memory.geometries++),u}function l(f){let u=f.attributes;for(let d in u)e.update(u[d],n.ARRAY_BUFFER)}function h(f){let u=[],d=f.index,p=f.attributes.position,v=0;if(d!==null){let _=d.array;v=d.version;for(let x=0,y=_.length;x<y;x+=3){let T=_[x+0],b=_[x+1],w=_[x+2];u.push(T,b,b,w,w,T)}}else if(p!==void 0){let _=p.array;v=p.version;for(let x=0,y=_.length/3-1;x<y;x+=3){let T=x+0,b=x+1,w=x+2;u.push(T,b,b,w,w,T)}}else return;let m=new(qp(u)?Dl:Ll)(u,1);m.version=v;let g=r.get(f);g&&e.remove(g),r.set(f,m)}function c(f){let u=r.get(f);if(u){let d=f.index;d!==null&&u.version<d.version&&h(f)}else h(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:c}}function KS(n,e,t){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){n.drawElements(i,d,r,u*o),t.update(d,i,1)}function h(u,d,p){p!==0&&(n.drawElementsInstanced(i,d,r,u*o,p),t.update(d,i,p))}function c(u,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,p);let m=0;for(let g=0;g<p;g++)m+=d[g];t.update(m,i,1)}function f(u,d,p,v){if(p===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<u.length;g++)h(u[g]/o,d[g],v[g]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,r,u,0,v,0,p);let g=0;for(let _=0;_<p;_++)g+=d[_]*v[_];t.update(g,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=h,this.renderMultiDraw=c,this.renderMultiDrawInstances=f}function ZS(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function jS(n,e,t){let i=new WeakMap,s=new an;function r(o,a,l){let h=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=c!==void 0?c.length:0,u=i.get(a);if(u===void 0||u.count!==f){let S=function(){w.dispose(),i.delete(a),a.removeEventListener("dispose",S)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],x=0;d===!0&&(x=1),p===!0&&(x=2),v===!0&&(x=3);let y=a.attributes.position.count*x,T=1;y>e.maxTextureSize&&(T=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let b=new Float32Array(y*T*4*f),w=new Il(b,y,T,f);w.type=Es,w.needsUpdate=!0;let A=x*4;for(let M=0;M<f;M++){let R=m[M],k=g[M],I=_[M],F=y*T*4*M;for(let V=0;V<R.count;V++){let H=V*A;d===!0&&(s.fromBufferAttribute(R,V),b[F+H+0]=s.x,b[F+H+1]=s.y,b[F+H+2]=s.z,b[F+H+3]=0),p===!0&&(s.fromBufferAttribute(k,V),b[F+H+4]=s.x,b[F+H+5]=s.y,b[F+H+6]=s.z,b[F+H+7]=0),v===!0&&(s.fromBufferAttribute(I,V),b[F+H+8]=s.x,b[F+H+9]=s.y,b[F+H+10]=s.z,b[F+H+11]=I.itemSize===4?s.w:1)}}u={count:f,texture:w,size:new Ne(y,T)},i.set(a,u),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let v=0;v<h.length;v++)d+=h[v];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",h)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function JS(n,e,t,i){let s=new WeakMap;function r(l){let h=i.render.frame,c=l.geometry,f=e.get(l,c);if(s.get(f)!==h&&(e.update(f),s.set(f,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==h&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==h&&(u.update(),s.set(u,h))}return f}function o(){s=new WeakMap}function a(l){let h=l.target;h.removeEventListener("dispose",a),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:r,dispose:o}}var J1=new Mi,k1=new Ol(1,1),Q1=new Il,ev=new Fh,tv=new Fl,F1=[],U1=[],N1=new Float32Array(16),B1=new Float32Array(9),O1=new Float32Array(4);function Oa(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=F1[s];if(r===void 0&&(r=new Float32Array(s),F1[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function qn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Yn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function cu(n,e){let t=U1[e];t===void 0&&(t=new Int32Array(e),U1[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function QS(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function e3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qn(t,e))return;n.uniform2fv(this.addr,e),Yn(t,e)}}function t3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(qn(t,e))return;n.uniform3fv(this.addr,e),Yn(t,e)}}function n3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qn(t,e))return;n.uniform4fv(this.addr,e),Yn(t,e)}}function i3(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(qn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Yn(t,e)}else{if(qn(t,i))return;O1.set(i),n.uniformMatrix2fv(this.addr,!1,O1),Yn(t,i)}}function s3(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(qn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Yn(t,e)}else{if(qn(t,i))return;B1.set(i),n.uniformMatrix3fv(this.addr,!1,B1),Yn(t,i)}}function r3(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(qn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Yn(t,e)}else{if(qn(t,i))return;N1.set(i),n.uniformMatrix4fv(this.addr,!1,N1),Yn(t,i)}}function o3(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function a3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qn(t,e))return;n.uniform2iv(this.addr,e),Yn(t,e)}}function l3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qn(t,e))return;n.uniform3iv(this.addr,e),Yn(t,e)}}function c3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qn(t,e))return;n.uniform4iv(this.addr,e),Yn(t,e)}}function h3(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function f3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qn(t,e))return;n.uniform2uiv(this.addr,e),Yn(t,e)}}function u3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qn(t,e))return;n.uniform3uiv(this.addr,e),Yn(t,e)}}function d3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qn(t,e))return;n.uniform4uiv(this.addr,e),Yn(t,e)}}function p3(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(k1.compareFunction=Gp,r=k1):r=J1,t.setTexture2D(e||r,s)}function m3(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||ev,s)}function g3(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||tv,s)}function v3(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Q1,s)}function x3(n){switch(n){case 5126:return QS;case 35664:return e3;case 35665:return t3;case 35666:return n3;case 35674:return i3;case 35675:return s3;case 35676:return r3;case 5124:case 35670:return o3;case 35667:case 35671:return a3;case 35668:case 35672:return l3;case 35669:case 35673:return c3;case 5125:return h3;case 36294:return f3;case 36295:return u3;case 36296:return d3;case 35678:case 36198:case 36298:case 36306:case 35682:return p3;case 35679:case 36299:case 36307:return m3;case 35680:case 36300:case 36308:case 36293:return g3;case 36289:case 36303:case 36311:case 36292:return v3}}function y3(n,e){n.uniform1fv(this.addr,e)}function _3(n,e){let t=Oa(e,this.size,2);n.uniform2fv(this.addr,t)}function M3(n,e){let t=Oa(e,this.size,3);n.uniform3fv(this.addr,t)}function b3(n,e){let t=Oa(e,this.size,4);n.uniform4fv(this.addr,t)}function S3(n,e){let t=Oa(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function w3(n,e){let t=Oa(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function T3(n,e){let t=Oa(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function A3(n,e){n.uniform1iv(this.addr,e)}function E3(n,e){n.uniform2iv(this.addr,e)}function C3(n,e){n.uniform3iv(this.addr,e)}function R3(n,e){n.uniform4iv(this.addr,e)}function P3(n,e){n.uniform1uiv(this.addr,e)}function I3(n,e){n.uniform2uiv(this.addr,e)}function L3(n,e){n.uniform3uiv(this.addr,e)}function D3(n,e){n.uniform4uiv(this.addr,e)}function k3(n,e,t){let i=this.cache,s=e.length,r=cu(t,s);qn(i,r)||(n.uniform1iv(this.addr,r),Yn(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||J1,r[o])}function F3(n,e,t){let i=this.cache,s=e.length,r=cu(t,s);qn(i,r)||(n.uniform1iv(this.addr,r),Yn(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||ev,r[o])}function U3(n,e,t){let i=this.cache,s=e.length,r=cu(t,s);qn(i,r)||(n.uniform1iv(this.addr,r),Yn(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||tv,r[o])}function N3(n,e,t){let i=this.cache,s=e.length,r=cu(t,s);qn(i,r)||(n.uniform1iv(this.addr,r),Yn(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Q1,r[o])}function B3(n){switch(n){case 5126:return y3;case 35664:return _3;case 35665:return M3;case 35666:return b3;case 35674:return S3;case 35675:return w3;case 35676:return T3;case 5124:case 35670:return A3;case 35667:case 35671:return E3;case 35668:case 35672:return C3;case 35669:case 35673:return R3;case 5125:return P3;case 36294:return I3;case 36295:return L3;case 36296:return D3;case 35678:case 36198:case 36298:case 36306:case 35682:return k3;case 35679:case 36299:case 36307:return F3;case 35680:case 36300:case 36308:case 36293:return U3;case 36289:case 36303:case 36311:case 36292:return N3}}var sm=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=x3(t.type)}},rm=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=B3(t.type)}},om=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},im=/(\w+)(\])?(\[|\.)?/g;function z1(n,e){n.seq.push(e),n.map[e.id]=e}function O3(n,e,t){let i=n.name,s=i.length;for(im.lastIndex=0;;){let r=im.exec(i),o=im.lastIndex,a=r[1],l=r[2]==="]",h=r[3];if(l&&(a=a|0),h===void 0||h==="["&&o+2===s){z1(t,h===void 0?new sm(a,n,e):new rm(a,n,e));break}else{let f=t.map[a];f===void 0&&(f=new om(a),z1(t,f)),t=f}}}var Na=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);O3(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function V1(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var z3=37297,V3=0;function H3(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var H1=new Nt;function G3(n){Kt._getMatrix(H1,Kt.workingColorSpace,n);let e=`mat3( ${H1.elements.map(t=>t.toFixed(4))} )`;switch(Kt.getTransfer(n)){case Rl:return[e,"LinearTransferOETF"];case hn:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function G1(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+H3(n.getShaderSource(e),o)}else return s}function W3(n,e){let t=G3(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function X3(n,e){let t;switch(e){case gf:t="Linear";break;case vf:t="Reinhard";break;case xf:t="Cineon";break;case yf:t="ACESFilmic";break;case Mf:t="AgX";break;case bf:t="Neutral";break;case _f:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var au=new O;function q3(){Kt.getLuminanceCoefficients(au);let n=au.x.toFixed(4),e=au.y.toFixed(4),t=au.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Y3(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(pc).join(`
`)}function $3(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function K3(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function pc(n){return n!==""}function W1(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function X1(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Z3=/^[ \t]*#include +<([\w\d./]+)>/gm;function am(n){return n.replace(Z3,J3)}var j3=new Map;function J3(n,e){let t=zt[e];if(t===void 0){let i=j3.get(e);if(i!==void 0)t=zt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return am(t)}var Q3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function q1(n){return n.replace(Q3,ew)}function ew(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Y1(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function tw(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Pp?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===of?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Xs&&(e="SHADOWMAP_TYPE_VSM"),e}function nw(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case So:case wo:e="ENVMAP_TYPE_CUBE";break;case oc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function iw(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case wo:e="ENVMAP_MODE_REFRACTION";break}return e}function sw(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Dp:e="ENVMAP_BLENDING_MULTIPLY";break;case r1:e="ENVMAP_BLENDING_MIX";break;case o1:e="ENVMAP_BLENDING_ADD";break}return e}function rw(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function ow(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=tw(t),h=nw(t),c=iw(t),f=sw(t),u=rw(t),d=Y3(t),p=$3(r),v=s.createProgram(),m,g,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(pc).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(pc).join(`
`),g.length>0&&(g+=`
`)):(m=[Y1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(pc).join(`
`),g=[Y1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ts?"#define TONE_MAPPING":"",t.toneMapping!==Ts?zt.tonemapping_pars_fragment:"",t.toneMapping!==Ts?X3("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",zt.colorspace_pars_fragment,W3("linearToOutputTexel",t.outputColorSpace),q3(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(pc).join(`
`)),o=am(o),o=W1(o,t),o=X1(o,t),a=am(a),a=W1(a,t),a=X1(a,t),o=q1(o),a=q1(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",t.glslVersion===Wp?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Wp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let x=_+m+o,y=_+g+a,T=V1(s,s.VERTEX_SHADER,x),b=V1(s,s.FRAGMENT_SHADER,y);s.attachShader(v,T),s.attachShader(v,b),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function w(R){if(n.debug.checkShaderErrors){let k=s.getProgramInfoLog(v).trim(),I=s.getShaderInfoLog(T).trim(),F=s.getShaderInfoLog(b).trim(),V=!0,H=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(V=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,T,b);else{let ae=G1(s,T,"vertex"),z=G1(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+k+`
`+ae+`
`+z)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(I===""||F==="")&&(H=!1);H&&(R.diagnostics={runnable:V,programLog:k,vertexShader:{log:I,prefix:m},fragmentShader:{log:F,prefix:g}})}s.deleteShader(T),s.deleteShader(b),A=new Na(s,v),S=K3(s,v)}let A;this.getUniforms=function(){return A===void 0&&w(this),A};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(v,z3)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=V3++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=T,this.fragmentShader=b,this}var aw=0,lm=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new cm(e),t.set(e,i)),i}},cm=class{constructor(e){this.id=aw++,this.code=e,this.usedTimes=0}};function lw(n,e,t,i,s,r,o){let a=new Ma,l=new lm,h=new Set,c=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures,d=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return h.add(S),S===0?"uv":`uv${S}`}function m(S,M,R,k,I){let F=k.fog,V=I.geometry,H=S.isMeshStandardMaterial?k.environment:null,ae=(S.isMeshStandardMaterial?t:e).get(S.envMap||H),z=ae&&ae.mapping===oc?ae.image.height:null,ie=p[S.type];S.precision!==null&&(d=s.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));let ue=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Te=ue!==void 0?ue.length:0,Ke=0;V.morphAttributes.position!==void 0&&(Ke=1),V.morphAttributes.normal!==void 0&&(Ke=2),V.morphAttributes.color!==void 0&&(Ke=3);let Be,te,N,ye;if(ie){let Gt=qs[ie];Be=Gt.vertexShader,te=Gt.fragmentShader}else Be=S.vertexShader,te=S.fragmentShader,l.update(S),N=l.getVertexShaderID(S),ye=l.getFragmentShaderID(S);let fe=n.getRenderTarget(),Le=n.state.buffers.depth.getReversed(),Re=I.isInstancedMesh===!0,de=I.isBatchedMesh===!0,Ce=!!S.map,ce=!!S.matcap,Ae=!!ae,P=!!S.aoMap,Z=!!S.lightMap,J=!!S.bumpMap,re=!!S.normalMap,q=!!S.displacementMap,$e=!!S.emissiveMap,Se=!!S.metalnessMap,L=!!S.roughnessMap,E=S.anisotropy>0,G=S.clearcoat>0,ge=S.dispersion>0,_e=S.iridescence>0,pe=S.sheen>0,Ze=S.transmission>0,Ve=E&&!!S.anisotropyMap,Qe=G&&!!S.clearcoatMap,pt=G&&!!S.clearcoatNormalMap,ke=G&&!!S.clearcoatRoughnessMap,ot=_e&&!!S.iridescenceMap,qe=_e&&!!S.iridescenceThicknessMap,et=pe&&!!S.sheenColorMap,ze=pe&&!!S.sheenRoughnessMap,St=!!S.specularMap,Et=!!S.specularColorMap,Lt=!!S.specularIntensityMap,K=Ze&&!!S.transmissionMap,Ye=Ze&&!!S.thicknessMap,ve=!!S.gradientMap,Pe=!!S.alphaMap,lt=S.alphaTest>0,it=!!S.alphaHash,bt=!!S.extensions,vn=Ts;S.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(vn=n.toneMapping);let Mn={shaderID:ie,shaderType:S.type,shaderName:S.name,vertexShader:Be,fragmentShader:te,defines:S.defines,customVertexShaderID:N,customFragmentShaderID:ye,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:de,batchingColor:de&&I._colorsTexture!==null,instancing:Re,instancingColor:Re&&I.instanceColor!==null,instancingMorph:Re&&I.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:fe===null?n.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:or,alphaToCoverage:!!S.alphaToCoverage,map:Ce,matcap:ce,envMap:Ae,envMapMode:Ae&&ae.mapping,envMapCubeUVHeight:z,aoMap:P,lightMap:Z,bumpMap:J,normalMap:re,displacementMap:u&&q,emissiveMap:$e,normalMapObjectSpace:re&&S.normalMapType===h1,normalMapTangentSpace:re&&S.normalMapType===Hp,metalnessMap:Se,roughnessMap:L,anisotropy:E,anisotropyMap:Ve,clearcoat:G,clearcoatMap:Qe,clearcoatNormalMap:pt,clearcoatRoughnessMap:ke,dispersion:ge,iridescence:_e,iridescenceMap:ot,iridescenceThicknessMap:qe,sheen:pe,sheenColorMap:et,sheenRoughnessMap:ze,specularMap:St,specularColorMap:Et,specularIntensityMap:Lt,transmission:Ze,transmissionMap:K,thicknessMap:Ye,gradientMap:ve,opaque:S.transparent===!1&&S.blending===Ms&&S.alphaToCoverage===!1,alphaMap:Pe,alphaTest:lt,alphaHash:it,combine:S.combine,mapUv:Ce&&v(S.map.channel),aoMapUv:P&&v(S.aoMap.channel),lightMapUv:Z&&v(S.lightMap.channel),bumpMapUv:J&&v(S.bumpMap.channel),normalMapUv:re&&v(S.normalMap.channel),displacementMapUv:q&&v(S.displacementMap.channel),emissiveMapUv:$e&&v(S.emissiveMap.channel),metalnessMapUv:Se&&v(S.metalnessMap.channel),roughnessMapUv:L&&v(S.roughnessMap.channel),anisotropyMapUv:Ve&&v(S.anisotropyMap.channel),clearcoatMapUv:Qe&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:pt&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ke&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:ot&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:qe&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:et&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:ze&&v(S.sheenRoughnessMap.channel),specularMapUv:St&&v(S.specularMap.channel),specularColorMapUv:Et&&v(S.specularColorMap.channel),specularIntensityMapUv:Lt&&v(S.specularIntensityMap.channel),transmissionMapUv:K&&v(S.transmissionMap.channel),thicknessMapUv:Ye&&v(S.thicknessMap.channel),alphaMapUv:Pe&&v(S.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(re||E),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!V.attributes.uv&&(Ce||Pe),fog:!!F,useFog:S.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:Le,skinning:I.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:Te,morphTextureStride:Ke,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:vn,decodeVideoTexture:Ce&&S.map.isVideoTexture===!0&&Kt.getTransfer(S.map.colorSpace)===hn,decodeVideoTextureEmissive:$e&&S.emissiveMap.isVideoTexture===!0&&Kt.getTransfer(S.emissiveMap.colorSpace)===hn,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Pn,flipSided:S.side===Si,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:bt&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(bt&&S.extensions.multiDraw===!0||de)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Mn.vertexUv1s=h.has(1),Mn.vertexUv2s=h.has(2),Mn.vertexUv3s=h.has(3),h.clear(),Mn}function g(S){let M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(let R in S.defines)M.push(R),M.push(S.defines[R]);return S.isRawShaderMaterial===!1&&(_(M,S),x(M,S),M.push(n.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function _(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function x(S,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),S.push(a.mask)}function y(S){let M=p[S.type],R;if(M){let k=qs[M];R=ur.clone(k.uniforms)}else R=S.uniforms;return R}function T(S,M){let R;for(let k=0,I=c.length;k<I;k++){let F=c[k];if(F.cacheKey===M){R=F,++R.usedTimes;break}}return R===void 0&&(R=new ow(n,M,S,r),c.push(R)),R}function b(S){if(--S.usedTimes===0){let M=c.indexOf(S);c[M]=c[c.length-1],c.pop(),S.destroy()}}function w(S){l.remove(S)}function A(){l.dispose()}return{getParameters:m,getProgramCacheKey:g,getUniforms:y,acquireProgram:T,releaseProgram:b,releaseShaderCache:w,programs:c,dispose:A}}function cw(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function hw(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function $1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function K1(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(f,u,d,p,v,m){let g=n[e];return g===void 0?(g={id:f.id,object:f,geometry:u,material:d,groupOrder:p,renderOrder:f.renderOrder,z:v,group:m},n[e]=g):(g.id=f.id,g.object=f,g.geometry=u,g.material=d,g.groupOrder=p,g.renderOrder=f.renderOrder,g.z=v,g.group=m),e++,g}function a(f,u,d,p,v,m){let g=o(f,u,d,p,v,m);d.transmission>0?i.push(g):d.transparent===!0?s.push(g):t.push(g)}function l(f,u,d,p,v,m){let g=o(f,u,d,p,v,m);d.transmission>0?i.unshift(g):d.transparent===!0?s.unshift(g):t.unshift(g)}function h(f,u){t.length>1&&t.sort(f||hw),i.length>1&&i.sort(u||$1),s.length>1&&s.sort(u||$1)}function c(){for(let f=e,u=n.length;f<u;f++){let d=n[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:c,sort:h}}function fw(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new K1,n.set(i,[o])):s>=r.length?(o=new K1,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function uw(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new O,color:new ft};break;case"SpotLight":t={position:new O,direction:new O,color:new ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new ft,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new ft,groundColor:new ft};break;case"RectAreaLight":t={color:new ft,position:new O,halfWidth:new O,halfHeight:new O};break}return n[e.id]=t,t}}}function dw(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var pw=0;function mw(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function gw(n){let e=new uw,t=dw(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new O);let s=new O,r=new ln,o=new ln;function a(h){let c=0,f=0,u=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let d=0,p=0,v=0,m=0,g=0,_=0,x=0,y=0,T=0,b=0,w=0;h.sort(mw);for(let S=0,M=h.length;S<M;S++){let R=h[S],k=R.color,I=R.intensity,F=R.distance,V=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)c+=k.r*I,f+=k.g*I,u+=k.b*I;else if(R.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(R.sh.coefficients[H],I);w++}else if(R.isDirectionalLight){let H=e.get(R);if(H.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let ae=R.shadow,z=t.get(R);z.shadowIntensity=ae.intensity,z.shadowBias=ae.bias,z.shadowNormalBias=ae.normalBias,z.shadowRadius=ae.radius,z.shadowMapSize=ae.mapSize,i.directionalShadow[d]=z,i.directionalShadowMap[d]=V,i.directionalShadowMatrix[d]=R.shadow.matrix,_++}i.directional[d]=H,d++}else if(R.isSpotLight){let H=e.get(R);H.position.setFromMatrixPosition(R.matrixWorld),H.color.copy(k).multiplyScalar(I),H.distance=F,H.coneCos=Math.cos(R.angle),H.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),H.decay=R.decay,i.spot[v]=H;let ae=R.shadow;if(R.map&&(i.spotLightMap[T]=R.map,T++,ae.updateMatrices(R),R.castShadow&&b++),i.spotLightMatrix[v]=ae.matrix,R.castShadow){let z=t.get(R);z.shadowIntensity=ae.intensity,z.shadowBias=ae.bias,z.shadowNormalBias=ae.normalBias,z.shadowRadius=ae.radius,z.shadowMapSize=ae.mapSize,i.spotShadow[v]=z,i.spotShadowMap[v]=V,y++}v++}else if(R.isRectAreaLight){let H=e.get(R);H.color.copy(k).multiplyScalar(I),H.halfWidth.set(R.width*.5,0,0),H.halfHeight.set(0,R.height*.5,0),i.rectArea[m]=H,m++}else if(R.isPointLight){let H=e.get(R);if(H.color.copy(R.color).multiplyScalar(R.intensity),H.distance=R.distance,H.decay=R.decay,R.castShadow){let ae=R.shadow,z=t.get(R);z.shadowIntensity=ae.intensity,z.shadowBias=ae.bias,z.shadowNormalBias=ae.normalBias,z.shadowRadius=ae.radius,z.shadowMapSize=ae.mapSize,z.shadowCameraNear=ae.camera.near,z.shadowCameraFar=ae.camera.far,i.pointShadow[p]=z,i.pointShadowMap[p]=V,i.pointShadowMatrix[p]=R.shadow.matrix,x++}i.point[p]=H,p++}else if(R.isHemisphereLight){let H=e.get(R);H.skyColor.copy(R.color).multiplyScalar(I),H.groundColor.copy(R.groundColor).multiplyScalar(I),i.hemi[g]=H,g++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ct.LTC_FLOAT_1,i.rectAreaLTC2=ct.LTC_FLOAT_2):(i.rectAreaLTC1=ct.LTC_HALF_1,i.rectAreaLTC2=ct.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=f,i.ambient[2]=u;let A=i.hash;(A.directionalLength!==d||A.pointLength!==p||A.spotLength!==v||A.rectAreaLength!==m||A.hemiLength!==g||A.numDirectionalShadows!==_||A.numPointShadows!==x||A.numSpotShadows!==y||A.numSpotMaps!==T||A.numLightProbes!==w)&&(i.directional.length=d,i.spot.length=v,i.rectArea.length=m,i.point.length=p,i.hemi.length=g,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=y+T-b,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=b,i.numLightProbes=w,A.directionalLength=d,A.pointLength=p,A.spotLength=v,A.rectAreaLength=m,A.hemiLength=g,A.numDirectionalShadows=_,A.numPointShadows=x,A.numSpotShadows=y,A.numSpotMaps=T,A.numLightProbes=w,i.version=pw++)}function l(h,c){let f=0,u=0,d=0,p=0,v=0,m=c.matrixWorldInverse;for(let g=0,_=h.length;g<_;g++){let x=h[g];if(x.isDirectionalLight){let y=i.directional[f];y.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),f++}else if(x.isSpotLight){let y=i.spot[d];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),d++}else if(x.isRectAreaLight){let y=i.rectArea[p];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(x.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(x.width*.5,0,0),y.halfHeight.set(0,x.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),p++}else if(x.isPointLight){let y=i.point[u];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),u++}else if(x.isHemisphereLight){let y=i.hemi[v];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(m),v++}}}return{setup:a,setupView:l,state:i}}function Z1(n){let e=new gw(n),t=[],i=[];function s(c){h.camera=c,t.length=0,i.length=0}function r(c){t.push(c)}function o(c){i.push(c)}function a(){e.setup(t)}function l(c){e.setupView(t,c)}let h={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function vw(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Z1(n),e.set(s,[a])):r>=o.length?(a=new Z1(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var xw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yw=`uniform sampler2D shadow_pass;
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
}`;function _w(n,e,t){let i=new wa,s=new Ne,r=new Ne,o=new an,a=new Yh({depthPacking:c1}),l=new $h,h={},c=t.maxTextureSize,f={[_s]:Si,[Si]:_s,[Pn]:Pn},u=new Ut({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ne},radius:{value:4}},vertexShader:xw,fragmentShader:yw}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new Zt;p.setAttribute("position",new Jn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new sn(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Pp;let g=this.type;this.render=function(b,w,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;let S=n.getRenderTarget(),M=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),k=n.state;k.setBlending(ws),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let I=g!==Xs&&this.type===Xs,F=g===Xs&&this.type!==Xs;for(let V=0,H=b.length;V<H;V++){let ae=b[V],z=ae.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",ae,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let ie=z.getFrameExtents();if(s.multiply(ie),r.copy(z.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/ie.x),s.x=r.x*ie.x,z.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/ie.y),s.y=r.y*ie.y,z.mapSize.y=r.y)),z.map===null||I===!0||F===!0){let Te=this.type!==Xs?{minFilter:Pi,magFilter:Pi}:{};z.map!==null&&z.map.dispose(),z.map=new Hn(s.x,s.y,Te),z.map.texture.name=ae.name+".shadowMap",z.camera.updateProjectionMatrix()}n.setRenderTarget(z.map),n.clear();let ue=z.getViewportCount();for(let Te=0;Te<ue;Te++){let Ke=z.getViewport(Te);o.set(r.x*Ke.x,r.y*Ke.y,r.x*Ke.z,r.y*Ke.w),k.viewport(o),z.updateMatrices(ae,Te),i=z.getFrustum(),y(w,A,z.camera,ae,this.type)}z.isPointLightShadow!==!0&&this.type===Xs&&_(z,A),z.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(S,M,R)};function _(b,w){let A=e.update(v);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Hn(s.x,s.y)),u.uniforms.shadow_pass.value=b.map.texture,u.uniforms.resolution.value=b.mapSize,u.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(w,null,A,u,v,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(w,null,A,d,v,null)}function x(b,w,A,S){let M=null,R=A.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(R!==void 0)M=R;else if(M=A.isPointLight===!0?l:a,n.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let k=M.uuid,I=w.uuid,F=h[k];F===void 0&&(F={},h[k]=F);let V=F[I];V===void 0&&(V=M.clone(),F[I]=V,w.addEventListener("dispose",T)),M=V}if(M.visible=w.visible,M.wireframe=w.wireframe,S===Xs?M.side=w.shadowSide!==null?w.shadowSide:w.side:M.side=w.shadowSide!==null?w.shadowSide:f[w.side],M.alphaMap=w.alphaMap,M.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,M.map=w.map,M.clipShadows=w.clipShadows,M.clippingPlanes=w.clippingPlanes,M.clipIntersection=w.clipIntersection,M.displacementMap=w.displacementMap,M.displacementScale=w.displacementScale,M.displacementBias=w.displacementBias,M.wireframeLinewidth=w.wireframeLinewidth,M.linewidth=w.linewidth,A.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let k=n.properties.get(M);k.light=A}return M}function y(b,w,A,S,M){if(b.visible===!1)return;if(b.layers.test(w.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&M===Xs)&&(!b.frustumCulled||i.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,b.matrixWorld);let I=e.update(b),F=b.material;if(Array.isArray(F)){let V=I.groups;for(let H=0,ae=V.length;H<ae;H++){let z=V[H],ie=F[z.materialIndex];if(ie&&ie.visible){let ue=x(b,ie,S,M);b.onBeforeShadow(n,b,w,A,I,ue,z),n.renderBufferDirect(A,null,I,ue,b,z),b.onAfterShadow(n,b,w,A,I,ue,z)}}}else if(F.visible){let V=x(b,F,S,M);b.onBeforeShadow(n,b,w,A,I,V,null),n.renderBufferDirect(A,null,I,V,b,null),b.onAfterShadow(n,b,w,A,I,V,null)}}let k=b.children;for(let I=0,F=k.length;I<F;I++)y(k[I],w,A,S,M)}function T(b){b.target.removeEventListener("dispose",T);for(let A in h){let S=h[A],M=b.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}var Mw={[cf]:hf,[ff]:pf,[uf]:mf,[po]:df,[hf]:cf,[pf]:ff,[mf]:uf,[df]:po};function bw(n,e){function t(){let K=!1,Ye=new an,ve=null,Pe=new an(0,0,0,0);return{setMask:function(lt){ve!==lt&&!K&&(n.colorMask(lt,lt,lt,lt),ve=lt)},setLocked:function(lt){K=lt},setClear:function(lt,it,bt,vn,Mn){Mn===!0&&(lt*=vn,it*=vn,bt*=vn),Ye.set(lt,it,bt,vn),Pe.equals(Ye)===!1&&(n.clearColor(lt,it,bt,vn),Pe.copy(Ye))},reset:function(){K=!1,ve=null,Pe.set(-1,0,0,0)}}}function i(){let K=!1,Ye=!1,ve=null,Pe=null,lt=null;return{setReversed:function(it){if(Ye!==it){let bt=e.get("EXT_clip_control");it?bt.clipControlEXT(bt.LOWER_LEFT_EXT,bt.ZERO_TO_ONE_EXT):bt.clipControlEXT(bt.LOWER_LEFT_EXT,bt.NEGATIVE_ONE_TO_ONE_EXT),Ye=it;let vn=lt;lt=null,this.setClear(vn)}},getReversed:function(){return Ye},setTest:function(it){it?fe(n.DEPTH_TEST):Le(n.DEPTH_TEST)},setMask:function(it){ve!==it&&!K&&(n.depthMask(it),ve=it)},setFunc:function(it){if(Ye&&(it=Mw[it]),Pe!==it){switch(it){case cf:n.depthFunc(n.NEVER);break;case hf:n.depthFunc(n.ALWAYS);break;case ff:n.depthFunc(n.LESS);break;case po:n.depthFunc(n.LEQUAL);break;case uf:n.depthFunc(n.EQUAL);break;case df:n.depthFunc(n.GEQUAL);break;case pf:n.depthFunc(n.GREATER);break;case mf:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Pe=it}},setLocked:function(it){K=it},setClear:function(it){lt!==it&&(Ye&&(it=1-it),n.clearDepth(it),lt=it)},reset:function(){K=!1,ve=null,Pe=null,lt=null,Ye=!1}}}function s(){let K=!1,Ye=null,ve=null,Pe=null,lt=null,it=null,bt=null,vn=null,Mn=null;return{setTest:function(Gt){K||(Gt?fe(n.STENCIL_TEST):Le(n.STENCIL_TEST))},setMask:function(Gt){Ye!==Gt&&!K&&(n.stencilMask(Gt),Ye=Gt)},setFunc:function(Gt,Y,we){(ve!==Gt||Pe!==Y||lt!==we)&&(n.stencilFunc(Gt,Y,we),ve=Gt,Pe=Y,lt=we)},setOp:function(Gt,Y,we){(it!==Gt||bt!==Y||vn!==we)&&(n.stencilOp(Gt,Y,we),it=Gt,bt=Y,vn=we)},setLocked:function(Gt){K=Gt},setClear:function(Gt){Mn!==Gt&&(n.clearStencil(Gt),Mn=Gt)},reset:function(){K=!1,Ye=null,ve=null,Pe=null,lt=null,it=null,bt=null,vn=null,Mn=null}}}let r=new t,o=new i,a=new s,l=new WeakMap,h=new WeakMap,c={},f={},u=new WeakMap,d=[],p=null,v=!1,m=null,g=null,_=null,x=null,y=null,T=null,b=null,w=new ft(0,0,0),A=0,S=!1,M=null,R=null,k=null,I=null,F=null,V=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,ae=0,z=n.getParameter(n.VERSION);z.indexOf("WebGL")!==-1?(ae=parseFloat(/^WebGL (\d)/.exec(z)[1]),H=ae>=1):z.indexOf("OpenGL ES")!==-1&&(ae=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),H=ae>=2);let ie=null,ue={},Te=n.getParameter(n.SCISSOR_BOX),Ke=n.getParameter(n.VIEWPORT),Be=new an().fromArray(Te),te=new an().fromArray(Ke);function N(K,Ye,ve,Pe){let lt=new Uint8Array(4),it=n.createTexture();n.bindTexture(K,it),n.texParameteri(K,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(K,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let bt=0;bt<ve;bt++)K===n.TEXTURE_3D||K===n.TEXTURE_2D_ARRAY?n.texImage3D(Ye,0,n.RGBA,1,1,Pe,0,n.RGBA,n.UNSIGNED_BYTE,lt):n.texImage2D(Ye+bt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,lt);return it}let ye={};ye[n.TEXTURE_2D]=N(n.TEXTURE_2D,n.TEXTURE_2D,1),ye[n.TEXTURE_CUBE_MAP]=N(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ye[n.TEXTURE_2D_ARRAY]=N(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ye[n.TEXTURE_3D]=N(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),fe(n.DEPTH_TEST),o.setFunc(po),J(!1),re(Rp),fe(n.CULL_FACE),P(ws);function fe(K){c[K]!==!0&&(n.enable(K),c[K]=!0)}function Le(K){c[K]!==!1&&(n.disable(K),c[K]=!1)}function Re(K,Ye){return f[K]!==Ye?(n.bindFramebuffer(K,Ye),f[K]=Ye,K===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=Ye),K===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=Ye),!0):!1}function de(K,Ye){let ve=d,Pe=!1;if(K){ve=u.get(Ye),ve===void 0&&(ve=[],u.set(Ye,ve));let lt=K.textures;if(ve.length!==lt.length||ve[0]!==n.COLOR_ATTACHMENT0){for(let it=0,bt=lt.length;it<bt;it++)ve[it]=n.COLOR_ATTACHMENT0+it;ve.length=lt.length,Pe=!0}}else ve[0]!==n.BACK&&(ve[0]=n.BACK,Pe=!0);Pe&&n.drawBuffers(ve)}function Ce(K){return p!==K?(n.useProgram(K),p=K,!0):!1}let ce={[bs]:n.FUNC_ADD,[Wg]:n.FUNC_SUBTRACT,[Xg]:n.FUNC_REVERSE_SUBTRACT};ce[qg]=n.MIN,ce[Yg]=n.MAX;let Ae={[lf]:n.ZERO,[Pa]:n.ONE,[$g]:n.SRC_COLOR,[Rh]:n.SRC_ALPHA,[e1]:n.SRC_ALPHA_SATURATE,[Jg]:n.DST_COLOR,[Zg]:n.DST_ALPHA,[Kg]:n.ONE_MINUS_SRC_COLOR,[Ph]:n.ONE_MINUS_SRC_ALPHA,[Qg]:n.ONE_MINUS_DST_COLOR,[jg]:n.ONE_MINUS_DST_ALPHA,[t1]:n.CONSTANT_COLOR,[n1]:n.ONE_MINUS_CONSTANT_COLOR,[i1]:n.CONSTANT_ALPHA,[s1]:n.ONE_MINUS_CONSTANT_ALPHA};function P(K,Ye,ve,Pe,lt,it,bt,vn,Mn,Gt){if(K===ws){v===!0&&(Le(n.BLEND),v=!1);return}if(v===!1&&(fe(n.BLEND),v=!0),K!==af){if(K!==m||Gt!==S){if((g!==bs||y!==bs)&&(n.blendEquation(n.FUNC_ADD),g=bs,y=bs),Gt)switch(K){case Ms:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ii:n.blendFunc(n.ONE,n.ONE);break;case Ip:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Lp:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",K);break}else switch(K){case Ms:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ii:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Ip:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Lp:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",K);break}_=null,x=null,T=null,b=null,w.set(0,0,0),A=0,m=K,S=Gt}return}lt=lt||Ye,it=it||ve,bt=bt||Pe,(Ye!==g||lt!==y)&&(n.blendEquationSeparate(ce[Ye],ce[lt]),g=Ye,y=lt),(ve!==_||Pe!==x||it!==T||bt!==b)&&(n.blendFuncSeparate(Ae[ve],Ae[Pe],Ae[it],Ae[bt]),_=ve,x=Pe,T=it,b=bt),(vn.equals(w)===!1||Mn!==A)&&(n.blendColor(vn.r,vn.g,vn.b,Mn),w.copy(vn),A=Mn),m=K,S=!1}function Z(K,Ye){K.side===Pn?Le(n.CULL_FACE):fe(n.CULL_FACE);let ve=K.side===Si;Ye&&(ve=!ve),J(ve),K.blending===Ms&&K.transparent===!1?P(ws):P(K.blending,K.blendEquation,K.blendSrc,K.blendDst,K.blendEquationAlpha,K.blendSrcAlpha,K.blendDstAlpha,K.blendColor,K.blendAlpha,K.premultipliedAlpha),o.setFunc(K.depthFunc),o.setTest(K.depthTest),o.setMask(K.depthWrite),r.setMask(K.colorWrite);let Pe=K.stencilWrite;a.setTest(Pe),Pe&&(a.setMask(K.stencilWriteMask),a.setFunc(K.stencilFunc,K.stencilRef,K.stencilFuncMask),a.setOp(K.stencilFail,K.stencilZFail,K.stencilZPass)),$e(K.polygonOffset,K.polygonOffsetFactor,K.polygonOffsetUnits),K.alphaToCoverage===!0?fe(n.SAMPLE_ALPHA_TO_COVERAGE):Le(n.SAMPLE_ALPHA_TO_COVERAGE)}function J(K){M!==K&&(K?n.frontFace(n.CW):n.frontFace(n.CCW),M=K)}function re(K){K!==Hg?(fe(n.CULL_FACE),K!==R&&(K===Rp?n.cullFace(n.BACK):K===Gg?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Le(n.CULL_FACE),R=K}function q(K){K!==k&&(H&&n.lineWidth(K),k=K)}function $e(K,Ye,ve){K?(fe(n.POLYGON_OFFSET_FILL),(I!==Ye||F!==ve)&&(n.polygonOffset(Ye,ve),I=Ye,F=ve)):Le(n.POLYGON_OFFSET_FILL)}function Se(K){K?fe(n.SCISSOR_TEST):Le(n.SCISSOR_TEST)}function L(K){K===void 0&&(K=n.TEXTURE0+V-1),ie!==K&&(n.activeTexture(K),ie=K)}function E(K,Ye,ve){ve===void 0&&(ie===null?ve=n.TEXTURE0+V-1:ve=ie);let Pe=ue[ve];Pe===void 0&&(Pe={type:void 0,texture:void 0},ue[ve]=Pe),(Pe.type!==K||Pe.texture!==Ye)&&(ie!==ve&&(n.activeTexture(ve),ie=ve),n.bindTexture(K,Ye||ye[K]),Pe.type=K,Pe.texture=Ye)}function G(){let K=ue[ie];K!==void 0&&K.type!==void 0&&(n.bindTexture(K.type,null),K.type=void 0,K.texture=void 0)}function ge(){try{n.compressedTexImage2D(...arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function _e(){try{n.compressedTexImage3D(...arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function pe(){try{n.texSubImage2D(...arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function Ze(){try{n.texSubImage3D(...arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function Ve(){try{n.compressedTexSubImage2D(...arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function Qe(){try{n.compressedTexSubImage3D(...arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function pt(){try{n.texStorage2D(...arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function ke(){try{n.texStorage3D(...arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function ot(){try{n.texImage2D(...arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function qe(){try{n.texImage3D(...arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function et(K){Be.equals(K)===!1&&(n.scissor(K.x,K.y,K.z,K.w),Be.copy(K))}function ze(K){te.equals(K)===!1&&(n.viewport(K.x,K.y,K.z,K.w),te.copy(K))}function St(K,Ye){let ve=h.get(Ye);ve===void 0&&(ve=new WeakMap,h.set(Ye,ve));let Pe=ve.get(K);Pe===void 0&&(Pe=n.getUniformBlockIndex(Ye,K.name),ve.set(K,Pe))}function Et(K,Ye){let Pe=h.get(Ye).get(K);l.get(Ye)!==Pe&&(n.uniformBlockBinding(Ye,Pe,K.__bindingPointIndex),l.set(Ye,Pe))}function Lt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),c={},ie=null,ue={},f={},u=new WeakMap,d=[],p=null,v=!1,m=null,g=null,_=null,x=null,y=null,T=null,b=null,w=new ft(0,0,0),A=0,S=!1,M=null,R=null,k=null,I=null,F=null,Be.set(0,0,n.canvas.width,n.canvas.height),te.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:fe,disable:Le,bindFramebuffer:Re,drawBuffers:de,useProgram:Ce,setBlending:P,setMaterial:Z,setFlipSided:J,setCullFace:re,setLineWidth:q,setPolygonOffset:$e,setScissorTest:Se,activeTexture:L,bindTexture:E,unbindTexture:G,compressedTexImage2D:ge,compressedTexImage3D:_e,texImage2D:ot,texImage3D:qe,updateUBOMapping:St,uniformBlockBinding:Et,texStorage2D:pt,texStorage3D:ke,texSubImage2D:pe,texSubImage3D:Ze,compressedTexSubImage2D:Ve,compressedTexSubImage3D:Qe,scissor:et,viewport:ze,reset:Lt}}function Sw(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Ne,c=new WeakMap,f,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(L,E){return d?new OffscreenCanvas(L,E):ya("canvas")}function v(L,E,G){let ge=1,_e=Se(L);if((_e.width>G||_e.height>G)&&(ge=G/Math.max(_e.width,_e.height)),ge<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let pe=Math.floor(ge*_e.width),Ze=Math.floor(ge*_e.height);f===void 0&&(f=p(pe,Ze));let Ve=E?p(pe,Ze):f;return Ve.width=pe,Ve.height=Ze,Ve.getContext("2d").drawImage(L,0,0,pe,Ze),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+_e.width+"x"+_e.height+") to ("+pe+"x"+Ze+")."),Ve}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+_e.width+"x"+_e.height+")."),L;return L}function m(L){return L.generateMipmaps}function g(L){n.generateMipmap(L)}function _(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function x(L,E,G,ge,_e=!1){if(L!==null){if(n[L]!==void 0)return n[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let pe=E;if(E===n.RED&&(G===n.FLOAT&&(pe=n.R32F),G===n.HALF_FLOAT&&(pe=n.R16F),G===n.UNSIGNED_BYTE&&(pe=n.R8)),E===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(pe=n.R8UI),G===n.UNSIGNED_SHORT&&(pe=n.R16UI),G===n.UNSIGNED_INT&&(pe=n.R32UI),G===n.BYTE&&(pe=n.R8I),G===n.SHORT&&(pe=n.R16I),G===n.INT&&(pe=n.R32I)),E===n.RG&&(G===n.FLOAT&&(pe=n.RG32F),G===n.HALF_FLOAT&&(pe=n.RG16F),G===n.UNSIGNED_BYTE&&(pe=n.RG8)),E===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(pe=n.RG8UI),G===n.UNSIGNED_SHORT&&(pe=n.RG16UI),G===n.UNSIGNED_INT&&(pe=n.RG32UI),G===n.BYTE&&(pe=n.RG8I),G===n.SHORT&&(pe=n.RG16I),G===n.INT&&(pe=n.RG32I)),E===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(pe=n.RGB8UI),G===n.UNSIGNED_SHORT&&(pe=n.RGB16UI),G===n.UNSIGNED_INT&&(pe=n.RGB32UI),G===n.BYTE&&(pe=n.RGB8I),G===n.SHORT&&(pe=n.RGB16I),G===n.INT&&(pe=n.RGB32I)),E===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(pe=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(pe=n.RGBA16UI),G===n.UNSIGNED_INT&&(pe=n.RGBA32UI),G===n.BYTE&&(pe=n.RGBA8I),G===n.SHORT&&(pe=n.RGBA16I),G===n.INT&&(pe=n.RGBA32I)),E===n.RGB&&G===n.UNSIGNED_INT_5_9_9_9_REV&&(pe=n.RGB9_E5),E===n.RGBA){let Ze=_e?Rl:Kt.getTransfer(ge);G===n.FLOAT&&(pe=n.RGBA32F),G===n.HALF_FLOAT&&(pe=n.RGBA16F),G===n.UNSIGNED_BYTE&&(pe=Ze===hn?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT_4_4_4_4&&(pe=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(pe=n.RGB5_A1)}return(pe===n.R16F||pe===n.R32F||pe===n.RG16F||pe===n.RG32F||pe===n.RGBA16F||pe===n.RGBA32F)&&e.get("EXT_color_buffer_float"),pe}function y(L,E){let G;return L?E===null||E===Ur||E===La?G=n.DEPTH24_STENCIL8:E===Es?G=n.DEPTH32F_STENCIL8:E===Ia&&(G=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Ur||E===La?G=n.DEPTH_COMPONENT24:E===Es?G=n.DEPTH_COMPONENT32F:E===Ia&&(G=n.DEPTH_COMPONENT16),G}function T(L,E){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==Pi&&L.minFilter!==Qn?Math.log2(Math.max(E.width,E.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?E.mipmaps.length:1}function b(L){let E=L.target;E.removeEventListener("dispose",b),A(E),E.isVideoTexture&&c.delete(E)}function w(L){let E=L.target;E.removeEventListener("dispose",w),M(E)}function A(L){let E=i.get(L);if(E.__webglInit===void 0)return;let G=L.source,ge=u.get(G);if(ge){let _e=ge[E.__cacheKey];_e.usedTimes--,_e.usedTimes===0&&S(L),Object.keys(ge).length===0&&u.delete(G)}i.remove(L)}function S(L){let E=i.get(L);n.deleteTexture(E.__webglTexture);let G=L.source,ge=u.get(G);delete ge[E.__cacheKey],o.memory.textures--}function M(L){let E=i.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),i.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let ge=0;ge<6;ge++){if(Array.isArray(E.__webglFramebuffer[ge]))for(let _e=0;_e<E.__webglFramebuffer[ge].length;_e++)n.deleteFramebuffer(E.__webglFramebuffer[ge][_e]);else n.deleteFramebuffer(E.__webglFramebuffer[ge]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[ge])}else{if(Array.isArray(E.__webglFramebuffer))for(let ge=0;ge<E.__webglFramebuffer.length;ge++)n.deleteFramebuffer(E.__webglFramebuffer[ge]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ge=0;ge<E.__webglColorRenderbuffer.length;ge++)E.__webglColorRenderbuffer[ge]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[ge]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let G=L.textures;for(let ge=0,_e=G.length;ge<_e;ge++){let pe=i.get(G[ge]);pe.__webglTexture&&(n.deleteTexture(pe.__webglTexture),o.memory.textures--),i.remove(G[ge])}i.remove(L)}let R=0;function k(){R=0}function I(){let L=R;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),R+=1,L}function F(L){let E=[];return E.push(L.wrapS),E.push(L.wrapT),E.push(L.wrapR||0),E.push(L.magFilter),E.push(L.minFilter),E.push(L.anisotropy),E.push(L.internalFormat),E.push(L.format),E.push(L.type),E.push(L.generateMipmaps),E.push(L.premultiplyAlpha),E.push(L.flipY),E.push(L.unpackAlignment),E.push(L.colorSpace),E.join()}function V(L,E){let G=i.get(L);if(L.isVideoTexture&&q(L),L.isRenderTargetTexture===!1&&L.version>0&&G.__version!==L.version){let ge=L.image;if(ge===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ge.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{te(G,L,E);return}}t.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+E)}function H(L,E){let G=i.get(L);if(L.version>0&&G.__version!==L.version){te(G,L,E);return}t.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+E)}function ae(L,E){let G=i.get(L);if(L.version>0&&G.__version!==L.version){te(G,L,E);return}t.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+E)}function z(L,E){let G=i.get(L);if(L.version>0&&G.__version!==L.version){N(G,L,E);return}t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+E)}let ie={[Lr]:n.REPEAT,[Ir]:n.CLAMP_TO_EDGE,[Ih]:n.MIRRORED_REPEAT},ue={[Pi]:n.NEAREST,[a1]:n.NEAREST_MIPMAP_NEAREST,[ac]:n.NEAREST_MIPMAP_LINEAR,[Qn]:n.LINEAR,[Tf]:n.LINEAR_MIPMAP_NEAREST,[ns]:n.LINEAR_MIPMAP_LINEAR},Te={[f1]:n.NEVER,[v1]:n.ALWAYS,[u1]:n.LESS,[Gp]:n.LEQUAL,[d1]:n.EQUAL,[g1]:n.GEQUAL,[p1]:n.GREATER,[m1]:n.NOTEQUAL};function Ke(L,E){if(E.type===Es&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Qn||E.magFilter===Tf||E.magFilter===ac||E.magFilter===ns||E.minFilter===Qn||E.minFilter===Tf||E.minFilter===ac||E.minFilter===ns)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(L,n.TEXTURE_WRAP_S,ie[E.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,ie[E.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,ie[E.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,ue[E.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,ue[E.minFilter]),E.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,Te[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Pi||E.minFilter!==ac&&E.minFilter!==ns||E.type===Es&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");n.texParameterf(L,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function Be(L,E){let G=!1;L.__webglInit===void 0&&(L.__webglInit=!0,E.addEventListener("dispose",b));let ge=E.source,_e=u.get(ge);_e===void 0&&(_e={},u.set(ge,_e));let pe=F(E);if(pe!==L.__cacheKey){_e[pe]===void 0&&(_e[pe]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,G=!0),_e[pe].usedTimes++;let Ze=_e[L.__cacheKey];Ze!==void 0&&(_e[L.__cacheKey].usedTimes--,Ze.usedTimes===0&&S(E)),L.__cacheKey=pe,L.__webglTexture=_e[pe].texture}return G}function te(L,E,G){let ge=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ge=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ge=n.TEXTURE_3D);let _e=Be(L,E),pe=E.source;t.bindTexture(ge,L.__webglTexture,n.TEXTURE0+G);let Ze=i.get(pe);if(pe.version!==Ze.__version||_e===!0){t.activeTexture(n.TEXTURE0+G);let Ve=Kt.getPrimaries(Kt.workingColorSpace),Qe=E.colorSpace===Cs?null:Kt.getPrimaries(E.colorSpace),pt=E.colorSpace===Cs||Ve===Qe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt);let ke=v(E.image,!1,s.maxTextureSize);ke=$e(E,ke);let ot=r.convert(E.format,E.colorSpace),qe=r.convert(E.type),et=x(E.internalFormat,ot,qe,E.colorSpace,E.isVideoTexture);Ke(ge,E);let ze,St=E.mipmaps,Et=E.isVideoTexture!==!0,Lt=Ze.__version===void 0||_e===!0,K=pe.dataReady,Ye=T(E,ke);if(E.isDepthTexture)et=y(E.format===Da,E.type),Lt&&(Et?t.texStorage2D(n.TEXTURE_2D,1,et,ke.width,ke.height):t.texImage2D(n.TEXTURE_2D,0,et,ke.width,ke.height,0,ot,qe,null));else if(E.isDataTexture)if(St.length>0){Et&&Lt&&t.texStorage2D(n.TEXTURE_2D,Ye,et,St[0].width,St[0].height);for(let ve=0,Pe=St.length;ve<Pe;ve++)ze=St[ve],Et?K&&t.texSubImage2D(n.TEXTURE_2D,ve,0,0,ze.width,ze.height,ot,qe,ze.data):t.texImage2D(n.TEXTURE_2D,ve,et,ze.width,ze.height,0,ot,qe,ze.data);E.generateMipmaps=!1}else Et?(Lt&&t.texStorage2D(n.TEXTURE_2D,Ye,et,ke.width,ke.height),K&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ke.width,ke.height,ot,qe,ke.data)):t.texImage2D(n.TEXTURE_2D,0,et,ke.width,ke.height,0,ot,qe,ke.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Et&&Lt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ye,et,St[0].width,St[0].height,ke.depth);for(let ve=0,Pe=St.length;ve<Pe;ve++)if(ze=St[ve],E.format!==Di)if(ot!==null)if(Et){if(K)if(E.layerUpdates.size>0){let lt=jp(ze.width,ze.height,E.format,E.type);for(let it of E.layerUpdates){let bt=ze.data.subarray(it*lt/ze.data.BYTES_PER_ELEMENT,(it+1)*lt/ze.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ve,0,0,it,ze.width,ze.height,1,ot,bt)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ve,0,0,0,ze.width,ze.height,ke.depth,ot,ze.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ve,et,ze.width,ze.height,ke.depth,0,ze.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Et?K&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ve,0,0,0,ze.width,ze.height,ke.depth,ot,qe,ze.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ve,et,ze.width,ze.height,ke.depth,0,ot,qe,ze.data)}else{Et&&Lt&&t.texStorage2D(n.TEXTURE_2D,Ye,et,St[0].width,St[0].height);for(let ve=0,Pe=St.length;ve<Pe;ve++)ze=St[ve],E.format!==Di?ot!==null?Et?K&&t.compressedTexSubImage2D(n.TEXTURE_2D,ve,0,0,ze.width,ze.height,ot,ze.data):t.compressedTexImage2D(n.TEXTURE_2D,ve,et,ze.width,ze.height,0,ze.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Et?K&&t.texSubImage2D(n.TEXTURE_2D,ve,0,0,ze.width,ze.height,ot,qe,ze.data):t.texImage2D(n.TEXTURE_2D,ve,et,ze.width,ze.height,0,ot,qe,ze.data)}else if(E.isDataArrayTexture)if(Et){if(Lt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ye,et,ke.width,ke.height,ke.depth),K)if(E.layerUpdates.size>0){let ve=jp(ke.width,ke.height,E.format,E.type);for(let Pe of E.layerUpdates){let lt=ke.data.subarray(Pe*ve/ke.data.BYTES_PER_ELEMENT,(Pe+1)*ve/ke.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Pe,ke.width,ke.height,1,ot,qe,lt)}E.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ke.width,ke.height,ke.depth,ot,qe,ke.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,et,ke.width,ke.height,ke.depth,0,ot,qe,ke.data);else if(E.isData3DTexture)Et?(Lt&&t.texStorage3D(n.TEXTURE_3D,Ye,et,ke.width,ke.height,ke.depth),K&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ke.width,ke.height,ke.depth,ot,qe,ke.data)):t.texImage3D(n.TEXTURE_3D,0,et,ke.width,ke.height,ke.depth,0,ot,qe,ke.data);else if(E.isFramebufferTexture){if(Lt)if(Et)t.texStorage2D(n.TEXTURE_2D,Ye,et,ke.width,ke.height);else{let ve=ke.width,Pe=ke.height;for(let lt=0;lt<Ye;lt++)t.texImage2D(n.TEXTURE_2D,lt,et,ve,Pe,0,ot,qe,null),ve>>=1,Pe>>=1}}else if(St.length>0){if(Et&&Lt){let ve=Se(St[0]);t.texStorage2D(n.TEXTURE_2D,Ye,et,ve.width,ve.height)}for(let ve=0,Pe=St.length;ve<Pe;ve++)ze=St[ve],Et?K&&t.texSubImage2D(n.TEXTURE_2D,ve,0,0,ot,qe,ze):t.texImage2D(n.TEXTURE_2D,ve,et,ot,qe,ze);E.generateMipmaps=!1}else if(Et){if(Lt){let ve=Se(ke);t.texStorage2D(n.TEXTURE_2D,Ye,et,ve.width,ve.height)}K&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ot,qe,ke)}else t.texImage2D(n.TEXTURE_2D,0,et,ot,qe,ke);m(E)&&g(ge),Ze.__version=pe.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function N(L,E,G){if(E.image.length!==6)return;let ge=Be(L,E),_e=E.source;t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+G);let pe=i.get(_e);if(_e.version!==pe.__version||ge===!0){t.activeTexture(n.TEXTURE0+G);let Ze=Kt.getPrimaries(Kt.workingColorSpace),Ve=E.colorSpace===Cs?null:Kt.getPrimaries(E.colorSpace),Qe=E.colorSpace===Cs||Ze===Ve?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qe);let pt=E.isCompressedTexture||E.image[0].isCompressedTexture,ke=E.image[0]&&E.image[0].isDataTexture,ot=[];for(let Pe=0;Pe<6;Pe++)!pt&&!ke?ot[Pe]=v(E.image[Pe],!0,s.maxCubemapSize):ot[Pe]=ke?E.image[Pe].image:E.image[Pe],ot[Pe]=$e(E,ot[Pe]);let qe=ot[0],et=r.convert(E.format,E.colorSpace),ze=r.convert(E.type),St=x(E.internalFormat,et,ze,E.colorSpace),Et=E.isVideoTexture!==!0,Lt=pe.__version===void 0||ge===!0,K=_e.dataReady,Ye=T(E,qe);Ke(n.TEXTURE_CUBE_MAP,E);let ve;if(pt){Et&&Lt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ye,St,qe.width,qe.height);for(let Pe=0;Pe<6;Pe++){ve=ot[Pe].mipmaps;for(let lt=0;lt<ve.length;lt++){let it=ve[lt];E.format!==Di?et!==null?Et?K&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,lt,0,0,it.width,it.height,et,it.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,lt,St,it.width,it.height,0,it.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Et?K&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,lt,0,0,it.width,it.height,et,ze,it.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,lt,St,it.width,it.height,0,et,ze,it.data)}}}else{if(ve=E.mipmaps,Et&&Lt){ve.length>0&&Ye++;let Pe=Se(ot[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ye,St,Pe.width,Pe.height)}for(let Pe=0;Pe<6;Pe++)if(ke){Et?K&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,ot[Pe].width,ot[Pe].height,et,ze,ot[Pe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,St,ot[Pe].width,ot[Pe].height,0,et,ze,ot[Pe].data);for(let lt=0;lt<ve.length;lt++){let bt=ve[lt].image[Pe].image;Et?K&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,lt+1,0,0,bt.width,bt.height,et,ze,bt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,lt+1,St,bt.width,bt.height,0,et,ze,bt.data)}}else{Et?K&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,et,ze,ot[Pe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,St,et,ze,ot[Pe]);for(let lt=0;lt<ve.length;lt++){let it=ve[lt];Et?K&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,lt+1,0,0,et,ze,it.image[Pe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,lt+1,St,et,ze,it.image[Pe])}}}m(E)&&g(n.TEXTURE_CUBE_MAP),pe.__version=_e.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function ye(L,E,G,ge,_e,pe){let Ze=r.convert(G.format,G.colorSpace),Ve=r.convert(G.type),Qe=x(G.internalFormat,Ze,Ve,G.colorSpace),pt=i.get(E),ke=i.get(G);if(ke.__renderTarget=E,!pt.__hasExternalTextures){let ot=Math.max(1,E.width>>pe),qe=Math.max(1,E.height>>pe);_e===n.TEXTURE_3D||_e===n.TEXTURE_2D_ARRAY?t.texImage3D(_e,pe,Qe,ot,qe,E.depth,0,Ze,Ve,null):t.texImage2D(_e,pe,Qe,ot,qe,0,Ze,Ve,null)}t.bindFramebuffer(n.FRAMEBUFFER,L),re(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ge,_e,ke.__webglTexture,0,J(E)):(_e===n.TEXTURE_2D||_e>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&_e<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ge,_e,ke.__webglTexture,pe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function fe(L,E,G){if(n.bindRenderbuffer(n.RENDERBUFFER,L),E.depthBuffer){let ge=E.depthTexture,_e=ge&&ge.isDepthTexture?ge.type:null,pe=y(E.stencilBuffer,_e),Ze=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ve=J(E);re(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ve,pe,E.width,E.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ve,pe,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,pe,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ze,n.RENDERBUFFER,L)}else{let ge=E.textures;for(let _e=0;_e<ge.length;_e++){let pe=ge[_e],Ze=r.convert(pe.format,pe.colorSpace),Ve=r.convert(pe.type),Qe=x(pe.internalFormat,Ze,Ve,pe.colorSpace),pt=J(E);G&&re(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,pt,Qe,E.width,E.height):re(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pt,Qe,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Qe,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Le(L,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,L),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ge=i.get(E.depthTexture);ge.__renderTarget=E,(!ge.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),V(E.depthTexture,0);let _e=ge.__webglTexture,pe=J(E);if(E.depthTexture.format===va)re(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,_e,0,pe):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,_e,0);else if(E.depthTexture.format===Da)re(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,_e,0,pe):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,_e,0);else throw new Error("Unknown depthTexture format")}function Re(L){let E=i.get(L),G=L.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==L.depthTexture){let ge=L.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ge){let _e=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ge.removeEventListener("dispose",_e)};ge.addEventListener("dispose",_e),E.__depthDisposeCallback=_e}E.__boundDepthTexture=ge}if(L.depthTexture&&!E.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");let ge=L.texture.mipmaps;ge&&ge.length>0?Le(E.__webglFramebuffer[0],L):Le(E.__webglFramebuffer,L)}else if(G){E.__webglDepthbuffer=[];for(let ge=0;ge<6;ge++)if(t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[ge]),E.__webglDepthbuffer[ge]===void 0)E.__webglDepthbuffer[ge]=n.createRenderbuffer(),fe(E.__webglDepthbuffer[ge],L,!1);else{let _e=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=E.__webglDepthbuffer[ge];n.bindRenderbuffer(n.RENDERBUFFER,pe),n.framebufferRenderbuffer(n.FRAMEBUFFER,_e,n.RENDERBUFFER,pe)}}else{let ge=L.texture.mipmaps;if(ge&&ge.length>0?t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),fe(E.__webglDepthbuffer,L,!1);else{let _e=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,pe),n.framebufferRenderbuffer(n.FRAMEBUFFER,_e,n.RENDERBUFFER,pe)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function de(L,E,G){let ge=i.get(L);E!==void 0&&ye(ge.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&Re(L)}function Ce(L){let E=L.texture,G=i.get(L),ge=i.get(E);L.addEventListener("dispose",w);let _e=L.textures,pe=L.isWebGLCubeRenderTarget===!0,Ze=_e.length>1;if(Ze||(ge.__webglTexture===void 0&&(ge.__webglTexture=n.createTexture()),ge.__version=E.version,o.memory.textures++),pe){G.__webglFramebuffer=[];for(let Ve=0;Ve<6;Ve++)if(E.mipmaps&&E.mipmaps.length>0){G.__webglFramebuffer[Ve]=[];for(let Qe=0;Qe<E.mipmaps.length;Qe++)G.__webglFramebuffer[Ve][Qe]=n.createFramebuffer()}else G.__webglFramebuffer[Ve]=n.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){G.__webglFramebuffer=[];for(let Ve=0;Ve<E.mipmaps.length;Ve++)G.__webglFramebuffer[Ve]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(Ze)for(let Ve=0,Qe=_e.length;Ve<Qe;Ve++){let pt=i.get(_e[Ve]);pt.__webglTexture===void 0&&(pt.__webglTexture=n.createTexture(),o.memory.textures++)}if(L.samples>0&&re(L)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let Ve=0;Ve<_e.length;Ve++){let Qe=_e[Ve];G.__webglColorRenderbuffer[Ve]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[Ve]);let pt=r.convert(Qe.format,Qe.colorSpace),ke=r.convert(Qe.type),ot=x(Qe.internalFormat,pt,ke,Qe.colorSpace,L.isXRRenderTarget===!0),qe=J(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,qe,ot,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ve,n.RENDERBUFFER,G.__webglColorRenderbuffer[Ve])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),fe(G.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(pe){t.bindTexture(n.TEXTURE_CUBE_MAP,ge.__webglTexture),Ke(n.TEXTURE_CUBE_MAP,E);for(let Ve=0;Ve<6;Ve++)if(E.mipmaps&&E.mipmaps.length>0)for(let Qe=0;Qe<E.mipmaps.length;Qe++)ye(G.__webglFramebuffer[Ve][Qe],L,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,Qe);else ye(G.__webglFramebuffer[Ve],L,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0);m(E)&&g(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ze){for(let Ve=0,Qe=_e.length;Ve<Qe;Ve++){let pt=_e[Ve],ke=i.get(pt);t.bindTexture(n.TEXTURE_2D,ke.__webglTexture),Ke(n.TEXTURE_2D,pt),ye(G.__webglFramebuffer,L,pt,n.COLOR_ATTACHMENT0+Ve,n.TEXTURE_2D,0),m(pt)&&g(n.TEXTURE_2D)}t.unbindTexture()}else{let Ve=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Ve=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Ve,ge.__webglTexture),Ke(Ve,E),E.mipmaps&&E.mipmaps.length>0)for(let Qe=0;Qe<E.mipmaps.length;Qe++)ye(G.__webglFramebuffer[Qe],L,E,n.COLOR_ATTACHMENT0,Ve,Qe);else ye(G.__webglFramebuffer,L,E,n.COLOR_ATTACHMENT0,Ve,0);m(E)&&g(Ve),t.unbindTexture()}L.depthBuffer&&Re(L)}function ce(L){let E=L.textures;for(let G=0,ge=E.length;G<ge;G++){let _e=E[G];if(m(_e)){let pe=_(L),Ze=i.get(_e).__webglTexture;t.bindTexture(pe,Ze),g(pe),t.unbindTexture()}}}let Ae=[],P=[];function Z(L){if(L.samples>0){if(re(L)===!1){let E=L.textures,G=L.width,ge=L.height,_e=n.COLOR_BUFFER_BIT,pe=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ze=i.get(L),Ve=E.length>1;if(Ve)for(let pt=0;pt<E.length;pt++)t.bindFramebuffer(n.FRAMEBUFFER,Ze.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ze.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ze.__webglMultisampledFramebuffer);let Qe=L.texture.mipmaps;Qe&&Qe.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ze.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ze.__webglFramebuffer);for(let pt=0;pt<E.length;pt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(_e|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(_e|=n.STENCIL_BUFFER_BIT)),Ve){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ze.__webglColorRenderbuffer[pt]);let ke=i.get(E[pt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ke,0)}n.blitFramebuffer(0,0,G,ge,0,0,G,ge,_e,n.NEAREST),l===!0&&(Ae.length=0,P.length=0,Ae.push(n.COLOR_ATTACHMENT0+pt),L.depthBuffer&&L.resolveDepthBuffer===!1&&(Ae.push(pe),P.push(pe),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,P)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ae))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Ve)for(let pt=0;pt<E.length;pt++){t.bindFramebuffer(n.FRAMEBUFFER,Ze.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.RENDERBUFFER,Ze.__webglColorRenderbuffer[pt]);let ke=i.get(E[pt]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ze.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.TEXTURE_2D,ke,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ze.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){let E=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function J(L){return Math.min(s.maxSamples,L.samples)}function re(L){let E=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function q(L){let E=o.render.frame;c.get(L)!==E&&(c.set(L,E),L.update())}function $e(L,E){let G=L.colorSpace,ge=L.format,_e=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||G!==or&&G!==Cs&&(Kt.getTransfer(G)===hn?(ge!==Di||_e!==As)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),E}function Se(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(h.width=L.naturalWidth||L.width,h.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(h.width=L.displayWidth,h.height=L.displayHeight):(h.width=L.width,h.height=L.height),h}this.allocateTextureUnit=I,this.resetTextureUnits=k,this.setTexture2D=V,this.setTexture2DArray=H,this.setTexture3D=ae,this.setTextureCube=z,this.rebindTextures=de,this.setupRenderTarget=Ce,this.updateRenderTargetMipmap=ce,this.updateMultisampleRenderTarget=Z,this.setupDepthRenderbuffer=Re,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=re}function ww(n,e){function t(i,s=Cs){let r,o=Kt.getTransfer(s);if(i===As)return n.UNSIGNED_BYTE;if(i===Ef)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Cf)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Np)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Fp)return n.BYTE;if(i===Up)return n.SHORT;if(i===Ia)return n.UNSIGNED_SHORT;if(i===Af)return n.INT;if(i===Ur)return n.UNSIGNED_INT;if(i===Es)return n.FLOAT;if(i===Li)return n.HALF_FLOAT;if(i===Bp)return n.ALPHA;if(i===Op)return n.RGB;if(i===Di)return n.RGBA;if(i===va)return n.DEPTH_COMPONENT;if(i===Da)return n.DEPTH_STENCIL;if(i===Rf)return n.RED;if(i===Pf)return n.RED_INTEGER;if(i===zp)return n.RG;if(i===If)return n.RG_INTEGER;if(i===Lf)return n.RGBA_INTEGER;if(i===lc||i===cc||i===hc||i===fc)if(o===hn)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===lc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===cc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===hc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===fc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===lc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===cc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===hc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===fc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Df||i===kf||i===Ff||i===Uf)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Df)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===kf)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ff)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Uf)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Nf||i===Bf||i===Of)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Nf||i===Bf)return o===hn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Of)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===zf||i===Vf||i===Hf||i===Gf||i===Wf||i===Xf||i===qf||i===Yf||i===$f||i===Kf||i===Zf||i===jf||i===Jf||i===Qf)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===zf)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Vf)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Hf)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Gf)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Wf)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Xf)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===qf)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Yf)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===$f)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Kf)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Zf)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===jf)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Jf)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Qf)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===uc||i===eu||i===tu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===uc)return o===hn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===eu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===tu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Vp||i===nu||i===iu||i===su)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===uc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===nu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===iu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===su)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===La?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Tw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Aw=`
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

}`,hm=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new Mi,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Ut({vertexShader:Tw,fragmentShader:Aw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new sn(new jt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},fm=class extends ar{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,h=null,c=null,f=null,u=null,d=null,p=null,v=new hm,m=t.getContextAttributes(),g=null,_=null,x=[],y=[],T=new Ne,b=null,w=new si;w.viewport=new an;let A=new si;A.viewport=new an;let S=[w,A],M=new rf,R=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(te){let N=x[te];return N===void 0&&(N=new ba,x[te]=N),N.getTargetRaySpace()},this.getControllerGrip=function(te){let N=x[te];return N===void 0&&(N=new ba,x[te]=N),N.getGripSpace()},this.getHand=function(te){let N=x[te];return N===void 0&&(N=new ba,x[te]=N),N.getHandSpace()};function I(te){let N=y.indexOf(te.inputSource);if(N===-1)return;let ye=x[N];ye!==void 0&&(ye.update(te.inputSource,te.frame,h||o),ye.dispatchEvent({type:te.type,data:te.inputSource}))}function F(){s.removeEventListener("select",I),s.removeEventListener("selectstart",I),s.removeEventListener("selectend",I),s.removeEventListener("squeeze",I),s.removeEventListener("squeezestart",I),s.removeEventListener("squeezeend",I),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",V);for(let te=0;te<x.length;te++){let N=y[te];N!==null&&(y[te]=null,x[te].disconnect(N))}R=null,k=null,v.reset(),e.setRenderTarget(g),d=null,u=null,f=null,s=null,_=null,Be.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(te){r=te,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(te){a=te,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(te){h=te},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(te){if(s=te,s!==null){if(g=e.getRenderTarget(),s.addEventListener("select",I),s.addEventListener("selectstart",I),s.addEventListener("selectend",I),s.addEventListener("squeeze",I),s.addEventListener("squeezestart",I),s.addEventListener("squeezeend",I),s.addEventListener("end",F),s.addEventListener("inputsourceschange",V),m.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(T),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let ye=null,fe=null,Le=null;m.depth&&(Le=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ye=m.stencil?Da:va,fe=m.stencil?La:Ur);let Re={colorFormat:t.RGBA8,depthFormat:Le,scaleFactor:r};f=new XRWebGLBinding(s,t),u=f.createProjectionLayer(Re),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),_=new Hn(u.textureWidth,u.textureHeight,{format:Di,type:As,depthTexture:new Ol(u.textureWidth,u.textureHeight,fe,void 0,void 0,void 0,void 0,void 0,void 0,ye),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let ye={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ye),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Hn(d.framebufferWidth,d.framebufferHeight,{format:Di,type:As,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),h=null,o=await s.requestReferenceSpace(a),Be.setContext(s),Be.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function V(te){for(let N=0;N<te.removed.length;N++){let ye=te.removed[N],fe=y.indexOf(ye);fe>=0&&(y[fe]=null,x[fe].disconnect(ye))}for(let N=0;N<te.added.length;N++){let ye=te.added[N],fe=y.indexOf(ye);if(fe===-1){for(let Re=0;Re<x.length;Re++)if(Re>=y.length){y.push(ye),fe=Re;break}else if(y[Re]===null){y[Re]=ye,fe=Re;break}if(fe===-1)break}let Le=x[fe];Le&&Le.connect(ye)}}let H=new O,ae=new O;function z(te,N,ye){H.setFromMatrixPosition(N.matrixWorld),ae.setFromMatrixPosition(ye.matrixWorld);let fe=H.distanceTo(ae),Le=N.projectionMatrix.elements,Re=ye.projectionMatrix.elements,de=Le[14]/(Le[10]-1),Ce=Le[14]/(Le[10]+1),ce=(Le[9]+1)/Le[5],Ae=(Le[9]-1)/Le[5],P=(Le[8]-1)/Le[0],Z=(Re[8]+1)/Re[0],J=de*P,re=de*Z,q=fe/(-P+Z),$e=q*-P;if(N.matrixWorld.decompose(te.position,te.quaternion,te.scale),te.translateX($e),te.translateZ(q),te.matrixWorld.compose(te.position,te.quaternion,te.scale),te.matrixWorldInverse.copy(te.matrixWorld).invert(),Le[10]===-1)te.projectionMatrix.copy(N.projectionMatrix),te.projectionMatrixInverse.copy(N.projectionMatrixInverse);else{let Se=de+q,L=Ce+q,E=J-$e,G=re+(fe-$e),ge=ce*Ce/L*Se,_e=Ae*Ce/L*Se;te.projectionMatrix.makePerspective(E,G,ge,_e,Se,L),te.projectionMatrixInverse.copy(te.projectionMatrix).invert()}}function ie(te,N){N===null?te.matrixWorld.copy(te.matrix):te.matrixWorld.multiplyMatrices(N.matrixWorld,te.matrix),te.matrixWorldInverse.copy(te.matrixWorld).invert()}this.updateCamera=function(te){if(s===null)return;let N=te.near,ye=te.far;v.texture!==null&&(v.depthNear>0&&(N=v.depthNear),v.depthFar>0&&(ye=v.depthFar)),M.near=A.near=w.near=N,M.far=A.far=w.far=ye,(R!==M.near||k!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),R=M.near,k=M.far),w.layers.mask=te.layers.mask|2,A.layers.mask=te.layers.mask|4,M.layers.mask=w.layers.mask|A.layers.mask;let fe=te.parent,Le=M.cameras;ie(M,fe);for(let Re=0;Re<Le.length;Re++)ie(Le[Re],fe);Le.length===2?z(M,w,A):M.projectionMatrix.copy(w.projectionMatrix),ue(te,M,fe)};function ue(te,N,ye){ye===null?te.matrix.copy(N.matrixWorld):(te.matrix.copy(ye.matrixWorld),te.matrix.invert(),te.matrix.multiply(N.matrixWorld)),te.matrix.decompose(te.position,te.quaternion,te.scale),te.updateMatrixWorld(!0),te.projectionMatrix.copy(N.projectionMatrix),te.projectionMatrixInverse.copy(N.projectionMatrixInverse),te.isPerspectiveCamera&&(te.fov=xa*2*Math.atan(1/te.projectionMatrix.elements[5]),te.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(te){l=te,u!==null&&(u.fixedFoveation=te),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=te)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(M)};let Te=null;function Ke(te,N){if(c=N.getViewerPose(h||o),p=N,c!==null){let ye=c.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let fe=!1;ye.length!==M.cameras.length&&(M.cameras.length=0,fe=!0);for(let de=0;de<ye.length;de++){let Ce=ye[de],ce=null;if(d!==null)ce=d.getViewport(Ce);else{let P=f.getViewSubImage(u,Ce);ce=P.viewport,de===0&&(e.setRenderTargetTextures(_,P.colorTexture,P.depthStencilTexture),e.setRenderTarget(_))}let Ae=S[de];Ae===void 0&&(Ae=new si,Ae.layers.enable(de),Ae.viewport=new an,S[de]=Ae),Ae.matrix.fromArray(Ce.transform.matrix),Ae.matrix.decompose(Ae.position,Ae.quaternion,Ae.scale),Ae.projectionMatrix.fromArray(Ce.projectionMatrix),Ae.projectionMatrixInverse.copy(Ae.projectionMatrix).invert(),Ae.viewport.set(ce.x,ce.y,ce.width,ce.height),de===0&&(M.matrix.copy(Ae.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),fe===!0&&M.cameras.push(Ae)}let Le=s.enabledFeatures;if(Le&&Le.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&f){let de=f.getDepthInformation(ye[0]);de&&de.isValid&&de.texture&&v.init(e,de,s.renderState)}}for(let ye=0;ye<x.length;ye++){let fe=y[ye],Le=x[ye];fe!==null&&Le!==void 0&&Le.update(fe,N,h||o)}Te&&Te(te,N),N.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:N}),p=null}let Be=new j1;Be.setAnimationLoop(Ke),this.setAnimationLoop=function(te){Te=te},this.dispose=function(){}}},Co=new Gi,Ew=new ln;function Cw(n,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,Yp(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,_,x,y){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(m,g):g.isMeshToonMaterial?(r(m,g),f(m,g)):g.isMeshPhongMaterial?(r(m,g),c(m,g)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&d(m,g,y)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,_,x):g.isSpriteMaterial?h(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Si&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Si&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let _=e.get(g),x=_.envMap,y=_.envMapRotation;x&&(m.envMap.value=x,Co.copy(y),Co.x*=-1,Co.y*=-1,Co.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Co.y*=-1,Co.z*=-1),m.envMapRotation.value.setFromMatrix4(Ew.makeRotationFromEuler(Co)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,_,x){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=x*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,_){m.ior.value=g.ior,g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Si&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){let _=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Rw(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,x){let y=x.program;i.uniformBlockBinding(_,y)}function h(_,x){let y=s[_.id];y===void 0&&(p(_),y=c(_),s[_.id]=y,_.addEventListener("dispose",m));let T=x.program;i.updateUBOMapping(_,T);let b=e.render.frame;r[_.id]!==b&&(u(_),r[_.id]=b)}function c(_){let x=f();_.__bindingPointIndex=x;let y=n.createBuffer(),T=_.__size,b=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,T,b),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,x,y),y}function f(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(_){let x=s[_.id],y=_.uniforms,T=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let b=0,w=y.length;b<w;b++){let A=Array.isArray(y[b])?y[b]:[y[b]];for(let S=0,M=A.length;S<M;S++){let R=A[S];if(d(R,b,S,T)===!0){let k=R.__offset,I=Array.isArray(R.value)?R.value:[R.value],F=0;for(let V=0;V<I.length;V++){let H=I[V],ae=v(H);typeof H=="number"||typeof H=="boolean"?(R.__data[0]=H,n.bufferSubData(n.UNIFORM_BUFFER,k+F,R.__data)):H.isMatrix3?(R.__data[0]=H.elements[0],R.__data[1]=H.elements[1],R.__data[2]=H.elements[2],R.__data[3]=0,R.__data[4]=H.elements[3],R.__data[5]=H.elements[4],R.__data[6]=H.elements[5],R.__data[7]=0,R.__data[8]=H.elements[6],R.__data[9]=H.elements[7],R.__data[10]=H.elements[8],R.__data[11]=0):(H.toArray(R.__data,F),F+=ae.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,k,R.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(_,x,y,T){let b=_.value,w=x+"_"+y;if(T[w]===void 0)return typeof b=="number"||typeof b=="boolean"?T[w]=b:T[w]=b.clone(),!0;{let A=T[w];if(typeof b=="number"||typeof b=="boolean"){if(A!==b)return T[w]=b,!0}else if(A.equals(b)===!1)return A.copy(b),!0}return!1}function p(_){let x=_.uniforms,y=0,T=16;for(let w=0,A=x.length;w<A;w++){let S=Array.isArray(x[w])?x[w]:[x[w]];for(let M=0,R=S.length;M<R;M++){let k=S[M],I=Array.isArray(k.value)?k.value:[k.value];for(let F=0,V=I.length;F<V;F++){let H=I[F],ae=v(H),z=y%T,ie=z%ae.boundary,ue=z+ie;y+=ie,ue!==0&&T-ue<ae.storage&&(y+=T-ue),k.__data=new Float32Array(ae.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=y,y+=ae.storage}}}let b=y%T;return b>0&&(y+=T-b),_.__size=y,_.__cache={},this}function v(_){let x={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(x.boundary=4,x.storage=4):_.isVector2?(x.boundary=8,x.storage=8):_.isVector3||_.isColor?(x.boundary=16,x.storage=12):_.isVector4?(x.boundary=16,x.storage=16):_.isMatrix3?(x.boundary=48,x.storage=48):_.isMatrix4?(x.boundary=64,x.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),x}function m(_){let x=_.target;x.removeEventListener("dispose",m);let y=o.indexOf(x.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function g(){for(let _ in s)n.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:l,update:h,dispose:g}}var lu=class{constructor(e={}){let{canvas:t=x1(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let p=new Uint32Array(4),v=new Int32Array(4),m=null,g=null,_=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ts,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,T=!1;this._outputColorSpace=Cn;let b=0,w=0,A=null,S=-1,M=null,R=new an,k=new an,I=null,F=new ft(0),V=0,H=t.width,ae=t.height,z=1,ie=null,ue=null,Te=new an(0,0,H,ae),Ke=new an(0,0,H,ae),Be=!1,te=new wa,N=!1,ye=!1,fe=new ln,Le=new ln,Re=new O,de=new an,Ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ce=!1;function Ae(){return A===null?z:1}let P=i;function Z(C,B){return t.getContext(C,B)}try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"176"}`),t.addEventListener("webglcontextlost",Pe,!1),t.addEventListener("webglcontextrestored",lt,!1),t.addEventListener("webglcontextcreationerror",it,!1),P===null){let B="webgl2";if(P=Z(B,C),P===null)throw Z(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let J,re,q,$e,Se,L,E,G,ge,_e,pe,Ze,Ve,Qe,pt,ke,ot,qe,et,ze,St,Et,Lt,K;function Ye(){J=new YS(P),J.init(),Et=new ww(P,J),re=new zS(P,J,e,Et),q=new bw(P,J),re.reverseDepthBuffer&&u&&q.buffers.depth.setReversed(!0),$e=new ZS(P),Se=new cw,L=new Sw(P,J,q,Se,re,Et,$e),E=new HS(y),G=new qS(y),ge=new nM(P),Lt=new BS(P,ge),_e=new $S(P,ge,$e,Lt),pe=new JS(P,_e,ge,$e),et=new jS(P,re,L),ke=new VS(Se),Ze=new lw(y,E,G,J,re,Lt,ke),Ve=new Cw(y,Se),Qe=new fw,pt=new vw(J),qe=new NS(y,E,G,q,pe,d,l),ot=new _w(y,pe,re),K=new Rw(P,$e,re,q),ze=new OS(P,J,$e),St=new KS(P,J,$e),$e.programs=Ze.programs,y.capabilities=re,y.extensions=J,y.properties=Se,y.renderLists=Qe,y.shadowMap=ot,y.state=q,y.info=$e}Ye();let ve=new fm(y,P);this.xr=ve,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let C=J.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=J.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(C){C!==void 0&&(z=C,this.setSize(H,ae,!1))},this.getSize=function(C){return C.set(H,ae)},this.setSize=function(C,B,ee=!0){if(ve.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=C,ae=B,t.width=Math.floor(C*z),t.height=Math.floor(B*z),ee===!0&&(t.style.width=C+"px",t.style.height=B+"px"),this.setViewport(0,0,C,B)},this.getDrawingBufferSize=function(C){return C.set(H*z,ae*z).floor()},this.setDrawingBufferSize=function(C,B,ee){H=C,ae=B,z=ee,t.width=Math.floor(C*ee),t.height=Math.floor(B*ee),this.setViewport(0,0,C,B)},this.getCurrentViewport=function(C){return C.copy(R)},this.getViewport=function(C){return C.copy(Te)},this.setViewport=function(C,B,ee,oe){C.isVector4?Te.set(C.x,C.y,C.z,C.w):Te.set(C,B,ee,oe),q.viewport(R.copy(Te).multiplyScalar(z).round())},this.getScissor=function(C){return C.copy(Ke)},this.setScissor=function(C,B,ee,oe){C.isVector4?Ke.set(C.x,C.y,C.z,C.w):Ke.set(C,B,ee,oe),q.scissor(k.copy(Ke).multiplyScalar(z).round())},this.getScissorTest=function(){return Be},this.setScissorTest=function(C){q.setScissorTest(Be=C)},this.setOpaqueSort=function(C){ie=C},this.setTransparentSort=function(C){ue=C},this.getClearColor=function(C){return C.copy(qe.getClearColor())},this.setClearColor=function(){qe.setClearColor(...arguments)},this.getClearAlpha=function(){return qe.getClearAlpha()},this.setClearAlpha=function(){qe.setClearAlpha(...arguments)},this.clear=function(C=!0,B=!0,ee=!0){let oe=0;if(C){let $=!1;if(A!==null){let xe=A.texture.format;$=xe===Lf||xe===If||xe===Pf}if($){let xe=A.texture.type,He=xe===As||xe===Ur||xe===Ia||xe===La||xe===Ef||xe===Cf,tt=qe.getClearColor(),st=qe.getClearAlpha(),vt=tt.r,yt=tt.g,at=tt.b;He?(p[0]=vt,p[1]=yt,p[2]=at,p[3]=st,P.clearBufferuiv(P.COLOR,0,p)):(v[0]=vt,v[1]=yt,v[2]=at,v[3]=st,P.clearBufferiv(P.COLOR,0,v))}else oe|=P.COLOR_BUFFER_BIT}B&&(oe|=P.DEPTH_BUFFER_BIT),ee&&(oe|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(oe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Pe,!1),t.removeEventListener("webglcontextrestored",lt,!1),t.removeEventListener("webglcontextcreationerror",it,!1),qe.dispose(),Qe.dispose(),pt.dispose(),Se.dispose(),E.dispose(),G.dispose(),pe.dispose(),Lt.dispose(),K.dispose(),Ze.dispose(),ve.dispose(),ve.removeEventListener("sessionstart",De),ve.removeEventListener("sessionend",me),Me.stop()};function Pe(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function lt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let C=$e.autoReset,B=ot.enabled,ee=ot.autoUpdate,oe=ot.needsUpdate,$=ot.type;Ye(),$e.autoReset=C,ot.enabled=B,ot.autoUpdate=ee,ot.needsUpdate=oe,ot.type=$}function it(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function bt(C){let B=C.target;B.removeEventListener("dispose",bt),vn(B)}function vn(C){Mn(C),Se.remove(C)}function Mn(C){let B=Se.get(C).programs;B!==void 0&&(B.forEach(function(ee){Ze.releaseProgram(ee)}),C.isShaderMaterial&&Ze.releaseShaderCache(C))}this.renderBufferDirect=function(C,B,ee,oe,$,xe){B===null&&(B=Ce);let He=$.isMesh&&$.matrixWorld.determinant()<0,tt=Xe(C,B,ee,oe,$);q.setMaterial(oe,He);let st=ee.index,vt=1;if(oe.wireframe===!0){if(st=_e.getWireframeAttribute(ee),st===void 0)return;vt=2}let yt=ee.drawRange,at=ee.attributes.position,Dt=yt.start*vt,Xt=(yt.start+yt.count)*vt;xe!==null&&(Dt=Math.max(Dt,xe.start*vt),Xt=Math.min(Xt,(xe.start+xe.count)*vt)),st!==null?(Dt=Math.max(Dt,0),Xt=Math.min(Xt,st.count)):at!=null&&(Dt=Math.max(Dt,0),Xt=Math.min(Xt,at.count));let tn=Xt-Dt;if(tn<0||tn===1/0)return;Lt.setup($,oe,tt,ee,st);let mt,ht=ze;if(st!==null&&(mt=ge.get(st),ht=St,ht.setIndex(mt)),$.isMesh)oe.wireframe===!0?(q.setLineWidth(oe.wireframeLinewidth*Ae()),ht.setMode(P.LINES)):ht.setMode(P.TRIANGLES);else if($.isLine){let Ie=oe.linewidth;Ie===void 0&&(Ie=1),q.setLineWidth(Ie*Ae()),$.isLineSegments?ht.setMode(P.LINES):$.isLineLoop?ht.setMode(P.LINE_LOOP):ht.setMode(P.LINE_STRIP)}else $.isPoints?ht.setMode(P.POINTS):$.isSprite&&ht.setMode(P.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)dc("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ht.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(J.get("WEBGL_multi_draw"))ht.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let Ie=$._multiDrawStarts,Ot=$._multiDrawCounts,dt=$._multiDrawCount,ii=st?ge.get(st).bytesPerElement:1,Xn=Se.get(oe).currentProgram.getUniforms();for(let En=0;En<dt;En++)Xn.setValue(P,"_gl_DrawID",En),ht.render(Ie[En]/ii,Ot[En])}else if($.isInstancedMesh)ht.renderInstances(Dt,tn,$.count);else if(ee.isInstancedBufferGeometry){let Ie=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,Ot=Math.min(ee.instanceCount,Ie);ht.renderInstances(Dt,tn,Ot)}else ht.render(Dt,tn)};function Gt(C,B,ee){C.transparent===!0&&C.side===Pn&&C.forceSinglePass===!1?(C.side=Si,C.needsUpdate=!0,Q(C,B,ee),C.side=_s,C.needsUpdate=!0,Q(C,B,ee),C.side=Pn):Q(C,B,ee)}this.compile=function(C,B,ee=null){ee===null&&(ee=C),g=pt.get(ee),g.init(B),x.push(g),ee.traverseVisible(function($){$.isLight&&$.layers.test(B.layers)&&(g.pushLight($),$.castShadow&&g.pushShadow($))}),C!==ee&&C.traverseVisible(function($){$.isLight&&$.layers.test(B.layers)&&(g.pushLight($),$.castShadow&&g.pushShadow($))}),g.setupLights();let oe=new Set;return C.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let xe=$.material;if(xe)if(Array.isArray(xe))for(let He=0;He<xe.length;He++){let tt=xe[He];Gt(tt,ee,$),oe.add(tt)}else Gt(xe,ee,$),oe.add(xe)}),g=x.pop(),oe},this.compileAsync=function(C,B,ee=null){let oe=this.compile(C,B,ee);return new Promise($=>{function xe(){if(oe.forEach(function(He){Se.get(He).currentProgram.isReady()&&oe.delete(He)}),oe.size===0){$(C);return}setTimeout(xe,10)}J.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let Y=null;function we(C){Y&&Y(C)}function De(){Me.stop()}function me(){Me.start()}let Me=new j1;Me.setAnimationLoop(we),typeof self<"u"&&Me.setContext(self),this.setAnimationLoop=function(C){Y=C,ve.setAnimationLoop(C),C===null?Me.stop():Me.start()},ve.addEventListener("sessionstart",De),ve.addEventListener("sessionend",me),this.render=function(C,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ve.enabled===!0&&ve.isPresenting===!0&&(ve.cameraAutoUpdate===!0&&ve.updateCamera(B),B=ve.getCamera()),C.isScene===!0&&C.onBeforeRender(y,C,B,A),g=pt.get(C,x.length),g.init(B),x.push(g),Le.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),te.setFromProjectionMatrix(Le),ye=this.localClippingEnabled,N=ke.init(this.clippingPlanes,ye),m=Qe.get(C,_.length),m.init(),_.push(m),ve.enabled===!0&&ve.isPresenting===!0){let xe=y.xr.getDepthSensingMesh();xe!==null&&je(xe,B,-1/0,y.sortObjects)}je(C,B,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(ie,ue),ce=ve.enabled===!1||ve.isPresenting===!1||ve.hasDepthSensing()===!1,ce&&qe.addToRenderList(m,C),this.info.render.frame++,N===!0&&ke.beginShadows();let ee=g.state.shadowsArray;ot.render(ee,C,B),N===!0&&ke.endShadows(),this.info.autoReset===!0&&this.info.reset();let oe=m.opaque,$=m.transmissive;if(g.setupLights(),B.isArrayCamera){let xe=B.cameras;if($.length>0)for(let He=0,tt=xe.length;He<tt;He++){let st=xe[He];Oe(oe,$,C,st)}ce&&qe.render(C);for(let He=0,tt=xe.length;He<tt;He++){let st=xe[He];Fe(m,C,st,st.viewport)}}else $.length>0&&Oe(oe,$,C,B),ce&&qe.render(C),Fe(m,C,B);A!==null&&w===0&&(L.updateMultisampleRenderTarget(A),L.updateRenderTargetMipmap(A)),C.isScene===!0&&C.onAfterRender(y,C,B),Lt.resetDefaultState(),S=-1,M=null,x.pop(),x.length>0?(g=x[x.length-1],N===!0&&ke.setGlobalState(y.clippingPlanes,g.state.camera)):g=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function je(C,B,ee,oe){if(C.visible===!1)return;if(C.layers.test(B.layers)){if(C.isGroup)ee=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(B);else if(C.isLight)g.pushLight(C),C.castShadow&&g.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||te.intersectsSprite(C)){oe&&de.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Le);let He=pe.update(C),tt=C.material;tt.visible&&m.push(C,He,tt,ee,de.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||te.intersectsObject(C))){let He=pe.update(C),tt=C.material;if(oe&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),de.copy(C.boundingSphere.center)):(He.boundingSphere===null&&He.computeBoundingSphere(),de.copy(He.boundingSphere.center)),de.applyMatrix4(C.matrixWorld).applyMatrix4(Le)),Array.isArray(tt)){let st=He.groups;for(let vt=0,yt=st.length;vt<yt;vt++){let at=st[vt],Dt=tt[at.materialIndex];Dt&&Dt.visible&&m.push(C,He,Dt,ee,de.z,at)}}else tt.visible&&m.push(C,He,tt,ee,de.z,null)}}let xe=C.children;for(let He=0,tt=xe.length;He<tt;He++)je(xe[He],B,ee,oe)}function Fe(C,B,ee,oe){let $=C.opaque,xe=C.transmissive,He=C.transparent;g.setupLightsView(ee),N===!0&&ke.setGlobalState(y.clippingPlanes,ee),oe&&q.viewport(R.copy(oe)),$.length>0&&D($,B,ee),xe.length>0&&D(xe,B,ee),He.length>0&&D(He,B,ee),q.buffers.depth.setTest(!0),q.buffers.depth.setMask(!0),q.buffers.color.setMask(!0),q.setPolygonOffset(!1)}function Oe(C,B,ee,oe){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[oe.id]===void 0&&(g.state.transmissionRenderTarget[oe.id]=new Hn(1,1,{generateMipmaps:!0,type:J.has("EXT_color_buffer_half_float")||J.has("EXT_color_buffer_float")?Li:As,minFilter:ns,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Kt.workingColorSpace}));let xe=g.state.transmissionRenderTarget[oe.id],He=oe.viewport||R;xe.setSize(He.z*y.transmissionResolutionScale,He.w*y.transmissionResolutionScale);let tt=y.getRenderTarget();y.setRenderTarget(xe),y.getClearColor(F),V=y.getClearAlpha(),V<1&&y.setClearColor(16777215,.5),y.clear(),ce&&qe.render(ee);let st=y.toneMapping;y.toneMapping=Ts;let vt=oe.viewport;if(oe.viewport!==void 0&&(oe.viewport=void 0),g.setupLightsView(oe),N===!0&&ke.setGlobalState(y.clippingPlanes,oe),D(C,ee,oe),L.updateMultisampleRenderTarget(xe),L.updateRenderTargetMipmap(xe),J.has("WEBGL_multisampled_render_to_texture")===!1){let yt=!1;for(let at=0,Dt=B.length;at<Dt;at++){let Xt=B[at],tn=Xt.object,mt=Xt.geometry,ht=Xt.material,Ie=Xt.group;if(ht.side===Pn&&tn.layers.test(oe.layers)){let Ot=ht.side;ht.side=Si,ht.needsUpdate=!0,ne(tn,ee,oe,mt,ht,Ie),ht.side=Ot,ht.needsUpdate=!0,yt=!0}}yt===!0&&(L.updateMultisampleRenderTarget(xe),L.updateRenderTargetMipmap(xe))}y.setRenderTarget(tt),y.setClearColor(F,V),vt!==void 0&&(oe.viewport=vt),y.toneMapping=st}function D(C,B,ee){let oe=B.isScene===!0?B.overrideMaterial:null;for(let $=0,xe=C.length;$<xe;$++){let He=C[$],tt=He.object,st=He.geometry,vt=He.group,yt=He.material;yt.allowOverride===!0&&oe!==null&&(yt=oe),tt.layers.test(ee.layers)&&ne(tt,B,ee,st,yt,vt)}}function ne(C,B,ee,oe,$,xe){C.onBeforeRender(y,B,ee,oe,$,xe),C.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),$.onBeforeRender(y,B,ee,oe,C,xe),$.transparent===!0&&$.side===Pn&&$.forceSinglePass===!1?($.side=Si,$.needsUpdate=!0,y.renderBufferDirect(ee,B,oe,$,C,xe),$.side=_s,$.needsUpdate=!0,y.renderBufferDirect(ee,B,oe,$,C,xe),$.side=Pn):y.renderBufferDirect(ee,B,oe,$,C,xe),C.onAfterRender(y,B,ee,oe,$,xe)}function Q(C,B,ee){B.isScene!==!0&&(B=Ce);let oe=Se.get(C),$=g.state.lights,xe=g.state.shadowsArray,He=$.state.version,tt=Ze.getParameters(C,$.state,xe,B,ee),st=Ze.getProgramCacheKey(tt),vt=oe.programs;oe.environment=C.isMeshStandardMaterial?B.environment:null,oe.fog=B.fog,oe.envMap=(C.isMeshStandardMaterial?G:E).get(C.envMap||oe.environment),oe.envMapRotation=oe.environment!==null&&C.envMap===null?B.environmentRotation:C.envMapRotation,vt===void 0&&(C.addEventListener("dispose",bt),vt=new Map,oe.programs=vt);let yt=vt.get(st);if(yt!==void 0){if(oe.currentProgram===yt&&oe.lightsStateVersion===He)return Ee(C,tt),yt}else tt.uniforms=Ze.getUniforms(C),C.onBeforeCompile(tt,y),yt=Ze.acquireProgram(tt,st),vt.set(st,yt),oe.uniforms=tt.uniforms;let at=oe.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(at.clippingPlanes=ke.uniform),Ee(C,tt),oe.needsLights=Ue(C),oe.lightsStateVersion=He,oe.needsLights&&(at.ambientLightColor.value=$.state.ambient,at.lightProbe.value=$.state.probe,at.directionalLights.value=$.state.directional,at.directionalLightShadows.value=$.state.directionalShadow,at.spotLights.value=$.state.spot,at.spotLightShadows.value=$.state.spotShadow,at.rectAreaLights.value=$.state.rectArea,at.ltc_1.value=$.state.rectAreaLTC1,at.ltc_2.value=$.state.rectAreaLTC2,at.pointLights.value=$.state.point,at.pointLightShadows.value=$.state.pointShadow,at.hemisphereLights.value=$.state.hemi,at.directionalShadowMap.value=$.state.directionalShadowMap,at.directionalShadowMatrix.value=$.state.directionalShadowMatrix,at.spotShadowMap.value=$.state.spotShadowMap,at.spotLightMatrix.value=$.state.spotLightMatrix,at.spotLightMap.value=$.state.spotLightMap,at.pointShadowMap.value=$.state.pointShadowMap,at.pointShadowMatrix.value=$.state.pointShadowMatrix),oe.currentProgram=yt,oe.uniformsList=null,yt}function se(C){if(C.uniformsList===null){let B=C.currentProgram.getUniforms();C.uniformsList=Na.seqWithValue(B.seq,C.uniforms)}return C.uniformsList}function Ee(C,B){let ee=Se.get(C);ee.outputColorSpace=B.outputColorSpace,ee.batching=B.batching,ee.batchingColor=B.batchingColor,ee.instancing=B.instancing,ee.instancingColor=B.instancingColor,ee.instancingMorph=B.instancingMorph,ee.skinning=B.skinning,ee.morphTargets=B.morphTargets,ee.morphNormals=B.morphNormals,ee.morphColors=B.morphColors,ee.morphTargetsCount=B.morphTargetsCount,ee.numClippingPlanes=B.numClippingPlanes,ee.numIntersection=B.numClipIntersection,ee.vertexAlphas=B.vertexAlphas,ee.vertexTangents=B.vertexTangents,ee.toneMapping=B.toneMapping}function Xe(C,B,ee,oe,$){B.isScene!==!0&&(B=Ce),L.resetTextureUnits();let xe=B.fog,He=oe.isMeshStandardMaterial?B.environment:null,tt=A===null?y.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:or,st=(oe.isMeshStandardMaterial?G:E).get(oe.envMap||He),vt=oe.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,yt=!!ee.attributes.tangent&&(!!oe.normalMap||oe.anisotropy>0),at=!!ee.morphAttributes.position,Dt=!!ee.morphAttributes.normal,Xt=!!ee.morphAttributes.color,tn=Ts;oe.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(tn=y.toneMapping);let mt=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,ht=mt!==void 0?mt.length:0,Ie=Se.get(oe),Ot=g.state.lights;if(N===!0&&(ye===!0||C!==M)){let j=C===M&&oe.id===S;ke.setState(oe,C,j)}let dt=!1;oe.version===Ie.__version?(Ie.needsLights&&Ie.lightsStateVersion!==Ot.state.version||Ie.outputColorSpace!==tt||$.isBatchedMesh&&Ie.batching===!1||!$.isBatchedMesh&&Ie.batching===!0||$.isBatchedMesh&&Ie.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&Ie.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&Ie.instancing===!1||!$.isInstancedMesh&&Ie.instancing===!0||$.isSkinnedMesh&&Ie.skinning===!1||!$.isSkinnedMesh&&Ie.skinning===!0||$.isInstancedMesh&&Ie.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Ie.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Ie.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Ie.instancingMorph===!1&&$.morphTexture!==null||Ie.envMap!==st||oe.fog===!0&&Ie.fog!==xe||Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==ke.numPlanes||Ie.numIntersection!==ke.numIntersection)||Ie.vertexAlphas!==vt||Ie.vertexTangents!==yt||Ie.morphTargets!==at||Ie.morphNormals!==Dt||Ie.morphColors!==Xt||Ie.toneMapping!==tn||Ie.morphTargetsCount!==ht)&&(dt=!0):(dt=!0,Ie.__version=oe.version);let ii=Ie.currentProgram;dt===!0&&(ii=Q(oe,B,$));let Xn=!1,En=!1,ci=!1,X=ii.getUniforms(),W=Ie.uniforms;if(q.useProgram(ii.program)&&(Xn=!0,En=!0,ci=!0),oe.id!==S&&(S=oe.id,En=!0),Xn||M!==C){q.buffers.depth.getReversed()?(fe.copy(C.projectionMatrix),_1(fe),M1(fe),X.setValue(P,"projectionMatrix",fe)):X.setValue(P,"projectionMatrix",C.projectionMatrix),X.setValue(P,"viewMatrix",C.matrixWorldInverse);let U=X.map.cameraPosition;U!==void 0&&U.setValue(P,Re.setFromMatrixPosition(C.matrixWorld)),re.logarithmicDepthBuffer&&X.setValue(P,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(oe.isMeshPhongMaterial||oe.isMeshToonMaterial||oe.isMeshLambertMaterial||oe.isMeshBasicMaterial||oe.isMeshStandardMaterial||oe.isShaderMaterial)&&X.setValue(P,"isOrthographic",C.isOrthographicCamera===!0),M!==C&&(M=C,En=!0,ci=!0)}if($.isSkinnedMesh){X.setOptional(P,$,"bindMatrix"),X.setOptional(P,$,"bindMatrixInverse");let j=$.skeleton;j&&(j.boneTexture===null&&j.computeBoneTexture(),X.setValue(P,"boneTexture",j.boneTexture,L))}$.isBatchedMesh&&(X.setOptional(P,$,"batchingTexture"),X.setValue(P,"batchingTexture",$._matricesTexture,L),X.setOptional(P,$,"batchingIdTexture"),X.setValue(P,"batchingIdTexture",$._indirectTexture,L),X.setOptional(P,$,"batchingColorTexture"),$._colorsTexture!==null&&X.setValue(P,"batchingColorTexture",$._colorsTexture,L));let le=ee.morphAttributes;if((le.position!==void 0||le.normal!==void 0||le.color!==void 0)&&et.update($,ee,ii),(En||Ie.receiveShadow!==$.receiveShadow)&&(Ie.receiveShadow=$.receiveShadow,X.setValue(P,"receiveShadow",$.receiveShadow)),oe.isMeshGouraudMaterial&&oe.envMap!==null&&(W.envMap.value=st,W.flipEnvMap.value=st.isCubeTexture&&st.isRenderTargetTexture===!1?-1:1),oe.isMeshStandardMaterial&&oe.envMap===null&&B.environment!==null&&(W.envMapIntensity.value=B.environmentIntensity),En&&(X.setValue(P,"toneMappingExposure",y.toneMappingExposure),Ie.needsLights&&he(W,ci),xe&&oe.fog===!0&&Ve.refreshFogUniforms(W,xe),Ve.refreshMaterialUniforms(W,oe,z,ae,g.state.transmissionRenderTarget[C.id]),Na.upload(P,se(Ie),W,L)),oe.isShaderMaterial&&oe.uniformsNeedUpdate===!0&&(Na.upload(P,se(Ie),W,L),oe.uniformsNeedUpdate=!1),oe.isSpriteMaterial&&X.setValue(P,"center",$.center),X.setValue(P,"modelViewMatrix",$.modelViewMatrix),X.setValue(P,"normalMatrix",$.normalMatrix),X.setValue(P,"modelMatrix",$.matrixWorld),oe.isShaderMaterial||oe.isRawShaderMaterial){let j=oe.uniformsGroups;for(let U=0,Ge=j.length;U<Ge;U++){let We=j[U];K.update(We,ii),K.bind(We,ii)}}return ii}function he(C,B){C.ambientLightColor.needsUpdate=B,C.lightProbe.needsUpdate=B,C.directionalLights.needsUpdate=B,C.directionalLightShadows.needsUpdate=B,C.pointLights.needsUpdate=B,C.pointLightShadows.needsUpdate=B,C.spotLights.needsUpdate=B,C.spotLightShadows.needsUpdate=B,C.rectAreaLights.needsUpdate=B,C.hemisphereLights.needsUpdate=B}function Ue(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(C,B,ee){let oe=Se.get(C);oe.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,oe.__autoAllocateDepthBuffer===!1&&(oe.__useRenderToTexture=!1),Se.get(C.texture).__webglTexture=B,Se.get(C.depthTexture).__webglTexture=oe.__autoAllocateDepthBuffer?void 0:ee,oe.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,B){let ee=Se.get(C);ee.__webglFramebuffer=B,ee.__useDefaultFramebuffer=B===void 0};let be=P.createFramebuffer();this.setRenderTarget=function(C,B=0,ee=0){A=C,b=B,w=ee;let oe=!0,$=null,xe=!1,He=!1;if(C){let st=Se.get(C);if(st.__useDefaultFramebuffer!==void 0)q.bindFramebuffer(P.FRAMEBUFFER,null),oe=!1;else if(st.__webglFramebuffer===void 0)L.setupRenderTarget(C);else if(st.__hasExternalTextures)L.rebindTextures(C,Se.get(C.texture).__webglTexture,Se.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let at=C.depthTexture;if(st.__boundDepthTexture!==at){if(at!==null&&Se.has(at)&&(C.width!==at.image.width||C.height!==at.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(C)}}let vt=C.texture;(vt.isData3DTexture||vt.isDataArrayTexture||vt.isCompressedArrayTexture)&&(He=!0);let yt=Se.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(yt[B])?$=yt[B][ee]:$=yt[B],xe=!0):C.samples>0&&L.useMultisampledRTT(C)===!1?$=Se.get(C).__webglMultisampledFramebuffer:Array.isArray(yt)?$=yt[ee]:$=yt,R.copy(C.viewport),k.copy(C.scissor),I=C.scissorTest}else R.copy(Te).multiplyScalar(z).floor(),k.copy(Ke).multiplyScalar(z).floor(),I=Be;if(ee!==0&&($=be),q.bindFramebuffer(P.FRAMEBUFFER,$)&&oe&&q.drawBuffers(C,$),q.viewport(R),q.scissor(k),q.setScissorTest(I),xe){let st=Se.get(C.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+B,st.__webglTexture,ee)}else if(He){let st=Se.get(C.texture),vt=B;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,st.__webglTexture,ee,vt)}else if(C!==null&&ee!==0){let st=Se.get(C.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,st.__webglTexture,ee)}S=-1},this.readRenderTargetPixels=function(C,B,ee,oe,$,xe,He){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let tt=Se.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&He!==void 0&&(tt=tt[He]),tt){q.bindFramebuffer(P.FRAMEBUFFER,tt);try{let st=C.texture,vt=st.format,yt=st.type;if(!re.textureFormatReadable(vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!re.textureTypeReadable(yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=C.width-oe&&ee>=0&&ee<=C.height-$&&P.readPixels(B,ee,oe,$,Et.convert(vt),Et.convert(yt),xe)}finally{let st=A!==null?Se.get(A).__webglFramebuffer:null;q.bindFramebuffer(P.FRAMEBUFFER,st)}}},this.readRenderTargetPixelsAsync=async function(C,B,ee,oe,$,xe,He){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let tt=Se.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&He!==void 0&&(tt=tt[He]),tt)if(B>=0&&B<=C.width-oe&&ee>=0&&ee<=C.height-$){q.bindFramebuffer(P.FRAMEBUFFER,tt);let st=C.texture,vt=st.format,yt=st.type;if(!re.textureFormatReadable(vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!re.textureTypeReadable(yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let at=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,at),P.bufferData(P.PIXEL_PACK_BUFFER,xe.byteLength,P.STREAM_READ),P.readPixels(B,ee,oe,$,Et.convert(vt),Et.convert(yt),0);let Dt=A!==null?Se.get(A).__webglFramebuffer:null;q.bindFramebuffer(P.FRAMEBUFFER,Dt);let Xt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await y1(P,Xt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,at),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,xe),P.deleteBuffer(at),P.deleteSync(Xt),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,B=null,ee=0){let oe=Math.pow(2,-ee),$=Math.floor(C.image.width*oe),xe=Math.floor(C.image.height*oe),He=B!==null?B.x:0,tt=B!==null?B.y:0;L.setTexture2D(C,0),P.copyTexSubImage2D(P.TEXTURE_2D,ee,0,0,He,tt,$,xe),q.unbindTexture()};let rt=P.createFramebuffer(),xt=P.createFramebuffer();this.copyTextureToTexture=function(C,B,ee=null,oe=null,$=0,xe=null){xe===null&&($!==0?(dc("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),xe=$,$=0):xe=0);let He,tt,st,vt,yt,at,Dt,Xt,tn,mt=C.isCompressedTexture?C.mipmaps[xe]:C.image;if(ee!==null)He=ee.max.x-ee.min.x,tt=ee.max.y-ee.min.y,st=ee.isBox3?ee.max.z-ee.min.z:1,vt=ee.min.x,yt=ee.min.y,at=ee.isBox3?ee.min.z:0;else{let le=Math.pow(2,-$);He=Math.floor(mt.width*le),tt=Math.floor(mt.height*le),C.isDataArrayTexture?st=mt.depth:C.isData3DTexture?st=Math.floor(mt.depth*le):st=1,vt=0,yt=0,at=0}oe!==null?(Dt=oe.x,Xt=oe.y,tn=oe.z):(Dt=0,Xt=0,tn=0);let ht=Et.convert(B.format),Ie=Et.convert(B.type),Ot;B.isData3DTexture?(L.setTexture3D(B,0),Ot=P.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(L.setTexture2DArray(B,0),Ot=P.TEXTURE_2D_ARRAY):(L.setTexture2D(B,0),Ot=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,B.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,B.unpackAlignment);let dt=P.getParameter(P.UNPACK_ROW_LENGTH),ii=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Xn=P.getParameter(P.UNPACK_SKIP_PIXELS),En=P.getParameter(P.UNPACK_SKIP_ROWS),ci=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,mt.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,mt.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,vt),P.pixelStorei(P.UNPACK_SKIP_ROWS,yt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,at);let X=C.isDataArrayTexture||C.isData3DTexture,W=B.isDataArrayTexture||B.isData3DTexture;if(C.isDepthTexture){let le=Se.get(C),j=Se.get(B),U=Se.get(le.__renderTarget),Ge=Se.get(j.__renderTarget);q.bindFramebuffer(P.READ_FRAMEBUFFER,U.__webglFramebuffer),q.bindFramebuffer(P.DRAW_FRAMEBUFFER,Ge.__webglFramebuffer);for(let We=0;We<st;We++)X&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Se.get(C).__webglTexture,$,at+We),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Se.get(B).__webglTexture,xe,tn+We)),P.blitFramebuffer(vt,yt,He,tt,Dt,Xt,He,tt,P.DEPTH_BUFFER_BIT,P.NEAREST);q.bindFramebuffer(P.READ_FRAMEBUFFER,null),q.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if($!==0||C.isRenderTargetTexture||Se.has(C)){let le=Se.get(C),j=Se.get(B);q.bindFramebuffer(P.READ_FRAMEBUFFER,rt),q.bindFramebuffer(P.DRAW_FRAMEBUFFER,xt);for(let U=0;U<st;U++)X?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,le.__webglTexture,$,at+U):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,le.__webglTexture,$),W?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,j.__webglTexture,xe,tn+U):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,j.__webglTexture,xe),$!==0?P.blitFramebuffer(vt,yt,He,tt,Dt,Xt,He,tt,P.COLOR_BUFFER_BIT,P.NEAREST):W?P.copyTexSubImage3D(Ot,xe,Dt,Xt,tn+U,vt,yt,He,tt):P.copyTexSubImage2D(Ot,xe,Dt,Xt,vt,yt,He,tt);q.bindFramebuffer(P.READ_FRAMEBUFFER,null),q.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else W?C.isDataTexture||C.isData3DTexture?P.texSubImage3D(Ot,xe,Dt,Xt,tn,He,tt,st,ht,Ie,mt.data):B.isCompressedArrayTexture?P.compressedTexSubImage3D(Ot,xe,Dt,Xt,tn,He,tt,st,ht,mt.data):P.texSubImage3D(Ot,xe,Dt,Xt,tn,He,tt,st,ht,Ie,mt):C.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,xe,Dt,Xt,He,tt,ht,Ie,mt.data):C.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,xe,Dt,Xt,mt.width,mt.height,ht,mt.data):P.texSubImage2D(P.TEXTURE_2D,xe,Dt,Xt,He,tt,ht,Ie,mt);P.pixelStorei(P.UNPACK_ROW_LENGTH,dt),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ii),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Xn),P.pixelStorei(P.UNPACK_SKIP_ROWS,En),P.pixelStorei(P.UNPACK_SKIP_IMAGES,ci),xe===0&&B.generateMipmaps&&P.generateMipmap(Ot),q.unbindTexture()},this.copyTextureToTexture3D=function(C,B,ee=null,oe=null,$=0){return dc('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,B,ee,oe,$)},this.initRenderTarget=function(C){Se.get(C).__webglFramebuffer===void 0&&L.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?L.setTextureCube(C,0):C.isData3DTexture?L.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?L.setTexture2DArray(C,0):L.setTexture2D(C,0),q.unbindTexture()},this.resetState=function(){b=0,w=0,A=null,q.reset(),Lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ns}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Kt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Kt._getUnpackColorSpace()}};var za={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Yi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Pw=new Mo(-1,1,1,-1,0,1),dm=class extends Zt{constructor(){super(),this.setAttribute("position",new Rt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Rt([0,2,0,0,2,0],2))}},Iw=new dm,Nr=class{constructor(e){this._mesh=new sn(Iw,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Pw)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var hu=class extends Yi{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Ut?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ur.clone(e.uniforms),this.material=new Ut({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Nr(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var mc=class extends Yi{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},fu=class extends Yi{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var uu=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new Ne);this._width=i.width,this._height=i.height,t=new Hn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Li}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new hu(za),this.copyPass.material.blending=ws,this.clock=new sc}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}mc!==void 0&&(o instanceof mc?i=!0:o instanceof fu&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Ne);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var du=class extends Yi{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new ft}render(e,t,i){let s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}};var nv={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ft(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Va=class n extends Yi{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new Ne(e.x,e.y):new Ne(256,256),this.clearColor=new ft(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Hn(r,o,{type:Li}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){let f=new Hn(r,o,{type:Li});f.texture.name="UnrealBloomPass.h"+c,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let u=new Hn(r,o,{type:Li});u.texture.name="UnrealBloomPass.v"+c,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),o=Math.round(o/2)}let a=nv;this.highPassUniforms=ur.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ut({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new Ne(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ur.clone(za.uniforms),this.blendMaterial=new Ut({uniforms:this.copyUniforms,vertexShader:za.vertexShader,fragmentShader:za.fragmentShader,blending:Ii,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new ft,this._oldClearAlpha=1,this._basic=new nn,this._fsQuad=new Nr(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Ne(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){let t=[];for(let i=0;i<e;i++)t.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new Ut({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Ne(.5,.5)},direction:{value:new Ne(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}_getCompositeMaterial(e){return new Ut({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};Va.BlurDirectionX=new Ne(1,0);Va.BlurDirectionY=new Ne(0,1);var gc={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var pu=class extends Yi{constructor(){super(),this.uniforms=ur.clone(gc.uniforms),this.material=new Ql({name:gc.name,uniforms:this.uniforms,vertexShader:gc.vertexShader,fragmentShader:gc.fragmentShader}),this._fsQuad=new Nr(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Kt.getTransfer(this._outputColorSpace)===hn&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===gf?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===vf?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===xf?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===yf?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Mf?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===bf?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===_f&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Ha=`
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
`;function Rs(n){let e=n<2?[[68,116],[776,896]]:[[68,116],[747,896]],t=8,i=0,s=e.map(([l,h])=>{let c=l-i;return i+=h-l+t,{start:l,end:h,offset:c}}),r=n<2?596:730,o=n<2?686:813,a={start:r,end:o,offset:r-i};return{height:i+o-r,hudHeight:i-t,strips:s,nameStrip:a}}var sv=4.8,rv=1.15;function mu(n,e){if(n<=0)return-1;let t=(n+e%113*.031)%sv/rv;return t<=1?t:-1}function iv(n){let{height:e,strips:t}=Rs(n);return t.map(({start:i,end:s,offset:r})=>`if(row>=${i}. && row<${s}.) ink=texture2D(kiraPrint,vec2(p.x,1.-(row-${r}.)/${e}.));`).join(`
  `)}var ov=(n=!1)=>`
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
  ${iv(0)}
#else
  ${iv(2)}
#endif
  ink.rgb=clamp(ink.rgb/max(ink.a,1./255.),0.,1.);
  ink=sRGBTransferEOTF(ink);
  float pulse=pow(.5+.5*cos(6.2831853*(p.x*.74+p.y*.39+dot(uTilt,vec2(.87,-.48))-uTime*.17)),8.);
  float faint=step(.89,uFoilSweep)*(.26+.74*pulse)${n?"*step(.5,uIsFoil)":""};
  // The printed lettering and counters keep their contrast under the prism.
  ink.rgb=kiraScreen(ink.rgb,ink.rgb*kiraPrism(p.x*1.3+p.y*.4+uTilt.x)*faint*.58);
  if(uIsFoil>.5 && uFoilSweep>=.96 && uTime>0.) {
    float pass=mod(uTime+seed*.031,${sv})/${rv};
#if CARD_RANK < 2
    const float top=${Rs(0).nameStrip.start}., bottom=${Rs(0).nameStrip.end}.;
    const float offset=${Rs(0).nameStrip.offset}., height=${Rs(0).height}.;
#else
    const float top=${Rs(2).nameStrip.start}., bottom=${Rs(2).nameStrip.end}.;
    const float offset=${Rs(2).nameStrip.offset}., height=${Rs(2).height}.;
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
`,av=ov(),lv=ov(!0);function Io(n,e,t){let i=n[e]??0,s=n[e==="atk"?"normalAtk":"normalHp"]??i,r=Math.max(0,Math.min(1,(t-.35)/.65));return Math.round(s+(i-s)*r*r*(3-2*r))}function wi(n,e,t,i){let s=-.1+1.2*i,r=o=>(s-(1-o)*.35)/.65*e;n.beginPath(),n.moveTo(0,0),n.lineTo(r(0),0),n.lineTo(r(1),t),n.lineTo(0,t),n.closePath(),n.clip()}function vc(n,e,t,i){if(i<=0||i>=1)return;let s=-.1+1.2*i,r=a=>(s-(1-a)*.35)/.65*e,o=n.createLinearGradient(r(0),0,r(1),t);for(let[a,l]of[[0,"#f9d6ff"],[.24,"#e5ffff"],[.53,"#fff8d9"],[.78,"#d0e4ff"],[1,"#f9deff"]])o.addColorStop(a,l);n.save(),n.shadowColor="#e3d4ff",n.shadowBlur=12,n.globalAlpha*=Math.min(1,i*12,(1-i)*12),n.strokeStyle=o,n.lineWidth=e*.15,n.beginPath(),n.moveTo(r(0),0),n.lineTo(r(1),t),n.stroke(),n.lineWidth=e*.017,n.strokeStyle="#fffafa",n.stroke(),n.restore()}function is(n,e,t,i,s){n.beginPath(),n.moveTo(e,t-i),n.quadraticCurveTo(e+i*.16,t-i*.16,e+i*.75,t),n.quadraticCurveTo(e+i*.16,t+i*.16,e,t+i),n.quadraticCurveTo(e-i*.16,t+i*.16,e-i*.75,t),n.quadraticCurveTo(e-i*.16,t-i*.16,e,t-i),n.fillStyle=s,n.fill()}var Fi=640,Ui=896,uv=.73,dv=.27,Br=.3,vu=.055,pm=.17,pv=.48,mm=.49,Lo=[[2.2,-3.3],[3.6,-5.3]],mv=.65,xu=.82,Lw=["#52e6ff","#5cffdb","#ffe86e","#ff70c8","#ad88ff"],Dw=["#ffe08a","#fff6dc","#c684ff","#8f52e8"],kw,Fw,Uw,Nw;function cv(n,e,t,i,s){n.beginPath(),n.moveTo(e,t-i*1.15),n.lineTo(e+i*.48,t),n.lineTo(e,t+i*1.15),n.lineTo(e-i*.48,t),n.closePath(),n.fillStyle=s,n.fill()}function Bw(n,e,t,i,s,r,o,a=!1){let l=o[r],h=o[(r+2)%o.length];if(n.save(),n.translate(e,t),n.scale(mm,mm),n.rotate(s),i>9){let f=n.createRadialGradient(0,0,0,0,0,i);f.addColorStop(0,l+"e2"),f.addColorStop(.28,l+"86"),f.addColorStop(.66,h+"28"),f.addColorStop(1,h+"00"),n.fillStyle=f,n.fillRect(-i,-i,i*2,i*2),a||(n.save(),n.rotate(Math.PI/4),is(n,0,0,i*.64,h),n.restore())}let c=n.createLinearGradient(-i*.36,-i*.65,i*.36,i*.65);c.addColorStop(0,l),c.addColorStop(.42,l),c.addColorStop(.54,"#fff8eb"),c.addColorStop(.68,h),c.addColorStop(1,h),a&&r%2===1?(cv(n,0,0,i*.92,c),cv(n,0,0,i*.38,"#fffaf0")):(is(n,0,0,i,c),is(n,0,0,i*.42,"#fffaff")),n.restore()}function gv(n,e=!1){let t=Lo.map(()=>{let a=document.createElement("canvas");return a.width=Fi,a.height=Ui,a}),i=t.map(a=>a.getContext("2d")),s=e?5419:3917;function r(){return s=Math.imul(s,1664525)+1013904223>>>0,s/4294967296}let o=e?[[9,13,6.2,20],[18,25,1.8,4.5]]:[[9,13,7.6,25],[18,25,2,5.5]];for(let[a,l,h,c]of o)for(let f=0;f<l;f++)for(let u=0;u<a;u++){let d=(u+r())*Fi/a,p=(f+r())*Ui/l,v=h+c*r()**2,m=i[(u+f)%2],g=(r()-.5)*.95,_=Math.floor(r()*n.length),x=v*mm+1,y=[d],T=[p];d<x&&y.push(d+Fi),d>Fi-x&&y.push(d-Fi),p<x&&T.push(p+Ui),p>Ui-x&&T.push(p-Ui);for(let b of y)for(let w of T)Bw(m,b,w,v,g,_,n,e)}return t}function gm(){return kw??=gv(Lw,!1)}function vm(){return Fw??=gv(Dw,!0)}var vv=`
varying vec2 ssrView;
uniform sampler2D ssrFirstStars, ssrSecondStars;
uniform sampler2D ssrGildedFirst, ssrGildedSecond;
float ssrStarReflection(float distance,float phase) {
  float lobe=1.-smoothstep(0.,${Br},abs(distance));
  float glint=.76+.24*cos(phase+distance*21.);
  return lobe*glint;
}
vec3 ssrStarFinish(vec3 color,vec2 p) {
  float tilt=-ssrView.x+.30*ssrView.y, angle=abs(tilt);
  float baseVis=1.-smoothstep(${mv},${xu},angle);
  if(baseVis<=0.) return color;
  float signedTravel=clamp(tilt/${xu},-1.,1.);
  float center=.5+.42*signedTravel+.10*sin(uTime*.62+seed*.17);
  float position=p.x*${uv}+(1.-p.y)*${dv};
  float d=position-center;
  vec2 travelUV=uTime/vec2(${Fi}.,-${Ui}.);
  float phase=uTime*2.65+signedTravel*18.;
  float a=ssrStarReflection(d-${vu},phase);
  float b=ssrStarReflection(d+${vu},phase+2.6);
  float veil=1.-smoothstep(0.,${Br},abs(d));

  // Normal SSR: gilded champagne-amethyst foil flakes & velvet silk sweep (non-rainbow).
  float normalVis=baseVis*mix(.56,1.,smoothstep(0.,.18,angle));
  vec4 gFirst=decodeInk(texture2D(ssrGildedFirst,p-travelUV*vec2(${Lo[0].join(",")})));
  vec4 gSecond=decodeInk(texture2D(ssrGildedSecond,p-travelUV*vec2(${Lo[1].join(",")})));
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
  vec4 fFirst=decodeInk(texture2D(ssrFirstStars,p-travelUV*vec2(${Lo[0].join(",")})));
  vec4 fSecond=decodeInk(texture2D(ssrSecondStars,p-travelUV*vec2(${Lo[1].join(",")})));
  vec3 foilColor=mix(color,fFirst.rgb,fFirst.a*foilVis*${pm});
  foilColor=mix(foilColor,fSecond.rgb,fSecond.a*foilVis*${pm});
  vec3 spectral=kiraPrism(d*1.85+p.x*.32+uTime*.08);
  vec3 fReflected=fFirst.a*a*(fFirst.rgb*1.06+.18*spectral)+fSecond.a*b*(fSecond.rgb*1.06+.18*spectral);
  foilColor+=foilVis*(fReflected*${pv}+.075*veil*veil*spectral);
  return mix(normalColor,foilColor,foilMask);
}
`;function xc(n,e,t){let i=Math.min(1,Math.max(0,(t-n)/(e-n)));return i*i*(3-2*i)}function hv(n,e,t){let i=t*uv/Fi,s=t*dv/Ui,r=i*i+s*s,o=t>0?0:1,a=(e-Br-o)/r,l=(e+Br-o)/r;return n.createLinearGradient(a*i,a*s,l*i,l*s)}var Ga;function fv(n,e,t,i){let s=i?Uw??=gm().map(a=>n.createPattern(a,"repeat")):Nw??=vm().map(a=>n.createPattern(a,"repeat")),r=Lo[e][0]*t%Fi,o=Lo[e][1]*t%Ui;n.save(),n.translate(r,o),n.fillStyle=s[e],n.fillRect(-r,-o,Fi,Ui),n.restore()}function gu(n,e,t,i,s){let r=e+.3*t,o=Math.abs(r),a=1-xc(mv,xu,o);if(a<=0)return;let l=a*(s?.68+.32*xc(0,.18,o):.56+.44*xc(0,.18,o)),h=Math.max(-1,Math.min(1,r/xu)),c=.5+.42*h+.1*Math.sin(i*.62),f=1,u=i*2.65+h*18;Ga||(Ga=document.createElement("canvas"),Ga.width=Fi,Ga.height=Ui);let d=Ga.getContext("2d");n.save(),n.globalAlpha*=l,n.save(),n.globalAlpha*=s?pm:.22;for(let v=0;v<2;v++)fv(n,v,i,s);n.restore(),n.globalCompositeOperation="screen";let p=hv(n,c,f);for(let v=0;v<=12;v++){let m=v/12,g=(2*m-1)*Br,_=1-xc(0,Br,Math.abs(g));if(s){let x=[0,2.094,4.188].map(y=>Math.round(255*(.08+.92*Math.pow(.5+.5*Math.cos(g*13+i*.5+y),1.18))));p.addColorStop(m,`rgba(${x.join(",")},${.14*_*_})`)}else{let x=Math.pow(_,1.4),y=[Math.round(61+194*x),Math.round(15+194*x),Math.round(107-5*x)];p.addColorStop(m,`rgba(${y.join(",")},${.2*_})`)}}n.fillStyle=p,n.fillRect(0,0,Fi,Ui),n.globalAlpha*=s?pv:.72;for(let v=0;v<2;v++){d.clearRect(0,0,Fi,Ui),fv(d,v,i,s),d.save(),d.globalCompositeOperation="destination-in";let m=hv(d,c+(v===0?vu:-vu),f);for(let g=0;g<=12;g++){let _=g/12,x=(2*_-1)*Br,y=1-xc(0,Br,Math.abs(x)),T=.76+.24*Math.cos(u+2.6*v+x*21);m.addColorStop(_,`rgba(255,255,255,${y*T})`)}d.fillStyle=m,d.fillRect(0,0,Fi,Ui),d.restore(),n.drawImage(Ga,0,0)}n.restore()}function xv(n,e,t,i,s=0){if(s<=0){gu(n,e,t,i,!1);return}if(s<1){gu(n,e,t,i,!1),n.save(),wi(n,Fi,Ui,s),gu(n,e,t,i,!0),n.restore();return}gu(n,e,t,i,!0)}var yc=[[255,111,216],[56,242,255],[255,225,90],[185,124,255]],zr=1.5;function yv(n,e,t){let i=(e+t)*.5*1.5,s=(t-e)*.5*1.3;return{center:n,inner:i-s,outer:i+s}}var xm=[yv(-.041,.035,.145),yv(.229,.019,.093)],Ow=xm.map(({center:n,inner:e,outer:t})=>`vec3(${n.toFixed(5)}, ${e.toFixed(5)}, ${t.toFixed(5)})`);function Ti(n,e=1){let t=(n-Math.floor(n))*yc.length,i=Math.floor(t),s=t-i,r=s*s*(3-2*s);return`rgba(${yc[i].map((a,l)=>Math.round(a+r*(yc[(i+1)%yc.length][l]-a))).join(",")},${e})`}var Or=yc.map(n=>"vec3("+n.map(e=>(e/255).toFixed(5)).join(",")+")"),Wa=`
vec3 opalSpectrum(float phase) {
  float x = fract(phase) * 4.;
  float f = smoothstep(0.,1.,fract(x));
  vec3 stone = x < 1. ? mix(${Or[0]},${Or[1]},f)
             : x < 2. ? mix(${Or[1]},${Or[2]},f)
             : x < 3. ? mix(${Or[2]},${Or[3]},f)
                      : mix(${Or[3]},${Or[0]},f);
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
  return opalBands(uv,tilt,frameTime,${Ow.join(", ")});
}
`;var ym=[[320,95,16],[320,785,15],[92,417,12],[548,417,13],[132,268,8],[508,268,8],[340.3,384.5,6.5],[396.4,427,8]],zw=ym.map(([n,e,t])=>`jewelPin(pixel, vec2(${n.toFixed(2)},${e.toFixed(2)}), ${t.toFixed(1)}, aa)`).join(" + "),_v=`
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
  return ${zw};
}
`,Mv=`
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
`;var Xa=640,qa=896,Vw={mirror:[.18,"#c9d1dd"],groove:[.38,"#4e586b"],rail:[.34,"#b6c1d0"],satin:[.48,"#c1cad7"],pearl:[.92,"#dae1ec"],facet:[.24,"#e3e8f1"],trace:[.055,"#eef3fb"],recess:[.52,"#79869a"],etch:[.64,"#66758b"]};function _m(n,e){let t=n,i=n+e;return new Path2D(`M${i} ${t}H${Xa-i}L${Xa-t} ${i}V${qa-i}L${Xa-i} ${qa-t}H${i}L${t} ${qa-i}V${i}Z`)}var Hw="M19 37L37 19H104L116 31L99 48H81L48 81V99L31 116L19 104Z",Gw="M23 38L38 23H102L109 30L95 44H79L44 79V96L30 109L23 102Z",Ww="M38 129L129 38H202L169 71H143L71 143V228L38 261Z",Xw="M174 75L207 42H307V68L278 97H202Z",qw="M38 278L75 241V163L108 130H141L96 175V268L58 306V365L38 385Z";function Yw(){return[0,1,2].map(n=>{let e=n*8;return new Path2D(`M${50+e} ${75-e}L${104+e} ${129-e}V${167-e}L${154+e} ${217-e}H${185+e}L${218+e} ${250-e}V${300-e}`)})}function Mm(n,e,t){n.translate(e<0?Xa:0,t<0?qa:0),n.scale(e,t)}function Do(n,e,t){let i=new Path2D;return i.arc(n,e,t,0,Math.PI*2),i}var yu;function bv(){if(yu)return yu;let n=new Path2D(Hw),e=new Path2D("M0 0H640V896H0Z M320 95L548 417L320 785L92 417Z");for(let t of[1,-1])for(let i of[1,-1])e.addPath(n,new DOMMatrix([t,0,0,i,t<0?Xa:0,i<0?qa:0]));return yu={clasps:n,cap:new Path2D(Gw),exposed:e,lip:_m(8,14),rail:_m(29,31),traces:Yw(),plates:[[new Path2D(Ww),45],[new Path2D(Xw),0],[new Path2D(qw),-45]]},yu}function bm(n,e=!1){n.save(),n.lineJoin="round";let t=(l,h,c=0)=>{let[f,u]=Vw[l],d=c==="contour"?255:Math.round((c+180)%180*254/180);return e?`rgb(${Math.round(h*255)},${d},${Math.round(f*255)})`:u};function i(l,h,c,f){n.fillStyle=t(h,c,f),n.fill(l)}function s(l,h,c,f,u){n.strokeStyle=t(c,f,u),n.lineWidth=h,n.stroke(l)}let r=bv(),o=new Path2D;o.rect(0,0,Xa,qa),i(o,"mirror",.37,"contour");for(let[l,h,c,f]of[[2,14,"facet",.52],[4,14,"mirror",.68],[7,14,"mirror",.78],[12,14,"facet",.73],[14,15,"recess",.43],[15.5,16,"groove",.17],[20.5,18,"recess",.31],[22.5,22,"facet",.58],[25,27,"rail",.65],[33,35,"mirror",.59],[35,36,"groove",.25],[37,37,"pearl",.42]])i(_m(l,h),c,f,"contour");s(r.rail,4.2,"recess",.32,"contour"),s(r.rail,2.3,"trace",.61,"contour");for(let l of[1,-1])for(let h of[1,-1]){n.save(),Mm(n,l,h);let c=l*h*45;for(let[v,m]of r.plates){let g=m*l*h;s(v,3.4,"recess",.28,g),s(v,1.9,"facet",.52,g),i(v,"satin",.47,g)}let f=new Path2D("M39 388L62 365V326L109 279V192L145 156H185L239 102H282L303 81");s(f,1.8,"recess",.3,c),s(f,.65,"facet",.41,c);for(let[v,m]of r.traces.entries()){let g=v===0?6.1:4.5;s(m,g,"recess",.24,c),s(m,g-1.65,"mirror",.53,c),s(m,g-2.65,"trace",.68,c);let _=v*8,x=Do(218+_,300-_,3.5-v*.45);i(x,"recess",.3),s(x,1.6,"trace",.62,c)}let u=new Path2D;for(let v=0;v<23;v++){let m=138+v*9,g=v%5===0?6:3;u.moveTo(25,m),u.lineTo(25+g,m)}for(let v=0;v<17;v++){let m=140+v*8;u.moveTo(m,25),u.lineTo(m,v%4===0?31:28)}s(u,1.2,"etch",.39),s(r.clasps,4.8,"groove",.19,c),i(r.clasps,"mirror",.58,c),s(r.cap,3.4,"facet",.76,c),i(r.cap,"satin",.82,-c);let d=Do(44,44,13.5);i(d,"groove",.16),s(d,1.8,"facet",.78),i(Do(44,44,10.5),"rail",.56,c),s(Do(44,44,7),1.4,"recess",.25);let p=new Path2D("M32 44H40 M48 44H56 M44 32V40 M44 48V56");s(p,1.55,"etch",.19),i(Do(44,44,1.85),"facet",.8);for(let[v,m]of[[86,32],[32,86]])i(Do(v,m,5.2),"groove",.18),i(Do(v-.3,m-.5,3.4),"mirror",.62,c),s(new Path2D(`M${v-1.8} ${m+1.8}l3.6 -3.6`),1.45,"groove",.19);n.restore()}let a=new Path2D("M187 836L194 829H446L453 836L446 843H194Z");s(a,2.8,"recess",.28),i(a,"satin",.49),n.font='600 8px Consolas, "Liberation Mono", monospace',n.textAlign="center",n.textBaseline="middle",n.letterSpacing=".60px",n.fillStyle=t("etch",.24),n.fillText("UR // OPAL PRISM FOIL \xB7 LIMITED ARCHIVE",320,836.5),n.restore()}function Sv(n,e,t,i,s=!1){let r=bv();n.save();let o=n.createConicGradient(i*.24+e*2.4+t,320,448),a=[[0,"#cbd4e0"],[.12,"#73839b"],[.15,"#f5f8fc"],[.19,"#bcc9dc"],[.34,"#dae0e8"],[.65,"#78869b"],[.69,"#f8fbff"],[.73,"#c5d0e0"],[1,"#cbd4e0"]];for(let[l,h]of a)o.addColorStop(l,h);n.lineWidth=6,n.strokeStyle=o,n.stroke(r.lip),n.globalCompositeOperation="soft-light";for(let l of[1,-1])for(let h of[1,-1]){n.save(),Mm(n,l,h);for(let[c,f]of[...r.plates,[r.cap,-45]]){let u=f/45,d=60+l*e*190+h*t*60,p=n.createLinearGradient(d-54,78-u*54,d+54,78+u*54);for(let[v,m]of[[0,"#f7faff00"],[.33,"#64738a95"],[.48,"#d0dbe5a8"],[.54,"#ffffffed"],[1,"#fafcff18"]])p.addColorStop(v,m);if(n.fillStyle=p,n.fill(c),s){let v=n.createLinearGradient(d-54,78-u*54,d+54,78+u*54),m=e*.9-t*.6+u*.2+i*.13;v.addColorStop(.42,Ti(m,0)),v.addColorStop(.5,Ti(m,.18)),v.addColorStop(.54,Ti(m+.14,.43)),v.addColorStop(.6,Ti(m+.34,.19)),v.addColorStop(.67,Ti(m+.34,0)),n.save(),n.globalCompositeOperation="source-over",n.fillStyle=v,n.fill(c),n.restore()}}n.restore()}n.globalCompositeOperation="source-over",n.clip(r.exposed,"evenodd"),n.strokeStyle="#eef3fa",n.lineWidth=2,n.setLineDash([36,560]),n.lineDashOffset=-i*115,n.stroke(r.rail);for(let l of[1,-1])for(let h of[1,-1]){n.save(),Mm(n,l,h),n.strokeStyle=l===h?"#c5d6ea":"#dbe4f2",n.lineWidth=2.6,n.setLineDash([33,410]),n.lineDashOffset=28-i*100;for(let c of r.traces)n.stroke(c);n.restore()}n.restore()}var Sm=new Map,Vr={start:48,span:480,stagger:.21,silverRate:.26,goldRate:.2},fn={valley:"#6d6354",face:"#ddd3c0",peak:"#fffdf7"},$w={pit:[.92,"#101010","#100e18"],etch:[.86,"#292929","#332e40"],plate:[.76,"#363636","#161321"],wing:[.64,"#484848","#201b2c"],satin:[.43,"#888888","#241f33"],lip:[.25,"#dddddd",fn.face],edge:[.18,"#eeeeee",fn.peak],trace:[.06,"#c3c3c3",fn.face]};function _c(n,e,t,i,s){return new Path2D(`M${n+s} ${e}h${t-2*s}l${s} ${s}v${i-2*s}l-${s} ${s}h-${t-2*s}l-${s} -${s}v-${i-2*s}Z`)}function Ya(n,e,t){let i=new Path2D;return i.arc(n,e,t,0,Math.PI*2),i}function Kw(n){if(Sm.has(n))return Sm.get(n);let e=n===3,t=[],i=new DOMMatrix,s=1;function r(c,f,u,d=0,p=0){let v=new Path2D;v.addPath(typeof c=="string"?new Path2D(c):c,i);let m=d==="rim"?255:Math.round((d*s+180)%180*254/180),[g,_,x]=$w[f],y=+(i.a<0)+2*+(i.d<0);t.push({path:v,width:p,finish:f,ink:e?x:_,axis:m,corner:y,data:`rgb(${Math.round(u*255)},${m},${Math.round(g*255)})`})}function o(c,f,u,d,p){r(_c(c,c,640-c*2,896-c*2,f),d,p,"rim",u)}o(11,15,23,"pit",.16),o(8,15,14,"satin",.52),o(8,15,e?4:9,"lip",.75),o(4.5,15,1.8,"edge",.65),o(16,16,3.2,"etch",.27),o(e?27:23,24,e?15:10,"pit",.14),o(e?27:23,24,e?10:6.8,"satin",.48),o(e?27:23,24,e?3:4.2,e?"lip":"wing",.62),e&&(o(39,28,7.2,"pit",.2),o(39,28,4.3,"satin",.51),o(38,28,1.35,"edge",.66));function a(c,f,u,d){r(c,"pit",.17,d,5.4),r(c,"satin",u-.12,d,2.5),r(c,f,u,d)}function l(c,f,u){r(Ya(c,f,u+1.6),"pit",.14),r(Ya(c,f,u),"lip",.63),r(Ya(c,f,u*.75),"satin",.55,45),r(`M${c-u*.39} ${f}l${u*.2} -${u*.33}h${u*.38}l${u*.2} ${u*.33}l-${u*.2} ${u*.33}h-${u*.38}Z`,"pit",.19)}for(let c of[1,-1])for(let f of[1,-1]){if(s=c*f,i=new DOMMatrix([c,0,0,f,c<0?640:0,f<0?896:0]),e)a("M47 186V140L139 47H291L257 77H164L116 123H109Z","wing",.45,38),a("M47 267L76 228V168L106 140L91 207V276L71 299V356L47 382Z","plate",.42,-58),a("M45 389L72 361V292L90 273V342L80 378V411L64 431H45Z","wing",.46,67),r("M46 391L70 367V386L53 409H46Z","satin",.57,-54),r("M49 418L65 400V379","etch",.29,62,1.8),a("M177 99L203 82H256L287 51H316V80L279 118H199Z","satin",.57,14),r("M201 107H273L302 78","etch",.3,14,1.6),r("M56 161L148 69H190","lip",.6,45,1.4);else{a("M32 153V112L112 32H268L238 61H159L83 138V183L54 212V151Z","plate",.47,43),a("M33 231L89 175V146L143 92H207L183 117H156L114 159V206L70 250V320L33 358Z","wing",.44,-53),r("M34 233L88 179V186L40 236V347L34 354Z","satin",.51,-53),a("M33 371L72 331V282L89 265V325L72 349V404L55 424H33Z","plate",.45,70),r("M35 374L69 339V350L42 380V415H35Z","wing",.54,-70),r("M43 402L62 383 M43 393L62 374 M43 384L62 365","etch",.32,-45,2.4),a("M153 80L190 44H254L266 32H316V67L274 107H180Z","plate",.43,0),r("M157 80L191 46H250L244 52H194L165 82Z","wing",.5,-44);for(let d=0;d<5;d++){let p=212+d*11;r(`M${p} 87l9 -9`,"etch",.32,45,2.2)}r("M35 367L78 324V255L118 215","etch",.23,-53,2)}for(let d=0;d<2;d++){let p=d*11,v=e?`M${66+p} ${60-p}L${122+p} ${116-p}V${151-p}L${162+p} ${191-p}H${190+p}L${212+p} ${213-p}`:`M${55+p} 82V${120-p}L${101+p} ${166-p}V${195-p}L${144+p} ${238-p}H${177+p}L${194+p} ${255-p}`;r(v,"pit",.17,45,e?6.8:8),r(v,"satin",.43,45,e?4.85:5.7),r(v,"trace",.7,45,e?2.65:3.1);let m=(e?212:194)+p,g=(e?213:255)-p;r(Ya(m,g,4.8),"pit",.19),r(Ya(m,g,3.25),"trace",.62),r(Ya(m,g,1.35),"etch",.26)}let u=new Path2D;for(let d=0;d<(e?18:5);d++){let p=(e?144:147)+d*(e?6:12);u.moveTo(p,e?25:20),u.lineTo(p+(e?2:4),e?29:26)}r(u,"pit",.23,45,e?1.2:2.5),e?(a("M15 45L45 15H113L126 29L106 49L85 53L53 85L49 106L29 126L15 113Z","satin",.71,38),r("M18 108V46L46 18H111","lip",.82,-45,2.1),r("M34 96L46 80L81 45L98 33L108 33L90 47L49 89L39 107Z","wing",.51,65),r("M72 35L90 31 M35 72L31 90","edge",.81,45,1.6),l(52,52,6.5),r("M62 42L75 29 M42 62L29 75","pit",.23,-45,2)):(a("M15 37L37 15H95L108 27L86 49H67L49 67V86L27 108L15 95Z","satin",.69,45),r("M19 39L39 19H91L85 25H43L25 43V83L19 90Z","lip",.79,-45),r("M59 33H83 M33 59V83","etch",.29,0,3.3),l(40,40,10.2))}if(i=new DOMMatrix,s=1,e)r("M144 832H198 M442 832H496","etch",.27,0,1.6),r("M159 832H197 M443 832H481","edge",.4,0,.9);else{let c=_c(157,817,326,38,8);a(c,"satin",.56,0),r(_c(161,820,318,32,6),"lip",.65),r("M178 845H280 M360 845H462","etch",.33,0,1.05),l(168,836,3.5),l(472,836,3.5)}let h={cuts:t,title:e?"SSR // IMPERIAL RELIEF FOIL":"SR // OPTICAL DISC EDITION"};return Sm.set(n,h),h}function _u(n,e,t,i){t?(n.strokeStyle=i,n.lineWidth=t,n.stroke(e)):(n.fillStyle=i,n.fill(e))}function Mu(n,e,t=!1,i=null){let{cuts:s,title:r}=Kw(e);n.save(),n.lineJoin="round";for(let o of s)_u(n,o.path,o.width,t?o.data:o.ink),i&&i(o);n.font='600 12px Consolas, "Liberation Mono", monospace',n.textAlign="center",n.textBaseline="middle",n.letterSpacing="1.0px",n.fillStyle=t?"rgb(160,0,230)":e===2?"#292929":fn.face,n.fillText(r,320,832),n.restore()}function wv(n,e,t,i,s){let r=e===2,o=t*2.2-i*1.3+.08*Math.sin(s*.65),a=n.createConicGradient(o,320,448);for(let[m,g,_]of[[0,"#484848",fn.valley],[.13,"#dddddd",fn.face],[.18,"#ffffff",fn.peak],[.27,"#535353",fn.valley],[.54,"#acacac",fn.face],[.66,"#ffffff",fn.peak],[.82,"#454545",fn.valley],[1,"#484848",fn.valley]])a.addColorStop(m,r?g:_);let{start:l,span:h,stagger:c,silverRate:f,goldRate:u}=Vr,d=Array.from({length:4},(m,g)=>{let _=(s*(r?f:u)+g*c)%1,x=l+h*(r?_:1-_),y=r?1:-1,T=(x-62*y)/2,b=(x+34*y)/2,w=g%2===1,A=g>=2,S=n.createLinearGradient(w?640-T:T,A?896-T:T,w?640-b:b,A?896-b:b);return S.addColorStop(0,"transparent"),S.addColorStop(.39,r?"#d8d8d84d":"#ddd3c069"),S.addColorStop(.65,r?"#ffffff":fn.peak),S.addColorStop(1,"transparent"),S}),p=new Map,v=n.globalAlpha;Mu(n,e,!1,m=>{if(m.finish==="lip"||m.finish==="trace"||m.finish==="edge")n.globalAlpha=.56*v,_u(n,m.path,m.width,a),m.finish==="trace"&&(n.globalAlpha=.91*v,_u(n,m.path,m.width,d[m.corner]));else if(["plate","wing","satin"].includes(m.finish)){if(!p.has(m.axis)){let g=m.axis*Math.PI/254,_=Math.cos(g)*208,x=Math.sin(g)*208,y=n.createLinearGradient(320+(o-1)*_,448+(o-1)*x,320+(o+1)*_,448+(o+1)*x);for(let[T,b]of[[0,"#00000028"],[.29,"#00000052"],[.48,"#ffffff4d"],[.57,"#ffffff12"],[1,"#00000026"]])y.addColorStop(T,b);p.set(m.axis,y)}r||(n.globalAlpha=.31*v),_u(n,m.path,m.width,p.get(m.axis))}n.globalAlpha=v})}function Tv(n,e,t){n.strokeStyle=t,n.lineWidth=1.8,n.stroke(_c(8,8,624,880,15)),e===2&&n.stroke(_c(158,818,324,36,8))}var ss=320,$i=434,ko=44,Ps=199,Av=4.25,bu=2*Math.PI,Mc;function wm(){if(!Mc){Mc=new Path2D;for(let n=ko;n<=Ps;n+=Av)Mc.moveTo(ss+n,$i),Mc.arc(ss,$i,n,0,bu)}return Mc}function Ev(n){n.save(),n.globalAlpha*=.79;let e=n.createRadialGradient(ss,$i,ko,ss,$i,Ps);e.addColorStop(0,"#15181e"),e.addColorStop(.86,"#21262e"),e.addColorStop(1,"#12151a"),n.beginPath(),n.arc(ss,$i,Ps,0,bu),n.fillStyle=e,n.fill(),n.strokeStyle="#69707c",n.lineWidth=1,n.stroke(),n.strokeStyle="#424853",n.lineWidth=.8,n.stroke(wm()),n.restore(),n.save();let t=n.createLinearGradient(122,465,218,607);t.addColorStop(0,"#8c9bad00"),t.addColorStop(.38,"#b3becb"),t.addColorStop(.6,"#81909d"),t.addColorStop(1,"#8c9bad00"),n.strokeStyle=t,n.lineWidth=2.8,n.beginPath(),n.arc(ss,$i,Ps,.65*Math.PI,.96*Math.PI),n.stroke(),n.restore()}function Cv(n,e,t,i,s){let r=.37+e*2.4-t*1.65+.17*i;n.save(),n.beginPath(),n.arc(ss,$i,Ps,0,bu),n.moveTo(ss+ko,$i),n.arc(ss,$i,ko,0,bu),n.clip("evenodd");let o=n.globalAlpha;n.globalAlpha=o*.46;let a=n.createConicGradient(-r,ss,$i);for(let l of[0,.5])for(let[h,c]of[[0,"#e4e8ef86"],[.022,"#d3d7dd48"],[.09,"#ffffff00"],[.41,"#ffffff00"],[.478,"#d3d7dd48"],[.5,"#e4e8ef86"]])a.addColorStop(l+h,c);if(n.fillStyle=a,n.fillRect(ss-Ps,$i-Ps,Ps*2,Ps*2),n.strokeStyle=a,n.lineWidth=1.3,n.stroke(wm()),s>0){wi(n,640,896,s);let l=n.createConicGradient(-r,ss,$i);for(let h of[0,.5])for(let[c,f]of[[0,"#ffffff00"],[.018,"#ffcbe6"],[.04,"#9de5eb"],[.055,"#f7deb1"],[.076,"#c6b3ee"],[.1,"#ffffff00"],[.4,"#ffffff00"],[.424,"#c6b3ee"],[.445,"#f7deb1"],[.46,"#9de5eb"],[.482,"#ffcbe6"],[.5,"#ffffff00"]])l.addColorStop(h+c,f);n.strokeStyle=l,n.globalAlpha=o*.56,n.stroke(wm())}n.restore()}var Rv=`
// q is in card widths, centered on the disc. The logo mask excludes the raised silver ink.
vec3 srBackFinish(vec3 ink, vec4 m, vec2 uv, float rake, float brush, float relief) {
  vec2 q=(uv-vec2(.5,${1-$i/896}))*vec2(1.,1.4);
  float r=length(q), px=r*640.;
  vec2 radial=q/max(r,.00001);
  float axis=.37+dot(uTilt,vec2(2.4,-1.65))+.17*uTime;
  float incidence=abs(dot(radial,vec2(cos(axis),sin(axis))));
  float fan=pow(incidence,10.), peak=pow(incidence,66.);
  float trackPhase=(px-${ko}.)*TAU/${Av};
  float groove=.5+.5*cos(trackPhase)*(1.-smoothstep(1.,3.14,fwidth(trackPhase)));
  float disc=smoothstep(${ko-1}.,${ko+2}.,px)*(1.-smoothstep(${Ps-2}.,${Ps}.,px))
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
`;var Tm=new WeakMap,bc=new WeakMap,Iv=5;function Pv(n){return n?"#"+n.slice(1,4).map(e=>Math.round(e/n[4]).toString(16).padStart(2,"0")).join(""):""}function Zw(n){if(bc.has(n))return bc.get(n);let e=document.createElement("canvas"),t=Math.min(1,1024/Math.max(n.width,n.height)),i=e.width=Math.max(1,Math.round(n.width*t)),s=e.height=Math.max(1,Math.round(n.height*t)),r=e.getContext("2d",{willReadFrequently:!0});r.drawImage(n,0,0,i,s);let o=r.getImageData(0,0,i,s),a=o.data,l=new Int32Array(i*s),h=0,c=0,f=0;function u(p){let v=p*4;a[v+3]!==255||Math.min(a[v],a[v+1],a[v+2])<232||(a[v+3]=0,l[h++]=p)}function d(p){c++,a[p*4+3]<255?f++:u(p)}for(let p=0;p<i;p++)d(p),s>1&&d((s-1)*i+p);for(let p=1;p<s-1;p++)d(p*i),i>1&&d(p*i+i-1);if(f||h*2<c)return bc.set(n,n),n;for(let p=0;p<h;p++){let v=l[p],m=v%i;m>0&&u(v-1),m+1<i&&u(v+1),v>=i&&u(v-i),v+i<i*s&&u(v+i)}return h===l.length?(bc.set(n,n),n):(r.putImageData(o,0,0),bc.set(n,e),e)}function Sc(n,e=!1){if(!n?.width)return null;if(e&&(n=Zw(n)),Tm.has(n))return Tm.get(n);let t=Math.min(1,320/Math.max(n.width,n.height)),i=document.createElement("canvas"),s=i.width=Math.max(1,Math.round(n.width*t)),r=i.height=Math.max(1,Math.round(n.height*t)),o=i.getContext("2d",{willReadFrequently:!0});o.drawImage(n,0,0,s,r);let l=o.getImageData(0,0,s,r).data,h=0;for(let w=3;w<l.length;w+=52)l[w]<48&&h++;let c=h>s*r/13*.015,f=s,u=-1,d=r,p=-1,v=new Map;for(let w=0;w<r;w++)for(let A=0;A<s;A++){let S=(w*s+A)*4;if(l[S+3]<110)continue;f=Math.min(f,A),u=Math.max(u,A),d=Math.min(d,w),p=Math.max(p,w);let M=l[S],R=l[S+1],k=l[S+2],I=Math.max(M,R,k)-Math.min(M,R,k);if(I<28||Math.max(M,R,k)<55)continue;let F=(M>>5)*64+(R>>5)*8+(k>>5),V=v.get(F)||[0,0,0,0,0];V[0]+=I*I,V[1]+=M,V[2]+=R,V[3]+=k,V[4]++,v.set(F,V)}let m=[...v.values()].sort((w,A)=>A[0]-w[0])[0],g,_=0;for(let w of v.values()){let[A,S,M,R,k]=w,I=S/k,F=M/k,V=R/k,H=I-Math.max(F,V),ae=I-Math.min(F,V),z=H>0&&H<I*.58&&V>=F-ae*.72&&V<=F+ae*.4,ie=A*(z?.27:1);ie>_&&(_=ie,g=w)}let x=!1;if(c&&d===0){o.clearRect(0,0,s,1),o.drawImage(n,0,0,n.width,1,0,0,s,1);let w=o.getImageData(0,0,s,1).data,A=0;for(let S=3;S<w.length;S+=4)w[S]>=110&&A++;x=A>=Math.max(2,Math.ceil(s*.02))}let y=Math.floor(Math.max(0,f-1)*n.width/s),T=Math.floor(Math.max(0,d-1)*n.height/r),b=u<0?null:{image:n,transparent:c,accent:Pv(m),discAccent:Pv(g),croppedTop:x,x:y,y:T,w:Math.ceil(Math.min(s,u+2)*n.width/s)-y,h:Math.ceil(Math.min(r,p+2)*n.height/r)-T};return Tm.set(n,b),b}function Am(n,e,t,i,s,r,o,a,l,h){n.imageSmoothingQuality="high",n.drawImage(e.image,t,i,s,r,o,a,l,h)}function wc(n,e,t,i,s,r,o=i){let a=e.image,l=Math.max(s/a.width,r/a.height),h=s/l,c=r/l,f=Math.max(0,(a.height-c)*.035),u=e.transparent?Math.min(f,e.y):f,d=i;if(e.transparent){let v=i+(u-f)*l-Iv;d=e.croppedTop?o:Math.max(o,v)}let p=Math.min(a.height-u,(i+r-d)/l);Am(n,e,Math.max(0,(a.width-h)/2),u,h,p,t,d,s,p*l)}function Lv(n,e,t,i,s,r){let o=Math.min(Math.max(s/e.w,r/e.h),s*1.17/e.w),a=e.w*o;Am(n,e,e.x,e.y,e.w,e.h,t+(s-a)/2,i,a,e.h*o)}function Em(n,e,t,i,s,r,o){if(!e)return;let a=e.transparent?Math.min(e.h,e.w*1.86):e.h,l=Math.min(s/e.w,r/a),h=e.w*l,c=a*l,f=i+Math.min(r*.11,(r-c)/2),u=o!==void 0&&e.transparent,d=u?e.croppedTop?o:Math.max(o,f-Iv):f,p=u?e.h:a;Am(n,e,e.x,e.y,e.w,p,t+(s-h)/2,d,h,p*l)}var Pm="#8ed2ff",Uv="M12 597H167L210 568H535L565 543H628",Nv=18,Su=new Path2D(`M314.2 ${Nv}H486L456 112H622V543H565L535 568H210L167 597H18V72H290Z`),Im=new Path2D("M0 0H640V896H0Z");Im.addPath(Su);var jw=new Path2D("M2 2H638V894H2Z M44 12H608L628 32V852L596 884H44L12 852V44Z"),Jw=new Path2D("M12 72H18V595H12Z M314 12H488L486 18H312Z M622 112H628V543H622Z"),Qw="M17 77V570L29 585 M316 17H485 M622 115V528L610 539 M44 12L12 44 M12 852L44 884 M596 884L628 852",eT=new Path2D(Uv+"V884H12Z"),tT=new Path2D("M12 594H166L209 565H534L564 540H628V546H566L536 571H211L168 600H12Z"),nT=new Path2D("M14 14H316L290 72H14Z"),iT=new Path2D("M488 12H628V112H456Z"),sT=new Path2D("M506 17H621L605 70H490Z"),rT=new Path2D("M12 791H36L46 797H594L604 791H628V805H605L595 802H45L35 805H12Z"),oT=new Path2D("M300 821H336L340 825V853L336 857H304L300 853Z M304 825H336V853H304Z"),Rm=new Path2D("M60 88H580L590 98V546L580 556H60L50 546V98Z"),Dv=new Path2D("M46 104V94L56 84H84L80 91H60L53 98V104Z M556 84H584L594 94V104H587V98L580 91H560Z M46 540H53V546L60 553H80L84 560H56L46 550Z M587 540H594V550L584 560H556L560 553H580L587 546Z"),Bv=[[18,23],[627,13],[18,875],[622,875]],aT=[[0,"#596679"],[.29,"#8e9eaf"],[.49,"#c8d4e0"],[.56,"#9aa8ba"],[.74,"#728194"],[1,"#536073"]],lT=[[0,"#596679"],[.25,"#b6c5d4"],[.45,"#edf4fb"],[.51,"#c2cfdd"],[.76,"#8e9eaf"],[1,"#c8d4e0"]],cT=[[0,"#a8b6c8"],[.28,"#dde5ef"],[.56,"#bac6d6"],[.73,"#d5e0ec"],[1,"#95a5b9"]],kv={saber:"M-112 85L71 -100L112 -118L96 -74L-85 110ZM-90 50L-49 91",caster:"M0 -120L69 -24L0 33L-69 -24ZM0 33V116M-97 11L-72 60L-27 78M97 11L72 60L27 78",shielder:"M0 -116L102 -76L84 27L48 83L0 119L-48 83L-84 27L-102 -76ZM0 -84V81",ranger:"M-104 -76Q72 -85 89 101L8 5ZM-75 89L90 -77M42 -73L96 -84L85 -32",ex:"M0 -118L112 -13L0 119L-112 -13ZM-112 -13H112M0 -118L-38 -13L0 119L38 -13Z"};function Gn(n,e,t,i){n.strokeStyle=t,n.lineWidth=i,n.stroke(new Path2D(e))}function pi(n,e,t,i,s,r){let o=n.createLinearGradient(e,t,i,s);for(let[a,l]of r)o.addColorStop(a,l);return o}function Is(n,e,t,i="nonzero"){n.fillStyle=t,n.fill(e,i)}var Cm=new Map;function Ov(n,e,t,i=2.4){if(!Cm.has(i)){let o=[new Path2D,new Path2D],a=71243;for(let l=0;l<955;l+=i)a=Math.imul(a,1664525)+1013904223>>>0,o[a>>>8&1].rect((a>>>18)%930-270,l,65+(a>>>6)%520,.78);Cm.set(i,o)}let[s,r]=Cm.get(i);n.save(),n.transform(1,-.09,0,1,0,0),Is(n,s,t),Is(n,r,e),n.restore()}function Fv(n,e,t,i,s="nonzero"){n.save(),n.clip(e,s),n.fillStyle=t,n.fillRect(0,0,640,896),n.globalAlpha=i,Ov(n,"#e2f0ff","#182230"),n.restore()}function zv(n,e,t,i,s){n.beginPath(),n.arc(e,t,i,0,Math.PI*2),n.strokeStyle=s,n.lineWidth=1.05,n.stroke()}function wu(n){let e=document.createElement("canvas");e.width=e.height=96;let t=e.getContext("2d"),i=t.createImageData(96,96),s=314159;for(let r=0;r<96;r++)for(let o=0;o<96;o++){s=Math.imul(s,1664525)+1013904223>>>0;let a=(r*96+o)*4,l=s>>>31?255:0;i.data[a]=i.data[a+1]=i.data[a+2]=l,i.data[a+3]=2+(s>>>26)*.19+((o+r)%8<2?3:0)}return t.putImageData(i,0,0),n.createPattern(e,"repeat")}function Tu(n,e,t,i,s){n.fillStyle=s,n.beginPath();for(let r=0;r<i;r+=7)for(let o=r%14?3.5:0;o<=640;o+=7){let a=1-Math.abs(r+.71*o-e)/t;if(a<=.04)continue;let l=2.1*Math.sqrt(a);n.moveTo(o+l,r),n.arc(o,r,l,0,Math.PI*2)}n.fill()}function hT(n,e,t){n.fillStyle="#2f333d",n.fill(new Path2D("M0 380L190 245H230L0 408Z M640 106L548 170H495L640 69Z")),Tu(n,518,95,608,"#626872"),Gn(n,"M32 134V463L51 482 M607 128V189 M607 405V485L587 505 M40 477L120 420 M533 177L601 129","#636a76",1),n.beginPath();for(let i=0;i<34;i++){let s=151+i*9;n.moveTo(32,s),n.lineTo(32+(i%5===0?12:4),s)}n.stroke(),n.save(),n.translate(607,204),n.rotate(Math.PI/2),n.font="600 13px Consolas, monospace",n.textAlign="left",n.fillStyle="#a2a8b1",n.fillText("ARCHIVE // UNIT-"+String(e.seriesId||1).padStart(2,"0"),0,0),n.restore();for(let[i,s]of[[32,120],[603,505],[100,500]])Gn(n,`M${i-7} ${s}h14 M${i} ${s-7}v14`,"#9298a3",1);n.globalAlpha=.58,n.fillStyle=t,n.fillRect(0,0,640,612)}function Vv(n){n.save(),n.strokeStyle="#424751",n.lineWidth=1,n.strokeRect(3.5,3.5,633,889),n.strokeRect(6.5,6.5,627,883),Gn(n,"M259 39l9 -13 M267 39l9 -13 M275 39l9 -13","#454953",2.3),n.setLineDash([2,5]),Gn(n,"M18 606H165L210 576H533L565 552H622","#a2a6ad",1.2),n.restore()}function Hv(n,e,t,i){if(t===1){n.fillStyle="#0c1016",n.fillRect(0,0,640,896),n.save(),Hr(n),n.fillStyle=pi(n,45,24,565,595,[[0,"#1c2531"],[1,"#10151d"]]),n.fillRect(0,0,640,600),n.fillStyle=pi(n,155,145,380,570,[[0,"#738eab00"],[.42,"#738eab2b"],[.53,"#9ebbd834"],[1,"#738eab00"]]),n.fillRect(0,0,640,600),Ov(n,"#bad1eb11","#05091037",3.6),n.save(),n.translate(247,284),n.scale(2.06,2.06),n.lineJoin="bevel";let r=kv[e.classId]||kv.ex;Gn(n,r,"#060a11a6",8),n.translate(-1,-1),Gn(n,r,"#a4bfd73d",6),n.restore(),Gn(n,"M35 116V93H57 M583 128H605V151 M35 558V580H57 M583 526H604V504","#8ca7bf9c",1.2),n.restore();return}let s=n.createLinearGradient(42,0,555,612);s.addColorStop(0,"#23262d"),s.addColorStop(1,"#16181e"),n.fillStyle=s,n.fillRect(0,0,640,896),n.save(),n.beginPath(),n.rect(0,0,640,601),n.clip(),hT(n,e,i),n.restore()}var fT="M0 601H167L210 572H535L565 547H640V805H0Z";function Lm(n,e){if(e===0){Is(n,new Path2D(fT),"#0b0b0c");return}n.save(),n.clip(eT),n.fillStyle=pi(n,130,560,425,885,[[0,"#1a222d"],[.31,"#121720"],[1,"#0d1118"]]),n.fillRect(12,543,616,341),n.fillStyle="#05091035";for(let t=31;t<628;t+=37)n.fillRect(t,543,8,341);n.beginPath();for(let t=-190;t<850;t+=5)n.moveTo(t,543),n.lineTo(t-211,884);n.lineWidth=.8,n.strokeStyle="#bfcfe01a",n.stroke(),n.restore()}function Hr(n){n.clip(Su)}function Gv(n){n.save(),Hr(n),n.lineJoin="bevel",n.strokeStyle="#05080dc0",n.lineWidth=4,n.stroke(Su),n.strokeStyle="#05080d58",n.lineWidth=12,n.stroke(Su),n.restore()}function Au(n,e,t){let i=t||pi(n,20,0,606,865,aT),s=[[jw,i,"evenodd"],[tT,i],[rT,i],[oT,i,"evenodd"],[nT,t||pi(n,21,19,304,65,cT)],[sT,t||pi(n,490,67,621,16,lT)]];for(let[r,o,a]of s)t?Is(n,r,o,a):Fv(n,r,o,.16,a);e&&(n.save(),Hr(n),t?Is(n,Dv,t):Fv(n,Dv,i,.16),n.restore())}function Wv(n,e){n.save(),Is(n,Jw,pi(n,12,0,628,375,[[0,"#435063"],[.11,"#111923"],[.48,"#566579"],[1,"#1b2431"]])),Is(n,iT,pi(n,480,14,606,112,[[0,"#394453"],[.42,"#101821"],[1,"#0b111a"]])),Gn(n,Uv,"#070b10",11),Au(n,e),Gn(n,"M44 12H608L628 32V852L596 884H44L12 852V44Z","#101720",1.6),Gn(n,"M3.5 23V873L23 892.5H617L636.5 873V23L617 3.5H23Z","#dbebfc66",1),Is(n,new Path2D("M488 77H626V93H482Z"),"#080c12"),Gn(n,"M483 93H626","#778697",1),Gn(n,"M478 72L493 29M482 72L493 41","#647388",1.1),Gn(n,"M513 23h21m-24 4h9 M586 63h14","#3d4c60",1.25),Gn(n,"M19 69H160m6 0h13",Pm,2.4),n.font="900 46px Bahnschrift, Arial, sans-serif",n.textAlign="center",n.textBaseline="alphabetic",n.fillStyle="#f2f7fd",n.fillText("R",556.8,60),n.fillStyle="#10151d",n.fillText("R",556,59);for(let[t,i]of Bv)zv(n,t,i,3.8,"#3b4858"),Is(n,new Path2D(`M${t-2.3} ${i-1.3}l2.3 -1.4 2.3 1.4v2.6l-2.3 1.4-2.3-1.4Z`),"#161e2a");Gn(n,"M279 889H361 M302 887V891 M311 887V891 M320 886V892 M329 887V891 M338 887V891","#364456",1.25),n.restore()}function Tc(n,e){n.save(),n.lineJoin="bevel",Gn(n,Qw,e,1.5),Gn(n,"M22 14H316L290 72 M490 70L506 17H621 M605 70H568 M37 608H111L100 671H25Z",e,1.5),Gn(n,"M19 594H166L209 565H534L564 540H621 M37 792L46 797H594L603 792 M304 821H336L340 825",e,1.35),Gn(n,"M75 683.5H608 M320 810V819 M320 858V868 M289 891H351",e,1);for(let[t,i]of Bv)zv(n,t,i,3.2,e);for(let t=0;t<8;t++){let i=537+t*8;Gn(n,`M${i} 678l-3 ${t%3?5:9}`,e,1.4)}n.restore()}function Ac(n,e,t=0){if(t===1){n.save(),Hr(n),e.transparent?wc(n,e,18,22,604,575,Nv+2):(n.clip(Rm),wc(n,e,50,88,540,468)),n.restore();return}e.transparent?wc(n,e,0,19,640,597,10):wc(n,e,58,92,524,490)}function Xv(n){n.save(),Hr(n),n.lineJoin="bevel",n.strokeStyle="#0a0f17",n.lineWidth=6,n.stroke(Rm),n.strokeStyle="#7f90a4",n.lineWidth=1.2,n.stroke(Rm),n.restore()}function qv(n,e,t){let i=n.getContext("2d");i.save(),i.scale(n.width/640,n.height/896),i.clearRect(0,0,640,896),i.fillStyle="#fff",t||(i.fill(new Path2D("M0 66H286L311 0H493L461 99H640V539H564L537 563H209L166 592H0Z")),i.globalCompositeOperation="destination-out",e?Ac(i,e):i.fillRect(166,230,304,177),i.globalCompositeOperation="source-over"),i.strokeStyle="#fff",i.lineWidth=7,i.strokeRect(3.5,3.5,633,889),i.restore()}function uT(n,e,t){!e||t||(Ac(n,e,1),n.globalCompositeOperation="source-in",n.fillStyle="#000",n.fillRect(0,0,640,896),n.globalCompositeOperation="source-over")}function Dm(n,e,t,i=!1){let s=n.getContext("2d");s.save(),s.scale(n.width/640,n.height/896),s.clearRect(0,0,640,896);let r=!!(e&&!e.transparent);uT(s,e,t),i&&(s.globalCompositeOperation="destination-out"),Is(s,Im,"#0000ff","evenodd"),Au(s,r,"#ff0000"),Tc(s,"#00ff00"),s.restore()}function Yv(n,e,t,i){let s=580+t,r=e.getContext("2d");r.save(),r.setTransform(e.width/640,0,0,e.height/896,0,0),r.clearRect(0,0,640,896),r.drawImage(n,0,0,640,896),r.globalCompositeOperation="source-in";let o=pi(r,s-92,315,s+90,223,[[0,"#eaf5ff00"],[.35,"#eaf5ff0a"],[.5,"#eff8ff3b"],[.57,"#eaf5ff18"],[1,"#eaf5ff00"]]);r.fillStyle=o,r.fillRect(0,0,640,896),r.globalCompositeOperation="source-over";let a=pi(r,s-400,640,s+100,480,[[0,"#b8d7ff00"],[.53,"#b8d7ff08"],[1,"#b8d7ff00"]]);Is(r,Im,a,"evenodd");let l=pi(r,s-385,310,s+82,170,[[0,"#dcf0ff00"],[.3,"#dcf0ff13"],[.52,"#eff8ff3d"],[.63,"#d6edff2a"],[1,"#dcf0ff00"]]);Au(r,i,l);let h=pi(r,s-380,310,s+20,108,[[0,"#65748719"],[.31,"#99a8bb44"],[.48,"#f4f8ffe6"],[.54,"#ccd6e175"],[.78,"#58647633"],[1,"#95a3b719"]]);Tc(r,h),r.restore()}var Fo;function $v(n,e,t,i=0,s=0,r=0){let o=!!(e&&!e.transparent),a=Math.round(i*220-s*130+36*Math.sin(r*.55));if(!t){Fo??=document.createElement("canvas"),(Fo.width!==640||Fo.height!==896)&&(Fo.width=640,Fo.height=896);let c=Fo.getContext("2d");c.setTransform(1,0,0,1,0,0),c.clearRect(0,0,640,896),c.save(),Hr(c);let f=pi(c,60+a,20,580+a,590,[[0,"#44ebff16"],[.28,"#9b6bff15"],[.55,"#ff6ec718"],[.78,"#ffe76b16"],[1,"#44ebff16"]]);c.fillStyle=f,c.fillRect(0,0,640,610);let u=pi(c,40+a,40,600+a,560,[[0,"#5ef4ff34"],[.25,"#ad78ff34"],[.5,"#ff73cb3a"],[.75,"#ffe57034"],[1,"#5ef4ff34"]]);c.strokeStyle=u,c.lineWidth=1.5,c.beginPath();for(let p=-600;p<1240;p+=11)c.moveTo(p,0),c.lineTo(p-600,610);c.stroke();let d=["#62f5ff","#ff79d3","#ffe878","#b78aff"];for(let p=0;p<24;p++){let v=32+(p*251+41)%576,m=28+(p*173+p*7+17)%540,g=.48+.52*Math.sin(p*2.1+r*1.4+i*3),_=(1.4+p%4*.55)*(.75+.35*g);c.globalAlpha=.16+.22*g,c.fillStyle=d[p%d.length],c.beginPath(),c.moveTo(v,m-_*1.5),c.lineTo(v+_*.28,m-_*.28),c.lineTo(v+_,m),c.lineTo(v+_*.28,m+_*.28),c.lineTo(v,m+_*1.5),c.lineTo(v-_*.28,m+_*.28),c.lineTo(v-_,m),c.lineTo(v-_*.28,m-_*.28),c.closePath(),c.fill()}c.restore(),e&&(c.save(),c.globalCompositeOperation="destination-out",Ac(c,e,1),c.restore()),n.save(),n.globalCompositeOperation="screen",n.drawImage(Fo,0,0,640,896),n.restore()}n.save(),n.globalCompositeOperation="screen";let l=pi(n,30+a,20,610+a,870,[[0,"#4be9ff1b"],[.24,"#8d6dff1d"],[.49,"#ff68c420"],[.74,"#ffe16c1d"],[1,"#58f2ff1a"]]);Au(n,o,l);let h=pi(n,40+a*.7,860,600+a*.7,40,[[0,"#62f5ff44"],[.33,"#ff77cf44"],[.66,"#ffe97d44"],[1,"#9d74ff44"]]);Tc(n,h),n.restore()}var dT=25.6.toFixed(1),Eu=`
vec3 archiveFoil(vec3 ink, vec2 uv, vec2 tilt, float coverage, float strength) {
  vec2 paper = uv * vec2(1.,1.4);
  vec2 grid = vec2(paper.x + paper.y, paper.x - paper.y) * ${dT};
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
`;function Cu(n,e,t,i=!1){n.save();let s=320+(e*.93-t*.46)*640/.81,r=[[0,"#ff66c44c"],[.2,"#ffe45e50"],[.42,"#5effcb50"],[.64,"#48d9ff50"],[.84,"#ad75ff50"],[1,"#ff66c44c"]],o=n.createLinearGradient(s-260,720,s+260,180);for(let[c,f]of r)o.addColorStop(c,f.slice(0,7)+(i?"0e":"16"));n.fillStyle=o,n.fillRect(0,0,640,896);let a=n.createLinearGradient(s-210,610,s+210,270);for(let[c,f]of r)a.addColorStop(c,f);n.globalAlpha*=i?.45:.82,n.strokeStyle=a,n.lineWidth=1.5,n.beginPath();for(let c=-900;c<1550;c+=25)n.moveTo(c,0),n.lineTo(c+896,896);n.stroke();let l=n.createLinearGradient(s+210,610,s-210,270);for(let[c,f]of r)l.addColorStop(c,f);n.strokeStyle=l,n.beginPath();for(let c=-900;c<1550;c+=25)n.moveTo(c,0),n.lineTo(c-896,896);n.stroke();let h=["#ff77d6","#ffe768","#5ff5ff","#c28fff"];for(let c=0;c<55;c++){let f=(c*281+37)%640,u=(c*157+c*c*3+19)%896,d=(f/640-.5)*.81+(.5-u/896)*.62-e*.93+t*.46,p=Math.exp(-d*d/.09);if(p<.08)continue;n.save(),n.globalAlpha*=.18+.34*p,n.fillStyle=h[c%h.length];let v=1.5+c%5*.48;n.beginPath(),n.moveTo(f,u-v*1.6),n.lineTo(f+v*.3,u-v*.3),n.lineTo(f+v,u),n.lineTo(f+v*.3,u+v*.3),n.lineTo(f,u+v*1.6),n.lineTo(f-v*.3,u+v*.3),n.lineTo(f-v,u),n.lineTo(f-v*.3,u-v*.3),n.closePath(),n.fill(),n.restore()}n.restore()}var yn=640,Tn=896,Gr=[[126,446,234,307,372,307,344,342,253,342,180,436,232,436,300,350,350,350,264,460,140,460],[285,516,375,400,501,400,516,416,407,557,269,557,296,522,387,522,463,424,409,424,336,516],[198,490,212,472,427,374,414,392]],Lu=[38,94,94,38,525,38,602,115,602,790,535,858,116,858,38,780];function Jt(n,e,t,i,s=1){n.beginPath(),n.moveTo(e[0],e[1]);for(let r=2;r<e.length;r+=2)n.lineTo(e[r],e[r+1]);n.closePath(),t&&(n.fillStyle=t,n.fill()),i&&(n.strokeStyle=i,n.lineWidth=s,n.stroke())}function Ai(n,e,t,i=1){if(t){n.beginPath(),n.moveTo(e[0],e[1]);for(let s=2;s<e.length;s+=2)n.lineTo(e[s],e[s+1]);n.lineWidth=i,n.strokeStyle=t,n.stroke()}}function jv(n,e){n.save();for(let[t,i]of[[44,45],[596,45],[44,851],[596,851]])n.strokeStyle=e,n.lineWidth=1.5,n.beginPath(),n.arc(t,i,7,0,2*Math.PI),n.stroke(),Ai(n,[t-13,i,t+13,i],e),Ai(n,[t,i-13,t,i+13],e);n.restore()}function pT(n){return[58+n,308,58+n,202+n,135+n,125+n,301+n,125+n,329+n,97+n]}var Ni=[["#20262b","#2c343b","#424a50","#586269"],["#29323b","#43515b","#667480","#96a7b1"],["#5b6575","#9da5b2","#dce3ee","#ffffff"],["#100d18",fn.valley,fn.face,fn.peak],["#6d7892","#adb7c9","#e2e6ed","#fffdf6"]],mT=[["#30363d","#151a20","#222930","#101419"],["#202020","#1b1b1b","#161616","#101010"],["#1a122b","#0d0916","#181124","#100c18"],["#dfe5ef","#dbe1ec","#cdd5e4","#bcc7da"]],Kv=[.8,.84,.6,.49,.39];function Wr(n,e){n.translate(320,434),n.scale(Kv[e],Kv[e]),n.translate(-320,-434)}function Xr(n,e,t){if(e===2)return;let[i,s,r,o]=t;if(e===3){for(let a of[-1,1]){n.save(),n.translate(320,0),n.scale(a,1),Jt(n,[10,178,174,231,238,303,204,408,181,355,207,308,152,255,10,208],s,r,2),Jt(n,[15,180,175,232,235,302,218,305,164,249,15,198],r),Jt(n,[175,240,222,294,203,295,164,250],o),Jt(n,[220,438,195,560,135,618,8,707,36,649,149,557,181,494],s,r,2),Jt(n,[195,554,188,573,12,707,73,638],r),Ai(n,[228,434,206,560,135,631,13,716],o,2.5);for(let l=0;l<4;l++){let h=125+10*l,c=270+l*4;Ai(n,[h,c,h+7,c+11],o,2)}n.restore()}return}for(let a of[-1,1]){n.save(),n.translate(320,0),n.scale(a,1),Jt(n,[0,95,107,263,62,333,0,257],a>0?r:s,r,2),Jt(n,[0,95,63,333,0,257],a>0?s:i),Jt(n,[117,258,228,417,146,502,97,414,65,338],a>0?i:s,r,2),Jt(n,[117,258,227,417,188,430,158,361],r),Jt(n,[193,445,232,425,104,633,67,599],s,r,2),Jt(n,[98,639,0,785,0,598,56,560],a>0?s:r,r,2),Jt(n,[65,607,0,785,6,660],a>0?i:s),Jt(n,[188,268,273,379,247,396,218,329],s,r,2),Jt(n,[231,525,253,495,210,595,175,627],s,r,1.5),Ai(n,[0,95,106,263,164,340],o,3),Ai(n,[228,431,103,636,0,785],o,2);for(let l=1;l<8;l++){let h=10*l;Ai(n,[1,111+h*1.5,h*.65,212+h],r,1.1)}n.restore()}}function Jv(n,e=0,t=0){let i=n.createRadialGradient(320-e*48,434-t*48,12,320,434,300);i.addColorStop(0,"#b2bdd4"),i.addColorStop(1,"#cbd4e4"),Du(n,4,i),n.save(),n.clip();for(let[s,r]of[[21,"#4351720b"],[12,"#43517213"],[5,"#43517220"]])n.strokeStyle=r,n.lineWidth=s,n.stroke();n.restore()}function Fm(n,e,t=0,i=0){Jt(n,Lu,null,e||"#606875",2.4),n.save(),n.translate(320,448),n.scale(.974,.981),n.translate(-320,-448),Jt(n,Lu,null,e||"#424955",1.4),n.restore(),jv(n,e||"#8a929d"),n.save(),Wr(n,0);for(let[s,r]of Gr.entries())e||(n.save(),n.translate(-1.1+t*1.6,-1.8-i*1.6),Jt(n,r,"#0d1015","#14171c",2),n.restore()),Jt(n,r,e||["#838d9c","#78828f","#8a93a2"][s]);n.restore(),n.textAlign="center",n.textBaseline="alphabetic",n.font="600 17px Consolas, monospace",n.fillStyle=e||"#a1a8b3",n.fillText("N // STANDARD ARCHIVE",320,788);for(let s=0;s<29;s++)n.fillRect(265+s*3.8,801,s%3===0?2.2:1.1,s%5===0?12:8)}function Cc(n,e,t){if(!e)return Fm(n,t);Jt(n,Lu,null,t,e?2.5:2),jv(n,t),n.save(),Wr(n,e);for(let i of Gr)Jt(n,i,t);n.restore(),n.textAlign="center",n.textBaseline="alphabetic",n.font="600 15px Consolas, monospace",n.fillStyle=t,n.fillText("R // TITANIUM EDITION",320,806)}function gT(n,e){if(!e){n.fillStyle="#1b1e24",n.fillRect(0,0,yn,Tn),Jt(n,[0,0,478,0,0,335],"#262a33"),Jt(n,[640,466,640,896,68,896],"#262a33"),Tu(n,321,42,338,"#464d58"),Tu(n,924,46,896,"#383e49");for(let s=0;s<5;s++){let r=109+s*11;Ai(n,[r,78,r+10,63],"#737c89",3),Ai(n,[665-r,764,655-r,779],"#737c89",3)}n.save(),n.globalAlpha=.58,n.fillStyle=wu(n),n.fillRect(0,0,yn,Tn),n.restore(),Fm(n);return}let t=n.createLinearGradient(32,32,586,850);if(t.addColorStop(0,"#232a35"),t.addColorStop(1,"#151a22"),n.fillStyle=t,n.fillRect(0,0,yn,Tn),e){n.save(),n.transform(1,-.09,0,1,0,0);let s=71243;for(let r=0;r<960;r+=1.7){s=Math.imul(s,1664525)+1013904223>>>0;let o=(s>>>18)%930-270;n.fillStyle=s&256?"#d0e0f415":"#03060b4d",n.fillRect(o,r,65+(s>>>6)%520,.78)}n.restore()}n.save(),n.translate(.8,1.1),Cc(n,e,"#090e14"),n.translate(-1.6,-2.2),Cc(n,e,"#4f5d6e"),n.restore();let i=n.createLinearGradient(142,190,498,640);for(let[s,r]of[[0,"#596679"],[.37,"#8e9eaf"],[.5,"#c1ccd8"],[.64,"#728194"],[1,"#536073"]])i.addColorStop(s,r);Cc(n,e,i)}function Qv(n,e){if(n.save(),e<2){gT(n,e),n.restore();return}let t=e===2||e===4?n.createRadialGradient(320,420,16,320,448,547):n.createLinearGradient(30,0,585,Tn),i=mT[Math.max(0,e-1)];t.addColorStop(0,i[0]),t.addColorStop(.28,i[1]),t.addColorStop(.65,i[2]),t.addColorStop(1,i[3]),n.fillStyle=t,n.fillRect(0,0,yn,Tn),n.save(),e===4?bm(n):(Mu(n,e),e===2&&Ev(n)),n.restore(),Xr(n,e,Ni[e]),e===4&&Jv(n),km(n,e),n.restore()}function km(n,e){let t=e>=2;n.save(),Wr(n,e);let i=n.createLinearGradient(110,270,477,578);i.addColorStop(0,t?Ni[e][2]:"#56606a"),i.addColorStop(.35,t?Ni[e][0]:"#323b44"),i.addColorStop(.52,t?Ni[e][3]:Ni[e][2]),i.addColorStop(.7,t?Ni[e][1]:"#38414b"),i.addColorStop(1,t?Ni[e][0]:"#252d35");for(let r of Gr)n.save(),n.translate(1.5,4),Jt(n,r,t?Ni[e][0]:"#090c10",t?Ni[e][0]:"#0e1318",2),n.restore(),Jt(n,r,i,Ni[e][2],1.7);let s=t?Ni[e][3]:e===1?"#798590":"#565f69";Ai(n,[126,446,234,307,370,307],s,2.5),Ai(n,[516,416,407,557,271,557],s,2),e>=2&&(Ai(n,[218,326,234,307,279,307],e===2?Ni[2][3]:e===4?"#efdfc9":fn.peak,2),Ai(n,[449,502,407,557,375,557],e===2?Ni[2][2]:e===4?"#c8d8e8":fn.face,1.5)),n.restore()}function Du(n,e,t){e===3?Jt(n,[320,207,466,259,522,315,492,493,463,555,320,662,177,555,148,493,118,315,174,259],t):e===4&&Jt(n,[320,137,523,434,320,731,117,434],t)}function e2(n){let e=n===3?1536:768,t=Math.round(e*Tn/yn),i=document.createElement("canvas");i.width=e,i.height=t;let s=i.getContext("2d",{willReadFrequently:!0,alpha:!1});s.scale(e/yn,t/Tn);let r=new Uint8Array(e*t*4);function o(a,l){s.fillStyle="#000",s.fillRect(0,0,yn,Tn),l();let h=s.getImageData(0,0,e,t).data;for(let c=0;c<h.length;c+=4)r[c+a]=h[c]}return o(0,()=>{if(n<2)return Cc(s,n,"#fff");n!==2&&n!==3&&Jt(s,Lu,null,"#767676",3),Xr(s,n,["#383838","#666666","#979797","#b4b4b4"]),s.save(),Wr(s,n);for(let a of Gr)Jt(s,a,"#fff","#eee",1.7);s.restore()}),n===4&&(o(1,()=>Ai(s,pT(0),"#fff",1.3)),o(2,()=>{s.save(),Wr(s,4);for(let a of Gr)Jt(s,a,"#fff");s.restore()})),n===3&&o(2,()=>{let a=s.createLinearGradient(30,200,610,695);for(let[l,h]of[[0,"#acacac"],[.42,"#565656"],[.67,"#484848"],[1,"#a0a0a0"]])a.addColorStop(l,h);s.fillStyle=a,s.fillRect(0,0,yn,Tn),Xr(s,n,["#666","#888","#bdbdbd","#aaa"])}),n>=3&&o(3,()=>Du(s,n,"#fff")),{data:r,width:e,height:t}}function t2(n){let e=document.createElement("canvas");e.width=n===3?1280:960,e.height=e.width*Tn/yn;let t=e.getContext("2d",{willReadFrequently:!0});t.scale(e.width/yn,e.height/Tn),Mu(t,n,!0),t.globalCompositeOperation="destination-out",Xr(t,n,["#fff","#fff","#fff","#fff"]),n===3?Du(t,n,"#fff"):(t.beginPath(),t.arc(320,434,199,0,2*Math.PI),t.fillStyle="#fff",t.fill());let{data:i,width:s,height:r}=t.getImageData(0,0,e.width,e.height);return{data:new Uint8Array(i.buffer),width:s,height:r}}function n2(){let n=document.createElement("canvas");n.width=960,n.height=1344;let e=n.getContext("2d",{willReadFrequently:!0});e.scale(n.width/yn,n.height/Tn),bm(e,!0),e.globalCompositeOperation="destination-out",Xr(e,4,["#fff","#fff","#fff","#fff"]),Jt(e,[320,124,533,434,320,744,107,434],"#fff");let{data:t,width:i,height:s}=e.getImageData(0,0,n.width,n.height);return{data:new Uint8Array(t.buffer),width:i,height:s}}var Ru,Pu;function vT(n,e,t,i){if(!Ru){Ru=new Path2D,Pu=new Path2D;let h=293,c=()=>(h=Math.imul(h,1664525)+1013904223>>>0)/4294967296;for(let f=0;f<Tn;f+=6)for(let u=0;u<yn;u+=6){if(c()<.4)continue;let d=u+c()*5,p=f+c()*5;Ru.rect(d,p,.48+c()*.42,.65)}for(let f=-yn;f<Tn+yn;f+=3.4)Pu.moveTo(0,f),Pu.lineTo(yn,f+yn*.66)}n.save(),n.beginPath(),n.rect(0,0,yn,Tn),n.moveTo(320,95),n.lineTo(548,417),n.lineTo(320,785),n.lineTo(92,417),n.closePath(),n.clip("evenodd");let s=.72/yn,r=-.68/Tn,o=s*s+r*r,a=.02+.85*e-.38*t+.1*Math.sin(i*.65),l=n.createLinearGradient((a-.54)*s/o,(a-.54)*r/o,(a+.54)*s/o,(a+.54)*r/o);for(let h=0;h<=24;h++){let c=(h/24-.5)*1.08,f=.1*Math.exp(-((c/.22)**2))+.08*Math.exp(-(((c+.027)/.085)**2));l.addColorStop(h/24,"rgba("+(c<0?"210,219,235":"184,196,216")+","+f+")")}n.fillStyle=l,n.fillRect(0,0,yn,Tn),n.strokeStyle=l,n.lineWidth=.5,n.stroke(Pu),n.fill(Ru),n.restore()}function xT(n,e,t,i){n.save();for(let[s,r,o]of ym){let a=.71*(s/yn-r/Tn),l=a-.76*e+.43*t-.085*Math.sin(i*.57),h=a-.86*e+.46*t-.065*Math.sin(i*.51),f=Math.max(Math.exp(-((h/.088)**2)),Math.exp(-(((l+.037)/.095)**2)),.79*Math.exp(-(((l-.208)/.059)**2)))**3*(.44+.56*Math.min(1,Math.hypot(e,t)*3));if(!(f<.02)){n.save(),n.translate(s,r);for(let[u,d,p]of[[0,o,f],[Math.PI/4,o*.42,f*.45]])n.save(),n.rotate(u),n.globalAlpha=p,Jt(n,[0,-d,.65,-.65,d,0,.65,.65,0,d,-.65,.65,-d,0,-.65,-.65],"#fffffc"),n.restore();n.restore()}}n.restore()}var Ec,Zv=["#5d5082","#4a6375","#725277"];function yT(n,e,t,i,s=!1){if(!Ec){Ec=Array.from({length:16},()=>new Path2D);let a=21973,l=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296,h=Array.from({length:17},(c,f)=>Array.from({length:13},(u,d)=>[(d-1+l()*.63)*64,(f-1+l()*.63)*64]));for(let c=1;c<h.length;c++)for(let f=1;f<h[c].length;f++){let u=Ec[Math.floor(l()*Ec.length)];u.moveTo(...h[c-1][f-1]),u.lineTo(...h[c-1][f]),u.lineTo(...h[c][f]),u.lineTo(...h[c][f-1]),u.closePath()}}let r=Math.min(1,Math.hypot(e,t)*3),o=.5+.5*Math.cos(i*.59);n.save();for(let[a,l]of Ec.entries()){let h=.5+.5*Math.cos(a*Math.PI/8+e*4.8+t*3.2+(s?i*.35:0));s?(n.fillStyle=Zv[a%Zv.length],n.globalAlpha=.032+.055*h+(.04*o+.18*r)*h**6):(n.fillStyle="#4a257a",n.globalAlpha=.018+.038*h+(.06*o+.57*r)*h**15),n.fill(l)}n.restore()}function Iu(n,e,t,i,s,r,o){let a=i*.9+s*.45,l=2*Math.PI;if(t===4)vT(n,i,s,r),Sv(n,i,s,r,o);else if(t>=2){if(t===3&&(yT(n,i,s,r,o),o)){let h=n.createLinearGradient(0,0,yn,Tn);h.addColorStop(0,"rgba(170,225,255,0)"),h.addColorStop(.45,"rgba(205,190,255,.045)"),h.addColorStop(.6,"rgba(245,215,190,.045)"),h.addColorStop(1,"rgba(170,225,255,0)"),n.save(),n.globalCompositeOperation="screen",n.fillStyle=h,n.fillRect(0,0,yn,Tn),n.restore()}if(wv(n,t,i,s,r),t===3){let h=a*410+16*Math.sin(r*.56),c=n.createLinearGradient(90+h,315,423+h,531);for(let[f,u]of[[0,fn.valley],[.35,fn.face],[.49,fn.peak],[.66,fn.valley],[1,fn.face]])c.addColorStop(f,u);if(Xr(n,t,[Ni[t][0],c,fn.face,fn.peak]),o){n.save(),n.globalCompositeOperation="screen";let f=n.createLinearGradient(90+h,315,423+h,531);for(let[u,d]of[[0,"rgba(180,235,255,.09)"],[.5,"rgba(235,205,255,.11)"],[1,"rgba(255,230,190,.08)"]])f.addColorStop(u,d);Xr(n,t,[null,f,f,f]),n.restore()}}if(t===2){Cv(n,i,s,r,o?1:0),km(n,t);let h=320+i*440-s*210,c=n.createLinearGradient(h-85,445,h+85,484);c.addColorStop(0,"transparent"),c.addColorStop(.48,"#f5f7fb9c"),c.addColorStop(1,"transparent"),n.save(),Wr(n,t);for(let f of Gr)Jt(n,f,c);n.restore()}}if(t>=3){if(t===4){let h=i*105+s*70+38*Math.sin(r*.39),c=n.createLinearGradient(248+h,486,391+h,385);c.addColorStop(0,Ti(0,0)),c.addColorStop(.4,Ti(.14+i*.9,.87)),c.addColorStop(.62,Ti(.47+i*.9,.7)),c.addColorStop(1,Ti(0,0)),Xr(n,t,[null,c,c,c])}if(n.save(),t===4?Jv(n,i,s):Du(n,t,"#15101e"),n.clip(),t===3&&o){n.save(),n.globalCompositeOperation="screen";let h=n.createRadialGradient(320-i*32,434-s*32,20,320,434,205);h.addColorStop(0,"rgba(160,220,255,.065)"),h.addColorStop(.55,"rgba(195,155,255,.075)"),h.addColorStop(1,"rgba(245,215,180,0)"),n.fillStyle=h,n.fillRect(90,190,460,490),n.restore();let c=n.createLinearGradient(117,137,523,731);c.addColorStop(0,"rgba(170,225,255,.14)"),c.addColorStop(.5,"rgba(205,175,255,.16)"),c.addColorStop(1,"rgba(245,220,180,.14)"),n.strokeStyle=c,n.lineWidth=5,n.stroke()}if(n.translate(320,434),t===4)for(let h=0;h<4;h++){let c=(h/4+r*.2)%1,f=28+c*257;n.save(),n.translate(-i*(1-c)*54,-s*(1-c)*54),n.globalAlpha=.84*Math.sin(Math.PI*c);let u=c>.55?"#ffffff":"#ebd8ff";Jt(n,[0,-f,f*.69,0,0,f,-f*.69,0],null,u,1.8),n.restore()}for(let[h,c,f]of[[134,.29,t===3?fn.face:"#f8fbff"],[103,-.37,t===3?"#57455e":"#fffaf3"]]){n.save(),n.translate(-i*h*.13,-s*h*.13),n.rotate(r*c),t===4&&(n.globalAlpha=.88),n.strokeStyle=f,n.lineWidth=t===4?1.35:.95,n.setLineDash([9,6]),n.beginPath(),n.arc(0,0,h,0,l),n.stroke(),n.setLineDash([]);for(let u=0;u<48;u++)Ai(n,[0,h+6,0,h+(u%4===0?15:10)],f,t===3?1.15:1.9),n.rotate(l/48);(t===4||o)&&(t===4?n.strokeStyle=h>110?"#b4f4ff":"#e1ccff":n.strokeStyle=h>110?"#66f0ff":"#ff92dd",n.lineWidth=t===4?2.3:2.6,n.beginPath(),n.arc(0,0,h,r*.55+h,r*.55+h+.45),n.stroke()),n.restore()}if(t===4){n.save(),n.filter="blur("+Math.max(.7,e/yn*3.6)+"px)",n.translate(-320+2.5-i*42,-421+s*42),Wr(n,4);for(let h of Gr)Jt(n,h,"#44547155");n.restore()}if(n.restore(),km(n,t),t===4){let h=i*115+36*Math.sin(r*.57),c=n.createLinearGradient(230+h,474,394+h,389),f=Ti(0,0);c.addColorStop(0,f),c.addColorStop(.45,Ti(r*.1+i,.76)),c.addColorStop(1,f),n.save(),Wr(n,t);for(let u of Gr)Jt(n,u,c);n.restore(),xT(n,i,s,r)}}}function Um(n,e,t,i,s,r,o=0,a=0){n.save(),n.translate(-e/2,-t/2),n.scale(e/yn,t/Tn),n.beginPath(),n.rect(0,0,yn,Tn),n.clip();let l=s*.9+r*.45;if(i<2){if(i===0)a>0&&(n.save(),wi(n,yn,Tn,a),Cu(n,-s,r,!0),n.restore()),Fm(n,null,s,r);else{let h=395+l*640,c=n.createLinearGradient(300,h-202,328,h+198);for(let[u,d]of[[0,"#afc6e000"],[.5,"#afc6e020"],[1,"#afc6e000"]])c.addColorStop(u,d);n.fillStyle=c,n.fillRect(0,0,yn,Tn);let f=n.createLinearGradient(94+l*490,364,542+l*490,203);for(let[u,d]of[[0,"#607186"],[.27,"#8f9fb0"],[.48,"#f4f8ff"],[.57,"#cbd7e3"],[.81,"#66778b"],[1,"#8594a4"]])f.addColorStop(u,d);Cc(n,i,f)}n.restore();return}a<=0?Iu(n,e,i,s,r,o,!1):a>=1?Iu(n,e,i,s,r,o,!0):(Iu(n,e,i,s,r,o,!1),n.save(),wi(n,yn,Tn,a),Iu(n,e,i,s,r,o,!0),n.restore()),n.restore()}var Hm=.785,s2=.412,Ys=.568,$a=.126,r2=.17,ku=86,Ka=.69,Fu=-.18,Rc=.08,Ls=640,Uo=896,Om=6,Uu=14,dr=20,No="#38eadc",o2=Uu+2,a2=`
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
  vec2 corner = (.5 - abs(p - .5)) * vec2(${Ls}.0,${Uo}.0);
  // Distances to the two sides and their miter, in master-print pixels.
  float miter = (corner.x + corner.y - ${dr}.0) * .5;
  float edge = min(min(corner.x, corner.y), miter);
  float outerRail = engravedLine((edge - ${Om}.0) / ${Ls}.0,.00135);
  float innerRail = engravedLine((edge - ${Uu}.0) / ${Ls}.0,.00085);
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
  vec2 hub = vec2(${Hm},1.0 - ${s2});
  vec2 q = (uv - hub) * vec2(1.0, 1.4);
  q.x -= q.y * ${r2};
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
  float stripCoord = uv.x - uv.y * ${Ka};
  float swath = smoothstep(${Fu}, ${Fu+.008}, stripCoord) * (1.0 - smoothstep(${Rc-.008}, ${Rc}, stripCoord));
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
  float die = 1.0 - smoothstep(${Ys-.004}, ${Ys}, r);
  float cutTrack = smoothstep(${$a}, ${$a+.004}, r) * die;
  float groove = grooveLine(r * ${ku}.0 + 0.10 * sin(a * 4.0 + registerPhase), 0.12);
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
  float labelEdge = engravedLine(r - ${$a}, 0.0017) + engravedLine(r - 0.113, 0.0009);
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
    float foundation=cutTrack*diffraction*(.31+.47*groove)*(1.-smoothstep(.52,${Ys},r));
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
`;function l2(n,e,t){n.translate(e*Hm,t*s2),n.transform(1,0,-r2,1,0,0),n.scale(e,-e)}function Nm(n,e,t,i){n.strokeStyle=t,n.lineWidth=i,n.beginPath(),n.arc(0,0,e,0,Math.PI*2),n.stroke()}function zm(n,e,t,i){n.moveTo((i+Ka)*e,0),n.lineTo(i*e,t)}function Vm(n,e,t){n.beginPath(),zm(n,e,t,Fu),n.lineTo(Rc*e,t),n.lineTo((Rc+Ka)*e,0),n.closePath()}function _T(n,e,t){let i=e*(1-Hm),s=e/Ls;n.strokeStyle="#c3d6e575",n.lineWidth=s,n.beginPath();for(let r of[t*.27,t*.7]){n.moveTo(i-8*s,r),n.lineTo(i+8*s,r),n.moveTo(i,r-8*s),n.lineTo(i,r+8*s);for(let o of[-28,-22,-16,16,22,28])n.moveTo(i-3*s,r+o*s),n.lineTo(i+3*s,r+o*s)}n.stroke()}function c2(n){let e=n.slice(1).match(/../g).map(i=>parseInt(i,16)),t=220/Math.max(96,...e);return"#"+e.map(i=>Math.round(i*t).toString(16).padStart(2,"0")).join("")}function h2(n,e,t,i,s){let r=s%113,o=r%11*.27,a=e/Ls,l=c2(i);n.save();let h=n.createLinearGradient(e*.9,0,0,t);h.addColorStop(0,"#262e39"),h.addColorStop(1,"#181e27"),n.fillStyle=h,n.fillRect(0,0,e,t),n.strokeStyle="#d8edff18",n.lineWidth=.65*a,n.beginPath();for(let f=-e*.14;f<t;f+=3.2*a)n.moveTo(0,f),n.lineTo(e,f+e*.14);n.stroke(),Vm(n,e,t),n.fillStyle=l+"4d",n.fill(),n.save(),n.clip(),n.strokeStyle="#e8f3fa2f",n.lineWidth=1.2*a,n.beginPath();for(let f=0;f<t+e;f+=22*a)n.moveTo(0,f),n.lineTo(e,f-e*.92);n.stroke(),n.restore();for(let[f,u,d]of[[.006,"#e8f3fa7a",1.7],[-.002,l+"86",1.2]])n.strokeStyle=u,n.lineWidth=d*a,n.beginPath(),zm(n,e,t,Fu+f),zm(n,e,t,Rc-f),n.stroke();_T(n,e,t),l2(n,e,t);let c=n.createLinearGradient(-Ys,-Ys,Ys,Ys);c.addColorStop(0,"#3b4654"),c.addColorStop(.47,"#596978"),c.addColorStop(1,"#343e4b"),n.fillStyle=c,n.beginPath(),n.arc(0,0,Ys,0,Math.PI*2),n.fill(),n.fillStyle=l+"78",n.fill();for(let f=Math.ceil($a*ku);f<Ys*ku;f++)Nm(n,f/ku,f%5===0?"#d5e5ed41":l+"4c",.0018);Nm(n,.0715,"#9fb2c466",.027);for(let[f,u]of[[.058,.0027],[.085,.0018],[.113,.0017],[$a,.0028],[.539,.0025],[.552,.002]])Nm(n,f,"#e8f3fa92",u);for(let f of[-1,1]){n.beginPath();for(let u=0;u<=360;u++){let d=Math.PI*u/180,p=.477+.008*Math.sin(d*5+o)+f*.021*Math.sin(d*16+o+(f>0?0:.34)),v=p*Math.cos(d),m=p*Math.sin(d);u===0?n.moveTo(v,m):n.lineTo(v,m)}n.strokeStyle=f>0?"#e8f3faaa":No+"82",n.lineWidth=.002,n.stroke()}n.beginPath();for(let f=0;f<96;f++){if((f/32+o*.17)%1<.33)continue;let u=Math.PI*2*f/96-Math.PI,d=f%8===0?.596:.587;n.moveTo(Math.cos(u)*.577,Math.sin(u)*.577),n.lineTo(Math.cos(u)*d,Math.sin(u)*d)}n.strokeStyle="#dae4e5a6",n.lineWidth=.0025,n.stroke(),n.restore()}function Gm(n,e,t,i,s,r,o,a=!1){let l=s%113,h=c2(i);if(a){n.save(),Vm(n,e,t),n.clip();let f=n.createLinearGradient(0,t,e,0);f.addColorStop(0,"#4beeff2e"),f.addColorStop(.32,"#aa75ff36"),f.addColorStop(.66,"#ff6bc938"),f.addColorStop(1,"#ffe66d30"),n.fillStyle=f,n.fillRect(0,0,e,t),n.restore()}else{let f=-.05+Math.max(-.1,Math.min(.1,r*.34-o*.2)),u=[1/e,Ka/t],d=u[0]**2+u[1]**2,p=(f+Ka-.078)/d,v=(f+Ka+.078)/d,m=n.createLinearGradient(p*u[0],p*u[1],v*u[0],v*u[1]);m.addColorStop(0,h+"00"),m.addColorStop(.32,h+"29"),m.addColorStop(.5,"#e8f3fa44"),m.addColorStop(.68,h+"29"),m.addColorStop(1,h+"00"),n.save(),Vm(n,e,t),n.clip(),n.fillStyle=m,n.globalAlpha*=.46+.54*Math.min(1,Math.hypot(r,o)),n.fillRect(0,0,e,t),n.restore()}n.save(),l2(n,e,t);let c=.67+l%11*.27*.19+r*1.48-o*.97;if(n.beginPath(),n.arc(0,0,Ys,0,Math.PI*2),n.arc(0,0,$a,0,Math.PI*2,!0),a){let f=n.createConicGradient(c-.54,0,0),u=[[0,"#cb84ff00"],[.035,"#d592fdc2"],[.07,"#5ef4ffdc"],[.11,"#a6ffb8c8"],[.15,"#ffe36ec8"],[.19,"#ff72c9b8"],[.235,"#fd9ad300"]];for(let d of[0,.5])for(let[p,v]of u)f.addColorStop(d+p,v);f.addColorStop(1,"#cb84ff00"),n.fillStyle=f}else{let f=n.createConicGradient(c,0,0);for(let u of[0,.5])for(let[d,p]of[[0,"#e8f3fa91"],[.024,"#c3d9ea66"],[.075,h+"76"],[.14,h+"2a"],[.25,h+"00"],[.36,h+"2a"],[.425,h+"76"],[.476,"#c3d9ea66"]])f.addColorStop(u+d,p);f.addColorStop(1,"#e8f3fa91"),n.fillStyle=f}n.fill("evenodd"),n.restore()}function Bm(n){let e=new Path2D,t=n,i=Ls-n,s=n,r=Uo-n;return e.moveTo(t+dr,s),e.lineTo(i-dr,s),e.lineTo(i,s+dr),e.lineTo(i,r-dr),e.lineTo(i-dr,r),e.lineTo(t+dr,r),e.lineTo(t,r-dr),e.lineTo(t,s+dr),e.closePath(),e}var i2;function f2(n,e,t,i=0,s=0,r=0,o=!1,a=1){i2??=[Bm(Om),Bm((Om+Uu)/2),Bm(Uu)];let[l,h,c]=i2;n.save(),n.scale(e/Ls,t/Uo),n.lineJoin="round",n.strokeStyle="#111821cc",n.lineWidth=8,n.stroke(h);let f=.38+Math.max(-.25,Math.min(.25,i*.37-s*.22)),u=n.createLinearGradient(0,Uo,Ls,0);u.addColorStop(0,"#8094a6"),u.addColorStop(f,"#e8f3fa"),u.addColorStop(1,"#9fb2c4"),n.strokeStyle=u,n.lineWidth=1.7,n.stroke(l),n.lineWidth=1.1,n.stroke(c);let d=new Path2D;for(let p of[1,-1])for(let v of[1,-1]){let m=p<0?Ls:0,g=v<0?Uo:0;d.moveTo(m+p*31,g+v*12),d.lineTo(m+p*12,g+v*31),n.save(),n.translate(m,g),n.scale(p,v),n.beginPath(),n.moveTo(32,7),n.lineTo(27,7),n.lineTo(7,27),n.lineTo(7,32),n.lineTo(13,32),n.lineTo(32,13),n.closePath();let _=n.createLinearGradient(5,5,26,26);_.addColorStop(0,"#e8f3fa"),_.addColorStop(.48,"#8197a9"),_.addColorStop(1,"#414e5d"),n.fillStyle=_,n.fill(),n.strokeStyle="#263543",n.lineWidth=1,n.beginPath(),n.moveTo(23,15),n.lineTo(27,11),n.moveTo(28,14),n.lineTo(31,11),n.moveTo(15,23),n.lineTo(11,27),n.moveTo(14,28),n.lineTo(11,31),n.stroke(),n.fillStyle="#d5e6ef",n.beginPath(),n.arc(17,17,1.65,0,Math.PI*2),n.fill();let x=.48+.24*Math.sin(r*.72+p*1.5-v*2+i*p*2+s*v);n.globalAlpha*=x,n.strokeStyle=No,n.lineWidth=1.6,n.beginPath(),n.moveTo(6,32),n.lineTo(6,26),n.lineTo(26,6),n.lineTo(32,6),n.stroke(),n.restore()}if(o&&a>0){wi(n,Ls,Uo,a);let p=n.createLinearGradient(0,Uo,Ls,0);p.addColorStop(0,"#85e9ff18"),p.addColorStop(f*.7,"#a1aafd86"),p.addColorStop(f,"#cbfaffbd"),p.addColorStop((f+1)/2,"#93f9e07d"),p.addColorStop(1,"#d0b7ff2b"),n.strokeStyle=p,n.lineWidth=2.3,n.stroke(l),n.lineWidth=1.3,n.stroke(c),n.stroke(d)}n.restore()}var pr=n=>Math.min(1,Math.max(0,n));function u2(){let n=document.createElement("canvas");return n.width=160,n.height=224,n}function d2(n,e,t){let i=n.width,s=n.height,r=n.getContext("2d",{willReadFrequently:!0});r.clearRect(0,0,i,s),r.drawImage(e,0,0,i,s);let o=r.getImageData(0,0,i,s),a=o.data,l=i*s,h=new Float32Array(l),c=new Float32Array((i+1)*(s+1));for(let w=0;w<s;w++){let A=0;for(let S=0;S<i;S++){let M=w*i+S,R=M*4,k=a[R],I=a[R+1],F=a[R+2];h[M]=pr((k-I-2)/16)*pr((k-F+1)/16)*pr((I-F+29)/26)*pr((k-65)/70)*pr((115-k+I)/45)*a[R+3]/255,A+=h[M],c[(w+1)*(i+1)+S+1]=c[w*(i+1)+S+1]+A}}let f=.5,u=.245,d=.13,p=8,v=7,m=i+1;for(let w=15;w<s*.59;w+=2)for(let A=18;A<i-18;A+=2){let S=(w-v)*m,M=(w+v)*m,k=(c[M+A+p]-c[S+A+p]-c[M+A-p]+c[S+A-p])/(4*p*v)*(.44+.56*Math.exp(-((A/i-.5)**2/.1+(w/s-.23)**2/.065)));k>d&&(d=k,f=A/i,u=w/s)}let g=new Float32Array(l),_=new Float32Array(l),x=new Float32Array(l),y=new Float32Array(l),T=new Float32Array(l);function b(w,A){return 1+31*(Math.max(Math.abs(a[w]-a[A]),Math.abs(a[w+1]-a[A+1]),Math.abs(a[w+2]-a[A+2]))/255)}for(let w=0;w<s;w++)for(let A=0;A<i;A++){let S=w*i+A,M=A/i-f,R=w/s-u,k=Math.hypot(M/.146,(R+.012)/.108);if(T[S]=pr((1.37-k)*3.4),t)continue;let I=R<-.06?.15:.22+.07*Math.sin(Math.PI*pr(R/.72)),F=Math.hypot(M/I,(R-.15)/.57);g[S]=k<.63||R>0&&R<.62&&Math.abs(M)<.046?0:1e4,_[S]=F>1.7||A<3||A>=i-3||w>=s-2?0:1e4,A&&(x[S]=b(S*4,(S-1)*4)),w&&(y[S]=b(S*4,(S-i)*4))}if(!t)for(let w of[g,_])for(let A=0;A<3;A++){for(let S=0;S<l;S++)S%i&&(w[S]=Math.min(w[S],w[S-1]+x[S])),S>=i&&(w[S]=Math.min(w[S],w[S-i]+y[S]));for(let S=l-1;S>=0;S--)S%i<i-1&&(w[S]=Math.min(w[S],w[S+1]+x[S+1])),S<l-i&&(w[S]=Math.min(w[S],w[S+i]+y[S+i]))}for(let w=0;w<l;w++){let A=w*4;a[A]=t?a[A+3]:255*pr(.5+(_[w]-g[w])/37),a[A+1]=255*Math.max(T[w],pr(h[w]*1.65)),a[A+2]=0,a[A+3]=255}return r.putImageData(o,0,0),{x:f,y:u}}function Nu(n,e,t,i,s){let r=new Path2D;return r.moveTo(n+s,e),r.lineTo(n+t-s,e),r.lineTo(n+t,e+s),r.lineTo(n+t,e+i-s),r.lineTo(n+t-s,e+i),r.lineTo(n+s,e+i),r.lineTo(n,e+i-s),r.lineTo(n,e+s),r.closePath(),r}var Bu,Pc;function p2(){Pc||(Bu=Nu(24,24,592,848,23),Pc=Nu(0,0,640,896,11),Pc.addPath(Bu))}function m2(n,e,t,i,s=!1){p2(),n.save();let r=54*Math.sin(i*.37)+e*102+t*63,o=n.createLinearGradient(0,r-60,570,870+r);for(let[a,l]of[[0,"#673792"],[.15,"#edc879"],[.26,"#705380"],[.45,"#442263"],[.58,"#ffdf91"],[.74,"#9862b7"],[.9,"#d5ae68"],[1,"#44234f"]])o.addColorStop(a,l);if(n.fillStyle=o,n.fill(Pc,"evenodd"),n.save(),n.clip(Pc,"evenodd"),s){let a=n.createLinearGradient(0,r-40,640,896+r);for(let[h,c]of[[0,"#46ecff52"],[.22,"#a473ff54"],[.46,"#ff6bc458"],[.7,"#ffe56d56"],[1,"#46ecff52"]])a.addColorStop(h,c);n.fillStyle=a,n.fillRect(0,0,640,896);let l=["#54f4ff4c","#ff77cf4c","#ffe9704c","#b788ff4c"];for(let h=0;h<32;h++){let c=h*137%640,f=h*211%896,u=36+h%4*16;n.fillStyle=l[h+Math.round(e*5)&3],n.beginPath(),n.moveTo(c,f-u),n.lineTo(c+u*.9,f),n.lineTo(c,f+u),n.lineTo(c-u*.9,f),n.closePath(),n.fill()}}n.strokeStyle=s?"#ffffff9e":"#ffdf9f77",n.lineWidth=1;for(let a=-896;a<640;a+=13)n.beginPath(),n.moveTo(a,0),n.lineTo(a+896,896),n.stroke();n.restore(),n.strokeStyle=s?"#a8f6ff":"#f8d484",n.lineWidth=2.2,n.stroke(Bu),n.strokeStyle="#351b47",n.lineWidth=2.6,n.stroke(Nu(19,19,602,858,25)),n.strokeStyle=s?"#ff9de0":"#ffdf9c",n.lineWidth=1.3,n.stroke(Nu(4,4,632,888,16)),n.restore()}function g2(n,e,t){let l=n.createLinearGradient(510,27,618,63),h=.5+.2*Math.sin(e*.55+t*4);l.addColorStop(0,"#9366b4"),l.addColorStop(h,"#ffdf92"),l.addColorStop(1,"#bf8f58"),n.save(),n.fillStyle=l,n.beginPath(),n.moveTo(537,27),n.lineTo(612,27),n.lineTo(599,73),n.lineTo(524,73),n.closePath(),n.fill(),n.fillStyle=l,n.fillRect(34,724,182,1.5),n.restore()}function v2(n,e,t,i,s,r=!1){if(p2(),n.save(),n.clip(Bu),s){let a=new Path2D;a.rect(0,0,640,896),a.moveTo(s.x*640+99,s.y*896),a.ellipse(s.x*640,s.y*896,99,112,0,0,2*Math.PI),n.clip(a,"evenodd")}n.globalCompositeOperation="screen";for(let a=0;a<3;a++){let l=90+a*207+32*Math.sin(e*.38+a)+t*16,h=n.createLinearGradient(l,0,l+114,65);if(r){let c=a===0?"#4beeff1e":a===1?"#ff70cc1e":"#ffe6681e";h.addColorStop(0,"#ffffff00"),h.addColorStop(.49,c),h.addColorStop(1,"#ffffff00")}else h.addColorStop(0,"#ffe08a00"),h.addColorStop(.49,a===1?"#bf86ff26":"#ffe08a2c"),h.addColorStop(1,"#ffe08a00");n.fillStyle=h,n.beginPath(),n.moveTo(l,0),n.lineTo(l+104,0),n.lineTo(l-125,685),n.lineTo(l-325,685),n.fill()}let o=r?["#5ef5ff6e","#ff7bd06e","#ffe8706e","#b788ff58"]:["#ffe39dad","#b967ff48"];for(let a=0;a<22;a++){let l=(a*97+55*Math.sin(a))%600+12+t*(a%3?18:38),h=856-(a*193+e*(8+a%9)+i*18)%844;n.fillStyle=r?o[a%o.length]:a%3?o[0]:o[1],n.beginPath(),n.ellipse(l,h,a%3?2.8:6,a%3?1.3:6,e*.35+a,0,2*Math.PI),n.fill()}n.restore()}var Bo=Math.PI*2,Oo=640,vr=896,mr=.71/Oo,gr=-.71/vr;function Wm(n,e,t){return-.76*n+.43*e+.085*Math.sin(t*.57)}function Xm(n,e,t,i,s,r=-.037,o=.95,a=s*.24){let l=Wm(e,t,i)+r,h=mr*mr+gr*gr,c=(l-s)/h,f=(l+s)/h,u=n.createLinearGradient(c*mr,c*gr,f*mr,f*gr);for(let d=0;d<=16;d++){let p=d/16,v=Math.abs(2*p-1)*s,m=Math.min(1,Math.max(0,(v-a)/(s-a)));u.addColorStop(p,Ti(p*.66-e*1.21+t*.78+.12*Math.sin(i*.57)+r,o*(1-m*m*(3-2*m))))}return u}function x2(n,e,t,i,s,r=-.037,o=.45,a=s*.24){let l=Wm(e,t,i)+r,h=mr*mr+gr*gr,c=(l-s)/h,f=(l+s)/h,u=n.createLinearGradient(c*mr,c*gr,f*mr,f*gr);for(let d=0;d<=16;d++){let p=d/16,v=Math.abs(2*p-1)*s,m=Math.min(1,Math.max(0,(v-a)/(s-a))),g=d%2===0?[182,200,226]:[224,228,236];u.addColorStop(p,`rgba(${g.join(",")},${o*(1-m*m*(3-2*m))})`)}return u}var Ic,Za;function zu(n,e="rgba(72,75,89,.045)"){if(!Ic){Ic=new Path2D;for(let t=-vr;t<Oo;t+=3.6)Ic.moveTo(t,0),Ic.lineTo(t+vr,vr)}n.strokeStyle=e,n.lineWidth=.65,n.stroke(Ic)}function y2(n,e){if(!Za){Za=document.createElement("canvas"),Za.width=Za.height=96;let t=Za.getContext("2d");for(let i=0;i<105;i++)t.fillStyle=i%3?"#ffffffb0":"#f7e8c6a8",t.beginPath(),t.arc(Un(i,7)*96,Un(i,12)*96,.38+.65*Un(i,22),0,Bo),t.fill()}n.save(),n.globalAlpha*=.64+.16*Math.sin(e*.67),n.fillStyle=n.createPattern(Za,"repeat"),n.fillRect(0,0,Oo,vr),n.restore()}function Un(n,e){let t=Math.sin(n*12.9898+e*78.233)*43758.5453;return t-Math.floor(t)}var _2=[];for(let[n,e,t]of[[14,20,3],[24,33,17]])for(let i=0;i<e;i++)for(let s=-1;s<n;s++)Un(s+t,i+2)<.48||_2.push({x:(s+i%2*.43+.19)*Oo/n,y:(i+.16)*vr/e,w:(.28+.22*Un(s+t,i+21))*Oo/n,h:(.28+.21*Un(s,i+t))*vr/e,phase:Un(s+t,i),threshold:.61+.2*Un(i+t,s),strength:n===14?.45:.32});var M2=[];for(let n=0;n<13;n++)for(let e=0;e<9;e++)Un(e+5,n)<.42||M2.push({x:(e+.18+.59*Un(e,n+2))*Oo/9,y:(n+.22+.55*Un(e,n+3))*vr/13,nx:(Un(e+3,n)-.5)*1.1,ny:(Un(e+9,n)-.5)*1.1,size:4.5+5*Un(e+1,n+1)});var Ou=["#5ff5ff","#ff77cf","#ffe873","#c18bff"];function b2(n,e,t,i,s,r=!1){for(let[o,a]of M2.entries()){let l=a.nx+e*.57+.09-.06*Math.sin(i*.53),h=a.ny-t*.57-.15,c=(.29+.71*Math.exp(-11*(l*l+h*h)))*s*(.57+.43*Math.sin(i*.94+a.nx*16));if(c<.14)continue;let f=a.size*Math.sqrt(c)*(r?1.18:1);n.save(),r?(n.globalAlpha*=Math.min(1,c),n.fillStyle=Ou[o%Ou.length]):n.fillStyle="rgba(255,250,255,"+Math.min(1,c)+")",n.beginPath(),n.moveTo(a.x,a.y-f),n.quadraticCurveTo(a.x,a.y,a.x+f*.76,a.y),n.quadraticCurveTo(a.x,a.y,a.x,a.y+f),n.quadraticCurveTo(a.x,a.y,a.x-f*.76,a.y),n.quadraticCurveTo(a.x,a.y,a.x,a.y-f),n.fill(),n.restore()}}function S2(n,e,t,i){let s=-1.18*e-.84*t+.1*Math.sin(i*.5);for(let r of _2){let o=.5+.5*Math.cos(Bo*(r.phase-s)),a=r.threshold-.1;if(o<=a)continue;let l=Math.abs(mr*r.x+gr*r.y-Wm(e,t,i)),h=l>=.52?.35:.35+.65*(1-l/.52),c=Math.min(1,(o-a)/(.9-a))*r.strength*h*.7,f=r.phase>.5;n.fillStyle=f?`rgba(224,228,236,${c})`:`rgba(174,194,224,${c})`,n.fillRect(r.x,r.y,r.w,r.h)}}function w2(n,e,t,i=!1){for(let s=0;s<225;s++){let r=Un(s,71),o=Un(s,12)*Oo+3*Math.sin(e*.37+r*Bo)+t*9,a=vr*(1-(Un(s,61)+e*(.002+.004*r))%1),l=.2+.48*(.5+.5*Math.cos(e*.87+r*Bo))**2;n.fillStyle=i?Ou[s%Ou.length]+Math.round(Math.min(1,l*1.35)*255).toString(16).padStart(2,"0"):"rgba(223,235,249,"+l+")",n.beginPath(),n.arc(o,a,(i?.9:.7)+1.1*r,0,Bo),n.fill()}}var T2=[];for(let n=0;n<58;n++)for(let e=0;e<42;e++){if(Un(e+7,n)<.78)continue;let t=Un(e,n+33);T2.push({x:(e+.23+.54*Un(e+51,n))/42,y:(n+.23+.54*Un(e,n+82))/58,pick:t,color:["#88edff","#ff95ce","#ffdc96","#f5faff"][Math.floor(t*4)]})}function qm(n,e,t,i,s,r,o){for(let a of T2){let l=Math.hypot((a.x-i.x)/i.rx,(a.y-i.y)/i.ry),h=.15+.85*Math.min(1,Math.max(0,(l-.62)/.52)),c=.5+.5*Math.cos(a.pick*Bo-s*14+r*10+o*2.2);n.globalAlpha=h*(.14+.86*c**3);let f=e*(.074+.052*a.pick)/42;n.fillStyle=a.color,n.beginPath(),n.arc(a.x*e,a.y*t,f,0,Bo),n.fill()}}var Lc=.11520000000000001,xr=.085,zo=1/1.18;var Vu=n=>Math.min(1,Math.max(0,n)),A2=(n,e,t)=>.213*n+.715*e+.072*t;function Ym(n){let e=document.createElement("canvas"),t=160,i=224;e.width=t,e.height=i;let s=e.getContext("2d",{willReadFrequently:!0});s.drawImage(n,0,0,t,i);let r=s.getImageData(0,0,t,i).data,o=new Uint8Array(t*i),a=new Int32Array(t*i),l=null;for(let h of[184,102]){for(let c=0;c<o.length;c++){let f=c*4,u=r[f],d=r[f+1],p=r[f+2],v=u-d,m=d-p;o[c]=r[f+3]>180&&u>h&&v>9&&v<90&&u-p>16&&m<.7*v+1&&m>-5}for(let c=0;c<o.length;c++){if(!o[c])continue;let f=t,u=0,d=i,p=0,v=1,m=0,g=0;a[0]=c,o[c]=0;let _=A=>{o[A]&&(o[A]=0,a[v++]=A)};for(let A=0;A<v;A++){let S=a[A],M=S%t,R=Math.floor(S/t);m+=M,g+=R,f=Math.min(f,M),u=Math.max(u,M),d=Math.min(d,R),p=Math.max(p,R),M>0&&_(S-1),M+1<t&&_(S+1),R>0&&_(S-t),R+1<i&&_(S+t)}let x=m/v/t,y=g/v/i;if(v<60||x<.15||x>.85||y<.1||y>.57||p-d>i*.4)continue;let T=Math.sqrt(v)*Math.exp(-((x-.48)**2/.13+(y-.32)**2/.12));if(l&&T<=l.score)continue;let b=Math.max(.057,Math.min(.205,(u-f+10)/(2*t))),w=Math.max(.044,Math.min(.12,(p-d+10)/(2*i)));l={x:(f+u)*.5/t,y:(d+.4*(p-d))/i,rx:b,ry:w,score:T}}if(l)break}return l||{x:.5,y:.31,rx:.082,ry:.057}}function E2(n,e){let t=n.width,i=n.height,s=n.getContext("2d",{willReadFrequently:!0});s.clearRect(0,0,t,i),s.drawImage(e,0,0,t,i);let r=s.getImageData(0,0,t,i),o=r.data,a=Ym(e),l=document.createElement("canvas");l.width=Math.min(32,t),l.height=Math.round(l.width*i/t),l.getContext("2d").drawImage(n,0,0,l.width,l.height),s.clearRect(0,0,t,i),s.drawImage(l,0,0,t,i);let h=s.getImageData(0,0,t,i).data,c=new Float32Array(t*i);for(let u=0;u<i;u++)for(let d=0;d<t;d++){let p=u*t+d,v=4*p,m=d/t,g=u/i,_=A2(h[v],h[v+1],h[v+2])/255;c[p]=1.3*Math.sin(5.7*m+1.35*Math.sin(4.6*g))+.97*Math.cos(5.2*g-2*m)+.49*_}let f=.064;for(let u=0;u<i;u++)for(let d=0;d<t;d++){let p=u*t+d,v=p*4,m=o[v+3];if(m===0)continue;let g=o[v],_=o[v+1],x=o[v+2],y=A2(g,_,x),T=d/t,b=u/i,w=c[p],A=w-Math.floor(w)-.5,S=Math.round(A/f+1.5);if(o[v+3]=0,S<0||S>3)continue;let M=c[u*t+Math.min(t-1,d+1)]-c[u*t+Math.max(0,d-1)],R=c[Math.min(i-1,u+1)*t+d]-c[Math.max(0,u-1)*t+d],k=Math.max(.0034,.5*Math.hypot(M,R*i/t)),I=(A-(S-1.5)*f)/k,F=t/640,V=Vu(1.08-Math.abs(I-.52*F)/(1.05*F+.42)),H=Vu(1.04-Math.abs(I+.89*F)/(.87*F+.42)),ae=Math.max(V,H);if(!ae)continue;let z=Vu((.4+.48*Math.sin(12.1*T-8.4*b+.8*Math.sin(6.2*b)+Math.floor(w)*1.27)-.08*Math.abs(S-1.5))*2.1),ie=Math.hypot((T-a.x)/a.rx,(b-a.y)/a.ry),ue=z*(.15+.85*Vu((ie-.62)/.52));if(ue<.018)continue;let Te=(V*(15+.17*Math.min(y,255-y))-H*(13+.2*y))/ae,Ke=.5+.5*Math.sin(5.4*T+3.5*b+.48*S),Be=-40+80*Ke,te=48-18*Ke,N=-(.213*Be+.072*te)/.715,ye=.38+.53*V/ae;o[v]=g+Te+ye*Be,o[v+1]=_+Te+ye*N,o[v+2]=x+Te+ye*te,o[v+3]=m*ue*ae}return s.putImageData(r,0,0),a}var Ei=640,Ci=896;function R2(n,e,t,i,s,r){let o=1/zo;if(n.save(),n.translate(Ei*((1-o)/2-e*xr*o),Ci*((1-o)/2-t*xr*o)),n.scale(o,o),!s&&r){n.save(),n.beginPath(),n.ellipse(r.x*Ei,(r.y+.18)*Ci,Ei*.24,Ci*.46,0,0,Math.PI*2),n.clip(),qm(n,Ei,Ci,r,e,t,i),n.restore();let l=new Path2D;l.rect(0,0,Ei,Ci),l.moveTo((r.x+r.rx)*Ei,r.y*Ci),l.ellipse(r.x*Ei,r.y*Ci,r.rx*Ei,r.ry*Ci,0,0,Math.PI*2),n.clip(l,"evenodd")}n.globalCompositeOperation="screen";let a=n.createLinearGradient(0,0,Ei,Ci*.73);a.addColorStop(0,"rgba(176,196,226,.12)"),a.addColorStop(.5,"rgba(222,226,236,.16)"),a.addColorStop(1,"rgba(172,190,220,.12)"),n.fillStyle=a,n.fillRect(0,0,Ei,Ci),S2(n,e,t,i),n.globalAlpha*=.19,zu(n,x2(n,e,t,i,.26)),n.restore()}function P2(n,e,t){let i=E2(e,n);if(!t)return{face:i};let s=document.createElement("canvas");s.width=e.width,s.height=e.height,s.getContext("2d").drawImage(n,0,0,e.width,e.height);let r=document.createElement("canvas");r.width=e.width,r.height=e.height;let o=document.createElement("canvas");o.width=160,o.height=224;let a=o.getContext("2d",{willReadFrequently:!0});a.drawImage(n,0,0,160,224);let l=a.getImageData(0,0,160,224),h=l.data,c=new Uint8ClampedArray(35840);for(let u=0;u<c.length;u++)c[u]=h[u*4+3];let f=(u,d)=>c[Math.min(223,Math.max(0,d))*160+Math.min(159,Math.max(0,u))];for(let u=0;u<224;u++)for(let d=0;d<160;d++){let p=(u*160+d)*4,v=f(d,u),m=Math.max(f(d-6,u-6),f(d+6,u-6),f(d-6,u+6),f(d+6,u+6)),g=Math.min(f(d-3,u),f(d+3,u),f(d,u-3),f(d,u+3)),_=Math.hypot((d/160-i.x)/i.rx,(u/224-i.y)/i.ry),x=.15+.85*Math.min(1,Math.max(0,(_-.62)/.52));h[p+3]=Math.max(m*(1-v/255),Math.max(0,v-g))*x}return a.putImageData(l,0,0),{face:i,mask:e,silhouette:s,reflection:r,starMask:o,ctx:r.getContext("2d")}}function C2(n,e,t,i,s){let{silhouette:r,reflection:o,ctx:a}=e,l=r.width,h=r.height;a.globalCompositeOperation="copy",a.drawImage(r,t*.35,i*.35),a.globalCompositeOperation="destination-out",a.drawImage(r,-t*.65,-i*.65),a.globalCompositeOperation="source-in",a.fillStyle=s,a.fillRect(0,0,l,h),n.drawImage(o,0,0,Ei,Ci)}function I2(n,e,t,i,s,r=!1){let{mask:o,reflection:a,ctx:l}=e,h=o.width,c=o.height,f=.84+.64*t+.34*i+.23*Math.sin(s*.45),u=1.1/h,d=.62/c,p=u*u+d*d,v=(f-.49)/p,m=(f+.49)/p,g=l.createLinearGradient(v*u,v*d,m*u,m*d);g.addColorStop(0,"rgba(0,0,0,.15)"),g.addColorStop(.36/.98,"#000"),g.addColorStop(.62/.98,"#000"),g.addColorStop(1,"rgba(0,0,0,.15)"),l.globalCompositeOperation="copy",l.drawImage(o,0,0),l.globalCompositeOperation="destination-in",l.fillStyle=g,l.fillRect(0,0,h,c),n.save(),n.globalAlpha*=.36,n.drawImage(a,0,0,Ei,Ci),n.restore();let _=-1.97-s*.33+t*2.6+i*1.7,x=Math.max(1,h*.0033),y=Math.cos(_)*x,T=Math.sin(_)*x;C2(n,e,y,T,r?"#5df5ff9e":"#e5edf67a"),C2(n,e,-y,-T,r?"#ff79d380":"#eadcdb4f"),l.clearRect(0,0,h,c),l.save(),l.globalCompositeOperation="source-over",qm(l,h,c,e.face,t,i,s),l.restore(),l.globalCompositeOperation="destination-in",l.drawImage(e.silhouette,0,0),n.drawImage(a,0,0,Ei,Ci),l.clearRect(0,0,h,c),l.save(),l.globalCompositeOperation="source-over",l.scale(h/Ei,c/Ci),w2(l,s,t,r),b2(l,t,i,s,r?1.5:1.05,r),l.restore(),l.globalCompositeOperation="destination-in",l.drawImage(e.starMask,0,0,h,c),n.drawImage(a,0,0,Ei,Ci)}var rs=640,os=896,L2="M51 71H147Q153 71 158 67L182 48Q186 45 192 45H509L528 61H585Q608 61 608 84V780Q608 795 596 804L568 825H488L468 846H66Q32 846 32 811V104Q32 89 42 79Z",D2=["#708aa7","#69b6c4","#fbfdff"],qr,Vo,ja,k2;function $m(n,e,t,i,s,r){let o=n.createLinearGradient(e,t,i,s);for(let[a,l]of r)o.addColorStop(a,l);return o}function Hu(n,e,t,i){n.strokeStyle=t,n.lineWidth=i,n.stroke(e)}function MT(){let n=D2.map(()=>new Path2D),e=new Path2D("M-1.2 0Q-1.2 -4.3 1.4 -7.5Q3.6 -10.5 5.1 -11Q3.5 -7.5 2.5 -3.8L0.8 4.8Q0.1 7.1 -1.6 8.2Z");for(let[t,i,s,r,o]of[[101,18,0,16,5.1],[332,24,0,25,5],[625,168,90,22,5.4],[621,451,90,32,5.6],[534,871,180,21,5.3],[239,868,180,22,5.1],[15,632,-90,24,5.6],[17,283,-90,25,5.2]]){let a=new DOMMatrix().translate(t,i).rotate(s);for(let l=0;l<r;l++){let h=l/(r-1),c=Math.sin(Math.PI*h),f=(l-(r-1)*.5)*o,d=a.translate(f,2.5*Math.sin(h*Math.PI*2)).rotate(25*(h-.5)).scale(.9,.35+.76*c);n[l%7<3?1:0].addPath(e,d),n[2].addPath(e,d.translate(1.9,-.3).scale(.5,.93))}}return n}function Gu(){if(qr)return qr;qr=document.createElement("canvas"),qr.width=rs*2,qr.height=os*2;let n=qr.getContext("2d");n.scale(2,2);let e=new Path2D(L2);ja=new Path2D(e),ja.rect(0,0,rs,os),n.save(),n.clip(ja,"evenodd"),n.fillStyle=$m(n,0,0,rs*.94,os*.67,[[0,"#d2e8ed"],[.21,"#f2f6f6"],[.44,"#d7e2ed"],[.64,"#edf3f6"],[.81,"#ccdee4"],[1,"#f0f5f4"]]),n.fillRect(0,0,rs,os),n.fillStyle=$m(n,0,0,rs,os,[[0,"#ffffffd9"],[.5,"#9db7c461"],[1,"#e6f6f9aa"]]),n.fill(new Path2D("M0 0H198L174 10H37L9 36V323L0 339Z M640 896H440L461 886H600L630 859V609L640 588Z"));let t=$m(n,0,0,rs,os*.74,[[0,"#8299a7"],[.28,"#b7cbd2"],[.48,"#f5faf9"],[.69,"#91a6b8"],[1,"#b6cbd1"]]);return Hu(n,e,t,9),Hu(n,e,"#f4fafb",4),Hu(n,e,"#5b7384",1.6),n.restore(),k2=MT(),qr}function Km(){if(Vo)return Vo;Gu(),Vo=document.createElement("canvas"),Vo.width=rs,Vo.height=os;let n=Vo.getContext("2d");return n.clip(ja,"evenodd"),k2.forEach((e,t)=>{n.fillStyle=D2[t],n.fill(e)}),Vo}function F2(n,e,t,i,s=!1){Gu(),n.save(),n.clip(ja,"evenodd"),n.drawImage(qr,0,0,rs,os);let r=i*zr;for(let[o,a]of xm.entries()){let l=o===0?.95:.79+.16*Math.abs(e);n.fillStyle=Xm(n,e,t,r,a.outer,a.center,l,a.inner),n.fillRect(0,0,rs,os)}zu(n),n.globalCompositeOperation="screen",n.globalAlpha*=s?.34:.1,n.drawImage(Km(),0,0,rs,os),s&&(n.globalAlpha=.36,n.fillStyle=Xm(n,e,t,r*1.25,.42,.05,.85,.1),n.fillRect(0,0,rs,os)),n.restore(),n.save(),n.clip(ja,"evenodd"),Hu(n,new Path2D(L2),s?"#bdf7ffd4":"#f4f6ffb0",s?3.5:3),n.strokeStyle=s?"#ff9ee0cc":"#fff9",n.lineWidth=s?2.4:1.8,n.strokeRect(.9,.9,rs-1.8,os-1.8),y2(n,i),n.restore()}function Wu(n,e){let t=Math.floor(n),i=Math.floor(t/e),s=(t+1)%e===0?n-t:0;return{current:i||e===1?String(i%10):"",next:String((i+1)%10),offset:s}}var Nn="#120e20",$s="#251e3d",Ki="#f2f0f7",$t="#d6d2e6",qt="#ffc800",U2="#fff000",Ct="#6d38ff",mi="#e62e8a",Ho=["#f5b800","#e6324b","#2b66ff",mi],Xu=[$t,"#c8baf1","#8a5cff","#d0a6ff",qt],sR={hit:"#ffb800",dodge:Ct,skill:mi,critical:qt,burn:Ho[1]};var{clamp:bT,smoothstep:ST}=ka,gi=.894,Ri=2.18,Ja=3.31,qu=(gi-.5)*Ja,Dc=34;function Yu(n,e,t,i,s=1){let r=Math.hypot(e[0]-n[0],e[1]-n[1]),o=(e[0]-n[0])/r,a=(e[1]-n[1])/r,l=(t[0]-n[0])*a-(t[1]-n[1])*o,h=(i[1]-n[1])*o-(i[0]-n[0])*a;return{left:n,width:r,height:l,bodyDepth:h,ux:o,uy:a,depthRatio:s}}function $u(n,e,t){if(!n?.width)return!1;let{left:i,width:s,bodyDepth:r,ux:o,uy:a}=n,l=e-i[0],h=t-i[1],c=l*o+h*a,f=h*o-l*a;return c>=0&&c<=s&&f>0&&f<=r}function Ku(n,e,t,i=e,s=t){if(!n?.width)return null;let{left:r,width:o,height:a,ux:l,uy:h}=n,c=i-r[0],f=s-r[1],u=e-i,d=t-s,p=5,v=0,m=1;for(let[_,x,y,T]of[[c*l+f*h,u*l+d*h,-p,o+p],[c*h-f*l,u*h-d*l,-p,a+p]]){if(!x){if(_<y||_>T)return null;continue}let b=(y-_)/x,w=(T-_)/x;if(v=Math.max(v,Math.min(b,w)),m=Math.min(m,Math.max(b,w)),v>m)return null}let g=(c+u*v)*l+(f+d*v)*h;return{width:o,ux:l,uy:h,left:r,along:g,seal:n}}function Zm(n,e,t,i,s){let{left:r,width:o,ux:a,uy:l,along:h}=e,c=t-r[0]-h*a,f=i-r[1]-h*l,u=c*a+f*l,d=n.direction||(Math.abs(u)>=5&&Math.abs(u)>=Math.abs(f*a-c*l)*.6?Math.sign(u):0);if(!d)return n;let p=bT((t-s.left[0])/(s.width*s.ux),0,1),v=p/(p+(1-p)*s.depthRatio);return{progress:d>0?v:1-v,direction:d,strength:ST(d*u,2,o*.15),exit:0}}function Zu(n,{progress:e,direction:t,strength:i}){let s=e-(t>0?n:1-n);if(s<=0||!i)return{offset:0,rise:0,depth:0,sin:0,cos:1};let r=.2/i,o=Math.min(s/r,3),a=Math.sin(o),l=Math.cos(o),h=s-o*r;return{offset:t*(s-r*a-h*l),rise:r*(1-l)+h*a,depth:s*i*.13,sin:t*a,cos:l}}var wT=["N","R","SR","SSR","UR"],TT=["#cbd1dc",Pm,No,"#cf9bff","#e1fa51"],AT=["\u65E5\u5E38\u4E0E\u5FAE\u5149","\u534E\u5F69\u793C\u88C5","\u5F02\u754C\u6B66\u88C5","\u4E56\u79BB\u4E0E\u79D8\u85CF"],ET=["#caff18","#ff6f8c","#35efff","#c39aff"],Je=640,_t=896,Go={x:38,y:27,width:158,height:41},V2=[Go.x/Je,1-(Go.y+Go.height)/_t,Go.width/Je,Go.height/_t],ri="#0a0c10",s0="#191d24",jm="#cfd6e2",ji="#f4f6fa",Jm="#ccff00",CT="#00f0ff",H2='"Deck Display","Bahnschrift","Arial","Microsoft YaHei","PingFang SC",system-ui,sans-serif',r0='"Cascadia Mono","Consolas","SFMono-Regular",monospace';function Qu(n){let e=String(n.name||"\u95EA\u5361"),t=n.formPrefix||e.match(/^([^·]+型)·/)?.[1]||"",i=t&&e.startsWith(t)?e.slice(t.length).replace(/^·/,""):"";return{prefix:t,name:n.characterName||i||e}}function mn(n){return Math.max(0,wT.indexOf(n?.rarity))}function ls(n){let e=2166136261;for(let t of String(n))e=Math.imul(e^t.charCodeAt(0),16777619);return e>>>0}function cs(n=871){return()=>(n=Math.imul(n,1664525)+1013904223>>>0,n/4294967296)}function Wn(n,e){let t=document.createElement("canvas");return t.width=n,t.height=e,t}function _n(n,e,t,i,s,r){n.fillStyle=e,n.fillRect(t,i,s,r)}function oi(n,e,t){n.fillStyle=t,n.beginPath(),n.moveTo(e[0],e[1]);for(let i=2;i<e.length;i+=2)n.lineTo(e[i],e[i+1]);n.closePath(),n.fill()}function as(n,e,t,i,s,r,o=12){oi(n,[e+o,t,e+i,t,e+i-o,t+s,e,t+s],r)}function el(n,e,t=700,i=H2){n.font=t+" "+e+"px "+i}function An(n,e,t,i,s,r=ji,o={}){el(n,s,o.weight??800,o.mono?r0:H2),n.fillStyle=r,n.textAlign=o.align??"left",n.textBaseline="alphabetic",o.width?n.fillText(String(e??""),t,i,o.width):n.fillText(String(e??""),t,i)}function B2(n,e,t){let i=[],s="";for(let r of String(e??""))(r===`
`||s&&n.measureText(s+r).width>t&&!/[，。！？、；：”’）]/u.test(r))&&(i.push(s),s="",r===`
`)||(s+=r);return s&&i.push(s),i}function G2(n,e,t,i,s,r){let o,a;do{if(el(n,s,r),o=B2(n,e,t),a=s*1.27,o.length*a<=i||s<=12)break;s--}while(s>0);if(o.length===2&&!String(e).includes(`
`)&&n.measureText(o[1]).width<t*.32){let l=n.measureText(String(e)).width,h=B2(n,e,Math.min(t,l*.59));h.length===2&&(o=h)}return{lines:o,step:Math.min(a,i/Math.max(1,o.length))}}function W2(n,{lines:e,step:t},i,s,r,o){n.fillStyle=o,n.textAlign="left",n.textBaseline="top",e.forEach((a,l)=>n.fillText(a,i,s+l*t,r)),n.textBaseline="alphabetic"}function X2(n,e,t,i,s,r,o,a,l=500){W2(n,G2(n,e,s,r,o,l),t,i,s,a)}function kc(n,e,t,i,s,r,o){let a=cs(r),l=[],h=0;for(let c=0;c<32;c++){let f=1+Math.floor(a()*4),u=1+Math.floor(a()*2);l.push([h,f]),h+=f+u}n.fillStyle=o;for(let[c,f]of l)n.fillRect(e+c*i/h,t,f*i/h,s)}function RT(n,e,t,i,s,r,o=17){n.save(),n.beginPath(),n.rect(e,t,i,s),n.clip();for(let a=-s;a<i+s;a+=o)as(n,e+a,t,o*.52+s*.36,s,r,s*.36);n.restore()}function q2(n,e,t,i,s,r,o=13){n.fillStyle=r;for(let a=0;a*o<s;a++)for(let l=0;l*o<i;l++){let h=l*o+a%2*o*.5,c=.8+2.3*(1-h/i);n.beginPath(),n.arc(e+h,t+a*o,Math.max(.6,c),0,Math.PI*2),n.fill()}}function Qm(n,e,t,i,s){let r=n.createLinearGradient(e,t,e+i,t+s);for(let[o,a]of[[0,"#666e7a"],[.21,"#f0f4fb"],[.34,"#a3acb9"],[.48,"#737b87"],[.51,"#d9dfe7"],[.73,"#f4f6fa"],[1,"#79828f"]])r.addColorStop(o,a);return r}function PT(n,e,t){_n(n,s0,0,0,Je,_t),oi(n,[0,40,368,0,150,678,0,724],"#292f38"),oi(n,[640,190,640,850,251,896],"#101317");let i=cs(e);for(let s=0;s<64;s++){let r=i()*Je;_n(n,"rgba(226,233,246,.055)",r,0,.7,_t)}q2(n,13,89,208,459,"#e1e8f51a",16),as(n,35,462,111,9,t,4)}function Y2(n,e,t,i,s,r=!0){n.save(),n.translate(e,t),n.scale(i,i);let o=[0,62,51,0,226,0,175,62,113,62,148,20,118,20,84,62],a=[41,152,92,89,151,89,117,132,147,132,181,89,267,89,215,152];r&&(n.translate(5,7),oi(n,o,ri),oi(n,a,ri),n.translate(-5,-7)),oi(n,o,s),oi(n,a,s),oi(n,[23,89,40,69,236,69,219,89],Jm),n.restore()}function e0(n,e,t,i,s,r,o=.24){if(!e?.width||!e.height)return;let a=Math.max(s/e.width,r/e.height),l=s/a,h=r/a;n.drawImage(e,(e.width-l)*.5,(e.height-h)*o,l,h,t,i,s,r)}function IT(n,e,t,i,s,r){let o=Math.min(s/e.width,r/e.height),a=e.width*o,l=e.height*o;n.drawImage(e,t+(s-a)/2,i+(r-l)/2,a,l)}function $2(n,e,t,i,s,r,o,a,l="left"){if(t==null||Number.isInteger(t)){An(n,e,i,s,r,o,{mono:!0,width:a,align:l});return}let h=String(Math.ceil(t)).length;el(n,r,800,r0);let c=Math.min(n.measureText("0").width,a/h),f=l==="right"?i-h*c:i;n.save(),n.beginPath(),n.rect(f,s-r*.82,h*c,r),n.clip(),n.fillStyle=o,n.textAlign="center",n.textBaseline="alphabetic";for(let u=0;u<h;u++){let{current:d,next:p,offset:v}=Wu(t,10**(h-u-1)),m=f+(u+.5)*c,g=s-v*r;n.fillText(d,m,g,c),v&&n.fillText(p,m,g+r,c)}n.restore()}function Ju(n,e,t,i,s,r=!1,o){let a=String(o==null?t??0:Math.ceil(o));el(n,48,800,r0);let l=Math.min(132,n.measureText(a).width),h=49,c=11,f=i-(h+c+l)/2;as(n,f,s-28,h,29,s0,5),An(n,e,f+h/2,s-7,16,ji,{mono:!0,align:"center"}),$2(n,t??0,o,f+h+c,s+2,48,r?o0(n,f,s):ji,l)}function O2(n,e,t,i){i===0?(_n(n,"#5c636d",0,797,Je,99),_n(n,"#0b0b0c",0,800,Je,85),_n(n,"#929ba7",319,812,2,56),_n(n,"#171a1f",309,823,22,33)):_n(n,"#080c12",302,823,36,32),kc(n,303,831,34,15,878,"#747b87"),t||(Ju(n,"ATK",e.atk,161,853),Ju(n,"HP",e.hp,479,853)),i===0&&_n(n,ri,0,885,Je,11)}function o0(n,e,t){let i=n.createLinearGradient(e,t-28,e+92,t+6);for(let[s,r]of[[0,"#88f5ff"],[.24,"#ffffff"],[.48,"#ffe88f"],[.72,"#ebb0ff"],[.88,"#ff93cf"],[1,"#ffe6be"]])i.addColorStop(s,r);return i}function ed(n,e,t,i=!1){let s=Math.min(5,Math.max(0,Number(e.breaks)||0)),r=t<2?617:Je-(t===4?45:31),o=t<2?85:86,a=t<2?31:16,l=t<2?8:5.8,h=t<2?7:5.8;n.save();for(let c=0;c<5;c++){let f=r-(4-c)*a;n.beginPath(),n.moveTo(f,o-h),n.lineTo(f+l,o),n.lineTo(f,o+h),n.lineTo(f-l,o),n.closePath(),c<s?(n.fillStyle=i?o0(n,f-28,o):t>=3?"#ffe1a8":"#e2edf9",s===5&&(n.shadowColor=i?"#daa6ff":t>=3?"#ffe1a8":"#b8d4ef",n.shadowBlur=Math.max(2,3*Math.abs(n.getTransform().a))),n.fill(),n.strokeStyle=i?"#fcf5ff":"#ffffffaa",n.lineWidth=.8):(n.strokeStyle="#abbacd99",n.lineWidth=1.45),n.stroke()}n.restore()}function K2(n,e,t,i){let s=t<2,r=t===4?45:32,o=s?123:r,a=s?666:798,l=s?53:44,h=s?479:Je-r*2-180;el(n,l,900);let c=n.measureText(e).width,u=s&&(c>580||i&&e.includes(`
`))?G2(n,e,h,65,40,850):null,d=u?Math.max(...u.lines.map(p=>n.measureText(p).width)):c;return{x:o,y:a,size:l,width:h,wrapped:u,inkWidth:Math.min(d,h)}}function td(n,e,t,i,s=ji,r=K2(n,e,t,i)){let{x:o,y:a,size:l,width:h,wrapped:c}=r;return c?W2(n,c,o,613,h,s):An(n,e,o,a,l,s,{weight:900,width:h}),r}function a0(n,e,t,i,s){if(t===0||!e.isFoil||s<.96)return;let r=mu(i,ls(e.id));if(r<0)return;let o=Qu(e).name,a=K2(n,o,t,!0);if(!a.inkWidth)return;let l=a.x+(1.84*r-.42)*a.inkWidth,h=a.inkWidth*.34,c=t<2?641:771.5,f=n.createLinearGradient(l-h,c-h*.24,l+h,c+h*.24);for(let[u,d]of[[0,"#66efff00"],[.22,"#66efff"],[.38,"#fff5c4"],[.52,"#c280ff"],[.76,"#ff87c7"],[1,"#ff87c700"]])f.addColorStop(u,d);td(n,o,t,!0,f,a)}function t0(n,e,t){return(i,s,r,o,a=1)=>{i.drawImage(n,0,0,Je,_t),a0(i,e,t,o,a)}}function n0(n,e,t,i,s=!1,r){$2(n,e??0,r,t,i+2,29,s?o0(n,t-76,i):ji,100,"right")}function LT(n,e,t,i,s,r){let[o,a]=s,l=i>=.48;if(i>=.96&&e.breaks>=5&&ed(n,e,t,!0),t<2)Ju(n,"ATK",o,161,853,l,r?.atk),Ju(n,"HP",a,479,853,l,r?.hp);else{let h=Je-(t===4?45:32);n0(n,o,h,803,l,r?.atk),n0(n,a,h,840,l,r?.hp)}}function l0(n,e,t,i,s){let r=s?.level??e.breaks,o=s?[s.atk,s.hp]:[Io(e,"atk",i),Io(e,"hp",i)],a={...e,breaks:r};LT(n,a,t,e.isFoil?i:0,o,s?.statRoll),e.revealInk&&!(e.isFoil&&i>=.96&&r===5)&&ed(n,a,t)}function Z2(n,e,t,i,s,r=null,o=0,a=0){if(!(i<=0)){if(n.save(),wi(n,Je,_t,i),t===1){$v(n,r,e.artStatus==="pending",o,a,s);let l=n.createLinearGradient(0,0,Je,_t*.76);l.addColorStop(0,"#5ef4ff44"),l.addColorStop(.32+.19*Math.sin(s*.63),"#ff78d248"),l.addColorStop(.68,"#ffe77044"),l.addColorStop(1,"#9d74ff38"),n.strokeStyle=l,n.lineWidth=3,n.strokeRect(1.5,1.5,Je-3,_t-3)}if(t===2){let l=cs(ls(e.id)%541+62),h=["#5cf4ff","#ff75cf","#ffe870","#b68aff"];for(let c=0;c<18;c++){let f=Je*(.048+.135*l()),u=c%2===0?f:Je-f,d=118+580*l(),p=1.6+1.5*l();n.globalAlpha=.34+.42*(.5+.5*Math.sin(c*3.4+s*.95)),is(n,u,d,p,h[c%h.length])}}else if(t===3){let l=cs(ls(e.id)%541+62),h=["#5ff5ff","#ff73ce","#ffe86e","#b88aff"];for(let c=0;c<22;c++){let f=Je*(.04+.92*l()),u=l(),d=1.6+2.6*l(),p=114+(u+s*.016)%1*570;f>182&&f<452&&p<435||(n.globalAlpha=.36+.56*(.5+.5*Math.sin(c*3.4+s)),is(n,f,p,d,h[c%h.length]))}}n.restore(),vc(n,Je,_t,i)}}function j2(n,e,t,i){let s=Math.min(1.6,t/Je),{height:r,hudHeight:o,strips:a,nameStrip:l}=Rs(e),h=Wn(Math.round(Je*s),Math.round(r*s)),c=h.getContext("2d"),f=[0,1],u=Math.round(o*h.height/r);if(n.isFoil){c.save(),c.scale(h.width/Je,h.height/r),c.translate(0,-l.offset);let{x:v,inkWidth:m}=td(c,Qu(n).name,e,!0);f=[v,m],c.restore()}let d;function p(v,m){let g=m?[m.atk,m.hp]:[Io(n,"atk",v),Io(n,"hp",v)],_=m?.level??n.breaks,x=m?.statRoll,y=[_,...g,x&&Math.round(x.atk*16),x&&Math.round(x.hp*16),v>=.48,v>=.96].join(":");if(d===y)return!1;d=y,c.resetTransform(),c.clearRect(0,0,h.width,u);for(let{start:T,end:b,offset:w}of a)c.save(),c.setTransform(h.width/Je,0,0,h.height/r,0,0),c.beginPath(),c.rect(0,T-w,Je,b-T),c.clip(),c.translate(0,-w),l0(c,n,e,v,m),c.restore();return!0}return p(i),{canvas:h,paint:p,nameSpan:f}}function DT(n,e,t){t===0&&(n.strokeStyle="#fafafa",n.lineWidth=9,n.strokeRect(4.5,4.5,Je-9,_t-9),Vv(n)),e.revealInk||ed(n,e,t)}function kT(n,e,t,i,s,r){let o=mn(e),a=ls(e.id||e.name),l=TT[o],h=Number(e.seriesId)||1,c=s||e.revealInk,f=!!(t&&!t.transparent);if(Hv(n,e,o,r),t?Ac(n,t,o):o===0&&Y2(n,172,234,1.1,"#667079"),o===1&&f&&Xv(n),e.artStatus==="pending"){n.save(),o===1&&Hr(n),_n(n,e.previewUrl?"#08323d40":"#071b28bb",0,0,Je,608);for(let m=110;m<572;m+=11)_n(n,"rgba(19,236,246,.15)",0,m,Je,1);let p=Math.round(Math.max(0,Math.min(1,Number(e.artProgress)||0))*100),v=442-p*2.8;_n(n,"#11e8ff65",0,v-10,Je,10),_n(n,"#b5ffff",0,v,Je,2),as(n,30,454,250,59,ri),kc(n,56,466,96,22,a,Jm),An(n,p+"%",253,489,27,CT,{mono:!0,align:"right"}),An(n,"\u663E\u5F71\u4E2D",59,506,12,ji),n.restore()}o===1?(Gv(n),Lm(n,o),O2(n,e,c,o),Wv(n,f)):oi(n,[0,0,311,0,286,66,0,66],ji),kc(n,o===1?25:20,o===1?25:14,75,33,a,ri),An(n,"SERIES 0"+h,o===1?111:106,o===1?33:27,13,s0,{mono:!0}),An(n,e.number||"\u2014",o===1?110:105,o===1?58:52,24,ri,{mono:!0,width:154}),o===0&&(oi(n,[493,0,640,0,640,99,461,99],ri),as(n,493,11,132,62,"#e7e7e7",17),An(n,"N",558,59,46,ri,{align:"center",weight:900}),Lm(n,o),oi(n,[0,592,166,592,209,563,537,563,564,539,640,539,640,545,568,545,540,569,212,569,169,598,0,598],l));let{prefix:u,name:d}=Qu(e);if(as(n,24,607,88,65,"#2a303a",11),i?IT(n,i,27,594,82,82):An(n,Qi[e.classId]||"\u7279\u6B8A",69,646,25,ji,{align:"center"}),u){el(n,17,800);let p=Math.min(190,Math.max(69,n.measureText(u).width+22));as(n,126,587,p,25,l,6),An(n,u,137,605,16,ri,{width:p-21})}td(n,d,o,e.isFoil),_n(n,"#424a56",31,683,577,2),o===1?oi(n,[31,683,75,683,72,687,31,687],l):_n(n,Jm,31,683,43,3),An(n,"SKILL",33,716,15,jm,{mono:!0}),An(n,e.skillName||"\u2014",106,719,29,ji,{width:489,weight:850}),X2(n,e.skillEffect,32,735,576,55,22,"#e0e5ec"),o===1?Tc(n,Qm(n,0,_t,Je,-_t)):O2(n,e,c,o),DT(n,e,o)}function FT(n,e,t){let i=Ho[e-1];PT(n,93+e,i),_n(n,Qm(n,-94,-70,940,990),0,0,Je,_t),oi(n,[0,47,543,47,380,739,0,837],ri),t?e0(n,t,9,89,622,720,0):Y2(n,94,281,1.68,Qm(n,0,0,311,182)),oi(n,[0,681,179,681,211,652,640,652,640,864,0,864],ri),as(n,24,687,132,25,i,7),An(n,"SERIES 0"+e,39,706,18,ri,{mono:!0}),An(n,AT[e-1],26,771,59,ji,{width:529,weight:900}),An(n,"01 CARD",33,810,21,jm,{mono:!0}),kc(n,425,786,179,28,e*79,jm),_n(n,U2,0,0,Je,91),n.strokeStyle="#391498",n.lineWidth=5,n.strokeRect(2.5,2.5,Je-5,86),_n(n,ri,0,86,Je,5),RT(n,14,18,83,36,ri,15),An(n,"\u6495\u5F00",117,53,30,ri),An(n,"TEAR   >>>",602,52,24,ri,{mono:!0,align:"right"});for(let s=0;s<Dc;s++)_n(n,ri,(s+.5)*Je/Dc-4.5,72,9,4);_n(n,"#acb4bf",0,827,Je,69);for(let s=2;s<Je;s+=7)_n(n,s%2?"#7d8794":"#d4dce5",s,832,2,61)}var i0=class{constructor(){this.images=new Map}get(e){if(!e)return Promise.resolve(null);if(this.images.has(e))return this.images.get(e);let t=new Image;t.crossOrigin="anonymous",t.decoding="async";let i=new Promise(s=>{let r=()=>{this.images.get(e)===i&&this.images.delete(e),s(null)};t.onload=()=>t.decode().then(()=>s(t),r),t.onerror=r});return t.src=e,this.images.set(e,i),this.images.size>48&&this.images.delete(this.images.keys().next().value),i}dispose(){this.images.clear()}};function UT(n,e){let t=1.2432432432432432;n.save(),n.translate(e-45*t,27),n.scale(t,t),n.transform(1,0,-Math.tan(Math.PI/18),1,0,0);let i=n.createLinearGradient(-3.1,6.6,48.1,30.4);i.addColorStop(0,"#8cf2e7"),i.addColorStop(.5,"#e7b7ff"),i.addColorStop(1,"#f0ff79"),_n(n,i,0,0,45,37);let s=new Path2D("M11.1 11.5H13.6V21.2Q13.6 24.1 16.1 24.1Q18.6 24.1 18.6 21.2V11.5H21.1V21.4Q21.1 26.7 16.1 26.7Q11.1 26.7 11.1 21.4Z M24.1 11.5H29.5Q34.6 11.5 34.6 16.1Q34.6 19 31.7 20.2L34.8 26.4H32.0L29 20.8H26.6V26.4H24.1Z M26.6 13.8V18.3H29.4Q32 18.3 32 16.1Q32 13.8 29.4 13.8Z");for(let[r,o]of[[-.68,"#397bd2"],[.68,"#c96643"],[0,"#161a1e"]])n.save(),n.translate(r,0),n.fillStyle=o,n.fill(s,"evenodd"),n.restore();n.restore()}var Qa;function NT(){if(Qa)return Qa;Qa=Wn(Je,Math.ceil(_t*.22));let n=Qa.getContext("2d"),e=Qa.height,t=n.createLinearGradient(0,0,0,e);for(let[s,r]of[[0,0],[.32,.48],[.86,.88],[.91,.84],[.99,0]])t.addColorStop(s,`rgba(10,12,15,${r})`);n.fillStyle=t,n.fillRect(0,0,Je,e);let i=n.createLinearGradient(0,0,Je,0);for(let[s,r]of[[.018,0],[.061,1],[.939,1],[.982,0]])i.addColorStop(s,`rgba(0,0,0,${r})`);return n.globalCompositeOperation="destination-in",n.fillStyle=i,n.fillRect(0,0,Je,e),Qa}function BT(n,e){let t=e-84,i=n.createLinearGradient(t,23,t+69,78);for(let[s,r]of[[0,"#e8f3fa"],[.37,"#a4b9c9"],[.56,"#879bab"],[.81,"#c1d9e6"],[1,"#b1f1ed"]])i.addColorStop(s,r);as(n,t,27,88,46,i,13),n.strokeStyle="#bdf9f2",n.lineWidth=1.5,n.stroke(),n.save(),n.clip(),n.strokeStyle="#e8f3fa48",n.lineWidth=.8,n.beginPath();for(let s=25;s<75;s+=2.6)n.moveTo(t,s),n.lineTo(t+88,s-3);n.stroke(),_n(n,No,t,71,88,1.6),n.restore(),An(n,"SR",e-38,61,30,"#edf9ff",{align:"center",weight:900,mono:!0}),An(n,"SR",e-38,60,30,"#121b22",{align:"center",weight:900,mono:!0})}function OT(n,e,t){let i=n.createLinearGradient(0,726,0,876);i.addColorStop(0,"#313d4d8a"),i.addColorStop(1,"#171f2bb9"),oi(n,[34,726,616,726,616,866,606,876,24,876,24,736],i),n.lineWidth=1,n.strokeStyle="#9fb2c43e",n.stroke(),_n(n,"#a3b8c7a6",e+4,727,t-e-7,1),_n(n,No,e+4,726,50,2);for(let s=t-3;s>t-33;s-=6)_n(n,"#c0d7e799",s,729,1,4);for(let s of[803,840])as(n,t-152,s-15,42,20,"#17202ad9",4),n.strokeStyle="#89a1b25e",n.lineWidth=1,n.stroke()}function J2(n,e,t,i){as(n,i-5,29,154,37,t===2?"#17202ad9":"#0a0c10b8",8),t===2&&(n.lineWidth=1.15,n.strokeStyle="#9fb2c4b8",n.stroke(),n.strokeStyle=No,n.beginPath(),n.moveTo(i-3,53),n.lineTo(i+3,29),n.lineTo(i+39,29),n.stroke()),kc(n,i+8,41,36,12,ls(e.id||e.name),"#e9edf2"),An(n,e.number||"\u2014",i+53,55,17,ji,{mono:!0,width:85})}function zT(n,e){let{x:t,y:i,width:s,height:r}=Go,o=Wn(Math.ceil(e*s/Je),Math.ceil(e*r/Je)),a=o.getContext("2d");return a.scale(o.width/s,o.height/r),a.translate(-t,-i),J2(a,n,4,45),o}function z2(n,e,t){let i=t===4?45:32,s=Je-i,r="#e5ff00";if(t===4)n.drawImage(NT(),0,_t*.78,Je,_t*.22);else{let l=n.createLinearGradient(0,_t*.78,0,_t);l.addColorStop(0,"rgba(10,12,15,0)"),l.addColorStop(.32,t===2?"#151d2852":"rgba(10,12,15,.48)"),l.addColorStop(1,t===2?"#101823bf":"rgba(10,12,15,.88)"),_n(n,l,0,_t*.78,Je,_t*.22),J2(n,e,t,i)}t===4?UT(n,s+4):t===3?An(n,"SSR",s-38,60,30,"#23152b",{align:"center",weight:900,mono:!0}):BT(n,s),e.revealInk||ed(n,e,t),t===2?OT(n,i,s):t===3&&as(n,i-11,724,s-i+22,140,"#bcd7d916",12),n.save(),n.shadowColor="#040509",n.shadowBlur=5;let{prefix:o,name:a}=Qu(e);An(n,[o,Qi[e.classId]].filter(Boolean).join("  /  "),i,751,16,r,{width:295}),td(n,a,t,e.isFoil),An(n,e.skillName||"",i,831,23,ji,{width:s-i-176}),X2(n,e.skillEffect||"",i,843,s-i-174,31,16,"#ebeff4",600);for(let[l,[h,c]]of[["ATK",e.atk],["HP",e.hp]].entries()){let f=803+l*37;An(n,h,s-145,f,15,r,{mono:!0}),!e.isFoil&&!e.revealInk&&n0(n,c,s,f)}e.artStatus==="pending"&&An(n,"\u663E\u5F71 "+Math.round(100*(e.artProgress||0))+"%",i,93,17,ji,{mono:!0}),n.restore()}function VT(n,e){_n(n,"#0e141c",0,0,Je,_t);let t=n.createRadialGradient(402,302,9,402,302,640);t.addColorStop(0,e+"a3"),t.addColorStop(1,e+"03"),_n(n,t,0,0,Je,_t),n.lineWidth=1,n.strokeStyle="#dff4fc2e",n.beginPath();for(let i=-680;i<=Je;i+=49)n.moveTo(i,0),n.lineTo(i+670,_t);for(let i=55;i<_t;i+=55)n.moveTo(0,i),n.lineTo(Je,i);n.stroke(),oi(n,[0,107,130,0,308,0,0,374],e+"42"),oi(n,[0,513,483,0,506,0,0,560],"#caf9fa26"),q2(n,6,248,145,410,"#e5f6ff51",11)}function ju(n){let e=n.getContext("2d");return e.imageSmoothingQuality="high",e.setTransform(n.width/Je,0,0,n.height/_t,0,0),e}function HT(n,e,t,i,s,r){let o=mn(e),a=Math.max(1,Math.min(4,Number(e.seriesId)||1)),l=(N=t)=>Wn(N,Math.ceil(N*_t/Je)),h=i==="layers",c=i==="inspect-front",f="./assets/series-"+a+".webp",u=e.artUrl||"",d=!e.artLayout&&(e.artStatus==="ready"||u.includes("/game-media/")),p=e.artLayout==="scene"||d||o===3&&e.previewUrl&&e.artLayout!=="layered",v=o===2||!p,m=u===f?"":u,g=v?e.sceneSubjectUrl||e.cutoutUrl||(!e.artLayout||o===2?m:""):"",_=o===2?"":e.previewUrl||(e.artLayout||p?u:f),x=o===2?"#657785":ET[a-1],y=Math.min(t,2048),T=o===4?Math.min(Math.max(2048,t),Math.ceil(y*(1+2*.216)/(1+2*.06))):y,b=r?{...r.images,featureCenter:r.meta.featureCenter}:h||c||o>=3?{hud:l(),subject:g?l(T):Wn(1,1),subjectFoil:o===4?g?l(Math.min(640,y)):Wn(1,1):null,ssrGuide:o===3?u2():null,scene:o>2||c?l(y):null,accentColor:x}:null,w=r||h?b.hud:l();o===4&&(b.numberPlate=zT(e,t)),b&&!r&&z2(ju(b.hud),e,o);let A=!0,S=null,M=null,R=null,k=null,I=null,F=null,V={x:.5,y:.25},H=ls(e.id);function ae(N){o===4&&M&&!M.transparent?e0(N,M.image,0,0,Je,_t,.12):o===2?h2(N,Je,_t,x,H):S?e0(N,S,0,0,Je,_t,.12):VT(N,x),o===3&&M&&!M.transparent&&Em(N,M,35,30,Je-70,_t*1.02)}function z(N){if(!M||o===3&&!M.transparent)return;if(o===4){if(M.transparent){let fe=.06,Le=_t*.03;Lv(N,M,-Je*fe,Le,Je*(1+2*fe),_t*(1+fe)-Le)}return}let ye=M.transparent?0:35;Em(N,M,ye,30,Je-2*ye,_t*1.02,o===2?o2:void 0)}function ie(N,ye=0,fe=0,Le=0,Re=1,de){if(o===4){let Ce=(1-zo)/(2*xr);ye=Math.max(-Ce,Math.min(Ce,ye)),fe=Math.max(-Ce,Math.min(Ce,fe))}if(N.save(),N.beginPath(),N.rect(0,0,Je,_t),N.clip(),b?.scene)if(o===4){let Ce=1/zo;N.drawImage(b.scene,Je*((1-Ce)/2-ye*xr*Ce),_t*((1-Ce)/2-fe*xr*Ce),Je*Ce,_t*Ce)}else if(o===3&&M?.transparent){let Ce=Math.min(.04,Math.max(-.04,ye*.04)),ce=Math.min(.04,Math.max(-.04,fe*.04));N.drawImage(b.scene,Je*Ce,_t*ce,Je,_t)}else{let Ce=o===2?7:0;N.drawImage(b.scene,-Ce*(1+ye),-Ce*(1+fe),Je+2*Ce,_t+2*Ce)}else ae(N);if(o===2)Gm(N,Je,_t,x,H,ye,fe),e.isFoil&&Re>0&&(N.save(),wi(N,Je,_t,Re),Gm(N,Je,_t,x,H,ye,fe,!0),N.restore()),f2(N,Je,_t,ye,fe,Le,e.isFoil,Re);else if(o===4){let Ce=e.isFoil?Re:0;R2(N,ye,fe,Le,M?.transparent,b.featureCenter),F2(N,ye,fe,Le,Ce>0);let{x:ce,y:Ae,width:P,height:Z}=Go;N.drawImage(b.numberPlate,ce,Ae,P,Z)}else{let Ce=!!(e.isFoil&&Re>0);v2(N,Le,ye,fe,V,Ce),m2(N,ye,fe,Le,Ce)}if(N.save(),o===2&&M?.transparent){let Ce=N.getTransform().a;N.shadowColor="#080e19a6",N.shadowOffsetX=-(6+5*ye)*Ce,N.shadowOffsetY=-(4-5*fe)*Ce,N.shadowBlur=11*Ce}M&&(o===4?(N.translate(Je*(Lc*ye-.216),_t*(Lc*fe-.216)),N.scale(1+2*.216,1+2*.216),N.save(),N.shadowColor="rgba(41,43,66,.24)",N.shadowBlur=b.subject.width*.009,N.shadowOffsetX=(.007-ye*.024)*N.canvas.width,N.shadowOffsetY=(.009-fe*.024)*N.canvas.height,N.drawImage(b.subject,0,0,Je,_t),N.restore(),R&&I2(N,R,ye,fe,Le,!!(e.isFoil&&Re>0))):o===3&&M.transparent?(N.shadowColor="#ddbb7f",N.shadowBlur=2,N.drawImage(b.subject,-Je*ye*.02,-_t*fe*.02,Je,_t)):b?N.drawImage(b.subject,0,0,Je,_t):z(N)),N.restore(),o===3&&g2(N,Le,ye),b?N.drawImage(b.hud,0,0,Je,_t):z2(N,e,o),e.isFoil&&Z2(N,e,o,Re,Le),(e.isFoil||e.revealInk)&&l0(N,e,o,Re,de),a0(N,e,o,Le,Re),o===3&&xv(N,ye,fe,Le,e.isFoil?Re:0),N.restore()}function ue(){if(b){if(b.accentColor=x,b.hasSubject=!!M?.transparent,b.scene&&ae(ju(b.scene)),M){let N=ju(b.subject);if(N.clearRect(0,0,Je,_t),N.save(),o===4){let ye=1/(1+2*.216);N.scale(ye,ye),N.translate(Je*.216,_t*.216)}z(N),o===4&&M.transparent&&k!==M&&(R=P2(b.subject,b.subjectFoil,!h),b.featureCenter=R.face,k=M),N.restore()}if(o===4&&!b.hasSubject&&(!g||M)&&(M||S)&&I!==(M||S)&&(b.featureCenter=Ym(b.scene),I=M||S),o===3){let N=M||S,ye=M?.transparent?null:S;N&&(N!==I||ye!==F)&&(V=d2(b.ssrGuide,M?.transparent?b.subject:b.scene,!!M?.transparent),I=N,F=ye)}}h||ie(ju(w))}if(r){if(M=r.meta.hasFigure?{transparent:r.meta.transparent}:null,V=r.meta.faceCenter,b.mask){let N=Wn(b.mask.width,b.mask.height);R={...b,face:b.featureCenter,reflection:N,ctx:N.getContext("2d")}}return{canvas:w,drawPaper:ie,dispose(){}}}let Te=[];ue(),g&&Te.push(n.get(g).then(async N=>{if(!A)return;let ye=Sc(N,g===e.fallbackPortrait);if(!ye&&o===2&&m&&m!==g&&(ye=Sc(await n.get(m),m===e.fallbackPortrait)),o>=3&&!ye?.transparent&&e.cutoutUrl&&e.cutoutUrl!==g){let fe=Sc(await n.get(e.cutoutUrl),e.cutoutUrl===e.fallbackPortrait);fe?.transparent&&(ye=fe)}if(!(!A||!ye))return M=ye,x=(o===2?M.discAccent:M.accent)||x,ue(),s(),!!N})),o>2&&Te.push(n.get(_||f).then(async N=>{let ye=!!N;if(!N&&A&&e.previewUrl&&u&&(N=await n.get(u)),!N&&A&&_!==f&&(N=await n.get(f)),!(!A||!N))return S=N,ue(),s(),ye}));let Ke=c||o>=3&&!h?ie:i==="front"&&e.isFoil?t0(w,e,o):null,Be=()=>Promise.all(Te);async function te(){if(!(await Be()).every(Boolean)||!A)return null;if(o<3)return{images:{face:w}};let N={scene:b.scene,hud:b.hud};return M&&(N.subject=b.subject),R&&Object.assign(N,{mask:R.mask,silhouette:R.silhouette,starMask:R.starMask}),{images:N,meta:{hasFigure:!!M,transparent:!!M?.transparent,faceCenter:V,featureCenter:b.featureCenter}}}return{canvas:w,layers:b,drawPaper:Ke,ready:Be,snapshot:te,dispose(){A=!1}}}function Q2(){let n=new i0,e,t=new Map,i=new Map;return{anisotropy:1,detailWidth:1024,tableWidth:512,backMask(s){return t.has(s)||t.set(s,e2(s)),t.get(s)},sheet(s,r={},o=1024,a=()=>{},l){let h=["front","layers","inspect-front","webgl-front"].includes(s),c=Math.max(128,Math.round(o));if(l?.images.face){let ie=l.images.face,ue=Wn(ie.width,ie.height);return ue.getContext("2d").drawImage(ie,0,0),{canvas:ue,drawPaper:t0(ue,r,mn(r)),dispose(){}}}if(h&&!r.mystery&&mn(r)>=2)return HT(n,r,c,s,a,l);let f=mn(r),u=!!(h&&!r.mystery&&r.isFoil),d=s==="inspect-front",p=f===0&&u,v=s==="webgl-front"&&(f===1||p)&&!r.mystery,m=u&&(d||s==="webgl-front");if(h&&(s=r.mystery?"hidden":"front"),s==="back"||s==="hidden"){let ie=s==="hidden"||r.mystery?0:mn(r),ue=i.get(ie);if(!ue||ue.width<c){ue=Wn(c,Math.ceil(c*_t/Je));let Te=ue.getContext("2d",{alpha:!1});Te.scale(ue.width/Je,ue.height/_t),Qv(Te,ie),i.set(ie,ue)}return{canvas:ue,dispose(){}}}let g=Wn(c,Math.ceil(c*_t/Je)),_=g.getContext("2d",{alpha:!1}),x=Math.min(c,1024),y=()=>Wn(x,Math.round(x*_t/Je)),T=v||p?y():null,b=null,w=null,A=!0,S=null,M=null,R=null,k=Math.max(1,Math.min(4,Number(r.seriesId)||1));function I(ie,ue,Te,Ke,Be=0,te=0){if(p&&Te>0){let N=Math.round((Be*.93-te*.46)*640);if(w!==N){b??=y();let ye=b.getContext("2d");ye.setTransform(b.width/Je,0,0,b.height/_t,0,0),ye.clearRect(0,0,Je,_t),Cu(ye,Be,te),ye.globalCompositeOperation="destination-in",ye.drawImage(T,0,0,Je,_t),ye.globalCompositeOperation="source-over",w=N}ie.save(),wi(ie,Je,_t,Te),ie.drawImage(b,0,0,Je,_t),ie.restore()}u&&Z2(ie,r,f,Te,ue,M,Be,te),l0(ie,r,f,Te,Ke)}let F=()=>{A&&(_.setTransform(g.width/Je,0,0,g.height/_t,0,0),s==="pack"?FT(_,k,S):(f===0&&(e??=wu(_)),kT(_,r,M,R,u,e),T&&(p?qv(T,M,r.artStatus==="pending"):Dm(T,M,r.artStatus==="pending",d),w=null),u&&!m&&I(_,0,1)))};F();let V=[];if(s==="pack"||s==="front"){let ie="./assets/series-"+k+".webp",ue=r.artUrl!==ie?r.artUrl:"",Te=s==="pack"?"./assets/street/series-"+k+".png":r.cutoutUrl||ue,Ke=()=>{A&&(F(),a())};V.push(n.get(Te).then(async Be=>{let te=!Te||!!Be,N=!Be&&A&&s==="front"&&ue?ue:Te;return N!==Te&&(Be=await n.get(N)),A&&Be&&(s==="pack"?S=Be:M=Sc(Be,N===r.fallbackPortrait),Ke()),te})),s==="front"&&Qi[r.classId]&&V.push(n.get("./assets/street/"+r.classId+".png").then(Be=>(A&&Be&&(R=Be,Ke()),!!Be)))}let H=d&&(f===1||u||r.revealInk)?(ie,ue,Te,Ke,Be=1,te)=>{if(ie.drawImage(g,0,0,Je,_t),f===1){T||(T=y(),b=y(),Dm(T,M,r.artStatus==="pending",!0));let N=Math.round(-ue*474+Te*245);N!==w&&(Yv(T,b,N,!!(M&&!M.transparent)),w=N),ie.drawImage(b,0,0,Je,_t)}(u||r.revealInk)&&I(ie,Ke,Be,te,ue,Te),a0(ie,r,f,Ke,Be)}:u&&!m?t0(g,r,f):null,ae=()=>Promise.all(V);async function z(){return(await ae()).every(Boolean)&&A?{images:{face:g}}:null}return{canvas:g,spotPlate:v?T:null,drawPaper:H,ready:ae,snapshot:z,dispose(){A=!1,T=b=null}}},dispose(){i.clear(),t.clear(),n.dispose(),e=null}}}var GT=12963029,kn=(n=0,e=0,t=0)=>new O(n,e,t),Pt=ka.clamp,bn=ka.lerp,Qt=n=>n*n*(3-2*n),vi=Math.PI*2;function ex(n,e,t){let i=new Xi,s=-n/2,r=-e/2;return i.moveTo(s+t,r),i.lineTo(s+n-t,r),i.quadraticCurveTo(s+n,r,s+n,r+t),i.lineTo(s+n,r+e-t),i.quadraticCurveTo(s+n,r+e,s+n-t,r+e),i.lineTo(s+t,r+e),i.quadraticCurveTo(s,r+e,s,r+e-t),i.lineTo(s,r+t),i.quadraticCurveTo(s,r,s+t,r),i}function tx(){let n=Wn(256,256),e=n.getContext("2d"),t=cs(1654);e.fillStyle="#929292",e.fillRect(0,0,256,256);for(let s=0;s<256;s++){let r=Math.floor(95+t()*90);e.fillStyle="rgb("+[r,r,r].join(",")+")",e.fillRect(0,s,256,1);for(let o=0;o<4;o++)e.fillStyle="rgba(255,255,255,.13)",e.fillRect(t()*256,s,4+t()*28,1)}let i=new ei(n);return i.wrapS=i.wrapT=Lr,i.repeat.set(2,2),i}function nx(n,e){n.traverse(t=>{for(let i of[].concat(t.material||[]))for(let s of[...Object.values(i),...Object.values(i.uniforms||{}).map(r=>r.value)])s?.userData?.sharedCardBack||s?.isTexture&&!s.isRenderTargetTexture&&s.anisotropy!==e&&(s.anisotropy=e,s.needsUpdate=!0)})}function tl(n=GT,e=.28){return new bi({color:n,metalness:.78,roughness:e})}function en(n,e,t,i=0,s=0,r=0){let o=new sn(e,t);return o.position.set(i,s,r),n.add(o),o}function c0(n,e,t,i,s,r,o=0,a=0,l=0,h=.025,{curveSegments:c=7,bevelSegments:f=3}={}){let u=new hr(ex(e,t,s),{depth:i,bevelEnabled:h>0,bevelSegments:f,steps:1,bevelSize:h,bevelThickness:h,curveSegments:c});u.translate(0,0,-i*.5);let d=en(n,u,r,o,a,l);return d.castShadow=!0,d.receiveShadow=!0,d}function Yr(n,e,t,i=1){let s=[];for(let l of e)for(let h=1;h<l.length;h++)s.push(...l[h-1],...l[h]);let r=new Zt;r.setAttribute("position",new Rt(s,3));let o=new Hs({color:t,transparent:i<1,opacity:i,depthWrite:!1}),a=new Ul(r,o);return n.add(a),a}function h0(n,e,t,i,s=0,r=0){return ex(n,e,t).getPoints(10).map(o=>[o.x+s,o.y+r,i])}function $r(n){let e=new Set,t=new Set,i=new Set;n.traverse(s=>{if(s.geometry&&e.add(s.geometry),s.material)for(let r of[].concat(s.material))t.add(r);s.userData.cancelPrint?.(),s.userData.disposeTarget?.(),s.isInstancedMesh&&s.dispose()});for(let s of t)if(!s.userData.sharedCardBack){for(let r of Object.values(s))r?.isTexture&&i.add(r);for(let r of Object.values(s.uniforms||{}))r?.value?.isTexture&&i.add(r.value);s.dispose()}for(let s of e)s.dispose();for(let s of i)s.userData.sharedCardBack||s.dispose();n.clear()}function ix(n){let e=new go;e.background=new ft(5923436);let t=[[-5,2,4,5,8,1,16777215,3.8],[4,2,3,1.4,7,1,14086143,3.7],[2,-4,4,7,.7,.7,13953018,1.7],[-2,6,-2,6,2,3,15069183,1.9],[0,0,-5,8,8,1,4607576,.8]];for(let[r,o,a,l,h,c,f,u]of t)en(e,new ts(l,h,c),new nn({color:new ft(f).multiplyScalar(u)}),r,o,a);let i=new Ba(n),s=i.fromScene(e,.025,.1,35);return i.dispose(),$r(e),s}var Fc=1.55,Uc=2.17;function sx(n,e,t){let a=t-.012,l=[[n/2-t,e/2-t],[-n/2+t,e/2-t],[-n/2+t,-e/2+t],[n/2-t,-e/2+t]],h=[];l.forEach(([x,y],T)=>{for(let b=0;b<=24;b++){let w=(T+b/24)*Math.PI/2;h.push([x,y,Math.cos(w),Math.sin(w)])}});let c=[0,0,.02],f=[.5,.5],u=[];for(let[x,[y,T,b,w]]of h.entries()){let A=y+a*b,S=T+a*w;c.push(A,S,.02),f.push(.5+A/(n-2*.012),.5+S/(e-2*.012)),u.push(0,x+1,(x+1)%h.length+1)}let d=new Zt;d.setAttribute("position",new Rt(c,3)),d.setAttribute("uv",new Rt(f,2)),d.setIndex(u),d.computeVertexNormals();let p=[],v=[],m=[];function g(x,y){let T=y/8*Math.PI/2,b=y===8?0:Math.cos(T),w=Math.sin(T),A=a+.012*b,S=x*(.02-.012*(1-w)),M=p.length/3;for(let[R,[k,I,F,V]]of h.entries()){if(p.push(k+A*F,I+A*V,S),v.push(b*F,b*V,w*x),M===0)continue;let H=M-h.length+R,ae=M-h.length+(R+1)%h.length;m.push(H,ae,H+h.length,ae,ae+h.length,H+h.length)}}for(let x=8;x>=0;x--)g(-1,x);for(let x=0;x<=8;x++)g(1,x);let _=new Zt;return _.setAttribute("position",new Rt(p,3)),_.setAttribute("normal",new Rt(v,3)),_.setIndex(m),{face:d,rim:_}}var Wo;function f0(n){let e=(n%2.6-.48)/1.02;return e>0&&e<1?Math.floor(e*20)+1:0}function u0(){if(Wo)return Wo;Wo=document.createElement("canvas"),Wo.width=2016,Wo.height=64;let n=Wo.getContext("2d"),e=new Path2D("M0 0h1v5H0zM4 0h1v5H4zM1 1h1v1H1zM2 2h1v1H2zM3 3h1v1H3zM6 0h5v1H7v1h3v1H7v1h4v1H6zM12 0h1v4h1V3h1V2h1v1h1v1h1V0h1v5h-3V4h-1v1h-3zM20 0h1.5v3.25H20zM20 4h1.5v1H20z"),t=new Path2D("M-44 -8 L-37 -9 L-39 -16 L-17 -13 L-12 -17 L14 -13 L34 -16 L32 -11 L44 -12 L40 1 L44 2 L36 12 L14 12 L9 16 L-14 13 L-36 16 L-35 10 L-44 11 L-40 1 Z");for(let i=0;i<21;i++){if(n.save(),n.translate((i+.5)*96,64/2),n.rotate(-17*Math.PI/180),n.translate(1,2),n.fillStyle="#7e50dd",n.fill(t),n.translate(-1,-2),n.fillStyle="#171125",n.fill(t),n.strokeStyle="#fff09a",n.lineWidth=1.4,n.stroke(t),n.translate(-33.325,-8),n.scale(3.1,3.2),n.fillStyle="#fff000",i){let s=-10+i*33/20,r=n.createLinearGradient(s,1,s+8,4);for(let[o,a]of[[0,"#fff000"],[.2,"#ff86e9"],[.38,"#b899ff"],[.52,"#fff"],[.65,"#85f6ff"],[.81,"#a7ff9d"],[1,"#fff000"]])r.addColorStop(o,a);n.fillStyle=r}n.fill(e),n.restore()}return Wo}function d0(n,e,t,i){let s=e*.32,r=t/1.4*.32/p0;n.drawImage(u0(),f0(i)*96,0,96,64,e*(.11-.5)-s/2,t*(-.005-.5)-r/2,s,r)}var p0=96/64;var rx=`
${Wa}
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
  float frameTime=uTime*${zr};
  float refGate=frontOpalGate(p,uTilt,frameTime);
  float grain=filteredSine(dot(p,vec2(1580.,790.))+2.*sin(p.y*11.));
  vec3 pearl=sRGBTransferEOTF(vec4(.93,.94,.97,1.)).rgb;
  float warmth=.5+.5*sin(dot(p,vec2(3.,-4.))+.7);
  pearl+=mix(vec3(-.012,.001,.010),vec3(.029,.012,-.030),warmth);
  pearl*=.84+.16*plateValue+.012*grain+.025*engraving;
  vec3 fire=opalSpectrum(dot(p,vec2(1.79,1.16))+dot(uTilt,vec2(1.21,-.78))+.12*sin(frameTime*.57)+engraving*.035);
  vec3 metal=mix(pearl,fire*(.97+.025*grain),refGate*.95);
  float edge=lineFalloff(.0007,.0027,borderDistance(p));
  vec3 dustTint=mix(vec3(.38,.34,.30),fire*.50,.32);
  if(uIsFoil>.5) {
    float slash;
    float coat=kiraSweepMask(p,slash);
    vec3 prismSpark=kiraPrism(dot(p,vec2(2.4,1.7))+uTime*.15);
    metal=mix(metal,prismSpark*(1.05+.05*grain),engraving*coat*.48);
    metal+=prismSpark*edge*.20*coat;
    dustTint=mix(dustTint,prismSpark*1.45,.85*coat);
  }
  float dustMult = uIsFoil > .5 ? 1.45 : 1.0;
  return metal + (.045+.10*refGate)*edge + diamondDust(p)*dustTint*dustMult;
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
`;var ox=`
${vv}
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
`;var ax=`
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
  breathTime *= ${zr};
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
`,lx=`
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
`,cx=lx+Ha+lv+`
uniform sampler2D face;
uniform sampler2D spotPlate;
#if CARD_RANK == 0
${Eu}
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
    float holoCoord=(uv.x*1.15+uv.y*1.61)*58.0;
    float holoLine=.5+.5*cos(holoCoord)*(1.-smoothstep(1.,3.14,fwidth(holoCoord)));
    float fineHolo=(uv.x-uv.y*.7)*240.+uTilt.x*16.;
    float fineWave=.5+.5*cos(fineHolo)*(1.-smoothstep(1.,3.14,fwidth(fineHolo)));
    float anoPhase=dot(uv-.5,vec2(.95,-.45))-dot(uTilt,vec2(1.05,-.55))+.08*sin(uTime*.47)+.06*grain;
    float rPhase=dot(uv-.5,vec2(.78,.62))-dot(uTilt,vec2(1.15,-.68))+.11*sin(uTime*.52);
    vec3 anodized=kiraPrism(anoPhase);
    vec3 winPrism=kiraPrism(rPhase+.16*fineWave+.08*holoLine);
    vec3 rimPrism=kiraPrism(rPhase*1.5+uv.x*.6);
    float winBeam=exp(-pow(rake+.06,2.)/.11);
    vec3 particles=kiraDust(uv,vec2(18.,25.),uTilt,uTime*.45,.91,.05);
    vec3 prismDust=particles*(.55+.55*kiraPrism(uv.x*2.1+uv.y*1.5+uTime*.2));
    vec3 winGlow=windowBgMask*(winPrism*(.048+.058*holoLine+.055*winBeam)+prismDust*.25);
    vec3 armorGlow=brushedMask*anodized*(.048+.115*satin+.078*sheen);
    vec3 rimGlow=polishMask*rimPrism*(.085+.155*polish);
    vec3 edgeRim=border*rimPrism*.075;
    vec3 charEdge=charMask*rimPrism*exp(-abs(rake+.032)*18.)*.025;
    color=kiraScreen(color,coat*(winGlow+armorGlow+rimGlow+edgeRim+charEdge+brushedMask*prismDust*.08));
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
`,hx=lx+Ha+av+`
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
uniform sampler2D bezelEtching;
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
${a2}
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
${ox}
#elif CARD_RANK == 4
${rx}
#endif

#if CARD_RANK == 4
vec2 subjectUV() {
  // Every pass samples the same moving silhouette, including shadow and outer glints.
  vec2 shift=clamp(subjectProjection*${3.6.toFixed(1)}+uTilt*${Lc},-${.216},${.216});
  vec2 portraitPoint=trimUV-vec2(0.,.135*uUrCharge);
  return (portraitPoint+shift+${.216})/(1.+2.*${.216});
}
vec4 urLayer(vec2 p) {
#if UR_LAYER == 0
  // Limit travel, not the sampled UV: an edge-on view never repeats the outer texel row.
  const float crop=${zo}, bleed=(1.-crop)*.5;
  vec2 travel=clamp((p-trimUV)*crop-uTilt*${xr},-bleed,bleed);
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
`;function g0(n){return"vec3("+n.slice(1).match(/../g).map(t=>{let i=parseInt(t,16)/255;return(i<=.04045?i/12.92:((i+.055)/1.055)**2.4).toFixed(6)}).join(",")+")"}var fx=`
uniform sampler2D machiningMap;
#if BACK_LEVEL == 3
const vec3 champagneValley=${g0(fn.valley)};
const vec3 champagneFace=${g0(fn.face)};
const vec3 champagnePeak=${g0(fn.peak)};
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
  float run=(corner.x+corner.y-${Vr.start.toFixed(1)})/${Vr.span.toFixed(1)};
#if BACK_LEVEL == 2
  float flowPhase=run-uTime*${Vr.silverRate}-quadrant*${Vr.stagger};
#else
  float flowPhase=1.-run-uTime*${Vr.goldRate}-quadrant*${Vr.stagger};
#endif
  float head=studioStrip(flowPhase,.036), tail=studioStrip(flowPhase+.044,.062);
  metal+=rail*(flash*.82*head+face*.28*tail)*(.55+.45*float(BACK_DETAIL));
  return mix(original,metal,tool.a);
}
`;var ux=`
${Wa}
float perimeterGlint(vec2 centered, float t) {
  float turns = atan(centered.y,centered.x+.000001)/6.2831853;
  return pow(abs(cos(6.2831853*(turns-t*.135))),19.);
}
`,dx=`
vec3 titaniumFoilHue(float angle) {
  return mix(vec3(.68,.82,1.),vec3(.88,.76,.98),smoothstep(-.28,.28,angle));
}
`,XT=`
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
`,qT=`
uniform sampler2D baseMap, backMaskMap;
uniform float uFoilCue;
#if BACK_DETAIL == 1
varying float vInspectionStrip;
uniform float uInspectionLight;
#endif
uniform float uTime, uRarityLevel;
varying vec2 printUV, uTilt;
${Ha}
#if BACK_LEVEL == 1
${dx}
#endif
#if BACK_LEVEL == 0
${Eu}
#endif
const float TAU = 6.28318530718;
#if BACK_LEVEL == 4
${ux}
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
${Rv}
#endif
#if BACK_LEVEL == 2 || BACK_LEVEL == 3
${fx}
#endif
#if BACK_LEVEL == 4
${_v}
${Mv}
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
    color=kiraScreen(color,rail*(prism*mask*(.035+.15*exp(-glint*glint))+silver*slash*.12));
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
`;function v0(n,e){let t=new Sa(n.data,n.width,n.height,Di);return t.flipY=!0,t.minFilter=ns,t.magFilter=Qn,t.generateMipmaps=!0,t.anisotropy=e,t.needsUpdate=!0,t}function px(n,e,t,i,s,r){return new Ut({name:"CardBackHoloShader",defines:{BACK_LEVEL:t,BACK_DETAIL:Number(s)},uniforms:{baseMap:n,backMaskMap:{value:e},...r&&{machiningMap:{value:r}},uRarityLevel:{value:t},uTime:i,uIsFoil:{value:0},uFoilSweep:{value:1},uFoilCue:{value:0},uInspectionLight:{value:0}},vertexShader:XT,fragmentShader:qT,toneMapped:!1})}function mx(n,e,t,i,s){n.onBeforeCompile=r=>{r.uniforms.uBackTime=e.uTime,r.uniforms.uIsFoil=e.uIsFoil,r.uniforms.uFoilSweep=e.uFoilSweep,r.uniforms.uBackSize={value:new Ne(i,s)},r.vertexShader=`varying vec2 vBackCoord; varying vec3 vBackView; uniform vec2 uBackSize;
`+r.vertexShader,r.vertexShader=r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vBackCoord=vec2(-position.x,position.y)/uBackSize;
      vec3 e=normalize(-modelViewMatrix[3].xyz);
      vBackView=vec3(-dot(e,normalize(modelViewMatrix[0].xyz)),dot(e,normalize(modelViewMatrix[1].xyz)),-dot(e,normalize(modelViewMatrix[2].xyz)));`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
      varying vec2 vBackCoord; varying vec3 vBackView; uniform float uBackTime;
      #define KIRA_CLOCK uBackTime
      #define KIRA_UR ${+(t===4)}
      ${Ha}
      ${t===1?dx:""}
      ${t===4?ux:""}`),r.fragmentShader=r.fragmentShader.replace("#include <metalnessmap_fragment>",`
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
      float edgeTime=uBackTime*mix(${zr},1.,back);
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
      ${t===1?`
      vec3 titanium=mix(vec3(.71,.76,.83),titaniumFoilHue(vBackView.x),beam*.24);
      mirror=mix(mirror,titanium*(.70+.24*studio/(.39+studio)),back);
      rimSlash*=1.-back;`:""}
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
      #include <opaque_fragment>`)},n.customProgramCacheKey=()=>"card-kira-bevel-"+t}function Ks(n,e,t=!1){let i=new ei(n);return i.colorSpace=t?Cs:Cn,i.premultiplyAlpha=t,i.anisotropy=e.anisotropy||1,i.minFilter=ns,i.magFilter=Qn,i}function M0(n,e){let t=n.userData.cancelPrint;n.userData.cancelPrint=()=>{t?.(),e.dispose()}}function $T(n,e,t,i,s=1024){let r,o=e.sheet(t,i,s,()=>{r&&(r.needsUpdate=!0)});return M0(n,o),r=Ks(o.canvas,e),r}function bx(n,e){let t=new Map,i={value:0};return{time:i,material(s,r,o){let a=s.mystery?0:mn(s),{canvas:l}=n.sheet("back",s,a>=3?r:Math.min(r,2048)),h=t.get(a);if(h?.baseMap.value.image!==l){let u=Ks(l,n);if(a>=3&&(u.anisotropy=e),u.userData.sharedCardBack=!0,h)h.baseMap.value.dispose(),h.baseMap.value=u;else{let d=a===4?n2():a>=2?t2(a):null;h={baseMap:{value:u},mask:v0(n.backMask(a),u.anisotropy),machining:d?v0(d,u.anisotropy):null,materials:[]},a===3&&(h.mask.userData.sharedCardBack=!0,h.machining.userData.sharedCardBack=!0),t.set(a,h)}}let c=Number(o),f=h.materials[c];return f||(f=px(h.baseMap,h.mask,a,i,c,h.machining),f.userData.sharedCardBack=!0,h.materials[c]=f),f},dispose(){for(let{baseMap:s,mask:r,machining:o,materials:a}of t.values()){for(let l of a)l?.dispose();s.value.dispose(),r.dispose(),o?.dispose()}t.clear()}}}var x0,y0,vx,xx;function KT(n,e,t,i,s,r,o){let a={uTime:{value:0},uRarityLevel:{value:i},flash:{value:0},uSkillSweep:{value:0},uSkillWeight:{value:1},seed:{value:ls(t.id)%113},uIsFoil:{value:+(!t.mystery&&!!t.isFoil)},uFoilSweep:{value:r},uStatPulse:{value:0},uFusionFlash:{value:0},uAscendProgress:{value:0},uMaxArrival:{value:+!!t.isMaxBreakNow},uRevealInk:{value:+!!t.revealInk},uNameSpan:{value:new Ne(0,1)},uKiraArrival:{value:0},uNewPulse:{value:0},kiraPrint:{value:null}};if(a.uIsFoil.value||t.revealInk){let l=j2(t,i,s,r);a.uNameSpan.value.fromArray(l.nameSpan);let h=Ks(l.canvas,e,!0);a.kiraPrint.value=h,n.userData.paintFoil=(c,f)=>{l.paint(c,f)&&(h.needsUpdate=!0)}}if(i<2)if(t.mystery)a.face=e.cardBacks.material(t,s,!1).uniforms.baseMap;else{let l=o??e.sheet("webgl-front",t,s,()=>{a.face.value.needsUpdate=!0,a.spotPlate&&(a.spotPlate.value.needsUpdate=!0)});M0(n,l),a.face={value:Ks(l.canvas,e)},l.spotPlate&&(a.spotPlate={value:Ks(l.spotPlate,e,!0)})}else{let l=[],h=new ft,c=o??e.sheet("layers",t,s,()=>{for(let u of l)u.needsUpdate=!0;if(h.set(c.layers.accentColor),i===4&&c.layers.featureCenter){let{x:u,y:d,rx:p,ry:v}=c.layers.featureCenter;a.uFeatureCenter.value.set(u,1-d,p,v)}i>=3&&(a.uSeparateSubject.value=Number(c.layers.hasSubject))});M0(n,c);let f=(u,d,p)=>{let v=Ks(d,e,p);l.push(v),a[u]={value:v}};if(h.set(c.layers.accentColor),a.accent={value:h},f("hud",c.layers.hud,!0),f("subject",c.layers.subject,!0),i>=3&&(f("scenePrint",c.layers.scene),a.uSeparateSubject={value:Number(c.layers.hasSubject)}),i===3){f("ssrRegistration",c.layers.ssrGuide,!0);let u=d=>d.map(p=>{let v=Ks(p,e,!0);return v.wrapS=v.wrapT=Lr,v});x0??=u(gm()),y0??=u(vm()),a.ssrFirstStars={value:x0[0].clone()},a.ssrSecondStars={value:x0[1].clone()},a.ssrGildedFirst={value:y0[0].clone()},a.ssrGildedSecond={value:y0[1].clone()}}if(i===4){a.uUrCharge={value:0};let u=c.layers.featureCenter||{x:.5,y:.3,rx:.082,ry:.057};a.uFeatureCenter={value:new an(u.x,1-u.y,u.rx,u.ry)},f("subjectFoil",c.layers.subjectFoil,!0),a.numberPrint={value:Ks(c.layers.numberPlate,e,!0)},a.uNumberUv={value:new an().fromArray(V2)},vx??=Ks(Gu(),e,!0),a.bezelPrint={value:vx.clone()},xx??=Ks(Km(),e,!0),a.bezelEtching={value:xx.clone()}}}return new Ut({name:["Printed Card","Printed Card","Printed Card","Champagne Violet Relief","Holographic Diffraction Foil"][i],defines:{CARD_RANK:i},uniforms:a,vertexShader:ax,fragmentShader:i<2?cx:hx})}function Xo(n,e={},{printWidth:t=n.detailWidth,backFacing:i=!1,fullBack:s=!0,sweep:r=1,foilCue:o=!1,frontSheet:a,newBadge:l=e.newBadge}={}){let h=new Bt,c=Fc,f=Uc,u=.065,d=e.mystery?0:mn(e),p=d===0?{color:2434860,metalness:0,roughness:.93}:d===1?{color:7964310,metalness:.76,roughness:.46}:{color:14278375,metalness:.83,roughness:.37},v=new Ws({...p,clearcoat:d===0?0:.33,clearcoatRoughness:.32,iridescence:d===3?.56:0,iridescenceIOR:1.42,iridescenceThicknessRange:[150,465]}),{face:m,rim:g}=sx(c,f,u);en(h,g,v).castShadow=!0;let _=KT(h,n,e,d,t,r,a),{uIsFoil:x,uFoilSweep:y}=_.uniforms;if((d>=2||x.value)&&mx(v,_.uniforms,d,c,f),d===4){let w=[-.045,0,.028,.042],A=["Scene","Bezel","Character Glints","Foreground and HUD"];w.forEach((S,M)=>{let R=M===0?_:new Ut({vertexShader:_.vertexShader,fragmentShader:_.fragmentShader,uniforms:_.uniforms,transparent:!0,depthWrite:!1});R.name="UR "+A[M],R.defines={CARD_RANK:4,UR_LAYER:M,UR_DEPTH:S.toFixed(3)},en(h,m,R,0,0,S).castShadow=M===1})}else en(h,m,_).castShadow=!0;if(l){let w=new ei(u0());w.colorSpace=Cn,w.minFilter=w.magFilter=Qn,w.generateMipmaps=!1,w.repeat.x=1/21;let A=c*.32,S=A/p0,M=en(h,new jt(A,S),new nn({map:w,alphaTest:.5}),c*(.11-.5),f*(.5- -.005),d===4?.065:.023);M.onBeforeRender=()=>{w.offset.x=f0(n.cardBacks.time.value)/21}}let T=en(h,m,v);T.quaternion.set(0,1,0,0),T.castShadow=!0;function b(){T.material=n.cardBacks.material(e,t,s),T.onBeforeRender=()=>{let w=T.material;w.uniforms.uIsFoil.value=x.value,w.uniforms.uFoilSweep.value=y.value,w.uniforms.uFoilCue.value=Number(o),w.uniforms.uInspectionLight.value=h.userData.inspectionLight??0,w.uniformsNeedUpdate=!0}}return!s&&!i&&!e.mystery?h.userData.mountBack=b:b(),h.userData.surface=_.uniforms,h.userData.card=e,h}function w0(n,e){let t=n?.userData.surface.uFoilSweep;!t||t.value===e||(t.value=e,n.userData.paintFoil?.(e))}var yx=new O,ZT=new O;function Sx(n,e,t){t.getWorldPosition(yx),n.traverseVisible(i=>{let s=i.userData;if(s.surface){let r=s.surface,o=r.uRarityLevel.value===0&&r.uIsFoil.value<.5&&r.uFoilSweep.value>=1&&!(r.uKiraArrival.value>0&&r.uKiraArrival.value<1);r.uTime.value=o?0:e}s.mountBack&&i.worldToLocal(ZT.copy(yx)).z<0&&(s.mountBack(),delete s.mountBack)})}function _0(n,e){return 1-Math.abs(n*e%1*2-1)}function Zs(n,e,t){let i=n*2-1,s=e*2-1,r=Math.max(0,1-Math.abs(e-gi)/.014),o=i*(Ri*.5-.021*(1-s*s)-r*.048),a=Math.min(e,1-e),l=e===1?_0(n,43)*.045:e===0?-_0(n,43)*.032:0,h=Math.max(0,1-Math.abs(e-gi)/.012)*(_0(n,28)*.023+Math.sin(n*14)*.01),c=s*Ja*.5+l+h,f=Math.pow(Math.max(0,Math.sin(Math.PI*n)*Math.sin(Math.PI*e)),.57),u=1-Math.min(1,Math.exp(-a*27)),d=Math.exp(-Math.pow((Math.abs(i)-.76-.092*Math.sin(9*e+t))*14,2))*.044,p=Math.exp(-Math.pow((Math.abs(i)-.48-.38*Math.cos(5*e))*19,2))*.028,v=Math.sin(e*58+Math.cos(i*19))*Math.pow(Math.abs(i),2.7)*.018,m=Math.max(0,1-a/.084),g=.008*Math.cos(n*Math.PI*108),_=.025+m*g+(1-m)*(f*.201-(d+p-v)*u);return[o,c,t*Math.max(.012,_)]}var wx=[Zs(0,gi,1),Zs(1,gi,1),Zs(.5,1,1),Zs(.5,0,1)];function _x(n,e,t){let s=Math.max(10,Math.round((e-n)*94)),r=[],o=[],a=[];for(let h=0;h<=s;h++)for(let c=0;c<=129;c++){let f=c/129,u=n+(e-n)*h/s;r.push(...Zs(f,u,t)),o.push(t>0?f:1-f,u)}for(let h=0;h<s;h++)for(let c=0;c<129;c++){let f=h*130+c,u=f+1,d=f+129+1,p=d+1;t>0?a.push(f,u,d,u,p,d):a.push(f,d,u,u,d,p)}let l=new Zt;return l.setAttribute("position",new Rt(r,3)),l.setAttribute("uv",new Rt(o,2)),l.setIndex(a),l.computeVertexNormals(),l}function jT(n,e){let t=[],i=[],s=[];function r(l){let h=t.length/3;for(let[c,f]of l)t.push(...Zs(c,f,1),...Zs(c,f,-1)),n===gi&&s.push(c,c);for(let c=0;c+1<l.length;c++){let f=h+c*2;i.push(f,f+1,f+2,f+1,f+3,f+2)}}for(let l of[0,1])r(Array.from({length:65},(h,c)=>[l,n+(e-n)*c/64]));for(let l of[n,e])l!==gi&&r(Array.from({length:130},(h,c)=>[c/129,l]));let o=e===gi?-1:1;for(let l of[1,-1]){let h=t.length/3;for(let c=0;c<=129;c++){let[f,u,d]=Zs(c/129,gi,l);if(t.push(f,u,d,f,u+o*.045,d*.83),n===gi&&s.push(c/129,c/129),c<129){let p=h+c*2;i.push(p,p+1,p+2,p+1,p+3,p+2)}}}let a=new Zt;return a.setAttribute("position",new Rt(t,3)),a.setIndex(i),a.computeVertexNormals(),s.length&&(a.userData.sealColumns=s),a}function Tx(n){let e=(gi-.5)*Ja,t=new Map,i=n.children.map(({geometry:a})=>{let l=a.getAttribute("position"),h=a.getAttribute("uv"),c=l.array.slice(),f=a.userData.sealColumns??Float32Array.from({length:l.count},(u,d)=>h?l.getZ(d)>0?h.getX(d):1-h.getX(d):l.getX(d)/Ri+.5);for(let u of f)t.set(u,null);return l.setUsage(fr),{geometry:a,position:l,base:c,columns:f}}),s=0,r=0,o=0;return a=>{if(!(a.progress===s&&a.direction===r&&a.strength===o)){s=a.progress,r=a.direction,o=a.strength;for(let l of t.keys())t.set(l,Zu(l,a));for(let{geometry:l,position:h,base:c,columns:f}of i){for(let u=0;u<h.count;u++){let{offset:d,rise:p,depth:v,sin:m,cos:g}=t.get(f[u]),_=u*3,x=c[_+1]-e;h.setXYZ(u,c[_]+d*Ri+x*m,e+p*Ri+x*g,c[_+2]+v*Ri)}h.needsUpdate=!0,l.getAttribute("normal")&&l.computeVertexNormals()}}}}var Mx;function nd(n,e){let t=new Bt,i=new Bt,s=new Bt;t.add(i,s);let r=$T(t,n,"pack",{seriesId:e}),o=new Ws({map:r,color:16777215,metalness:.47,roughness:.31,clearcoat:.79,clearcoatRoughness:.22,iridescence:.28,iridescenceIOR:1.48,iridescenceThicknessRange:[170,455]}),a=new Ws({map:r,color:16777215,metalness:.27,roughness:.34,clearcoat:.46,emissive:2760192,emissiveIntensity:.42}),l=new Ws({color:12897495,metalness:.89,roughness:.31,clearcoat:.3,side:Pn}),h=new bi({color:2567217,metalness:.74,roughness:.3});Mx??=[[0,gi],[gi,1]].map(([c,f])=>({front:_x(c,f,1),back:_x(c,f,-1),edge:jT(c,f)}));for(let[c,[f,u]]of[[i,o],[s,a]].entries()){let{front:d,back:p,edge:v}=Mx[c],m=en(f,d.clone(),u);m.castShadow=!0,en(f,p.clone(),l),en(f,v.clone(),l)}c0(i,1.93,.026,.16,.011,h,0,1.18,0,.003);for(let c of[.033,.963]){let f=[];for(let d=0;d<54;d++){let p=(d+.5)/54,v=Zs(p,c-.026,1),m=Zs(p,c+.025,1);v[2]+=.002,m[2]+=.002,f.push([v,m])}let u=Yr(c>.5?s:i,f,c>.5?13933312:6910850,.44);c>.5&&(u.geometry.userData.sealColumns=f.flatMap((d,p)=>Array(2).fill((p+.5)/f.length)))}return c0(i,.145,2.55,.018,.015,h,.17,-.09,-.206,.006),{pack:t,lower:i,strip:s}}var yr=1.9,$n=.84,fs=.055,Bn=352,Ji=Math.round(Bn*($n+fs)/yr),Ds=512,hs=3,Ax=[{colors:[[194,208,232]],reach:.06,power:.68,dust:3,rim:"#dee9ff"},{colors:[[89,166,253]],reach:.105,power:.92,dust:8,rim:"#8bc7ff"},{colors:[[156,99,250],[207,145,255]],reach:.16,power:1.13,dust:16,rim:"#bf8aff"},{colors:[[255,168,51],[255,209,103]],reach:.235,power:1.42,dust:28,rim:"#ffba50",burst:{hold:.26,duration:.42,colors:[[255,158,24],[255,221,132],[255,178,44]],angles:[-.22,.03,.24]}},{colors:[[99,221,244],[178,126,254],[251,144,187],[255,194,104]],reach:.3,power:1.65,dust:41,rim:"#ffe1c0",burst:{hold:.62,duration:.8,spread:2.7,colors:[[0,199,255],[255,240,211],[224,21,247]],angles:[-1.27,.02,1.18]}}],Kr=n=>Ax[n]??Ax[0],Fn=n=>Math.min(1,Math.max(0,n)),nl=n=>(1-Fn(n/.28))**2;function id(n,e){if(e||n?.rank!==4||!n.burstAge)return null;let t=(n.burstAge-.065)/.53;return t<=0||t>=1?null:{offset:.04+.47*t,drop:.035+.44*t,power:Fn(t*11)*(1-t)*nl(n.exit)}}function JT(n){let e=new Float32Array(Bn*Ji);for(let t=0;t<Ji;t++){let i=$n-(t+.5)/Ji*($n+fs);for(let s=0;s<Bn;s++){let r=((s+.5)/Bn-.5)*n,o=Math.abs(r),a=Fn((n/2-o)/.22)*Math.exp(-o*1.1),l=i-.051-r*.038,h=Math.exp(-Math.abs(l)/(.009+o*.006)),c=Math.exp(-Math.abs(l)/.046-o*1.4),f=.052+o*(.09+.18*o)+.018*Math.sin(r*8),u=(i-f)/(.015+o*.058),d=Math.exp(-u*u)*(.32+.68*Math.cos(4.2*u+4*r)**4);e[t*Bn+s]=a*(3.6*h+.48*c+1.8*d)*Fn((i+fs)/.034)}}return e}function Ex(n,e,t,i){let s=n-e*(i?.39:.32)-(i?Math.abs(t-1)*.13:0);return s>0?Fn(s/.085)*Math.exp(-s*(i&&t===1?8:4.8))*Fn((1-n)*8):0}function sd(n,e){let t=!e&&Kr(n.rank).burst;return!t||!n.burstAge||n.burstAge>=t.duration?0:Ex(n.burstAge/t.duration,0,1,n.rank===4)}function QT(n){let e=n.burst?.spread??yr,t=cs(7193),i=Array.from({length:27},()=>({x:t(),radius:.003+t()**2*.051,transmission:.16+t()**2*1.2})),s=new Float32Array(Ds);for(let u=0;u<Ds;u++){let d=u/(Ds-1),p=.09;for(let v of i)p+=v.transmission*Math.exp(-(((d-v.x)/v.radius)**2));s[u]=p}let r=Bn*Ji,o=new Uint16Array(r*hs),a=new Float32Array(r*hs),l=n.burst?new Float32Array(r*hs):null,h=new Float32Array(Ji),c=Float32Array.from({length:Ds},(u,d)=>{let p=d/(Ds-1);return Fn((p-.016)/.045)*Fn((.48-p)/.18)*(.5+.5*Math.cos(113*p+Math.sin(21*p)))**4});for(let u=0;u<Ji;u++){let d=$n-(u+.5)/Ji*($n+fs);h[u]=Math.exp(-Math.abs(d)/.019);for(let p=0;p<hs;p++){let v=Math.max(0,d),m=1+v*(.58+.42*p),g=v*(p-.85)*.19,_=Math.exp(-v/(n.reach*(.76+p*.2)))*Math.exp(Math.min(0,d)/.009)*Fn(($n-d)/.14);for(let x=0;x<Bn;x++){let y=((x+.5)/Bn-.5)*e;if(l){let S=n.burst.angles[p],M=(p-1)*.155,R=.088+v*(p===1?.13:.23),k=(y-M-S*v)/R,I=Math.cos(k*10+p)*.5+.5,F=Fn((e/2-Math.abs(y))/.13);l[(u*Bn+x)*hs+p]=Math.exp(-k*k-v*2.6)*(.6+I**3)*F*Fn(($n-d)/.16)*Math.exp(Math.min(0,d)/.009)}let T=.5+(y-g)/m;if(T<=0||T>=1)continue;let b=Math.round(T*(Ds-1)),w=(u*Bn+x)*hs+p;o[w]=b;let A=Fn(Math.min(T,1-T)/.018);a[w]=_*A*(.19+s[b]*(.62-p*.12))}}}let f=n.burst?.spread?JT(e):null;return{origins:o,energy:a,core:h,plumes:l,flare:f,filaments:c}}function e5(){let n=cs(1231),e=Float32Array.from({length:256},()=>n()),t=new Float32Array(16384);function i(s,r,o){let a=Math.floor(s),l=Math.floor(r),h=s-a,c=r-l,f=h*h*(3-2*h),u=c*c*(3-2*c),d=(p,v)=>e[(p&o)+(v&15)*16];return(d(a,l)*(1-f)+d(a+1,l)*f)*(1-u)+(d(a,l+1)*(1-f)+d(a+1,l+1)*f)*u}for(let s=0;s<128;s++)for(let r=0;r<128;r++)t[s*128+r]=.45+i(r/16,s/8,7)*.62+i(r/4,s/4,15)*.21;return t}function rd(){let n=Wn(Bn,Ji),e=n.getContext("2d"),t=e.createImageData(Bn,Ji),i=new Float32Array(Ds),s=e5(),r=cs(923),o=Array.from({length:41},()=>({u:r(),phase:r(),speed:.3+r()*.48,size:.45+r()**2*1.1,drift:(r()-.5)*.12,rise:.12+r()*.88})),a=new Float32Array(hs),l=new Float32Array(hs),h=new Float32Array(Bn),c,f,u,d,p,v,m,g;function _(x,y,T){let b=Kr(x.rank),{progress:w,direction:A,strength:S,exit:M}=x,R=!T&&b.burst&&x.burstAge>0&&x.burstAge<b.burst.duration?x.burstAge/b.burst.duration:0,k=b.burst?.spread??yr,I=T?-1:Math.floor(y*30);if(b===c&&I===u&&w===d&&M===v&&S===p&&A===m&&R===g)return!1;b!==c&&(f=QT(b)),c=b,u=I,d=w,v=M,p=S,m=A,g=R;for(let fe=0;fe<Ds;fe++){let Le=fe/(Ds-1),Re=w-(A>0?Le:1-Le),de=b.burst&&!T?1+.34*Math.sin(y*5.1-A*Le*16)+.18*Math.sin(y*3.8+Le*31):1;i[fe]=Fn(Re/.045)*S*de}let{origins:F,energy:V,core:H,plumes:ae,flare:z,filaments:ie}=f,{colors:ue}=b,Te=t.data,Ke=Math.max(0,I)/30,Be=Math.floor(Ke*4),te=Math.floor(Ke*12),N=b.power,ye=T?0:1-Fn((x.burstAge??0)/.16);if(z&&R)for(let fe=0;fe<Bn;fe++){let Le=Math.abs((fe+.5)/Bn-.5)*2,Re=R-.09-Le*.34;h[fe]=Re>0?28*Fn(Re/.055)*Math.exp(-5.2*Re)*Fn((1-R)*7):0}for(let fe=0,Le=0;fe<Ji;fe++){let Re=H[fe],de=T?N*Re:N,Ce=(fe+te&127)*128,ce=Math.max(0,$n-(fe+.5)/Ji*($n+fs)),Ae=ye*Fn((ce-.015)/.09);for(let P=0;P<hs;P++){let Z=.5+.5*Math.cos(Ke*4.1-ce*12.5+P*.85);l[P]=.58*Ae*Z*Z}if(R)for(let P=0;P<hs;P++)a[P]=24*Ex(R,ce,P,x.rank===4);for(let P=0;P<Bn;P++,Le++){let Z=Le*hs,J=0,re=0;for(let qe=0;qe<hs;qe++){let et=F[Z+qe],ze=V[Z+qe]*i[et]*(1+ie[et]*l[qe]);J+=ze,re+=et*ze}let q=Le*4,$e=R?a[0]*ae[Z]:0,Se=R?a[1]*ae[Z+1]:0,L=R?a[2]*ae[Z+2]:0,E=z&&R?z[Le]*h[P]:0,G=$e+Se+L+E;if(J+G<.002||de<.002){Te[q+3]=0;continue}let ge=re/Math.max(1e-6,J)/(Ds-1)*(ue.length-1),_e=Math.min(ue.length-1,Math.floor(ge)),pe=ue[_e],Ze=ue[Math.min(ue.length-1,_e+1)],Ve=ge-_e,Qe=s[Ce+(P+Be&127)],pt=J*de*(Qe+Re*.48),ke=pt+G,ot=Fn((pt*.4+Re*.74)*Math.min(1,J)+Re*G*.19);for(let qe=0;qe<3;qe++){let et=pe[qe]+(Ze[qe]-pe[qe])*Ve;if(G){let ze=b.burst.colors,St=P<Bn/2?ze[0]:ze[2],Et=Math.min(.95,E*.022),Lt=St[qe]+(255-St[qe])*Et;et=(et*pt+ze[0][qe]*$e+ze[1][qe]*Se+ze[2][qe]*L+Lt*E)/ke}Te[q+qe]=et+(255-et)*ot}Te[q+3]=255*(ke/(1+ke))}}if(e.putImageData(t,0,0),!T){e.fillStyle=b.rim,e.shadowColor=b.rim,e.shadowBlur=2;for(let fe=0;fe<b.dust;fe++){let Le=o[fe],Re=(Le.phase+Ke*Le.speed)%1,de=i[Math.round(Le.u*(Ds-1))];if(!de)continue;let Ce=(.5+(Le.u-.5+Le.drift*Re)/k)*Bn,ce=Re*Le.rise*b.reach*(1.4+M),Ae=($n-ce)/($n+fs)*Ji;e.globalAlpha=Fn(de*Math.sin(Math.PI*Re)**2*.85),e.beginPath(),e.arc(Ce,Ae,Le.size,0,2*Math.PI),e.fill()}if(R){let fe=x.rank===4,Le=Bn/k,Re=Ji/($n+fs);e.lineCap="round";for(let de=0;de<b.dust;de++){let Ce=o[de],ce=R-.2*Ce.phase;if(ce<=0)continue;let Ae=Ce.u-.5,P=Ae*(fe?3.6:.56)+Ce.drift,Z=.28+Ce.rise*(fe?.86:.72),J=Bn/2+(Ae*.83+P*ce)*Le,re=($n-ce*Z+.16*ce*ce)*Re;if(e.strokeStyle=fe?Ae<0?"#64f6ff":"#ff8eff":"#ffcb63",e.globalAlpha=Fn(ce*24)*(1-R)*Fn(re/8)*Fn(Math.min(J,Bn-J)/8),e.lineWidth=Ce.size,e.beginPath(),e.moveTo(J-P*Le*.025,re+Z*Re*.025),e.lineTo(J,re),e.stroke(),fe&&de%3===0){let q=Math.sin(ce*16+Ce.phase*5)**6;e.save(),e.translate(J,re),e.rotate(Ce.phase*4+ce*(5+Ce.speed*9)),e.fillStyle=q>.5?"#fff6ce":e.strokeStyle,e.shadowColor=e.fillStyle,e.shadowBlur=2+q*4,e.beginPath(),e.ellipse(0,0,1+Ce.size*1.8,.3+q,0,0,2*Math.PI),e.fill(),e.restore()}}}e.globalAlpha=1,e.shadowBlur=0}return!0}return{canvas:n,paint:_}}var t5={saber:"melee",shielder:"melee",ranger:"ranged",caster:"magic",ex:"phase"};function T0(n){return n.type==="reflect"?"reflect":n.cue?n.cue:["heal","relay","skip"].includes(n.type)?n.type:["burn","mine","poison"].includes(n.type)||n.type==="skill"&&n.text?.includes("\u5EF6\u65F6\u96F7\u5F15\u7206")?"dot":n.type==="overheat"||!(n.damage||n.absorbed||n.type==="dodge")?"status":n.actor===n.target?"dot":n.type==="burst"?"magic":t5[n.actorClass]||"melee"}var Rx="#eef4ff",Qr="#ffb830",_r="#4be8c8",Bi="#49d2ff",us="#ffd24c",ti="#fff6d6",jr="#bcefff",od="#eaf8ff",Zr=Math.PI*2,Sn=(n,e,t=1)=>[n*Math.cos(e),n*Math.sin(e)*t],un=(n,e=32,t=0,i=1)=>Array.from({length:e+1},(s,r)=>Sn(n,t+r/e*Zr,i)),ks=(n,e,t=4,i=.31)=>Array.from({length:2*t+1},(s,r)=>Sn(r%2?n*i:n,e+r*Math.PI/t)),ut=(n,e,t,i,s,r=!1)=>n(e,t,i,s,r,!0),ai="#e62e8a",Jr="#150628";function ad(n,e,t,i,s,r=""){let o=i.role==="secondary",a=r==="ex",l=!o&&(t==="SSR"||t==="UR"||t==="burst"),h=a?Ct:i.castStyle==="support"?qt:i.castStyle==="trick"?mi:s,c=a?ai:mi,{progress:f,lift:u,weight:d,gesture:p}=e,v=u*d,m=1+(o?.18:.46)*(1-f),g=Math.max(0,(f-.84)/.16)**2;for(let x=0;x<(l||a?2:1);x++){let y=x?-p*.23:l||a?.16*(1-f):0,T=m+.13*x,b=([w,A])=>[w*Math.cos(y)-A*Math.sin(y),w*Math.sin(y)+A*Math.cos(y)];for(let w of[-1,1])for(let A of[-1,1]){let S=w*.83*T,M=A*1.15*T,R=[[S-w*.3,M],[S,M],[S,M-A*.28]].map(b);n(R,x?c:h,.065,v*.46),ut(n,R,a&&x?"#f0c6ff":$t,.018,v*(.48+.39*g))}}let _=.13+.14*(1-f);if(ut(n,[[-_,0],[_,0]],$t,.013,v*(.19+.57*g)),ut(n,[[0,-_],[0,_]],$t,.013,v*(.19+.57*g)),a){let x=.92+.26*(1-f),y=f*1.15,T=un(x,4,y).map(([b,w])=>[b*.86+w*.14,w*1.12]);n(T,Jr,.085,v*.58),ut(n,T,Ct,.024,v*(.62+.35*g)),ut(n,un(x*.84,4,-y*.8).map(([b,w])=>[b*.86-w*.12,w*1.08]),ai,.018,v*(.54+.38*g)),ut(n,un(.92+.18*(1-f),36,-f*2.4,.92),Ct,.016,v*(.42+.45*g));for(let b=0;b<4;b++){let w=b*Zr/4+y*.5,A=x*1.14,S=x*.82;ut(n,[Sn(A,w),Sn(S,w)],b%2?ai:"#e3b8ff",.022,v*(.45+.5*g))}}if(l&&!a&&ut(n,un(.83+.24*(1-f),36,-f*3,.86),h,.018,v*(.27+.5*g)),l||a||i.castStyle==="support"){let x=a?l?12:8:l?10:5;for(let y=0;y<x;y++){let T=(f*(a?2.4:2.1)+y*.38197)%1,b=Math.cos(y*2.4+f)*(.64+T*.38),w=-1.07+T*2.24,A=a?un(.052+.026*g,4,T*5).map(([S,M])=>[b+S,w+M]):ks(.043+.032*g,T*7).map(([S,M])=>[b+S,w+M]);ut(n,A,a?y%2?ai:"#d29dff":y%2?qt:h,.015,v*Math.sin(T*Math.PI))}}}function ld(n,e,t,i){if(e==="magic"){let s=a=>a.map(([l,h])=>[l*.47,h+l*.15]),r=t*.72,o=Math.max(0,1-Math.abs(1-t)*5);n(s(un(.71,40)),"#10476b",0,i*.26,!0),ut(n,s(un(.73,40)),Bi,.025,i),ut(n,s(un(.53,36)),us,.016,i*.8),ut(n,s(ks(.5,r,8,.71)),ti,.016,i*.82);for(let a=0;a<24;a++){let l=a*Zr/24+r;ut(n,s([Sn(.62,l),Sn(a%3?.66:.7,l)]),a%3?Bi:ti,.014,i)}ut(n,s(ks(.24,-r)),ti,.018,i,!0),ut(n,s(un(.78+.07*o,40)),ti,.022,i*o)}else if(e==="phase"){let s=(l,h)=>l.map(([c,f])=>[c*h+f*.26,f*.5]),r=Math.min(1,.35+t*.75),o=Math.max(0,1-Math.abs(1-t)*4),a=s(un(.84*r,4,t*.42),1.24);n(a,Jr,0,i*.94,!0),n(s(un(.94*r,4,t*.42),1.28),"#260a47",.082,i*.65),ut(n,a,Ct,.054,i),ut(n,s(un(.67*r,4,-t*.36),1.08),ai,.034,i),ut(n,s(un(.44*r,4,t*.65),.92),"#f2d8ff",.018,i*(.75+.25*o)),ut(n,s(ks(.62*r,t*.9,4,.28),1.15),Ct,.022,i*.86),ut(n,[[-.44*r,.14],[-.15,-.07],[.08,.06],[.42*r,-.15]],"#f0b8ff",.022,i*.88);for(let l of[-1,0,1]){let h=l*.26*r;ut(n,[[h,-.12],[h*.55,-.42-.16*o],[0,-.58-.18*o]],l===0?"#ffe0ff":ai,l===0?.024:.016,i*.84)}o>.01&&ut(n,s(un(.92+.14*o,4,t*.42),1.28),"#ffe6ff",.026,i*o)}else{let s=[[-.52,.6],[.38,.6],[.62,.34],[.49,-.32],[0,-.71],[-.49,-.32],[-.62,.34],[-.52,.6]];n(s,Ct,0,i*.26,!0),ut(n,s,Qr,.042,i*.74),ut(n,s.map(([r,o])=>[r*.88,o*.88]),$t,.022,i),ut(n,[[-.25,0],[0,.23],[.25,0],[0,-.23],[-.25,0]],$t,.023,i)}}function cd(n,e,t,i,s=1.2){if(e==="ranged"){let r=(o,a)=>{let l=h=>h.map(([c,f])=>[c-o,f]);n(l([[-.79,0],[.1,0]]),"#176b62",.074,.72*a),ut(n,l([[-.76,0],[.07,0]]),_r,.037,a),ut(n,l([[-.14,0],[-.01,.071],[.135,0],[-.01,-.071]]),ti,0,a,!0);for(let h of[-1,1])ut(n,l([[-.82,h*.08],[-.63,h*.064],[-.52,0]]),_r,.02,.82*a)};i&&t>.26&&r(.32,.32),r(0,1);return}if(e==="reflect"){for(let r of[0,.23,.46])ut(n,un(.21,4).map(([o,a])=>[o-r,a*1.47]),Qr,.04,1-r),ut(n,un(.16,4).map(([o,a])=>[o-r,a*1.47]),$t,.02,1-r);return}if(e==="phase"){let r=Math.max(.75,t*s);n([[-r,0],[.22,0]],Jr,.22,.88),ut(n,[[-r,0],[.26,0]],Ct,.105,.86),ut(n,[[-r*.92,0],[.3,0]],"#f6d8ff",.034,.98);let o=[[-.82,.03],[-.38,.22],[-.06,.24],[.36,0],[-.06,-.24],[-.38,-.22],[-.82,.03]];n(o,Jr,0,.96,!0),ut(n,o,Ct,.046,.95),ut(n,[[-.56,0],[-.2,.11],[.22,0],[-.2,-.11],[-.56,0]],ai,.03,.94);for(let a of[.26,.64]){let l=-r*a;ut(n,un(.26*(1-a*.3),4,a*2+t*4).map(([h,c])=>[l+h*.35,c*1.45]),a<.5?ai:Ct,.026,.84)}for(let a of[-1,1]){let l=Array.from({length:10},(h,c)=>[-c*r/9,a*(.24-c*.014)+.046*Math.sin(c*4.7+t*24)]);ut(n,l,a<0?ai:Ct,.028,.86);for(let h=1;h<5;h++){let c=-h*r*.22,f=a*(.26+.06*Math.sin(h*4+t*10));ut(n,[[c,f],[c-.09,f-.04]],"#dcb0ff",.016,1-h*.16)}}return}n([[-.88,0],[-.3,.15],[.16,.095],[.29,0],[.16,-.095],[-.3,-.15]],"#176e9d",0,.78,!0),ut(n,[[-.76,0],[-.28,.081],[.24,0],[-.28,-.081]],Bi,0,.82,!0),ut(n,[[-.5,0],[.015,.043],[.28,0],[.015,-.043]],ti,0,.99,!0),ut(n,ks(.19,t*5),us,.018,.86);for(let r of[-1,1]){ut(n,[[-.24,r*.14],[-.7,r*.14],[-.94,r*.23]],Bi,.018,.77),ut(n,[[-.36,r*.21],[-.59,r*.21]],us,.013,.63);for(let o=0;o<3;o++){let a=-.43-o*.25,l=r*(.19+o*.045);ut(n,ks(.043-o*.007,0).map(([h,c])=>[a+h,l+c]),ti,.011,.79-o*.17)}}}var n5=Array.from({length:11},(n,e)=>{let t=(e+.19*Math.sin(e*712))*Zr/11,[i,s]=Sn(1,t),r=.96/Math.max(Math.abs(i)/.775,Math.abs(s)/1.085),o=Sn(r,t),a=Sn(r*.43,t+Math.sin(e*9)*.25),l=Sn(r*.71,t-.09);return[[[0,0],a,l,o],[a,Sn(r*.72,t+.23),Sn(r*.89,t+.31)],[l,Sn(r*.88,t-.25)]]}).flat(),Nc=[[[-.91,-.43],[1,-.27],[-.27,.84]],[[-.85,-.58],[.53,-.43],[.91,.69],[-.49,.36]],[[-.73,-.35],[.89,-.76],[.26,.88]]],Cx=["#ffffff","#e4f6ff","#b8e8ff"];function hd(n,e){if(n.isFoil||n.rarity==="SSR"||n.rarity==="UR"){if(e%13===0)return"#fff1cc";if(e%11===0)return"#b8eff8"}return Cx[e%Cx.length]}var Bc=n=>Math.abs(Math.cos(n))**6;function Oc(n,e,t){let i=Math.max(0,1-t/.31),s=Math.min(1,.43+e*15);for(let r of n5){let o=r.map(([a,l])=>[a*s,l*s]);n(o,"#28344a",.024,i*.58),ut(n,o,jr,.02,i*.67),ut(n,o,"#ffffff",.011,i*.89)}for(let r=0;r<5;r++){let o=r*2.4;ut(n,[Sn(.028,o),Sn(.16*s,o+.12),Sn(.09*s,o+.52)],r%2?jr:"#ffffff",0,i*.63,!0)}}var il=[[-.6,1.09],[.6,1.09],[.79,.89],[.79,-.89],[.6,-1.09],[-.6,-1.09],[-.79,-.89],[-.79,.89],[-.6,1.09]],zc=[-1,1].flatMap(n=>[-1,1].map(e=>[[.4*n,1.04*e],[.58*n,1.04*e],[.74*n,.87*e],[.74*n,.72*e]])),Vc=(n,e)=>e?.78:.78+.1*Math.sin(n*1.9);function fd(n,e){let t=Math.min(1,e*3.8),i=(1-t)**2;ut(n,il.map(([s,r])=>[s*(1+t*.43),r*(1+t*.3)]),jr,.026,i*.78);for(let s of zc)ut(n,s,"#ffffff",.027,i)}function ud(n,e,t){for(let s=0;s<3;s++){let r=(s-1)*.22,o=e*1.45+s*2.1,a=Array.from({length:9},(l,h)=>{let c=h/8;return[(c-.5)*1.62,-.92+.14*Math.sin(c*5+o)+r*.32]});n(a,Jr,.135,t*.64),ut(n,a,s===1?ai:"#9e62ff",.022,t*.68)}let i=e*.85;ut(n,un(.74,24,i,.26).map(([s,r])=>[s,r-.88]),Ct,.018,t*.74),ut(n,un(.54,4,-i*1.2,.3).map(([s,r])=>[s,r-.88]),ai,.016,t*.68);for(let s=0;s<6;s++){let r=s%2?-1:1,o=(e*.48+s*.167)%1,a=Math.sin(o*Math.PI)*t,l=Array.from({length:9},(f,u)=>{let d=u/8;return[r*(.68+.11*Math.sin(d*4.5+o*4.2+s)+.05*d),-.96+o*1.65+(d-.4)*.54]});n(l,Jr,.084,a*.72),ut(n,l,s%3===0?ai:"#a66bff",.019,a*.84);let[h,c]=l[6];ut(n,un(.055,4,o*4+s).map(([f,u])=>[h+f,c+u]),s%2?"#e9b8ff":ai,.016,a*.88)}}function dd(n,e,t,i,s,r){let o=[Bi,us,Ct][r%3],a=i*(r%2?-1.4:1.4),l=.52+.13*i;ut(n,un(l,24,a,.79),o,.021,s),ut(n,ks(l*.86,a,6,.72),ti,.014,.74*s);let h=Math.hypot(e,t)||1,c=(r-1)*.22;ut(n,[[0,0],[e*.62-t/h*c,t*.62+e/h*c],[e,t]],o,.032,.92*s),ut(n,[[e*.65,t*.65],[e,t]],ti,.013,.82*s)}function pd(n,e,t,i){let{cue:s,dotType:r,tint:o}=e,a=(1-t)**1.5;if((e.critical||e.advantage>1)&&ut(n,ks(.38+t*.54,i,6,.47),e.edgeTint,.021,a**2),e.type==="burst"){let l=.71+t*2.18;for(let[h,c]of[us,Bi,Ct].entries()){let f=l*(1-h*.15);ut(n,ks(f,t*(h%2?-4:4)+h*.16,8,.74),c,.035,a)}for(let h=0;h<12;h++){let c=h*Zr/12+t*.84;ut(n,[Sn(l*.66,c),Sn(l*(1.12+h%3*.14),c+.12)],h%3?Bi:ti,.022,a)}return}if(e.shieldBroken){n(un(.6+t*2.18,6,t*3),$t,.034,a);for(let l=0;l<9;l++){let h=l*Zr/9,[c,f]=Sn(.52+t*(1.7+l%4*.3),h);n(un(.15,6,h+t*7).map(([u,d])=>[c+u,f+d]),l%3?$t:Ct,.023,a)}}if(s==="dot"&&r==="burn")for(let l=0;l<13;l++){let h=(t*2.2+l*.38197)%1,c=.7*Math.sin(l*11+h*4),f=-.9+h*1.95;n([[c-.04,f-.09],[c,f],[c+.027,f+.11]],l%3?o:"#ffb749",.031,a*Math.sin(h*Math.PI))}else if(s==="dot"&&r==="mine"){let l=.38+t*1.77;n(un(l,24,0,.74),qt,.075,a);for(let h of[0,Math.PI/2])n([Sn(-.57,h),Sn(.57,h)],"#fff6cd",.044,Math.max(0,1-t*10))}else if(s==="phase"){if(t<.24){let h=1-t/.24;n(un(.62+t*2.1,4,t*3).map(([c,f])=>[c*1.05,f*1.25]),Jr,0,h*.78,!0)}ut(n,un(.52+t*1.92,4,t*5.2),Ct,.048,a),ut(n,un(.38+t*1.54,4,-t*3.8),ai,.032,a);let l=1.05-Math.min(.22,t*.8);for(let h of[-1,1])for(let c of[-1,1]){let f=h*.58*l,u=c*.78*l;ut(n,[[f-h*.26,u],[f,u],[f,u-c*.26]],h===c?Ct:ai,.028,a*.9)}if(t<.58){let h=(1-t/.58)**.75;ut(n,un(.42,4,.18).map(([c,f])=>[c*.9+f*.16,f*1.15]),"#f0c8ff",.022,h*.85),ut(n,[[-.32,-.38],[.32,.38]],ai,.02,h*.82),ut(n,[[-.32,.38],[.32,-.38]],Ct,.02,h*.82)}for(let h=0;h<8;h++){let c=h*Zr/8+.2,f=.44+t*1.75,u=[Sn(f,c),Sn(f+.18,c+.13),Sn(f+.22,c-.07),Sn(f+.38,c+.03)];n(u,Jr,.052,a*.65),ut(n,u,h%2?ai:Ct,.022,a)}}else if(s==="magic"&&e.type!=="burst"){ut(n,ks(.71+t*1.35,t*1.3,8,.8),Bi,.028,a),ut(n,un(.43+t*1.2,32),ti,.023,a);for(let l=0;l<8;l++){let[h,c]=Sn(.53+t*(1.25+l%2*.27),l*Zr/8);ut(n,ks(.095,l+t*4,8,.4).map(([f,u])=>[h+f,c+u]),l%2?ti:us,.014,a)}}else if(s==="melee"&&e.actorClass==="shielder")for(let l of[.42,.64])ut(n,un(l+t*1.63,18,0,.33).map(([h,c])=>[h,c-.58]),l<.5?$t:Qr,.035,a);else s==="ranged"&&ut(n,un(.26+t*.76,20,i,.85),_r,.025,a)}var gn=.36,li=.17,Kn=n=>Math.max(0,Math.min(1,n)),qo=n=>{let e=Kn(n);return e*e*(3-2*e)},i5=new Set(["status","heal","relay","skip"]),s5=new Set(["defend","struck","low","lethal"]),Px=/防反|反击|反震|装死|锁血|掀桌|猜拳|硬币|赌命|不死|绝境|返照|互换|契约|轮盘|左轮|传花|换血|盲盒/,r5={saber:Rx,shielder:$t,ranger:_r,caster:Bi,ex:Ct},o5={saber:qt,shielder:Qr,ranger:ti,caster:us,ex:mi};function A0(n){return(n.casts||[]).map(e=>{let t=e.gambleWon!==void 0||n.gambleWon!==void 0&&e.actor===n.actor,i=t||s5.has(e.timing)||n.type==="reflect"||e.actor!==n.actor||Px.test(e.title||"")||!e.timing&&Px.test(n.text||""),s=!n.damage&&(e.timing==="opening"||n.ward||n.cue==="heal"||n.cue==="status"&&!n.statusEffects?.some(o=>o.kind==="debuff")),r=n.type==="burst"?"offensive":i?"trick":s?"support":"offensive";return{...e,castStyle:r,gamble:t,role:e.actor===n.actor?"primary":"secondary"}})}function Ix(n,e=1){let t=n.casts||[],i=1/(1+Math.max(0,e-1)*.72),s=t.some(o=>o.castStyle!=="support"),r=n.type==="burst"?1500:s?1400:790;return{entrance:140*i,release:t.length?r*i:0,exit:175*i}}function Hc(n,e,t){let i=e.x-n.x,s=e.y-n.y,r=Math.hypot(i,s)||1,o=t.type==="dodge"&&/马枪炮/.test(t.text||"");return{x:e.x+(i*.32+s*.48)/r,y:e.y+(s*.32-i*.48)/r-(o?.38:0),z:e.z}}function md(n,e,t,i,s,r){if(i==="phase"){let c=Math.max(0,r-s.y),f=Math.min(1.36*s.scale,Math.max(.72*s.scale,c-.46*s.scale));return{x:s.x,y:s.y+f,z:s.z}}let o=e.x-n.x,a=e.y-n.y,l=Math.hypot(o,a)||1,h=t*(i==="magic"?.56:.42);return{x:n.x+o/l*h,y:n.y+a/l*h,z:n.z}}function Lx(n){let e=new Map(n.map(({key:s})=>[s,{from:s,to:s}])),t=new Set,i=new Set;return{progress:1,coversHealth:s=>i.has(s),retire(s){if(t.has(s))return!1;t.add(s);let r=n.find(c=>c.key===s).side,o=n.filter(c=>c.side===r),a=o.filter(c=>!t.has(c.key)),l=new Set;for(let c of e.values())c.from=c.to;let h=!1;for(let[c,f]of a.entries()){let u=e.get(f.key);u.to=o[c].key,l.add(u.to),h||=u.from!==u.to}for(let c of o)t.has(c.key)&&l.has(e.get(c.key).to)&&i.add(c.key);return this.progress=h?0:1,h},seats(s){let r=new Map(s.map(l=>[l.f.key,l])),o=this.progress*this.progress*(3-2*this.progress),a=(l,h)=>l+(h-l)*o;return s.map(({f:l})=>{let h=e.get(l.key),c=r.get(h.to);if(o===1||h.from===h.to)return{...c,f:l};let f=r.get(h.from);return{...c,f:l,x:a(f.x,c.x),y:a(f.y,c.y),z:a(f.z,c.z),roll:a(f.roll,c.roll),yaw:a(f.yaw,c.yaw),scale:a(f.scale,c.scale)}})}}}function Dx(n,e,t,i,s,r=0){let o={...n,actorClass:n.actorClass??e.classId,targetClass:n.targetClass??t.classId};o.absorbed===void 0&&!o.cue&&["hit","critical","combo","skill","assist","burst","reflect"].includes(o.type)&&(o.absorbed=Math.max(0,r-(o.shield??r)),o.blocked=!o.damage&&o.absorbed>0,o.shieldBroken=o.absorbed>0&&!o.shield),o.cue=T0(o),o.ward??=o.cue==="status"&&(o.type==="assist"||o.actor===o.target&&o.actorShield>0),o.quiet=i5.has(o.cue)||o.type==="skip";let a=o.cue==="status"&&o.actor===o.target&&o.damage>0;o.ko=!!o.dead&&o.type!=="dodge"&&(!o.quiet||a),o.critical=!!o.critical||o.type==="critical",o.heavy=o.critical||o.advantage>1||o.shieldBroken||!o.quiet&&o.type==="skill";let l=o.ko||o.type==="burst";return o.duration=o.ko?2450:l?1200:o.quiet?400:o.heavy?850:620,o.statusEffects?.length&&(o.duration=Math.max(850,o.duration)),o.readTime=l?2100:o.heavy?1650:o.quiet?1400:1250,o.stop=o.quiet||o.type==="dodge"?0:o.ko?480:o.type==="burst"?110:o.cue==="melee"&&o.actorClass==="shielder"?o.heavy?85:56:o.cue==="melee"&&o.actorClass==="saber"?o.heavy?72:26:o.heavy?55:30,o.followIn=o.cue==="ranged"&&o.type==="combo"&&i?.actor===o.actor&&i?.target===o.target&&T0({...i,actorClass:o.actorClass})==="ranged"&&!i.dead,o.followOut=o.cue==="ranged"&&s?.type==="combo"&&s.actor===o.actor&&s.target===o.target,o.dotType??=o.cue==="dot"?/延时雷/.test(o.text||"")?"mine":o.type:void 0,o.tint=o.cue==="dot"?{burn:"#ff543e",mine:"#ffab33"}[o.dotType]||mi:o.type==="overheat"?"#ef684a":o.cue==="heal"||o.type==="burst"?us:o.ward||o.cue==="reflect"?$t:r5[o.actorClass]||$t,o.edgeTint=o.type==="burst"?ti:o.cue==="reflect"?Qr:o.critical?"#ffffff":o.advantage>1?us:o5[o.actorClass]||ti,o.casts=n.casts===void 0?void 0:A0(o),o}function E0(n,e,t,i,s=e*gn){let r=Kn((n-s)/(e-s)),o=n<s?gn*Kn(n/s):gn+(1-gn)*r,a=Kn((n-s-t)/(e-s-t)),l=Kn(o/.24),h=Kn((o-.24)/(gn-.24)),c=o<gn?h**4:(1-a)**3,f=n-s,u=Math.min(t,110),d=f>0&&f<u?Math.sin(f*.25)*.009*(1-f/u):0,p=o<gn?o:gn+a*(1-gn),v=i.release?i.prelude+n:0,m=i.release?Kn(v/i.entrance):0,g=i.release?Kn((v-i.entrance)/(i.release-i.entrance)):0,_=i.release?Kn((v-i.release)/i.exit):1,x=i.release?Kn(v/i.release):0;return{t:o,recovery:a,motionTime:p,tremor:d,castExit:_,castEnter:m,castDrift:g,castProgress:x,flight:Kn((o-li)/(gn-li)),drive:c,brace:(1-(1-l)**2)*(1-h),after:r,recoil:o<gn?0:Math.exp(-7*a)*Math.cos(8*a)*(1-a)}}function Yo(n,e){let t=e.role==="secondary",i=t?.18:0,s=Kn((n.castProgress-i)/(1-i)),r=qo(s/.3)*(1-qo(n.castExit)),o=qo((s-.3)/.7),a=qo(s/.32)*(1-qo((s-.56)/.38));return{progress:s,lift:r,gesture:o,portraitLift:a,weight:t?.62:1,sweep:n.castExit<1?.82*s+.18*n.castExit:0}}function gd(n,e,t,i,s){let r=t.t<gn?Math.sin(Math.PI*Kn(t.t/gn))*.88:0,o=n.classId==="ex"&&(i?Math.max(i.lift*i.weight,r):e.cue==="phase"?r:0),l=s&&(e.cue==="phase"&&e.type!=="dodge"&&e.target===n.key||e.statusEffects?.some(h=>h.kind==="debuff"&&h.target===n.key))?Math.min(1,.8+t.after*5)*(1-t.after)**1.05:0;return Math.max(o,l)}function kx(n){let e=Kn(n/.25),t=Math.min(1,e/.12)*(1-e)**2;return{opacity:t,width:1.6+2.8*(1-(1-e)**3),kickX:.13*Math.sin(e*16)*t,kickY:.085*Math.sin(e*23+.6)*t}}function vd(n,e,t,i){let s=(i?.left||0)+n/2;return{left:-s/t,right:((i?.width??n)-s)/t,top:((i?.top||0)+e/2)/t}}var xd={y:-1.06,pitch:.2,widthScale:.86},C0={y:-.7,pitch:.7,widthScale:.4};function Gc(n,e){return n.y+.145/Math.cos(n.pitch)-e*Math.tan(n.pitch)}function yd(n,e,t,i){return Gc(n,e)+i*(1.085*Math.abs(Math.cos(t))+.775*Math.abs(Math.sin(t)))+.06}function _d(n,e,t,i,s,r,o,a=i.casts?.find(l=>l.actor===n.f.key)){let{drive:l,brace:h,recovery:c,recoil:f,t:u}=s,d=n.x,p=n.y,v=n.z,m=n.roll,g=n.scale,_=1,x=0,y=0,b=i.type==="dodge"&&n.f.key===i.actor?Hc(e,t,i):t,w=b.x-e.x,A=b.y-e.y,S=Math.hypot(w,A)||1,M=w/S,R=A/S,k=r?.12:1,I=!r&&a&&Yo(s,a);if(I&&I.lift>0){let{lift:F,gesture:V,weight:H}=I,ae=a.castStyle==="support",z=a.castStyle==="trick",ie=F*H,ue=(Math.sign(M)||(n.f.side==="player"?1:-1))*(a.role==="secondary"?-1:1);if(p+=F*(a.role==="secondary"?.5:1)*(ae?.34:z?.26:.29),v+=.2*ie,g*=1+.05*ie,ae)m-=n.roll*ie,x+=ue*.19*Math.sin(Math.PI*V)*ie;else if(z)a.gamble?x+=ue*Math.PI*2*V:(d-=ue*.16*V*ie,x-=ue*.21*V*ie);else{let Te=.105*Math.sin(Math.PI*V)-.14*qo((V-.46)/.54);y+=Te*ie,v+=.08*qo((V-.48)/.52)*ie}}if(n.f.key===i.actor){let F=0,V=0,H=0,ae=0;switch(i.cue){case"melee":{let z=i.actorClass==="shielder",ie=i.ko?.74*Math.abs(M)+1*Math.abs(R):.47,ue=z?.26:.22,Te=Kn((u-ue)/(gn-ue)),Ke=(1-(1-Kn(u/ue))**2)*(1-Te),Be=u<gn?z?Te**2.65:Te**1.8:(1-c)**(z?2:4);F=Math.max(.15,S-(e.scale+t.scale)*ie)*Be-Ke*(z?.055:.19),V=z?0:Be*(.19+.15*Math.sin(Math.PI*Be/2)),ae=z?0:.18*Ke-.37*Be,x-=z?0:.26*Be*k,y-=k*(z?.19:.07)*Be,p-=z?.16*Ke*k:-.22*Be*k,H=Be*(z?.1:.31),g*=1+k*(z?.16*Ke+.1*Be:.04*(Be+Ke));break}case"ranged":{let z=Math.sin(Math.PI*Kn(u/li)),ie=Kn((s.motionTime-li)/.28),ue=Math.sin(Math.PI*Math.min(1,ie*3))*(1-ie);F=-.11*ue,ae=(M||1)*(.13*z-.075*ue+(i.followIn||i.followOut?.045*Math.sin(Math.PI*u):0)),g*=1-.035*z*k;break}case"magic":H=.31*(h+l),p+=k*.24*(h+l),y+=k*(.12*h-.09*l),ae=.06*h-.035*l;break;case"phase":H=.26*(h+l),p+=k*.19*(h+l),_-=k*.12*h,y-=k*.055*l;break;case"reflect":H=.13*(h+l),y-=k*.14*l,g*=1+.07*k*(h+l);break;case"status":case"relay":case"heal":case"skip":H=.12*(h+l),p+=k*H;break}d+=k*(M*F-R*V),p+=k*(R*F+M*V),v+=k*H,m+=k*(ae+(i.cue==="phase"?0:s.tremor))}if(n.f.key===i.target&&!i.quiet)if(i.type==="dodge"){let F=Kn((u-.15)/(gn-.15)),V=u<gn?F*F*(3-2*F):(1-c)**2;d-=R*V*.56*k,p+=M*V*.56*k,m+=V*.26*k}else{let F=(i.ko?.22:i.cue==="melee"&&i.actorClass==="shielder"?.29:i.heavy?.22:.12)*(i.ko&&!r&&u>=gn?1:f);if(d+=M*F*k,p+=R*F*k,m+=k*(s.tremor+(M||1)*f*.11),i.ko&&c>0){let V=Math.sign(t.x)||Math.sign(w)||(t.f.side==="player"?-1:1),H=r?c>=.25?Math.PI:0:Math.PI*c/.46;if(x+=V*H,!r){y=-Math.PI*c*(3.6-.7*c);let ae=1.65*g,z=Math.min(H,Math.PI);d+=((V<0?o.left:o.right)+V*ae-d)*c,p+=(o.top+ae-p)*c,v+=g*.5*Math.sin(z),m-=V*.22*c}}}return n.grounded&&(p=Math.max(p,yd(n.grounded,v,m,g))),{x:d,y:p,z:v,roll:m,scale:g,width:_,yaw:x,pitch:y}}var Wc=new O;function ds(n,e,t,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Wc.copy(e),Wc[i]=0,Wc.normalize();let h=.5*o/(o+a),c=1-Wc.angleTo(n)/l;return Math.sign(Wc[t])===1?c*h:a/(o+a)+h+h*(1-c)}var Md=class extends ts{constructor(e=1,t=1,i=1,s=2,r=.1){if(s=s*2+1,r=Math.min(e/2,t/2,i/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new O,l=new O,h=new O(e,t,i).divideScalar(2).subScalar(r),c=this.attributes.position.array,f=this.attributes.normal.array,u=this.attributes.uv.array,d=c.length/6,p=new O,v=.5/s;for(let m=0,g=0;m<c.length;m+=3,g+=2)switch(a.fromArray(c,m),l.copy(a),l.x-=Math.sign(l.x)*v,l.y-=Math.sign(l.y)*v,l.z-=Math.sign(l.z)*v,l.normalize(),c[m+0]=h.x*Math.sign(a.x)+l.x*r,c[m+1]=h.y*Math.sign(a.y)+l.y*r,c[m+2]=h.z*Math.sign(a.z)+l.z*r,f[m+0]=l.x,f[m+1]=l.y,f[m+2]=l.z,Math.floor(m/d)){case 0:p.set(1,0,0),u[g+0]=ds(p,l,"z","y",r,i),u[g+1]=1-ds(p,l,"y","z",r,t);break;case 1:p.set(-1,0,0),u[g+0]=1-ds(p,l,"z","y",r,i),u[g+1]=1-ds(p,l,"y","z",r,t);break;case 2:p.set(0,1,0),u[g+0]=1-ds(p,l,"x","z",r,e),u[g+1]=ds(p,l,"z","x",r,i);break;case 3:p.set(0,-1,0),u[g+0]=1-ds(p,l,"x","z",r,e),u[g+1]=1-ds(p,l,"z","x",r,i);break;case 4:p.set(0,0,1),u[g+0]=1-ds(p,l,"x","y",r,e),u[g+1]=1-ds(p,l,"y","x",r,t);break;case 5:p.set(0,0,-1),u[g+0]=ds(p,l,"x","y",r,e),u[g+1]=1-ds(p,l,"y","x",r,t);break}}};var $o=78,bd=.225,R0=(n,e)=>[[e,18+e],[18+e,e],[n-e,e],[n-e,$o-20-e],[n-20-e,$o-e],[e,$o-e]],P0=(n,e,t,i)=>[[n+4,e],[n+t,e],[n+t-4,e+i],[n,e+i]];function Sd(n,e){let t=new Map;if(!e)return t;for(let i of["player","enemy"]){let c=function(f,u,d,p){h.push({points:f,color:u,top:d,depth:p})},s=n.find(f=>f.f.side===i);if(!s)continue;let{f:r}=s,o=i==="player";if(o?!Number.isInteger(r.stamina)||!(r.maxStamina>0):!r.mystery)continue;let a=o?438:385,l=o?r.stamina<=1?qt:$t:"#af96ff",h=[];if(c(R0(a,0),"#9e9caf",0,13),c(R0(a,3),"#393547",2,2),c(R0(a,7),Nn,4,2),c([[11,24],[25,10],[83,10],[63,67],[11,67]],o?l:Ct,7,3),o){c([[44,17],[60,17],[48,34],[61,34],[33,60],[40,42],[28,42]],Nn,9,2);let f=127/r.maxStamina;for(let u=0;u<r.maxStamina;u++)c(P0(91+u*f,52,f-3,9),u<r.stamina?l:"#554d61",6,2);r.stamina<=1&&c(P0(a-100,17,84,44),l,6,2)}else c([[22,31],[47,37],[66,25],[56,44],[41,53],[33,42]],Ki,9,2),c(P0(90,59,a-123,3),Ct,6,2);t.set(r.key,{w:a,layers:h,card:r,player:o,scale:s.scale*.0036})}return t}function Fx(n,{player:e,card:t,w:i}){n.textBaseline="middle",n.textAlign="left",n.fillStyle=Ki;let s='"Microsoft YaHei",Arial,sans-serif';e?(n.font="800 31px "+s,n.fillText("\u7CBE\u529B",91,32),n.font="900 50px Consolas,monospace",n.textAlign="center",n.fillText(t.stamina+"/"+t.maxStamina,t.stamina<=1?265:315,40),t.stamina<=1&&(n.fillStyle=Nn,n.font="900 27px "+s,n.fillText(t.stamina===0?"\u8FC7\u70ED":"\u5FAE\u70ED",i-58,40))):(n.font="italic 900 34px Arial,sans-serif",n.fillText("CHALLENGER",92,37))}function Ux(n){let e=new Bt,t=new bi({color:"#585467",metalness:.55,roughness:.42});for(let{points:a,color:l,top:h,depth:c}of n.layers){let f=new Xi(a.map(([v,m])=>new Ne(v-n.w/2,$o/2-m))),u=new hr(f,{depth:c,bevelEnabled:!1}),d=new nn({color:l,toneMapped:!1}),p=new sn(u,[d,t]);p.position.z=h-c,e.add(p)}let i=document.createElement("canvas");i.width=n.w*2,i.height=$o*2;let s=i.getContext("2d");s.scale(2,2),Fx(s,n);let r=new ei(i);r.colorSpace=Cn;let o=new sn(new jt(n.w,$o),new nn({map:r,transparent:!0,depthWrite:!1,toneMapped:!1}));return o.position.z=9.5,e.add(o),e.scale.setScalar(n.scale),e.rotation.x=-.095,e}function Nx(n,e,t,i,s){n.save(),n.translate(t,i),n.scale(s*e.scale,s*e.scale),n.translate(-e.w/2,-$o/2);function r(o,a,l){n.fillStyle=a,n.beginPath(),o.forEach(([h,c],f)=>{f===0?n.moveTo(h,c+l):n.lineTo(h,c+l)}),n.closePath(),n.fill()}for(let{points:o,color:a,depth:l,top:h}of e.layers)r(o,"#393545",(l-h)*.48),r(o,a,-h*.48);n.translate(0,-3),Fx(n,e),n.restore()}var a5='Consolas,"Courier New",monospace',$c='"Arial Black","Microsoft YaHei",Arial,sans-serif',rn={x:-.08,y:.5,z:-.12,pitch:-.2,yaw:.54,roll:.25,scale:1.4,widthScale:1.14},Fs=new O(0,0,1).applyEuler(new Gi(rn.pitch,rn.yaw,rn.roll)),Ko={width:6.4,y:-2.16},qc=1.16,sl={yaw:-.31,z:.86},l5=[{x:-4.83,y:-.55,z:-2.22,roll:.2,yaw:.17,scale:.95},{x:-3.15,y:-.01,z:-1.78,roll:.19,yaw:.18,scale:1.03},{mounted:!0,x:rn.x-.07,y:rn.y+.07,z:1,roll:rn.roll,yaw:rn.yaw+sl.yaw,scale:rn.scale*qc},{x:3.02,y:.89,z:-1.68,roll:.28,yaw:.16,scale:1.06},{x:4.7,y:.91,z:-2.18,roll:.26,yaw:.14,scale:.94}];function Zo(n,e){return l5[2+n-Math.floor(e/2)]}function Kc(n){return{width:n>=4?12.2:n>=2?8.9:7.4,height:6.38}}var I0=.7;function Zc(n,e={}){let t=n.filter(h=>h.side==="player"),i=n.filter(h=>h.side!=="player"),s=!!(e.preview||!i.length),r=[...n],o=(h,c)=>({id:"sealed-"+h+c,key:"sealed-"+h+c,side:h,mystery:!0,name:h==="player"?"\u5F85\u7F16\u961F":"\u6311\u6218\u8005",seriesId:1,rarity:"N",artIndex:0});if(s&&(t.length||r.push(o("player",0)),!i.length)){let h=e.mode==="royale"?4:ao(e.mode)?3:1;for(let c=0;c<h;c++)r.push(o("enemy",c))}let a=r.filter(h=>h.side==="player"),l=r.filter(h=>h.side!=="player");return r.map((h,c)=>{let f=h.side==="player"?-1:1,u=f<0?a:l,d=u.indexOf(h);if(e.mode==="royale"&&r.length===5){let p=f<0?0:[-2,-1,1,2][d],v=Math.abs(p),m=1.12-v*.99,g=1.03-v*.05,_=-p*.034;return{f:h,x:p*1.51,y:yd(xd,m,_,g),z:m,scale:g,roll:_,yaw:-p*.105,grounded:xd}}if(!s&&r.length>6){let p=c<4,v=c%4;return{f:h,x:(v-1.5)*1.91*(p?1:-1),y:(p?-.2:1.6)+Math.sin(Math.PI*v/3)*(p?-.06:.06),z:.3,scale:.69,roll:(v-1.5)*(p?.034:-.034),yaw:.025*(v-1.5)}}return u.length===1||d===0?{f:h,x:f*(u.length===1?2.05:1.83),y:!s&&u.length>1?.44:.14,z:.53,scale:u.length===1?1.4:1.2,roll:f*.055,yaw:-f*.19}:{f:h,x:f*(d===1?3.03:3.58),y:s?d===1?.54:-.64:d===1?1.64:.02,z:-.54-d*.13,scale:s?.83:.69,roll:f*(d===1?.09:.16),yaw:-f*.29}})}function wd(n,e,t){return .32+(t?0:.04*Math.sin(n*1.55+e*2.3))}function Ad(n,e){return ao(e)?["player","enemy"].map(t=>n.find(i=>i.side===t)).filter(Boolean):n}function Ed(n,e,t=!1){return t&&n===5?e?{width:3.65,height:4.75}:{width:9.3,height:4.05}:t&&n>2?e?{width:3.2,height:6.08}:{width:4.85,height:3.25}:e?{width:n>2?3:1.84,height:t?5.32:4.67}:{width:n>2?4.6:3.46,height:2.43}}function rl(n,e,t,i,s,r){let o=Math.sin(e),a=t*(1.085*Math.cos(e)+.775*Math.abs(o));return{x:s/2+i*(n.x+t*1.085*o),y:r/2+i*(a-n.y)}}var Cd=[[-1,-1],[1,-1],[1,1],[-1,1]];function Rd(n,e){let t=n.map(([s])=>s),i=n.map(([,s])=>s);return{corners:n,depth:e,left:Math.min(...t),right:Math.max(...t),top:Math.min(...i),bottom:Math.max(...i)}}function Pd(n,e,t,i=!1){let s=n.filter(({f:o})=>e.includes(o.key)).sort((o,a)=>o.x-a.x||o.y-a.y),r=0;return n.map(o=>{let a=s.indexOf(o);if(o.grounded){if(!t)return o;let c=a>=0,f=c?(a-.5)*1.62:(r++-1)*1.08,u=c?1.28:-1.3,d=c?.88:.61,p=-f*.025;return{...o,x:f,z:u,scale:d,roll:p,yaw:-f*.06,grounded:C0,y:yd(C0,u,p,d)}}if(a>=0){let c=a===0?-1:1;return{...o,x:c*(t?.095:.84),y:t?-c*(i?1.46:1.135):0,z:.17,scale:1,yaw:-c*.05,roll:c*.026}}let l=r%2===0?-1:1,h=Math.floor(r++/2);return{...o,x:l*(t?1.16:1.96),y:(1-h)*(t?.93:.77),z:-.22,scale:t?.35:.3,yaw:0,roll:0}})}function ol(n,e){let t=n?.f,i=e?.f;if(!t?.classId||!i?.classId||t.mystery||i.mystery)return{top:"VS",bottom:"\u5BF9\u624B\u5F85\u63ED\u6653",active:!1};let s=n.x>e.x||n.x===e.x&&n.y>e.y,r=Qi[t.classId],o=Qi[i.classId],a=ig(t.classId,i.classId),l=a+(a>1&&t.advantageBonus||0);return{top:s?o+" \u2190 "+r:r+" \u2192 "+o,bottom:(l>1?"\u514B\u5236  \xD7":"\u4F24\u5BB3  \xD7")+l.toFixed(2),active:l>1}}function Ox(n){let e=new ei(n);return e.colorSpace=Cn,e}function ps(n,e,t,i,s,r,o,a,l){let h=en(n,new Md(e,t,i,2,s),r,o,a,l);return h.castShadow=!0,h.receiveShadow=!0,h}function jc(n,e,t){let i=Wn(n,e),s=i.getContext("2d");return t(s,n,e),Ox(i)}function c5(n,e,t,i,s,r,o,a=!1){let l=jc(512,112,(h,c,f)=>{h.fillStyle=a?qt:Ki,h.beginPath(),h.moveTo(17,0),h.lineTo(c,0),h.lineTo(c-18,f),h.lineTo(0,f),h.fill(),h.fillStyle=Nn,h.font="900 54px "+$c,h.textBaseline="middle",h.fillText(o,26,f*.5,c-52)});return en(n,new jt(s,r),new nn({map:l,transparent:!0,depthWrite:!1,toneMapped:!1}),e,t,i)}function Yc(n){return new nn({color:n,toneMapped:!1})}function zx(n,e,t,i,s){n.strokeStyle=s,n.lineWidth=Math.max(2,i*.16),n.beginPath(),n.arc(e,t,i,0,Math.PI*2),n.moveTo(e-i,t),n.lineTo(e+i,t),n.moveTo(e,t-i),n.lineTo(e,t+i),n.stroke()}function Td(n,e,t,i,s){let r=jc(128,128,a=>{let l=a.createRadialGradient(64,64,4,64,64,62);l.addColorStop(0,"rgba(0,0,0,.9)"),l.addColorStop(.59,"rgba(0,0,0,.60)"),l.addColorStop(1,"rgba(0,0,0,0)"),a.fillStyle=l,a.fillRect(0,0,128,128)}),o=en(n,new jt(i,s),new nn({map:r,transparent:!0,depthWrite:!1}),e,-1.73+t*.11,t);return o.rotation.x=-Math.PI/2+.06,o.renderOrder=1,o}function Xc(n,e,t,i,s,r,o,a,l){let h=new Xi;[[-e/2+s,-t/2],[e/2-s,-t/2],[e/2,-t/2+s],[e/2,t/2-s],[e/2-s,t/2],[-e/2+s,t/2],[-e/2,t/2-s],[-e/2,-t/2+s]].forEach(([d,p],v)=>v?h.lineTo(d,p):h.moveTo(d,p)),h.closePath();let f=new hr(h,{depth:i,bevelEnabled:!0,bevelThickness:.018,bevelSize:.018,bevelSegments:2});f.translate(0,0,-i/2);let u=en(n,f,r,o,a,l);return u.castShadow=u.receiveShadow=!0,u}function L0(n,e,t,i=2.3,s=tl($s,.58)){let r=new Bt;r.position.y=t,r.rotation.set(.2,-.12,0),n.add(r);let o=new bi({color:Nn,roughness:.66,metalness:.34});return ps(r,e,.22,i,.055,o,0,-.18,0),ps(r,e*.9,.22,i*.88,.038,s,0,.035,-.04),r}function h5(){return jc(512,768,(n,e,t)=>{n.fillStyle=Nn,n.fillRect(0,0,e,t),n.strokeStyle="#3a2e58",n.lineWidth=5;for(let i=-3;i<11;i++)n.beginPath(),n.moveTo(i*69,0),n.lineTo(i*69-215,t),n.stroke();n.save(),n.translate(83,570),n.rotate(-Math.PI/2),n.fillStyle=Ki,n.font="italic 900 74px "+$c,n.fillText("PRISM",0,0),n.fillStyle=$t,n.font="700 20px "+a5,n.fillText("COLLECTOR   /   ARCHIVE",3,35),n.restore(),zx(n,56,693,16,qt),n.lineWidth=3,n.strokeStyle=$t,n.beginPath(),n.moveTo(87,693),n.lineTo(174,693),n.stroke()})}function f5(n){let e=new Bt;e.position.set(rn.x,rn.y,rn.z),e.rotation.set(rn.pitch,rn.yaw,rn.roll),e.scale.setScalar(rn.scale),e.scale.x*=rn.widthScale,n.add(e);let t=tx(),i=tl(8293015,.39);i.bumpMap=t,i.bumpScale=.018;let s=tl(11451332,.24),r=tl($s,.44),o=new bi({color:Nn,roughness:.71,metalness:.22}),a=[Yc(qt),Yc(Ct)];Xc(e,1.93,2.65,.69,.2,r,0,0,0);for(let c of[-1,1]){Xc(e,1.99,2.72,.14,.21,i,0,0,c*.36);for(let f=0;f<6;f++)ps(e,.025,.068,.45,.01,o,c*.976,-.78+f*.23,0)}Xc(e,1.67,2.4,.065,.15,s,0,0,.435),Xc(e,1.59,2.32,.07,.13,o,0,0,.48),en(e,new jt(1.26,2.02),new nn({map:h5(),toneMapped:!1}),0,0,.541);for(let c of[-1,1]){for(let f=0;f<5;f++){let u=ps(e,.16,.024,.014,.004,r,c*.84,c*(.42+f*.082),.446);u.rotation.z=-.52}ps(e,.04,.58,.13,.009,i,c*1.004,.53,-.12)}Xc(e,2.02,.4,.81,.13,i,0,1.12,0),ps(e,1.81,.038,.05,.01,r,0,.88,.53);for(let c of[-1,1])ps(e,.038,.09,.84,.012,o,c*.994,.89,0),ps(e,.045,.2,.58,.016,r,c*1.005,-.72,0);let l=new cr(.072,.072,.022,16),h=new cr(.031,.031,.013,6);for(let c of[-1,1])for(let f of[-1,1])en(e,l,r,c*.853,f*1.166,.445).rotation.x=Math.PI/2,en(e,h,o,c*.853,f*1.166,.462).rotation.x=Math.PI/2;for(let c=0;c<3;c++)ps(e,.086,.23,.022,.008,a[c%2],.28+c*.146,-.9,.555).rotation.z=-.45;return e}function Jc(n,e){return{x:(n-1.5)*2.04,y:(n-1.5)*.21,z:n===e?.42:-.16}}function Vx(n,e,t){let i=new ft(Ki),s=e.map((a,l)=>{let h=Jc(l,-1),c=new ft(Ho[a.id-1]||qt),f=tl($s,.58);f.emissive.copy(c);let u=L0(n,2.11,h.y-1.5,1.65,f);u.position.x=h.x,u.rotation.y=-.18;let d=new nn({color:Ki,toneMapped:!1}),p=new jt(1.14,.203);en(u,p,d,0,-.16,.84);let v=jc(360,64,g=>{zx(g,34,32,13,Nn),g.fillStyle=Nn,g.font="900 37px "+$c,g.fillText("0"+a.id+"  /  "+a.price,68,46,262)});en(u,p,new nn({map:v,transparent:!0,depthWrite:!1,toneMapped:!1}),0,-.16,.844);let m=+(a.id===t);return d.color.lerpColors(i,c,m),f.emissiveIntensity=.12*m,{id:a.id,accent:c,stock:d,top:f,amount:m,previous:m}}),r=.24,o=r;return{select(a){if(a!==t){t=a,o=0;for(let l of s)l.previous=l.amount}},update(a,l){if(o===r)return;o=l?r:Math.min(r,o+a);let h=Qt(o/r);for(let c of s)c.amount=bn(c.previous,+(c.id===t),h),c.stock.color.lerpColors(i,c.accent,c.amount),c.top.emissiveIntensity=.12*c.amount}}}function u5(n){let e=L0(n,9.8,-1.72,4.4);e.scale.x=.86;let t=[[[-4.36,.16,1.62],[-3.84,.16,1.91],[3.83,.16,1.91],[4.36,.16,1.62]]];Yr(e,t,Ct).material.toneMapped=!1,ps(e,7.7,.036,.018,.005,Yc($t),0,-.075,2.205);for(let i=0;i<5;i++){let s=ps(e,.13,.063,.02,.005,Yc(qt),-.48+.23*i,-.17,2.21);s.rotation.z=-.26}for(let i of[-1,1])ps(e,1.18,.036,.025,.006,Yc(i<0?Ct:qt),i*3.04,-.14,2.21);return e}function d5(n){let e=jc(144,184,i=>{i.shadowColor="rgba(42,54,76,0.46)",i.shadowBlur=9,i.fillStyle="rgba(47,59,76,0.23)",i.fillRect(18,19,108,146)}),t=en(n,new jt(2.07,2.71),new nn({map:e,transparent:!0,depthWrite:!1}),.034,-.05,-.11);return t.raycast=()=>{},t}function Bx(n,e,t,i,s,r=[]){return i.map((o,a)=>{let l=Zo(a,i.length),h=(s-l.z)/s,c={...l,x:l.x*h,y:l.y*h,scale:l.scale*h},f=r[a]??Xo(t,o,{printWidth:t.tableWidth,fullBack:!1});return f.userData.card=o,f.userData.index=a,f.userData.slot=c,f.userData.focus=0,l.mounted?(c.scale=qc,f.scale.set(qc/rn.widthScale,qc,qc),f.position.set(0,0,sl.z),f.rotation.set(0,sl.yaw,0),e.add(f),f):(f.rotation.set(-.026,c.yaw,c.roll),f.scale.setScalar(c.scale),f.position.set(c.x,c.y,c.z),r[a]||d5(f),n.add(f),f)})}function Hx(n,e,t){let i=new Bt,s=Td(i,0,0,6.7,2.2);s.position.set(.08,Ko.y-.31,-.3),s.rotation.x=-1.12,s.material.opacity=.4;let r=L0(i,Ko.width,Ko.y);r.rotation.y=.12;let o=Td(r,rn.x,.01,3.65,1.5);o.position.y=.152;let a=c5(r,-1.44,-.15,1.16,1.14,.15,"PRISM  /  05");a.rotation.x=-.04;let l=f5(i),h=new Bt;return i.add(h),{root:i,cassette:l,base:r,cards:Bx(h,l,n,e,t),refill(c,f=[]){let u=new Bt;h.add(u);let d=f.map((p,v)=>{let m=this.cards[p];return m&&m.userData.slot.mounted===Zo(v,c.length).mounted?m:null});for(let p of this.cards)d.includes(p)||u.attach(p);return this.cards=Bx(h,l,n,c,t,d),u}}}function p5(){let n=Wn(650,350),e=n.getContext("2d"),t=Ox(n),i="";function s(r,o){let a=ol(r,o),l=a.top+a.bottom;l!==i&&(i=l,e.clearRect(0,0,650,350),e.textAlign="center",e.fillStyle=Nn,e.beginPath(),e.moveTo(66,39),e.lineTo(641,39),e.lineTo(583,254),e.lineTo(8,254),e.fill(),e.strokeStyle=Ct,e.lineWidth=5,e.stroke(),e.fillStyle=a.active?qt:Ki,e.font="italic 900 "+(a.top==="VS"?177:95)+"px "+$c,e.fillText(a.top,326,216,560),e.fillStyle=a.active?qt:$t,e.fillRect(80,255,485,65),e.fillStyle=Nn,e.font="900 40px "+$c,e.fillText(a.bottom,325,303,460),t.needsUpdate=!0)}return{map:t,update:s}}function Gx(n,e,t={}){let i=new Bt,s=new Bt;i.add(s);let r=Zc(e,t),o=new Map,a=t.mode==="royale"&&r.length===5,l=!t.compact||a?u5(i):null;a&&(l.position.y=xd.y);let h=Sd(r,t.preview),c=t.compact?null:p5();if(c){let v=en(i,new jt(1.67,.94),new nn({map:c.map,transparent:!0,depthWrite:!1,toneMapped:!1}),0,.15,.14);a?(v.position.set(0,1.83,0),v.scale.setScalar(.8)):r.length>6&&(v.scale.setScalar(.67),v.position.set(0,I0,.12))}let f=r.length>2?n.tableWidth:Math.min(1536,n.detailWidth);for(let[v,m]of r.entries()){let{f:g,x:_,y:x,z:y,roll:T,scale:b,yaw:w}=m,A=Xo(n,g,{printWidth:f,backFacing:!!g.mystery,fullBack:!1});s.add(A),A.position.set(_,x,y),A.rotation.set(-.018,w+(g.mystery?Math.PI:0),T),A.scale.setScalar(b),A.userData.index=g.mystery?-1:v;let S=null;if((t.preview||a)&&l&&!t.compact){let F=l.worldToLocal(new O(_,l.position.y,y));S=Td(l,F.x,F.z,2.4*b,1.05*b),S.rotation.x=-Math.PI/2,S.position.y=.15,S.material.opacity=.29,A.traverse(V=>{V.castShadow=!1})}else l&&!t.compact&&(S=Td(s,_,y,2.1*b,1.16*b));let M=Yr(A,[[[.7,.92,.068],[.51,.71,.068],[.53,.55,.068],[.32,.36,.068],[.38,.12,.068],[.15,-.02,.068]],[[.53,.55,.068],[.3,.61,.068],[.18,.53,.068]],[[-.68,-.41,.068],[-.46,-.26,.068],[-.49,-.13,.068],[-.31,-.01,.068]]],16742523,.4),R=Yr(A,[il,...zc].map(F=>F.map(([V,H])=>[V,H,.1])),$t,.78);R.visible=!1,M.visible=!1;let k=null,I=1.085*b+bd;h.has(g.key)&&(k=Ux(h.get(g.key)),s.add(k),k.position.set(_,x+wd(0,v,!0)-I,y+.16)),o.set(g.key,{card:A,slot:m,shadow:S,cracks:M,ward:R,yaw:w,tag:k,tagOffset:I,home:A.position.clone(),scale:b,angle:T,hp:g.hp||1,totalHp:g.hp||1})}let u=r.find(v=>v.f.side==="player"),d=r.find(v=>v.f.side==="enemy");c?.update(u,d);function p(v,m){for(let[g,_]of r.entries()){let{card:x,tag:y,tagOffset:T}=o.get(_.f.key);x.position.y=_.y+wd(v,g,m),y&&(y.position.y=x.position.y-T)}}return{root:i,board:s,floor:l,entries:o,slots:r,matchup:c?.update,floatPreview:t.preview?p:null}}function Wx(n){let e=cs(3549),t=184,i=[],s=new Float32Array(t),r=new Float32Array(t),o=new Float32Array(t*3),a=new Float32Array(t*3),l=new Float32Array(t),h=new Float32Array(t),c=new Zt;for(let[ce,Ae,P]of[["position",o,3],["color",a,3],["scale",l,1],["shape",h,1]])c.setAttribute(ce,new Jn(Ae,P).setUsage(fr));for(let ce=0;ce<t;ce++)o[ce*3+2]=-50,i[ce]=kn();let f=new Ut({vertexShader:["attribute vec3 color; attribute float scale, shape; varying vec3 vColor; varying float vShape;","uniform float px;void main(){vColor=color;vShape=shape;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=max(.01,scale*px);}"].join(`
`),fragmentShader:["varying vec3 vColor;varying float vShape;void main(){vec2 p=abs(gl_PointCoord-.5)*2.;","vec2 q=gl_PointCoord-.5;float angle=vShape*3.14-.65;vec2 u=mat2(cos(angle),-sin(angle),sin(angle),cos(angle))*q;","float blade=1.-smoothstep(.045,.135,abs(u.x+u.y*.19));float cut=1.-smoothstep(.31,.52,abs(u.y));","float dotCore=1.-smoothstep(.12,.48,abs(q.x)+abs(q.y));float a=vShape>.82?dotCore:blade*cut;","a*=1.-smoothstep(.78,1.,length(p));if(a<.0001)discard;gl_FragColor=vec4(vColor*1.85,a);}"].join(`
`),transparent:!0,depthWrite:!1,blending:Ii,uniforms:{px:{value:1}}}),u=new Bl(c,f);u.frustumCulled=!1,u.renderOrder=5,n.add(u);let d=0;function p(ce,Ae=qt,P=44,Z=1,J=0,re=null){let q=new ft(Ae);for(let $e=0;$e<P;$e++){let Se=d++%t,L=e()*vi,E=(.6+e()*2.9)*Z,G=i[Se];if(G.set(Math.cos(L)*E,Math.sin(L)*E+J,(e()-.12)*2.8),re){let _e=Math.atan2(re.y,re.x)+(e()-.5)*(re.spread??.92);G.set(Math.cos(_e)*E,Math.sin(_e)*E,e()*.9)}o.set([ce.x,ce.y,ce.z+.1],Se*3);let ge=e()*.62;a.set([q.r*(1-ge)+ge,q.g*(1-ge)+ge,q.b*(1-ge)+ge],Se*3),l[Se]=3+e()*8,h[Se]=e(),s[Se]=r[Se]=.35+e()*.66}c.attributes.color.needsUpdate=c.attributes.shape.needsUpdate=!0}function v(ce,Ae,P,Z,J){p(ce,P,Z,J,0,Ae)}let m=new Zt().setFromPoints([kn(),kn()]),g=new Hs({color:Ct,transparent:!0,opacity:0,depthWrite:!1,blending:Ii}),_=new xo(m,g);_.frustumCulled=!1,n.add(_);let x=0,y=new Ut({uniforms:{tint:{value:new ft},life:{value:0}},vertexShader:"varying vec2 vUv; void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:["varying vec2 vUv;uniform vec3 tint;uniform float life;void main(){","float cross=vUv.y-.5;float r=abs(cross)*2.;float flare=pow(max(0.,1.-r),3.2);float runner=fract(vUv.x*6.-life*2.5);","float stripe=exp(-61.*abs(cross-.14*sin(vUv.x*9.+life*3.)))*(.48+.52*step(.22,runner));","float ribbon=exp(-100.*abs(cross+.30-.08*vUv.x));float taper=pow(max(0.,sin(3.14159*vUv.x)),.22);float a=(flare+stripe*.83+ribbon*.62)*taper*life;","a*=smoothstep(0.,.06,min(vUv.x,1.-vUv.x))*(1.-smoothstep(.82,1.,r));","if(a<.0001)discard;gl_FragColor=vec4(mix(tint,vec3(1.),flare*.8)*2.2,a);}"].join(`
`),transparent:!0,depthWrite:!1,blending:Ii,side:Pn}),T=new sn(new jt(1,1),y);T.renderOrder=4,n.add(T);let b=.38;function w(ce,Ae,P,Z=.3,J=.38){let re=_.geometry.attributes.position;re.setXYZ(0,ce.x,ce.y,ce.z+.12),re.setXYZ(1,Ae.x,Ae.y,Ae.z+.12),re.needsUpdate=!0,g.color.set(P).multiplyScalar(2.2),g.opacity=1,x=b=J,T.position.lerpVectors(ce,Ae,.5),T.position.z+=.14,T.rotation.z=Math.atan2(Ae.y-ce.y,Ae.x-ce.x),T.scale.set(Math.hypot(Ae.y-ce.y,Ae.x-ce.x),Z,1),y.uniforms.tint.value.set(P),y.uniforms.life.value=1;let q=kn();for(let $e=0;$e<13;$e++)p(q.lerpVectors(ce,Ae,$e/12),P,2,.21)}let A=[!1,!0].map(ce=>{let Ae=new Zt,P=new Jn(new Float32Array(12e3*3),3).setUsage(fr),Z=new Jn(new Float32Array(12e3*4),4).setUsage(fr);Ae.setAttribute("position",P),Ae.setAttribute("ink",Z),Ae.setDrawRange(0,0);let J=new sn(Ae,new Ut({uniforms:{inkGain:{value:ce?2.35:1}},vertexShader:`attribute vec4 ink; varying vec4 vInk;
        void main() { vInk=ink; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec4 vInk; uniform float inkGain;
        void main() { gl_FragColor=vec4(vInk.rgb * inkGain, vInk.a);
        #include <colorspace_fragment>
        }`,blending:ce?Ii:Ms,transparent:!0,depthTest:!1,depthWrite:!1,side:Pn,forceSinglePass:!0}));return J.frustumCulled=!1,J.renderOrder=ce?9:8,n.add(J),{geometry:Ae,positions:P,colors:Z,count:0}}),S=new ft,M=kn(),R=kn();function k(ce,Ae=1,P=0,Z=null){let J=Z&&new ln().copy(n.matrixWorld).invert().multiply(Z.matrixWorld),re=Math.cos(P),q=Math.sin(P);return($e,Se,L,E,G=!1,ge=!1)=>{if(E<.005)return;S.set(Se);let _e=A[Number(ge)];function pe(Ze,Ve){J?M.set(Ze,Ve,.18).applyMatrix4(J):M.set(ce.x+Ae*(Ze*re-Ve*q),ce.y+Ae*(Ze*q+Ve*re),ce.z+.31),_e.positions.setXYZ(_e.count,M.x,M.y,M.z),_e.colors.setXYZW(_e.count++,S.r,S.g,S.b,E)}for(let Ze=1;Ze<$e.length&&!(_e.count+6>_e.positions.count);Ze++){let[Ve,Qe]=$e[Ze-1],[pt,ke]=$e[Ze];if(G)Ze>1&&(pe(...$e[0]),pe(Ve,Qe),pe(pt,ke));else{let ot=Math.hypot(pt-Ve,ke-Qe)||1,qe=(Qe-ke)*L/(2*ot),et=(pt-Ve)*L/(2*ot);pe(Ve+qe,Qe+et),pe(Ve-qe,Qe-et),pe(pt+qe,ke+et),pe(Ve-qe,Qe-et),pe(pt-qe,ke-et),pe(pt+qe,ke+et)}}}}function I(ce,Ae,P,Z,J,re){if(Z<=0||Z>1)return;R.lerpVectors(ce,Ae,Z),R.z=Math.max(ce.z,Ae.z);let q=Math.hypot(Ae.x-ce.x,Ae.y-ce.y)/Math.max(.01,re);cd(k(R,re,Math.atan2(Ae.y-ce.y,Ae.x-ce.x)),P,Z,J,q)}let F=Array.from({length:2},()=>{let ce=new Ut({uniforms:{tint:{value:new ft},life:{value:0}},vertexShader:y.vertexShader,fragmentShader:`varying vec2 vUv;uniform vec3 tint;uniform float life;
        void main(){float x=vUv.x;float taper=max(0.,sin(3.14159*x));
        float d=abs(vUv.y-.19-.62*taper);
        float blade=1.-smoothstep(.009,.055*taper+.011,d);
        float glow=exp(-19.*d)*taper;
        float sweep=smoothstep(x-.18,x,.45+2.6*(1.-life));
        float edge=min(min(x,1.-x),min(vUv.y,1.-vUv.y));
        float a=(blade+glow*.55)*life*sweep*taper*smoothstep(0.,.06,edge);
        if(a<.0001)discard;gl_FragColor=vec4(mix(tint,vec3(1.),blade)*1.8,a);}`,transparent:!0,depthWrite:!1,depthTest:!1,blending:Ii}),Ae=new sn(T.geometry,ce);return Ae.renderOrder=7,Ae.visible=!1,n.add(Ae),Ae}),V=0;function H(ce,Ae,P,Z){let J=F[V++%F.length];J.position.copy(ce),J.position.z+=.28,J.rotation.z=Ae,J.scale.set(Z*1.9,Z*.65,1),J.material.uniforms.tint.value.set(P),J.material.uniforms.life.value=1,J.visible=!0}let ae=new Ut({uniforms:{tint:{value:new ft},life:{value:0}},vertexShader:"varying vec2 vUv;void main(){vUv=(uv-.5)*1.25;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:["varying vec2 vUv;uniform vec3 tint;uniform float life;uniform float diamond;void main(){float r=mix(length(vUv),abs(vUv.x)+abs(vUv.y),diamond)*2.;","float angle=atan(vUv.y,vUv.x);float arc=step(.27,fract(angle*1.59+life*.15));float outer=exp(-90.*abs(r-.87))*mix(.22,1.,arc);","float flare=exp(-17.*abs(r-.85));float inner=exp(-124.*abs(r-.70))*arc;","float a=life*(outer+.32*flare+inner*.62)*(1.-smoothstep(.95,1.23,r));","if(a<.0001)discard;gl_FragColor=vec4(tint*2.+.45,a);}"].join(`
`),transparent:!0,depthWrite:!1,blending:Ii});ae.uniforms.diamond={value:0};let z=new sn(new jt(1.25,1.25),ae);z.renderOrder=4,n.add(z);let ie=0,ue=1,Te=Nc.map(ce=>{let Ae=new Zt,P=[],Z=(re,q)=>P.push(ce[re][0]*.105,ce[re][1]*.091,q);for(let re=1;re<ce.length-1;re++)Z(0,.01),Z(re,.01),Z(re+1,.01),Z(0,-.01),Z(re+1,-.01),Z(re,-.01);for(let re=0;re<ce.length;re++){let q=(re+1)%ce.length;Z(re,.01),Z(re,-.01),Z(q,-.01),Z(re,.01),Z(q,-.01),Z(q,.01)}Ae.setAttribute("position",new Rt(P,3)),Ae.computeVertexNormals();let J=new Ss(Ae,new Ws({metalness:.36,roughness:.13,clearcoat:.82,clearcoatRoughness:.09,transparent:!0,opacity:.73,side:Pn,depthWrite:!1,forceSinglePass:!0}),20);return J.frustumCulled=!1,J.visible=!1,n.add(J),J}),Ke=[],Be=new Rn,te=0;function N(ce,Ae){Ke.length=0,te=.88;for(let P of Te){P.visible=!0;for(let Z=0;Z<P.count;Z++){let J=e()*vi,re=1.1+e()*4.2,q=new ft(hd(Ae,Ke.length));P.setColorAt(Z,q),Ke.push({mesh:P,i:Z,p:ce.clone().add(kn((e()-.5)*.57,(e()-.5)*.82,.22)),v:kn(Math.cos(J)*re,Math.sin(J)*re+.55,e()*1.7),r:e()*7,spin:7+e()*13,color:q,s:[.46+e()*1.4,.42+e()*.82,.52+e()*.88]})}P.instanceColor.needsUpdate=!0}}function ye(ce,Ae,P=2.4,Z="ring"){ae.uniforms.diamond.value=+(Z==="diamond"),z.userData.flat=Z==="ground",z.position.copy(ce),z.position.z+=.21,ue=P,ie=.53,ae.uniforms.tint.value.set(Ae)}let fe=[];for(let ce of[Ct,mi,qt]){let Ae=Yr(n,[h0(1.48,2.15,.09,0),h0(1.41,2.08,.08,.005)],ce,.66);Ae.visible=!1,fe.push(Ae)}let Le=0;function Re(ce,Ae,P,Z=Ct,J=!1){Le=.48,fe.forEach((re,q)=>{re.visible=!J||!q,re.userData.active=re.visible,re.material.color.set(q===0?Z:q===1?$t:mi),re.position.copy(ce),re.position.y+=q*.19,re.position.z+=.16+q*.02,re.rotation.z=P+q*.078,re.scale.setScalar(Ae)})}function de(ce,Ae){for(let Z of A){if(Z.geometry.setDrawRange(0,Z.count),Z.count)for(let J of[Z.positions,Z.colors])J.clearUpdateRanges(),J.addUpdateRange(0,Z.count*J.itemSize),J.needsUpdate=!0;Z.count=0}for(let Z of F){let J=Z.material.uniforms.life;J.value=Math.max(0,J.value-ce*3.8),Z.visible=J.value>0}let P=!1;for(let Z=0;Z<t;Z++){if(s[Z]<=0)continue;P=!0,s[Z]-=ce;let J=i[Z],re=Z*3;o[re]+=J.x*ce,o[re+1]+=J.y*ce,o[re+2]+=J.z*ce,J.y-=ce*2.6,J.multiplyScalar(Math.exp(-ce*1.4)),l[Z]=s[Z]>0?(3+h[Z]*10)*Pt(s[Z]/r[Z]*2,0,1):0}if(P&&(c.attributes.position.needsUpdate=c.attributes.scale.needsUpdate=!0),x=Math.max(0,x-ce),g.opacity=x/b,T.visible=x>0,y.uniforms.life.value=Math.sqrt(x/b),ie=Math.max(0,ie-ce),z.visible=ie>0,z.scale.setScalar(ue*(1-(ie/.53)**2)),z.userData.flat&&(z.scale.y*=.35),ae.uniforms.life.value=ie/.53,Le=Math.max(0,Le-ce),fe.forEach((Z,J)=>{Z.visible=Le>0&&Z.userData.active,Z.material.opacity=(.36+J*.12)*Le/.48}),te>0){te=Math.max(0,te-ce);for(let Z of Te)Z.visible=te>0,Z.material.opacity=.73*Math.min(1,te*4);for(let Z of Ke){Z.p.addScaledVector(Z.v,ce),Z.v.y-=ce*3.2,Be.position.copy(Z.p);let J=.88-te,re=Z.r+J*Z.spin;Be.rotation.set(re,Z.i+J*Z.spin*.7,re*.63),Be.scale.set(...Z.s),Be.updateMatrix(),Z.mesh.setMatrixAt(Z.i,Be.matrix),Z.mesh.setColorAt(Z.i,S.copy(Z.color).multiplyScalar(.6+1.54*Bc(re)))}for(let Z of Te)Z.instanceMatrix.needsUpdate=!0,Z.instanceColor.needsUpdate=!0}f.uniforms.px.value=Ae}function Ce(){for(let ce of A)ce.count=0,ce.geometry.setDrawRange(0,0);for(let ce of F)ce.material.uniforms.life.value=0;s.fill(0),l.fill(0),c.attributes.scale.needsUpdate=!0,x=ie=Le=te=0;for(let ce of Te)ce.visible=!1}return{burst:p,beam:w,shock:ye,sparks:v,slash:H,projectile:I,inkAt:k,shatter:N,afterimage:Re,reset:Ce,update:de}}var D0=new Map;function On(n,e,t,i,s,r,o=0){n.save(),n.translate(e,t),n.rotate(o),n.scale(i,s);let a=n.createRadialGradient(0,0,0,0,0,1);for(let[l,h]of r)a.addColorStop(l,h);n.fillStyle=a,n.fillRect(-1,-1,2,2),n.restore()}function Qc(n){if(D0.has(n))return D0.get(n);let e=document.createElement("canvas");e.width=384,e.height=256;let t=e.getContext("2d");if(t.globalCompositeOperation="lighter",n==="impact"){let i=[[0,"#ffffff"],[.2,"#fffaffd8"],[.54,"#e8ddff64"],[1,"#d7cfff00"]],s=[[0,"#ffffff"],[.28,"#fffffff2"],[.66,"#fff8ff5a"],[1,"#ffffff00"]];On(t,192,128,152,120,i),On(t,192,128,191,15,s,-.07),On(t,192,128,98,7,s,-.92),On(t,192,128,48,45,s)}else if(n==="curse"){t.globalCompositeOperation="source-over";let i=[[0,"#180630e0"],[.46,"#391368a8"],[.78,"#551c914d"],[1,"#260a4700"]],s=[[0,"#4c145acc"],[.52,"#7d207c70"],[1,"#310a4400"]];On(t,192,242,204,56,i),On(t,118,232,134,48,s,-.14),On(t,266,232,134,48,s,.14);for(let r of[-1,1]){let o=192+r*168;On(t,o,142,54,130,i),On(t,o-18*r,206,56,74,s,r*.22),On(t,o-10*r,76,40,74,i,-r*.15)}On(t,192,10,174,24,[[0,"#300f5988"],[.65,"#3b146e38"],[1,"#20083c00"]])}else if(n==="curseGlow"){let i=[[0,"#9e5eff96"],[.44,"#7030ec4c"],[1,"#4f1db800"]],s=[[0,"#e62e8a7e"],[.48,"#a41c6438"],[1,"#68104000"]];On(t,192,238,172,42,i),On(t,192,248,128,28,s);for(let r of[-1,1]){let o=192+r*166;On(t,o,152,34,106,i,r*.06),On(t,o-12*r,196,26,62,s,r*.18),On(t,o-6*r,94,22,58,i,-r*.12)}}else{let i=n==="buff",s=i?qt:mi,r=i?"#ff9a19":"#884bff",o=[[0,s+"c0"],[.43,r+"85"],[1,r+"00"]],a=[[0,i?"#fff5c5":"#ffc4fc"],[.28,s+"cb"],[1,s+"00"]];On(t,192,128,186,76,[[0,s+"46"],[.65,s+"24"],[1,s+"00"]]);for(let l of[-1,1]){let h=192+l*143;On(t,h,130,44,117,o),On(t,h,128,10,109,a,l*.035),On(t,h-l*18,142+l*12,5,66,o,l*.08),On(t,h+l*6,112,21,33,a)}}return D0.set(n,e),e}function k0(n){let e=new ei(Qc(n));return e.colorSpace=Cn,new nn({map:e,transparent:!0,depthWrite:!1,blending:n==="curse"?Ms:Ii,toneMapped:!1})}var m5=2.04,g5=1.43,Id=n=>n==="curse"||n==="curseGlow"?[1.62,2.24]:[m5,g5];function Xx(n,e,t){return{y:(n==="buff"?1:-1)*(t?-.05:-.74+1.52*e),opacity:t?.6:Math.min(1,.32+e*6,(1-e)*4)}}function F0(n,e,t,i,s,r,o,a=0){if(e==="curse"){let[f,u]=Id("curse"),d=i?.85:.74+.26*Math.sin(a*5.2);n.save(),n.scale(s/1.55,r/2.17),n.globalCompositeOperation="source-over",n.globalAlpha*=o,n.drawImage(Qc("curse"),-f/2,-u/2,f,u),n.globalCompositeOperation="lighter",n.globalAlpha*=d,n.drawImage(Qc("curseGlow"),-f/2,-u/2,f,u),n.restore();return}let l=Xx(e,t,i),[h,c]=Id(e);n.save(),n.scale(s/1.55,r/2.17),n.globalCompositeOperation="lighter",n.globalAlpha*=l.opacity,n.drawImage(Qc(e),-h/2,-l.y-c/2,h,c),n.restore()}function U0(n,e,t,i,s,r=0){let o=e==="curse",a=n.userData.statusInk??={};if(o){let c=s>.005;if(!c&&!a.curse&&!a.curseGlow)return;for(let[f,u,d,p]of[["curse",7,.1,1],["curseGlow",10,.13,i?.85:.74+.26*Math.sin(r*5.2)]]){let v=a[f];if(!v){if(!c)continue;v=a[f]=new sn(new jt(...Id(f)),k0(f)),n.add(v),v.renderOrder=u}v.visible=c,v.position.set(0,0,d),v.material.opacity=s*p}return}let l=a[e];l||(l=a[e]=new sn(new jt(...Id(e)),k0(e)),n.add(l),l.renderOrder=12);let h=Xx(e,t,i);l.visible=t<1,l.position.set(0,h.y,.12),l.material.opacity=h.opacity}function qx(n,e,t,i,s){n.save(),n.globalCompositeOperation="lighter",n.globalAlpha*=s,n.drawImage(Qc("impact"),e-i/2,t-i/3,i,i*2/3),n.restore()}function Yx(n,e,t,i,s,r){let o=n.impactLight;!o&&r>0&&(o=n.impactLight=new sn(new jt(1,2/3),k0("impact")),o.material.depthTest=!1,o.renderOrder=18,n.board.add(o)),o&&(o.visible=r>0,o.material.opacity=r,o.position.set(e,t,i),o.scale.setScalar(s))}var Ld=240,al=145,eh=.36,th=1.15,v5=[{start:.2,height:3.1,speed:1,drift:-.72,arc:.29,spin:-.44,restitution:.25,exitDelay:.025},{start:.36,height:3.9,speed:4,drift:.46,arc:-.43,spin:.29,restitution:.16,exitDelay:.066},{start:.245,height:4.35,speed:2,drift:.82,arc:.15,spin:.53,restitution:.22,exitDelay:0},{start:.32,height:2.85,speed:2,drift:-.32,arc:-.31,spin:-.24,restitution:.31,exitDelay:.042},{start:.43,height:4.65,speed:3,drift:-.19,arc:.18,spin:.19,restitution:.17,exitDelay:.012}];function x5(n){let{start:e,height:t,speed:i,drift:s,arc:r,spin:o,restitution:a,exitDelay:l}=n,h=Math.sqrt(i*i+2*al*t),c=(h-i)/al,f=e+c,u=[],d=[],p=f,v=h*a;for(let m=0;m<=Math.ceil(th*Ld);m++){let g=m/Ld,_=Math.max(0,g-e),x=g-f,y=x>=0,T,b,w=Math.max(0,1-_/c);if(!y)T=t-i*_-.5*al*_*_,b=o*w;else{for(;v>.35&&g>=p+2*v/al;)p+=2*v/al,v*=a;let S=g-p;T=v>.35?Math.max(0,v*S-.5*al*S*S):0,b=-o/c/31*Math.sin(31*x)*Math.exp(-21*x)}let A=w*w;if(u.push({visible:g>=e,landed:y,distance:T,x:s*A,y:r*A,roll:b,pitch:-.42*b,yaw:.65*b,flash:y?Math.max(0,1-x/.115):0,recoil:y?Math.sin(x*42)*Math.exp(-19*x):0}),m<=Math.ceil(eh*Ld)){let S=Math.max(0,g-l);d.push({x:-(1.65+s*.6)*S-4*S*S,y:(4.1+r)*S-1.9*S*S,roll:(o*4.2+.36)*S})}}return{arrival:u,departure:d}}var $x=v5.map(x5);function ll(n,e){let t=ls(n.map(r=>r.id).join("|")),i=t%4,s=t&4?1:3;return n.map((r,o)=>{if(o===e)return $x[4];let a=$x[i];return i=(i+s)%4,a})}function Kx(n,e){return n[Math.min(n.length-1,Math.max(0,Math.round(e*Ld)))]}var Dd=(n,e)=>Kx(e.departure,n),eo=(n,e)=>Kx(e.arrival,n);var ms=(n,e,t)=>Math.max(0,Math.min(1,(n-e)/(t-e))),Mr=n=>n*n*(3-2*n),jo=-1.19;function kd(n,e){let t=Mr(ms(n,.02,.29)),i=ms(n,.285,.54),s=e?ms(n,.58,.815):0,r=Mr(ms(n,.8,.95)),o=Mr(ms(n,.285,.38))*(1-r),a=i*i*(2.35-1.35*i),l=Math.sin(s*Math.PI);return{charge:t,head:a,second:s,aftershock:l,release:r,strength:o,pilot:Mr(ms(n,.22,.38)),tail:.96*r*r,spread:.57+.43*Mr(ms(n,.32,.54))+.23*l,exposure:Mr(ms(n,.035,.25))*(1-r),lift:-.065*t*(1-Mr(ms(n,.285,.37)))+(.34*Mr(ms(n,.3,.49))+.11*l)*(1-Mr(ms(n,.69,.95)))}}var y5=`varying vec2 inkUV;
void main(){inkUV=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,_5=`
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
}`,M5=`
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
}`,b5=`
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
}`,S5=`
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
}`;function N0(n,e,{smoke:t=!0}={}){let i=Object.fromEntries(["clock","charge","head","tail","pilot","second","exposure","strength","spread","release","overdrive"].map(f=>[f,{value:0}]));i.smokeOpacity={value:Number(t)};function s(f,u=y5){return new Ut({vertexShader:u,fragmentShader:f,uniforms:i,transparent:!0,depthWrite:!1})}let r=n(new jt(1,1),s(b5)),o=n(new cr(1,1,1,40,22,!0),s(M5,_5)),a=n(new jt(1,1),s(S5));a.position.set(0,jo,.12);let l=Array.from({length:e?3:2},(f,u)=>{let d=n(new Dr(1,.024,6,72),new nn({color:u===1?16762880:16770967,transparent:!0,depthWrite:!1}));return d.rotation.x=1.32,d});function h(f,u,d,p){i.clock.value=f;for(let x of["charge","head","tail","pilot","second","exposure","strength","spread","release"])i[x].value=u[x];i.overdrive.value=u.aftershock;let v=(e?1.13:1)*(p?.52:1);i.smokeOpacity.value=Number(t&&!p),o.position.set(0,jo,-.61),o.scale.set(v,d,.38),o.visible=u.head>.001&&u.strength>.001;let m=.68;r.position.set(0,jo+(d-m)/2,-.99),r.scale.set(p?1.52:v*5.7,d+m,1),r.visible=u.exposure>.001;let g=v*(2.85*u.charge+.52*u.strength+.28*u.aftershock),_=p?Math.min(1.52,g):g;a.scale.set(_,_*.235,1),l.forEach((x,y)=>{let T=[.285,.423,.62][y],b=ms(f,T,T+(y===2?.2:.3));if(x.visible=b>0&&b<1,!x.visible)return;let w=v*(.46+.75*Math.sin(b*1.9));x.position.set(0,jo+d*b*b,-.45),x.scale.set(w,w*.73,w),x.material.opacity=Math.min(1,b*8,(1-b)*5)*.86})}function c(){for(let f of[r,o,a,...l])f.visible=!1}return{draw:h,hide:c}}var B0=n=>Math.max(0,Math.min(1,n)),gs=(n,e,t)=>B0((n-e)/(t-e)),Jo=n=>n*n*(3-2*n),Zx=1.5,w5=1.2,jx=.3,O0=.92,Qx=.95,to=n=>n.isNew??n.gain==="new",js=n=>!!(n.didFoilUpgrade||to(n)&&n.drawnIsFoil),z0=n=>!!(n.didLimitBreak&&js(n));function T5(n){if(z0(n))return[["cutin",O0],["double",1.68]];let e=[];return to(n)&&e.push(["new",.82]),n.didLimitBreak&&e.push(["ascend",Qx]),js(n)&&e.push(["foil",1.65]),e}function V0(n,e){let t=n.statStages,i=e==="foil";return{fromAtk:i?t.afterBreakAtk:t.beforeAtk,fromHp:i?t.afterBreakHp:t.beforeHp,toAtk:i||e==="double"?t.finalAtk:t.afterBreakAtk,toHp:i||e==="double"?t.finalHp:t.afterBreakHp}}function Jx(n,e,t,i){let s=n.card,r=e==="double",o=e==="foil"||r,a=e==="ascend"||r,l=e==="new",h=e==="cutin",c=o?gs(t,r?.24:.18,r?.84:.72)**1.75:+!n.hasFoil,f=s.statStages,{fromAtk:u,fromHp:d,toAtk:p,toHp:v}=V0(s,e),m=Jo(gs(t,.3,r?.68:.74)),g=Jo(gs(t,r?.68:.54,1.2)),_=o?g:a?m:0,x=r?f.afterBreakAtk:u,y=r?f.afterBreakHp:d,T=u+(x-u)*m+(p-x)*_,b=d+(y-d)*m+(v-y)*_,w=a?kd(t,s.isMaxBreakNow):null,A=l?Math.sin(Math.PI*gs(t,0,.53)):0,S=a?Math.max(0,1-Math.abs(t-.32)/.065):0,M=Jo(gs(t,.285,.35))*(1-Jo(gs(t,.4,.95))),R=o?Jo(gs(t,.18,.66))*(1-Jo(gs(t,1.2,i))):0,k=o?gs(t,.85,i):0,I=h?Jo(gs(t,0,.24)):0;return{phase:e,t,length:i,sweep:c,pillar:w,impact:S,charge:I,level:s.didLimitBreak&&(!a||t<.49)?s.prevBreakLevel:s.newBreakLevel,showFoil:o?t>=(r?.68:.57):!!(s.isFoil&&!n.hasFoil),atk:Math.round(T),hp:Math.round(b),statRoll:(o||a)&&(p>u||v>d)?{atk:T,hp:b,progress:_}:null,ascend:a?gs(t,.3,.94):0,newPulse:l?gs(t,0,.62):0,lift:(w?.lift??0)+.23*A-.095*I,depth:.42*A+(a?.53*M-.13*w.charge*(1-M)*(1-w.release):0)+.24*R-.16*I,rock:Math.sin(k*Math.PI*2)*.4*Math.sin(Math.PI*k)**.22,push:.065*R+.045*S,shake:.026*S+(l&&["SR","SSR","UR"].includes(s.rarity)?.015*A:0),compact:n.compact,multiCard:n.multiCard}}var Fd=class{constructor({flip:e,frame:t,phase:i,settle:s,done:r}){Object.assign(this,{flip:e,frame:t,phase:i,settle:s,done:r}),this.tracks=[],this.sweeping=!1}get active(){return this.tracks.length>0}setSweeping(e){if(this.sweeping=e,e)return;let t=performance.now();for(let i of this.tracks)i.breakOnly&&!i.current&&(i.start=Math.max(i.start,(t-i.origin)/1e3))}play(e,{compact:t=!1,manual:i=!1,multiCard:s=e.length>1,reduced:r=!1,append:o=!1}={}){o||this.finish();let a=this.active,l=performance.now(),h=0,c=e.map(({card:v,index:m})=>{let g=T5(v),_=g.length===0,x=_||g.length===1&&g[0][0]==="new";return{card:v,index:m,origin:l,sequence:g,compact:t,manual:i,multiCard:s,ordinaryFlip:_,quickCascade:x,hasFoil:js(v),cutIn:g[0]?.[0]==="cutin",breakOnly:g[0]?.[0]==="ascend",flipAt:t&&x?h++*.055:0,flipped:!1,current:null}}),f=0;for(let v of c){t&&!v.quickCascade&&(v.flipAt=(h?(h-1)*.055+.3:0)+f++*.115),v.rate=t?.6:1;let m=i||v.ordinaryFlip?0:v.hasFoil&&v.card.foilRevealMode==="reversal"?.32:.15;v.start=v.flipAt+m}let u=-1/0,d=-1/0;for(let v of this.tracks)v.finished||(v.cutIn&&(u=Math.max(u,v.origin+(v.start+O0*v.rate)*1e3)),v.current==="ascend"&&(d=Math.max(d,v.origin+(v.start+Qx*v.rate*Zx)*1e3)));for(let v of c)v.cutIn&&(v.start=Math.max(v.start,(Math.max(u,d)-v.origin)/1e3),u=v.origin+(v.start+O0*v.rate)*1e3);this.tracks.push(...c);for(let v of this.tracks)v.breakOnly&&!v.current&&(v.start=Math.max(v.start,(u-v.origin)/1e3));if(r){this.finish();return}if(a){for(let v of c)this.advance(v,0);return}let p=v=>{for(let m of this.tracks)m.cutIn&&this.advance(m,(v-m.origin)/1e3);for(let m of this.tracks)m.cutIn||this.advance(m,(v-m.origin)/1e3);this.tracks.every(m=>m.finished)?this.finish(!1):this.raf=requestAnimationFrame(p)};p(l)}advance(e,t){if(e.finished||t<e.flipAt)return;if(e.flipped||(e.flipped=!0,this.flip(e)),!e.sequence.length){this.settle(e),e.finished=!0;return}let i=t-e.start;if(i<0||this.sweeping&&e.breakOnly&&!e.current){this.frame(e,{...Jx(e,"waiting",0),atk:e.card.statStages.beforeAtk,hp:e.card.statStages.beforeHp,level:e.card.prevBreakLevel});return}for(let[s,r]of e.sequence){let o=s==="ascend"||s==="foil",a=o||s==="double",l=r*e.rate*(o?Zx:1),h=l+(a?w5+jx:0);if(i<h){let c=r*B0(i/l);e.current!==s&&(e.current=s,this.phase(e,s,l/r));let f=Jx(e,s,c,r);a&&(f.statOpacity=B0((h-i)/jx)),this.frame(e,f);return}i-=h}this.settle(e),e.finished=!0}finish(e=!0){if(!this.active)return!1;cancelAnimationFrame(this.raf);for(let t of this.tracks)e&&this.flip(t,!0),t.finished||this.settle(t,e);return this.tracks=[],this.done(),!0}};var Oi={width:1.65,height:2.34};function Ud(){let n=0,e=0,t=0,i=.3,s=!1;return{open(r,o){n=r-o*1.45,this.select(r)},select(r){e=n,t=r,i=0,s=!1},drag(r){s=!0,n=t-r},update(r,o){o?n=t:s||(i=Math.min(.3,i+r),n=bn(e,t,Qt(i/.3)))},slot(r){let o=r-n,a=Math.min(2,Math.abs(o));return{x:o*.67,y:-a*.032,z:-a*.44,yaw:-Pt(o,-1,1)*.15,roll:-Pt(o,-1,1)*.105,scale:1-a*.125}}}}function br(n,e,t,i,s=0){let r=Math.cos(s),o=Math.sin(s);return(a,l,h,c,f=!1,u=!1)=>{if(!(c<.005)){n.save(),n.translate(e,t),n.transform(i*r,-i*o,-i*o,-i*r,0,0),n.globalAlpha*=Math.min(1,c),n.beginPath();for(let[d,[p,v]]of a.entries())d?n.lineTo(p,v):n.moveTo(p,v);if(f)n.fillStyle=l,n.fill();else{if(n.strokeStyle=l,u){let d=n.globalAlpha;n.globalAlpha=d*.3,n.lineWidth=h+.033,n.stroke(),n.globalAlpha=d}n.lineWidth=h,n.stroke()}n.restore()}}}function A5(n,e,t,i,s,r,o,a,l,h,c,f){let{t:u,flight:d,after:p,recovery:v}=l,m=t.x-e.x,g=t.y-e.y,_=Math.atan2(g,m),x=a.cue==="melee"&&a.actorClass==="shielder",y=a.type==="dodge",T=h*(e.scale??1),b=md({x:e.x,y:-e.y},{x:t.x,y:-t.y},T,a.cue,{x:i.x,y:-i.y,scale:h*f.scale},o);b.y*=-1;let w=Math.atan2(b.y-t.y,t.x-b.x),A=e;if(!c){let R=r.filter(Boolean);if(R.length&&u>0&&u<.7){A={x:R.reduce((ae,z)=>ae+z.x,0)/R.length,y:R.reduce((ae,z)=>ae+z.y,0)/R.length-h*.28};let H=Math.sin(Math.PI*Math.min(1,u/.7));r.forEach((ae,z)=>{if(!ae)return;let ie=Math.max(.55,ae.scale)*h;dd(br(n,ae.x,ae.y,ie),(A.x-ae.x)/ie,(ae.y-A.y)/ie,u,H,z)})}let k=h*(f.scale??1),I=x?"shield":a.type!=="burst"&&["magic","phase","reflect"].includes(a.cue)&&a.cue,F=I==="phase"&&a.casts?.some(H=>H.actor===a.actor)&&l.castProgress>=.42;if(I&&(u<gn||I==="phase"&&p<.32)){let H=Math.max(F?Pt((l.castProgress-.42)/.58,0,1)*.72:0,Pt((u-.02)/(li-.02),0,1)),ae=p>0?Pt(1-p/.32,0,1)*(1-d*.58):1-d*.58,z=I==="phase"?H*ae:(x?Pt((u-li)*12,0,1):.38*l.castProgress+.62*l.brace)*(1-d*.58),ie=a.cue==="phase"?Math.max(.62*k,Math.min(k*1.15,(o+b.y)*2.35)):T,ue=a.cue==="magic"?w:x?-.18*Math.sign(m):0;z>.01&&ld(br(n,b.x,b.y,ie,ue),I,Math.max(l.castDrift,Math.min(1,u/li)),z)}if(u<=gn&&d>0&&a.type!=="burst"&&["ranged","magic","phase","reflect"].includes(a.cue)){let H=b.x+(t.x-b.x)*d,ae=b.y+(t.y-b.y)*d,z=a.cue==="phase"?k:T,ie=Math.hypot(t.x-b.x,t.y-b.y)/Math.max(.01,z);cd(br(n,H,ae,z,w),a.cue,d,a.heavy,ie)}if((a.cue==="ranged"||a.cue==="reflect")&&u>=li&&u<gn+.035){let H=Math.min(1,(u-li)/(.035+gn-li)),ae=(.2+H*.52)*T;n.save(),n.globalAlpha=(1-H)*.86,n.strokeStyle=a.cue==="reflect"?Qr:_r,n.lineWidth=h*.023,n.beginPath(),n.ellipse(b.x,b.y,ae,ae*.61,_+Math.PI/2,0,vi),n.stroke(),n.restore()}let V=y?i:e;if((y||a.cue==="phase")&&u>=.18&&u<.59){n.save(),n.translate(V.x,V.y),n.rotate(V.roll??-.08),n.globalAlpha=(y?.66:.36)*(1-(u-.18)/.41),n.strokeStyle=y?"#b29bff":Ct,n.lineWidth=h*.036;let H=h*(V.scale??1);n.strokeRect(-H*.76,-H*1.08,H*1.52,H*2.16),n.strokeStyle=$t,n.lineWidth=h*.013,n.strokeRect(-H*.71,-H*1.03,H*1.42,H*2.06),n.restore()}}let S=a.cue==="status"&&a.statusEffects?.some(R=>R.kind==="debuff");if(u<gn||p>=1||a.cue==="status"&&a.statusEffects?.length&&!S)return;if(!c&&a.ko&&v>0){E5(n,i,s,h,v,f);return}let M=a.quiet&&!(a.type==="assist"&&a.ward)&&!S?e:t;if(!c&&!y&&!S&&pd(br(n,M.x,M.y,h*(f.scale??1)),a,p,-_),n.save(),n.translate(M.x,M.y),n.scale(h,h),n.globalAlpha=(1-p)*(c?.42:S?.86:.94),n.strokeStyle=S?Ct:a.tint,n.lineWidth=.033,!y||x&&!c){let R=(y?.14:S?.26:.21)+(y||a.cue==="ranged"?.57:S?.88:.95)*p;if(n.beginPath(),(a.cue==="phase"||a.cue==="reflect")&&!a.quiet||S)for(let k of[R,R*(S?.72:.78)])n.moveTo(k,0),n.lineTo(0,k),n.lineTo(-k,0),n.lineTo(0,-k),n.closePath();else n.ellipse(0,0,R,x?R*.36:R,0,0,vi);if(n.stroke(),S&&!c){let k=.18+.64*p;n.save(),n.rotate(.42+p*.7),n.strokeStyle=mi,n.lineWidth=.024,n.beginPath(),n.moveTo(k,0),n.lineTo(0,k),n.lineTo(-k,0),n.lineTo(0,-k),n.closePath(),n.stroke(),n.restore()}}if(!c&&a.type==="burst"){let R=t.x-A.x,k=t.y-A.y,I=Math.hypot(R,k)/h;n.save(),n.rotate(Math.atan2(k,R));let F=n.createLinearGradient(-I,0,0,0);F.addColorStop(0,"#a977ff20"),F.addColorStop(.42,Bi),F.addColorStop(1,ti),n.globalAlpha*=Math.max(0,1-p*5),n.strokeStyle=F,n.lineWidth=.23,n.beginPath(),n.moveTo(-I,0),n.lineTo(0,0),n.stroke(),n.strokeStyle="#fffad0",n.lineWidth=.055,n.beginPath(),n.moveTo(-I,0),n.lineTo(0,0),n.stroke(),n.restore()}if(!c&&!a.quiet&&a.cue==="melee"&&!x){n.save(),n.rotate(_-.54),n.scale(y?.73:1,y?.73:1);for(let R=0;R<(a.heavy&&!y?2:1);R++)n.rotate(R*1.4),n.beginPath(),n.moveTo(-.94,.17),n.quadraticCurveTo(-.18,-.64,.98,-.14),n.quadraticCurveTo(-.12,-.4,-.94,.17),n.fillStyle=R?a.edgeTint:a.tint,n.fill();n.restore()}if(!c&&(!a.quiet||a.cue==="heal"||S)){let R=S||a.cue==="phase"&&!y&&!a.quiet,k=y?5:S?14:a.shieldBroken||x||a.dotType==="mine"?24:R?20:15;for(let I=0;I<k;I++){let F=R?-Math.PI/2+Math.sin(I*3.7+p*4.2)*.72:a.cue==="heal"||a.dotType==="burn"?-Math.PI/2+Math.sin(I*4)*.48:x||a.cue==="dot"?I*2.4:_+Math.sin(I*4)*(a.cue==="ranged"?.18:.53),V=(R?.16:.13)+p*(y?.45:R?.82+I%5*.28:.76+I%5*.26);n.save(),n.rotate(F),n.translate(V,0),n.fillStyle=R?I%2?Ct:mi:I%3?a.tint:a.edgeTint,n.beginPath(),n.moveTo(-.15,0),n.lineTo(.09,-.02),n.lineTo(.14,.016),n.fill(),n.restore()}}n.restore()}function E5(n,e,t,i,s,r){n.save();let o=Math.max(0,1-s/.72);for(let a=0;a<60;a++){let l=a*2.399963,h=(.31+a%11*.18)*s*2.8,c=e.x+Math.cos(l)*i*h,f=e.y+i*(Math.sin(l)*h+s**2*1.7),u=i*(.028+a%7*.009);n.save(),n.translate(c,f);let d=l+s*(a%2?36:-28),p=Bc(d+a);n.rotate(d),n.scale(1,.13+.87*Math.abs(Math.cos(d+a))),n.beginPath();let v=Nc[a%Nc.length];n.moveTo(v[0][0]*u,v[0][1]*u);for(let[m,g]of v.slice(1))n.lineTo(m*u,g*u);n.closePath(),n.globalAlpha=o*(.28+.47*p),n.fillStyle=hd(r,a),n.fill(),n.globalAlpha=o*(.51+.43*p),n.strokeStyle=p>.38?"#ffffff":jr,n.lineWidth=i*.008,n.stroke(),n.restore()}if(s<.7)for(let a=1;a<=12;a++){let l=.012*a,h=Math.max(0,s-l)/s;n.globalAlpha=(1-a/13)*(1-s/.7)*(.52+.48*Bc(s*30+a)),n.fillStyle=a%3?od:"#ffffff";let c=e.x+(t.x-e.x)*h+Math.sin(a*7)*i*.19,f=e.y+(t.y-e.y)*h+Math.cos(a*9)*i*.15;n.beginPath(),n.moveTo(c-i*.02,f),n.lineTo(c+i*.024,f-i*.01),n.lineTo(c+i*.013,f+i*.013),n.fill()}n.restore()}function C5(n,e,t,i,s,r,o,a,l){let h=a?i*2.08:t+i*.36,c=i*(o?.72:.64)*(a?.48:1);if(n.save(),n.translate(e,t),l&&!a){let d=n.createRadialGradient(0,0,0,0,0,c*2.6);d.addColorStop(0,"#17122bc7"),d.addColorStop(.55,"#17122ba6"),d.addColorStop(1,"#17122b00"),n.save(),n.translate(0,-h*.52),n.scale(1,h/(c*2.6)),n.globalAlpha=r.exposure*(.5+.5*r.strength),n.fillStyle=d,n.fillRect(-c*2.6,-c*2.6,c*5.2,c*5.2),n.restore()}let f=h*r.head,u=h*r.tail;if(n.globalAlpha=r.exposure,n.strokeStyle="#fff4a4",n.lineWidth=Math.max(1,i*.009),n.beginPath(),n.moveTo(0,-u),n.lineTo(0,-h*r.pilot),n.stroke(),f>u&&r.strength>.001){let d=c*r.spread,p=n.createLinearGradient(-d,0,d,0),v=[[0,"#6d38ff00"],[.045,"#8a5cff38"],[.15,"#ffb80068"],[.37,"#ffcf7359"],[.48,"#ffebadcc"],[.52,"#fffdf0dc"],[.64,"#ffde9577"],[.84,"#fbb54044"],[.95,"#6d38ff2e"],[1,"#6d38ff00"]];for(let[m,g]of v)p.addColorStop(m,g);n.save(),n.beginPath(),n.moveTo(-d,-u),n.lineTo(-d,-Math.max(u,f*.84)),n.quadraticCurveTo(-d*.92,-f*.94,0,-f),n.quadraticCurveTo(d*.92,-f*.94,d,-Math.max(u,f*.84)),n.lineTo(d,-u),n.closePath(),n.clip(),n.globalAlpha=r.strength,n.fillStyle=p,n.fillRect(-d,-f,d*2,f-u),n.strokeStyle="#fff6cbb3",n.lineWidth=Math.max(1,i*.025);for(let m of[0,Math.PI]){n.beginPath();for(let g=0;g<=32;g++){let _=u+(f-u)*g/32,x=d*.92*Math.sin(_/h*9-s*14+m);g===0?n.moveTo(x,-_):n.lineTo(x,-_)}n.stroke()}n.strokeStyle="#fff4b5",n.lineWidth=i*.012;for(let m=0;m<9;m++){let g=(m/9+s*2.9)%1,_=d*Math.sin(m*2.4+g*3);n.beginPath(),n.moveTo(_,-f*g),n.lineTo(_+d*.035,-f*g+i*.32),n.stroke()}n.restore()}if(r.aftershock>.001){n.globalAlpha=r.aftershock,n.strokeStyle="#fff4bc",n.lineWidth=Math.max(1,i*.022);for(let d of[-1,1]){n.beginPath(),n.moveTo(d*c*.46,0);for(let p=1;p<=14;p++){let v=r.second*p/14;n.lineTo(d*c*(.46+1.06*Math.pow(v,.73)),-h*v)}n.stroke()}}n.strokeStyle="#ffdc6a",n.lineWidth=Math.max(1,i*.01),n.globalAlpha=r.exposure;for(let d of[.77,1,1.38])n.beginPath(),n.ellipse(0,0,d*c*r.charge,d*c*.205*r.charge,0,0,Math.PI*2),n.stroke();for(let d of o?[.285,.423,.58]:[.285,.423]){let p=Pt((s-d)/(d===.58?.2:.3),0,1);if(p<=0||p>=1)continue;n.globalAlpha=Math.sin(p*Math.PI),n.strokeStyle=d===.423?qt:"#fff4b3";let v=c*(.46+.75*Math.sin(p*1.9));n.beginPath(),n.ellipse(0,-h*p*p,v,v*.19,0,0,Math.PI*2),n.stroke()}for(let[d,p]of["#ffdb68","#8f5cff"].entries()){let v=Pt((s-.285-d*.035)/.43,0,1);if(v===0||v===1)continue;let m=c*Math.sqrt(v)*(a?1.4:1.8+.3*d),g=-i*.68;n.globalAlpha=(1-v)*.86,n.strokeStyle=p,n.beginPath(),n.moveTo(-m,g),n.lineTo(0,g-m),n.lineTo(m,g),n.lineTo(0,g+m),n.closePath(),n.stroke()}n.restore()}function R5(n,e,t,i,s,{phase:r,t:o,charge:a,multiCard:l}){let h=r==="new",c=r==="cutin",d=Pt((o-(h||c?.035:r==="double"?.32:.48))/(h?.65:c?.885:1.08),0,1);if(d===0||d===1||r==="ascend"||r==="waiting")return;let p=h?["#ffe64d","#ccff00","#8f5cff","#fff9c7"]:["#ffc971","#ff83cc","#b899ff","#f8fbff"];n.save(),n.translate(e,t),l&&n.scale(h?.49:.45,h?.54:.65),n.globalAlpha=Math.sin(d*Math.PI)**.65;let v=i*(.47+.31*Math.sqrt(d)),m=h?20+s*3:c?18:28;for(let g=0;g<m;g++){let _=g*37%101/101,x=g*2.39996+(c?a*2+o*3:0),y=c?i*(.81-.37*d)*(.6+.5*_):v*(.75+.65*_),T=c?i*(.6-_*.77):h?0:(g%2?1:-1)*i*.24*d;is(n,Math.cos(x)*y+T*.35,Math.sin(x)*y*1.26+T,i*(.014+.028*_),p[g%4])}if(n.lineWidth=Math.max(1,i*.012),h){let g=v*1.4,_=v*.15;n.strokeStyle=p[0],n.shadowColor=p[2],n.shadowBlur=i*.06,n.beginPath(),n.moveTo(-v+_,-g),n.lineTo(v-_,-g),n.lineTo(v,-g+_),n.lineTo(v,g-_),n.lineTo(v-_,g),n.lineTo(-v+_,g),n.lineTo(-v,g-_),n.lineTo(-v,-g+_),n.closePath(),n.stroke()}else{let g=n.createLinearGradient(-v,v,v,-v);p.forEach((_,x)=>g.addColorStop(x/3,_)),n.strokeStyle=g,n.beginPath(),n.ellipse(0,c?i*.68:0,v*.91,v*(c?.19:.89),0,0,vi),n.stroke(),c||is(n,0,0,v*.51*(1-d),"#fff7e5")}n.restore()}function H0(n,e){let t=n.getContext("2d"),i="",s=null,r=0,o=0,a=0,l=0,h=0,c=[],f=[],u=[],d=0,p=null,v=new Set,m=!1,g=0,_=-1,x=[],y=new Map,T=null,b=null,w=null,A=[],S=[],M=new Map,R=new Map,k,I=[],F=[],V,H,ae=0,z,ie,ue=new Path2D("M-.93 -1.3H.66L.87 -1.1V1.12L.62 1.47 -1.12 1.5 -1.31 1.29 -1.32 -.99 -1.08 -1.12Z"),Te=new Map,Ke=new Map,Be=new Map,te=Ud(),N=!1,ye=0,fe=0,Le=0,Re=0,de=!1,Ce=null,ce=!1,Ae=null,P=new Set,Z=new Map,J=Y=>Y?.rock??0,re=(Y=!1)=>{if(w=null,!Y&&H){for(let we of H.sheets)we?.dispose();H=null}y.clear(),P.clear(),Z.clear(),k=null;for(let we of I)we.sheet.dispose();I=[],m=!1;for(let we of f)we?.dispose();f=[],ie=null,c=[]};function q(Y,we){if(H?.mode!==Y||H.key!==we)return!1;let De=H;return H=null,re(),f=De.sheets,!0}function $e(Y,we,De,me,Me,je=0){if(me<=0||De===4)return;t.save(),t.translate(-Y/2,-we/2),t.scale(Y/640,we/896),t.save(),wi(t,640,896,me);let Fe=De===1?t.createLinearGradient(0,896,640,0):t.createLinearGradient(0,0,640,896);if(De===3)Fe.addColorStop(0,"#c2b9dd"),Fe.addColorStop(.5,"#fff8e8"),Fe.addColorStop(1,"#a9dce8");else if(De===1){let ne=Pt(.5-je*.45,.16,.84);Fe.addColorStop(ne-.12,"#9fbbdc30"),Fe.addColorStop(ne,"#cad9ee"),Fe.addColorStop(ne+.12,"#b4a7d630")}else Fe.addColorStop(0,"#bde9fd"),Fe.addColorStop(.51,"#fff3cb"),Fe.addColorStop(1,"#edccff");let Oe=De===3?.28:De===1?.58:.34;t.globalAlpha=Me&&De!==1?.62+.25*Math.sin(o*3):Oe,t.strokeStyle=Fe,t.lineWidth=De===1?1.6:Me?3.5:De===3?1.8:2.2;let D=De===2||De===3;if(D?Tv(t,De,Fe):t.strokeRect(9,9,622,878),t.globalAlpha=1,De===3){let ne=["#d8f4ff","#f3e8ff","#ffeec8","#ffd8f0"];for(let Q=0;Q<18;Q++){let se=72+Q*211%496,Ee=108+Q*277%680,Xe=.5+.5*Math.cos(Q*2.7+o*1.3),he=.9+1.6*Xe;t.globalAlpha=.14+.32*Xe**3,is(t,se,Ee,he,ne[Q%ne.length])}}if(Me&&De!==1)for(let[ne,Q]of[[29,35],[611,35],[29,861],[611,861]])t.globalAlpha=.6+.31*Math.sin(o*3+Q+ne),is(t,ne,Q,13,Fe);t.restore(),!D&&De!==1&&vc(t,640,896,me),t.restore()}function Se(Y,we,De,me,Me,je=0,Fe=null,Oe=null,D=1,ne=0,Q=0,se){if(t.save(),t.translate(we,De),t.rotate(je),t.shadowColor=i==="arena"&&ce?"transparent":"#02070fbb",t.shadowBlur=Math.abs(me)*.07,t.shadowOffsetY=Me*.035,Y.drawPaper&&Fe?(t.fillStyle="#15171a",t.fillRect(-me/2,-Me/2,me,Me),t.shadowColor="transparent",t.translate(-me/2,-Me/2),t.scale(me/640,Me/896),se?.multiCard&&(t.beginPath(),t.rect(0,0,640,896),t.clip()),Y.drawPaper(t,ne,Q,o,D,se)):t.drawImage(Y.canvas,-me/2,-Me/2,me,Me),Oe&&!Oe.mystery){t.shadowColor="transparent",se?.multiCard&&(t.beginPath(),t.rect(-me/2,-Me/2,me,Me),t.clip());let Xe=mn(Oe);Um(t,me,Me,Xe,0,0,o,Oe.isFoil?D:0),Oe.isFoil&&$e(me,Me,Xe,D,js(Oe)&&Oe.foilRevealMode==="direct")}let Ee=se?.newPulse;if(Fe&&Ee>0&&Ee<1){t.restore(),t.save(),t.translate(we,De),t.rotate(je);let Xe=t.createLinearGradient(-me/2,Me/2,me/2,-Me/2),he=(Ue,be)=>Xe.addColorStop(Pt(Ee+Ue,0,1),be);he(-.15,"#fff8bf00"),he(-.045,"#fff19669"),he(0,"#f4faffb2"),he(.12,"#fff8bf00"),t.globalAlpha=Math.sin(Ee*Math.PI),t.fillStyle=Xe,t.fillRect(-me/2,-Me/2,me,Me),t.strokeStyle="#ffef9b",t.lineWidth=Math.max(1,me*.012),t.strokeRect(-me/2+t.lineWidth,-Me/2+t.lineWidth,me-2*t.lineWidth,Me-2*t.lineWidth)}t.restore()}function L(Y,we,De,me,Me){t.translate(Y,we+Me*De*1.25),t.rotate(me-Me*.27)}function E(Y,we,De,me,Me,je,Fe,Oe){let D=Math.round(qe*Y.height);t.save(),L(we,De,Me,je,Fe.exit),t.drawImage(Y,0,D,Y.width,Y.height-D,-me/2,(qe-.5)*Me,me,(1-qe)*Me),t.save();let ne=Fe.progress*me,Q=Fe.direction>0?-me/2:me/2-ne,se=(qe-.5)*Me;t.beginPath(),t.rect(Q,se,ne,Me*.12),t.clip(),t.translate(Q+ne*(Fe.direction>0?.82:.18),se),t.scale(me*.26,me*.065);let Ee=Kr(Fe.rank).rim,Xe=t.createRadialGradient(0,0,0,0,0,1);Xe.addColorStop(0,Ee),Xe.addColorStop(.35,Ee+"70"),Xe.addColorStop(1,Ee+"00"),t.globalCompositeOperation="screen",t.globalAlpha=Fe.strength*nl(Fe.exit)*Math.min(1,.8+sd(Fe,Oe)),t.fillStyle=Xe,t.fillRect(-1,0,2,1),t.restore();let he=id(Fe,Oe);if(he){t.beginPath(),t.rect(-me/2,se,me,(1-qe)*Me),t.clip(),t.globalCompositeOperation="screen",t.globalAlpha=he.power*.92;for(let xt of[-1,1]){t.save(),t.translate(xt*he.offset*me,se+he.drop*me),t.rotate(-xt*.42),t.scale(me*.12,me*.38);let C=xt<0?"#14dcff":"#f32bff",B=t.createRadialGradient(0,0,0,0,0,1);B.addColorStop(0,"#fffbef"),B.addColorStop(.14,C),B.addColorStop(.5,C+"80"),B.addColorStop(1,C+"00"),t.fillStyle=B,t.fillRect(-1,-1,2,2),t.restore()}}t.restore(),t.save(),t.translate(we+Fe.direction*Fe.exit*me*.78,De-Fe.exit*me*.62),t.rotate(je+Fe.direction*Fe.exit*.26);let Ue=Dc*3,be=qe*Me,rt=me/Ue;for(let xt=0;xt<Ue;xt++){let C=(xt+.5)/Ue,{offset:B,rise:ee,sin:oe,cos:$}=Zu(C,Fe);t.save(),t.transform($,oe,-oe,$,(C-.5+B)*me,(qe-.5)*Me-ee*me);let xe=-rt/2,He=rt+.45;t.drawImage(Y,xt*Y.width/Ue,0,Y.width/Ue,D,xe,-be,He,be),ee>0&&(t.fillStyle=`rgba(29, 15, 56, ${.38*Math.abs(oe)})`,t.fillRect(xe,-be,He,be),t.fillStyle=$t,t.fillRect(xe,0,He,.6+Math.abs(oe)*.9)),t.restore()}t.restore()}function G(Y,we,De){t.beginPath(),Y.forEach(([me,Me],je)=>je?t.lineTo(me,Me):t.moveTo(me,Me)),t.closePath(),t.fillStyle=we,t.fill(),De&&(t.strokeStyle=De,t.lineWidth=1.5,t.stroke())}function ge(Y,we){G([[Y*.08,we*.74],[Y*.88,we*.69],[Y*.98,we*.87],[Y*.16,we*.94]],$s,Ct),G([[Y*.16,we*.94],[Y*.98,we*.87],[Y*.98,we*.89],[Y*.16,we*.96]],Nn),G([[Y*.18,we*.9],[Y*.71,we*.86],[Y*.7,we*.865],[Y*.18,we*.906]],qt)}function _e(Y,we,De,me,Me,je=0){for(let Fe=0;Fe<2;Fe++){let Oe=De*(1-Fe*.1),D=me,ne=we-Fe*D*.68,Q=[[Y-Oe/2,ne],[Y+Oe*.37,ne+D*.14],[Y+Oe/2,ne-D*.56],[Y-Oe*.38,ne-D*.67]];if(G(Q,"#3a3058"),Fe===1&&je>0){t.save(),t.globalAlpha=je*.19;let se=t.createLinearGradient(Y,ne-D*.67,Y,ne+D*.14);se.addColorStop(0,"transparent"),se.addColorStop(.82,Me),G(Q,se),t.restore()}G([[Y-Oe/2,ne],[Y+Oe*.37,ne+D*.14],[Y+Oe*.37,ne+D*.64],[Y-Oe/2,ne+D*.48]],$s),G([[Y+Oe*.37,ne+D*.14],[Y+Oe/2,ne-D*.56],[Y+Oe/2,ne-D*.05],[Y+Oe*.37,ne+D*.64]],Nn)}}function pe(Y,we,De){t.save(),t.translate(Y,we),t.scale(De,De),t.rotate(-rn.roll),t.scale(Math.cos(rn.yaw)*rn.widthScale,1);let me=t.createLinearGradient(-1,-1,1,1.3);for(let[Me,je]of[[0,Ki],[.31,"#8c84a3"],[.53,"#eeeaf6"],[.81,"#817796"],[1,$t]])me.addColorStop(Me,je);t.fillStyle=$s,t.fill(ue),k=new Path2D,k.addPath(ue,t.getTransform()),G([[-.93,-1.3],[.66,-1.3],[.87,-1.1],[.87,1.12],[.66,1.32],[-.9,1.32],[-1.08,1.13],[-1.08,-1.1]],me),t.fillStyle=Nn,t.fillRect(-.91,-1.1,1.58,2.2),t.fillStyle=$t,t.save(),t.translate(-.62,.6),t.rotate(-Math.PI/2),t.font="900 .26px Arial",t.fillText("PRISM",0,0),t.restore();for(let Me of[-.93,.72])for(let je of[-1.16,1.16])t.fillStyle=$s,t.beginPath(),t.arc(Me,je,.044,0,vi),t.fill();for(let Me=0;Me<3;Me++)t.fillStyle=Me===2?qt:Ct,t.fillRect(.02+Me*.15,.78,.07,.2);t.restore()}function Ze(Y,we,De,me,Me,je,Fe){t.save(),t.translate(Y,we),t.rotate(Me),t.globalAlpha=je;let Oe=1-je;for(let D of[-1,1])for(let ne of[-1,1]){let Q=D*De,se=ne*me;t.strokeStyle=D===ne?qt:Ct,t.lineWidth=Math.max(1.5,De*(Fe?.023:.014)),t.beginPath(),t.moveTo(Q*(.47+.08*Oe),se*(.46+.06*Oe)),t.lineTo(Q*(Fe?.72:.61),se*.59),t.stroke()}t.restore()}function Ve(Y,we,De){let me=[];if(Y){let Me=ll(u,i==="binder"?Math.floor(u.length/2):0);for(let{index:je}of F){let Fe=c[je];!Fe||!f[je]||(me.push({card:u[je],sheet:f[je],box:Fe,track:Me[je],mounted:i==="binder"&&Zo(je,u.length).mounted}),f[je]=null)}}re(),I=me,m=Y&&ll(we,De)}function Qe(Y,we){if(I.length)for(let De of I){if(!!De.mounted!==we)continue;let me=Dd(r,De.track),[Me,je,Fe,Oe,,D]=De.box;Se(De.sheet,Me+me.x*Y,je-me.y*Y,Fe,Oe,D-me.roll,De.card)}}function pt(Y,we=0,De){q("binder",De)||(Ve(i==="binder"&&we!==g,Y,Math.floor(Y.length/2)),f=Y.map(me=>me?e.sheet("front",me,e.tableWidth):null)),V=De,g=we,_=-1,r=0,i="binder",u=Y,F=Y.map((me,Me)=>({index:Me,z:Zo(Me,Y.length).z})),F.push({index:-2,z:rn.z}),F.sort((me,Me)=>me.z-Me.z)}function ke(Y,we,De=0,me){q("carousel",me)||(Ve(i==="carousel"&&De!==0,Y,0),f=Y.map(Me=>e.sheet(mn(Me)===1||mn(Me)===0&&Me.isFoil?"inspect-front":"front",Me,e.tableWidth))),V=me,i="carousel",r=0,u=Y,te.open(we,0)}function ot(Y,we=[]){re();let De=Number(Y)||1;i="pack",r=0,ae=0,f=[De,...we].map(me=>e.sheet("pack",{seriesId:me},1024))}let qe=1-gi,et=-.04;function ze(Y,we){let De=Math.min(we*.77,Y*(f.length>1?.79:.97));return{pw:De*2/3,ph:De}}function St(Y,we){let{pitch:De,yaw:me,roll:Me,bob:je,inspection:Fe,free:Oe}=z,{pw:D,ph:ne}=ze(Y,we),Q=1+Fe*.14;return{x:Y/2,y:we/2-je*ne/Ja,pw:D*Q*Math.cos(me),ph:ne*Q*Math.cos(De),angle:-Me+ae*Oe}}function Et(Y,we){if(i!=="pack")return null;let{x:De,y:me,pw:Me,ph:je,angle:Fe}=St(Y,we),Oe=(D,ne)=>[De+D*Math.cos(Fe)-ne*Math.sin(Fe),me+D*Math.sin(Fe)+ne*Math.cos(Fe)];return Yu(Oe(-Me/2,(qe-.5)*je),Oe(Me/2,(qe-.5)*je),Oe(0,-je/2),Oe(0,je/2))}function Lt(Y,we){re(),i!=="shop"&&(Te.clear(),Te.set(Y,1)),i="shop",d=Y,u=we,f=we.map(({id:De})=>e.sheet("pack",{seriesId:De},768))}let K=null;function Ye(Y,we){let De=c[we??u.findIndex(Me=>Me.id===Y)];if(K=null,!De||!["binder","carousel","reveal"].includes(i))return;let me=n.getBoundingClientRect();K=[me.left+De[0],me.top+De[1],De[2]]}function ve(Y,we=1,De=!1,me=!1,Me){let je=i==="inspect"&&u[0]?.id===Y.id,Fe=null;me&&i==="inspect"&&n.width&&n.height&&(Fe=document.createElement("canvas"),Fe.width=n.width,Fe.height=n.height,Fe.getContext("2d").drawImage(n,0,0));let Oe=je&&Y.isFoil&&!u[0]?.isFoil&&we===0;if((i==="binder"||i==="carousel")&&(H={mode:i,sheets:f,key:V},f=[]),re(!0),w=Fe,b=K,K=null,b){let D=n.getBoundingClientRect();b[0]-=D.left,b[1]-=D.top}i="inspect",N=De,u=[Y],A=[we],r=0,f=[Me??e.sheet("inspect-front",Y,e.detailWidth),e.sheet("back",Y,Math.min(e.detailWidth,2048))],!je||me?(a=h=0,me&&(l=0)):Oe&&(l=0,a=h=Math.round(a/vi)*vi)}function Pe(Y,we,De=[],me=!1){let Me=i==="reveal"&&u.length===Y.length&&u.every((je,Fe)=>je.id===Y[Fe]?.id);re(),i="reveal",u=Y,Me||(r=0,S=[]);for(let je of we)P.add(je);de=me,me&&te.open(we.at(-1)??0,0),A=De.slice(),f=[...Y.map(je=>e.sheet(je.isFoil||je.didLimitBreak?"inspect-front":"front",je.didLimitBreak?{...je,revealInk:!0}:je,e.tableWidth)),...Y.map(je=>e.sheet("back",je,e.tableWidth))]}function lt(Y,we={}){if(re(),i="arena",ce=!!we.preview,Ae=we.relayFormation,r=0,u=Y,v=new Set,R.clear(),p=null,x=Zc(Y,we),y=Sd(x,ce),Ce=we.compact?{pair:["player","enemy"].map(De=>Y.find(me=>me.side===De)?.key)}:null,M.clear(),!we.preview)for(let De of Ad(Y,we.mode))Mn(De);T=ol(x.find(De=>De.f.side==="player"),x.find(De=>De.f.side==="enemy")),f=x.map(({f:De})=>e.sheet(De.mystery?"hidden":"front",De,e.tableWidth))}function it(Y){R.set(Y.actor,{hp:Y.actorHp,shield:Y.actorShield}),R.set(Y.target,{hp:Y.hp,shield:Y.shield}),Y.ko&&v.add(Y.target)}function bt(Y){Ce&&!Ae&&Y.some(we=>!Ce.pair.includes(we))&&(Ce.pair=Y,Ce.seats=null),T=ol(...Y.map(we=>x.find(De=>De.f.key===we)))}function vn(Y,we){let De=new Map;p={event:Y,clock:we,backs:De};let me=x.find(({f:Fe})=>Fe.key===Y.actor),Me=x.find(({f:Fe})=>Fe.key===Y.target),je=new Set((Y.casts||[]).filter(Fe=>Fe.gamble).map(Fe=>Fe.actor));Y.ko&&je.add(Y.target);for(let Fe of je){let Oe=x.findIndex(({f:ne})=>ne.key===Fe);if(Oe<0)continue;let D=x.length+Oe;De.set(Fe,f[D]??=e.sheet("back",x[Oe].f,e.tableWidth))}bt(Y.matchupPair),Y.shieldBefore!==void 0&&R.set(Y.target,{...R.get(Y.target),shield:Y.shieldBefore}),Mn(me?.f),Mn(Me?.f)}function Mn(Y){Y?.isFoil&&!Y.mystery&&!M.has(Y.key)&&M.set(Y.key,r)}function Gt(Y,we,De,me,Me=null,je=null){let Fe=n.width/(s?.width??Y),Oe=Y,D=we;t.setTransform(Fe,0,0,Fe,0,0),t.imageSmoothingQuality="high",t.clearRect(0,0,n.width/Fe,n.height/Fe),s&&t.translate(s.left,s.top),r+=De,o=me?0:r;let ne=me?1:1-Math.exp(-De*12);if(ye+=((me?0:Le)-ye)*ne,fe+=((me?0:Re)-fe)*ne,c=[],r>=eh||me){for(let Q of I)Q.sheet.dispose();I=[]}if((r>=th||me)&&(m=!1),i==="binder"){let Q=Kc(u.length),se=Math.min(Oe/Q.width,D/Q.height),Ee=D/2-Ko.y*se;_e(Oe/2,Ee,Ko.width*se,.32*se),t.save(),t.translate(Oe/2+rn.x*se,Ee-.22*se),t.scale(1.3*se,.12*se);let Xe=t.createRadialGradient(0,0,0,0,0,1);Xe.addColorStop(0,"#120e2099"),Xe.addColorStop(1,"#120e2000"),t.fillStyle=Xe,t.fillRect(-1,-1,2,2),t.restore(),Qe(D,!1);let he=Math.floor(u.length/2);for(let xt of F)xt.index!==-2&&(xt.drop=m&&eo(r,m[xt.index]),xt.z=Zo(xt.index,u.length).z+Fs.z*(xt.drop?.distance||0));F.sort((xt,C)=>xt.z-C.z);let Ue=m&&m[he]?eo(r,m[he]).recoil*-.19*se:0,be=Oe/2+rn.x*se+Fs.x*Ue,rt=D/2-rn.y*se-Fs.y*Ue;for(let{index:xt,drop:C}of F){if(xt===-2){pe(be,rt,se*rn.scale),Qe(D,!0);continue}let B=Zo(xt,u.length);if(C&&!C.visible)continue;let ee=B.scale*(!m&&_===xt&&!B.mounted?1.075:1),oe=(C?.distance||0)*se+(B.mounted?Ue:0),$=Oe/2+(B.x+(C?.x||0))*se+Fs.x*oe,xe=D/2-(B.y+(C?.y||0))*se-Fs.y*oe,He=B.yaw+(C?.yaw||0),tt=C?.pitch||0,st=ee*se*1.55*Math.cos(He),vt=ee*se*2.17*Math.cos(tt),yt=-B.roll-(C?.roll||0);C?.flash>0&&Ze($,xe,st,vt,yt,C.flash,B.mounted),Se(f[xt],$,xe,st,vt,yt,u[xt],null,1,He,tt),c[xt]=[$,xe,st,vt,void 0,yt]}}else if(i==="carousel"){Qe(D,!1),te.update(De,me);let Q=Math.min(Oe/Oi.width,D/Oi.height);F=u.map((se,Ee)=>{let Xe=te.slot(Ee),he=m&&eo(r,m[Ee]);return{...Xe,index:Ee,drop:he,z:Xe.z+Fs.z*(he?.distance||0)}}).sort((se,Ee)=>se.z-Ee.z);for(let se of F){let{index:Ee,scale:Xe,drop:he}=se;if(he&&!he.visible)continue;let Ue=(he?.distance||0)*Q,be=Oe/2+(se.x+(he?.x||0))*Q+Fs.x*Ue,rt=D/2-(se.y+(he?.y||0))*Q-Fs.y*Ue,xt=se.yaw+ye+(he?.yaw||0),C=fe+(he?.pitch||0),B=1.55*Xe*Q*Math.cos(xt),ee=2.17*Xe*Q*Math.cos(C);if(be+B/2<0||be-B/2>Oe)continue;let oe=-se.roll+ye*.1-(he?.roll||0);he?.flash>0&&Ze(be,rt,B,ee,oe,he.flash,Ee===0),Se(f[Ee],be,rt,B,ee,oe,u[Ee],null,1,xt,C),c[Ee]=[be,rt,B,ee,void 0,oe]}}else if(i==="shop"){let Q=Math.min(Oe/9.26,D/4.7),se=me?1:De/.24;f.forEach((Ee,Xe)=>{let he=Jc(Xe,d-1),Ue=Oe/2+he.x*Q,be=D/2-he.y*Q,{id:rt,price:xt}=u[Xe],C=rt===d,B=Ho[rt-1]??qt,ee=Pt((Te.get(rt)??0)+(C?se:-se),0,1);Te.set(rt,ee),_e(Ue,be+1.48*Q,2.14*Q,.31*Q,B,ee);let oe=Ue-.62*Q,$=be+1.46*Q,xe=oe+.13*Q,He=$+.115*Q,tt=.052*Q;t.save(),t.fillStyle=Ki,t.fillRect(oe,$,Q,.23*Q),t.globalAlpha=ee,t.fillStyle=B,t.fillRect(oe,$,Q,.23*Q),t.globalAlpha=1,t.strokeStyle=Nn,t.lineWidth=Math.max(.75,.013*Q),t.beginPath(),t.arc(xe,He,tt,0,vi),t.moveTo(xe-tt,He),t.lineTo(xe+tt,He),t.moveTo(xe,He-tt),t.lineTo(xe,He+tt),t.stroke(),t.fillStyle=Nn,t.textAlign="center",t.textBaseline="middle",t.font="900 "+Math.max(7,.145*Q)+"px Consolas",t.fillText("0"+rt+" / "+xt,oe+.6*Q,He,.75*Q),t.restore();let st=(Xe+1===d?2.84:2.55)*Q;Se(Ee,Ue,be,st*2/3,st,.085),c[Xe]=[Ue,be,st*2/3,st]})}else if(i==="inspect"){a+=(h-a)*(me?1:1-Math.exp(-De*13));let Q=(a+ye)*(je?.flip??1)+(je?.yaw??0)+J(Z.get(0)),se=l+fe,Ee=(N?Math.min(Oe/Oi.width,D/Oi.height)*2.17:Math.min(D*.87,Oe*1.25))*Math.cos(fe),Xe=Ee*(1024/1434),he=Math.cos(Q);t.save();let Ue=b&&!me?Qt(Pt(r/.32,0,1)):1;if(t.translate(b?b[0]+(Oe*.5-b[0])*Ue:Oe*.5,b?b[1]+(D*.5-b[1])*Ue:D*.5),b){let xe=b[2]/Xe+(1-b[2]/Xe)*Ue;t.scale(xe,xe)}if(je){let xe=1-je.travel;t.translate(je.direction*Xe*.87*xe,0),t.rotate(-je.direction*.065*xe),t.scale(1-.05*xe,1-.05*xe)}let be=A[0]??1,rt=!me&&be>0&&be<.32?Math.sin(be*59)*(.32-be)*.075:0;t.rotate(l*.035+ye*.1+rt);let xt=Math.max(3,Xe*Math.abs(he)),{a:C,b:B,e:ee,f:oe}=t.getTransform(),$=Math.hypot(C,B)/Fe;if(c[0]=[ee/Fe,oe/Fe,xt*$,Ee*$,void 0,Math.atan2(B,C)],he>.01&&f[0].drawPaper)t.save(),t.translate(-xt/2,-Ee/2),t.scale(xt/640,Ee/896),f[0].drawPaper(t,Math.sin(Q),se,o,be,Z.get(0)),t.restore();else{let xe=f[he>=0?0:1];Se(xe,0,0,xt,Ee)}if(he<-.01&&(Um(t,xt,Ee,u[0].mystery?0:mn(u[0]),Math.sin(Q),se*.4,o,u[0].isFoil?be:0),!u[0].mystery&&u[0].isFoil&&$e(xt,Ee,mn(u[0]),be,!1,Math.sin(Q))),he>.01&&u[0].newBadge&&d0(t,xt,Ee,o),t.restore(),w&&je&&je.travel<1){let xe=je.direction*je.travel;t.save(),t.translate(Oe/2-xe*(Oe*.55+Xe*.72),D/2),t.scale(1-.12*je.travel,1-.03*je.travel),t.drawImage(w,-Oe/2,-D/2,Oe,D),t.restore()}else w=null}else if(i==="pack"){if(Me?.exit===1)return;let{pw:Q,ph:se}=ze(Oe,D),Ee=Me?.exit??0,{x:Xe,y:he,pw:Ue,ph:be,angle:rt}=St(Oe,D);if(f.length>1){let{pitch:C,yaw:B}=z;t.save(),t.translate(Xe,he),t.rotate(rt),t.scale(Math.cos(B),Math.cos(C));for(let ee=f.length-1;ee>0;ee--){let oe=ee%2===1?-1:1,$=Math.floor((ee-1)/2);Se(f[ee],oe*Q*(.32+$*.12),se*(Ee*1.25-.025-$*.04),Q,se,oe*(.21+$*.12)+et+Ee*.27)}t.restore()}let xt=nl(Ee);if(Me?.progress&&Me.strength&&xt){ie??=rd(),ie.paint(Me,r,me);let C=(qe-.5)*be,B=Ue*(Kr(Me.rank).burst?.spread??yr);t.save(),L(Xe,he,be,rt,Ee),t.globalAlpha=xt,t.drawImage(ie.canvas,-B/2,C-$n*Ue,B,($n+fs)*Ue),t.restore()}Me?.progress>0&&Me.strength>0?E(f[0].canvas,Xe,he,Ue,be,rt,Me,me):Se(f[0],Xe,he,Ue,be,rt)}else if(i==="reveal"){let Q=Oe/D<1.1,se=Math.min(u.length,Q?3:5),Ee=Math.min(Oe/Oi.width,D/Oi.height),Xe=Math.min(Oe/(se+.6),D/(Q&&u.length>se?3.6:1.98)),he=Xe*1.5,Ue=me?1:Qt(Pt(r/.56,0,1));de&&te.update(De,me),F=u.map((be,rt)=>({index:rt,...de?te.slot(rt):{}})),de&&F.sort((be,rt)=>be.z-rt.z);for(let be of F){let rt=be.index,xt=u[rt],C=Q&&rt>2?1:0,B=C?u.length-3:Math.min(se,u.length),ee=de?Ee*1.55*be.scale:Xe,oe=de?Ee*2.17*be.scale:he,$=de?0:(rt%se-(B-1)/2)*Xe*1.1,xe=Oe/2+(de?be.x*Ee:$*Ue),He=D/2+(de?-be.y*Ee:(Q&&u.length>se?(C-.5)*he*1.1*Ue:0)+he*.1*(1-Ue));if(xe+ee/2<0||xe-ee/2>Oe)continue;let tt=r-(S[rt]??-1),st=me||tt>=.3?1:Qt(Pt(tt/.3,0,1)),vt=P.has(rt),yt=vt&&st>=.5,at=Z.get(rt),Dt=1+(at?.depth??0)*(de||u.length>1?.094:.16)+(at?.push??0)*.48,Xt=vt?Math.max(2,ee*Dt*Math.abs(Math.cos(st*Math.PI))*Math.cos(J(at))):ee,tn=A[rt]??1,mt=!me&&tn>0&&tn<.32?Math.sin(tn*59)*(.32-tn)*.072:0,ht=(at?.lift??0)*oe/2.17,Ie=(at?.shake??0)*Math.sin(r*103)*ee*.36;at?.pillar&&C5(t,xe,He+oe*.55,ee,at.t,at.pillar,xt.isMaxBreakNow,at.compact||at.multiCard,at.phase==="ascend");let Ot=(de?-be.roll:Q?0:(rt-2)*.032)+mt;Se(f[yt?rt:rt+u.length],xe+Ie,He-ht,Xt,oe*Dt,Ot,yt?xt:null,yt?null:xt,tn,J(at),0,at),at&&R5(t,xe+Ie,He-ht,ee,mn(xt),at),yt&&to(xt)&&(t.save(),t.translate(xe+Ie,He-ht),t.rotate(Ot),d0(t,Xt,oe*Dt,o),t.restore());let dt={x:Oe/2+$,bottom:de?D/2+Ee*1.085:He+he/2,width:de?Ee*1.55:Xe};c[rt]=[xe+Ie,He-ht,ee*Dt,oe*Dt,dt,Ot]}}else if(i==="arena"){let Dt=function(mt,ht,Ie,Ot){return Rd(Cd.map(([dt,ii])=>{let Xn=dt*ht/2,En=ii*Ie/2;return[(mt.a*Xn+mt.c*En+mt.e)/Fe-(s?.left??0),(mt.b*Xn+mt.d*En+mt.f)/Fe-(s?.top??0)]}),Ot)};Ke.clear(),Be.clear();let Q=Ce&&!ce?matchMedia("(orientation: portrait)").matches:Oe/D<.86;Ce&&(!Ce.seats||Ce.portrait!==Q)&&(Ce.portrait=Q,Ce.seats=Pd(x,Ce.pair,Q,!ce));let se=Ce?.seats||x,Ee=Ae?.seats(se)??se,Xe=Ce?Ed(Ee.length,Q,!ce):{width:9.3,height:5.32},he=Math.min(Oe/Xe.width,D/Xe.height),Ue=p?.clock.frame,be=p?.event,rt=Ue?.t??1,xt=vd(Oe,D,he,s),C=Ee.find(mt=>mt.f.key===be?.actor),B=Ee.find(mt=>mt.f.key===be?.target),ee=p?.clock.impacted&&!be.quiet&&be.type!=="dodge",oe={},$={},xe={},He=[],tt=mt=>({x:Oe/2+mt.x*he,y:D/2-mt.y*he,scale:mt.scale,roll:-mt.roll}),st=B&&tt(B),vt=Ee[0]?.grounded;if(t.save(),ee&&!me){let mt=B.x-C.x,ht=B.y-C.y,Ie=Math.hypot(mt,ht)||1,Ot=he*Ue.recoil*(be.heavy||be.ko?.085:.025);if(t.translate(mt/Ie*Ot,-ht/Ie*Ot),Ue.burst&&t.translate(he*Ue.burst.kickX,-he*Ue.burst.kickY),be.heavy||be.ko||be.type==="burst"){let dt=.035*(1-Ue.recovery);t.translate(-Oe*dt/2,-D*dt/2),t.scale(1+dt,1+dt)}}if(vt){let mt=4.9*vt.widthScale*he,ht=D/2-Gc(vt,-1.8)*he,Ie=D/2-Gc(vt,1.8)*he,Ot=Oe/2-mt,dt=Oe/2+mt;G([[Ot+mt*.1,ht],[dt-mt*.1,ht],[dt,Ie],[Ot,Ie]],$s,Ct),G([[Ot,Ie],[dt,Ie],[dt,Ie+.18*he],[Ot,Ie+.18*he]],Nn)}else Ce||ge(Oe,D);if(ce&&!Ce)for(let mt of Ee){t.save();let ht=vt?D/2-Gc(vt,mt.z)*he:D*(.81-.025*mt.x/4);t.translate(Oe/2+mt.x*he,ht),t.scale(he*mt.scale*1.12,he*mt.scale*.11);let Ie=t.createRadialGradient(0,0,0,0,0,1);Ie.addColorStop(0,"rgba(0,0,0,.25)"),Ie.addColorStop(.55,"rgba(0,0,0,.11)"),Ie.addColorStop(1,"transparent"),t.fillStyle=Ie,t.fillRect(-1,-1,2,2),t.restore()}let yt=!ce&&Ee.length>2,at=yt&&t.getTransform(),Xt=vt||Ae?[...Ee.entries()].sort((mt,ht)=>mt[1].z-ht[1].z):Ee.entries(),tn=0;for(let[mt,ht]of Xt){tn++;let{f:Ie}=ht,Ot=be?.casts?.find(It=>It.actor===Ie.key),dt=be?_d(ht,C,B,be,Ue,me,xt,Ot):ht,ii=ce?wd(r,mt,me):0,Xn=!me&&Ot&&Yo(Ue,Ot),En=ht===B&&be?.ko&&Ue.recovery>0,ci=En?0:(dt.z-ht.z)*.12,X=dt.scale*(1+ci*.38),W=Oe/2+he*dt.x,le=D/2-he*(dt.y+ii+ci),j=he*X*1.55*(dt.width??1),U=he*X*2.17,Ge=be?.type==="burst"?(be.members||[]).indexOf(Ie.key):-1,We=Ge>=0&&p.clock.elapsed>=0&&rt<1&&!me;if(We){let It=Math.sin(Math.PI*Ue.motionTime),Yt=be.type==="burst"?Ge-1:ht.x<0?-1:1;W+=(Oe/2+Yt*he*(Q?.83:1.55)-W)*It,le+=(D/2-he*.4-le)*It,j+=(he*(Q?.8:1.32)-j)*It,U=j*1.4,He[Ge]={x:W,y:le,scale:j/(1.55*he)}}if(ht===C&&Object.assign(oe,{x:W,y:le,scale:dt.scale}),yt)if(En||!We&&v.has(Ie.key))Be.set(Ie.key,{...rl(ht,ht.roll,ht.scale,he,Oe,D),width:ht.scale*1.55*he,depth:tn});else{let It=Math.abs(Math.cos(dt.roll)),Yt=Math.abs(Math.sin(dt.roll)),zn=le+(U*It+j*Yt)/2;Be.set(Ie.key,{x:(at.a*W+at.e)/Fe-(s?.left??0),y:(at.d*zn+at.f)/Fe-(s?.top??0),width:(j*It+U*Yt)*at.a/Fe,depth:tn})}if(ht===B&&(Object.assign($,En?st:{x:W,y:le}),En&&Object.assign(xe,{x:W,y:le})),!We&&v.has(Ie.key))continue;if(ce||Ke.set(Ie.key,rl(ht,ht.roll,ht.scale,he,Oe,D)),t.save(),En){let It=Math.cos(dt.yaw),Yt=Math.cos(dt.pitch),zn=It*Yt<0;t.translate(W,le),t.transform(It,-Math.sin(dt.pitch)*Math.sin(dt.yaw),0,Yt,0,0),t.rotate(-dt.roll),zn&&t.scale(-1,1),yt&&(Be.get(Ie.key).silhouette=Dt(t.getTransform(),j,U,tn)),Se(zn?p.backs.get(Ie.key):f[mt],0,0,j,U,0,zn?null:Ie,zn?Ie:null),!me&&!zn&&Ue.recovery<.31&&Oc(br(t,0,0,he*X),Ue.after,Ue.recovery),t.restore();continue}let nt=Math.cos(dt.yaw||0),Mt=Ot?.gamble&&nt<0;if(j*=Math.max(.016,Math.abs(nt)),U*=Math.cos(dt.pitch||0),yt){let It=at.translate(W,le).rotate(-dt.roll*180/Math.PI);Be.get(Ie.key).silhouette=Dt(It,j,U,tn)}Se(Mt?p.backs.get(Ie.key):f[mt],W,le,j,U,-dt.roll,Mt?null:Ie,Mt?Ie:null,1,dt.yaw,dt.pitch),ce&&c.push([W,le,j,U,Ie.mystery?-1:mt,-dt.roll]);let gt=R.get(Ie.key),At=p?.clock.impacted&&ht===B,cn=At?be.shield:p?.clock.impacted&&ht===C?be.actorShield:gt?.shield,on=At?be.hp:gt?.hp;t.save(),t.translate(W,le),t.rotate(-dt.roll);let kt=At&&be.absorbed>0&&!be.shieldBroken;if(cn>0||!me&&At&&be.shieldBroken&&Ue.after<.11){let It=cn>0?Math.max(Vc(r,me),kt?1-Ue.after*3:0):Math.max(0,1-Ue.after/.11);t.save(),t.scale(j/1.55,U/2.17);let Yt=br(t,0,0,1);Yt(il,"#4c6576",.04,It*.64),Yt(il,$t,.02,It);for(let zn of zc)Yt(zn,jr,.032,It);!me&&kt&&Ue.after<.27&&fd(Yt,Ue.after),t.restore()}ee&&ht===B&&(t.fillStyle="#fff",t.globalAlpha=be.ko?(me?.07:.3)*Math.max(0,1-Ue.after*12)**2:(me?.09:.52)*(1-Ue.after)**4,t.fillRect(-j/2,-U/2,j,U),t.globalAlpha=1,!me&&be.ko&&Oc(br(t,0,0,he*X),Ue.after,0)),on>0&&on<Ie.hp*.32&&(t.globalAlpha=.4+(At?.6*(1-Ue.after)**3:0),t.strokeStyle="#ff989e",t.lineWidth=Math.max(1,he*.022),t.beginPath(),t.moveTo(j*.47,-U*.45),t.lineTo(j*.27,-U*.31),t.lineTo(j*.3,-U*.23),t.lineTo(j*.13,-U*.1),t.stroke()),t.restore();let Ft=r-(M.get(Ie.key)??-1),Vt=Xn&&Xn.lift>0;!Mt&&(Vt||We||!me&&Ft<.46)&&(t.save(),t.translate(W,le),t.rotate(-dt.roll),t.translate(-j/2,-U/2),t.beginPath(),t.rect(0,0,j,U),t.clip(),t.globalAlpha*=Vt?(.6+.32*Xn.progress)*Xn.weight:.43,vc(t,j,U,Vt?Xn.sweep:We?rt:Ft/.46),t.restore()),Vt&&ad(br(t,W,le,he*X,dt.roll),Xn,be.type==="burst"?"burst":Ie.rarity,Ot,be.tint,Ie.classId);let Tt=y.get(Ie.key);if(be&&!Mt){let It=gd(Ie,be,Ue,Xn,p.clock.impacted),Yt=p.clock.impacted&&Ue.after<1&&be.statusEffects?.some(zn=>zn.target===Ie.key&&zn.kind==="buff");t.save(),t.translate(W,le),t.rotate(-dt.roll),It>0&&(F0(t,"curse",Ue.after,me,j,U,It*(me?.52:1),r),me||(t.save(),t.scale(j/1.55,U/2.17),ud(br(t,0,0,1),r,It),t.restore())),Yt&&F0(t,"buff",Ue.after,me,j,U),t.restore()}Tt&&Nx(t,Tt,W,le+U/2+he*bd,he),t.restore()}if(!Ce){let mt=D/2-(vt?1.83:Ee.length>6?I0:0)*he,ht=T.top,Ie=he*(vt?.8:Ee.length>6?.67:1);t.textAlign="center",t.fillStyle=Nn,t.fillRect(Oe/2-Ie*.8,mt-Ie*.38,Ie*1.6,Ie*.7),t.fillStyle=Ct,t.fillRect(Oe/2-Ie*.8,mt-Ie*.38,Ie*1.6,Ie*.035),t.fillStyle=T.active?qt:Ki,t.font="italic 900 "+Ie*(ht==="VS"?.55:.28)+"px Arial,sans-serif",t.fillText(ht,Oe/2,mt+.02*Ie,Ie*1.5),t.fillStyle=qt,t.font="700 "+Math.max(9,Ie*.15)+"px Arial,sans-serif",t.fillText(T.bottom,Oe/2,mt+Ie*.22,Ie*1.5)}if(p){let mt=be.type==="dodge"?tt(Hc(C,B,be)):$;A5(t,oe,mt,st,xe,He,s?.top||0,be,Ue,he,me,{...B.f,scale:B.scale}),Ue.burst?.opacity>0&&qx(t,Oe/2+he*(C.x+B.x)/2,D/2-he*(C.y+B.y)/2,he*Ue.burst.width,Ue.burst.opacity),rt>=1&&(it(be),p=null)}t.restore()}}return{clear(){re(),i="",u=[],t.setTransform(1,0,0,1,0,0),t.clearRect(0,0,n.width,n.height)},showBinder:pt,cardFoot:Y=>Ke.get(Y),healthAnchor:Y=>Ae?.coversHealth(Y)?null:Be.get(Y),plinthPosition(Y,we){let De=Kc(u.length),me=Math.min(Y/De.width,we/De.height);return[Y/2+1.45*me,we/2-(Ko.y+.12)*me]},showCarousel:ke,selectCarousel:Y=>te.select(Y),dragCarousel:Y=>te.drag(Y),setTilt(Y,we){Le=Y,Re=we},captureInspectionOrigin:Ye,showInspect:ve,showPack:ot,packSeal:Et,posePack(Y){z=Y},showShop:Lt,revealPack:Pe,showArena:lt,attack:vn,applySnapshot:it,showMatchup:bt,draw:Gt,turnSlot(Y,we){S[Y]=we?r-.31:r,P.add(Y),de&&te.select(Y)},location(Y){let we=c[Y];if(!we)return null;let[De,me,Me,je,Fe,Oe]=we;return{x:De,y:me,width:Me,roll:Oe,statAnchor:Fe??{x:De,bottom:me+je/2,width:Me}}},revealFrame(Y,we){A[Y]=we?.sweep??1,we?Z.set(Y,we):Z.delete(Y)},setFoilSweep(Y,we){A[Y]=we},flip(){return h=Math.round(h/Math.PI)*Math.PI+Math.PI,Math.cos(h)<0},drag(Y,we){if(i==="pack"){ae=Pt(ae+Y*.0012+we*7e-4,-.22,.22);return}h+=Y*.014,l=Pt(l+we*.012,-1,1)},pick(Y,we){let De=Me=>Me&&Math.abs(Y-Me[0])<Me[2]/2&&Math.abs(we-Me[1])<Me[3]/2,me=Me=>{if(!Me)return!1;let[je,Fe,Oe,D,,ne]=Me,Q=Y-je,se=we-Fe,Ee=Q*Math.cos(ne)+se*Math.sin(ne),Xe=se*Math.cos(ne)-Q*Math.sin(ne);return Math.abs(Ee)<=Oe/2&&Math.abs(Xe)<=D/2};if(i==="arena")return c.findLast(me)?.[4]??-1;if(i==="binder"){for(let Me=F.length-1;Me>=0;Me--){let{index:je}=F[Me];if(je===-2){if(!k)continue;let Fe=t.getTransform().a;t.save(),t.resetTransform();let Oe=t.isPointInPath(k,Y*Fe,we*Fe);if(t.restore(),Oe)return-2;continue}if(me(c[je]))return je}return-1}if(i==="carousel"||i==="reveal"&&de){for(let Me=F.length-1;Me>=0;Me--){let{index:je}=F[Me];if(De(c[je]))return je}return-1}return c.findIndex(i==="inspect"?me:De)},hover(Y,we){return _=this.pick(Y,we),_},dispose:re,resize(Y,we,De,me,Me=null){s=Me,n.width=Math.max(1,(Me?.width??Y)*De),n.height=Math.max(1,(Me?.height??we)*De)}}}function Qo(n,e){return new Ut({defines:{[n]:1},uniforms:{alpha:{value:1},phase:e},transparent:!0,depthWrite:!1,side:Pn,forceSinglePass:!0,toneMapped:!1,vertexShader:`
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
        ${Wa}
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
      }`})}var ey=n=>Qt(Pt(n,0,1));function ty(n,e){let s=Fc/7,r=Uc/9,o=new ts(s*.966,r*.967,.02),a=[];for(let g=0;g<9;g++)for(let _=0;_<7;_++)a.push(_,g);o.setAttribute("cellIndex",new vo(new Float32Array(a),2));let l={value:0},h={value:1},c={value:new ft},f=document.createElement("canvas");f.width=f.height=96;let u=new ei(f),d=new nc,p;u.addEventListener("dispose",()=>{p=null});let v=new Ut({uniforms:{portrait:e.portrait,classStamp:{value:u},progress:l,direction:h,portraitTint:c,alpha:{value:1}},transparent:!0,depthWrite:!1,toneMapped:!1,vertexShader:`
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
        vec2 badgeUv=(filmUv-vec2(.045,.055))/vec2(.20,${.2*Fc/Uc});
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
      }`}),m=new Ss(o,v,63);return m.frustumCulled=!1,n.add(m),(g,_,x,y)=>{if(!y?.userData.surface?.accent)return;let T=y.userData.card,b=Object.hasOwn(Qi,T?.classId)?T.classId:"ex";if(p!==b){p=b;let S=f.getContext("2d");S.clearRect(0,0,96,96),S.fillStyle="white",S.font="bold 30px sans-serif",S.textAlign="center",S.fillText(Qi[b],48,58),u.needsUpdate=!0,d.load("./assets/street/"+b+".png",M=>{if(p!==b)return;let R=96/Math.max(M.width,M.height),k=M.width*R,I=M.height*R;S.clearRect(0,0,96,96),S.drawImage(M,(96-k)/2,(96-I)/2,k,I),u.needsUpdate=!0})}x&&(h.value=x.direction),l.value=g,c.value.copy(y.userData.surface.accent.value);let w=ey((g-.36)/.64),A=x?.flip??1;m.position.set(.045*w,y.position.y,.17+.66*(1-A)),m.rotation.set(y.rotation.x,(y.rotation.y-(x?.yaw??0))*h.value,y.rotation.z*h.value)}}function ny(n){let e={value:0},t={value:0},i=en(n,new jt(1.53,2.15,44,52),new Ut({uniforms:{phase:e,cornerLight:t,alpha:{value:1}},transparent:!0,depthWrite:!1,side:Pn,forceSinglePass:!0,toneMapped:!1,vertexShader:`
      uniform float phase;
      varying vec2 pageUv;
      varying vec3 normalEye,eye;
      varying float corner,bend;
      void main(){
        vec2 axis=normalize(vec2(-.84,.54));
        float along=dot(position.xy,axis);
        float lift=smoothstep(-.17,0.,phase);
        float release=smoothstep(.13,.94,phase);
        float start=mix(.98,.42,lift)-.60*release;
        float radius=mix(.40,.62,release);
        float distanceFromFold=max(0.,along-start);
        float angle=min(distanceFromFold/radius,1.87-.88*release);
        float tail=distanceFromFold-radius*angle;
        float arc=radius*sin(angle)+tail*cos(angle);
        vec3 point=vec3(position.xy+axis*(arc-distanceFromFold),
                        .056+radius*(1.-cos(angle))+tail*sin(angle));
        vec3 n=vec3(-axis*sin(angle),cos(angle));
        // The sheet turns about the bound edge after the card reaches edge-on.
        float turn=2.81*smoothstep(.015,.94,phase);
        mat2 hinge=mat2(cos(turn),-sin(turn),sin(turn),cos(turn));
        point.xz=hinge*(point.xz-vec2(.74,.056))+vec2(.74,.056);
        n.xz=hinge*n.xz;
        pageUv=uv;
        corner=smoothstep(.28,1.07,along);
        bend=sin(angle);
        vec4 mv=modelViewMatrix*vec4(point,1.);
        eye=-mv.xyz;
        normalEye=normalMatrix*n;
        gl_Position=projectionMatrix*mv;
      }`,fragmentShader:`
      varying vec2 pageUv;
      varying vec3 normalEye,eye;
      varying float corner,bend;
      uniform float alpha,cornerLight;
      void main(){
        vec2 q=abs((pageUv-.5)*vec2(1.53,2.15))-vec2(.725,1.035);
        float edge=length(max(q,0.))+min(max(q.x,q.y),0.)-.04;
        float coverage=1.-smoothstep(-fwidth(edge),0.,edge);
        vec3 n=normalize(normalEye),v=normalize(eye);
        float facing=abs(dot(n,v));
        vec3 reflection=reflect(-v,n);
        float lightOffset=reflection.y-.48;
        float band=exp(-7.*lightOffset*lightOffset);
        float nacre=.5+.5*cos(5.8*facing+2.*bend+.6*pageUv.y);
        vec3 paper=mix(vec3(.59,.54,.60),vec3(.95,.84,.72),.32+.58*facing);
        vec3 pearl=mix(vec3(.45,.72,.82),vec3(.95,.66,.76),nacre);
        float sheen=band*(.20+.57*bend)+.17*(1.-facing);
        float foldOffset=bend-.52;
        float hollow=exp(-14.*foldOffset*foldOffset)*smoothstep(.03,.48,bend);
        float glint=corner*bend*cornerLight*(.58+.42*band);
        vec3 color=mix(paper,pearl,sheen);
        color=mix(color,vec3(.27,.23,.35),hollow*.59);
        color+=vec3(.47,.43,.36)*glint;
        float rim=smoothstep(-.014,0.,edge);
        color+=rim*vec3(.13,.12,.10);
        float opacity=.25+.18*(1.-facing)+.23*sheen+.25*glint+.13*hollow+.11*rim;
        gl_FragColor=vec4(color,coverage*alpha*opacity);
        #include <colorspace_fragment>
      }`})),s=1;return(r,o,a,l)=>{if(a&&(s=a.direction),l){let{x:h,y:c,z:f}=l.rotation;i.rotation.set(h,c*s,f*s)}e.value=r,t.value=1-ey(Math.abs(r)/.27)}}var sy=.2,P5=.05,G0=.36,no=.16,cl=.035,iy=sy+P5,xi=n=>Pt(n,0,1),q0=n=>n>=-1e-6;function ry(n,e,t){let i=n.elapsed,s=i===null?0:i+Math.min(e,.08),r=iy+no;i<r&&s>=r+cl&&(s=r),n.elapsed=s;let o=t?1:Qt(xi(s/sy)),a=t?G0:Math.max(0,s-iy),l=s-r,h=Qt(xi((a-no-cl)/(G0-no-cl))),c;return a<=.085?c=Math.PI+.15*Qt(a/.085):a<no?c=bn(Math.PI+.15,Math.PI/2,Qt((a-.085)/(no-.085))):a<=no+cl?c=Math.PI/2:a<.305?c=bn(Math.PI/2,-.12,1-(1-xi((a-no-cl)/(.305-no-cl)))**2):c=bn(-.12,0,Qt(xi((a-.305)/(G0-.305)))),{direction:n.direction,travel:o,flip:h,edgeAge:l,yaw:n.direction*(c+.23*(1-o)),light:t?0:(1-h)*xi(s/.07)}}function W0(n,e,t,i=0){let s=[],r=[],o=t.map(l=>new ft(l));n.forEach((l,h)=>{let c=n[(h+1)%n.length];s.push(...l,0,...c,0,...e);for(let f=0;f<3;f++)r.push(...o[h%o.length].toArray());if(i){s.push(...c,0,...l,0,...l,-i,...l,-i,...c,-i,...c,0);for(let f=0;f<6;f++)r.push(...o[h%o.length].toArray())}});let a=new Zt;return a.setAttribute("position",new Rt(s,3)),a.setAttribute("color",new Rt(r,3)),a.computeVertexNormals(),a}var I5="varying vec2 vUv; void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}";function Nd(n,e,t,i,s,r){let o=new Ut({vertexShader:I5,fragmentShader:`varying vec2 vUv;uniform vec3 dye;uniform float alpha;uniform float phase;
      void main(){${i}
      #include <colorspace_fragment>
      }`,uniforms:{dye:{value:new ft(s)},alpha:{value:1},phase:r??{value:0}},transparent:!0,depthWrite:!1,side:Pn,toneMapped:!1});return en(n,new jt(e,t),o)}function L5(n){let e=`
    vec2 p=abs(vUv-.5)*vec2(1.,1.4);
    float edge=max(max(p.x-.485,p.y-.684),(p.x+p.y-1.13)*.707);
    float line=1.-smoothstep(.005,.013,min(abs(edge),abs(edge+.030)));
    float dotDist=length(fract(vUv*vec2(41.,57.))-.5);
    float dots=(1.-smoothstep(.15,.26,dotDist))*(1.-smoothstep(.0,.16,-edge));
    gl_FragColor=vec4(dye,alpha*max(line,dots*.85)*(1.-smoothstep(0.,.014,edge)));`,t=Nd(n,1.55,2.17,e,1644830),i=Nd(n,1.55,2.17,e,16382194);return s=>{let r=.39*(1-Qt(xi(s/.76)));t.position.set(-r,r*.2,-.1),i.position.set(r,-r*.2,-.06),t.rotation.z=r*.1,i.rotation.z=-t.rotation.z}}function D5(n,e){let t=Nd(n,3.6,3.6,`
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
    gl_FragColor=vec4(pigment,alpha*min(.94,marks+.38*band+.19*haze+.28*glow));`,16308139,e);return t.material.userData.afterglow=!0,t.position.z=-.51,t}function k5(n,e){let i=new Ss(new Gs(1),Qo("CHAMPAGNE",e),24),s=new Rn;return i.instanceMatrix.setUsage(fr),i.frustumCulled=!1,i.position.z=.32,n.add(i),r=>{for(let o=0;o<24;o++){let a=o%2?1:-1,l=(o*47+11)%101/101,h=(o*31+7)%97/97,c=xi((r-l*.15)/(.72+h*.22)),f=1-(1-c)**2,u=.001+(.024+.037*l)*Math.sin(Math.PI*c)**.65;s.position.set(a*(.11+l*.29+f*(.57+l*1.2)),(h-.5)*(1.25+f*1.62)-.2*c*c,-.21+f*(.4+h*.75)),s.rotation.set(l*5+c*3,h*8-c*4,-a*(.62+l+c)),s.scale.set(u*.48,u*(1.1+l),u*.3),s.updateMatrix(),i.setMatrixAt(o,s.matrix)}i.instanceMatrix.needsUpdate=!0}}function F5(n){let e=[[[0,.94],[.59,.83],[.75,.52],[.14,.34],[-.06,.48]],[[-.06,.48],[.14,.34],[.75,.52],[.67,-.1],[.09,-.16]],[[.09,-.16],[.67,-.1],[.48,-.58],[-.045,-.42]],[[-.045,-.42],[.48,-.58],[0,-1.01],[.055,-.71]]],t={value:0},i=D5(n,t),s=k5(n,t),r=[],o=Qo("AMETHYST",t),a=Qo("CHAMPAGNE",t),l=Qo("ENGRAVED_LINER",t),h=new Hs({color:16768931,transparent:!0,opacity:.42,depthWrite:!1});for(let c of[-1,1]){let f=new Bt,u=new Bt;n.add(u,f);for(let[m,g]of e.entries()){let _=g.map(([A,S])=>[A>.2?c*A:A,S]),x=[c*(m===3?.14:.29),[.67,.14,-.36,-.72][m],.14],T=W0(_,x,[3479364,8603015,5056606,12159910,2693174],.085);en(f,T,o),en(u,T,l);let b=_.map(([A,S])=>new O(A,S,.012)),w=new Nl(new Zt().setFromPoints(b),h);f.add(w)}let d=[[0,.94],[.59,.83],[.75,.52],[.67,-.1],[.48,-.58],[0,-1.01]];for(let m=1;m<d.length;m++){let[g,_]=[d[m-1],d[m]].map(([y,T])=>[c*y,T]),x=([y,T])=>[y*.92,T*.94];en(f,W0([g,_,x(_),x(g)],[(g[0]+_[0])*.482,(g[1]+_[1])*.485,.045],[16773067,12294503,16771270,14859659]),a,0,0,.075)}let p=[[0,.94],[-.06,.48],[.14,.34],[.09,-.16],[-.045,-.42],[.055,-.71],[0,-1.01]],v=new Xi(p.map(([m,g])=>new Ne(m,g)));for(let[m,g]of p.slice().reverse())v.lineTo(m+c*.028,g);en(f,new jl(v),a,0,0,.115),r.push({wing:f,liner:u,side:c})}return(c,f)=>{t.value=c+.2*f,i.scale.setScalar(.91+.29*Qt(c)),i.rotation.z=c*.24+f*.08,s(c);let u=1-(1-c)**3;for(let{wing:d,liner:p,side:v}of r){d.position.set(v*(.075+1.5*u),.1*u,-.18+.5*u),d.rotation.set(.08*u,v*(.08+.99*u),-v*.18*u),d.scale.setScalar(1.08+.2*u);let m=Qt(xi((c-.05)/.82));p.position.set(v*(.07+1.32*m),-.06*m,-.35-.24*m),p.rotation.set(-.13*m,v*(.08+.73*m),v*.12*m),p.scale.setScalar(1.02+.18*m)}}}function U5(n,e){let t=new Bt,i=[];n.add(t);let s={value:0},r=Qo("OPAL",s);e.jewel=t,r.uniforms.backdrop=e.backdrop;let o=[[0,1.08],[.82,0],[0,-1.08],[-.82,0]],a=[16754136,8975610,16770212,12297215];o.forEach((l,h)=>{let c=o[(h+1)%4],f=([u,d])=>[u*.82,d*.82];en(t,W0([l,c,f(c),f(l)],[(l[0]+c[0])*.455,(l[1]+c[1])*.455,.13],[a[h],16776433,a[(h+1)%4],15329275],.065),r)});for(let l=0;l<2;l++){let h=new Bt;n.add(h);let c=.88-l*.12,[f,u,d]=["STAR_ORBIT","ORBIT_HALO","ORBIT_STAR"].map(v=>{let m=Qo(v,s);return m.uniforms.nearRing={value:l},m.userData.afterglow=!0,m.side=_s,m});en(h,new Dr(c,.015,12,80),f),en(h,new Dr(c,.034,12,80),u);let p=new Gs(.062);for(let v=0;v<8;v++){let m=vi*v/8,g=en(h,p,d,Math.cos(m)*c,Math.sin(m)*c);g.scale.set(.68,1.65,.6),g.rotation.z=m-Math.PI/2}i.push(h)}return(l,h)=>{s.value=l+.2*h;let c=1-(1-l)**2;t.position.z=.26+9.6*c,t.scale.setScalar(.87+.39*c),t.rotation.set(.16*(1-c),-.26*(1-c),.1*c),i[0].position.set(-.075*c,.04*c,-.44-.88*c),i[1].position.set(.095*c,-.035*c,.12+1.58*c),i[0].rotation.set(.17+.54*l,.19+.5*l,1.7*l+.24*h),i[1].rotation.set(-.45-.4*l,1.12-.63*l,-1.85*l-.3*h);for(let f of i)f.scale.setScalar(1.05+.53*c)}}var N5=[L5,ny,ty,F5,U5],X0=1.2,B5=[.17,.32,.44/X0,.395,.4];function oy(n){let e=new Map,t={jewel:null,backdrop:{value:null},portrait:{value:null}},i=new Ne,s=null,r=null,o=null,a=0,l=0;function h(f){r&&(r.root.visible=!1),t.portrait.value=null,r=f,r&&r.root.position.set(0,0,0),o=null,a=0,l=-1/0}let c=()=>h(null);return{select(f){if(!e.has(f)){let d=new Bt,p=new Bt;d.add(p);let v=N5[f](p,t),m=new Map;p.traverse(S=>{S.material&&m.set(S.material,S.material.opacity)});let g=Nd(d,.24,2.52,`
          vec2 d=abs(vUv-.5)*2.;
          float glow=exp(-d.x*5.)*(1.-smoothstep(.60,1.,d.y));
          gl_FragColor=vec4(mix(dye,vec3(1.),exp(-d.x*17.)),alpha*glow);`,[16250348,16772571,13817850,16768938,12057343][f]);g.material.opacity=f===1?.22:1,d.visible=!1,n.add(d);let _=B5[f],x=f>=3,y=f===4,T=f===2,b=f===1?.045:T?.065/X0:0,w=y?.16:T?.1/X0:b?.1:0,A=y?.78:f===3?.42:_/2;e.set(f,{root:d,burst:p,blade:g,pose:v,materials:m,motionTime:_,fadeTime:A,highTier:x,opal:y,flipScreen:T,leadTime:b,handoffTime:w})}let u=e.get(f);r?.handoffTime&&r.root.visible&&r.burst.visible?o=u:h(u)},draw(f,u,d,p,v){if(!r)return;if(d){c();return}let m=1;o&&(a+=Math.min(u,.05),a>=r.handoffTime||!f||f.edgeAge>=-.075?h(o):(m=1-Qt(a/r.handoffTime),r.leadTime&&p&&r.root.position.copy(p.position),f=null));let{root:g,burst:_,blade:x,pose:y,materials:T,motionTime:b,fadeTime:w,highTier:A,opal:S,flipScreen:M,leadTime:R}=r;l=f?f.edgeAge:l+(A?Math.min(u,.05):u);let k=xi((l-b/2)/w);if(k===1||!f&&l<0){h(o);return}if(g.visible=l>=-.075,!g.visible)return;f&&(g.scale.x=f.direction);let I=S&&k>0?1-.5*(1-k)**(2*w/b):xi(l/b);if(_.visible=q0(l+R),_.visible){M&&(o?p?.userData.surface?.subject?.value!==t.portrait.value&&(t.portrait.value=null):t.portrait.value=v?.userData.surface?.subject?.value??null,_.visible=!!t.portrait.value),(!o||S)&&y(l<0?l/b:I,Qt(k),f,v);let V=1-Qt(k),H=S?1-Qt(xi((l-.08)/.38)):A?1-Qt(xi(k/.8)):V;t.jewel?.parent===_&&(t.jewel.visible=H>0);let ae=R&&l<0?Qt(xi(1+l/R)):1;for(let[z,ie]of T){let ue=ae*m*(z.userData.afterglow?V:H);z.isShaderMaterial?z.uniforms.alpha.value=ue:z.opacity=ie*ue}}let F=f?f.yaw*f.direction:0;return x.position.set(l<0?-.76*Math.cos(F):0,0,.85),x.scale.set(.22+.96*(1-xi(Math.abs(l)/.075)),1,1),x.material.uniforms.alpha.value=x.material.opacity*m*(l<0?xi(1+l/.075):1-xi(l/.083)),x.visible=x.material.uniforms.alpha.value>0,!0},captureRefraction(f,u,d){if(!r?.root.visible||!r.burst.visible||!t.jewel?.visible||t.jewel.parent!==r.burst)return;f.getDrawingBufferSize(i);let p=Math.min(.5,1024/Math.max(i.x,i.y)),v=Math.max(1,Math.round(i.x*p)),m=Math.max(1,Math.round(i.y*p));s?s.setSize(v,m):(s=new Hn(v,m,{colorSpace:or}),t.backdrop.value=s.texture);let g=f.getRenderTarget(),_=f.shadowMap.autoUpdate;t.jewel.visible=!1;try{f.shadowMap.autoUpdate=!1,f.setRenderTarget(s),f.render(u,d)}finally{f.setRenderTarget(g),f.shadowMap.autoUpdate=_,t.jewel.visible=!0}},dispose(){c(),t.backdrop.value=null,s?.dispose();for(let{root:f}of e.values())f.removeFromParent(),$r(f);e.clear()},stop:c}}var ly=`varying vec2 vUv;
void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,io=n=>Math.min(1,Math.max(0,n)),Y0=[16730298,12827903,16767849,11497983,16514303],cy=[qt,16774607,16768666,16777202,12888063],Dn=new Rn,ay=[16770637,13434624,16054015,9395455];function O5(n,e){let t=20+e*3,i=n(new Gs(1),new nn({transparent:!0,depthWrite:!1}),t);for(let r=0;r<t;r++)i.setColorAt(r,new ft(ay[r%ay.length]));let s=n(new jt(1.72,2.4),new Ut({vertexShader:ly,uniforms:{progress:{value:0}},transparent:!0,depthWrite:!1,fragmentShader:`varying vec2 vUv;uniform float progress;
    void main(){
      vec2 p=abs(vUv-.5);
      float chamfer=max(max(p.x,p.y),.57*(p.x+p.y));
      float ink=1.-smoothstep(.003,.013,abs(chamfer-.443));
      float violet=1.-smoothstep(.003,.011,abs(chamfer-.474));
      float screen=1.-smoothstep(.11,.25,length(fract(vUv*vec2(41.,57.))-.5));
      float halo=screen*(1.-smoothstep(.38,.69,length(p)))*.40;
      gl_FragColor=vec4(mix(vec3(1.,.9,.23),vec3(.56,.36,1.),violet),
        (ink+violet*.82+halo)*(1.-progress));
    }`}));return s.position.z=-.1,(r,o,a,l)=>{let h=io((r-.05)/.5);s.visible=h>0&&h<1,s.scale.setScalar(l?.87+.08*Math.sqrt(h):.96+.61*Math.sqrt(h)),s.material.uniforms.progress.value=h;let c=io((r-.035)/.65);i.visible=c>0&&c<1,i.material.opacity=Math.sin(c*Math.PI)**.65;for(let f=0;i.visible&&f<t;f++){let u=f*2.39996,d=f*37%101/101,p=.64+Math.sqrt(c)*(.43+d*.72),v=l?.39+.37*Math.sqrt(c)*(.65+.35*d):p;Dn.position.set(Math.cos(u)*v,Math.sin(u)*v*1.3,.1+d*.52*c);let m=.028+d*.042;Dn.scale.set(m,m*(f%3===0?2.8:1.2),m),Dn.rotation.set(u,u+c*4,u+c*3),Dn.updateMatrix(),i.setMatrixAt(f,Dn.matrix)}i.instanceMatrix.needsUpdate=i.visible}}function z5(n,e){let t=N0(n,e,{smoke:!1}),i=24,s=n(new Gs(.055),new nn({transparent:!0,depthWrite:!1}),i);for(let r=0;r<i;r++)s.setColorAt(r,new ft((r%2?Y0:cy)[r%5]));return(r,o,a,l)=>{let h=.28*io(r/.92);t.draw(h,kd(h,e),a,l),s.material.opacity=io(r/.19)*io((.92-r)/.14);for(let c=0;c<i;c++){let f=c/i,u=f*Math.PI*6+r*8,d=(.62+f*.65)*(1-.46*r);Dn.position.set(d*Math.cos(u)*(l?.55:1),jo+f*(1.7+r),d*Math.sin(u)),Dn.rotation.set(u,f,u),Dn.scale.setScalar(.6+f),Dn.updateMatrix(),s.setMatrixAt(c,Dn.matrix)}s.instanceMatrix.needsUpdate=!0}}var V5=`varying vec2 vUv;uniform float burst;
void main(){
  vec2 p=vUv-.5; float r=length(p),a=atan(p.y,p.x);
  float wave=exp(-abs(r-mix(.04,.48,burst))*73.);
  float fresnel=pow(abs(cos(a*2.+burst*3.)),4.);
  float cross=pow(abs(cos(2.*(a-.12))),26.)*exp(-r*6.);
  float pin=exp(-r*26.);
  vec3 ink=.64+.36*cos(vec3(0.,2.1,4.2)+a*1.55+r*14.+burst*3.);
  float aOut=(wave*(.48+.52*fresnel)+.84*cross+.5*pin)*sin(3.14159*burst);
  gl_FragColor=vec4(mix(ink,vec3(1.,.98,1.),clamp(cross+pin,0.,1.))*1.32,aOut);
}`;function Bd(n,e,t,{smoke:i=!0}={}){if(n==="double"){let g=new Bt,_=Bd("ascend",e,t,{smoke:!1}),x=Bd("foil",!1,t);return g.add(_.root,x.root),{root:g,draw(y,T,b,w){_.draw(y,T,b,w),x.draw(y+.15,T,b,w)},dispose(){_.dispose(),x.dispose(),g.removeFromParent()}}}let s=new Bt,r=[];function o(g,_,x){let y=x?new Ss(g,_,x):new sn(g,_);return y.frustumCulled=!1,s.add(y),r.push(()=>{x&&y.dispose(),g.dispose(),_.dispose()}),y}let a=g=>({root:s,draw:g,dispose(){s.removeFromParent();for(let _ of r)_();s.clear()}});if(n==="new")return a(O5(o,t));if(n==="cutin")return a(z5(o,e));let l=n==="foil",h=l?32:e?30:26,c=l?Y0:cy,f=o(l?new Gs(1):new zl(1,2,3),new bi({metalness:l?.78:.24,roughness:.21,emissive:l?4469317:6837777,transparent:!0,depthWrite:!1}),h);for(let g=0;g<h;g++)f.setColorAt(g,new ft(c[g%c.length]).multiplyScalar(1.45));let u=l?[]:[16767570,9395455].map(g=>o(new Zl(.959,1,4),new nn({color:g,transparent:!0,depthWrite:!1,side:Pn}))),d,p,v;if(l){v=o(new jt(3.42,3.42),new Ut({vertexShader:ly,fragmentShader:V5,uniforms:{burst:{value:0}},transparent:!0,depthWrite:!1})),v.position.z=.28;let g=new Aa([new O(-.5,-.46,0),new O(-.22,-.08,.14),new O(.24,.14,.03),new O(.59,.53,-.04)]);p=o(new Jl(g,14,.014,3,!1),new nn({transparent:!0,depthWrite:!1}),6);for(let _=0;_<6;_++)p.setColorAt(_,new ft(Y0[_%5]).multiplyScalar(1.8))}else d=N0(o,e,{smoke:i});function m(g,_,x,y){let T=io(l?(g-.22)/1.34:(g-.31)/.64);f.visible=T>0&&T<1,f.material.opacity=Math.min(1,T*12,(1-T)*5);for(let b=0;f.visible&&b<h;b++){let w=b*2.39996,A=b*37%101/101,S=b%2?1:-1;if(l){let R=S*(.24+A*.84)*T;Dn.position.set(Math.cos(w)*(.34+T*(.34+A*.28))+R,Math.sin(w)*(.49+T*(.4+A*.3))+R,.16+T*(.21+.43*A))}else{let R=(A+T*(1.46+.57*A))%1,k=(y?.54:1)*(.74+.38*A+.13*R);Dn.position.set(S*k+.045*Math.sin(w+T*10),jo+R*x*_.head,-.16+.2*Math.cos(w))}y&&l&&(Dn.position.x*=.36,Dn.position.y*=.6);let M=(.035+A*.054)*(y?.72:1);Dn.scale.set(M*(l?1:.52),M*(l?1.7:2.3+3.2*A),M*.58),Dn.rotation.set(l?w+T*4:0,w+T*6,l?w+T*2:0),Dn.updateMatrix(),f.setMatrixAt(b,Dn.matrix)}if(f.instanceMatrix.needsUpdate=f.visible,l){let b=io((g-.48)/.52);v.visible=b>0&&b<1,v.scale.setScalar(y?.45:1),v.material.uniforms.burst.value=b,p.visible=f.visible,p.scale.set(y?.42:1,y?.65:1,1),p.material.opacity=.82*Math.sin(T*Math.PI);for(let w=0;w<6;w++){let A=w*1.047;Dn.position.set(Math.cos(A)*(.6+T*.56),Math.sin(A)*(.86+T*.63),.22),Dn.rotation.set(0,A*.5,-.27+A*.16),Dn.scale.setScalar(.18+.83*T),Dn.updateMatrix(),p.setMatrixAt(w,Dn.matrix)}p.instanceMatrix.needsUpdate=!0}else u.forEach((b,w)=>{let A=io((g-.285-w*.035)/.43);b.visible=A>0&&A<1,b.position.z=.21-w*.04,b.scale.set((1.54+w*.22)*Math.sqrt(A)+.06,(1.83+w*.25)*Math.sqrt(A)+.08,1),y&&b.scale.multiplyScalar(.42),b.material.opacity=(1-A)*.94}),d.draw(g,_,x,y)}return a(m)}var hy=n=>Math.min(1,Math.max(0,n)),H5=n=>1-(1-hy(n))**3,fy=["#fff6ab","#ffcd43","#b56d17","#fffbea"],uy=["#fff1ff","#c3bcff","#9957ec","#ff83cc"];function so(n,e,t){n.beginPath(),n.moveTo(t[0],t[1]);for(let i=2;i<t.length;i+=2)n.lineTo(t[i],t[i+1]);n.closePath(),n.fillStyle=e,n.fill()}function G5(n,e){let t=n.createLinearGradient(0,-.72,.56,.69);t.addColorStop(0,e[3]),t.addColorStop(.26,e[1]),t.addColorStop(.5,e[2]),t.addColorStop(.83,e[0]),t.addColorStop(1,e[2]),so(n,t,[0,-1,.83,-.12,0,1]);let i=n.createLinearGradient(0,-1,.83,-.12);i.addColorStop(0,e[2]),i.addColorStop(.54,e[0]),i.addColorStop(1,e[1]),so(n,i,[0,-1,.83,-.12,.24,.05]),so(n,e[3],[0,-1,.24,.05,0,-.12]),so(n,e[0],[0,-.12,.24,.05,0,1]),so(n,e[1],[.24,.05,.83,-.12,.44,.23]),so(n,e[3],[.24,.05,.83,-.12,.31,.065]),so(n,e[2],[0,1,.24,.05,.13,.53])}function W5(n,e,t,i,s){n.save(),n.globalAlpha=i;for(let r=0;r<s;r++){n.save(),n.rotate(r*2.39996);let o=e*(.32+t*(.78+r%5*.14)),a=e*(.12+r%4*.1),l=e*(r%3===0?.024:.008);so(n,(r%2?fy:uy)[r%4],[o,0,o+a,-l,o+a*1.24,0]),n.restore()}n.restore()}function dy(n,e){let t=e.compact||e.multiCard,i=document.createElement("div");i.className="double-reveal"+(t?" batch":""),i.setAttribute("aria-hidden","true");let s=document.createElement("canvas");i.append(s),n.append(i);let r=s.width=t?320:720,o=s.height=t?448:r,a=s.getContext("2d");function l(h,c){let f=hy((h-.32)/1.03),u=c?Math.min(c.x,n.clientWidth-c.x,r/o*c.y,r/o*(n.clientHeight-c.y)):0,d=c?Math.min(e.multiCard?c.statAnchor.width:c.width*(t?1.55:2.75),2*(u-3)):0;if(i.hidden=d<=0||f===0||f===1,i.hidden)return;i.style.left=c.x+"px",i.style.top=c.y+"px",i.style.width=d+"px",i.style.opacity=String(Math.sin(f*Math.PI)),a.clearRect(0,0,r,o),a.save(),a.translate(r*.5,o*.5);let p=Math.min(r,o)*.225,v=H5(Math.min(1,f*2.2));W5(a,p,v,1-f,t?16:36);for(let m of[-1,1]){a.save(),a.scale(m,1),a.translate(p*(.32+.38*v),p*.05);for(let g=0;g<4;g++)a.save(),a.rotate(.34+v*.44+g*.26),a.translate(p*(.08+g*.085)*v,-p*(.04+g*.085)*v),a.scale(p*(.29-g*.049),p*(.87-g*.16)),G5(a,m<0?fy:uy),a.restore();a.restore()}a.restore()}return{paint:l,remove:()=>i.remove()}}var py=n=>Math.max(0,Math.min(1,n)),zi=(n,e,t)=>py((n-e)/(t-e)),Js=new Path2D;Js.moveTo(0,134);Js.arcTo(-94,134,-94,127,7);Js.arcTo(-94,-134,-87,-134,7);Js.arcTo(94,-134,94,-127,7);Js.arcTo(94,134,87,134,7);Js.closePath();var Od=2*456-56+2*Math.PI*7,hl=new Path2D("M0 -1 L.16 -.19 L1 0 L.16 .19 L0 1 L-.16 .19 L-1 0 L-.16 -.19 Z"),X5=new Path2D("M-91 -97 Q-90 -121 -69 -127 L-53 -130 M-86 -130 Q-76 -127 -81 -118 Q-90 -114 -90 -104 M-88 -125 L-82 -128 L-84 -121 L-90 -119 Z M-78 -123 Q-69 -124 -63 -128"),q5=new Path2D("M-41 -132 Q-21 -133 -10 -127 L0 -134 L10 -127 Q21 -133 41 -132 M-22 -128 L-10 -125 L0 -119 L10 -125 L22 -128 M0 -132 L5 -127 L0 -122 L-5 -127 Z"),my=.04,K0=my+.26/(1.25*1.25),ta=.3,Z0=.06,gy=K0+ta+Z0,vy=.045,j0=[-52,-26,0,26,52],zd=gy+vy*(j0.length-1)+.06,xy=zd+.14,$0=new Path2D("M0 -6 L5 0 L0 6 L-5 0 Z");function yy(n){let e=(n-gy)/vy,t=zi(n,zd,xy);return{charge:e,lit:Math.min(j0.length,Math.max(0,1+Math.floor(e))),burst:t,flash:Math.sin(Math.PI*t),released:n>=zd}}var ea;function Y5(){if(ea)return ea;ea=document.createElement("canvas"),ea.width=448,ea.height=616;let n=ea.getContext("2d");n.setTransform(2,0,0,2,224,308);let e=n.createLinearGradient(-80,-134,67,134);e.addColorStop(0,"#ffcc5921"),e.addColorStop(.47,"#ffdc8010"),e.addColorStop(1,"#ffc3441c"),n.fillStyle=e,n.fill(Js),n.strokeStyle="#ffb93491",n.shadowColor="#ffae25",n.shadowBlur=17,n.lineWidth=3.4,n.stroke(Js);let t=n.createLinearGradient(-94,-134,94,134);t.addColorStop(0,"#fffad8"),t.addColorStop(.32,"#ffe491bb"),t.addColorStop(.62,"#fffbe6"),t.addColorStop(1,"#ffe996"),n.strokeStyle=t,n.shadowColor="#ffdf76",n.shadowBlur=6,n.lineWidth=1.45,n.stroke(Js),n.lineCap="round",n.lineJoin="round";for(let i of[-1,1]){n.save(),n.scale(1,i),n.strokeStyle="#ffe596df",n.lineWidth=1.1,n.stroke(q5);for(let s of[-1,1])n.save(),n.scale(s,1),n.strokeStyle="#fff2b3",n.lineWidth=1.45,n.stroke(X5),n.translate(-83,-123),n.scale(3,5.5),n.fillStyle="#fffbe7",n.fill(hl),n.restore();n.restore()}return ea}function _y(n){let e=document.createElement("canvas");e.className="break-drop-frame",e.setAttribute("aria-hidden","true"),e.width=448,e.height=960;let t=e.getContext("2d");t.scale(2,2);function i(h,c){t.strokeStyle=h,t.lineWidth=c,t.stroke(Js)}function s(h,c,f){let u=f*(1-zi(c,0,.09)),d=18+108*h*h;t.save();for(let p of[.48,.22])t.save(),t.translate(0,-p*d),t.globalAlpha=u*(p>.3?.2:.4),i(p>.3?"#dbb5ff":"#ffe09a",p>.3?1.3:2.3),t.restore();t.globalAlpha=u;for(let p of[-119,123]){let v=t.createLinearGradient(0,p-d,0,p);v.addColorStop(0,"#edb5ff00"),v.addColorStop(.3,"#ffbf6530"),v.addColorStop(.78,"#ffc75bcb"),v.addColorStop(1,"#fff9cb"),t.fillStyle=v;for(let m of[-1,1])t.save(),t.scale(m,1),t.beginPath(),t.moveTo(90,p),t.quadraticCurveTo(96,p-d*.62,91,p-d),t.quadraticCurveTo(91,p-d*.43,85,p),t.fill(),t.fillRect(82,p-d*.71,1.4,d*.71),t.fillRect(96,p-d*.91,1,d*.91),t.restore()}t.restore()}function r(h,c){if(h>ta+Z0)return;let u=Od*zi(h,0,ta),d=1-zi(h,ta,ta+Z0);t.save(),t.lineCap="round",t.globalAlpha=c*(1-zi(h,0,.065))*.6,i("#fff4b8",3.8),t.globalAlpha=c*d;for(let[m,g,_]of[[154,7,"#ffb73966"],[92,4.4,"#ffcf66"],[37,2.8,"#fff6bc"],[12,2,"#ffffff"]]){let x=Math.min(u,m*d);x<=0||(t.setLineDash([x,Od-x]),t.lineDashOffset=x-u,i(_,g))}let p=Math.PI*7/2,v=87+p/2;for(let[m,g,_]of[[-91,131,254],[-91,-131,174],[91,-131,254],[91,131,174]]){let x=Math.sin(Math.PI*zi(h,ta*v/Od,ta*v/Od+.07));x>.001&&(t.save(),t.translate(m,g),t.scale(9*x,14*x),t.fillStyle="#fffbe5",t.fill(hl),t.restore()),v+=_+p}t.restore()}function o(h){let c=zi(h,0,.31),f=Math.sin(Math.PI*c)**.65;if(f<=.001)return;let u=127-263*(1-(1-c)**1.7),d=134-203*c**2,p=(u+d)*.5,v=t.createLinearGradient(0,u,0,d);v.addColorStop(0,"#ffffff"),v.addColorStop(.16,"#fff3a3"),v.addColorStop(.42,"#ffd451"),v.addColorStop(.76,"#e9842bc9"),v.addColorStop(1,"#bb642300");for(let m of[-1,1])t.save(),t.scale(m,1),t.globalAlpha=f,t.fillStyle=v,t.beginPath(),t.moveTo(89,d),t.bezierCurveTo(57,p+31,86,p+4,82,u),t.bezierCurveTo(100,p-2,76,p+17,91,d),t.fill(),t.strokeStyle="#fff4ba",t.lineWidth=1.7,t.beginPath(),t.moveTo(91,d),t.bezierCurveTo(64,p+24,93,p,82,u),t.stroke(),t.translate(82,u),t.scale(7+7*f,21*f),t.fillStyle="#fffbda",t.fill(hl),t.restore()}function a(h){j0.forEach((c,f)=>{t.save(),t.translate(c,134);let u=f<h.lit,d=Math.sin(Math.PI*py(h.charge-f));t.strokeStyle=u?"#fff2af":"#ce9bff",t.fillStyle=u?"#ffc04d":"#553579",t.lineWidth=1.35,t.fill($0),t.stroke($0),t.beginPath(),t.moveTo(0,-4.7),t.lineTo(3.9,0),t.lineTo(0,3.8),t.fillStyle=u?"#fffadc":"#ad82cf",t.fill(),h.flash>.001&&(t.save(),t.globalAlpha*=h.flash,t.scale(1+2.6*h.burst,1+1.65*h.burst),t.lineWidth=1.2,t.strokeStyle="#cf8cff",t.shadowColor="#a944ff",t.shadowBlur=6,t.stroke($0),t.restore());let p=Math.max(d,h.flash);p>.001&&(t.scale(3+11*p,4+12*p),t.fillStyle="#fff8c9",t.shadowColor="#ffbe31",t.shadowBlur=7*p,t.fill(hl)),t.restore()})}function l(h,c=0,f){let u=zi(h,my,K0),d=h-K0,p=zi(d,0,.22),v=f?1-zi(h,zd+.055,xy):1-zi(d,.22,.46);if(e.hidden=h<=0||v<=0,e.hidden)return;t.clearRect(0,0,224,480),t.save();let m=-145*(1-u**2.6);t.translate(112,322+m-4*Math.sin(Math.PI*p)),t.rotate(c);let g=zi(h,0,.075)*v;if(u>0&&d<.09&&s(u,d,g),t.globalAlpha=g,t.drawImage(Y5(),-112,-154,224,308),f&&a(f),d>=0){o(d),r(d,v);for(let _ of[-1,1]){let x=n?15:10;for(let T=0;T<x;T++){let b=(T*37+11)%97/97,w=zi(d,b*.045,.21+b*.22);w===0||w===1||(t.save(),t.globalAlpha=v*Math.sin(Math.PI*w)**.55,t.translate(_*(88-(9+b*22)*Math.sin(w*Math.PI)),121-(35+b*115)*w*(2-w)+18*w*w),t.rotate(_*(b*3+w*5)),t.scale(2+2.4*b,4+6*b),t.fillStyle=T%4===0?"#c293ff":T%2?"#fff6c1":"#ffb330",t.fill(hl),t.restore())}let y=Math.sin(Math.PI*zi(d,0,.17));t.save(),t.globalAlpha=y,t.translate(_*81,126),t.scale(17*y,34*y),t.fillStyle="#fffbe3",t.fill(hl),t.restore()}}t.restore()}return{canvas:e,paint:l}}var ni=n=>Math.min(1,Math.max(0,n)),Wt=(n,e)=>{let t=document.createElement("div");return t.className=n,e&&(t.textContent=e),t};function My(n,e,t,i){let s=Wt("stat-counter"),r=Wt("stat-caption",e);i>t&&r.append(Wt("stat-gain","+"+(i-t)));let o=Wt("stat-wheels"),a=String(i).length,l=Array.from({length:a},(h,c)=>{let f=Wt("stat-digit"),u=Wt("stat-strip");return f.append(u),o.append(f),{place:10**(a-1-c),strip:u,current:null}});return s.append(r,o),n.append(s),h=>{for(let c of l){let{current:f,next:u,offset:d}=Wu(h,c.place);c.current!==f&&(c.strip.textContent=(f||"\xA0")+`
`+u,c.current=f),c.strip.style.transform="translateY("+-d+"em)"}}}function K5(n,e){let t=n.isMaxBreakNow,i=Wt("double-cutin"),s=["upper","lower"].map(o=>{let a=Wt("double-cutin-half "+o),l=Wt("double-cutin-panel"),h=Wt("double-cutin-portrait"),c=document.createElement("img"),f="./assets/series-"+n.seriesId+".webp";c.alt="",c.src=e?.(n)||f,c.addEventListener("error",()=>{c.src=f},{once:!0}),h.append(c);let u=Wt("double-cutin-copy");return u.append(Wt("double-cutin-tag",t?"JACKPOT // MAX BREAK \xD7 KIRA":"JACKPOT // DOUBLE TRIGGER"),Wt("double-cutin-title","LIMIT BREAK \xD7 KIRA FOIL"),Wt("double-cutin-subtitle",t?"\u6EE1\u7834\u8FBE\u6210 \xD7 \u9540\u5F69\u95EA\u5361":"\u754C\u9650\u7A81\u7834 \xD7 \u9540\u5F69\u95EA\u5361"),Wt("double-cutin-card",n.name),Wt("double-cutin-level","\u25C6 "+n.prevBreakLevel+" \u2192 "+n.newBreakLevel+" \u25C6")),l.append(h,u),a.append(l),i.append(a),a});function r(o,a){let h=1-(1-ni(o/.19))**3,c=ni((o-a+.3)/.3),f=1+.045*ni(o/a);i.style.opacity=String(1-c**2),i.style.setProperty("--entry-x",-120*(1-h)+"%"),i.style.setProperty("--push",String(f)),s.forEach((u,d)=>{let p=d===0?-1:1;u.style.transform="translate("+p*105*c+"%, "+p*35*c+"%)"})}return{root:i,paint:r}}function by(n,e){let t=new Map;function i(){let a;for(let l of t.values())l.spot?.opacity>(a?.opacity??0)&&(a=l.spot);n.classList.toggle("is-lit",!!a),a&&(n.style.setProperty("--spot-x",a.box.x+"px"),n.style.setProperty("--spot-y",a.box.y+"px"),n.style.setProperty("--spot-size",a.box.width*.82+"px"),n.style.setProperty("--spot-opacity",String(a.opacity)),n.style.setProperty("--spot-ink",a.foil?"#57478c":"#675131"))}function s(a){let l=t.get(a);l?.root?.remove(),l?.statAnchor?.remove(),l?.doubleEffect?.remove(),t.delete(a),i()}function r(a,l){let h=a.card,c=l==="double";if(s(a.index),l==="cutin"){let V=K5(h,e);a.multiCard&&V.root.classList.add("slot-cutin"),V.root.dataset.slot=a.index,n.append(V.root),t.set(a.index,V);return}if(l==="new"){let V=Wt("new-reveal"+(a.multiCard||a.compact?" batch":""));V.dataset.slot=a.index,V.hidden=!0;let H=Wt("new-seal"),ae=Wt("new-impact"),z=Wt("new-register");for(let ue=0;ue<16;ue++){let Te=Wt("new-ray");Te.style.setProperty("--angle",ue*22.5+9+"deg"),ae.append(Te)}for(let ue=0;ue<4;ue++)z.append(Wt("new-corner"));let ie=Wt("new-caption","// \u9996\u6B21\u6536\u5F55");ie.append(Wt("new-rank",h.rarity)),H.append(Wt("new-word","NEW!"),ie),V.append(ae,z,H),n.append(V),t.set(a.index,{root:V,seal:H,rays:ae,frame:z});return}let f=l==="foil"||c,u=l==="ascend"||c,d=c?dy(n,a):null,p=l+(a.compact||a.multiCard?" batch":""),v=Wt("reveal-card-fx "+p),m=Wt("reveal-stat-anchor "+p);v.dataset.slot=m.dataset.slot=a.index,v.hidden=!0;let g=Wt("reveal-slug"),_=Wt("reveal-title",c?"LIMIT BREAK \xD7 KIRA":f?h.didFoilUpgrade?"\u2726 FOIL UPGRADE":"\u2726 KIRA FOIL":"LIMIT BREAK"),x=Wt("reveal-subtitle",c?h.isMaxBreakNow?"\u6EE1\u7834\u8FBE\u6210 \xD7 \u9540\u5F69\u95EA\u5361":"\u754C\u9650\u7A81\u7834 \xD7 \u9540\u5F69\u95EA\u5361":f?h.didFoilUpgrade?"\u95EA\u5361\u5347\u683C":"\u9540\u5F69\u95EA\u5361":"\u754C\u9650\u7A81\u7834");g.append(_,x);let y=Wt("reveal-stat-jump"),T=Wt("reveal-register"),b=[],w=Wt("max-break-seal","\u2605 MAX LIMIT BREAK \u2605");w.hidden=!0,y.append(Wt("jump-mult",c?"\u7A81\u7834 "+h.prevBreakLevel+"\u2192"+h.newBreakLevel+" \xB7 \u95EA\u5361 \xD71.1":f?"\xD71.1":"\u5F53\u524D\u500D\u7387 \xD7"+(1+.05*h.newBreakLevel).toFixed(2)));let{fromAtk:A,fromHp:S,toAtk:M,toHp:R}=V0(h,l),k={};if(M>A||R>S){y.classList.add("has-gains");let V=Wt("stat-pair");k.atk=My(V,"ATK",A,M),k.hp=My(V,"HP",S,R),y.append(V)}let I=u?_y(h.isMaxBreakNow):null;if(u){T.append(Wt("break-counter",h.prevBreakLevel+" \u2192 "+h.newBreakLevel));for(let V=1;V<=5;V++){let H=Wt("break-gem");T.append(H),b.push(H)}g.append(w,T),v.append(I.canvas,Wt("ascend-trails"))}v.append(g),n.append(v),m.append(y),n.append(m);let F=n.getBoundingClientRect();t.set(a.index,{layerWidth:F.width,root:v,heading:g,stats:y,statAnchor:m,crown:w,chain:b,counters:k,doubleEffect:d,dropFrame:I})}function o(a,l,h){let c=t.get(a.index);if(!c)return;let{phase:f,t:u,length:d}=l,p=f==="double",v=f==="foil"||p,m=f==="ascend"||p;if(f==="cutin"){if(a.multiCard){if(c.root.hidden=!h,!h)return;c.root.style.left=h.x+"px",c.root.style.top=h.y+"px",c.root.style.width=Math.min(h.width,h.statAnchor.width)+"px"}c.paint(u,d);return}if(!c.root||!h)return;c.root.hidden=u>=d,c.doubleEffect?.paint(u,h);let{root:g,seal:_,rays:x,heading:y,stats:T,crown:b,chain:w,counters:A,statAnchor:S}=c,M=h.width,R=M*1.4;g.style.left=h.x+"px",g.style.top=h.y+"px",g.style.width=M+"px";let k=ni((d-u)/(v?.24:.17)),I=f==="new"&&["SR","SSR","UR"].includes(a.card.rarity);if(a.multiCard||(c.spot=!p&&(v||m)||I?{box:h,foil:v,opacity:ni(u/.14)*k*(I?.49:a.compact?.72:.93)}:null,i()),_){let z=ni(u/.16),ie=ni((u-.16)/.16),ue=ni((u-.54)/.28)**2,Te=1+.58*(1-z)**2+.09*Math.sin(ie*Math.PI)-.76*ue;_.style.left=50+(100*.11-50)*ue+"%",_.style.top=56+(100*-.005-56)*ue+"%",_.style.transform="translate(-50%,-50%) rotate("+(-16+9*z+-10*ue)+"deg) scale("+Te+")",_.style.setProperty("--register-offset",(1-z)*.09+.018*Math.sin(ie*Math.PI)+"em"),_.style.setProperty("--new-glint",150-200*ni((u-.16)/.38)+"%"),c.frame.style.transform="rotate("+(-7+7*z)+"deg) scale("+(1.19-.19*z+.035*Math.sin(ie*Math.PI))+")",g.style.opacity=String(ni(u/.035)*k);let Ke=ni((u-.1)/.53);x.style.transform="scale("+(.54+.75*(1-(1-Ke)**3))+")",x.style.opacity=String(ni(u/.1)*(1-Ke*Ke));return}g.style.setProperty("--head-inset",Math.max(10,115+R/2-h.y)+"px");let F=m&&a.card.isMaxBreakNow?yy(u):null;g.style.opacity=String(F?ni((d-u)/.085):k);let V=ni((u-(p?.15:v?.49:.2))/.105);if(y.style.opacity=String(V),y.style.transform="translateX(-50%) skewX(-10deg) rotate(-3deg) translateX("+(1-V)*-22+"px)",m){if(c.dropFrame.paint(u,h.roll,F),!p&&!a.multiCard&&!a.compact&&M>185&&c.layerWidth>560){let ie=h.x+M*.72+100<c.layerWidth?1:-1,ue=Math.max(110,Math.min(c.layerWidth-110,h.x+ie*M*.67));y.style.left=M/2+ue-h.x+"px"}g.style.setProperty("--rise",-R*.48*l.pillar.head+"px"),g.style.setProperty("--rise-alpha",String(Math.sin(Math.PI*ni((u-.3)/.65)))),w.forEach((ie,ue)=>{let Te=!F&&ue===a.card.newBreakLevel-1&&l.level<a.card.newBreakLevel,Ke=F?Math.max(F.flash,Math.sin(Math.PI*ni(F.charge-ue))):ue===l.level-1?Math.sin(Math.PI*ni((u-.49)/.19)):0;ie.classList.toggle("lit",ue<(F?F.lit:l.level)),ie.classList.toggle("pending",Te),ie.style.setProperty("--pending",String(.42+.58*Math.abs(Math.sin(u*17)))),ie.style.setProperty("--burst",String(Ke))});let z=!!F?.released;b.hidden=!z,g.classList.toggle("maxed",z),z&&b.style.setProperty("--slam",String(1+.16*F.flash))}let H=h.statAnchor;S.style.left=H.x+"px",S.style.width=H.width+"px",S.style.setProperty("--slot-bottom",H.bottom+"px"),l.statRoll&&A.atk&&(A.atk(l.statRoll.atk),A.hp(l.statRoll.hp),T.classList.toggle("landed",l.statRoll.progress===1));let ae=ni((u-(v&&!p?.37:.13))/.13);S.style.opacity=String(ae*l.statOpacity)}return{mount:r,paint:o,clear:s}}function Z5(n,e,t,i){let s=new lu({canvas:n,context:t,alpha:!0,antialias:!0,powerPreference:"high-performance"});s.setClearColor(0,0),s.toneMapping=Ts;let r=s.capabilities.getMaxAnisotropy();e.anisotropy=Math.min(16,r);let o=bx(e,r);e.cardBacks=o,s.shadowMap.enabled=!i,s.shadowMap.type=of;let a=new go,l=new si(26,1,.1,60);l.position.set(0,0,14),l.lookAt(0,0,0);let h=ix(s);a.environment=h.texture,a.environmentIntensity=1.05;let c=new bo(16054527,2.12);c.position.set(-3.8,5,7),c.castShadow=!i,c.shadow.mapSize.set(2048,2048),Object.assign(c.shadow.camera,{left:-6,right:6,top:5,bottom:-5}),c.shadow.bias=-7e-4,c.shadow.normalBias=.008,a.add(c);let f=new bo(14478591,1);f.position.set(4,-1,4),a.add(f);let u=new bo(16777215,1.4);u.position.set(2.5,4,-3),a.add(u),a.add(new ic(15528954,5069156,.77));let d=new Bt,p=new Bt,v=new Bt;a.add(d),d.add(p,v);let m=Wx(v),g=oy(d),_,x,y,T,w=!i&&s.extensions.has("EXT_color_buffer_float")?[...t.getInternalformatParameter(t.RENDERBUFFER,t.RGBA16F,t.SAMPLES)].filter(X=>X>=2&&X<=8):[];if(w.length){let X=new Hn(1,1,{type:Li});_=new uu(s,X),T=new du(a,l),_.addPass(T),x=new Va(new Ne(1,1),.21,.2,1.03),Object.assign(x.blendMaterial,{blending:af,blendSrc:Pa,blendDst:Pa,blendEquation:bs,blendSrcAlpha:lf,blendDstAlpha:Pa,blendEquationAlpha:bs}),_.addPass(x),y=new pu,y.uniforms.packOutput={value:!1},y.material.fragmentShader=y.material.fragmentShader.replace("uniform sampler2D tDiffuse;",`uniform sampler2D tDiffuse;
uniform bool packOutput;`).replace("gl_FragColor = sRGBTransferOETF( gl_FragColor );",`
        float coverage = packOutput ? gl_FragColor.a : 1.0;
        gl_FragColor.rgb = coverage * sRGBTransferOETF(vec4(gl_FragColor.rgb / max(coverage, 1e-5), 1.0)).rgb;
      `),y.needsSwap=!1,_.addPass(y)}let A=1,S=1,M=1,R=null,k=1,I="",F=0,V=0,H=5,ae=4,z=0,ie=0,ue=0,Te=0,Ke=0,Be=0,te=null,N=null,ye=null,fe=null,Le=null,Re=[],de=null,Ce=null,ce=0,Ae=0,P=-1,Z=9,J=null,re=null,q=null,$e=null,Se=null,L=null,E=0,G=[],ge=null,_e=null,pe=0,Ze=0,Ve=!1,Qe=[],pt=0,ke=new Ne,ot=new rc,qe=new Ne,et=kn(),ze=kn(),St=Ud(),Et=kn(),Lt=kn(),K=!1,Ye=null,ve=0,Pe=0,lt=0,it=0;function bt(X){X&&(X.removeFromParent(),$r(X))}function vn(){Mn(),J&&bt(J.outgoing);let X=new Bt;X.add(...p.children),Se={mode:I,root:X,book:te,picks:Qe,key:$e}}function Mn(){bt(Se?.root),Se=null}function Gt(X,W){if(Se?.mode!==X||X==="carousel"&&Se.key!==W)return null;let le=Se;return Se=null,me(X),p.add(...le.root.children),te=le.book,Qe=le.picks,le}let Y=new Map,we=new Set;function De(){for(let X of Y.values())X.dispose();Y.clear()}function me(X,W=!1){W||g.stop(),(I==="binder"&&X!=="binder"&&X!=="carousel"||I==="carousel"&&X==="inspect")&&vn(),(X==="binder"||X==="carousel"||X!=="inspect"&&Se?.mode==="carousel")&&Mn(),ye?.root.removeFromParent(),De(),we.clear(),$r(p),Le=null,m.reset(),n.style.cursor="";let Ge=X==="pack"||X==="shop";c.intensity=Ge?1.26:2.12,a.environmentIntensity=Ge?.82:1.05,l.position.set(0,0,14),l.zoom=1,l.lookAt(0,0,0),I=X,y&&(y.uniforms.packOutput.value=X==="pack"),V=0,pt=0,te=N=ye=fe=de=Ce=J=re=null,Re=[],Qe=[],Lt.set(0,0,0),pe=Ze=0,P=-1,ce=Ae=ue=Te=0,X!=="inspect"&&(ge=null)}function Me(X,W){H=X,ae=W,je()}function je(){l.aspect=A/S;let X=Fe()*(S/M);if(l.fov=2*Math.atan(X/28)*180/Math.PI,R){let{left:W,top:le,width:j,height:U}=R;l.setViewOffset(A,M,-W,-le,j,U)}else l.clearViewOffset()}function Fe(){return Math.max(ae,H*M/A)}function Oe(X,W,le,j=0,U=null){if(A=X,M=W,S=W+2*j,R=U,k=le,s.setDrawingBufferSize(U?.width??A,U?.height??S,k),_){s.getDrawingBufferSize(qe);let{x:Ge,y:We}=qe,nt=Ge*We<=175e4?8:4,Mt=Math.max(Math.min(...w),...w.filter(At=>At<=nt)),gt=_.readBuffer;gt.samples!==Mt&&(gt.dispose(),gt.samples=Mt),_.setSize(Ge,We)}I==="reveal"?xt():I==="arena"&&Ye&&Ye.portrait!==tt()?st():je()}function D(X,W,le){let j=X.children.map(We=>We.userData.card),U=ll(j,le?0:Math.floor(j.length/2)),Ge=X.children.map((We,nt)=>({model:We,position:We.position.clone(),roll:We.rotation.z,track:U[nt]}));return{outgoing:X,departing:Ge,elapsed:0,tracks:ll(W,le?0:Math.floor(W.length/2))}}function ne(X,W=0,le){let j=I==="binder",U=j?Math.sign(W-E):0,Ge=j?$e:Gt("binder",le)?.key;if(!te)me("binder"),te=Hx(e,X.slice(0,5),l.position.z),p.add(te.root);else if(U||Ge!==le){J&&bt(J.outgoing);let nt=!U&&Ge?.width===le.width?le.slots.map(gt=>Ge.slots.indexOf(gt)):[],Mt=te.refill(X.slice(0,5),nt);U?J=D(Mt,X,!1):(bt(Mt),J=null)}$e=le,E=W,P=-1,te.cassette.userData.index=-2,Qe=[...te.cards,...te.cassette.children.filter(nt=>!nt.userData.slot)];let We=Kc(te.cards.length);Me(We.width,We.height)}function Q(X,W,le=0,j){if(!Gt("carousel",j)){if(le&&I==="carousel"){J&&bt(J.outgoing);let U=new Bt;p.add(U),U.add(...Qe),J=D(U,X,!0)}else me("carousel");Qe=X.map((U,Ge)=>{let We=Xo(e,U,{printWidth:e.tableWidth,fullBack:!1});return We.userData.index=Ge,p.add(We),We})}$e=j,St.open(W,0),Me(Oi.width,Oi.height)}function se(X=1,W=[]){me("pack"),z=ie=0;let le=new Bt,j=new Bt,U=nd(e,X);for(let[At,cn]of W.entries()){let on=nd(e,cn),kt=At%2?1:-1,Ft=Math.floor(At/2);on.pack.rotation.set(-.1,kt*-.23,kt*(-.21-Ft*.12)),on.pack.position.set(kt*(.69+Ft*.29),Ft*.13,-.35-At*.08),j.add(on.pack)}le.position.z=.24,j.position.z=-le.position.z;let Ge=rd(),We=new ei(Ge.canvas);We.colorSpace=Cn,We.generateMipmaps=!1,We.minFilter=Qn;let nt=new sn(new jt(Ri*yr,Ri*($n+fs)),new nn({map:We,transparent:!0,depthWrite:!1,toneMapped:!1}));nt.visible=!1;let Mt=new Ra(16777215,0,1.25),gt=new Ra(15936511,0,1.25);nt.position.set(0,qu+Ri*($n-fs)/2,-.09),U.lower.add(nt,Mt,gt),le.add(j,U.pack),N={group:le,background:j,...U,radiance:Ge,mist:nt,bounce:Mt,prismBounce:gt,deformSeal:Tx(U.strip)},p.add(le),Me(W.length?4.42:3.96,4.22)}function Ee({pitch:X,yaw:W,roll:le,bob:j,inspection:U,free:Ge}){N.group.rotation.set(X+ie*Ge,W+z*Ge,le,"YXZ"),N.group.position.y=j,N.pack.scale.setScalar(1+U*.14)}function Xe(X,W){let le=JSON.stringify(W.map(({id:U,price:Ge})=>[U,Ge]));if(ye?.key!==le){if(me("shop"),L?.key!==le){bt(L?.root);let U=new Bt,Ge=Vx(U,W,X),We=W.map(({id:nt},Mt)=>{let{pack:gt}=nd(e,nt);return gt.rotation.set(-.03,-.22,-.09),gt.userData.index=Mt,U.add(gt),gt});L={key:le,root:U,items:We,...Ge}}ye=L,Qe=ye.items,p.add(ye.root),Me(9.26,4.7)}ye.select(X);let j=W.findIndex(U=>U.id===X);for(let[U,Ge]of W.entries()){let We=Qe[U],nt=Jc(U,j);We.position.set(nt.x,nt.y,nt.z),We.scale.setScalar(Ge.id===X?.92:.81)}}function he(){if(I!=="pack"||!N)return null;let X=wx.map(W=>(et.fromArray(W),Ue(N.pack,et)));return Yu(...X,X[1][2]/X[0][2])}function Ue(X,W){X.localToWorld(W).applyMatrix4(l.matrixWorldInverse);let le=-W.z;return W.applyMatrix4(l.projectionMatrix),[(1+W.x)*A/2,(1-W.y)*S/2,le]}function be(X,W){let le=W===void 0?Qe.find(We=>We.userData.card?.id===X):Re[W];if(q=null,!le||!["binder","carousel","reveal"].includes(I))return;let j=n.getBoundingClientRect(),U=le.getWorldPosition(kn()).project(l),Ge=le.localToWorld(kn(.775,0,0)).project(l);q={x:j.left+(U.x+1)*j.width/2,y:j.top+(1-U.y)*j.height/2,width:Math.abs(Ge.x-U.x)*j.width}}function rt(X,W=1,le=!1,j=!1,U){let Ge=I==="inspect"&&X.id===ge,We=Ge&&_e==="pending",nt=Ge&&X.isFoil&&!G[0]?.isFoil&&W===0,Mt=q;q=null;let gt=j&&I==="inspect"?fe:null;if(gt?.removeFromParent(),me("inspect",j||Ge&&W!==0),j&&g.select(X.mystery?0:mn(X)),gt&&(Le={model:gt,position:gt.position.clone(),yaw:gt.rotation.y,light:gt.userData.inspectionLight??0},p.add(gt),pt=1),!Ge||j){Te=ue=0;let At=X.mystery||mn(X)===2;z=At?-.12:0,ie=At?-.06:0,Be=j?z:-.39,Ke=j?ie:-.12}if(nt&&(z=Be=Math.round(Be/vi)*vi,ie=Ke=0),ge=X.id,_e=X.artStatus,G=[X],fe=Xo(e,X,{sweep:W,frontSheet:U}),fe.userData.index=0,p.add(fe),Qe=[fe],le?Me(Oi.width,Oi.height):Me(2.12,2.79),Mt){let At=n.parentElement.getBoundingClientRect(),cn=Fe()/M;re={source:kn((Mt.x-At.left-At.width/2)*cn,(At.top+At.height/2-Mt.y)*cn,0),scale:Mt.width*cn/1.55}}if(We&&X.artStatus==="ready"){let At=kn(0,.08,.25),cn=Xu[mn(X)];m.shock(At,cn,2.8),m.burst(At,cn,88,1.35)}}function xt(){K?Me(Oi.width,Oi.height):Re.length>3&&A/M<1.12?Me(5.85,5.47):Me(Math.max(3.9,Re.length*1.83),3.58)}function C(X){let W=A/M<1.12,le=W?3:5,j=Math.floor(X/le),U=Math.min(le,Re.length-j*le),Ge=X%le-(U-1)/2;return{x:Ge*(W?1.63:1.64),y:W&&Re.length>le?(.5-j)*2.38:Math.cos(Ge*.68)*.21,z:.06+X*.014,roll:Ge*-.052}}function B(X,W,le=[],j=!1){let U=I==="reveal"&&X.length===G.length&&X.every((We,nt)=>We.id===G[nt]?.id),Ge=U?Re.map(We=>We.rotation.y):null;me("reveal"),G=X;for(let We of W)we.add(We);K=j,j&&St.open(W.at(-1)??0,0),U&&(V=1.1),Re=X.map((We,nt)=>{let Mt=Xo(e,We.didLimitBreak?{...We,revealInk:!0}:We,{printWidth:e.tableWidth,backFacing:!0,sweep:le[nt]??1,foilCue:js(We)&&We.foilRevealMode==="direct",newBadge:to(We)});return Mt.userData.index=nt,Mt.rotation.y=Ge?.[nt]??(we.has(nt)?0:Math.PI),Mt.userData.flipAngle=Mt.rotation.y,p.add(Mt),Mt}),Qe=Re,xt()}function ee(X,W,le){if(!W&&le&&!Ve&&!we.has(X)){let j=mn(G[X]),U=Re[X].position;j>1&&m.shock(U,Xu[j],2.29),m.burst(U,Xu[j],j>1?47:18,j>1?.8:.56)}we.add(X),W&&Re[X]&&(Re[X].userData.flipAngle=0),K&&St.select(X)}function oe(X,W){let le=I==="inspect"?fe:Re[X];if(!le)return;let j=le.userData,U=j.surface,Ge=W?.phase==="waiting"?null:W?.phase;if((j.reveal?.phase!==W?.phase||!W)&&(Y.get(X)?.dispose(),Y.delete(X),Ge)){let At=Bd(Ge,j.card.isMaxBreakNow,mn(j.card));v.add(At.root),Y.set(X,At)}j.reveal=W;let We=(W?.impact??0)*(W?.multiCard?.52:1);U.flash.value=We,U.uFusionFlash.value=We**2;let nt=W?.phase==="foil"||W?.phase==="double",Mt=W?.statRoll?.progress??0;U.uStatPulse.value=Math.sin(Math.PI*Mt)*(nt?-1:1),U.uAscendProgress.value=W?.ascend??0,U.uNewPulse.value=W?.newPulse??0,U.uFoilSweep.value=W?.sweep??1,j.paintFoil?.(U.uFoilSweep.value,W)}function $(X){let W=I==="inspect"?fe:Re[X];if(!W)return null;let le=W.getWorldPosition(et).project(l),j=W.localToWorld(ze.set(.775,0,0)).project(l),U=I==="reveal"&&!K?C(X):{x:0,y:0,z:0},Ge=M/Fe()*l.position.z/(l.position.z-U.z),We=R?.width??A,nt=R?.height??S;return{x:(1+le.x)*We/2-(R?.left??0),y:(1-le.y)*nt/2-(R?.top??(S-M)/2),width:Math.max(1.1*M/Fe(),Math.abs(j.x-le.x)*We),roll:-W.rotation.z,statAnchor:{x:A/2+U.x*Ge,bottom:M/2+(1.085-U.y)*Ge,width:1.55*Ge}}}function xe(X,W){let le=I==="inspect"?fe:Re[X],j=le?.userData.surface;j?.uIsFoil.value&&(!Ve&&j.uFoilSweep.value===0&&W>0&&W<1&&(I==="inspect"&&(Ze=Math.max(Ze,.022)),m.burst(le.position,$t,19,.62,.46)),w0(le,W))}function He(X,W={}){if(me("arena"),de=Gx(e,X,W),de.relay=W.relayFormation,de.seats=de.slots,p.add(de.root),Ye=W.compact?{battle:!W.preview,pair:["player","enemy"].map(le=>X.find(j=>j.side===le)?.key),portrait:null}:null,Ye?st():(Me(9.3,5.32),de.relay&&vt()),Qe=[...de.entries.values()].map(le=>le.card),!W.preview)for(let le of Ad(X,W.mode))yt(de.entries.get(le.key))}function tt(){return Ye.battle?matchMedia("(orientation: portrait)").matches:A/M<.86}function st(){Ye.portrait=tt();let X=Ed(de.slots.length,Ye.portrait,Ye.battle);Me(X.width,X.height),de.seats=Pd(de.slots,Ye.pair,Ye.portrait,Ye.battle);let W=de.seats[0]?.grounded;W&&(de.floor.scale.x=W.widthScale,de.floor.rotation.x=W.pitch,de.floor.position.y=W.y),vt()}function vt(){let X=de.relay?.seats(de.seats)??de.seats;de.relayProgress=de.relay?.progress;for(let{f:W,x:le,y:j,z:U,roll:Ge,scale:We,yaw:nt,grounded:Mt}of X){let gt=de.entries.get(W.key);gt.grounded=Mt,gt.home.set(le,j,U),gt.scale=We,gt.angle=Ge,gt.yaw=nt,gt.card.position.copy(gt.home),gt.card.scale.setScalar(We),gt.card.rotation.set(-.018,nt+(W.mystery?Math.PI:0),Ge),de.relay&&gt.shadow&&(gt.shadow.position.set(le,-1.73+U*.11,U),gt.shadow.scale.setScalar(We/gt.slot.scale))}}function yt({card:X,slot:W}){W.f.mystery||!W.f.isFoil||X.userData.foilEntered||(X.userData.foilArrival=V,X.userData.foilEntered=!0)}function at(X){for(let[W,le,j]of[[X.actor,X.actorHp,X.actorShield],[X.target,X.hp,X.shield]]){let U=de.entries.get(W);U&&(U.hp=le??U.hp,U.ward.visible=j>0,U.cracks.visible=U.hp>0&&U.hp/U.totalHp<.32)}if(X.ko){let W=de.entries.get(X.target);W.card.visible=!1,W.shadow&&(W.shadow.visible=!1)}}function Dt(X){Ye&&!de.relay&&X.some(W=>!Ye.pair.includes(W))&&(Ye.pair=X,st()),de.matchup?.(...X.map(W=>de.entries.get(W).slot))}function Xt(X,W){let le=de.entries.get(X.actor),j=de.entries.get(X.target);Dt(X.matchupPair),X.shieldBefore!==void 0&&(j.ward.visible=X.shieldBefore>0),yt(le),yt(j);let U=(X.type==="burst"?X.members||[]:[]).map(nt=>de.entries.get(nt)).filter(Boolean).map(nt=>({entry:nt,visible:nt.card.visible})),Ge=new Map;for(let nt of X.casts||[]){let Mt=de.entries.get(nt.actor);Mt&&!Ge.has(Mt)&&Ge.set(Mt,nt)}let We=new Set([le,j,...Ge.keys()]);for(let nt of X.statusEffects||[]){let Mt=de.entries.get(nt.target);Mt&&We.add(Mt)}Ce={a:le,b:j,e:X,clock:W,burstMembers:U,casters:Ge,afflicted:We,moving:new Set([le,j,...Ge.keys()])}}function tn(X,W){if(!Ce)return;let{a:le,b:j,e:U,clock:Ge,burstMembers:We,casters:nt,afflicted:Mt,moving:gt}=Ce,At=Ge.frame,{t:cn,after:on,recoil:kt,recovery:Ft,flight:Vt}=At,Tt=wt=>({...wt.home,f:wt.slot.f,roll:wt.angle,scale:wt.scale,grounded:wt.grounded??wt.slot.grounded}),It=Tt(le),Yt=Tt(j),zn=vd(A,M,M/Fe(),R);for(let wt of gt){let dn=nt.get(wt),In=_d(wt===le?It:wt===j?Yt:Tt(wt),It,Yt,U,At,W,zn,dn);if(dn){let pn=Yo(At,dn),xn=wt.card.userData.surface;xn.uSkillSweep.value=W?0:pn.sweep,xn.uSkillWeight.value=pn.weight,xn.uUrCharge&&(xn.uUrCharge.value=!W&&xn.uSeparateSubject.value?pn.portraitLift:0)}wt.card.position.set(In.x,In.y,In.z),wt.card.rotation.z=In.roll,wt.card.rotation.y=wt.yaw+In.yaw,wt.card.rotation.x=-.018+In.pitch,wt===j&&U.ko&&wt.shadow&&Ft>0&&!W&&(wt.shadow.visible=!1),wt.card.scale.set(In.scale*In.width,In.scale,In.scale)}if(We.length&&Ge.elapsed>=0){let wt=W?0:Math.sin(Math.PI*At.motionTime);We.forEach(({entry:dn,visible:In},pn)=>{let xn=dn.card;xn.visible=!W&&cn<1||In;let pl=Ye?.portrait?.83:1.55,wy=(pn-1)*pl;gt.has(dn)||(xn.position.copy(dn.home),xn.scale.setScalar(dn.scale),xn.rotation.z=dn.angle),xn.position.set(bn(xn.position.x,wy,wt),bn(xn.position.y,.4,wt),xn.position.z+wt*1.1),xn.scale.setScalar(bn(xn.scale.y,Ye?.portrait?.52:.85,wt)),xn.rotation.z*=1-wt,w0(xn,W?1:cn)})}de.board.updateWorldMatrix(!0,!0),v.worldToLocal(le.card.getWorldPosition(et)),v.worldToLocal(j.card.getWorldPosition(ze));let yi=kn(Yt.x-It.x,Yt.y-It.y,0).normalize(),Zn=U.type==="dodge",hi=U.cue==="melee"&&U.actorClass==="shielder",ro=wt=>v.worldToLocal(de.board.localToWorld(kn(wt.x,wt.y,wt.z))),Sr=Zn&&ro(Hc(It,Yt,U)),oo=Sr||ze,fl=ro(Yt);fl.scale=j.scale;let J0=zn.top*(l.position.z-fl.z-.4)/l.position.z-.06,Qs=md(et,oo,le.scale,U.cue,fl,J0),Q0=Math.atan2(oo.y-Qs.y,oo.x-Qs.x),ul=et;if(!W){for(let[dn,In]of nt){let pn=Yo(At,In);pn.lift>0&&ad(m.inkAt(null,1,0,dn.card),pn,U.type==="burst"?"burst":dn.slot.f.rarity,In,U.tint,dn.slot.f.classId)}if(!Ce.curseCharged&&le.slot.f.classId==="ex"&&nt.has(le)&&At.castProgress>=.68&&(Ce.curseCharged=!0,m.shock(et,Ct,1.65*le.scale,"diamond"),m.burst(et,Ct,20,.95,1.05),m.burst(et,MAGENTA,14,.82,.85)),We.length&&Ge.elapsed>=0&&cn<.7){let dn=We.map(({entry:pn})=>v.worldToLocal(pn.card.getWorldPosition(kn())));ul=dn.reduce((pn,xn)=>pn.add(xn),kn()).multiplyScalar(1/dn.length),ul.y+=.28;let In=Math.sin(Math.PI*Math.min(1,cn/.7));dn.forEach((pn,xn)=>{let pl=Math.max(.55,We[xn].entry.card.scale.y);dd(m.inkAt(pn,pl),(ul.x-pn.x)/pl,(ul.y-pn.y)/pl,cn,In,xn)})}let wt=hi?"shield":U.type!=="burst"&&["magic","phase","reflect"].includes(U.cue)&&U.cue;if(wt&&(cn<gn||wt==="phase"&&on<.32)){let dn=0;if(wt==="phase"){let xn=nt.has(le)&&At.castProgress>=.42?Math.sin(Math.PI/2*Math.min(1,(At.castProgress-.42)/.58))*.72:0;dn=cn<gn?Math.max(xn,Pt((cn-.02)/(li-.02),0,1))*(1-Vt*.32):(1-on/.32)*.68}else dn=(hi?Pt((cn-li)*12,0,1):.38*At.castProgress+.62*At.brace)*(1-Vt*.58);let In=U.cue==="phase"?Math.max(.62*j.scale,Math.min(j.scale*1.15,(J0-Qs.y)*2.35)):le.scale,pn=hi?-.18*yi.x:U.cue==="magic"?Q0:0;dn>.01&&ld(m.inkAt(Qs,In,pn),wt,Math.max(At.castDrift,Math.min(1,cn/li)),dn)}U.type!=="burst"&&["ranged","magic","phase","reflect"].includes(U.cue)&&cn<=gn&&m.projectile(Qs,oo,U.cue,Vt,U.heavy,U.cue==="phase"?j.scale:le.scale),!Ce.launched&&cn>=li&&(Ce.launched=!0,U.cue==="ranged"&&m.shock(Qs,_r,.75),U.cue==="phase"&&(m.afterimage(et,le.scale,le.angle,Ct,!0),m.shock(Qs,MAGENTA,1.35*j.scale,"diamond"),m.burst(Qs,Ct,16,.88,-.95)),U.cue==="reflect"&&m.shock(Qs,qt,1.15,"diamond")),Zn&&!Ce.evaded&&cn>=.18&&(Ce.evaded=!0,m.afterimage(ro(Yt),j.scale,j.angle,"#d4beff",!0))}if(Ge.contact){let wt=W?.9:U.ko?3.1:U.heavy?2.55:1.8,dn=U.quiet&&!(U.type==="assist"&&U.ward)?et:ze,In=U.cue==="status"&&U.statusEffects?.some(pn=>pn.kind==="debuff");if(U.quiet)In?(m.shock(ze,Ct,1.65*j.scale,"diamond"),W||(m.burst(ze,MAGENTA,18,.92,1.25),m.burst(ze,Ct,18,1.05,1.45))):(U.cue!=="status"||!U.statusEffects?.length)&&m.shock(dn,U.tint,wt*.78),U.cue==="heal"&&m.burst(et,qt,W?5:20,.29,1.65);else if(Zn)!W&&U.cue==="melee"&&(hi?m.shock(Sr,$t,.93,"ground"):m.slash(Sr,Math.atan2(yi.y,yi.x)+.54,$t,.72)),m.sparks(Sr,yi,$t,W?3:9,.62);else if(!W&&U.cue==="melee"&&!hi&&(m.slash(ze,Math.atan2(yi.y,yi.x)+.54,U.tint,U.heavy?1.34:1),U.heavy&&m.slash(ze,Math.atan2(yi.y,yi.x)-.65,U.edgeTint,1.12)),!W&&U.type==="burst"&&(m.beam(ul,ze,us,.69,.27),m.burst(ze,Bi,36,1.6,.73)),m.shock(ze,U.tint,wt*(U.cue==="ranged"||U.cue==="melee"&&!hi?.74:1),hi?"ground":U.cue==="phase"||U.cue==="reflect"?"diamond":"ring"),U.cue==="phase")m.burst(ze,Ct,W?5:22,1.05,1.25),m.burst(ze,MAGENTA,W?4:18,.95,1.55);else if(U.cue==="dot"||hi||U.cue==="magic"){let pn=U.dotType==="burn";m.burst(ze,U.tint,W?5:hi||U.dotType==="mine"?42:27,hi?1.35:.86,pn?2.9:.55)}else{let pn=Math.atan2(yi.y,yi.x)+(U.cue==="melee"?.48:0),xn={x:Math.cos(pn),y:Math.sin(pn),spread:U.cue==="ranged"?.3:.75};m.sparks(ze,xn,U.tint,W?5:U.heavy?29:24,U.cue==="ranged"||U.heavy?1.7:1.2),!W&&U.heavy&&m.sparks(ze,xn,U.edgeTint,11,1.82)}}if(Ge.impacted){for(let wt of U.statusEffects||[]){let dn=de.entries.get(wt.target);dn&&wt.kind==="buff"&&U0(dn.card,"buff",on,W)}le.ward.visible=U.actorShield>0,j.ward.visible=U.shield>0||!W&&U.shieldBroken&&on<.11,j.ward.material.opacity=U.shieldBroken&&!U.shield?.96*Math.max(0,1-on/.11):Math.max(Vc(V,W),U.absorbed>0&&!U.shieldBroken?1-on*3:0),j.cracks.visible=U.hp>0&&U.hp/j.totalHp<.32}for(let wt of Mt){let dn=nt.get(wt),In=!W&&dn&&Yo(At,dn),pn=U.ko&&wt===j&&Ge.koReleased?0:gd(wt.slot.f,U,At,In,Ge.impacted);(pn>0||wt.card.userData.statusInk?.curse)&&(U0(wt.card,"curse",on,W,pn*(W?.52:1),V),!W&&pn>0&&ud(m.inkAt(null,1,0,wt.card),V,pn))}let dl=Ge.impacted&&!U.quiet&&U.type!=="dodge",eg=dl?(1-on)**4:0;j.card.userData.surface.flash.value=U.ko?(W?.08:.45)*Math.max(0,1-on*12)**2*Number(dl):eg*(W?.1:U.blocked?.28:.7),j.cracks.material.opacity=.4+.59*eg,!W&&dl&&on<1&&((!U.ko||!Ge.koReleased)&&pd(m.inkAt(ze,j.scale),U,on,Q0),U.absorbed>0&&!U.shieldBroken&&on<.27&&fd(m.inkAt(null,1,0,j.card),on),U.ko&&Ft<.31&&Oc(m.inkAt(null,1,0,j.card),on,Ft),U.ko&&Ge.koReleased&&!Ce.shattered&&(Ce.shattered=!0,m.shatter(ze,j.slot.f),m.shock(ze,jr,1.42)),U.ko&&Ft>0&&Ft<.7&&(Ce.trail=(Ce.trail??.05)+X,Ce.trail>=.042&&(Ce.trail%=.042,m.burst(ze,od,4,.54,-.28))));let Sy=!W&&dl?kt*(hi?.13:U.heavy||U.ko?.085:.025):0;if(Lt.set(Yt.x-It.x,Yt.y-It.y,0).normalize().multiplyScalar(Sy),U.ko){let wt=At.burst;Yx(de,(It.x+Yt.x)/2,(It.y+Yt.y)/2,Math.max(It.z,Yt.z)+.4,wt?.width||0,wt?.opacity||0),wt&&(Lt.x+=wt.kickX,Lt.y+=wt.kickY)}pe=!W&&dl&&(U.heavy||U.ko||U.type==="burst")?.035*(1-Ft):0,cn>=1&&(at(U),Ce=null)}function mt(X,W){if(!J)return;if(J.elapsed+=X,W||J.elapsed>=th){bt(J.outgoing),J=null;return}let{outgoing:le,elapsed:j}=J;if(le.visible=j<eh,!le.visible)return;let U=Fe();for(let{model:Ge,position:We,roll:nt,track:Mt}of J.departing){let gt=Dd(j,Mt);Ge.position.set(We.x+gt.x*U,We.y+gt.y*U,We.z),Ge.rotation.z=nt+gt.roll}}function ht(X,W){Z+=X;let le=1-Math.exp(-X*6);l.position.x=bn(l.position.x,W?0:ce*.21,le),l.position.y=bn(l.position.y,W?0:-Ae*.1,le),l.lookAt(0,0,0);let j=J;te.cassette.rotation.z=rn.roll,te.cassette.rotation.y=rn.yaw+(W?0:ce*.065),te.cassette.rotation.x=rn.pitch+(W?0:Ae*.04),Et.set(0,0,1).applyQuaternion(te.cassette.quaternion);let U=Math.floor(te.cards.length/2),Ge=j&&j.tracks[U]?eo(j.elapsed,j.tracks[U]).recoil:0;te.cassette.position.set(rn.x,rn.y+(W?0:Math.sin(F*.81)*.028),rn.z).addScaledVector(Et,-.19*Ge);for(let We of te.cards){let nt=We.userData,Mt=nt.slot,gt=j&&eo(j.elapsed,j.tracks[nt.index]),At=gt?.distance||0;We.visible=gt?.visible??!0;let cn=nt.index===P&&!j?1:0;nt.focus=bn(nt.focus,cn,W?1:1-Math.exp(-X*13));let on=nt.focus;if(nt.surface.flash.value=on*(W?.15:.21+.25*Math.exp(-Math.pow(Z/.24,2))),gt&&(nt.surface.flash.value=Math.max(nt.surface.flash.value,gt.flash*(Mt.mounted?.52:.23))),Mt.mounted){let Ft=te.cassette.scale;We.position.set((gt?.x||0)/Ft.x,(gt?.y||0)/Ft.y,sl.z+At/Ft.z),We.rotation.set(gt?.pitch||0,sl.yaw+(gt?.yaw||0),gt?.roll||0),gt?.landed&&!j.flashed&&(j.flashed=!0,We.getWorldPosition(ze),m.shock(ze,Ct,1.85),Ze=Math.max(Ze,.065));continue}let kt=W?0:Math.sin(F*.85+nt.index*.77)*.026;We.position.set(Mt.x+(gt?.x||0),Mt.y+(gt?.y||0)+kt+on*.17,Mt.z+on*.46).addScaledVector(Et,At),We.rotation.set(-.026+on*ue+(gt?.pitch||0),Mt.yaw+on*Te+(gt?.yaw||0),Mt.roll*(1-on*.35)+(gt?.roll||0)),We.scale.setScalar(Mt.scale*(1+on*.075))}}function Ie(X,W,le,j,U=null,Ge=null){F+=le,V+=le,Ve=j;let We=j?1:1-Math.exp(-le*12);if(ve=bn(ve,j?0:lt,We),Pe=bn(Pe,j?0:it,We),pt=Pt(pt+le/.3,0,1),I==="pack"&&N){N.group.visible=U?.exit!==1;let kt=U?nl(U.exit):0;if(N.mist.visible=!!(U?.strength&&U.progress&&kt),N.bounce.intensity=0,N.prismBounce.intensity=0,N.mist.visible){N.radiance.paint(U,F,j)&&(N.mist.material.map.needsUpdate=!0),N.mist.material.opacity=kt;let Ft=Kr(U.rank);N.mist.scale.x=(Ft.burst?.spread??yr)/yr;let Vt=U.direction*(U.progress-.5);N.bounce.position.set((Vt-U.direction*Math.min(.1,U.progress/2))*Ri,qu+.05,.29),N.bounce.color.set(Ft.rim),N.bounce.intensity=(.42+1.7*sd(U,j))*Ft.power*U.strength*Math.min(1,U.progress*8)*kt;let Tt=id(U,j);if(Tt){let It=Tt.offset*Ri,Yt=qu-Tt.drop*Ri;N.bounce.color.set(1367295),N.bounce.position.set(-It,Yt,.38),N.prismBounce.position.set(It,Yt,.38),N.bounce.intensity=N.prismBounce.intensity=Tt.power*3.2}}U?(N.deformSeal(U),N.strip.position.set(U.direction*U.exit*Ri*.78,U.exit*Ri*.62,U.exit*.3),N.strip.rotation.z=-U.direction*U.exit*.26,N.lower.position.y=-U.exit*4.4,N.lower.rotation.z=U.exit*.27,N.background.position.y=-U.exit*4.4):(N.deformSeal({progress:0,direction:0,strength:0}),N.strip.position.set(0,0,0),N.strip.rotation.z=0,N.lower.position.set(0,0,0),N.lower.rotation.z=0,N.background.position.y=0)}if(I==="inspect"&&fe){let kt=j?1:1-Math.exp(-le*15),Ft=!G[0]?.mystery&&mn(G[0])>=3,Vt=Ft&&!j?1:0;Ke=bn(Ke,ie+ue+Pe+Vt*.021*Math.sin(F*.54),kt),Be=bn(Be,z+Te+ve+Vt*.038*Math.sin(F*.43),kt);let Tt=Ge?.flip??1,It=Be*Tt+(Ge?.yaw??0);fe.rotation.set(Ke*Tt,It,Ft||mn(G[0])<2||Math.cos(It)<0?0:.015*Tt),re||fe.scale.setScalar(1);let Yt=re&&!j?Qt(Pt(V/.32,0,1)):1,zn=mn(G[0])===0||mn(G[0])===1&&!G[0]?.isFoil,yi=j||zn||G[0]?.rarity==="SSR"||Math.cos(It)<0?0:Math.sin(F*.8)*.013;if(re?(fe.position.copy(re.source).multiplyScalar(1-Yt),fe.position.y+=yi,fe.scale.setScalar(bn(re.scale,1,Yt)),Yt===1&&(re=null)):fe.position.set(0,yi*Tt,0),fe.userData.inspectionLight=Ge?.light??0,Ge){let Zn=1-Ge.travel;fe.position.x=Ge.direction*1.35*Zn,fe.position.z=-.72*Zn,fe.rotation.z+=Ge.direction*.065*Zn}if(Le){let{model:Zn,position:hi,yaw:ro,light:Sr}=Le;if(Ge&&Ge.travel<1){let oo=Ge.direction*Ge.travel,fl=Fe()*A/M*.55+1.1;Zn.position.copy(hi),Zn.position.x-=oo*fl,Zn.position.z-=Ge.travel*.35,Zn.rotation.y=ro+oo*.4,Zn.userData.inspectionLight=Sr*(1-Ge.travel)}else bt(Zn),Le=null}n.classList.toggle("inspection-strike",!!g.draw(Ge,le,j,Le?.model,fe))}if(mt(le,j),I==="binder"&&te&&ht(le,j),ye?.update(le,j),I==="carousel"&&(St.update(le,j),Qe.forEach((kt,Ft)=>{let Vt=St.slot(Ft),Tt=J&&eo(J.elapsed,J.tracks[Ft]);kt.position.set(Vt.x+(Tt?.x||0),Vt.y+(Tt?.y||0),Vt.z).addScaledVector(Fs,Tt?.distance||0),kt.visible=(Tt?.visible??!0)&&(!!J||Math.abs(Vt.x)<Fe()*A/M/2+.79),kt.rotation.set(Pe+(Tt?.pitch||0),Vt.yaw+ve+(Tt?.yaw||0),Vt.roll+(Tt?.roll||0)),kt.userData.surface.flash.value=(Tt?.flash||0)*(Ft===0?.48:.2),Ft===0&&Tt?.landed&&!J.flashed&&(J.flashed=!0,Ze=Math.max(Ze,.037)),kt.scale.setScalar(Vt.scale)})),I==="reveal"&&(K&&St.update(le,j),Re.forEach((kt,Ft)=>{if(K){let Tt=St.slot(Ft);kt.visible=Math.abs(Tt.x)<Fe()*A/M/2+.79,kt.position.set(Tt.x,Tt.y,Tt.z),kt.rotation.z=Tt.roll,kt.scale.setScalar(Tt.scale)}else{let Tt=C(Ft),It=j?1:Qt(Pt((V-Ft*.045)/.6,0,1));kt.position.set(Tt.x*It,bn(-.26,Tt.y,It),Tt.z+.4*Math.sin(It*Math.PI)),kt.rotation.z=bn(-.18,Tt.roll,It)}let Vt=we.has(Ft)?0:Math.PI;kt.userData.flipAngle=bn(kt.userData.flipAngle,Vt,j?1:1-Math.exp(-le*13)),kt.rotation.y=kt.userData.flipAngle,kt.rotation.x=0,K||kt.scale.setScalar(1)})),I==="arena"){de.relay&&de.relayProgress!==de.relay.progress&&vt(),de.floatPreview?.(V,j);for(let{card:kt,ward:Ft}of de.entries.values()){Ft.visible&&(Ft.material.opacity=Vc(V,j));let Vt=kt.userData.foilArrival;if(Vt==null)continue;let Tt=j?1:Pt((V-Vt)/.46,0,1);kt.userData.surface.uKiraArrival.value=Tt,Tt===1&&delete kt.userData.foilArrival}tn(le,j)}pe*=Math.exp(-le*5),Ze*=Math.exp(-le*9);let nt=0,Mt=0,gt=0,At=0;for(let[kt,Ft]of Y){let Vt=I==="inspect"?fe:Re[kt],Tt=Vt.userData.reveal,{phase:It,t:Yt,compact:zn,pillar:yi}=Tt,Zn=I==="inspect"?1:zn||Re.length>1?.58:.8;Ft.root.position.copy(Vt.position);let hi=Tt.multiCard?0:Tt.push*Zn;hi>nt&&(nt=hi,Mt=Vt.position.x,gt=Vt.position.y),Tt.multiCard||(At=Math.max(At,Tt.shake*Zn)),Vt.position.y+=Tt.lift*Vt.scale.y,Vt.position.z+=Tt.depth*Zn,Vt.rotation.y+=Tt.rock,Vt.rotation.x-=.08*Tt.charge+.12*Tt.rock,(It==="foil"||It==="new")&&Ft.root.position.copy(Vt.position),Ft.root.scale.copy(Vt.scale);let ro=Fe()*S/M*.56,Sr=Math.max(3.8,1.32+(ro-Ft.root.position.y)/Vt.scale.y);Ft.draw(Yt,yi,Tt.multiCard?3.22:Sr,zn||Tt.multiCard)}(I==="inspect"||I==="reveal")&&(l.position.x=Mt*nt/(1+nt),l.position.y=nt?gt*nt/(1+nt):gt),l.zoom=1+pe+nt,l.updateProjectionMatrix(),d.position.x=I==="arena"?Lt.x:Math.sin(F*74)*(Ze+At),d.position.y=I==="arena"?Lt.y:Math.cos(F*69)*(Ze+At)*.52,p.scale.setScalar(j?1:.979+.021*Qt(pt)),o.time.value=j?0:F,Sx(p,o.time.value,l);let on=!j&&Ce?.e.ko&&Ce.clock.impacted?.35+.65*Math.min(1,Ce.clock.frame.recovery*2):1;m.update(le*on,k),g.captureRefraction(s,a,l),_?_.render():s.render(a,l)}function Ot(X,W){if(R){let{left:U,top:Ge,width:We,height:nt}=R;ke.set((X+U)/We*2-1,1-(W+Ge)/nt*2)}else ke.set(X/A*2-1,1-W/S*2);ot.setFromCamera(ke,l);let j=ot.intersectObjects(Qe.filter(U=>U.visible),!0)[0]?.object;for(;j&&j.userData.index==null;)j=j.parent;return j?.userData.index??-1}function dt(X,W){let le=G[0];if(X===void 0||!le||le.mystery||!le.isFoil&&mn(le)===2&&Math.cos(Be)>=0){Te=ue=0;return}let j=M/Fe(),U=(X-A/2)/j,Ge=(W-S/2)/j,We=U/(U<0?1.6:1.8),nt=Ge/(Ge<0?1.87:1.55),Mt=Math.abs(We)<=1&&Math.abs(nt)<=1;Te=Mt?We*.28:0,ue=Mt?nt*.2:0}function ii(X,W){if(I!=="binder")return;ce=X<0?0:X/A*2-1,Ae=W<0?0:W/S*2-1;let le=X<0||W<0?-1:Ot(X,W);if(le>=0){let j=te.cards[le].getWorldPosition(et).project(l);Te=Pt((ce-j.x)*1.7,-.18,.18),ue=Pt((Ae+j.y)*.55,-.11,.11)}return n.style.cursor=le>=0||le===-2?"pointer":"",le!==P&&(P=le,Z=0),le}function Xn(X,W){I==="inspect"&&(Te=ue=0,z+=X*.015,ie=Pt(ie+W*.011,-1.16,1.16)),I==="pack"&&(z=Pt(z+X*.007,-.37,.37),ie=Pt(ie+W*.004,-.2,.2))}function En(){g.dispose(),De(),Mn(),bt(L?.root),$r(p),o.dispose(),$r(v),c.shadow.map?.dispose(),x?.dispose(),y?.dispose(),T?.dispose(),_?.dispose(),a.environment=null,h.dispose(),a.clear();let X=t.isContextLost();s.dispose(),X||s.forceContextLoss()}function ci(X){return(...W)=>{X(...W),nx(p,e.anisotropy)}}return{showPack:ci(se),showShop:ci(Xe),packSeal:he,posePack:Ee,clear(){me(""),s.clear()},showBinder:ci(ne),cardFoot(X){let W=de.entries.get(X);if(!W?.card.visible)return null;let le=l.position.z,j=M/Fe()*le/(le-W.home.z);return rl(W.home,W.angle,W.scale,j,A,M)},healthAnchor(X){if(de.relay?.coversHealth(X))return null;let W=de.entries.get(X),le=W.card,j=R,U=le.matrixWorld,Ge=le.visible?Rd(Cd.map(([At,cn])=>{let on=U.elements[10]<0?-.05:.05,kt=et.set(At*.775,cn*1.085,on).applyMatrix4(U).project(l);return[(1+kt.x)*(j?.width??A)/2-(j?.left??0),(1-kt.y)*(j?.height??M)/2-(j?.top??0)]}),U.elements[14]):null;if(!le.visible||Ce?.e.ko&&Ce.b===W&&Ce.clock.frame.recovery>0){let At=M/Fe()*14/(14-W.home.z);return{...rl(W.home,W.angle,W.scale,At,A,M),width:1.55*At*W.scale,depth:W.home.z,silhouette:Ge}}let{left:We,right:nt,bottom:Mt,depth:gt}=Ge;return{x:(We+nt)/2,y:Mt,width:nt-We,depth:gt,silhouette:Ge}},plinthPosition(){let X=te.base.localToWorld(et.set(1.5,.16,.44)).project(l);return[(1+X.x)*A/2,(1-X.y)*S/2]},showCarousel:ci(Q),selectCarousel:X=>St.select(X),dragCarousel:X=>St.drag(X),setTilt(X,W){lt=X,it=W},captureInspectionOrigin:be,showInspect:ci(rt),revealPack:ci(B),turnSlot:ee,revealFrame:oe,location:$,setFoilSweep:xe,showArena:ci(He),attack:Xt,applySnapshot:at,showMatchup:Dt,resize:Oe,draw:Ie,pick:Ot,hover:ii,hoverInspect:dt,drag:Xn,dispose:En,flip(){return z=Math.round(z/Math.PI)*Math.PI+Math.PI,ie=-.04,Math.cos(z)<0}}}function j5(n,{onCard:e,onTear:t,canTear:i,onTearStart:s,onTearMotion:r,onFlip:o,onCase:a,onHoverCard:l,onPlinthPosition:h,onArenaFrame:c,onSwipe:f,onRevealNext:u,onRevealSlot:d,onRevealSweep:p}={}){let v=Q2(),m=new AbortController,g=matchMedia("(prefers-reduced-motion: reduce)"),_=new Map,x=-1,y=new IntersectionObserver(D=>{for(let ne of D){let Q=_.get(ne.target);Q&&(Q.visible=ne.isIntersecting,ne.isIntersecting&&g.matches&&Q.paint(0))}}),T,b,w=null,A=0,S=!1,M=0,R=0,k=0,I="",F=[],V=0,H=0,ae=!1,z=null,ie=!1,ue=0,Te=1,Ke=[],Be={},te=!1,N=!0,ye=!0,fe=0,Le=0,Re=1,de=1,Ce=0,ce=null,Ae=null,P=!0,Z=!1,J=!1,re=null,q=null,$e=!1,Se=1/0,L=2048,E=[],G=null,ge=null,_e=[],pe=-1;function Ze(){let D=document.createElement("canvas");D.style.cssText="touch-action:none;outline-offset:-3px;",D.setAttribute("role","img"),D.setAttribute("aria-label","\u95EA\u5361\u6536\u85CF\u9986\u4E09\u7EF4\u821E\u53F0"),T?.replaceWith(D),D.isConnected||n.append(D),T=D}Ze();try{let D=T.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"high-performance"});if(D){let ne=D.getExtension("WEBGL_debug_renderer_info"),Q=ne?D.getParameter(ne.UNMASKED_RENDERER_WEBGL):"",se=D.getParameter(D.MAX_TEXTURE_SIZE),Ee=/swiftshader|llvmpipe|software|microsoft basic render/i.test(Q)||se<8192;b=Z5(T,v,D,Ee),Se=Math.min(se,D.getParameter(D.MAX_RENDERBUFFER_SIZE)),L=Math.min(Ee?2048:3072,Math.floor(se/1.4)),$e=!0}}catch(D){console.warn("[\u95EA\u5361\u5BF9\u51B3] \u4E09\u7EF4\u821E\u53F0\u4F7F\u7528\u5370\u5237\u6A21\u5F0F",D.message)}b||(Ze(),b=H0(T,v));let Ve=new Set,Qe=new Map,pt=["id","name","characterName","formPrefix","rarity","seriesId","number","classId","skillName","skillEffect","atk","hp","breaks","isFoil","artLayout","artStatus","artProgress","artUrl","cutoutUrl","sceneSubjectUrl","fallbackPortrait","previewUrl","mystery","revealInk"];function ke(){let D=F.map(ne=>{let Q=pt.map(se=>ne[se]);return re?.slots.find(se=>Q.every((Ee,Xe)=>Ee===se[Xe]))??Q});return(re?.width!==v.tableWidth||D.length!==re.slots.length||D.some((ne,Q)=>ne!==re.slots[Q]))&&(re={width:v.tableWidth,slots:D}),re}function ot(D,ne=0,Q){let se=D==="showShop"?[Te,F]:D==="showPack"?[Te,Ke]:D==="showArena"?[F,Be]:D==="showInspect"?[F[0],_e[0],ae,!!(ne&&z),Q]:D==="showCarousel"?[F,H,ne,ke()]:D==="showBinder"?[F,V,ke()]:D==="revealPack"?[F,[...Ve],_e,ie]:[F];b[D](...se),P=!0}function qe(){if(I){ot(I),I==="showPack"&&K(0);for(let[D,ne]of Qe)b.revealFrame(D,ne);if(I==="showArena"){for(let D of E)b.applySnapshot(D);G?b.attack(G.e,G):E.length&&b.showMatchup(E.at(-1).matchupPair)}}}function et(D=!1){z?.release(),z?.strike(D),z=null}function ze(){w?.released&&(w.done=!0,w.resolve?.(),w.resolve=null)}function St(){ze(),w=null}function Et(){w?.released?ze():I==="showPack"&&(Y(),St())}function Lt(D=!0){let ne=n.getBoundingClientRect();if(Re=ne.width,de=ne.height,Re<=0||de<=0){Et();return}let Q=$e&&(I==="showPack"||I==="revealPack"&&!ie),se=$e&&I==="showInspect"&&n.closest("#game")?.dataset.view==="inspect",Ee=I==="showArena"&&!Be.preview;if(se||Ee){let xe=(n.closest("#game")||document.documentElement).getBoundingClientRect();ce={left:ne.left-xe.left,top:ne.top-xe.top,width:xe.width,height:xe.height}}else ce=null;T.classList.toggle("battle-viewport",Ee),T.classList.toggle("inspection-viewport",se);for(let xe of["left","top","width","height"])if(ce){let He=ce[xe]*(xe==="left"||xe==="top"?-1:1);T.style.setProperty(xe,He+"px")}else T.style.removeProperty(xe);Ce=Q?Math.round(Pt(de*.14,56,104)):0,T.style.setProperty("--stage-light-outset",`${Ce}px`);let Xe=ce?.width??Re,he=ce?.height??de+2*Ce,Ue=Math.min(Math.max(1.6,(devicePixelRatio||1)*1.2),3.5,Math.max(1,Math.sqrt(5e6/(Xe*he))),Se/Math.max(Xe,he)),be=Math.min(Re*.9,de*.66)*Ue,rt=ae?be:Math.min(Re*.8,de*.65)*Ue,C=I==="showCarousel"||I==="revealPack"&&ie?be:Math.min(Re*.34,de*.42)*Ue,B=Pt(Math.ceil(rt*1.8/256)*256,1024,L),ee=Pt(Math.ceil(C*1.5/128)*128,768,Math.min(1024,L)),oe=I==="showInspect"?B>v.detailWidth:ee>v.tableWidth;v.detailWidth=B,v.tableWidth=ee;let $=[Re,de,Ue,Ce,ce?.left,ce?.top,ce?.width,ce?.height];(!Ae||$.some((xe,He)=>xe!==Ae[He]))&&(Ae=$,b.resize(Re,de,Ue,Ce,ce),P=!0),D&&oe&&I&&I!=="showPack"&&qe()}function K(D){k+=D*.75;let ne=+!!(w&&w.returningAt===void 0),Q=(he,Ue)=>g.matches?Ue:Pt(he+(Ue?1:-1)*D/.3,0,1);R=Q(R,ne),w||(M=Q(M,Number(S)));let se=1-Qt(R),Ee=Qt(M),Xe=g.matches?0:.5*se*(1-Ee);b.posePack({yaw:Math.sin(k*.85)*.56*Xe,pitch:(Math.cos(k*.6)*.09-.03)*Xe,roll:(.055+Math.sin(k*.69)*.035)*Xe,bob:Math.sin(k*.81)*.045*Xe,inspection:Ee,free:se})}function Ye(D){if(te)return;if(fe=requestAnimationFrame(Ye),ye&&!J&&_.size){let be=g.matches?0:D/1e3;if(be<x||be-x>=1/24){for(let rt of _.values())rt.visible&&rt.paint(be);x=be}}let ne=Z&&!P&&!w&&I!=="revealPack"&&(I!=="showArena"||Be.preview);if(!ye||!N||Re<1||de<1||!I||ne){Le=0;return}let Q=Le?Math.min(.2,(D-Le)/1e3):.016;Le=D;let se=w,Ee=se?.released&&!se.done?Math.min(Q,.055):Q;I==="showPack"&&(K(Q),q&&se?.pose.direction&&(se.pose=Zm(se.pose,se.origin,q.lastX,q.lastY,b.packSeal(Re,de))));let Xe=se?.pose??null;if(se?.released){let be=g.matches||!se.unzipMs?1:Pt((D-se.releasedAt)/se.unzipMs,0,1),rt=!g.matches&&Kr(se.rank??A).burst;be===1&&(se.burstAge=(se.burstAge??0)+Ee);let xt=be===1&&se.confirmedAt!==void 0&&(!rt||se.burstAge>=rt.hold);xt&&(se.exitAge=(se.exitAge??0)+Ee);let C=se.done||xt&&g.matches?1:Qt(Pt((se.exitAge??0)/.3,0,1));Xe={...se.pose,progress:bn(se.pose.progress,1,Qt(be)),strength:bn(se.pose.strength,1,Qt(be)),burstAge:se.burstAge,exit:C}}else if(se?.returningAt!==void 0){let rt=(1-(g.matches?1:Pt((D-se.returningAt)/300,0,1)))**3;Xe={...se.pose,progress:se.pose.progress*rt,strength:se.pose.strength*rt}}else se?.sounding&&D-se.lastMotion>70&&(r?.(0,se.pose.progress),se.sounding=!1);let he=G;if(ge){let be=Be.relayFormation;be.progress=g.matches?1:Math.min(1,be.progress+Ee/.3)}if(he){let be=he.contactTime,rt=Math.min(he.duration,he.elapsed+Ee*1e3);he.contact=!he.impacted&&rt>=be,he.elapsed=he.contact?be:rt,he.frame=E0(he.elapsed,he.duration,g.matches?0:he.stop,he.timing,be),he.e.ko&&!g.matches&&(he.frame.burst=kx(he.frame.recovery)),!he.launched&&he.elapsed>=he.launchTime&&(he.launched=!0,he.onLaunch?.()),he.contact&&(he.impacted=!0,he.onImpact()),he.e.ko&&!he.koReleased&&he.frame.recovery>0&&(he.koReleased=!0,he.onKnockoutRelease?.())}let Ue=null;if(z&&(Ue=ry(z,Q,g.matches)),Xe&&(Xe={...Xe,rank:se.rank??A}),b.draw(Re,de,Ee,g.matches,Xe,Ue),Ue?.travel===1&&z.release(),Ue&&q0(Ue.edgeAge)&&z.strike(!0),Ue?.flip===1&&et(!0),P=!1,I==="showArena"&&!Be.preview&&c?.(b.cardFoot,b.healthAnchor,Re,de),ge&&Be.relayFormation.progress===1){let be=ge;ge=null,be()}if(he&&he===G&&(he.prelude&&!he.stripDone&&(he.onCastFrame?.(he.frame,b.cardFoot),he.stripDone=he.frame.castExit===1),he.contact=!1,he.frame.t===1&&(E.push(he.e),G=null,he.e.ko&&Be.relayFormation?.retire(he.e.target)?ge=he.onComplete:he.onComplete())),I==="showBinder"&&h){let[be,rt]=b.plinthPosition(Re,de);h(Math.round(be),Math.round(rt))}Xe?.exit===1&&!se.done?ze():se?.returningAt!==void 0&&!Xe.strength&&St(),I==="revealPack"&&F.length===1&&!Ve.has(0)&&d&&(ue+=Math.min(Q,.055),(g.matches||ue>=.3)&&d(0))}let ve=m.signal;function Pe(D){let ne=(I==="showInspect"&&ce?n:T).getBoundingClientRect();return[D.clientX-ne.left,D.clientY-ne.top]}function lt(D,ne){if(I==="showPack"){let se=!w&&D>=0&&ne>=0?b.packSeal(Re,de):null;it()&&Ku(se,D,ne)?T.style.cursor="grab":T.style.cursor=$u(se,D,ne)?"pointer":"";return}if(I==="revealPack"||I==="showArena"&&Be.preview){T.style.cursor=D>=0&&ne>=0&&b.pick(D,ne)>=0?"pointer":"";return}let Q=b.hover?.(D,ne)??-1;Q!==pe&&(pe=Q,(I==="showBinder"||I==="showCarousel")&&Q>=0&&l?.(Q))}function it(){return t&&(i?.()??!0)}function bt(D,ne){if(!w&&!it())return;let Q=b.packSeal(Re,de);if(!w){let be=Ku(Q,D,ne,q.lastX,q.lastY);if(!be)return;w={origin:be,pose:{progress:0,direction:0,strength:0,exit:0},lastMotion:performance.now()},T.style.cursor="grabbing",s?.()}let se=w.pose;w.pose=Zm(w.pose,w.origin,D,ne,Q);let{progress:Ee}=w.pose,Xe=se.direction&&w.pose.strength?Ee-se.progress:0,he=performance.now(),Ue=Xe*260/Math.max(8,he-w.lastMotion);r?.(Ue,Ee),w.sounding=Ue>.02,w.lastMotion=he}async function vn(D){r?.(0,1),D.released=!0,D.releasedAt=performance.now(),D.unzipMs=340*(1-D.pose.progress),D.pose.direction||=1,T.style.cursor="",(!N||!ye)&&ze();try{await t()}finally{if(w===D)if(!D.done&&!D.confirmedAt){let ne=g.matches||!D.unzipMs?1:Qt(Pt((performance.now()-D.releasedAt)/D.unzipMs,0,1));D.pose.progress=bn(D.pose.progress,1,ne),D.pose.strength=bn(D.pose.strength,1,ne),D.released=!1,Gt()}else St()}}function Mn(D,ne){let{id:Q,max:se}=q,{origin:Ee,pose:Xe}=w,he=se<=8&&!Xe.direction&&Ku(Ee.seal,D,ne);q=null,T.hasPointerCapture(Q)&&T.releasePointerCapture(Q),it()&&(he||Xe.strength>0&&Xe.progress===1)?vn(w):Gt()}function Gt(){r?.(0,0),T.style.cursor="",!w?.pose.strength||g.matches||!N||!ye?St():w.returningAt=performance.now()}function Y(){let D=q;D&&(q=null,T.hasPointerCapture(D.id)&&T.releasePointerCapture(D.id),D.sweeping&&p?.(!1),I==="showCarousel"&&b.selectCarousel(H),I==="showPack"&&w&&!w.released&&Gt())}function we(D,ne,Q){let se=ne-D.lastX,Ee=Q-D.lastY,Xe=Math.max(1,Math.ceil(Math.hypot(se,Ee)/Math.max(12,Re/30)));for(let he=1;he<=Xe;he++){let Ue=D.lastX+se*he/Xe,be=D.lastY+Ee*he/Xe;if(Ue<0||Ue>=Re||be<Ce||be>=de+Ce)continue;let rt=b.pick(Ue,be);rt>=0&&!Ve.has(rt)&&d?.(rt)&&(D.flipped=!0)}}function De(D){if(D.button!==0||q||w||z)return;let[ne,Q]=Pe(D);Q<Ce||Q>=Ce+de||(q={id:D.pointerId,x:ne,y:Q,lastX:ne,lastY:Q,max:0},I==="showInspect"&&(q.onInspectCard=b.pick(ne,Q)===0),T.setPointerCapture(D.pointerId),q.sweeping=I==="revealPack"&&!ie&&D.pointerType==="mouse",q.sweeping&&(p?.(!0),we(q,ne,Q)),I==="showPack"&&(bt(ne,Q),q.packBody=!w&&$u(b.packSeal(Re,de),ne,Q)))}n.addEventListener("pointerdown",D=>{D.target===n&&T.classList.contains("inspection-viewport")&&De(D)},{signal:ve});function me(){T.addEventListener("pointerdown",De,{signal:ve}),T.addEventListener("pointermove",ne=>{if(!q&&I==="showInspect")return;let[Q,se]=Pe(ne);if(!q){lt(Q,se);return}if(q.id===ne.pointerId){if(q.max=Math.max(q.max,Math.hypot(Q-q.x,se-q.y)),q.sweeping)we(q,Q,se);else if(I==="showPack")(Q!==q.lastX||se!==q.lastY)&&bt(Q,se),!w&&q.packBody&&q.max>6&&b.drag(Q-q.lastX,se-q.lastY);else if(I==="showCarousel"){let Ee=Q-q.x;if(!g.matches&&Math.abs(Ee)>Math.abs(se-q.y)){let Xe=Ee>0?H===0:H===F.length-1;b.dragCarousel(Pt(Ee/(Re*.42),-1,1)*(Xe?.45:1))}}else b.drag(Q-q.lastX,se-q.lastY);q.lastX=Q,q.lastY=se}},{signal:ve}),T.addEventListener("pointerup",ne=>{if(!q||ne.pointerId!==q.id)return;let[Q,se]=Pe(ne),Ee=q;if(I==="showPack"&&(Q!==Ee.lastX||se!==Ee.lastY)&&bt(Q,se),I==="showPack"&&w){Ee.max=Math.max(Ee.max,Math.hypot(Q-Ee.x,se-Ee.y)),Mn(Q,se);return}if(Ee.sweeping&&(we(Ee,Q,se),p?.(!1)),q=null,T.hasPointerCapture(ne.pointerId)&&T.releasePointerCapture(ne.pointerId),I==="showPack"){Ee.packBody&&Math.max(Ee.max,Math.hypot(Q-Ee.x,se-Ee.y))<=8&&$u(b.packSeal(Re,de),Q,se)&&(S=!S);return}if(Ee.flipped)return;let Xe=Math.abs(Q-Ee.x),he=Math.abs(se-Ee.y),Ue=Xe>=Math.max(30,Re*.08)&&Xe>he*1.25;if(I==="showCarousel"){if(b.selectCarousel(H),Ue){f?.(Q<Ee.x?1:-1);return}}else if(I==="revealPack"&&ie&&Ue){u?.();return}if(Math.max(Ee.max,Math.hypot(Xe,he))<=10){if(I==="showInspect"){!z&&!Qe.size&&Ee.onInspectCard&&b.pick(Q,se)===0&&o?.(b.flip());return}let be=b.pick(Q,se);be>=0?e?.(be):be===-2&&I==="showBinder"&&a?.()}},{signal:ve}),T.addEventListener("pointerleave",()=>{w||lt(-1,-1)},{signal:ve});let D=ne=>{q?.id===ne.pointerId&&Y()};T.addEventListener("lostpointercapture",D,{signal:ve}),T.addEventListener("pointercancel",D,{signal:ve}),T.addEventListener("webglcontextlost",ne=>{te||!$e||(ne.preventDefault(),Y(),ze(),$e=!1,Se=1/0,L=2048,b.dispose(),Ze(),b=H0(T,v),Ae=null,Lt(),qe(),me())},{signal:ve})}me();let Me=n.closest("#game")??n;Me.addEventListener("pointermove",D=>{I!=="showInspect"||!b.hoverInspect||q||D.pointerType==="touch"||(D.buttons||D.target.closest("dialog[open]")?b.hoverInspect():b.hoverInspect(...Pe(D)))},{signal:ve,passive:!0}),Me.addEventListener("pointerleave",()=>{I==="showInspect"&&b.hoverInspect?.()},{signal:ve}),window.addEventListener("pointerup",D=>{if(D.target===T||q?.id!==D.pointerId||!w)return;let[ne,Q]=Pe(D);(ne!==q.lastX||Q!==q.lastY)&&bt(ne,Q),q.max=Math.max(q.max,Math.hypot(ne-q.x,Q-q.y)),Mn(ne,Q)},{signal:ve,capture:!0});let je=new ResizeObserver(()=>Lt());je.observe(n);let Fe=new IntersectionObserver(D=>{N=D.some(ne=>ne.isIntersecting),N||Et()});Fe.observe(n),document.addEventListener("visibilitychange",()=>{ye=!document.hidden,Le=0,ye||Et()},{signal:ve}),Lt(),fe=requestAnimationFrame(Ye);function Oe(D,ne,Q,se=0,Ee){if(te)return;(I!==D||F!==ne)&&(ue=0),(D!==I||I==="showPack"||D==="showInspect"&&se)&&Y(),St(),S=!1,M=R=k=0,Ve.clear(),Qe.clear();let Xe=I==="showPack"||I==="revealPack";if(D!==I&&(Le=0),(D!=="showInspect"||D!==I||se||F[0]?.id!==ne[0]?.id||Q===0)&&et(),D==="showInspect"){if(_e=[g.matches?1:Q],se&&!g.matches){let Ue,be,rt=new Promise(C=>{Ue=C}),xt=new Promise(C=>{be=C});z={direction:se,elapsed:null,centered:rt,release:Ue,impact:xt,strike:be}}}else if(D==="revealPack"){let Ue=D===I&&F.length===ne.length&&F.every((be,rt)=>be.id===ne[rt]?.id);for(let be of Q)Ve.add(be);Ue||(_e=ne.map((be,rt)=>!g.matches&&!Ve.has(rt)&&js(be)&&be.foilRevealMode==="reversal"?0:1))}else _e=[];D!==I&&(pe=-1),I=D,F=ne,(D==="showPack"||D==="showShop")&&(Te=Q),D==="showBinder"&&(V=Q),D==="showCarousel"&&(H=Q),G=ge=null,D==="showArena"&&(E=[]),(D==="showArena"||ce||D==="showInspect"||D==="showBinder"||D==="showCarousel"||D==="revealPack"||$e&&Xe!==(D==="showPack"||D==="revealPack"))&&Lt(!1),ot(D,se,Ee),D==="showPack"&&K(0),!$e&&Re>0&&de>0&&!z&&b.draw(Re,de,0,g.matches)}return{get renderer(){return $e?"webgl":"canvas"},setCatalogOverlay(D,ne=!1){Z=D,J=ne,Le=0},thumbnail(D,ne,Q){let se=mn(D);if(D.mystery||se===0||se<3&&!D.isFoil)return v.sheet("front",D,ne,void 0,Q);let Ee=ls(D.id),Xe=!1,he=v.sheet("front",D,ne,()=>rt(g.matches?0:performance.now()/1e3,!0),Q),Ue=Wn(he.canvas.width,he.canvas.height),be=Ue.getContext("2d",{alpha:!1});be.scale(Ue.width/640,Ue.height/896);function rt(C,B=!1){let ee=se>=3||mu(C,Ee)>=0;!ee&&!Xe&&!B||(he.drawPaper(be,0,0,C),Xe=ee)}function xt(){y.unobserve(Ue),_.delete(Ue),he.dispose()}return rt(g.matches?0:performance.now()/1e3,!0),_.set(Ue,{visible:!1,paint:rt,release:xt}),y.observe(Ue),{canvas:Ue,snapshot:he.snapshot,dispose:xt}},captureInspectionOrigin(D,ne){b.captureInspectionOrigin(D,ne)},showBinder:(D=[],ne=0)=>Oe("showBinder",D,ne),showCarousel:(D,ne,Q)=>Oe("showCarousel",D,ne,Q),selectCarousel(D){I==="showCarousel"&&(H=D,b.selectCarousel(D))},prepareInspect(D){let ne=$e?"webgl":"canvas",Q=$e?mn(D)>=2?"layers":"webgl-front":"inspect-front",se=v.sheet(Q,D,v.detailWidth);return{renderer:ne,sheet:se,ready:se.ready?.()}},inspectionCentered(){return z?.centered},inspectionImpact(){return z?.impact},showInspect(D,ne=1,Q=!1,se=0,Ee){ae=Q,Oe("showInspect",[D],ne,se,Ee)},setTilt(D,ne){b.setTilt(D,ne)},showPack(D=1,ne=1,Q=0){A=Q,Ke=Array.isArray(ne)?ne.map(Number).filter(se=>Number.isInteger(se)&&se>=1&&se<=4).slice(0,4):Array(Pt(Math.trunc(Number(ne)||1),1,5)-1).fill(D),Oe("showPack",[],D)},showShop:(D,ne)=>Oe("showShop",ne,D),openSeal(){if(!(I!=="showPack"||q||w||!it()))return w={pose:{progress:0,direction:1,strength:0,exit:0}},vn(w)},tearPack(D){let ne=w;return!ne?.released||ne.done?Promise.resolve():(ne.rank=Math.max(0,...D.map(mn)),ne.confirmedAt=performance.now(),new Promise(Q=>{ne.resolve=Q}))},clear(){et(),!te&&(Y(),St(),Ve.clear(),Qe.clear(),I="",F=[],E=[],G=null,_e=[],pe=-1,(Ce||ce)&&Lt(!1),b.clear())},revealPack(D,ne=[],Q=!1){ie=Q,Oe("revealPack",D,ne)},turnSlot(D,ne=!1,Q=!1){Ve.add(D),b.turnSlot(D,ne,Q)},location(D){return b.location(D)},revealFrame(D,ne){ne?Qe.set(D,ne):Qe.delete(D),_e[D]=ne?.sweep??1,b.revealFrame(D,ne)},setFoilSweep(D,ne){if(te||I!=="showInspect"&&I!=="revealPack"||!F[D]?.isFoil)return;let Q=g.matches?1:Pt(ne,0,1);_e[D]=Q,b.setFoilSweep(D,Q)},flip(){if(!z){let D=b.flip();o?.(D)}},showArena(D,ne={}){Be=!ne.preview&&ao(ne.mode)?{...ne,relayFormation:Lx(D)}:ne,Oe("showArena",D)},setArenaCompact(D){I!=="showArena"||Be.compact===D||(Be={...Be,compact:D},Lt(!1),qe())},attack(D,{duration:ne,speed:Q=1,onCastFrame:se,onLaunch:Ee,onImpact:Xe,onKnockoutRelease:he,onComplete:Ue}){if(Be.compact){let ee=n.getBoundingClientRect();(Re!==ee.width||de!==ee.height)&&Lt(!1)}let be=D.stop/Q,rt=D.ko?310/Q:ne*gn,xt=rt*li/gn,C=Ix(D,Q),B=Math.max(0,C.release-xt);C.prelude=B,G={e:D,duration:ne,stop:be,contactTime:rt,launchTime:xt,prelude:B,timing:C,elapsed:-B,frame:E0(-B,ne,be,C,rt),onCastFrame:se,onLaunch:Ee,impacted:!1,contact:!1,koReleased:!1,onImpact:Xe,onKnockoutRelease:he,onComplete:Ue},b.attack(D,G)},dispose(){if(et(),!te){te=!0,Y(),St(),m.abort(),cancelAnimationFrame(fe),je.disconnect(),Fe.disconnect();for(let D of _.values())D.release();y.disconnect(),b.dispose(),v.dispose(),T.remove()}}}}return Py(J5);})();

HoloStage.catalogPrintRevision="1d5a3e204d5b52bcc084796922f70da96fb04897e618bb1926efbd4dbecb12e2";

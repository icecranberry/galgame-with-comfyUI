/*! 嘶啦！闪卡对决 | Three.js r176 | see scene-LICENSE.txt | rebuild with npm ci && npm run build in scene/ */
var HoloStage=(()=>{var tu=Object.defineProperty;var Ag=Object.getOwnPropertyDescriptor;var Eg=Object.getOwnPropertyNames;var Cg=Object.prototype.hasOwnProperty;var Rg=(n,e)=>{for(var t in e)tu(n,t,{get:e[t],enumerable:!0})},Pg=(n,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of Eg(e))!Cg.call(n,s)&&s!==t&&tu(n,s,{get:()=>e[s],enumerable:!(i=Ag(e,s))||i.enumerable});return n};var Ig=n=>Pg(tu({},"__esModule",{value:!0}),n);var $M={};Rg($M,{PackRevealChoreographer:()=>qh,arenaSlots:()=>ko,createRevealOverlay:()=>wg,createStage:()=>YM,isDoubleReveal:()=>la,isNewReveal:()=>Yh,isTeamMode:()=>ua,matchup:()=>sa,rollFoilStat:()=>$s,teamBonds:()=>xd});var ua=n=>n==="relay"||n==="cup",Lg=n=>n.rarity==="N"||n.rarity==="R",Dg=n=>n.rarity==="SSR"||n.rarity==="UR";var vd={daily:"\u65E5\u5E38\u7684\u9006\u88AD",festival:"\u76DB\u5178\u4F59\u97F5",armored:"\u706B\u529B\u538B\u5236",awakened:"\u4E56\u79BB\u9886\u57DF"};function xd(n){let e=[];function t(a,o,l,c=l.length){c>=2&&e.push({id:a,name:o,level:c,members:l.map(h=>h.id)})}for(let[a,o]of Object.entries(vd))t(a,o,n.filter(l=>l.lineage===a));if(n.length===3){let a=new Set(n.map(o=>o.classId));a.size===3&&t("balanced","\u4E09\u8272\u5747\u8861",n),a.size===1&&n[0].classId!=="ex"&&t("specialist","\u540C\u9636\u7279\u5316",n),n.filter(Lg).length===2&&n.some(Dg)&&t("ace","\u738B\u724C\u5E26\u5947\u5175",n)}for(let a of new Set(n.map(o=>o.characterId))){let o=n.filter(l=>l.characterId===a);t("parallel","\u5E73\u884C\u81EA\u6211",o,new Set(o.map(l=>l.formPrefix)).size)}let i=new Set,s=0;for(let a of new Set(n.flatMap(o=>o.characterTraits||[]))){let o=n.filter(c=>c.characterTraits?.includes(a)),l=new Set(o.map(c=>c.characterId)).size;if(!(l<2)){s=Math.max(s,l);for(let c of o)i.add(c)}}t("partners","\u9ED8\u5951\u642D\u6863",[...i],s);let r=e.find(a=>a.level===3&&(a.id in vd||a.id==="parallel"));return{bonds:e,bonusPercent:Math.min(3,e.length)*15,burst:r?.id||null}}var ep=0,zu=1,tp=2;var Vu=1,$l=2,bi=3,Ni=0,Mn=1,sn=2,ii=0,Cs=1,Si=2,Hu=3,Gu=4,Kl=5,ni=100,np=101,ip=102,sp=103,rp=104,Zl=200,Nr=201,ap=202,op=203,yl=204,_l=205,lp=206,cp=207,hp=208,up=209,fp=210,dp=211,pp=212,mp=213,gp=214,Jl=0,jl=1,Ql=2,Rs=3,ec=4,tc=5,nc=6,ic=7,Wu=0,vp=1,xp=2,si=0,sc=1,rc=2,ac=3,oc=4,lc=5,cc=6,hc=7;var Xu=300,Os=301,zs=302,uc=303,fc=304,ao=306,wr=1e3,as=1001,Ml=1002,Tn=1003,yp=1004;var oo=1005;var xn=1006,dc=1007;var Wn=1008;var ri=1009,qu=1010,Yu=1011,Br=1012,pc=1013,us=1014,ai=1015,An=1016,mc=1017,gc=1018,kr=1020,$u=35902,Ku=1021,Zu=1022,En=1023,Tr=1026,Or=1027,vc=1028,xc=1029,Ju=1030,yc=1031;var _c=1033,lo=33776,co=33777,ho=33778,uo=33779,Mc=35840,bc=35841,Sc=35842,wc=35843,Tc=36196,Ac=37492,Ec=37496,Cc=37808,Rc=37809,Pc=37810,Ic=37811,Lc=37812,Dc=37813,Uc=37814,Fc=37815,Nc=37816,Bc=37817,kc=37818,Oc=37819,zc=37820,Vc=37821,fo=36492,Hc=36494,Gc=36495,ju=36283,Wc=36284,Xc=36285,qc=36286;var wa=2300,bl=2301,xl=2302,Eu=2400,Cu=2401,Ru=2402;var _p=3200,Mp=3201;var Qu=0,bp=1,oi="",on="srgb",Ps="srgb-linear",Ta="linear",_t="srgb";var Es=7680;var Pu=519,Sp=512,wp=513,Tp=514,ef=515,Ap=516,Ep=517,Cp=518,Rp=519,Iu=35044,tf=35048;var nf="300 es",gi=2e3,Aa=2001;var Bi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],yd=1234567,_a=Math.PI/180,Ar=180/Math.PI;function Vs(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(hn[n&255]+hn[n>>8&255]+hn[n>>16&255]+hn[n>>24&255]+"-"+hn[e&255]+hn[e>>8&255]+"-"+hn[e>>16&15|64]+hn[e>>24&255]+"-"+hn[t&63|128]+hn[t>>8&255]+"-"+hn[t>>16&255]+hn[t>>24&255]+hn[i&255]+hn[i>>8&255]+hn[i>>16&255]+hn[i>>24&255]).toLowerCase()}function mt(n,e,t){return Math.max(e,Math.min(t,n))}function sf(n,e){return(n%e+e)%e}function Ug(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Fg(n,e,t){return n!==e?(t-n)/(e-n):0}function Ma(n,e,t){return(1-t)*n+t*e}function Ng(n,e,t,i){return Ma(n,e,1-Math.exp(-t*i))}function Bg(n,e=1){return e-Math.abs(sf(n,e*2)-e)}function kg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Og(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function zg(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Vg(n,e){return n+Math.random()*(e-n)}function Hg(n){return n*(.5-Math.random())}function Gg(n){n!==void 0&&(yd=n);let e=yd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Wg(n){return n*_a}function Xg(n){return n*Ar}function qg(n){return(n&n-1)===0&&n!==0}function Yg(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function $g(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Kg(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),h=a((e+i)/2),u=r((e-i)/2),f=a((e-i)/2),d=r((i-e)/2),g=a((i-e)/2);switch(s){case"XYX":n.set(o*h,l*u,l*f,o*c);break;case"YZY":n.set(l*f,o*h,l*u,o*c);break;case"ZXZ":n.set(l*u,l*f,o*h,o*c);break;case"XZX":n.set(o*h,l*g,l*d,o*c);break;case"YXY":n.set(l*d,o*h,l*g,o*c);break;case"ZYZ":n.set(l*g,l*d,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function br(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function vn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Yc={DEG2RAD:_a,RAD2DEG:Ar,generateUUID:Vs,clamp:mt,euclideanModulo:sf,mapLinear:Ug,inverseLerp:Fg,lerp:Ma,damp:Ng,pingpong:Bg,smoothstep:kg,smootherstep:Og,randInt:zg,randFloat:Vg,randFloatSpread:Hg,seededRandom:Gg,degToRad:Wg,radToDeg:Xg,isPowerOfTwo:qg,ceilPowerOfTwo:Yg,floorPowerOfTwo:$g,setQuaternionFromProperEuler:Kg,normalize:vn,denormalize:br},Ee=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(mt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(mt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ct=class n{constructor(e,t,i,s,r,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],g=i[8],v=s[0],p=s[3],m=s[6],b=s[1],M=s[4],_=s[7],w=s[2],C=s[5],T=s[8];return r[0]=a*v+o*b+l*w,r[3]=a*p+o*M+l*C,r[6]=a*m+o*_+l*T,r[1]=c*v+h*b+u*w,r[4]=c*p+h*M+u*C,r[7]=c*m+h*_+u*T,r[2]=f*v+d*b+g*w,r[5]=f*p+d*M+g*C,r[8]=f*m+d*_+g*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,g=t*u+i*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=u*v,e[1]=(s*c-h*i)*v,e[2]=(o*i-s*a)*v,e[3]=f*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=d*v,e[7]=(i*l-c*t)*v,e[8]=(a*t-i*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(nu.makeScale(e,t)),this}rotate(e){return this.premultiply(nu.makeRotation(-e)),this}translate(e,t){return this.premultiply(nu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},nu=new ct;function rf(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Ea(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Pp(){let n=Ea("canvas");return n.style.display="block",n}var _d={};function po(n){n in _d||(_d[n]=!0,console.warn(n))}function Ip(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function Lp(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Dp(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Md=new ct().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bd=new ct().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Zg(){let n={enabled:!0,workingColorSpace:Ps,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===_t&&(s.r=Fi(s.r),s.g=Fi(s.g),s.b=Fi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===_t&&(s.r=Sr(s.r),s.g=Sr(s.g),s.b=Sr(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===oi?Ta:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ps]:{primaries:e,whitePoint:i,transfer:Ta,toXYZ:Md,fromXYZ:bd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:on},outputColorSpaceConfig:{drawingBufferColorSpace:on}},[on]:{primaries:e,whitePoint:i,transfer:_t,toXYZ:Md,fromXYZ:bd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:on}}}),n}var vt=Zg();function Fi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Sr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var cr,Sl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{cr===void 0&&(cr=Ea("canvas")),cr.width=e.width,cr.height=e.height;let s=cr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=cr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ea("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Fi(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Fi(t[i]/255)*255):t[i]=Fi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Jg=0,Er=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Jg++}),this.uuid=Vs(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(iu(s[a].image)):r.push(iu(s[a]))}else r=iu(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function iu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Sl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var jg=0,yn=class n extends Bi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=as,s=as,r=xn,a=Wn,o=En,l=ri,c=n.DEFAULT_ANISOTROPY,h=oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jg++}),this.uuid=Vs(),this.name="",this.source=new Er(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ee(0,0),this.repeat=new Ee(1,1),this.center=new Ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ct,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isTextureArray=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isTextureArray=e.isTextureArray,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Xu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case wr:e.x=e.x-Math.floor(e.x);break;case as:e.x=e.x<0?0:1;break;case Ml:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case wr:e.y=e.y-Math.floor(e.y);break;case as:e.y=e.y<0?0:1;break;case Ml:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};yn.DEFAULT_IMAGE=null;yn.DEFAULT_MAPPING=Xu;yn.DEFAULT_ANISOTROPY=1;var Lt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],v=l[2],p=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,_=(d+1)/2,w=(m+1)/2,C=(h+f)/4,T=(u+v)/4,A=(g+p)/4;return M>_&&M>w?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=C/i,r=T/i):_>w?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=C/s,r=A/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=T/r,s=A/r),this.set(i,s,r,t),this}let b=Math.sqrt((p-g)*(p-g)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(p-g)/b,this.y=(u-v)/b,this.z=(f-h)/b,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this.w=mt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this.w=mt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(mt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},wl=class extends Bi{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth?i.depth:1,this.scissor=new Lt(0,0,e,t),this.scissorTest=!1,this.viewport=new Lt(0,0,e,t);let s={width:e,height:t,depth:this.depth};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,multiview:!1},i);let r=new yn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Er(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},nn=class extends wl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ca=class extends yn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=as,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Tl=class extends yn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=as,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ki=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],f=r[a+0],d=r[a+1],g=r[a+2],v=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=v;return}if(u!==v||l!==f||c!==d||h!==g){let p=1-o,m=l*f+c*d+h*g+u*v,b=m>=0?1:-1,M=1-m*m;if(M>Number.EPSILON){let w=Math.sqrt(M),C=Math.atan2(w,m*b);p=Math.sin(p*C)/w,o=Math.sin(o*C)/w}let _=o*b;if(l=l*p+f*_,c=c*p+d*_,h=h*p+g*_,u=u*p+v*_,p===1-o){let w=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=w,c*=w,h*=w,u*=w}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],f=r[a+1],d=r[a+2],g=r[a+3];return e[t]=o*g+h*u+l*d-c*f,e[t+1]=l*g+h*f+c*u-o*d,e[t+2]=c*g+h*d+o*f-l*u,e[t+3]=h*g-o*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),f=l(i/2),d=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=i+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(i>o&&i>u){let d=2*Math.sqrt(1+i-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-i-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-i-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(mt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let d=1-t;return this._w=d*a+t*this._w,this._x=d*i+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=a*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Sd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Sd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*t-r*s),u=2*(r*i-a*t);return this.x=t+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(mt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return su.copy(this).projectOnVector(e),this.sub(su)}reflect(e){return this.sub(su.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(mt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},su=new N,Sd=new ki,xi=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Qn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Qn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Qn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Qn):Qn.fromBufferAttribute(r,a),Qn.applyMatrix4(e.matrixWorld),this.expandByPoint(Qn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),qo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),qo.copy(i.boundingBox)),qo.applyMatrix4(e.matrixWorld),this.union(qo)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Qn),Qn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(fa),Yo.subVectors(this.max,fa),hr.subVectors(e.a,fa),ur.subVectors(e.b,fa),fr.subVectors(e.c,fa),Qi.subVectors(ur,hr),es.subVectors(fr,ur),Ss.subVectors(hr,fr);let t=[0,-Qi.z,Qi.y,0,-es.z,es.y,0,-Ss.z,Ss.y,Qi.z,0,-Qi.x,es.z,0,-es.x,Ss.z,0,-Ss.x,-Qi.y,Qi.x,0,-es.y,es.x,0,-Ss.y,Ss.x,0];return!ru(t,hr,ur,fr,Yo)||(t=[1,0,0,0,1,0,0,0,1],!ru(t,hr,ur,fr,Yo))?!1:($o.crossVectors(Qi,es),t=[$o.x,$o.y,$o.z],ru(t,hr,ur,fr,Yo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Qn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Qn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Pi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Pi=[new N,new N,new N,new N,new N,new N,new N,new N],Qn=new N,qo=new xi,hr=new N,ur=new N,fr=new N,Qi=new N,es=new N,Ss=new N,fa=new N,Yo=new N,$o=new N,ws=new N;function ru(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){ws.fromArray(n,r);let o=s.x*Math.abs(ws.x)+s.y*Math.abs(ws.y)+s.z*Math.abs(ws.z),l=e.dot(ws),c=t.dot(ws),h=i.dot(ws);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Qg=new xi,da=new N,au=new N,yi=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Qg.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;da.subVectors(e,this.center);let t=da.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(da,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(au.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(da.copy(e.center).add(au)),this.expandByPoint(da.copy(e.center).sub(au))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ii=new N,ou=new N,Ko=new N,ts=new N,lu=new N,Zo=new N,cu=new N,Is=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ii)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ii.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ii.copy(this.origin).addScaledVector(this.direction,t),Ii.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){ou.copy(e).add(t).multiplyScalar(.5),Ko.copy(t).sub(e).normalize(),ts.copy(this.origin).sub(ou);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Ko),o=ts.dot(this.direction),l=-ts.dot(Ko),c=ts.lengthSq(),h=Math.abs(1-a*a),u,f,d,g;if(h>0)if(u=a*l-o,f=a*o-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let v=1/h;u*=v,f*=v,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ou).addScaledVector(Ko,f),d}intersectSphere(e,t){Ii.subVectors(e.center,this.origin);let i=Ii.dot(this.direction),s=Ii.dot(Ii)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Ii)!==null}intersectTriangle(e,t,i,s,r){lu.subVectors(t,e),Zo.subVectors(i,e),cu.crossVectors(lu,Zo);let a=this.direction.dot(cu),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ts.subVectors(this.origin,e);let l=o*this.direction.dot(Zo.crossVectors(ts,Zo));if(l<0)return null;let c=o*this.direction.dot(lu.cross(ts));if(c<0||l+c>a)return null;let h=-o*ts.dot(cu);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},St=class n{constructor(e,t,i,s,r,a,o,l,c,h,u,f,d,g,v,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,h,u,f,d,g,v,p)}set(e,t,i,s,r,a,o,l,c,h,u,f,d,g,v,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=g,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/dr.setFromMatrixColumn(e,0).length(),r=1/dr.setFromMatrixColumn(e,1).length(),a=1/dr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=a*h,d=a*u,g=o*h,v=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+g*c,t[5]=f-v*c,t[9]=-o*l,t[2]=v-f*c,t[6]=g+d*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,g=c*h,v=c*u;t[0]=f+v*o,t[4]=g*o-d,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=d*o-g,t[6]=v+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,g=c*h,v=c*u;t[0]=f-v*o,t[4]=-a*u,t[8]=g+d*o,t[1]=d+g*o,t[5]=a*h,t[9]=v-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*h,d=a*u,g=o*h,v=o*u;t[0]=l*h,t[4]=g*c-d,t[8]=f*c+v,t[1]=l*u,t[5]=v*c+f,t[9]=d*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,d=a*c,g=o*l,v=o*c;t[0]=l*h,t[4]=v-f*u,t[8]=g*u+d,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*u+g,t[10]=f-v*u}else if(e.order==="XZY"){let f=a*l,d=a*c,g=o*l,v=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+v,t[5]=a*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=o*h,t[10]=v*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ev,e,tv)}lookAt(e,t,i){let s=this.elements;return Pn.subVectors(e,t),Pn.lengthSq()===0&&(Pn.z=1),Pn.normalize(),ns.crossVectors(i,Pn),ns.lengthSq()===0&&(Math.abs(i.z)===1?Pn.x+=1e-4:Pn.z+=1e-4,Pn.normalize(),ns.crossVectors(i,Pn)),ns.normalize(),Jo.crossVectors(Pn,ns),s[0]=ns.x,s[4]=Jo.x,s[8]=Pn.x,s[1]=ns.y,s[5]=Jo.y,s[9]=Pn.y,s[2]=ns.z,s[6]=Jo.z,s[10]=Pn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],g=i[2],v=i[6],p=i[10],m=i[14],b=i[3],M=i[7],_=i[11],w=i[15],C=s[0],T=s[4],A=s[8],y=s[12],S=s[1],E=s[5],F=s[9],B=s[13],O=s[2],Y=s[6],H=s[10],te=s[14],W=s[3],Te=s[7],ge=s[11],V=s[15];return r[0]=a*C+o*S+l*O+c*W,r[4]=a*T+o*E+l*Y+c*Te,r[8]=a*A+o*F+l*H+c*ge,r[12]=a*y+o*B+l*te+c*V,r[1]=h*C+u*S+f*O+d*W,r[5]=h*T+u*E+f*Y+d*Te,r[9]=h*A+u*F+f*H+d*ge,r[13]=h*y+u*B+f*te+d*V,r[2]=g*C+v*S+p*O+m*W,r[6]=g*T+v*E+p*Y+m*Te,r[10]=g*A+v*F+p*H+m*ge,r[14]=g*y+v*B+p*te+m*V,r[3]=b*C+M*S+_*O+w*W,r[7]=b*T+M*E+_*Y+w*Te,r[11]=b*A+M*F+_*H+w*ge,r[15]=b*y+M*B+_*te+w*V,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],v=e[7],p=e[11],m=e[15];return g*(+r*l*u-s*c*u-r*o*f+i*c*f+s*o*d-i*l*d)+v*(+t*l*d-t*c*f+r*a*f-s*a*d+s*c*h-r*l*h)+p*(+t*c*u-t*o*d-r*a*u+i*a*d+r*o*h-i*c*h)+m*(-s*o*h-t*l*u+t*o*f+s*a*u-i*a*f+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],v=e[13],p=e[14],m=e[15],b=u*p*c-v*f*c+v*l*d-o*p*d-u*l*m+o*f*m,M=g*f*c-h*p*c-g*l*d+a*p*d+h*l*m-a*f*m,_=h*v*c-g*u*c+g*o*d-a*v*d-h*o*m+a*u*m,w=g*u*l-h*v*l-g*o*f+a*v*f+h*o*p-a*u*p,C=t*b+i*M+s*_+r*w;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/C;return e[0]=b*T,e[1]=(v*f*r-u*p*r-v*s*d+i*p*d+u*s*m-i*f*m)*T,e[2]=(o*p*r-v*l*r+v*s*c-i*p*c-o*s*m+i*l*m)*T,e[3]=(u*l*r-o*f*r-u*s*c+i*f*c+o*s*d-i*l*d)*T,e[4]=M*T,e[5]=(h*p*r-g*f*r+g*s*d-t*p*d-h*s*m+t*f*m)*T,e[6]=(g*l*r-a*p*r-g*s*c+t*p*c+a*s*m-t*l*m)*T,e[7]=(a*f*r-h*l*r+h*s*c-t*f*c-a*s*d+t*l*d)*T,e[8]=_*T,e[9]=(g*u*r-h*v*r-g*i*d+t*v*d+h*i*m-t*u*m)*T,e[10]=(a*v*r-g*o*r+g*i*c-t*v*c-a*i*m+t*o*m)*T,e[11]=(h*o*r-a*u*r-h*i*c+t*u*c+a*i*d-t*o*d)*T,e[12]=w*T,e[13]=(h*v*s-g*u*s+g*i*f-t*v*f-h*i*p+t*u*p)*T,e[14]=(g*o*s-a*v*s-g*i*l+t*v*l+a*i*p-t*o*p)*T,e[15]=(a*u*s-h*o*s+h*i*l-t*u*l-a*i*f+t*o*f)*T,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,g=r*u,v=a*h,p=a*u,m=o*u,b=l*c,M=l*h,_=l*u,w=i.x,C=i.y,T=i.z;return s[0]=(1-(v+m))*w,s[1]=(d+_)*w,s[2]=(g-M)*w,s[3]=0,s[4]=(d-_)*C,s[5]=(1-(f+m))*C,s[6]=(p+b)*C,s[7]=0,s[8]=(g+M)*T,s[9]=(p-b)*T,s[10]=(1-(f+v))*T,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=dr.set(s[0],s[1],s[2]).length(),a=dr.set(s[4],s[5],s[6]).length(),o=dr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ei.copy(this);let c=1/r,h=1/a,u=1/o;return ei.elements[0]*=c,ei.elements[1]*=c,ei.elements[2]*=c,ei.elements[4]*=h,ei.elements[5]*=h,ei.elements[6]*=h,ei.elements[8]*=u,ei.elements[9]*=u,ei.elements[10]*=u,t.setFromRotationMatrix(ei),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=gi){let l=this.elements,c=2*r/(t-e),h=2*r/(i-s),u=(t+e)/(t-e),f=(i+s)/(i-s),d,g;if(o===gi)d=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Aa)d=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=gi){let l=this.elements,c=1/(t-e),h=1/(i-s),u=1/(a-r),f=(t+e)*c,d=(i+s)*h,g,v;if(o===gi)g=(a+r)*u,v=-2*u;else if(o===Aa)g=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},dr=new N,ei=new St,ev=new N(0,0,0),tv=new N(1,1,1),ns=new N,Jo=new N,Pn=new N,wd=new St,Td=new ki,Ln=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(mt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-mt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(mt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-mt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(mt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-mt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return wd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(wd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Td.setFromEuler(this),this.setFromQuaternion(Td,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ln.DEFAULT_ORDER="XYZ";var Cr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},nv=0,Ad=new N,pr=new ki,Li=new St,jo=new N,pa=new N,iv=new N,sv=new ki,Ed=new N(1,0,0),Cd=new N(0,1,0),Rd=new N(0,0,1),Pd={type:"added"},rv={type:"removed"},mr={type:"childadded",child:null},hu={type:"childremoved",child:null},Ht=class n extends Bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:nv++}),this.uuid=Vs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new N,t=new Ln,i=new ki,s=new N(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new St},normalMatrix:{value:new ct}}),this.matrix=new St,this.matrixWorld=new St,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Cr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return pr.setFromAxisAngle(e,t),this.quaternion.multiply(pr),this}rotateOnWorldAxis(e,t){return pr.setFromAxisAngle(e,t),this.quaternion.premultiply(pr),this}rotateX(e){return this.rotateOnAxis(Ed,e)}rotateY(e){return this.rotateOnAxis(Cd,e)}rotateZ(e){return this.rotateOnAxis(Rd,e)}translateOnAxis(e,t){return Ad.copy(e).applyQuaternion(this.quaternion),this.position.add(Ad.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ed,e)}translateY(e){return this.translateOnAxis(Cd,e)}translateZ(e){return this.translateOnAxis(Rd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Li.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?jo.copy(e):jo.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),pa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Li.lookAt(pa,jo,this.up):Li.lookAt(jo,pa,this.up),this.quaternion.setFromRotationMatrix(Li),s&&(Li.extractRotation(s.matrixWorld),pr.setFromRotationMatrix(Li),this.quaternion.premultiply(pr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Pd),mr.child=e,this.dispatchEvent(mr),mr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(rv),hu.child=e,this.dispatchEvent(hu),hu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Li.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Li.multiply(e.parent.matrixWorld)),e.applyMatrix4(Li),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Pd),mr.child=e,this.dispatchEvent(mr),mr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pa,e,iv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pa,sv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?{min:o.boundingBox.min.toArray(),max:o.boundingBox.max.toArray()}:void 0,boundingSphere:o.boundingSphere?{radius:o.boundingSphere.radius,center:o.boundingSphere.center.toArray()}:void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:this.boundingSphere.center.toArray(),radius:this.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:this.boundingBox.min.toArray(),max:this.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),d=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Ht.DEFAULT_UP=new N(0,1,0);Ht.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ti=new N,Di=new N,uu=new N,Ui=new N,gr=new N,vr=new N,Id=new N,fu=new N,du=new N,pu=new N,mu=new Lt,gu=new Lt,vu=new Lt,rs=class n{constructor(e=new N,t=new N,i=new N){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),ti.subVectors(e,t),s.cross(ti);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){ti.subVectors(s,t),Di.subVectors(i,t),uu.subVectors(e,t);let a=ti.dot(ti),o=ti.dot(Di),l=ti.dot(uu),c=Di.dot(Di),h=Di.dot(uu),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,g=(a*h-o*l)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Ui)===null?!1:Ui.x>=0&&Ui.y>=0&&Ui.x+Ui.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,Ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ui.x),l.addScaledVector(a,Ui.y),l.addScaledVector(o,Ui.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return mu.setScalar(0),gu.setScalar(0),vu.setScalar(0),mu.fromBufferAttribute(e,t),gu.fromBufferAttribute(e,i),vu.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(mu,r.x),a.addScaledVector(gu,r.y),a.addScaledVector(vu,r.z),a}static isFrontFacing(e,t,i,s){return ti.subVectors(i,t),Di.subVectors(e,t),ti.cross(Di).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ti.subVectors(this.c,this.b),Di.subVectors(this.a,this.b),ti.cross(Di).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;gr.subVectors(s,i),vr.subVectors(r,i),fu.subVectors(e,i);let l=gr.dot(fu),c=vr.dot(fu);if(l<=0&&c<=0)return t.copy(i);du.subVectors(e,s);let h=gr.dot(du),u=vr.dot(du);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(i).addScaledVector(gr,a);pu.subVectors(e,r);let d=gr.dot(pu),g=vr.dot(pu);if(g>=0&&d<=g)return t.copy(r);let v=d*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(vr,o);let p=h*g-d*u;if(p<=0&&u-h>=0&&d-g>=0)return Id.subVectors(r,s),o=(u-h)/(u-h+(d-g)),t.copy(s).addScaledVector(Id,o);let m=1/(p+v+f);return a=v*m,o=f*m,t.copy(i).addScaledVector(gr,a).addScaledVector(vr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Up={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},is={h:0,s:0,l:0},Qo={h:0,s:0,l:0};function xu(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var je=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=on){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,vt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=vt.workingColorSpace){return this.r=e,this.g=t,this.b=i,vt.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=vt.workingColorSpace){if(e=sf(e,1),t=mt(t,0,1),i=mt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=xu(a,r,e+1/3),this.g=xu(a,r,e),this.b=xu(a,r,e-1/3)}return vt.toWorkingColorSpace(this,s),this}setStyle(e,t=on){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=on){let i=Up[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Fi(e.r),this.g=Fi(e.g),this.b=Fi(e.b),this}copyLinearToSRGB(e){return this.r=Sr(e.r),this.g=Sr(e.g),this.b=Sr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=on){return vt.fromWorkingColorSpace(un.copy(this),e),Math.round(mt(un.r*255,0,255))*65536+Math.round(mt(un.g*255,0,255))*256+Math.round(mt(un.b*255,0,255))}getHexString(e=on){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=vt.workingColorSpace){vt.fromWorkingColorSpace(un.copy(this),t);let i=un.r,s=un.g,r=un.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=vt.workingColorSpace){return vt.fromWorkingColorSpace(un.copy(this),t),e.r=un.r,e.g=un.g,e.b=un.b,e}getStyle(e=on){vt.fromWorkingColorSpace(un.copy(this),e);let t=un.r,i=un.g,s=un.b;return e!==on?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(is),this.setHSL(is.h+e,is.s+t,is.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(is),e.getHSL(Qo);let i=Ma(is.h,Qo.h,t),s=Ma(is.s,Qo.s,t),r=Ma(is.l,Qo.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},un=new je;je.NAMES=Up;var av=0,_i=class extends Bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:av++}),this.uuid=Vs(),this.name="",this.type="Material",this.blending=Cs,this.side=Ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yl,this.blendDst=_l,this.blendEquation=ni,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new je(0,0,0),this.blendAlpha=0,this.depthFunc=Rs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Es,this.stencilZFail=Es,this.stencilZPass=Es,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Cs&&(i.blending=this.blending),this.side!==Ni&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==yl&&(i.blendSrc=this.blendSrc),this.blendDst!==_l&&(i.blendDst=this.blendDst),this.blendEquation!==ni&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Rs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Pu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Es&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Es&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Es&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ft=class extends _i{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.combine=Wu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Kt=new N,el=new Ee,ov=0,dn=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ov++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Iu,this.updateRanges=[],this.gpuType=ai,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)el.fromBufferAttribute(this,t),el.applyMatrix3(e),this.setXY(t,el.x,el.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix3(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=br(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=vn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=br(t,this.array)),t}setX(e,t){return this.normalized&&(t=vn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=br(t,this.array)),t}setY(e,t){return this.normalized&&(t=vn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=br(t,this.array)),t}setZ(e,t){return this.normalized&&(t=vn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=br(t,this.array)),t}setW(e,t){return this.normalized&&(t=vn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=vn(t,this.array),i=vn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=vn(t,this.array),i=vn(i,this.array),s=vn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=vn(t,this.array),i=vn(i,this.array),s=vn(s,this.array),r=vn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Iu&&(e.usage=this.usage),e}};var Ra=class extends dn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Pa=class extends dn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var ot=class extends dn{constructor(e,t,i){super(new Float32Array(e),t,i)}},lv=0,Gn=new St,yu=new Ht,xr=new N,In=new xi,ma=new xi,tn=new N,bt=class n extends Bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lv++}),this.uuid=Vs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(rf(e)?Pa:Ra)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ct().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Gn.makeRotationFromQuaternion(e),this.applyMatrix4(Gn),this}rotateX(e){return Gn.makeRotationX(e),this.applyMatrix4(Gn),this}rotateY(e){return Gn.makeRotationY(e),this.applyMatrix4(Gn),this}rotateZ(e){return Gn.makeRotationZ(e),this.applyMatrix4(Gn),this}translate(e,t,i){return Gn.makeTranslation(e,t,i),this.applyMatrix4(Gn),this}scale(e,t,i){return Gn.makeScale(e,t,i),this.applyMatrix4(Gn),this}lookAt(e){return yu.lookAt(e),yu.updateMatrix(),this.applyMatrix4(yu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xr).negate(),this.translate(xr.x,xr.y,xr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ot(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];In.setFromBufferAttribute(r),this.morphTargetsRelative?(tn.addVectors(this.boundingBox.min,In.min),this.boundingBox.expandByPoint(tn),tn.addVectors(this.boundingBox.max,In.max),this.boundingBox.expandByPoint(tn)):(this.boundingBox.expandByPoint(In.min),this.boundingBox.expandByPoint(In.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let i=this.boundingSphere.center;if(In.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];ma.setFromBufferAttribute(o),this.morphTargetsRelative?(tn.addVectors(In.min,ma.min),In.expandByPoint(tn),tn.addVectors(In.max,ma.max),In.expandByPoint(tn)):(In.expandByPoint(ma.min),In.expandByPoint(ma.max))}In.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)tn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(tn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)tn.fromBufferAttribute(o,c),l&&(xr.fromBufferAttribute(e,c),tn.add(xr)),s=Math.max(s,i.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new dn(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let A=0;A<i.count;A++)o[A]=new N,l[A]=new N;let c=new N,h=new N,u=new N,f=new Ee,d=new Ee,g=new Ee,v=new N,p=new N;function m(A,y,S){c.fromBufferAttribute(i,A),h.fromBufferAttribute(i,y),u.fromBufferAttribute(i,S),f.fromBufferAttribute(r,A),d.fromBufferAttribute(r,y),g.fromBufferAttribute(r,S),h.sub(c),u.sub(c),d.sub(f),g.sub(f);let E=1/(d.x*g.y-g.x*d.y);isFinite(E)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(E),p.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(E),o[A].add(v),o[y].add(v),o[S].add(v),l[A].add(p),l[y].add(p),l[S].add(p))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let A=0,y=b.length;A<y;++A){let S=b[A],E=S.start,F=S.count;for(let B=E,O=E+F;B<O;B+=3)m(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let M=new N,_=new N,w=new N,C=new N;function T(A){w.fromBufferAttribute(s,A),C.copy(w);let y=o[A];M.copy(y),M.sub(w.multiplyScalar(w.dot(y))).normalize(),_.crossVectors(C,y);let E=_.dot(l[A])<0?-1:1;a.setXYZW(A,M.x,M.y,M.z,E)}for(let A=0,y=b.length;A<y;++A){let S=b[A],E=S.start,F=S.count;for(let B=E,O=E+F;B<O;B+=3)T(e.getX(B+0)),T(e.getX(B+1)),T(e.getX(B+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new dn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new N,r=new N,a=new N,o=new N,l=new N,c=new N,h=new N,u=new N;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),v=e.getX(f+1),p=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,p),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,p),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)tn.fromBufferAttribute(e,t),tn.normalize(),e.setXYZ(t,tn.x,tn.y,tn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let v=0,p=l.length;v<p;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*h;for(let m=0;m<h;m++)f[g++]=c[d++]}return new dn(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,i);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ld=new St,Ts=new Is,tl=new yi,Dd=new N,nl=new N,il=new N,sl=new N,_u=new N,rl=new N,Ud=new N,al=new N,Bt=class extends Ht{constructor(e=new bt,t=new Ft){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){rl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(_u.fromBufferAttribute(u,e),a?rl.addScaledVector(_u,h):rl.addScaledVector(_u.sub(t),h))}t.add(rl)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),tl.copy(i.boundingSphere),tl.applyMatrix4(r),Ts.copy(e.ray).recast(e.near),!(tl.containsPoint(Ts.origin)===!1&&(Ts.intersectSphere(tl,Dd)===null||Ts.origin.distanceToSquared(Dd)>(e.far-e.near)**2))&&(Ld.copy(r).invert(),Ts.copy(e.ray).applyMatrix4(Ld),!(i.boundingBox!==null&&Ts.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ts)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){let p=f[g],m=a[p.materialIndex],b=Math.max(p.start,d.start),M=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let _=b,w=M;_<w;_+=3){let C=o.getX(_),T=o.getX(_+1),A=o.getX(_+2);s=ol(this,m,e,i,c,h,u,C,T,A),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let p=g,m=v;p<m;p+=3){let b=o.getX(p),M=o.getX(p+1),_=o.getX(p+2);s=ol(this,a,e,i,c,h,u,b,M,_),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){let p=f[g],m=a[p.materialIndex],b=Math.max(p.start,d.start),M=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let _=b,w=M;_<w;_+=3){let C=_,T=_+1,A=_+2;s=ol(this,m,e,i,c,h,u,C,T,A),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let p=g,m=v;p<m;p+=3){let b=p,M=p+1,_=p+2;s=ol(this,a,e,i,c,h,u,b,M,_),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function cv(n,e,t,i,s,r,a,o){let l;if(e.side===Mn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Ni,o),l===null)return null;al.copy(o),al.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(al);return c<t.near||c>t.far?null:{distance:c,point:al.clone(),object:n}}function ol(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,nl),n.getVertexPosition(l,il),n.getVertexPosition(c,sl);let h=cv(n,e,t,i,nl,il,sl,Ud);if(h){let u=new N;rs.getBarycoord(Ud,nl,il,sl,u),s&&(h.uv=rs.getInterpolatedAttribute(s,o,l,c,u,new Ee)),r&&(h.uv1=rs.getInterpolatedAttribute(r,o,l,c,u,new Ee)),a&&(h.normal=rs.getInterpolatedAttribute(a,o,l,c,u,new N),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new N,materialIndex:0};rs.getNormal(nl,il,sl,f.normal),h.face=f,h.barycoord=u}return h}var Mi=class n extends bt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ot(c,3)),this.setAttribute("normal",new ot(h,3)),this.setAttribute("uv",new ot(u,2));function g(v,p,m,b,M,_,w,C,T,A,y){let S=_/T,E=w/A,F=_/2,B=w/2,O=C/2,Y=T+1,H=A+1,te=0,W=0,Te=new N;for(let ge=0;ge<H;ge++){let V=ge*E-B;for(let se=0;se<Y;se++){let xe=se*S-F;Te[v]=xe*b,Te[p]=V*M,Te[m]=O,c.push(Te.x,Te.y,Te.z),Te[v]=0,Te[p]=0,Te[m]=C>0?1:-1,h.push(Te.x,Te.y,Te.z),u.push(se/T),u.push(1-ge/A),te+=1}}for(let ge=0;ge<A;ge++)for(let V=0;V<T;V++){let se=f+V+Y*ge,xe=f+V+Y*(ge+1),J=f+(V+1)+Y*(ge+1),Q=f+(V+1)+Y*ge;l.push(se,xe,Q),l.push(xe,J,Q),W+=6}o.addGroup(d,W,y),d+=W,f+=te}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Hs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function pn(n){let e={};for(let t=0;t<n.length;t++){let i=Hs(n[t]);for(let s in i)e[s]=i[s]}return e}function hv(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function af(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:vt.workingColorSpace}var Hi={clone:Hs,merge:pn},uv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xt=class extends _i{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=uv,this.fragmentShader=fv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Hs(e.uniforms),this.uniformsGroups=hv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Ia=class extends Ht{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new St,this.projectionMatrix=new St,this.projectionMatrixInverse=new St,this.coordinateSystem=gi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ss=new N,Fd=new Ee,Nd=new Ee,fn=class extends Ia{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ar*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(_a*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ar*2*Math.atan(Math.tan(_a*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ss.x,ss.y).multiplyScalar(-e/ss.z),ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ss.x,ss.y).multiplyScalar(-e/ss.z)}getViewSize(e,t){return this.getViewBounds(e,Fd,Nd),t.subVectors(Nd,Fd)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(_a*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},yr=-90,_r=1,Al=class extends Ht{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new fn(yr,_r,e,t);s.layers=this.layers,this.add(s);let r=new fn(yr,_r,e,t);r.layers=this.layers,this.add(r);let a=new fn(yr,_r,e,t);a.layers=this.layers,this.add(a);let o=new fn(yr,_r,e,t);o.layers=this.layers,this.add(o);let l=new fn(yr,_r,e,t);l.layers=this.layers,this.add(l);let c=new fn(yr,_r,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===gi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Aa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},La=class extends yn{constructor(e=[],t=Os,i,s,r,a,o,l,c,h){super(e,t,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},El=class extends nn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new La(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:xn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Mi(5,5,5),r=new xt({name:"CubemapFromEquirect",uniforms:Hs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Mn,blending:ii});r.uniforms.tEquirect.value=t;let a=new Bt(s,r),o=t.minFilter;return t.minFilter===Wn&&(t.minFilter=xn),new Al(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},wt=class extends Ht{constructor(){super(),this.isGroup=!0,this.type="Group"}},dv={type:"move"},Rr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let p=t.getJointPose(v,i),m=this._getHandJoint(c,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(dv)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new wt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var Ls=class extends Ht{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ln,this.environmentIntensity=1,this.environmentRotation=new Ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Pr=class extends yn{constructor(e=null,t=1,i=1,s,r,a,o,l,c=Tn,h=Tn,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Da=class extends dn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Mr=new St,Bd=new St,ll=[],kd=new xi,pv=new St,ga=new Bt,va=new yi,Ds=class extends Bt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Da(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,pv)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new xi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Mr),kd.copy(e.boundingBox).applyMatrix4(Mr),this.boundingBox.union(kd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new yi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Mr),va.copy(e.boundingSphere).applyMatrix4(Mr),this.boundingSphere.union(va)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(ga.geometry=this.geometry,ga.material=this.material,ga.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),va.copy(this.boundingSphere),va.applyMatrix4(i),e.ray.intersectsSphere(va)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Mr),Bd.multiplyMatrices(i,Mr),ga.matrixWorld=Bd,ga.raycast(e,ll);for(let a=0,o=ll.length;a<o;a++){let l=ll[a];l.instanceId=r,l.object=this,t.push(l)}ll.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Da(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Pr(new Float32Array(s*this.count),s,this.count,vc,ai));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Mu=new N,mv=new N,gv=new ct,mi=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Mu.subVectors(i,t).cross(mv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Mu),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||gv.getNormalMatrix(e),s=this.coplanarPoint(Mu).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},As=new yi,cl=new N,Ir=class{constructor(e=new mi,t=new mi,i=new mi,s=new mi,r=new mi,a=new mi){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=gi){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],d=s[8],g=s[9],v=s[10],p=s[11],m=s[12],b=s[13],M=s[14],_=s[15];if(i[0].setComponents(l-r,f-c,p-d,_-m).normalize(),i[1].setComponents(l+r,f+c,p+d,_+m).normalize(),i[2].setComponents(l+a,f+h,p+g,_+b).normalize(),i[3].setComponents(l-a,f-h,p-g,_-b).normalize(),i[4].setComponents(l-o,f-u,p-v,_-M).normalize(),t===gi)i[5].setComponents(l+o,f+u,p+v,_+M).normalize();else if(t===Aa)i[5].setComponents(o,u,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),As.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),As.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(As)}intersectsSprite(e){return As.center.set(0,0,0),As.radius=.7071067811865476,As.applyMatrix4(e.matrixWorld),this.intersectsSphere(As)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(cl.x=s.normal.x>0?e.max.x:e.min.x,cl.y=s.normal.y>0?e.max.y:e.min.y,cl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(cl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var os=class extends _i{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new je(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Cl=new N,Rl=new N,Od=new St,xa=new Is,hl=new yi,bu=new N,zd=new N,Lr=class extends Ht{constructor(e=new bt,t=new os){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Cl.fromBufferAttribute(t,s-1),Rl.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Cl.distanceTo(Rl);e.setAttribute("lineDistance",new ot(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),hl.copy(i.boundingSphere),hl.applyMatrix4(s),hl.radius+=r,e.ray.intersectsSphere(hl)===!1)return;Od.copy(s).invert(),xa.copy(e.ray).applyMatrix4(Od);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let d=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let v=d,p=g-1;v<p;v+=c){let m=h.getX(v),b=h.getX(v+1),M=ul(this,e,xa,l,m,b,v);M&&t.push(M)}if(this.isLineLoop){let v=h.getX(g-1),p=h.getX(d),m=ul(this,e,xa,l,v,p,g-1);m&&t.push(m)}}else{let d=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let v=d,p=g-1;v<p;v+=c){let m=ul(this,e,xa,l,v,v+1,v);m&&t.push(m)}if(this.isLineLoop){let v=ul(this,e,xa,l,g-1,d,g-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ul(n,e,t,i,s,r,a){let o=n.geometry.attributes.position;if(Cl.fromBufferAttribute(o,s),Rl.fromBufferAttribute(o,r),t.distanceSqToSegment(Cl,Rl,bu,zd)>i)return;bu.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(bu);if(!(c<e.near||c>e.far))return{distance:c,point:zd.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var Vd=new N,Hd=new N,Ua=class extends Lr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Vd.fromBufferAttribute(t,s),Hd.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Vd.distanceTo(Hd);e.setAttribute("lineDistance",new ot(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Pl=class extends _i{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new je(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Gd=new St,Lu=new Is,fl=new yi,dl=new N,Fa=class extends Ht{constructor(e=new bt,t=new Pl){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),fl.copy(i.boundingSphere),fl.applyMatrix4(s),fl.radius+=r,e.ray.intersectsSphere(fl)===!1)return;Gd.copy(s).invert(),Lu.copy(e.ray).applyMatrix4(Gd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let g=f,v=d;g<v;g++){let p=c.getX(g);dl.fromBufferAttribute(u,p),Wd(dl,p,l,s,e,t,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let g=f,v=d;g<v;g++)dl.fromBufferAttribute(u,g),Wd(dl,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Wd(n,e,t,i,s,r,a){let o=Lu.distanceSqToPoint(n);if(o<t){let l=new N;Lu.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Oi=class extends yn{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Na=class extends yn{constructor(e,t,i=us,s,r,a,o=Tn,l=Tn,c,h=Tr){if(h!==Tr&&h!==Or)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super(null,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Er(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}};var zi=class n extends bt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,v=[],p=i/2,m=0;b(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new ot(u,3)),this.setAttribute("normal",new ot(f,3)),this.setAttribute("uv",new ot(d,2));function b(){let _=new N,w=new N,C=0,T=(t-e)/i;for(let A=0;A<=r;A++){let y=[],S=A/r,E=S*(t-e)+e;for(let F=0;F<=s;F++){let B=F/s,O=B*l+o,Y=Math.sin(O),H=Math.cos(O);w.x=E*Y,w.y=-S*i+p,w.z=E*H,u.push(w.x,w.y,w.z),_.set(Y,T,H).normalize(),f.push(_.x,_.y,_.z),d.push(B,1-S),y.push(g++)}v.push(y)}for(let A=0;A<s;A++)for(let y=0;y<r;y++){let S=v[y][A],E=v[y+1][A],F=v[y+1][A+1],B=v[y][A+1];(e>0||y!==0)&&(h.push(S,E,B),C+=3),(t>0||y!==r-1)&&(h.push(E,F,B),C+=3)}c.addGroup(m,C,0),m+=C}function M(_){let w=g,C=new Ee,T=new N,A=0,y=_===!0?e:t,S=_===!0?1:-1;for(let F=1;F<=s;F++)u.push(0,p*S,0),f.push(0,S,0),d.push(.5,.5),g++;let E=g;for(let F=0;F<=s;F++){let O=F/s*l+o,Y=Math.cos(O),H=Math.sin(O);T.x=y*H,T.y=p*S,T.z=y*Y,u.push(T.x,T.y,T.z),f.push(0,S,0),C.x=Y*.5+.5,C.y=H*.5*S+.5,d.push(C.x,C.y),g++}for(let F=0;F<s;F++){let B=w+F,O=E+F;_===!0?h.push(O,O+1,B):h.push(O+1,O,B),A+=3}c.addGroup(m,A,_===!0?1:2),m+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ba=class n extends zi{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ka=class n extends bt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new ot(r,3)),this.setAttribute("normal",new ot(r.slice(),3)),this.setAttribute("uv",new ot(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(b){let M=new N,_=new N,w=new N;for(let C=0;C<t.length;C+=3)d(t[C+0],M),d(t[C+1],_),d(t[C+2],w),l(M,_,w,b)}function l(b,M,_,w){let C=w+1,T=[];for(let A=0;A<=C;A++){T[A]=[];let y=b.clone().lerp(_,A/C),S=M.clone().lerp(_,A/C),E=C-A;for(let F=0;F<=E;F++)F===0&&A===C?T[A][F]=y:T[A][F]=y.clone().lerp(S,F/E)}for(let A=0;A<C;A++)for(let y=0;y<2*(C-A)-1;y++){let S=Math.floor(y/2);y%2===0?(f(T[A][S+1]),f(T[A+1][S]),f(T[A][S])):(f(T[A][S+1]),f(T[A+1][S+1]),f(T[A+1][S]))}}function c(b){let M=new N;for(let _=0;_<r.length;_+=3)M.x=r[_+0],M.y=r[_+1],M.z=r[_+2],M.normalize().multiplyScalar(b),r[_+0]=M.x,r[_+1]=M.y,r[_+2]=M.z}function h(){let b=new N;for(let M=0;M<r.length;M+=3){b.x=r[M+0],b.y=r[M+1],b.z=r[M+2];let _=p(b)/2/Math.PI+.5,w=m(b)/Math.PI+.5;a.push(_,1-w)}g(),u()}function u(){for(let b=0;b<a.length;b+=6){let M=a[b+0],_=a[b+2],w=a[b+4],C=Math.max(M,_,w),T=Math.min(M,_,w);C>.9&&T<.1&&(M<.2&&(a[b+0]+=1),_<.2&&(a[b+2]+=1),w<.2&&(a[b+4]+=1))}}function f(b){r.push(b.x,b.y,b.z)}function d(b,M){let _=b*3;M.x=e[_+0],M.y=e[_+1],M.z=e[_+2]}function g(){let b=new N,M=new N,_=new N,w=new N,C=new Ee,T=new Ee,A=new Ee;for(let y=0,S=0;y<r.length;y+=9,S+=6){b.set(r[y+0],r[y+1],r[y+2]),M.set(r[y+3],r[y+4],r[y+5]),_.set(r[y+6],r[y+7],r[y+8]),C.set(a[S+0],a[S+1]),T.set(a[S+2],a[S+3]),A.set(a[S+4],a[S+5]),w.copy(b).add(M).add(_).divideScalar(3);let E=p(w);v(C,S+0,b,E),v(T,S+2,M,E),v(A,S+4,_,E)}}function v(b,M,_,w){w<0&&b.x===1&&(a[M]=b.x-1),_.x===0&&_.z===0&&(a[M]=w/2/Math.PI+.5)}function p(b){return Math.atan2(b.z,-b.x)}function m(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var Dn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],f=i[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Ee:new N);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new N,s=[],r=[],a=[],o=new N,l=new St;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new N)}r[0]=new N,a[0]=new N;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(mt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,g))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(mt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Dr=class extends Dn{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Ee){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Il=class extends Dr{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function of(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var pl=new N,Su=new of,wu=new of,Tu=new of,Ur=class extends Dn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new N){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(pl.subVectors(s[0],s[1]).add(s[0]),c=pl);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(pl.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=pl),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),g<1e-4&&(g=v),p<1e-4&&(p=v),Su.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,v,p),wu.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,v,p),Tu.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,v,p)}else this.curveType==="catmullrom"&&(Su.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),wu.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Tu.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(Su.calc(l),wu.calc(l),Tu.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new N().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Xd(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function vv(n,e){let t=1-n;return t*t*e}function xv(n,e){return 2*(1-n)*n*e}function yv(n,e){return n*n*e}function ba(n,e,t,i){return vv(n,e)+xv(n,t)+yv(n,i)}function _v(n,e){let t=1-n;return t*t*t*e}function Mv(n,e){let t=1-n;return 3*t*t*n*e}function bv(n,e){return 3*(1-n)*n*n*e}function Sv(n,e){return n*n*n*e}function Sa(n,e,t,i,s){return _v(n,e)+Mv(n,t)+bv(n,i)+Sv(n,s)}var Oa=class extends Dn{constructor(e=new Ee,t=new Ee,i=new Ee,s=new Ee){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new Ee){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Sa(e,s.x,r.x,a.x,o.x),Sa(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ll=class extends Dn{constructor(e=new N,t=new N,i=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new N){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Sa(e,s.x,r.x,a.x,o.x),Sa(e,s.y,r.y,a.y,o.y),Sa(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},za=class extends Dn{constructor(e=new Ee,t=new Ee){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ee){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ee){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Dl=class extends Dn{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Va=class extends Dn{constructor(e=new Ee,t=new Ee,i=new Ee){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Ee){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(ba(e,s.x,r.x,a.x),ba(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ha=class extends Dn{constructor(e=new N,t=new N,i=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new N){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(ba(e,s.x,r.x,a.x),ba(e,s.y,r.y,a.y),ba(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ga=class extends Dn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ee){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(Xd(o,l.x,c.x,h.x,u.x),Xd(o,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new Ee().fromArray(s))}return this}},Ul=Object.freeze({__proto__:null,ArcCurve:Il,CatmullRomCurve3:Ur,CubicBezierCurve:Oa,CubicBezierCurve3:Ll,EllipseCurve:Dr,LineCurve:za,LineCurve3:Dl,QuadraticBezierCurve:Va,QuadraticBezierCurve3:Ha,SplineCurve:Ga}),Fl=class extends Dn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ul[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Ul[s.type]().fromJSON(s))}return this}},Wa=class extends Fl{constructor(e){super(),this.type="Path",this.currentPoint=new Ee,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new za(this.currentPoint.clone(),new Ee(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Va(this.currentPoint.clone(),new Ee(e,t),new Ee(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new Oa(this.currentPoint.clone(),new Ee(e,t),new Ee(i,s),new Ee(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Ga(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){let c=new Dr(e,t,i,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Vi=class extends Wa{constructor(e){super(e),this.uuid=Vs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Wa().fromJSON(s))}return this}};function wv(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=Fp(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=Rv(n,e,r,t)),n.length>80*t){o=1/0,l=1/0;let h=-1/0,u=-1/0;for(let f=t;f<s;f+=t){let d=n[f],g=n[f+1];d<o&&(o=d),g<l&&(l=g),d>h&&(h=d),g>u&&(u=g)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Xa(r,a,t,o,l,c,0),a}function Fp(n,e,t,i,s){let r;if(s===zv(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=qd(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=qd(a/i|0,n[a],n[a+1],r);return r&&Fr(r,r.next)&&(Ya(r),r=r.next),r}function Us(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Fr(t,t.next)||Nt(t.prev,t,t.next)===0)){if(Ya(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Xa(n,e,t,i,s,r,a){if(!n)return;!a&&r&&Uv(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?Av(n,i,s,r):Tv(n)){e.push(l.i,n.i,c.i),Ya(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=Ev(Us(n),e),Xa(n,e,t,i,s,r,2)):a===2&&Cv(n,e,t,i,s,r):Xa(Us(n),e,t,i,s,r,1);break}}}function Tv(n){let e=n.prev,t=n,i=n.next;if(Nt(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,h=Math.min(s,r,a),u=Math.min(o,l,c),f=Math.max(s,r,a),d=Math.max(o,l,c),g=i.next;for(;g!==e;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&ya(s,o,r,l,a,c,g.x,g.y)&&Nt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Av(n,e,t,i){let s=n.prev,r=n,a=n.next;if(Nt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,f=a.y,d=Math.min(o,l,c),g=Math.min(h,u,f),v=Math.max(o,l,c),p=Math.max(h,u,f),m=Du(d,g,e,t,i),b=Du(v,p,e,t,i),M=n.prevZ,_=n.nextZ;for(;M&&M.z>=m&&_&&_.z<=b;){if(M.x>=d&&M.x<=v&&M.y>=g&&M.y<=p&&M!==s&&M!==a&&ya(o,h,l,u,c,f,M.x,M.y)&&Nt(M.prev,M,M.next)>=0||(M=M.prevZ,_.x>=d&&_.x<=v&&_.y>=g&&_.y<=p&&_!==s&&_!==a&&ya(o,h,l,u,c,f,_.x,_.y)&&Nt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;M&&M.z>=m;){if(M.x>=d&&M.x<=v&&M.y>=g&&M.y<=p&&M!==s&&M!==a&&ya(o,h,l,u,c,f,M.x,M.y)&&Nt(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;_&&_.z<=b;){if(_.x>=d&&_.x<=v&&_.y>=g&&_.y<=p&&_!==s&&_!==a&&ya(o,h,l,u,c,f,_.x,_.y)&&Nt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Ev(n,e){let t=n;do{let i=t.prev,s=t.next.next;!Fr(i,s)&&Bp(i,t,t.next,s)&&qa(i,s)&&qa(s,i)&&(e.push(i.i,t.i,s.i),Ya(t),Ya(t.next),t=n=s),t=t.next}while(t!==n);return Us(t)}function Cv(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Bv(a,o)){let l=kp(a,o);a=Us(a,a.next),l=Us(l,l.next),Xa(a,e,t,i,s,r,0),Xa(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function Rv(n,e,t,i){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,c=Fp(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Nv(c))}s.sort(Pv);for(let r=0;r<s.length;r++)t=Iv(s[r],t);return t}function Pv(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function Iv(n,e){let t=Lv(n,e);if(!t)return e;let i=kp(t,n);return Us(i,i.next),Us(t,t.next)}function Lv(n,e){let t=e,i=n.x,s=n.y,r=-1/0,a;if(Fr(n,t))return t;do{if(Fr(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=i&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&Np(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){let u=Math.abs(s-t.y)/(i-t.x);qa(t,n)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&Dv(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function Dv(n,e){return Nt(n.prev,n,e.prev)<0&&Nt(e.next,n,n.next)<0}function Uv(n,e,t,i){let s=n;do s.z===0&&(s.z=Du(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Fv(s)}function Fv(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function Du(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Nv(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Np(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function ya(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&Np(n,e,t,i,s,r,a,o)}function Bv(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!kv(n,e)&&(qa(n,e)&&qa(e,n)&&Ov(n,e)&&(Nt(n.prev,n,e.prev)||Nt(n,e.prev,e))||Fr(n,e)&&Nt(n.prev,n,n.next)>0&&Nt(e.prev,e,e.next)>0)}function Nt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Fr(n,e){return n.x===e.x&&n.y===e.y}function Bp(n,e,t,i){let s=gl(Nt(n,e,t)),r=gl(Nt(n,e,i)),a=gl(Nt(t,i,n)),o=gl(Nt(t,i,e));return!!(s!==r&&a!==o||s===0&&ml(n,t,e)||r===0&&ml(n,i,e)||a===0&&ml(t,n,i)||o===0&&ml(t,e,i))}function ml(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function gl(n){return n>0?1:n<0?-1:0}function kv(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Bp(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function qa(n,e){return Nt(n.prev,n,n.next)<0?Nt(n,e,n.next)>=0&&Nt(n,n.prev,e)>=0:Nt(n,e,n.prev)<0||Nt(n,n.next,e)<0}function Ov(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function kp(n,e){let t=Uu(n.i,n.x,n.y),i=Uu(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function qd(n,e,t,i){let s=Uu(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Ya(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Uu(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function zv(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Fu=class{static triangulate(e,t,i=2){return wv(e,t,i)}},vi=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];Yd(e),$d(i,e);let a=e.length;t.forEach(Yd);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,$d(i,t[l]);let o=Fu.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Yd(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function $d(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Fs=class n extends bt{constructor(e=new Vi([new Ee(.5,.5),new Ee(-.5,.5),new Ee(-.5,-.5),new Ee(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new ot(s,3)),this.setAttribute("uv",new ot(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:Vv,M,_=!1,w,C,T,A;m&&(M=m.getSpacedPoints(h),_=!0,f=!1,w=m.computeFrenetFrames(h,!1),C=new N,T=new N,A=new N),f||(p=0,d=0,g=0,v=0);let y=o.extractPoints(c),S=y.shape,E=y.holes;if(!vi.isClockWise(S)){S=S.reverse();for(let P=0,Ce=E.length;P<Ce;P++){let we=E[P];vi.isClockWise(we)&&(E[P]=we.reverse())}}function B(P){let we=10000000000000001e-36,Re=P[0];for(let Me=1;Me<=P.length;Me++){let Be=Me%P.length,Ae=P[Be],I=Ae.x-Re.x,x=Ae.y-Re.y,L=I*I+x*x,z=Math.max(Math.abs(Ae.x),Math.abs(Ae.y),Math.abs(Re.x),Math.abs(Re.y)),re=we*z*z;if(L<=re){P.splice(Be,1),Me--;continue}Re=Ae}}B(S),E.forEach(B);let O=E.length,Y=S;for(let P=0;P<O;P++){let Ce=E[P];S=S.concat(Ce)}function H(P,Ce,we){return Ce||console.error("THREE.ExtrudeGeometry: vec does not exist"),P.clone().addScaledVector(Ce,we)}let te=S.length;function W(P,Ce,we){let Re,Me,Be,Ae=P.x-Ce.x,I=P.y-Ce.y,x=we.x-P.x,L=we.y-P.y,z=Ae*Ae+I*I,re=Ae*L-I*x;if(Math.abs(re)>Number.EPSILON){let K=Math.sqrt(z),De=Math.sqrt(x*x+L*L),D=Ce.x-I/K,j=Ce.y+Ae/K,ee=we.x-L/De,k=we.y+x/De,le=((ee-D)*L-(k-j)*x)/(Ae*L-I*x);Re=D+Ae*le-P.x,Me=j+I*le-P.y;let Se=Re*Re+Me*Me;if(Se<=2)return new Ee(Re,Me);Be=Math.sqrt(Se/2)}else{let K=!1;Ae>Number.EPSILON?x>Number.EPSILON&&(K=!0):Ae<-Number.EPSILON?x<-Number.EPSILON&&(K=!0):Math.sign(I)===Math.sign(L)&&(K=!0),K?(Re=-I,Me=Ae,Be=Math.sqrt(z)):(Re=Ae,Me=I,Be=Math.sqrt(z/2))}return new Ee(Re/Be,Me/Be)}let Te=[];for(let P=0,Ce=Y.length,we=Ce-1,Re=P+1;P<Ce;P++,we++,Re++)we===Ce&&(we=0),Re===Ce&&(Re=0),Te[P]=W(Y[P],Y[we],Y[Re]);let ge=[],V,se=Te.concat();for(let P=0,Ce=O;P<Ce;P++){let we=E[P];V=[];for(let Re=0,Me=we.length,Be=Me-1,Ae=Re+1;Re<Me;Re++,Be++,Ae++)Be===Me&&(Be=0),Ae===Me&&(Ae=0),V[Re]=W(we[Re],we[Be],we[Ae]);ge.push(V),se=se.concat(V)}let xe;if(p===0)xe=vi.triangulateShape(Y,E);else{let P=[],Ce=[];for(let we=0;we<p;we++){let Re=we/p,Me=d*Math.cos(Re*Math.PI/2),Be=g*Math.sin(Re*Math.PI/2)+v;for(let Ae=0,I=Y.length;Ae<I;Ae++){let x=H(Y[Ae],Te[Ae],Be);ze(x.x,x.y,-Me),Re===0&&P.push(x)}for(let Ae=0,I=O;Ae<I;Ae++){let x=E[Ae];V=ge[Ae];let L=[];for(let z=0,re=x.length;z<re;z++){let K=H(x[z],V[z],Be);ze(K.x,K.y,-Me),Re===0&&L.push(K)}Re===0&&Ce.push(L)}}xe=vi.triangulateShape(P,Ce)}let J=xe.length,Q=g+v;for(let P=0;P<te;P++){let Ce=f?H(S[P],se[P],Q):S[P];_?(T.copy(w.normals[0]).multiplyScalar(Ce.x),C.copy(w.binormals[0]).multiplyScalar(Ce.y),A.copy(M[0]).add(T).add(C),ze(A.x,A.y,A.z)):ze(Ce.x,Ce.y,0)}for(let P=1;P<=h;P++)for(let Ce=0;Ce<te;Ce++){let we=f?H(S[Ce],se[Ce],Q):S[Ce];_?(T.copy(w.normals[P]).multiplyScalar(we.x),C.copy(w.binormals[P]).multiplyScalar(we.y),A.copy(M[P]).add(T).add(C),ze(A.x,A.y,A.z)):ze(we.x,we.y,u/h*P)}for(let P=p-1;P>=0;P--){let Ce=P/p,we=d*Math.cos(Ce*Math.PI/2),Re=g*Math.sin(Ce*Math.PI/2)+v;for(let Me=0,Be=Y.length;Me<Be;Me++){let Ae=H(Y[Me],Te[Me],Re);ze(Ae.x,Ae.y,u+we)}for(let Me=0,Be=E.length;Me<Be;Me++){let Ae=E[Me];V=ge[Me];for(let I=0,x=Ae.length;I<x;I++){let L=H(Ae[I],V[I],Re);_?ze(L.x,L.y+M[h-1].y,M[h-1].x+we):ze(L.x,L.y,u+we)}}}be(),fe();function be(){let P=s.length/3;if(f){let Ce=0,we=te*Ce;for(let Re=0;Re<J;Re++){let Me=xe[Re];Xe(Me[2]+we,Me[1]+we,Me[0]+we)}Ce=h+p*2,we=te*Ce;for(let Re=0;Re<J;Re++){let Me=xe[Re];Xe(Me[0]+we,Me[1]+we,Me[2]+we)}}else{for(let Ce=0;Ce<J;Ce++){let we=xe[Ce];Xe(we[2],we[1],we[0])}for(let Ce=0;Ce<J;Ce++){let we=xe[Ce];Xe(we[0]+te*h,we[1]+te*h,we[2]+te*h)}}i.addGroup(P,s.length/3-P,0)}function fe(){let P=s.length/3,Ce=0;ke(Y,Ce),Ce+=Y.length;for(let we=0,Re=E.length;we<Re;we++){let Me=E[we];ke(Me,Ce),Ce+=Me.length}i.addGroup(P,s.length/3-P,1)}function ke(P,Ce){let we=P.length;for(;--we>=0;){let Re=we,Me=we-1;Me<0&&(Me=P.length-1);for(let Be=0,Ae=h+p*2;Be<Ae;Be++){let I=te*Be,x=te*(Be+1),L=Ce+Re+I,z=Ce+Me+I,re=Ce+Me+x,K=Ce+Re+x;pt(L,z,re,K)}}}function ze(P,Ce,we){l.push(P),l.push(Ce),l.push(we)}function Xe(P,Ce,we){it(P),it(Ce),it(we);let Re=s.length/3,Me=b.generateTopUV(i,s,Re-3,Re-2,Re-1);qe(Me[0]),qe(Me[1]),qe(Me[2])}function pt(P,Ce,we,Re){it(P),it(Ce),it(Re),it(Ce),it(we),it(Re);let Me=s.length/3,Be=b.generateSideWallUV(i,s,Me-6,Me-3,Me-2,Me-1);qe(Be[0]),qe(Be[1]),qe(Be[3]),qe(Be[1]),qe(Be[2]),qe(Be[3])}function it(P){s.push(l[P*3+0]),s.push(l[P*3+1]),s.push(l[P*3+2])}function qe(P){r.push(P.x),r.push(P.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Hv(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Ul[s.type]().fromJSON(s)),new n(i,e.options)}},Vv={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],h=e[s*3+1];return[new Ee(r,a),new Ee(o,l),new Ee(c,h)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],h=e[i*3+1],u=e[i*3+2],f=e[s*3],d=e[s*3+1],g=e[s*3+2],v=e[r*3],p=e[r*3+1],m=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Ee(a,1-l),new Ee(c,1-u),new Ee(f,1-g),new Ee(v,1-m)]:[new Ee(o,1-l),new Ee(h,1-u),new Ee(d,1-g),new Ee(p,1-m)]}};function Hv(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var $a=class n extends ka{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Wt=class n extends bt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=e/o,f=t/l,d=[],g=[],v=[],p=[];for(let m=0;m<h;m++){let b=m*f-a;for(let M=0;M<c;M++){let _=M*u-r;g.push(_,-b,0),v.push(0,0,1),p.push(M/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let b=0;b<o;b++){let M=b+c*m,_=b+c*(m+1),w=b+1+c*(m+1),C=b+1+c*m;d.push(M,_,C),d.push(_,w,C)}this.setIndex(d),this.setAttribute("position",new ot(g,3)),this.setAttribute("normal",new ot(v,3)),this.setAttribute("uv",new ot(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Ka=class n extends bt{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=e,f=(t-e)/s,d=new N,g=new Ee;for(let v=0;v<=s;v++){for(let p=0;p<=i;p++){let m=r+p/i*a;d.x=u*Math.cos(m),d.y=u*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,h.push(g.x,g.y)}u+=f}for(let v=0;v<s;v++){let p=v*(i+1);for(let m=0;m<i;m++){let b=m+p,M=b,_=b+i+1,w=b+i+2,C=b+1;o.push(M,_,C),o.push(_,w,C)}}this.setIndex(o),this.setAttribute("position",new ot(l,3)),this.setAttribute("normal",new ot(c,3)),this.setAttribute("uv",new ot(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Za=class n extends bt{constructor(e=new Vi([new Ee(0,.5),new Ee(-.5,-.5),new Ee(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new ot(s,3)),this.setAttribute("normal",new ot(r,3)),this.setAttribute("uv",new ot(a,2));function c(h){let u=s.length/3,f=h.extractPoints(t),d=f.shape,g=f.holes;vi.isClockWise(d)===!1&&(d=d.reverse());for(let p=0,m=g.length;p<m;p++){let b=g[p];vi.isClockWise(b)===!0&&(g[p]=b.reverse())}let v=vi.triangulateShape(d,g);for(let p=0,m=g.length;p<m;p++){let b=g[p];d=d.concat(b)}for(let p=0,m=d.length;p<m;p++){let b=d[p];s.push(b.x,b.y,0),r.push(0,0,1),a.push(b.x,b.y)}for(let p=0,m=v.length;p<m;p++){let b=v[p],M=b[0]+u,_=b[1]+u,w=b[2]+u;i.push(M,_,w),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Gv(t,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];i.push(a)}return new n(i,e.curveSegments)}};function Gv(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}var Ja=class n extends ka{constructor(e=1,t=0){let i=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(i,s,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},ja=class n extends bt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new N,u=new N,f=new N;for(let d=0;d<=i;d++)for(let g=0;g<=s;g++){let v=g/s*r,p=d/i*Math.PI*2;u.x=(e+t*Math.cos(p))*Math.cos(v),u.y=(e+t*Math.cos(p))*Math.sin(v),u.z=t*Math.sin(p),o.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/s),c.push(d/i)}for(let d=1;d<=i;d++)for(let g=1;g<=s;g++){let v=(s+1)*d+g-1,p=(s+1)*(d-1)+g-1,m=(s+1)*(d-1)+g,b=(s+1)*d+g;a.push(v,p,b),a.push(p,m,b)}this.setIndex(a),this.setAttribute("position",new ot(o,3)),this.setAttribute("normal",new ot(l,3)),this.setAttribute("uv",new ot(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Qa=class n extends bt{constructor(e=new Ha(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new N,l=new N,c=new Ee,h=new N,u=[],f=[],d=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new ot(u,3)),this.setAttribute("normal",new ot(f,3)),this.setAttribute("uv",new ot(d,2));function v(){for(let M=0;M<t;M++)p(M);p(r===!1?t:0),b(),m()}function p(M){h=e.getPointAt(M/t,h);let _=a.normals[M],w=a.binormals[M];for(let C=0;C<=s;C++){let T=C/s*Math.PI*2,A=Math.sin(T),y=-Math.cos(T);l.x=y*_.x+A*w.x,l.y=y*_.y+A*w.y,l.z=y*_.z+A*w.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,u.push(o.x,o.y,o.z)}}function m(){for(let M=1;M<=t;M++)for(let _=1;_<=s;_++){let w=(s+1)*(M-1)+(_-1),C=(s+1)*M+(_-1),T=(s+1)*M+_,A=(s+1)*(M-1)+_;g.push(w,C,A),g.push(C,T,A)}}function b(){for(let M=0;M<=t;M++)for(let _=0;_<=s;_++)c.x=M/t,c.y=_/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Ul[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var eo=class extends xt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},_n=class extends _i{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qu,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ls=class extends _n{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ee(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return mt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new je(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new je(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new je(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Nl=class extends _i{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_p,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Bl=class extends _i{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function vl(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Wv(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Ns=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},kl=class extends Ns{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Eu,endingEnd:Eu}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Cu:r=e,o=2*t-i;break;case Ru:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Cu:a=e,l=2*i-t;break;case Ru:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(i-t)/(s-t),v=g*g,p=v*g,m=-f*p+2*f*v-f*g,b=(1+f)*p+(-1.5-2*f)*v+(-.5+f)*g+1,M=(-1-d)*p+(1.5+d)*v+.5*g,_=d*p-d*v;for(let w=0;w!==o;++w)r[w]=m*a[h+w]+b*a[c+w]+M*a[l+w]+_*a[u+w];return r}},Ol=class extends Ns{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(s-t),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},zl=class extends Ns{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Un=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=vl(t,this.TimeBufferType),this.values=vl(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:vl(e.times,Array),values:vl(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new zl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ol(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new kl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case wa:t=this.InterpolantFactoryMethodDiscrete;break;case bl:t=this.InterpolantFactoryMethodLinear;break;case xl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return wa;case this.InterpolantFactoryMethodLinear:return bl;case this.InterpolantFactoryMethodSmooth:return xl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Wv(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===xl,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*i,f=u-i,d=u+i;for(let g=0;g!==i;++g){let v=t[u+g];if(v!==t[f+g]||v!==t[d+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*i,f=a*i;for(let d=0;d!==i;++d)t[f+d]=t[u+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Un.prototype.ValueTypeName="";Un.prototype.TimeBufferType=Float32Array;Un.prototype.ValueBufferType=Float32Array;Un.prototype.DefaultInterpolation=bl;var cs=class extends Un{constructor(e,t,i){super(e,t,i)}};cs.prototype.ValueTypeName="bool";cs.prototype.ValueBufferType=Array;cs.prototype.DefaultInterpolation=wa;cs.prototype.InterpolantFactoryMethodLinear=void 0;cs.prototype.InterpolantFactoryMethodSmooth=void 0;var Vl=class extends Un{constructor(e,t,i,s){super(e,t,i,s)}};Vl.prototype.ValueTypeName="color";var Hl=class extends Un{constructor(e,t,i,s){super(e,t,i,s)}};Hl.prototype.ValueTypeName="number";var Gl=class extends Ns{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)ki.slerpFlat(r,0,a,c-o,a,c,l);return r}},to=class extends Un{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Gl(this.times,this.values,this.getValueSize(),e)}};to.prototype.ValueTypeName="quaternion";to.prototype.InterpolantFactoryMethodSmooth=void 0;var hs=class extends Un{constructor(e,t,i){super(e,t,i)}};hs.prototype.ValueTypeName="string";hs.prototype.ValueBufferType=Array;hs.prototype.DefaultInterpolation=wa;hs.prototype.InterpolantFactoryMethodLinear=void 0;hs.prototype.InterpolantFactoryMethodSmooth=void 0;var Wl=class extends Un{constructor(e,t,i,s){super(e,t,i,s)}};Wl.prototype.ValueTypeName="vector";var Xl=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}},Op=new Xl,ql=class{constructor(e){this.manager=e!==void 0?e:Op,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};ql.DEFAULT_MATERIAL_NAME="__DEFAULT";var no=class extends Ht{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new je(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},io=class extends no{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.groundColor=new je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Au=new St,Kd=new N,Zd=new N,Nu=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ee(512,512),this.mapType=ri,this.map=null,this.mapPass=null,this.matrix=new St,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ir,this._frameExtents=new Ee(1,1),this._viewportCount=1,this._viewports=[new Lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Kd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Kd),Zd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Zd),t.updateMatrixWorld(),Au.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Au),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Au)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Bs=class extends Ia{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Bu=class extends Nu{constructor(){super(new Bs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ks=class extends no{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.target=new Ht,this.shadow=new Bu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Yl=class extends fn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},so=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Jd(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Jd();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function Jd(){return performance.now()}var lf="\\[\\]\\.:\\/",Xv=new RegExp("["+lf+"]","g"),cf="[^"+lf+"]",qv="[^"+lf.replace("\\.","")+"]",Yv=/((?:WC+[\/:])*)/.source.replace("WC",cf),$v=/(WCOD+)?/.source.replace("WCOD",qv),Kv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",cf),Zv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",cf),Jv=new RegExp("^"+Yv+$v+Kv+Zv+"$"),jv=["material","materials","bones","map"],ku=class{constructor(e,t,i){let s=i||It.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},It=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Xv,"")}static parseTrackName(e){let t=Jv.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);jv.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};It.Composite=ku;It.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};It.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};It.prototype.GetterByBindingType=[It.prototype._getValue_direct,It.prototype._getValue_array,It.prototype._getValue_arrayElement,It.prototype._getValue_toArray];It.prototype.SetterByBindingTypeAndVersioning=[[It.prototype._setValue_direct,It.prototype._setValue_direct_setNeedsUpdate,It.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[It.prototype._setValue_array,It.prototype._setValue_array_setNeedsUpdate,It.prototype._setValue_array_setMatrixWorldNeedsUpdate],[It.prototype._setValue_arrayElement,It.prototype._setValue_arrayElement_setNeedsUpdate,It.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[It.prototype._setValue_fromArray,It.prototype._setValue_fromArray_setNeedsUpdate,It.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var JM=new Float32Array(1);var jd=new St,ro=class{constructor(e,t,i=0,s=1/0){this.ray=new Is(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Cr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return jd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(jd),this}intersectObject(e,t=!0,i=[]){return Ou(e,this,i,t),i.sort(Qd),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Ou(e[s],this,i,t);return i.sort(Qd),i}};function Qd(n,e){return n.distance-e.distance}function Ou(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)Ou(r[a],e,t,!0)}}function hf(n,e,t,i){let s=Qv(i);switch(t){case Ku:return n*e;case vc:return n*e/s.components*s.byteLength;case xc:return n*e/s.components*s.byteLength;case Ju:return n*e*2/s.components*s.byteLength;case yc:return n*e*2/s.components*s.byteLength;case Zu:return n*e*3/s.components*s.byteLength;case En:return n*e*4/s.components*s.byteLength;case _c:return n*e*4/s.components*s.byteLength;case lo:case co:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ho:case uo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case bc:case wc:return Math.max(n,16)*Math.max(e,8)/4;case Mc:case Sc:return Math.max(n,8)*Math.max(e,8)/2;case Tc:case Ac:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ec:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Cc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Rc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Pc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Ic:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Lc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Dc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Uc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Fc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Nc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Bc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case kc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Oc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case zc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Vc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case fo:case Hc:case Gc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case ju:case Wc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Xc:case qc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Qv(n){switch(n){case ri:case qu:return{byteLength:1,components:1};case Br:case Yu:case An:return{byteLength:2,components:1};case mc:case gc:return{byteLength:2,components:4};case us:case pc:case ai:return{byteLength:4,components:1};case $u:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"176"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="176");function cm(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function t1(n){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],v=u[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let v=u[d];n.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var n1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,i1=`#ifdef USE_ALPHAHASH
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
#endif`,s1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,r1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,a1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,o1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,l1=`#ifdef USE_AOMAP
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
#endif`,c1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,h1=`#ifdef USE_BATCHING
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
#endif`,u1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,f1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,d1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,p1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,m1=`#ifdef USE_IRIDESCENCE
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
#endif`,g1=`#ifdef USE_BUMPMAP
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
#endif`,v1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,x1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,y1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,M1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,b1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,S1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,w1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,T1=`#define PI 3.141592653589793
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
} // validated`,A1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,E1=`vec3 transformedNormal = objectNormal;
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
#endif`,C1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,R1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,P1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,I1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,L1="gl_FragColor = linearToOutputTexel( gl_FragColor );",D1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,U1=`#ifdef USE_ENVMAP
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
#endif`,F1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,N1=`#ifdef USE_ENVMAP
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
#endif`,B1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,k1=`#ifdef USE_ENVMAP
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
#endif`,O1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,z1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,V1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,H1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,G1=`#ifdef USE_GRADIENTMAP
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
}`,W1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,X1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,q1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Y1=`uniform bool receiveShadow;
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
#endif`,$1=`#ifdef USE_ENVMAP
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
#endif`,K1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Z1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,J1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,j1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Q1=`PhysicalMaterial material;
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
#endif`,ex=`struct PhysicalMaterial {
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
}`,tx=`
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
#endif`,nx=`#if defined( RE_IndirectDiffuse )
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
#endif`,ix=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,sx=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,rx=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ax=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ox=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,lx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ux=`#if defined( USE_POINTS_UV )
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
#endif`,fx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,dx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,px=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,mx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,gx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vx=`#ifdef USE_MORPHTARGETS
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
#endif`,xx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,_x=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Mx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,wx=`#ifdef USE_NORMALMAP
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
#endif`,Tx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ax=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ex=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Cx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Rx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Px=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ix=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Lx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Dx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ux=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Fx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Nx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Bx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ox=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,zx=`float getShadowMask() {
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
}`,Vx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Hx=`#ifdef USE_SKINNING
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
#endif`,Gx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Wx=`#ifdef USE_SKINNING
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
#endif`,Xx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Yx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$x=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Kx=`#ifdef USE_TRANSMISSION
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
#endif`,Zx=`#ifdef USE_TRANSMISSION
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
#endif`,Jx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ey=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ty=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ny=`uniform sampler2D t2D;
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
}`,iy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ry=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ay=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,oy=`#include <common>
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
}`,ly=`#if DEPTH_PACKING == 3200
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
}`,cy=`#define DISTANCE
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
}`,hy=`#define DISTANCE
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
}`,uy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dy=`uniform float scale;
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
}`,py=`uniform vec3 diffuse;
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
}`,my=`#include <common>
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
}`,gy=`uniform vec3 diffuse;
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
}`,vy=`#define LAMBERT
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
}`,xy=`#define LAMBERT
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
}`,yy=`#define MATCAP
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
}`,_y=`#define MATCAP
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
}`,My=`#define NORMAL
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
}`,by=`#define NORMAL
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
}`,Sy=`#define PHONG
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
}`,wy=`#define PHONG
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
}`,Ty=`#define STANDARD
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
}`,Ay=`#define STANDARD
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
}`,Ey=`#define TOON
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
}`,Cy=`#define TOON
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
}`,Ry=`uniform float size;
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
}`,Py=`uniform vec3 diffuse;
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
}`,Iy=`#include <common>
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
}`,Ly=`uniform vec3 color;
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
}`,Dy=`uniform float rotation;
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
}`,Uy=`uniform vec3 diffuse;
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
}`,dt={alphahash_fragment:n1,alphahash_pars_fragment:i1,alphamap_fragment:s1,alphamap_pars_fragment:r1,alphatest_fragment:a1,alphatest_pars_fragment:o1,aomap_fragment:l1,aomap_pars_fragment:c1,batching_pars_vertex:h1,batching_vertex:u1,begin_vertex:f1,beginnormal_vertex:d1,bsdfs:p1,iridescence_fragment:m1,bumpmap_pars_fragment:g1,clipping_planes_fragment:v1,clipping_planes_pars_fragment:x1,clipping_planes_pars_vertex:y1,clipping_planes_vertex:_1,color_fragment:M1,color_pars_fragment:b1,color_pars_vertex:S1,color_vertex:w1,common:T1,cube_uv_reflection_fragment:A1,defaultnormal_vertex:E1,displacementmap_pars_vertex:C1,displacementmap_vertex:R1,emissivemap_fragment:P1,emissivemap_pars_fragment:I1,colorspace_fragment:L1,colorspace_pars_fragment:D1,envmap_fragment:U1,envmap_common_pars_fragment:F1,envmap_pars_fragment:N1,envmap_pars_vertex:B1,envmap_physical_pars_fragment:$1,envmap_vertex:k1,fog_vertex:O1,fog_pars_vertex:z1,fog_fragment:V1,fog_pars_fragment:H1,gradientmap_pars_fragment:G1,lightmap_pars_fragment:W1,lights_lambert_fragment:X1,lights_lambert_pars_fragment:q1,lights_pars_begin:Y1,lights_toon_fragment:K1,lights_toon_pars_fragment:Z1,lights_phong_fragment:J1,lights_phong_pars_fragment:j1,lights_physical_fragment:Q1,lights_physical_pars_fragment:ex,lights_fragment_begin:tx,lights_fragment_maps:nx,lights_fragment_end:ix,logdepthbuf_fragment:sx,logdepthbuf_pars_fragment:rx,logdepthbuf_pars_vertex:ax,logdepthbuf_vertex:ox,map_fragment:lx,map_pars_fragment:cx,map_particle_fragment:hx,map_particle_pars_fragment:ux,metalnessmap_fragment:fx,metalnessmap_pars_fragment:dx,morphinstance_vertex:px,morphcolor_vertex:mx,morphnormal_vertex:gx,morphtarget_pars_vertex:vx,morphtarget_vertex:xx,normal_fragment_begin:yx,normal_fragment_maps:_x,normal_pars_fragment:Mx,normal_pars_vertex:bx,normal_vertex:Sx,normalmap_pars_fragment:wx,clearcoat_normal_fragment_begin:Tx,clearcoat_normal_fragment_maps:Ax,clearcoat_pars_fragment:Ex,iridescence_pars_fragment:Cx,opaque_fragment:Rx,packing:Px,premultiplied_alpha_fragment:Ix,project_vertex:Lx,dithering_fragment:Dx,dithering_pars_fragment:Ux,roughnessmap_fragment:Fx,roughnessmap_pars_fragment:Nx,shadowmap_pars_fragment:Bx,shadowmap_pars_vertex:kx,shadowmap_vertex:Ox,shadowmask_pars_fragment:zx,skinbase_vertex:Vx,skinning_pars_vertex:Hx,skinning_vertex:Gx,skinnormal_vertex:Wx,specularmap_fragment:Xx,specularmap_pars_fragment:qx,tonemapping_fragment:Yx,tonemapping_pars_fragment:$x,transmission_fragment:Kx,transmission_pars_fragment:Zx,uv_pars_fragment:Jx,uv_pars_vertex:jx,uv_vertex:Qx,worldpos_vertex:ey,background_vert:ty,background_frag:ny,backgroundCube_vert:iy,backgroundCube_frag:sy,cube_vert:ry,cube_frag:ay,depth_vert:oy,depth_frag:ly,distanceRGBA_vert:cy,distanceRGBA_frag:hy,equirect_vert:uy,equirect_frag:fy,linedashed_vert:dy,linedashed_frag:py,meshbasic_vert:my,meshbasic_frag:gy,meshlambert_vert:vy,meshlambert_frag:xy,meshmatcap_vert:yy,meshmatcap_frag:_y,meshnormal_vert:My,meshnormal_frag:by,meshphong_vert:Sy,meshphong_frag:wy,meshphysical_vert:Ty,meshphysical_frag:Ay,meshtoon_vert:Ey,meshtoon_frag:Cy,points_vert:Ry,points_frag:Py,shadow_vert:Iy,shadow_frag:Ly,sprite_vert:Dy,sprite_frag:Uy},He={common:{diffuse:{value:new je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ct}},envmap:{envMap:{value:null},envMapRotation:{value:new ct},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ct}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ct}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ct},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ct},normalScale:{value:new Ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ct},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ct}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ct}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ct}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0},uvTransform:{value:new ct}},sprite:{diffuse:{value:new je(16777215)},opacity:{value:1},center:{value:new Ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}}},wi={basic:{uniforms:pn([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.fog]),vertexShader:dt.meshbasic_vert,fragmentShader:dt.meshbasic_frag},lambert:{uniforms:pn([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new je(0)}}]),vertexShader:dt.meshlambert_vert,fragmentShader:dt.meshlambert_frag},phong:{uniforms:pn([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new je(0)},specular:{value:new je(1118481)},shininess:{value:30}}]),vertexShader:dt.meshphong_vert,fragmentShader:dt.meshphong_frag},standard:{uniforms:pn([He.common,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.roughnessmap,He.metalnessmap,He.fog,He.lights,{emissive:{value:new je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag},toon:{uniforms:pn([He.common,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.gradientmap,He.fog,He.lights,{emissive:{value:new je(0)}}]),vertexShader:dt.meshtoon_vert,fragmentShader:dt.meshtoon_frag},matcap:{uniforms:pn([He.common,He.bumpmap,He.normalmap,He.displacementmap,He.fog,{matcap:{value:null}}]),vertexShader:dt.meshmatcap_vert,fragmentShader:dt.meshmatcap_frag},points:{uniforms:pn([He.points,He.fog]),vertexShader:dt.points_vert,fragmentShader:dt.points_frag},dashed:{uniforms:pn([He.common,He.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dt.linedashed_vert,fragmentShader:dt.linedashed_frag},depth:{uniforms:pn([He.common,He.displacementmap]),vertexShader:dt.depth_vert,fragmentShader:dt.depth_frag},normal:{uniforms:pn([He.common,He.bumpmap,He.normalmap,He.displacementmap,{opacity:{value:1}}]),vertexShader:dt.meshnormal_vert,fragmentShader:dt.meshnormal_frag},sprite:{uniforms:pn([He.sprite,He.fog]),vertexShader:dt.sprite_vert,fragmentShader:dt.sprite_frag},background:{uniforms:{uvTransform:{value:new ct},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dt.background_vert,fragmentShader:dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ct}},vertexShader:dt.backgroundCube_vert,fragmentShader:dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dt.cube_vert,fragmentShader:dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dt.equirect_vert,fragmentShader:dt.equirect_frag},distanceRGBA:{uniforms:pn([He.common,He.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:dt.distanceRGBA_vert,fragmentShader:dt.distanceRGBA_frag},shadow:{uniforms:pn([He.lights,He.fog,{color:{value:new je(0)},opacity:{value:1}}]),vertexShader:dt.shadow_vert,fragmentShader:dt.shadow_frag}};wi.physical={uniforms:pn([wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ct},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ct},clearcoatNormalScale:{value:new Ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ct},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ct},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ct},sheen:{value:0},sheenColor:{value:new je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ct},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ct},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ct},transmissionSamplerSize:{value:new Ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ct},attenuationDistance:{value:0},attenuationColor:{value:new je(0)},specularColor:{value:new je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ct},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ct},anisotropyVector:{value:new Ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ct}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag};var $c={r:0,b:0,g:0},Gs=new Ln,Fy=new St;function Ny(n,e,t,i,s,r,a){let o=new je(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function g(M){let _=M.isScene===!0?M.background:null;return _&&_.isTexture&&(_=(M.backgroundBlurriness>0?t:e).get(_)),_}function v(M){let _=!1,w=g(M);w===null?m(o,l):w&&w.isColor&&(m(w,1),_=!0);let C=n.xr.getEnvironmentBlendMode();C==="additive"?i.buffers.color.setClear(0,0,0,1,a):C==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(M,_){let w=g(_);w&&(w.isCubeTexture||w.mapping===ao)?(h===void 0&&(h=new Bt(new Mi(1,1,1),new xt({name:"BackgroundCubeMaterial",uniforms:Hs(wi.backgroundCube.uniforms),vertexShader:wi.backgroundCube.vertexShader,fragmentShader:wi.backgroundCube.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Gs.copy(_.backgroundRotation),Gs.x*=-1,Gs.y*=-1,Gs.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Gs.y*=-1,Gs.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Fy.makeRotationFromEuler(Gs)),h.material.toneMapped=vt.getTransfer(w.colorSpace)!==_t,(u!==w||f!==w.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=w,f=w.version,d=n.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new Bt(new Wt(2,2),new xt({name:"BackgroundMaterial",uniforms:Hs(wi.background.uniforms),vertexShader:wi.background.vertexShader,fragmentShader:wi.background.fragmentShader,side:Ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=vt.getTransfer(w.colorSpace)!==_t,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||f!==w.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=w,f=w.version,d=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function m(M,_){M.getRGB($c,af(n)),i.buffers.color.setClear($c.r,$c.g,$c.b,_,a)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,_=1){o.set(M),l=_,m(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,m(o,l)},render:v,addToRenderList:p,dispose:b}}function By(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function o(S,E,F,B,O){let Y=!1,H=u(B,F,E);r!==H&&(r=H,c(r.object)),Y=d(S,B,F,O),Y&&g(S,B,F,O),O!==null&&e.update(O,n.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,_(S,E,F,B),O!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return n.createVertexArray()}function c(S){return n.bindVertexArray(S)}function h(S){return n.deleteVertexArray(S)}function u(S,E,F){let B=F.wireframe===!0,O=i[S.id];O===void 0&&(O={},i[S.id]=O);let Y=O[E.id];Y===void 0&&(Y={},O[E.id]=Y);let H=Y[B];return H===void 0&&(H=f(l()),Y[B]=H),H}function f(S){let E=[],F=[],B=[];for(let O=0;O<t;O++)E[O]=0,F[O]=0,B[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:F,attributeDivisors:B,object:S,attributes:{},index:null}}function d(S,E,F,B){let O=r.attributes,Y=E.attributes,H=0,te=F.getAttributes();for(let W in te)if(te[W].location>=0){let ge=O[W],V=Y[W];if(V===void 0&&(W==="instanceMatrix"&&S.instanceMatrix&&(V=S.instanceMatrix),W==="instanceColor"&&S.instanceColor&&(V=S.instanceColor)),ge===void 0||ge.attribute!==V||V&&ge.data!==V.data)return!0;H++}return r.attributesNum!==H||r.index!==B}function g(S,E,F,B){let O={},Y=E.attributes,H=0,te=F.getAttributes();for(let W in te)if(te[W].location>=0){let ge=Y[W];ge===void 0&&(W==="instanceMatrix"&&S.instanceMatrix&&(ge=S.instanceMatrix),W==="instanceColor"&&S.instanceColor&&(ge=S.instanceColor));let V={};V.attribute=ge,ge&&ge.data&&(V.data=ge.data),O[W]=V,H++}r.attributes=O,r.attributesNum=H,r.index=B}function v(){let S=r.newAttributes;for(let E=0,F=S.length;E<F;E++)S[E]=0}function p(S){m(S,0)}function m(S,E){let F=r.newAttributes,B=r.enabledAttributes,O=r.attributeDivisors;F[S]=1,B[S]===0&&(n.enableVertexAttribArray(S),B[S]=1),O[S]!==E&&(n.vertexAttribDivisor(S,E),O[S]=E)}function b(){let S=r.newAttributes,E=r.enabledAttributes;for(let F=0,B=E.length;F<B;F++)E[F]!==S[F]&&(n.disableVertexAttribArray(F),E[F]=0)}function M(S,E,F,B,O,Y,H){H===!0?n.vertexAttribIPointer(S,E,F,O,Y):n.vertexAttribPointer(S,E,F,B,O,Y)}function _(S,E,F,B){v();let O=B.attributes,Y=F.getAttributes(),H=E.defaultAttributeValues;for(let te in Y){let W=Y[te];if(W.location>=0){let Te=O[te];if(Te===void 0&&(te==="instanceMatrix"&&S.instanceMatrix&&(Te=S.instanceMatrix),te==="instanceColor"&&S.instanceColor&&(Te=S.instanceColor)),Te!==void 0){let ge=Te.normalized,V=Te.itemSize,se=e.get(Te);if(se===void 0)continue;let xe=se.buffer,J=se.type,Q=se.bytesPerElement,be=J===n.INT||J===n.UNSIGNED_INT||Te.gpuType===pc;if(Te.isInterleavedBufferAttribute){let fe=Te.data,ke=fe.stride,ze=Te.offset;if(fe.isInstancedInterleavedBuffer){for(let Xe=0;Xe<W.locationSize;Xe++)m(W.location+Xe,fe.meshPerAttribute);S.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let Xe=0;Xe<W.locationSize;Xe++)p(W.location+Xe);n.bindBuffer(n.ARRAY_BUFFER,xe);for(let Xe=0;Xe<W.locationSize;Xe++)M(W.location+Xe,V/W.locationSize,J,ge,ke*Q,(ze+V/W.locationSize*Xe)*Q,be)}else{if(Te.isInstancedBufferAttribute){for(let fe=0;fe<W.locationSize;fe++)m(W.location+fe,Te.meshPerAttribute);S.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Te.meshPerAttribute*Te.count)}else for(let fe=0;fe<W.locationSize;fe++)p(W.location+fe);n.bindBuffer(n.ARRAY_BUFFER,xe);for(let fe=0;fe<W.locationSize;fe++)M(W.location+fe,V/W.locationSize,J,ge,V*Q,V/W.locationSize*fe*Q,be)}}else if(H!==void 0){let ge=H[te];if(ge!==void 0)switch(ge.length){case 2:n.vertexAttrib2fv(W.location,ge);break;case 3:n.vertexAttrib3fv(W.location,ge);break;case 4:n.vertexAttrib4fv(W.location,ge);break;default:n.vertexAttrib1fv(W.location,ge)}}}}b()}function w(){A();for(let S in i){let E=i[S];for(let F in E){let B=E[F];for(let O in B)h(B[O].object),delete B[O];delete E[F]}delete i[S]}}function C(S){if(i[S.id]===void 0)return;let E=i[S.id];for(let F in E){let B=E[F];for(let O in B)h(B[O].object),delete B[O];delete E[F]}delete i[S.id]}function T(S){for(let E in i){let F=i[E];if(F[S.id]===void 0)continue;let B=F[S.id];for(let O in B)h(B[O].object),delete B[O];delete F[S.id]}}function A(){y(),a=!0,r!==s&&(r=s,c(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:y,dispose:w,releaseStatesOfGeometry:C,releaseStatesOfProgram:T,initAttributes:v,enableAttribute:p,disableUnusedAttributes:b}}function ky(n,e,t){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),t.update(h,i,1)}function a(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),t.update(h,i,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];t.update(d,i,1)}function l(c,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)a(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*f[v];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Oy(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(T){return!(T!==En&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){let A=T===An&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==ri&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==ai&&!A)}function l(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=g>0,C=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:b,maxVaryings:M,maxFragmentUniforms:_,vertexTextures:w,maxSamples:C}}function zy(n){let e=this,t=null,i=0,s=!1,r=!1,a=new mi,o=new ct,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,v=u.clipIntersection,p=u.clipShadows,m=n.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let b=r?0:i,M=b*4,_=m.clippingState||null;l.value=_,_=h(g,f,M,d);for(let w=0;w!==M;++w)_[w]=t[w];m.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,f,d,g){let v=u!==null?u.length:0,p=null;if(v!==0){if(p=l.value,g!==!0||p===null){let m=d+v*4,b=f.matrixWorldInverse;o.getNormalMatrix(b),(p===null||p.length<m)&&(p=new Float32Array(m));for(let M=0,_=d;M!==v;++M,_+=4)a.copy(u[M]).applyMatrix4(b,o),a.normal.toArray(p,_),p[_+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}function Vy(n){let e=new WeakMap;function t(a,o){return o===uc?a.mapping=Os:o===fc&&(a.mapping=zs),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===uc||o===fc)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new El(l.height);return c.fromEquirectangularTexture(n,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Vr=4,zp=[.125,.215,.35,.446,.526,.582],qs=20,uf=new Bs,Vp=new je,ff=null,df=0,pf=0,mf=!1,Xs=(1+Math.sqrt(5))/2,zr=1/Xs,Hp=[new N(-Xs,zr,0),new N(Xs,zr,0),new N(-zr,0,Xs),new N(zr,0,Xs),new N(0,Xs,-zr),new N(0,Xs,zr),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],Hy=new N,Gr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=Hy}=r;ff=this._renderer.getRenderTarget(),df=this._renderer.getActiveCubeFace(),pf=this._renderer.getActiveMipmapLevel(),mf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ff,df,pf),this._renderer.xr.enabled=mf,e.scissorTest=!1,Kc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Os||e.mapping===zs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ff=this._renderer.getRenderTarget(),df=this._renderer.getActiveCubeFace(),pf=this._renderer.getActiveMipmapLevel(),mf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:xn,minFilter:xn,generateMipmaps:!1,type:An,format:En,colorSpace:Ps,depthBuffer:!1},s=Gp(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Gp(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Gy(r)),this._blurMaterial=Wy(r,e,t)}return s}_compileMaterial(e){let t=new Bt(this._lodPlanes[0],e);this._renderer.compile(t,uf)}_sceneToCubeUV(e,t,i,s,r){let l=new fn(90,1,t,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Vp),u.toneMapping=si,u.autoClear=!1;let g=new Ft({name:"PMREM.Background",side:Mn,depthWrite:!1,depthTest:!1}),v=new Bt(new Mi,g),p=!1,m=e.background;m?m.isColor&&(g.color.copy(m),e.background=null,p=!0):(g.color.copy(Vp),p=!0);for(let b=0;b<6;b++){let M=b%3;M===0?(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[b],r.y,r.z)):M===1?(l.up.set(0,0,c[b]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[b],r.z)):(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[b]));let _=this._cubeSize;Kc(s,M*_,b>2?_:0,_,_),u.setRenderTarget(s),p&&u.render(v,l),u.render(e,l)}v.geometry.dispose(),v.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Os||e.mapping===zs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Wp());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Bt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Kc(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,uf)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Hp[(s-r-1)%Hp.length];this._blur(e,r-1,r,a,o)}t.autoClear=i}_blur(e,t,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Bt(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*qs-1),v=r/g,p=isFinite(r)?1+Math.floor(h*v):qs;p>qs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${qs}`);let m=[],b=0;for(let T=0;T<qs;++T){let A=T/v,y=Math.exp(-A*A/2);m.push(y),T===0?b+=y:T<p&&(b+=2*y)}for(let T=0;T<m.length;T++)m[T]=m[T]/b;f.envMap.value=e.texture,f.samples.value=p,f.weights.value=m,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:M}=this;f.dTheta.value=g,f.mipInt.value=M-i;let _=this._sizeLods[s],w=3*_*(s>M-Vr?s-M+Vr:0),C=4*(this._cubeSize-_);Kc(t,w,C,3*_,2*_),l.setRenderTarget(t),l.render(u,uf)}};function Gy(n){let e=[],t=[],i=[],s=n,r=n-Vr+1+zp.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>n-Vr?l=zp[a-n+Vr-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,v=3,p=2,m=1,b=new Float32Array(v*g*d),M=new Float32Array(p*g*d),_=new Float32Array(m*g*d);for(let C=0;C<d;C++){let T=C%3*2/3-1,A=C>2?0:-1,y=[T,A,0,T+2/3,A,0,T+2/3,A+1,0,T,A,0,T+2/3,A+1,0,T,A+1,0];b.set(y,v*g*C),M.set(f,p*g*C);let S=[C,C,C,C,C,C];_.set(S,m*g*C)}let w=new bt;w.setAttribute("position",new dn(b,v)),w.setAttribute("uv",new dn(M,p)),w.setAttribute("faceIndex",new dn(_,m)),e.push(w),s>Vr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Gp(n,e,t){let i=new nn(n,e,t);return i.texture.mapping=ao,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Kc(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Wy(n,e,t){let i=new Float32Array(qs),s=new N(0,1,0);return new xt({name:"SphericalGaussianBlur",defines:{n:qs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Tf(),fragmentShader:`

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
		`,blending:ii,depthTest:!1,depthWrite:!1})}function Wp(){return new xt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Tf(),fragmentShader:`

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
		`,blending:ii,depthTest:!1,depthWrite:!1})}function Xp(){return new xt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Tf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ii,depthTest:!1,depthWrite:!1})}function Tf(){return`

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
	`}function Xy(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===uc||l===fc,h=l===Os||l===zs;if(c||h){let u=e.get(o),f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new Gr(n)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let d=o.image;return c&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new Gr(n)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function qy(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&po("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Yy(n,e,t,i){let s={},r=new WeakMap;function a(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",a),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let d in f)e.update(f[d],n.ARRAY_BUFFER)}function c(u){let f=[],d=u.index,g=u.attributes.position,v=0;if(d!==null){let b=d.array;v=d.version;for(let M=0,_=b.length;M<_;M+=3){let w=b[M+0],C=b[M+1],T=b[M+2];f.push(w,C,C,T,T,w)}}else if(g!==void 0){let b=g.array;v=g.version;for(let M=0,_=b.length/3-1;M<_;M+=3){let w=M+0,C=M+1,T=M+2;f.push(w,C,C,T,T,w)}}else return;let p=new(rf(f)?Pa:Ra)(f,1);p.version=v;let m=r.get(u);m&&e.remove(m),r.set(u,p)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function $y(n,e,t){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){n.drawElements(i,d,r,f*a),t.update(d,i,1)}function c(f,d,g){g!==0&&(n.drawElementsInstanced(i,d,r,f*a,g),t.update(d,i,g))}function h(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,g);let p=0;for(let m=0;m<g;m++)p+=d[m];t.update(p,i,1)}function u(f,d,g,v){if(g===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<f.length;m++)c(f[m]/a,d[m],v[m]);else{p.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,v,0,g);let m=0;for(let b=0;b<g;b++)m+=d[b]*v[b];t.update(m,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Ky(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Zy(n,e,t){let i=new WeakMap,s=new Lt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(o);if(f===void 0||f.count!==u){let y=function(){T.dispose(),i.delete(o),o.removeEventListener("dispose",y)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],M=0;d===!0&&(M=1),g===!0&&(M=2),v===!0&&(M=3);let _=o.attributes.position.count*M,w=1;_>e.maxTextureSize&&(w=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let C=new Float32Array(_*w*4*u),T=new Ca(C,_,w,u);T.type=ai,T.needsUpdate=!0;let A=M*4;for(let S=0;S<u;S++){let E=p[S],F=m[S],B=b[S],O=_*w*4*S;for(let Y=0;Y<E.count;Y++){let H=Y*A;d===!0&&(s.fromBufferAttribute(E,Y),C[O+H+0]=s.x,C[O+H+1]=s.y,C[O+H+2]=s.z,C[O+H+3]=0),g===!0&&(s.fromBufferAttribute(F,Y),C[O+H+4]=s.x,C[O+H+5]=s.y,C[O+H+6]=s.z,C[O+H+7]=0),v===!0&&(s.fromBufferAttribute(B,Y),C[O+H+8]=s.x,C[O+H+9]=s.y,C[O+H+10]=s.z,C[O+H+11]=B.itemSize===4?s.w:1)}}f={count:u,texture:T,size:new Ee(_,w)},i.set(o,f),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let g=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function Jy(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var hm=new yn,qp=new Na(1,1),um=new Ca,fm=new Tl,dm=new La,Yp=[],$p=[],Kp=new Float32Array(16),Zp=new Float32Array(9),Jp=new Float32Array(4);function Wr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Yp[s];if(r===void 0&&(r=new Float32Array(s),Yp[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Zt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Jt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function jc(n,e){let t=$p[e];t===void 0&&(t=new Int32Array(e),$p[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function jy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Qy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;n.uniform2fv(this.addr,e),Jt(t,e)}}function e_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Zt(t,e))return;n.uniform3fv(this.addr,e),Jt(t,e)}}function t_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;n.uniform4fv(this.addr,e),Jt(t,e)}}function n_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Zt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Jt(t,e)}else{if(Zt(t,i))return;Jp.set(i),n.uniformMatrix2fv(this.addr,!1,Jp),Jt(t,i)}}function i_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Zt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Jt(t,e)}else{if(Zt(t,i))return;Zp.set(i),n.uniformMatrix3fv(this.addr,!1,Zp),Jt(t,i)}}function s_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Zt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Jt(t,e)}else{if(Zt(t,i))return;Kp.set(i),n.uniformMatrix4fv(this.addr,!1,Kp),Jt(t,i)}}function r_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function a_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;n.uniform2iv(this.addr,e),Jt(t,e)}}function o_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;n.uniform3iv(this.addr,e),Jt(t,e)}}function l_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;n.uniform4iv(this.addr,e),Jt(t,e)}}function c_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function h_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;n.uniform2uiv(this.addr,e),Jt(t,e)}}function u_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;n.uniform3uiv(this.addr,e),Jt(t,e)}}function f_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;n.uniform4uiv(this.addr,e),Jt(t,e)}}function d_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(qp.compareFunction=ef,r=qp):r=hm,t.setTexture2D(e||r,s)}function p_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||fm,s)}function m_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||dm,s)}function g_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||um,s)}function v_(n){switch(n){case 5126:return jy;case 35664:return Qy;case 35665:return e_;case 35666:return t_;case 35674:return n_;case 35675:return i_;case 35676:return s_;case 5124:case 35670:return r_;case 35667:case 35671:return a_;case 35668:case 35672:return o_;case 35669:case 35673:return l_;case 5125:return c_;case 36294:return h_;case 36295:return u_;case 36296:return f_;case 35678:case 36198:case 36298:case 36306:case 35682:return d_;case 35679:case 36299:case 36307:return p_;case 35680:case 36300:case 36308:case 36293:return m_;case 36289:case 36303:case 36311:case 36292:return g_}}function x_(n,e){n.uniform1fv(this.addr,e)}function y_(n,e){let t=Wr(e,this.size,2);n.uniform2fv(this.addr,t)}function __(n,e){let t=Wr(e,this.size,3);n.uniform3fv(this.addr,t)}function M_(n,e){let t=Wr(e,this.size,4);n.uniform4fv(this.addr,t)}function b_(n,e){let t=Wr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function S_(n,e){let t=Wr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function w_(n,e){let t=Wr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function T_(n,e){n.uniform1iv(this.addr,e)}function A_(n,e){n.uniform2iv(this.addr,e)}function E_(n,e){n.uniform3iv(this.addr,e)}function C_(n,e){n.uniform4iv(this.addr,e)}function R_(n,e){n.uniform1uiv(this.addr,e)}function P_(n,e){n.uniform2uiv(this.addr,e)}function I_(n,e){n.uniform3uiv(this.addr,e)}function L_(n,e){n.uniform4uiv(this.addr,e)}function D_(n,e,t){let i=this.cache,s=e.length,r=jc(t,s);Zt(i,r)||(n.uniform1iv(this.addr,r),Jt(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||hm,r[a])}function U_(n,e,t){let i=this.cache,s=e.length,r=jc(t,s);Zt(i,r)||(n.uniform1iv(this.addr,r),Jt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||fm,r[a])}function F_(n,e,t){let i=this.cache,s=e.length,r=jc(t,s);Zt(i,r)||(n.uniform1iv(this.addr,r),Jt(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||dm,r[a])}function N_(n,e,t){let i=this.cache,s=e.length,r=jc(t,s);Zt(i,r)||(n.uniform1iv(this.addr,r),Jt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||um,r[a])}function B_(n){switch(n){case 5126:return x_;case 35664:return y_;case 35665:return __;case 35666:return M_;case 35674:return b_;case 35675:return S_;case 35676:return w_;case 5124:case 35670:return T_;case 35667:case 35671:return A_;case 35668:case 35672:return E_;case 35669:case 35673:return C_;case 5125:return R_;case 36294:return P_;case 36295:return I_;case 36296:return L_;case 35678:case 36198:case 36298:case 36306:case 35682:return D_;case 35679:case 36299:case 36307:return U_;case 35680:case 36300:case 36308:case 36293:return F_;case 36289:case 36303:case 36311:case 36292:return N_}}var vf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=v_(t.type)}},xf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=B_(t.type)}},yf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},gf=/(\w+)(\])?(\[|\.)?/g;function jp(n,e){n.seq.push(e),n.map[e.id]=e}function k_(n,e,t){let i=n.name,s=i.length;for(gf.lastIndex=0;;){let r=gf.exec(i),a=gf.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){jp(t,c===void 0?new vf(o,n,e):new xf(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new yf(o),jp(t,u)),t=u}}}var Hr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);k_(r,a,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function Qp(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var O_=37297,z_=0;function V_(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var em=new ct;function H_(n){vt._getMatrix(em,vt.workingColorSpace,n);let e=`mat3( ${em.elements.map(t=>t.toFixed(4))} )`;switch(vt.getTransfer(n)){case Ta:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function tm(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+V_(n.getShaderSource(e),a)}else return s}function G_(n,e){let t=H_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function W_(n,e){let t;switch(e){case sc:t="Linear";break;case rc:t="Reinhard";break;case ac:t="Cineon";break;case oc:t="ACESFilmic";break;case cc:t="AgX";break;case hc:t="Neutral";break;case lc:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Zc=new N;function X_(){vt.getLuminanceCoefficients(Zc);let n=Zc.x.toFixed(4),e=Zc.y.toFixed(4),t=Zc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function q_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(mo).join(`
`)}function Y_(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function $_(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function mo(n){return n!==""}function nm(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function im(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var K_=/^[ \t]*#include +<([\w\d./]+)>/gm;function _f(n){return n.replace(K_,J_)}var Z_=new Map;function J_(n,e){let t=dt[e];if(t===void 0){let i=Z_.get(e);if(i!==void 0)t=dt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return _f(t)}var j_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sm(n){return n.replace(j_,Q_)}function Q_(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function rm(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function e2(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Vu?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===$l?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===bi&&(e="SHADOWMAP_TYPE_VSM"),e}function t2(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Os:case zs:e="ENVMAP_TYPE_CUBE";break;case ao:e="ENVMAP_TYPE_CUBE_UV";break}return e}function n2(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case zs:e="ENVMAP_MODE_REFRACTION";break}return e}function i2(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Wu:e="ENVMAP_BLENDING_MULTIPLY";break;case vp:e="ENVMAP_BLENDING_MIX";break;case xp:e="ENVMAP_BLENDING_ADD";break}return e}function s2(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function r2(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=e2(t),c=t2(t),h=n2(t),u=i2(t),f=s2(t),d=q_(t),g=Y_(r),v=s.createProgram(),p,m,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(mo).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(mo).join(`
`),m.length>0&&(m+=`
`)):(p=[rm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(mo).join(`
`),m=[rm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==si?"#define TONE_MAPPING":"",t.toneMapping!==si?dt.tonemapping_pars_fragment:"",t.toneMapping!==si?W_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",dt.colorspace_pars_fragment,G_("linearToOutputTexel",t.outputColorSpace),X_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(mo).join(`
`)),a=_f(a),a=nm(a,t),a=im(a,t),o=_f(o),o=nm(o,t),o=im(o,t),a=sm(a),o=sm(o),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",t.glslVersion===nf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===nf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=b+p+a,_=b+m+o,w=Qp(s,s.VERTEX_SHADER,M),C=Qp(s,s.FRAGMENT_SHADER,_);s.attachShader(v,w),s.attachShader(v,C),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function T(E){if(n.debug.checkShaderErrors){let F=s.getProgramInfoLog(v).trim(),B=s.getShaderInfoLog(w).trim(),O=s.getShaderInfoLog(C).trim(),Y=!0,H=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(Y=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,w,C);else{let te=tm(s,w,"vertex"),W=tm(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+F+`
`+te+`
`+W)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(B===""||O==="")&&(H=!1);H&&(E.diagnostics={runnable:Y,programLog:F,vertexShader:{log:B,prefix:p},fragmentShader:{log:O,prefix:m}})}s.deleteShader(w),s.deleteShader(C),A=new Hr(s,v),y=$_(s,v)}let A;this.getUniforms=function(){return A===void 0&&T(this),A};let y;this.getAttributes=function(){return y===void 0&&T(this),y};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(v,O_)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=z_++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=w,this.fragmentShader=C,this}var a2=0,Mf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new bf(e),t.set(e,i)),i}},bf=class{constructor(e){this.id=a2++,this.code=e,this.usedTimes=0}};function o2(n,e,t,i,s,r,a){let o=new Cr,l=new Mf,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(y){return c.add(y),y===0?"uv":`uv${y}`}function p(y,S,E,F,B){let O=F.fog,Y=B.geometry,H=y.isMeshStandardMaterial?F.environment:null,te=(y.isMeshStandardMaterial?t:e).get(y.envMap||H),W=te&&te.mapping===ao?te.image.height:null,Te=g[y.type];y.precision!==null&&(d=s.getMaxPrecision(y.precision),d!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",d,"instead."));let ge=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,V=ge!==void 0?ge.length:0,se=0;Y.morphAttributes.position!==void 0&&(se=1),Y.morphAttributes.normal!==void 0&&(se=2),Y.morphAttributes.color!==void 0&&(se=3);let xe,J,Q,be;if(Te){let Ye=wi[Te];xe=Ye.vertexShader,J=Ye.fragmentShader}else xe=y.vertexShader,J=y.fragmentShader,l.update(y),Q=l.getVertexShaderID(y),be=l.getFragmentShaderID(y);let fe=n.getRenderTarget(),ke=n.state.buffers.depth.getReversed(),ze=B.isInstancedMesh===!0,Xe=B.isBatchedMesh===!0,pt=!!y.map,it=!!y.matcap,qe=!!te,P=!!y.aoMap,Ce=!!y.lightMap,we=!!y.bumpMap,Re=!!y.normalMap,Me=!!y.displacementMap,Be=!!y.emissiveMap,Ae=!!y.metalnessMap,I=!!y.roughnessMap,x=y.anisotropy>0,L=y.clearcoat>0,z=y.dispersion>0,re=y.iridescence>0,K=y.sheen>0,De=y.transmission>0,D=x&&!!y.anisotropyMap,j=L&&!!y.clearcoatMap,ee=L&&!!y.clearcoatNormalMap,k=L&&!!y.clearcoatRoughnessMap,le=re&&!!y.iridescenceMap,Se=re&&!!y.iridescenceThicknessMap,ve=K&&!!y.sheenColorMap,ie=K&&!!y.sheenRoughnessMap,Ve=!!y.specularMap,pe=!!y.specularColorMap,Le=!!y.specularIntensityMap,U=De&&!!y.transmissionMap,ce=De&&!!y.thicknessMap,X=!!y.gradientMap,ue=!!y.alphaMap,ye=y.alphaTest>0,me=!!y.alphaHash,Pe=!!y.extensions,Je=si;y.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(Je=n.toneMapping);let st={shaderID:Te,shaderType:y.type,shaderName:y.name,vertexShader:xe,fragmentShader:J,defines:y.defines,customVertexShaderID:Q,customFragmentShaderID:be,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:d,batching:Xe,batchingColor:Xe&&B._colorsTexture!==null,instancing:ze,instancingColor:ze&&B.instanceColor!==null,instancingMorph:ze&&B.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:fe===null?n.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:Ps,alphaToCoverage:!!y.alphaToCoverage,map:pt,matcap:it,envMap:qe,envMapMode:qe&&te.mapping,envMapCubeUVHeight:W,aoMap:P,lightMap:Ce,bumpMap:we,normalMap:Re,displacementMap:f&&Me,emissiveMap:Be,normalMapObjectSpace:Re&&y.normalMapType===bp,normalMapTangentSpace:Re&&y.normalMapType===Qu,metalnessMap:Ae,roughnessMap:I,anisotropy:x,anisotropyMap:D,clearcoat:L,clearcoatMap:j,clearcoatNormalMap:ee,clearcoatRoughnessMap:k,dispersion:z,iridescence:re,iridescenceMap:le,iridescenceThicknessMap:Se,sheen:K,sheenColorMap:ve,sheenRoughnessMap:ie,specularMap:Ve,specularColorMap:pe,specularIntensityMap:Le,transmission:De,transmissionMap:U,thicknessMap:ce,gradientMap:X,opaque:y.transparent===!1&&y.blending===Cs&&y.alphaToCoverage===!1,alphaMap:ue,alphaTest:ye,alphaHash:me,combine:y.combine,mapUv:pt&&v(y.map.channel),aoMapUv:P&&v(y.aoMap.channel),lightMapUv:Ce&&v(y.lightMap.channel),bumpMapUv:we&&v(y.bumpMap.channel),normalMapUv:Re&&v(y.normalMap.channel),displacementMapUv:Me&&v(y.displacementMap.channel),emissiveMapUv:Be&&v(y.emissiveMap.channel),metalnessMapUv:Ae&&v(y.metalnessMap.channel),roughnessMapUv:I&&v(y.roughnessMap.channel),anisotropyMapUv:D&&v(y.anisotropyMap.channel),clearcoatMapUv:j&&v(y.clearcoatMap.channel),clearcoatNormalMapUv:ee&&v(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&v(y.clearcoatRoughnessMap.channel),iridescenceMapUv:le&&v(y.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&v(y.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&v(y.sheenColorMap.channel),sheenRoughnessMapUv:ie&&v(y.sheenRoughnessMap.channel),specularMapUv:Ve&&v(y.specularMap.channel),specularColorMapUv:pe&&v(y.specularColorMap.channel),specularIntensityMapUv:Le&&v(y.specularIntensityMap.channel),transmissionMapUv:U&&v(y.transmissionMap.channel),thicknessMapUv:ce&&v(y.thicknessMap.channel),alphaMapUv:ue&&v(y.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(Re||x),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!Y.attributes.uv&&(pt||ue),fog:!!O,useFog:y.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:ke,skinning:B.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:se,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&E.length>0,shadowMapType:n.shadowMap.type,toneMapping:Je,decodeVideoTexture:pt&&y.map.isVideoTexture===!0&&vt.getTransfer(y.map.colorSpace)===_t,decodeVideoTextureEmissive:Be&&y.emissiveMap.isVideoTexture===!0&&vt.getTransfer(y.emissiveMap.colorSpace)===_t,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===sn,flipSided:y.side===Mn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Pe&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pe&&y.extensions.multiDraw===!0||Xe)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return st.vertexUv1s=c.has(1),st.vertexUv2s=c.has(2),st.vertexUv3s=c.has(3),c.clear(),st}function m(y){let S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(let E in y.defines)S.push(E),S.push(y.defines[E]);return y.isRawShaderMaterial===!1&&(b(S,y),M(S,y),S.push(n.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function b(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapCubeUVHeight),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.morphAttributeCount),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function M(y,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),y.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reverseDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),y.push(o.mask)}function _(y){let S=g[y.type],E;if(S){let F=wi[S];E=Hi.clone(F.uniforms)}else E=y.uniforms;return E}function w(y,S){let E;for(let F=0,B=h.length;F<B;F++){let O=h[F];if(O.cacheKey===S){E=O,++E.usedTimes;break}}return E===void 0&&(E=new r2(n,S,y,r),h.push(E)),E}function C(y){if(--y.usedTimes===0){let S=h.indexOf(y);h[S]=h[h.length-1],h.pop(),y.destroy()}}function T(y){l.remove(y)}function A(){l.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:_,acquireProgram:w,releaseProgram:C,releaseShaderCache:T,programs:h,dispose:A}}function l2(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function c2(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function am(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function om(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(u,f,d,g,v,p){let m=n[e];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:v,group:p},n[e]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=v,m.group=p),e++,m}function o(u,f,d,g,v,p){let m=a(u,f,d,g,v,p);d.transmission>0?i.push(m):d.transparent===!0?s.push(m):t.push(m)}function l(u,f,d,g,v,p){let m=a(u,f,d,g,v,p);d.transmission>0?i.unshift(m):d.transparent===!0?s.unshift(m):t.unshift(m)}function c(u,f){t.length>1&&t.sort(u||c2),i.length>1&&i.sort(f||am),s.length>1&&s.sort(f||am)}function h(){for(let u=e,f=n.length;u<f;u++){let d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function h2(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new om,n.set(i,[a])):s>=r.length?(a=new om,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function u2(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new N,color:new je};break;case"SpotLight":t={position:new N,direction:new N,color:new je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new je,groundColor:new je};break;case"RectAreaLight":t={color:new je,position:new N,halfWidth:new N,halfHeight:new N};break}return n[e.id]=t,t}}}function f2(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var d2=0;function p2(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function m2(n){let e=new u2,t=f2(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new N);let s=new N,r=new St,a=new St;function o(c){let h=0,u=0,f=0;for(let y=0;y<9;y++)i.probe[y].set(0,0,0);let d=0,g=0,v=0,p=0,m=0,b=0,M=0,_=0,w=0,C=0,T=0;c.sort(p2);for(let y=0,S=c.length;y<S;y++){let E=c[y],F=E.color,B=E.intensity,O=E.distance,Y=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)h+=F.r*B,u+=F.g*B,f+=F.b*B;else if(E.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(E.sh.coefficients[H],B);T++}else if(E.isDirectionalLight){let H=e.get(E);if(H.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let te=E.shadow,W=t.get(E);W.shadowIntensity=te.intensity,W.shadowBias=te.bias,W.shadowNormalBias=te.normalBias,W.shadowRadius=te.radius,W.shadowMapSize=te.mapSize,i.directionalShadow[d]=W,i.directionalShadowMap[d]=Y,i.directionalShadowMatrix[d]=E.shadow.matrix,b++}i.directional[d]=H,d++}else if(E.isSpotLight){let H=e.get(E);H.position.setFromMatrixPosition(E.matrixWorld),H.color.copy(F).multiplyScalar(B),H.distance=O,H.coneCos=Math.cos(E.angle),H.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),H.decay=E.decay,i.spot[v]=H;let te=E.shadow;if(E.map&&(i.spotLightMap[w]=E.map,w++,te.updateMatrices(E),E.castShadow&&C++),i.spotLightMatrix[v]=te.matrix,E.castShadow){let W=t.get(E);W.shadowIntensity=te.intensity,W.shadowBias=te.bias,W.shadowNormalBias=te.normalBias,W.shadowRadius=te.radius,W.shadowMapSize=te.mapSize,i.spotShadow[v]=W,i.spotShadowMap[v]=Y,_++}v++}else if(E.isRectAreaLight){let H=e.get(E);H.color.copy(F).multiplyScalar(B),H.halfWidth.set(E.width*.5,0,0),H.halfHeight.set(0,E.height*.5,0),i.rectArea[p]=H,p++}else if(E.isPointLight){let H=e.get(E);if(H.color.copy(E.color).multiplyScalar(E.intensity),H.distance=E.distance,H.decay=E.decay,E.castShadow){let te=E.shadow,W=t.get(E);W.shadowIntensity=te.intensity,W.shadowBias=te.bias,W.shadowNormalBias=te.normalBias,W.shadowRadius=te.radius,W.shadowMapSize=te.mapSize,W.shadowCameraNear=te.camera.near,W.shadowCameraFar=te.camera.far,i.pointShadow[g]=W,i.pointShadowMap[g]=Y,i.pointShadowMatrix[g]=E.shadow.matrix,M++}i.point[g]=H,g++}else if(E.isHemisphereLight){let H=e.get(E);H.skyColor.copy(E.color).multiplyScalar(B),H.groundColor.copy(E.groundColor).multiplyScalar(B),i.hemi[m]=H,m++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=He.LTC_FLOAT_1,i.rectAreaLTC2=He.LTC_FLOAT_2):(i.rectAreaLTC1=He.LTC_HALF_1,i.rectAreaLTC2=He.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let A=i.hash;(A.directionalLength!==d||A.pointLength!==g||A.spotLength!==v||A.rectAreaLength!==p||A.hemiLength!==m||A.numDirectionalShadows!==b||A.numPointShadows!==M||A.numSpotShadows!==_||A.numSpotMaps!==w||A.numLightProbes!==T)&&(i.directional.length=d,i.spot.length=v,i.rectArea.length=p,i.point.length=g,i.hemi.length=m,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=_+w-C,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=T,A.directionalLength=d,A.pointLength=g,A.spotLength=v,A.rectAreaLength=p,A.hemiLength=m,A.numDirectionalShadows=b,A.numPointShadows=M,A.numSpotShadows=_,A.numSpotMaps=w,A.numLightProbes=T,i.version=d2++)}function l(c,h){let u=0,f=0,d=0,g=0,v=0,p=h.matrixWorldInverse;for(let m=0,b=c.length;m<b;m++){let M=c[m];if(M.isDirectionalLight){let _=i.directional[u];_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(p),u++}else if(M.isSpotLight){let _=i.spot[d];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(p),_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(p),d++}else if(M.isRectAreaLight){let _=i.rectArea[g];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(p),a.identity(),r.copy(M.matrixWorld),r.premultiply(p),a.extractRotation(r),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),g++}else if(M.isPointLight){let _=i.point[f];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(p),f++}else if(M.isHemisphereLight){let _=i.hemi[v];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(p),v++}}}return{setup:o,setupView:l,state:i}}function lm(n){let e=new m2(n),t=[],i=[];function s(h){c.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function a(h){i.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function g2(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new lm(n),e.set(s,[o])):r>=a.length?(o=new lm(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var v2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,x2=`uniform sampler2D shadow_pass;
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
}`;function y2(n,e,t){let i=new Ir,s=new Ee,r=new Ee,a=new Lt,o=new Nl({depthPacking:Mp}),l=new Bl,c={},h=t.maxTextureSize,u={[Ni]:Mn,[Mn]:Ni,[sn]:sn},f=new xt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ee},radius:{value:4}},vertexShader:v2,fragmentShader:x2}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new bt;g.setAttribute("position",new dn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Bt(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vu;let m=this.type;this.render=function(C,T,A){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||C.length===0)return;let y=n.getRenderTarget(),S=n.getActiveCubeFace(),E=n.getActiveMipmapLevel(),F=n.state;F.setBlending(ii),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let B=m!==bi&&this.type===bi,O=m===bi&&this.type!==bi;for(let Y=0,H=C.length;Y<H;Y++){let te=C[Y],W=te.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",te,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let Te=W.getFrameExtents();if(s.multiply(Te),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Te.x),s.x=r.x*Te.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Te.y),s.y=r.y*Te.y,W.mapSize.y=r.y)),W.map===null||B===!0||O===!0){let V=this.type!==bi?{minFilter:Tn,magFilter:Tn}:{};W.map!==null&&W.map.dispose(),W.map=new nn(s.x,s.y,V),W.map.texture.name=te.name+".shadowMap",W.camera.updateProjectionMatrix()}n.setRenderTarget(W.map),n.clear();let ge=W.getViewportCount();for(let V=0;V<ge;V++){let se=W.getViewport(V);a.set(r.x*se.x,r.y*se.y,r.x*se.z,r.y*se.w),F.viewport(a),W.updateMatrices(te,V),i=W.getFrustum(),_(T,A,W.camera,te,this.type)}W.isPointLightShadow!==!0&&this.type===bi&&b(W,A),W.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(y,S,E)};function b(C,T){let A=e.update(v);f.defines.VSM_SAMPLES!==C.blurSamples&&(f.defines.VSM_SAMPLES=C.blurSamples,d.defines.VSM_SAMPLES=C.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new nn(s.x,s.y)),f.uniforms.shadow_pass.value=C.map.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,n.setRenderTarget(C.mapPass),n.clear(),n.renderBufferDirect(T,null,A,f,v,null),d.uniforms.shadow_pass.value=C.mapPass.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,n.setRenderTarget(C.map),n.clear(),n.renderBufferDirect(T,null,A,d,v,null)}function M(C,T,A,y){let S=null,E=A.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(E!==void 0)S=E;else if(S=A.isPointLight===!0?l:o,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let F=S.uuid,B=T.uuid,O=c[F];O===void 0&&(O={},c[F]=O);let Y=O[B];Y===void 0&&(Y=S.clone(),O[B]=Y,T.addEventListener("dispose",w)),S=Y}if(S.visible=T.visible,S.wireframe=T.wireframe,y===bi?S.side=T.shadowSide!==null?T.shadowSide:T.side:S.side=T.shadowSide!==null?T.shadowSide:u[T.side],S.alphaMap=T.alphaMap,S.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,S.map=T.map,S.clipShadows=T.clipShadows,S.clippingPlanes=T.clippingPlanes,S.clipIntersection=T.clipIntersection,S.displacementMap=T.displacementMap,S.displacementScale=T.displacementScale,S.displacementBias=T.displacementBias,S.wireframeLinewidth=T.wireframeLinewidth,S.linewidth=T.linewidth,A.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let F=n.properties.get(S);F.light=A}return S}function _(C,T,A,y,S){if(C.visible===!1)return;if(C.layers.test(T.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&S===bi)&&(!C.frustumCulled||i.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,C.matrixWorld);let B=e.update(C),O=C.material;if(Array.isArray(O)){let Y=B.groups;for(let H=0,te=Y.length;H<te;H++){let W=Y[H],Te=O[W.materialIndex];if(Te&&Te.visible){let ge=M(C,Te,y,S);C.onBeforeShadow(n,C,T,A,B,ge,W),n.renderBufferDirect(A,null,B,ge,C,W),C.onAfterShadow(n,C,T,A,B,ge,W)}}}else if(O.visible){let Y=M(C,O,y,S);C.onBeforeShadow(n,C,T,A,B,Y,null),n.renderBufferDirect(A,null,B,Y,C,null),C.onAfterShadow(n,C,T,A,B,Y,null)}}let F=C.children;for(let B=0,O=F.length;B<O;B++)_(F[B],T,A,y,S)}function w(C){C.target.removeEventListener("dispose",w);for(let A in c){let y=c[A],S=C.target.uuid;S in y&&(y[S].dispose(),delete y[S])}}}var _2={[Jl]:jl,[Ql]:nc,[ec]:ic,[Rs]:tc,[jl]:Jl,[nc]:Ql,[ic]:ec,[tc]:Rs};function M2(n,e){function t(){let U=!1,ce=new Lt,X=null,ue=new Lt(0,0,0,0);return{setMask:function(ye){X!==ye&&!U&&(n.colorMask(ye,ye,ye,ye),X=ye)},setLocked:function(ye){U=ye},setClear:function(ye,me,Pe,Je,st){st===!0&&(ye*=Je,me*=Je,Pe*=Je),ce.set(ye,me,Pe,Je),ue.equals(ce)===!1&&(n.clearColor(ye,me,Pe,Je),ue.copy(ce))},reset:function(){U=!1,X=null,ue.set(-1,0,0,0)}}}function i(){let U=!1,ce=!1,X=null,ue=null,ye=null;return{setReversed:function(me){if(ce!==me){let Pe=e.get("EXT_clip_control");me?Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.ZERO_TO_ONE_EXT):Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.NEGATIVE_ONE_TO_ONE_EXT),ce=me;let Je=ye;ye=null,this.setClear(Je)}},getReversed:function(){return ce},setTest:function(me){me?fe(n.DEPTH_TEST):ke(n.DEPTH_TEST)},setMask:function(me){X!==me&&!U&&(n.depthMask(me),X=me)},setFunc:function(me){if(ce&&(me=_2[me]),ue!==me){switch(me){case Jl:n.depthFunc(n.NEVER);break;case jl:n.depthFunc(n.ALWAYS);break;case Ql:n.depthFunc(n.LESS);break;case Rs:n.depthFunc(n.LEQUAL);break;case ec:n.depthFunc(n.EQUAL);break;case tc:n.depthFunc(n.GEQUAL);break;case nc:n.depthFunc(n.GREATER);break;case ic:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ue=me}},setLocked:function(me){U=me},setClear:function(me){ye!==me&&(ce&&(me=1-me),n.clearDepth(me),ye=me)},reset:function(){U=!1,X=null,ue=null,ye=null,ce=!1}}}function s(){let U=!1,ce=null,X=null,ue=null,ye=null,me=null,Pe=null,Je=null,st=null;return{setTest:function(Ye){U||(Ye?fe(n.STENCIL_TEST):ke(n.STENCIL_TEST))},setMask:function(Ye){ce!==Ye&&!U&&(n.stencilMask(Ye),ce=Ye)},setFunc:function(Ye,ht,Mt){(X!==Ye||ue!==ht||ye!==Mt)&&(n.stencilFunc(Ye,ht,Mt),X=Ye,ue=ht,ye=Mt)},setOp:function(Ye,ht,Mt){(me!==Ye||Pe!==ht||Je!==Mt)&&(n.stencilOp(Ye,ht,Mt),me=Ye,Pe=ht,Je=Mt)},setLocked:function(Ye){U=Ye},setClear:function(Ye){st!==Ye&&(n.clearStencil(Ye),st=Ye)},reset:function(){U=!1,ce=null,X=null,ue=null,ye=null,me=null,Pe=null,Je=null,st=null}}}let r=new t,a=new i,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,v=!1,p=null,m=null,b=null,M=null,_=null,w=null,C=null,T=new je(0,0,0),A=0,y=!1,S=null,E=null,F=null,B=null,O=null,Y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,te=0,W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(W)[1]),H=te>=1):W.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),H=te>=2);let Te=null,ge={},V=n.getParameter(n.SCISSOR_BOX),se=n.getParameter(n.VIEWPORT),xe=new Lt().fromArray(V),J=new Lt().fromArray(se);function Q(U,ce,X,ue){let ye=new Uint8Array(4),me=n.createTexture();n.bindTexture(U,me),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Pe=0;Pe<X;Pe++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(ce,0,n.RGBA,1,1,ue,0,n.RGBA,n.UNSIGNED_BYTE,ye):n.texImage2D(ce+Pe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ye);return me}let be={};be[n.TEXTURE_2D]=Q(n.TEXTURE_2D,n.TEXTURE_2D,1),be[n.TEXTURE_CUBE_MAP]=Q(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),be[n.TEXTURE_2D_ARRAY]=Q(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),be[n.TEXTURE_3D]=Q(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),fe(n.DEPTH_TEST),a.setFunc(Rs),we(!1),Re(zu),fe(n.CULL_FACE),P(ii);function fe(U){h[U]!==!0&&(n.enable(U),h[U]=!0)}function ke(U){h[U]!==!1&&(n.disable(U),h[U]=!1)}function ze(U,ce){return u[U]!==ce?(n.bindFramebuffer(U,ce),u[U]=ce,U===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ce),U===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ce),!0):!1}function Xe(U,ce){let X=d,ue=!1;if(U){X=f.get(ce),X===void 0&&(X=[],f.set(ce,X));let ye=U.textures;if(X.length!==ye.length||X[0]!==n.COLOR_ATTACHMENT0){for(let me=0,Pe=ye.length;me<Pe;me++)X[me]=n.COLOR_ATTACHMENT0+me;X.length=ye.length,ue=!0}}else X[0]!==n.BACK&&(X[0]=n.BACK,ue=!0);ue&&n.drawBuffers(X)}function pt(U){return g!==U?(n.useProgram(U),g=U,!0):!1}let it={[ni]:n.FUNC_ADD,[np]:n.FUNC_SUBTRACT,[ip]:n.FUNC_REVERSE_SUBTRACT};it[sp]=n.MIN,it[rp]=n.MAX;let qe={[Zl]:n.ZERO,[Nr]:n.ONE,[ap]:n.SRC_COLOR,[yl]:n.SRC_ALPHA,[fp]:n.SRC_ALPHA_SATURATE,[hp]:n.DST_COLOR,[lp]:n.DST_ALPHA,[op]:n.ONE_MINUS_SRC_COLOR,[_l]:n.ONE_MINUS_SRC_ALPHA,[up]:n.ONE_MINUS_DST_COLOR,[cp]:n.ONE_MINUS_DST_ALPHA,[dp]:n.CONSTANT_COLOR,[pp]:n.ONE_MINUS_CONSTANT_COLOR,[mp]:n.CONSTANT_ALPHA,[gp]:n.ONE_MINUS_CONSTANT_ALPHA};function P(U,ce,X,ue,ye,me,Pe,Je,st,Ye){if(U===ii){v===!0&&(ke(n.BLEND),v=!1);return}if(v===!1&&(fe(n.BLEND),v=!0),U!==Kl){if(U!==p||Ye!==y){if((m!==ni||_!==ni)&&(n.blendEquation(n.FUNC_ADD),m=ni,_=ni),Ye)switch(U){case Cs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Si:n.blendFunc(n.ONE,n.ONE);break;case Hu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Gu:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Cs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Si:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Hu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Gu:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}b=null,M=null,w=null,C=null,T.set(0,0,0),A=0,p=U,y=Ye}return}ye=ye||ce,me=me||X,Pe=Pe||ue,(ce!==m||ye!==_)&&(n.blendEquationSeparate(it[ce],it[ye]),m=ce,_=ye),(X!==b||ue!==M||me!==w||Pe!==C)&&(n.blendFuncSeparate(qe[X],qe[ue],qe[me],qe[Pe]),b=X,M=ue,w=me,C=Pe),(Je.equals(T)===!1||st!==A)&&(n.blendColor(Je.r,Je.g,Je.b,st),T.copy(Je),A=st),p=U,y=!1}function Ce(U,ce){U.side===sn?ke(n.CULL_FACE):fe(n.CULL_FACE);let X=U.side===Mn;ce&&(X=!X),we(X),U.blending===Cs&&U.transparent===!1?P(ii):P(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let ue=U.stencilWrite;o.setTest(ue),ue&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Be(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?fe(n.SAMPLE_ALPHA_TO_COVERAGE):ke(n.SAMPLE_ALPHA_TO_COVERAGE)}function we(U){S!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),S=U)}function Re(U){U!==ep?(fe(n.CULL_FACE),U!==E&&(U===zu?n.cullFace(n.BACK):U===tp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ke(n.CULL_FACE),E=U}function Me(U){U!==F&&(H&&n.lineWidth(U),F=U)}function Be(U,ce,X){U?(fe(n.POLYGON_OFFSET_FILL),(B!==ce||O!==X)&&(n.polygonOffset(ce,X),B=ce,O=X)):ke(n.POLYGON_OFFSET_FILL)}function Ae(U){U?fe(n.SCISSOR_TEST):ke(n.SCISSOR_TEST)}function I(U){U===void 0&&(U=n.TEXTURE0+Y-1),Te!==U&&(n.activeTexture(U),Te=U)}function x(U,ce,X){X===void 0&&(Te===null?X=n.TEXTURE0+Y-1:X=Te);let ue=ge[X];ue===void 0&&(ue={type:void 0,texture:void 0},ge[X]=ue),(ue.type!==U||ue.texture!==ce)&&(Te!==X&&(n.activeTexture(X),Te=X),n.bindTexture(U,ce||be[U]),ue.type=U,ue.texture=ce)}function L(){let U=ge[Te];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function z(){try{n.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function re(){try{n.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function K(){try{n.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function De(){try{n.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function D(){try{n.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function j(){try{n.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ee(){try{n.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function k(){try{n.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function le(){try{n.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Se(){try{n.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ve(U){xe.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),xe.copy(U))}function ie(U){J.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),J.copy(U))}function Ve(U,ce){let X=c.get(ce);X===void 0&&(X=new WeakMap,c.set(ce,X));let ue=X.get(U);ue===void 0&&(ue=n.getUniformBlockIndex(ce,U.name),X.set(U,ue))}function pe(U,ce){let ue=c.get(ce).get(U);l.get(ce)!==ue&&(n.uniformBlockBinding(ce,ue,U.__bindingPointIndex),l.set(ce,ue))}function Le(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},Te=null,ge={},u={},f=new WeakMap,d=[],g=null,v=!1,p=null,m=null,b=null,M=null,_=null,w=null,C=null,T=new je(0,0,0),A=0,y=!1,S=null,E=null,F=null,B=null,O=null,xe.set(0,0,n.canvas.width,n.canvas.height),J.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:fe,disable:ke,bindFramebuffer:ze,drawBuffers:Xe,useProgram:pt,setBlending:P,setMaterial:Ce,setFlipSided:we,setCullFace:Re,setLineWidth:Me,setPolygonOffset:Be,setScissorTest:Ae,activeTexture:I,bindTexture:x,unbindTexture:L,compressedTexImage2D:z,compressedTexImage3D:re,texImage2D:le,texImage3D:Se,updateUBOMapping:Ve,uniformBlockBinding:pe,texStorage2D:ee,texStorage3D:k,texSubImage2D:K,texSubImage3D:De,compressedTexSubImage2D:D,compressedTexSubImage3D:j,scissor:ve,viewport:ie,reset:Le}}function b2(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ee,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,x){return d?new OffscreenCanvas(I,x):Ea("canvas")}function v(I,x,L){let z=1,re=Ae(I);if((re.width>L||re.height>L)&&(z=L/Math.max(re.width,re.height)),z<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let K=Math.floor(z*re.width),De=Math.floor(z*re.height);u===void 0&&(u=g(K,De));let D=x?g(K,De):u;return D.width=K,D.height=De,D.getContext("2d").drawImage(I,0,0,K,De),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+K+"x"+De+")."),D}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),I;return I}function p(I){return I.generateMipmaps}function m(I){n.generateMipmap(I)}function b(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(I,x,L,z,re=!1){if(I!==null){if(n[I]!==void 0)return n[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let K=x;if(x===n.RED&&(L===n.FLOAT&&(K=n.R32F),L===n.HALF_FLOAT&&(K=n.R16F),L===n.UNSIGNED_BYTE&&(K=n.R8)),x===n.RED_INTEGER&&(L===n.UNSIGNED_BYTE&&(K=n.R8UI),L===n.UNSIGNED_SHORT&&(K=n.R16UI),L===n.UNSIGNED_INT&&(K=n.R32UI),L===n.BYTE&&(K=n.R8I),L===n.SHORT&&(K=n.R16I),L===n.INT&&(K=n.R32I)),x===n.RG&&(L===n.FLOAT&&(K=n.RG32F),L===n.HALF_FLOAT&&(K=n.RG16F),L===n.UNSIGNED_BYTE&&(K=n.RG8)),x===n.RG_INTEGER&&(L===n.UNSIGNED_BYTE&&(K=n.RG8UI),L===n.UNSIGNED_SHORT&&(K=n.RG16UI),L===n.UNSIGNED_INT&&(K=n.RG32UI),L===n.BYTE&&(K=n.RG8I),L===n.SHORT&&(K=n.RG16I),L===n.INT&&(K=n.RG32I)),x===n.RGB_INTEGER&&(L===n.UNSIGNED_BYTE&&(K=n.RGB8UI),L===n.UNSIGNED_SHORT&&(K=n.RGB16UI),L===n.UNSIGNED_INT&&(K=n.RGB32UI),L===n.BYTE&&(K=n.RGB8I),L===n.SHORT&&(K=n.RGB16I),L===n.INT&&(K=n.RGB32I)),x===n.RGBA_INTEGER&&(L===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),L===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),L===n.UNSIGNED_INT&&(K=n.RGBA32UI),L===n.BYTE&&(K=n.RGBA8I),L===n.SHORT&&(K=n.RGBA16I),L===n.INT&&(K=n.RGBA32I)),x===n.RGB&&L===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),x===n.RGBA){let De=re?Ta:vt.getTransfer(z);L===n.FLOAT&&(K=n.RGBA32F),L===n.HALF_FLOAT&&(K=n.RGBA16F),L===n.UNSIGNED_BYTE&&(K=De===_t?n.SRGB8_ALPHA8:n.RGBA8),L===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),L===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function _(I,x){let L;return I?x===null||x===us||x===kr?L=n.DEPTH24_STENCIL8:x===ai?L=n.DEPTH32F_STENCIL8:x===Br&&(L=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===us||x===kr?L=n.DEPTH_COMPONENT24:x===ai?L=n.DEPTH_COMPONENT32F:x===Br&&(L=n.DEPTH_COMPONENT16),L}function w(I,x){return p(I)===!0||I.isFramebufferTexture&&I.minFilter!==Tn&&I.minFilter!==xn?Math.log2(Math.max(x.width,x.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?x.mipmaps.length:1}function C(I){let x=I.target;x.removeEventListener("dispose",C),A(x),x.isVideoTexture&&h.delete(x)}function T(I){let x=I.target;x.removeEventListener("dispose",T),S(x)}function A(I){let x=i.get(I);if(x.__webglInit===void 0)return;let L=I.source,z=f.get(L);if(z){let re=z[x.__cacheKey];re.usedTimes--,re.usedTimes===0&&y(I),Object.keys(z).length===0&&f.delete(L)}i.remove(I)}function y(I){let x=i.get(I);n.deleteTexture(x.__webglTexture);let L=I.source,z=f.get(L);delete z[x.__cacheKey],a.memory.textures--}function S(I){let x=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let z=0;z<6;z++){if(Array.isArray(x.__webglFramebuffer[z]))for(let re=0;re<x.__webglFramebuffer[z].length;re++)n.deleteFramebuffer(x.__webglFramebuffer[z][re]);else n.deleteFramebuffer(x.__webglFramebuffer[z]);x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer[z])}else{if(Array.isArray(x.__webglFramebuffer))for(let z=0;z<x.__webglFramebuffer.length;z++)n.deleteFramebuffer(x.__webglFramebuffer[z]);else n.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&n.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let z=0;z<x.__webglColorRenderbuffer.length;z++)x.__webglColorRenderbuffer[z]&&n.deleteRenderbuffer(x.__webglColorRenderbuffer[z]);x.__webglDepthRenderbuffer&&n.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let L=I.textures;for(let z=0,re=L.length;z<re;z++){let K=i.get(L[z]);K.__webglTexture&&(n.deleteTexture(K.__webglTexture),a.memory.textures--),i.remove(L[z])}i.remove(I)}let E=0;function F(){E=0}function B(){let I=E;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),E+=1,I}function O(I){let x=[];return x.push(I.wrapS),x.push(I.wrapT),x.push(I.wrapR||0),x.push(I.magFilter),x.push(I.minFilter),x.push(I.anisotropy),x.push(I.internalFormat),x.push(I.format),x.push(I.type),x.push(I.generateMipmaps),x.push(I.premultiplyAlpha),x.push(I.flipY),x.push(I.unpackAlignment),x.push(I.colorSpace),x.join()}function Y(I,x){let L=i.get(I);if(I.isVideoTexture&&Me(I),I.isRenderTargetTexture===!1&&I.version>0&&L.__version!==I.version){let z=I.image;if(z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(L,I,x);return}}t.bindTexture(n.TEXTURE_2D,L.__webglTexture,n.TEXTURE0+x)}function H(I,x){let L=i.get(I);if(I.version>0&&L.__version!==I.version){J(L,I,x);return}t.bindTexture(n.TEXTURE_2D_ARRAY,L.__webglTexture,n.TEXTURE0+x)}function te(I,x){let L=i.get(I);if(I.version>0&&L.__version!==I.version){J(L,I,x);return}t.bindTexture(n.TEXTURE_3D,L.__webglTexture,n.TEXTURE0+x)}function W(I,x){let L=i.get(I);if(I.version>0&&L.__version!==I.version){Q(L,I,x);return}t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+x)}let Te={[wr]:n.REPEAT,[as]:n.CLAMP_TO_EDGE,[Ml]:n.MIRRORED_REPEAT},ge={[Tn]:n.NEAREST,[yp]:n.NEAREST_MIPMAP_NEAREST,[oo]:n.NEAREST_MIPMAP_LINEAR,[xn]:n.LINEAR,[dc]:n.LINEAR_MIPMAP_NEAREST,[Wn]:n.LINEAR_MIPMAP_LINEAR},V={[Sp]:n.NEVER,[Rp]:n.ALWAYS,[wp]:n.LESS,[ef]:n.LEQUAL,[Tp]:n.EQUAL,[Cp]:n.GEQUAL,[Ap]:n.GREATER,[Ep]:n.NOTEQUAL};function se(I,x){if(x.type===ai&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===xn||x.magFilter===dc||x.magFilter===oo||x.magFilter===Wn||x.minFilter===xn||x.minFilter===dc||x.minFilter===oo||x.minFilter===Wn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,Te[x.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,Te[x.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,Te[x.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,ge[x.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,ge[x.minFilter]),x.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,V[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Tn||x.minFilter!==oo&&x.minFilter!==Wn||x.type===ai&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){let L=e.get("EXT_texture_filter_anisotropic");n.texParameterf(I,L.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function xe(I,x){let L=!1;I.__webglInit===void 0&&(I.__webglInit=!0,x.addEventListener("dispose",C));let z=x.source,re=f.get(z);re===void 0&&(re={},f.set(z,re));let K=O(x);if(K!==I.__cacheKey){re[K]===void 0&&(re[K]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,L=!0),re[K].usedTimes++;let De=re[I.__cacheKey];De!==void 0&&(re[I.__cacheKey].usedTimes--,De.usedTimes===0&&y(x)),I.__cacheKey=K,I.__webglTexture=re[K].texture}return L}function J(I,x,L){let z=n.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(z=n.TEXTURE_2D_ARRAY),x.isData3DTexture&&(z=n.TEXTURE_3D);let re=xe(I,x),K=x.source;t.bindTexture(z,I.__webglTexture,n.TEXTURE0+L);let De=i.get(K);if(K.version!==De.__version||re===!0){t.activeTexture(n.TEXTURE0+L);let D=vt.getPrimaries(vt.workingColorSpace),j=x.colorSpace===oi?null:vt.getPrimaries(x.colorSpace),ee=x.colorSpace===oi||D===j?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let k=v(x.image,!1,s.maxTextureSize);k=Be(x,k);let le=r.convert(x.format,x.colorSpace),Se=r.convert(x.type),ve=M(x.internalFormat,le,Se,x.colorSpace,x.isVideoTexture);se(z,x);let ie,Ve=x.mipmaps,pe=x.isVideoTexture!==!0,Le=De.__version===void 0||re===!0,U=K.dataReady,ce=w(x,k);if(x.isDepthTexture)ve=_(x.format===Or,x.type),Le&&(pe?t.texStorage2D(n.TEXTURE_2D,1,ve,k.width,k.height):t.texImage2D(n.TEXTURE_2D,0,ve,k.width,k.height,0,le,Se,null));else if(x.isDataTexture)if(Ve.length>0){pe&&Le&&t.texStorage2D(n.TEXTURE_2D,ce,ve,Ve[0].width,Ve[0].height);for(let X=0,ue=Ve.length;X<ue;X++)ie=Ve[X],pe?U&&t.texSubImage2D(n.TEXTURE_2D,X,0,0,ie.width,ie.height,le,Se,ie.data):t.texImage2D(n.TEXTURE_2D,X,ve,ie.width,ie.height,0,le,Se,ie.data);x.generateMipmaps=!1}else pe?(Le&&t.texStorage2D(n.TEXTURE_2D,ce,ve,k.width,k.height),U&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,k.width,k.height,le,Se,k.data)):t.texImage2D(n.TEXTURE_2D,0,ve,k.width,k.height,0,le,Se,k.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){pe&&Le&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ce,ve,Ve[0].width,Ve[0].height,k.depth);for(let X=0,ue=Ve.length;X<ue;X++)if(ie=Ve[X],x.format!==En)if(le!==null)if(pe){if(U)if(x.layerUpdates.size>0){let ye=hf(ie.width,ie.height,x.format,x.type);for(let me of x.layerUpdates){let Pe=ie.data.subarray(me*ye/ie.data.BYTES_PER_ELEMENT,(me+1)*ye/ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,me,ie.width,ie.height,1,le,Pe)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,0,ie.width,ie.height,k.depth,le,ie.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,X,ve,ie.width,ie.height,k.depth,0,ie.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pe?U&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,0,ie.width,ie.height,k.depth,le,Se,ie.data):t.texImage3D(n.TEXTURE_2D_ARRAY,X,ve,ie.width,ie.height,k.depth,0,le,Se,ie.data)}else{pe&&Le&&t.texStorage2D(n.TEXTURE_2D,ce,ve,Ve[0].width,Ve[0].height);for(let X=0,ue=Ve.length;X<ue;X++)ie=Ve[X],x.format!==En?le!==null?pe?U&&t.compressedTexSubImage2D(n.TEXTURE_2D,X,0,0,ie.width,ie.height,le,ie.data):t.compressedTexImage2D(n.TEXTURE_2D,X,ve,ie.width,ie.height,0,ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pe?U&&t.texSubImage2D(n.TEXTURE_2D,X,0,0,ie.width,ie.height,le,Se,ie.data):t.texImage2D(n.TEXTURE_2D,X,ve,ie.width,ie.height,0,le,Se,ie.data)}else if(x.isDataArrayTexture)if(pe){if(Le&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ce,ve,k.width,k.height,k.depth),U)if(x.layerUpdates.size>0){let X=hf(k.width,k.height,x.format,x.type);for(let ue of x.layerUpdates){let ye=k.data.subarray(ue*X/k.data.BYTES_PER_ELEMENT,(ue+1)*X/k.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ue,k.width,k.height,1,le,Se,ye)}x.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,k.width,k.height,k.depth,le,Se,k.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ve,k.width,k.height,k.depth,0,le,Se,k.data);else if(x.isData3DTexture)pe?(Le&&t.texStorage3D(n.TEXTURE_3D,ce,ve,k.width,k.height,k.depth),U&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,k.width,k.height,k.depth,le,Se,k.data)):t.texImage3D(n.TEXTURE_3D,0,ve,k.width,k.height,k.depth,0,le,Se,k.data);else if(x.isFramebufferTexture){if(Le)if(pe)t.texStorage2D(n.TEXTURE_2D,ce,ve,k.width,k.height);else{let X=k.width,ue=k.height;for(let ye=0;ye<ce;ye++)t.texImage2D(n.TEXTURE_2D,ye,ve,X,ue,0,le,Se,null),X>>=1,ue>>=1}}else if(Ve.length>0){if(pe&&Le){let X=Ae(Ve[0]);t.texStorage2D(n.TEXTURE_2D,ce,ve,X.width,X.height)}for(let X=0,ue=Ve.length;X<ue;X++)ie=Ve[X],pe?U&&t.texSubImage2D(n.TEXTURE_2D,X,0,0,le,Se,ie):t.texImage2D(n.TEXTURE_2D,X,ve,le,Se,ie);x.generateMipmaps=!1}else if(pe){if(Le){let X=Ae(k);t.texStorage2D(n.TEXTURE_2D,ce,ve,X.width,X.height)}U&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,le,Se,k)}else t.texImage2D(n.TEXTURE_2D,0,ve,le,Se,k);p(x)&&m(z),De.__version=K.version,x.onUpdate&&x.onUpdate(x)}I.__version=x.version}function Q(I,x,L){if(x.image.length!==6)return;let z=xe(I,x),re=x.source;t.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+L);let K=i.get(re);if(re.version!==K.__version||z===!0){t.activeTexture(n.TEXTURE0+L);let De=vt.getPrimaries(vt.workingColorSpace),D=x.colorSpace===oi?null:vt.getPrimaries(x.colorSpace),j=x.colorSpace===oi||De===D?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let ee=x.isCompressedTexture||x.image[0].isCompressedTexture,k=x.image[0]&&x.image[0].isDataTexture,le=[];for(let ue=0;ue<6;ue++)!ee&&!k?le[ue]=v(x.image[ue],!0,s.maxCubemapSize):le[ue]=k?x.image[ue].image:x.image[ue],le[ue]=Be(x,le[ue]);let Se=le[0],ve=r.convert(x.format,x.colorSpace),ie=r.convert(x.type),Ve=M(x.internalFormat,ve,ie,x.colorSpace),pe=x.isVideoTexture!==!0,Le=K.__version===void 0||z===!0,U=re.dataReady,ce=w(x,Se);se(n.TEXTURE_CUBE_MAP,x);let X;if(ee){pe&&Le&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ce,Ve,Se.width,Se.height);for(let ue=0;ue<6;ue++){X=le[ue].mipmaps;for(let ye=0;ye<X.length;ye++){let me=X[ye];x.format!==En?ve!==null?pe?U&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ye,0,0,me.width,me.height,ve,me.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ye,Ve,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):pe?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ye,0,0,me.width,me.height,ve,ie,me.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ye,Ve,me.width,me.height,0,ve,ie,me.data)}}}else{if(X=x.mipmaps,pe&&Le){X.length>0&&ce++;let ue=Ae(le[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ce,Ve,ue.width,ue.height)}for(let ue=0;ue<6;ue++)if(k){pe?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,le[ue].width,le[ue].height,ve,ie,le[ue].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,Ve,le[ue].width,le[ue].height,0,ve,ie,le[ue].data);for(let ye=0;ye<X.length;ye++){let Pe=X[ye].image[ue].image;pe?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ye+1,0,0,Pe.width,Pe.height,ve,ie,Pe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ye+1,Ve,Pe.width,Pe.height,0,ve,ie,Pe.data)}}else{pe?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,ve,ie,le[ue]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,Ve,ve,ie,le[ue]);for(let ye=0;ye<X.length;ye++){let me=X[ye];pe?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ye+1,0,0,ve,ie,me.image[ue]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ye+1,Ve,ve,ie,me.image[ue])}}}p(x)&&m(n.TEXTURE_CUBE_MAP),K.__version=re.version,x.onUpdate&&x.onUpdate(x)}I.__version=x.version}function be(I,x,L,z,re,K){let De=r.convert(L.format,L.colorSpace),D=r.convert(L.type),j=M(L.internalFormat,De,D,L.colorSpace),ee=i.get(x),k=i.get(L);if(k.__renderTarget=x,!ee.__hasExternalTextures){let le=Math.max(1,x.width>>K),Se=Math.max(1,x.height>>K);re===n.TEXTURE_3D||re===n.TEXTURE_2D_ARRAY?t.texImage3D(re,K,j,le,Se,x.depth,0,De,D,null):t.texImage2D(re,K,j,le,Se,0,De,D,null)}t.bindFramebuffer(n.FRAMEBUFFER,I),Re(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,z,re,k.__webglTexture,0,we(x)):(re===n.TEXTURE_2D||re>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,z,re,k.__webglTexture,K),t.bindFramebuffer(n.FRAMEBUFFER,null)}function fe(I,x,L){if(n.bindRenderbuffer(n.RENDERBUFFER,I),x.depthBuffer){let z=x.depthTexture,re=z&&z.isDepthTexture?z.type:null,K=_(x.stencilBuffer,re),De=x.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,D=we(x);Re(x)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,D,K,x.width,x.height):L?n.renderbufferStorageMultisample(n.RENDERBUFFER,D,K,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,K,x.width,x.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,De,n.RENDERBUFFER,I)}else{let z=x.textures;for(let re=0;re<z.length;re++){let K=z[re],De=r.convert(K.format,K.colorSpace),D=r.convert(K.type),j=M(K.internalFormat,De,D,K.colorSpace),ee=we(x);L&&Re(x)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ee,j,x.width,x.height):Re(x)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ee,j,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,j,x.width,x.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ke(I,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,I),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let z=i.get(x.depthTexture);z.__renderTarget=x,(!z.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),Y(x.depthTexture,0);let re=z.__webglTexture,K=we(x);if(x.depthTexture.format===Tr)Re(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,re,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,re,0);else if(x.depthTexture.format===Or)Re(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,re,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,re,0);else throw new Error("Unknown depthTexture format")}function ze(I){let x=i.get(I),L=I.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==I.depthTexture){let z=I.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),z){let re=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,z.removeEventListener("dispose",re)};z.addEventListener("dispose",re),x.__depthDisposeCallback=re}x.__boundDepthTexture=z}if(I.depthTexture&&!x.__autoAllocateDepthBuffer){if(L)throw new Error("target.depthTexture not supported in Cube render targets");let z=I.texture.mipmaps;z&&z.length>0?ke(x.__webglFramebuffer[0],I):ke(x.__webglFramebuffer,I)}else if(L){x.__webglDepthbuffer=[];for(let z=0;z<6;z++)if(t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[z]),x.__webglDepthbuffer[z]===void 0)x.__webglDepthbuffer[z]=n.createRenderbuffer(),fe(x.__webglDepthbuffer[z],I,!1);else{let re=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=x.__webglDepthbuffer[z];n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,K)}}else{let z=I.texture.mipmaps;if(z&&z.length>0?t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=n.createRenderbuffer(),fe(x.__webglDepthbuffer,I,!1);else{let re=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=x.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,K)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Xe(I,x,L){let z=i.get(I);x!==void 0&&be(z.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),L!==void 0&&ze(I)}function pt(I){let x=I.texture,L=i.get(I),z=i.get(x);I.addEventListener("dispose",T);let re=I.textures,K=I.isWebGLCubeRenderTarget===!0,De=re.length>1;if(De||(z.__webglTexture===void 0&&(z.__webglTexture=n.createTexture()),z.__version=x.version,a.memory.textures++),K){L.__webglFramebuffer=[];for(let D=0;D<6;D++)if(x.mipmaps&&x.mipmaps.length>0){L.__webglFramebuffer[D]=[];for(let j=0;j<x.mipmaps.length;j++)L.__webglFramebuffer[D][j]=n.createFramebuffer()}else L.__webglFramebuffer[D]=n.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){L.__webglFramebuffer=[];for(let D=0;D<x.mipmaps.length;D++)L.__webglFramebuffer[D]=n.createFramebuffer()}else L.__webglFramebuffer=n.createFramebuffer();if(De)for(let D=0,j=re.length;D<j;D++){let ee=i.get(re[D]);ee.__webglTexture===void 0&&(ee.__webglTexture=n.createTexture(),a.memory.textures++)}if(I.samples>0&&Re(I)===!1){L.__webglMultisampledFramebuffer=n.createFramebuffer(),L.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,L.__webglMultisampledFramebuffer);for(let D=0;D<re.length;D++){let j=re[D];L.__webglColorRenderbuffer[D]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,L.__webglColorRenderbuffer[D]);let ee=r.convert(j.format,j.colorSpace),k=r.convert(j.type),le=M(j.internalFormat,ee,k,j.colorSpace,I.isXRRenderTarget===!0),Se=we(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,Se,le,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+D,n.RENDERBUFFER,L.__webglColorRenderbuffer[D])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(L.__webglDepthRenderbuffer=n.createRenderbuffer(),fe(L.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(K){t.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture),se(n.TEXTURE_CUBE_MAP,x);for(let D=0;D<6;D++)if(x.mipmaps&&x.mipmaps.length>0)for(let j=0;j<x.mipmaps.length;j++)be(L.__webglFramebuffer[D][j],I,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+D,j);else be(L.__webglFramebuffer[D],I,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+D,0);p(x)&&m(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(De){for(let D=0,j=re.length;D<j;D++){let ee=re[D],k=i.get(ee);t.bindTexture(n.TEXTURE_2D,k.__webglTexture),se(n.TEXTURE_2D,ee),be(L.__webglFramebuffer,I,ee,n.COLOR_ATTACHMENT0+D,n.TEXTURE_2D,0),p(ee)&&m(n.TEXTURE_2D)}t.unbindTexture()}else{let D=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(D=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(D,z.__webglTexture),se(D,x),x.mipmaps&&x.mipmaps.length>0)for(let j=0;j<x.mipmaps.length;j++)be(L.__webglFramebuffer[j],I,x,n.COLOR_ATTACHMENT0,D,j);else be(L.__webglFramebuffer,I,x,n.COLOR_ATTACHMENT0,D,0);p(x)&&m(D),t.unbindTexture()}I.depthBuffer&&ze(I)}function it(I){let x=I.textures;for(let L=0,z=x.length;L<z;L++){let re=x[L];if(p(re)){let K=b(I),De=i.get(re).__webglTexture;t.bindTexture(K,De),m(K),t.unbindTexture()}}}let qe=[],P=[];function Ce(I){if(I.samples>0){if(Re(I)===!1){let x=I.textures,L=I.width,z=I.height,re=n.COLOR_BUFFER_BIT,K=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,De=i.get(I),D=x.length>1;if(D)for(let ee=0;ee<x.length;ee++)t.bindFramebuffer(n.FRAMEBUFFER,De.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ee,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,De.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ee,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,De.__webglMultisampledFramebuffer);let j=I.texture.mipmaps;j&&j.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,De.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let ee=0;ee<x.length;ee++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(re|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(re|=n.STENCIL_BUFFER_BIT)),D){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,De.__webglColorRenderbuffer[ee]);let k=i.get(x[ee]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,k,0)}n.blitFramebuffer(0,0,L,z,0,0,L,z,re,n.NEAREST),l===!0&&(qe.length=0,P.length=0,qe.push(n.COLOR_ATTACHMENT0+ee),I.depthBuffer&&I.resolveDepthBuffer===!1&&(qe.push(K),P.push(K),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,P)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,qe))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),D)for(let ee=0;ee<x.length;ee++){t.bindFramebuffer(n.FRAMEBUFFER,De.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ee,n.RENDERBUFFER,De.__webglColorRenderbuffer[ee]);let k=i.get(x[ee]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,De.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ee,n.TEXTURE_2D,k,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,De.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let x=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[x])}}}function we(I){return Math.min(s.maxSamples,I.samples)}function Re(I){let x=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Me(I){let x=a.render.frame;h.get(I)!==x&&(h.set(I,x),I.update())}function Be(I,x){let L=I.colorSpace,z=I.format,re=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||L!==Ps&&L!==oi&&(vt.getTransfer(L)===_t?(z!==En||re!==ri)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",L)),x}function Ae(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=F,this.setTexture2D=Y,this.setTexture2DArray=H,this.setTexture3D=te,this.setTextureCube=W,this.rebindTextures=Xe,this.setupRenderTarget=pt,this.updateRenderTargetMipmap=it,this.updateMultisampleRenderTarget=Ce,this.setupDepthRenderbuffer=ze,this.setupFrameBufferTexture=be,this.useMultisampledRTT=Re}function S2(n,e){function t(i,s=oi){let r,a=vt.getTransfer(s);if(i===ri)return n.UNSIGNED_BYTE;if(i===mc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===gc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===$u)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===qu)return n.BYTE;if(i===Yu)return n.SHORT;if(i===Br)return n.UNSIGNED_SHORT;if(i===pc)return n.INT;if(i===us)return n.UNSIGNED_INT;if(i===ai)return n.FLOAT;if(i===An)return n.HALF_FLOAT;if(i===Ku)return n.ALPHA;if(i===Zu)return n.RGB;if(i===En)return n.RGBA;if(i===Tr)return n.DEPTH_COMPONENT;if(i===Or)return n.DEPTH_STENCIL;if(i===vc)return n.RED;if(i===xc)return n.RED_INTEGER;if(i===Ju)return n.RG;if(i===yc)return n.RG_INTEGER;if(i===_c)return n.RGBA_INTEGER;if(i===lo||i===co||i===ho||i===uo)if(a===_t)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===lo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===lo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===co)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ho)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===uo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Mc||i===bc||i===Sc||i===wc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Mc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===bc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Sc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===wc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Tc||i===Ac||i===Ec)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Tc||i===Ac)return a===_t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ec)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Cc||i===Rc||i===Pc||i===Ic||i===Lc||i===Dc||i===Uc||i===Fc||i===Nc||i===Bc||i===kc||i===Oc||i===zc||i===Vc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Cc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Rc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Pc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ic)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Lc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Dc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Uc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Fc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Nc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Bc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===kc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Oc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===zc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Vc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===fo||i===Hc||i===Gc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===fo)return a===_t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Hc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Gc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ju||i===Wc||i===Xc||i===qc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===fo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Wc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Xc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===qc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===kr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var w2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,T2=`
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

}`,Sf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new yn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new xt({vertexShader:w2,fragmentShader:T2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Bt(new Wt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wf=class extends Bi{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,v=new Sf,p=t.getContextAttributes(),m=null,b=null,M=[],_=[],w=new Ee,C=null,T=new fn;T.viewport=new Lt;let A=new fn;A.viewport=new Lt;let y=[T,A],S=new Yl,E=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let Q=M[J];return Q===void 0&&(Q=new Rr,M[J]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(J){let Q=M[J];return Q===void 0&&(Q=new Rr,M[J]=Q),Q.getGripSpace()},this.getHand=function(J){let Q=M[J];return Q===void 0&&(Q=new Rr,M[J]=Q),Q.getHandSpace()};function B(J){let Q=_.indexOf(J.inputSource);if(Q===-1)return;let be=M[Q];be!==void 0&&(be.update(J.inputSource,J.frame,c||a),be.dispatchEvent({type:J.type,data:J.inputSource}))}function O(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",Y);for(let J=0;J<M.length;J++){let Q=_[J];Q!==null&&(_[J]=null,M[J].disconnect(Q))}E=null,F=null,v.reset(),e.setRenderTarget(m),d=null,f=null,u=null,s=null,b=null,xe.stop(),i.isPresenting=!1,e.setPixelRatio(C),e.setSize(w.width,w.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(m=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",O),s.addEventListener("inputsourceschange",Y),p.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(w),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let be=null,fe=null,ke=null;p.depth&&(ke=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,be=p.stencil?Or:Tr,fe=p.stencil?kr:us);let ze={colorFormat:t.RGBA8,depthFormat:ke,scaleFactor:r};u=new XRWebGLBinding(s,t),f=u.createProjectionLayer(ze),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),b=new nn(f.textureWidth,f.textureHeight,{format:En,type:ri,depthTexture:new Na(f.textureWidth,f.textureHeight,fe,void 0,void 0,void 0,void 0,void 0,void 0,be),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let be={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,be),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new nn(d.framebufferWidth,d.framebufferHeight,{format:En,type:ri,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),xe.setContext(s),xe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function Y(J){for(let Q=0;Q<J.removed.length;Q++){let be=J.removed[Q],fe=_.indexOf(be);fe>=0&&(_[fe]=null,M[fe].disconnect(be))}for(let Q=0;Q<J.added.length;Q++){let be=J.added[Q],fe=_.indexOf(be);if(fe===-1){for(let ze=0;ze<M.length;ze++)if(ze>=_.length){_.push(be),fe=ze;break}else if(_[ze]===null){_[ze]=be,fe=ze;break}if(fe===-1)break}let ke=M[fe];ke&&ke.connect(be)}}let H=new N,te=new N;function W(J,Q,be){H.setFromMatrixPosition(Q.matrixWorld),te.setFromMatrixPosition(be.matrixWorld);let fe=H.distanceTo(te),ke=Q.projectionMatrix.elements,ze=be.projectionMatrix.elements,Xe=ke[14]/(ke[10]-1),pt=ke[14]/(ke[10]+1),it=(ke[9]+1)/ke[5],qe=(ke[9]-1)/ke[5],P=(ke[8]-1)/ke[0],Ce=(ze[8]+1)/ze[0],we=Xe*P,Re=Xe*Ce,Me=fe/(-P+Ce),Be=Me*-P;if(Q.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Be),J.translateZ(Me),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),ke[10]===-1)J.projectionMatrix.copy(Q.projectionMatrix),J.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{let Ae=Xe+Me,I=pt+Me,x=we-Be,L=Re+(fe-Be),z=it*pt/I*Ae,re=qe*pt/I*Ae;J.projectionMatrix.makePerspective(x,L,z,re,Ae,I),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function Te(J,Q){Q===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(Q.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let Q=J.near,be=J.far;v.texture!==null&&(v.depthNear>0&&(Q=v.depthNear),v.depthFar>0&&(be=v.depthFar)),S.near=A.near=T.near=Q,S.far=A.far=T.far=be,(E!==S.near||F!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),E=S.near,F=S.far),T.layers.mask=J.layers.mask|2,A.layers.mask=J.layers.mask|4,S.layers.mask=T.layers.mask|A.layers.mask;let fe=J.parent,ke=S.cameras;Te(S,fe);for(let ze=0;ze<ke.length;ze++)Te(ke[ze],fe);ke.length===2?W(S,T,A):S.projectionMatrix.copy(T.projectionMatrix),ge(J,S,fe)};function ge(J,Q,be){be===null?J.matrix.copy(Q.matrixWorld):(J.matrix.copy(be.matrixWorld),J.matrix.invert(),J.matrix.multiply(Q.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(Q.projectionMatrix),J.projectionMatrixInverse.copy(Q.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Ar*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(J){l=J,f!==null&&(f.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(S)};let V=null;function se(J,Q){if(h=Q.getViewerPose(c||a),g=Q,h!==null){let be=h.views;d!==null&&(e.setRenderTargetFramebuffer(b,d.framebuffer),e.setRenderTarget(b));let fe=!1;be.length!==S.cameras.length&&(S.cameras.length=0,fe=!0);for(let Xe=0;Xe<be.length;Xe++){let pt=be[Xe],it=null;if(d!==null)it=d.getViewport(pt);else{let P=u.getViewSubImage(f,pt);it=P.viewport,Xe===0&&(e.setRenderTargetTextures(b,P.colorTexture,P.depthStencilTexture),e.setRenderTarget(b))}let qe=y[Xe];qe===void 0&&(qe=new fn,qe.layers.enable(Xe),qe.viewport=new Lt,y[Xe]=qe),qe.matrix.fromArray(pt.transform.matrix),qe.matrix.decompose(qe.position,qe.quaternion,qe.scale),qe.projectionMatrix.fromArray(pt.projectionMatrix),qe.projectionMatrixInverse.copy(qe.projectionMatrix).invert(),qe.viewport.set(it.x,it.y,it.width,it.height),Xe===0&&(S.matrix.copy(qe.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),fe===!0&&S.cameras.push(qe)}let ke=s.enabledFeatures;if(ke&&ke.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&u){let Xe=u.getDepthInformation(be[0]);Xe&&Xe.isValid&&Xe.texture&&v.init(e,Xe,s.renderState)}}for(let be=0;be<M.length;be++){let fe=_[be],ke=M[be];fe!==null&&ke!==void 0&&ke.update(fe,Q,c||a)}V&&V(J,Q),Q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Q}),g=null}let xe=new cm;xe.setAnimationLoop(se),this.setAnimationLoop=function(J){V=J},this.dispose=function(){}}},Ws=new Ln,A2=new St;function E2(n,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,af(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,b,M,_){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,_)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),v(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,b,M):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Mn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Mn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let b=e.get(m),M=b.envMap,_=b.envMapRotation;M&&(p.envMap.value=M,Ws.copy(_),Ws.x*=-1,Ws.y*=-1,Ws.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ws.y*=-1,Ws.z*=-1),p.envMapRotation.value.setFromMatrix4(A2.makeRotationFromEuler(Ws)),p.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,b,M){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*b,p.scale.value=M*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,b){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Mn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=b.texture,p.transmissionSamplerSize.value.set(b.width,b.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){let b=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(b.matrixWorld),p.nearDistance.value=b.shadow.camera.near,p.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function C2(n,e,t,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,M){let _=M.program;i.uniformBlockBinding(b,_)}function c(b,M){let _=s[b.id];_===void 0&&(g(b),_=h(b),s[b.id]=_,b.addEventListener("dispose",p));let w=M.program;i.updateUBOMapping(b,w);let C=e.render.frame;r[b.id]!==C&&(f(b),r[b.id]=C)}function h(b){let M=u();b.__bindingPointIndex=M;let _=n.createBuffer(),w=b.__size,C=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,w,C),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,_),_}function u(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){let M=s[b.id],_=b.uniforms,w=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let C=0,T=_.length;C<T;C++){let A=Array.isArray(_[C])?_[C]:[_[C]];for(let y=0,S=A.length;y<S;y++){let E=A[y];if(d(E,C,y,w)===!0){let F=E.__offset,B=Array.isArray(E.value)?E.value:[E.value],O=0;for(let Y=0;Y<B.length;Y++){let H=B[Y],te=v(H);typeof H=="number"||typeof H=="boolean"?(E.__data[0]=H,n.bufferSubData(n.UNIFORM_BUFFER,F+O,E.__data)):H.isMatrix3?(E.__data[0]=H.elements[0],E.__data[1]=H.elements[1],E.__data[2]=H.elements[2],E.__data[3]=0,E.__data[4]=H.elements[3],E.__data[5]=H.elements[4],E.__data[6]=H.elements[5],E.__data[7]=0,E.__data[8]=H.elements[6],E.__data[9]=H.elements[7],E.__data[10]=H.elements[8],E.__data[11]=0):(H.toArray(E.__data,O),O+=te.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,F,E.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(b,M,_,w){let C=b.value,T=M+"_"+_;if(w[T]===void 0)return typeof C=="number"||typeof C=="boolean"?w[T]=C:w[T]=C.clone(),!0;{let A=w[T];if(typeof C=="number"||typeof C=="boolean"){if(A!==C)return w[T]=C,!0}else if(A.equals(C)===!1)return A.copy(C),!0}return!1}function g(b){let M=b.uniforms,_=0,w=16;for(let T=0,A=M.length;T<A;T++){let y=Array.isArray(M[T])?M[T]:[M[T]];for(let S=0,E=y.length;S<E;S++){let F=y[S],B=Array.isArray(F.value)?F.value:[F.value];for(let O=0,Y=B.length;O<Y;O++){let H=B[O],te=v(H),W=_%w,Te=W%te.boundary,ge=W+Te;_+=Te,ge!==0&&w-ge<te.storage&&(_+=w-ge),F.__data=new Float32Array(te.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=_,_+=te.storage}}}let C=_%w;return C>0&&(_+=w-C),b.__size=_,b.__cache={},this}function v(b){let M={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(M.boundary=4,M.storage=4):b.isVector2?(M.boundary=8,M.storage=8):b.isVector3||b.isColor?(M.boundary=16,M.storage=12):b.isVector4?(M.boundary=16,M.storage=16):b.isMatrix3?(M.boundary=48,M.storage=48):b.isMatrix4?(M.boundary=64,M.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),M}function p(b){let M=b.target;M.removeEventListener("dispose",p);let _=a.indexOf(M.__bindingPointIndex);a.splice(_,1),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function m(){for(let b in s)n.deleteBuffer(s[b]);a=[],s={},r={}}return{bind:l,update:c,dispose:m}}var Jc=class{constructor(e={}){let{canvas:t=Pp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=a;let g=new Uint32Array(4),v=new Int32Array(4),p=null,m=null,b=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,w=!1;this._outputColorSpace=on;let C=0,T=0,A=null,y=-1,S=null,E=new Lt,F=new Lt,B=null,O=new je(0),Y=0,H=t.width,te=t.height,W=1,Te=null,ge=null,V=new Lt(0,0,H,te),se=new Lt(0,0,H,te),xe=!1,J=new Ir,Q=!1,be=!1,fe=new St,ke=new St,ze=new N,Xe=new Lt,pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},it=!1;function qe(){return A===null?W:1}let P=i;function Ce(R,q){return t.getContext(R,q)}try{let R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"176"}`),t.addEventListener("webglcontextlost",ue,!1),t.addEventListener("webglcontextrestored",ye,!1),t.addEventListener("webglcontextcreationerror",me,!1),P===null){let q="webgl2";if(P=Ce(q,R),P===null)throw Ce(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let we,Re,Me,Be,Ae,I,x,L,z,re,K,De,D,j,ee,k,le,Se,ve,ie,Ve,pe,Le,U;function ce(){we=new qy(P),we.init(),pe=new S2(P,we),Re=new Oy(P,we,e,pe),Me=new M2(P,we),Re.reverseDepthBuffer&&f&&Me.buffers.depth.setReversed(!0),Be=new Ky(P),Ae=new l2,I=new b2(P,we,Me,Ae,Re,pe,Be),x=new Vy(_),L=new Xy(_),z=new t1(P),Le=new By(P,z),re=new Yy(P,z,Be,Le),K=new Jy(P,re,z,Be),ve=new Zy(P,Re,I),k=new zy(Ae),De=new o2(_,x,L,we,Re,Le,k),D=new E2(_,Ae),j=new h2,ee=new g2(we),Se=new Ny(_,x,L,Me,K,d,l),le=new y2(_,K,Re),U=new C2(P,Be,Re,Me),ie=new ky(P,we,Be),Ve=new $y(P,we,Be),Be.programs=De.programs,_.capabilities=Re,_.extensions=we,_.properties=Ae,_.renderLists=j,_.shadowMap=le,_.state=Me,_.info=Be}ce();let X=new wf(_,P);this.xr=X,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let R=we.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=we.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(R){R!==void 0&&(W=R,this.setSize(H,te,!1))},this.getSize=function(R){return R.set(H,te)},this.setSize=function(R,q,ae=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=R,te=q,t.width=Math.floor(R*W),t.height=Math.floor(q*W),ae===!0&&(t.style.width=R+"px",t.style.height=q+"px"),this.setViewport(0,0,R,q)},this.getDrawingBufferSize=function(R){return R.set(H*W,te*W).floor()},this.setDrawingBufferSize=function(R,q,ae){H=R,te=q,W=ae,t.width=Math.floor(R*ae),t.height=Math.floor(q*ae),this.setViewport(0,0,R,q)},this.getCurrentViewport=function(R){return R.copy(E)},this.getViewport=function(R){return R.copy(V)},this.setViewport=function(R,q,ae,oe){R.isVector4?V.set(R.x,R.y,R.z,R.w):V.set(R,q,ae,oe),Me.viewport(E.copy(V).multiplyScalar(W).round())},this.getScissor=function(R){return R.copy(se)},this.setScissor=function(R,q,ae,oe){R.isVector4?se.set(R.x,R.y,R.z,R.w):se.set(R,q,ae,oe),Me.scissor(F.copy(se).multiplyScalar(W).round())},this.getScissorTest=function(){return xe},this.setScissorTest=function(R){Me.setScissorTest(xe=R)},this.setOpaqueSort=function(R){Te=R},this.setTransparentSort=function(R){ge=R},this.getClearColor=function(R){return R.copy(Se.getClearColor())},this.setClearColor=function(){Se.setClearColor(...arguments)},this.getClearAlpha=function(){return Se.getClearAlpha()},this.setClearAlpha=function(){Se.setClearAlpha(...arguments)},this.clear=function(R=!0,q=!0,ae=!0){let oe=0;if(R){let $=!1;if(A!==null){let Ie=A.texture.format;$=Ie===_c||Ie===yc||Ie===xc}if($){let Ie=A.texture.type,Ge=Ie===ri||Ie===us||Ie===Br||Ie===kr||Ie===mc||Ie===gc,We=Se.getClearColor(),$e=Se.getClearAlpha(),at=We.r,rt=We.g,et=We.b;Ge?(g[0]=at,g[1]=rt,g[2]=et,g[3]=$e,P.clearBufferuiv(P.COLOR,0,g)):(v[0]=at,v[1]=rt,v[2]=et,v[3]=$e,P.clearBufferiv(P.COLOR,0,v))}else oe|=P.COLOR_BUFFER_BIT}q&&(oe|=P.DEPTH_BUFFER_BIT),ae&&(oe|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(oe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ue,!1),t.removeEventListener("webglcontextrestored",ye,!1),t.removeEventListener("webglcontextcreationerror",me,!1),Se.dispose(),j.dispose(),ee.dispose(),Ae.dispose(),x.dispose(),L.dispose(),K.dispose(),Le.dispose(),U.dispose(),De.dispose(),X.dispose(),X.removeEventListener("sessionstart",Et),X.removeEventListener("sessionend",zt),Ct.stop()};function ue(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function ye(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let R=Be.autoReset,q=le.enabled,ae=le.autoUpdate,oe=le.needsUpdate,$=le.type;ce(),Be.autoReset=R,le.enabled=q,le.autoUpdate=ae,le.needsUpdate=oe,le.type=$}function me(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Pe(R){let q=R.target;q.removeEventListener("dispose",Pe),Je(q)}function Je(R){st(R),Ae.remove(R)}function st(R){let q=Ae.get(R).programs;q!==void 0&&(q.forEach(function(ae){De.releaseProgram(ae)}),R.isShaderMaterial&&De.releaseShaderCache(R))}this.renderBufferDirect=function(R,q,ae,oe,$,Ie){q===null&&(q=pt);let Ge=$.isMesh&&$.matrixWorld.determinant()<0,We=ca(R,q,ae,oe,$);Me.setMaterial(oe,Ge);let $e=ae.index,at=1;if(oe.wireframe===!0){if($e=re.getWireframeAttribute(ae),$e===void 0)return;at=2}let rt=ae.drawRange,et=ae.attributes.position,G=rt.start*at,Z=(rt.start+rt.count)*at;Ie!==null&&(G=Math.max(G,Ie.start*at),Z=Math.min(Z,(Ie.start+Ie.count)*at)),$e!==null?(G=Math.max(G,0),Z=Math.min(Z,$e.count)):et!=null&&(G=Math.max(G,0),Z=Math.min(Z,et.count));let he=Z-G;if(he<0||he===1/0)return;Le.setup($,oe,We,ae,$e);let ne,de=ie;if($e!==null&&(ne=z.get($e),de=Ve,de.setIndex(ne)),$.isMesh)oe.wireframe===!0?(Me.setLineWidth(oe.wireframeLinewidth*qe()),de.setMode(P.LINES)):de.setMode(P.TRIANGLES);else if($.isLine){let _e=oe.linewidth;_e===void 0&&(_e=1),Me.setLineWidth(_e*qe()),$.isLineSegments?de.setMode(P.LINES):$.isLineLoop?de.setMode(P.LINE_LOOP):de.setMode(P.LINE_STRIP)}else $.isPoints?de.setMode(P.POINTS):$.isSprite&&de.setMode(P.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)po("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),de.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(we.get("WEBGL_multi_draw"))de.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let _e=$._multiDrawStarts,Ue=$._multiDrawCounts,Ne=$._multiDrawCount,Ke=$e?z.get($e).bytesPerElement:1,Oe=Ae.get(oe).currentProgram.getUniforms();for(let tt=0;tt<Ne;tt++)Oe.setValue(P,"_gl_DrawID",tt),de.render(_e[tt]/Ke,Ue[tt])}else if($.isInstancedMesh)de.renderInstances(G,he,$.count);else if(ae.isInstancedBufferGeometry){let _e=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,Ue=Math.min(ae.instanceCount,_e);de.renderInstances(G,he,Ue)}else de.render(G,he)};function Ye(R,q,ae){R.transparent===!0&&R.side===sn&&R.forceSinglePass===!1?(R.side=Mn,R.needsUpdate=!0,Ri(R,q,ae),R.side=Ni,R.needsUpdate=!0,Ri(R,q,ae),R.side=sn):Ri(R,q,ae)}this.compile=function(R,q,ae=null){ae===null&&(ae=R),m=ee.get(ae),m.init(q),M.push(m),ae.traverseVisible(function($){$.isLight&&$.layers.test(q.layers)&&(m.pushLight($),$.castShadow&&m.pushShadow($))}),R!==ae&&R.traverseVisible(function($){$.isLight&&$.layers.test(q.layers)&&(m.pushLight($),$.castShadow&&m.pushShadow($))}),m.setupLights();let oe=new Set;return R.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let Ie=$.material;if(Ie)if(Array.isArray(Ie))for(let Ge=0;Ge<Ie.length;Ge++){let We=Ie[Ge];Ye(We,ae,$),oe.add(We)}else Ye(Ie,ae,$),oe.add(Ie)}),m=M.pop(),oe},this.compileAsync=function(R,q,ae=null){let oe=this.compile(R,q,ae);return new Promise($=>{function Ie(){if(oe.forEach(function(Ge){Ae.get(Ge).currentProgram.isReady()&&oe.delete(Ge)}),oe.size===0){$(R);return}setTimeout(Ie,10)}we.get("KHR_parallel_shader_compile")!==null?Ie():setTimeout(Ie,10)})};let ht=null;function Mt(R){ht&&ht(R)}function Et(){Ct.stop()}function zt(){Ct.start()}let Ct=new cm;Ct.setAnimationLoop(Mt),typeof self<"u"&&Ct.setContext(self),this.setAnimationLoop=function(R){ht=R,X.setAnimationLoop(R),R===null?Ct.stop():Ct.start()},X.addEventListener("sessionstart",Et),X.addEventListener("sessionend",zt),this.render=function(R,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(q),q=X.getCamera()),R.isScene===!0&&R.onBeforeRender(_,R,q,A),m=ee.get(R,M.length),m.init(q),M.push(m),ke.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),J.setFromProjectionMatrix(ke),be=this.localClippingEnabled,Q=k.init(this.clippingPlanes,be),p=j.get(R,b.length),p.init(),b.push(p),X.enabled===!0&&X.isPresenting===!0){let Ie=_.xr.getDepthSensingMesh();Ie!==null&&Yt(Ie,q,-1/0,_.sortObjects)}Yt(R,q,0,_.sortObjects),p.finish(),_.sortObjects===!0&&p.sort(Te,ge),it=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,it&&Se.addToRenderList(p,R),this.info.render.frame++,Q===!0&&k.beginShadows();let ae=m.state.shadowsArray;le.render(ae,R,q),Q===!0&&k.endShadows(),this.info.autoReset===!0&&this.info.reset();let oe=p.opaque,$=p.transmissive;if(m.setupLights(),q.isArrayCamera){let Ie=q.cameras;if($.length>0)for(let Ge=0,We=Ie.length;Ge<We;Ge++){let $e=Ie[Ge];an(oe,$,R,$e)}it&&Se.render(R);for(let Ge=0,We=Ie.length;Ge<We;Ge++){let $e=Ie[Ge];$t(p,R,$e,$e.viewport)}}else $.length>0&&an(oe,$,R,q),it&&Se.render(R),$t(p,R,q);A!==null&&T===0&&(I.updateMultisampleRenderTarget(A),I.updateRenderTargetMipmap(A)),R.isScene===!0&&R.onAfterRender(_,R,q),Le.resetDefaultState(),y=-1,S=null,M.pop(),M.length>0?(m=M[M.length-1],Q===!0&&k.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,b.pop(),b.length>0?p=b[b.length-1]:p=null};function Yt(R,q,ae,oe){if(R.visible===!1)return;if(R.layers.test(q.layers)){if(R.isGroup)ae=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(q);else if(R.isLight)m.pushLight(R),R.castShadow&&m.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||J.intersectsSprite(R)){oe&&Xe.setFromMatrixPosition(R.matrixWorld).applyMatrix4(ke);let Ge=K.update(R),We=R.material;We.visible&&p.push(R,Ge,We,ae,Xe.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||J.intersectsObject(R))){let Ge=K.update(R),We=R.material;if(oe&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Xe.copy(R.boundingSphere.center)):(Ge.boundingSphere===null&&Ge.computeBoundingSphere(),Xe.copy(Ge.boundingSphere.center)),Xe.applyMatrix4(R.matrixWorld).applyMatrix4(ke)),Array.isArray(We)){let $e=Ge.groups;for(let at=0,rt=$e.length;at<rt;at++){let et=$e[at],G=We[et.materialIndex];G&&G.visible&&p.push(R,Ge,G,ae,Xe.z,et)}}else We.visible&&p.push(R,Ge,We,ae,Xe.z,null)}}let Ie=R.children;for(let Ge=0,We=Ie.length;Ge<We;Ge++)Yt(Ie[Ge],q,ae,oe)}function $t(R,q,ae,oe){let $=R.opaque,Ie=R.transmissive,Ge=R.transparent;m.setupLightsView(ae),Q===!0&&k.setGlobalState(_.clippingPlanes,ae),oe&&Me.viewport(E.copy(oe)),$.length>0&&ji($,q,ae),Ie.length>0&&ji(Ie,q,ae),Ge.length>0&&ji(Ge,q,ae),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function an(R,q,ae,oe){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[oe.id]===void 0&&(m.state.transmissionRenderTarget[oe.id]=new nn(1,1,{generateMipmaps:!0,type:we.has("EXT_color_buffer_half_float")||we.has("EXT_color_buffer_float")?An:ri,minFilter:Wn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:vt.workingColorSpace}));let Ie=m.state.transmissionRenderTarget[oe.id],Ge=oe.viewport||E;Ie.setSize(Ge.z*_.transmissionResolutionScale,Ge.w*_.transmissionResolutionScale);let We=_.getRenderTarget();_.setRenderTarget(Ie),_.getClearColor(O),Y=_.getClearAlpha(),Y<1&&_.setClearColor(16777215,.5),_.clear(),it&&Se.render(ae);let $e=_.toneMapping;_.toneMapping=si;let at=oe.viewport;if(oe.viewport!==void 0&&(oe.viewport=void 0),m.setupLightsView(oe),Q===!0&&k.setGlobalState(_.clippingPlanes,oe),ji(R,ae,oe),I.updateMultisampleRenderTarget(Ie),I.updateRenderTargetMipmap(Ie),we.has("WEBGL_multisampled_render_to_texture")===!1){let rt=!1;for(let et=0,G=q.length;et<G;et++){let Z=q[et],he=Z.object,ne=Z.geometry,de=Z.material,_e=Z.group;if(de.side===sn&&he.layers.test(oe.layers)){let Ue=de.side;de.side=Mn,de.needsUpdate=!0,Jn(he,ae,oe,ne,de,_e),de.side=Ue,de.needsUpdate=!0,rt=!0}}rt===!0&&(I.updateMultisampleRenderTarget(Ie),I.updateRenderTargetMipmap(Ie))}_.setRenderTarget(We),_.setClearColor(O,Y),at!==void 0&&(oe.viewport=at),_.toneMapping=$e}function ji(R,q,ae){let oe=q.isScene===!0?q.overrideMaterial:null;for(let $=0,Ie=R.length;$<Ie;$++){let Ge=R[$],We=Ge.object,$e=Ge.geometry,at=Ge.group,rt=Ge.material;rt.allowOverride===!0&&oe!==null&&(rt=oe),We.layers.test(ae.layers)&&Jn(We,q,ae,$e,rt,at)}}function Jn(R,q,ae,oe,$,Ie){R.onBeforeRender(_,q,ae,oe,$,Ie),R.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),$.onBeforeRender(_,q,ae,oe,R,Ie),$.transparent===!0&&$.side===sn&&$.forceSinglePass===!1?($.side=Mn,$.needsUpdate=!0,_.renderBufferDirect(ae,q,oe,$,R,Ie),$.side=Ni,$.needsUpdate=!0,_.renderBufferDirect(ae,q,oe,$,R,Ie),$.side=sn):_.renderBufferDirect(ae,q,oe,$,R,Ie),R.onAfterRender(_,q,ae,oe,$,Ie)}function Ri(R,q,ae){q.isScene!==!0&&(q=pt);let oe=Ae.get(R),$=m.state.lights,Ie=m.state.shadowsArray,Ge=$.state.version,We=De.getParameters(R,$.state,Ie,q,ae),$e=De.getProgramCacheKey(We),at=oe.programs;oe.environment=R.isMeshStandardMaterial?q.environment:null,oe.fog=q.fog,oe.envMap=(R.isMeshStandardMaterial?L:x).get(R.envMap||oe.environment),oe.envMapRotation=oe.environment!==null&&R.envMap===null?q.environmentRotation:R.envMapRotation,at===void 0&&(R.addEventListener("dispose",Pe),at=new Map,oe.programs=at);let rt=at.get($e);if(rt!==void 0){if(oe.currentProgram===rt&&oe.lightsStateVersion===Ge)return Ms(R,We),rt}else We.uniforms=De.getUniforms(R),R.onBeforeCompile(We,_),rt=De.acquireProgram(We,$e),at.set($e,rt),oe.uniforms=We.uniforms;let et=oe.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(et.clippingPlanes=k.uniform),Ms(R,We),oe.needsLights=jh(R),oe.lightsStateVersion=Ge,oe.needsLights&&(et.ambientLightColor.value=$.state.ambient,et.lightProbe.value=$.state.probe,et.directionalLights.value=$.state.directional,et.directionalLightShadows.value=$.state.directionalShadow,et.spotLights.value=$.state.spot,et.spotLightShadows.value=$.state.spotShadow,et.rectAreaLights.value=$.state.rectArea,et.ltc_1.value=$.state.rectAreaLTC1,et.ltc_2.value=$.state.rectAreaLTC2,et.pointLights.value=$.state.point,et.pointLightShadows.value=$.state.pointShadow,et.hemisphereLights.value=$.state.hemi,et.directionalShadowMap.value=$.state.directionalShadowMap,et.directionalShadowMatrix.value=$.state.directionalShadowMatrix,et.spotShadowMap.value=$.state.spotShadowMap,et.spotLightMatrix.value=$.state.spotLightMatrix,et.spotLightMap.value=$.state.spotLightMap,et.pointShadowMap.value=$.state.pointShadowMap,et.pointShadowMatrix.value=$.state.pointShadowMatrix),oe.currentProgram=rt,oe.uniformsList=null,rt}function Vn(R){if(R.uniformsList===null){let q=R.currentProgram.getUniforms();R.uniformsList=Hr.seqWithValue(q.seq,R.uniforms)}return R.uniformsList}function Ms(R,q){let ae=Ae.get(R);ae.outputColorSpace=q.outputColorSpace,ae.batching=q.batching,ae.batchingColor=q.batchingColor,ae.instancing=q.instancing,ae.instancingColor=q.instancingColor,ae.instancingMorph=q.instancingMorph,ae.skinning=q.skinning,ae.morphTargets=q.morphTargets,ae.morphNormals=q.morphNormals,ae.morphColors=q.morphColors,ae.morphTargetsCount=q.morphTargetsCount,ae.numClippingPlanes=q.numClippingPlanes,ae.numIntersection=q.numClipIntersection,ae.vertexAlphas=q.vertexAlphas,ae.vertexTangents=q.vertexTangents,ae.toneMapping=q.toneMapping}function ca(R,q,ae,oe,$){q.isScene!==!0&&(q=pt),I.resetTextureUnits();let Ie=q.fog,Ge=oe.isMeshStandardMaterial?q.environment:null,We=A===null?_.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Ps,$e=(oe.isMeshStandardMaterial?L:x).get(oe.envMap||Ge),at=oe.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,rt=!!ae.attributes.tangent&&(!!oe.normalMap||oe.anisotropy>0),et=!!ae.morphAttributes.position,G=!!ae.morphAttributes.normal,Z=!!ae.morphAttributes.color,he=si;oe.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(he=_.toneMapping);let ne=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,de=ne!==void 0?ne.length:0,_e=Ae.get(oe),Ue=m.state.lights;if(Q===!0&&(be===!0||R!==S)){let Pt=R===S&&oe.id===y;k.setState(oe,R,Pt)}let Ne=!1;oe.version===_e.__version?(_e.needsLights&&_e.lightsStateVersion!==Ue.state.version||_e.outputColorSpace!==We||$.isBatchedMesh&&_e.batching===!1||!$.isBatchedMesh&&_e.batching===!0||$.isBatchedMesh&&_e.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&_e.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&_e.instancing===!1||!$.isInstancedMesh&&_e.instancing===!0||$.isSkinnedMesh&&_e.skinning===!1||!$.isSkinnedMesh&&_e.skinning===!0||$.isInstancedMesh&&_e.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&_e.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&_e.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&_e.instancingMorph===!1&&$.morphTexture!==null||_e.envMap!==$e||oe.fog===!0&&_e.fog!==Ie||_e.numClippingPlanes!==void 0&&(_e.numClippingPlanes!==k.numPlanes||_e.numIntersection!==k.numIntersection)||_e.vertexAlphas!==at||_e.vertexTangents!==rt||_e.morphTargets!==et||_e.morphNormals!==G||_e.morphColors!==Z||_e.toneMapping!==he||_e.morphTargetsCount!==de)&&(Ne=!0):(Ne=!0,_e.__version=oe.version);let Ke=_e.currentProgram;Ne===!0&&(Ke=Ri(oe,q,$));let Oe=!1,tt=!1,nt=!1,Ze=Ke.getUniforms(),ut=_e.uniforms;if(Me.useProgram(Ke.program)&&(Oe=!0,tt=!0,nt=!0),oe.id!==y&&(y=oe.id,tt=!0),Oe||S!==R){Me.buffers.depth.getReversed()?(fe.copy(R.projectionMatrix),Lp(fe),Dp(fe),Ze.setValue(P,"projectionMatrix",fe)):Ze.setValue(P,"projectionMatrix",R.projectionMatrix),Ze.setValue(P,"viewMatrix",R.matrixWorldInverse);let Vt=Ze.map.cameraPosition;Vt!==void 0&&Vt.setValue(P,ze.setFromMatrixPosition(R.matrixWorld)),Re.logarithmicDepthBuffer&&Ze.setValue(P,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(oe.isMeshPhongMaterial||oe.isMeshToonMaterial||oe.isMeshLambertMaterial||oe.isMeshBasicMaterial||oe.isMeshStandardMaterial||oe.isShaderMaterial)&&Ze.setValue(P,"isOrthographic",R.isOrthographicCamera===!0),S!==R&&(S=R,tt=!0,nt=!0)}if($.isSkinnedMesh){Ze.setOptional(P,$,"bindMatrix"),Ze.setOptional(P,$,"bindMatrixInverse");let Pt=$.skeleton;Pt&&(Pt.boneTexture===null&&Pt.computeBoneTexture(),Ze.setValue(P,"boneTexture",Pt.boneTexture,I))}$.isBatchedMesh&&(Ze.setOptional(P,$,"batchingTexture"),Ze.setValue(P,"batchingTexture",$._matricesTexture,I),Ze.setOptional(P,$,"batchingIdTexture"),Ze.setValue(P,"batchingIdTexture",$._indirectTexture,I),Ze.setOptional(P,$,"batchingColorTexture"),$._colorsTexture!==null&&Ze.setValue(P,"batchingColorTexture",$._colorsTexture,I));let ft=ae.morphAttributes;if((ft.position!==void 0||ft.normal!==void 0||ft.color!==void 0)&&ve.update($,ae,Ke),(tt||_e.receiveShadow!==$.receiveShadow)&&(_e.receiveShadow=$.receiveShadow,Ze.setValue(P,"receiveShadow",$.receiveShadow)),oe.isMeshGouraudMaterial&&oe.envMap!==null&&(ut.envMap.value=$e,ut.flipEnvMap.value=$e.isCubeTexture&&$e.isRenderTargetTexture===!1?-1:1),oe.isMeshStandardMaterial&&oe.envMap===null&&q.environment!==null&&(ut.envMapIntensity.value=q.environmentIntensity),tt&&(Ze.setValue(P,"toneMappingExposure",_.toneMappingExposure),_e.needsLights&&Jh(ut,nt),Ie&&oe.fog===!0&&D.refreshFogUniforms(ut,Ie),D.refreshMaterialUniforms(ut,oe,W,te,m.state.transmissionRenderTarget[R.id]),Hr.upload(P,Vn(_e),ut,I)),oe.isShaderMaterial&&oe.uniformsNeedUpdate===!0&&(Hr.upload(P,Vn(_e),ut,I),oe.uniformsNeedUpdate=!1),oe.isSpriteMaterial&&Ze.setValue(P,"center",$.center),Ze.setValue(P,"modelViewMatrix",$.modelViewMatrix),Ze.setValue(P,"normalMatrix",$.normalMatrix),Ze.setValue(P,"modelMatrix",$.matrixWorld),oe.isShaderMaterial||oe.isRawShaderMaterial){let Pt=oe.uniformsGroups;for(let Vt=0,Hn=Pt.length;Vt<Hn;Vt++){let jn=Pt[Vt];U.update(jn,Ke),U.bind(jn,Ke)}}return Ke}function Jh(R,q){R.ambientLightColor.needsUpdate=q,R.lightProbe.needsUpdate=q,R.directionalLights.needsUpdate=q,R.directionalLightShadows.needsUpdate=q,R.pointLights.needsUpdate=q,R.pointLightShadows.needsUpdate=q,R.spotLights.needsUpdate=q,R.spotLightShadows.needsUpdate=q,R.rectAreaLights.needsUpdate=q,R.hemisphereLights.needsUpdate=q}function jh(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(R,q,ae){let oe=Ae.get(R);oe.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,oe.__autoAllocateDepthBuffer===!1&&(oe.__useRenderToTexture=!1),Ae.get(R.texture).__webglTexture=q,Ae.get(R.depthTexture).__webglTexture=oe.__autoAllocateDepthBuffer?void 0:ae,oe.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,q){let ae=Ae.get(R);ae.__webglFramebuffer=q,ae.__useDefaultFramebuffer=q===void 0};let Qh=P.createFramebuffer();this.setRenderTarget=function(R,q=0,ae=0){A=R,C=q,T=ae;let oe=!0,$=null,Ie=!1,Ge=!1;if(R){let $e=Ae.get(R);if($e.__useDefaultFramebuffer!==void 0)Me.bindFramebuffer(P.FRAMEBUFFER,null),oe=!1;else if($e.__webglFramebuffer===void 0)I.setupRenderTarget(R);else if($e.__hasExternalTextures)I.rebindTextures(R,Ae.get(R.texture).__webglTexture,Ae.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let et=R.depthTexture;if($e.__boundDepthTexture!==et){if(et!==null&&Ae.has(et)&&(R.width!==et.image.width||R.height!==et.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(R)}}let at=R.texture;(at.isData3DTexture||at.isDataArrayTexture||at.isCompressedArrayTexture)&&(Ge=!0);let rt=Ae.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(rt[q])?$=rt[q][ae]:$=rt[q],Ie=!0):R.samples>0&&I.useMultisampledRTT(R)===!1?$=Ae.get(R).__webglMultisampledFramebuffer:Array.isArray(rt)?$=rt[ae]:$=rt,E.copy(R.viewport),F.copy(R.scissor),B=R.scissorTest}else E.copy(V).multiplyScalar(W).floor(),F.copy(se).multiplyScalar(W).floor(),B=xe;if(ae!==0&&($=Qh),Me.bindFramebuffer(P.FRAMEBUFFER,$)&&oe&&Me.drawBuffers(R,$),Me.viewport(E),Me.scissor(F),Me.setScissorTest(B),Ie){let $e=Ae.get(R.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+q,$e.__webglTexture,ae)}else if(Ge){let $e=Ae.get(R.texture),at=q;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,$e.__webglTexture,ae,at)}else if(R!==null&&ae!==0){let $e=Ae.get(R.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,$e.__webglTexture,ae)}y=-1},this.readRenderTargetPixels=function(R,q,ae,oe,$,Ie,Ge){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let We=Ae.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ge!==void 0&&(We=We[Ge]),We){Me.bindFramebuffer(P.FRAMEBUFFER,We);try{let $e=R.texture,at=$e.format,rt=$e.type;if(!Re.textureFormatReadable(at)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Re.textureTypeReadable(rt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=R.width-oe&&ae>=0&&ae<=R.height-$&&P.readPixels(q,ae,oe,$,pe.convert(at),pe.convert(rt),Ie)}finally{let $e=A!==null?Ae.get(A).__webglFramebuffer:null;Me.bindFramebuffer(P.FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(R,q,ae,oe,$,Ie,Ge){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let We=Ae.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ge!==void 0&&(We=We[Ge]),We)if(q>=0&&q<=R.width-oe&&ae>=0&&ae<=R.height-$){Me.bindFramebuffer(P.FRAMEBUFFER,We);let $e=R.texture,at=$e.format,rt=$e.type;if(!Re.textureFormatReadable(at))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Re.textureTypeReadable(rt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let et=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,et),P.bufferData(P.PIXEL_PACK_BUFFER,Ie.byteLength,P.STREAM_READ),P.readPixels(q,ae,oe,$,pe.convert(at),pe.convert(rt),0);let G=A!==null?Ae.get(A).__webglFramebuffer:null;Me.bindFramebuffer(P.FRAMEBUFFER,G);let Z=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Ip(P,Z,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,et),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,Ie),P.deleteBuffer(et),P.deleteSync(Z),Ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,q=null,ae=0){let oe=Math.pow(2,-ae),$=Math.floor(R.image.width*oe),Ie=Math.floor(R.image.height*oe),Ge=q!==null?q.x:0,We=q!==null?q.y:0;I.setTexture2D(R,0),P.copyTexSubImage2D(P.TEXTURE_2D,ae,0,0,Ge,We,$,Ie),Me.unbindTexture()};let eu=P.createFramebuffer(),ha=P.createFramebuffer();this.copyTextureToTexture=function(R,q,ae=null,oe=null,$=0,Ie=null){Ie===null&&($!==0?(po("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ie=$,$=0):Ie=0);let Ge,We,$e,at,rt,et,G,Z,he,ne=R.isCompressedTexture?R.mipmaps[Ie]:R.image;if(ae!==null)Ge=ae.max.x-ae.min.x,We=ae.max.y-ae.min.y,$e=ae.isBox3?ae.max.z-ae.min.z:1,at=ae.min.x,rt=ae.min.y,et=ae.isBox3?ae.min.z:0;else{let ft=Math.pow(2,-$);Ge=Math.floor(ne.width*ft),We=Math.floor(ne.height*ft),R.isDataArrayTexture?$e=ne.depth:R.isData3DTexture?$e=Math.floor(ne.depth*ft):$e=1,at=0,rt=0,et=0}oe!==null?(G=oe.x,Z=oe.y,he=oe.z):(G=0,Z=0,he=0);let de=pe.convert(q.format),_e=pe.convert(q.type),Ue;q.isData3DTexture?(I.setTexture3D(q,0),Ue=P.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(I.setTexture2DArray(q,0),Ue=P.TEXTURE_2D_ARRAY):(I.setTexture2D(q,0),Ue=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,q.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,q.unpackAlignment);let Ne=P.getParameter(P.UNPACK_ROW_LENGTH),Ke=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Oe=P.getParameter(P.UNPACK_SKIP_PIXELS),tt=P.getParameter(P.UNPACK_SKIP_ROWS),nt=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,ne.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ne.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,at),P.pixelStorei(P.UNPACK_SKIP_ROWS,rt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,et);let Ze=R.isDataArrayTexture||R.isData3DTexture,ut=q.isDataArrayTexture||q.isData3DTexture;if(R.isDepthTexture){let ft=Ae.get(R),Pt=Ae.get(q),Vt=Ae.get(ft.__renderTarget),Hn=Ae.get(Pt.__renderTarget);Me.bindFramebuffer(P.READ_FRAMEBUFFER,Vt.__webglFramebuffer),Me.bindFramebuffer(P.DRAW_FRAMEBUFFER,Hn.__webglFramebuffer);for(let jn=0;jn<$e;jn++)Ze&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ae.get(R).__webglTexture,$,et+jn),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ae.get(q).__webglTexture,Ie,he+jn)),P.blitFramebuffer(at,rt,Ge,We,G,Z,Ge,We,P.DEPTH_BUFFER_BIT,P.NEAREST);Me.bindFramebuffer(P.READ_FRAMEBUFFER,null),Me.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if($!==0||R.isRenderTargetTexture||Ae.has(R)){let ft=Ae.get(R),Pt=Ae.get(q);Me.bindFramebuffer(P.READ_FRAMEBUFFER,eu),Me.bindFramebuffer(P.DRAW_FRAMEBUFFER,ha);for(let Vt=0;Vt<$e;Vt++)Ze?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ft.__webglTexture,$,et+Vt):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,ft.__webglTexture,$),ut?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Pt.__webglTexture,Ie,he+Vt):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Pt.__webglTexture,Ie),$!==0?P.blitFramebuffer(at,rt,Ge,We,G,Z,Ge,We,P.COLOR_BUFFER_BIT,P.NEAREST):ut?P.copyTexSubImage3D(Ue,Ie,G,Z,he+Vt,at,rt,Ge,We):P.copyTexSubImage2D(Ue,Ie,G,Z,at,rt,Ge,We);Me.bindFramebuffer(P.READ_FRAMEBUFFER,null),Me.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else ut?R.isDataTexture||R.isData3DTexture?P.texSubImage3D(Ue,Ie,G,Z,he,Ge,We,$e,de,_e,ne.data):q.isCompressedArrayTexture?P.compressedTexSubImage3D(Ue,Ie,G,Z,he,Ge,We,$e,de,ne.data):P.texSubImage3D(Ue,Ie,G,Z,he,Ge,We,$e,de,_e,ne):R.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,Ie,G,Z,Ge,We,de,_e,ne.data):R.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,Ie,G,Z,ne.width,ne.height,de,ne.data):P.texSubImage2D(P.TEXTURE_2D,Ie,G,Z,Ge,We,de,_e,ne);P.pixelStorei(P.UNPACK_ROW_LENGTH,Ne),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Ke),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Oe),P.pixelStorei(P.UNPACK_SKIP_ROWS,tt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,nt),Ie===0&&q.generateMipmaps&&P.generateMipmap(Ue),Me.unbindTexture()},this.copyTextureToTexture3D=function(R,q,ae=null,oe=null,$=0){return po('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,q,ae,oe,$)},this.initRenderTarget=function(R){Ae.get(R).__webglFramebuffer===void 0&&I.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?I.setTextureCube(R,0):R.isData3DTexture?I.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?I.setTexture2DArray(R,0):I.setTexture2D(R,0),Me.unbindTexture()},this.resetState=function(){C=0,T=0,A=null,Me.reset(),Le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=vt._getDrawingBufferColorSpace(e),t.unpackColorSpace=vt._getUnpackColorSpace()}};var Xr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Fn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},R2=new Bs(-1,1,1,-1,0,1),Af=class extends bt{constructor(){super(),this.setAttribute("position",new ot([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ot([0,2,0,0,2,0],2))}},P2=new Af,fs=class{constructor(e){this._mesh=new Bt(P2,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,R2)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Qc=class extends Fn{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof xt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Hi.clone(e.uniforms),this.material=new xt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new fs(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var go=class extends Fn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},eh=class extends Fn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var th=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new Ee);this._width=i.width,this._height=i.height,t=new nn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:An}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Qc(Xr),this.copyPass.material.blending=ii,this.clock=new so}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}go!==void 0&&(a instanceof go?i=!0:a instanceof eh&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Ee);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var nh=class extends Fn{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new je}render(e,t,i){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var pm={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new je(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var qr=class n extends Fn{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new Ee(e.x,e.y):new Ee(256,256),this.clearColor=new je(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new nn(r,a,{type:An}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new nn(r,a,{type:An});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let f=new nn(r,a,{type:An});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}let o=pm;this.highPassUniforms=Hi.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new xt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Ee(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Hi.clone(Xr.uniforms),this.blendMaterial=new xt({uniforms:this.copyUniforms,vertexShader:Xr.vertexShader,fragmentShader:Xr.fragmentShader,blending:Si,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new je,this._oldClearAlpha=1,this._basic=new Ft,this._fsQuad=new fs(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Ee(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[];for(let i=0;i<e;i++)t.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new xt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Ee(.5,.5)},direction:{value:new Ee(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}_getCompositeMaterial(e){return new xt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};qr.BlurDirectionX=new Ee(1,0);qr.BlurDirectionY=new Ee(0,1);var vo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var ih=class extends Fn{constructor(){super(),this.uniforms=Hi.clone(vo.uniforms),this.material=new eo({name:vo.name,uniforms:this.uniforms,vertexShader:vo.vertexShader,fragmentShader:vo.fragmentShader}),this._fsQuad=new fs(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},vt.getTransfer(this._outputColorSpace)===_t&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===sc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===rc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ac?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===oc?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===cc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===hc?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===lc&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var xo=[[255,111,216],[56,242,255],[255,225,90],[185,124,255]],ps=1.5;function mm(n,e,t){let i=(e+t)*.5*1.5,s=(t-e)*.5*1.3;return{center:n,inner:i-s,outer:i+s}}var Ef=[mm(-.041,.035,.145),mm(.229,.019,.093)],I2=Ef.map(({center:n,inner:e,outer:t})=>`vec3(${n.toFixed(5)}, ${e.toFixed(5)}, ${t.toFixed(5)})`);function Nn(n,e=1){let t=(n-Math.floor(n))*xo.length,i=Math.floor(t),s=t-i,r=s*s*(3-2*s);return`rgba(${xo[i].map((o,l)=>Math.round(o+r*(xo[(i+1)%xo.length][l]-o))).join(",")},${e})`}var ds=xo.map(n=>"vec3("+n.map(e=>(e/255).toFixed(5)).join(",")+")"),sh=`
vec3 opalSpectrum(float phase) {
  float x = fract(phase) * 4.;
  float f = smoothstep(0.,1.,fract(x));
  vec3 stone = x < 1. ? mix(${ds[0]},${ds[1]},f)
             : x < 2. ? mix(${ds[1]},${ds[2]},f)
             : x < 3. ? mix(${ds[2]},${ds[3]},f)
                      : mix(${ds[3]},${ds[0]},f);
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
  return opalBands(uv,tilt,frameTime,${I2.join(", ")});
}
`;var Cf=[[320,95,16],[320,785,15],[92,417,12],[548,417,13],[132,268,8],[508,268,8],[340.3,384.5,6.5],[396.4,427,8]],L2=Cf.map(([n,e,t])=>`jewelPin(pixel, vec2(${n.toFixed(2)},${e.toFixed(2)}), ${t.toFixed(1)}, aa)`).join(" + "),gm=`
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
  return ${L2};
}
`,vm=`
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
`;var D2={mirror:[.18,"#d5dbe4"],groove:[.38,"#4e586b"],rail:[.34,"#bec8d6"],satin:[.48,"#cdd5df"],pearl:[.92,"#edf0f6"],facet:[.24,"#f4f6fa"],trace:[.055,"#f6f9ff"],recess:[.52,"#79869a"],etch:[.64,"#66758b"]};function Rf(n,e){let t=n,i=n+e;return new Path2D(`M${i} ${t}H${640-i}L${640-t} ${i}V${896-i}L${640-i} ${896-t}H${i}L${t} ${896-i}V${i}Z`)}var U2="M19 37L37 19H104L116 31L99 48H81L48 81V99L31 116L19 104Z",F2="M23 38L38 23H102L109 30L95 44H79L44 79V96L30 109L23 102Z",N2="M38 129L129 38H202L169 71H143L71 143V228L38 261Z",B2="M174 75L207 42H307V68L278 97H202Z",k2="M38 278L75 241V163L108 130H141L96 175V268L58 306V365L38 385Z";function O2(){return[0,1,2].map(n=>{let e=n*8;return new Path2D(`M${50+e} ${75-e}L${104+e} ${129-e}V${167-e}L${154+e} ${217-e}H${185+e}L${218+e} ${250-e}V${300-e}`)})}function Pf(n,e,t){n.translate(e<0?640:0,t<0?896:0),n.scale(e,t)}function Ys(n,e,t){let i=new Path2D;return i.arc(n,e,t,0,Math.PI*2),i}var rh;function xm(){if(rh)return rh;let n=new Path2D(U2),e=new Path2D("M0 0H640V896H0Z M320 95L548 417L320 785L92 417Z");for(let t of[1,-1])for(let i of[1,-1])e.addPath(n,new DOMMatrix([t,0,0,i,t<0?640:0,i<0?896:0]));return rh={clasps:n,cap:new Path2D(F2),exposed:e,lip:Rf(8,14),rail:Rf(29,31),traces:O2(),plates:[[new Path2D(N2),45],[new Path2D(B2),0],[new Path2D(k2),-45]]},rh}function If(n,e=!1){n.save(),n.lineJoin="round";let t=(l,c,h=0)=>{let[u,f]=D2[l],d=h==="contour"?255:Math.round((h+180)%180*254/180);return e?`rgb(${Math.round(c*255)},${d},${Math.round(u*255)})`:f};function i(l,c,h,u){n.fillStyle=t(c,h,u),n.fill(l)}function s(l,c,h,u,f){n.strokeStyle=t(h,u,f),n.lineWidth=c,n.stroke(l)}let r=xm(),a=new Path2D;a.rect(0,0,640,896),i(a,"mirror",.37,"contour");for(let[l,c,h,u]of[[2,14,"facet",.52],[4,14,"mirror",.68],[7,14,"mirror",.78],[12,14,"facet",.73],[14,15,"recess",.43],[15.5,16,"groove",.17],[20.5,18,"recess",.31],[22.5,22,"facet",.58],[25,27,"rail",.65],[33,35,"mirror",.59],[35,36,"groove",.25],[37,37,"pearl",.42]])i(Rf(l,c),h,u,"contour");s(r.rail,4.2,"recess",.32,"contour"),s(r.rail,2.3,"trace",.61,"contour");for(let l of[1,-1])for(let c of[1,-1]){n.save(),Pf(n,l,c);let h=l*c*45;for(let[v,p]of r.plates){let m=p*l*c;s(v,3.4,"recess",.28,m),s(v,1.9,"facet",.52,m),i(v,"satin",.47,m)}let u=new Path2D("M39 388L62 365V326L109 279V192L145 156H185L239 102H282L303 81");s(u,1.8,"recess",.3,h),s(u,.65,"facet",.41,h);for(let[v,p]of r.traces.entries()){let m=v===0?6.1:4.5;s(p,m,"recess",.24,h),s(p,m-1.65,"mirror",.53,h),s(p,m-2.65,"trace",.68,h);let b=v*8,M=Ys(218+b,300-b,3.5-v*.45);i(M,"recess",.3),s(M,1.6,"trace",.62,h)}let f=new Path2D;for(let v=0;v<23;v++){let p=138+v*9,m=v%5===0?6:3;f.moveTo(25,p),f.lineTo(25+m,p)}for(let v=0;v<17;v++){let p=140+v*8;f.moveTo(p,25),f.lineTo(p,v%4===0?31:28)}s(f,1.2,"etch",.39),s(r.clasps,4.8,"groove",.19,h),i(r.clasps,"mirror",.58,h),s(r.cap,3.4,"facet",.76,h),i(r.cap,"satin",.82,-h);let d=Ys(44,44,13.5);i(d,"groove",.16),s(d,1.8,"facet",.78),i(Ys(44,44,10.5),"rail",.56,h),s(Ys(44,44,7),1.4,"recess",.25);let g=new Path2D("M32 44H40 M48 44H56 M44 32V40 M44 48V56");s(g,1.55,"etch",.19),i(Ys(44,44,1.85),"facet",.8);for(let[v,p]of[[86,32],[32,86]])i(Ys(v,p,5.2),"groove",.18),i(Ys(v-.3,p-.5,3.4),"mirror",.62,h),s(new Path2D(`M${v-1.8} ${p+1.8}l3.6 -3.6`),1.45,"groove",.19);n.restore()}let o=new Path2D("M187 836L194 829H446L453 836L446 843H194Z");s(o,2.8,"recess",.28),i(o,"satin",.49),n.font='600 8px Consolas, "Liberation Mono", monospace',n.textAlign="center",n.textBaseline="middle",n.letterSpacing=".60px",n.fillStyle=t("etch",.24),n.fillText("UR // OPAL PRISM FOIL \xB7 LIMITED ARCHIVE",320,836.5),n.restore()}function ym(n,e,t,i){let s=xm();n.save();let r=n.createConicGradient(i*.24+e*2.4+t,320,448);for(let[a,o]of[[0,"#cbd4e0"],[.12,"#73839b"],[.15,"#fefeff"],[.18,"#b5e3ef"],[.34,"#dae0e8"],[.65,"#78869b"],[.69,"#fffaff"],[.72,"#ead1df"],[1,"#cbd4e0"]])r.addColorStop(a,o);n.lineWidth=6,n.strokeStyle=r,n.stroke(s.lip),n.globalCompositeOperation="soft-light";for(let a of[1,-1])for(let o of[1,-1]){n.save(),Pf(n,a,o);for(let[l,c]of[...s.plates,[s.cap,-45]]){let h=c/45,u=60+a*e*190+o*t*60,f=n.createLinearGradient(u-54,78-h*54,u+54,78+h*54);for(let[d,g]of[[0,"#f7faff00"],[.33,"#64738a95"],[.48,"#d0dbe5a8"],[.54,"#ffffffed"],[1,"#fafcff18"]])f.addColorStop(d,g);n.fillStyle=f,n.fill(l)}n.restore()}n.globalCompositeOperation="source-over",n.clip(s.exposed,"evenodd"),n.strokeStyle="#fff6f4",n.lineWidth=2,n.setLineDash([36,560]),n.lineDashOffset=-i*115,n.stroke(s.rail);for(let a of[1,-1])for(let o of[1,-1]){n.save(),Pf(n,a,o),n.strokeStyle=a===o?"#c0efff":"#ffdae7",n.lineWidth=2.6,n.setLineDash([33,410]),n.lineDashOffset=28-i*100;for(let l of s.traces)n.stroke(l);n.restore()}n.restore()}var Lf=new Map,gs={start:48,span:480,stagger:.21,silverRate:.26,goldRate:.2},z2={pit:[.92,"#101010","#170b26"],etch:[.86,"#292929","#543a21"],plate:[.76,"#363636","#37203e"],wing:[.64,"#484848","#71502e"],satin:[.43,"#888888","#ac844a"],lip:[.25,"#dddddd","#e8c67d"],edge:[.18,"#eeeeee","#fff0c7"],trace:[.06,"#c3c3c3","#e5bc72"],gem:[.32,"#777777","#813fa8"]};function yo(n,e,t,i,s){return new Path2D(`M${n+s} ${e}h${t-2*s}l${s} ${s}v${i-2*s}l-${s} ${s}h-${t-2*s}l-${s} -${s}v-${i-2*s}Z`)}function ms(n,e,t){let i=new Path2D;return i.arc(n,e,t,0,Math.PI*2),i}function V2(n){if(Lf.has(n))return Lf.get(n);let e=n===3,t=[],i=new DOMMatrix,s=1;function r(f,d,g,v=0,p=0){let m=new Path2D;m.addPath(typeof f=="string"?new Path2D(f):f,i);let b=v==="rim"?255:Math.round((v*s+180)%180*254/180),[M,_,w]=z2[d],C=+(i.a<0)+2*+(i.d<0);t.push({path:m,width:p,finish:d,ink:e?w:_,axis:b,corner:C,data:`rgb(${Math.round(g*255)},${b},${Math.round(M*255)})`})}function a(f,d,g,v,p){r(yo(f,f,640-f*2,896-f*2,d),v,p,"rim",g)}a(11,15,23,"pit",.16),a(8,15,14,"satin",.52),a(8,15,9,"lip",.75),a(4.5,15,1.8,"edge",.65),a(16,16,3.2,"etch",.27),a(e?27:23,24,e?15:10,"pit",.14),a(e?27:23,24,e?10:6.8,"satin",.48),a(e?27:23,24,e?6.8:4.2,e?"lip":"wing",.62),e&&(a(39,28,7.2,"pit",.2),a(39,28,4.3,"satin",.51),a(38,28,1.35,"edge",.66));function o(f,d,g,v){r(f,"pit",.17,v,5.4),r(f,"satin",g-.12,v,2.5),r(f,d,g,v)}function l(f,d,g){r(ms(f,d,g+1.6),"pit",.14),r(ms(f,d,g),"lip",.63),r(ms(f,d,g*.75),"satin",.55,45),r(`M${f-g*.39} ${d}l${g*.2} -${g*.33}h${g*.38}l${g*.2} ${g*.33}l-${g*.2} ${g*.33}h-${g*.38}Z`,"pit",.19)}function c(){r(ms(53,53,15.5),"pit",.2),r(ms(53,53,13.7),"lip",.72);let g=Array.from({length:8},(v,p)=>{let m=(p+.5)*Math.PI/4;return[53+Math.cos(m)*11.7,53+Math.sin(m)*11.7]});for(let v=0;v<8;v++){let[p,m]=g[v],[b,M]=g[(v+1)%8];r(`M${p} ${m}L${b} ${M}L51 50Z`,"gem",.43+.051*v,v*22.5)}r("M49 47L54 46L58 50L56 55L51 57L47 53Z","gem",.84,-38),r("M47 51L49 47L54 46","edge",.76,-38,1)}for(let f of[1,-1])for(let d of[1,-1]){if(s=f*d,i=new DOMMatrix([f,0,0,d,f<0?640:0,d<0?896:0]),e)o("M47 186V140L139 47H291L257 77H164L116 123H109Z","wing",.45,38),o("M47 267L76 228V168L106 140L91 207V276L71 299V356L47 382Z","plate",.42,-58),o("M45 389L72 361V292L90 273V342L80 378V411L64 431H45Z","wing",.46,67),r("M46 391L70 367V386L53 409H46Z","satin",.57,-54),r("M49 418L65 400V379","etch",.29,62,1.8),o("M177 99L203 82H256L287 51H316V80L279 118H199Z","satin",.57,14),r("M201 107H273L302 78","etch",.3,14,1.6),r("M56 161L148 69H190","lip",.6,45,1.4);else{o("M32 153V112L112 32H268L238 61H159L83 138V183L54 212V151Z","plate",.47,43),o("M33 231L89 175V146L143 92H207L183 117H156L114 159V206L70 250V320L33 358Z","wing",.44,-53),r("M34 233L88 179V186L40 236V347L34 354Z","satin",.51,-53),o("M33 371L72 331V282L89 265V325L72 349V404L55 424H33Z","plate",.45,70),r("M35 374L69 339V350L42 380V415H35Z","wing",.54,-70),r("M43 402L62 383 M43 393L62 374 M43 384L62 365","etch",.32,-45,2.4),o("M153 80L190 44H254L266 32H316V67L274 107H180Z","plate",.43,0),r("M157 80L191 46H250L244 52H194L165 82Z","wing",.5,-44);for(let v=0;v<5;v++){let p=212+v*11;r(`M${p} 87l9 -9`,"etch",.32,45,2.2)}r("M35 367L78 324V255L118 215","etch",.23,-53,2)}for(let v=0;v<2;v++){let p=v*11,m=e?`M${66+p} ${60-p}L${122+p} ${116-p}V${151-p}L${162+p} ${191-p}H${190+p}L${212+p} ${213-p}`:`M${55+p} 82V${120-p}L${101+p} ${166-p}V${195-p}L${144+p} ${238-p}H${177+p}L${194+p} ${255-p}`;r(m,"pit",.17,45,8),r(m,"satin",.43,45,5.7),r(m,"trace",.7,45,3.1);let b=(e?212:194)+p,M=(e?213:255)-p;r(ms(b,M,4.8),"pit",.19),r(ms(b,M,3.25),"trace",.62),r(ms(b,M,1.35),"etch",.26)}let g=new Path2D;for(let v=0;v<(e?18:5);v++){let p=(e?144:147)+v*(e?6:12);g.moveTo(p,e?25:20),g.lineTo(p+(e?2:4),e?29:26)}r(g,"pit",.23,45,e?1.2:2.5),e?(o("M15 45L45 15H113L126 29L106 49L85 53L53 85L49 106L29 126L15 113Z","satin",.71,38),r("M18 46L46 18H111L101 28H51L28 51V101L18 111Z","lip",.82,-45),r("M34 96L46 80L81 45L98 33L108 33L90 47L49 89L39 107Z","wing",.51,65),r("M72 35L90 31 M35 72L31 90","edge",.81,45,1.6),c(),l(103,29,4.5),l(29,103,4.5)):(o("M15 37L37 15H95L108 27L86 49H67L49 67V86L27 108L15 95Z","satin",.69,45),r("M19 39L39 19H91L85 25H43L25 43V83L19 90Z","lip",.79,-45),r("M59 33H83 M33 59V83","etch",.29,0,3.3),l(40,40,10.2))}i=new DOMMatrix,s=1;let h=yo(157,817,326,38,8);o(h,"satin",.56,0),r(yo(161,820,318,32,6),"lip",.65),r("M178 845H280 M360 845H462","etch",.33,0,1.05),l(168,836,3.5),l(472,836,3.5);let u={cuts:t,title:e?"SSR // IMPERIAL RELIEF FOIL":"SR // OPTICAL DISC EDITION"};return Lf.set(n,u),u}function ah(n,e,t,i){t?(n.strokeStyle=i,n.lineWidth=t,n.stroke(e)):(n.fillStyle=i,n.fill(e))}function oh(n,e,t=!1,i=null){let{cuts:s,title:r}=V2(e);n.save(),n.lineJoin="round";for(let a of s)ah(n,a.path,a.width,t?a.data:a.ink),i&&i(a);n.font='600 12px Consolas, "Liberation Mono", monospace',n.textAlign="center",n.textBaseline="middle",n.letterSpacing="1.0px",n.fillStyle=t?"rgb(160,0,230)":e===2?"#292929":"#4a2e1a",n.fillText(r,320,832),n.restore()}function _m(n,e,t,i,s){let r=e===2,a=t*2.2-i*1.3+.08*Math.sin(s*.65),o=n.createConicGradient(a,320,448);for(let[p,m,b]of[[0,"#484848","#7a5a2b"],[.13,"#dddddd","#e8c67d"],[.18,"#ffffff","#fff6dc"],[.27,"#535353","#79603e"],[.54,"#acacac","#cea566"],[.66,"#ffffff","#fff6dc"],[.82,"#454545","#7a5a2b"],[1,"#484848","#7a5a2b"]])o.addColorStop(p,r?m:b);let{start:l,span:c,stagger:h,silverRate:u,goldRate:f}=gs,d=Array.from({length:4},(p,m)=>{let b=(s*(r?u:f)+m*h)%1,M=l+c*(r?b:1-b),_=r?1:-1,w=(M-62*_)/2,C=(M+34*_)/2,T=m%2===1,A=m>=2,y=n.createLinearGradient(T?640-w:w,A?896-w:w,T?640-C:C,A?896-C:C);return y.addColorStop(0,"transparent"),y.addColorStop(.39,r?"#d8d8d84d":"#edc57469"),y.addColorStop(.65,r?"#ffffff":"#fff6dc"),y.addColorStop(1,"transparent"),y}),g=new Map,v=n.globalAlpha;oh(n,e,!1,p=>{if(p.finish==="lip"||p.finish==="trace"||p.finish==="edge")n.globalAlpha=.56*v,ah(n,p.path,p.width,o),p.finish==="trace"&&(n.globalAlpha=.91*v,ah(n,p.path,p.width,d[p.corner]));else if(["plate","wing","satin","gem"].includes(p.finish)){if(!g.has(p.axis)){let m=p.axis*Math.PI/254,b=Math.cos(m)*208,M=Math.sin(m)*208,_=n.createLinearGradient(320+(a-1)*b,448+(a-1)*M,320+(a+1)*b,448+(a+1)*M);for(let[w,C]of[[0,"#00000028"],[.29,"#00000052"],[.48,"#ffffff4d"],[.57,"#ffffff12"],[1,"#00000026"]])_.addColorStop(w,C);g.set(p.axis,_)}ah(n,p.path,p.width,g.get(p.axis))}n.globalAlpha=v})}function Mm(n,e,t){n.strokeStyle=t,n.lineWidth=1.8,n.stroke(yo(8,8,624,880,15)),e===2&&n.stroke(yo(158,818,324,36,8))}var Yr=`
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
`;function li(n){let e=n<2?[[68,112],[607,648],[776,896]]:[[68,112],[747,896]],t=0,i=e.map(([o,l])=>{let c=o-t;return t+=l-o,{start:o,end:l,offset:c}}),s=n<2?596:730,r=n<2?686:813,a={start:s,end:r,offset:s-t-4};return{height:t+4+r-s,hudHeight:t,strips:i,nameStrip:a}}var Sm=4.8,wm=1.15;function lh(n,e){if(n<=0)return-1;let t=(n+e%113*.031)%Sm/wm;return t<=1?t:-1}function bm(n){let{height:e,strips:t}=li(n);return t.map(({start:i,end:s,offset:r})=>`if(row>=${i}. && row<${s}.) ink=texture2D(kiraPrint,vec2(p.x,1.-(row-${r}.)/${e}.));`).join(`
  `)}var Tm=(n=!1)=>`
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
  ${bm(0)}
#else
  ${bm(2)}
#endif
  ink.rgb=clamp(ink.rgb/max(ink.a,1./255.),0.,1.);
  ink=sRGBTransferEOTF(ink);
  float pulse=pow(.5+.5*cos(6.2831853*(p.x*.74+p.y*.39+dot(uTilt,vec2(.87,-.48))-uTime*.17)),8.);
  float faint=step(.89,uFoilSweep)*pulse${n?"*step(.5,uIsFoil)":""};
  // The printed lettering and counters keep their contrast under the prism.
  ink.rgb=kiraScreen(ink.rgb,ink.rgb*kiraSpectrum(p.x*1.4+uTilt.x)*faint*.45);
  if(uIsFoil>.5 && uFoilSweep>=.96 && uTime>0.) {
    float pass=mod(uTime+seed*.031,${Sm})/${wm};
#if CARD_RANK < 2
    const float top=${li(0).nameStrip.start}., bottom=${li(0).nameStrip.end}.;
    const float offset=${li(0).nameStrip.offset}., height=${li(0).height}.;
#else
    const float top=${li(2).nameStrip.start}., bottom=${li(2).nameStrip.end}.;
    const float offset=${li(2).nameStrip.offset}., height=${li(2).height}.;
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
`,Am=Tm(),Em=Tm(!0);function $s(n,e,t){let i=n[e]??0,s=n[e==="atk"?"normalAtk":"normalHp"]??i,r=Math.max(0,Math.min(1,(t-.35)/.65));return Math.round(s+(i-s)*r*r*(3-2*r))}function Ti(n,e,t,i){let s=-.1+1.2*i,r=a=>(s-(1-a)*.35)/.65*e;n.beginPath(),n.moveTo(0,0),n.lineTo(r(0),0),n.lineTo(r(1),t),n.lineTo(0,t),n.closePath(),n.clip()}function _o(n,e,t,i){if(i<=0||i>=1)return;let s=-.1+1.2*i,r=o=>(s-(1-o)*.35)/.65*e,a=n.createLinearGradient(r(0),0,r(1),t);for(let[o,l]of[[0,"#f9d6ff"],[.24,"#e5ffff"],[.53,"#fff8d9"],[.78,"#d0e4ff"],[1,"#f9deff"]])a.addColorStop(o,l);n.save(),n.shadowColor="#e3d4ff",n.shadowBlur=12,n.globalAlpha*=Math.min(1,i*12,(1-i)*12),n.strokeStyle=a,n.lineWidth=e*.15,n.beginPath(),n.moveTo(r(0),0),n.lineTo(r(1),t),n.stroke(),n.lineWidth=e*.017,n.strokeStyle="#fffafa",n.stroke(),n.restore()}function Wi(n,e,t,i,s){n.beginPath(),n.moveTo(e,t-i),n.quadraticCurveTo(e+i*.16,t-i*.16,e+i*.75,t),n.quadraticCurveTo(e+i*.16,t+i*.16,e,t+i),n.quadraticCurveTo(e-i*.16,t+i*.16,e-i*.75,t),n.quadraticCurveTo(e-i*.16,t-i*.16,e,t-i),n.fillStyle=s,n.fill()}var ci=320,Xn=434,Ks=44,Ai=199,Cm=4.25,ch=2*Math.PI,Mo;function Df(){if(!Mo){Mo=new Path2D;for(let n=Ks;n<=Ai;n+=Cm)Mo.moveTo(ci+n,Xn),Mo.arc(ci,Xn,n,0,ch)}return Mo}function Rm(n){let e=n.createRadialGradient(ci,Xn,Ks,ci,Xn,Ai);e.addColorStop(0,"#15181e"),e.addColorStop(.86,"#21262e"),e.addColorStop(1,"#12151a"),n.beginPath(),n.arc(ci,Xn,Ai,0,ch),n.fillStyle=e,n.fill(),n.strokeStyle="#69707c",n.lineWidth=1,n.stroke(),n.strokeStyle="#424853",n.lineWidth=.8,n.stroke(Df())}function Pm(n,e,t,i,s){let r=.37+e*2.4-t*1.65+.17*i;n.save(),n.beginPath(),n.arc(ci,Xn,Ai,0,ch),n.moveTo(ci+Ks,Xn),n.arc(ci,Xn,Ks,0,ch),n.clip("evenodd");let a=n.createConicGradient(-r,ci,Xn);for(let o of[0,.5])for(let[l,c]of[[0,"#e4e8ef86"],[.022,"#d3d7dd48"],[.09,"#ffffff00"],[.41,"#ffffff00"],[.478,"#d3d7dd48"],[.5,"#e4e8ef86"]])a.addColorStop(o+l,c);if(n.fillStyle=a,n.fillRect(ci-Ai,Xn-Ai,Ai*2,Ai*2),n.strokeStyle=a,n.lineWidth=1.3,n.stroke(Df()),s>0){Ti(n,640,896,s);let o=n.createConicGradient(-r,ci,Xn);for(let l of[0,.5])for(let[c,h]of[[0,"#ffffff00"],[.018,"#ffcbe6"],[.04,"#9de5eb"],[.055,"#f7deb1"],[.076,"#c6b3ee"],[.1,"#ffffff00"],[.4,"#ffffff00"],[.424,"#c6b3ee"],[.445,"#f7deb1"],[.46,"#9de5eb"],[.482,"#ffcbe6"],[.5,"#ffffff00"]])o.addColorStop(l+c,h);n.strokeStyle=o,n.globalAlpha=.56,n.stroke(Df())}n.restore()}var Im=`
// q is in card widths, centered on the rotor. m.r registers the raised metal
// and m.b the six innermost bevels.
vec3 srBackFinish(vec3 ink, vec4 m, vec2 uv, float rake, float brush, float relief) {
  vec2 q=(uv-vec2(.5,${1-Xn/896}))*vec2(1.,1.4);
  float r=length(q), px=r*640.;
  vec2 radial=q/max(r,.00001);
  float axis=.37+dot(uTilt,vec2(2.4,-1.65))+.17*uTime;
  float incidence=abs(dot(radial,vec2(cos(axis),sin(axis))));
  float fan=pow(incidence,10.), peak=pow(incidence,66.);
  float trackPhase=(px-${Ks}.)*TAU/${Cm};
  float groove=.5+.5*cos(trackPhase)*(1.-smoothstep(1.,3.14,fwidth(trackPhase)));
  float disc=smoothstep(${Ks-1}.,${Ks+2}.,px)*(1.-smoothstep(${Ai-2}.,${Ai}.,px))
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
`;var Uf=new WeakMap;function Ff(n,e){let t=e*4,i=Math.min(n[t],n[t+1],n[t+2]),s=Math.max(n[t],n[t+1],n[t+2]);return i>=228&&s-i<=14}function H2(n,e,t){let i=0,s=0;for(let r=0;r<t;r+=Math.max(1,Math.floor(t/32)))for(let a of[0,e-1])i++,Ff(n,r*e+a)&&s++;for(let r=0;r<e;r+=Math.max(1,Math.floor(e/32)))for(let a of[0,t-1])i++,Ff(n,a*e+r)&&s++;return s>=i*.74}function Lm(n,e,t,i){let s=new Uint32Array(e*t),r=0,a=0;function o(c){n[c*4+3]&&Ff(n,c)&&(n[c*4+3]=0,s[a++]=c)}function l(c,h){(!i||i(c,h))&&o(h*e+c)}for(let c=0;c<e;c++)l(c,0),l(c,t-1);for(let c=0;c<t;c++)l(0,c),l(e-1,c);for(;r<a;){let c=s[r++],h=c%e;h&&o(c-1),h+1<e&&o(c+1),c>=e&&o(c-e),c+e<e*t&&o(c+e)}return a>e*t*.035}function Zs(n){if(!n?.width)return null;if(Uf.has(n))return Uf.get(n);let e=Math.min(1,320/Math.max(n.width,n.height)),t=document.createElement("canvas"),i=t.width=Math.max(1,Math.round(n.width*e)),s=t.height=Math.max(1,Math.round(n.height*e)),r=t.getContext("2d",{willReadFrequently:!0});r.drawImage(n,0,0,i,s);let o=r.getImageData(0,0,i,s).data,l=0;for(let w=3;w<o.length;w+=52)o[w]<48&&l++;let c=l>i*s/13*.015,h=null;if(!c&&H2(o,i,s)&&Lm(o,i,s)){h={w:i,h:s,alpha:new Uint8Array(i*s)};for(let w=0;w<i*s;w++)h.alpha[w]=o[w*4+3];c=!0}let u=i,f=-1,d=s,g=-1,v=new Map;for(let w=0;w<s;w++)for(let C=0;C<i;C++){let T=(w*i+C)*4;if(o[T+3]<110)continue;u=Math.min(u,C),f=Math.max(f,C),d=Math.min(d,w),g=Math.max(g,w);let A=o[T],y=o[T+1],S=o[T+2],E=Math.max(A,y,S)-Math.min(A,y,S);if(E<28||Math.max(A,y,S)<55)continue;let F=(A>>5)*64+(y>>5)*8+(S>>5),B=v.get(F)||[0,0,0,0,0];B[0]+=E*E,B[1]+=A,B[2]+=y,B[3]+=S,B[4]++,v.set(F,B)}let p=[...v.values()].sort((w,C)=>C[0]-w[0])[0],m=p?"#"+p.slice(1,4).map(w=>Math.round(w/p[4]).toString(16).padStart(2,"0")).join(""):"",b=Math.floor(Math.max(0,u-1)*n.width/i),M=Math.floor(Math.max(0,d-1)*n.height/s),_=f<0?null:{image:n,transparent:c,accent:m,studioMask:h,crops:new Map,x:b,y:M,w:Math.ceil(Math.min(i,f+2)*n.width/i)-b,h:Math.ceil(Math.min(s,g+2)*n.height/s)-M};return Uf.set(n,_),_}function Nf(n,e,t,i,s,r,a,o,l,c){if(n.imageSmoothingQuality="high",!e.studioMask){n.drawImage(e.image,t,i,s,r,a,o,l,c);return}let h=n.getTransform(),u=Math.min(1,Math.max(l*Math.hypot(h.a,h.b)/s,c*Math.hypot(h.c,h.d)/r)),f=Math.max(1,Math.ceil(s*u)),d=Math.max(1,Math.ceil(r*u)),g=[t,i,s,r].join("/"),v=e.crops.get(g);if(!v||v.width<f||v.height<d){v=document.createElement("canvas"),v.width=f,v.height=d;let p=v.getContext("2d",{willReadFrequently:!0});p.imageSmoothingQuality="high",p.drawImage(e.image,t,i,s,r,0,0,f,d);let m=p.getImageData(0,0,f,d),b=e.studioMask;Lm(m.data,f,d,(M,_)=>{let w=Math.min(b.w-1,Math.floor((t+(M+.5)*s/f)*b.w/e.image.width)),C=Math.min(b.h-1,Math.floor((i+(_+.5)*r/d)*b.h/e.image.height));return b.alpha[C*b.w+w]<48}),p.putImageData(m,0,0),e.crops.set(g,v)}n.drawImage(v,a,o,l,c)}function Bf(n,e,t,i,s,r){let a=e.image,o=Math.max(s/a.width,r/a.height),l=s/o,c=r/o;Nf(n,e,Math.max(0,(a.width-l)/2),Math.max(0,(a.height-c)*.035),l,c,t,i,s,r)}function Dm(n,e,t,i,s,r){let a=Math.min(Math.max(s/e.w,r/e.h),s*1.17/e.w),o=e.w*a;Nf(n,e,e.x,e.y,e.w,e.h,t+(s-o)/2,i,o,e.h*a)}function kf(n,e,t,i,s,r){if(!e)return;let a=e.transparent?Math.min(e.h,e.w*1.86):e.h,o=Math.min(s/e.w,r/a),l=e.w*o,c=a*o;Nf(n,e,e.x,e.y,e.w,a,t+(s-l)/2,i+Math.min(r*.11,(r-c)/2),l,c)}var Um={saber:"M-112 85L71 -100L112 -118L96 -74L-85 110ZM-90 50L-49 91",caster:"M0 -120L69 -24L0 33L-69 -24ZM0 33V116M-97 11L-72 60L-27 78M97 11L72 60L27 78",shielder:"M0 -116L102 -76L84 27L48 83L0 119L-48 83L-84 27L-102 -76ZM0 -84V81",ranger:"M-104 -76Q72 -85 89 101L8 5ZM-75 89L90 -77M42 -73L96 -84L85 -32",ex:"M0 -118L112 -13L0 119L-112 -13ZM-112 -13H112M0 -118L-38 -13L0 119L38 -13Z"};function Ei(n,e,t,i){n.strokeStyle=t,n.lineWidth=i,n.stroke(new Path2D(e))}function hh(n){let e=document.createElement("canvas");e.width=e.height=96;let t=e.getContext("2d"),i=t.createImageData(96,96),s=314159;for(let r=0;r<96;r++)for(let a=0;a<96;a++){s=Math.imul(s,1664525)+1013904223>>>0;let o=(r*96+a)*4,l=s>>>31?255:0;i.data[o]=i.data[o+1]=i.data[o+2]=l,i.data[o+3]=2+(s>>>26)*.19+((a+r)%8<2?3:0)}return t.putImageData(i,0,0),n.createPattern(e,"repeat")}function uh(n,e,t,i,s){n.fillStyle=s,n.beginPath();for(let r=0;r<i;r+=7)for(let a=r%14?3.5:0;a<=640;a+=7){let o=1-Math.abs(r+.71*a-e)/t;if(o<=.04)continue;let l=2.1*Math.sqrt(o);n.moveTo(a+l,r),n.arc(a,r,l,0,Math.PI*2)}n.fill()}function G2(n,e,t){n.fillStyle="#2f333d",n.fill(new Path2D("M0 380L190 245H230L0 408Z M640 106L548 170H495L640 69Z")),uh(n,518,95,608,"#626872"),Ei(n,"M32 134V463L51 482 M607 128V189 M607 405V485L587 505 M40 477L120 420 M533 177L601 129","#636a76",1),n.beginPath();for(let i=0;i<34;i++){let s=151+i*9;n.moveTo(32,s),n.lineTo(32+(i%5===0?12:4),s)}n.stroke(),n.save(),n.translate(607,204),n.rotate(Math.PI/2),n.font="600 13px Consolas, monospace",n.textAlign="left",n.fillStyle="#a2a8b1",n.fillText("ARCHIVE // UNIT-"+String(e.seriesId||1).padStart(2,"0"),0,0),n.restore();for(let[i,s]of[[32,120],[603,505],[100,500]])Ei(n,`M${i-7} ${s}h14 M${i} ${s-7}v14`,"#9298a3",1);n.globalAlpha=.58,n.fillStyle=t,n.fillRect(0,0,640,612)}function Fm(n){n.save(),n.strokeStyle="#424751",n.lineWidth=1,n.strokeRect(3.5,3.5,633,889),n.strokeRect(6.5,6.5,627,883),Ei(n,"M259 39l9 -13 M267 39l9 -13 M275 39l9 -13","#454953",2.3),n.setLineDash([2,5]),Ei(n,"M18 606H165L210 576H533L565 552H622","#a2a6ad",1.2),n.restore()}function Nm(n,e,t,i){let s=n.createLinearGradient(42,0,555,612);if(s.addColorStop(0,t?"#1e2632":"#23262d"),s.addColorStop(1,t?"#12171f":"#16181e"),n.fillStyle=s,n.fillRect(0,0,640,896),n.save(),n.beginPath(),n.rect(0,0,640,601),n.clip(),t===0)G2(n,e,i);else{n.strokeStyle="#a9bfd214",n.lineWidth=.85,n.beginPath();for(let r=-624;r<1264;r+=16)n.moveTo(r,0),n.lineTo(r+444,612),n.moveTo(r,0),n.lineTo(r-444,612);n.stroke(),n.translate(247,284),n.scale(2.06,2.06),n.globalAlpha=.12,n.lineJoin="bevel",Ei(n,Um[e.classId]||Um.ex,"#c6d7ed",10)}n.restore()}var W2="M0 601H167L210 572H535L565 547H640V805H0Z",X2="M510 12H624L607 72H493Z";function Bm(n,e){let t=new Path2D(W2);if(n.fillStyle=e?"#151a22":"#0b0b0c",n.fill(t),!!e){n.save(),n.clip(t),n.beginPath();for(let i=-190;i<850;i+=5)n.moveTo(i,543),n.lineTo(i-165,805);n.lineWidth=.8,n.strokeStyle="#bfcfe00c",n.stroke(),n.restore()}}function fh(n,e){n.save(),n.lineJoin="bevel",Ei(n,"M10 113V79L18 71H276 M319 10H460L476 25 M630 112V523L617 536 M10 545V574L21 585H156 M12 691V773L22 783 M627 684V779L600 806H550",e,1.7),Ei(n,X2,e,2.1),n.fillStyle=e,n.font="900 46px Bahnschrift, Arial, sans-serif",n.textAlign="center",n.textBaseline="alphabetic",n.fillText("R",559,59),Ei(n,"M36 608H110L100 671H25Z",e,1.6),Ei(n,"M0 597H167L210 568H536L565 543H640 M34 684H88 M320 811V823 M320 854V869",e,2.3);for(let t=0;t<8;t++){let i=537+t*8;Ei(n,`M${i} 678l-3 ${t%3?5:9}`,e,1.4)}n.restore()}function dh(n,e){e.transparent?Bf(n,e,0,19,640,597):Bf(n,e,58,92,524,490)}function km(n,e,t){let i=n.getContext("2d");i.save(),i.scale(n.width/640,n.height/896),i.clearRect(0,0,640,896),i.fillStyle="#fff",t||(i.fill(new Path2D("M0 66H286L311 0H493L461 99H640V539H564L537 563H209L166 592H0Z")),i.globalCompositeOperation="destination-out",e?dh(i,e):i.fillRect(166,230,304,177),i.globalCompositeOperation="source-over"),i.strokeStyle="#fff",i.lineWidth=7,i.strokeRect(3.5,3.5,633,889),i.restore()}function Of(n,e,t,i){let s=n.getContext("2d");s.save(),s.scale(n.width/640,n.height/896),s.clearRect(0,0,640,896),e?.transparent&&!t&&(s.save(),s.clip(new Path2D("M0 66H286L311 0H493L461 99H640V539H564L537 563H209L166 592H0Z")),dh(s,e),s.globalCompositeOperation="source-in",s.fillStyle="#000",s.fillRect(0,0,640,896),s.restore()),i&&fh(s,"#00ff00"),s.restore()}function Om(n,e,t){let i=580+t,s=e.getContext("2d");s.setTransform(e.width/640,0,0,e.height/896,0,0),s.clearRect(0,0,640,896),s.drawImage(n,0,0,640,896),s.globalCompositeOperation="source-in";let r=s.createLinearGradient(i-92,315,i+90,223);for(let[o,l]of[[0,"#eaf5ff00"],[.35,"#eaf5ff0c"],[.5,"#eff8ff4c"],[.57,"#eaf5ff21"],[1,"#eaf5ff00"]])r.addColorStop(o,l);s.fillStyle=r,s.fillRect(0,0,640,896),s.globalCompositeOperation="source-over";let a=s.createLinearGradient(i-380,310,i+20,108);for(let[o,l]of[[0,"#657487"],[.31,"#99a8bb"],[.48,"#f4f8ff"],[.54,"#ccd6e1"],[.78,"#586476"],[1,"#95a3b7"]])a.addColorStop(o,l);fh(s,a)}var q2=25.6.toFixed(1),ph=`
vec3 archiveFoil(vec3 ink, vec2 uv, vec2 tilt, float coverage, float strength) {
  vec2 paper = uv * vec2(1.,1.4);
  vec2 grid = vec2(paper.x + paper.y, paper.x - paper.y) * ${q2};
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
`;function mh(n,e,t,i=!1){n.save();let s=320+(e*.93-t*.46)*640/.81,r=n.createLinearGradient(s-156,522,s+156,354);for(let[a,o]of[[0,"#bfcedc30"],[.24,"#c8cedb48"],[.48,"#e5dcee91"],[.59,"#deedf58a"],[.78,"#d1dfeb48"],[1,"#c7cfdd30"]])r.addColorStop(a,o);n.globalAlpha*=i?.52:.85,n.strokeStyle=r,n.lineWidth=1.65,n.beginPath();for(let a=-900;a<1550;a+=25)n.moveTo(a,0),n.lineTo(a+896,896),n.moveTo(a,0),n.lineTo(a-896,896);n.stroke();for(let a=0;a<70;a++){let o=(a*281+37)%640,l=(a*157+a*a*3+19)%896,c=(o/640-.5)*.81+(.5-l/896)*.62-e*.93+t*.46,h=Math.exp(-c*c/.042);if(h<.08)continue;n.fillStyle=`rgba(231,237,249,${.2+.59*h})`;let u=1.4+a%5*.43;n.beginPath(),n.moveTo(o,l-u*1.6),n.lineTo(o+u*.3,l-u*.3),n.lineTo(o+u,l),n.lineTo(o+u*.3,l+u*.3),n.lineTo(o,l+u*1.6),n.lineTo(o-u*.3,l+u*.3),n.lineTo(o-u,l),n.lineTo(o-u*.3,l-u*.3),n.closePath(),n.fill()}n.restore()}var Dt=640,Gt=896,vs=[[126,446,234,307,372,307,344,342,253,342,180,436,232,436,300,350,350,350,264,460,140,460],[285,516,375,400,501,400,516,416,407,557,269,557,296,522,387,522,463,424,409,424,336,516],[198,490,212,472,427,374,414,392]],xh=[38,94,94,38,525,38,602,115,602,790,535,858,116,858,38,780];function gt(n,e,t,i,s=1){n.beginPath(),n.moveTo(e[0],e[1]);for(let r=2;r<e.length;r+=2)n.lineTo(e[r],e[r+1]);n.closePath(),t&&(n.fillStyle=t,n.fill()),i&&(n.strokeStyle=i,n.lineWidth=s,n.stroke())}function jt(n,e,t,i=1){if(t){n.beginPath(),n.moveTo(e[0],e[1]);for(let s=2;s<e.length;s+=2)n.lineTo(e[s],e[s+1]);n.lineWidth=i,n.strokeStyle=t,n.stroke()}}function Vm(n,e){n.save();for(let[t,i]of[[44,45],[596,45],[44,851],[596,851]])n.strokeStyle=e,n.lineWidth=1.5,n.beginPath(),n.arc(t,i,7,0,2*Math.PI),n.stroke(),jt(n,[t-13,i,t+13,i],e),jt(n,[t,i-13,t,i+13],e);n.restore()}function Y2(n){return[58+n,308,58+n,202+n,135+n,125+n,301+n,125+n,329+n,97+n]}var mn=[["#20262b","#2c343b","#424a50","#586269"],["#29323b","#43515b","#667480","#96a7b1"],["#5b6575","#9da5b2","#dce3ee","#ffffff"],["#3a2033","#715030","#bc9868","#ffe6a8"],["#6d7892","#adb7c9","#e2e6ed","#fffdf6"]],$2=[["#30363d","#151a20","#222930","#101419"],["#202020","#1b1b1b","#161616","#101010"],["#291337","#100d21","#291538","#100d24"],["#f2f5fc","#eff2fa","#e1e6ef","#d1d9e8"]],zm=[.8,.84,.6,.49,.39];function xs(n,e){n.translate(320,434),n.scale(zm[e],zm[e]),n.translate(-320,-434)}function Xi(n,e,t,i=0,s=0){let[r,a,o,l]=t;if(e===2){n.save(),n.translate(320,434);for(let c=0;c<6;c++){n.save();let h=c*Math.PI/3;n.rotate(h);let u=a;if(t===mn[2]){let f=76*(i*Math.cos(h)+s*Math.sin(h));u=n.createLinearGradient(-68+f,-217,57+f,-158);for(let[d,g]of[[0,r],[.29,a],[.43,o],[.49,l],[.55,a],[.78,r],[1,o]])u.addColorStop(d,g)}gt(n,[-58,-212,58,-212,99,-184,69,-167,-45,-167,-79,-188],u,o,2),jt(n,[-55,-207,53,-207,74,-194],l,3),jt(n,[-47,-174,35,-174],r,4);for(let f=-3;f<=3;f++)n.save(),n.rotate(f*.12),jt(n,[0,-226,0,f===0?-242:-233],f===0?l:o,2),n.restore();n.restore()}n.restore();return}if(e===3){for(let c of[-1,1]){n.save(),n.translate(320,0),n.scale(c,1),gt(n,[10,178,174,231,238,303,204,408,181,355,207,308,152,255,10,208],a,o,2),gt(n,[15,180,175,232,235,302,218,305,164,249,15,198],o),gt(n,[175,240,222,294,203,295,164,250],l),gt(n,[220,438,195,560,135,618,8,707,36,649,149,557,181,494],a,o,2),gt(n,[195,554,188,573,12,707,73,638],o),jt(n,[228,434,206,560,135,631,13,716],l,2.5);for(let h=0;h<4;h++){let u=125+10*h,f=270+h*4;jt(n,[u,f,u+7,f+11],l,2)}n.restore()}return}for(let c of[-1,1]){n.save(),n.translate(320,0),n.scale(c,1),gt(n,[0,95,107,263,62,333,0,257],c>0?o:a,o,2),gt(n,[0,95,63,333,0,257],c>0?a:r),gt(n,[117,258,228,417,146,502,97,414,65,338],c>0?r:a,o,2),gt(n,[117,258,227,417,188,430,158,361],o),gt(n,[193,445,232,425,104,633,67,599],a,o,2),gt(n,[98,639,0,785,0,598,56,560],c>0?a:o,o,2),gt(n,[65,607,0,785,6,660],c>0?r:a),gt(n,[188,268,273,379,247,396,218,329],a,o,2),gt(n,[231,525,253,495,210,595,175,627],a,o,1.5),jt(n,[0,95,106,263,164,340],l,3),jt(n,[228,431,103,636,0,785],l,2);for(let h=1;h<8;h++){let u=10*h;jt(n,[1,111+u*1.5,u*.65,212+u],o,1.1)}n.restore()}}function Hm(n,e=0,t=0){let i=n.createRadialGradient(320-e*48,434-t*48,12,320,434,300);i.addColorStop(0,"#b2bdd4"),i.addColorStop(1,"#cbd4e4"),yh(n,4,i),n.save(),n.clip();for(let[s,r]of[[21,"#4351720b"],[12,"#43517213"],[5,"#43517220"]])n.strokeStyle=r,n.lineWidth=s,n.stroke();n.restore()}function Vf(n,e,t=0,i=0){gt(n,xh,null,e||"#606875",2.4),n.save(),n.translate(320,448),n.scale(.974,.981),n.translate(-320,-448),gt(n,xh,null,e||"#424955",1.4),n.restore(),Vm(n,e||"#8a929d"),n.save(),xs(n,0);for(let[s,r]of vs.entries())e||(n.save(),n.translate(-1.1+t*1.6,-1.8-i*1.6),gt(n,r,"#0d1015","#14171c",2),n.restore()),gt(n,r,e||["#838d9c","#78828f","#8a93a2"][s]);n.restore(),n.textAlign="center",n.textBaseline="alphabetic",n.font="600 17px Consolas, monospace",n.fillStyle=e||"#a1a8b3",n.fillText("N // STANDARD ARCHIVE",320,788);for(let s=0;s<29;s++)n.fillRect(265+s*3.8,801,s%3===0?2.2:1.1,s%5===0?12:8)}function bo(n,e,t){if(!e)return Vf(n,t);gt(n,xh,null,t,e?2.5:2),Vm(n,t),n.save(),xs(n,e);for(let i of vs)gt(n,i,t);n.restore(),n.textAlign="center",n.textBaseline="alphabetic",n.font="600 15px Consolas, monospace",n.fillStyle=t,n.fillText("R // TITANIUM EDITION",320,806)}function K2(n,e){if(!e){n.fillStyle="#1b1e24",n.fillRect(0,0,Dt,Gt),gt(n,[0,0,478,0,0,335],"#262a33"),gt(n,[640,466,640,896,68,896],"#262a33"),uh(n,321,42,338,"#464d58"),uh(n,924,46,896,"#383e49");for(let s=0;s<5;s++){let r=109+s*11;jt(n,[r,78,r+10,63],"#737c89",3),jt(n,[665-r,764,655-r,779],"#737c89",3)}n.save(),n.globalAlpha=.58,n.fillStyle=hh(n),n.fillRect(0,0,Dt,Gt),n.restore(),Vf(n);return}let t=n.createLinearGradient(32,32,586,850);if(t.addColorStop(0,"#232a35"),t.addColorStop(1,"#151a22"),n.fillStyle=t,n.fillRect(0,0,Dt,Gt),e){n.save(),n.transform(1,-.09,0,1,0,0);let s=71243;for(let r=0;r<960;r+=1.7){s=Math.imul(s,1664525)+1013904223>>>0;let a=(s>>>18)%930-270;n.fillStyle=s&256?"#d0e0f415":"#03060b4d",n.fillRect(a,r,65+(s>>>6)%520,.78)}n.restore()}n.save(),n.translate(.8,1.1),bo(n,e,"#090e14"),n.translate(-1.6,-2.2),bo(n,e,"#4f5d6e"),n.restore();let i=n.createLinearGradient(142,190,498,640);for(let[s,r]of[[0,"#596679"],[.37,"#8e9eaf"],[.5,"#c1ccd8"],[.64,"#728194"],[1,"#536073"]])i.addColorStop(s,r);bo(n,e,i)}function Gm(n,e){if(n.save(),e<2){K2(n,e),n.restore();return}let t=e===2||e===4?n.createRadialGradient(320,420,16,320,448,547):n.createLinearGradient(30,0,585,Gt),i=$2[Math.max(0,e-1)];t.addColorStop(0,i[0]),t.addColorStop(.28,i[1]),t.addColorStop(.65,i[2]),t.addColorStop(1,i[3]),n.fillStyle=t,n.fillRect(0,0,Dt,Gt),n.save(),e===4?If(n):(oh(n,e),e===2&&Rm(n)),n.restore(),Xi(n,e,mn[e]),e===4&&Hm(n),zf(n,e),n.restore()}function zf(n,e){let t=e>=2;n.save(),xs(n,e);let i=n.createLinearGradient(110,270,477,578);i.addColorStop(0,t?mn[e][2]:"#56606a"),i.addColorStop(.35,t?mn[e][0]:"#323b44"),i.addColorStop(.52,t?mn[e][3]:mn[e][2]),i.addColorStop(.7,t?mn[e][1]:"#38414b"),i.addColorStop(1,t?mn[e][0]:"#252d35");for(let r of vs)n.save(),n.translate(1.5,4),gt(n,r,t?mn[e][0]:"#090c10",t?mn[e][0]:"#0e1318",2),n.restore(),gt(n,r,i,mn[e][2],1.7);let s=t?mn[e][3]:e===1?"#798590":"#565f69";jt(n,[126,446,234,307,370,307],s,2.5),jt(n,[516,416,407,557,271,557],s,2),e>=2&&(jt(n,[218,326,234,307,279,307],e===2?mn[2][3]:e===4?"#efdfc9":"#b8d968",2),jt(n,[449,502,407,557,375,557],e===2?mn[2][2]:e===4?"#c8d8e8":"#79c8c1",1.5)),n.restore()}function yh(n,e,t){e===3?gt(n,[320,207,466,259,522,315,492,493,463,555,320,662,177,555,148,493,118,315,174,259],t):e===4&&gt(n,[320,137,523,434,320,731,117,434],t)}function Wm(n){let e=n===3?1536:768,t=Math.round(e*Gt/Dt),i=document.createElement("canvas");i.width=e,i.height=t;let s=i.getContext("2d",{willReadFrequently:!0,alpha:!1});s.scale(e/Dt,t/Gt);let r=new Uint8Array(e*t*4);function a(o,l){s.fillStyle="#000",s.fillRect(0,0,Dt,Gt),l();let c=s.getImageData(0,0,e,t).data;for(let h=0;h<c.length;h+=4)r[h+o]=c[h]}return a(0,()=>{if(n<2)return bo(s,n,"#fff");n!==2&&n!==3&&gt(s,xh,null,"#767676",3),Xi(s,n,["#383838","#666666","#979797","#b4b4b4"]),s.save(),xs(s,n);for(let o of vs)gt(s,o,"#fff","#eee",1.7);s.restore()}),n===4&&(a(1,()=>jt(s,Y2(0),"#fff",1.3)),a(2,()=>{s.save(),xs(s,4);for(let o of vs)gt(s,o,"#fff");s.restore()})),n===2&&a(2,()=>Xi(s,n,["#fff",null,null,null])),n===3&&a(2,()=>{let o=s.createLinearGradient(30,200,610,695);for(let[l,c]of[[0,"#acacac"],[.42,"#565656"],[.67,"#484848"],[1,"#a0a0a0"]])o.addColorStop(l,c);s.fillStyle=o,s.fillRect(0,0,Dt,Gt),Xi(s,n,["#666","#888","#bdbdbd","#aaa"])}),n>=3&&a(3,()=>yh(s,n,"#fff")),{data:r,width:e,height:t}}function Xm(n){let e=document.createElement("canvas");e.width=n===3?1280:960,e.height=e.width*Gt/Dt;let t=e.getContext("2d",{willReadFrequently:!0});t.scale(e.width/Dt,e.height/Gt),oh(t,n,!0),t.globalCompositeOperation="destination-out",Xi(t,n,["#fff","#fff","#fff","#fff"]),n===3?yh(t,n,"#fff"):(t.beginPath(),t.arc(320,434,199,0,2*Math.PI),t.fillStyle="#fff",t.fill());let{data:i,width:s,height:r}=t.getImageData(0,0,e.width,e.height);return{data:new Uint8Array(i.buffer),width:s,height:r}}function qm(){let n=document.createElement("canvas");n.width=960,n.height=1344;let e=n.getContext("2d",{willReadFrequently:!0});e.scale(n.width/Dt,n.height/Gt),If(e,!0),e.globalCompositeOperation="destination-out",Xi(e,4,["#fff","#fff","#fff","#fff"]),gt(e,[320,124,533,434,320,744,107,434],"#fff");let{data:t,width:i,height:s}=e.getImageData(0,0,n.width,n.height);return{data:new Uint8Array(t.buffer),width:i,height:s}}var gh,vh;function Z2(n,e,t,i){if(!gh){gh=new Path2D,vh=new Path2D;let c=293,h=()=>(c=Math.imul(c,1664525)+1013904223>>>0)/4294967296;for(let u=0;u<Gt;u+=6)for(let f=0;f<Dt;f+=6){if(h()<.4)continue;let d=f+h()*5,g=u+h()*5;gh.rect(d,g,.48+h()*.42,.65)}for(let u=-Dt;u<Gt+Dt;u+=3.4)vh.moveTo(0,u),vh.lineTo(Dt,u+Dt*.66)}n.save(),n.beginPath(),n.rect(0,0,Dt,Gt),n.moveTo(320,95),n.lineTo(548,417),n.lineTo(320,785),n.lineTo(92,417),n.closePath(),n.clip("evenodd");let s=.72/Dt,r=-.68/Gt,a=s*s+r*r,o=.02+.85*e-.38*t+.1*Math.sin(i*.65),l=n.createLinearGradient((o-.54)*s/a,(o-.54)*r/a,(o+.54)*s/a,(o+.54)*r/a);for(let c=0;c<=24;c++){let h=(c/24-.5)*1.08,u=.13*Math.exp(-((h/.22)**2))+.1*Math.exp(-(((h+.027)/.085)**2));l.addColorStop(c/24,"rgba("+(h<0?"213,234,255":"255,231,239")+","+u+")")}n.fillStyle=l,n.fillRect(0,0,Dt,Gt),n.strokeStyle=l,n.lineWidth=.5,n.stroke(vh),n.fill(gh),n.restore()}function J2(n,e,t,i){n.save();for(let[s,r,a]of Cf){let o=.71*(s/Dt-r/Gt),l=o-.76*e+.43*t-.085*Math.sin(i*.57),c=o-.86*e+.46*t-.065*Math.sin(i*.51),u=Math.max(Math.exp(-((c/.088)**2)),Math.exp(-(((l+.037)/.095)**2)),.79*Math.exp(-(((l-.208)/.059)**2)))**3*(.44+.56*Math.min(1,Math.hypot(e,t)*3));if(!(u<.02)){n.save(),n.translate(s,r);for(let[f,d,g]of[[0,a,u],[Math.PI/4,a*.42,u*.45]])n.save(),n.rotate(f),n.globalAlpha=g,gt(n,[0,-d,.65,-.65,d,0,.65,.65,0,d,-.65,.65,-d,0,-.65,-.65],"#fffffc"),n.restore();n.restore()}}n.restore()}function Hf(n,e,t,i,s,r,a=0,o=0){n.save(),n.translate(-e/2,-t/2),n.scale(e/Dt,t/Gt);let l=s*.9+r*.45,c=2*Math.PI;if(i<2){if(i===0)o>0&&(n.save(),Ti(n,Dt,Gt,o),mh(n,-s,r,!0),n.restore()),Vf(n,null,s,r);else{let h=395+l*640,u=n.createLinearGradient(300,h-202,328,h+198);for(let[d,g]of[[0,"#afc6e000"],[.5,"#afc6e020"],[1,"#afc6e000"]])u.addColorStop(d,g);n.fillStyle=u,n.fillRect(0,0,Dt,Gt);let f=n.createLinearGradient(94+l*490,364,542+l*490,203);for(let[d,g]of[[0,"#607186"],[.27,"#8f9fb0"],[.48,"#f4f8ff"],[.57,"#cbd7e3"],[.81,"#66778b"],[1,"#8594a4"]])f.addColorStop(d,g);bo(n,i,f)}n.restore();return}if(i===4)Z2(n,s,r,a),ym(n,s,r,a);else if(i>=2){if(i===3){let h=s*300+r*115+42*Math.sin(a*.59),u=n.createLinearGradient(79+h,235,430+h,535);for(let[f,d]of[[0,"#e4c8e900"],[.24,"#d4b3d509"],[.52,"#e3c7df22"],[.78,"#d4b3d509"],[1,"#e4c8e900"]])u.addColorStop(f,d);n.save(),n.clip(new Path2D("M0 0H640V896H0Z M320 175L497 226L560 300L545 445L520 566L455 637L320 723L185 637L120 566L95 445L80 300L143 226Z"),"evenodd"),n.fillStyle=u,n.fillRect(0,0,Dt,Gt),n.restore()}if(_m(n,i,s,r,a),i===3&&Xi(n,i,mn[i]),i===2){Pm(n,s,r,a,o),Xi(n,i,mn[i],s,r),zf(n,i);let h=320+s*440-r*210,u=n.createLinearGradient(h-85,445,h+85,484);u.addColorStop(0,"transparent"),u.addColorStop(.48,"#f5f7fb9c"),u.addColorStop(1,"transparent"),n.save(),xs(n,i);for(let f of vs)gt(n,f,u);n.restore()}}if(i===2){n.save(),n.translate(320,434);for(let h=0;h<6;h++)n.globalAlpha=.18+.82*((1+Math.cos(c*(h/6-a*.32)))/2)**4,jt(n,[-47,-174,35,-174],"#f5f7fa",4),n.rotate(c/6);n.restore()}if(i>=3){if(i===4){let h=s*105+r*70+38*Math.sin(a*.39),u=n.createLinearGradient(248+h,486,391+h,385);u.addColorStop(0,Nn(0,0)),u.addColorStop(.4,Nn(.14+s*.9,.87)),u.addColorStop(.62,Nn(.47+s*.9,.7)),u.addColorStop(1,Nn(0,0)),Xi(n,i,[null,u,u,u])}if(n.save(),i===4?Hm(n,s,r):yh(n,i,"#21122f"),n.clip(),n.translate(320,434),i===4)for(let h=0;h<4;h++){let u=(h/4+a*.2)%1,f=28+u*257;n.save(),n.translate(-s*(1-u)*54,-r*(1-u)*54),n.globalAlpha=.84*Math.sin(Math.PI*u),gt(n,[0,-f,f*.69,0,0,f,-f*.69,0],null,u>.55?"#ffffff":"#ebd8ff",1.8),n.restore()}for(let[h,u,f]of[[134,.29,i===3?"#edbd7c":"#f8fbff"],[103,-.37,i===3?"#ab6cef":"#fffaf3"]]){n.save(),n.translate(-s*h*.13,-r*h*.13),n.rotate(a*u),i===4&&(n.globalAlpha=.88),n.strokeStyle=f,n.lineWidth=i===4?1.35:2.5,n.setLineDash([9,6]),n.beginPath(),n.arc(0,0,h,0,c),n.stroke(),n.setLineDash([]);for(let d=0;d<48;d++)jt(n,[0,h+6,0,h+(d%4===0?15:10)],f,1.9),n.rotate(c/48);i===4&&(n.strokeStyle=h>110?"#b4f4ff":"#e1ccff",n.lineWidth=2.3,n.beginPath(),n.arc(0,0,h,a*.55+h,a*.55+h+.45),n.stroke()),n.restore()}if(i===4){n.save(),n.filter="blur("+Math.max(.7,e/Dt*3.6)+"px)",n.translate(-320+2.5-s*42,-421+r*42),xs(n,4);for(let h of vs)gt(n,h,"#44547155");n.restore()}if(n.restore(),zf(n,i),i===4){let h=s*115+36*Math.sin(a*.57),u=n.createLinearGradient(230+h,474,394+h,389);u.addColorStop(0,Nn(0,0)),u.addColorStop(.45,Nn(a*.1+s,.76)),u.addColorStop(1,Nn(0,0)),n.save(),xs(n,i);for(let f of vs)gt(n,f,u);n.restore(),J2(n,s,r,a)}}n.restore()}var $m=`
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
`;function Km(n,e,t,i){let s=i%2<1?.215:.785;n.translate(e*s,t*(1-.57-i%5*.018)),n.transform(1,0,-.17,1,0,0),n.scale(e,-e)}function Ym(n,e,t,i){n.strokeStyle=t,n.lineWidth=i,n.beginPath(),n.arc(0,0,e,0,Math.PI*2),n.stroke()}function Zm(n,e,t,i,s){let r=s%113,a=r%11*.27;n.save(),n.fillStyle="#171c22",n.fillRect(0,0,e,t);let o=l=>(l+.69)*e;n.beginPath(),n.moveTo(o(-.18),0),n.lineTo(o(.09),0),n.lineTo(e*.09,t),n.lineTo(e*-.18,t),n.closePath(),n.fillStyle=i+"65",n.fill(),n.strokeStyle="#cadbd866",n.lineWidth=2,n.stroke(),n.save(),n.clip(),n.lineWidth=1.5,n.beginPath();for(let l=-e;l<t;l+=22)n.moveTo(0,l),n.lineTo(e,l+e*.92);n.stroke(),n.restore(),Km(n,e,t,r),n.fillStyle="#23272d",n.beginPath(),n.arc(0,0,.568,0,Math.PI*2),n.fill(),n.fillStyle=i+"34",n.fill();for(let l=Math.ceil(.126*86);l<.568*86;l++)Ym(n,l/86,l%5===0?"#d5e5ed41":"#c6d7e126",.0018);for(let[l,c]of[[.05,.015],[.113,.0017],[.126,.0028],[.539,.0025],[.552,.002]])Ym(n,l,"#e1eeed75",c);for(let l of[-1,1]){n.beginPath();for(let c=0;c<=360;c++){let h=Math.PI*c/180,u=.477+.008*Math.sin(h*5+a)+l*.021*Math.sin(h*16+a+(l>0?0:.34)),f=u*Math.cos(h),d=u*Math.sin(h);c===0?n.moveTo(f,d):n.lineTo(f,d)}n.strokeStyle=l>0?"#cfebf5a2":i+"b8",n.lineWidth=.002,n.stroke()}n.beginPath();for(let l=0;l<96;l++){if((l/32+a*.17)%1<.33)continue;let c=Math.PI*2*l/96-Math.PI,h=l%8===0?.596:.587;n.moveTo(Math.cos(c)*.577,Math.sin(c)*.577),n.lineTo(Math.cos(c)*h,Math.sin(c)*h)}n.strokeStyle="#dae4e5a6",n.lineWidth=.0025,n.stroke(),n.restore()}function Gf(n,e,t,i,s,r,a,o=!1){let l=s%113;n.save(),Km(n,e,t,l);let c=.67+l%11*.27*.19+r*1.48-a*.97;if(n.beginPath(),n.arc(0,0,.568,0,Math.PI*2),n.arc(0,0,.126,0,Math.PI*2,!0),o){let h=n.createConicGradient(c-.42,0,0),u=[[0,"#cb84ff00"],[.022,"#d592fda9"],[.041,"#84eafb91"],[.063,"#bcfbb288"],[.083,"#ffe388a0"],[.106,"#fd9ad389"],[.134,"#fd9ad300"]];for(let f of[0,.5])for(let[d,g]of u)h.addColorStop(f+d,g);h.addColorStop(1,"#cb84ff00"),n.fillStyle=h}else{let h=n.createConicGradient(c,0,0);for(let[u,f]of[[0,"#e2f4fa93"],[.022,i+"87"],[.095,"#cbdcef15"],[.25,"#02060410"],[.405,"#cbdcef15"],[.478,i+"87"],[.5,"#e2f4fa93"],[.522,i+"87"],[.595,"#cbdcef15"],[.75,"#02060410"],[.905,"#cbdcef15"],[.978,i+"87"],[1,"#e2f4fa93"]])h.addColorStop(u,f);n.fillStyle=h}n.fill("evenodd"),n.restore()}var qi=n=>Math.min(1,Math.max(0,n));function Jm(){let n=document.createElement("canvas");return n.width=160,n.height=224,n}function jm(n,e,t){let i=n.width,s=n.height,r=n.getContext("2d",{willReadFrequently:!0});r.clearRect(0,0,i,s),r.drawImage(e,0,0,i,s);let a=r.getImageData(0,0,i,s),o=a.data,l=i*s,c=new Float32Array(l),h=new Float32Array((i+1)*(s+1));for(let T=0;T<s;T++){let A=0;for(let y=0;y<i;y++){let S=T*i+y,E=S*4,F=o[E],B=o[E+1],O=o[E+2];c[S]=qi((F-B-2)/16)*qi((F-O+1)/16)*qi((B-O+29)/26)*qi((F-65)/70)*qi((115-F+B)/45)*o[E+3]/255,A+=c[S],h[(T+1)*(i+1)+y+1]=h[T*(i+1)+y+1]+A}}let u=.5,f=.245,d=.13,g=8,v=7,p=i+1;for(let T=15;T<s*.59;T+=2)for(let A=18;A<i-18;A+=2){let y=(T-v)*p,S=(T+v)*p,F=(h[S+A+g]-h[y+A+g]-h[S+A-g]+h[y+A-g])/(4*g*v)*(.44+.56*Math.exp(-((A/i-.5)**2/.1+(T/s-.23)**2/.065)));F>d&&(d=F,u=A/i,f=T/s)}let m=new Float32Array(l),b=new Float32Array(l),M=new Float32Array(l),_=new Float32Array(l),w=new Float32Array(l);function C(T,A){return 1+31*(Math.max(Math.abs(o[T]-o[A]),Math.abs(o[T+1]-o[A+1]),Math.abs(o[T+2]-o[A+2]))/255)}for(let T=0;T<s;T++)for(let A=0;A<i;A++){let y=T*i+A,S=A/i-u,E=T/s-f,F=Math.hypot(S/.146,(E+.012)/.108);if(w[y]=qi((1.37-F)*3.4),t)continue;let B=E<-.06?.15:.22+.07*Math.sin(Math.PI*qi(E/.72)),O=Math.hypot(S/B,(E-.15)/.57);m[y]=F<.63||E>0&&E<.62&&Math.abs(S)<.046?0:1e4,b[y]=O>1.7||A<3||A>=i-3||T>=s-2?0:1e4,A&&(M[y]=C(y*4,(y-1)*4)),T&&(_[y]=C(y*4,(y-i)*4))}if(!t)for(let T of[m,b])for(let A=0;A<3;A++){for(let y=0;y<l;y++)y%i&&(T[y]=Math.min(T[y],T[y-1]+M[y])),y>=i&&(T[y]=Math.min(T[y],T[y-i]+_[y]));for(let y=l-1;y>=0;y--)y%i<i-1&&(T[y]=Math.min(T[y],T[y+1]+M[y+1])),y<l-i&&(T[y]=Math.min(T[y],T[y+i]+_[y+i]))}for(let T=0;T<l;T++){let A=T*4;o[A]=t?o[A+3]:255*qi(.5+(b[T]-m[T])/37),o[A+1]=255*Math.max(w[T],qi(c[T]*1.65)),o[A+2]=0,o[A+3]=255}return r.putImageData(a,0,0),{x:u,y:f}}function _h(n,e,t,i,s){let r=new Path2D;return r.moveTo(n+s,e),r.lineTo(n+t-s,e),r.lineTo(n+t,e+s),r.lineTo(n+t,e+i-s),r.lineTo(n+t-s,e+i),r.lineTo(n+s,e+i),r.lineTo(n,e+i-s),r.lineTo(n,e+s),r.closePath(),r}var Mh,So;function Qm(){So||(Mh=_h(24,24,592,848,23),So=_h(0,0,640,896,11),So.addPath(Mh))}function e0(n,e,t,i){Qm(),n.save();let s=54*Math.sin(i*.37)+e*102+t*63,r=n.createLinearGradient(0,s-60,570,870+s);for(let[a,o]of[[0,"#673792"],[.15,"#edc879"],[.26,"#705380"],[.45,"#442263"],[.58,"#ffdf91"],[.74,"#9862b7"],[.9,"#d5ae68"],[1,"#44234f"]])r.addColorStop(a,o);n.fillStyle=r,n.fill(So,"evenodd"),n.save(),n.clip(So,"evenodd"),n.strokeStyle="#ffdf9f77",n.lineWidth=1;for(let a=-896;a<640;a+=13)n.beginPath(),n.moveTo(a,0),n.lineTo(a+896,896),n.stroke();n.restore(),n.strokeStyle="#f8d484",n.lineWidth=2.2,n.stroke(Mh),n.strokeStyle="#351b47",n.lineWidth=2.6,n.stroke(_h(19,19,602,858,25)),n.strokeStyle="#ffdf9c",n.lineWidth=1.3,n.stroke(_h(4,4,632,888,16)),n.restore()}function t0(n,e,t){let l=n.createLinearGradient(510,27,618,63),c=.5+.2*Math.sin(e*.55+t*4);l.addColorStop(0,"#9366b4"),l.addColorStop(c,"#ffdf92"),l.addColorStop(1,"#bf8f58"),n.save(),n.fillStyle=l,n.beginPath(),n.moveTo(537,27),n.lineTo(612,27),n.lineTo(599,73),n.lineTo(524,73),n.closePath(),n.fill(),n.fillStyle=l,n.fillRect(34,724,182,1.5),n.restore()}function n0(n,e,t,i,s){if(Qm(),n.save(),n.clip(Mh),s){let r=new Path2D;r.rect(0,0,640,896),r.moveTo(s.x*640+99,s.y*896),r.ellipse(s.x*640,s.y*896,99,112,0,0,2*Math.PI),n.clip(r,"evenodd")}n.globalCompositeOperation="screen";for(let r=0;r<3;r++){let a=90+r*207+32*Math.sin(e*.38+r)+t*16,o=n.createLinearGradient(a,0,a+114,65);o.addColorStop(0,"#ffe08a00"),o.addColorStop(.49,r===1?"#bf86ff26":"#ffe08a2c"),o.addColorStop(1,"#ffe08a00"),n.fillStyle=o,n.beginPath(),n.moveTo(a,0),n.lineTo(a+104,0),n.lineTo(a-125,685),n.lineTo(a-325,685),n.fill()}for(let r=0;r<22;r++){let a=(r*97+55*Math.sin(r))%600+12+t*(r%3?18:38),o=856-(r*193+e*(8+r%9)+i*18)%844;n.fillStyle=r%3?"#ffe39dad":"#b967ff48",n.beginPath(),n.ellipse(a,o,r%3?2.8:6,r%3?1.3:6,e*.35+r,0,2*Math.PI),n.fill()}n.restore()}var Js=Math.PI*2,js=640,Yi=896,To=.71/js,Ao=-.71/Yi;function i0(n,e,t){return-.76*n+.43*e+.085*Math.sin(t*.57)}function bh(n,e,t,i,s,r=-.037,a=.95,o=s*.24){let l=i0(e,t,i)+r,c=To*To+Ao*Ao,h=(l-s)/c,u=(l+s)/c,f=n.createLinearGradient(h*To,h*Ao,u*To,u*Ao);for(let d=0;d<=16;d++){let g=d/16,v=Math.abs(2*g-1)*s,p=Math.min(1,Math.max(0,(v-o)/(s-o)));f.addColorStop(g,Nn(g*.66-e*1.21+t*.78+.12*Math.sin(i*.57)+r,a*(1-p*p*(3-2*p))))}return f}var wo,$r;function Sh(n,e="rgba(72,75,89,.045)"){if(!wo){wo=new Path2D;for(let t=-Yi;t<js;t+=3.6)wo.moveTo(t,0),wo.lineTo(t+Yi,Yi)}n.strokeStyle=e,n.lineWidth=.65,n.stroke(wo)}function s0(n,e){if(!$r){$r=document.createElement("canvas"),$r.width=$r.height=96;let t=$r.getContext("2d");for(let i=0;i<105;i++)t.fillStyle=i%3?"#ffffffb0":"#f7e8c6a8",t.beginPath(),t.arc(Xt(i,7)*96,Xt(i,12)*96,.38+.65*Xt(i,22),0,Js),t.fill()}n.save(),n.globalAlpha*=.64+.16*Math.sin(e*.67),n.fillStyle=n.createPattern($r,"repeat"),n.fillRect(0,0,js,Yi),n.restore()}function Xt(n,e){let t=Math.sin(n*12.9898+e*78.233)*43758.5453;return t-Math.floor(t)}var r0=[];for(let[n,e,t]of[[14,20,3],[24,33,17]])for(let i=0;i<e;i++)for(let s=-1;s<n;s++)Xt(s+t,i+2)<.48||r0.push({x:(s+i%2*.43+.19)*js/n,y:(i+.16)*Yi/e,w:(.28+.22*Xt(s+t,i+21))*js/n,h:(.28+.21*Xt(s,i+t))*Yi/e,phase:Xt(s+t,i),threshold:.61+.2*Xt(i+t,s),strength:n===14?.45:.32});var a0=[];for(let n=0;n<13;n++)for(let e=0;e<9;e++)Xt(e+5,n)<.42||a0.push({x:(e+.18+.59*Xt(e,n+2))*js/9,y:(n+.22+.55*Xt(e,n+3))*Yi/13,nx:(Xt(e+3,n)-.5)*1.1,ny:(Xt(e+9,n)-.5)*1.1,size:4.5+5*Xt(e+1,n+1)});function o0(n,e,t,i,s){for(let r of a0){let a=r.nx+e*.57+.09-.06*Math.sin(i*.53),o=r.ny-t*.57-.15,l=(.29+.71*Math.exp(-11*(a*a+o*o)))*s*(.57+.43*Math.sin(i*.94+r.nx*16));if(l<.14)continue;let c=r.size*Math.sqrt(l);n.fillStyle="rgba(255,250,255,"+Math.min(1,l)+")",n.beginPath(),n.moveTo(r.x,r.y-c),n.quadraticCurveTo(r.x,r.y,r.x+c*.76,r.y),n.quadraticCurveTo(r.x,r.y,r.x,r.y+c),n.quadraticCurveTo(r.x,r.y,r.x-c*.76,r.y),n.quadraticCurveTo(r.x,r.y,r.x,r.y-c),n.fill()}}function l0(n,e,t,i){let s=-1.18*e-.84*t+.1*Math.sin(i*.5);for(let r of r0){let a=.5+.5*Math.cos(Js*(r.phase-s));if(a<=r.threshold)continue;let o=Math.abs(To*r.x+Ao*r.y-i0(e,t,i));if(o>=.31)continue;let l=Math.max(0,1-o/.31),c=Math.min(1,(a-r.threshold)/(.96-r.threshold))*r.strength*l;n.fillStyle=Nn(r.phase-e*1.2+t*.6,c),n.fillRect(r.x,r.y,r.w,r.h)}}function c0(n,e,t){for(let i=0;i<225;i++){let s=Xt(i,71),r=Xt(i,12)*js+3*Math.sin(e*.37+s*Js)+t*9,a=Yi*(1-(Xt(i,61)+e*(.002+.004*s))%1),o=.2+.48*(.5+.5*Math.cos(e*.87+s*Js))**2;n.fillStyle="rgba(223,235,249,"+o+")",n.beginPath(),n.arc(r,a,.7+1.1*s,0,Js),n.fill()}}var h0=[];for(let n=0;n<58;n++)for(let e=0;e<42;e++){if(Xt(e+7,n)<.78)continue;let t=Xt(e,n+33);h0.push({x:(e+.23+.54*Xt(e+51,n))/42,y:(n+.23+.54*Xt(e,n+82))/58,pick:t,color:["#88edff","#ff95ce","#ffdc96","#f5faff"][Math.floor(t*4)]})}function Wf(n,e,t,i,s,r,a){for(let o of h0){let l=Math.hypot((o.x-i.x)/i.rx,(o.y-i.y)/i.ry),c=.15+.85*Math.min(1,Math.max(0,(l-.62)/.52)),h=.5+.5*Math.cos(o.pick*Js-s*14+r*10+a*2.2);n.globalAlpha=c*(.14+.86*h**3);let u=e*(.074+.052*o.pick)/42;n.fillStyle=o.color,n.beginPath(),n.arc(o.x*e,o.y*t,u,0,Js),n.fill()}}var Eo=.11520000000000001,$i=.085,Qs=1/1.18;var wh=n=>Math.min(1,Math.max(0,n)),u0=(n,e,t)=>.213*n+.715*e+.072*t;function Xf(n){let e=document.createElement("canvas"),t=160,i=224;e.width=t,e.height=i;let s=e.getContext("2d",{willReadFrequently:!0});s.drawImage(n,0,0,t,i);let r=s.getImageData(0,0,t,i).data,a=new Uint8Array(t*i),o=new Int32Array(t*i),l=null;for(let c of[184,102]){for(let h=0;h<a.length;h++){let u=h*4,f=r[u],d=r[u+1],g=r[u+2],v=f-d,p=d-g;a[h]=r[u+3]>180&&f>c&&v>9&&v<90&&f-g>16&&p<.7*v+1&&p>-5}for(let h=0;h<a.length;h++){if(!a[h])continue;let u=t,f=0,d=i,g=0,v=1,p=0,m=0;o[0]=h,a[h]=0;let b=A=>{a[A]&&(a[A]=0,o[v++]=A)};for(let A=0;A<v;A++){let y=o[A],S=y%t,E=Math.floor(y/t);p+=S,m+=E,u=Math.min(u,S),f=Math.max(f,S),d=Math.min(d,E),g=Math.max(g,E),S>0&&b(y-1),S+1<t&&b(y+1),E>0&&b(y-t),E+1<i&&b(y+t)}let M=p/v/t,_=m/v/i;if(v<60||M<.15||M>.85||_<.1||_>.57||g-d>i*.4)continue;let w=Math.sqrt(v)*Math.exp(-((M-.48)**2/.13+(_-.32)**2/.12));if(l&&w<=l.score)continue;let C=Math.max(.057,Math.min(.205,(f-u+10)/(2*t))),T=Math.max(.044,Math.min(.12,(g-d+10)/(2*i)));l={x:(u+f)*.5/t,y:(d+.4*(g-d))/i,rx:C,ry:T,score:w}}if(l)break}return l||{x:.5,y:.31,rx:.082,ry:.057}}function f0(n,e){let t=n.width,i=n.height,s=n.getContext("2d",{willReadFrequently:!0});s.clearRect(0,0,t,i),s.drawImage(e,0,0,t,i);let r=s.getImageData(0,0,t,i),a=r.data,o=Xf(e),l=document.createElement("canvas");l.width=Math.min(32,t),l.height=Math.round(l.width*i/t),l.getContext("2d").drawImage(n,0,0,l.width,l.height),s.clearRect(0,0,t,i),s.drawImage(l,0,0,t,i);let c=s.getImageData(0,0,t,i).data,h=new Float32Array(t*i);for(let f=0;f<i;f++)for(let d=0;d<t;d++){let g=f*t+d,v=4*g,p=d/t,m=f/i,b=u0(c[v],c[v+1],c[v+2])/255;h[g]=1.3*Math.sin(5.7*p+1.35*Math.sin(4.6*m))+.97*Math.cos(5.2*m-2*p)+.49*b}let u=.064;for(let f=0;f<i;f++)for(let d=0;d<t;d++){let g=f*t+d,v=g*4,p=a[v+3];if(p===0)continue;let m=a[v],b=a[v+1],M=a[v+2],_=u0(m,b,M),w=d/t,C=f/i,T=h[g],A=T-Math.floor(T)-.5,y=Math.round(A/u+1.5);if(a[v+3]=0,y<0||y>3)continue;let S=h[f*t+Math.min(t-1,d+1)]-h[f*t+Math.max(0,d-1)],E=h[Math.min(i-1,f+1)*t+d]-h[Math.max(0,f-1)*t+d],F=Math.max(.0034,.5*Math.hypot(S,E*i/t)),B=(A-(y-1.5)*u)/F,O=t/640,Y=wh(1.08-Math.abs(B-.52*O)/(1.05*O+.42)),H=wh(1.04-Math.abs(B+.89*O)/(.87*O+.42)),te=Math.max(Y,H);if(!te)continue;let W=wh((.4+.48*Math.sin(12.1*w-8.4*C+.8*Math.sin(6.2*C)+Math.floor(T)*1.27)-.08*Math.abs(y-1.5))*2.1),Te=Math.hypot((w-o.x)/o.rx,(C-o.y)/o.ry),ge=W*(.15+.85*wh((Te-.62)/.52));if(ge<.018)continue;let V=(Y*(15+.17*Math.min(_,255-_))-H*(13+.2*_))/te,se=.5+.5*Math.sin(5.4*w+3.5*C+.48*y),xe=-40+80*se,J=48-18*se,Q=-(.213*xe+.072*J)/.715,be=.38+.53*Y/te;a[v]=m+V+be*xe,a[v+1]=b+V+be*Q,a[v+2]=M+V+be*J,a[v+3]=p*ge*te}return s.putImageData(r,0,0),o}var bn=640,Sn=896;function p0(n,e,t,i,s,r){let a=1/Qs;if(n.save(),n.translate(bn*((1-a)/2-e*$i*a),Sn*((1-a)/2-t*$i*a)),n.scale(a,a),!s&&r){n.save(),n.beginPath(),n.ellipse(r.x*bn,(r.y+.18)*Sn,bn*.24,Sn*.46,0,0,Math.PI*2),n.clip(),Wf(n,bn,Sn,r,e,t,i),n.restore();let l=new Path2D;l.rect(0,0,bn,Sn),l.moveTo((r.x+r.rx)*bn,r.y*Sn),l.ellipse(r.x*bn,r.y*Sn,r.rx*bn,r.ry*Sn,0,0,Math.PI*2),n.clip(l,"evenodd")}n.globalCompositeOperation="screen";let o=n.createLinearGradient(0,0,bn,Sn*.73);for(let l=0;l<=8;l++)o.addColorStop(l/8,Nn(l/8-e*1.6+t*.78+.09*Math.sin(i*.56),.18+.09*Math.sin(l*.73)**2));n.fillStyle=o,n.fillRect(0,0,bn,Sn),l0(n,e,t,i),n.globalAlpha*=.18,Sh(n,bh(n,e,t,i,.24)),n.restore()}function m0(n,e,t){let i=f0(e,n);if(!t)return{face:i};let s=document.createElement("canvas");s.width=e.width,s.height=e.height,s.getContext("2d").drawImage(n,0,0,e.width,e.height);let r=document.createElement("canvas");r.width=e.width,r.height=e.height;let a=document.createElement("canvas");a.width=160,a.height=224;let o=a.getContext("2d",{willReadFrequently:!0});o.drawImage(n,0,0,160,224);let l=o.getImageData(0,0,160,224),c=l.data,h=new Uint8ClampedArray(35840);for(let f=0;f<h.length;f++)h[f]=c[f*4+3];let u=(f,d)=>h[Math.min(223,Math.max(0,d))*160+Math.min(159,Math.max(0,f))];for(let f=0;f<224;f++)for(let d=0;d<160;d++){let g=(f*160+d)*4,v=u(d,f),p=Math.max(u(d-6,f-6),u(d+6,f-6),u(d-6,f+6),u(d+6,f+6)),m=Math.min(u(d-3,f),u(d+3,f),u(d,f-3),u(d,f+3)),b=Math.hypot((d/160-i.x)/i.rx,(f/224-i.y)/i.ry),M=.15+.85*Math.min(1,Math.max(0,(b-.62)/.52));c[g+3]=Math.max(p*(1-v/255),Math.max(0,v-m))*M}return o.putImageData(l,0,0),{face:i,mask:e,silhouette:s,reflection:r,starMask:a,ctx:r.getContext("2d")}}function d0(n,e,t,i,s){let{silhouette:r,reflection:a,ctx:o}=e,l=r.width,c=r.height;o.globalCompositeOperation="copy",o.drawImage(r,t*.35,i*.35),o.globalCompositeOperation="destination-out",o.drawImage(r,-t*.65,-i*.65),o.globalCompositeOperation="source-in",o.fillStyle=s,o.fillRect(0,0,l,c),n.drawImage(a,0,0,bn,Sn)}function g0(n,e,t,i,s){let{mask:r,reflection:a,ctx:o}=e,l=r.width,c=r.height,h=.84+.64*t+.34*i+.23*Math.sin(s*.45),u=1.1/l,f=.62/c,d=u*u+f*f,g=(h-.49)/d,v=(h+.49)/d,p=o.createLinearGradient(g*u,g*f,v*u,v*f);p.addColorStop(0,"rgba(0,0,0,.15)"),p.addColorStop(.36/.98,"#000"),p.addColorStop(.62/.98,"#000"),p.addColorStop(1,"rgba(0,0,0,.15)"),o.globalCompositeOperation="copy",o.drawImage(r,0,0),o.globalCompositeOperation="destination-in",o.fillStyle=p,o.fillRect(0,0,l,c),n.save(),n.globalAlpha*=.36,n.drawImage(a,0,0,bn,Sn),n.restore();let m=-1.97-s*.33+t*2.6+i*1.7,b=Math.max(1,l*.0033),M=Math.cos(m)*b,_=Math.sin(m)*b;d0(n,e,M,_,"#e5edf67a"),d0(n,e,-M,-_,"#eadcdb4f"),o.clearRect(0,0,l,c),o.save(),o.globalCompositeOperation="source-over",Wf(o,l,c,e.face,t,i,s),o.restore(),o.globalCompositeOperation="destination-in",o.drawImage(e.silhouette,0,0),n.drawImage(a,0,0,bn,Sn),o.clearRect(0,0,l,c),o.save(),o.globalCompositeOperation="source-over",o.scale(l/bn,c/Sn),c0(o,s,t),o0(o,t,i,s,1.05),o.restore(),o.globalCompositeOperation="destination-in",o.drawImage(e.starMask,0,0,l,c),n.drawImage(a,0,0,bn,Sn)}var hi=640,ui=896,v0="M51 71H147Q153 71 158 67L182 48Q186 45 192 45H509L528 61H585Q608 61 608 84V780Q608 795 596 804L568 825H488L468 846H66Q32 846 32 811V104Q32 89 42 79Z",x0=["#708aa7","#69b6c4","#fbfdff"],ys,er,Kr,y0;function qf(n,e,t,i,s,r){let a=n.createLinearGradient(e,t,i,s);for(let[o,l]of r)a.addColorStop(o,l);return a}function Th(n,e,t,i){n.strokeStyle=t,n.lineWidth=i,n.stroke(e)}function j2(){let n=x0.map(()=>new Path2D),e=new Path2D("M-1.2 0Q-1.2 -4.3 1.4 -7.5Q3.6 -10.5 5.1 -11Q3.5 -7.5 2.5 -3.8L0.8 4.8Q0.1 7.1 -1.6 8.2Z");for(let[t,i,s,r,a]of[[101,18,0,16,5.1],[332,24,0,25,5],[625,168,90,22,5.4],[621,451,90,32,5.6],[534,871,180,21,5.3],[239,868,180,22,5.1],[15,632,-90,24,5.6],[17,283,-90,25,5.2]]){let o=new DOMMatrix().translate(t,i).rotate(s);for(let l=0;l<r;l++){let c=l/(r-1),h=Math.sin(Math.PI*c),u=(l-(r-1)*.5)*a,d=o.translate(u,2.5*Math.sin(c*Math.PI*2)).rotate(25*(c-.5)).scale(.9,.35+.76*h);n[l%7<3?1:0].addPath(e,d),n[2].addPath(e,d.translate(1.9,-.3).scale(.5,.93))}}return n}function Ah(){if(ys)return ys;ys=document.createElement("canvas"),ys.width=hi*2,ys.height=ui*2;let n=ys.getContext("2d");n.scale(2,2);let e=new Path2D(v0);Kr=new Path2D(e),Kr.rect(0,0,hi,ui),n.save(),n.clip(Kr,"evenodd"),n.fillStyle=qf(n,0,0,hi*.94,ui*.67,[[0,"#d2e8ed"],[.21,"#f2f6f6"],[.44,"#d7e2ed"],[.64,"#edf3f6"],[.81,"#ccdee4"],[1,"#f0f5f4"]]),n.fillRect(0,0,hi,ui),n.fillStyle=qf(n,0,0,hi,ui,[[0,"#ffffffd9"],[.5,"#9db7c461"],[1,"#e6f6f9aa"]]),n.fill(new Path2D("M0 0H198L174 10H37L9 36V323L0 339Z M640 896H440L461 886H600L630 859V609L640 588Z"));let t=qf(n,0,0,hi,ui*.74,[[0,"#8299a7"],[.28,"#b7cbd2"],[.48,"#f5faf9"],[.69,"#91a6b8"],[1,"#b6cbd1"]]);return Th(n,e,t,9),Th(n,e,"#f4fafb",4),Th(n,e,"#5b7384",1.6),n.restore(),y0=j2(),ys}function Yf(){if(er)return er;Ah(),er=document.createElement("canvas"),er.width=hi,er.height=ui;let n=er.getContext("2d");return n.clip(Kr,"evenodd"),y0.forEach((e,t)=>{n.fillStyle=x0[t],n.fill(e)}),er}function _0(n,e,t,i){Ah(),n.save(),n.clip(Kr,"evenodd"),n.drawImage(ys,0,0,hi,ui);let s=i*ps;for(let[r,a]of Ef.entries()){let o=r===0?.95:.79+.16*Math.abs(e);n.fillStyle=bh(n,e,t,s,a.outer,a.center,o,a.inner),n.fillRect(0,0,hi,ui)}Sh(n),n.globalCompositeOperation="screen",n.globalAlpha*=.1,n.drawImage(Yf(),0,0,hi,ui),n.restore(),n.save(),n.clip(Kr,"evenodd"),Th(n,new Path2D(v0),"#f4f6ffb0",3),n.strokeStyle="#fff9",n.lineWidth=1.8,n.strokeRect(.9,.9,hi-1.8,ui-1.8),s0(n,i),n.restore()}function Eh(n,e){let t=Math.floor(n),i=Math.floor(t/e),s=(t+1)%e===0?n-t:0;return{current:i||e===1?String(i%10):"",next:String((i+1)%10),offset:s}}var ln="#120e20",Ki="#251e3d",Ci="#f2f0f7",Bn="#d6d2e6",Ut="#ffc800",M0="#fff000",rn="#6d38ff",Ch="#e62e8a",tr=["#f5b800","#e6324b","#2b66ff",Ch],nr=[Bn,"#c8baf1","#8a5cff","#d0a6ff",Ut],Zr={hit:"#ffb800",dodge:rn,skill:Ch,critical:Ut,burn:tr[1]};var T0=["N","R","SR","SSR","UR"],$f=["#cbd1dc","#b7d4e7","#38eadc","#cf9bff","#e1fa51"],Q2=["\u65E5\u5E38\u4E0E\u5FAE\u5149","\u534E\u5F69\u793C\u88C5","\u5F02\u754C\u6B66\u88C5","\u4E56\u79BB\u4E0E\u79D8\u85CF"],jr={saber:"\u7834\u950B",caster:"\u9B54\u5BFC",shielder:"\u91CD\u88C5",ranger:"\u6E38\u4FA0",ex:"\u4E56\u79BB"},eM=["#caff18","#ff6f8c","#35efff","#c39aff"],Fe=640,Qe=896,Qt="#0a0c10",nd="#191d24",Kf="#cfd6e2",On="#f4f6fa",Zf="#ccff00",tM="#00f0ff",A0='"Deck Display","Bahnschrift","Arial","Microsoft YaHei","PingFang SC",system-ui,sans-serif',Ih='"Cascadia Mono","Consolas","SFMono-Regular",monospace';function Ro(n){let e=String(n.name||"\u95EA\u5361"),t=n.formPrefix||e.match(/^([^·]+型)·/)?.[1]||"",i=t&&e.startsWith(t)?e.slice(t.length).replace(/^·/,""):"";return{prefix:t,name:n.characterName||i||e}}function Tt(n){return Math.max(0,T0.indexOf(n?.rarity))}function fi(n){let e=2166136261;for(let t of String(n))e=Math.imul(e^t.charCodeAt(0),16777619);return e>>>0}function ir(n=871){return()=>(n=Math.imul(n,1664525)+1013904223>>>0,n/4294967296)}function cn(n,e){let t=document.createElement("canvas");return t.width=n,t.height=e,t}function kt(n,e,t,i,s,r){n.fillStyle=e,n.fillRect(t,i,s,r)}function wn(n,e,t){n.fillStyle=t,n.beginPath(),n.moveTo(e[0],e[1]);for(let i=2;i<e.length;i+=2)n.lineTo(e[i],e[i+1]);n.closePath(),n.fill()}function qn(n,e,t,i,s,r,a=12){wn(n,[e+a,t,e+i,t,e+i-a,t+s,e,t+s],r)}function sr(n,e,t=700,i=A0){n.font=t+" "+e+"px "+i}function Rt(n,e,t,i,s,r=On,a={}){sr(n,s,a.weight??800,a.mono?Ih:A0),n.fillStyle=r,n.textAlign=a.align??"left",n.textBaseline="alphabetic",a.width?n.fillText(String(e??""),t,i,a.width):n.fillText(String(e??""),t,i)}function S0(n,e,t){let i=[],s="";for(let r of String(e??""))(r===`
`||s&&n.measureText(s+r).width>t&&!/[，。！？、；：”’）]/u.test(r))&&(i.push(s),s="",r===`
`)||(s+=r);return s&&i.push(s),i}function E0(n,e,t,i,s,r){let a,o;do{if(sr(n,s,r),a=S0(n,e,t),o=s*1.27,a.length*o<=i||s<=12)break;s--}while(s>0);if(a.length===2&&!String(e).includes(`
`)&&n.measureText(a[1]).width<t*.32){let l=n.measureText(String(e)).width,c=S0(n,e,Math.min(t,l*.59));c.length===2&&(a=c)}return{lines:a,step:Math.min(o,i/Math.max(1,a.length))}}function C0(n,{lines:e,step:t},i,s,r,a){n.fillStyle=a,n.textAlign="left",n.textBaseline="top",e.forEach((o,l)=>n.fillText(o,i,s+l*t,r)),n.textBaseline="alphabetic"}function R0(n,e,t,i,s,r,a,o,l=500){C0(n,E0(n,e,s,r,a,l),t,i,s,o)}function Co(n,e,t,i,s,r,a){let o=ir(r),l=[],c=0;for(let h=0;h<32;h++){let u=1+Math.floor(o()*4),f=1+Math.floor(o()*2);l.push([c,u]),c+=u+f}n.fillStyle=a;for(let[h,u]of l)n.fillRect(e+h*i/c,t,u*i/c,s)}function nM(n,e,t,i,s,r,a=17){n.save(),n.beginPath(),n.rect(e,t,i,s),n.clip();for(let o=-s;o<i+s;o+=a)qn(n,e+o,t,a*.52+s*.36,s,r,s*.36);n.restore()}function P0(n,e,t,i,s,r,a=13){n.fillStyle=r;for(let o=0;o*a<s;o++)for(let l=0;l*a<i;l++){let c=l*a+o%2*a*.5,h=.8+2.3*(1-c/i);n.beginPath(),n.arc(e+c,t+o*a,Math.max(.6,h),0,Math.PI*2),n.fill()}}function Jf(n,e,t,i,s){let r=n.createLinearGradient(e,t,e+i,t+s);for(let[a,o]of[[0,"#666e7a"],[.21,"#f0f4fb"],[.34,"#a3acb9"],[.48,"#737b87"],[.51,"#d9dfe7"],[.73,"#f4f6fa"],[1,"#79828f"]])r.addColorStop(a,o);return r}function iM(n,e,t){kt(n,nd,0,0,Fe,Qe),wn(n,[0,40,368,0,150,678,0,724],"#292f38"),wn(n,[640,190,640,850,251,896],"#101317");let i=ir(e);for(let s=0;s<64;s++){let r=i()*Fe;kt(n,"rgba(226,233,246,.055)",r,0,.7,Qe)}P0(n,13,89,208,459,"#e1e8f51a",16),qn(n,35,462,111,9,t,4)}function I0(n,e,t,i,s,r=!0){n.save(),n.translate(e,t),n.scale(i,i);let a=[0,62,51,0,226,0,175,62,113,62,148,20,118,20,84,62],o=[41,152,92,89,151,89,117,132,147,132,181,89,267,89,215,152];r&&(n.translate(5,7),wn(n,a,Qt),wn(n,o,Qt),n.translate(-5,-7)),wn(n,a,s),wn(n,o,s),wn(n,[23,89,40,69,236,69,219,89],Zf),n.restore()}function jf(n,e,t,i,s,r,a=.24){if(!e?.width||!e.height)return;let o=Math.max(s/e.width,r/e.height),l=s/o,c=r/o;n.drawImage(e,(e.width-l)*.5,(e.height-c)*a,l,c,t,i,s,r)}function sM(n,e,t,i,s,r){let a=Math.min(s/e.width,r/e.height),o=e.width*a,l=e.height*a;n.drawImage(e,t+(s-o)/2,i+(r-l)/2,o,l)}function L0(n,e,t,i,s,r,a,o,l="left"){if(t==null||Number.isInteger(t)){Rt(n,e,i,s,r,a,{mono:!0,width:o,align:l});return}let c=String(Math.ceil(t)).length;sr(n,r,800,Ih);let h=Math.min(n.measureText("0").width,o/c),u=l==="right"?i-c*h:i;n.save(),n.beginPath(),n.rect(u,s-r*.82,c*h,r),n.clip(),n.fillStyle=a,n.textAlign="center",n.textBaseline="alphabetic";for(let f=0;f<c;f++){let{current:d,next:g,offset:v}=Eh(t,10**(c-f-1)),p=u+(f+.5)*h,m=s-v*r;n.fillText(d,p,m,h),v&&n.fillText(g,p,m+r,h)}n.restore()}function Ph(n,e,t,i,s,r=!1,a){let o=String(a==null?t??0:Math.ceil(a));sr(n,48,800,Ih);let l=Math.min(132,n.measureText(o).width),c=49,h=r?24:11,u=i-(c+h+l)/2;qn(n,u,s-28,c,29,nd,5),Rt(n,e,u+c/2,s-7,16,On,{mono:!0,align:"center"}),r&&Wi(n,u+c+12,s-15,9,"#f7e4ff"),L0(n,t??0,a,u+c+h,s+2,48,r?Po(n,u,s):On,l)}function rM(n,e,t){kt(n,"#5c636d",0,797,Fe,99),kt(n,Tt(e)===1?"#141921":"#0b0b0c",0,800,Fe,85),kt(n,"#929ba7",319,812,2,56),kt(n,"#171a1f",309,823,22,33),Co(n,303,831,34,15,878,"#747b87"),t||(Ph(n,"ATK",e.atk,161,853),Ph(n,"HP",e.hp,479,853)),kt(n,Qt,0,885,Fe,11)}function Po(n,e,t){let i=n.createLinearGradient(e,t-28,e+85,t+6);for(let[s,r]of[[0,"#ffffff"],[.29,"#c8e5ff"],[.5,"#fffdf6"],[.66,"#f4d8fa"],[.79,"#f8f9ff"],[1,"#ffe6be"]])i.addColorStop(s,r);return i}function Lh(n,e,t,i=!1){let s=Math.min(5,Math.max(0,Number(e.breaks)||0)),r=t<2?617:Fe-(t===4?45:31),a=t<2?85:86,o=t<2?31:16,l=t<2?8:5.8,c=t<2?7:5.8;n.save();for(let h=0;h<5;h++){let u=r-(4-h)*o;n.beginPath(),n.moveTo(u,a-c),n.lineTo(u+l,a),n.lineTo(u,a+c),n.lineTo(u-l,a),n.closePath(),h<s?(n.fillStyle=i?Po(n,u-28,a):t>=3?"#ffe1a8":"#e2edf9",s===5&&(n.shadowColor=i?"#daa6ff":t>=3?"#ffe1a8":"#b8d4ef",n.shadowBlur=Math.max(2,3*Math.abs(n.getTransform().a))),n.fill(),n.strokeStyle=i?"#fcf5ff":"#ffffffaa",n.lineWidth=.8):(n.strokeStyle="#abbacd99",n.lineWidth=1.45),n.stroke()}n.restore()}var Qf=14,D0=5;function id(n,e,t,i){let s=t<2,r=t===4?45:32,a=s?123:r,o=s?666:798,l=s?53:44,h=(s?479:Fe-r*2-180)-(i?Qf*2+D0:0);sr(n,l,900);let u=n.measureText(e).width,d=s&&(u>580||i&&e.includes(`
`))?E0(n,e,h,65,40,850):null,g=d?n.measureText(d.lines[0]||"").width:u,v=d?Math.max(...d.lines.map(p=>n.measureText(p).width)):u;return{x:a,y:o,size:l,width:h,wrapped:d,inkWidth:Math.min(v,h),end:a+Math.min(g,h)}}function Dh(n,e,t,i,s=On,r=id(n,e,t,i)){let{x:a,y:o,size:l,width:c,wrapped:h}=r;return h?C0(n,h,a,613,c,s):Rt(n,e,a,o,l,s,{weight:900,width:c}),r}function sd(n,e,t,i,s){if(t===0||!e.isFoil||s<.96)return;let r=lh(i,fi(e.id));if(r<0)return;let a=Ro(e).name,o=id(n,a,t,!0);if(!o.inkWidth)return;let l=o.x+(1.84*r-.42)*o.inkWidth,c=o.inkWidth*.34,h=t<2?641:771.5,u=n.createLinearGradient(l-c,h-c*.24,l+c,h+c*.24);for(let[f,d]of[[0,"#66efff00"],[.22,"#66efff"],[.38,"#fff5c4"],[.52,"#c280ff"],[.76,"#ff87c7"],[1,"#ff87c700"]])u.addColorStop(f,d);Dh(n,a,t,!0,u,o)}function U0(n,e,t){return(i,s,r,a,o=1)=>{i.drawImage(n,0,0,Fe,Qe),sd(i,e,t,a,o)}}function aM(n,e,t,i){let s=Math.max(0,Math.min(1,(i-.86)/.11));if(!s)return;let{end:r}=id(n,Ro(e).name,t,!0),a=r+D0+Qf*.75,o=t<2?628:767,l=Qf*(1+Math.sin(Math.PI*s)*.13),c=n.createLinearGradient(a-l*.72,o-l,a+l*.72,o+l);for(let[h,u]of[[0,"#96f7ff"],[.27,"#c2eeff"],[.5,"#fffaf3"],[.71,"#ffd8fb"],[.86,"#d5a2f8"],[1,"#ffe3a3"]])c.addColorStop(h,u);n.save(),n.globalAlpha*=s,Wi(n,a,o,l,c),n.restore()}function ed(n,e,t,i,s=!1,r){if(s){sr(n,29,800,Ih);let a=Math.min(93,n.measureText(String(e)).width);Wi(n,t-a-11,i-10,6,"#f3dfff")}L0(n,e??0,r,t,i+2,29,s?Po(n,t-76,i):On,s?93:100,"right")}function oM(n,e,t,i,s,r){let[a,o]=s,l=i>=.48;if(i>=.96&&e.isFoil){let c=t===4?Fe-45:Fe-24;qn(n,c-91,95,91,16,Po(n,c-88,104),4),Rt(n,"\u2726 \u95EA / KIRA",c-45,107,12,Qt,{mono:!0,align:"center",width:80})}if(aM(n,e,t,i),i>=.96&&e.breaks>=5&&Lh(n,e,t,!0),t<2)Ph(n,"ATK",a,161,853,l,r?.atk),Ph(n,"HP",o,479,853,l,r?.hp);else{let c=Fe-(t===4?45:32);ed(n,a,c,803,l,r?.atk),ed(n,o,c,840,l,r?.hp)}}function rd(n,e,t,i,s){let r=s?.level??e.breaks,a=s?[s.atk,s.hp]:[$s(e,"atk",i),$s(e,"hp",i)],o={...e,breaks:r};oM(n,o,t,e.isFoil?i:0,a,s?.statRoll),e.revealInk&&!(e.isFoil&&i>=.96&&r===5)&&Lh(n,o,t)}function F0(n,e,t,i,s){if(!(i<=0)){if(n.save(),Ti(n,Fe,Qe,i),t===1){let r=n.createLinearGradient(0,0,Fe,Qe*.76);r.addColorStop(0,"#a7c9ed99"),r.addColorStop(.32+.19*Math.sin(s*.63),"#f2ddffb0"),r.addColorStop(1,"#d4f4ff62"),n.strokeStyle=r,n.lineWidth=5,n.strokeRect(3,3,Fe-6,Qe-6)}if(t!==2&&t!==0){let r=ir(fi(e.id)%541+62);for(let a=0;a<(t===4?9:14);a++){let o=Fe*(.04+.92*r()),l=r(),c=1.2+2.2*r(),h=114+(l+s*(t===4?.033:.016))%1*570;t>=3&&o>182&&o<452&&h<435||(n.globalAlpha=.27+.52*(.5+.5*Math.sin(a*3.4+s)),Wi(n,o,h,c,["#f9e1ff","#c6efff","#fff6ca"][a%3]))}}n.restore(),_o(n,Fe,Qe,i)}}function N0(n,e,t,i){let s=Math.min(1.6,t/Fe),{height:r,hudHeight:a,strips:o,nameStrip:l}=li(e),c=cn(Math.round(Fe*s),Math.round(r*s)),h=c.getContext("2d"),u=[0,1],f=Math.round(a*c.height/r);if(n.isFoil){h.save(),h.scale(c.width/Fe,c.height/r),h.translate(0,-l.offset);let{x:v,inkWidth:p}=Dh(h,Ro(n).name,e,!0);u=[v,p],h.restore()}let d;function g(v,p){let m=p?[p.atk,p.hp]:[$s(n,"atk",v),$s(n,"hp",v)],b=p?.level??n.breaks,M=p?.statRoll,_=[b,...m,M&&Math.round(M.atk*16),M&&Math.round(M.hp*16),v>=.48,v>=.96,Math.round(Math.max(0,Math.min(1,(v-.86)/.11))*20)].join(":");if(d===_)return!1;d=_,h.resetTransform(),h.clearRect(0,0,c.width,f);for(let{start:w,end:C,offset:T}of o)h.save(),h.setTransform(c.width/Fe,0,0,c.height/r,0,0),h.beginPath(),h.rect(0,w-T,Fe,C-w),h.clip(),h.translate(0,-T),rd(h,n,e,v,p),h.restore();return!0}return g(i),{canvas:c,paint:g,nameSpan:u}}function Uh(n,e=!1,t=e?"#667184":Po(n,8,18)){Wi(n,7,11,5.5,t),Rt(n,"KIRA EDITION",17,15,12,t,{mono:!0,width:99})}function lM(n,e,t){let i=t===1?"#758293":"#fafafa",s=t===1?2:9;n.strokeStyle=i,n.lineWidth=s,n.strokeRect(s/2,s/2,Fe-s,Qe-s),t===0&&Fm(n),e.revealInk||Lh(n,e,t)}function cM(n,e,t,i,s,r){let a=Tt(e),o=fi(e.id||e.name),l=$f[a],c=Number(e.seriesId)||1;if(Nm(n,e,a,r),t?dh(n,t):I0(n,172,234,1.1,"#667079"),e.artStatus==="pending"){kt(n,e.previewUrl?"#08323d40":"#071b28bb",0,0,Fe,608);for(let g=110;g<572;g+=11)kt(n,"rgba(19,236,246,.15)",0,g,Fe,1);let f=Math.round(Math.max(0,Math.min(1,Number(e.artProgress)||0))*100),d=442-f*2.8;kt(n,"#11e8ff65",0,d-10,Fe,10),kt(n,"#b5ffff",0,d,Fe,2),qn(n,30,454,250,59,Qt),Co(n,56,466,96,22,o,Zf),Rt(n,f+"%",253,489,27,tM,{mono:!0,align:"right"}),Rt(n,"\u663E\u5F71\u4E2D",59,506,12,On)}wn(n,[0,0,311,0,286,66,0,66],On),Co(n,20,14,75,33,o,Qt),Rt(n,"SERIES 0"+c,106,27,13,nd,{mono:!0}),Rt(n,e.number||"\u2014",105,52,24,Qt,{mono:!0,width:154}),wn(n,[493,0,640,0,640,99,461,99],Qt),a===0&&(qn(n,493,11,132,62,"#e7e7e7",17),Rt(n,"N",558,59,46,Qt,{align:"center",weight:900})),Bm(n,a),a===0&&wn(n,[0,592,166,592,209,563,537,563,564,539,640,539,640,545,568,545,540,569,212,569,169,598,0,598],l);let{prefix:h,name:u}=Ro(e);if(qn(n,24,607,88,65,"#2a303a",11),i?sM(n,i,27,594,82,82):Rt(n,jr[e.classId]||"\u7279\u6B8A",69,646,25,On,{align:"center"}),h){sr(n,17,800);let f=Math.min(190,Math.max(69,n.measureText(h).width+22));qn(n,126,587,f,25,l,6),Rt(n,h,137,605,16,Qt,{width:f-21})}Dh(n,u,a,e.isFoil),kt(n,"#424a56",31,683,577,2),kt(n,Zf,31,683,43,3),Rt(n,"SKILL",33,716,15,Kf,{mono:!0}),Rt(n,e.skillName||"\u2014",106,719,29,On,{width:489,weight:850}),R0(n,e.skillEffect,32,735,576,55,22,"#e0e5ec"),rM(n,e,s||e.revealInk),a===1&&fh(n,Jf(n,0,Qe,Fe,-Qe)),lM(n,e,a)}function hM(n,e,t){let i=tr[e-1];iM(n,93+e,i),kt(n,Jf(n,-94,-70,940,990),0,0,Fe,Qe),wn(n,[0,47,543,47,380,739,0,837],Qt),t?jf(n,t,9,89,622,720,0):I0(n,94,281,1.68,Jf(n,0,0,311,182)),wn(n,[0,681,179,681,211,652,640,652,640,864,0,864],Qt),qn(n,24,687,132,25,i,7),Rt(n,"SERIES 0"+e,39,706,18,Qt,{mono:!0}),Rt(n,Q2[e-1],26,771,59,On,{width:529,weight:900}),Rt(n,"05 CARDS",33,810,21,Kf,{mono:!0}),Co(n,425,786,179,28,e*79,Kf),kt(n,M0,0,0,Fe,91),n.strokeStyle="#391498",n.lineWidth=5,n.strokeRect(2.5,2.5,Fe-5,86),kt(n,Qt,0,86,Fe,5),nM(n,14,18,83,36,Qt,15),Rt(n,"\u6495\u5F00",117,53,30,Qt),Rt(n,"TEAR   >>>",602,52,24,Qt,{mono:!0,align:"right"});for(let s=7;s<Fe;s+=19)kt(n,Qt,s,72,9,4);kt(n,"#acb4bf",0,827,Fe,69);for(let s=2;s<Fe;s+=7)kt(n,s%2?"#7d8794":"#d4dce5",s,832,2,61)}var td=class{constructor(){this.images=new Map}get(e){if(!e)return Promise.resolve(null);if(this.images.has(e))return this.images.get(e);let t=new Image;t.crossOrigin="anonymous",t.decoding="async";let i=new Promise(s=>{t.onload=()=>s(t),t.onerror=()=>{this.images.get(e)===i&&this.images.delete(e),s(null)}});return t.src=e,this.images.set(e,i),this.images.size>48&&this.images.delete(this.images.keys().next().value),i}dispose(){this.images.clear()}};function B0(n,e,t){n.owned&&n.id&&n.cutoutUrl&&e===n.cutoutUrl&&Tt(n)<=2&&!Zs(t)?.transparent&&window.dispatchEvent(new CustomEvent("holo-cutout-needed",{detail:{cardId:n.id}}))}function uM(n,e){let t=1.2432432432432432;n.save(),n.translate(e-45*t,27),n.scale(t,t),n.transform(1,0,-Math.tan(Math.PI/18),1,0,0);let i=n.createLinearGradient(-3.1,6.6,48.1,30.4);i.addColorStop(0,"#8cf2e7"),i.addColorStop(.5,"#e7b7ff"),i.addColorStop(1,"#f0ff79"),kt(n,i,0,0,45,37);let s=new Path2D("M11.1 11.5H13.6V21.2Q13.6 24.1 16.1 24.1Q18.6 24.1 18.6 21.2V11.5H21.1V21.4Q21.1 26.7 16.1 26.7Q11.1 26.7 11.1 21.4Z M24.1 11.5H29.5Q34.6 11.5 34.6 16.1Q34.6 19 31.7 20.2L34.8 26.4H32.0L29 20.8H26.6V26.4H24.1Z M26.6 13.8V18.3H29.4Q32 18.3 32 16.1Q32 13.8 29.4 13.8Z");for(let[r,a]of[[-.68,"#397bd2"],[.68,"#c96643"],[0,"#161a1e"]])n.save(),n.translate(r,0),n.fillStyle=a,n.fill(s,"evenodd"),n.restore();n.restore()}var Jr;function fM(){if(Jr)return Jr;Jr=cn(Fe,Math.ceil(Qe*.22));let n=Jr.getContext("2d"),e=Jr.height,t=n.createLinearGradient(0,0,0,e);for(let[s,r]of[[0,0],[.32,.48],[.86,.88],[.91,.84],[.99,0]])t.addColorStop(s,`rgba(10,12,15,${r})`);n.fillStyle=t,n.fillRect(0,0,Fe,e);let i=n.createLinearGradient(0,0,Fe,0);for(let[s,r]of[[.018,0],[.061,1],[.939,1],[.982,0]])i.addColorStop(s,`rgba(0,0,0,${r})`);return n.globalCompositeOperation="destination-in",n.fillStyle=i,n.fillRect(0,0,Fe,e),Jr}function w0(n,e,t){let i=t===4?45:32,s=Fe-i,r="#e5ff00",a=fi(e.id||e.name);if(t===4)n.drawImage(fM(),0,Qe*.78,Fe,Qe*.22);else{let c=n.createLinearGradient(0,Qe*.78,0,Qe);c.addColorStop(0,"rgba(10,12,15,0)"),c.addColorStop(.32,"rgba(10,12,15,.48)"),c.addColorStop(1,"rgba(10,12,15,.88)"),kt(n,c,0,Qe*.78,Fe,Qe*.22)}if(qn(n,i-5,29,154,37,"#0a0c10b8",8),Co(n,i+8,41,36,12,a,"#e9edf2"),Rt(n,e.number||"\u2014",i+53,55,17,On,{mono:!0,width:85}),t===4)uM(n,s+4);else if(t===3)Rt(n,"SSR",s-38,60,30,"#23152b",{align:"center",weight:900,mono:!0});else{let c=n.createLinearGradient(0,24,22,83);for(let[h,u]of[[0,"#ffffff"],[.38,$f[t]],[.48,"#858996"],[.56,"#f7f4ed"],[1,$f[t]]])c.addColorStop(h,u);qn(n,s-84,27,88,46,t===2?"#102026d9":c,13),Rt(n,T0[t],s-38,60,30,t===2?"#d7fff5":Qt,{align:"center",weight:900,mono:!0})}e.revealInk||Lh(n,e,t),t===3&&qn(n,i-11,724,s-i+22,140,"#bcd7d916",12),n.save(),n.shadowColor="#040509",n.shadowBlur=5;let{prefix:o,name:l}=Ro(e);Rt(n,[o,jr[e.classId]].filter(Boolean).join("  /  "),i,751,16,r,{width:295}),Dh(n,l,t,e.isFoil),Rt(n,e.skillName||"",i,831,23,On,{width:s-i-176}),R0(n,e.skillEffect||"",i,843,s-i-174,31,16,"#ebeff4",600);for(let[c,[h,u]]of[["ATK",e.atk],["HP",e.hp]].entries()){let f=803+c*37;Rt(n,h,s-145,f,15,r,{mono:!0}),!e.isFoil&&!e.revealInk&&ed(n,u,s,f)}e.artStatus==="pending"&&Rt(n,"\u663E\u5F71 "+Math.round(100*(e.artProgress||0))+"%",i,93,17,On,{mono:!0}),n.restore(),t===2&&(n.strokeStyle="#a8dbd666",n.lineWidth=1.3,n.strokeRect(2,2,Fe-4,Qe-4))}function dM(n,e){kt(n,"#0e141c",0,0,Fe,Qe);let t=n.createRadialGradient(402,302,9,402,302,640);t.addColorStop(0,e+"a3"),t.addColorStop(1,e+"03"),kt(n,t,0,0,Fe,Qe),n.lineWidth=1,n.strokeStyle="#dff4fc2e",n.beginPath();for(let i=-680;i<=Fe;i+=49)n.moveTo(i,0),n.lineTo(i+670,Qe);for(let i=55;i<Qe;i+=55)n.moveTo(0,i),n.lineTo(Fe,i);n.stroke(),wn(n,[0,107,130,0,308,0,0,374],e+"42"),wn(n,[0,513,483,0,506,0,0,560],"#caf9fa26"),P0(n,6,248,145,410,"#e5f6ff51",11)}function Rh(n){let e=n.getContext("2d");return e.imageSmoothingQuality="high",e.setTransform(n.width/Fe,0,0,n.height/Qe,0,0),e}function pM(n,e,t,i,s){let r=Tt(e),a=Math.max(1,Math.min(4,Number(e.seriesId)||1)),o=(V=t)=>cn(V,Math.ceil(V*Qe/Fe)),l=i==="layers",c=i==="inspect-front",h="./assets/series-"+a+".webp",u=e.artUrl||"",f=!e.artLayout&&(e.artStatus==="ready"||u.includes("/game-media/")),d=e.artLayout==="scene"||f||r===3&&e.previewUrl&&e.artLayout!=="layered",g=r===2||!d,v=u===h?"":u,p=g?e.sceneSubjectUrl||e.cutoutUrl||(!e.artLayout||r===2?v:""):"",m=r===2?"":e.previewUrl||(e.artLayout||d?u:h),b=eM[a-1],M=Math.min(t,2048),_=r===4?Math.min(Math.max(2048,t),Math.ceil(M*(1+2*.216)/(1+2*.06))):M,w=l||c||r>=3?{hud:o(),subject:p?o(_):cn(1,1),subjectFoil:r===4?p?o(Math.min(640,M)):cn(1,1):null,ssrGuide:r===3?Jm():null,scene:r>2||c?o(M):null,accentColor:b}:null,C=l?w.hud:o();w&&w0(Rh(w.hud),e,r);let T=!0,A=null,y=null,S=null,E=null,F=null,B=null,O={x:.5,y:.25},Y=fi(e.id);function H(V){r===4&&y&&!y.transparent?jf(V,y.image,0,0,Fe,Qe,.12):r===2?Zm(V,Fe,Qe,b,Y):A?jf(V,A,0,0,Fe,Qe,.12):dM(V,b),r===3&&y&&!y.transparent&&kf(V,y,35,30,Fe-70,Qe*1.02)}function te(V){if(!y||r===3&&!y.transparent)return;if(r===4){if(y.transparent){let xe=.06,J=Qe*.03;Dm(V,y,-Fe*xe,J,Fe*(1+2*xe),Qe*(1+xe)-J)}return}let se=y.transparent?0:35;kf(V,y,se,30,Fe-2*se,Qe*1.02)}function W(V,se=0,xe=0,J=0,Q=1,be){if(r===4){let fe=(1-Qs)/(2*$i);se=Math.max(-fe,Math.min(fe,se)),xe=Math.max(-fe,Math.min(fe,xe))}if(V.save(),V.beginPath(),V.rect(0,0,Fe,Qe),V.clip(),w?.scene)if(r===4){let fe=1/Qs;V.drawImage(w.scene,Fe*((1-fe)/2-se*$i*fe),Qe*((1-fe)/2-xe*$i*fe),Fe*fe,Qe*fe)}else if(r===3&&y?.transparent){let fe=Math.min(.04,Math.max(-.04,se*.04)),ke=Math.min(.04,Math.max(-.04,xe*.04));V.drawImage(w.scene,Fe*fe,Qe*ke,Fe,Qe)}else{let fe=r===2?7:0;V.drawImage(w.scene,-fe*(1+se),-fe*(1+xe),Fe+2*fe,Qe+2*fe)}else H(V);r===2?(Gf(V,Fe,Qe,b,Y,se,xe),e.isFoil&&Q>0&&(V.save(),Ti(V,Fe,Qe,Q),Gf(V,Fe,Qe,b,Y,se,xe,!0),V.restore())):r===4?(p0(V,se,xe,J,y?.transparent,w.featureCenter),_0(V,se,xe,J)):(n0(V,J,se,xe,O),e0(V,se,xe,J)),V.save(),r===2&&y?.transparent&&(V.shadowColor=b,V.shadowOffsetX=2+3*se,V.shadowOffsetY=-2-3*xe,V.shadowBlur=3),y&&(r===4?(V.translate(Fe*(Eo*se-.216),Qe*(Eo*xe-.216)),V.scale(1+2*.216,1+2*.216),V.save(),V.shadowColor="rgba(41,43,66,.24)",V.shadowBlur=w.subject.width*.009,V.shadowOffsetX=(.007-se*.024)*V.canvas.width,V.shadowOffsetY=(.009-xe*.024)*V.canvas.height,V.drawImage(w.subject,0,0,Fe,Qe),V.restore(),S&&g0(V,S,se,xe,J)):r===3&&y.transparent?(V.shadowColor="#ddbb7f",V.shadowBlur=2,V.drawImage(w.subject,-Fe*se*.02,-Qe*xe*.02,Fe,Qe)):w?V.drawImage(w.subject,0,0,Fe,Qe):te(V)),V.restore(),r===3&&t0(V,J,se),w?V.drawImage(w.hud,0,0,Fe,Qe):w0(V,e,r),e.isFoil&&F0(V,e,r,Q,J),(e.isFoil||e.revealInk)&&rd(V,e,r,Q,be),sd(V,e,r,J,Q),V.restore()}function Te(){if(w){if(w.accentColor=b,w.hasSubject=!!y?.transparent,w.scene&&H(Rh(w.scene)),y){let V=Rh(w.subject);if(V.clearRect(0,0,Fe,Qe),V.save(),r===4){let se=1/(1+2*.216);V.scale(se,se),V.translate(Fe*.216,Qe*.216)}te(V),r===4&&y.transparent&&E!==y&&(S=m0(w.subject,w.subjectFoil,!l),w.featureCenter=S.face,E=y),V.restore()}if(r===4&&!w.hasSubject&&(!p||y)&&(y||A)&&F!==(y||A)&&(w.featureCenter=Xf(w.scene),F=y||A),r===3){let V=y||A,se=y?.transparent?null:A;V&&(V!==F||se!==B)&&(O=jm(w.ssrGuide,y?.transparent?w.subject:w.scene,!!y?.transparent),F=V,B=se)}}l||W(Rh(C))}Te(),p&&n.get(p).then(async V=>{if(!T)return;B0(e,p,V);let se=Zs(V);if(!se&&r===2&&v&&v!==p&&(se=Zs(await n.get(v))),r>=3&&!se?.transparent&&e.cutoutUrl&&e.cutoutUrl!==p){let xe=Zs(await n.get(e.cutoutUrl));xe?.transparent&&(se=xe)}!T||!se||(y=se,b=y?.accent||b,Te(),s())}),r>2&&n.get(m||h).then(async V=>{!V&&T&&e.previewUrl&&u&&(V=await n.get(u)),!V&&T&&m!==h&&(V=await n.get(h)),!(!T||!V)&&(A=V,Te(),s())});let ge=c||r>=3&&!l?W:i==="front"&&e.isFoil?U0(C,e,r):null;return{canvas:C,layers:w,drawPaper:ge,dispose(){T=!1}}}function k0(){let n=new td,e,t=new Map,i=new Map;return{anisotropy:1,detailWidth:1024,tableWidth:512,backMask(s){return t.has(s)||t.set(s,Wm(s)),t.get(s)},sheet(s,r={},a=1024,o=()=>{}){let l=["front","layers","inspect-front","webgl-front"].includes(s),c=Math.max(128,Math.round(a));if(l&&!r.mystery&&Tt(r)>=2)return pM(n,r,c,s,o);let h=Tt(r),u=!!(l&&!r.mystery&&r.isFoil),f=s==="inspect-front",d=h===0&&u,g=s==="webgl-front"&&(h===1||d)&&!r.mystery,v=u&&(f||s==="webgl-front");if(l&&(s=r.mystery?"hidden":"front"),s==="back"||s==="hidden"){let O=s==="hidden"||r.mystery?0:Tt(r),Y=i.get(O);if(!Y||Y.width<c){Y=cn(c,Math.ceil(c*Qe/Fe));let H=Y.getContext("2d",{alpha:!1});H.scale(Y.width/Fe,Y.height/Qe),Gm(H,O),i.set(O,Y)}return{canvas:Y,dispose(){}}}let p=cn(c,Math.ceil(c*Qe/Fe)),m=p.getContext("2d",{alpha:!1}),b=Math.min(c,1024),M=()=>cn(b,Math.round(b*Qe/Fe)),_=g||d?M():null,w=null,C=null,T=!0,A=null,y=null,S=Math.max(1,Math.min(4,Number(r.seriesId)||1));function E(O,Y,H,te,W=0,Te=0){if(d&&H>0){let ge=Math.round((W*.93-Te*.46)*640);if(C!==ge){w??=M();let V=w.getContext("2d");V.setTransform(w.width/Fe,0,0,w.height/Qe,0,0),V.clearRect(0,0,Fe,Qe),mh(V,W,Te),V.globalCompositeOperation="destination-in",V.drawImage(_,0,0,Fe,Qe),V.globalCompositeOperation="source-over",C=ge}O.save(),Ti(O,Fe,Qe,H),O.drawImage(w,0,0,Fe,Qe),O.restore()}u&&F0(O,r,h,H,Y),rd(O,r,h,H,te)}let F=()=>{if(T)if(m.setTransform(p.width/Fe,0,0,p.height/Qe,0,0),s==="pack")hM(m,S,A);else{let O=Zs(A);h===0&&(e??=hh(m)),cM(m,r,O,y,u,e),_&&(d?km(_,O,r.artStatus==="pending"):Of(_,O,r.artStatus==="pending",g),C=null),u&&!v&&E(m,0,1)}};if(F(),s==="pack"||s==="front"){let O="./assets/series-"+S+".webp",Y=r.artUrl!==O?r.artUrl:"",H=s==="pack"?"./assets/street/series-"+S+".png":r.cutoutUrl||Y,te=()=>{T&&(F(),o())};n.get(H).then(async W=>{T&&s==="front"&&B0(r,H,W),!W&&T&&s==="front"&&Y&&Y!==H&&(W=await n.get(Y)),T&&W&&(A=W,te())}),s==="front"&&jr[r.classId]&&n.get("./assets/street/"+r.classId+".png").then(W=>{T&&W&&(y=W,te())})}let B=f&&(h===1||u||r.revealInk)?(O,Y,H,te,W=1,Te)=>{if(O.drawImage(p,0,0,Fe,Qe),h===1){_||(_=M(),w=M(),Of(_,Zs(A),r.artStatus==="pending",!1));let ge=Math.round(-Y*474+H*245);ge!==C&&(Om(_,w,ge),C=ge),O.drawImage(w,0,0,Fe,Qe)}(u||r.revealInk)&&E(O,te,W,Te,Y,H),sd(O,r,h,te,W)}:u&&!v?U0(p,r,h):null;return{canvas:p,spotPlate:g?_:null,drawPaper:B,dispose(){T=!1,_=w=null}}},dispose(){i.clear(),t.clear(),n.dispose(),e=null}}}var mM=12963029,gn=(n=0,e=0,t=0)=>new N(n,e,t),lt=Yc.clamp,en=Yc.lerp,qt=n=>n*n*(3-2*n),zn=Math.PI*2;function Io(n,e,t){let i=new Vi,s=-n/2,r=-e/2;return i.moveTo(s+t,r),i.lineTo(s+n-t,r),i.quadraticCurveTo(s+n,r,s+n,r+t),i.lineTo(s+n,r+e-t),i.quadraticCurveTo(s+n,r+e,s+n-t,r+e),i.lineTo(s+t,r+e),i.quadraticCurveTo(s,r+e,s,r+e-t),i.lineTo(s,r+t),i.quadraticCurveTo(s,r,s+t,r),i}function O0(){let n=cn(256,256),e=n.getContext("2d"),t=ir(1654);e.fillStyle="#929292",e.fillRect(0,0,256,256);for(let s=0;s<256;s++){let r=Math.floor(95+t()*90);e.fillStyle="rgb("+[r,r,r].join(",")+")",e.fillRect(0,s,256,1);for(let a=0;a<4;a++)e.fillStyle="rgba(255,255,255,.13)",e.fillRect(t()*256,s,4+t()*28,1)}let i=new Oi(n);return i.wrapS=i.wrapT=wr,i.repeat.set(2,2),i}function z0(n,e){n.traverse(t=>{for(let i of[].concat(t.material||[]))for(let s of[...Object.values(i),...Object.values(i.uniforms||{}).map(r=>r.value)])s?.userData?.sharedCardBack||s?.isTexture&&!s.isRenderTargetTexture&&s.anisotropy!==e&&(s.anisotropy=e,s.needsUpdate=!0)})}function Qr(n=mM,e=.28){return new _n({color:n,metalness:.78,roughness:e})}function Ot(n,e,t,i=0,s=0,r=0){let a=new Bt(e,t);return a.position.set(i,s,r),n.add(a),a}function ad(n,e,t,i,s,r,a=0,o=0,l=0,c=.025,{curveSegments:h=7,bevelSegments:u=3}={}){let f=new Fs(Io(e,t,s),{depth:i,bevelEnabled:c>0,bevelSegments:u,steps:1,bevelSize:c,bevelThickness:c,curveSegments:h});f.translate(0,0,-i*.5);let d=Ot(n,f,r,a,o,l);return d.castShadow=!0,d.receiveShadow=!0,d}function rr(n,e,t,i=1){let s=[];for(let l of e)for(let c=1;c<l.length;c++)s.push(...l[c-1],...l[c]);let r=new bt;r.setAttribute("position",new ot(s,3));let a=new os({color:t,transparent:i<1,opacity:i,depthWrite:!1}),o=new Ua(r,a);return n.add(o),o}function od(n,e,t,i,s=0,r=0){return Io(n,e,t).getPoints(10).map(a=>[a.x+s,a.y+r,i])}function ea(n){let e=new Set,t=new Set,i=new Set;n.traverse(s=>{if(s.geometry&&e.add(s.geometry),s.material)for(let r of[].concat(s.material))t.add(r);s.userData.cancelPrint?.(),s.userData.disposeTarget?.(),s.isInstancedMesh&&s.dispose()});for(let s of t)if(!s.userData.sharedCardBack){for(let r of Object.values(s))r?.isTexture&&i.add(r);for(let r of Object.values(s.uniforms||{}))r?.value?.isTexture&&i.add(r.value);s.dispose()}for(let s of e)s.dispose();for(let s of i)s.userData.sharedCardBack||s.dispose();n.clear()}function V0(n){let e=new Ls;e.background=new je(5923436);let t=[[-5,2,4,5,8,1,16777215,3.8],[4,2,3,1.4,7,1,14086143,3.7],[2,-4,4,7,.7,.7,13953018,1.7],[-2,6,-2,6,2,3,15069183,1.9],[0,0,-5,8,8,1,4607576,.8]];for(let[r,a,o,l,c,h,u,f]of t)Ot(e,new Mi(l,c,h),new Ft({color:new je(u).multiplyScalar(f)}),r,a,o);let i=new Gr(n),s=i.fromScene(e,.025,.1,35);return i.dispose(),ea(e),s}function H0(n,e,t){let o=t-.012,l=[[n/2-t,e/2-t],[-n/2+t,e/2-t],[-n/2+t,-e/2+t],[n/2-t,-e/2+t]],c=[];l.forEach(([M,_],w)=>{for(let C=0;C<=24;C++){let T=(w+C/24)*Math.PI/2;c.push([M,_,Math.cos(T),Math.sin(T)])}});let h=[0,0,.02],u=[.5,.5],f=[];for(let[M,[_,w,C,T]]of c.entries()){let A=_+o*C,y=w+o*T;h.push(A,y,.02),u.push(.5+A/(n-2*.012),.5+y/(e-2*.012)),f.push(0,M+1,(M+1)%c.length+1)}let d=new bt;d.setAttribute("position",new ot(h,3)),d.setAttribute("uv",new ot(u,2)),d.setIndex(f),d.computeVertexNormals();let g=[],v=[],p=[];function m(M,_){let w=_/8*Math.PI/2,C=_===8?0:Math.cos(w),T=Math.sin(w),A=o+.012*C,y=M*(.02-.012*(1-T)),S=g.length/3;for(let[E,[F,B,O,Y]]of c.entries()){if(g.push(F+A*O,B+A*Y,y),v.push(C*O,C*Y,T*M),S===0)continue;let H=S-c.length+E,te=S-c.length+(E+1)%c.length;p.push(H,te,H+c.length,te,te+c.length,H+c.length)}}for(let M=8;M>=0;M--)m(-1,M);for(let M=0;M<=8;M++)m(1,M);let b=new bt;return b.setAttribute("position",new ot(g,3)),b.setAttribute("normal",new ot(v,3)),b.setIndex(p),{face:d,rim:b}}var G0=`
${sh}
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
  float frameTime=uTime*${ps};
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
`;var W0=`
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
`;var X0=`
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
  breathTime *= ${ps};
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
`,q0=`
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
`,Y0=q0+Yr+Em+`
uniform sampler2D face;
uniform sampler2D spotPlate;
#if CARD_RANK == 0
${ph}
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
`,$0=q0+Yr+Am+`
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
${$m}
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
${W0}
#elif CARD_RANK == 4
${G0}
#endif

#if CARD_RANK == 4
vec2 subjectUV() {
  // Every pass samples the same moving silhouette, including shadow and outer glints.
  vec2 shift=clamp(subjectProjection*${3.6.toFixed(1)}+uTilt*${Eo},-${.216},${.216});
  return (trimUV+shift+${.216})/(1.+2.*${.216});
}
vec4 urLayer(vec2 p) {
#if UR_LAYER == 0
  // Limit travel, not the sampled UV: an edge-on view never repeats the outer texel row.
  const float crop=${Qs}, bleed=(1.-crop)*.5;
  vec2 travel=clamp((p-trimUV)*crop-uTilt*${$i},-bleed,bleed);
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
`;var K0=`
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
  float run=(corner.x+corner.y-${gs.start.toFixed(1)})/${gs.span.toFixed(1)};
#if BACK_LEVEL == 2
  float flowPhase=run-uTime*${gs.silverRate}-quadrant*${gs.stagger};
#else
  float flowPhase=1.-run-uTime*${gs.goldRate}-quadrant*${gs.stagger};
#endif
  float head=studioStrip(flowPhase,.036), tail=studioStrip(flowPhase+.044,.062);
  metal+=rail*(flash*.82*head+face*.28*tail)*(.55+.45*float(BACK_DETAIL));
  return mix(original,metal,tool.a);
}
`;var Z0=`
${sh}
float perimeterGlint(vec2 centered, float t) {
  float turns = atan(centered.y,centered.x+.000001)/6.2831853;
  return pow(abs(cos(6.2831853*(turns-t*.135))),19.);
}
`,vM=`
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
`,xM=`
uniform sampler2D baseMap, backMaskMap;
uniform sampler2D kiraBackPrint;
uniform float uFoilCue;
uniform float uTime, uRarityLevel;
varying vec2 printUV, uTilt;
${Yr}
#if BACK_LEVEL == 0
${ph}
#endif
const float TAU = 6.28318530718;
#if BACK_LEVEL == 4
${Z0}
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
${Im}
#endif
#if BACK_LEVEL == 2 || BACK_LEVEL == 3
${K0}
#endif
#if BACK_LEVEL == 4
${gm}
${vm}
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
`;function cd(n,e){let t=new Pr(n.data,n.width,n.height,En);return t.flipY=!0,t.minFilter=Wn,t.magFilter=xn,t.generateMipmaps=!0,t.anisotropy=e,t.needsUpdate=!0,t}function J0(n,e,t,i,s,r,a){return new xt({name:"CardBackHoloShader",defines:{BACK_LEVEL:i,BACK_DETAIL:Number(r)},uniforms:{baseMap:n,backMaskMap:{value:e},kiraBackPrint:{value:t},...a&&{machiningMap:{value:a}},uRarityLevel:{value:i},uTime:s,uIsFoil:{value:0},uFoilSweep:{value:1},uFoilCue:{value:0}},vertexShader:vM,fragmentShader:xM,toneMapped:!1})}function j0(n,e,t,i,s){n.onBeforeCompile=r=>{r.uniforms.uBackTime=e.uTime,r.uniforms.uIsFoil=e.uIsFoil,r.uniforms.uFoilSweep=e.uFoilSweep,r.uniforms.uBackSize={value:new Ee(i,s)},r.vertexShader=`varying vec2 vBackCoord; varying vec3 vBackView; uniform vec2 uBackSize;
`+r.vertexShader,r.vertexShader=r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vBackCoord=vec2(-position.x,position.y)/uBackSize;
      vec3 e=normalize(-modelViewMatrix[3].xyz);
      vBackView=vec3(-dot(e,normalize(modelViewMatrix[0].xyz)),dot(e,normalize(modelViewMatrix[1].xyz)),-dot(e,normalize(modelViewMatrix[2].xyz)));`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
      varying vec2 vBackCoord; varying vec3 vBackView; uniform float uBackTime;
      #define KIRA_CLOCK uBackTime
      #define KIRA_UR ${+(t===4)}
      ${Yr}
      ${t===4?Z0:""}`),r.fragmentShader=r.fragmentShader.replace("#include <metalnessmap_fragment>",`
      #include <metalnessmap_fragment>
      float rimSlash;
      float rimCoat=kiraSweepMask(vec2(-vBackCoord.x,vBackCoord.y)+.5,rimSlash);
      roughnessFactor=mix(roughnessFactor,.18,rimCoat);
      metalnessFactor=mix(metalnessFactor,.94,rimCoat);
    `),r.fragmentShader=r.fragmentShader.replace("#include <opaque_fragment>",`
      float back=smoothstep(-.04,.30,vBackView.z);
      float studio=dot(outgoingLight,vec3(.2126,.7152,.0722));
      #if KIRA_UR == 1
      float edgeTime=uBackTime*mix(${ps},1.,back);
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
      #include <opaque_fragment>`)},n.customProgramCacheKey=()=>"card-kira-bevel-"+t}function Zi(n,e,t=!1){let i=new Oi(n);return i.colorSpace=t?oi:on,i.premultiplyAlpha=t,i.anisotropy=e.anisotropy||1,i.minFilter=Wn,i.magFilter=xn,i}function ud(n,e){let t=n.userData.cancelPrint;n.userData.cancelPrint=()=>{t?.(),e.dispose()}}function yM(n,e,t,i,s=1024){let r,a=e.sheet(t,i,s,()=>{r&&(r.needsUpdate=!0)});return ud(n,a),r=Zi(a.canvas,e),r}function ig(n,e){let t=new Map,i={value:0},s=cn(232,44),r=s.getContext("2d");r.scale(2,2),Uh(r);let a=Zi(s,n,!0);return{time:i,material(o,l,c){let h=o.mystery?0:Tt(o),{canvas:u}=n.sheet("back",o,h>=3?l:Math.min(l,2048)),f=t.get(h);if(f?.baseMap.value.image!==u){let v=Zi(u,n);if(h>=3&&(v.anisotropy=e),v.userData.sharedCardBack=!0,f)f.baseMap.value.dispose(),f.baseMap.value=v;else{let p=h===4?qm():h>=2?Xm(h):null;f={baseMap:{value:v},mask:cd(n.backMask(h),v.anisotropy),machining:p?cd(p,v.anisotropy):null,materials:[]},h===3&&(f.mask.userData.sharedCardBack=!0,f.machining.userData.sharedCardBack=!0),t.set(h,f)}}let d=Number(h>=2&&c),g=f.materials[d];return g||(g=J0(f.baseMap,f.mask,a,h,i,d,f.machining),g.userData.sharedCardBack=!0,f.materials[d]=g),g},dispose(){for(let{baseMap:o,mask:l,machining:c,materials:h}of t.values()){for(let u of h)u?.dispose();o.value.dispose(),l.dispose(),c?.dispose()}t.clear(),a.dispose()}}}var Q0,eg;function _M(n,e,t,i,s,r){let a={uTime:{value:0},uRarityLevel:{value:i},flash:{value:0},seed:{value:fi(t.id)%113},coating:{value:t.coating||0},uIsFoil:{value:+(!t.mystery&&!!t.isFoil)},uFoilSweep:{value:r},uStatPulse:{value:0},uFusionFlash:{value:0},uAscendProgress:{value:0},uMaxArrival:{value:+!!t.isMaxBreakNow},uRevealInk:{value:+!!t.revealInk},uNameSpan:{value:new Ee(0,1)},uKiraArrival:{value:0},kiraPrint:{value:null}};if(a.uIsFoil.value||t.revealInk){let o=N0(t,i,s,r);a.uNameSpan.value.fromArray(o.nameSpan);let l=Zi(o.canvas,e,!0);a.kiraPrint.value=l,n.userData.paintFoil=(c,h)=>{o.paint(c,h)&&(l.needsUpdate=!0)}}if(i<2)if(t.mystery)a.face=e.cardBacks.material(t,s,!1).uniforms.baseMap;else{let o=e.sheet("webgl-front",t,s,()=>{a.face.value.needsUpdate=!0,a.spotPlate&&(a.spotPlate.value.needsUpdate=!0)});ud(n,o),a.face={value:Zi(o.canvas,e)},o.spotPlate&&(a.spotPlate={value:Zi(o.spotPlate,e,!0)})}else{let o=[],l=new je,c=e.sheet("layers",t,s,()=>{for(let u of o)u.needsUpdate=!0;if(l.set(c.layers.accentColor),i===4&&c.layers.featureCenter){let{x:u,y:f,rx:d,ry:g}=c.layers.featureCenter;a.uFeatureCenter.value.set(u,1-f,d,g)}i>=3&&(a.uSeparateSubject.value=Number(c.layers.hasSubject))});ud(n,c);let h=(u,f,d)=>{let g=Zi(f,e,d);o.push(g),a[u]={value:g}};if(l.set(c.layers.accentColor),a.accent={value:l},h("hud",c.layers.hud,!0),h("subject",c.layers.subject,!0),i>=3&&(h("scenePrint",c.layers.scene),a.uSeparateSubject={value:Number(c.layers.hasSubject)}),i===3&&h("ssrRegistration",c.layers.ssrGuide,!0),i===4){let u=c.layers.featureCenter||{x:.5,y:.3,rx:.082,ry:.057};a.uFeatureCenter={value:new Lt(u.x,1-u.y,u.rx,u.ry)},h("subjectFoil",c.layers.subjectFoil,!0),Q0??=Zi(Ah(),e,!0),a.bezelPrint={value:Q0.clone()},eg??=Zi(Yf(),e,!0),a.bezelEtching={value:eg.clone()}}}return new xt({name:["Printed Card","Printed Card","Printed Card","Champagne Violet Relief","Holographic Diffraction Foil"][i],defines:{CARD_RANK:i},uniforms:a,vertexShader:X0,fragmentShader:i<2?Y0:$0})}function or(n,e={},{printWidth:t=n.detailWidth,backFacing:i=!1,fullBack:s=!0,sweep:r=1,foilCue:a=!1}={}){let o=new wt,l=1.55,c=2.17,h=.065,u=e.mystery?0:Tt(e),f=u===0?{color:2434860,metalness:0,roughness:.93}:u===1?{color:6911365,metalness:.76,roughness:.46}:{color:14278375,metalness:.83,roughness:.37},d=new ls({...f,clearcoat:u===0?0:.33,clearcoatRoughness:.32,iridescence:u===3?.56:0,iridescenceIOR:1.42,iridescenceThicknessRange:[150,465]}),{face:g,rim:v}=H0(l,c,h);Ot(o,v,d).castShadow=!0;let p=_M(o,n,e,u,t,r),{uIsFoil:m,uFoilSweep:b}=p.uniforms;if((u>=2||m.value)&&j0(d,p.uniforms,u,l,c),u===4){let w=[-.045,0,.028,.042],C=["Scene","Bezel","Character Glints","Foreground and HUD"];w.forEach((T,A)=>{let y=A===0?p:new xt({vertexShader:p.vertexShader,fragmentShader:p.fragmentShader,uniforms:p.uniforms,transparent:!0,depthWrite:!1});y.name="UR "+C[A],y.defines={CARD_RANK:4,UR_LAYER:A,UR_DEPTH:T.toFixed(3)},Ot(o,g,y,0,0,T).castShadow=A===1})}else Ot(o,g,p).castShadow=!0;let M=Ot(o,g,d);M.quaternion.set(0,1,0,0),M.castShadow=!0;function _(){M.material=n.cardBacks.material(e,t,s),M.onBeforeRender=()=>{let w=M.material;w.uniforms.uIsFoil.value=m.value,w.uniforms.uFoilSweep.value=b.value,w.uniforms.uFoilCue.value=Number(a),w.uniformsNeedUpdate=!0}}return!s&&!i&&!e.mystery?o.userData.mountBack=_:_(),o.userData.surface=p.uniforms,o.userData.card=e,o}function Fh(n,e){let t=n?.userData.surface.uFoilSweep;!t||t.value===e||(t.value=e,n.userData.paintFoil?.(e))}var tg=new N,MM=new N;function sg(n,e,t){t.getWorldPosition(tg),n.traverseVisible(i=>{let s=i.userData;if(s.surface){let r=s.surface,a=r.uRarityLevel.value===0&&r.uFoilSweep.value>=1&&!(r.uKiraArrival.value>0&&r.uKiraArrival.value<1);r.uTime.value=a?0:e}s.mountBack&&i.worldToLocal(MM.copy(tg)).z<0&&(s.mountBack(),delete s.mountBack)})}var bM=2.18,SM=3.31,ar=.894;function hd(n,e){return 1-Math.abs(n*e%1*2-1)}function ta(n,e,t){let i=n*2-1,s=e*2-1,r=Math.max(0,1-Math.abs(e-ar)/.014),a=i*(bM*.5-.021*(1-s*s)-r*.048),o=Math.min(e,1-e),l=e===1?hd(n,43)*.045:e===0?-hd(n,43)*.032:0,c=Math.max(0,1-Math.abs(e-ar)/.012)*(hd(n,28)*.023+Math.sin(n*14)*.01),h=s*SM*.5+l+c,u=Math.pow(Math.max(0,Math.sin(Math.PI*n)*Math.sin(Math.PI*e)),.57),f=1-Math.min(1,Math.exp(-o*27)),d=Math.exp(-Math.pow((Math.abs(i)-.76-.092*Math.sin(9*e+t))*14,2))*.044,g=Math.exp(-Math.pow((Math.abs(i)-.48-.38*Math.cos(5*e))*19,2))*.028,v=Math.sin(e*58+Math.cos(i*19))*Math.pow(Math.abs(i),2.7)*.018,p=Math.max(0,1-o/.084),m=.008*Math.cos(n*Math.PI*108),b=.025+p*m+(1-p)*(u*.201-(d+g-v)*f);return[a,h,t*Math.max(.012,b)]}function ng(n,e,t){let s=Math.max(10,Math.round((e-n)*94)),r=[],a=[],o=[];for(let c=0;c<=s;c++)for(let h=0;h<=129;h++){let u=h/129,f=n+(e-n)*c/s;r.push(...ta(u,f,t)),a.push(t>0?u:1-u,f)}for(let c=0;c<s;c++)for(let h=0;h<129;h++){let u=c*130+h,f=u+1,d=u+129+1,g=d+1;t>0?o.push(u,f,d,f,g,d):o.push(u,d,f,f,d,g)}let l=new bt;return l.setAttribute("position",new ot(r,3)),l.setAttribute("uv",new ot(a,2)),l.setIndex(o),l.computeVertexNormals(),l}function wM(n,e){let t=[],i=[];function s(o){let l=t.length/3;o.forEach(([c,h])=>t.push(...ta(c,h,1),...ta(c,h,-1)));for(let c=0;c+1<o.length;c++){let h=l+c*2;i.push(h,h+1,h+2,h+1,h+3,h+2)}}for(let o of[0,1])s(Array.from({length:65},(l,c)=>[o,n+(e-n)*c/64]));for(let o of[n,e])o!==ar&&s(Array.from({length:130},(l,c)=>[c/129,o]));let r=e===ar?-1:1;for(let o of[1,-1]){let l=t.length/3;for(let c=0;c<=129;c++){let[h,u,f]=ta(c/129,ar,o);if(t.push(h,u,f,h,u+r*.045,f*.83),c<129){let d=l+c*2;i.push(d,d+1,d+2,d+1,d+3,d+2)}}}let a=new bt;return a.setAttribute("position",new ot(t,3)),a.setIndex(i),a.computeVertexNormals(),a}function Nh(n,e){let t=new wt,i=new wt,s=new wt;t.add(i,s);let r=yM(t,n,"pack",{seriesId:e}),a=new ls({map:r,color:16777215,metalness:.47,roughness:.31,clearcoat:.79,clearcoatRoughness:.22,iridescence:.28,iridescenceIOR:1.48,iridescenceThicknessRange:[170,455]}),o=new ls({map:r,color:16777215,metalness:.27,roughness:.34,clearcoat:.46,emissive:2760192,emissiveIntensity:.42}),l=new ls({color:12897495,metalness:.89,roughness:.31,clearcoat:.3,side:sn}),c=new _n({color:2567217,metalness:.74,roughness:.3});for(let[h,u,f,d]of[[i,0,ar,a],[s,ar,1,o]]){let g=Ot(h,ng(u,f,1),d);g.castShadow=!0,Ot(h,ng(u,f,-1),l),Ot(h,wM(u,f),l)}ad(i,1.93,.026,.16,.011,c,0,1.18,0,.003);for(let h of[.033,.963]){let u=[];for(let f=0;f<54;f++){let d=(f+.5)/54,g=ta(d,h-.026,1),v=ta(d,h+.025,1);g[2]+=.002,v[2]+=.002,u.push([g,v])}rr(h>.5?s:i,u,h>.5?13933312:6910850,.44)}return ad(i,.145,2.55,.018,.015,c,.17,-.09,-.206,.006),{pack:t,lower:i,strip:s}}var Lo=new N;function Yn(n,e,t,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Lo.copy(e),Lo[i]=0,Lo.normalize();let c=.5*a/(a+o),h=1-Lo.angleTo(n)/l;return Math.sign(Lo[t])===1?h*c:o/(a+o)+c+c*(1-h)}var Bh=class extends Mi{constructor(e=1,t=1,i=1,s=2,r=.1){if(s=s*2+1,r=Math.min(e/2,t/2,i/2,r),super(1,1,1,s,s,s),s===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new N,l=new N,c=new N(e,t,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,d=h.length/6,g=new N,v=.5/s;for(let p=0,m=0;p<h.length;p+=3,m+=2)switch(o.fromArray(h,p),l.copy(o),l.x-=Math.sign(l.x)*v,l.y-=Math.sign(l.y)*v,l.z-=Math.sign(l.z)*v,l.normalize(),h[p+0]=c.x*Math.sign(o.x)+l.x*r,h[p+1]=c.y*Math.sign(o.y)+l.y*r,h[p+2]=c.z*Math.sign(o.z)+l.z*r,u[p+0]=l.x,u[p+1]=l.y,u[p+2]=l.z,Math.floor(p/d)){case 0:g.set(1,0,0),f[m+0]=Yn(g,l,"z","y",r,i),f[m+1]=1-Yn(g,l,"y","z",r,t);break;case 1:g.set(-1,0,0),f[m+0]=1-Yn(g,l,"z","y",r,i),f[m+1]=1-Yn(g,l,"y","z",r,t);break;case 2:g.set(0,1,0),f[m+0]=1-Yn(g,l,"x","z",r,e),f[m+1]=Yn(g,l,"z","x",r,i);break;case 3:g.set(0,-1,0),f[m+0]=1-Yn(g,l,"x","z",r,e),f[m+1]=1-Yn(g,l,"z","x",r,i);break;case 4:g.set(0,0,1),f[m+0]=1-Yn(g,l,"x","y",r,e),f[m+1]=1-Yn(g,l,"y","x",r,t);break;case 5:g.set(0,0,-1),f[m+0]=Yn(g,l,"x","y",r,e),f[m+1]=1-Yn(g,l,"y","x",r,t);break}}};var TM={saber:"caster",caster:"shielder",shielder:"ranger",ranger:"saber"},AM='Consolas,"Courier New",monospace',No='"Arial Black","Microsoft YaHei",Arial,sans-serif',yt={x:-.08,y:.5,z:-.12,pitch:-.2,yaw:.54,roll:.25,scale:1.4,widthScale:1.14},di=new N(0,0,1).applyEuler(new Ln(yt.pitch,yt.yaw,yt.roll)),lr={width:6.4,y:-2.16},Uo=1.16,na={yaw:-.31,z:.86},EM=[{x:-4.83,y:-.55,z:-2.22,roll:.2,yaw:.17,scale:.95},{x:-3.15,y:-.01,z:-1.78,roll:.19,yaw:.18,scale:1.03},{mounted:!0,x:yt.x-.07,y:yt.y+.07,z:1,roll:yt.roll,yaw:yt.yaw+na.yaw,scale:yt.scale*Uo},{x:3.02,y:.89,z:-1.68,roll:.28,yaw:.16,scale:1.06},{x:4.7,y:.91,z:-2.18,roll:.26,yaw:.14,scale:.94}];function ia(n,e){return EM[2+n-Math.floor(e/2)]}function Bo(n){return{width:n>=4?12.2:n>=2?8.9:7.4,height:6.38}}function ko(n,e={}){let t=n.filter(c=>c.side==="player"),i=n.filter(c=>c.side!=="player"),s=!!(e.preview||!i.length),r=[...n],a=(c,h)=>({id:"sealed-"+c+h,key:"sealed-"+c+h,side:c,mystery:!0,name:c==="player"?"\u5F85\u7F16\u961F":"\u6311\u6218\u8005",seriesId:1,rarity:"N",artIndex:0});if(s&&(t.length||r.push(a("player",0)),!i.length)){let c=ua(e.mode)?3:1;for(let h=0;h<c;h++)r.push(a("enemy",h))}let o=r.filter(c=>c.side==="player"),l=r.filter(c=>c.side!=="player");return r.map((c,h)=>{let u=c.side==="player"?-1:1,f=u<0?o:l,d=f.indexOf(c);if(!s&&r.length>6){let g=h<4,v=h%4;return{f:c,x:(v-1.5)*1.91*(g?1:-1),y:(g?-1:1)*(1.08+Math.sin(Math.PI*v/3)*.14),z:.3,scale:.83,roll:(v-1.5)*(g?.034:-.034),yaw:.025*(v-1.5)}}return f.length===1||d===0?{f:c,x:u*(f.length===1?2.05:1.83),y:.14,z:.53,scale:f.length===1?1.4:1.2,roll:u*.055,yaw:-u*.19}:{f:c,x:u*(d===1?3.03:3.58),y:d===1?.54:-.64,z:-.54-d*.13,scale:.83,roll:u*(d===1?.09:.16),yaw:-u*.29}})}function kh(n,e){return ua(e)?["player","enemy"].map(t=>n.find(i=>i.side===t)).filter(Boolean):n}function Oh(n,e){return e?{width:n>2?3:1.84,height:4.67}:{width:n>2?4.6:3.46,height:2.43}}function zh(n,e,t){let i=n.filter(({f:r})=>e.includes(r.key)).sort((r,a)=>r.x-a.x||r.y-a.y),s=0;return n.map(r=>{let a=i.indexOf(r);if(a>=0){let c=a===0?-1:1;return{...r,x:c*(t?.095:.84),y:t?-c*1.135:0,z:.17,scale:1,yaw:-c*.05,roll:c*.026}}let o=s%2===0?-1:1,l=Math.floor(s++/2);return{...r,x:o*(t?1.16:1.96),y:(1-l)*(t?.93:.77),z:-.22,scale:t?.35:.3,yaw:0,roll:0}})}function sa(n,e){let t=n?.f,i=e?.f;if(!t?.classId||!i?.classId||t.mystery||i.mystery)return{top:"VS",bottom:"\u5BF9\u624B\u5F85\u63ED\u6653",active:!1};let s=n.x>e.x||n.x===e.x&&n.y>e.y,r=jr[t.classId],a=jr[i.classId],o=t.classId==="ex"?1.1:TM[t.classId]===i.classId?1.25:1,l=o+(o>1&&t.advantageBonus||0);return{top:s?a+" \u2190 "+r:r+" \u2192 "+a,bottom:(l>1?"\u514B\u5236  \xD7":"\u4F24\u5BB3  \xD7")+l.toFixed(2),active:l>1}}function ag(n){let e=new Oi(n);return e.colorSpace=on,e}function $n(n,e,t,i,s,r,a,o,l){let c=Ot(n,new Bh(e,t,i,2,s),r,a,o,l);return c.castShadow=!0,c.receiveShadow=!0,c}function Oo(n,e,t){let i=cn(n,e),s=i.getContext("2d");return t(s,n,e),ag(i)}function og(n,e,t,i,s,r,a,o=!1){let l=Oo(512,112,(c,h,u)=>{c.fillStyle=o?Ut:Ci,c.beginPath(),c.moveTo(17,0),c.lineTo(h,0),c.lineTo(h-18,u),c.lineTo(0,u),c.fill(),c.fillStyle=ln,c.font="900 54px "+No,c.textBaseline="middle",c.fillText(a,26,u*.5,h-52)});return Ot(n,new Wt(s,r),new Ft({map:l,transparent:!0,depthWrite:!1,toneMapped:!1}),e,t,i)}function Fo(n){return new Ft({color:n,toneMapped:!1})}function lg(n,e,t,i,s){n.strokeStyle=s,n.lineWidth=Math.max(2,i*.16),n.beginPath(),n.arc(e,t,i,0,Math.PI*2),n.moveTo(e-i,t),n.lineTo(e+i,t),n.moveTo(e,t-i),n.lineTo(e,t+i),n.stroke()}function fd(n,e,t,i,s){let r=Oo(128,128,o=>{let l=o.createRadialGradient(64,64,4,64,64,62);l.addColorStop(0,"rgba(0,0,0,.9)"),l.addColorStop(.59,"rgba(0,0,0,.60)"),l.addColorStop(1,"rgba(0,0,0,0)"),o.fillStyle=l,o.fillRect(0,0,128,128)}),a=Ot(n,new Wt(i,s),new Ft({map:r,transparent:!0,depthWrite:!1}),e,-1.73+t*.11,t);return a.rotation.x=-Math.PI/2+.06,a.renderOrder=1,a}function Do(n,e,t,i,s,r,a,o,l){let c=new Vi;[[-e/2+s,-t/2],[e/2-s,-t/2],[e/2,-t/2+s],[e/2,t/2-s],[e/2-s,t/2],[-e/2+s,t/2],[-e/2,t/2-s],[-e/2,-t/2+s]].forEach(([d,g],v)=>v?c.lineTo(d,g):c.moveTo(d,g)),c.closePath();let u=new Fs(c,{depth:i,bevelEnabled:!0,bevelThickness:.018,bevelSize:.018,bevelSegments:2});u.translate(0,0,-i/2);let f=Ot(n,u,r,a,o,l);return f.castShadow=f.receiveShadow=!0,f}function dd(n,e,t,i=2.3,s=Qr(Ki,.58)){let r=new wt;r.position.y=t,r.rotation.set(.2,-.12,0),n.add(r);let a=new _n({color:ln,roughness:.66,metalness:.34});return $n(r,e,.22,i,.055,a,0,-.18,0),$n(r,e*.9,.22,i*.88,.038,s,0,.035,-.04),r}function CM(){return Oo(512,768,(n,e,t)=>{n.fillStyle=ln,n.fillRect(0,0,e,t),n.strokeStyle="#3a2e58",n.lineWidth=5;for(let i=-3;i<11;i++)n.beginPath(),n.moveTo(i*69,0),n.lineTo(i*69-215,t),n.stroke();n.save(),n.translate(83,570),n.rotate(-Math.PI/2),n.fillStyle=Ci,n.font="italic 900 74px "+No,n.fillText("PRISM",0,0),n.fillStyle=Bn,n.font="700 20px "+AM,n.fillText("COLLECTOR   /   ARCHIVE",3,35),n.restore(),lg(n,56,693,16,Ut),n.lineWidth=3,n.strokeStyle=Bn,n.beginPath(),n.moveTo(87,693),n.lineTo(174,693),n.stroke()})}function RM(n){let e=new wt;e.position.set(yt.x,yt.y,yt.z),e.rotation.set(yt.pitch,yt.yaw,yt.roll),e.scale.setScalar(yt.scale),e.scale.x*=yt.widthScale,n.add(e);let t=O0(),i=Qr(8293015,.39);i.bumpMap=t,i.bumpScale=.018;let s=Qr(11451332,.24),r=Qr(Ki,.44),a=new _n({color:ln,roughness:.71,metalness:.22}),o=[Fo(Ut),Fo(rn)];Do(e,1.93,2.65,.69,.2,r,0,0,0);for(let h of[-1,1]){Do(e,1.99,2.72,.14,.21,i,0,0,h*.36);for(let u=0;u<6;u++)$n(e,.025,.068,.45,.01,a,h*.976,-.78+u*.23,0)}Do(e,1.67,2.4,.065,.15,s,0,0,.435),Do(e,1.59,2.32,.07,.13,a,0,0,.48),Ot(e,new Wt(1.26,2.02),new Ft({map:CM(),toneMapped:!1}),0,0,.541);for(let h of[-1,1]){for(let u=0;u<5;u++){let f=$n(e,.16,.024,.014,.004,r,h*.84,h*(.42+u*.082),.446);f.rotation.z=-.52}$n(e,.04,.58,.13,.009,i,h*1.004,.53,-.12)}Do(e,2.02,.4,.81,.13,i,0,1.12,0),$n(e,1.81,.038,.05,.01,r,0,.88,.53);for(let h of[-1,1])$n(e,.038,.09,.84,.012,a,h*.994,.89,0),$n(e,.045,.2,.58,.016,r,h*1.005,-.72,0);let l=new zi(.072,.072,.022,16),c=new zi(.031,.031,.013,6);for(let h of[-1,1])for(let u of[-1,1])Ot(e,l,r,h*.853,u*1.166,.445).rotation.x=Math.PI/2,Ot(e,c,a,h*.853,u*1.166,.462).rotation.x=Math.PI/2;for(let h=0;h<3;h++)$n(e,.086,.23,.022,.008,o[h%2],.28+h*.146,-.9,.555).rotation.z=-.45;return e}function zo(n,e){return{x:(n-1.5)*2.04,y:(n-1.5)*.21,z:n===e?.42:-.16}}function cg(n,e,t){let i=new je(Ci),s=e.map((o,l)=>{let c=zo(l,-1),h=new je(tr[o.id-1]||Ut),u=Qr(Ki,.58);u.emissive.copy(h);let f=dd(n,2.11,c.y-1.5,1.65,u);f.position.x=c.x,f.rotation.y=-.18;let d=new Ft({color:Ci,toneMapped:!1}),g=new Wt(1.14,.203);Ot(f,g,d,0,-.16,.84);let v=Oo(360,64,m=>{lg(m,34,32,13,ln),m.fillStyle=ln,m.font="900 37px "+No,m.fillText("0"+o.id+"  /  "+o.price,68,46,262)});Ot(f,g,new Ft({map:v,transparent:!0,depthWrite:!1,toneMapped:!1}),0,-.16,.844);let p=+(o.id===t);return d.color.lerpColors(i,h,p),u.emissiveIntensity=.12*p,{id:o.id,accent:h,stock:d,top:u,amount:p,previous:p}}),r=.24,a=r;return{select(o){if(o!==t){t=o,a=0;for(let l of s)l.previous=l.amount}},update(o,l){if(a===r)return;a=l?r:Math.min(r,a+o);let c=qt(a/r);for(let h of s)h.amount=en(h.previous,+(h.id===t),c),h.stock.color.lerpColors(i,h.accent,h.amount),h.top.emissiveIntensity=.12*h.amount}}}function PM(n){let e=dd(n,9.8,-1.72,4.4);e.scale.x=.86;let t=[[[-4.36,.16,1.62],[-3.84,.16,1.91],[3.83,.16,1.91],[4.36,.16,1.62]]];rr(e,t,rn).material.toneMapped=!1,$n(e,7.7,.036,.018,.005,Fo(Bn),0,-.075,2.205);for(let i=0;i<5;i++){let s=$n(e,.13,.063,.02,.005,Fo(Ut),-.48+.23*i,-.17,2.21);s.rotation.z=-.26}for(let i of[-1,1])$n(e,1.18,.036,.025,.006,Fo(i<0?rn:Ut),i*3.04,-.14,2.21)}function Vh(n){let e=Io(1.565,2.185,.068);e.holes.push(Io(1.545,2.165,.063));let t=Ot(n,new Za(e),new Ft({color:4410200,side:sn,toneMapped:!1}));t.raycast=()=>{}}function IM(n){let e=Oo(144,184,i=>{i.shadowColor="rgba(42,54,76,0.46)",i.shadowBlur=9,i.fillStyle="rgba(47,59,76,0.23)",i.fillRect(18,19,108,146)}),t=Ot(n,new Wt(2.07,2.71),new Ft({map:e,transparent:!0,depthWrite:!1}),.034,-.05,-.11);return t.raycast=()=>{},t}function rg(n,e,t,i,s){return i.map((r,a)=>{let o=ia(a,i.length),l=(s-o.z)/s,c={...o,x:o.x*l,y:o.y*l,scale:o.scale*l},h=or(t,r,{printWidth:t.tableWidth,fullBack:!1});return h.userData.index=a,h.userData.slot=c,h.userData.focus=0,Vh(h),o.mounted?(c.scale=Uo,h.scale.set(Uo/yt.widthScale,Uo,Uo),h.position.z=na.z,h.rotation.y=na.yaw,e.add(h),h):(h.rotation.set(-.026,c.yaw,c.roll),h.scale.setScalar(c.scale),h.position.set(c.x,c.y,c.z),IM(h),n.add(h),h)})}function hg(n,e,t){let i=new wt,s=fd(i,0,0,6.7,2.2);s.position.set(.08,lr.y-.31,-.3),s.rotation.x=-1.12,s.material.opacity=.4;let r=dd(i,lr.width,lr.y);r.rotation.y=.12;let a=fd(r,yt.x,.01,3.65,1.5);a.position.y=.152;let o=og(r,-1.44,-.15,1.16,1.14,.15,"PRISM  /  05");o.rotation.x=-.04;let l=RM(i),c=new wt;return i.add(c),{root:i,cassette:l,base:r,cards:rg(c,l,n,e,t),refill(h){let u=new wt;c.add(u);for(let f of this.cards)u.attach(f);return this.cards=rg(c,l,n,h,t),u}}}function LM(){let n=cn(650,350),e=n.getContext("2d"),t=ag(n),i="";function s(r,a){let o=sa(r,a),l=o.top+o.bottom;l!==i&&(i=l,e.clearRect(0,0,650,350),e.textAlign="center",e.fillStyle=ln,e.beginPath(),e.moveTo(66,39),e.lineTo(641,39),e.lineTo(583,254),e.lineTo(8,254),e.fill(),e.strokeStyle=rn,e.lineWidth=5,e.stroke(),e.fillStyle=o.active?Ut:Ci,e.font="italic 900 "+(o.top==="VS"?177:95)+"px "+No,e.fillText(o.top,326,216,560),e.fillStyle=o.active?Ut:Bn,e.fillRect(80,255,485,65),e.fillStyle=ln,e.font="900 40px "+No,e.fillText(o.bottom,325,303,460),t.needsUpdate=!0)}return{map:t,update:s}}function ug(n,e,t={}){let i=new wt,s=new wt;i.add(s),t.compact||PM(i);let r=ko(e,t),a=new Map,o=t.compact?null:LM();if(o){let u=Ot(i,new Wt(1.67,.94),new Ft({map:o.map,transparent:!0,depthWrite:!1,toneMapped:!1}),0,.15,.14);r.length>6&&(u.scale.setScalar(.67),u.position.set(0,0,.12))}let l=r.length>2?n.tableWidth:Math.min(1536,n.detailWidth);for(let[u,f]of r.entries()){let{f:d,x:g,y:v,z:p,roll:m,scale:b,yaw:M}=f,_=or(n,d,{printWidth:l,backFacing:!!d.mystery,fullBack:!1});s.add(_),_.position.set(g,v,p),_.rotation.set(-.018,M+(d.mystery?Math.PI:0),m),_.scale.setScalar(b),_.userData.index=d.mystery?-1:u;let w=t.compact?null:fd(s,g,p,2.1*b,1.16*b),C=rr(_,[[[.7,.92,.068],[.51,.71,.068],[.53,.55,.068],[.32,.36,.068],[.38,.12,.068],[.15,-.02,.068]],[[.53,.55,.068],[.3,.61,.068],[.18,.53,.068]],[[-.68,-.41,.068],[-.46,-.26,.068],[-.49,-.13,.068],[-.31,-.01,.068]]],16742523,.95);if(C.visible=!1,d.mystery&&d.side==="enemy"&&r.find(T=>T.f.side==="enemy")===f){let T=og(s,g,v-1.38*b,p+.22,1.66,.35,"CHALLENGER",!0);T.rotation.z=m}a.set(d.key,{card:_,slot:f,shadow:w,cracks:C,home:_.position.clone(),scale:b,angle:m,hp:d.hp||1,totalHp:d.hp||1})}let c=r.find(u=>u.f.side==="player"),h=r.find(u=>u.f.side==="enemy");return o?.update(c,h),{root:i,board:s,entries:a,slots:r,matchup:o?.update}}function fg(n){let e=ir(3549),t=184,i=[],s=new Float32Array(t),r=new Float32Array(t),a=new Float32Array(t*3),o=new Float32Array(t*3),l=new Float32Array(t),c=new Float32Array(t),h=new bt;for(let[se,xe,J]of[["position",a,3],["color",o,3],["scale",l,1],["shape",c,1]])h.setAttribute(se,new dn(xe,J).setUsage(tf));for(let se=0;se<t;se++)a[se*3+2]=-50,i[se]=gn();let u=new xt({vertexShader:["attribute vec3 color; attribute float scale, shape; varying vec3 vColor; varying float vShape;","uniform float px;void main(){vColor=color;vShape=shape;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=max(.01,scale*px);}"].join(`
`),fragmentShader:["varying vec3 vColor;varying float vShape;void main(){vec2 p=abs(gl_PointCoord-.5)*2.;","vec2 q=gl_PointCoord-.5;float angle=vShape*3.14-.65;vec2 u=mat2(cos(angle),-sin(angle),sin(angle),cos(angle))*q;","float blade=1.-smoothstep(.045,.135,abs(u.x+u.y*.19));float cut=1.-smoothstep(.31,.52,abs(u.y));","float dotCore=1.-smoothstep(.12,.48,abs(q.x)+abs(q.y));float a=vShape>.82?dotCore:blade*cut;","if(a<.018)discard;gl_FragColor=vec4(vColor*1.85,a);}"].join(`
`),transparent:!0,depthWrite:!1,blending:Si,uniforms:{px:{value:1}}}),f=new Fa(h,u);f.frustumCulled=!1,f.renderOrder=5,n.add(f);let d=0;function g(se,xe=Ut,J=44,Q=1,be=0){let fe=new je(xe);for(let ke=0;ke<J;ke++){let ze=d++%t,Xe=e()*zn,pt=(.6+e()*2.9)*Q;i[ze].set(Math.cos(Xe)*pt,Math.sin(Xe)*pt+be,(e()-.12)*2.8),a.set([se.x,se.y,se.z+.1],ze*3);let qe=e()*.62;o.set([fe.r*(1-qe)+qe,fe.g*(1-qe)+qe,fe.b*(1-qe)+qe],ze*3),l[ze]=3+e()*8,c[ze]=e(),s[ze]=r[ze]=.35+e()*.66}h.attributes.color.needsUpdate=h.attributes.shape.needsUpdate=!0}let v=new bt().setFromPoints([gn(),gn()]),p=new os({color:rn,transparent:!0,opacity:0,depthWrite:!1,blending:Si}),m=new Lr(v,p);m.frustumCulled=!1,n.add(m);let b=0,M=new xt({uniforms:{tint:{value:new je},life:{value:0}},vertexShader:"varying vec2 vUv; void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:["varying vec2 vUv;uniform vec3 tint;uniform float life;void main(){","float cross=vUv.y-.5;float r=abs(cross)*2.;float flare=pow(max(0.,1.-r),3.2);float runner=fract(vUv.x*6.-life*2.5);","float stripe=exp(-61.*abs(cross-.14*sin(vUv.x*9.+life*3.)))*(.48+.52*step(.22,runner));","float ribbon=exp(-100.*abs(cross+.30-.08*vUv.x));float taper=pow(max(0.,sin(3.14159*vUv.x)),.22);float a=(flare+stripe*.83+ribbon*.62)*taper*life;","gl_FragColor=vec4(mix(tint,vec3(1.),flare*.8)*2.2,a);}"].join(`
`),transparent:!0,depthWrite:!1,blending:Si,side:sn}),_=new Bt(new Wt(1,1),M);_.renderOrder=4,n.add(_);let w=.38;function C(se,xe,J,Q=.3,be=.38){let fe=m.geometry.attributes.position;fe.setXYZ(0,se.x,se.y,se.z+.12),fe.setXYZ(1,xe.x,xe.y,xe.z+.12),fe.needsUpdate=!0,p.color.set(J).multiplyScalar(2.2),p.opacity=1,b=w=be,_.position.lerpVectors(se,xe,.5),_.position.z+=.14,_.rotation.z=Math.atan2(xe.y-se.y,xe.x-se.x),_.scale.set(Math.hypot(xe.y-se.y,xe.x-se.x),Q,1),M.uniforms.tint.value.set(J),M.uniforms.life.value=1;let ke=gn();for(let ze=0;ze<13;ze++)g(ke.lerpVectors(se,xe,ze/12),J,2,.21)}let T=new xt({uniforms:{tint:{value:new je},life:{value:0}},vertexShader:"varying vec2 vUv;void main(){vUv=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:["varying vec2 vUv;uniform vec3 tint;uniform float life;void main(){float r=length(vUv)*2.;","float angle=atan(vUv.y,vUv.x);float arc=step(.27,fract(angle*1.59+life*.15));float outer=exp(-90.*abs(r-.87))*mix(.22,1.,arc);","float flare=exp(-17.*abs(r-.85));float inner=exp(-124.*abs(r-.70))*arc;","gl_FragColor=vec4(tint*2.+.45,life*(outer+.32*flare+inner*.62));}"].join(`
`),transparent:!0,depthWrite:!1,blending:Si}),A=new Bt(new Wt(1,1),T);A.renderOrder=4,n.add(A);let y=0,S=1,E=new Ja(.09,0),F=new Ds(E,new _n({color:Bn,emissive:4334723,metalness:.72,roughness:.28,transparent:!0,opacity:1}),22);F.frustumCulled=!1,F.visible=!1,n.add(F);let B=[],O=new Ht,Y=0;function H(se,xe,J=2.4,Q=!1){if(A.position.copy(se),A.position.z+=.21,S=J,y=.53,T.uniforms.tint.value.set(xe),Q){B.length=0,F.visible=!0,Y=.78;for(let be=0;be<F.count;be++){let fe=e()*zn;B.push({p:se.clone(),v:gn(Math.cos(fe)*(1+e()*2.8),Math.sin(fe)*(1+e()*2.8),e()*1.7),r:e()*7,s:[.7+e()*1.7,.25+e()*.5,1+e()*3.3]})}}}let te=[];for(let se of[rn,Ch,Ut]){let xe=rr(n,[od(1.48,2.15,.09,0),od(1.41,2.08,.08,.005)],se,.66);xe.visible=!1,te.push(xe)}let W=0;function Te(se,xe,J){W=.48,te.forEach((Q,be)=>{Q.visible=!0,Q.position.copy(se),Q.position.y+=be*.19,Q.position.z+=.16+be*.02,Q.rotation.z=J+be*.078,Q.scale.setScalar(xe)})}function ge(se,xe){let J=!1;for(let Q=0;Q<t;Q++){if(s[Q]<=0)continue;J=!0,s[Q]-=se;let be=i[Q],fe=Q*3;a[fe]+=be.x*se,a[fe+1]+=be.y*se,a[fe+2]+=be.z*se,be.y-=se*2.6,be.multiplyScalar(Math.exp(-se*1.4)),l[Q]=s[Q]>0?(3+c[Q]*10)*lt(s[Q]/r[Q]*2,0,1):0}if(J&&(h.attributes.position.needsUpdate=h.attributes.scale.needsUpdate=!0),b=Math.max(0,b-se),p.opacity=b/w,_.visible=b>0,M.uniforms.life.value=Math.sqrt(b/w),y=Math.max(0,y-se),A.visible=y>0,A.scale.setScalar(S*(1-(y/.53)**2)),T.uniforms.life.value=y/.53,W=Math.max(0,W-se),te.forEach((Q,be)=>{Q.visible=W>0,Q.material.opacity=(.36+be*.12)*W/.48}),Y>0){Y=Math.max(0,Y-se),F.visible=Y>0,F.material.opacity=Math.min(1,Y*4);for(let Q=0;Q<B.length;Q++){let be=B[Q];be.p.addScaledVector(be.v,se),be.v.y-=se*3.2,O.position.copy(be.p),O.rotation.set(be.r+Y*4,Q+Y*7,be.r+Y*5),O.scale.set(...be.s),O.updateMatrix(),F.setMatrixAt(Q,O.matrix)}F.instanceMatrix.needsUpdate=!0}u.uniforms.px.value=xe}function V(){s.fill(0),l.fill(0),h.attributes.scale.needsUpdate=!0,b=y=W=Y=0,F.visible=!1}return{burst:g,beam:C,shock:H,afterimage:Te,reset:V,update:ge}}var Hh=240,ra=145,Vo=.36,Ho=1.15,DM=[{start:.2,height:3.1,speed:1,drift:-.72,arc:.29,spin:-.44,restitution:.25,exitDelay:.025},{start:.36,height:3.9,speed:4,drift:.46,arc:-.43,spin:.29,restitution:.16,exitDelay:.066},{start:.245,height:4.35,speed:2,drift:.82,arc:.15,spin:.53,restitution:.22,exitDelay:0},{start:.32,height:2.85,speed:2,drift:-.32,arc:-.31,spin:-.24,restitution:.31,exitDelay:.042},{start:.43,height:4.65,speed:3,drift:-.19,arc:.18,spin:.19,restitution:.17,exitDelay:.012}];function UM(n){let{start:e,height:t,speed:i,drift:s,arc:r,spin:a,restitution:o,exitDelay:l}=n,c=Math.sqrt(i*i+2*ra*t),h=(c-i)/ra,u=e+h,f=[],d=[],g=u,v=c*o;for(let p=0;p<=Math.ceil(Ho*Hh);p++){let m=p/Hh,b=Math.max(0,m-e),M=m-u,_=M>=0,w,C,T=Math.max(0,1-b/h);if(!_)w=t-i*b-.5*ra*b*b,C=a*T;else{for(;v>.35&&m>=g+2*v/ra;)g+=2*v/ra,v*=o;let y=m-g;w=v>.35?Math.max(0,v*y-.5*ra*y*y):0,C=-a/h/31*Math.sin(31*M)*Math.exp(-21*M)}let A=T*T;if(f.push({visible:m>=e,landed:_,distance:w,x:s*A,y:r*A,roll:C,pitch:-.42*C,yaw:.65*C,flash:_?Math.max(0,1-M/.115):0,recoil:_?Math.sin(M*42)*Math.exp(-19*M):0}),p<=Math.ceil(Vo*Hh)){let y=Math.max(0,m-l);d.push({x:-(1.65+s*.6)*y-4*y*y,y:(4.1+r)*y-1.9*y*y,roll:(a*4.2+.36)*y})}}return{arrival:f,departure:d}}var dg=DM.map(UM);function aa(n,e){let t=fi(n.map(r=>r.id).join("|")),i=t%4,s=t&4?1:3;return n.map((r,a)=>{if(a===e)return dg[4];let o=dg[i];return i=(i+s)%4,o})}function pg(n,e){return n[Math.min(n.length-1,Math.max(0,Math.round(e*Hh)))]}var Gh=(n,e)=>pg(e.departure,n),_s=(n,e)=>pg(e.arrival,n);var Cn={width:1.65,height:2.34};function Wh(){let n=0,e=0,t=0,i=.3,s=!1;return{open(r,a){n=r-a*1.45,this.select(r)},select(r){e=n,t=r,i=0,s=!1},drag(r){s=!0,n=t-r},update(r,a){a?n=t:s||(i=Math.min(.3,i+r),n=en(e,t,qt(i/.3)))},slot(r){let a=r-n,o=Math.min(2,Math.abs(a));return{x:a*.67,y:-o*.032,z:-o*.44,yaw:-lt(a,-1,1)*.15,roll:-lt(a,-1,1)*.105,scale:1-o*.125}}}}function FM(n,e,t,i,s,r,a,o){let l=t+i*.36,c=i*(a?.72:.64)*(o?.85:1);n.save(),n.translate(e,t);let h=n.createRadialGradient(0,0,0,0,0,c*2.6);h.addColorStop(0,"#17122bc7"),h.addColorStop(.55,"#17122ba6"),h.addColorStop(1,"#17122b00"),n.save(),n.translate(0,-l*.52),n.scale(1,l/(c*2.6)),n.globalAlpha=r.exposure*(.5+.5*r.strength),n.fillStyle=h,n.fillRect(-c*2.6,-c*2.6,c*5.2,c*5.2),n.restore();let u=l*r.head,f=l*r.tail;if(n.globalAlpha=r.exposure,n.strokeStyle="#fff4a4",n.lineWidth=Math.max(1,i*.009),n.beginPath(),n.moveTo(0,-f),n.lineTo(0,-l*r.pilot),n.stroke(),u>f&&r.strength>.001){let d=c*r.spread,g=n.createLinearGradient(-d,0,d,0),v=[[0,"#6d38ff00"],[.045,"#8a5cff38"],[.15,"#ffb80068"],[.37,"#ffcf7359"],[.48,"#ffebadcc"],[.52,"#fffdf0dc"],[.64,"#ffde9577"],[.84,"#fbb54044"],[.95,"#6d38ff2e"],[1,"#6d38ff00"]];for(let[p,m]of v)g.addColorStop(p,m);n.save(),n.beginPath(),n.moveTo(-d,-f),n.lineTo(-d,-Math.max(f,u*.84)),n.quadraticCurveTo(-d*.92,-u*.94,0,-u),n.quadraticCurveTo(d*.92,-u*.94,d,-Math.max(f,u*.84)),n.lineTo(d,-f),n.closePath(),n.clip(),n.globalAlpha=r.strength,n.fillStyle=g,n.fillRect(-d,-u,d*2,u-f),n.strokeStyle="#fff6cbb3",n.lineWidth=Math.max(1,i*.025);for(let p of[0,Math.PI]){n.beginPath();for(let m=0;m<=32;m++){let b=f+(u-f)*m/32,M=d*.92*Math.sin(b/l*9-s*14+p);m===0?n.moveTo(M,-b):n.lineTo(M,-b)}n.stroke()}n.strokeStyle="#fff4b5",n.lineWidth=i*.012;for(let p=0;p<9;p++){let m=(p/9+s*2.9)%1,b=d*Math.sin(p*2.4+m*3);n.beginPath(),n.moveTo(b,-u*m),n.lineTo(b+d*.035,-u*m+i*.32),n.stroke()}n.restore()}if(r.aftershock>.001){n.globalAlpha=r.aftershock,n.strokeStyle="#fff4bc",n.lineWidth=Math.max(1,i*.022);for(let d of[-1,1]){n.beginPath(),n.moveTo(d*c*.46,0);for(let g=1;g<=14;g++){let v=r.second*g/14;n.lineTo(d*c*(.46+1.06*Math.pow(v,.73)),-l*v)}n.stroke()}}n.strokeStyle="#ffdc6a",n.lineWidth=Math.max(1,i*.01),n.globalAlpha=r.exposure;for(let d of[.77,1,1.38])n.beginPath(),n.ellipse(0,0,d*c*r.charge,d*c*.205*r.charge,0,0,Math.PI*2),n.stroke();for(let d of a?[.285,.423,.62]:[.285,.423]){let g=lt((s-d)/(d===.62?.2:.3),0,1);if(g<=0||g>=1)continue;n.globalAlpha=Math.sin(g*Math.PI),n.strokeStyle=d===.423?Ut:"#fff4b3";let v=c*(.46+.75*Math.sin(g*1.9));n.beginPath(),n.ellipse(0,-l*g*g,v,v*.19,0,0,Math.PI*2),n.stroke()}n.restore()}function pd(n,e){let t=n.getContext("2d"),i="",s=0,r=0,a=0,o=0,l=0,c=0,h=[],u=[],f=[],d=0,g=null,v=new Set,p=!1,m=0,b=-1,M=[],_=null,w=null,C=[],T=[],A=new Map,y,S=[],E=[],F=new Path2D("M-.93 -1.3H.66L.87 -1.1V1.12L.62 1.47 -1.12 1.5 -1.31 1.29 -1.32 -.99 -1.08 -1.12Z"),B=new Map,O=Wh(),Y=!1,H=0,te=0,W=0,Te=0,ge=!1,V=null,se=new Set,xe=new Map,J=D=>D?.phase==="foil"?.35*Math.sin(zn*lt((D.t-.95)/.7,0,1)):0,Q=()=>{se.clear(),xe.clear(),y=null;for(let D of S)D.sheet.dispose();S=[],p=!1;for(let D of u)D?.dispose();u=[],h=[]};function be(D,j,ee,k,le){if(k<=0)return;t.save(),t.translate(-D/2,-j/2),t.scale(D/640,j/896),t.save(),Ti(t,640,896,k);let Se=t.createLinearGradient(0,0,640,896);Se.addColorStop(0,ee===3?"#cda8e4":"#bde9fd"),Se.addColorStop(.51,ee===3?"#fff0c2":"#fff3cb"),Se.addColorStop(1,ee===3?"#d5ab64":"#edccff"),t.globalAlpha=le?.65+.25*Math.sin(r*3):.34,t.strokeStyle=Se,t.lineWidth=le?4:2;let ve=ee===2||ee===3;if(ve?Mm(t,ee,Se):t.strokeRect(9,9,622,878),t.globalAlpha=1,t.save(),ve?(t.translate(301,837),t.scale(.8,.8),t.beginPath(),t.rect(0,0,47,22),t.clip()):ee===0?t.translate(438,823):t.translate(465,838),Uh(t,ee===4,ve?ee===2?"#494949":"#624629":void 0),t.restore(),ee===3)for(let ie=0;ie<48;ie++){let Ve=65+ie*173%510,pe=100+ie*233%690,Le=.5+.5*Math.cos(ie*2.7+r*1.4);t.globalAlpha=.78*Le**4,Wi(t,Ve,pe,1.2+2.8*Le,ie%3?"#e8c67d":"#d7a5e9")}if(le)for(let[ie,Ve]of[[29,35],[611,35],[29,861],[611,861]])t.globalAlpha=.6+.31*Math.sin(r*3+Ve+ie),Wi(t,ie,Ve,13,Se);t.restore(),ve||_o(t,640,896,k),t.restore()}function fe(D,j,ee,k,le,Se=0,ve=null,ie=null,Ve=1,pe=0,Le=0,U){if(t.save(),t.translate(j,ee),t.rotate(Se),t.shadowColor="#02070fbb",t.shadowBlur=Math.abs(k)*.07,t.shadowOffsetY=le*.035,D.drawPaper&&ve?(t.fillStyle="#15171a",t.fillRect(-k/2,-le/2,k,le),t.shadowColor="transparent",t.translate(-k/2,-le/2),t.scale(k/640,le/896),D.drawPaper(t,pe,Le,r,Ve,U)):t.drawImage(D.canvas,-k/2,-le/2,k,le),ie&&!ie.mystery){t.shadowColor="transparent";let ce=Tt(ie);Hf(t,k,le,ce,0,0,r,ie.isFoil?Ve:0),ie.isFoil&&be(k,le,ce,Ve,ie.foilRevealMode==="direct")}t.restore()}function ke(D,j,ee,k,le,Se,ve,ie,Ve=!1){let pe=Math.round(ve*D.height),Le=Math.round(ie*D.height);t.save(),t.translate(j,ee),t.rotate(Se),Ve&&(t.shadowColor=rn,t.shadowBlur=k*.09),t.drawImage(D,0,pe,D.width,Le-pe,-k/2,(ve-.5)*le,k,(ie-ve)*le),t.restore()}function ze(D,j,ee){t.beginPath(),D.forEach(([k,le],Se)=>Se?t.lineTo(k,le):t.moveTo(k,le)),t.closePath(),t.fillStyle=j,t.fill(),ee&&(t.strokeStyle=ee,t.lineWidth=1.5,t.stroke())}function Xe(D,j){ze([[D*.08,j*.74],[D*.88,j*.69],[D*.98,j*.87],[D*.16,j*.94]],Ki,rn),ze([[D*.16,j*.94],[D*.98,j*.87],[D*.98,j*.89],[D*.16,j*.96]],ln),ze([[D*.18,j*.9],[D*.71,j*.86],[D*.7,j*.865],[D*.18,j*.906]],Ut)}function pt(D,j,ee,k,le,Se=0){for(let ve=0;ve<2;ve++){let ie=ee*(1-ve*.1),Ve=k,pe=j-ve*Ve*.68,Le=[[D-ie/2,pe],[D+ie*.37,pe+Ve*.14],[D+ie/2,pe-Ve*.56],[D-ie*.38,pe-Ve*.67]];if(ze(Le,"#3a3058"),ve===1&&Se>0){t.save(),t.globalAlpha=Se*.19;let U=t.createLinearGradient(D,pe-Ve*.67,D,pe+Ve*.14);U.addColorStop(0,"transparent"),U.addColorStop(.82,le),ze(Le,U),t.restore()}ze([[D-ie/2,pe],[D+ie*.37,pe+Ve*.14],[D+ie*.37,pe+Ve*.64],[D-ie/2,pe+Ve*.48]],Ki),ze([[D+ie*.37,pe+Ve*.14],[D+ie/2,pe-Ve*.56],[D+ie/2,pe-Ve*.05],[D+ie*.37,pe+Ve*.64]],ln)}}function it(D,j,ee){t.save(),t.translate(D,j),t.scale(ee,ee),t.rotate(-yt.roll),t.scale(Math.cos(yt.yaw)*yt.widthScale,1);let k=t.createLinearGradient(-1,-1,1,1.3);for(let[le,Se]of[[0,Ci],[.31,"#8c84a3"],[.53,"#eeeaf6"],[.81,"#817796"],[1,Bn]])k.addColorStop(le,Se);t.fillStyle=Ki,t.fill(F),y=new Path2D,y.addPath(F,t.getTransform()),ze([[-.93,-1.3],[.66,-1.3],[.87,-1.1],[.87,1.12],[.66,1.32],[-.9,1.32],[-1.08,1.13],[-1.08,-1.1]],k),t.fillStyle=ln,t.fillRect(-.91,-1.1,1.58,2.2),t.fillStyle=Bn,t.save(),t.translate(-.62,.6),t.rotate(-Math.PI/2),t.font="900 .26px Arial",t.fillText("PRISM",0,0),t.restore();for(let le of[-.93,.72])for(let Se of[-1.16,1.16])t.fillStyle=Ki,t.beginPath(),t.arc(le,Se,.044,0,zn),t.fill();for(let le=0;le<3;le++)t.fillStyle=le===2?Ut:rn,t.fillRect(.02+le*.15,.78,.07,.2);t.restore()}function qe(D,j,ee,k,le,Se,ve){t.save(),t.translate(D,j),t.rotate(le),t.globalAlpha=Se;let ie=1-Se;for(let Ve of[-1,1])for(let pe of[-1,1]){let Le=Ve*ee,U=pe*k;t.strokeStyle=Ve===pe?Ut:rn,t.lineWidth=Math.max(1.5,ee*(ve?.023:.014)),t.beginPath(),t.moveTo(Le*(.47+.08*ie),U*(.46+.06*ie)),t.lineTo(Le*(ve?.72:.61),U*.59),t.stroke()}t.restore()}function P(D,j,ee){let k=[];if(D){let le=aa(f,i==="binder"?Math.floor(f.length/2):0);for(let{index:Se}of E){let ve=h[Se];!ve||!u[Se]||(k.push({card:f[Se],sheet:u[Se],box:ve,track:le[Se],mounted:i==="binder"&&ia(Se,f.length).mounted}),u[Se]=null)}}Q(),S=k,p=D&&aa(j,ee)}function Ce(D,j){if(S.length)for(let ee of S){if(!!ee.mounted!==j)continue;let k=Gh(s,ee.track),[le,Se,ve,ie,,Ve]=ee.box;fe(ee.sheet,le+k.x*D,Se-k.y*D,ve,ie,Ve-k.roll,ee.card)}}function we(D,j=0){P(i==="binder"&&j!==m,D,Math.floor(D.length/2)),m=j,b=-1,s=0,i="binder",f=D,E=D.map((ee,k)=>({index:k,z:ia(k,D.length).z})),E.push({index:-2,z:yt.z}),E.sort((ee,k)=>ee.z-k.z),u=D.map(ee=>ee?e.sheet("front",ee,e.tableWidth):null)}function Re(D,j,ee=0){P(i==="carousel"&&ee!==0,D,0),i="carousel",s=0,f=D,u=D.map(k=>e.sheet(Tt(k)===1||Tt(k)===0&&k.isFoil?"inspect-front":"front",k,e.tableWidth)),O.open(j,0)}function Me(D,j=[]){Q();let ee=Number(D)||1;i="pack",s=0,o=0,u=[ee,...j].map(k=>e.sheet("pack",{seriesId:k},1024))}function Be(D,j){Q(),i!=="shop"&&(B.clear(),B.set(D,1)),i="shop",d=D,f=j,u=j.map(({id:ee})=>e.sheet("pack",{seriesId:ee},768))}let Ae=null;function I(D){let j=h[f.findIndex(k=>k.id===D)];if(Ae=null,!j||!["binder","carousel","reveal"].includes(i))return;let ee=n.getBoundingClientRect();Ae=[ee.left+j[0],ee.top+j[1],j[2]]}function x(D,j=1,ee=!1){let k=i==="inspect"&&f[0]?.id===D.id,le=k&&D.isFoil&&!f[0]?.isFoil&&j===0;if(Q(),w=Ae,Ae=null,w){let Se=n.getBoundingClientRect();w[0]-=Se.left,w[1]-=Se.top}i="inspect",Y=ee,f=[D],C=[j],s=0,u=[e.sheet("inspect-front",D,e.detailWidth),e.sheet("back",D,Math.min(e.detailWidth,2048))],k?le&&(l=o=0,a=c=Math.round(a/zn)*zn):a=c=0}function L(D,j=0,ee=[],k=!1){let le=i==="reveal"&&f.length===D.length&&f.every((Se,ve)=>Se.id===D[ve]?.id);Q(),i="reveal",f=D,le||(s=0,T=[]),d=j,ge=k,k&&O.open(Math.max(0,j-1),0),C=ee.slice(),u=[...D.map(Se=>e.sheet(Se.isFoil||Se.didLimitBreak?"inspect-front":"front",Se.didLimitBreak?{...Se,revealInk:!0}:Se,e.tableWidth)),...D.map(Se=>e.sheet("back",Se,e.tableWidth))]}function z(D,j={}){if(Q(),i="arena",s=0,f=D,v=new Set,g=null,M=ko(D,j),V=j.compact?{pair:["player","enemy"].map(ee=>D.find(k=>k.side===ee)?.key)}:null,A.clear(),!j.preview)for(let ee of kh(D,j.mode))K(ee);_=sa(M.find(ee=>ee.f.side==="player"),M.find(ee=>ee.f.side==="enemy")),u=M.map(({f:ee})=>e.sheet(ee.mystery?"hidden":"front",ee,e.tableWidth))}function re(D){g={event:D,start:s};let j=M.find(({f:k})=>k.key===D.actor),ee=M.find(({f:k})=>k.key===D.target);V&&(!V.pair.includes(D.actor)||!V.pair.includes(D.target))&&(V.pair=[D.actor,D.target],V.seats=null),K(j?.f),K(ee?.f),_=sa(j,ee),D.dead&&v.add(D.target)}function K(D){D?.isFoil&&!D.mystery&&!A.has(D.key)&&A.set(D.key,s)}function De(D,j,ee,k,le=null){let Se=n.width/D,ve=D,ie=j;t.setTransform(Se,0,0,Se,0,0),t.imageSmoothingQuality="high",t.clearRect(0,0,ve,ie),s+=ee,r=k?0:s;let Ve=k?1:1-Math.exp(-ee*12);if(H+=((k?0:W)-H)*Ve,te+=((k?0:Te)-te)*Ve,h=[],s>=Vo||k){for(let pe of S)pe.sheet.dispose();S=[]}if((s>=Ho||k)&&(p=!1),i==="binder"){let pe=Bo(f.length),Le=Math.min(ve/pe.width,ie/pe.height),U=ie/2-lr.y*Le;pt(ve/2,U,lr.width*Le,.32*Le),t.save(),t.translate(ve/2+yt.x*Le,U-.22*Le),t.scale(1.3*Le,.12*Le);let ce=t.createRadialGradient(0,0,0,0,0,1);ce.addColorStop(0,"#120e2099"),ce.addColorStop(1,"#120e2000"),t.fillStyle=ce,t.fillRect(-1,-1,2,2),t.restore(),Ce(ie,!1);let X=Math.floor(f.length/2);for(let Pe of E)Pe.index!==-2&&(Pe.drop=p&&_s(s,p[Pe.index]),Pe.z=ia(Pe.index,f.length).z+di.z*(Pe.drop?.distance||0));E.sort((Pe,Je)=>Pe.z-Je.z);let ue=p&&p[X]?_s(s,p[X]).recoil*-.19*Le:0,ye=ve/2+yt.x*Le+di.x*ue,me=ie/2-yt.y*Le-di.y*ue;for(let{index:Pe,drop:Je}of E){if(Pe===-2){it(ye,me,Le*yt.scale),Ce(ie,!0);continue}let st=ia(Pe,f.length);if(Je&&!Je.visible)continue;let Ye=st.scale*(!p&&b===Pe&&!st.mounted?1.075:1),ht=(Je?.distance||0)*Le+(st.mounted?ue:0),Mt=ve/2+(st.x+(Je?.x||0))*Le+di.x*ht,Et=ie/2-(st.y+(Je?.y||0))*Le-di.y*ht,zt=st.yaw+(Je?.yaw||0),Ct=Je?.pitch||0,Yt=Ye*Le*1.55*Math.cos(zt),$t=Ye*Le*2.17*Math.cos(Ct),an=-st.roll-(Je?.roll||0);Je?.flash>0&&qe(Mt,Et,Yt,$t,an,Je.flash,st.mounted),fe(u[Pe],Mt,Et,Yt,$t,an,f[Pe],null,1,zt,Ct),h[Pe]=[Mt,Et,Yt,$t,void 0,an]}}else if(i==="carousel"){Ce(ie,!1),O.update(ee,k);let pe=Math.min(ve/Cn.width,ie/Cn.height);E=f.map((Le,U)=>{let ce=O.slot(U),X=p&&_s(s,p[U]);return{...ce,index:U,drop:X,z:ce.z+di.z*(X?.distance||0)}}).sort((Le,U)=>Le.z-U.z);for(let Le of E){let{index:U,scale:ce,drop:X}=Le;if(X&&!X.visible)continue;let ue=(X?.distance||0)*pe,ye=ve/2+(Le.x+(X?.x||0))*pe+di.x*ue,me=ie/2-(Le.y+(X?.y||0))*pe-di.y*ue,Pe=Le.yaw+H+(X?.yaw||0),Je=te+(X?.pitch||0),st=1.55*ce*pe*Math.cos(Pe),Ye=2.17*ce*pe*Math.cos(Je);if(ye+st/2<0||ye-st/2>ve)continue;let ht=-Le.roll+H*.1-(X?.roll||0);X?.flash>0&&qe(ye,me,st,Ye,ht,X.flash,U===0),fe(u[U],ye,me,st,Ye,ht,f[U],null,1,Pe,Je),h[U]=[ye,me,st,Ye,void 0,ht]}}else if(i==="shop"){let pe=Math.min(ve/9.26,ie/4.7),Le=k?1:ee/.24;u.forEach((U,ce)=>{let X=zo(ce,d-1),ue=ve/2+X.x*pe,ye=ie/2-X.y*pe,{id:me,price:Pe}=f[ce],Je=me===d,st=tr[me-1]??Ut,Ye=lt((B.get(me)??0)+(Je?Le:-Le),0,1);B.set(me,Ye),pt(ue,ye+1.48*pe,2.14*pe,.31*pe,st,Ye);let ht=ue-.62*pe,Mt=ye+1.46*pe,Et=ht+.13*pe,zt=Mt+.115*pe,Ct=.052*pe;t.save(),t.fillStyle=Ci,t.fillRect(ht,Mt,pe,.23*pe),t.globalAlpha=Ye,t.fillStyle=st,t.fillRect(ht,Mt,pe,.23*pe),t.globalAlpha=1,t.strokeStyle=ln,t.lineWidth=Math.max(.75,.013*pe),t.beginPath(),t.arc(Et,zt,Ct,0,zn),t.moveTo(Et-Ct,zt),t.lineTo(Et+Ct,zt),t.moveTo(Et,zt-Ct),t.lineTo(Et,zt+Ct),t.stroke(),t.fillStyle=ln,t.textAlign="center",t.textBaseline="middle",t.font="900 "+Math.max(7,.145*pe)+"px Consolas",t.fillText("0"+me+" / "+Pe,ht+.6*pe,zt,.75*pe),t.restore();let Yt=(ce+1===d?2.84:2.55)*pe;fe(U,ue,ye,Yt*2/3,Yt,.085),h[ce]=[ue,ye,Yt*2/3,Yt]})}else if(i==="inspect"){a+=(c-a)*(k?1:1-Math.exp(-ee*13));let pe=a+H+J(xe.get(0)),Le=l+te,U=(Y?Math.min(ve/Cn.width,ie/Cn.height)*2.17:Math.min(ie*.87,ve*1.25))*Math.cos(te),ce=U*(1024/1434),X=Math.cos(pe);t.save();let ue=w&&!k?qt(lt(s/.32,0,1)):1;if(t.translate(w?w[0]+(ve*.5-w[0])*ue:ve*.5,w?w[1]+(ie*.5-w[1])*ue:ie*.5),w){let Je=w[2]/ce+(1-w[2]/ce)*ue;t.scale(Je,Je)}let ye=C[0]??1,me=!k&&ye>0&&ye<.32?Math.sin(ye*59)*(.32-ye)*.075:0;t.rotate(l*.035+H*.1+me),h[0]=[ve/2,ie/2,ce,U];let Pe=Math.max(3,ce*Math.abs(X));if(X>.01&&u[0].drawPaper)t.save(),t.translate(-Pe/2,-U/2),t.scale(Pe/640,U/896),u[0].drawPaper(t,Math.sin(pe),Le,r,ye,xe.get(0)),t.restore();else{let Je=u[X>=0?0:1];fe(Je,0,0,Pe,U)}X<-.01&&(Hf(t,Pe,U,f[0].mystery?0:Tt(f[0]),Math.sin(pe),Le*.4,r,f[0].isFoil?ye:0),!f[0].mystery&&f[0].isFoil&&be(Pe,U,Tt(f[0]),ye,!1)),t.restore()}else if(i==="pack"){if(le===1)return;let pe=Math.min(ie*.77,ve*(u.length>1?.79:.97)),Le=pe*2/3,U=le===null?0:qt(lt(le/.88,0,1)),ce=le===null?0:qt(lt((le-.3)/.7,0,1));for(let X=u.length-1;X>=0;X--){let ue=X===0?0:X===1?-1:1,ye=ve/2+ue*Le*.32,me=ie*.5-Math.abs(ue)*pe*.025,Pe=ue*.21-.04+o*.07;if(X!==0||le===null)fe(u[X],ye,me+ce*pe*1.25,Le,pe,Pe+ce*.27);else{let st=o<0?-1:1,Ye=u[X].canvas;ke(Ye,ye,me+ce*pe*1.25,Le,pe,Pe+ce*.27,.106,1),ke(Ye,ye+st*U*Le*.87,me-U*pe*.38,Le,pe,Pe+st*U*.83,0,.106,!0)}}}else if(i==="reveal"){let pe=ve/ie<1.1,Le=pe?3:5,U=Math.min(ve/Cn.width,ie/Cn.height),ce=Math.min(ve/(Le+.6),ie/(pe?3.6:1.98)),X=ce*1.5,ue=k?1:qt(lt(s/.56,0,1));ge&&O.update(ee,k),E=f.map((ye,me)=>({index:me,...ge?O.slot(me):{}})),ge&&E.sort((ye,me)=>ye.z-me.z);for(let ye of E){let me=ye.index,Pe=f[me],Je=pe&&me>2?1:0,st=Je?f.length-3:Math.min(Le,f.length),Ye=ge?U*1.55*ye.scale:ce,ht=ge?U*2.17*ye.scale:X,Mt=ge?0:(me%Le-(st-1)/2)*ce*1.1,Et=ve/2+(ge?ye.x*U:Mt*ue),zt=ie/2+(ge?-ye.y*U:pe?(Je-.5)*X*1.1:0);if(Et+Ye/2<0||Et-Ye/2>ve)continue;let Ct=s-(T[me]??-1),Yt=k||Ct>=.3?1:qt(lt(Ct/.3,0,1)),$t=me<d||se.has(me),an=$t&&Yt>=.5,ji=$t?Math.max(2,Ye*Math.abs(Math.cos(Yt*Math.PI))*Math.cos(J(xe.get(me)))):Ye,Jn=C[me]??1,Ri=!k&&Jn>0&&Jn<.32?Math.sin(Jn*59)*(.32-Jn)*.072:0,Vn=xe.get(me),Ms=(Vn?.pillar?.lift??0)*ht/2.17;Vn?.pillar&&FM(t,Et,zt+ht*.55,Ye,Vn.t,Vn.pillar,Pe.isMaxBreakNow,Vn.compact),fe(u[an?me:me+f.length],Et,zt-Ms,ji,ht,(ge?-ye.roll:pe?0:(me-2)*.032)+Ri,an?Pe:null,an?null:Pe,Jn,J(Vn),0,Vn);let ca={x:ve/2+Mt,bottom:ge?ie/2+U*1.085:zt+X/2,width:ge?U*1.55:ce};h[me]=[Et,zt-Ms,Ye,ht,ca]}}else if(i==="arena"){let pe=ve/ie<.86;V&&(!V.seats||V.portrait!==pe)&&(V.portrait=pe,V.seats=zh(M,V.pair,pe));let Le=V?.seats||M,U=V?Oh(Le.length,pe):{width:9.3,height:5.32},ce=Math.min(ve/U.width,ie/U.height),X=g?lt((s-g.start)/.52,0,1):1;V||Xe(ve,ie);let ue=Le.find(ye=>ye.f.key===g?.event.target);for(let[ye,me]of Le.entries()){let{f:Pe}=me,Je=Pe.key===g?.event.actor?Math.sin(X*Math.PI):0,st=ve*.5+ce*(me.x+((ue?.x??me.x)-me.x)*Je*.56),Ye=ie*.5-ce*(me.y+(V?((ue?.y??me.y)-me.y)*Je*.56:0)),ht=ce*me.scale*1.55,Mt=ce*me.scale*2.17,Et=g?.event,zt=Et?.type==="burst"?Et.members.indexOf(Pe.key):Et?.type==="assist"&&Et.actor===Pe.key?0:-1,Ct=zt>=0&&X<1&&!k;if(Ct){let $t=Math.sin(Math.PI*X),an=Et.type==="burst"?zt-1:me.x<0?-1:1;st+=(ve/2+an*ce*(pe?.83:1.55)-st)*$t,Ye+=(ie/2-ce*.4-Ye)*$t,ht+=(ce*(pe?.8:1.32)-ht)*$t,Mt=ht*1.4}t.save(),!Ct&&v.has(Pe.key)&&(t.globalAlpha=.22),fe(u[ye],st,Ye,ht,Mt,-me.roll,Pe);let Yt=s-(A.get(Pe.key)??-1);if((Ct||!k&&Yt<.46)&&(t.save(),t.translate(st,Ye),t.rotate(-me.roll),t.translate(-ht/2,-Mt/2),t.beginPath(),t.rect(0,0,ht,Mt),t.clip(),t.globalAlpha*=.43,_o(t,ht,Mt,Ct?X:Yt/.46),t.restore()),Pe.mystery&&Pe.side==="enemy"&&M.find($t=>$t.f.side==="enemy")===me){let $t=Ye+Mt*.51,an=Math.max(14,ce*.25);t.fillStyle=Ut,t.fillRect(st-ht*.49,$t,ht*.98,an),t.fillStyle=ln,t.textAlign="center",t.textBaseline="middle",t.font="900 "+Math.max(9,ce*.15)+"px Arial,sans-serif",t.fillText("CHALLENGER",st,$t+an/2,ht*.91)}t.restore()}if(!V){let ye=ie/2,me=_.top;t.textAlign="center",t.fillStyle=ln,t.fillRect(ve/2-ce*.8,ye-ce*.38,ce*1.6,ce*.7),t.fillStyle=rn,t.fillRect(ve/2-ce*.8,ye-ce*.38,ce*1.6,ce*.035),t.fillStyle=_.active?Ut:Ci,t.font="italic 900 "+ce*(me==="VS"?.55:.28)+"px Arial,sans-serif",t.fillText(me,ve/2,ye+.02*ce,ce*1.5),t.fillStyle=Ut,t.font="700 "+Math.max(9,ce*.15)+"px Arial,sans-serif",t.fillText(_.bottom,ve/2,ye+ce*.22,ce*1.5)}if(g&&X<.8&&!k){let ye=ue;ye&&(t.save(),t.strokeStyle=Zr[g.event.type]??Zr.hit,t.globalAlpha=1-X,t.lineWidth=ce*.052,t.beginPath(),t.arc(ve*.5+ye.x*ce,ie*.5-ye.y*ce,ce*(.25+X*1.15),0,zn),t.stroke(),t.restore())}}}return{clear(){Q(),i="",f=[],t.setTransform(1,0,0,1,0,0),t.clearRect(0,0,n.width,n.height)},showBinder:we,plinthPosition(D,j){let ee=Bo(f.length),k=Math.min(D/ee.width,j/ee.height);return[D/2+1.45*k,j/2-(lr.y+.12)*k]},showCarousel:Re,selectCarousel:D=>O.select(D),dragCarousel:D=>O.drag(D),setTilt(D,j){W=D,Te=j},captureInspectionOrigin:I,showInspect:x,showPack:Me,showShop:Be,revealPack:L,showArena:z,attack:re,draw:De,reveal(D){for(let j=d;j<D;j++)se.has(j)||(T[j]=s);d=D,ge&&O.select(Math.max(0,D-1))},turnSlot(D,j){T[D]=j?s-.31:s,se.add(D),ge&&O.select(D)},location(D){let j=h[D];if(!j)return null;let[ee,k,le,Se,ve]=j;return{x:ee,y:k,width:le,statAnchor:ve??{x:ee,bottom:k+Se/2,width:le}}},revealFrame(D,j){C[D]=j?.sweep??1,j?xe.set(D,j):xe.delete(D)},setFoilSweep(D,j){C[D]=j},flip(){c=Math.round(c/Math.PI)*Math.PI+Math.PI},drag(D,j){c+=D*.014,l=lt(l+j*.012,-1,1),o=lt(o+D*.01,-1,1)},pick(D,j){let ee=k=>k&&Math.abs(D-k[0])<k[2]/2&&Math.abs(j-k[1])<k[3]/2;if(i==="binder"){for(let k=E.length-1;k>=0;k--){let{index:le}=E[k];if(le===-2){if(!y)continue;let U=t.getTransform().a;t.save(),t.resetTransform();let ce=t.isPointInPath(y,D*U,j*U);if(t.restore(),ce)return-2;continue}let Se=h[le];if(!Se)continue;let ve=Se[5],ie=D-Se[0],Ve=j-Se[1],pe=ie*Math.cos(ve)+Ve*Math.sin(ve),Le=Ve*Math.cos(ve)-ie*Math.sin(ve);if(Math.abs(pe)<=Se[2]/2&&Math.abs(Le)<=Se[3]/2)return le}return-1}if(i==="carousel"||i==="reveal"&&ge){for(let k=E.length-1;k>=0;k--){let{index:le}=E[k];if(ee(h[le]))return le}return-1}return h.findIndex(ee)},hover(D,j){return b=this.pick(D,j),b},dispose:Q,resize(D,j,ee){n.width=Math.max(1,D*ee),n.height=Math.max(1,j*ee)}}}var Kn=(n,e,t)=>Math.max(0,Math.min(1,(n-e)/(t-e))),Ji=n=>n*n*(3-2*n),oa=-1.19;function mg(n,e){let t=Ji(Kn(n,.02,.29)),i=Kn(n,.285,.54),s=e?Kn(n,.62,.815):0,r=Ji(Kn(n,.8,.95)),a=Ji(Kn(n,.285,.38))*(1-r),o=i*i*(2.35-1.35*i),l=Math.sin(s*Math.PI);return{charge:t,head:o,second:s,aftershock:l,release:r,strength:a,pilot:Ji(Kn(n,.22,.38)),tail:.96*r*r,spread:.57+.43*Ji(Kn(n,.32,.54))+.23*l,exposure:Ji(Kn(n,.035,.25))*(1-r),lift:-.065*t*(1-Ji(Kn(n,.285,.37)))+(.34*Ji(Kn(n,.3,.49))+.11*l)*(1-Ji(Kn(n,.69,.95)))}}var NM=`varying vec2 inkUV;
void main(){inkUV=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,BM=`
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
}`,kM=`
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
}`,OM=`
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
}`,zM=`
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
}`;function gg(n,e){let t=Object.fromEntries(["clock","charge","head","tail","pilot","second","exposure","strength","spread","release","overdrive"].map(h=>[h,{value:0}]));function i(h,u=NM){return new xt({vertexShader:u,fragmentShader:h,uniforms:t,transparent:!0,depthWrite:!1})}let s=n(new Wt(1,1),i(OM)),r=n(new zi(1,1,1,40,22,!0),i(kM,BM)),a=n(new Wt(1,1),i(zM));a.position.set(0,oa,.12);let o=Array.from({length:e?3:2},(h,u)=>{let f=n(new ja(1,.024,6,72),new Ft({color:u===1?16762880:16770967,transparent:!0,depthWrite:!1}));return f.rotation.x=1.32,f});function l(h,u,f,d){t.clock.value=h;for(let m of["charge","head","tail","pilot","second","exposure","strength","spread","release"])t[m].value=u[m];t.overdrive.value=u.aftershock;let g=(e?1.13:1)*(d?.85:1);r.position.set(0,oa,-.61),r.scale.set(g,f,.38),r.visible=u.head>.001&&u.strength>.001;let v=.68;s.position.set(0,oa+(f-v)/2,-.99),s.scale.set(g*(d?3.35:5.7),f+v,1),s.visible=u.exposure>.001;let p=g*(2.85*u.charge+.52*u.strength+.28*u.aftershock);a.scale.set(p,p*.235,1),o.forEach((m,b)=>{let M=[.285,.423,.62][b],_=Kn(h,M,M+(b===2?.2:.3));if(m.visible=_>0&&_<1,!m.visible)return;let w=g*(.46+.75*Math.sin(_*1.9));m.position.set(0,oa+f*_*_,-.45),m.scale.set(w,w*.73,w),m.material.opacity=Math.min(1,_*8,(1-_)*5)*.86})}function c(){for(let h of[s,r,a,...o])h.visible=!1}return{draw:l,hide:c}}var vg=`varying vec2 vUv;
void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,VM=`varying vec2 vUv;uniform sampler2D plate;uniform float opacity;
void main(){vec4 ink=texture2D(plate,vUv);
  float rim=step(.48,max(abs(vUv.x-.5),abs(vUv.y-.5)));
  float luma=dot(ink.rgb,vec3(.21,.72,.07));
  gl_FragColor=vec4(mix(vec3(.30,.16,.019),vec3(1.,.91,.59),max(luma,rim)),opacity*(.35+.65*max(ink.a,rim)));
}`,Go=n=>Math.min(1,Math.max(0,n)),xg=[16730298,12827903,16767849,11497983,16514303],HM=[Ut,16774607,16768666,16777202,12888063],pi=new Ht;function yg(n,e,t){let i=new wt,s=[];function r(m,b,M){let _=M?new Ds(m,b,M):new Bt(m,b);return _.frustumCulled=!1,i.add(_),s.push(()=>{M&&_.dispose(),m.dispose(),b.dispose()}),_}let a=e==="foil",o=a?32:t?48:26,l=a?xg:HM,c=r(a?new $a(1):new Ba(1,2,3),new _n({metalness:a?.78:.24,roughness:.21,emissive:a?4469317:6837777,transparent:!0,depthWrite:!1}),o);for(let m=0;m<o;m++)c.setColorAt(m,new je(l[m%l.length]).multiplyScalar(1.45));let h=r(new Ka(.955,1,a?44:4),new Ft({color:a?16568575:16767570,transparent:!0,depthWrite:!1,side:sn})),u,f,d;if(a){let m=new Ur([new N(-.5,-.46,0),new N(-.22,-.08,.14),new N(.24,.14,.03),new N(.59,.53,-.04)]);d=r(new Qa(m,14,.014,3,!1),new Ft({transparent:!0,depthWrite:!1}),6);for(let b=0;b<6;b++)d.setColorAt(b,new je(xg[b%5]).multiplyScalar(1.8))}else{u=gg(r,t);let m=n.userData.surface;f=r(new Wt(1.55,2.17),new xt({vertexShader:vg,fragmentShader:VM,uniforms:{plate:m.face||m.subject,opacity:{value:0}},transparent:!0,depthWrite:!1}))}let g=t&&!a?r(new Wt(3.65,3.65),new xt({vertexShader:vg,uniforms:{burst:{value:0}},transparent:!0,depthWrite:!1,fragmentShader:`varying vec2 vUv;uniform float burst;
    void main(){
      vec2 p=vUv-.5;float a=atan(p.y,p.x),r=length(p);
      float outer=exp(-abs(r-.27-.20*burst)*35.)*pow(abs(cos(8.*a)),24.);
      float inner=exp(-abs(r-.20-.16*burst)*42.)*pow(abs(sin(6.*a)),24.);
      vec3 gold=mix(vec3(1.,.73,.14),vec3(1.,.97,.79),inner);
      gl_FragColor=vec4(mix(gold,vec3(.76,.64,1.),outer*.12)*1.45,
        (outer+inner)*sin(3.14159*burst));
    }`})):null;g&&(g.position.z=.25);function v(m,b,M,_){g&&(g.material.uniforms.burst.value=Go((m-.57)/.38));let w=Go(a?(m-.18)/.81:(m-.31)/.64);c.visible=w>0&&w<1,c.material.opacity=Math.min(1,w*12,(1-w)*5);for(let T=0;c.visible&&T<o;T++){let A=T*2.39996,y=T*37%101/101,S=T%2?1:-1;if(a)pi.position.set(Math.cos(A)*(.43+w*(.62+y))+.48*w,Math.sin(A)*(.64+w*(.45+y))+.61*w,.14+w*(.24+.64*y));else{let F=(y+w*(1.46+.57*y))%1,B=(_?.8:1)*(.74+.38*y+.13*F);pi.position.set(S*B+.045*Math.sin(A+w*10),oa+F*M*b.head,-.16+.2*Math.cos(A))}let E=.035+y*.054;pi.scale.set(E*(a?1:.52),E*(a?1.7:2.3+3.2*y),E*.58),pi.rotation.set(a?A+w*4:0,A+w*6,a?A+w*2:0),pi.updateMatrix(),c.setMatrixAt(T,pi.matrix)}c.instanceMatrix.needsUpdate=c.visible;let C=Go((m-(a?.54:.28))/(a?.34:.36));if(h.visible=C>0&&C<1,h.position.set(a?.53:0,a?.62:0,.19),h.scale.setScalar((a?.47:1.55)*Math.sqrt(C)+.04),h.material.opacity=(1-C)*.92,a){d.visible=c.visible,d.material.opacity=.82*Math.sin(w*Math.PI);for(let T=0;T<6;T++){let A=T*1.047;pi.position.set(Math.cos(A)*(.6+w*.56),Math.sin(A)*(.86+w*.63),.22),pi.rotation.set(0,A*.5,-.27+A*.16),pi.scale.setScalar(.18+.83*w),pi.updateMatrix(),d.setMatrixAt(T,pi.matrix)}d.instanceMatrix.needsUpdate=!0}else{u.draw(m,b,M,_);let T=Go((m-.04)/.15),A=Go((m-.19)/.13),y=T*(1-A*A);f.visible=y>.001,f.position.set(.69*y,.47*y,.19),f.rotation.z=-.14*y,f.material.uniforms.opacity.value=.8*y}}function p(m){h.visible=!1,f&&(f.visible=!1),u?.hide(),g&&(g.visible=!1),c.material.opacity=Math.min(c.material.opacity,m),d&&(d.material.opacity=Math.min(d.material.opacity,m))}return{root:i,draw:v,fade:p,dispose(){i.removeFromParent();for(let m of s)m();i.clear()}}}var GM=n=>Math.max(0,Math.min(1,n)),Xh=(n,e,t)=>GM((n-e)/(t-e)),WM=n=>n*n*(3-2*n),md=.72,la=n=>!!(n.didLimitBreak&&(n.drawnIsFoil||n.didFoilUpgrade)),Yh=n=>n.isNew??n.gain==="new";function XM(n){let e=[];return Yh(n)&&e.push(["new",.82]),la(n)&&e.push(["double",md]),n.didLimitBreak?e.push(["ascend",.95]):n.overflowDust>0&&e.push(["dust",.67]),(n.drawnIsFoil||n.didFoilUpgrade)&&((n.didLimitBreak||n.overflowDust>0)&&e.push(["pause",.22]),e.push(["foil",n.didLimitBreak?1.28:1.65])),e}function _g(n,e,t){let i=n.card,s=i.statStages,r=i.isFoil&&!i.didFoilUpgrade&&!i.isNew,a=e==="foil",o=e==="ascend",l=a?Xh(t,.18,.72)**1.75:Number(r&&!n.hasFoil),c=WM(a?Xh(t,.54,1.2):o?Xh(t,.3,.74):e==="double"?0:1),h=a?s.afterBreakAtk:s.beforeAtk,u=a?s.afterBreakHp:s.beforeHp,f=a?s.finalAtk:s.afterBreakAtk,d=a?s.finalHp:s.afterBreakHp,g=h+(f-h)*c,v=u+(d-u)*c,p=e==="double"||o&&t<.5?i.prevBreakLevel:i.newBreakLevel;return{phase:e,t,sweep:l,level:p,pillar:o?mg(t,i.isMaxBreakNow):null,showFoil:a?t>=.57:!!l,atk:Math.round(g),hp:Math.round(v),statRoll:(a||o)&&(f>h||d>u)?{atk:g,hp:v,progress:c}:null,ascend:o?Xh(t,.3,.94):0,compact:n.compact}}var qh=class{constructor({flip:e,frame:t,phase:i,settle:s,done:r}){Object.assign(this,{flip:e,frame:t,phase:i,settle:s,done:r}),this.tracks=[]}get active(){return this.tracks.length>0}play(e,{compact:t=!1,manual:i=!1,reduced:s=!1}={}){this.finish();let r=0;this.tracks=e.map(({card:l,index:c})=>{let h=XM(l),u=h.every(([f])=>f==="new");return{card:l,index:c,sequence:h,compact:t,manual:i,ordinaryFlip:u,hasFoil:h.some(([f])=>f==="foil"),flipAt:t&&u?r++*.055:0,flipped:!1,current:null}});for(let l of this.tracks)t&&!l.ordinaryFlip&&r&&(l.flipAt=(r-1)*.055+.3),l.rate=t?.6:1,l.start=l.flipAt+(i||Yh(l.card)||la(l.card)?0:l.card.foilRevealMode==="reversal"&&!l.card.didLimitBreak?.32:.14)*l.rate;if(s){this.finish();return}let a=performance.now(),o=l=>{for(let c of this.tracks)this.advance(c,(l-a)/1e3);this.tracks.every(c=>c.finished)?this.finish(!1):this.raf=requestAnimationFrame(o)};o(a)}advance(e,t){if(e.finished||t<e.flipAt)return;if(e.flipped||(e.flipped=!0,this.flip(e)),!e.sequence.length){e.finished=!0;return}let i=(t-e.start)/e.rate;if(i<0){this.frame(e,{..._g(e,"waiting",0),atk:e.card.statStages.beforeAtk,hp:e.card.statStages.beforeHp,level:e.card.prevBreakLevel});return}for(let[s,r]of e.sequence){let a=s==="pause"?r/e.rate:r;if(i<a){let o=s==="foil"?i*1.65/r:i;e.current!==s&&(e.current=s,this.phase(e,s,e.rate*(s==="foil"?r/1.65:1))),this.frame(e,_g(e,s,o));return}i-=a}this.settle(e),e.finished=!0}finish(e=!0){if(!this.active)return!1;cancelAnimationFrame(this.raf);for(let t of this.tracks)e&&this.flip(t,!0),t.finished||this.settle(t,e);return this.tracks=[],this.done(),!0}};var Wo=n=>Math.min(1,Math.max(0,n)),$h=n=>1-(1-Wo(n))**3,Kh=["#fff6ab","#ffcd43","#b56d17","#fffbea"],Zh=["#fff1ff","#c3bcff","#9957ec","#ff83cc"];function Zn(n,e,t){n.beginPath(),n.moveTo(t[0],t[1]);for(let i=2;i<t.length;i+=2)n.lineTo(t[i],t[i+1]);n.closePath(),n.fillStyle=e,n.fill()}function Mg(n,e){let t=n.createLinearGradient(0,-.72,.56,.69);t.addColorStop(0,e[3]),t.addColorStop(.26,e[1]),t.addColorStop(.5,e[2]),t.addColorStop(.83,e[0]),t.addColorStop(1,e[2]),Zn(n,t,[0,-1,.83,-.12,0,1]);let i=n.createLinearGradient(0,-1,.83,-.12);i.addColorStop(0,e[2]),i.addColorStop(.54,e[0]),i.addColorStop(1,e[1]),Zn(n,i,[0,-1,.83,-.12,.24,.05]),Zn(n,e[3],[0,-1,.24,.05,0,-.12]),Zn(n,e[0],[0,-.12,.24,.05,0,1]),Zn(n,e[1],[.24,.05,.83,-.12,.44,.23]),Zn(n,e[3],[.24,.05,.83,-.12,.31,.065]),Zn(n,e[2],[0,1,.24,.05,.13,.53])}function bg(n,e,t,i,s){n.save(),n.globalAlpha=i;for(let r=0;r<s;r++){n.save(),n.rotate(r*2.39996);let a=e*(.32+t*(.78+r%5*.14)),o=e*(.12+r%4*.1),l=e*(r%3===0?.024:.008);Zn(n,(r%2?Kh:Zh)[r%4],[a,0,a+o,-l,a+o*1.24,0]),n.restore()}n.restore()}function gd(n,e,t){let i=e.compact,s=document.createElement("div");s.className="double-reveal "+(t?"double-intro":"double-wings")+(i?" batch":"");let r=document.createElement("canvas");s.append(r);let a;if(t){a=document.createElement("div"),a.className="double-title";let v=document.createElement("b"),p=document.createElement("i"),m=document.createElement("b");v.textContent="\u95EA\u5361",p.textContent="\xD7",m.textContent=e.card.isMaxBreakNow?"\u6EE1\u7834":"\u7A81\u7834",a.append(v,p,m),s.append(a)}n.append(s);let o=t&&!i,l=n.getBoundingClientRect(),c=o?l.width/Math.max(1,l.height):i?5/7:1,h=o?Math.min(1500,Math.ceil(l.width*Math.min(devicePixelRatio,2))):i?320:720;r.width=Math.max(1,h),r.height=Math.max(1,Math.min(1800,Math.round(h/c)));let u=r.getContext("2d"),f=r.width,d=r.height;function g(v,p){if(!o){if(!p)return;s.style.left=p.x+"px",s.style.top=p.y+"px",s.style.width=(i?p.width:Math.min(p.width*2.25,l.width*1.2))+"px"}let m=Wo(t?v/md:(v-.42)/.85);if(s.style.opacity=String(t?1-$h((m-.87)/.14):Math.sin(m*Math.PI)),!t&&(m===0||m===1))return;u.clearRect(0,0,f,d),u.save(),u.translate(f*.5,d*(t?.44:.5));let b=Math.min(f,d)*(t?.29:.41);if(t){let M=Wo((m-.27)/.67);u.rotate(-.095);let _=d*(i?.43:.31);Zn(u,"#0a0913f2",[-f,-_,f,-_*.73,f,_,-f,_*.82]),Zn(u,Kh[1],[-f,-_,f,-_*.73,f,-_*.73+2,-f,-_+6]),Zn(u,Zh[1],[-f,_*.82,f,_,f,_-5,-f,_*.82-2]);let w=$h(m/.31),C=b*(1-w)*1.04;bg(u,b,$h(M),.78*(1-M),i?12:34),u.save(),u.rotate(-.39+m*.33),u.lineWidth=b*.012;for(let T of[-1,1]){let A=T*Math.PI*.5+m*1.18;u.strokeStyle=T<0?"#ffdb7e":"#c3bcff",u.beginPath(),u.ellipse(0,0,b*(1.3+.23*M),b*.45,0,A,A+2.55),u.stroke()}u.restore();for(let T of[-1,1])u.save(),u.translate(T*C,-T*C*.23),u.scale(T*b*(.75+.1*Math.sin(M*Math.PI)),b),Mg(u,T<0?Kh:Zh),u.restore();M>0&&M<.78&&(u.save(),u.scale(f*.49,b),u.globalAlpha=1-M/.78,Zn(u,"#fff7db",[-1,0,-.035,-.023,0,-.38,.024,-.018,1,0,.026,.018,0,.35,-.03,.016]),u.restore()),a.style.setProperty("--hit",String(Math.sin(Math.PI*Wo((m-.27)/.36))))}else{let M=$h(m);bg(u,b,M,1-m,i?12:28);for(let _ of[-1,1]){u.save(),u.scale(_,1),u.translate(b*(.32+.38*M),b*.05);for(let w=0;w<3;w++)u.save(),u.rotate(.34+M*.44+w*.26),u.translate(b*(.08+w*.085)*M,-b*(.04+w*.085)*M),u.scale(b*(.29-w*.049),b*(.87-w*.16)),Mg(u,_<0?Kh:Zh),u.restore();u.restore()}}u.restore()}return{paint:g,remove:()=>s.remove()}}var Rn=n=>Math.min(1,Math.max(0,n)),At=(n,e)=>{let t=document.createElement("div");return t.className=n,e&&(t.textContent=e),t};function Sg(n,e,t,i){let s=At("stat-counter"),r=At("stat-caption",e);i>t&&r.append(At("stat-gain","+"+(i-t)));let a=At("stat-wheels"),o=String(i).length,l=Array.from({length:o},(c,h)=>{let u=At("stat-digit"),f=At("stat-strip");return u.append(f),a.append(u),{place:10**(o-1-h),strip:f,current:null}});return s.append(r,a),n.append(s),c=>{for(let h of l){let{current:u,next:f,offset:d}=Eh(c,h.place);h.current!==u&&(h.strip.textContent=(u||"\xA0")+`
`+f,h.current=u),h.strip.style.transform="translateY("+-d+"em)"}}}function wg(n){let e=new Map;function t(r){let a=e.get(r);a?.root?.remove(),a?.statAnchor?.remove(),a?.doubleEffect?.remove(),e.delete(r),e.size||n.classList.remove("is-lit")}function i(r,a){if(t(r.index),a==="pause")return;if(a==="double"){e.set(r.index,{doubleEffect:gd(n,r,!0)});return}if(a==="new"){let E=At("new-reveal"+(r.compact?" batch":""));E.dataset.slot=r.index,E.setAttribute("aria-hidden","true");let F=At("new-seal"),B=At("new-impact");for(let O=0;O<10;O++){let Y=At("new-ray");Y.style.setProperty("--angle",O*36+9+"deg"),B.append(Y)}F.append(At("new-word","NEW"),At("new-caption","\u9996\u6B21\u6536\u5F55")),E.append(B,F),n.append(E),e.set(r.index,{root:E,seal:F,rays:B});return}let o=r.card,l=a==="foil",c=a==="dust",h=l&&la(o)?gd(n,r,!1):null,u=At("reveal-card-fx "+a+(r.compact?" batch":""));u.dataset.slot=r.index;let f=c?null:At("reveal-stat-anchor "+a+(r.compact?" batch":"")),d=At("reveal-slug"),g=At("reveal-title",l?o.didFoilUpgrade?"\u2726 FOIL UPGRADE":"\u2726 KIRA FOIL":c?"\u6EE1\u7834\u8F6C\u5316":"LIMIT BREAK"),v=At("reveal-subtitle",l?o.didFoilUpgrade?"\u95EA\u5361\u5347\u683C":"\u9540\u5F69\u95EA\u5361":c?"+"+o.overflowDust+" \u8679\u5F69\u95EA\u7C89":"\u754C\u9650\u7A81\u7834");d.append(g,v);let p=At("kira-die","\u2726 \u95EA / KIRA"),m=At("reveal-stat-jump"),b=At("reveal-register"),M=[],_=At("max-break-seal","\u2605 MAX LIMIT BREAK // \u6EE1\u7834\u8FBE\u6210 \xD71.25 \u2605"),w=o.statStages,C,T;if(c)o.dustMultiplier>1&&d.append(At("dust-mult","\xD7"+o.dustMultiplier));else{m.append(At("jump-mult",l?"\xD71.1":"\u5F53\u524D\u500D\u7387 \xD7"+(1+.05*o.newBreakLevel).toFixed(2)));let E=l?w.afterBreakAtk:w.beforeAtk,F=l?w.afterBreakHp:w.beforeHp,B=l?w.finalAtk:w.afterBreakAtk,O=l?w.finalHp:w.afterBreakHp;if(B>E||O>F){m.classList.add("has-gains");let Y=At("stat-pair");C=Sg(Y,"ATK",E,B),T=Sg(Y,"HP",F,O),m.append(Y)}}if(a==="ascend"){b.append(At("break-counter",o.prevBreakLevel+" \u2192 "+o.newBreakLevel));for(let E=1;E<=5;E++){let F=At("break-gem");b.append(F),M.push(F)}d.append(b),u.append(_,At("ascend-trails"))}let A=[];if(c)for(let E=0;E<8;E++){let F=At("dust-mote");u.append(F),A.push(F)}u.append(d),l&&u.append(p),n.append(u),f&&(f.dataset.slot=r.index,f.append(m),n.append(f));let y=n.getBoundingClientRect(),S=document.querySelector('.wallet [title="\u8679\u5F69\u95EA\u7C89"]')?.getBoundingClientRect();e.set(r.index,{layerWidth:y.width,root:u,heading:d,stamp:p,stats:m,statAnchor:f,crown:_,chain:M,dustMotes:A,atkCounter:C,hpCounter:T,doubleEffect:h,dustX:S?S.x+S.width/2-y.x:y.width,dustY:S?S.y+S.height/2-y.y:0})}function s(r,a,o){let l=e.get(r.index);if(l?.doubleEffect?.paint(a.t,o),l?.seal){let{root:S,seal:E,rays:F}=l,B=o?.statAnchor;S.hidden=!B&&r.compact,B&&(S.style.left=B.x+"px",S.style.top=B.bottom-B.width*.64+"px",S.style.width=B.width+"px");let O=Rn(a.t/.16),Y=Rn((a.t-.54)/.28),H=1+.24*(1-O)**2-.07*Math.sin(Math.PI*O)-.34*Y*Y;E.style.transform="translate(-50%,-50%) translateY("+-63*Y+"%) rotate("+(-9+3*O)+"deg) scale("+H+")",S.style.opacity=String(1-Y**3);let te=Rn((a.t-.06)/.38);F.style.transform="scale("+(.6+.63*(1-(1-te)**3))+")",F.style.opacity=String(1-te*te);return}if(!l?.root||!o)return;let{root:c,heading:h,stamp:u,stats:f,crown:d,chain:g,dustMotes:v}=l,{phase:p,t:m}=a,b=p==="foil",M=p==="dust",_=o.width,w=_*1.4;c.style.left=o.x+"px",c.style.top=o.y+"px",c.style.width=_+"px",c.style.setProperty("--head-inset",Math.max(10,115+w/2-o.y)+"px");let C=Rn(((b?1.65:M?.67:.95)-m)/(b?.18:.09));c.style.opacity=String(C);let T=Rn((m-(b?.49:M?0:.2))/.105);if(h.style.opacity=String(T),h.style.transform="translateX(-50%) skewX(-10deg) rotate(-3deg) translateX("+(1-T)*-22+"px)",b){r.compact||(n.classList.add("is-lit"),n.style.setProperty("--spot-x",o.x+"px"),n.style.setProperty("--spot-y",o.y+"px"),n.style.setProperty("--spot-size",_*.92+"px"),n.style.setProperty("--spot-opacity",String(Rn(m/.08)*Rn((1.65-m)/.25))));let S=Rn((m-.55)/.22);u.style.opacity=String(Rn(S*5)*Rn((.89-m)/.11)),u.style.transform="rotate(8deg) scale("+(1+1.2*(1-S)**3-.13*Math.sin(S*Math.PI*2))+")"}else if(M)v.forEach((S,E)=>{let F=Rn((m-E*.017)/.49),B=(1-F)*Math.cos(E*2.4)*_*.51+(l.dustX-o.x)*F*F,O=(1-F)*Math.sin(E*2.4)*w*.46+(l.dustY-o.y)*F*F-w*.4*Math.sin(F*Math.PI);S.style.transform="translate("+B+"px,"+O+"px) rotate(45deg) scale("+(1-F)+")",S.style.opacity=String(Math.sin(Math.PI*F))});else{if(!r.compact){let E=o.x+_*.72+100<l.layerWidth?1:-1,F=Math.min(110,l.layerWidth/2),B=Math.max(F,Math.min(l.layerWidth-F,o.x+E*_*.67));h.style.left=_/2+B-o.x+"px"}c.style.setProperty("--rise",-w*.48*a.pillar.head+"px"),c.style.setProperty("--rise-alpha",String(Math.sin(Math.PI*Rn((m-.3)/.65)))),g.forEach((E,F)=>{E.classList.toggle("lit",F<a.level);let B=Rn((m-(r.card.isMaxBreakNow?.52+F*.064:.49))/.2),O=r.card.isMaxBreakNow||F===a.level-1?Math.sin(B*Math.PI):0;E.style.setProperty("--burst",String(O))});let S=r.card.isMaxBreakNow&&m>=.7;d.hidden=!S,c.classList.toggle("maxed",S)}if(M)return;let A=o.statAnchor;l.statAnchor.style.left=A.x+"px",l.statAnchor.style.width=A.width+"px",l.statAnchor.style.setProperty("--slot-bottom",A.bottom+"px"),a.statRoll&&l.atkCounter&&(l.atkCounter(a.statRoll.atk),l.hpCounter(a.statRoll.hp),f.classList.toggle("landed",a.statRoll.progress===1));let y=Rn((m-(b?.37:.13))/.13);l.statAnchor.style.opacity=String(y*C)}return{mount:i,paint:s,clear:t}}function qM(n,e,t,i){let s=new Jc({canvas:n,context:t,alpha:!0,antialias:!0,powerPreference:"high-performance"});s.setClearColor(0,0),s.toneMapping=si;let r=s.capabilities.getMaxAnisotropy();e.anisotropy=Math.min(16,r);let a=ig(e,r);e.cardBacks=a,s.shadowMap.enabled=!i,s.shadowMap.type=$l;let o=new Ls,l=new fn(26,1,.1,60);l.position.set(0,0,14),l.lookAt(0,0,0);let c=V0(s);o.environment=c.texture,o.environmentIntensity=1.05;let h=new ks(16054527,2.12);h.position.set(-3.8,5,7),h.castShadow=!i,h.shadow.mapSize.set(2048,2048),Object.assign(h.shadow.camera,{left:-6,right:6,top:5,bottom:-5}),h.shadow.bias=-7e-4,h.shadow.normalBias=.008,o.add(h);let u=new ks(14478591,1);u.position.set(4,-1,4),o.add(u);let f=new ks(16777215,1.4);f.position.set(2.5,4,-3),o.add(f),o.add(new io(15528954,5069156,.77));let d=new wt,g=new wt,v=new wt;o.add(d),d.add(g,v);let p=fg(v),m,b,M,_,C=!i&&s.extensions.has("EXT_color_buffer_float")?[...t.getInternalformatParameter(t.RENDERBUFFER,t.RGBA16F,t.SAMPLES)].filter(G=>G>=2&&G<=8):[];if(C.length){let G=new nn(1,1,{type:An});m=new th(s,G),_=new nh(o,l),m.addPass(_),b=new qr(new Ee(1,1),.21,.2,1.03),Object.assign(b.blendMaterial,{blending:Kl,blendSrc:Nr,blendDst:Nr,blendEquation:ni,blendSrcAlpha:Zl,blendDstAlpha:Nr,blendEquationAlpha:ni}),m.addPass(b),M=new ih,M.needsSwap=!1,m.addPass(M)}let T=1,A=1,y=1,S=1,E="",F=0,B=0,O=5,Y=4,H=0,te=0,W=0,Te=0,ge=0,V=0,se=null,xe=null,J=null,Q=null,be=[],fe=null,ke=null,ze=null,Xe=0,pt=0,it=-1,qe=9,P=null,Ce=null,we=null,Re=0,Me=0,Be=[],Ae=null,I=null,x=0,L=0,z=!1,re=[],K=0,De=new Ee,D=new ro,j=new Ee,ee=gn(),k=gn(),le=Wh(),Se=gn(),ve=!1,ie=null,Ve=0,pe=0,Le=0,U=0;function ce(G){G&&(G.removeFromParent(),ea(G))}let X=new Map,ue=new Set,ye=new Map;function me(){for(let G of ye.keys())G.dispose();ye.clear();for(let G of X.values())G.dispose();X.clear()}function Pe(G){me(),ue.clear(),ea(g),p.reset(),n.style.cursor="";let Z=G==="pack"||G==="shop";h.intensity=Z?1.26:2.12,o.environmentIntensity=Z?.82:1.05,l.position.set(0,0,14),l.zoom=1,l.lookAt(0,0,0),E=G,B=0,K=0,se=xe=J=Q=fe=ke=P=Ce=null,ze=null,be=[],re=[],x=L=0,it=-1,Xe=pt=W=Te=0,G!=="inspect"&&(Ae=null)}function Je(G,Z){O=G,Y=Z,st()}function st(){l.aspect=T/A;let G=Ye()*(A/y);l.fov=2*Math.atan(G/28)*180/Math.PI,l.updateProjectionMatrix()}function Ye(){return Math.max(Y,O*y/T)}function ht(G,Z,he,ne=0){if(T=G,y=Z,A=Z+2*ne,S=he,s.setPixelRatio(S),s.setSize(T,A,!1),m){s.getDrawingBufferSize(j);let{x:de,y:_e}=j,Ue=de*_e<=175e4?8:4,Ne=Math.max(Math.min(...C),...C.filter(Oe=>Oe<=Ue)),Ke=m.readBuffer;Ke.samples!==Ne&&(Ke.dispose(),Ke.samples=Ne),m.setSize(de,_e)}E==="reveal"?Jn():E==="arena"&&ie&&ie.portrait!==T/y<.86?ha():st()}function Mt(G,Z,he){let ne=G.children.map(Ue=>Ue.userData.card),de=aa(ne,he?0:Math.floor(ne.length/2)),_e=G.children.map((Ue,Ne)=>({model:Ue,position:Ue.position.clone(),roll:Ue.rotation.z,track:de[Ne]}));return{outgoing:G,departing:_e,elapsed:0,tracks:aa(Z,he?0:Math.floor(Z.length/2))}}function Et(G,Z=0){let he=E==="binder"?Math.sign(Z-Re):0;if(se&&E==="binder"){P&&ce(P.outgoing);let de=se.refill(G.slice(0,5));he?P=Mt(de,G,!1):(ce(de),P=null)}else Pe("binder"),se=hg(e,G.slice(0,5),l.position.z),g.add(se.root);Re=Z,it=-1,se.cassette.userData.index=-2,re=[...se.cards,...se.cassette.children.filter(de=>!de.userData.slot)];let ne=Bo(se.cards.length);Je(ne.width,ne.height)}function zt(G,Z,he=0){if(he&&E==="carousel"){P&&ce(P.outgoing);let ne=new wt;g.add(ne),ne.add(...re),P=Mt(ne,G,!0)}else Pe("carousel");le.open(Z,0),re=G.map((ne,de)=>{let _e=or(e,ne,{printWidth:e.tableWidth,fullBack:!1});return _e.userData.index=de,Vh(_e),g.add(_e),_e}),Je(Cn.width,Cn.height)}function Ct(G=1,Z=[]){Pe("pack"),H=te=0;let he=new wt,ne=Nh(e,G);for(let[de,_e]of Z.entries()){let Ue=Nh(e,_e);Ue.pack.rotation.set(-.1,de?-.26:.2,de?-.23:.23),Ue.pack.position.set(de?.7:-.73,de?.08:.02,-.35-de*.055),he.add(Ue.pack)}ne.pack.rotation.set(-.02,-.09,-.065),ne.pack.position.z=.24,he.add(ne.pack),xe={group:he,...ne},g.add(he),Je(Z.length?4.42:3.96,4.22)}function Yt(G,Z){if(J?.editions!==Z){Pe("shop"),J={editions:Z,...cg(g,Z,G)};for(let[ne,de]of Z.entries()){let{pack:_e}=Nh(e,de.id);_e.rotation.set(-.03,-.22,-.09),_e.userData.index=ne,g.add(_e),re.push(_e)}Je(9.26,4.7)}J.select(G);let he=Z.findIndex(ne=>ne.id===G);for(let[ne,de]of Z.entries()){let _e=re[ne],Ue=zo(ne,he);_e.position.set(Ue.x,Ue.y,Ue.z),_e.scale.setScalar(de.id===G?.92:.81)}}function $t(G,Z){if(!xe||Z)return;g.attach(xe.strip),ze={stripPosition:xe.strip.position.clone(),stripRoll:xe.strip.rotation.z,wrapperY:xe.group.position.y};let he=Math.max(0,...G.map(Tt)),ne=nr[he],de=g.worldToLocal(xe.strip.localToWorld(gn(0,1.34,.22)));p.beam(de,gn(de.x+.47,de.y+3.4,de.z-.25),he>=2?ne:rn,1.39,.6),p.shock(de,ne,2.24),p.burst(de,ne,82,1.17,1.38)}function an(G){let Z=re.find(_e=>_e.userData.card?.id===G);if(we=null,!Z||!["binder","carousel","reveal"].includes(E))return;let he=n.getBoundingClientRect(),ne=Z.getWorldPosition(gn()).project(l),de=Z.localToWorld(gn(.775,0,0)).project(l);we={x:he.left+(ne.x+1)*he.width/2,y:he.top+(1-ne.y)*he.height/2,width:Math.abs(de.x-ne.x)*he.width}}function ji(G,Z=1,he=!1){let ne=E==="inspect"&&G.id===Ae,de=ne&&I==="pending",_e=ne&&G.isFoil&&!Be[0]?.isFoil&&Z===0,Ue=we;if(we=null,Pe("inspect"),!ne){Te=W=0;let Ne=G.mystery||Tt(G)===2;H=Ne?-.12:0,te=Ne?-.06:0,V=-.39,ge=-.12}if(_e&&(H=V=Math.round(V/zn)*zn,te=ge=0),Ae=G.id,I=G.artStatus,Be=[G],Q=or(e,G,{sweep:Z}),Vh(Q),g.add(Q),re=[Q],he?Je(Cn.width,Cn.height):Je(2.12,2.79),Ue){let Ne=n.getBoundingClientRect(),Ke=Ye()/y;Ce={source:gn((Ue.x-Ne.left-Ne.width/2)*Ke,(Ne.top+Ne.height/2-Ue.y)*Ke,0),scale:Ue.width*Ke/1.55}}if(de&&G.artStatus==="ready"){let Ne=gn(0,.08,.25),Ke=nr[Tt(G)];p.shock(Ne,Ke,2.8),p.burst(Ne,Ke,88,1.35)}}function Jn(){ve?Je(Cn.width,Cn.height):T/y<1.12?Je(5.85,5.47):Je(9.15,3.58)}function Ri(G){let Z=T/y<1.12,he=Z?3:5,ne=Math.floor(G/he),de=Math.min(he,be.length-ne*he),_e=G%he-(de-1)/2;return{x:_e*(Z?1.63:1.64),y:Z?(.5-ne)*2.38:Math.cos(_e*.68)*.21,z:.06+G*.014,roll:_e*-.052}}function Vn(G,Z=0,he=[],ne=!1){let de=E==="reveal"&&G.length===Be.length&&G.every((Ue,Ne)=>Ue.id===Be[Ne]?.id),_e=de?be.map(Ue=>Ue.rotation.y):null;Pe("reveal"),Be=G,Me=Z,ve=ne,ne&&le.open(Math.max(0,Z-1),0),de&&(B=1.1),be=G.map((Ue,Ne)=>{let Ke=or(e,Ue.didLimitBreak?{...Ue,revealInk:!0}:Ue,{printWidth:e.tableWidth,backFacing:!0,sweep:he[Ne]??1,foilCue:Ue.foilRevealMode==="direct"});return Ke.userData.index=Ne,Ke.rotation.y=_e?.[Ne]??(Ne<Z?0:Math.PI),Ke.userData.flipAngle=Ke.rotation.y,g.add(Ke),Ke}),re=be,Jn()}function Ms(G){for(let Z=Me;Z<G&&Z<be.length;Z++){let he=Be[Z],ne=Tt(he),de=ve?ee.set(0,0,.26):be[Z].position;ue.has(Z)||(ne>1&&p.shock(de,nr[ne],2.29),p.burst(de,nr[ne],ne>1?47:18,ne>1?.8:.56))}Me=G,ve&&le.select(Math.max(0,G-1))}function ca(G,Z,he){if(!Z&&he&&!z&&!ue.has(G)){let ne=Tt(Be[G]),de=be[G].position;ne>1&&p.shock(de,nr[ne],2.29),p.burst(de,nr[ne],ne>1?47:18,ne>1?.8:.56)}ue.add(G),Z&&be[G]&&(be[G].userData.flipAngle=0),ve&&le.select(G)}function Jh(G,Z,he){let ne=E==="inspect"?Q:be[G];if(!ne)return;let de=ne.userData,_e=de.surface,Ue=["ascend","foil"].includes(Z?.phase)?Z.phase:null;if(de.reveal?.phase!==Z?.phase||!Z){let Oe=X.get(G);if(he&&Oe?(Oe.fade(1),ye.set(Oe,.1)):Oe?.dispose(),X.delete(G),Ue){let tt=yg(ne,Ue,de.card.isMaxBreakNow);v.add(tt.root),X.set(G,tt)}}de.reveal=Z,(!Z||Z.phase!=="ascend")&&(_e.flash.value=0),_e.uFusionFlash.value=Z?.phase==="ascend"?Math.max(0,1-Math.abs(Z.t-.32)/.035):0;let Ne=Z?.phase==="foil",Ke=Z&&(Ne||Z.phase==="ascend")?lt((Z.t-(Ne?.65:.43))/.4,0,1):0;_e.uStatPulse.value=Math.sin(Math.PI*Ke)*(Ne?-1:1),_e.uAscendProgress.value=Z?.ascend??0,_e.uFoilSweep.value=Z?.sweep??1,de.paintFoil?.(_e.uFoilSweep.value,Z)}function jh(G){let Z=E==="inspect"?Q:be[G];if(!Z)return null;let he=Z.getWorldPosition(ee).project(l),ne=Z.localToWorld(k.set(.775,0,0)).project(l),de=E==="reveal"&&!ve?Ri(G):{x:0,y:0,z:0},_e=y/Ye()*l.position.z/(l.position.z-de.z);return{x:(1+he.x)*T/2,y:(1-he.y)*A/2-(A-y)/2,width:Math.max(1.1*y/Ye(),Math.abs(ne.x-he.x)*T),statAnchor:{x:T/2+de.x*_e,bottom:y/2+(1.085-de.y)*_e,width:1.55*_e}}}function Qh(G,Z){let he=E==="inspect"?Q:be[G],ne=he?.userData.surface;ne?.uIsFoil.value&&(!z&&ne.uFoilSweep.value===0&&Z>0&&Z<1&&(L=Math.max(L,.022),p.burst(he.position,Bn,19,.62,.46)),Fh(he,Z))}function eu(G,Z={}){if(Pe("arena"),fe=ug(e,G,Z),g.add(fe.root),ie=Z.compact?{pair:["player","enemy"].map(he=>G.find(ne=>ne.side===he)?.key),portrait:null}:null,ie?ha():Je(9.3,5.32),re=[...fe.entries.values()].map(he=>he.card),!Z.preview)for(let he of kh(G,Z.mode))R(fe.entries.get(he.key))}function ha(){ke&&(q(ke),ke=null),ie.portrait=T/y<.86;let G=Oh(fe.slots.length,ie.portrait);Je(G.width,G.height);for(let{f:Z,x:he,y:ne,z:de,roll:_e,scale:Ue,yaw:Ne}of zh(fe.slots,ie.pair,ie.portrait)){let Ke=fe.entries.get(Z.key);Ke.home.set(he,ne,de),Ke.scale=Ue,Ke.angle=_e,Ke.card.position.copy(Ke.home),Ke.card.scale.setScalar(Ue),Ke.card.rotation.set(-.018,Ne+(Z.mystery?Math.PI:0),_e)}}function R({card:G,slot:Z}){Z.f.mystery||!Z.f.isFoil||G.userData.foilEntered||(G.userData.foilArrival=B,G.userData.foilEntered=!0)}function q(G){if(!G)return;let{a:Z,b:he,e:ne}=G;for(let{entry:de,visible:_e}of G.cast||[])de.card.position.copy(de.home),de.card.scale.setScalar(de.scale),de.card.rotation.z=de.angle,de.card.visible=_e,Fh(de.card,1);Z.card.position.copy(Z.home),he.card.position.copy(he.home),Z.card.rotation.z=Z.angle,he.card.rotation.z=he.angle,Z.card.scale.setScalar(Z.scale),he.card.scale.setScalar(he.scale),he.hp=ne.hp,he.cracks.visible=he.hp>0&&he.hp/he.totalHp<.32,ne.dead&&(he.card.visible=!1,he.shadow&&(he.shadow.visible=!1))}function ae(G){if(!fe||!G)return;ke&&oe(.64,z);let Z=fe.entries.get(G.actor),he=fe.entries.get(G.target);if(!Z||!he)return;ie&&(!ie.pair.includes(G.actor)||!ie.pair.includes(G.target))&&(ie.pair=[G.actor,G.target],ha()),R(Z),R(he),fe.matchup?.(Z.slot,he.slot);let de=(G.type==="burst"?G.members:G.type==="assist"?[G.actor]:[]).map(_e=>fe.entries.get(_e)).filter(Boolean).map(_e=>({entry:_e,visible:_e.card.visible}));ke={a:Z,b:he,e:G,t:0,impact:!1,cast:de}}function oe(G,Z){if(!ke)return;let he=ke,{a:ne,b:de,e:_e}=he;he.t+=G/(Z?.2:.6);let Ue=lt(he.t,0,1),Ne=_e.type,Ke=["skill","assist","burst"].includes(Ne),Oe=Ne==="dodge",tt=Math.sin(Math.PI*lt(Ue/.26,0,1)),nt=.49,Ze=Ue<nt?qt(lt((Ue-.18)/(.49-.18),0,1)):1-qt((Ue-nt)/(1-nt)),ut=(Ke?.18:.67)*Ze-(Z?0:tt*.12);if(ne.card.position.lerpVectors(ne.home,de.home,ut),ne.card.position.z+=Ze*(Ke?.53:.41),ne.card.rotation.z=ne.angle+tt*.13-Ze*.08,ne.card.scale.setScalar(ne.scale*(1+(Ke?.17:.05)*Ze)),he.cast.length&&!Z){let ft=Math.sin(Math.PI*Ue),Pt=Ne==="burst",Vt=ie?.portrait?.83:1.55;he.cast.forEach(({entry:Hn},jn)=>{let bs=Hn.card;bs.visible=!0;let Xo=Pt?(jn-1)*Vt:(ne.home.x<=0?-1:1)*Vt;bs.position.set(en(Hn.home.x,Xo,ft),en(Hn.home.y,Pt?.4:.05,ft),Hn.home.z+ft*1.1),bs.scale.setScalar(en(Hn.scale,ie?.portrait?.52:.85,ft)),bs.rotation.z=Hn.angle*(1-ft),Fh(bs,Ue)})}if(Ue>=.33&&Oe){let ft=Math.sin(Math.PI*lt((Ue-.33)/.67,0,1));de.card.position.set(de.home.x,de.home.y+(ie?.23:.63)*ft,de.home.z+ft*.24),de.card.rotation.z=de.angle+.33*ft}if(Ue>=nt&&!he.impact){he.impact=!0,fe.board.updateMatrixWorld(!0),ne.card.getWorldPosition(ee),de.card.getWorldPosition(k),v.worldToLocal(ee),v.worldToLocal(k);let ft={daily:"#f5b800",festival:"#e6324b",armored:"#2b66ff",awakened:"#e62e8a",parallel:"#d6d2e6"}[_e.lineage]||Zr[Ne]||Zr.hit;(Ke||Ne==="combo")&&p.beam(ee,k,ft,Ke?.48:.19),Oe&&p.afterimage(k,de.scale,de.angle),Oe||p.shock(k,ft,_e.dead?3.14:Ke?2.63:1.83,_e.dead),p.burst(k,ft,_e.dead?96:Ke?72:Oe?25:38,_e.dead?1.57:.97),Oe||(de.card.userData.surface.flash.value=Ke?.78:.62,L=Z?0:_e.dead?.11:Ne==="critical"?.072:.036),!Z&&Ke&&!ie&&(x=ne.card.userData.card.rarity==="UR"?.19:.1)}if(Ue>nt&&!Oe){let ft=Math.sin(Math.PI*(Ue-nt)/(1-nt));if(de.card.position.lerpVectors(de.home,ne.home,-ft*.095),de.card.rotation.z=de.angle+ft*.16,_e.dead){let Pt=qt(lt((Ue-.6)/.4,0,1));de.card.scale.setScalar(de.scale*(1-.95*Pt)),de.card.rotation.z+=Pt*1.1}}de.card.userData.surface.flash.value*=Math.exp(-G*7),Ue>=1&&(q(he),ke=null)}function $(G,Z){if(!P)return;if(P.elapsed+=G,Z||P.elapsed>=Ho){ce(P.outgoing),P=null;return}let{outgoing:he,elapsed:ne}=P;if(he.visible=ne<Vo,!he.visible)return;let de=Ye();for(let{model:_e,position:Ue,roll:Ne,track:Ke}of P.departing){let Oe=Gh(ne,Ke);_e.position.set(Ue.x+Oe.x*de,Ue.y+Oe.y*de,Ue.z),_e.rotation.z=Ne+Oe.roll}}function Ie(G,Z){qe+=G;let he=1-Math.exp(-G*6);l.position.x=en(l.position.x,Z?0:Xe*.21,he),l.position.y=en(l.position.y,Z?0:-pt*.1,he),l.lookAt(0,0,0);let ne=P;se.cassette.rotation.z=yt.roll,se.cassette.rotation.y=yt.yaw+(Z?0:Xe*.065),se.cassette.rotation.x=yt.pitch+(Z?0:pt*.04),Se.set(0,0,1).applyQuaternion(se.cassette.quaternion);let de=Math.floor(se.cards.length/2),_e=ne&&ne.tracks[de]?_s(ne.elapsed,ne.tracks[de]).recoil:0;se.cassette.position.set(yt.x,yt.y+(Z?0:Math.sin(F*.81)*.028),yt.z).addScaledVector(Se,-.19*_e);for(let Ue of se.cards){let Ne=Ue.userData,Ke=Ne.slot,Oe=ne&&_s(ne.elapsed,ne.tracks[Ne.index]),tt=Oe?.distance||0;Ue.visible=Oe?.visible??!0;let nt=Ne.index===it&&!ne?1:0;Ne.focus=en(Ne.focus,nt,Z?1:1-Math.exp(-G*13));let Ze=Ne.focus;if(Ne.surface.flash.value=Ze*(Z?.15:.21+.25*Math.exp(-Math.pow(qe/.24,2))),Oe&&(Ne.surface.flash.value=Math.max(Ne.surface.flash.value,Oe.flash*(Ke.mounted?.52:.23))),Ke.mounted){let ft=se.cassette.scale;Ue.position.set((Oe?.x||0)/ft.x,(Oe?.y||0)/ft.y,na.z+tt/ft.z),Ue.rotation.set(Oe?.pitch||0,na.yaw+(Oe?.yaw||0),Oe?.roll||0),Oe?.landed&&!ne.flashed&&(ne.flashed=!0,Ue.getWorldPosition(k),p.shock(k,rn,1.85),L=Math.max(L,.065));continue}let ut=Z?0:Math.sin(F*.85+Ne.index*.77)*.026;Ue.position.set(Ke.x+(Oe?.x||0),Ke.y+(Oe?.y||0)+ut+Ze*.17,Ke.z+Ze*.46).addScaledVector(Se,tt),Ue.rotation.set(-.026+Ze*W+(Oe?.pitch||0),Ke.yaw+Ze*Te+(Oe?.yaw||0),Ke.roll*(1-Ze*.35)+(Oe?.roll||0)),Ue.scale.setScalar(Ke.scale*(1+Ze*.075))}}function Ge(G,Z,he,ne,de=null){F+=he,B+=he,z=ne;let _e=ne?1:1-Math.exp(-he*12);if(Ve=en(Ve,ne?0:Le,_e),pe=en(pe,ne?0:U,_e),K=lt(K+he/.3,0,1),E==="pack"&&xe&&ze&&de!==null){let Oe=qt(lt(de/.88,0,1)),tt=qt(lt((de-.3)/.7,0,1)),nt=H<0?-1:1;xe.strip.position.copy(ze.stripPosition),xe.strip.position.x+=nt*Oe*1.92,xe.strip.position.y+=Oe*1.87,xe.strip.position.z+=Oe*.32,xe.strip.rotation.z=ze.stripRoll-nt*Oe*1.16,xe.group.position.y=ze.wrapperY-tt*4.4,xe.group.rotation.z=tt*.27,xe.group.scale.setScalar(1-.16*tt),xe.group.visible=xe.strip.visible=de<1}else E==="pack"&&xe&&(xe.group.rotation.y=Math.sin(F*.48)*(ne?0:.13)+H,xe.group.rotation.x=Math.cos(F*.42)*(ne?0:.037)+te,xe.group.position.y=Math.sin(F*.81)*(ne?0:.045),xe.strip.rotation.z=H*.09,xe.strip.position.set(H*.13,Math.abs(H)*.048,Math.abs(H)*.025));if(E==="inspect"&&Q){let Oe=ne?1:1-Math.exp(-he*15),tt=!Be[0]?.mystery&&Tt(Be[0])>=3,nt=tt&&!ne?1:0;ge=en(ge,te+W+pe+nt*.021*Math.sin(F*.54),Oe),V=en(V,H+Te+Ve+nt*.038*Math.sin(F*.43),Oe),Q.rotation.set(ge,V,tt||Tt(Be[0])<2||Math.cos(V)<0?0:.015),Ce||Q.scale.setScalar(1);let Ze=Ce&&!ne?qt(lt(B/.32,0,1)):1,ut=Tt(Be[0])===0||Tt(Be[0])===1&&!Be[0]?.isFoil,ft=ne||ut||Be[0]?.rarity==="SSR"||Math.cos(V)<0?0:Math.sin(F*.8)*.013;Ce?(Q.position.copy(Ce.source).multiplyScalar(1-Ze),Q.position.y+=ft,Q.scale.setScalar(en(Ce.scale,1,Ze)),Ze===1&&(Ce=null)):Q.position.set(0,ft,0)}if($(he,ne),E==="binder"&&se&&Ie(he,ne),J?.update(he,ne),E==="carousel"&&(le.update(he,ne),re.forEach((Oe,tt)=>{let nt=le.slot(tt),Ze=P&&_s(P.elapsed,P.tracks[tt]);Oe.position.set(nt.x+(Ze?.x||0),nt.y+(Ze?.y||0),nt.z).addScaledVector(di,Ze?.distance||0),Oe.visible=(Ze?.visible??!0)&&(!!P||Math.abs(nt.x)<Ye()*T/y/2+.79),Oe.rotation.set(pe+(Ze?.pitch||0),nt.yaw+Ve+(Ze?.yaw||0),nt.roll+(Ze?.roll||0)),Oe.userData.surface.flash.value=(Ze?.flash||0)*(tt===0?.48:.2),tt===0&&Ze?.landed&&!P.flashed&&(P.flashed=!0,L=Math.max(L,.037)),Oe.scale.setScalar(nt.scale)})),E==="reveal"&&(ve&&le.update(he,ne),be.forEach((Oe,tt)=>{if(ve){let Ze=le.slot(tt);Oe.visible=Math.abs(Ze.x)<Ye()*T/y/2+.79,Oe.position.set(Ze.x,Ze.y,Ze.z),Oe.rotation.z=Ze.roll,Oe.scale.setScalar(Ze.scale)}else{let Ze=Ri(tt),ut=ne?1:qt(lt((B-tt*.045)/.6,0,1));Oe.position.set(Ze.x*ut,en(-.26,Ze.y,ut),Ze.z+.4*Math.sin(ut*Math.PI)),Oe.rotation.z=en(-.18,Ze.roll,ut)}let nt=tt<Me||ue.has(tt)?0:Math.PI;Oe.userData.flipAngle=en(Oe.userData.flipAngle,nt,ne?1:1-Math.exp(-he*13)),Oe.rotation.y=Oe.userData.flipAngle,Oe.rotation.x=0,ve||Oe.scale.setScalar(1)})),E==="arena"){for(let{card:Oe}of fe.entries.values()){let tt=Oe.userData.foilArrival;if(tt==null)continue;let nt=ne?1:lt((B-tt)/.46,0,1);Oe.userData.surface.uKiraArrival.value=nt,nt===1&&delete Oe.userData.foilArrival}oe(he,ne)}x*=Math.exp(-he*5),L*=Math.exp(-he*9);for(let[Oe,tt]of ye)tt<=he?(Oe.dispose(),ye.delete(Oe)):(Oe.fade((tt-he)/.1),ye.set(Oe,tt-he));let Ue=0,Ne=0,Ke=0;for(let[Oe,tt]of X){let nt=E==="inspect"?Q:be[Oe],{phase:Ze,t:ut,compact:ft,pillar:Pt}=nt.userData.reveal;tt.root.position.copy(nt.position);let Vt=Ze==="foil",Hn=Math.min(1,ut/.1,Math.max(0,((Vt?1.65:.95)-ut)/.21));if(!ft&&Vt&&(Ue=.105*qt(Hn),Ne=nt.position.x,Ke=nt.position.y),Vt){let Xo=lt((ut-.95)/.7,0,1);nt.rotation.y+=Math.sin(Xo*Math.PI*2)*.4*Math.sin(Math.PI*Xo)**.22;let Tg=ut<.1?qt(ut/.1):ut<.18?1:Math.max(0,1-(ut-.18)/.16);nt.rotation.x-=.11*Tg,ut>=.1&&ut<.18&&(tt.hold??={y:nt.rotation.y,height:nt.position.y},nt.rotation.y=tt.hold.y,nt.position.y=tt.hold.height),ut>.18&&ut<.72&&(nt.position.x+=.014*Math.sin(ut*88))}else nt.position.y+=Pt.lift*nt.scale.y,ft||(Ke=.09*Pt.strength),ut>.29&&ut<.37&&(nt.position.x+=.033*Math.sin(ut*125),L=Math.max(L,.021)),nt.userData.surface.flash.value=Math.max(0,1-Math.abs(ut-.32)/.041);Vt&&tt.root.position.copy(nt.position),tt.root.scale.copy(nt.scale);let jn=Ye()*A/y*.56,bs=Math.max(3.8,1.32+(jn-tt.root.position.y)/nt.scale.y);tt.draw(ut,Pt,bs,ft)}(E==="inspect"||E==="reveal")&&(l.position.x=Ne*Ue/(1+Ue),l.position.y=Ue?Ke*Ue/(1+Ue):Ke),l.zoom=1+x+Ue,l.updateProjectionMatrix(),d.position.x=Math.sin(F*74)*L,d.position.y=Math.cos(F*69)*L*.52,g.scale.setScalar(ne?1:.979+.021*qt(K)),a.time.value=ne?0:F,sg(g,a.time.value,l),p.update(he,S),m?m.render():s.render(o,l)}function We(G,Z){De.set(G/T*2-1,1-Z/A*2),D.setFromCamera(De,l);let ne=D.intersectObjects(re.filter(de=>de.visible),!0)[0]?.object;for(;ne&&ne.userData.index==null;)ne=ne.parent;return ne?.userData.index??-1}function $e(G,Z){if(E==="inspect"&&!Be[0]?.mystery&&(Be[0]?.isFoil||Tt(Be[0])!==2||Math.cos(V)<0)){let ne=(G-T*.5)/Math.min(T*.4,A*.32),de=(Z-A*.5)/Math.min(T*.56,A*.45),_e=G>=0&&Math.abs(ne)<=1&&Math.abs(de)<=1;Te=_e?ne*.14:0,W=_e?de*.1:0;return}if(E!=="binder")return;Xe=G<0?0:G/T*2-1,pt=Z<0?0:Z/A*2-1;let he=G<0||Z<0?-1:We(G,Z);if(he>=0){let ne=se.cards[he].getWorldPosition(ee).project(l);Te=lt((Xe-ne.x)*1.7,-.18,.18),W=lt((pt+ne.y)*.55,-.11,.11)}return n.style.cursor=he>=0||he===-2?"pointer":"",he!==it&&(it=he,qe=0),he}function at(G,Z){E==="inspect"&&(Te=W=0,H+=G*.015,te=lt(te+Z*.011,-1.16,1.16)),E==="pack"&&(H=lt(H+G*.007,-.37,.37),te=lt(te+Z*.004,-.2,.2))}function rt(){me(),ea(g),a.dispose(),ea(v),h.shadow.map?.dispose(),b?.dispose(),M?.dispose(),_?.dispose(),m?.dispose(),o.environment=null,c.dispose(),o.clear();let G=t.isContextLost();s.dispose(),G||s.forceContextLoss()}function et(G){return(...Z)=>{G(...Z),z0(g,e.anisotropy)}}return{showPack:et(Ct),showShop:et(Yt),beginTear:$t,clear(){Pe(""),s.clear()},showBinder:et(Et),plinthPosition(){let G=se.base.localToWorld(ee.set(1.5,.16,.44)).project(l);return[(1+G.x)*T/2,(1-G.y)*A/2]},showCarousel:et(zt),selectCarousel:G=>le.select(G),dragCarousel:G=>le.drag(G),setTilt(G,Z){Le=G,U=Z},captureInspectionOrigin:an,showInspect:et(ji),revealPack:et(Vn),reveal:Ms,turnSlot:ca,revealFrame:Jh,location:jh,setFoilSweep:Qh,showArena:et(eu),attack:ae,resize:ht,draw:Ge,pick:We,hover:$e,drag:at,dispose:rt,flip(){H=Math.round(H/Math.PI)*Math.PI+Math.PI,te=-.04}}}function YM(n,{onCard:e,onTear:t,onCase:i,onHoverCard:s,onPlinthPosition:r,onSwipe:a,onRevealNext:o,onSkip:l}={}){let c=k0(),h=new AbortController,u=matchMedia("(prefers-reduced-motion: reduce)"),f=new Map,d=-1,g=new IntersectionObserver(x=>{for(let L of x){let z=f.get(L.target);z&&(z.visible=L.isIntersecting,L.isIntersecting&&u.matches&&z.paint(0))}}),v,p,m=null,b="",M=[],_=0,w=0,C=0,T=!1,A=!1,y=1,S=[],E={},F=!1,B=!0,O=!0,Y=0,H=0,te=1,W=1,Te=0,ge=null,V=!1,se=1/0,xe=2048,J=[],Q=[],be=-1;function fe(){let x=document.createElement("canvas");x.style.cssText="touch-action:none;outline-offset:-3px;",x.setAttribute("role","img"),x.setAttribute("aria-label","\u95EA\u5361\u6536\u85CF\u9986\u4E09\u7EF4\u821E\u53F0"),v?.replaceWith(x),x.isConnected||n.append(x),v=x}fe();try{let x=v.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"high-performance"});if(x){let L=x.getExtension("WEBGL_debug_renderer_info"),z=L?x.getParameter(L.UNMASKED_RENDERER_WEBGL):"",re=x.getParameter(x.MAX_TEXTURE_SIZE),K=/swiftshader|llvmpipe|software|microsoft basic render/i.test(z)||re<8192;p=qM(v,c,x,K),se=Math.min(re,x.getParameter(x.MAX_RENDERBUFFER_SIZE)),xe=Math.min(K?2048:3072,Math.floor(re/1.4)),V=!0}}catch(x){console.warn("[\u95EA\u5361\u5BF9\u51B3] \u4E09\u7EF4\u821E\u53F0\u4F7F\u7528\u5370\u5237\u6A21\u5F0F",x.message)}p||(fe(),p=pd(v,c));let ke=new Set,ze=new Map;function Xe(x,L=0){let z=x==="showShop"?[y,M]:x==="showPack"?[y,S]:x==="showArena"?[M,E]:x==="showInspect"?[M[0],Q[0],T]:x==="showCarousel"?[M,C,L]:x==="showBinder"?[M,w]:x==="revealPack"?[M,_,Q,A]:[M];p[x](...z)}function pt(){if(b){if(Xe(b),b==="revealPack")for(let x of ke)p.turnSlot(x,!0);for(let[x,L]of ze)p.revealFrame(x,L);if(b==="showArena")for(let x of J)p.attack(x)}}function it(){let x=m;m=null,x?.resolve()}function qe(x=!0){let L=n.getBoundingClientRect();if(te=L.width,W=L.height,te<=0||W<=0){it();return}Te=V&&(b==="showPack"||b==="revealPack"&&!A)?Math.round(lt(W*.14,56,104)):0,v.style.setProperty("--stage-light-outset",`${Te}px`);let re=W+2*Te,K=Math.min(Math.max(1.6,(devicePixelRatio||1)*1.2),3.5,Math.max(1,Math.sqrt(5e6/(te*re))),se/Math.max(te,re)),De=Math.min(te*.9,W*.66)*K,D=T?De:Math.min(te*.8,W*.65)*K,ee=b==="showCarousel"||b==="revealPack"&&A?De:Math.min(te*.34,W*.42)*K,k=lt(Math.ceil(D*1.8/256)*256,1536,xe),le=lt(Math.ceil(ee*1.5/128)*128,768,Math.min(1024,xe)),Se=b==="showInspect"?k>c.detailWidth:le>c.tableWidth;c.detailWidth=k,c.tableWidth=le,p.resize(te,W,K,Te),x&&Se&&b&&b!=="showPack"&&pt()}function P(x){if(F)return;if(Y=requestAnimationFrame(P),O&&f.size){let De=u.matches?0:x/1e3;if(De<d||De-d>=1/24){for(let D of f.values())D.visible&&D.paint(De);d=De}}if(!O||!B||te<1||W<1||!b){H=0;return}let L=H?Math.min(.2,(x-H)/1e3):.016;H=x;let z=m,re=z?Math.min(L,.055):L,K=null;if(z&&(z.started||(z.started=!0,p.beginTear?.(z.cards,u.matches),z.onStart?.()),K=u.matches?1:lt(z.elapsed/.62,0,1),z.elapsed+=re),p.draw(te,W,re,u.matches,K),b==="showBinder"&&r){let[De,D]=p.plinthPosition(te,W);r(Math.round(De),Math.round(D))}K===1&&it()}let Ce=h.signal;function we(x){let L=v.getBoundingClientRect();return[x.clientX-L.left,x.clientY-L.top]}function Re(x,L){let z=p.hover?.(x,L)??-1;z!==be&&(be=z,(b==="showBinder"||b==="showCarousel")&&z>=0&&s?.(z))}function Me(){v.addEventListener("pointerdown",L=>{if(L.button!==0||ge||m)return;let[z,re]=we(L);re<Te||re>=Te+W||(ge={id:L.pointerId,x:z,y:re,lastX:z,lastY:re,max:0},v.setPointerCapture(L.pointerId))},{signal:Ce}),v.addEventListener("pointermove",L=>{let[z,re]=we(L);if(!ge){Re(z,re);return}if(ge.id===L.pointerId){if(ge.max=Math.max(ge.max,Math.hypot(z-ge.x,re-ge.y)),b==="showCarousel"){let K=z-ge.x;if(!u.matches&&Math.abs(K)>Math.abs(re-ge.y)){let De=K>0?C===0:C===M.length-1;p.dragCarousel(lt(K/(te*.42),-1,1)*(De?.45:1))}}else p.drag(z-ge.lastX,re-ge.lastY);ge.lastX=z,ge.lastY=re}},{signal:Ce}),v.addEventListener("pointerup",L=>{if(!ge||L.pointerId!==ge.id)return;let[z,re]=we(L),K=ge;ge=null,v.hasPointerCapture(L.pointerId)&&v.releasePointerCapture(L.pointerId);let De=Math.abs(z-K.x),D=Math.abs(re-K.y),j=De>=Math.max(30,te*.08)&&De>D*1.25;if(b==="showCarousel"){if(p.selectCarousel(C),j){a?.(z<K.x?1:-1);return}}else if(b==="revealPack"&&A&&j){o?.();return}if(b==="showPack"&&(K.max<9||De>=Math.max(30,te*.083)&&De>D*1.25)){t?.();return}if(Math.max(K.max,Math.hypot(De,D))<=10){if(l?.())return;if(b==="showInspect"){p.flip();return}let ee=p.pick(z,re);ee>=0?e?.(ee):ee===-2&&b==="showBinder"&&i?.()}},{signal:Ce}),v.addEventListener("pointerleave",()=>Re(-1,-1),{signal:Ce});let x=()=>{ge&&b==="showCarousel"&&p.selectCarousel(C),ge=null};v.addEventListener("lostpointercapture",x,{signal:Ce}),v.addEventListener("pointercancel",x,{signal:Ce}),v.addEventListener("webglcontextlost",L=>{F||!V||(L.preventDefault(),it(),V=!1,se=1/0,xe=2048,p.dispose(),fe(),p=pd(v,c),qe(),pt(),Me())},{signal:Ce})}Me();let Be=new ResizeObserver(()=>qe());Be.observe(n);let Ae=new IntersectionObserver(x=>{B=x.some(L=>L.isIntersecting),B||it()});Ae.observe(n),document.addEventListener("visibilitychange",()=>{O=!document.hidden,H=0,O||it()},{signal:Ce}),qe(),Y=requestAnimationFrame(P);function I(x,L,z,re=0){if(F)return;it(),ke.clear(),ze.clear();let K=b==="showPack"||b==="revealPack";x!==b&&(H=0),x==="showInspect"?Q=[u.matches?1:z]:x==="revealPack"?x===b&&M.length===L.length&&M.every((j,ee)=>j.id===L[ee]?.id)||(Q=L.map((j,ee)=>!u.matches&&ee>=z&&j.foilRevealMode==="reversal"?0:1)):Q=[],x!==b&&(be=-1,ge=null),b=x,M=L,(x==="showPack"||x==="showShop")&&(y=z),x==="showBinder"&&(w=z),x==="showCarousel"&&(C=z),x==="revealPack"&&(_=z),x==="showArena"&&(J=[]),(x==="showInspect"||x==="showCarousel"||x==="revealPack"||V&&K!==(x==="showPack"||x==="revealPack"))&&qe(!1),Xe(x,re),!V&&te>0&&W>0&&p.draw(te,W,0,u.matches)}return{get renderer(){return V?"webgl":"canvas"},thumbnail(x,L){let z=Tt(x);if(x.mystery||z===0||z<3&&!x.isFoil)return c.sheet("front",x,L);let re=fi(x.id),K=!1,De=c.sheet("front",x,L,()=>ee(u.matches?0:performance.now()/1e3,!0)),D=cn(De.canvas.width,De.canvas.height),j=D.getContext("2d",{alpha:!1});j.scale(D.width/640,D.height/896);function ee(le,Se=!1){let ve=z>=3||lh(le,re)>=0;!ve&&!K&&!Se||(De.drawPaper(j,0,0,le),K=ve)}function k(){g.unobserve(D),f.delete(D),De.dispose()}return ee(u.matches?0:performance.now()/1e3,!0),f.set(D,{visible:!1,paint:ee,release:k}),g.observe(D),{canvas:D,dispose:k}},captureInspectionOrigin(x){p.captureInspectionOrigin(x)},showBinder:(x=[],L=0)=>I("showBinder",x,L),showCarousel:(x,L,z)=>I("showCarousel",x,L,z),selectCarousel(x){b==="showCarousel"&&(C=x,p.selectCarousel(x))},showInspect(x,L=1,z=!1){T=z,I("showInspect",[x],L)},setTilt(x,L){p.setTilt(x,L)},showPack(x=1,L=1){S=Array.isArray(L)?L.map(Number).filter(z=>Number.isInteger(z)&&z>=1&&z<=4).slice(0,2):Array(lt(Math.trunc(Number(L)||1),1,3)-1).fill(x),I("showPack",[],x)},showShop:(x,L)=>I("showShop",L,x),tearPack(x,L){return F||b!=="showPack"||document.hidden||!B||te<1||W<1?Promise.resolve():(it(),ge=null,new Promise(z=>{m={cards:x,onStart:L,resolve:z,elapsed:0,started:!1}}))},clear(){F||(it(),ke.clear(),ze.clear(),b="",M=[],J=[],Q=[],be=-1,Te&&qe(!1),p.clear())},revealPack(x,L=0,z=!1){A=z,I("revealPack",x,L)},turnSlot(x,L=!1,z=!1){ke.add(x),p.turnSlot(x,L,z)},location(x){return p.location(x)},revealFrame(x,L,z){L?ze.set(x,L):ze.delete(x),Q[x]=L?.sweep??1,p.revealFrame(x,L,z)},reveal(x){ke.clear(),_=x,p.reveal(x)},setFoilSweep(x,L){if(F||b!=="showInspect"&&b!=="revealPack"||!M[x]?.isFoil)return;let z=u.matches?1:lt(L,0,1);Q[x]=z,p.setFoilSweep(x,z)},flip(){p.flip()},showArena(x,L={}){E=L,I("showArena",x)},setArenaCompact(x){b!=="showArena"||E.compact===x||(E={...E,compact:x},qe(!1),pt())},attack(x){J.push(x),p.attack(x)},dispose(){if(!F){F=!0,it(),h.abort(),cancelAnimationFrame(Y),Be.disconnect(),Ae.disconnect();for(let x of f.values())x.release();g.disconnect(),p.dispose(),c.dispose(),v.remove()}}}}return Ig($M);})();

/*! 嘶啦！闪卡对决 | Three.js r176 | see scene-LICENSE.txt | rebuild with npm ci && npm run build in scene/ */
var HoloStage=(()=>{var Nu=Object.defineProperty;var lx=Object.getOwnPropertyDescriptor;var cx=Object.getOwnPropertyNames;var hx=Object.prototype.hasOwnProperty;var fx=(n,e)=>{for(var t in e)Nu(n,t,{get:e[t],enumerable:!0})},ux=(n,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of cx(e))!hx.call(n,s)&&s!==t&&Nu(n,s,{get:()=>e[s],enumerable:!(i=lx(e,s))||i.enumerable});return n};var dx=n=>ux(Nu({},"__esModule",{value:!0}),n);var Zw={};fx(Zw,{PackRevealChoreographer:()=>Uu,arenaSlots:()=>ec,battleCasts:()=>im,battlePresentation:()=>Cv,classNames:()=>Ts,createRevealOverlay:()=>rx,createStage:()=>Kw,curseDescription:()=>wm,curseSpecialistWeaken:()=>Sm,isDoubleReveal:()=>ao,isNewReveal:()=>Fu,isTeamMode:()=>yr,matchup:()=>no,rollFoilStat:()=>Hr,teamBondProgress:()=>Bu,teamBonds:()=>Mm});var yr=n=>n==="relay"||n==="cup",px=n=>n.rarity==="N"||n.rarity==="R",mx=n=>n.rarity==="SSR"||n.rarity==="UR";var _m={daily:"\u65E5\u5E38\u7684\u9006\u88AD",festival:"\u76DB\u5178\u4F59\u97F5",armored:"\u706B\u529B\u538B\u5236",awakened:"\u4E56\u79BB\u9886\u57DF"};function Bu(n){let e=[];function t(a,o,l,c=l.length,h=2,f=""){c&&e.push({id:a,name:o,members:l.map(u=>u.id),level:c,required:h,detail:f,active:c>=h})}for(let[a,o]of Object.entries(_m))t(a,o,n.filter(l=>l.lineage===a));if(n.length<=3){let a=new Set(n.map(h=>h.classId));t("balanced","\u4E09\u8272\u5747\u8861",n,a.size,3);let o=[];for(let h of a){let f=n.filter(u=>u.classId===h);f.length>o.length&&(o=f)}t("specialist","\u540C\u9636\u7279\u5316",o,o.length,3,o[0]?.classId);let l=Math.min(2,n.filter(px).length),c=Number(n.some(mx));t("ace","\u738B\u724C\u5E26\u5947\u5175",n,l+c,3,`N/R ${l}/2 \xB7 SSR/UR ${c}/1`)}for(let a of new Set(n.map(o=>o.characterId))){let o=n.filter(l=>l.characterId===a);t("parallel","\u5E73\u884C\u81EA\u6211",o,new Set(o.map(l=>l.formPrefix)).size,2,o[0].characterName)}let i=new Set,s=0,r="";for(let a of new Set(n.flatMap(o=>o.characterTraits||[]))){let o=n.filter(c=>c.characterTraits?.includes(a)),l=new Set(o.map(c=>c.characterId)).size;if(l>s&&(s=l,r=a),l>=2)for(let c of o)i.add(c)}return t("partners","\u9ED8\u5951\u642D\u6863",[...i],s,2,r),e}function Mm(n){let e=Bu(n).filter(i=>i.active).map(({id:i,name:s,level:r,members:a})=>({id:i,name:s,level:r,members:a})),t=e.find(i=>i.level===3&&(i.id in _m||i.id==="parallel"));return{bonds:e,bonusPercent:Math.min(3,e.length)*15,burst:t?.id||null}}var Ts={saber:"\u7834\u950B",caster:"\u9B54\u5BFC",shielder:"\u91CD\u88C5",ranger:"\u6E38\u4FA0",ex:"\u5384\u5492"},gx={saber:"caster",caster:"shielder",shielder:"ranger",ranger:"saber"};function bm(n,e){return gx[n]===e?1.25:1}var vx=20,Sm=30,wm=`\u7B2C 1\u30013\u30015\u2026\u6B21\u51FA\u624B\u547D\u4E2D\u65F6\uFF0C\u4F7F\u76EE\u6807\u4E0B\u56DE\u5408\u653B\u51FB\u964D\u4F4E ${vx}%\u3002\u53EF\u51C0\u5316\uFF0C\u4E0E\u666E\u901A\u8870\u5F31\u53D6\u8F83\u5F3A\u503C\u3002`;var a0=0,Sd=1,o0=2;var wd=1,ch=2,vs=3,Ls=0,ii=1,Dn=2,Zi=0,Yi=1,hi=2,Td=3,Ad=4,hh=5,$i=100,l0=101,c0=102,h0=103,f0=104,fh=200,La=201,u0=202,d0=203,Dc=204,Uc=205,p0=206,m0=207,g0=208,v0=209,x0=210,y0=211,_0=212,M0=213,b0=214,uh=0,dh=1,ph=2,Tr=3,mh=4,gh=5,vh=6,xh=7,Ed=0,S0=1,w0=2,Ji=0,yh=1,_h=2,Mh=3,bh=4,Sh=5,wh=6,Th=7;var Cd=300,Ur=301,Fr=302,Ah=303,Eh=304,rl=306,js=1e3,Js=1001,Fc=1002,ci=1003,T0=1004;var al=1005;var ei=1006,Ch=1007;var ki=1008;var ji=1009,Rd=1010,Pd=1011,Da=1012,Rh=1013,nr=1014,Qi=1015,fi=1016,Ph=1017,Ih=1018,Ua=1020,Id=35902,Ld=1021,Dd=1022,ui=1023,Ma=1026,Fa=1027,Lh=1028,Dh=1029,Ud=1030,Uh=1031;var Fh=1033,ol=33776,ll=33777,cl=33778,hl=33779,kh=35840,Nh=35841,Bh=35842,Oh=35843,zh=36196,Vh=37492,Hh=37496,Gh=37808,Wh=37809,Xh=37810,qh=37811,Yh=37812,$h=37813,Kh=37814,Zh=37815,Jh=37816,jh=37817,Qh=37818,ef=37819,tf=37820,nf=37821,fl=36492,sf=36494,rf=36495,Fd=36283,af=36284,of=36285,lf=36286;var To=2300,kc=2301,Lc=2302,hd=2400,fd=2401,ud=2402;var A0=3200,E0=3201;var kd=0,C0=1,es="",Cn="srgb",Ar="srgb-linear",Ao="linear",Qt="srgb";var wr=7680;var dd=519,R0=512,P0=513,I0=514,Nd=515,L0=516,D0=517,U0=518,F0=519,pd=35044,ul=35048;var Bd="300 es",hs=2e3,Eo=2001;var Ds=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Tm=1234567,Mo=Math.PI/180,ba=180/Math.PI;function kr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Yn[n&255]+Yn[n>>8&255]+Yn[n>>16&255]+Yn[n>>24&255]+"-"+Yn[e&255]+Yn[e>>8&255]+"-"+Yn[e>>16&15|64]+Yn[e>>24&255]+"-"+Yn[t&63|128]+Yn[t>>8&255]+"-"+Yn[t>>16&255]+Yn[t>>24&255]+Yn[i&255]+Yn[i>>8&255]+Yn[i>>16&255]+Yn[i>>24&255]).toLowerCase()}function Vt(n,e,t){return Math.max(e,Math.min(t,n))}function Od(n,e){return(n%e+e)%e}function xx(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function yx(n,e,t){return n!==e?(t-n)/(e-n):0}function bo(n,e,t){return(1-t)*n+t*e}function _x(n,e,t,i){return bo(n,e,1-Math.exp(-t*i))}function Mx(n,e=1){return e-Math.abs(Od(n,e*2)-e)}function bx(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Sx(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function wx(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Tx(n,e){return n+Math.random()*(e-n)}function Ax(n){return n*(.5-Math.random())}function Ex(n){n!==void 0&&(Tm=n);let e=Tm+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Cx(n){return n*Mo}function Rx(n){return n*ba}function Px(n){return(n&n-1)===0&&n!==0}function Ix(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Lx(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Dx(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),h=a((e+i)/2),f=r((e-i)/2),u=a((e-i)/2),d=r((i-e)/2),p=a((i-e)/2);switch(s){case"XYX":n.set(o*h,l*f,l*u,o*c);break;case"YZY":n.set(l*u,o*h,l*f,o*c);break;case"ZXZ":n.set(l*f,l*u,o*h,o*c);break;case"XZX":n.set(o*h,l*p,l*d,o*c);break;case"YXY":n.set(l*d,o*h,l*p,o*c);break;case"ZYZ":n.set(l*p,l*d,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ya(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Qn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var ka={DEG2RAD:Mo,RAD2DEG:ba,generateUUID:kr,clamp:Vt,euclideanModulo:Od,mapLinear:xx,inverseLerp:yx,lerp:bo,damp:_x,pingpong:Mx,smoothstep:bx,smootherstep:Sx,randInt:wx,randFloat:Tx,randFloatSpread:Ax,seededRandom:Ex,degToRad:Cx,radToDeg:Rx,isPowerOfTwo:Px,ceilPowerOfTwo:Ix,floorPowerOfTwo:Lx,setQuaternionFromProperEuler:Dx,normalize:Qn,denormalize:ya},Pe=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Vt(this.x,e.x,t.x),this.y=Vt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Vt(this.x,e,t),this.y=Vt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Vt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Vt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Dt=class n{constructor(e,t,i,s,r,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],f=i[7],u=i[2],d=i[5],p=i[8],v=s[0],g=s[3],m=s[6],S=s[1],M=s[4],y=s[7],E=s[2],b=s[5],w=s[8];return r[0]=a*v+o*S+l*E,r[3]=a*g+o*M+l*b,r[6]=a*m+o*y+l*w,r[1]=c*v+h*S+f*E,r[4]=c*g+h*M+f*b,r[7]=c*m+h*y+f*w,r[2]=u*v+d*S+p*E,r[5]=u*g+d*M+p*b,r[8]=u*m+d*y+p*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=h*a-o*c,u=o*l-h*r,d=c*r-a*l,p=t*f+i*u+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return e[0]=f*v,e[1]=(s*c-h*i)*v,e[2]=(o*i-s*a)*v,e[3]=u*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=d*v,e[7]=(i*l-c*t)*v,e[8]=(a*t-i*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Ou.makeScale(e,t)),this}rotate(e){return this.premultiply(Ou.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ou.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ou=new Dt;function zd(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Co(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function k0(){let n=Co("canvas");return n.style.display="block",n}var Am={};function dl(n){n in Am||(Am[n]=!0,console.warn(n))}function N0(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function B0(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function O0(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Em=new Dt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Cm=new Dt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ux(){let n={enabled:!0,workingColorSpace:Ar,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Qt&&(s.r=Is(s.r),s.g=Is(s.g),s.b=Is(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Qt&&(s.r=_a(s.r),s.g=_a(s.g),s.b=_a(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===es?Ao:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ar]:{primaries:e,whitePoint:i,transfer:Ao,toXYZ:Em,fromXYZ:Cm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Cn},outputColorSpaceConfig:{drawingBufferColorSpace:Cn}},[Cn]:{primaries:e,whitePoint:i,transfer:Qt,toXYZ:Em,fromXYZ:Cm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Cn}}}),n}var Yt=Ux();function Is(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function _a(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var aa,Nc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{aa===void 0&&(aa=Co("canvas")),aa.width=e.width,aa.height=e.height;let s=aa.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=aa}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Co("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Is(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Is(t[i]/255)*255):t[i]=Is(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Fx=0,Sa=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Fx++}),this.uuid=kr(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(zu(s[a].image)):r.push(zu(s[a]))}else r=zu(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function zu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Nc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var kx=0,ti=class n extends Ds{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Js,s=Js,r=ei,a=ki,o=ui,l=ji,c=n.DEFAULT_ANISOTROPY,h=es){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:kx++}),this.uuid=kr(),this.name="",this.source=new Sa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Pe(0,0),this.repeat=new Pe(1,1),this.center=new Pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Dt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isTextureArray=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isTextureArray=e.isTextureArray,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Cd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case js:e.x=e.x-Math.floor(e.x);break;case Js:e.x=e.x<0?0:1;break;case Fc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case js:e.y=e.y-Math.floor(e.y);break;case Js:e.y=e.y<0?0:1;break;case Fc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ti.DEFAULT_IMAGE=null;ti.DEFAULT_MAPPING=Cd;ti.DEFAULT_ANISOTROPY=1;var gn=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],p=l[9],v=l[2],g=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+v)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,y=(d+1)/2,E=(m+1)/2,b=(h+u)/4,w=(f+v)/4,C=(p+g)/4;return M>y&&M>E?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=b/i,r=w/i):y>E?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=b/s,r=C/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=w/r,s=C/r),this.set(i,s,r,t),this}let S=Math.sqrt((g-p)*(g-p)+(f-v)*(f-v)+(u-h)*(u-h));return Math.abs(S)<.001&&(S=1),this.x=(g-p)/S,this.y=(f-v)/S,this.z=(u-h)/S,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Vt(this.x,e.x,t.x),this.y=Vt(this.y,e.y,t.y),this.z=Vt(this.z,e.z,t.z),this.w=Vt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Vt(this.x,e,t),this.y=Vt(this.y,e,t),this.z=Vt(this.z,e,t),this.w=Vt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Vt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Bc=class extends Ds{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth?i.depth:1,this.scissor=new gn(0,0,e,t),this.scissorTest=!1,this.viewport=new gn(0,0,e,t);let s={width:e,height:t,depth:this.depth};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ei,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,multiview:!1},i);let r=new ti(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Sa(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hn=class extends Bc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ro=class extends ti{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=ci,this.minFilter=ci,this.wrapR=Js,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Oc=class extends ti{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=ci,this.minFilter=ci,this.wrapR=Js,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Us=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3],u=r[a+0],d=r[a+1],p=r[a+2],v=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f;return}if(o===1){e[t+0]=u,e[t+1]=d,e[t+2]=p,e[t+3]=v;return}if(f!==v||l!==u||c!==d||h!==p){let g=1-o,m=l*u+c*d+h*p+f*v,S=m>=0?1:-1,M=1-m*m;if(M>Number.EPSILON){let E=Math.sqrt(M),b=Math.atan2(E,m*S);g=Math.sin(g*b)/E,o=Math.sin(o*b)/E}let y=o*S;if(l=l*g+u*y,c=c*g+d*y,h=h*g+p*y,f=f*g+v*y,g===1-o){let E=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=E,c*=E,h*=E,f*=E}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],f=r[a],u=r[a+1],d=r[a+2],p=r[a+3];return e[t]=o*p+h*f+l*d-c*u,e[t+1]=l*p+h*u+c*f-o*d,e[t+2]=c*p+h*d+o*u-l*f,e[t+3]=h*p-o*f-l*u-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),f=o(r/2),u=l(i/2),d=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"YZX":this._x=u*h*f+c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f-u*d*p;break;case"XZY":this._x=u*h*f-c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f+u*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],f=t[10],u=i+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(i>o&&i>f){let d=2*Math.sqrt(1+i-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-i-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-i-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Vt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let d=1-t;return this._w=d*a+t*this._w,this._x=d*i+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),f=Math.sin((1-t)*h)/c,u=Math.sin(t*h)/c;return this._w=a*f+this._w*u,this._x=i*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Rm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Rm.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*t-r*s),f=2*(r*i-a*t);return this.x=t+l*c+a*f-o*h,this.y=i+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Vt(this.x,e.x,t.x),this.y=Vt(this.y,e.y,t.y),this.z=Vt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Vt(this.x,e,t),this.y=Vt(this.y,e,t),this.z=Vt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Vt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Vu.copy(this).projectOnVector(e),this.sub(Vu)}reflect(e){return this.sub(Vu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Vt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Vu=new B,Rm=new Us,us=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Wi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Wi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Wi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Wi):Wi.fromBufferAttribute(r,a),Wi.applyMatrix4(e.matrixWorld),this.expandByPoint(Wi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ac.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ac.copy(i.boundingBox)),ac.applyMatrix4(e.matrixWorld),this.union(ac)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Wi),Wi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(uo),oc.subVectors(this.max,uo),oa.subVectors(e.a,uo),la.subVectors(e.b,uo),ca.subVectors(e.c,uo),Ws.subVectors(la,oa),Xs.subVectors(ca,la),_r.subVectors(oa,ca);let t=[0,-Ws.z,Ws.y,0,-Xs.z,Xs.y,0,-_r.z,_r.y,Ws.z,0,-Ws.x,Xs.z,0,-Xs.x,_r.z,0,-_r.x,-Ws.y,Ws.x,0,-Xs.y,Xs.x,0,-_r.y,_r.x,0];return!Hu(t,oa,la,ca,oc)||(t=[1,0,0,0,1,0,0,0,1],!Hu(t,oa,la,ca,oc))?!1:(lc.crossVectors(Ws,Xs),t=[lc.x,lc.y,lc.z],Hu(t,oa,la,ca,oc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Wi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Wi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(As[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),As[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),As[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),As[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),As[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),As[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),As[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),As[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(As),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},As=[new B,new B,new B,new B,new B,new B,new B,new B],Wi=new B,ac=new us,oa=new B,la=new B,ca=new B,Ws=new B,Xs=new B,_r=new B,uo=new B,oc=new B,lc=new B,Mr=new B;function Hu(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Mr.fromArray(n,r);let o=s.x*Math.abs(Mr.x)+s.y*Math.abs(Mr.y)+s.z*Math.abs(Mr.z),l=e.dot(Mr),c=t.dot(Mr),h=i.dot(Mr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Nx=new us,po=new B,Gu=new B,ds=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Nx.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;po.subVectors(e,this.center);let t=po.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(po,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Gu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(po.copy(e.center).add(Gu)),this.expandByPoint(po.copy(e.center).sub(Gu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Es=new B,Wu=new B,cc=new B,qs=new B,Xu=new B,hc=new B,qu=new B,Er=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Es)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Es.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Es.copy(this.origin).addScaledVector(this.direction,t),Es.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Wu.copy(e).add(t).multiplyScalar(.5),cc.copy(t).sub(e).normalize(),qs.copy(this.origin).sub(Wu);let r=e.distanceTo(t)*.5,a=-this.direction.dot(cc),o=qs.dot(this.direction),l=-qs.dot(cc),c=qs.lengthSq(),h=Math.abs(1-a*a),f,u,d,p;if(h>0)if(f=a*l-o,u=a*o-l,p=r*h,f>=0)if(u>=-p)if(u<=p){let v=1/h;f*=v,u*=v,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u<=-p?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=p?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Wu).addScaledVector(cc,u),d}intersectSphere(e,t){Es.subVectors(e.center,this.origin);let i=Es.dot(this.direction),s=Es.dot(Es)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(o=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Es)!==null}intersectTriangle(e,t,i,s,r){Xu.subVectors(t,e),hc.subVectors(i,e),qu.crossVectors(Xu,hc);let a=this.direction.dot(qu),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;qs.subVectors(this.origin,e);let l=o*this.direction.dot(hc.crossVectors(qs,hc));if(l<0)return null;let c=o*this.direction.dot(Xu.cross(qs));if(c<0||l+c>a)return null;let h=-o*qs.dot(qu);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},en=class n{constructor(e,t,i,s,r,a,o,l,c,h,f,u,d,p,v,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,h,f,u,d,p,v,g)}set(e,t,i,s,r,a,o,l,c,h,f,u,d,p,v,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=f,m[14]=u,m[3]=d,m[7]=p,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/ha.setFromMatrixColumn(e,0).length(),r=1/ha.setFromMatrixColumn(e,1).length(),a=1/ha.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=a*h,d=a*f,p=o*h,v=o*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=d+p*c,t[5]=u-v*c,t[9]=-o*l,t[2]=v-u*c,t[6]=p+d*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,d=l*f,p=c*h,v=c*f;t[0]=u+v*o,t[4]=p*o-d,t[8]=a*c,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=d*o-p,t[6]=v+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,d=l*f,p=c*h,v=c*f;t[0]=u-v*o,t[4]=-a*f,t[8]=p+d*o,t[1]=d+p*o,t[5]=a*h,t[9]=v-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,d=a*f,p=o*h,v=o*f;t[0]=l*h,t[4]=p*c-d,t[8]=u*c+v,t[1]=l*f,t[5]=v*c+u,t[9]=d*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,d=a*c,p=o*l,v=o*c;t[0]=l*h,t[4]=v-u*f,t[8]=p*f+d,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*f+p,t[10]=u-v*f}else if(e.order==="XZY"){let u=a*l,d=a*c,p=o*l,v=o*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=u*f+v,t[5]=a*h,t[9]=d*f-p,t[2]=p*f-d,t[6]=o*h,t[10]=v*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Bx,e,Ox)}lookAt(e,t,i){let s=this.elements;return yi.subVectors(e,t),yi.lengthSq()===0&&(yi.z=1),yi.normalize(),Ys.crossVectors(i,yi),Ys.lengthSq()===0&&(Math.abs(i.z)===1?yi.x+=1e-4:yi.z+=1e-4,yi.normalize(),Ys.crossVectors(i,yi)),Ys.normalize(),fc.crossVectors(yi,Ys),s[0]=Ys.x,s[4]=fc.x,s[8]=yi.x,s[1]=Ys.y,s[5]=fc.y,s[9]=yi.y,s[2]=Ys.z,s[6]=fc.z,s[10]=yi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],f=i[5],u=i[9],d=i[13],p=i[2],v=i[6],g=i[10],m=i[14],S=i[3],M=i[7],y=i[11],E=i[15],b=s[0],w=s[4],C=s[8],_=s[12],x=s[1],R=s[5],L=s[9],U=s[13],N=s[2],V=s[6],J=s[10],ce=s[14],Z=s[3],oe=s[7],xe=s[11],we=s[15];return r[0]=a*b+o*x+l*N+c*Z,r[4]=a*w+o*R+l*V+c*oe,r[8]=a*C+o*L+l*J+c*xe,r[12]=a*_+o*U+l*ce+c*we,r[1]=h*b+f*x+u*N+d*Z,r[5]=h*w+f*R+u*V+d*oe,r[9]=h*C+f*L+u*J+d*xe,r[13]=h*_+f*U+u*ce+d*we,r[2]=p*b+v*x+g*N+m*Z,r[6]=p*w+v*R+g*V+m*oe,r[10]=p*C+v*L+g*J+m*xe,r[14]=p*_+v*U+g*ce+m*we,r[3]=S*b+M*x+y*N+E*Z,r[7]=S*w+M*R+y*V+E*oe,r[11]=S*C+M*L+y*J+E*xe,r[15]=S*_+M*U+y*ce+E*we,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],f=e[6],u=e[10],d=e[14],p=e[3],v=e[7],g=e[11],m=e[15];return p*(+r*l*f-s*c*f-r*o*u+i*c*u+s*o*d-i*l*d)+v*(+t*l*d-t*c*u+r*a*u-s*a*d+s*c*h-r*l*h)+g*(+t*c*f-t*o*d-r*a*f+i*a*d+r*o*h-i*c*h)+m*(-s*o*h-t*l*f+t*o*u+s*a*f-i*a*u+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=e[9],u=e[10],d=e[11],p=e[12],v=e[13],g=e[14],m=e[15],S=f*g*c-v*u*c+v*l*d-o*g*d-f*l*m+o*u*m,M=p*u*c-h*g*c-p*l*d+a*g*d+h*l*m-a*u*m,y=h*v*c-p*f*c+p*o*d-a*v*d-h*o*m+a*f*m,E=p*f*l-h*v*l-p*o*u+a*v*u+h*o*g-a*f*g,b=t*S+i*M+s*y+r*E;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/b;return e[0]=S*w,e[1]=(v*u*r-f*g*r-v*s*d+i*g*d+f*s*m-i*u*m)*w,e[2]=(o*g*r-v*l*r+v*s*c-i*g*c-o*s*m+i*l*m)*w,e[3]=(f*l*r-o*u*r-f*s*c+i*u*c+o*s*d-i*l*d)*w,e[4]=M*w,e[5]=(h*g*r-p*u*r+p*s*d-t*g*d-h*s*m+t*u*m)*w,e[6]=(p*l*r-a*g*r-p*s*c+t*g*c+a*s*m-t*l*m)*w,e[7]=(a*u*r-h*l*r+h*s*c-t*u*c-a*s*d+t*l*d)*w,e[8]=y*w,e[9]=(p*f*r-h*v*r-p*i*d+t*v*d+h*i*m-t*f*m)*w,e[10]=(a*v*r-p*o*r+p*i*c-t*v*c-a*i*m+t*o*m)*w,e[11]=(h*o*r-a*f*r-h*i*c+t*f*c+a*i*d-t*o*d)*w,e[12]=E*w,e[13]=(h*v*s-p*f*s+p*i*u-t*v*u-h*i*g+t*f*g)*w,e[14]=(p*o*s-a*v*s-p*i*l+t*v*l+a*i*g-t*o*g)*w,e[15]=(a*f*s-h*o*s+h*i*l-t*f*l-a*i*u+t*o*u)*w,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,f=o+o,u=r*c,d=r*h,p=r*f,v=a*h,g=a*f,m=o*f,S=l*c,M=l*h,y=l*f,E=i.x,b=i.y,w=i.z;return s[0]=(1-(v+m))*E,s[1]=(d+y)*E,s[2]=(p-M)*E,s[3]=0,s[4]=(d-y)*b,s[5]=(1-(u+m))*b,s[6]=(g+S)*b,s[7]=0,s[8]=(p+M)*w,s[9]=(g-S)*w,s[10]=(1-(u+v))*w,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=ha.set(s[0],s[1],s[2]).length(),a=ha.set(s[4],s[5],s[6]).length(),o=ha.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Xi.copy(this);let c=1/r,h=1/a,f=1/o;return Xi.elements[0]*=c,Xi.elements[1]*=c,Xi.elements[2]*=c,Xi.elements[4]*=h,Xi.elements[5]*=h,Xi.elements[6]*=h,Xi.elements[8]*=f,Xi.elements[9]*=f,Xi.elements[10]*=f,t.setFromRotationMatrix(Xi),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=hs){let l=this.elements,c=2*r/(t-e),h=2*r/(i-s),f=(t+e)/(t-e),u=(i+s)/(i-s),d,p;if(o===hs)d=-(a+r)/(a-r),p=-2*a*r/(a-r);else if(o===Eo)d=-a/(a-r),p=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=hs){let l=this.elements,c=1/(t-e),h=1/(i-s),f=1/(a-r),u=(t+e)*c,d=(i+s)*h,p,v;if(o===hs)p=(a+r)*f,v=-2*f;else if(o===Eo)p=r*f,v=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=v,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},ha=new B,Xi=new en,Bx=new B(0,0,0),Ox=new B(1,1,1),Ys=new B,fc=new B,yi=new B,Pm=new en,Im=new Us,Mi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Vt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Vt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Vt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Vt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Vt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Vt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Pm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Pm,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Im.setFromEuler(this),this.setFromQuaternion(Im,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Mi.DEFAULT_ORDER="XYZ";var wa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},zx=0,Lm=new B,fa=new Us,Cs=new en,uc=new B,mo=new B,Vx=new B,Hx=new Us,Dm=new B(1,0,0),Um=new B(0,1,0),Fm=new B(0,0,1),km={type:"added"},Gx={type:"removed"},ua={type:"childadded",child:null},Yu={type:"childremoved",child:null},An=class n extends Ds{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zx++}),this.uuid=kr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new B,t=new Mi,i=new Us,s=new B(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new en},normalMatrix:{value:new Dt}}),this.matrix=new en,this.matrixWorld=new en,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new wa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return fa.setFromAxisAngle(e,t),this.quaternion.multiply(fa),this}rotateOnWorldAxis(e,t){return fa.setFromAxisAngle(e,t),this.quaternion.premultiply(fa),this}rotateX(e){return this.rotateOnAxis(Dm,e)}rotateY(e){return this.rotateOnAxis(Um,e)}rotateZ(e){return this.rotateOnAxis(Fm,e)}translateOnAxis(e,t){return Lm.copy(e).applyQuaternion(this.quaternion),this.position.add(Lm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Dm,e)}translateY(e){return this.translateOnAxis(Um,e)}translateZ(e){return this.translateOnAxis(Fm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Cs.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?uc.copy(e):uc.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),mo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Cs.lookAt(mo,uc,this.up):Cs.lookAt(uc,mo,this.up),this.quaternion.setFromRotationMatrix(Cs),s&&(Cs.extractRotation(s.matrixWorld),fa.setFromRotationMatrix(Cs),this.quaternion.premultiply(fa.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(km),ua.child=e,this.dispatchEvent(ua),ua.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Gx),Yu.child=e,this.dispatchEvent(Yu),Yu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Cs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Cs.multiply(e.parent.matrixWorld)),e.applyMatrix4(Cs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(km),ua.child=e,this.dispatchEvent(ua),ua.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mo,e,Vx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mo,Hx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?{min:o.boundingBox.min.toArray(),max:o.boundingBox.max.toArray()}:void 0,boundingSphere:o.boundingSphere?{radius:o.boundingSphere.radius,center:o.boundingSphere.center.toArray()}:void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:this.boundingSphere.center.toArray(),radius:this.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:this.boundingBox.min.toArray(),max:this.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),f=a(e.shapes),u=a(e.skeletons),d=a(e.animations),p=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};An.DEFAULT_UP=new B(0,1,0);An.DEFAULT_MATRIX_AUTO_UPDATE=!0;An.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var qi=new B,Rs=new B,$u=new B,Ps=new B,da=new B,pa=new B,Nm=new B,Ku=new B,Zu=new B,Ju=new B,ju=new gn,Qu=new gn,ed=new gn,Zs=class n{constructor(e=new B,t=new B,i=new B){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),qi.subVectors(e,t),s.cross(qi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){qi.subVectors(s,t),Rs.subVectors(i,t),$u.subVectors(e,t);let a=qi.dot(qi),o=qi.dot(Rs),l=qi.dot($u),c=Rs.dot(Rs),h=Rs.dot($u),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-o*h)*u,p=(a*h-o*l)*u;return r.set(1-d-p,p,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Ps)===null?!1:Ps.x>=0&&Ps.y>=0&&Ps.x+Ps.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,Ps)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ps.x),l.addScaledVector(a,Ps.y),l.addScaledVector(o,Ps.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return ju.setScalar(0),Qu.setScalar(0),ed.setScalar(0),ju.fromBufferAttribute(e,t),Qu.fromBufferAttribute(e,i),ed.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(ju,r.x),a.addScaledVector(Qu,r.y),a.addScaledVector(ed,r.z),a}static isFrontFacing(e,t,i,s){return qi.subVectors(i,t),Rs.subVectors(e,t),qi.cross(Rs).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return qi.subVectors(this.c,this.b),Rs.subVectors(this.a,this.b),qi.cross(Rs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;da.subVectors(s,i),pa.subVectors(r,i),Ku.subVectors(e,i);let l=da.dot(Ku),c=pa.dot(Ku);if(l<=0&&c<=0)return t.copy(i);Zu.subVectors(e,s);let h=da.dot(Zu),f=pa.dot(Zu);if(h>=0&&f<=h)return t.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(i).addScaledVector(da,a);Ju.subVectors(e,r);let d=da.dot(Ju),p=pa.dot(Ju);if(p>=0&&d<=p)return t.copy(r);let v=d*c-l*p;if(v<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(i).addScaledVector(pa,o);let g=h*p-d*f;if(g<=0&&f-h>=0&&d-p>=0)return Nm.subVectors(r,s),o=(f-h)/(f-h+(d-p)),t.copy(s).addScaledVector(Nm,o);let m=1/(g+v+u);return a=v*m,o=u*m,t.copy(i).addScaledVector(da,a).addScaledVector(pa,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},z0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$s={h:0,s:0,l:0},dc={h:0,s:0,l:0};function td(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var dt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Cn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Yt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=Yt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Yt.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=Yt.workingColorSpace){if(e=Od(e,1),t=Vt(t,0,1),i=Vt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=td(a,r,e+1/3),this.g=td(a,r,e),this.b=td(a,r,e-1/3)}return Yt.toWorkingColorSpace(this,s),this}setStyle(e,t=Cn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Cn){let i=z0[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Is(e.r),this.g=Is(e.g),this.b=Is(e.b),this}copyLinearToSRGB(e){return this.r=_a(e.r),this.g=_a(e.g),this.b=_a(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Cn){return Yt.fromWorkingColorSpace($n.copy(this),e),Math.round(Vt($n.r*255,0,255))*65536+Math.round(Vt($n.g*255,0,255))*256+Math.round(Vt($n.b*255,0,255))}getHexString(e=Cn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Yt.workingColorSpace){Yt.fromWorkingColorSpace($n.copy(this),t);let i=$n.r,s=$n.g,r=$n.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Yt.workingColorSpace){return Yt.fromWorkingColorSpace($n.copy(this),t),e.r=$n.r,e.g=$n.g,e.b=$n.b,e}getStyle(e=Cn){Yt.fromWorkingColorSpace($n.copy(this),e);let t=$n.r,i=$n.g,s=$n.b;return e!==Cn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL($s),this.setHSL($s.h+e,$s.s+t,$s.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL($s),e.getHSL(dc);let i=bo($s.h,dc.h,t),s=bo($s.s,dc.s,t),r=bo($s.l,dc.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$n=new dt;dt.NAMES=z0;var Wx=0,ps=class extends Ds{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wx++}),this.uuid=kr(),this.name="",this.type="Material",this.blending=Yi,this.side=Ls,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Dc,this.blendDst=Uc,this.blendEquation=$i,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new dt(0,0,0),this.blendAlpha=0,this.depthFunc=Tr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=dd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wr,this.stencilZFail=wr,this.stencilZPass=wr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Yi&&(i.blending=this.blending),this.side!==Ls&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Dc&&(i.blendSrc=this.blendSrc),this.blendDst!==Uc&&(i.blendDst=this.blendDst),this.blendEquation!==$i&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Tr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==dd&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==wr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==wr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==wr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},rn=class extends ps{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.combine=Ed,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ln=new B,pc=new Pe,Xx=0,Vn=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Xx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=pd,this.updateRanges=[],this.gpuType=Qi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)pc.fromBufferAttribute(this,t),pc.applyMatrix3(e),this.setXY(t,pc.x,pc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ln.fromBufferAttribute(this,t),Ln.applyMatrix3(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ln.fromBufferAttribute(this,t),Ln.applyMatrix4(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ln.fromBufferAttribute(this,t),Ln.applyNormalMatrix(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ln.fromBufferAttribute(this,t),Ln.transformDirection(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=ya(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Qn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ya(t,this.array)),t}setX(e,t){return this.normalized&&(t=Qn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ya(t,this.array)),t}setY(e,t){return this.normalized&&(t=Qn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ya(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Qn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ya(t,this.array)),t}setW(e,t){return this.normalized&&(t=Qn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Qn(t,this.array),i=Qn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Qn(t,this.array),i=Qn(i,this.array),s=Qn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Qn(t,this.array),i=Qn(i,this.array),s=Qn(s,this.array),r=Qn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==pd&&(e.usage=this.usage),e}};var Po=class extends Vn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Io=class extends Vn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Ct=class extends Vn{constructor(e,t,i){super(new Float32Array(e),t,i)}},qx=0,Fi=new en,nd=new An,ma=new B,_i=new us,go=new us,zn=new B,jt=class n extends Ds{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qx++}),this.uuid=kr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(zd(e)?Io:Po)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Dt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Fi.makeRotationFromQuaternion(e),this.applyMatrix4(Fi),this}rotateX(e){return Fi.makeRotationX(e),this.applyMatrix4(Fi),this}rotateY(e){return Fi.makeRotationY(e),this.applyMatrix4(Fi),this}rotateZ(e){return Fi.makeRotationZ(e),this.applyMatrix4(Fi),this}translate(e,t,i){return Fi.makeTranslation(e,t,i),this.applyMatrix4(Fi),this}scale(e,t,i){return Fi.makeScale(e,t,i),this.applyMatrix4(Fi),this}lookAt(e){return nd.lookAt(e),nd.updateMatrix(),this.applyMatrix4(nd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ma).negate(),this.translate(ma.x,ma.y,ma.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ct(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new us);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];_i.setFromBufferAttribute(r),this.morphTargetsRelative?(zn.addVectors(this.boundingBox.min,_i.min),this.boundingBox.expandByPoint(zn),zn.addVectors(this.boundingBox.max,_i.max),this.boundingBox.expandByPoint(zn)):(this.boundingBox.expandByPoint(_i.min),this.boundingBox.expandByPoint(_i.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ds);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){let i=this.boundingSphere.center;if(_i.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];go.setFromBufferAttribute(o),this.morphTargetsRelative?(zn.addVectors(_i.min,go.min),_i.expandByPoint(zn),zn.addVectors(_i.max,go.max),_i.expandByPoint(zn)):(_i.expandByPoint(go.min),_i.expandByPoint(go.max))}_i.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)zn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(zn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)zn.fromBufferAttribute(o,c),l&&(ma.fromBufferAttribute(e,c),zn.add(ma)),s=Math.max(s,i.distanceToSquared(zn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Vn(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let C=0;C<i.count;C++)o[C]=new B,l[C]=new B;let c=new B,h=new B,f=new B,u=new Pe,d=new Pe,p=new Pe,v=new B,g=new B;function m(C,_,x){c.fromBufferAttribute(i,C),h.fromBufferAttribute(i,_),f.fromBufferAttribute(i,x),u.fromBufferAttribute(r,C),d.fromBufferAttribute(r,_),p.fromBufferAttribute(r,x),h.sub(c),f.sub(c),d.sub(u),p.sub(u);let R=1/(d.x*p.y-p.x*d.y);isFinite(R)&&(v.copy(h).multiplyScalar(p.y).addScaledVector(f,-d.y).multiplyScalar(R),g.copy(f).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(R),o[C].add(v),o[_].add(v),o[x].add(v),l[C].add(g),l[_].add(g),l[x].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let C=0,_=S.length;C<_;++C){let x=S[C],R=x.start,L=x.count;for(let U=R,N=R+L;U<N;U+=3)m(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let M=new B,y=new B,E=new B,b=new B;function w(C){E.fromBufferAttribute(s,C),b.copy(E);let _=o[C];M.copy(_),M.sub(E.multiplyScalar(E.dot(_))).normalize(),y.crossVectors(b,_);let R=y.dot(l[C])<0?-1:1;a.setXYZW(C,M.x,M.y,M.z,R)}for(let C=0,_=S.length;C<_;++C){let x=S[C],R=x.start,L=x.count;for(let U=R,N=R+L;U<N;U+=3)w(e.getX(U+0)),w(e.getX(U+1)),w(e.getX(U+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Vn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let s=new B,r=new B,a=new B,o=new B,l=new B,c=new B,h=new B,f=new B;if(e)for(let u=0,d=e.count;u<d;u+=3){let p=e.getX(u+0),v=e.getX(u+1),g=e.getX(u+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,g),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,d=t.count;u<d;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)zn.fromBufferAttribute(e,t),zn.normalize(),e.setXYZ(t,zn.x,zn.y,zn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),d=0,p=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*h;for(let m=0;m<h;m++)u[p++]=c[d++]}return new Vn(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=e(u,i);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bm=new en,br=new Er,mc=new ds,Om=new B,gc=new B,vc=new B,xc=new B,id=new B,yc=new B,zm=new B,_c=new B,tn=class extends An{constructor(e=new jt,t=new rn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){yc.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],f=r[l];h!==0&&(id.fromBufferAttribute(f,e),a?yc.addScaledVector(id,h):yc.addScaledVector(id.sub(t),h))}t.add(yc)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),mc.copy(i.boundingSphere),mc.applyMatrix4(r),br.copy(e.ray).recast(e.near),!(mc.containsPoint(br.origin)===!1&&(br.intersectSphere(mc,Om)===null||br.origin.distanceToSquared(Om)>(e.far-e.near)**2))&&(Bm.copy(r).invert(),br.copy(e.ray).applyMatrix4(Bm),!(i.boundingBox!==null&&br.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,br)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,v=u.length;p<v;p++){let g=u[p],m=a[g.materialIndex],S=Math.max(g.start,d.start),M=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let y=S,E=M;y<E;y+=3){let b=o.getX(y),w=o.getX(y+1),C=o.getX(y+2);s=Mc(this,m,e,i,c,h,f,b,w,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){let S=o.getX(g),M=o.getX(g+1),y=o.getX(g+2);s=Mc(this,a,e,i,c,h,f,S,M,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,v=u.length;p<v;p++){let g=u[p],m=a[g.materialIndex],S=Math.max(g.start,d.start),M=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let y=S,E=M;y<E;y+=3){let b=y,w=y+1,C=y+2;s=Mc(this,m,e,i,c,h,f,b,w,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){let S=g,M=g+1,y=g+2;s=Mc(this,a,e,i,c,h,f,S,M,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Yx(n,e,t,i,s,r,a,o){let l;if(e.side===ii?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Ls,o),l===null)return null;_c.copy(o),_c.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(_c);return c<t.near||c>t.far?null:{distance:c,point:_c.clone(),object:n}}function Mc(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,gc),n.getVertexPosition(l,vc),n.getVertexPosition(c,xc);let h=Yx(n,e,t,i,gc,vc,xc,zm);if(h){let f=new B;Zs.getBarycoord(zm,gc,vc,xc,f),s&&(h.uv=Zs.getInterpolatedAttribute(s,o,l,c,f,new Pe)),r&&(h.uv1=Zs.getInterpolatedAttribute(r,o,l,c,f,new Pe)),a&&(h.normal=Zs.getInterpolatedAttribute(a,o,l,c,f,new B),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new B,materialIndex:0};Zs.getNormal(gc,vc,xc,u.normal),h.face=u,h.barycoord=f}return h}var ms=class n extends jt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,d=0;p("z","y","x",-1,-1,i,t,e,a,r,0),p("z","y","x",1,-1,i,t,-e,a,r,1),p("x","z","y",1,1,e,i,t,s,a,2),p("x","z","y",1,-1,e,i,-t,s,a,3),p("x","y","z",1,-1,e,t,i,s,r,4),p("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Ct(c,3)),this.setAttribute("normal",new Ct(h,3)),this.setAttribute("uv",new Ct(f,2));function p(v,g,m,S,M,y,E,b,w,C,_){let x=y/w,R=E/C,L=y/2,U=E/2,N=b/2,V=w+1,J=C+1,ce=0,Z=0,oe=new B;for(let xe=0;xe<J;xe++){let we=xe*R-U;for(let Be=0;Be<V;Be++){let Re=Be*x-L;oe[v]=Re*S,oe[g]=we*M,oe[m]=N,c.push(oe.x,oe.y,oe.z),oe[v]=0,oe[g]=0,oe[m]=b>0?1:-1,h.push(oe.x,oe.y,oe.z),f.push(Be/w),f.push(1-xe/C),ce+=1}}for(let xe=0;xe<C;xe++)for(let we=0;we<w;we++){let Be=u+we+V*xe,Re=u+we+V*(xe+1),j=u+(we+1)+V*(xe+1),k=u+(we+1)+V*xe;l.push(Be,Re,k),l.push(Re,j,k),Z+=6}o.addGroup(d,Z,_),d+=Z,u+=ce}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Nr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Zn(n){let e={};for(let t=0;t<n.length;t++){let i=Nr(n[t]);for(let s in i)e[s]=i[s]}return e}function $x(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Vd(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Yt.workingColorSpace}var Ns={clone:Nr,merge:Zn},Kx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Wt=class extends ps{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Kx,this.fragmentShader=Zx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Nr(e.uniforms),this.uniformsGroups=$x(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Lo=class extends An{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new en,this.projectionMatrix=new en,this.projectionMatrixInverse=new en,this.coordinateSystem=hs}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ks=new B,Vm=new Pe,Hm=new Pe,Kn=class extends Lo{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ba*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Mo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ba*2*Math.atan(Math.tan(Mo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ks.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ks.x,Ks.y).multiplyScalar(-e/Ks.z),Ks.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ks.x,Ks.y).multiplyScalar(-e/Ks.z)}getViewSize(e,t){return this.getViewBounds(e,Vm,Hm),t.subVectors(Hm,Vm)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Mo*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ga=-90,va=1,zc=class extends An{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Kn(ga,va,e,t);s.layers=this.layers,this.add(s);let r=new Kn(ga,va,e,t);r.layers=this.layers,this.add(r);let a=new Kn(ga,va,e,t);a.layers=this.layers,this.add(a);let o=new Kn(ga,va,e,t);o.layers=this.layers,this.add(o);let l=new Kn(ga,va,e,t);l.layers=this.layers,this.add(l);let c=new Kn(ga,va,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===hs)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Eo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(f,u,d),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Do=class extends ti{constructor(e=[],t=Ur,i,s,r,a,o,l,c,h){super(e,t,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Vc=class extends Hn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Do(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:ei}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ms(5,5,5),r=new Wt({name:"CubemapFromEquirect",uniforms:Nr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ii,blending:Zi});r.uniforms.tEquirect.value=t;let a=new tn(s,r),o=t.minFilter;return t.minFilter===ki&&(t.minFilter=ei),new zc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},Jt=class extends An{constructor(){super(),this.isGroup=!0,this.type="Group"}},Jx={type:"move"},Ta=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Jt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Jt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Jt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let g=t.getJointPose(v,i),m=this._getHandJoint(c,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&u>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Jx)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Jt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var Cr=class extends An{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mi,this.environmentIntensity=1,this.environmentRotation=new Mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Aa=class extends ti{constructor(e=null,t=1,i=1,s,r,a,o,l,c=ci,h=ci,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Uo=class extends Vn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},xa=new en,Gm=new en,bc=[],Wm=new us,jx=new en,vo=new tn,xo=new ds,Rr=class extends tn{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Uo(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,jx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new us),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,xa),Wm.copy(e.boundingBox).applyMatrix4(xa),this.boundingBox.union(Wm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ds),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,xa),xo.copy(e.boundingSphere).applyMatrix4(xa),this.boundingSphere.union(xo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(vo.geometry=this.geometry,vo.material=this.material,vo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xo.copy(this.boundingSphere),xo.applyMatrix4(i),e.ray.intersectsSphere(xo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,xa),Gm.multiplyMatrices(i,xa),vo.matrixWorld=Gm,vo.raycast(e,bc);for(let a=0,o=bc.length;a<o;a++){let l=bc[a];l.instanceId=r,l.object=this,t.push(l)}bc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Uo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Aa(new Float32Array(s*this.count),s,this.count,Lh,Qi));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},sd=new B,Qx=new B,ey=new Dt,cs=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=sd.subVectors(i,t).cross(Qx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(sd),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||ey.getNormalMatrix(e),s=this.coplanarPoint(sd).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Sr=new ds,Sc=new B,Ea=class{constructor(e=new cs,t=new cs,i=new cs,s=new cs,r=new cs,a=new cs){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=hs){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],f=s[6],u=s[7],d=s[8],p=s[9],v=s[10],g=s[11],m=s[12],S=s[13],M=s[14],y=s[15];if(i[0].setComponents(l-r,u-c,g-d,y-m).normalize(),i[1].setComponents(l+r,u+c,g+d,y+m).normalize(),i[2].setComponents(l+a,u+h,g+p,y+S).normalize(),i[3].setComponents(l-a,u-h,g-p,y-S).normalize(),i[4].setComponents(l-o,u-f,g-v,y-M).normalize(),t===hs)i[5].setComponents(l+o,u+f,g+v,y+M).normalize();else if(t===Eo)i[5].setComponents(o,f,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Sr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Sr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Sr)}intersectsSprite(e){return Sr.center.set(0,0,0),Sr.radius=.7071067811865476,Sr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Sr)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Sc.x=s.normal.x>0?e.max.x:e.min.x,Sc.y=s.normal.y>0?e.max.y:e.min.y,Sc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Sc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Qs=class extends ps{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new dt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Hc=new B,Gc=new B,Xm=new en,yo=new Er,wc=new ds,rd=new B,qm=new B,Ca=class extends An{constructor(e=new jt,t=new Qs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Hc.fromBufferAttribute(t,s-1),Gc.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Hc.distanceTo(Gc);e.setAttribute("lineDistance",new Ct(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),wc.copy(i.boundingSphere),wc.applyMatrix4(s),wc.radius+=r,e.ray.intersectsSphere(wc)===!1)return;Xm.copy(s).invert(),yo.copy(e.ray).applyMatrix4(Xm);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let v=d,g=p-1;v<g;v+=c){let m=h.getX(v),S=h.getX(v+1),M=Tc(this,e,yo,l,m,S,v);M&&t.push(M)}if(this.isLineLoop){let v=h.getX(p-1),g=h.getX(d),m=Tc(this,e,yo,l,v,g,p-1);m&&t.push(m)}}else{let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let v=d,g=p-1;v<g;v+=c){let m=Tc(this,e,yo,l,v,v+1,v);m&&t.push(m)}if(this.isLineLoop){let v=Tc(this,e,yo,l,p-1,d,p-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Tc(n,e,t,i,s,r,a){let o=n.geometry.attributes.position;if(Hc.fromBufferAttribute(o,s),Gc.fromBufferAttribute(o,r),t.distanceSqToSegment(Hc,Gc,rd,qm)>i)return;rd.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(rd);if(!(c<e.near||c>e.far))return{distance:c,point:qm.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var Ym=new B,$m=new B,Fo=class extends Ca{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Ym.fromBufferAttribute(t,s),$m.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Ym.distanceTo($m);e.setAttribute("lineDistance",new Ct(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Wc=class extends ps{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new dt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Km=new en,md=new Er,Ac=new ds,Ec=new B,ko=class extends An{constructor(e=new jt,t=new Wc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ac.copy(i.boundingSphere),Ac.applyMatrix4(s),Ac.radius+=r,e.ray.intersectsSphere(Ac)===!1)return;Km.copy(s).invert(),md.copy(e.ray).applyMatrix4(Km);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,f=i.attributes.position;if(c!==null){let u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=u,v=d;p<v;p++){let g=c.getX(p);Ec.fromBufferAttribute(f,g),Zm(Ec,g,l,s,e,t,this)}}else{let u=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let p=u,v=d;p<v;p++)Ec.fromBufferAttribute(f,p),Zm(Ec,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Zm(n,e,t,i,s,r,a){let o=md.distanceSqToPoint(n);if(o<t){let l=new B;md.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var bi=class extends ti{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},No=class extends ti{constructor(e,t,i=nr,s,r,a,o=ci,l=ci,c,h=Ma){if(h!==Ma&&h!==Fa)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super(null,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Sa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}};var Fs=class n extends jt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],p=0,v=[],g=i/2,m=0;S(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Ct(f,3)),this.setAttribute("normal",new Ct(u,3)),this.setAttribute("uv",new Ct(d,2));function S(){let y=new B,E=new B,b=0,w=(t-e)/i;for(let C=0;C<=r;C++){let _=[],x=C/r,R=x*(t-e)+e;for(let L=0;L<=s;L++){let U=L/s,N=U*l+o,V=Math.sin(N),J=Math.cos(N);E.x=R*V,E.y=-x*i+g,E.z=R*J,f.push(E.x,E.y,E.z),y.set(V,w,J).normalize(),u.push(y.x,y.y,y.z),d.push(U,1-x),_.push(p++)}v.push(_)}for(let C=0;C<s;C++)for(let _=0;_<r;_++){let x=v[_][C],R=v[_+1][C],L=v[_+1][C+1],U=v[_][C+1];(e>0||_!==0)&&(h.push(x,R,U),b+=3),(t>0||_!==r-1)&&(h.push(R,L,U),b+=3)}c.addGroup(m,b,0),m+=b}function M(y){let E=p,b=new Pe,w=new B,C=0,_=y===!0?e:t,x=y===!0?1:-1;for(let L=1;L<=s;L++)f.push(0,g*x,0),u.push(0,x,0),d.push(.5,.5),p++;let R=p;for(let L=0;L<=s;L++){let N=L/s*l+o,V=Math.cos(N),J=Math.sin(N);w.x=_*J,w.y=g*x,w.z=_*V,f.push(w.x,w.y,w.z),u.push(0,x,0),b.x=V*.5+.5,b.y=J*.5*x+.5,d.push(b.x,b.y),p++}for(let L=0;L<s;L++){let U=E+L,N=R+L;y===!0?h.push(N,N+1,U):h.push(N+1,N,U),C+=3}c.addGroup(m,C,y===!0?1:2),m+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Bo=class n extends Fs{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Xc=class n extends jt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new Ct(r,3)),this.setAttribute("normal",new Ct(r.slice(),3)),this.setAttribute("uv",new Ct(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(S){let M=new B,y=new B,E=new B;for(let b=0;b<t.length;b+=3)d(t[b+0],M),d(t[b+1],y),d(t[b+2],E),l(M,y,E,S)}function l(S,M,y,E){let b=E+1,w=[];for(let C=0;C<=b;C++){w[C]=[];let _=S.clone().lerp(y,C/b),x=M.clone().lerp(y,C/b),R=b-C;for(let L=0;L<=R;L++)L===0&&C===b?w[C][L]=_:w[C][L]=_.clone().lerp(x,L/R)}for(let C=0;C<b;C++)for(let _=0;_<2*(b-C)-1;_++){let x=Math.floor(_/2);_%2===0?(u(w[C][x+1]),u(w[C+1][x]),u(w[C][x])):(u(w[C][x+1]),u(w[C+1][x+1]),u(w[C+1][x]))}}function c(S){let M=new B;for(let y=0;y<r.length;y+=3)M.x=r[y+0],M.y=r[y+1],M.z=r[y+2],M.normalize().multiplyScalar(S),r[y+0]=M.x,r[y+1]=M.y,r[y+2]=M.z}function h(){let S=new B;for(let M=0;M<r.length;M+=3){S.x=r[M+0],S.y=r[M+1],S.z=r[M+2];let y=g(S)/2/Math.PI+.5,E=m(S)/Math.PI+.5;a.push(y,1-E)}p(),f()}function f(){for(let S=0;S<a.length;S+=6){let M=a[S+0],y=a[S+2],E=a[S+4],b=Math.max(M,y,E),w=Math.min(M,y,E);b>.9&&w<.1&&(M<.2&&(a[S+0]+=1),y<.2&&(a[S+2]+=1),E<.2&&(a[S+4]+=1))}}function u(S){r.push(S.x,S.y,S.z)}function d(S,M){let y=S*3;M.x=e[y+0],M.y=e[y+1],M.z=e[y+2]}function p(){let S=new B,M=new B,y=new B,E=new B,b=new Pe,w=new Pe,C=new Pe;for(let _=0,x=0;_<r.length;_+=9,x+=6){S.set(r[_+0],r[_+1],r[_+2]),M.set(r[_+3],r[_+4],r[_+5]),y.set(r[_+6],r[_+7],r[_+8]),b.set(a[x+0],a[x+1]),w.set(a[x+2],a[x+3]),C.set(a[x+4],a[x+5]),E.copy(S).add(M).add(y).divideScalar(3);let R=g(E);v(b,x+0,S,R),v(w,x+2,M,R),v(C,x+4,y,R)}}function v(S,M,y,E){E<0&&S.x===1&&(a[M]=S.x-1),y.x===0&&y.z===0&&(a[M]=E/2/Math.PI+.5)}function g(S){return Math.atan2(S.z,-S.x)}function m(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var Si=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],u=i[s+1]-h,d=(a-h)/u;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Pe:new B);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new B,s=[],r=[],a=[],o=new B,l=new en;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new B)}r[0]=new B,a[0]=new B;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),u<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(Vt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Vt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ra=class extends Si{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Pe){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},qc=class extends Ra{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Hd(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+f)+(l-o)/f;u*=h,d*=h,s(a,o,u,d)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var Cc=new B,ad=new Hd,od=new Hd,ld=new Hd,Pa=class extends Si{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new B){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Cc.subVectors(s[0],s[1]).add(s[0]),c=Cc);let f=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Cc.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Cc),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),d),v=Math.pow(f.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(h),d);v<1e-4&&(v=1),p<1e-4&&(p=v),g<1e-4&&(g=v),ad.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,p,v,g),od.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,p,v,g),ld.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,p,v,g)}else this.curveType==="catmullrom"&&(ad.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),od.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),ld.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return i.set(ad.calc(l),od.calc(l),ld.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new B().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Jm(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function ty(n,e){let t=1-n;return t*t*e}function ny(n,e){return 2*(1-n)*n*e}function iy(n,e){return n*n*e}function So(n,e,t,i){return ty(n,e)+ny(n,t)+iy(n,i)}function sy(n,e){let t=1-n;return t*t*t*e}function ry(n,e){let t=1-n;return 3*t*t*n*e}function ay(n,e){return 3*(1-n)*n*n*e}function oy(n,e){return n*n*n*e}function wo(n,e,t,i,s){return sy(n,e)+ry(n,t)+ay(n,i)+oy(n,s)}var Oo=class extends Si{constructor(e=new Pe,t=new Pe,i=new Pe,s=new Pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new Pe){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(wo(e,s.x,r.x,a.x,o.x),wo(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Yc=class extends Si{constructor(e=new B,t=new B,i=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new B){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(wo(e,s.x,r.x,a.x,o.x),wo(e,s.y,r.y,a.y,o.y),wo(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},zo=class extends Si{constructor(e=new Pe,t=new Pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Pe){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$c=class extends Si{constructor(e=new B,t=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new B){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vo=class extends Si{constructor(e=new Pe,t=new Pe,i=new Pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Pe){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(So(e,s.x,r.x,a.x),So(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ho=class extends Si{constructor(e=new B,t=new B,i=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new B){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(So(e,s.x,r.x,a.x),So(e,s.y,r.y,a.y),So(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Go=class extends Si{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Pe){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return i.set(Jm(o,l.x,c.x,h.x,f.x),Jm(o,l.y,c.y,h.y,f.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new Pe().fromArray(s))}return this}},Kc=Object.freeze({__proto__:null,ArcCurve:qc,CatmullRomCurve3:Pa,CubicBezierCurve:Oo,CubicBezierCurve3:Yc,EllipseCurve:Ra,LineCurve:zo,LineCurve3:$c,QuadraticBezierCurve:Vo,QuadraticBezierCurve3:Ho,SplineCurve:Go}),Zc=class extends Si{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Kc[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Kc[s.type]().fromJSON(s))}return this}},Wo=class extends Zc{constructor(e){super(),this.type="Path",this.currentPoint=new Pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new zo(this.currentPoint.clone(),new Pe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Vo(this.currentPoint.clone(),new Pe(e,t),new Pe(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new Oo(this.currentPoint.clone(),new Pe(e,t),new Pe(i,s),new Pe(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Go(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){let c=new Ra(e,t,i,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ki=class extends Wo{constructor(e){super(e),this.uuid=kr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Wo().fromJSON(s))}return this}};function ly(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=V0(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=dy(n,e,r,t)),n.length>80*t){o=1/0,l=1/0;let h=-1/0,f=-1/0;for(let u=t;u<s;u+=t){let d=n[u],p=n[u+1];d<o&&(o=d),p<l&&(l=p),d>h&&(h=d),p>f&&(f=p)}c=Math.max(h-o,f-l),c=c!==0?32767/c:0}return Xo(r,a,t,o,l,c,0),a}function V0(n,e,t,i,s){let r;if(s===wy(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=jm(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=jm(a/i|0,n[a],n[a+1],r);return r&&Ia(r,r.next)&&(Yo(r),r=r.next),r}function Pr(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Ia(t,t.next)||Mn(t.prev,t,t.next)===0)){if(Yo(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Xo(n,e,t,i,s,r,a){if(!n)return;!a&&r&&xy(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?hy(n,i,s,r):cy(n)){e.push(l.i,n.i,c.i),Yo(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=fy(Pr(n),e),Xo(n,e,t,i,s,r,2)):a===2&&uy(n,e,t,i,s,r):Xo(Pr(n),e,t,i,s,r,1);break}}}function cy(n){let e=n.prev,t=n,i=n.next;if(Mn(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,h=Math.min(s,r,a),f=Math.min(o,l,c),u=Math.max(s,r,a),d=Math.max(o,l,c),p=i.next;for(;p!==e;){if(p.x>=h&&p.x<=u&&p.y>=f&&p.y<=d&&_o(s,o,r,l,a,c,p.x,p.y)&&Mn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function hy(n,e,t,i){let s=n.prev,r=n,a=n.next;if(Mn(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,f=r.y,u=a.y,d=Math.min(o,l,c),p=Math.min(h,f,u),v=Math.max(o,l,c),g=Math.max(h,f,u),m=gd(d,p,e,t,i),S=gd(v,g,e,t,i),M=n.prevZ,y=n.nextZ;for(;M&&M.z>=m&&y&&y.z<=S;){if(M.x>=d&&M.x<=v&&M.y>=p&&M.y<=g&&M!==s&&M!==a&&_o(o,h,l,f,c,u,M.x,M.y)&&Mn(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=d&&y.x<=v&&y.y>=p&&y.y<=g&&y!==s&&y!==a&&_o(o,h,l,f,c,u,y.x,y.y)&&Mn(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=m;){if(M.x>=d&&M.x<=v&&M.y>=p&&M.y<=g&&M!==s&&M!==a&&_o(o,h,l,f,c,u,M.x,M.y)&&Mn(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=S;){if(y.x>=d&&y.x<=v&&y.y>=p&&y.y<=g&&y!==s&&y!==a&&_o(o,h,l,f,c,u,y.x,y.y)&&Mn(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function fy(n,e){let t=n;do{let i=t.prev,s=t.next.next;!Ia(i,s)&&G0(i,t,t.next,s)&&qo(i,s)&&qo(s,i)&&(e.push(i.i,t.i,s.i),Yo(t),Yo(t.next),t=n=s),t=t.next}while(t!==n);return Pr(t)}function uy(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&My(a,o)){let l=W0(a,o);a=Pr(a,a.next),l=Pr(l,l.next),Xo(a,e,t,i,s,r,0),Xo(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function dy(n,e,t,i){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,c=V0(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(_y(c))}s.sort(py);for(let r=0;r<s.length;r++)t=my(s[r],t);return t}function py(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function my(n,e){let t=gy(n,e);if(!t)return e;let i=W0(t,n);return Pr(i,i.next),Pr(t,t.next)}function gy(n,e){let t=e,i=n.x,s=n.y,r=-1/0,a;if(Ia(n,t))return t;do{if(Ia(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=i&&f>r&&(r=f,a=t.x<t.next.x?t:t.next,f===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&H0(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){let f=Math.abs(s-t.y)/(i-t.x);qo(t,n)&&(f<h||f===h&&(t.x>a.x||t.x===a.x&&vy(a,t)))&&(a=t,h=f)}t=t.next}while(t!==o);return a}function vy(n,e){return Mn(n.prev,n,e.prev)<0&&Mn(e.next,n,n.next)<0}function xy(n,e,t,i){let s=n;do s.z===0&&(s.z=gd(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,yy(s)}function yy(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function gd(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function _y(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function H0(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function _o(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&H0(n,e,t,i,s,r,a,o)}function My(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!by(n,e)&&(qo(n,e)&&qo(e,n)&&Sy(n,e)&&(Mn(n.prev,n,e.prev)||Mn(n,e.prev,e))||Ia(n,e)&&Mn(n.prev,n,n.next)>0&&Mn(e.prev,e,e.next)>0)}function Mn(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Ia(n,e){return n.x===e.x&&n.y===e.y}function G0(n,e,t,i){let s=Pc(Mn(n,e,t)),r=Pc(Mn(n,e,i)),a=Pc(Mn(t,i,n)),o=Pc(Mn(t,i,e));return!!(s!==r&&a!==o||s===0&&Rc(n,t,e)||r===0&&Rc(n,i,e)||a===0&&Rc(t,n,i)||o===0&&Rc(t,e,i))}function Rc(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Pc(n){return n>0?1:n<0?-1:0}function by(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&G0(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function qo(n,e){return Mn(n.prev,n,n.next)<0?Mn(n,e,n.next)>=0&&Mn(n,n.prev,e)>=0:Mn(n,e,n.prev)<0||Mn(n,n.next,e)<0}function Sy(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function W0(n,e){let t=vd(n.i,n.x,n.y),i=vd(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function jm(n,e,t,i){let s=vd(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Yo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function vd(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function wy(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var xd=class{static triangulate(e,t,i=2){return ly(e,t,i)}},fs=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];Qm(e),e0(i,e);let a=e.length;t.forEach(Qm);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,e0(i,t[l]);let o=xd.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Qm(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function e0(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var ks=class n extends jt{constructor(e=new Ki([new Pe(.5,.5),new Pe(-.5,.5),new Pe(-.5,-.5),new Pe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Ct(s,3)),this.setAttribute("uv",new Ct(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:Ty,M,y=!1,E,b,w,C;m&&(M=m.getSpacedPoints(h),y=!0,u=!1,E=m.computeFrenetFrames(h,!1),b=new B,w=new B,C=new B),u||(g=0,d=0,p=0,v=0);let _=o.extractPoints(c),x=_.shape,R=_.holes;if(!fs.isClockWise(x)){x=x.reverse();for(let A=0,H=R.length;A<H;A++){let te=R[A];fs.isClockWise(te)&&(R[A]=te.reverse())}}function U(A){let te=10000000000000001e-36,ae=A[0];for(let ie=1;ie<=A.length;ie++){let He=ie%A.length,_e=A[He],I=_e.x-ae.x,T=_e.y-ae.y,K=I*I+T*T,he=Math.max(Math.abs(_e.x),Math.abs(_e.y),Math.abs(ae.x),Math.abs(ae.y)),me=te*he*he;if(K<=me){A.splice(He,1),ie--;continue}ae=_e}}U(x),R.forEach(U);let N=R.length,V=x;for(let A=0;A<N;A++){let H=R[A];x=x.concat(H)}function J(A,H,te){return H||console.error("THREE.ExtrudeGeometry: vec does not exist"),A.clone().addScaledVector(H,te)}let ce=x.length;function Z(A,H,te){let ae,ie,He,_e=A.x-H.x,I=A.y-H.y,T=te.x-A.x,K=te.y-A.y,he=_e*_e+I*I,me=_e*K-I*T;if(Math.abs(me)>Number.EPSILON){let fe=Math.sqrt(he),Ve=Math.sqrt(T*T+K*K),Ue=H.x-I/fe,ht=H.y+_e/fe,ot=te.x-K/Ve,Ee=te.y+T/Ve,Oe=((ot-Ue)*K-(Ee-ht)*T)/(_e*K-I*T);ae=Ue+_e*Oe-A.x,ie=ht+I*Oe-A.y;let $e=ae*ae+ie*ie;if($e<=2)return new Pe(ae,ie);He=Math.sqrt($e/2)}else{let fe=!1;_e>Number.EPSILON?T>Number.EPSILON&&(fe=!0):_e<-Number.EPSILON?T<-Number.EPSILON&&(fe=!0):Math.sign(I)===Math.sign(K)&&(fe=!0),fe?(ae=-I,ie=_e,He=Math.sqrt(he)):(ae=_e,ie=I,He=Math.sqrt(he/2))}return new Pe(ae/He,ie/He)}let oe=[];for(let A=0,H=V.length,te=H-1,ae=A+1;A<H;A++,te++,ae++)te===H&&(te=0),ae===H&&(ae=0),oe[A]=Z(V[A],V[te],V[ae]);let xe=[],we,Be=oe.concat();for(let A=0,H=N;A<H;A++){let te=R[A];we=[];for(let ae=0,ie=te.length,He=ie-1,_e=ae+1;ae<ie;ae++,He++,_e++)He===ie&&(He=0),_e===ie&&(_e=0),we[ae]=Z(te[ae],te[He],te[_e]);xe.push(we),Be=Be.concat(we)}let Re;if(g===0)Re=fs.triangulateShape(V,R);else{let A=[],H=[];for(let te=0;te<g;te++){let ae=te/g,ie=d*Math.cos(ae*Math.PI/2),He=p*Math.sin(ae*Math.PI/2)+v;for(let _e=0,I=V.length;_e<I;_e++){let T=J(V[_e],oe[_e],He);Fe(T.x,T.y,-ie),ae===0&&A.push(T)}for(let _e=0,I=N;_e<I;_e++){let T=R[_e];we=xe[_e];let K=[];for(let he=0,me=T.length;he<me;he++){let fe=J(T[he],we[he],He);Fe(fe.x,fe.y,-ie),ae===0&&K.push(fe)}ae===0&&H.push(K)}}Re=fs.triangulateShape(A,H)}let j=Re.length,k=p+v;for(let A=0;A<ce;A++){let H=u?J(x[A],Be[A],k):x[A];y?(w.copy(E.normals[0]).multiplyScalar(H.x),b.copy(E.binormals[0]).multiplyScalar(H.y),C.copy(M[0]).add(w).add(b),Fe(C.x,C.y,C.z)):Fe(H.x,H.y,0)}for(let A=1;A<=h;A++)for(let H=0;H<ce;H++){let te=u?J(x[H],Be[H],k):x[H];y?(w.copy(E.normals[A]).multiplyScalar(te.x),b.copy(E.binormals[A]).multiplyScalar(te.y),C.copy(M[A]).add(w).add(b),Fe(C.x,C.y,C.z)):Fe(te.x,te.y,f/h*A)}for(let A=g-1;A>=0;A--){let H=A/g,te=d*Math.cos(H*Math.PI/2),ae=p*Math.sin(H*Math.PI/2)+v;for(let ie=0,He=V.length;ie<He;ie++){let _e=J(V[ie],oe[ie],ae);Fe(_e.x,_e.y,f+te)}for(let ie=0,He=R.length;ie<He;ie++){let _e=R[ie];we=xe[ie];for(let I=0,T=_e.length;I<T;I++){let K=J(_e[I],we[I],ae);y?Fe(K.x,K.y+M[h-1].y,M[h-1].x+te):Fe(K.x,K.y,f+te)}}}re(),ye();function re(){let A=s.length/3;if(u){let H=0,te=ce*H;for(let ae=0;ae<j;ae++){let ie=Re[ae];nt(ie[2]+te,ie[1]+te,ie[0]+te)}H=h+g*2,te=ce*H;for(let ae=0;ae<j;ae++){let ie=Re[ae];nt(ie[0]+te,ie[1]+te,ie[2]+te)}}else{for(let H=0;H<j;H++){let te=Re[H];nt(te[2],te[1],te[0])}for(let H=0;H<j;H++){let te=Re[H];nt(te[0]+ce*h,te[1]+ce*h,te[2]+ce*h)}}i.addGroup(A,s.length/3-A,0)}function ye(){let A=s.length/3,H=0;ue(V,H),H+=V.length;for(let te=0,ae=R.length;te<ae;te++){let ie=R[te];ue(ie,H),H+=ie.length}i.addGroup(A,s.length/3-A,1)}function ue(A,H){let te=A.length;for(;--te>=0;){let ae=te,ie=te-1;ie<0&&(ie=A.length-1);for(let He=0,_e=h+g*2;He<_e;He++){let I=ce*He,T=ce*(He+1),K=H+ae+I,he=H+ie+I,me=H+ie+T,fe=H+ae+T;vt(K,he,me,fe)}}}function Fe(A,H,te){l.push(A),l.push(H),l.push(te)}function nt(A,H,te){Me(A),Me(H),Me(te);let ae=s.length/3,ie=S.generateTopUV(i,s,ae-3,ae-2,ae-1);Te(ie[0]),Te(ie[1]),Te(ie[2])}function vt(A,H,te,ae){Me(A),Me(H),Me(ae),Me(H),Me(te),Me(ae);let ie=s.length/3,He=S.generateSideWallUV(i,s,ie-6,ie-3,ie-2,ie-1);Te(He[0]),Te(He[1]),Te(He[3]),Te(He[1]),Te(He[2]),Te(He[3])}function Me(A){s.push(l[A*3+0]),s.push(l[A*3+1]),s.push(l[A*3+2])}function Te(A){r.push(A.x),r.push(A.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Ay(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Kc[s.type]().fromJSON(s)),new n(i,e.options)}},Ty={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],h=e[s*3+1];return[new Pe(r,a),new Pe(o,l),new Pe(c,h)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],h=e[i*3+1],f=e[i*3+2],u=e[s*3],d=e[s*3+1],p=e[s*3+2],v=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Pe(a,1-l),new Pe(c,1-f),new Pe(u,1-p),new Pe(v,1-m)]:[new Pe(o,1-l),new Pe(h,1-f),new Pe(d,1-p),new Pe(g,1-m)]}};function Ay(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var $o=class n extends Xc{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},un=class n extends jt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,f=e/o,u=t/l,d=[],p=[],v=[],g=[];for(let m=0;m<h;m++){let S=m*u-a;for(let M=0;M<c;M++){let y=M*f-r;p.push(y,-S,0),v.push(0,0,1),g.push(M/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let S=0;S<o;S++){let M=S+c*m,y=S+c*(m+1),E=S+1+c*(m+1),b=S+1+c*m;d.push(M,y,b),d.push(y,E,b)}this.setIndex(d),this.setAttribute("position",new Ct(p,3)),this.setAttribute("normal",new Ct(v,3)),this.setAttribute("uv",new Ct(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Ko=class n extends jt{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],h=[],f=e,u=(t-e)/s,d=new B,p=new Pe;for(let v=0;v<=s;v++){for(let g=0;g<=i;g++){let m=r+g/i*a;d.x=f*Math.cos(m),d.y=f*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,h.push(p.x,p.y)}f+=u}for(let v=0;v<s;v++){let g=v*(i+1);for(let m=0;m<i;m++){let S=m+g,M=S,y=S+i+1,E=S+i+2,b=S+1;o.push(M,y,b),o.push(y,E,b)}}this.setIndex(o),this.setAttribute("position",new Ct(l,3)),this.setAttribute("normal",new Ct(c,3)),this.setAttribute("uv",new Ct(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Zo=class n extends jt{constructor(e=new Ki([new Pe(0,.5),new Pe(-.5,-.5),new Pe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new Ct(s,3)),this.setAttribute("normal",new Ct(r,3)),this.setAttribute("uv",new Ct(a,2));function c(h){let f=s.length/3,u=h.extractPoints(t),d=u.shape,p=u.holes;fs.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,m=p.length;g<m;g++){let S=p[g];fs.isClockWise(S)===!0&&(p[g]=S.reverse())}let v=fs.triangulateShape(d,p);for(let g=0,m=p.length;g<m;g++){let S=p[g];d=d.concat(S)}for(let g=0,m=d.length;g<m;g++){let S=d[g];s.push(S.x,S.y,0),r.push(0,0,1),a.push(S.x,S.y)}for(let g=0,m=v.length;g<m;g++){let S=v[g],M=S[0]+f,y=S[1]+f,E=S[2]+f;i.push(M,y,E),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Ey(t,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];i.push(a)}return new n(i,e.curveSegments)}};function Ey(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}var Jo=class n extends jt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new B,f=new B,u=new B;for(let d=0;d<=i;d++)for(let p=0;p<=s;p++){let v=p/s*r,g=d/i*Math.PI*2;f.x=(e+t*Math.cos(g))*Math.cos(v),f.y=(e+t*Math.cos(g))*Math.sin(v),f.z=t*Math.sin(g),o.push(f.x,f.y,f.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),u.subVectors(f,h).normalize(),l.push(u.x,u.y,u.z),c.push(p/s),c.push(d/i)}for(let d=1;d<=i;d++)for(let p=1;p<=s;p++){let v=(s+1)*d+p-1,g=(s+1)*(d-1)+p-1,m=(s+1)*(d-1)+p,S=(s+1)*d+p;a.push(v,g,S),a.push(g,m,S)}this.setIndex(a),this.setAttribute("position",new Ct(o,3)),this.setAttribute("normal",new Ct(l,3)),this.setAttribute("uv",new Ct(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var jo=class n extends jt{constructor(e=new Ho(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new B,l=new B,c=new Pe,h=new B,f=[],u=[],d=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new Ct(f,3)),this.setAttribute("normal",new Ct(u,3)),this.setAttribute("uv",new Ct(d,2));function v(){for(let M=0;M<t;M++)g(M);g(r===!1?t:0),S(),m()}function g(M){h=e.getPointAt(M/t,h);let y=a.normals[M],E=a.binormals[M];for(let b=0;b<=s;b++){let w=b/s*Math.PI*2,C=Math.sin(w),_=-Math.cos(w);l.x=_*y.x+C*E.x,l.y=_*y.y+C*E.y,l.z=_*y.z+C*E.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,f.push(o.x,o.y,o.z)}}function m(){for(let M=1;M<=t;M++)for(let y=1;y<=s;y++){let E=(s+1)*(M-1)+(y-1),b=(s+1)*M+(y-1),w=(s+1)*M+y,C=(s+1)*(M-1)+y;p.push(E,b,C),p.push(b,w,C)}}function S(){for(let M=0;M<=t;M++)for(let y=0;y<=s;y++)c.x=M/t,c.y=y/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Kc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Qo=class extends Wt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ni=class extends ps{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new dt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=kd,this.normalScale=new Pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},gs=class extends ni{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Pe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Vt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new dt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new dt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new dt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Jc=class extends ps{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=A0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},jc=class extends ps{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ic(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Cy(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Ir=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Qc=class extends Ir{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:hd,endingEnd:hd}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case fd:r=e,o=2*t-i;break;case ud:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case fd:a=e,l=2*i-t;break;case ud:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(i-t)/(s-t),v=p*p,g=v*p,m=-u*g+2*u*v-u*p,S=(1+u)*g+(-1.5-2*u)*v+(-.5+u)*p+1,M=(-1-d)*g+(1.5+d)*v+.5*p,y=d*g-d*v;for(let E=0;E!==o;++E)r[E]=m*a[h+E]+S*a[c+E]+M*a[l+E]+y*a[f+E];return r}},eh=class extends Ir{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(s-t),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},th=class extends Ir{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},wi=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ic(t,this.TimeBufferType),this.values=Ic(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ic(e.times,Array),values:Ic(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new th(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new eh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Qc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case To:t=this.InterpolantFactoryMethodDiscrete;break;case kc:t=this.InterpolantFactoryMethodLinear;break;case Lc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return To;case this.InterpolantFactoryMethodLinear:return kc;case this.InterpolantFactoryMethodSmooth:return Lc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Cy(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Lc,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let f=o*i,u=f-i,d=f+i;for(let p=0;p!==i;++p){let v=t[f+p];if(v!==t[u+p]||v!==t[d+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*i,u=a*i;for(let d=0;d!==i;++d)t[u+d]=t[f+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};wi.prototype.ValueTypeName="";wi.prototype.TimeBufferType=Float32Array;wi.prototype.ValueBufferType=Float32Array;wi.prototype.DefaultInterpolation=kc;var er=class extends wi{constructor(e,t,i){super(e,t,i)}};er.prototype.ValueTypeName="bool";er.prototype.ValueBufferType=Array;er.prototype.DefaultInterpolation=To;er.prototype.InterpolantFactoryMethodLinear=void 0;er.prototype.InterpolantFactoryMethodSmooth=void 0;var nh=class extends wi{constructor(e,t,i,s){super(e,t,i,s)}};nh.prototype.ValueTypeName="color";var ih=class extends wi{constructor(e,t,i,s){super(e,t,i,s)}};ih.prototype.ValueTypeName="number";var sh=class extends Ir{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Us.slerpFlat(r,0,a,c-o,a,c,l);return r}},el=class extends wi{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new sh(this.times,this.values,this.getValueSize(),e)}};el.prototype.ValueTypeName="quaternion";el.prototype.InterpolantFactoryMethodSmooth=void 0;var tr=class extends wi{constructor(e,t,i){super(e,t,i)}};tr.prototype.ValueTypeName="string";tr.prototype.ValueBufferType=Array;tr.prototype.DefaultInterpolation=To;tr.prototype.InterpolantFactoryMethodLinear=void 0;tr.prototype.InterpolantFactoryMethodSmooth=void 0;var rh=class extends wi{constructor(e,t,i,s){super(e,t,i,s)}};rh.prototype.ValueTypeName="vector";var ah=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null}}},X0=new ah,oh=class{constructor(e){this.manager=e!==void 0?e:X0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};oh.DEFAULT_MATERIAL_NAME="__DEFAULT";var tl=class extends An{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new dt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},nl=class extends tl{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(An.DEFAULT_UP),this.updateMatrix(),this.groundColor=new dt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},cd=new en,t0=new B,n0=new B,yd=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pe(512,512),this.mapType=ji,this.map=null,this.mapPass=null,this.matrix=new en,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ea,this._frameExtents=new Pe(1,1),this._viewportCount=1,this._viewports=[new gn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;t0.setFromMatrixPosition(e.matrixWorld),t.position.copy(t0),n0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(n0),t.updateMatrixWorld(),cd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(cd),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(cd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Lr=class extends Lo{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},_d=class extends yd{constructor(){super(new Lr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Dr=class extends tl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(An.DEFAULT_UP),this.updateMatrix(),this.target=new An,this.shadow=new _d}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var lh=class extends Kn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},il=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=i0(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=i0();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function i0(){return performance.now()}var Gd="\\[\\]\\.:\\/",Ry=new RegExp("["+Gd+"]","g"),Wd="[^"+Gd+"]",Py="[^"+Gd.replace("\\.","")+"]",Iy=/((?:WC+[\/:])*)/.source.replace("WC",Wd),Ly=/(WCOD+)?/.source.replace("WCOD",Py),Dy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wd),Uy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wd),Fy=new RegExp("^"+Iy+Ly+Dy+Uy+"$"),ky=["material","materials","bones","map"],Md=class{constructor(e,t,i){let s=i||mn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},mn=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ry,"")}static parseTrackName(e){let t=Fy.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);ky.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};mn.Composite=Md;mn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};mn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};mn.prototype.GetterByBindingType=[mn.prototype._getValue_direct,mn.prototype._getValue_array,mn.prototype._getValue_arrayElement,mn.prototype._getValue_toArray];mn.prototype.SetterByBindingTypeAndVersioning=[[mn.prototype._setValue_direct,mn.prototype._setValue_direct_setNeedsUpdate,mn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[mn.prototype._setValue_array,mn.prototype._setValue_array_setNeedsUpdate,mn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[mn.prototype._setValue_arrayElement,mn.prototype._setValue_arrayElement_setNeedsUpdate,mn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[mn.prototype._setValue_fromArray,mn.prototype._setValue_fromArray_setNeedsUpdate,mn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var e3=new Float32Array(1);var s0=new en,sl=class{constructor(e,t,i=0,s=1/0){this.ray=new Er(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new wa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return s0.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(s0),this}intersectObject(e,t=!0,i=[]){return bd(e,this,i,t),i.sort(r0),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)bd(e[s],this,i,t);return i.sort(r0),i}};function r0(n,e){return n.distance-e.distance}function bd(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)bd(r[a],e,t,!0)}}function Xd(n,e,t,i){let s=Ny(i);switch(t){case Ld:return n*e;case Lh:return n*e/s.components*s.byteLength;case Dh:return n*e/s.components*s.byteLength;case Ud:return n*e*2/s.components*s.byteLength;case Uh:return n*e*2/s.components*s.byteLength;case Dd:return n*e*3/s.components*s.byteLength;case ui:return n*e*4/s.components*s.byteLength;case Fh:return n*e*4/s.components*s.byteLength;case ol:case ll:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case cl:case hl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Nh:case Oh:return Math.max(n,16)*Math.max(e,8)/4;case kh:case Bh:return Math.max(n,8)*Math.max(e,8)/2;case zh:case Vh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Hh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Gh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Wh:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Xh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case qh:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Yh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case $h:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Kh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Zh:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Jh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case jh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Qh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case ef:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case tf:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case nf:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case fl:case sf:case rf:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Fd:case af:return Math.ceil(n/4)*Math.ceil(e/4)*8;case of:case lf:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ny(n){switch(n){case ji:case Rd:return{byteLength:1,components:1};case Da:case Pd:case fi:return{byteLength:2,components:1};case Ph:case Ih:return{byteLength:2,components:4};case nr:case Rh:case Qi:return{byteLength:4,components:1};case Id:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"176"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="176");function mg(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Oy(n){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,f=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,l,c){let h=l.array,f=l.updateRanges;if(n.bindBuffer(c,o),f.length===0)n.bufferSubData(c,0,h);else{f.sort((d,p)=>d.start-p.start);let u=0;for(let d=1;d<f.length;d++){let p=f[u],v=f[d];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++u,f[u]=v)}f.length=u+1;for(let d=0,p=f.length;d<p;d++){let v=f[d];n.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var zy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Vy=`#ifdef USE_ALPHAHASH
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
#endif`,Hy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Gy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qy=`#ifdef USE_AOMAP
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
#endif`,Yy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$y=`#ifdef USE_BATCHING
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
#endif`,Ky=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Jy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Qy=`#ifdef USE_IRIDESCENCE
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
#endif`,e2=`#ifdef USE_BUMPMAP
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
#endif`,t2=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,n2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,i2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,s2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,r2=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,a2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,o2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,l2=`#if defined( USE_COLOR_ALPHA )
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
#endif`,c2=`#define PI 3.141592653589793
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
} // validated`,h2=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,f2=`vec3 transformedNormal = objectNormal;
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
#endif`,u2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,d2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,p2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,m2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,g2="gl_FragColor = linearToOutputTexel( gl_FragColor );",v2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,x2=`#ifdef USE_ENVMAP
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
#endif`,y2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,_2=`#ifdef USE_ENVMAP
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
#endif`,M2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,b2=`#ifdef USE_ENVMAP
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
#endif`,S2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,w2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,T2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,A2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,E2=`#ifdef USE_GRADIENTMAP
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
}`,C2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,R2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,P2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,I2=`uniform bool receiveShadow;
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
#endif`,L2=`#ifdef USE_ENVMAP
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
#endif`,D2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,U2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,F2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,k2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,N2=`PhysicalMaterial material;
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
#endif`,B2=`struct PhysicalMaterial {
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
}`,O2=`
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
#endif`,z2=`#if defined( RE_IndirectDiffuse )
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
#endif`,V2=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,H2=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,G2=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,W2=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,X2=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,q2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Y2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,K2=`#if defined( USE_POINTS_UV )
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
#endif`,Z2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,J2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,j2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Q2=`#if defined( USE_MORPHCOLORS )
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
}`,eM=`uniform vec3 diffuse;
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
}`,tM=`#define LAMBERT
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
}`,nM=`#define LAMBERT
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
}`,iM=`#define MATCAP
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
}`,sM=`#define MATCAP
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
}`,rM=`#define NORMAL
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
}`,aM=`#define NORMAL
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
}`,oM=`#define PHONG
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
}`,lM=`#define PHONG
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
}`,cM=`#define STANDARD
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
}`,hM=`#define STANDARD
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
}`,fM=`#define TOON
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
}`,uM=`#define TOON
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
}`,dM=`uniform float size;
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
}`,pM=`uniform vec3 diffuse;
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
}`,mM=`#include <common>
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
}`,gM=`uniform vec3 color;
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
}`,vM=`uniform float rotation;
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
}`,xM=`uniform vec3 diffuse;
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
}`,Bt={alphahash_fragment:zy,alphahash_pars_fragment:Vy,alphamap_fragment:Hy,alphamap_pars_fragment:Gy,alphatest_fragment:Wy,alphatest_pars_fragment:Xy,aomap_fragment:qy,aomap_pars_fragment:Yy,batching_pars_vertex:$y,batching_vertex:Ky,begin_vertex:Zy,beginnormal_vertex:Jy,bsdfs:jy,iridescence_fragment:Qy,bumpmap_pars_fragment:e2,clipping_planes_fragment:t2,clipping_planes_pars_fragment:n2,clipping_planes_pars_vertex:i2,clipping_planes_vertex:s2,color_fragment:r2,color_pars_fragment:a2,color_pars_vertex:o2,color_vertex:l2,common:c2,cube_uv_reflection_fragment:h2,defaultnormal_vertex:f2,displacementmap_pars_vertex:u2,displacementmap_vertex:d2,emissivemap_fragment:p2,emissivemap_pars_fragment:m2,colorspace_fragment:g2,colorspace_pars_fragment:v2,envmap_fragment:x2,envmap_common_pars_fragment:y2,envmap_pars_fragment:_2,envmap_pars_vertex:M2,envmap_physical_pars_fragment:L2,envmap_vertex:b2,fog_vertex:S2,fog_pars_vertex:w2,fog_fragment:T2,fog_pars_fragment:A2,gradientmap_pars_fragment:E2,lightmap_pars_fragment:C2,lights_lambert_fragment:R2,lights_lambert_pars_fragment:P2,lights_pars_begin:I2,lights_toon_fragment:D2,lights_toon_pars_fragment:U2,lights_phong_fragment:F2,lights_phong_pars_fragment:k2,lights_physical_fragment:N2,lights_physical_pars_fragment:B2,lights_fragment_begin:O2,lights_fragment_maps:z2,lights_fragment_end:V2,logdepthbuf_fragment:H2,logdepthbuf_pars_fragment:G2,logdepthbuf_pars_vertex:W2,logdepthbuf_vertex:X2,map_fragment:q2,map_pars_fragment:Y2,map_particle_fragment:$2,map_particle_pars_fragment:K2,metalnessmap_fragment:Z2,metalnessmap_pars_fragment:J2,morphinstance_vertex:j2,morphcolor_vertex:Q2,morphnormal_vertex:e_,morphtarget_pars_vertex:t_,morphtarget_vertex:n_,normal_fragment_begin:i_,normal_fragment_maps:s_,normal_pars_fragment:r_,normal_pars_vertex:a_,normal_vertex:o_,normalmap_pars_fragment:l_,clearcoat_normal_fragment_begin:c_,clearcoat_normal_fragment_maps:h_,clearcoat_pars_fragment:f_,iridescence_pars_fragment:u_,opaque_fragment:d_,packing:p_,premultiplied_alpha_fragment:m_,project_vertex:g_,dithering_fragment:v_,dithering_pars_fragment:x_,roughnessmap_fragment:y_,roughnessmap_pars_fragment:__,shadowmap_pars_fragment:M_,shadowmap_pars_vertex:b_,shadowmap_vertex:S_,shadowmask_pars_fragment:w_,skinbase_vertex:T_,skinning_pars_vertex:A_,skinning_vertex:E_,skinnormal_vertex:C_,specularmap_fragment:R_,specularmap_pars_fragment:P_,tonemapping_fragment:I_,tonemapping_pars_fragment:L_,transmission_fragment:D_,transmission_pars_fragment:U_,uv_pars_fragment:F_,uv_pars_vertex:k_,uv_vertex:N_,worldpos_vertex:B_,background_vert:O_,background_frag:z_,backgroundCube_vert:V_,backgroundCube_frag:H_,cube_vert:G_,cube_frag:W_,depth_vert:X_,depth_frag:q_,distanceRGBA_vert:Y_,distanceRGBA_frag:$_,equirect_vert:K_,equirect_frag:Z_,linedashed_vert:J_,linedashed_frag:j_,meshbasic_vert:Q_,meshbasic_frag:eM,meshlambert_vert:tM,meshlambert_frag:nM,meshmatcap_vert:iM,meshmatcap_frag:sM,meshnormal_vert:rM,meshnormal_frag:aM,meshphong_vert:oM,meshphong_frag:lM,meshphysical_vert:cM,meshphysical_frag:hM,meshtoon_vert:fM,meshtoon_frag:uM,points_vert:dM,points_frag:pM,shadow_vert:mM,shadow_frag:gM,sprite_vert:vM,sprite_frag:xM},rt={common:{diffuse:{value:new dt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Dt},alphaMap:{value:null},alphaMapTransform:{value:new Dt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Dt}},envmap:{envMap:{value:null},envMapRotation:{value:new Dt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Dt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Dt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Dt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Dt},normalScale:{value:new Pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Dt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Dt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Dt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Dt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new dt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new dt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Dt},alphaTest:{value:0},uvTransform:{value:new Dt}},sprite:{diffuse:{value:new dt(16777215)},opacity:{value:1},center:{value:new Pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Dt},alphaMap:{value:null},alphaMapTransform:{value:new Dt},alphaTest:{value:0}}},xs={basic:{uniforms:Zn([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.fog]),vertexShader:Bt.meshbasic_vert,fragmentShader:Bt.meshbasic_frag},lambert:{uniforms:Zn([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,rt.lights,{emissive:{value:new dt(0)}}]),vertexShader:Bt.meshlambert_vert,fragmentShader:Bt.meshlambert_frag},phong:{uniforms:Zn([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,rt.lights,{emissive:{value:new dt(0)},specular:{value:new dt(1118481)},shininess:{value:30}}]),vertexShader:Bt.meshphong_vert,fragmentShader:Bt.meshphong_frag},standard:{uniforms:Zn([rt.common,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.roughnessmap,rt.metalnessmap,rt.fog,rt.lights,{emissive:{value:new dt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Bt.meshphysical_vert,fragmentShader:Bt.meshphysical_frag},toon:{uniforms:Zn([rt.common,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.gradientmap,rt.fog,rt.lights,{emissive:{value:new dt(0)}}]),vertexShader:Bt.meshtoon_vert,fragmentShader:Bt.meshtoon_frag},matcap:{uniforms:Zn([rt.common,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,{matcap:{value:null}}]),vertexShader:Bt.meshmatcap_vert,fragmentShader:Bt.meshmatcap_frag},points:{uniforms:Zn([rt.points,rt.fog]),vertexShader:Bt.points_vert,fragmentShader:Bt.points_frag},dashed:{uniforms:Zn([rt.common,rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Bt.linedashed_vert,fragmentShader:Bt.linedashed_frag},depth:{uniforms:Zn([rt.common,rt.displacementmap]),vertexShader:Bt.depth_vert,fragmentShader:Bt.depth_frag},normal:{uniforms:Zn([rt.common,rt.bumpmap,rt.normalmap,rt.displacementmap,{opacity:{value:1}}]),vertexShader:Bt.meshnormal_vert,fragmentShader:Bt.meshnormal_frag},sprite:{uniforms:Zn([rt.sprite,rt.fog]),vertexShader:Bt.sprite_vert,fragmentShader:Bt.sprite_frag},background:{uniforms:{uvTransform:{value:new Dt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Bt.background_vert,fragmentShader:Bt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Dt}},vertexShader:Bt.backgroundCube_vert,fragmentShader:Bt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Bt.cube_vert,fragmentShader:Bt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Bt.equirect_vert,fragmentShader:Bt.equirect_frag},distanceRGBA:{uniforms:Zn([rt.common,rt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Bt.distanceRGBA_vert,fragmentShader:Bt.distanceRGBA_frag},shadow:{uniforms:Zn([rt.lights,rt.fog,{color:{value:new dt(0)},opacity:{value:1}}]),vertexShader:Bt.shadow_vert,fragmentShader:Bt.shadow_frag}};xs.physical={uniforms:Zn([xs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Dt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Dt},clearcoatNormalScale:{value:new Pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Dt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Dt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Dt},sheen:{value:0},sheenColor:{value:new dt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Dt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Dt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Dt},transmissionSamplerSize:{value:new Pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Dt},attenuationDistance:{value:0},attenuationColor:{value:new dt(0)},specularColor:{value:new dt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Dt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Dt},anisotropyVector:{value:new Pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Dt}}]),vertexShader:Bt.meshphysical_vert,fragmentShader:Bt.meshphysical_frag};var cf={r:0,b:0,g:0},Br=new Mi,yM=new en;function _M(n,e,t,i,s,r,a){let o=new dt(0),l=r===!0?0:1,c,h,f=null,u=0,d=null;function p(M){let y=M.isScene===!0?M.background:null;return y&&y.isTexture&&(y=(M.backgroundBlurriness>0?t:e).get(y)),y}function v(M){let y=!1,E=p(M);E===null?m(o,l):E&&E.isColor&&(m(E,1),y=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?i.buffers.color.setClear(0,0,0,1,a):b==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(M,y){let E=p(y);E&&(E.isCubeTexture||E.mapping===rl)?(h===void 0&&(h=new tn(new ms(1,1,1),new Wt({name:"BackgroundCubeMaterial",uniforms:Nr(xs.backgroundCube.uniforms),vertexShader:xs.backgroundCube.vertexShader,fragmentShader:xs.backgroundCube.fragmentShader,side:ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,w,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Br.copy(y.backgroundRotation),Br.x*=-1,Br.y*=-1,Br.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Br.y*=-1,Br.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(yM.makeRotationFromEuler(Br)),h.material.toneMapped=Yt.getTransfer(E.colorSpace)!==Qt,(f!==E||u!==E.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,f=E,u=E.version,d=n.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new tn(new un(2,2),new Wt({name:"BackgroundMaterial",uniforms:Nr(xs.background.uniforms),vertexShader:xs.background.vertexShader,fragmentShader:xs.background.fragmentShader,side:Ls,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=Yt.getTransfer(E.colorSpace)!==Qt,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(f!==E||u!==E.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,f=E,u=E.version,d=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function m(M,y){M.getRGB(cf,Vd(n)),i.buffers.color.setClear(cf.r,cf.g,cf.b,y,a)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,y=1){o.set(M),l=y,m(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,m(o,l)},render:v,addToRenderList:g,dispose:S}}function MM(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(x,R,L,U,N){let V=!1,J=f(U,L,R);r!==J&&(r=J,c(r.object)),V=d(x,U,L,N),V&&p(x,U,L,N),N!==null&&e.update(N,n.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,y(x,R,L,U),N!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function l(){return n.createVertexArray()}function c(x){return n.bindVertexArray(x)}function h(x){return n.deleteVertexArray(x)}function f(x,R,L){let U=L.wireframe===!0,N=i[x.id];N===void 0&&(N={},i[x.id]=N);let V=N[R.id];V===void 0&&(V={},N[R.id]=V);let J=V[U];return J===void 0&&(J=u(l()),V[U]=J),J}function u(x){let R=[],L=[],U=[];for(let N=0;N<t;N++)R[N]=0,L[N]=0,U[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:L,attributeDivisors:U,object:x,attributes:{},index:null}}function d(x,R,L,U){let N=r.attributes,V=R.attributes,J=0,ce=L.getAttributes();for(let Z in ce)if(ce[Z].location>=0){let xe=N[Z],we=V[Z];if(we===void 0&&(Z==="instanceMatrix"&&x.instanceMatrix&&(we=x.instanceMatrix),Z==="instanceColor"&&x.instanceColor&&(we=x.instanceColor)),xe===void 0||xe.attribute!==we||we&&xe.data!==we.data)return!0;J++}return r.attributesNum!==J||r.index!==U}function p(x,R,L,U){let N={},V=R.attributes,J=0,ce=L.getAttributes();for(let Z in ce)if(ce[Z].location>=0){let xe=V[Z];xe===void 0&&(Z==="instanceMatrix"&&x.instanceMatrix&&(xe=x.instanceMatrix),Z==="instanceColor"&&x.instanceColor&&(xe=x.instanceColor));let we={};we.attribute=xe,xe&&xe.data&&(we.data=xe.data),N[Z]=we,J++}r.attributes=N,r.attributesNum=J,r.index=U}function v(){let x=r.newAttributes;for(let R=0,L=x.length;R<L;R++)x[R]=0}function g(x){m(x,0)}function m(x,R){let L=r.newAttributes,U=r.enabledAttributes,N=r.attributeDivisors;L[x]=1,U[x]===0&&(n.enableVertexAttribArray(x),U[x]=1),N[x]!==R&&(n.vertexAttribDivisor(x,R),N[x]=R)}function S(){let x=r.newAttributes,R=r.enabledAttributes;for(let L=0,U=R.length;L<U;L++)R[L]!==x[L]&&(n.disableVertexAttribArray(L),R[L]=0)}function M(x,R,L,U,N,V,J){J===!0?n.vertexAttribIPointer(x,R,L,N,V):n.vertexAttribPointer(x,R,L,U,N,V)}function y(x,R,L,U){v();let N=U.attributes,V=L.getAttributes(),J=R.defaultAttributeValues;for(let ce in V){let Z=V[ce];if(Z.location>=0){let oe=N[ce];if(oe===void 0&&(ce==="instanceMatrix"&&x.instanceMatrix&&(oe=x.instanceMatrix),ce==="instanceColor"&&x.instanceColor&&(oe=x.instanceColor)),oe!==void 0){let xe=oe.normalized,we=oe.itemSize,Be=e.get(oe);if(Be===void 0)continue;let Re=Be.buffer,j=Be.type,k=Be.bytesPerElement,re=j===n.INT||j===n.UNSIGNED_INT||oe.gpuType===Rh;if(oe.isInterleavedBufferAttribute){let ye=oe.data,ue=ye.stride,Fe=oe.offset;if(ye.isInstancedInterleavedBuffer){for(let nt=0;nt<Z.locationSize;nt++)m(Z.location+nt,ye.meshPerAttribute);x.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ye.meshPerAttribute*ye.count)}else for(let nt=0;nt<Z.locationSize;nt++)g(Z.location+nt);n.bindBuffer(n.ARRAY_BUFFER,Re);for(let nt=0;nt<Z.locationSize;nt++)M(Z.location+nt,we/Z.locationSize,j,xe,ue*k,(Fe+we/Z.locationSize*nt)*k,re)}else{if(oe.isInstancedBufferAttribute){for(let ye=0;ye<Z.locationSize;ye++)m(Z.location+ye,oe.meshPerAttribute);x.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let ye=0;ye<Z.locationSize;ye++)g(Z.location+ye);n.bindBuffer(n.ARRAY_BUFFER,Re);for(let ye=0;ye<Z.locationSize;ye++)M(Z.location+ye,we/Z.locationSize,j,xe,we*k,we/Z.locationSize*ye*k,re)}}else if(J!==void 0){let xe=J[ce];if(xe!==void 0)switch(xe.length){case 2:n.vertexAttrib2fv(Z.location,xe);break;case 3:n.vertexAttrib3fv(Z.location,xe);break;case 4:n.vertexAttrib4fv(Z.location,xe);break;default:n.vertexAttrib1fv(Z.location,xe)}}}}S()}function E(){C();for(let x in i){let R=i[x];for(let L in R){let U=R[L];for(let N in U)h(U[N].object),delete U[N];delete R[L]}delete i[x]}}function b(x){if(i[x.id]===void 0)return;let R=i[x.id];for(let L in R){let U=R[L];for(let N in U)h(U[N].object),delete U[N];delete R[L]}delete i[x.id]}function w(x){for(let R in i){let L=i[R];if(L[x.id]===void 0)continue;let U=L[x.id];for(let N in U)h(U[N].object),delete U[N];delete L[x.id]}}function C(){_(),a=!0,r!==s&&(r=s,c(r.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:_,dispose:E,releaseStatesOfGeometry:b,releaseStatesOfProgram:w,initAttributes:v,enableAttribute:g,disableUnusedAttributes:S}}function bM(n,e,t){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),t.update(h,i,1)}function a(c,h,f){f!==0&&(n.drawArraysInstanced(i,c,h,f),t.update(h,i,f))}function o(c,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,f);let d=0;for(let p=0;p<f;p++)d+=h[p];t.update(d,i,1)}function l(c,h,f,u){if(f===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<c.length;p++)a(c[p],h[p],u[p]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,h,0,u,0,f);let p=0;for(let v=0;v<f;v++)p+=h[v]*u[v];t.update(p,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function SM(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let w=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(w){return!(w!==ui&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(w){let C=w===fi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==ji&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Qi&&!C)}function l(w){if(w==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.logarithmicDepthBuffer===!0,u=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=p>0,b=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:S,maxVaryings:M,maxFragmentUniforms:y,vertexTextures:E,maxSamples:b}}function wM(n){let e=this,t=null,i=0,s=!1,r=!1,a=new cs,o=new Dt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||i!==0||s;return s=u,i=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,d){let p=f.clippingPlanes,v=f.clipIntersection,g=f.clipShadows,m=n.get(f);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let S=r?0:i,M=S*4,y=m.clippingState||null;l.value=y,y=h(p,u,M,d);for(let E=0;E!==M;++E)y[E]=t[E];m.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(f,u,d,p){let v=f!==null?f.length:0,g=null;if(v!==0){if(g=l.value,p!==!0||g===null){let m=d+v*4,S=u.matrixWorldInverse;o.getNormalMatrix(S),(g===null||g.length<m)&&(g=new Float32Array(m));for(let M=0,y=d;M!==v;++M,y+=4)a.copy(f[M]).applyMatrix4(S,o),a.normal.toArray(g,y),g[y+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}function TM(n){let e=new WeakMap;function t(a,o){return o===Ah?a.mapping=Ur:o===Eh&&(a.mapping=Fr),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===Ah||o===Eh)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Vc(l.height);return c.fromEquirectangularTexture(n,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Ba=4,q0=[.125,.215,.35,.446,.526,.582],Vr=20,qd=new Lr,Y0=new dt,Yd=null,$d=0,Kd=0,Zd=!1,zr=(1+Math.sqrt(5))/2,Na=1/zr,$0=[new B(-zr,Na,0),new B(zr,Na,0),new B(-Na,0,zr),new B(Na,0,zr),new B(0,zr,-Na),new B(0,zr,Na),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],AM=new B,za=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=AM}=r;Yd=this._renderer.getRenderTarget(),$d=this._renderer.getActiveCubeFace(),Kd=this._renderer.getActiveMipmapLevel(),Zd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=J0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Z0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Yd,$d,Kd),this._renderer.xr.enabled=Zd,e.scissorTest=!1,hf(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ur||e.mapping===Fr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Yd=this._renderer.getRenderTarget(),$d=this._renderer.getActiveCubeFace(),Kd=this._renderer.getActiveMipmapLevel(),Zd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:ei,minFilter:ei,generateMipmaps:!1,type:fi,format:ui,colorSpace:Ar,depthBuffer:!1},s=K0(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=K0(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=EM(r)),this._blurMaterial=CM(r,e,t)}return s}_compileMaterial(e){let t=new tn(this._lodPlanes[0],e);this._renderer.compile(t,qd)}_sceneToCubeUV(e,t,i,s,r){let l=new Kn(90,1,t,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,d=f.toneMapping;f.getClearColor(Y0),f.toneMapping=Ji,f.autoClear=!1;let p=new rn({name:"PMREM.Background",side:ii,depthWrite:!1,depthTest:!1}),v=new tn(new ms,p),g=!1,m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,g=!0):(p.color.copy(Y0),g=!0);for(let S=0;S<6;S++){let M=S%3;M===0?(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[S],r.y,r.z)):M===1?(l.up.set(0,0,c[S]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[S],r.z)):(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[S]));let y=this._cubeSize;hf(s,M*y,S>2?y:0,y,y),f.setRenderTarget(s),g&&f.render(v,l),f.render(e,l)}v.geometry.dispose(),v.material.dispose(),f.toneMapping=d,f.autoClear=u,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Ur||e.mapping===Fr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=J0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Z0());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new tn(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;hf(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,qd)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=$0[(s-r-1)%$0.length];this._blur(e,r-1,r,a,o)}t.autoClear=i}_blur(e,t,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new tn(this._lodPlanes[s],c),u=c.uniforms,d=this._sizeLods[i]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Vr-1),v=r/p,g=isFinite(r)?1+Math.floor(h*v):Vr;g>Vr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Vr}`);let m=[],S=0;for(let w=0;w<Vr;++w){let C=w/v,_=Math.exp(-C*C/2);m.push(_),w===0?S+=_:w<g&&(S+=2*_)}for(let w=0;w<m.length;w++)m[w]=m[w]/S;u.envMap.value=e.texture,u.samples.value=g,u.weights.value=m,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:M}=this;u.dTheta.value=p,u.mipInt.value=M-i;let y=this._sizeLods[s],E=3*y*(s>M-Ba?s-M+Ba:0),b=4*(this._cubeSize-y);hf(t,E,b,3*y,2*y),l.setRenderTarget(t),l.render(f,qd)}};function EM(n){let e=[],t=[],i=[],s=n,r=n-Ba+1+q0.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>n-Ba?l=q0[a-n+Ba-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),h=-c,f=1+c,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,p=6,v=3,g=2,m=1,S=new Float32Array(v*p*d),M=new Float32Array(g*p*d),y=new Float32Array(m*p*d);for(let b=0;b<d;b++){let w=b%3*2/3-1,C=b>2?0:-1,_=[w,C,0,w+2/3,C,0,w+2/3,C+1,0,w,C,0,w+2/3,C+1,0,w,C+1,0];S.set(_,v*p*b),M.set(u,g*p*b);let x=[b,b,b,b,b,b];y.set(x,m*p*b)}let E=new jt;E.setAttribute("position",new Vn(S,v)),E.setAttribute("uv",new Vn(M,g)),E.setAttribute("faceIndex",new Vn(y,m)),e.push(E),s>Ba&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function K0(n,e,t){let i=new Hn(n,e,t);return i.texture.mapping=rl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function hf(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function CM(n,e,t){let i=new Float32Array(Vr),s=new B(0,1,0);return new Wt({name:"SphericalGaussianBlur",defines:{n:Vr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ap(),fragmentShader:`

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
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function Z0(){return new Wt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ap(),fragmentShader:`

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
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function J0(){return new Wt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ap(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function ap(){return`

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
	`}function RM(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===Ah||l===Eh,h=l===Ur||l===Fr;if(c||h){let f=e.get(o),u=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return t===null&&(t=new za(n)),f=c?t.fromEquirectangular(o,f):t.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),f.texture;if(f!==void 0)return f.texture;{let d=o.image;return c&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new za(n)),f=c?t.fromEquirectangular(o):t.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function PM(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&dl("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function IM(n,e,t,i){let s={},r=new WeakMap;function a(f){let u=f.target;u.index!==null&&e.remove(u.index);for(let p in u.attributes)e.remove(u.attributes[p]);u.removeEventListener("dispose",a),delete s[u.id];let d=r.get(u);d&&(e.remove(d),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(f,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,t.memory.geometries++),u}function l(f){let u=f.attributes;for(let d in u)e.update(u[d],n.ARRAY_BUFFER)}function c(f){let u=[],d=f.index,p=f.attributes.position,v=0;if(d!==null){let S=d.array;v=d.version;for(let M=0,y=S.length;M<y;M+=3){let E=S[M+0],b=S[M+1],w=S[M+2];u.push(E,b,b,w,w,E)}}else if(p!==void 0){let S=p.array;v=p.version;for(let M=0,y=S.length/3-1;M<y;M+=3){let E=M+0,b=M+1,w=M+2;u.push(E,b,b,w,w,E)}}else return;let g=new(zd(u)?Io:Po)(u,1);g.version=v;let m=r.get(f);m&&e.remove(m),r.set(f,g)}function h(f){let u=r.get(f);if(u){let d=f.index;d!==null&&u.version<d.version&&c(f)}else c(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:h}}function LM(n,e,t){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){n.drawElements(i,d,r,u*a),t.update(d,i,1)}function c(u,d,p){p!==0&&(n.drawElementsInstanced(i,d,r,u*a,p),t.update(d,i,p))}function h(u,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,p);let g=0;for(let m=0;m<p;m++)g+=d[m];t.update(g,i,1)}function f(u,d,p,v){if(p===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<u.length;m++)c(u[m]/a,d[m],v[m]);else{g.multiDrawElementsInstancedWEBGL(i,d,0,r,u,0,v,0,p);let m=0;for(let S=0;S<p;S++)m+=d[S]*v[S];t.update(m,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function DM(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function UM(n,e,t){let i=new WeakMap,s=new gn;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==f){let _=function(){w.dispose(),i.delete(o),o.removeEventListener("dispose",_)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],M=0;d===!0&&(M=1),p===!0&&(M=2),v===!0&&(M=3);let y=o.attributes.position.count*M,E=1;y>e.maxTextureSize&&(E=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let b=new Float32Array(y*E*4*f),w=new Ro(b,y,E,f);w.type=Qi,w.needsUpdate=!0;let C=M*4;for(let x=0;x<f;x++){let R=g[x],L=m[x],U=S[x],N=y*E*4*x;for(let V=0;V<R.count;V++){let J=V*C;d===!0&&(s.fromBufferAttribute(R,V),b[N+J+0]=s.x,b[N+J+1]=s.y,b[N+J+2]=s.z,b[N+J+3]=0),p===!0&&(s.fromBufferAttribute(L,V),b[N+J+4]=s.x,b[N+J+5]=s.y,b[N+J+6]=s.z,b[N+J+7]=0),v===!0&&(s.fromBufferAttribute(U,V),b[N+J+8]=s.x,b[N+J+9]=s.y,b[N+J+10]=s.z,b[N+J+11]=U.itemSize===4?s.w:1)}}u={count:f,texture:w,size:new Pe(y,E)},i.set(o,u),o.addEventListener("dispose",_)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function FM(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,f=e.get(l,h);if(s.get(f)!==c&&(e.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return f}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var gg=new ti,j0=new No(1,1),vg=new Ro,xg=new Oc,yg=new Do,Q0=[],eg=[],tg=new Float32Array(16),ng=new Float32Array(9),ig=new Float32Array(4);function Va(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Q0[s];if(r===void 0&&(r=new Float32Array(s),Q0[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Un(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Fn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function df(n,e){let t=eg[e];t===void 0&&(t=new Int32Array(e),eg[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function kM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function NM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Un(t,e))return;n.uniform2fv(this.addr,e),Fn(t,e)}}function BM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Un(t,e))return;n.uniform3fv(this.addr,e),Fn(t,e)}}function OM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Un(t,e))return;n.uniform4fv(this.addr,e),Fn(t,e)}}function zM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Un(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Fn(t,e)}else{if(Un(t,i))return;ig.set(i),n.uniformMatrix2fv(this.addr,!1,ig),Fn(t,i)}}function VM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Un(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Fn(t,e)}else{if(Un(t,i))return;ng.set(i),n.uniformMatrix3fv(this.addr,!1,ng),Fn(t,i)}}function HM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Un(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Fn(t,e)}else{if(Un(t,i))return;tg.set(i),n.uniformMatrix4fv(this.addr,!1,tg),Fn(t,i)}}function GM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function WM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Un(t,e))return;n.uniform2iv(this.addr,e),Fn(t,e)}}function XM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Un(t,e))return;n.uniform3iv(this.addr,e),Fn(t,e)}}function qM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Un(t,e))return;n.uniform4iv(this.addr,e),Fn(t,e)}}function YM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function $M(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Un(t,e))return;n.uniform2uiv(this.addr,e),Fn(t,e)}}function KM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Un(t,e))return;n.uniform3uiv(this.addr,e),Fn(t,e)}}function ZM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Un(t,e))return;n.uniform4uiv(this.addr,e),Fn(t,e)}}function JM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(j0.compareFunction=Nd,r=j0):r=gg,t.setTexture2D(e||r,s)}function jM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||xg,s)}function QM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||yg,s)}function eb(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||vg,s)}function tb(n){switch(n){case 5126:return kM;case 35664:return NM;case 35665:return BM;case 35666:return OM;case 35674:return zM;case 35675:return VM;case 35676:return HM;case 5124:case 35670:return GM;case 35667:case 35671:return WM;case 35668:case 35672:return XM;case 35669:case 35673:return qM;case 5125:return YM;case 36294:return $M;case 36295:return KM;case 36296:return ZM;case 35678:case 36198:case 36298:case 36306:case 35682:return JM;case 35679:case 36299:case 36307:return jM;case 35680:case 36300:case 36308:case 36293:return QM;case 36289:case 36303:case 36311:case 36292:return eb}}function nb(n,e){n.uniform1fv(this.addr,e)}function ib(n,e){let t=Va(e,this.size,2);n.uniform2fv(this.addr,t)}function sb(n,e){let t=Va(e,this.size,3);n.uniform3fv(this.addr,t)}function rb(n,e){let t=Va(e,this.size,4);n.uniform4fv(this.addr,t)}function ab(n,e){let t=Va(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function ob(n,e){let t=Va(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function lb(n,e){let t=Va(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function cb(n,e){n.uniform1iv(this.addr,e)}function hb(n,e){n.uniform2iv(this.addr,e)}function fb(n,e){n.uniform3iv(this.addr,e)}function ub(n,e){n.uniform4iv(this.addr,e)}function db(n,e){n.uniform1uiv(this.addr,e)}function pb(n,e){n.uniform2uiv(this.addr,e)}function mb(n,e){n.uniform3uiv(this.addr,e)}function gb(n,e){n.uniform4uiv(this.addr,e)}function vb(n,e,t){let i=this.cache,s=e.length,r=df(t,s);Un(i,r)||(n.uniform1iv(this.addr,r),Fn(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||gg,r[a])}function xb(n,e,t){let i=this.cache,s=e.length,r=df(t,s);Un(i,r)||(n.uniform1iv(this.addr,r),Fn(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||xg,r[a])}function yb(n,e,t){let i=this.cache,s=e.length,r=df(t,s);Un(i,r)||(n.uniform1iv(this.addr,r),Fn(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||yg,r[a])}function _b(n,e,t){let i=this.cache,s=e.length,r=df(t,s);Un(i,r)||(n.uniform1iv(this.addr,r),Fn(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||vg,r[a])}function Mb(n){switch(n){case 5126:return nb;case 35664:return ib;case 35665:return sb;case 35666:return rb;case 35674:return ab;case 35675:return ob;case 35676:return lb;case 5124:case 35670:return cb;case 35667:case 35671:return hb;case 35668:case 35672:return fb;case 35669:case 35673:return ub;case 5125:return db;case 36294:return pb;case 36295:return mb;case 36296:return gb;case 35678:case 36198:case 36298:case 36306:case 35682:return vb;case 35679:case 36299:case 36307:return xb;case 35680:case 36300:case 36308:case 36293:return yb;case 36289:case 36303:case 36311:case 36292:return _b}}var jd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=tb(t.type)}},Qd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Mb(t.type)}},ep=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Jd=/(\w+)(\])?(\[|\.)?/g;function sg(n,e){n.seq.push(e),n.map[e.id]=e}function bb(n,e,t){let i=n.name,s=i.length;for(Jd.lastIndex=0;;){let r=Jd.exec(i),a=Jd.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){sg(t,c===void 0?new jd(o,n,e):new Qd(o,n,e));break}else{let f=t.map[o];f===void 0&&(f=new ep(o),sg(t,f)),t=f}}}var Oa=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);bb(r,a,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function rg(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Sb=37297,wb=0;function Tb(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var ag=new Dt;function Ab(n){Yt._getMatrix(ag,Yt.workingColorSpace,n);let e=`mat3( ${ag.elements.map(t=>t.toFixed(4))} )`;switch(Yt.getTransfer(n)){case Ao:return[e,"LinearTransferOETF"];case Qt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function og(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Tb(n.getShaderSource(e),a)}else return s}function Eb(n,e){let t=Ab(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Cb(n,e){let t;switch(e){case yh:t="Linear";break;case _h:t="Reinhard";break;case Mh:t="Cineon";break;case bh:t="ACESFilmic";break;case wh:t="AgX";break;case Th:t="Neutral";break;case Sh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ff=new B;function Rb(){Yt.getLuminanceCoefficients(ff);let n=ff.x.toFixed(4),e=ff.y.toFixed(4),t=ff.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Pb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(pl).join(`
`)}function Ib(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Lb(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function pl(n){return n!==""}function lg(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function cg(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Db=/^[ \t]*#include +<([\w\d./]+)>/gm;function tp(n){return n.replace(Db,Fb)}var Ub=new Map;function Fb(n,e){let t=Bt[e];if(t===void 0){let i=Ub.get(e);if(i!==void 0)t=Bt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return tp(t)}var kb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hg(n){return n.replace(kb,Nb)}function Nb(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function fg(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function Bb(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===wd?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===ch?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===vs&&(e="SHADOWMAP_TYPE_VSM"),e}function Ob(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ur:case Fr:e="ENVMAP_TYPE_CUBE";break;case rl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function zb(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Fr:e="ENVMAP_MODE_REFRACTION";break}return e}function Vb(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Ed:e="ENVMAP_BLENDING_MULTIPLY";break;case S0:e="ENVMAP_BLENDING_MIX";break;case w0:e="ENVMAP_BLENDING_ADD";break}return e}function Hb(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Gb(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Bb(t),c=Ob(t),h=zb(t),f=Vb(t),u=Hb(t),d=Pb(t),p=Ib(r),v=s.createProgram(),g,m,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(pl).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(pl).join(`
`),m.length>0&&(m+=`
`)):(g=[fg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(pl).join(`
`),m=[fg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ji?"#define TONE_MAPPING":"",t.toneMapping!==Ji?Bt.tonemapping_pars_fragment:"",t.toneMapping!==Ji?Cb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Bt.colorspace_pars_fragment,Eb("linearToOutputTexel",t.outputColorSpace),Rb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(pl).join(`
`)),a=tp(a),a=lg(a,t),a=cg(a,t),o=tp(o),o=lg(o,t),o=cg(o,t),a=hg(a),o=hg(o),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===Bd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Bd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=S+g+a,y=S+m+o,E=rg(s,s.VERTEX_SHADER,M),b=rg(s,s.FRAGMENT_SHADER,y);s.attachShader(v,E),s.attachShader(v,b),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function w(R){if(n.debug.checkShaderErrors){let L=s.getProgramInfoLog(v).trim(),U=s.getShaderInfoLog(E).trim(),N=s.getShaderInfoLog(b).trim(),V=!0,J=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(V=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,E,b);else{let ce=og(s,E,"vertex"),Z=og(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+L+`
`+ce+`
`+Z)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(U===""||N==="")&&(J=!1);J&&(R.diagnostics={runnable:V,programLog:L,vertexShader:{log:U,prefix:g},fragmentShader:{log:N,prefix:m}})}s.deleteShader(E),s.deleteShader(b),C=new Oa(s,v),_=Lb(s,v)}let C;this.getUniforms=function(){return C===void 0&&w(this),C};let _;this.getAttributes=function(){return _===void 0&&w(this),_};let x=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(v,Sb)),x},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=wb++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=E,this.fragmentShader=b,this}var Wb=0,np=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new ip(e),t.set(e,i)),i}},ip=class{constructor(e){this.id=Wb++,this.code=e,this.usedTimes=0}};function Xb(n,e,t,i,s,r,a){let o=new wa,l=new np,c=new Set,h=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures,d=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(_){return c.add(_),_===0?"uv":`uv${_}`}function g(_,x,R,L,U){let N=L.fog,V=U.geometry,J=_.isMeshStandardMaterial?L.environment:null,ce=(_.isMeshStandardMaterial?t:e).get(_.envMap||J),Z=ce&&ce.mapping===rl?ce.image.height:null,oe=p[_.type];_.precision!==null&&(d=s.getMaxPrecision(_.precision),d!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",d,"instead."));let xe=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,we=xe!==void 0?xe.length:0,Be=0;V.morphAttributes.position!==void 0&&(Be=1),V.morphAttributes.normal!==void 0&&(Be=2),V.morphAttributes.color!==void 0&&(Be=3);let Re,j,k,re;if(oe){let Q=xs[oe];Re=Q.vertexShader,j=Q.fragmentShader}else Re=_.vertexShader,j=_.fragmentShader,l.update(_),k=l.getVertexShaderID(_),re=l.getFragmentShaderID(_);let ye=n.getRenderTarget(),ue=n.state.buffers.depth.getReversed(),Fe=U.isInstancedMesh===!0,nt=U.isBatchedMesh===!0,vt=!!_.map,Me=!!_.matcap,Te=!!ce,A=!!_.aoMap,H=!!_.lightMap,te=!!_.bumpMap,ae=!!_.normalMap,ie=!!_.displacementMap,He=!!_.emissiveMap,_e=!!_.metalnessMap,I=!!_.roughnessMap,T=_.anisotropy>0,K=_.clearcoat>0,he=_.dispersion>0,me=_.iridescence>0,fe=_.sheen>0,Ve=_.transmission>0,Ue=T&&!!_.anisotropyMap,ht=K&&!!_.clearcoatMap,ot=K&&!!_.clearcoatNormalMap,Ee=K&&!!_.clearcoatRoughnessMap,Oe=me&&!!_.iridescenceMap,$e=me&&!!_.iridescenceThicknessMap,at=fe&&!!_.sheenColorMap,st=fe&&!!_.sheenRoughnessMap,St=!!_.specularMap,Mt=!!_.specularColorMap,Et=!!_.specularIntensityMap,X=Ve&&!!_.transmissionMap,Xe=Ve&&!!_.thicknessMap,ge=!!_.gradientMap,Ae=!!_.alphaMap,Ge=_.alphaTest>0,Qe=!!_.alphaHash,O=!!_.extensions,ve=Ji;_.toneMapped&&(ye===null||ye.isXRRenderTarget===!0)&&(ve=n.toneMapping);let be={shaderID:oe,shaderType:_.type,shaderName:_.name,vertexShader:Re,fragmentShader:j,defines:_.defines,customVertexShaderID:k,customFragmentShaderID:re,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:d,batching:nt,batchingColor:nt&&U._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&U.instanceColor!==null,instancingMorph:Fe&&U.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ye===null?n.outputColorSpace:ye.isXRRenderTarget===!0?ye.texture.colorSpace:Ar,alphaToCoverage:!!_.alphaToCoverage,map:vt,matcap:Me,envMap:Te,envMapMode:Te&&ce.mapping,envMapCubeUVHeight:Z,aoMap:A,lightMap:H,bumpMap:te,normalMap:ae,displacementMap:u&&ie,emissiveMap:He,normalMapObjectSpace:ae&&_.normalMapType===C0,normalMapTangentSpace:ae&&_.normalMapType===kd,metalnessMap:_e,roughnessMap:I,anisotropy:T,anisotropyMap:Ue,clearcoat:K,clearcoatMap:ht,clearcoatNormalMap:ot,clearcoatRoughnessMap:Ee,dispersion:he,iridescence:me,iridescenceMap:Oe,iridescenceThicknessMap:$e,sheen:fe,sheenColorMap:at,sheenRoughnessMap:st,specularMap:St,specularColorMap:Mt,specularIntensityMap:Et,transmission:Ve,transmissionMap:X,thicknessMap:Xe,gradientMap:ge,opaque:_.transparent===!1&&_.blending===Yi&&_.alphaToCoverage===!1,alphaMap:Ae,alphaTest:Ge,alphaHash:Qe,combine:_.combine,mapUv:vt&&v(_.map.channel),aoMapUv:A&&v(_.aoMap.channel),lightMapUv:H&&v(_.lightMap.channel),bumpMapUv:te&&v(_.bumpMap.channel),normalMapUv:ae&&v(_.normalMap.channel),displacementMapUv:ie&&v(_.displacementMap.channel),emissiveMapUv:He&&v(_.emissiveMap.channel),metalnessMapUv:_e&&v(_.metalnessMap.channel),roughnessMapUv:I&&v(_.roughnessMap.channel),anisotropyMapUv:Ue&&v(_.anisotropyMap.channel),clearcoatMapUv:ht&&v(_.clearcoatMap.channel),clearcoatNormalMapUv:ot&&v(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ee&&v(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Oe&&v(_.iridescenceMap.channel),iridescenceThicknessMapUv:$e&&v(_.iridescenceThicknessMap.channel),sheenColorMapUv:at&&v(_.sheenColorMap.channel),sheenRoughnessMapUv:st&&v(_.sheenRoughnessMap.channel),specularMapUv:St&&v(_.specularMap.channel),specularColorMapUv:Mt&&v(_.specularColorMap.channel),specularIntensityMapUv:Et&&v(_.specularIntensityMap.channel),transmissionMapUv:X&&v(_.transmissionMap.channel),thicknessMapUv:Xe&&v(_.thicknessMap.channel),alphaMapUv:Ae&&v(_.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(ae||T),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!V.attributes.uv&&(vt||Ae),fog:!!N,useFog:_.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:ue,skinning:U.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:we,morphTextureStride:Be,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:ve,decodeVideoTexture:vt&&_.map.isVideoTexture===!0&&Yt.getTransfer(_.map.colorSpace)===Qt,decodeVideoTextureEmissive:He&&_.emissiveMap.isVideoTexture===!0&&Yt.getTransfer(_.emissiveMap.colorSpace)===Qt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Dn,flipSided:_.side===ii,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:O&&_.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(O&&_.extensions.multiDraw===!0||nt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return be.vertexUv1s=c.has(1),be.vertexUv2s=c.has(2),be.vertexUv3s=c.has(3),c.clear(),be}function m(_){let x=[];if(_.shaderID?x.push(_.shaderID):(x.push(_.customVertexShaderID),x.push(_.customFragmentShaderID)),_.defines!==void 0)for(let R in _.defines)x.push(R),x.push(_.defines[R]);return _.isRawShaderMaterial===!1&&(S(x,_),M(x,_),x.push(n.outputColorSpace)),x.push(_.customProgramCacheKey),x.join()}function S(_,x){_.push(x.precision),_.push(x.outputColorSpace),_.push(x.envMapMode),_.push(x.envMapCubeUVHeight),_.push(x.mapUv),_.push(x.alphaMapUv),_.push(x.lightMapUv),_.push(x.aoMapUv),_.push(x.bumpMapUv),_.push(x.normalMapUv),_.push(x.displacementMapUv),_.push(x.emissiveMapUv),_.push(x.metalnessMapUv),_.push(x.roughnessMapUv),_.push(x.anisotropyMapUv),_.push(x.clearcoatMapUv),_.push(x.clearcoatNormalMapUv),_.push(x.clearcoatRoughnessMapUv),_.push(x.iridescenceMapUv),_.push(x.iridescenceThicknessMapUv),_.push(x.sheenColorMapUv),_.push(x.sheenRoughnessMapUv),_.push(x.specularMapUv),_.push(x.specularColorMapUv),_.push(x.specularIntensityMapUv),_.push(x.transmissionMapUv),_.push(x.thicknessMapUv),_.push(x.combine),_.push(x.fogExp2),_.push(x.sizeAttenuation),_.push(x.morphTargetsCount),_.push(x.morphAttributeCount),_.push(x.numDirLights),_.push(x.numPointLights),_.push(x.numSpotLights),_.push(x.numSpotLightMaps),_.push(x.numHemiLights),_.push(x.numRectAreaLights),_.push(x.numDirLightShadows),_.push(x.numPointLightShadows),_.push(x.numSpotLightShadows),_.push(x.numSpotLightShadowsWithMaps),_.push(x.numLightProbes),_.push(x.shadowMapType),_.push(x.toneMapping),_.push(x.numClippingPlanes),_.push(x.numClipIntersection),_.push(x.depthPacking)}function M(_,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),_.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reverseDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),_.push(o.mask)}function y(_){let x=p[_.type],R;if(x){let L=xs[x];R=Ns.clone(L.uniforms)}else R=_.uniforms;return R}function E(_,x){let R;for(let L=0,U=h.length;L<U;L++){let N=h[L];if(N.cacheKey===x){R=N,++R.usedTimes;break}}return R===void 0&&(R=new Gb(n,x,_,r),h.push(R)),R}function b(_){if(--_.usedTimes===0){let x=h.indexOf(_);h[x]=h[h.length-1],h.pop(),_.destroy()}}function w(_){l.remove(_)}function C(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:y,acquireProgram:E,releaseProgram:b,releaseShaderCache:w,programs:h,dispose:C}}function qb(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Yb(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function ug(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function dg(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(f,u,d,p,v,g){let m=n[e];return m===void 0?(m={id:f.id,object:f,geometry:u,material:d,groupOrder:p,renderOrder:f.renderOrder,z:v,group:g},n[e]=m):(m.id=f.id,m.object=f,m.geometry=u,m.material=d,m.groupOrder=p,m.renderOrder=f.renderOrder,m.z=v,m.group=g),e++,m}function o(f,u,d,p,v,g){let m=a(f,u,d,p,v,g);d.transmission>0?i.push(m):d.transparent===!0?s.push(m):t.push(m)}function l(f,u,d,p,v,g){let m=a(f,u,d,p,v,g);d.transmission>0?i.unshift(m):d.transparent===!0?s.unshift(m):t.unshift(m)}function c(f,u){t.length>1&&t.sort(f||Yb),i.length>1&&i.sort(u||ug),s.length>1&&s.sort(u||ug)}function h(){for(let f=e,u=n.length;f<u;f++){let d=n[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function $b(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new dg,n.set(i,[a])):s>=r.length?(a=new dg,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Kb(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new B,color:new dt};break;case"SpotLight":t={position:new B,direction:new B,color:new dt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new dt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new dt,groundColor:new dt};break;case"RectAreaLight":t={color:new dt,position:new B,halfWidth:new B,halfHeight:new B};break}return n[e.id]=t,t}}}function Zb(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Jb=0;function jb(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Qb(n){let e=new Kb,t=Zb(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new B);let s=new B,r=new en,a=new en;function o(c){let h=0,f=0,u=0;for(let _=0;_<9;_++)i.probe[_].set(0,0,0);let d=0,p=0,v=0,g=0,m=0,S=0,M=0,y=0,E=0,b=0,w=0;c.sort(jb);for(let _=0,x=c.length;_<x;_++){let R=c[_],L=R.color,U=R.intensity,N=R.distance,V=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=L.r*U,f+=L.g*U,u+=L.b*U;else if(R.isLightProbe){for(let J=0;J<9;J++)i.probe[J].addScaledVector(R.sh.coefficients[J],U);w++}else if(R.isDirectionalLight){let J=e.get(R);if(J.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let ce=R.shadow,Z=t.get(R);Z.shadowIntensity=ce.intensity,Z.shadowBias=ce.bias,Z.shadowNormalBias=ce.normalBias,Z.shadowRadius=ce.radius,Z.shadowMapSize=ce.mapSize,i.directionalShadow[d]=Z,i.directionalShadowMap[d]=V,i.directionalShadowMatrix[d]=R.shadow.matrix,S++}i.directional[d]=J,d++}else if(R.isSpotLight){let J=e.get(R);J.position.setFromMatrixPosition(R.matrixWorld),J.color.copy(L).multiplyScalar(U),J.distance=N,J.coneCos=Math.cos(R.angle),J.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),J.decay=R.decay,i.spot[v]=J;let ce=R.shadow;if(R.map&&(i.spotLightMap[E]=R.map,E++,ce.updateMatrices(R),R.castShadow&&b++),i.spotLightMatrix[v]=ce.matrix,R.castShadow){let Z=t.get(R);Z.shadowIntensity=ce.intensity,Z.shadowBias=ce.bias,Z.shadowNormalBias=ce.normalBias,Z.shadowRadius=ce.radius,Z.shadowMapSize=ce.mapSize,i.spotShadow[v]=Z,i.spotShadowMap[v]=V,y++}v++}else if(R.isRectAreaLight){let J=e.get(R);J.color.copy(L).multiplyScalar(U),J.halfWidth.set(R.width*.5,0,0),J.halfHeight.set(0,R.height*.5,0),i.rectArea[g]=J,g++}else if(R.isPointLight){let J=e.get(R);if(J.color.copy(R.color).multiplyScalar(R.intensity),J.distance=R.distance,J.decay=R.decay,R.castShadow){let ce=R.shadow,Z=t.get(R);Z.shadowIntensity=ce.intensity,Z.shadowBias=ce.bias,Z.shadowNormalBias=ce.normalBias,Z.shadowRadius=ce.radius,Z.shadowMapSize=ce.mapSize,Z.shadowCameraNear=ce.camera.near,Z.shadowCameraFar=ce.camera.far,i.pointShadow[p]=Z,i.pointShadowMap[p]=V,i.pointShadowMatrix[p]=R.shadow.matrix,M++}i.point[p]=J,p++}else if(R.isHemisphereLight){let J=e.get(R);J.skyColor.copy(R.color).multiplyScalar(U),J.groundColor.copy(R.groundColor).multiplyScalar(U),i.hemi[m]=J,m++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=rt.LTC_FLOAT_1,i.rectAreaLTC2=rt.LTC_FLOAT_2):(i.rectAreaLTC1=rt.LTC_HALF_1,i.rectAreaLTC2=rt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let C=i.hash;(C.directionalLength!==d||C.pointLength!==p||C.spotLength!==v||C.rectAreaLength!==g||C.hemiLength!==m||C.numDirectionalShadows!==S||C.numPointShadows!==M||C.numSpotShadows!==y||C.numSpotMaps!==E||C.numLightProbes!==w)&&(i.directional.length=d,i.spot.length=v,i.rectArea.length=g,i.point.length=p,i.hemi.length=m,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=S,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=y+E-b,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=b,i.numLightProbes=w,C.directionalLength=d,C.pointLength=p,C.spotLength=v,C.rectAreaLength=g,C.hemiLength=m,C.numDirectionalShadows=S,C.numPointShadows=M,C.numSpotShadows=y,C.numSpotMaps=E,C.numLightProbes=w,i.version=Jb++)}function l(c,h){let f=0,u=0,d=0,p=0,v=0,g=h.matrixWorldInverse;for(let m=0,S=c.length;m<S;m++){let M=c[m];if(M.isDirectionalLight){let y=i.directional[f];y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),f++}else if(M.isSpotLight){let y=i.spot[d];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),d++}else if(M.isRectAreaLight){let y=i.rectArea[p];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),y.halfWidth.set(M.width*.5,0,0),y.halfHeight.set(0,M.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),p++}else if(M.isPointLight){let y=i.point[u];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),u++}else if(M.isHemisphereLight){let y=i.hemi[v];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(g),v++}}}return{setup:o,setupView:l,state:i}}function pg(n){let e=new Qb(n),t=[],i=[];function s(h){c.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function a(h){i.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function eS(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new pg(n),e.set(s,[o])):r>=a.length?(o=new pg(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var tS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,nS=`uniform sampler2D shadow_pass;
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
}`;function iS(n,e,t){let i=new Ea,s=new Pe,r=new Pe,a=new gn,o=new Jc({depthPacking:E0}),l=new jc,c={},h=t.maxTextureSize,f={[Ls]:ii,[ii]:Ls,[Dn]:Dn},u=new Wt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pe},radius:{value:4}},vertexShader:tS,fragmentShader:nS}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new jt;p.setAttribute("position",new Vn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new tn(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wd;let m=this.type;this.render=function(b,w,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;let _=n.getRenderTarget(),x=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),L=n.state;L.setBlending(Zi),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let U=m!==vs&&this.type===vs,N=m===vs&&this.type!==vs;for(let V=0,J=b.length;V<J;V++){let ce=b[V],Z=ce.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",ce,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;s.copy(Z.mapSize);let oe=Z.getFrameExtents();if(s.multiply(oe),r.copy(Z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/oe.x),s.x=r.x*oe.x,Z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/oe.y),s.y=r.y*oe.y,Z.mapSize.y=r.y)),Z.map===null||U===!0||N===!0){let we=this.type!==vs?{minFilter:ci,magFilter:ci}:{};Z.map!==null&&Z.map.dispose(),Z.map=new Hn(s.x,s.y,we),Z.map.texture.name=ce.name+".shadowMap",Z.camera.updateProjectionMatrix()}n.setRenderTarget(Z.map),n.clear();let xe=Z.getViewportCount();for(let we=0;we<xe;we++){let Be=Z.getViewport(we);a.set(r.x*Be.x,r.y*Be.y,r.x*Be.z,r.y*Be.w),L.viewport(a),Z.updateMatrices(ce,we),i=Z.getFrustum(),y(w,C,Z.camera,ce,this.type)}Z.isPointLightShadow!==!0&&this.type===vs&&S(Z,C),Z.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(_,x,R)};function S(b,w){let C=e.update(v);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Hn(s.x,s.y)),u.uniforms.shadow_pass.value=b.map.texture,u.uniforms.resolution.value=b.mapSize,u.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(w,null,C,u,v,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(w,null,C,d,v,null)}function M(b,w,C,_){let x=null,R=C.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(R!==void 0)x=R;else if(x=C.isPointLight===!0?l:o,n.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let L=x.uuid,U=w.uuid,N=c[L];N===void 0&&(N={},c[L]=N);let V=N[U];V===void 0&&(V=x.clone(),N[U]=V,w.addEventListener("dispose",E)),x=V}if(x.visible=w.visible,x.wireframe=w.wireframe,_===vs?x.side=w.shadowSide!==null?w.shadowSide:w.side:x.side=w.shadowSide!==null?w.shadowSide:f[w.side],x.alphaMap=w.alphaMap,x.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,x.map=w.map,x.clipShadows=w.clipShadows,x.clippingPlanes=w.clippingPlanes,x.clipIntersection=w.clipIntersection,x.displacementMap=w.displacementMap,x.displacementScale=w.displacementScale,x.displacementBias=w.displacementBias,x.wireframeLinewidth=w.wireframeLinewidth,x.linewidth=w.linewidth,C.isPointLight===!0&&x.isMeshDistanceMaterial===!0){let L=n.properties.get(x);L.light=C}return x}function y(b,w,C,_,x){if(b.visible===!1)return;if(b.layers.test(w.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&x===vs)&&(!b.frustumCulled||i.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,b.matrixWorld);let U=e.update(b),N=b.material;if(Array.isArray(N)){let V=U.groups;for(let J=0,ce=V.length;J<ce;J++){let Z=V[J],oe=N[Z.materialIndex];if(oe&&oe.visible){let xe=M(b,oe,_,x);b.onBeforeShadow(n,b,w,C,U,xe,Z),n.renderBufferDirect(C,null,U,xe,b,Z),b.onAfterShadow(n,b,w,C,U,xe,Z)}}}else if(N.visible){let V=M(b,N,_,x);b.onBeforeShadow(n,b,w,C,U,V,null),n.renderBufferDirect(C,null,U,V,b,null),b.onAfterShadow(n,b,w,C,U,V,null)}}let L=b.children;for(let U=0,N=L.length;U<N;U++)y(L[U],w,C,_,x)}function E(b){b.target.removeEventListener("dispose",E);for(let C in c){let _=c[C],x=b.target.uuid;x in _&&(_[x].dispose(),delete _[x])}}}var sS={[uh]:dh,[ph]:vh,[mh]:xh,[Tr]:gh,[dh]:uh,[vh]:ph,[xh]:mh,[gh]:Tr};function rS(n,e){function t(){let X=!1,Xe=new gn,ge=null,Ae=new gn(0,0,0,0);return{setMask:function(Ge){ge!==Ge&&!X&&(n.colorMask(Ge,Ge,Ge,Ge),ge=Ge)},setLocked:function(Ge){X=Ge},setClear:function(Ge,Qe,O,ve,be){be===!0&&(Ge*=ve,Qe*=ve,O*=ve),Xe.set(Ge,Qe,O,ve),Ae.equals(Xe)===!1&&(n.clearColor(Ge,Qe,O,ve),Ae.copy(Xe))},reset:function(){X=!1,ge=null,Ae.set(-1,0,0,0)}}}function i(){let X=!1,Xe=!1,ge=null,Ae=null,Ge=null;return{setReversed:function(Qe){if(Xe!==Qe){let O=e.get("EXT_clip_control");Qe?O.clipControlEXT(O.LOWER_LEFT_EXT,O.ZERO_TO_ONE_EXT):O.clipControlEXT(O.LOWER_LEFT_EXT,O.NEGATIVE_ONE_TO_ONE_EXT),Xe=Qe;let ve=Ge;Ge=null,this.setClear(ve)}},getReversed:function(){return Xe},setTest:function(Qe){Qe?ye(n.DEPTH_TEST):ue(n.DEPTH_TEST)},setMask:function(Qe){ge!==Qe&&!X&&(n.depthMask(Qe),ge=Qe)},setFunc:function(Qe){if(Xe&&(Qe=sS[Qe]),Ae!==Qe){switch(Qe){case uh:n.depthFunc(n.NEVER);break;case dh:n.depthFunc(n.ALWAYS);break;case ph:n.depthFunc(n.LESS);break;case Tr:n.depthFunc(n.LEQUAL);break;case mh:n.depthFunc(n.EQUAL);break;case gh:n.depthFunc(n.GEQUAL);break;case vh:n.depthFunc(n.GREATER);break;case xh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ae=Qe}},setLocked:function(Qe){X=Qe},setClear:function(Qe){Ge!==Qe&&(Xe&&(Qe=1-Qe),n.clearDepth(Qe),Ge=Qe)},reset:function(){X=!1,ge=null,Ae=null,Ge=null,Xe=!1}}}function s(){let X=!1,Xe=null,ge=null,Ae=null,Ge=null,Qe=null,O=null,ve=null,be=null;return{setTest:function(Q){X||(Q?ye(n.STENCIL_TEST):ue(n.STENCIL_TEST))},setMask:function(Q){Xe!==Q&&!X&&(n.stencilMask(Q),Xe=Q)},setFunc:function(Q,D,G){(ge!==Q||Ae!==D||Ge!==G)&&(n.stencilFunc(Q,D,G),ge=Q,Ae=D,Ge=G)},setOp:function(Q,D,G){(Qe!==Q||O!==D||ve!==G)&&(n.stencilOp(Q,D,G),Qe=Q,O=D,ve=G)},setLocked:function(Q){X=Q},setClear:function(Q){be!==Q&&(n.clearStencil(Q),be=Q)},reset:function(){X=!1,Xe=null,ge=null,Ae=null,Ge=null,Qe=null,O=null,ve=null,be=null}}}let r=new t,a=new i,o=new s,l=new WeakMap,c=new WeakMap,h={},f={},u=new WeakMap,d=[],p=null,v=!1,g=null,m=null,S=null,M=null,y=null,E=null,b=null,w=new dt(0,0,0),C=0,_=!1,x=null,R=null,L=null,U=null,N=null,V=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,ce=0,Z=n.getParameter(n.VERSION);Z.indexOf("WebGL")!==-1?(ce=parseFloat(/^WebGL (\d)/.exec(Z)[1]),J=ce>=1):Z.indexOf("OpenGL ES")!==-1&&(ce=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),J=ce>=2);let oe=null,xe={},we=n.getParameter(n.SCISSOR_BOX),Be=n.getParameter(n.VIEWPORT),Re=new gn().fromArray(we),j=new gn().fromArray(Be);function k(X,Xe,ge,Ae){let Ge=new Uint8Array(4),Qe=n.createTexture();n.bindTexture(X,Qe),n.texParameteri(X,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(X,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let O=0;O<ge;O++)X===n.TEXTURE_3D||X===n.TEXTURE_2D_ARRAY?n.texImage3D(Xe,0,n.RGBA,1,1,Ae,0,n.RGBA,n.UNSIGNED_BYTE,Ge):n.texImage2D(Xe+O,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ge);return Qe}let re={};re[n.TEXTURE_2D]=k(n.TEXTURE_2D,n.TEXTURE_2D,1),re[n.TEXTURE_CUBE_MAP]=k(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),re[n.TEXTURE_2D_ARRAY]=k(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),re[n.TEXTURE_3D]=k(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ye(n.DEPTH_TEST),a.setFunc(Tr),te(!1),ae(Sd),ye(n.CULL_FACE),A(Zi);function ye(X){h[X]!==!0&&(n.enable(X),h[X]=!0)}function ue(X){h[X]!==!1&&(n.disable(X),h[X]=!1)}function Fe(X,Xe){return f[X]!==Xe?(n.bindFramebuffer(X,Xe),f[X]=Xe,X===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=Xe),X===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=Xe),!0):!1}function nt(X,Xe){let ge=d,Ae=!1;if(X){ge=u.get(Xe),ge===void 0&&(ge=[],u.set(Xe,ge));let Ge=X.textures;if(ge.length!==Ge.length||ge[0]!==n.COLOR_ATTACHMENT0){for(let Qe=0,O=Ge.length;Qe<O;Qe++)ge[Qe]=n.COLOR_ATTACHMENT0+Qe;ge.length=Ge.length,Ae=!0}}else ge[0]!==n.BACK&&(ge[0]=n.BACK,Ae=!0);Ae&&n.drawBuffers(ge)}function vt(X){return p!==X?(n.useProgram(X),p=X,!0):!1}let Me={[$i]:n.FUNC_ADD,[l0]:n.FUNC_SUBTRACT,[c0]:n.FUNC_REVERSE_SUBTRACT};Me[h0]=n.MIN,Me[f0]=n.MAX;let Te={[fh]:n.ZERO,[La]:n.ONE,[u0]:n.SRC_COLOR,[Dc]:n.SRC_ALPHA,[x0]:n.SRC_ALPHA_SATURATE,[g0]:n.DST_COLOR,[p0]:n.DST_ALPHA,[d0]:n.ONE_MINUS_SRC_COLOR,[Uc]:n.ONE_MINUS_SRC_ALPHA,[v0]:n.ONE_MINUS_DST_COLOR,[m0]:n.ONE_MINUS_DST_ALPHA,[y0]:n.CONSTANT_COLOR,[_0]:n.ONE_MINUS_CONSTANT_COLOR,[M0]:n.CONSTANT_ALPHA,[b0]:n.ONE_MINUS_CONSTANT_ALPHA};function A(X,Xe,ge,Ae,Ge,Qe,O,ve,be,Q){if(X===Zi){v===!0&&(ue(n.BLEND),v=!1);return}if(v===!1&&(ye(n.BLEND),v=!0),X!==hh){if(X!==g||Q!==_){if((m!==$i||y!==$i)&&(n.blendEquation(n.FUNC_ADD),m=$i,y=$i),Q)switch(X){case Yi:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case hi:n.blendFunc(n.ONE,n.ONE);break;case Td:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ad:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case Yi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case hi:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Td:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ad:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}S=null,M=null,E=null,b=null,w.set(0,0,0),C=0,g=X,_=Q}return}Ge=Ge||Xe,Qe=Qe||ge,O=O||Ae,(Xe!==m||Ge!==y)&&(n.blendEquationSeparate(Me[Xe],Me[Ge]),m=Xe,y=Ge),(ge!==S||Ae!==M||Qe!==E||O!==b)&&(n.blendFuncSeparate(Te[ge],Te[Ae],Te[Qe],Te[O]),S=ge,M=Ae,E=Qe,b=O),(ve.equals(w)===!1||be!==C)&&(n.blendColor(ve.r,ve.g,ve.b,be),w.copy(ve),C=be),g=X,_=!1}function H(X,Xe){X.side===Dn?ue(n.CULL_FACE):ye(n.CULL_FACE);let ge=X.side===ii;Xe&&(ge=!ge),te(ge),X.blending===Yi&&X.transparent===!1?A(Zi):A(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),a.setFunc(X.depthFunc),a.setTest(X.depthTest),a.setMask(X.depthWrite),r.setMask(X.colorWrite);let Ae=X.stencilWrite;o.setTest(Ae),Ae&&(o.setMask(X.stencilWriteMask),o.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),o.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),He(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?ye(n.SAMPLE_ALPHA_TO_COVERAGE):ue(n.SAMPLE_ALPHA_TO_COVERAGE)}function te(X){x!==X&&(X?n.frontFace(n.CW):n.frontFace(n.CCW),x=X)}function ae(X){X!==a0?(ye(n.CULL_FACE),X!==R&&(X===Sd?n.cullFace(n.BACK):X===o0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ue(n.CULL_FACE),R=X}function ie(X){X!==L&&(J&&n.lineWidth(X),L=X)}function He(X,Xe,ge){X?(ye(n.POLYGON_OFFSET_FILL),(U!==Xe||N!==ge)&&(n.polygonOffset(Xe,ge),U=Xe,N=ge)):ue(n.POLYGON_OFFSET_FILL)}function _e(X){X?ye(n.SCISSOR_TEST):ue(n.SCISSOR_TEST)}function I(X){X===void 0&&(X=n.TEXTURE0+V-1),oe!==X&&(n.activeTexture(X),oe=X)}function T(X,Xe,ge){ge===void 0&&(oe===null?ge=n.TEXTURE0+V-1:ge=oe);let Ae=xe[ge];Ae===void 0&&(Ae={type:void 0,texture:void 0},xe[ge]=Ae),(Ae.type!==X||Ae.texture!==Xe)&&(oe!==ge&&(n.activeTexture(ge),oe=ge),n.bindTexture(X,Xe||re[X]),Ae.type=X,Ae.texture=Xe)}function K(){let X=xe[oe];X!==void 0&&X.type!==void 0&&(n.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function he(){try{n.compressedTexImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function me(){try{n.compressedTexImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function fe(){try{n.texSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ve(){try{n.texSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ue(){try{n.compressedTexSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ht(){try{n.compressedTexSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ot(){try{n.texStorage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ee(){try{n.texStorage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Oe(){try{n.texImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function $e(){try{n.texImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function at(X){Re.equals(X)===!1&&(n.scissor(X.x,X.y,X.z,X.w),Re.copy(X))}function st(X){j.equals(X)===!1&&(n.viewport(X.x,X.y,X.z,X.w),j.copy(X))}function St(X,Xe){let ge=c.get(Xe);ge===void 0&&(ge=new WeakMap,c.set(Xe,ge));let Ae=ge.get(X);Ae===void 0&&(Ae=n.getUniformBlockIndex(Xe,X.name),ge.set(X,Ae))}function Mt(X,Xe){let Ae=c.get(Xe).get(X);l.get(Xe)!==Ae&&(n.uniformBlockBinding(Xe,Ae,X.__bindingPointIndex),l.set(Xe,Ae))}function Et(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},oe=null,xe={},f={},u=new WeakMap,d=[],p=null,v=!1,g=null,m=null,S=null,M=null,y=null,E=null,b=null,w=new dt(0,0,0),C=0,_=!1,x=null,R=null,L=null,U=null,N=null,Re.set(0,0,n.canvas.width,n.canvas.height),j.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ye,disable:ue,bindFramebuffer:Fe,drawBuffers:nt,useProgram:vt,setBlending:A,setMaterial:H,setFlipSided:te,setCullFace:ae,setLineWidth:ie,setPolygonOffset:He,setScissorTest:_e,activeTexture:I,bindTexture:T,unbindTexture:K,compressedTexImage2D:he,compressedTexImage3D:me,texImage2D:Oe,texImage3D:$e,updateUBOMapping:St,uniformBlockBinding:Mt,texStorage2D:ot,texStorage3D:Ee,texSubImage2D:fe,texSubImage3D:Ve,compressedTexSubImage2D:Ue,compressedTexSubImage3D:ht,scissor:at,viewport:st,reset:Et}}function aS(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Pe,h=new WeakMap,f,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(I,T){return d?new OffscreenCanvas(I,T):Co("canvas")}function v(I,T,K){let he=1,me=_e(I);if((me.width>K||me.height>K)&&(he=K/Math.max(me.width,me.height)),he<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let fe=Math.floor(he*me.width),Ve=Math.floor(he*me.height);f===void 0&&(f=p(fe,Ve));let Ue=T?p(fe,Ve):f;return Ue.width=fe,Ue.height=Ve,Ue.getContext("2d").drawImage(I,0,0,fe,Ve),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+me.width+"x"+me.height+") to ("+fe+"x"+Ve+")."),Ue}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+me.width+"x"+me.height+")."),I;return I}function g(I){return I.generateMipmaps}function m(I){n.generateMipmap(I)}function S(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(I,T,K,he,me=!1){if(I!==null){if(n[I]!==void 0)return n[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let fe=T;if(T===n.RED&&(K===n.FLOAT&&(fe=n.R32F),K===n.HALF_FLOAT&&(fe=n.R16F),K===n.UNSIGNED_BYTE&&(fe=n.R8)),T===n.RED_INTEGER&&(K===n.UNSIGNED_BYTE&&(fe=n.R8UI),K===n.UNSIGNED_SHORT&&(fe=n.R16UI),K===n.UNSIGNED_INT&&(fe=n.R32UI),K===n.BYTE&&(fe=n.R8I),K===n.SHORT&&(fe=n.R16I),K===n.INT&&(fe=n.R32I)),T===n.RG&&(K===n.FLOAT&&(fe=n.RG32F),K===n.HALF_FLOAT&&(fe=n.RG16F),K===n.UNSIGNED_BYTE&&(fe=n.RG8)),T===n.RG_INTEGER&&(K===n.UNSIGNED_BYTE&&(fe=n.RG8UI),K===n.UNSIGNED_SHORT&&(fe=n.RG16UI),K===n.UNSIGNED_INT&&(fe=n.RG32UI),K===n.BYTE&&(fe=n.RG8I),K===n.SHORT&&(fe=n.RG16I),K===n.INT&&(fe=n.RG32I)),T===n.RGB_INTEGER&&(K===n.UNSIGNED_BYTE&&(fe=n.RGB8UI),K===n.UNSIGNED_SHORT&&(fe=n.RGB16UI),K===n.UNSIGNED_INT&&(fe=n.RGB32UI),K===n.BYTE&&(fe=n.RGB8I),K===n.SHORT&&(fe=n.RGB16I),K===n.INT&&(fe=n.RGB32I)),T===n.RGBA_INTEGER&&(K===n.UNSIGNED_BYTE&&(fe=n.RGBA8UI),K===n.UNSIGNED_SHORT&&(fe=n.RGBA16UI),K===n.UNSIGNED_INT&&(fe=n.RGBA32UI),K===n.BYTE&&(fe=n.RGBA8I),K===n.SHORT&&(fe=n.RGBA16I),K===n.INT&&(fe=n.RGBA32I)),T===n.RGB&&K===n.UNSIGNED_INT_5_9_9_9_REV&&(fe=n.RGB9_E5),T===n.RGBA){let Ve=me?Ao:Yt.getTransfer(he);K===n.FLOAT&&(fe=n.RGBA32F),K===n.HALF_FLOAT&&(fe=n.RGBA16F),K===n.UNSIGNED_BYTE&&(fe=Ve===Qt?n.SRGB8_ALPHA8:n.RGBA8),K===n.UNSIGNED_SHORT_4_4_4_4&&(fe=n.RGBA4),K===n.UNSIGNED_SHORT_5_5_5_1&&(fe=n.RGB5_A1)}return(fe===n.R16F||fe===n.R32F||fe===n.RG16F||fe===n.RG32F||fe===n.RGBA16F||fe===n.RGBA32F)&&e.get("EXT_color_buffer_float"),fe}function y(I,T){let K;return I?T===null||T===nr||T===Ua?K=n.DEPTH24_STENCIL8:T===Qi?K=n.DEPTH32F_STENCIL8:T===Da&&(K=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===nr||T===Ua?K=n.DEPTH_COMPONENT24:T===Qi?K=n.DEPTH_COMPONENT32F:T===Da&&(K=n.DEPTH_COMPONENT16),K}function E(I,T){return g(I)===!0||I.isFramebufferTexture&&I.minFilter!==ci&&I.minFilter!==ei?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function b(I){let T=I.target;T.removeEventListener("dispose",b),C(T),T.isVideoTexture&&h.delete(T)}function w(I){let T=I.target;T.removeEventListener("dispose",w),x(T)}function C(I){let T=i.get(I);if(T.__webglInit===void 0)return;let K=I.source,he=u.get(K);if(he){let me=he[T.__cacheKey];me.usedTimes--,me.usedTimes===0&&_(I),Object.keys(he).length===0&&u.delete(K)}i.remove(I)}function _(I){let T=i.get(I);n.deleteTexture(T.__webglTexture);let K=I.source,he=u.get(K);delete he[T.__cacheKey],a.memory.textures--}function x(I){let T=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let he=0;he<6;he++){if(Array.isArray(T.__webglFramebuffer[he]))for(let me=0;me<T.__webglFramebuffer[he].length;me++)n.deleteFramebuffer(T.__webglFramebuffer[he][me]);else n.deleteFramebuffer(T.__webglFramebuffer[he]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[he])}else{if(Array.isArray(T.__webglFramebuffer))for(let he=0;he<T.__webglFramebuffer.length;he++)n.deleteFramebuffer(T.__webglFramebuffer[he]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let he=0;he<T.__webglColorRenderbuffer.length;he++)T.__webglColorRenderbuffer[he]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[he]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let K=I.textures;for(let he=0,me=K.length;he<me;he++){let fe=i.get(K[he]);fe.__webglTexture&&(n.deleteTexture(fe.__webglTexture),a.memory.textures--),i.remove(K[he])}i.remove(I)}let R=0;function L(){R=0}function U(){let I=R;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),R+=1,I}function N(I){let T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function V(I,T){let K=i.get(I);if(I.isVideoTexture&&ie(I),I.isRenderTargetTexture===!1&&I.version>0&&K.__version!==I.version){let he=I.image;if(he===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(he.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(K,I,T);return}}t.bindTexture(n.TEXTURE_2D,K.__webglTexture,n.TEXTURE0+T)}function J(I,T){let K=i.get(I);if(I.version>0&&K.__version!==I.version){j(K,I,T);return}t.bindTexture(n.TEXTURE_2D_ARRAY,K.__webglTexture,n.TEXTURE0+T)}function ce(I,T){let K=i.get(I);if(I.version>0&&K.__version!==I.version){j(K,I,T);return}t.bindTexture(n.TEXTURE_3D,K.__webglTexture,n.TEXTURE0+T)}function Z(I,T){let K=i.get(I);if(I.version>0&&K.__version!==I.version){k(K,I,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture,n.TEXTURE0+T)}let oe={[js]:n.REPEAT,[Js]:n.CLAMP_TO_EDGE,[Fc]:n.MIRRORED_REPEAT},xe={[ci]:n.NEAREST,[T0]:n.NEAREST_MIPMAP_NEAREST,[al]:n.NEAREST_MIPMAP_LINEAR,[ei]:n.LINEAR,[Ch]:n.LINEAR_MIPMAP_NEAREST,[ki]:n.LINEAR_MIPMAP_LINEAR},we={[R0]:n.NEVER,[F0]:n.ALWAYS,[P0]:n.LESS,[Nd]:n.LEQUAL,[I0]:n.EQUAL,[U0]:n.GEQUAL,[L0]:n.GREATER,[D0]:n.NOTEQUAL};function Be(I,T){if(T.type===Qi&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===ei||T.magFilter===Ch||T.magFilter===al||T.magFilter===ki||T.minFilter===ei||T.minFilter===Ch||T.minFilter===al||T.minFilter===ki)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,oe[T.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,oe[T.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,oe[T.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,xe[T.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,xe[T.minFilter]),T.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,we[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===ci||T.minFilter!==al&&T.minFilter!==ki||T.type===Qi&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let K=e.get("EXT_texture_filter_anisotropic");n.texParameterf(I,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Re(I,T){let K=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",b));let he=T.source,me=u.get(he);me===void 0&&(me={},u.set(he,me));let fe=N(T);if(fe!==I.__cacheKey){me[fe]===void 0&&(me[fe]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,K=!0),me[fe].usedTimes++;let Ve=me[I.__cacheKey];Ve!==void 0&&(me[I.__cacheKey].usedTimes--,Ve.usedTimes===0&&_(T)),I.__cacheKey=fe,I.__webglTexture=me[fe].texture}return K}function j(I,T,K){let he=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(he=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(he=n.TEXTURE_3D);let me=Re(I,T),fe=T.source;t.bindTexture(he,I.__webglTexture,n.TEXTURE0+K);let Ve=i.get(fe);if(fe.version!==Ve.__version||me===!0){t.activeTexture(n.TEXTURE0+K);let Ue=Yt.getPrimaries(Yt.workingColorSpace),ht=T.colorSpace===es?null:Yt.getPrimaries(T.colorSpace),ot=T.colorSpace===es||Ue===ht?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot);let Ee=v(T.image,!1,s.maxTextureSize);Ee=He(T,Ee);let Oe=r.convert(T.format,T.colorSpace),$e=r.convert(T.type),at=M(T.internalFormat,Oe,$e,T.colorSpace,T.isVideoTexture);Be(he,T);let st,St=T.mipmaps,Mt=T.isVideoTexture!==!0,Et=Ve.__version===void 0||me===!0,X=fe.dataReady,Xe=E(T,Ee);if(T.isDepthTexture)at=y(T.format===Fa,T.type),Et&&(Mt?t.texStorage2D(n.TEXTURE_2D,1,at,Ee.width,Ee.height):t.texImage2D(n.TEXTURE_2D,0,at,Ee.width,Ee.height,0,Oe,$e,null));else if(T.isDataTexture)if(St.length>0){Mt&&Et&&t.texStorage2D(n.TEXTURE_2D,Xe,at,St[0].width,St[0].height);for(let ge=0,Ae=St.length;ge<Ae;ge++)st=St[ge],Mt?X&&t.texSubImage2D(n.TEXTURE_2D,ge,0,0,st.width,st.height,Oe,$e,st.data):t.texImage2D(n.TEXTURE_2D,ge,at,st.width,st.height,0,Oe,$e,st.data);T.generateMipmaps=!1}else Mt?(Et&&t.texStorage2D(n.TEXTURE_2D,Xe,at,Ee.width,Ee.height),X&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ee.width,Ee.height,Oe,$e,Ee.data)):t.texImage2D(n.TEXTURE_2D,0,at,Ee.width,Ee.height,0,Oe,$e,Ee.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Mt&&Et&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Xe,at,St[0].width,St[0].height,Ee.depth);for(let ge=0,Ae=St.length;ge<Ae;ge++)if(st=St[ge],T.format!==ui)if(Oe!==null)if(Mt){if(X)if(T.layerUpdates.size>0){let Ge=Xd(st.width,st.height,T.format,T.type);for(let Qe of T.layerUpdates){let O=st.data.subarray(Qe*Ge/st.data.BYTES_PER_ELEMENT,(Qe+1)*Ge/st.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ge,0,0,Qe,st.width,st.height,1,Oe,O)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ge,0,0,0,st.width,st.height,Ee.depth,Oe,st.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ge,at,st.width,st.height,Ee.depth,0,st.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Mt?X&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ge,0,0,0,st.width,st.height,Ee.depth,Oe,$e,st.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ge,at,st.width,st.height,Ee.depth,0,Oe,$e,st.data)}else{Mt&&Et&&t.texStorage2D(n.TEXTURE_2D,Xe,at,St[0].width,St[0].height);for(let ge=0,Ae=St.length;ge<Ae;ge++)st=St[ge],T.format!==ui?Oe!==null?Mt?X&&t.compressedTexSubImage2D(n.TEXTURE_2D,ge,0,0,st.width,st.height,Oe,st.data):t.compressedTexImage2D(n.TEXTURE_2D,ge,at,st.width,st.height,0,st.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Mt?X&&t.texSubImage2D(n.TEXTURE_2D,ge,0,0,st.width,st.height,Oe,$e,st.data):t.texImage2D(n.TEXTURE_2D,ge,at,st.width,st.height,0,Oe,$e,st.data)}else if(T.isDataArrayTexture)if(Mt){if(Et&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Xe,at,Ee.width,Ee.height,Ee.depth),X)if(T.layerUpdates.size>0){let ge=Xd(Ee.width,Ee.height,T.format,T.type);for(let Ae of T.layerUpdates){let Ge=Ee.data.subarray(Ae*ge/Ee.data.BYTES_PER_ELEMENT,(Ae+1)*ge/Ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ae,Ee.width,Ee.height,1,Oe,$e,Ge)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Ee.width,Ee.height,Ee.depth,Oe,$e,Ee.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,at,Ee.width,Ee.height,Ee.depth,0,Oe,$e,Ee.data);else if(T.isData3DTexture)Mt?(Et&&t.texStorage3D(n.TEXTURE_3D,Xe,at,Ee.width,Ee.height,Ee.depth),X&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Ee.width,Ee.height,Ee.depth,Oe,$e,Ee.data)):t.texImage3D(n.TEXTURE_3D,0,at,Ee.width,Ee.height,Ee.depth,0,Oe,$e,Ee.data);else if(T.isFramebufferTexture){if(Et)if(Mt)t.texStorage2D(n.TEXTURE_2D,Xe,at,Ee.width,Ee.height);else{let ge=Ee.width,Ae=Ee.height;for(let Ge=0;Ge<Xe;Ge++)t.texImage2D(n.TEXTURE_2D,Ge,at,ge,Ae,0,Oe,$e,null),ge>>=1,Ae>>=1}}else if(St.length>0){if(Mt&&Et){let ge=_e(St[0]);t.texStorage2D(n.TEXTURE_2D,Xe,at,ge.width,ge.height)}for(let ge=0,Ae=St.length;ge<Ae;ge++)st=St[ge],Mt?X&&t.texSubImage2D(n.TEXTURE_2D,ge,0,0,Oe,$e,st):t.texImage2D(n.TEXTURE_2D,ge,at,Oe,$e,st);T.generateMipmaps=!1}else if(Mt){if(Et){let ge=_e(Ee);t.texStorage2D(n.TEXTURE_2D,Xe,at,ge.width,ge.height)}X&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Oe,$e,Ee)}else t.texImage2D(n.TEXTURE_2D,0,at,Oe,$e,Ee);g(T)&&m(he),Ve.__version=fe.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function k(I,T,K){if(T.image.length!==6)return;let he=Re(I,T),me=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+K);let fe=i.get(me);if(me.version!==fe.__version||he===!0){t.activeTexture(n.TEXTURE0+K);let Ve=Yt.getPrimaries(Yt.workingColorSpace),Ue=T.colorSpace===es?null:Yt.getPrimaries(T.colorSpace),ht=T.colorSpace===es||Ve===Ue?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht);let ot=T.isCompressedTexture||T.image[0].isCompressedTexture,Ee=T.image[0]&&T.image[0].isDataTexture,Oe=[];for(let Ae=0;Ae<6;Ae++)!ot&&!Ee?Oe[Ae]=v(T.image[Ae],!0,s.maxCubemapSize):Oe[Ae]=Ee?T.image[Ae].image:T.image[Ae],Oe[Ae]=He(T,Oe[Ae]);let $e=Oe[0],at=r.convert(T.format,T.colorSpace),st=r.convert(T.type),St=M(T.internalFormat,at,st,T.colorSpace),Mt=T.isVideoTexture!==!0,Et=fe.__version===void 0||he===!0,X=me.dataReady,Xe=E(T,$e);Be(n.TEXTURE_CUBE_MAP,T);let ge;if(ot){Mt&&Et&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Xe,St,$e.width,$e.height);for(let Ae=0;Ae<6;Ae++){ge=Oe[Ae].mipmaps;for(let Ge=0;Ge<ge.length;Ge++){let Qe=ge[Ge];T.format!==ui?at!==null?Mt?X&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Ge,0,0,Qe.width,Qe.height,at,Qe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Ge,St,Qe.width,Qe.height,0,Qe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Mt?X&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Ge,0,0,Qe.width,Qe.height,at,st,Qe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Ge,St,Qe.width,Qe.height,0,at,st,Qe.data)}}}else{if(ge=T.mipmaps,Mt&&Et){ge.length>0&&Xe++;let Ae=_e(Oe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Xe,St,Ae.width,Ae.height)}for(let Ae=0;Ae<6;Ae++)if(Ee){Mt?X&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,Oe[Ae].width,Oe[Ae].height,at,st,Oe[Ae].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,St,Oe[Ae].width,Oe[Ae].height,0,at,st,Oe[Ae].data);for(let Ge=0;Ge<ge.length;Ge++){let O=ge[Ge].image[Ae].image;Mt?X&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Ge+1,0,0,O.width,O.height,at,st,O.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Ge+1,St,O.width,O.height,0,at,st,O.data)}}else{Mt?X&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,at,st,Oe[Ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,St,at,st,Oe[Ae]);for(let Ge=0;Ge<ge.length;Ge++){let Qe=ge[Ge];Mt?X&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Ge+1,0,0,at,st,Qe.image[Ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Ge+1,St,at,st,Qe.image[Ae])}}}g(T)&&m(n.TEXTURE_CUBE_MAP),fe.__version=me.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function re(I,T,K,he,me,fe){let Ve=r.convert(K.format,K.colorSpace),Ue=r.convert(K.type),ht=M(K.internalFormat,Ve,Ue,K.colorSpace),ot=i.get(T),Ee=i.get(K);if(Ee.__renderTarget=T,!ot.__hasExternalTextures){let Oe=Math.max(1,T.width>>fe),$e=Math.max(1,T.height>>fe);me===n.TEXTURE_3D||me===n.TEXTURE_2D_ARRAY?t.texImage3D(me,fe,ht,Oe,$e,T.depth,0,Ve,Ue,null):t.texImage2D(me,fe,ht,Oe,$e,0,Ve,Ue,null)}t.bindFramebuffer(n.FRAMEBUFFER,I),ae(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,he,me,Ee.__webglTexture,0,te(T)):(me===n.TEXTURE_2D||me>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&me<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,he,me,Ee.__webglTexture,fe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ye(I,T,K){if(n.bindRenderbuffer(n.RENDERBUFFER,I),T.depthBuffer){let he=T.depthTexture,me=he&&he.isDepthTexture?he.type:null,fe=y(T.stencilBuffer,me),Ve=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ue=te(T);ae(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ue,fe,T.width,T.height):K?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ue,fe,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,fe,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ve,n.RENDERBUFFER,I)}else{let he=T.textures;for(let me=0;me<he.length;me++){let fe=he[me],Ve=r.convert(fe.format,fe.colorSpace),Ue=r.convert(fe.type),ht=M(fe.internalFormat,Ve,Ue,fe.colorSpace),ot=te(T);K&&ae(T)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ot,ht,T.width,T.height):ae(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ot,ht,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,ht,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ue(I,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let he=i.get(T.depthTexture);he.__renderTarget=T,(!he.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),V(T.depthTexture,0);let me=he.__webglTexture,fe=te(T);if(T.depthTexture.format===Ma)ae(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,me,0,fe):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,me,0);else if(T.depthTexture.format===Fa)ae(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,me,0,fe):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,me,0);else throw new Error("Unknown depthTexture format")}function Fe(I){let T=i.get(I),K=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){let he=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),he){let me=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,he.removeEventListener("dispose",me)};he.addEventListener("dispose",me),T.__depthDisposeCallback=me}T.__boundDepthTexture=he}if(I.depthTexture&&!T.__autoAllocateDepthBuffer){if(K)throw new Error("target.depthTexture not supported in Cube render targets");let he=I.texture.mipmaps;he&&he.length>0?ue(T.__webglFramebuffer[0],I):ue(T.__webglFramebuffer,I)}else if(K){T.__webglDepthbuffer=[];for(let he=0;he<6;he++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[he]),T.__webglDepthbuffer[he]===void 0)T.__webglDepthbuffer[he]=n.createRenderbuffer(),ye(T.__webglDepthbuffer[he],I,!1);else{let me=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=T.__webglDepthbuffer[he];n.bindRenderbuffer(n.RENDERBUFFER,fe),n.framebufferRenderbuffer(n.FRAMEBUFFER,me,n.RENDERBUFFER,fe)}}else{let he=I.texture.mipmaps;if(he&&he.length>0?t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),ye(T.__webglDepthbuffer,I,!1);else{let me=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,fe),n.framebufferRenderbuffer(n.FRAMEBUFFER,me,n.RENDERBUFFER,fe)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function nt(I,T,K){let he=i.get(I);T!==void 0&&re(he.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),K!==void 0&&Fe(I)}function vt(I){let T=I.texture,K=i.get(I),he=i.get(T);I.addEventListener("dispose",w);let me=I.textures,fe=I.isWebGLCubeRenderTarget===!0,Ve=me.length>1;if(Ve||(he.__webglTexture===void 0&&(he.__webglTexture=n.createTexture()),he.__version=T.version,a.memory.textures++),fe){K.__webglFramebuffer=[];for(let Ue=0;Ue<6;Ue++)if(T.mipmaps&&T.mipmaps.length>0){K.__webglFramebuffer[Ue]=[];for(let ht=0;ht<T.mipmaps.length;ht++)K.__webglFramebuffer[Ue][ht]=n.createFramebuffer()}else K.__webglFramebuffer[Ue]=n.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){K.__webglFramebuffer=[];for(let Ue=0;Ue<T.mipmaps.length;Ue++)K.__webglFramebuffer[Ue]=n.createFramebuffer()}else K.__webglFramebuffer=n.createFramebuffer();if(Ve)for(let Ue=0,ht=me.length;Ue<ht;Ue++){let ot=i.get(me[Ue]);ot.__webglTexture===void 0&&(ot.__webglTexture=n.createTexture(),a.memory.textures++)}if(I.samples>0&&ae(I)===!1){K.__webglMultisampledFramebuffer=n.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let Ue=0;Ue<me.length;Ue++){let ht=me[Ue];K.__webglColorRenderbuffer[Ue]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,K.__webglColorRenderbuffer[Ue]);let ot=r.convert(ht.format,ht.colorSpace),Ee=r.convert(ht.type),Oe=M(ht.internalFormat,ot,Ee,ht.colorSpace,I.isXRRenderTarget===!0),$e=te(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,$e,Oe,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ue,n.RENDERBUFFER,K.__webglColorRenderbuffer[Ue])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(K.__webglDepthRenderbuffer=n.createRenderbuffer(),ye(K.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(fe){t.bindTexture(n.TEXTURE_CUBE_MAP,he.__webglTexture),Be(n.TEXTURE_CUBE_MAP,T);for(let Ue=0;Ue<6;Ue++)if(T.mipmaps&&T.mipmaps.length>0)for(let ht=0;ht<T.mipmaps.length;ht++)re(K.__webglFramebuffer[Ue][ht],I,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,ht);else re(K.__webglFramebuffer[Ue],I,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0);g(T)&&m(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ve){for(let Ue=0,ht=me.length;Ue<ht;Ue++){let ot=me[Ue],Ee=i.get(ot);t.bindTexture(n.TEXTURE_2D,Ee.__webglTexture),Be(n.TEXTURE_2D,ot),re(K.__webglFramebuffer,I,ot,n.COLOR_ATTACHMENT0+Ue,n.TEXTURE_2D,0),g(ot)&&m(n.TEXTURE_2D)}t.unbindTexture()}else{let Ue=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Ue=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Ue,he.__webglTexture),Be(Ue,T),T.mipmaps&&T.mipmaps.length>0)for(let ht=0;ht<T.mipmaps.length;ht++)re(K.__webglFramebuffer[ht],I,T,n.COLOR_ATTACHMENT0,Ue,ht);else re(K.__webglFramebuffer,I,T,n.COLOR_ATTACHMENT0,Ue,0);g(T)&&m(Ue),t.unbindTexture()}I.depthBuffer&&Fe(I)}function Me(I){let T=I.textures;for(let K=0,he=T.length;K<he;K++){let me=T[K];if(g(me)){let fe=S(I),Ve=i.get(me).__webglTexture;t.bindTexture(fe,Ve),m(fe),t.unbindTexture()}}}let Te=[],A=[];function H(I){if(I.samples>0){if(ae(I)===!1){let T=I.textures,K=I.width,he=I.height,me=n.COLOR_BUFFER_BIT,fe=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ve=i.get(I),Ue=T.length>1;if(Ue)for(let ot=0;ot<T.length;ot++)t.bindFramebuffer(n.FRAMEBUFFER,Ve.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ot,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ve.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ot,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ve.__webglMultisampledFramebuffer);let ht=I.texture.mipmaps;ht&&ht.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ve.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ve.__webglFramebuffer);for(let ot=0;ot<T.length;ot++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(me|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(me|=n.STENCIL_BUFFER_BIT)),Ue){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ve.__webglColorRenderbuffer[ot]);let Ee=i.get(T[ot]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ee,0)}n.blitFramebuffer(0,0,K,he,0,0,K,he,me,n.NEAREST),l===!0&&(Te.length=0,A.length=0,Te.push(n.COLOR_ATTACHMENT0+ot),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Te.push(fe),A.push(fe),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,A)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Te))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Ue)for(let ot=0;ot<T.length;ot++){t.bindFramebuffer(n.FRAMEBUFFER,Ve.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ot,n.RENDERBUFFER,Ve.__webglColorRenderbuffer[ot]);let Ee=i.get(T[ot]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ve.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ot,n.TEXTURE_2D,Ee,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ve.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let T=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function te(I){return Math.min(s.maxSamples,I.samples)}function ae(I){let T=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ie(I){let T=a.render.frame;h.get(I)!==T&&(h.set(I,T),I.update())}function He(I,T){let K=I.colorSpace,he=I.format,me=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||K!==Ar&&K!==es&&(Yt.getTransfer(K)===Qt?(he!==ui||me!==ji)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",K)),T}function _e(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=L,this.setTexture2D=V,this.setTexture2DArray=J,this.setTexture3D=ce,this.setTextureCube=Z,this.rebindTextures=nt,this.setupRenderTarget=vt,this.updateRenderTargetMipmap=Me,this.updateMultisampleRenderTarget=H,this.setupDepthRenderbuffer=Fe,this.setupFrameBufferTexture=re,this.useMultisampledRTT=ae}function oS(n,e){function t(i,s=es){let r,a=Yt.getTransfer(s);if(i===ji)return n.UNSIGNED_BYTE;if(i===Ph)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ih)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Id)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Rd)return n.BYTE;if(i===Pd)return n.SHORT;if(i===Da)return n.UNSIGNED_SHORT;if(i===Rh)return n.INT;if(i===nr)return n.UNSIGNED_INT;if(i===Qi)return n.FLOAT;if(i===fi)return n.HALF_FLOAT;if(i===Ld)return n.ALPHA;if(i===Dd)return n.RGB;if(i===ui)return n.RGBA;if(i===Ma)return n.DEPTH_COMPONENT;if(i===Fa)return n.DEPTH_STENCIL;if(i===Lh)return n.RED;if(i===Dh)return n.RED_INTEGER;if(i===Ud)return n.RG;if(i===Uh)return n.RG_INTEGER;if(i===Fh)return n.RGBA_INTEGER;if(i===ol||i===ll||i===cl||i===hl)if(a===Qt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ol)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ll)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===cl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===hl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ol)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ll)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===cl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===hl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===kh||i===Nh||i===Bh||i===Oh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===kh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Nh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Bh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Oh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===zh||i===Vh||i===Hh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===zh||i===Vh)return a===Qt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Hh)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Gh||i===Wh||i===Xh||i===qh||i===Yh||i===$h||i===Kh||i===Zh||i===Jh||i===jh||i===Qh||i===ef||i===tf||i===nf)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Gh)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Wh)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Xh)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===qh)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Yh)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===$h)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Kh)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Zh)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Jh)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===jh)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Qh)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ef)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===tf)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===nf)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===fl||i===sf||i===rf)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===fl)return a===Qt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===sf)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===rf)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Fd||i===af||i===of||i===lf)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===fl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===af)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===of)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===lf)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ua?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var lS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cS=`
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

}`,sp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new ti,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Wt({vertexShader:lS,fragmentShader:cS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new tn(new un(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},rp=class extends Ds{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,p=null,v=new sp,g=t.getContextAttributes(),m=null,S=null,M=[],y=[],E=new Pe,b=null,w=new Kn;w.viewport=new gn;let C=new Kn;C.viewport=new gn;let _=[w,C],x=new lh,R=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let k=M[j];return k===void 0&&(k=new Ta,M[j]=k),k.getTargetRaySpace()},this.getControllerGrip=function(j){let k=M[j];return k===void 0&&(k=new Ta,M[j]=k),k.getGripSpace()},this.getHand=function(j){let k=M[j];return k===void 0&&(k=new Ta,M[j]=k),k.getHandSpace()};function U(j){let k=y.indexOf(j.inputSource);if(k===-1)return;let re=M[k];re!==void 0&&(re.update(j.inputSource,j.frame,c||a),re.dispatchEvent({type:j.type,data:j.inputSource}))}function N(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",V);for(let j=0;j<M.length;j++){let k=y[j];k!==null&&(y[j]=null,M[j].disconnect(k))}R=null,L=null,v.reset(),e.setRenderTarget(m),d=null,u=null,f=null,s=null,S=null,Re.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(m=e.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",N),s.addEventListener("inputsourceschange",V),g.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(E),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let re=null,ye=null,ue=null;g.depth&&(ue=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=g.stencil?Fa:Ma,ye=g.stencil?Ua:nr);let Fe={colorFormat:t.RGBA8,depthFormat:ue,scaleFactor:r};f=new XRWebGLBinding(s,t),u=f.createProjectionLayer(Fe),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),S=new Hn(u.textureWidth,u.textureHeight,{format:ui,type:ji,depthTexture:new No(u.textureWidth,u.textureHeight,ye,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let re={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,re),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new Hn(d.framebufferWidth,d.framebufferHeight,{format:ui,type:ji,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Re.setContext(s),Re.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function V(j){for(let k=0;k<j.removed.length;k++){let re=j.removed[k],ye=y.indexOf(re);ye>=0&&(y[ye]=null,M[ye].disconnect(re))}for(let k=0;k<j.added.length;k++){let re=j.added[k],ye=y.indexOf(re);if(ye===-1){for(let Fe=0;Fe<M.length;Fe++)if(Fe>=y.length){y.push(re),ye=Fe;break}else if(y[Fe]===null){y[Fe]=re,ye=Fe;break}if(ye===-1)break}let ue=M[ye];ue&&ue.connect(re)}}let J=new B,ce=new B;function Z(j,k,re){J.setFromMatrixPosition(k.matrixWorld),ce.setFromMatrixPosition(re.matrixWorld);let ye=J.distanceTo(ce),ue=k.projectionMatrix.elements,Fe=re.projectionMatrix.elements,nt=ue[14]/(ue[10]-1),vt=ue[14]/(ue[10]+1),Me=(ue[9]+1)/ue[5],Te=(ue[9]-1)/ue[5],A=(ue[8]-1)/ue[0],H=(Fe[8]+1)/Fe[0],te=nt*A,ae=nt*H,ie=ye/(-A+H),He=ie*-A;if(k.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(He),j.translateZ(ie),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),ue[10]===-1)j.projectionMatrix.copy(k.projectionMatrix),j.projectionMatrixInverse.copy(k.projectionMatrixInverse);else{let _e=nt+ie,I=vt+ie,T=te-He,K=ae+(ye-He),he=Me*vt/I*_e,me=Te*vt/I*_e;j.projectionMatrix.makePerspective(T,K,he,me,_e,I),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function oe(j,k){k===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(k.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let k=j.near,re=j.far;v.texture!==null&&(v.depthNear>0&&(k=v.depthNear),v.depthFar>0&&(re=v.depthFar)),x.near=C.near=w.near=k,x.far=C.far=w.far=re,(R!==x.near||L!==x.far)&&(s.updateRenderState({depthNear:x.near,depthFar:x.far}),R=x.near,L=x.far),w.layers.mask=j.layers.mask|2,C.layers.mask=j.layers.mask|4,x.layers.mask=w.layers.mask|C.layers.mask;let ye=j.parent,ue=x.cameras;oe(x,ye);for(let Fe=0;Fe<ue.length;Fe++)oe(ue[Fe],ye);ue.length===2?Z(x,w,C):x.projectionMatrix.copy(w.projectionMatrix),xe(j,x,ye)};function xe(j,k,re){re===null?j.matrix.copy(k.matrixWorld):(j.matrix.copy(re.matrixWorld),j.matrix.invert(),j.matrix.multiply(k.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(k.projectionMatrix),j.projectionMatrixInverse.copy(k.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=ba*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(j){l=j,u!==null&&(u.fixedFoveation=j),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=j)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(x)};let we=null;function Be(j,k){if(h=k.getViewerPose(c||a),p=k,h!==null){let re=h.views;d!==null&&(e.setRenderTargetFramebuffer(S,d.framebuffer),e.setRenderTarget(S));let ye=!1;re.length!==x.cameras.length&&(x.cameras.length=0,ye=!0);for(let nt=0;nt<re.length;nt++){let vt=re[nt],Me=null;if(d!==null)Me=d.getViewport(vt);else{let A=f.getViewSubImage(u,vt);Me=A.viewport,nt===0&&(e.setRenderTargetTextures(S,A.colorTexture,A.depthStencilTexture),e.setRenderTarget(S))}let Te=_[nt];Te===void 0&&(Te=new Kn,Te.layers.enable(nt),Te.viewport=new gn,_[nt]=Te),Te.matrix.fromArray(vt.transform.matrix),Te.matrix.decompose(Te.position,Te.quaternion,Te.scale),Te.projectionMatrix.fromArray(vt.projectionMatrix),Te.projectionMatrixInverse.copy(Te.projectionMatrix).invert(),Te.viewport.set(Me.x,Me.y,Me.width,Me.height),nt===0&&(x.matrix.copy(Te.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),ye===!0&&x.cameras.push(Te)}let ue=s.enabledFeatures;if(ue&&ue.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&f){let nt=f.getDepthInformation(re[0]);nt&&nt.isValid&&nt.texture&&v.init(e,nt,s.renderState)}}for(let re=0;re<M.length;re++){let ye=y[re],ue=M[re];ye!==null&&ue!==void 0&&ue.update(ye,k,c||a)}we&&we(j,k),k.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:k}),p=null}let Re=new mg;Re.setAnimationLoop(Be),this.setAnimationLoop=function(j){we=j},this.dispose=function(){}}},Or=new Mi,hS=new en;function fS(n,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,Vd(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,S,M,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),f(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&d(g,m,y)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),v(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,S,M):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===ii&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===ii&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let S=e.get(m),M=S.envMap,y=S.envMapRotation;M&&(g.envMap.value=M,Or.copy(y),Or.x*=-1,Or.y*=-1,Or.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Or.y*=-1,Or.z*=-1),g.envMapRotation.value.setFromMatrix4(hS.makeRotationFromEuler(Or)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,S,M){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*S,g.scale.value=M*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,S){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===ii&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=S.texture,g.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){let S=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(S.matrixWorld),g.nearDistance.value=S.shadow.camera.near,g.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function uS(n,e,t,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,M){let y=M.program;i.uniformBlockBinding(S,y)}function c(S,M){let y=s[S.id];y===void 0&&(p(S),y=h(S),s[S.id]=y,S.addEventListener("dispose",g));let E=M.program;i.updateUBOMapping(S,E);let b=e.render.frame;r[S.id]!==b&&(u(S),r[S.id]=b)}function h(S){let M=f();S.__bindingPointIndex=M;let y=n.createBuffer(),E=S.__size,b=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,E,b),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,y),y}function f(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(S){let M=s[S.id],y=S.uniforms,E=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let b=0,w=y.length;b<w;b++){let C=Array.isArray(y[b])?y[b]:[y[b]];for(let _=0,x=C.length;_<x;_++){let R=C[_];if(d(R,b,_,E)===!0){let L=R.__offset,U=Array.isArray(R.value)?R.value:[R.value],N=0;for(let V=0;V<U.length;V++){let J=U[V],ce=v(J);typeof J=="number"||typeof J=="boolean"?(R.__data[0]=J,n.bufferSubData(n.UNIFORM_BUFFER,L+N,R.__data)):J.isMatrix3?(R.__data[0]=J.elements[0],R.__data[1]=J.elements[1],R.__data[2]=J.elements[2],R.__data[3]=0,R.__data[4]=J.elements[3],R.__data[5]=J.elements[4],R.__data[6]=J.elements[5],R.__data[7]=0,R.__data[8]=J.elements[6],R.__data[9]=J.elements[7],R.__data[10]=J.elements[8],R.__data[11]=0):(J.toArray(R.__data,N),N+=ce.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,L,R.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(S,M,y,E){let b=S.value,w=M+"_"+y;if(E[w]===void 0)return typeof b=="number"||typeof b=="boolean"?E[w]=b:E[w]=b.clone(),!0;{let C=E[w];if(typeof b=="number"||typeof b=="boolean"){if(C!==b)return E[w]=b,!0}else if(C.equals(b)===!1)return C.copy(b),!0}return!1}function p(S){let M=S.uniforms,y=0,E=16;for(let w=0,C=M.length;w<C;w++){let _=Array.isArray(M[w])?M[w]:[M[w]];for(let x=0,R=_.length;x<R;x++){let L=_[x],U=Array.isArray(L.value)?L.value:[L.value];for(let N=0,V=U.length;N<V;N++){let J=U[N],ce=v(J),Z=y%E,oe=Z%ce.boundary,xe=Z+oe;y+=oe,xe!==0&&E-xe<ce.storage&&(y+=E-xe),L.__data=new Float32Array(ce.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=y,y+=ce.storage}}}let b=y%E;return b>0&&(y+=E-b),S.__size=y,S.__cache={},this}function v(S){let M={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(M.boundary=4,M.storage=4):S.isVector2?(M.boundary=8,M.storage=8):S.isVector3||S.isColor?(M.boundary=16,M.storage=12):S.isVector4?(M.boundary=16,M.storage=16):S.isMatrix3?(M.boundary=48,M.storage=48):S.isMatrix4?(M.boundary=64,M.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),M}function g(S){let M=S.target;M.removeEventListener("dispose",g);let y=a.indexOf(M.__bindingPointIndex);a.splice(y,1),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function m(){for(let S in s)n.deleteBuffer(s[S]);a=[],s={},r={}}return{bind:l,update:c,dispose:m}}var uf=class{constructor(e={}){let{canvas:t=k0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=a;let p=new Uint32Array(4),v=new Int32Array(4),g=null,m=null,S=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ji,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,E=!1;this._outputColorSpace=Cn;let b=0,w=0,C=null,_=-1,x=null,R=new gn,L=new gn,U=null,N=new dt(0),V=0,J=t.width,ce=t.height,Z=1,oe=null,xe=null,we=new gn(0,0,J,ce),Be=new gn(0,0,J,ce),Re=!1,j=new Ea,k=!1,re=!1,ye=new en,ue=new en,Fe=new B,nt=new gn,vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Me=!1;function Te(){return C===null?Z:1}let A=i;function H(P,q){return t.getContext(P,q)}try{let P={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"176"}`),t.addEventListener("webglcontextlost",Ae,!1),t.addEventListener("webglcontextrestored",Ge,!1),t.addEventListener("webglcontextcreationerror",Qe,!1),A===null){let q="webgl2";if(A=H(q,P),A===null)throw H(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let te,ae,ie,He,_e,I,T,K,he,me,fe,Ve,Ue,ht,ot,Ee,Oe,$e,at,st,St,Mt,Et,X;function Xe(){te=new PM(A),te.init(),Mt=new oS(A,te),ae=new SM(A,te,e,Mt),ie=new rS(A,te),ae.reverseDepthBuffer&&u&&ie.buffers.depth.setReversed(!0),He=new DM(A),_e=new qb,I=new aS(A,te,ie,_e,ae,Mt,He),T=new TM(y),K=new RM(y),he=new Oy(A),Et=new MM(A,he),me=new IM(A,he,He,Et),fe=new FM(A,me,he,He),at=new UM(A,ae,I),Ee=new wM(_e),Ve=new Xb(y,T,K,te,ae,Et,Ee),Ue=new fS(y,_e),ht=new $b,ot=new eS(te),$e=new _M(y,T,K,ie,fe,d,l),Oe=new iS(y,fe,ae),X=new uS(A,He,ae,ie),st=new bM(A,te,He),St=new LM(A,te,He),He.programs=Ve.programs,y.capabilities=ae,y.extensions=te,y.properties=_e,y.renderLists=ht,y.shadowMap=Oe,y.state=ie,y.info=He}Xe();let ge=new rp(y,A);this.xr=ge,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){let P=te.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=te.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(P){P!==void 0&&(Z=P,this.setSize(J,ce,!1))},this.getSize=function(P){return P.set(J,ce)},this.setSize=function(P,q,ne=!0){if(ge.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}J=P,ce=q,t.width=Math.floor(P*Z),t.height=Math.floor(q*Z),ne===!0&&(t.style.width=P+"px",t.style.height=q+"px"),this.setViewport(0,0,P,q)},this.getDrawingBufferSize=function(P){return P.set(J*Z,ce*Z).floor()},this.setDrawingBufferSize=function(P,q,ne){J=P,ce=q,Z=ne,t.width=Math.floor(P*ne),t.height=Math.floor(q*ne),this.setViewport(0,0,P,q)},this.getCurrentViewport=function(P){return P.copy(R)},this.getViewport=function(P){return P.copy(we)},this.setViewport=function(P,q,ne,se){P.isVector4?we.set(P.x,P.y,P.z,P.w):we.set(P,q,ne,se),ie.viewport(R.copy(we).multiplyScalar(Z).round())},this.getScissor=function(P){return P.copy(Be)},this.setScissor=function(P,q,ne,se){P.isVector4?Be.set(P.x,P.y,P.z,P.w):Be.set(P,q,ne,se),ie.scissor(L.copy(Be).multiplyScalar(Z).round())},this.getScissorTest=function(){return Re},this.setScissorTest=function(P){ie.setScissorTest(Re=P)},this.setOpaqueSort=function(P){oe=P},this.setTransparentSort=function(P){xe=P},this.getClearColor=function(P){return P.copy($e.getClearColor())},this.setClearColor=function(){$e.setClearColor(...arguments)},this.getClearAlpha=function(){return $e.getClearAlpha()},this.setClearAlpha=function(){$e.setClearAlpha(...arguments)},this.clear=function(P=!0,q=!0,ne=!0){let se=0;if(P){let Y=!1;if(C!==null){let Ce=C.texture.format;Y=Ce===Fh||Ce===Uh||Ce===Dh}if(Y){let Ce=C.texture.type,Ne=Ce===ji||Ce===nr||Ce===Da||Ce===Ua||Ce===Ph||Ce===Ih,Je=$e.getClearColor(),it=$e.getClearAlpha(),yt=Je.r,wt=Je.g,ft=Je.b;Ne?(p[0]=yt,p[1]=wt,p[2]=ft,p[3]=it,A.clearBufferuiv(A.COLOR,0,p)):(v[0]=yt,v[1]=wt,v[2]=ft,v[3]=it,A.clearBufferiv(A.COLOR,0,v))}else se|=A.COLOR_BUFFER_BIT}q&&(se|=A.DEPTH_BUFFER_BIT),ne&&(se|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),A.clear(se)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ae,!1),t.removeEventListener("webglcontextrestored",Ge,!1),t.removeEventListener("webglcontextcreationerror",Qe,!1),$e.dispose(),ht.dispose(),ot.dispose(),_e.dispose(),T.dispose(),K.dispose(),fe.dispose(),Et.dispose(),X.dispose(),Ve.dispose(),ge.dispose(),ge.removeEventListener("sessionstart",ee),ge.removeEventListener("sessionend",le),pe.stop()};function Ae(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Ge(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let P=He.autoReset,q=Oe.enabled,ne=Oe.autoUpdate,se=Oe.needsUpdate,Y=Oe.type;Xe(),He.autoReset=P,Oe.enabled=q,Oe.autoUpdate=ne,Oe.needsUpdate=se,Oe.type=Y}function Qe(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function O(P){let q=P.target;q.removeEventListener("dispose",O),ve(q)}function ve(P){be(P),_e.remove(P)}function be(P){let q=_e.get(P).programs;q!==void 0&&(q.forEach(function(ne){Ve.releaseProgram(ne)}),P.isShaderMaterial&&Ve.releaseShaderCache(P))}this.renderBufferDirect=function(P,q,ne,se,Y,Ce){q===null&&(q=vt);let Ne=Y.isMesh&&Y.matrixWorld.determinant()<0,Je=Ze(P,q,ne,se,Y);ie.setMaterial(se,Ne);let it=ne.index,yt=1;if(se.wireframe===!0){if(it=me.getWireframeAttribute(ne),it===void 0)return;yt=2}let wt=ne.drawRange,ft=ne.attributes.position,je=wt.start*yt,ut=(wt.start+wt.count)*yt;Ce!==null&&(je=Math.max(je,Ce.start*yt),ut=Math.min(ut,(Ce.start+Ce.count)*yt)),it!==null?(je=Math.max(je,0),ut=Math.min(ut,it.count)):ft!=null&&(je=Math.max(je,0),ut=Math.min(ut,ft.count));let tt=ut-je;if(tt<0||tt===1/0)return;Et.setup(Y,se,Je,ne,it);let Ut,lt=st;if(it!==null&&(Ut=he.get(it),lt=St,lt.setIndex(Ut)),Y.isMesh)se.wireframe===!0?(ie.setLineWidth(se.wireframeLinewidth*Te()),lt.setMode(A.LINES)):lt.setMode(A.TRIANGLES);else if(Y.isLine){let _t=se.linewidth;_t===void 0&&(_t=1),ie.setLineWidth(_t*Te()),Y.isLineSegments?lt.setMode(A.LINES):Y.isLineLoop?lt.setMode(A.LINE_LOOP):lt.setMode(A.LINE_STRIP)}else Y.isPoints?lt.setMode(A.POINTS):Y.isSprite&&lt.setMode(A.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)dl("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),lt.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(te.get("WEBGL_multi_draw"))lt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let _t=Y._multiDrawStarts,sn=Y._multiDrawCounts,Ft=Y._multiDrawCount,wn=it?he.get(it).bytesPerElement:1,$=_e.get(se).currentProgram.getUniforms();for(let z=0;z<Ft;z++)$.setValue(A,"_gl_DrawID",z),lt.render(_t[z]/wn,sn[z])}else if(Y.isInstancedMesh)lt.renderInstances(je,tt,Y.count);else if(ne.isInstancedBufferGeometry){let _t=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,sn=Math.min(ne.instanceCount,_t);lt.renderInstances(je,tt,sn)}else lt.render(je,tt)};function Q(P,q,ne){P.transparent===!0&&P.side===Dn&&P.forceSinglePass===!1?(P.side=ii,P.needsUpdate=!0,pt(P,q,ne),P.side=Ls,P.needsUpdate=!0,pt(P,q,ne),P.side=Dn):pt(P,q,ne)}this.compile=function(P,q,ne=null){ne===null&&(ne=P),m=ot.get(ne),m.init(q),M.push(m),ne.traverseVisible(function(Y){Y.isLight&&Y.layers.test(q.layers)&&(m.pushLight(Y),Y.castShadow&&m.pushShadow(Y))}),P!==ne&&P.traverseVisible(function(Y){Y.isLight&&Y.layers.test(q.layers)&&(m.pushLight(Y),Y.castShadow&&m.pushShadow(Y))}),m.setupLights();let se=new Set;return P.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let Ce=Y.material;if(Ce)if(Array.isArray(Ce))for(let Ne=0;Ne<Ce.length;Ne++){let Je=Ce[Ne];Q(Je,ne,Y),se.add(Je)}else Q(Ce,ne,Y),se.add(Ce)}),m=M.pop(),se},this.compileAsync=function(P,q,ne=null){let se=this.compile(P,q,ne);return new Promise(Y=>{function Ce(){if(se.forEach(function(Ne){_e.get(Ne).currentProgram.isReady()&&se.delete(Ne)}),se.size===0){Y(P);return}setTimeout(Ce,10)}te.get("KHR_parallel_shader_compile")!==null?Ce():setTimeout(Ce,10)})};let D=null;function G(P){D&&D(P)}function ee(){pe.stop()}function le(){pe.start()}let pe=new mg;pe.setAnimationLoop(G),typeof self<"u"&&pe.setContext(self),this.setAnimationLoop=function(P){D=P,ge.setAnimationLoop(P),P===null?pe.stop():pe.start()},ge.addEventListener("sessionstart",ee),ge.addEventListener("sessionend",le),this.render=function(P,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),ge.enabled===!0&&ge.isPresenting===!0&&(ge.cameraAutoUpdate===!0&&ge.updateCamera(q),q=ge.getCamera()),P.isScene===!0&&P.onBeforeRender(y,P,q,C),m=ot.get(P,M.length),m.init(q),M.push(m),ue.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),j.setFromProjectionMatrix(ue),re=this.localClippingEnabled,k=Ee.init(this.clippingPlanes,re),g=ht.get(P,S.length),g.init(),S.push(g),ge.enabled===!0&&ge.isPresenting===!0){let Ce=y.xr.getDepthSensingMesh();Ce!==null&&Se(Ce,q,-1/0,y.sortObjects)}Se(P,q,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(oe,xe),Me=ge.enabled===!1||ge.isPresenting===!1||ge.hasDepthSensing()===!1,Me&&$e.addToRenderList(g,P),this.info.render.frame++,k===!0&&Ee.beginShadows();let ne=m.state.shadowsArray;Oe.render(ne,P,q),k===!0&&Ee.endShadows(),this.info.autoReset===!0&&this.info.reset();let se=g.opaque,Y=g.transmissive;if(m.setupLights(),q.isArrayCamera){let Ce=q.cameras;if(Y.length>0)for(let Ne=0,Je=Ce.length;Ne<Je;Ne++){let it=Ce[Ne];Ie(se,Y,P,it)}Me&&$e.render(P);for(let Ne=0,Je=Ce.length;Ne<Je;Ne++){let it=Ce[Ne];ze(g,P,it,it.viewport)}}else Y.length>0&&Ie(se,Y,P,q),Me&&$e.render(P),ze(g,P,q);C!==null&&w===0&&(I.updateMultisampleRenderTarget(C),I.updateRenderTargetMipmap(C)),P.isScene===!0&&P.onAfterRender(y,P,q),Et.resetDefaultState(),_=-1,x=null,M.pop(),M.length>0?(m=M[M.length-1],k===!0&&Ee.setGlobalState(y.clippingPlanes,m.state.camera)):m=null,S.pop(),S.length>0?g=S[S.length-1]:g=null};function Se(P,q,ne,se){if(P.visible===!1)return;if(P.layers.test(q.layers)){if(P.isGroup)ne=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(q);else if(P.isLight)m.pushLight(P),P.castShadow&&m.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||j.intersectsSprite(P)){se&&nt.setFromMatrixPosition(P.matrixWorld).applyMatrix4(ue);let Ne=fe.update(P),Je=P.material;Je.visible&&g.push(P,Ne,Je,ne,nt.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||j.intersectsObject(P))){let Ne=fe.update(P),Je=P.material;if(se&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),nt.copy(P.boundingSphere.center)):(Ne.boundingSphere===null&&Ne.computeBoundingSphere(),nt.copy(Ne.boundingSphere.center)),nt.applyMatrix4(P.matrixWorld).applyMatrix4(ue)),Array.isArray(Je)){let it=Ne.groups;for(let yt=0,wt=it.length;yt<wt;yt++){let ft=it[yt],je=Je[ft.materialIndex];je&&je.visible&&g.push(P,Ne,je,ne,nt.z,ft)}}else Je.visible&&g.push(P,Ne,Je,ne,nt.z,null)}}let Ce=P.children;for(let Ne=0,Je=Ce.length;Ne<Je;Ne++)Se(Ce[Ne],q,ne,se)}function ze(P,q,ne,se){let Y=P.opaque,Ce=P.transmissive,Ne=P.transparent;m.setupLightsView(ne),k===!0&&Ee.setGlobalState(y.clippingPlanes,ne),se&&ie.viewport(R.copy(se)),Y.length>0&&Ke(Y,q,ne),Ce.length>0&&Ke(Ce,q,ne),Ne.length>0&&Ke(Ne,q,ne),ie.buffers.depth.setTest(!0),ie.buffers.depth.setMask(!0),ie.buffers.color.setMask(!0),ie.setPolygonOffset(!1)}function Ie(P,q,ne,se){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[se.id]===void 0&&(m.state.transmissionRenderTarget[se.id]=new Hn(1,1,{generateMipmaps:!0,type:te.has("EXT_color_buffer_half_float")||te.has("EXT_color_buffer_float")?fi:ji,minFilter:ki,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Yt.workingColorSpace}));let Ce=m.state.transmissionRenderTarget[se.id],Ne=se.viewport||R;Ce.setSize(Ne.z*y.transmissionResolutionScale,Ne.w*y.transmissionResolutionScale);let Je=y.getRenderTarget();y.setRenderTarget(Ce),y.getClearColor(N),V=y.getClearAlpha(),V<1&&y.setClearColor(16777215,.5),y.clear(),Me&&$e.render(ne);let it=y.toneMapping;y.toneMapping=Ji;let yt=se.viewport;if(se.viewport!==void 0&&(se.viewport=void 0),m.setupLightsView(se),k===!0&&Ee.setGlobalState(y.clippingPlanes,se),Ke(P,ne,se),I.updateMultisampleRenderTarget(Ce),I.updateRenderTargetMipmap(Ce),te.has("WEBGL_multisampled_render_to_texture")===!1){let wt=!1;for(let ft=0,je=q.length;ft<je;ft++){let ut=q[ft],tt=ut.object,Ut=ut.geometry,lt=ut.material,_t=ut.group;if(lt.side===Dn&&tt.layers.test(se.layers)){let sn=lt.side;lt.side=ii,lt.needsUpdate=!0,Le(tt,ne,se,Ut,lt,_t),lt.side=sn,lt.needsUpdate=!0,wt=!0}}wt===!0&&(I.updateMultisampleRenderTarget(Ce),I.updateRenderTargetMipmap(Ce))}y.setRenderTarget(Je),y.setClearColor(N,V),yt!==void 0&&(se.viewport=yt),y.toneMapping=it}function Ke(P,q,ne){let se=q.isScene===!0?q.overrideMaterial:null;for(let Y=0,Ce=P.length;Y<Ce;Y++){let Ne=P[Y],Je=Ne.object,it=Ne.geometry,yt=Ne.group,wt=Ne.material;wt.allowOverride===!0&&se!==null&&(wt=se),Je.layers.test(ne.layers)&&Le(Je,q,ne,it,wt,yt)}}function Le(P,q,ne,se,Y,Ce){P.onBeforeRender(y,q,ne,se,Y,Ce),P.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),Y.onBeforeRender(y,q,ne,se,P,Ce),Y.transparent===!0&&Y.side===Dn&&Y.forceSinglePass===!1?(Y.side=ii,Y.needsUpdate=!0,y.renderBufferDirect(ne,q,se,Y,P,Ce),Y.side=Ls,Y.needsUpdate=!0,y.renderBufferDirect(ne,q,se,Y,P,Ce),Y.side=Dn):y.renderBufferDirect(ne,q,se,Y,P,Ce),P.onAfterRender(y,q,ne,se,Y,Ce)}function pt(P,q,ne){q.isScene!==!0&&(q=vt);let se=_e.get(P),Y=m.state.lights,Ce=m.state.shadowsArray,Ne=Y.state.version,Je=Ve.getParameters(P,Y.state,Ce,q,ne),it=Ve.getProgramCacheKey(Je),yt=se.programs;se.environment=P.isMeshStandardMaterial?q.environment:null,se.fog=q.fog,se.envMap=(P.isMeshStandardMaterial?K:T).get(P.envMap||se.environment),se.envMapRotation=se.environment!==null&&P.envMap===null?q.environmentRotation:P.envMapRotation,yt===void 0&&(P.addEventListener("dispose",O),yt=new Map,se.programs=yt);let wt=yt.get(it);if(wt!==void 0){if(se.currentProgram===wt&&se.lightsStateVersion===Ne)return ct(P,Je),wt}else Je.uniforms=Ve.getUniforms(P),P.onBeforeCompile(Je,y),wt=Ve.acquireProgram(Je,it),yt.set(it,wt),se.uniforms=Je.uniforms;let ft=se.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(ft.clippingPlanes=Ee.uniform),ct(P,Je),se.needsLights=Nt(P),se.lightsStateVersion=Ne,se.needsLights&&(ft.ambientLightColor.value=Y.state.ambient,ft.lightProbe.value=Y.state.probe,ft.directionalLights.value=Y.state.directional,ft.directionalLightShadows.value=Y.state.directionalShadow,ft.spotLights.value=Y.state.spot,ft.spotLightShadows.value=Y.state.spotShadow,ft.rectAreaLights.value=Y.state.rectArea,ft.ltc_1.value=Y.state.rectAreaLTC1,ft.ltc_2.value=Y.state.rectAreaLTC2,ft.pointLights.value=Y.state.point,ft.pointLightShadows.value=Y.state.pointShadow,ft.hemisphereLights.value=Y.state.hemi,ft.directionalShadowMap.value=Y.state.directionalShadowMap,ft.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,ft.spotShadowMap.value=Y.state.spotShadowMap,ft.spotLightMatrix.value=Y.state.spotLightMatrix,ft.spotLightMap.value=Y.state.spotLightMap,ft.pointShadowMap.value=Y.state.pointShadowMap,ft.pointShadowMatrix.value=Y.state.pointShadowMatrix),se.currentProgram=wt,se.uniformsList=null,wt}function We(P){if(P.uniformsList===null){let q=P.currentProgram.getUniforms();P.uniformsList=Oa.seqWithValue(q.seq,P.uniforms)}return P.uniformsList}function ct(P,q){let ne=_e.get(P);ne.outputColorSpace=q.outputColorSpace,ne.batching=q.batching,ne.batchingColor=q.batchingColor,ne.instancing=q.instancing,ne.instancingColor=q.instancingColor,ne.instancingMorph=q.instancingMorph,ne.skinning=q.skinning,ne.morphTargets=q.morphTargets,ne.morphNormals=q.morphNormals,ne.morphColors=q.morphColors,ne.morphTargetsCount=q.morphTargetsCount,ne.numClippingPlanes=q.numClippingPlanes,ne.numIntersection=q.numClipIntersection,ne.vertexAlphas=q.vertexAlphas,ne.vertexTangents=q.vertexTangents,ne.toneMapping=q.toneMapping}function Ze(P,q,ne,se,Y){q.isScene!==!0&&(q=vt),I.resetTextureUnits();let Ce=q.fog,Ne=se.isMeshStandardMaterial?q.environment:null,Je=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Ar,it=(se.isMeshStandardMaterial?K:T).get(se.envMap||Ne),yt=se.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,wt=!!ne.attributes.tangent&&(!!se.normalMap||se.anisotropy>0),ft=!!ne.morphAttributes.position,je=!!ne.morphAttributes.normal,ut=!!ne.morphAttributes.color,tt=Ji;se.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(tt=y.toneMapping);let Ut=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,lt=Ut!==void 0?Ut.length:0,_t=_e.get(se),sn=m.state.lights;if(k===!0&&(re===!0||P!==x)){let ke=P===x&&se.id===_;Ee.setState(se,P,ke)}let Ft=!1;se.version===_t.__version?(_t.needsLights&&_t.lightsStateVersion!==sn.state.version||_t.outputColorSpace!==Je||Y.isBatchedMesh&&_t.batching===!1||!Y.isBatchedMesh&&_t.batching===!0||Y.isBatchedMesh&&_t.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&_t.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&_t.instancing===!1||!Y.isInstancedMesh&&_t.instancing===!0||Y.isSkinnedMesh&&_t.skinning===!1||!Y.isSkinnedMesh&&_t.skinning===!0||Y.isInstancedMesh&&_t.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&_t.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&_t.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&_t.instancingMorph===!1&&Y.morphTexture!==null||_t.envMap!==it||se.fog===!0&&_t.fog!==Ce||_t.numClippingPlanes!==void 0&&(_t.numClippingPlanes!==Ee.numPlanes||_t.numIntersection!==Ee.numIntersection)||_t.vertexAlphas!==yt||_t.vertexTangents!==wt||_t.morphTargets!==ft||_t.morphNormals!==je||_t.morphColors!==ut||_t.toneMapping!==tt||_t.morphTargetsCount!==lt)&&(Ft=!0):(Ft=!0,_t.__version=se.version);let wn=_t.currentProgram;Ft===!0&&(wn=pt(se,q,Y));let $=!1,z=!1,de=!1,W=wn.getUniforms(),F=_t.uniforms;if(ie.useProgram(wn.program)&&($=!0,z=!0,de=!0),se.id!==_&&(_=se.id,z=!0),$||x!==P){ie.buffers.depth.getReversed()?(ye.copy(P.projectionMatrix),B0(ye),O0(ye),W.setValue(A,"projectionMatrix",ye)):W.setValue(A,"projectionMatrix",P.projectionMatrix),W.setValue(A,"viewMatrix",P.matrixWorldInverse);let qe=W.map.cameraPosition;qe!==void 0&&qe.setValue(A,Fe.setFromMatrixPosition(P.matrixWorld)),ae.logarithmicDepthBuffer&&W.setValue(A,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(se.isMeshPhongMaterial||se.isMeshToonMaterial||se.isMeshLambertMaterial||se.isMeshBasicMaterial||se.isMeshStandardMaterial||se.isShaderMaterial)&&W.setValue(A,"isOrthographic",P.isOrthographicCamera===!0),x!==P&&(x=P,z=!0,de=!0)}if(Y.isSkinnedMesh){W.setOptional(A,Y,"bindMatrix"),W.setOptional(A,Y,"bindMatrixInverse");let ke=Y.skeleton;ke&&(ke.boneTexture===null&&ke.computeBoneTexture(),W.setValue(A,"boneTexture",ke.boneTexture,I))}Y.isBatchedMesh&&(W.setOptional(A,Y,"batchingTexture"),W.setValue(A,"batchingTexture",Y._matricesTexture,I),W.setOptional(A,Y,"batchingIdTexture"),W.setValue(A,"batchingIdTexture",Y._indirectTexture,I),W.setOptional(A,Y,"batchingColorTexture"),Y._colorsTexture!==null&&W.setValue(A,"batchingColorTexture",Y._colorsTexture,I));let De=ne.morphAttributes;if((De.position!==void 0||De.normal!==void 0||De.color!==void 0)&&at.update(Y,ne,wn),(z||_t.receiveShadow!==Y.receiveShadow)&&(_t.receiveShadow=Y.receiveShadow,W.setValue(A,"receiveShadow",Y.receiveShadow)),se.isMeshGouraudMaterial&&se.envMap!==null&&(F.envMap.value=it,F.flipEnvMap.value=it.isCubeTexture&&it.isRenderTargetTexture===!1?-1:1),se.isMeshStandardMaterial&&se.envMap===null&&q.environment!==null&&(F.envMapIntensity.value=q.environmentIntensity),z&&(W.setValue(A,"toneMappingExposure",y.toneMappingExposure),_t.needsLights&&At(F,de),Ce&&se.fog===!0&&Ue.refreshFogUniforms(F,Ce),Ue.refreshMaterialUniforms(F,se,Z,ce,m.state.transmissionRenderTarget[P.id]),Oa.upload(A,We(_t),F,I)),se.isShaderMaterial&&se.uniformsNeedUpdate===!0&&(Oa.upload(A,We(_t),F,I),se.uniformsNeedUpdate=!1),se.isSpriteMaterial&&W.setValue(A,"center",Y.center),W.setValue(A,"modelViewMatrix",Y.modelViewMatrix),W.setValue(A,"normalMatrix",Y.normalMatrix),W.setValue(A,"modelMatrix",Y.matrixWorld),se.isShaderMaterial||se.isRawShaderMaterial){let ke=se.uniformsGroups;for(let qe=0,mt=ke.length;qe<mt;qe++){let et=ke[qe];X.update(et,wn),X.bind(et,wn)}}return wn}function At(P,q){P.ambientLightColor.needsUpdate=q,P.lightProbe.needsUpdate=q,P.directionalLights.needsUpdate=q,P.directionalLightShadows.needsUpdate=q,P.pointLights.needsUpdate=q,P.pointLightShadows.needsUpdate=q,P.spotLights.needsUpdate=q,P.spotLightShadows.needsUpdate=q,P.rectAreaLights.needsUpdate=q,P.hemisphereLights.needsUpdate=q}function Nt(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(P,q,ne){let se=_e.get(P);se.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,se.__autoAllocateDepthBuffer===!1&&(se.__useRenderToTexture=!1),_e.get(P.texture).__webglTexture=q,_e.get(P.depthTexture).__webglTexture=se.__autoAllocateDepthBuffer?void 0:ne,se.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,q){let ne=_e.get(P);ne.__webglFramebuffer=q,ne.__useDefaultFramebuffer=q===void 0};let Ot=A.createFramebuffer();this.setRenderTarget=function(P,q=0,ne=0){C=P,b=q,w=ne;let se=!0,Y=null,Ce=!1,Ne=!1;if(P){let it=_e.get(P);if(it.__useDefaultFramebuffer!==void 0)ie.bindFramebuffer(A.FRAMEBUFFER,null),se=!1;else if(it.__webglFramebuffer===void 0)I.setupRenderTarget(P);else if(it.__hasExternalTextures)I.rebindTextures(P,_e.get(P.texture).__webglTexture,_e.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let ft=P.depthTexture;if(it.__boundDepthTexture!==ft){if(ft!==null&&_e.has(ft)&&(P.width!==ft.image.width||P.height!==ft.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(P)}}let yt=P.texture;(yt.isData3DTexture||yt.isDataArrayTexture||yt.isCompressedArrayTexture)&&(Ne=!0);let wt=_e.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(wt[q])?Y=wt[q][ne]:Y=wt[q],Ce=!0):P.samples>0&&I.useMultisampledRTT(P)===!1?Y=_e.get(P).__webglMultisampledFramebuffer:Array.isArray(wt)?Y=wt[ne]:Y=wt,R.copy(P.viewport),L.copy(P.scissor),U=P.scissorTest}else R.copy(we).multiplyScalar(Z).floor(),L.copy(Be).multiplyScalar(Z).floor(),U=Re;if(ne!==0&&(Y=Ot),ie.bindFramebuffer(A.FRAMEBUFFER,Y)&&se&&ie.drawBuffers(P,Y),ie.viewport(R),ie.scissor(L),ie.setScissorTest(U),Ce){let it=_e.get(P.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+q,it.__webglTexture,ne)}else if(Ne){let it=_e.get(P.texture),yt=q;A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,it.__webglTexture,ne,yt)}else if(P!==null&&ne!==0){let it=_e.get(P.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,it.__webglTexture,ne)}_=-1},this.readRenderTargetPixels=function(P,q,ne,se,Y,Ce,Ne){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Je=_e.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ne!==void 0&&(Je=Je[Ne]),Je){ie.bindFramebuffer(A.FRAMEBUFFER,Je);try{let it=P.texture,yt=it.format,wt=it.type;if(!ae.textureFormatReadable(yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ae.textureTypeReadable(wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=P.width-se&&ne>=0&&ne<=P.height-Y&&A.readPixels(q,ne,se,Y,Mt.convert(yt),Mt.convert(wt),Ce)}finally{let it=C!==null?_e.get(C).__webglFramebuffer:null;ie.bindFramebuffer(A.FRAMEBUFFER,it)}}},this.readRenderTargetPixelsAsync=async function(P,q,ne,se,Y,Ce,Ne){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Je=_e.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ne!==void 0&&(Je=Je[Ne]),Je)if(q>=0&&q<=P.width-se&&ne>=0&&ne<=P.height-Y){ie.bindFramebuffer(A.FRAMEBUFFER,Je);let it=P.texture,yt=it.format,wt=it.type;if(!ae.textureFormatReadable(yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ae.textureTypeReadable(wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ft=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,ft),A.bufferData(A.PIXEL_PACK_BUFFER,Ce.byteLength,A.STREAM_READ),A.readPixels(q,ne,se,Y,Mt.convert(yt),Mt.convert(wt),0);let je=C!==null?_e.get(C).__webglFramebuffer:null;ie.bindFramebuffer(A.FRAMEBUFFER,je);let ut=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await N0(A,ut,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,ft),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,Ce),A.deleteBuffer(ft),A.deleteSync(ut),Ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,q=null,ne=0){let se=Math.pow(2,-ne),Y=Math.floor(P.image.width*se),Ce=Math.floor(P.image.height*se),Ne=q!==null?q.x:0,Je=q!==null?q.y:0;I.setTexture2D(P,0),A.copyTexSubImage2D(A.TEXTURE_2D,ne,0,0,Ne,Je,Y,Ce),ie.unbindTexture()};let zt=A.createFramebuffer(),vn=A.createFramebuffer();this.copyTextureToTexture=function(P,q,ne=null,se=null,Y=0,Ce=null){Ce===null&&(Y!==0?(dl("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ce=Y,Y=0):Ce=0);let Ne,Je,it,yt,wt,ft,je,ut,tt,Ut=P.isCompressedTexture?P.mipmaps[Ce]:P.image;if(ne!==null)Ne=ne.max.x-ne.min.x,Je=ne.max.y-ne.min.y,it=ne.isBox3?ne.max.z-ne.min.z:1,yt=ne.min.x,wt=ne.min.y,ft=ne.isBox3?ne.min.z:0;else{let De=Math.pow(2,-Y);Ne=Math.floor(Ut.width*De),Je=Math.floor(Ut.height*De),P.isDataArrayTexture?it=Ut.depth:P.isData3DTexture?it=Math.floor(Ut.depth*De):it=1,yt=0,wt=0,ft=0}se!==null?(je=se.x,ut=se.y,tt=se.z):(je=0,ut=0,tt=0);let lt=Mt.convert(q.format),_t=Mt.convert(q.type),sn;q.isData3DTexture?(I.setTexture3D(q,0),sn=A.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(I.setTexture2DArray(q,0),sn=A.TEXTURE_2D_ARRAY):(I.setTexture2D(q,0),sn=A.TEXTURE_2D),A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,q.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,q.unpackAlignment);let Ft=A.getParameter(A.UNPACK_ROW_LENGTH),wn=A.getParameter(A.UNPACK_IMAGE_HEIGHT),$=A.getParameter(A.UNPACK_SKIP_PIXELS),z=A.getParameter(A.UNPACK_SKIP_ROWS),de=A.getParameter(A.UNPACK_SKIP_IMAGES);A.pixelStorei(A.UNPACK_ROW_LENGTH,Ut.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,Ut.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,yt),A.pixelStorei(A.UNPACK_SKIP_ROWS,wt),A.pixelStorei(A.UNPACK_SKIP_IMAGES,ft);let W=P.isDataArrayTexture||P.isData3DTexture,F=q.isDataArrayTexture||q.isData3DTexture;if(P.isDepthTexture){let De=_e.get(P),ke=_e.get(q),qe=_e.get(De.__renderTarget),mt=_e.get(ke.__renderTarget);ie.bindFramebuffer(A.READ_FRAMEBUFFER,qe.__webglFramebuffer),ie.bindFramebuffer(A.DRAW_FRAMEBUFFER,mt.__webglFramebuffer);for(let et=0;et<it;et++)W&&(A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,_e.get(P).__webglTexture,Y,ft+et),A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,_e.get(q).__webglTexture,Ce,tt+et)),A.blitFramebuffer(yt,wt,Ne,Je,je,ut,Ne,Je,A.DEPTH_BUFFER_BIT,A.NEAREST);ie.bindFramebuffer(A.READ_FRAMEBUFFER,null),ie.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else if(Y!==0||P.isRenderTargetTexture||_e.has(P)){let De=_e.get(P),ke=_e.get(q);ie.bindFramebuffer(A.READ_FRAMEBUFFER,zt),ie.bindFramebuffer(A.DRAW_FRAMEBUFFER,vn);for(let qe=0;qe<it;qe++)W?A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,De.__webglTexture,Y,ft+qe):A.framebufferTexture2D(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,De.__webglTexture,Y),F?A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,ke.__webglTexture,Ce,tt+qe):A.framebufferTexture2D(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,ke.__webglTexture,Ce),Y!==0?A.blitFramebuffer(yt,wt,Ne,Je,je,ut,Ne,Je,A.COLOR_BUFFER_BIT,A.NEAREST):F?A.copyTexSubImage3D(sn,Ce,je,ut,tt+qe,yt,wt,Ne,Je):A.copyTexSubImage2D(sn,Ce,je,ut,yt,wt,Ne,Je);ie.bindFramebuffer(A.READ_FRAMEBUFFER,null),ie.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else F?P.isDataTexture||P.isData3DTexture?A.texSubImage3D(sn,Ce,je,ut,tt,Ne,Je,it,lt,_t,Ut.data):q.isCompressedArrayTexture?A.compressedTexSubImage3D(sn,Ce,je,ut,tt,Ne,Je,it,lt,Ut.data):A.texSubImage3D(sn,Ce,je,ut,tt,Ne,Je,it,lt,_t,Ut):P.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,Ce,je,ut,Ne,Je,lt,_t,Ut.data):P.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,Ce,je,ut,Ut.width,Ut.height,lt,Ut.data):A.texSubImage2D(A.TEXTURE_2D,Ce,je,ut,Ne,Je,lt,_t,Ut);A.pixelStorei(A.UNPACK_ROW_LENGTH,Ft),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,wn),A.pixelStorei(A.UNPACK_SKIP_PIXELS,$),A.pixelStorei(A.UNPACK_SKIP_ROWS,z),A.pixelStorei(A.UNPACK_SKIP_IMAGES,de),Ce===0&&q.generateMipmaps&&A.generateMipmap(sn),ie.unbindTexture()},this.copyTextureToTexture3D=function(P,q,ne=null,se=null,Y=0){return dl('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(P,q,ne,se,Y)},this.initRenderTarget=function(P){_e.get(P).__webglFramebuffer===void 0&&I.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?I.setTextureCube(P,0):P.isData3DTexture?I.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?I.setTexture2DArray(P,0):I.setTexture2D(P,0),ie.unbindTexture()},this.resetState=function(){b=0,w=0,C=null,ie.reset(),Et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hs}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Yt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Yt._getUnpackColorSpace()}};var Ha={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Ti=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},dS=new Lr(-1,1,1,-1,0,1),op=class extends jt{constructor(){super(),this.setAttribute("position",new Ct([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ct([0,2,0,0,2,0],2))}},pS=new op,ir=class{constructor(e){this._mesh=new tn(pS,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,dS)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var pf=class extends Ti{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Wt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ns.clone(e.uniforms),this.material=new Wt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new ir(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var ml=class extends Ti{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},mf=class extends Ti{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var gf=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new Pe);this._width=i.width,this._height=i.height,t=new Hn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:fi}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new pf(Ha),this.copyPass.material.blending=Zi,this.clock=new il}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}ml!==void 0&&(a instanceof ml?i=!0:a instanceof mf&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Pe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var vf=class extends Ti{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new dt}render(e,t,i){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var _g={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new dt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Ga=class n extends Ti{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new Pe(e.x,e.y):new Pe(256,256),this.clearColor=new dt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Hn(r,a,{type:fi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let f=new Hn(r,a,{type:fi});f.texture.name="UnrealBloomPass.h"+h,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let u=new Hn(r,a,{type:fi});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),a=Math.round(a/2)}let o=_g;this.highPassUniforms=Ns.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Wt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Pe(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ns.clone(Ha.uniforms),this.blendMaterial=new Wt({uniforms:this.copyUniforms,vertexShader:Ha.vertexShader,fragmentShader:Ha.fragmentShader,blending:hi,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new dt,this._oldClearAlpha=1,this._basic=new rn,this._fsQuad=new ir(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Pe(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[];for(let i=0;i<e;i++)t.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new Wt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Pe(.5,.5)},direction:{value:new Pe(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}_getCompositeMaterial(e){return new Wt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};Ga.BlurDirectionX=new Pe(1,0);Ga.BlurDirectionY=new Pe(0,1);var gl={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var xf=class extends Ti{constructor(){super(),this.uniforms=Ns.clone(gl.uniforms),this.material=new Qo({name:gl.name,uniforms:this.uniforms,vertexShader:gl.vertexShader,fragmentShader:gl.fragmentShader}),this._fsQuad=new ir(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Yt.getTransfer(this._outputColorSpace)===Qt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===yh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===_h?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Mh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===bh?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===wh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Th?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Sh&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Wa=`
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
`;function ns(n){let e=n<2?[[68,112],[607,648],[776,896]]:[[68,112],[747,896]],t=0,i=e.map(([o,l])=>{let c=o-t;return t+=l-o,{start:o,end:l,offset:c}}),s=n<2?596:730,r=n<2?686:813,a={start:s,end:r,offset:s-t-4};return{height:t+4+r-s,hudHeight:t,strips:i,nameStrip:a}}var bg=4.8,Sg=1.15;function yf(n,e){if(n<=0)return-1;let t=(n+e%113*.031)%bg/Sg;return t<=1?t:-1}function Mg(n){let{height:e,strips:t}=ns(n);return t.map(({start:i,end:s,offset:r})=>`if(row>=${i}. && row<${s}.) ink=texture2D(kiraPrint,vec2(p.x,1.-(row-${r}.)/${e}.));`).join(`
  `)}var wg=(n=!1)=>`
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
  ${Mg(0)}
#else
  ${Mg(2)}
#endif
  ink.rgb=clamp(ink.rgb/max(ink.a,1./255.),0.,1.);
  ink=sRGBTransferEOTF(ink);
  float pulse=pow(.5+.5*cos(6.2831853*(p.x*.74+p.y*.39+dot(uTilt,vec2(.87,-.48))-uTime*.17)),8.);
  float faint=step(.89,uFoilSweep)*pulse${n?"*step(.5,uIsFoil)":""};
  // The printed lettering and counters keep their contrast under the prism.
  ink.rgb=kiraScreen(ink.rgb,ink.rgb*kiraSpectrum(p.x*1.4+uTilt.x)*faint*.45);
  if(uIsFoil>.5 && uFoilSweep>=.96 && uTime>0.) {
    float pass=mod(uTime+seed*.031,${bg})/${Sg};
#if CARD_RANK < 2
    const float top=${ns(0).nameStrip.start}., bottom=${ns(0).nameStrip.end}.;
    const float offset=${ns(0).nameStrip.offset}., height=${ns(0).height}.;
#else
    const float top=${ns(2).nameStrip.start}., bottom=${ns(2).nameStrip.end}.;
    const float offset=${ns(2).nameStrip.offset}., height=${ns(2).height}.;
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
`,Tg=wg(),Ag=wg(!0);function Hr(n,e,t){let i=n[e]??0,s=n[e==="atk"?"normalAtk":"normalHp"]??i,r=Math.max(0,Math.min(1,(t-.35)/.65));return Math.round(s+(i-s)*r*r*(3-2*r))}function ys(n,e,t,i){let s=-.1+1.2*i,r=a=>(s-(1-a)*.35)/.65*e;n.beginPath(),n.moveTo(0,0),n.lineTo(r(0),0),n.lineTo(r(1),t),n.lineTo(0,t),n.closePath(),n.clip()}function vl(n,e,t,i){if(i<=0||i>=1)return;let s=-.1+1.2*i,r=o=>(s-(1-o)*.35)/.65*e,a=n.createLinearGradient(r(0),0,r(1),t);for(let[o,l]of[[0,"#f9d6ff"],[.24,"#e5ffff"],[.53,"#fff8d9"],[.78,"#d0e4ff"],[1,"#f9deff"]])a.addColorStop(o,l);n.save(),n.shadowColor="#e3d4ff",n.shadowBlur=12,n.globalAlpha*=Math.min(1,i*12,(1-i)*12),n.strokeStyle=a,n.lineWidth=e*.15,n.beginPath(),n.moveTo(r(0),0),n.lineTo(r(1),t),n.stroke(),n.lineWidth=e*.017,n.strokeStyle="#fffafa",n.stroke(),n.restore()}function Ai(n,e,t,i,s){n.beginPath(),n.moveTo(e,t-i),n.quadraticCurveTo(e+i*.16,t-i*.16,e+i*.75,t),n.quadraticCurveTo(e+i*.16,t+i*.16,e,t+i),n.quadraticCurveTo(e-i*.16,t+i*.16,e-i*.75,t),n.quadraticCurveTo(e-i*.16,t-i*.16,e,t-i),n.fillStyle=s,n.fill()}var Ei=640,Ci=896,Pg=.73,Ig=.27,sr=.22,bf=.055,lp=.2,Lg=.78,cp=.49,yl=[[2.2,-3.3],[3.6,-5.3]],qa=.045,Dg=.13,Ug=.62,Sf=.77,Mf=["#60cdff","#64ffe5","#ffe584","#ff89cb","#af96ff"],xl,Eg;function mS(n,e,t,i,s,r){let a=Mf[r],o=Mf[(r+2)%Mf.length];if(n.save(),n.translate(e,t),n.scale(cp,cp),n.rotate(s),i>9){let c=n.createRadialGradient(0,0,0,0,0,i);c.addColorStop(0,a+"de"),c.addColorStop(.27,a+"81"),c.addColorStop(.65,o+"24"),c.addColorStop(1,o+"00"),n.fillStyle=c,n.fillRect(-i,-i,i*2,i*2),n.save(),n.rotate(Math.PI/4),Ai(n,0,0,i*.6,o),n.restore()}let l=n.createLinearGradient(-i*.36,-i*.65,i*.36,i*.65);l.addColorStop(0,a),l.addColorStop(.42,a),l.addColorStop(.54,"#fff8eb"),l.addColorStop(.68,o),l.addColorStop(1,o),Ai(n,0,0,i,l),Ai(n,0,0,i*.42,"#fffaff"),n.restore()}function hp(){if(xl)return xl;xl=yl.map(()=>{let i=document.createElement("canvas");return i.width=Ei,i.height=Ci,i});let n=xl.map(i=>i.getContext("2d")),e=3917;function t(){return e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296}for(let[i,s,r,a]of[[9,13,7,23],[18,25,1.8,5]])for(let o=0;o<s;o++)for(let l=0;l<i;l++){let c=(l+t())*Ei/i,h=(o+t())*Ci/s,f=r+a*t()**2,u=n[(l+o)%2],d=(t()-.5)*.95,p=Math.floor(t()*Mf.length),v=f*cp+1,g=[c],m=[h];c<v&&g.push(c+Ei),c>Ei-v&&g.push(c-Ei),h<v&&m.push(h+Ci),h>Ci-v&&m.push(h-Ci);for(let S of g)for(let M of m)mS(u,S,M,f,d,p)}return xl}var Fg=`
varying vec2 ssrView;
uniform sampler2D ssrFirstStars, ssrSecondStars;
float ssrStarReflection(float distance,float phase) {
  float lobe=1.-smoothstep(0.,${sr},abs(distance));
  float glint=.76+.24*cos(phase+distance*21.);
  return lobe*glint;
}
vec3 ssrStarFinish(vec3 color,vec2 p) {
  float tilt=-ssrView.x+.30*ssrView.y, angle=abs(tilt);
  float visible=smoothstep(${qa},${Dg},angle)*(1.-smoothstep(${Ug},${Sf},angle));
  if(visible<=0.) return color;
  float travel=(angle-${qa})/(${Sf}-${qa});
  float center=mix(-.12,1.12,travel)+.017*sin(uTime*1.32);
  float position=p.x*${Pg}+(1.-p.y)*${Ig};
  float d=(tilt<0.?1.-position:position)-center;
  vec2 travelUV=uTime/vec2(${Ei}.,-${Ci}.);
  vec4 first=decodeInk(texture2D(ssrFirstStars,p-travelUV*vec2(${yl[0].join(",")})));
  vec4 second=decodeInk(texture2D(ssrSecondStars,p-travelUV*vec2(${yl[1].join(",")})));
  color=mix(color,first.rgb,first.a*visible*${lp});
  color=mix(color,second.rgb,second.a*visible*${lp});
  float phase=uTime*2.65+travel*18.;
  float a=ssrStarReflection(d-${bf},phase);
  float b=ssrStarReflection(d+${bf},phase+2.6);
  vec3 spectral=.5+.5*cos(d*17.+vec3(.1,2.2,4.3));
  float veil=1.-smoothstep(0.,${sr},abs(d));
  vec3 reflected=first.a*a*(first.rgb*1.12+.28*spectral)+second.a*b*(second.rgb*1.12+.28*spectral);
  return color+visible*(reflected*${Lg}+.095*veil*veil*spectral);
}
`;function _f(n,e,t){let i=Math.min(1,Math.max(0,(t-n)/(e-n)));return i*i*(3-2*i)}function Cg(n,e,t){let i=t*Pg/Ei,s=t*Ig/Ci,r=i*i+s*s,a=t>0?0:1,o=(e-sr-a)/r,l=(e+sr-a)/r;return n.createLinearGradient(o*i,o*s,l*i,l*s)}var Xa;function Rg(n,e,t){Eg??=hp().map(r=>n.createPattern(r,"repeat"));let i=yl[e][0]*t%Ei,s=yl[e][1]*t%Ci;n.save(),n.translate(i,s),n.fillStyle=Eg[e],n.fillRect(-i,-s,Ei,Ci),n.restore()}function kg(n,e,t,i){let s=e+.3*t,r=Math.abs(s),a=_f(qa,Dg,r)*(1-_f(Ug,Sf,r));if(a<=0)return;let o=(r-qa)/(Sf-qa),l=-.12+1.24*o+.017*Math.sin(i*1.32),c=Math.sign(s),h=i*2.65+o*18;Xa||(Xa=document.createElement("canvas"),Xa.width=Ei,Xa.height=Ci);let f=Xa.getContext("2d");n.save(),n.globalAlpha*=a,n.save(),n.globalAlpha*=lp;for(let d=0;d<2;d++)Rg(n,d,i);n.restore(),n.globalCompositeOperation="screen";let u=Cg(n,l,c);for(let d=0;d<=12;d++){let p=d/12,v=(2*p-1)*sr,g=[.1,2.2,4.3].map(S=>Math.round(255*(.5+.5*Math.cos(v*17+S)))),m=1-_f(0,sr,Math.abs(v));u.addColorStop(p,`rgba(${g.join(",")},${.22*m*m})`)}n.fillStyle=u,n.fillRect(0,0,Ei,Ci),n.globalAlpha*=Lg;for(let d=0;d<2;d++){f.clearRect(0,0,Ei,Ci),Rg(f,d,i),f.save(),f.globalCompositeOperation="destination-in";let p=Cg(f,l+(d===0?bf:-bf),c);for(let v=0;v<=12;v++){let g=v/12,m=(2*g-1)*sr,S=1-_f(0,sr,Math.abs(m)),M=.76+.24*Math.cos(h+2.6*d+m*21);p.addColorStop(g,`rgba(255,255,255,${S*M})`)}f.fillStyle=p,f.fillRect(0,0,Ei,Ci),f.restore(),n.drawImage(Xa,0,0)}n.restore()}var _l=[[255,111,216],[56,242,255],[255,225,90],[185,124,255]],ar=1.5;function Ng(n,e,t){let i=(e+t)*.5*1.5,s=(t-e)*.5*1.3;return{center:n,inner:i-s,outer:i+s}}var fp=[Ng(-.041,.035,.145),Ng(.229,.019,.093)],gS=fp.map(({center:n,inner:e,outer:t})=>`vec3(${n.toFixed(5)}, ${e.toFixed(5)}, ${t.toFixed(5)})`);function Ri(n,e=1){let t=(n-Math.floor(n))*_l.length,i=Math.floor(t),s=t-i,r=s*s*(3-2*s);return`rgba(${_l[i].map((o,l)=>Math.round(o+r*(_l[(i+1)%_l.length][l]-o))).join(",")},${e})`}var rr=_l.map(n=>"vec3("+n.map(e=>(e/255).toFixed(5)).join(",")+")"),wf=`
vec3 opalSpectrum(float phase) {
  float x = fract(phase) * 4.;
  float f = smoothstep(0.,1.,fract(x));
  vec3 stone = x < 1. ? mix(${rr[0]},${rr[1]},f)
             : x < 2. ? mix(${rr[1]},${rr[2]},f)
             : x < 3. ? mix(${rr[2]},${rr[3]},f)
                      : mix(${rr[3]},${rr[0]},f);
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
  return opalBands(uv,tilt,frameTime,${gS.join(", ")});
}
`;var up=[[320,95,16],[320,785,15],[92,417,12],[548,417,13],[132,268,8],[508,268,8],[340.3,384.5,6.5],[396.4,427,8]],vS=up.map(([n,e,t])=>`jewelPin(pixel, vec2(${n.toFixed(2)},${e.toFixed(2)}), ${t.toFixed(1)}, aa)`).join(" + "),Bg=`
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
  return ${vS};
}
`,Og=`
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
`;var xS={mirror:[.18,"#d5dbe4"],groove:[.38,"#4e586b"],rail:[.34,"#bec8d6"],satin:[.48,"#cdd5df"],pearl:[.92,"#edf0f6"],facet:[.24,"#f4f6fa"],trace:[.055,"#f6f9ff"],recess:[.52,"#79869a"],etch:[.64,"#66758b"]};function dp(n,e){let t=n,i=n+e;return new Path2D(`M${i} ${t}H${640-i}L${640-t} ${i}V${896-i}L${640-i} ${896-t}H${i}L${t} ${896-i}V${i}Z`)}var yS="M19 37L37 19H104L116 31L99 48H81L48 81V99L31 116L19 104Z",_S="M23 38L38 23H102L109 30L95 44H79L44 79V96L30 109L23 102Z",MS="M38 129L129 38H202L169 71H143L71 143V228L38 261Z",bS="M174 75L207 42H307V68L278 97H202Z",SS="M38 278L75 241V163L108 130H141L96 175V268L58 306V365L38 385Z";function wS(){return[0,1,2].map(n=>{let e=n*8;return new Path2D(`M${50+e} ${75-e}L${104+e} ${129-e}V${167-e}L${154+e} ${217-e}H${185+e}L${218+e} ${250-e}V${300-e}`)})}function pp(n,e,t){n.translate(e<0?640:0,t<0?896:0),n.scale(e,t)}function Gr(n,e,t){let i=new Path2D;return i.arc(n,e,t,0,Math.PI*2),i}var Tf;function zg(){if(Tf)return Tf;let n=new Path2D(yS),e=new Path2D("M0 0H640V896H0Z M320 95L548 417L320 785L92 417Z");for(let t of[1,-1])for(let i of[1,-1])e.addPath(n,new DOMMatrix([t,0,0,i,t<0?640:0,i<0?896:0]));return Tf={clasps:n,cap:new Path2D(_S),exposed:e,lip:dp(8,14),rail:dp(29,31),traces:wS(),plates:[[new Path2D(MS),45],[new Path2D(bS),0],[new Path2D(SS),-45]]},Tf}function mp(n,e=!1){n.save(),n.lineJoin="round";let t=(l,c,h=0)=>{let[f,u]=xS[l],d=h==="contour"?255:Math.round((h+180)%180*254/180);return e?`rgb(${Math.round(c*255)},${d},${Math.round(f*255)})`:u};function i(l,c,h,f){n.fillStyle=t(c,h,f),n.fill(l)}function s(l,c,h,f,u){n.strokeStyle=t(h,f,u),n.lineWidth=c,n.stroke(l)}let r=zg(),a=new Path2D;a.rect(0,0,640,896),i(a,"mirror",.37,"contour");for(let[l,c,h,f]of[[2,14,"facet",.52],[4,14,"mirror",.68],[7,14,"mirror",.78],[12,14,"facet",.73],[14,15,"recess",.43],[15.5,16,"groove",.17],[20.5,18,"recess",.31],[22.5,22,"facet",.58],[25,27,"rail",.65],[33,35,"mirror",.59],[35,36,"groove",.25],[37,37,"pearl",.42]])i(dp(l,c),h,f,"contour");s(r.rail,4.2,"recess",.32,"contour"),s(r.rail,2.3,"trace",.61,"contour");for(let l of[1,-1])for(let c of[1,-1]){n.save(),pp(n,l,c);let h=l*c*45;for(let[v,g]of r.plates){let m=g*l*c;s(v,3.4,"recess",.28,m),s(v,1.9,"facet",.52,m),i(v,"satin",.47,m)}let f=new Path2D("M39 388L62 365V326L109 279V192L145 156H185L239 102H282L303 81");s(f,1.8,"recess",.3,h),s(f,.65,"facet",.41,h);for(let[v,g]of r.traces.entries()){let m=v===0?6.1:4.5;s(g,m,"recess",.24,h),s(g,m-1.65,"mirror",.53,h),s(g,m-2.65,"trace",.68,h);let S=v*8,M=Gr(218+S,300-S,3.5-v*.45);i(M,"recess",.3),s(M,1.6,"trace",.62,h)}let u=new Path2D;for(let v=0;v<23;v++){let g=138+v*9,m=v%5===0?6:3;u.moveTo(25,g),u.lineTo(25+m,g)}for(let v=0;v<17;v++){let g=140+v*8;u.moveTo(g,25),u.lineTo(g,v%4===0?31:28)}s(u,1.2,"etch",.39),s(r.clasps,4.8,"groove",.19,h),i(r.clasps,"mirror",.58,h),s(r.cap,3.4,"facet",.76,h),i(r.cap,"satin",.82,-h);let d=Gr(44,44,13.5);i(d,"groove",.16),s(d,1.8,"facet",.78),i(Gr(44,44,10.5),"rail",.56,h),s(Gr(44,44,7),1.4,"recess",.25);let p=new Path2D("M32 44H40 M48 44H56 M44 32V40 M44 48V56");s(p,1.55,"etch",.19),i(Gr(44,44,1.85),"facet",.8);for(let[v,g]of[[86,32],[32,86]])i(Gr(v,g,5.2),"groove",.18),i(Gr(v-.3,g-.5,3.4),"mirror",.62,h),s(new Path2D(`M${v-1.8} ${g+1.8}l3.6 -3.6`),1.45,"groove",.19);n.restore()}let o=new Path2D("M187 836L194 829H446L453 836L446 843H194Z");s(o,2.8,"recess",.28),i(o,"satin",.49),n.font='600 8px Consolas, "Liberation Mono", monospace',n.textAlign="center",n.textBaseline="middle",n.letterSpacing=".60px",n.fillStyle=t("etch",.24),n.fillText("UR // OPAL PRISM FOIL \xB7 LIMITED ARCHIVE",320,836.5),n.restore()}function Vg(n,e,t,i){let s=zg();n.save();let r=n.createConicGradient(i*.24+e*2.4+t,320,448);for(let[a,o]of[[0,"#cbd4e0"],[.12,"#73839b"],[.15,"#fefeff"],[.18,"#b5e3ef"],[.34,"#dae0e8"],[.65,"#78869b"],[.69,"#fffaff"],[.72,"#ead1df"],[1,"#cbd4e0"]])r.addColorStop(a,o);n.lineWidth=6,n.strokeStyle=r,n.stroke(s.lip),n.globalCompositeOperation="soft-light";for(let a of[1,-1])for(let o of[1,-1]){n.save(),pp(n,a,o);for(let[l,c]of[...s.plates,[s.cap,-45]]){let h=c/45,f=60+a*e*190+o*t*60,u=n.createLinearGradient(f-54,78-h*54,f+54,78+h*54);for(let[d,p]of[[0,"#f7faff00"],[.33,"#64738a95"],[.48,"#d0dbe5a8"],[.54,"#ffffffed"],[1,"#fafcff18"]])u.addColorStop(d,p);n.fillStyle=u,n.fill(l)}n.restore()}n.globalCompositeOperation="source-over",n.clip(s.exposed,"evenodd"),n.strokeStyle="#fff6f4",n.lineWidth=2,n.setLineDash([36,560]),n.lineDashOffset=-i*115,n.stroke(s.rail);for(let a of[1,-1])for(let o of[1,-1]){n.save(),pp(n,a,o),n.strokeStyle=a===o?"#c0efff":"#ffdae7",n.lineWidth=2.6,n.setLineDash([33,410]),n.lineDashOffset=28-i*100;for(let l of s.traces)n.stroke(l);n.restore()}n.restore()}var gp=new Map,or={start:48,span:480,stagger:.21,silverRate:.26,goldRate:.2},nn={valley:"#6d6354",face:"#ddd3c0",peak:"#fffdf7"},TS={pit:[.92,"#101010","#100e18"],etch:[.86,"#292929","#332e40"],plate:[.76,"#363636","#161321"],wing:[.64,"#484848","#201b2c"],satin:[.43,"#888888","#241f33"],lip:[.25,"#dddddd",nn.face],edge:[.18,"#eeeeee",nn.peak],trace:[.06,"#c3c3c3",nn.face]};function Ml(n,e,t,i,s){return new Path2D(`M${n+s} ${e}h${t-2*s}l${s} ${s}v${i-2*s}l-${s} ${s}h-${t-2*s}l-${s} -${s}v-${i-2*s}Z`)}function Ya(n,e,t){let i=new Path2D;return i.arc(n,e,t,0,Math.PI*2),i}function AS(n){if(gp.has(n))return gp.get(n);let e=n===3,t=[],i=new DOMMatrix,s=1;function r(h,f,u,d=0,p=0){let v=new Path2D;v.addPath(typeof h=="string"?new Path2D(h):h,i);let g=d==="rim"?255:Math.round((d*s+180)%180*254/180),[m,S,M]=TS[f],y=+(i.a<0)+2*+(i.d<0);t.push({path:v,width:p,finish:f,ink:e?M:S,axis:g,corner:y,data:`rgb(${Math.round(u*255)},${g},${Math.round(m*255)})`})}function a(h,f,u,d,p){r(Ml(h,h,640-h*2,896-h*2,f),d,p,"rim",u)}a(11,15,23,"pit",.16),a(8,15,14,"satin",.52),a(8,15,e?4:9,"lip",.75),a(4.5,15,1.8,"edge",.65),a(16,16,3.2,"etch",.27),a(e?27:23,24,e?15:10,"pit",.14),a(e?27:23,24,e?10:6.8,"satin",.48),a(e?27:23,24,e?3:4.2,e?"lip":"wing",.62),e&&(a(39,28,7.2,"pit",.2),a(39,28,4.3,"satin",.51),a(38,28,1.35,"edge",.66));function o(h,f,u,d){r(h,"pit",.17,d,5.4),r(h,"satin",u-.12,d,2.5),r(h,f,u,d)}function l(h,f,u){r(Ya(h,f,u+1.6),"pit",.14),r(Ya(h,f,u),"lip",.63),r(Ya(h,f,u*.75),"satin",.55,45),r(`M${h-u*.39} ${f}l${u*.2} -${u*.33}h${u*.38}l${u*.2} ${u*.33}l-${u*.2} ${u*.33}h-${u*.38}Z`,"pit",.19)}for(let h of[1,-1])for(let f of[1,-1]){if(s=h*f,i=new DOMMatrix([h,0,0,f,h<0?640:0,f<0?896:0]),e)o("M47 186V140L139 47H291L257 77H164L116 123H109Z","wing",.45,38),o("M47 267L76 228V168L106 140L91 207V276L71 299V356L47 382Z","plate",.42,-58),o("M45 389L72 361V292L90 273V342L80 378V411L64 431H45Z","wing",.46,67),r("M46 391L70 367V386L53 409H46Z","satin",.57,-54),r("M49 418L65 400V379","etch",.29,62,1.8),o("M177 99L203 82H256L287 51H316V80L279 118H199Z","satin",.57,14),r("M201 107H273L302 78","etch",.3,14,1.6),r("M56 161L148 69H190","lip",.6,45,1.4);else{o("M32 153V112L112 32H268L238 61H159L83 138V183L54 212V151Z","plate",.47,43),o("M33 231L89 175V146L143 92H207L183 117H156L114 159V206L70 250V320L33 358Z","wing",.44,-53),r("M34 233L88 179V186L40 236V347L34 354Z","satin",.51,-53),o("M33 371L72 331V282L89 265V325L72 349V404L55 424H33Z","plate",.45,70),r("M35 374L69 339V350L42 380V415H35Z","wing",.54,-70),r("M43 402L62 383 M43 393L62 374 M43 384L62 365","etch",.32,-45,2.4),o("M153 80L190 44H254L266 32H316V67L274 107H180Z","plate",.43,0),r("M157 80L191 46H250L244 52H194L165 82Z","wing",.5,-44);for(let d=0;d<5;d++){let p=212+d*11;r(`M${p} 87l9 -9`,"etch",.32,45,2.2)}r("M35 367L78 324V255L118 215","etch",.23,-53,2)}for(let d=0;d<2;d++){let p=d*11,v=e?`M${66+p} ${60-p}L${122+p} ${116-p}V${151-p}L${162+p} ${191-p}H${190+p}L${212+p} ${213-p}`:`M${55+p} 82V${120-p}L${101+p} ${166-p}V${195-p}L${144+p} ${238-p}H${177+p}L${194+p} ${255-p}`;r(v,"pit",.17,45,e?6.8:8),r(v,"satin",.43,45,e?4.85:5.7),r(v,"trace",.7,45,e?2.65:3.1);let g=(e?212:194)+p,m=(e?213:255)-p;r(Ya(g,m,4.8),"pit",.19),r(Ya(g,m,3.25),"trace",.62),r(Ya(g,m,1.35),"etch",.26)}let u=new Path2D;for(let d=0;d<(e?18:5);d++){let p=(e?144:147)+d*(e?6:12);u.moveTo(p,e?25:20),u.lineTo(p+(e?2:4),e?29:26)}r(u,"pit",.23,45,e?1.2:2.5),e?(o("M15 45L45 15H113L126 29L106 49L85 53L53 85L49 106L29 126L15 113Z","satin",.71,38),r("M18 108V46L46 18H111","lip",.82,-45,2.1),r("M34 96L46 80L81 45L98 33L108 33L90 47L49 89L39 107Z","wing",.51,65),r("M72 35L90 31 M35 72L31 90","edge",.81,45,1.6),l(52,52,6.5),r("M62 42L75 29 M42 62L29 75","pit",.23,-45,2)):(o("M15 37L37 15H95L108 27L86 49H67L49 67V86L27 108L15 95Z","satin",.69,45),r("M19 39L39 19H91L85 25H43L25 43V83L19 90Z","lip",.79,-45),r("M59 33H83 M33 59V83","etch",.29,0,3.3),l(40,40,10.2))}if(i=new DOMMatrix,s=1,e)r("M144 832H198 M442 832H496","etch",.27,0,1.6),r("M159 832H197 M443 832H481","edge",.4,0,.9);else{let h=Ml(157,817,326,38,8);o(h,"satin",.56,0),r(Ml(161,820,318,32,6),"lip",.65),r("M178 845H280 M360 845H462","etch",.33,0,1.05),l(168,836,3.5),l(472,836,3.5)}let c={cuts:t,title:e?"SSR // IMPERIAL RELIEF FOIL":"SR // OPTICAL DISC EDITION"};return gp.set(n,c),c}function Af(n,e,t,i){t?(n.strokeStyle=i,n.lineWidth=t,n.stroke(e)):(n.fillStyle=i,n.fill(e))}function Ef(n,e,t=!1,i=null){let{cuts:s,title:r}=AS(e);n.save(),n.lineJoin="round";for(let a of s)Af(n,a.path,a.width,t?a.data:a.ink),i&&i(a);n.font='600 12px Consolas, "Liberation Mono", monospace',n.textAlign="center",n.textBaseline="middle",n.letterSpacing="1.0px",n.fillStyle=t?"rgb(160,0,230)":e===2?"#292929":nn.face,n.fillText(r,320,832),n.restore()}function Hg(n,e,t,i,s){let r=e===2,a=t*2.2-i*1.3+.08*Math.sin(s*.65),o=n.createConicGradient(a,320,448);for(let[g,m,S]of[[0,"#484848",nn.valley],[.13,"#dddddd",nn.face],[.18,"#ffffff",nn.peak],[.27,"#535353",nn.valley],[.54,"#acacac",nn.face],[.66,"#ffffff",nn.peak],[.82,"#454545",nn.valley],[1,"#484848",nn.valley]])o.addColorStop(g,r?m:S);let{start:l,span:c,stagger:h,silverRate:f,goldRate:u}=or,d=Array.from({length:4},(g,m)=>{let S=(s*(r?f:u)+m*h)%1,M=l+c*(r?S:1-S),y=r?1:-1,E=(M-62*y)/2,b=(M+34*y)/2,w=m%2===1,C=m>=2,_=n.createLinearGradient(w?640-E:E,C?896-E:E,w?640-b:b,C?896-b:b);return _.addColorStop(0,"transparent"),_.addColorStop(.39,r?"#d8d8d84d":"#ddd3c069"),_.addColorStop(.65,r?"#ffffff":nn.peak),_.addColorStop(1,"transparent"),_}),p=new Map,v=n.globalAlpha;Ef(n,e,!1,g=>{if(g.finish==="lip"||g.finish==="trace"||g.finish==="edge")n.globalAlpha=.56*v,Af(n,g.path,g.width,o),g.finish==="trace"&&(n.globalAlpha=.91*v,Af(n,g.path,g.width,d[g.corner]));else if(["plate","wing","satin"].includes(g.finish)){if(!p.has(g.axis)){let m=g.axis*Math.PI/254,S=Math.cos(m)*208,M=Math.sin(m)*208,y=n.createLinearGradient(320+(a-1)*S,448+(a-1)*M,320+(a+1)*S,448+(a+1)*M);for(let[E,b]of[[0,"#00000028"],[.29,"#00000052"],[.48,"#ffffff4d"],[.57,"#ffffff12"],[1,"#00000026"]])y.addColorStop(E,b);p.set(g.axis,y)}r||(n.globalAlpha=.31*v),Af(n,g.path,g.width,p.get(g.axis))}n.globalAlpha=v})}function Gg(n,e,t){n.strokeStyle=t,n.lineWidth=1.8,n.stroke(Ml(8,8,624,880,15)),e===2&&n.stroke(Ml(158,818,324,36,8))}var Ni=320,Pi=434,Wr=44,is=199,Wg=4.25,Cf=2*Math.PI,bl;function vp(){if(!bl){bl=new Path2D;for(let n=Wr;n<=is;n+=Wg)bl.moveTo(Ni+n,Pi),bl.arc(Ni,Pi,n,0,Cf)}return bl}function Xg(n){n.save(),n.globalAlpha*=.79;let e=n.createRadialGradient(Ni,Pi,Wr,Ni,Pi,is);e.addColorStop(0,"#15181e"),e.addColorStop(.86,"#21262e"),e.addColorStop(1,"#12151a"),n.beginPath(),n.arc(Ni,Pi,is,0,Cf),n.fillStyle=e,n.fill(),n.strokeStyle="#69707c",n.lineWidth=1,n.stroke(),n.strokeStyle="#424853",n.lineWidth=.8,n.stroke(vp()),n.restore(),n.save();let t=n.createLinearGradient(122,465,218,607);t.addColorStop(0,"#8c9bad00"),t.addColorStop(.38,"#b3becb"),t.addColorStop(.6,"#81909d"),t.addColorStop(1,"#8c9bad00"),n.strokeStyle=t,n.lineWidth=2.8,n.beginPath(),n.arc(Ni,Pi,is,.65*Math.PI,.96*Math.PI),n.stroke(),n.restore()}function qg(n,e,t,i,s){let r=.37+e*2.4-t*1.65+.17*i;n.save(),n.beginPath(),n.arc(Ni,Pi,is,0,Cf),n.moveTo(Ni+Wr,Pi),n.arc(Ni,Pi,Wr,0,Cf),n.clip("evenodd");let a=n.globalAlpha;n.globalAlpha=a*.46;let o=n.createConicGradient(-r,Ni,Pi);for(let l of[0,.5])for(let[c,h]of[[0,"#e4e8ef86"],[.022,"#d3d7dd48"],[.09,"#ffffff00"],[.41,"#ffffff00"],[.478,"#d3d7dd48"],[.5,"#e4e8ef86"]])o.addColorStop(l+c,h);if(n.fillStyle=o,n.fillRect(Ni-is,Pi-is,is*2,is*2),n.strokeStyle=o,n.lineWidth=1.3,n.stroke(vp()),s>0){ys(n,640,896,s);let l=n.createConicGradient(-r,Ni,Pi);for(let c of[0,.5])for(let[h,f]of[[0,"#ffffff00"],[.018,"#ffcbe6"],[.04,"#9de5eb"],[.055,"#f7deb1"],[.076,"#c6b3ee"],[.1,"#ffffff00"],[.4,"#ffffff00"],[.424,"#c6b3ee"],[.445,"#f7deb1"],[.46,"#9de5eb"],[.482,"#ffcbe6"],[.5,"#ffffff00"]])l.addColorStop(c+h,f);n.strokeStyle=l,n.globalAlpha=a*.56,n.stroke(vp())}n.restore()}var Yg=`
// q is in card widths, centered on the disc. The logo mask excludes the raised silver ink.
vec3 srBackFinish(vec3 ink, vec4 m, vec2 uv, float rake, float brush, float relief) {
  vec2 q=(uv-vec2(.5,${1-Pi/896}))*vec2(1.,1.4);
  float r=length(q), px=r*640.;
  vec2 radial=q/max(r,.00001);
  float axis=.37+dot(uTilt,vec2(2.4,-1.65))+.17*uTime;
  float incidence=abs(dot(radial,vec2(cos(axis),sin(axis))));
  float fan=pow(incidence,10.), peak=pow(incidence,66.);
  float trackPhase=(px-${Wr}.)*TAU/${Wg};
  float groove=.5+.5*cos(trackPhase)*(1.-smoothstep(1.,3.14,fwidth(trackPhase)));
  float disc=smoothstep(${Wr-1}.,${Wr+2}.,px)*(1.-smoothstep(${is-2}.,${is}.,px))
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
`;var xp=new WeakMap,Sl=new WeakMap;function ES(n){if(Sl.has(n))return Sl.get(n);let e=document.createElement("canvas"),t=Math.min(1,1024/Math.max(n.width,n.height)),i=e.width=Math.max(1,Math.round(n.width*t)),s=e.height=Math.max(1,Math.round(n.height*t)),r=e.getContext("2d",{willReadFrequently:!0});r.drawImage(n,0,0,i,s);let a=r.getImageData(0,0,i,s),o=a.data,l=new Int32Array(i*s),c=0,h=0,f=0;function u(p){let v=p*4;o[v+3]!==255||Math.min(o[v],o[v+1],o[v+2])<232||(o[v+3]=0,l[c++]=p)}function d(p){h++,o[p*4+3]<255?f++:u(p)}for(let p=0;p<i;p++)d(p),s>1&&d((s-1)*i+p);for(let p=1;p<s-1;p++)d(p*i),i>1&&d(p*i+i-1);if(f||c*2<h)return Sl.set(n,n),n;for(let p=0;p<c;p++){let v=l[p],g=v%i;g>0&&u(v-1),g+1<i&&u(v+1),v>=i&&u(v-i),v+i<i*s&&u(v+i)}return c===l.length?(Sl.set(n,n),n):(r.putImageData(a,0,0),Sl.set(n,e),e)}function wl(n,e=!1){if(!n?.width)return null;if(e&&(n=ES(n)),xp.has(n))return xp.get(n);let t=Math.min(1,320/Math.max(n.width,n.height)),i=document.createElement("canvas"),s=i.width=Math.max(1,Math.round(n.width*t)),r=i.height=Math.max(1,Math.round(n.height*t)),a=i.getContext("2d",{willReadFrequently:!0});a.drawImage(n,0,0,s,r);let l=a.getImageData(0,0,s,r).data,c=0;for(let E=3;E<l.length;E+=52)l[E]<48&&c++;let h=c>s*r/13*.015,f=s,u=-1,d=r,p=-1,v=new Map;for(let E=0;E<r;E++)for(let b=0;b<s;b++){let w=(E*s+b)*4;if(l[w+3]<110)continue;f=Math.min(f,b),u=Math.max(u,b),d=Math.min(d,E),p=Math.max(p,E);let C=l[w],_=l[w+1],x=l[w+2],R=Math.max(C,_,x)-Math.min(C,_,x);if(R<28||Math.max(C,_,x)<55)continue;let L=(C>>5)*64+(_>>5)*8+(x>>5),U=v.get(L)||[0,0,0,0,0];U[0]+=R*R,U[1]+=C,U[2]+=_,U[3]+=x,U[4]++,v.set(L,U)}let g=[...v.values()].sort((E,b)=>b[0]-E[0])[0],m=g?"#"+g.slice(1,4).map(E=>Math.round(E/g[4]).toString(16).padStart(2,"0")).join(""):"",S=Math.floor(Math.max(0,f-1)*n.width/s),M=Math.floor(Math.max(0,d-1)*n.height/r),y=u<0?null:{image:n,transparent:h,accent:m,x:S,y:M,w:Math.ceil(Math.min(s,u+2)*n.width/s)-S,h:Math.ceil(Math.min(r,p+2)*n.height/r)-M};return xp.set(n,y),y}function yp(n,e,t,i,s,r,a,o,l,c){n.imageSmoothingQuality="high",n.drawImage(e.image,t,i,s,r,a,o,l,c)}function _p(n,e,t,i,s,r){let a=e.image,o=Math.max(s/a.width,r/a.height),l=s/o,c=r/o;yp(n,e,Math.max(0,(a.width-l)/2),Math.max(0,(a.height-c)*.035),l,c,t,i,s,r)}function $g(n,e,t,i,s,r){let a=Math.min(Math.max(s/e.w,r/e.h),s*1.17/e.w),o=e.w*a;yp(n,e,e.x,e.y,e.w,e.h,t+(s-o)/2,i,o,e.h*a)}function Mp(n,e,t,i,s,r){if(!e)return;let a=e.transparent?Math.min(e.h,e.w*1.86):e.h,o=Math.min(s/e.w,r/a),l=e.w*o,c=a*o;yp(n,e,e.x,e.y,e.w,a,t+(s-l)/2,i+Math.min(r*.11,(r-c)/2),l,c)}var Kg={saber:"M-112 85L71 -100L112 -118L96 -74L-85 110ZM-90 50L-49 91",caster:"M0 -120L69 -24L0 33L-69 -24ZM0 33V116M-97 11L-72 60L-27 78M97 11L72 60L27 78",shielder:"M0 -116L102 -76L84 27L48 83L0 119L-48 83L-84 27L-102 -76ZM0 -84V81",ranger:"M-104 -76Q72 -85 89 101L8 5ZM-75 89L90 -77M42 -73L96 -84L85 -32",ex:"M0 -118L112 -13L0 119L-112 -13ZM-112 -13H112M0 -118L-38 -13L0 119L38 -13Z"};function _s(n,e,t,i){n.strokeStyle=t,n.lineWidth=i,n.stroke(new Path2D(e))}function Rf(n){let e=document.createElement("canvas");e.width=e.height=96;let t=e.getContext("2d"),i=t.createImageData(96,96),s=314159;for(let r=0;r<96;r++)for(let a=0;a<96;a++){s=Math.imul(s,1664525)+1013904223>>>0;let o=(r*96+a)*4,l=s>>>31?255:0;i.data[o]=i.data[o+1]=i.data[o+2]=l,i.data[o+3]=2+(s>>>26)*.19+((a+r)%8<2?3:0)}return t.putImageData(i,0,0),n.createPattern(e,"repeat")}function Pf(n,e,t,i,s){n.fillStyle=s,n.beginPath();for(let r=0;r<i;r+=7)for(let a=r%14?3.5:0;a<=640;a+=7){let o=1-Math.abs(r+.71*a-e)/t;if(o<=.04)continue;let l=2.1*Math.sqrt(o);n.moveTo(a+l,r),n.arc(a,r,l,0,Math.PI*2)}n.fill()}function CS(n,e,t){n.fillStyle="#2f333d",n.fill(new Path2D("M0 380L190 245H230L0 408Z M640 106L548 170H495L640 69Z")),Pf(n,518,95,608,"#626872"),_s(n,"M32 134V463L51 482 M607 128V189 M607 405V485L587 505 M40 477L120 420 M533 177L601 129","#636a76",1),n.beginPath();for(let i=0;i<34;i++){let s=151+i*9;n.moveTo(32,s),n.lineTo(32+(i%5===0?12:4),s)}n.stroke(),n.save(),n.translate(607,204),n.rotate(Math.PI/2),n.font="600 13px Consolas, monospace",n.textAlign="left",n.fillStyle="#a2a8b1",n.fillText("ARCHIVE // UNIT-"+String(e.seriesId||1).padStart(2,"0"),0,0),n.restore();for(let[i,s]of[[32,120],[603,505],[100,500]])_s(n,`M${i-7} ${s}h14 M${i} ${s-7}v14`,"#9298a3",1);n.globalAlpha=.58,n.fillStyle=t,n.fillRect(0,0,640,612)}function Zg(n){n.save(),n.strokeStyle="#424751",n.lineWidth=1,n.strokeRect(3.5,3.5,633,889),n.strokeRect(6.5,6.5,627,883),_s(n,"M259 39l9 -13 M267 39l9 -13 M275 39l9 -13","#454953",2.3),n.setLineDash([2,5]),_s(n,"M18 606H165L210 576H533L565 552H622","#a2a6ad",1.2),n.restore()}function Jg(n,e,t,i){let s=n.createLinearGradient(42,0,555,612);if(s.addColorStop(0,t?"#1e2632":"#23262d"),s.addColorStop(1,t?"#12171f":"#16181e"),n.fillStyle=s,n.fillRect(0,0,640,896),n.save(),n.beginPath(),n.rect(0,0,640,601),n.clip(),t===0)CS(n,e,i);else{n.strokeStyle="#a9bfd214",n.lineWidth=.85,n.beginPath();for(let r=-624;r<1264;r+=16)n.moveTo(r,0),n.lineTo(r+444,612),n.moveTo(r,0),n.lineTo(r-444,612);n.stroke(),n.translate(247,284),n.scale(2.06,2.06),n.globalAlpha=.12,n.lineJoin="bevel",_s(n,Kg[e.classId]||Kg.ex,"#c6d7ed",10)}n.restore()}var RS="M0 601H167L210 572H535L565 547H640V805H0Z",PS="M510 12H624L607 72H493Z";function jg(n,e){let t=new Path2D(RS);if(n.fillStyle=e?"#151a22":"#0b0b0c",n.fill(t),!!e){n.save(),n.clip(t),n.beginPath();for(let i=-190;i<850;i+=5)n.moveTo(i,543),n.lineTo(i-165,805);n.lineWidth=.8,n.strokeStyle="#bfcfe00c",n.stroke(),n.restore()}}function If(n,e){n.save(),n.lineJoin="bevel",_s(n,"M10 113V79L18 71H276 M319 10H460L476 25 M630 112V523L617 536 M10 545V574L21 585H156 M12 691V773L22 783 M627 684V779L600 806H550",e,1.7),_s(n,PS,e,2.1),n.fillStyle=e,n.font="900 46px Bahnschrift, Arial, sans-serif",n.textAlign="center",n.textBaseline="alphabetic",n.fillText("R",559,59),_s(n,"M36 608H110L100 671H25Z",e,1.6),_s(n,"M0 597H167L210 568H536L565 543H640 M34 684H88 M320 811V823 M320 854V869",e,2.3);for(let t=0;t<8;t++){let i=537+t*8;_s(n,`M${i} 678l-3 ${t%3?5:9}`,e,1.4)}n.restore()}function Lf(n,e){e.transparent?_p(n,e,0,19,640,597):_p(n,e,58,92,524,490)}function Qg(n,e,t){let i=n.getContext("2d");i.save(),i.scale(n.width/640,n.height/896),i.clearRect(0,0,640,896),i.fillStyle="#fff",t||(i.fill(new Path2D("M0 66H286L311 0H493L461 99H640V539H564L537 563H209L166 592H0Z")),i.globalCompositeOperation="destination-out",e?Lf(i,e):i.fillRect(166,230,304,177),i.globalCompositeOperation="source-over"),i.strokeStyle="#fff",i.lineWidth=7,i.strokeRect(3.5,3.5,633,889),i.restore()}function bp(n,e,t,i){let s=n.getContext("2d");s.save(),s.scale(n.width/640,n.height/896),s.clearRect(0,0,640,896),e?.transparent&&!t&&(s.save(),s.clip(new Path2D("M0 66H286L311 0H493L461 99H640V539H564L537 563H209L166 592H0Z")),Lf(s,e),s.globalCompositeOperation="source-in",s.fillStyle="#000",s.fillRect(0,0,640,896),s.restore()),i&&If(s,"#00ff00"),s.restore()}function e1(n,e,t){let i=580+t,s=e.getContext("2d");s.setTransform(e.width/640,0,0,e.height/896,0,0),s.clearRect(0,0,640,896),s.drawImage(n,0,0,640,896),s.globalCompositeOperation="source-in";let r=s.createLinearGradient(i-92,315,i+90,223);for(let[o,l]of[[0,"#eaf5ff00"],[.35,"#eaf5ff0c"],[.5,"#eff8ff4c"],[.57,"#eaf5ff21"],[1,"#eaf5ff00"]])r.addColorStop(o,l);s.fillStyle=r,s.fillRect(0,0,640,896),s.globalCompositeOperation="source-over";let a=s.createLinearGradient(i-380,310,i+20,108);for(let[o,l]of[[0,"#657487"],[.31,"#99a8bb"],[.48,"#f4f8ff"],[.54,"#ccd6e1"],[.78,"#586476"],[1,"#95a3b7"]])a.addColorStop(o,l);If(s,a)}var IS=25.6.toFixed(1),Df=`
vec3 archiveFoil(vec3 ink, vec2 uv, vec2 tilt, float coverage, float strength) {
  vec2 paper = uv * vec2(1.,1.4);
  vec2 grid = vec2(paper.x + paper.y, paper.x - paper.y) * ${IS};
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
`;function Uf(n,e,t,i=!1){n.save();let s=320+(e*.93-t*.46)*640/.81,r=n.createLinearGradient(s-156,522,s+156,354);for(let[a,o]of[[0,"#bfcedc30"],[.24,"#c8cedb48"],[.48,"#e5dcee91"],[.59,"#deedf58a"],[.78,"#d1dfeb48"],[1,"#c7cfdd30"]])r.addColorStop(a,o);n.globalAlpha*=i?.52:.85,n.strokeStyle=r,n.lineWidth=1.65,n.beginPath();for(let a=-900;a<1550;a+=25)n.moveTo(a,0),n.lineTo(a+896,896),n.moveTo(a,0),n.lineTo(a-896,896);n.stroke();for(let a=0;a<70;a++){let o=(a*281+37)%640,l=(a*157+a*a*3+19)%896,c=(o/640-.5)*.81+(.5-l/896)*.62-e*.93+t*.46,h=Math.exp(-c*c/.042);if(h<.08)continue;n.fillStyle=`rgba(231,237,249,${.2+.59*h})`;let f=1.4+a%5*.43;n.beginPath(),n.moveTo(o,l-f*1.6),n.lineTo(o+f*.3,l-f*.3),n.lineTo(o+f,l),n.lineTo(o+f*.3,l+f*.3),n.lineTo(o,l+f*1.6),n.lineTo(o-f*.3,l+f*.3),n.lineTo(o-f,l),n.lineTo(o-f*.3,l-f*.3),n.closePath(),n.fill()}n.restore()}var xn=640,Rn=896,lr=[[126,446,234,307,372,307,344,342,253,342,180,436,232,436,300,350,350,350,264,460,140,460],[285,516,375,400,501,400,516,416,407,557,269,557,296,522,387,522,463,424,409,424,336,516],[198,490,212,472,427,374,414,392]],Nf=[38,94,94,38,525,38,602,115,602,790,535,858,116,858,38,780];function $t(n,e,t,i,s=1){n.beginPath(),n.moveTo(e[0],e[1]);for(let r=2;r<e.length;r+=2)n.lineTo(e[r],e[r+1]);n.closePath(),t&&(n.fillStyle=t,n.fill()),i&&(n.strokeStyle=i,n.lineWidth=s,n.stroke())}function si(n,e,t,i=1){if(t){n.beginPath(),n.moveTo(e[0],e[1]);for(let s=2;s<e.length;s+=2)n.lineTo(e[s],e[s+1]);n.lineWidth=i,n.strokeStyle=t,n.stroke()}}function n1(n,e){n.save();for(let[t,i]of[[44,45],[596,45],[44,851],[596,851]])n.strokeStyle=e,n.lineWidth=1.5,n.beginPath(),n.arc(t,i,7,0,2*Math.PI),n.stroke(),si(n,[t-13,i,t+13,i],e),si(n,[t,i-13,t,i+13],e);n.restore()}function LS(n){return[58+n,308,58+n,202+n,135+n,125+n,301+n,125+n,329+n,97+n]}var di=[["#20262b","#2c343b","#424a50","#586269"],["#29323b","#43515b","#667480","#96a7b1"],["#5b6575","#9da5b2","#dce3ee","#ffffff"],["#100d18",nn.valley,nn.face,nn.peak],["#6d7892","#adb7c9","#e2e6ed","#fffdf6"]],DS=[["#30363d","#151a20","#222930","#101419"],["#202020","#1b1b1b","#161616","#101010"],["#1a122b","#0d0916","#181124","#100c18"],["#f2f5fc","#eff2fa","#e1e6ef","#d1d9e8"]],t1=[.8,.84,.6,.49,.39];function cr(n,e){n.translate(320,434),n.scale(t1[e],t1[e]),n.translate(-320,-434)}function Xr(n,e,t){if(e===2)return;let[i,s,r,a]=t;if(e===3){for(let o of[-1,1]){n.save(),n.translate(320,0),n.scale(o,1),$t(n,[10,178,174,231,238,303,204,408,181,355,207,308,152,255,10,208],s,r,2),$t(n,[15,180,175,232,235,302,218,305,164,249,15,198],r),$t(n,[175,240,222,294,203,295,164,250],a),$t(n,[220,438,195,560,135,618,8,707,36,649,149,557,181,494],s,r,2),$t(n,[195,554,188,573,12,707,73,638],r),si(n,[228,434,206,560,135,631,13,716],a,2.5);for(let l=0;l<4;l++){let c=125+10*l,h=270+l*4;si(n,[c,h,c+7,h+11],a,2)}n.restore()}return}for(let o of[-1,1]){n.save(),n.translate(320,0),n.scale(o,1),$t(n,[0,95,107,263,62,333,0,257],o>0?r:s,r,2),$t(n,[0,95,63,333,0,257],o>0?s:i),$t(n,[117,258,228,417,146,502,97,414,65,338],o>0?i:s,r,2),$t(n,[117,258,227,417,188,430,158,361],r),$t(n,[193,445,232,425,104,633,67,599],s,r,2),$t(n,[98,639,0,785,0,598,56,560],o>0?s:r,r,2),$t(n,[65,607,0,785,6,660],o>0?i:s),$t(n,[188,268,273,379,247,396,218,329],s,r,2),$t(n,[231,525,253,495,210,595,175,627],s,r,1.5),si(n,[0,95,106,263,164,340],a,3),si(n,[228,431,103,636,0,785],a,2);for(let l=1;l<8;l++){let c=10*l;si(n,[1,111+c*1.5,c*.65,212+c],r,1.1)}n.restore()}}function i1(n,e=0,t=0){let i=n.createRadialGradient(320-e*48,434-t*48,12,320,434,300);i.addColorStop(0,"#b2bdd4"),i.addColorStop(1,"#cbd4e4"),Bf(n,4,i),n.save(),n.clip();for(let[s,r]of[[21,"#4351720b"],[12,"#43517213"],[5,"#43517220"]])n.strokeStyle=r,n.lineWidth=s,n.stroke();n.restore()}function wp(n,e,t=0,i=0){$t(n,Nf,null,e||"#606875",2.4),n.save(),n.translate(320,448),n.scale(.974,.981),n.translate(-320,-448),$t(n,Nf,null,e||"#424955",1.4),n.restore(),n1(n,e||"#8a929d"),n.save(),cr(n,0);for(let[s,r]of lr.entries())e||(n.save(),n.translate(-1.1+t*1.6,-1.8-i*1.6),$t(n,r,"#0d1015","#14171c",2),n.restore()),$t(n,r,e||["#838d9c","#78828f","#8a93a2"][s]);n.restore(),n.textAlign="center",n.textBaseline="alphabetic",n.font="600 17px Consolas, monospace",n.fillStyle=e||"#a1a8b3",n.fillText("N // STANDARD ARCHIVE",320,788);for(let s=0;s<29;s++)n.fillRect(265+s*3.8,801,s%3===0?2.2:1.1,s%5===0?12:8)}function Al(n,e,t){if(!e)return wp(n,t);$t(n,Nf,null,t,e?2.5:2),n1(n,t),n.save(),cr(n,e);for(let i of lr)$t(n,i,t);n.restore(),n.textAlign="center",n.textBaseline="alphabetic",n.font="600 15px Consolas, monospace",n.fillStyle=t,n.fillText("R // TITANIUM EDITION",320,806)}function US(n,e){if(!e){n.fillStyle="#1b1e24",n.fillRect(0,0,xn,Rn),$t(n,[0,0,478,0,0,335],"#262a33"),$t(n,[640,466,640,896,68,896],"#262a33"),Pf(n,321,42,338,"#464d58"),Pf(n,924,46,896,"#383e49");for(let s=0;s<5;s++){let r=109+s*11;si(n,[r,78,r+10,63],"#737c89",3),si(n,[665-r,764,655-r,779],"#737c89",3)}n.save(),n.globalAlpha=.58,n.fillStyle=Rf(n),n.fillRect(0,0,xn,Rn),n.restore(),wp(n);return}let t=n.createLinearGradient(32,32,586,850);if(t.addColorStop(0,"#232a35"),t.addColorStop(1,"#151a22"),n.fillStyle=t,n.fillRect(0,0,xn,Rn),e){n.save(),n.transform(1,-.09,0,1,0,0);let s=71243;for(let r=0;r<960;r+=1.7){s=Math.imul(s,1664525)+1013904223>>>0;let a=(s>>>18)%930-270;n.fillStyle=s&256?"#d0e0f415":"#03060b4d",n.fillRect(a,r,65+(s>>>6)%520,.78)}n.restore()}n.save(),n.translate(.8,1.1),Al(n,e,"#090e14"),n.translate(-1.6,-2.2),Al(n,e,"#4f5d6e"),n.restore();let i=n.createLinearGradient(142,190,498,640);for(let[s,r]of[[0,"#596679"],[.37,"#8e9eaf"],[.5,"#c1ccd8"],[.64,"#728194"],[1,"#536073"]])i.addColorStop(s,r);Al(n,e,i)}function s1(n,e){if(n.save(),e<2){US(n,e),n.restore();return}let t=e===2||e===4?n.createRadialGradient(320,420,16,320,448,547):n.createLinearGradient(30,0,585,Rn),i=DS[Math.max(0,e-1)];t.addColorStop(0,i[0]),t.addColorStop(.28,i[1]),t.addColorStop(.65,i[2]),t.addColorStop(1,i[3]),n.fillStyle=t,n.fillRect(0,0,xn,Rn),n.save(),e===4?mp(n):(Ef(n,e),e===2&&Xg(n)),n.restore(),Xr(n,e,di[e]),e===4&&i1(n),Sp(n,e),n.restore()}function Sp(n,e){let t=e>=2;n.save(),cr(n,e);let i=n.createLinearGradient(110,270,477,578);i.addColorStop(0,t?di[e][2]:"#56606a"),i.addColorStop(.35,t?di[e][0]:"#323b44"),i.addColorStop(.52,t?di[e][3]:di[e][2]),i.addColorStop(.7,t?di[e][1]:"#38414b"),i.addColorStop(1,t?di[e][0]:"#252d35");for(let r of lr)n.save(),n.translate(1.5,4),$t(n,r,t?di[e][0]:"#090c10",t?di[e][0]:"#0e1318",2),n.restore(),$t(n,r,i,di[e][2],1.7);let s=t?di[e][3]:e===1?"#798590":"#565f69";si(n,[126,446,234,307,370,307],s,2.5),si(n,[516,416,407,557,271,557],s,2),e>=2&&(si(n,[218,326,234,307,279,307],e===2?di[2][3]:e===4?"#efdfc9":nn.peak,2),si(n,[449,502,407,557,375,557],e===2?di[2][2]:e===4?"#c8d8e8":nn.face,1.5)),n.restore()}function Bf(n,e,t){e===3?$t(n,[320,207,466,259,522,315,492,493,463,555,320,662,177,555,148,493,118,315,174,259],t):e===4&&$t(n,[320,137,523,434,320,731,117,434],t)}function r1(n){let e=n===3?1536:768,t=Math.round(e*Rn/xn),i=document.createElement("canvas");i.width=e,i.height=t;let s=i.getContext("2d",{willReadFrequently:!0,alpha:!1});s.scale(e/xn,t/Rn);let r=new Uint8Array(e*t*4);function a(o,l){s.fillStyle="#000",s.fillRect(0,0,xn,Rn),l();let c=s.getImageData(0,0,e,t).data;for(let h=0;h<c.length;h+=4)r[h+o]=c[h]}return a(0,()=>{if(n<2)return Al(s,n,"#fff");n!==2&&n!==3&&$t(s,Nf,null,"#767676",3),Xr(s,n,["#383838","#666666","#979797","#b4b4b4"]),s.save(),cr(s,n);for(let o of lr)$t(s,o,"#fff","#eee",1.7);s.restore()}),n===4&&(a(1,()=>si(s,LS(0),"#fff",1.3)),a(2,()=>{s.save(),cr(s,4);for(let o of lr)$t(s,o,"#fff");s.restore()})),n===3&&a(2,()=>{let o=s.createLinearGradient(30,200,610,695);for(let[l,c]of[[0,"#acacac"],[.42,"#565656"],[.67,"#484848"],[1,"#a0a0a0"]])o.addColorStop(l,c);s.fillStyle=o,s.fillRect(0,0,xn,Rn),Xr(s,n,["#666","#888","#bdbdbd","#aaa"])}),n>=3&&a(3,()=>Bf(s,n,"#fff")),{data:r,width:e,height:t}}function a1(n){let e=document.createElement("canvas");e.width=n===3?1280:960,e.height=e.width*Rn/xn;let t=e.getContext("2d",{willReadFrequently:!0});t.scale(e.width/xn,e.height/Rn),Ef(t,n,!0),t.globalCompositeOperation="destination-out",Xr(t,n,["#fff","#fff","#fff","#fff"]),n===3?Bf(t,n,"#fff"):(t.beginPath(),t.arc(320,434,199,0,2*Math.PI),t.fillStyle="#fff",t.fill());let{data:i,width:s,height:r}=t.getImageData(0,0,e.width,e.height);return{data:new Uint8Array(i.buffer),width:s,height:r}}function o1(){let n=document.createElement("canvas");n.width=960,n.height=1344;let e=n.getContext("2d",{willReadFrequently:!0});e.scale(n.width/xn,n.height/Rn),mp(e,!0),e.globalCompositeOperation="destination-out",Xr(e,4,["#fff","#fff","#fff","#fff"]),$t(e,[320,124,533,434,320,744,107,434],"#fff");let{data:t,width:i,height:s}=e.getImageData(0,0,n.width,n.height);return{data:new Uint8Array(t.buffer),width:i,height:s}}var Ff,kf;function FS(n,e,t,i){if(!Ff){Ff=new Path2D,kf=new Path2D;let c=293,h=()=>(c=Math.imul(c,1664525)+1013904223>>>0)/4294967296;for(let f=0;f<Rn;f+=6)for(let u=0;u<xn;u+=6){if(h()<.4)continue;let d=u+h()*5,p=f+h()*5;Ff.rect(d,p,.48+h()*.42,.65)}for(let f=-xn;f<Rn+xn;f+=3.4)kf.moveTo(0,f),kf.lineTo(xn,f+xn*.66)}n.save(),n.beginPath(),n.rect(0,0,xn,Rn),n.moveTo(320,95),n.lineTo(548,417),n.lineTo(320,785),n.lineTo(92,417),n.closePath(),n.clip("evenodd");let s=.72/xn,r=-.68/Rn,a=s*s+r*r,o=.02+.85*e-.38*t+.1*Math.sin(i*.65),l=n.createLinearGradient((o-.54)*s/a,(o-.54)*r/a,(o+.54)*s/a,(o+.54)*r/a);for(let c=0;c<=24;c++){let h=(c/24-.5)*1.08,f=.13*Math.exp(-((h/.22)**2))+.1*Math.exp(-(((h+.027)/.085)**2));l.addColorStop(c/24,"rgba("+(h<0?"213,234,255":"255,231,239")+","+f+")")}n.fillStyle=l,n.fillRect(0,0,xn,Rn),n.strokeStyle=l,n.lineWidth=.5,n.stroke(kf),n.fill(Ff),n.restore()}function kS(n,e,t,i){n.save();for(let[s,r,a]of up){let o=.71*(s/xn-r/Rn),l=o-.76*e+.43*t-.085*Math.sin(i*.57),c=o-.86*e+.46*t-.065*Math.sin(i*.51),f=Math.max(Math.exp(-((c/.088)**2)),Math.exp(-(((l+.037)/.095)**2)),.79*Math.exp(-(((l-.208)/.059)**2)))**3*(.44+.56*Math.min(1,Math.hypot(e,t)*3));if(!(f<.02)){n.save(),n.translate(s,r);for(let[u,d,p]of[[0,a,f],[Math.PI/4,a*.42,f*.45]])n.save(),n.rotate(u),n.globalAlpha=p,$t(n,[0,-d,.65,-.65,d,0,.65,.65,0,d,-.65,.65,-d,0,-.65,-.65],"#fffffc"),n.restore();n.restore()}}n.restore()}var Tl;function NS(n,e,t,i){if(!Tl){Tl=Array.from({length:16},()=>new Path2D);let a=21973,o=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296,l=Array.from({length:17},(c,h)=>Array.from({length:13},(f,u)=>[(u-1+o()*.63)*64,(h-1+o()*.63)*64]));for(let c=1;c<l.length;c++)for(let h=1;h<l[c].length;h++){let f=Tl[Math.floor(o()*Tl.length)];f.moveTo(...l[c-1][h-1]),f.lineTo(...l[c-1][h]),f.lineTo(...l[c][h]),f.lineTo(...l[c][h-1]),f.closePath()}}let s=Math.min(1,Math.hypot(e,t)*3),r=.5+.5*Math.cos(i*.59);n.save(),n.fillStyle="#4a257a";for(let[a,o]of Tl.entries()){let l=.5+.5*Math.cos(a*Math.PI/8+e*4.8+t*3.2);n.globalAlpha=.018+.038*l+(.06*r+.57*s)*l**15,n.fill(o)}n.restore()}function Tp(n,e,t,i,s,r,a=0,o=0){n.save(),n.translate(-e/2,-t/2),n.scale(e/xn,t/Rn);let l=s*.9+r*.45,c=2*Math.PI;if(i<2){if(i===0)o>0&&(n.save(),ys(n,xn,Rn,o),Uf(n,-s,r,!0),n.restore()),wp(n,null,s,r);else{let h=395+l*640,f=n.createLinearGradient(300,h-202,328,h+198);for(let[d,p]of[[0,"#afc6e000"],[.5,"#afc6e020"],[1,"#afc6e000"]])f.addColorStop(d,p);n.fillStyle=f,n.fillRect(0,0,xn,Rn);let u=n.createLinearGradient(94+l*490,364,542+l*490,203);for(let[d,p]of[[0,"#607186"],[.27,"#8f9fb0"],[.48,"#f4f8ff"],[.57,"#cbd7e3"],[.81,"#66778b"],[1,"#8594a4"]])u.addColorStop(d,p);Al(n,i,u)}n.restore();return}if(i===4)FS(n,s,r,a),Vg(n,s,r,a);else if(i>=2){if(i===3&&NS(n,s,r,a),Hg(n,i,s,r,a),i===3){let h=l*410+16*Math.sin(a*.56),f=n.createLinearGradient(90+h,315,423+h,531);for(let[u,d]of[[0,nn.valley],[.35,nn.face],[.49,nn.peak],[.66,nn.valley],[1,nn.face]])f.addColorStop(u,d);Xr(n,i,[di[i][0],f,nn.face,nn.peak])}if(i===2){qg(n,s,r,a,o),Sp(n,i);let h=320+s*440-r*210,f=n.createLinearGradient(h-85,445,h+85,484);f.addColorStop(0,"transparent"),f.addColorStop(.48,"#f5f7fb9c"),f.addColorStop(1,"transparent"),n.save(),cr(n,i);for(let u of lr)$t(n,u,f);n.restore()}}if(i>=3){if(i===4){let h=s*105+r*70+38*Math.sin(a*.39),f=n.createLinearGradient(248+h,486,391+h,385);f.addColorStop(0,Ri(0,0)),f.addColorStop(.4,Ri(.14+s*.9,.87)),f.addColorStop(.62,Ri(.47+s*.9,.7)),f.addColorStop(1,Ri(0,0)),Xr(n,i,[null,f,f,f])}if(n.save(),i===4?i1(n,s,r):Bf(n,i,"#15101e"),n.clip(),n.translate(320,434),i===4)for(let h=0;h<4;h++){let f=(h/4+a*.2)%1,u=28+f*257;n.save(),n.translate(-s*(1-f)*54,-r*(1-f)*54),n.globalAlpha=.84*Math.sin(Math.PI*f),$t(n,[0,-u,u*.69,0,0,u,-u*.69,0],null,f>.55?"#ffffff":"#ebd8ff",1.8),n.restore()}for(let[h,f,u]of[[134,.29,i===3?nn.face:"#f8fbff"],[103,-.37,i===3?"#57455e":"#fffaf3"]]){n.save(),n.translate(-s*h*.13,-r*h*.13),n.rotate(a*f),i===4&&(n.globalAlpha=.88),n.strokeStyle=u,n.lineWidth=i===4?1.35:.95,n.setLineDash([9,6]),n.beginPath(),n.arc(0,0,h,0,c),n.stroke(),n.setLineDash([]);for(let d=0;d<48;d++)si(n,[0,h+6,0,h+(d%4===0?15:10)],u,i===3?1.15:1.9),n.rotate(c/48);i===4&&(n.strokeStyle=h>110?"#b4f4ff":"#e1ccff",n.lineWidth=2.3,n.beginPath(),n.arc(0,0,h,a*.55+h,a*.55+h+.45),n.stroke()),n.restore()}if(i===4){n.save(),n.filter="blur("+Math.max(.7,e/xn*3.6)+"px)",n.translate(-320+2.5-s*42,-421+r*42),cr(n,4);for(let h of lr)$t(n,h,"#44547155");n.restore()}if(n.restore(),Sp(n,i),i===4){let h=s*115+36*Math.sin(a*.57),f=n.createLinearGradient(230+h,474,394+h,389);f.addColorStop(0,Ri(0,0)),f.addColorStop(.45,Ri(a*.1+s,.76)),f.addColorStop(1,Ri(0,0)),n.save(),cr(n,i);for(let u of lr)$t(n,u,f);n.restore(),kS(n,s,r,a)}}n.restore()}var c1=`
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
`;function h1(n,e,t,i){let s=i%2<1?.215:.785;n.translate(e*s,t*(1-.57-i%5*.018)),n.transform(1,0,-.17,1,0,0),n.scale(e,-e)}function l1(n,e,t,i){n.strokeStyle=t,n.lineWidth=i,n.beginPath(),n.arc(0,0,e,0,Math.PI*2),n.stroke()}function f1(n,e,t,i,s){let r=s%113,a=r%11*.27;n.save(),n.fillStyle="#171c22",n.fillRect(0,0,e,t);let o=l=>(l+.69)*e;n.beginPath(),n.moveTo(o(-.18),0),n.lineTo(o(.09),0),n.lineTo(e*.09,t),n.lineTo(e*-.18,t),n.closePath(),n.fillStyle=i+"65",n.fill(),n.strokeStyle="#cadbd866",n.lineWidth=2,n.stroke(),n.save(),n.clip(),n.lineWidth=1.5,n.beginPath();for(let l=-e;l<t;l+=22)n.moveTo(0,l),n.lineTo(e,l+e*.92);n.stroke(),n.restore(),h1(n,e,t,r),n.fillStyle="#23272d",n.beginPath(),n.arc(0,0,.568,0,Math.PI*2),n.fill(),n.fillStyle=i+"34",n.fill();for(let l=Math.ceil(.126*86);l<.568*86;l++)l1(n,l/86,l%5===0?"#d5e5ed41":"#c6d7e126",.0018);for(let[l,c]of[[.05,.015],[.113,.0017],[.126,.0028],[.539,.0025],[.552,.002]])l1(n,l,"#e1eeed75",c);for(let l of[-1,1]){n.beginPath();for(let c=0;c<=360;c++){let h=Math.PI*c/180,f=.477+.008*Math.sin(h*5+a)+l*.021*Math.sin(h*16+a+(l>0?0:.34)),u=f*Math.cos(h),d=f*Math.sin(h);c===0?n.moveTo(u,d):n.lineTo(u,d)}n.strokeStyle=l>0?"#cfebf5a2":i+"b8",n.lineWidth=.002,n.stroke()}n.beginPath();for(let l=0;l<96;l++){if((l/32+a*.17)%1<.33)continue;let c=Math.PI*2*l/96-Math.PI,h=l%8===0?.596:.587;n.moveTo(Math.cos(c)*.577,Math.sin(c)*.577),n.lineTo(Math.cos(c)*h,Math.sin(c)*h)}n.strokeStyle="#dae4e5a6",n.lineWidth=.0025,n.stroke(),n.restore()}function Ap(n,e,t,i,s,r,a,o=!1){let l=s%113;n.save(),h1(n,e,t,l);let c=.67+l%11*.27*.19+r*1.48-a*.97;if(n.beginPath(),n.arc(0,0,.568,0,Math.PI*2),n.arc(0,0,.126,0,Math.PI*2,!0),o){let h=n.createConicGradient(c-.42,0,0),f=[[0,"#cb84ff00"],[.022,"#d592fda9"],[.041,"#84eafb91"],[.063,"#bcfbb288"],[.083,"#ffe388a0"],[.106,"#fd9ad389"],[.134,"#fd9ad300"]];for(let u of[0,.5])for(let[d,p]of f)h.addColorStop(u+d,p);h.addColorStop(1,"#cb84ff00"),n.fillStyle=h}else{let h=n.createConicGradient(c,0,0);for(let[f,u]of[[0,"#e2f4fa93"],[.022,i+"87"],[.095,"#cbdcef15"],[.25,"#02060410"],[.405,"#cbdcef15"],[.478,i+"87"],[.5,"#e2f4fa93"],[.522,i+"87"],[.595,"#cbdcef15"],[.75,"#02060410"],[.905,"#cbdcef15"],[.978,i+"87"],[1,"#e2f4fa93"]])h.addColorStop(f,u);n.fillStyle=h}n.fill("evenodd"),n.restore()}var Bs=n=>Math.min(1,Math.max(0,n));function u1(){let n=document.createElement("canvas");return n.width=160,n.height=224,n}function d1(n,e,t){let i=n.width,s=n.height,r=n.getContext("2d",{willReadFrequently:!0});r.clearRect(0,0,i,s),r.drawImage(e,0,0,i,s);let a=r.getImageData(0,0,i,s),o=a.data,l=i*s,c=new Float32Array(l),h=new Float32Array((i+1)*(s+1));for(let w=0;w<s;w++){let C=0;for(let _=0;_<i;_++){let x=w*i+_,R=x*4,L=o[R],U=o[R+1],N=o[R+2];c[x]=Bs((L-U-2)/16)*Bs((L-N+1)/16)*Bs((U-N+29)/26)*Bs((L-65)/70)*Bs((115-L+U)/45)*o[R+3]/255,C+=c[x],h[(w+1)*(i+1)+_+1]=h[w*(i+1)+_+1]+C}}let f=.5,u=.245,d=.13,p=8,v=7,g=i+1;for(let w=15;w<s*.59;w+=2)for(let C=18;C<i-18;C+=2){let _=(w-v)*g,x=(w+v)*g,L=(h[x+C+p]-h[_+C+p]-h[x+C-p]+h[_+C-p])/(4*p*v)*(.44+.56*Math.exp(-((C/i-.5)**2/.1+(w/s-.23)**2/.065)));L>d&&(d=L,f=C/i,u=w/s)}let m=new Float32Array(l),S=new Float32Array(l),M=new Float32Array(l),y=new Float32Array(l),E=new Float32Array(l);function b(w,C){return 1+31*(Math.max(Math.abs(o[w]-o[C]),Math.abs(o[w+1]-o[C+1]),Math.abs(o[w+2]-o[C+2]))/255)}for(let w=0;w<s;w++)for(let C=0;C<i;C++){let _=w*i+C,x=C/i-f,R=w/s-u,L=Math.hypot(x/.146,(R+.012)/.108);if(E[_]=Bs((1.37-L)*3.4),t)continue;let U=R<-.06?.15:.22+.07*Math.sin(Math.PI*Bs(R/.72)),N=Math.hypot(x/U,(R-.15)/.57);m[_]=L<.63||R>0&&R<.62&&Math.abs(x)<.046?0:1e4,S[_]=N>1.7||C<3||C>=i-3||w>=s-2?0:1e4,C&&(M[_]=b(_*4,(_-1)*4)),w&&(y[_]=b(_*4,(_-i)*4))}if(!t)for(let w of[m,S])for(let C=0;C<3;C++){for(let _=0;_<l;_++)_%i&&(w[_]=Math.min(w[_],w[_-1]+M[_])),_>=i&&(w[_]=Math.min(w[_],w[_-i]+y[_]));for(let _=l-1;_>=0;_--)_%i<i-1&&(w[_]=Math.min(w[_],w[_+1]+M[_+1])),_<l-i&&(w[_]=Math.min(w[_],w[_+i]+y[_+i]))}for(let w=0;w<l;w++){let C=w*4;o[C]=t?o[C+3]:255*Bs(.5+(S[w]-m[w])/37),o[C+1]=255*Math.max(E[w],Bs(c[w]*1.65)),o[C+2]=0,o[C+3]=255}return r.putImageData(a,0,0),{x:f,y:u}}function Of(n,e,t,i,s){let r=new Path2D;return r.moveTo(n+s,e),r.lineTo(n+t-s,e),r.lineTo(n+t,e+s),r.lineTo(n+t,e+i-s),r.lineTo(n+t-s,e+i),r.lineTo(n+s,e+i),r.lineTo(n,e+i-s),r.lineTo(n,e+s),r.closePath(),r}var zf,El;function p1(){El||(zf=Of(24,24,592,848,23),El=Of(0,0,640,896,11),El.addPath(zf))}function m1(n,e,t,i){p1(),n.save();let s=54*Math.sin(i*.37)+e*102+t*63,r=n.createLinearGradient(0,s-60,570,870+s);for(let[a,o]of[[0,"#673792"],[.15,"#edc879"],[.26,"#705380"],[.45,"#442263"],[.58,"#ffdf91"],[.74,"#9862b7"],[.9,"#d5ae68"],[1,"#44234f"]])r.addColorStop(a,o);n.fillStyle=r,n.fill(El,"evenodd"),n.save(),n.clip(El,"evenodd"),n.strokeStyle="#ffdf9f77",n.lineWidth=1;for(let a=-896;a<640;a+=13)n.beginPath(),n.moveTo(a,0),n.lineTo(a+896,896),n.stroke();n.restore(),n.strokeStyle="#f8d484",n.lineWidth=2.2,n.stroke(zf),n.strokeStyle="#351b47",n.lineWidth=2.6,n.stroke(Of(19,19,602,858,25)),n.strokeStyle="#ffdf9c",n.lineWidth=1.3,n.stroke(Of(4,4,632,888,16)),n.restore()}function g1(n,e,t){let l=n.createLinearGradient(510,27,618,63),c=.5+.2*Math.sin(e*.55+t*4);l.addColorStop(0,"#9366b4"),l.addColorStop(c,"#ffdf92"),l.addColorStop(1,"#bf8f58"),n.save(),n.fillStyle=l,n.beginPath(),n.moveTo(537,27),n.lineTo(612,27),n.lineTo(599,73),n.lineTo(524,73),n.closePath(),n.fill(),n.fillStyle=l,n.fillRect(34,724,182,1.5),n.restore()}function v1(n,e,t,i,s){if(p1(),n.save(),n.clip(zf),s){let r=new Path2D;r.rect(0,0,640,896),r.moveTo(s.x*640+99,s.y*896),r.ellipse(s.x*640,s.y*896,99,112,0,0,2*Math.PI),n.clip(r,"evenodd")}n.globalCompositeOperation="screen";for(let r=0;r<3;r++){let a=90+r*207+32*Math.sin(e*.38+r)+t*16,o=n.createLinearGradient(a,0,a+114,65);o.addColorStop(0,"#ffe08a00"),o.addColorStop(.49,r===1?"#bf86ff26":"#ffe08a2c"),o.addColorStop(1,"#ffe08a00"),n.fillStyle=o,n.beginPath(),n.moveTo(a,0),n.lineTo(a+104,0),n.lineTo(a-125,685),n.lineTo(a-325,685),n.fill()}for(let r=0;r<22;r++){let a=(r*97+55*Math.sin(r))%600+12+t*(r%3?18:38),o=856-(r*193+e*(8+r%9)+i*18)%844;n.fillStyle=r%3?"#ffe39dad":"#b967ff48",n.beginPath(),n.ellipse(a,o,r%3?2.8:6,r%3?1.3:6,e*.35+r,0,2*Math.PI),n.fill()}n.restore()}var qr=Math.PI*2,Yr=640,Os=896,Rl=.71/Yr,Pl=-.71/Os;function x1(n,e,t){return-.76*n+.43*e+.085*Math.sin(t*.57)}function Vf(n,e,t,i,s,r=-.037,a=.95,o=s*.24){let l=x1(e,t,i)+r,c=Rl*Rl+Pl*Pl,h=(l-s)/c,f=(l+s)/c,u=n.createLinearGradient(h*Rl,h*Pl,f*Rl,f*Pl);for(let d=0;d<=16;d++){let p=d/16,v=Math.abs(2*p-1)*s,g=Math.min(1,Math.max(0,(v-o)/(s-o)));u.addColorStop(p,Ri(p*.66-e*1.21+t*.78+.12*Math.sin(i*.57)+r,a*(1-g*g*(3-2*g))))}return u}var Cl,$a;function Hf(n,e="rgba(72,75,89,.045)"){if(!Cl){Cl=new Path2D;for(let t=-Os;t<Yr;t+=3.6)Cl.moveTo(t,0),Cl.lineTo(t+Os,Os)}n.strokeStyle=e,n.lineWidth=.65,n.stroke(Cl)}function y1(n,e){if(!$a){$a=document.createElement("canvas"),$a.width=$a.height=96;let t=$a.getContext("2d");for(let i=0;i<105;i++)t.fillStyle=i%3?"#ffffffb0":"#f7e8c6a8",t.beginPath(),t.arc(Pn(i,7)*96,Pn(i,12)*96,.38+.65*Pn(i,22),0,qr),t.fill()}n.save(),n.globalAlpha*=.64+.16*Math.sin(e*.67),n.fillStyle=n.createPattern($a,"repeat"),n.fillRect(0,0,Yr,Os),n.restore()}function Pn(n,e){let t=Math.sin(n*12.9898+e*78.233)*43758.5453;return t-Math.floor(t)}var _1=[];for(let[n,e,t]of[[14,20,3],[24,33,17]])for(let i=0;i<e;i++)for(let s=-1;s<n;s++)Pn(s+t,i+2)<.48||_1.push({x:(s+i%2*.43+.19)*Yr/n,y:(i+.16)*Os/e,w:(.28+.22*Pn(s+t,i+21))*Yr/n,h:(.28+.21*Pn(s,i+t))*Os/e,phase:Pn(s+t,i),threshold:.61+.2*Pn(i+t,s),strength:n===14?.45:.32});var M1=[];for(let n=0;n<13;n++)for(let e=0;e<9;e++)Pn(e+5,n)<.42||M1.push({x:(e+.18+.59*Pn(e,n+2))*Yr/9,y:(n+.22+.55*Pn(e,n+3))*Os/13,nx:(Pn(e+3,n)-.5)*1.1,ny:(Pn(e+9,n)-.5)*1.1,size:4.5+5*Pn(e+1,n+1)});function b1(n,e,t,i,s){for(let r of M1){let a=r.nx+e*.57+.09-.06*Math.sin(i*.53),o=r.ny-t*.57-.15,l=(.29+.71*Math.exp(-11*(a*a+o*o)))*s*(.57+.43*Math.sin(i*.94+r.nx*16));if(l<.14)continue;let c=r.size*Math.sqrt(l);n.fillStyle="rgba(255,250,255,"+Math.min(1,l)+")",n.beginPath(),n.moveTo(r.x,r.y-c),n.quadraticCurveTo(r.x,r.y,r.x+c*.76,r.y),n.quadraticCurveTo(r.x,r.y,r.x,r.y+c),n.quadraticCurveTo(r.x,r.y,r.x-c*.76,r.y),n.quadraticCurveTo(r.x,r.y,r.x,r.y-c),n.fill()}}function S1(n,e,t,i){let s=-1.18*e-.84*t+.1*Math.sin(i*.5);for(let r of _1){let a=.5+.5*Math.cos(qr*(r.phase-s));if(a<=r.threshold)continue;let o=Math.abs(Rl*r.x+Pl*r.y-x1(e,t,i));if(o>=.31)continue;let l=Math.max(0,1-o/.31),c=Math.min(1,(a-r.threshold)/(.96-r.threshold))*r.strength*l;n.fillStyle=Ri(r.phase-e*1.2+t*.6,c),n.fillRect(r.x,r.y,r.w,r.h)}}function w1(n,e,t){for(let i=0;i<225;i++){let s=Pn(i,71),r=Pn(i,12)*Yr+3*Math.sin(e*.37+s*qr)+t*9,a=Os*(1-(Pn(i,61)+e*(.002+.004*s))%1),o=.2+.48*(.5+.5*Math.cos(e*.87+s*qr))**2;n.fillStyle="rgba(223,235,249,"+o+")",n.beginPath(),n.arc(r,a,.7+1.1*s,0,qr),n.fill()}}var T1=[];for(let n=0;n<58;n++)for(let e=0;e<42;e++){if(Pn(e+7,n)<.78)continue;let t=Pn(e,n+33);T1.push({x:(e+.23+.54*Pn(e+51,n))/42,y:(n+.23+.54*Pn(e,n+82))/58,pick:t,color:["#88edff","#ff95ce","#ffdc96","#f5faff"][Math.floor(t*4)]})}function Ep(n,e,t,i,s,r,a){for(let o of T1){let l=Math.hypot((o.x-i.x)/i.rx,(o.y-i.y)/i.ry),c=.15+.85*Math.min(1,Math.max(0,(l-.62)/.52)),h=.5+.5*Math.cos(o.pick*qr-s*14+r*10+a*2.2);n.globalAlpha=c*(.14+.86*h**3);let f=e*(.074+.052*o.pick)/42;n.fillStyle=o.color,n.beginPath(),n.arc(o.x*e,o.y*t,f,0,qr),n.fill()}}var Il=.11520000000000001,zs=.085,$r=1/1.18;var Gf=n=>Math.min(1,Math.max(0,n)),A1=(n,e,t)=>.213*n+.715*e+.072*t;function Cp(n){let e=document.createElement("canvas"),t=160,i=224;e.width=t,e.height=i;let s=e.getContext("2d",{willReadFrequently:!0});s.drawImage(n,0,0,t,i);let r=s.getImageData(0,0,t,i).data,a=new Uint8Array(t*i),o=new Int32Array(t*i),l=null;for(let c of[184,102]){for(let h=0;h<a.length;h++){let f=h*4,u=r[f],d=r[f+1],p=r[f+2],v=u-d,g=d-p;a[h]=r[f+3]>180&&u>c&&v>9&&v<90&&u-p>16&&g<.7*v+1&&g>-5}for(let h=0;h<a.length;h++){if(!a[h])continue;let f=t,u=0,d=i,p=0,v=1,g=0,m=0;o[0]=h,a[h]=0;let S=C=>{a[C]&&(a[C]=0,o[v++]=C)};for(let C=0;C<v;C++){let _=o[C],x=_%t,R=Math.floor(_/t);g+=x,m+=R,f=Math.min(f,x),u=Math.max(u,x),d=Math.min(d,R),p=Math.max(p,R),x>0&&S(_-1),x+1<t&&S(_+1),R>0&&S(_-t),R+1<i&&S(_+t)}let M=g/v/t,y=m/v/i;if(v<60||M<.15||M>.85||y<.1||y>.57||p-d>i*.4)continue;let E=Math.sqrt(v)*Math.exp(-((M-.48)**2/.13+(y-.32)**2/.12));if(l&&E<=l.score)continue;let b=Math.max(.057,Math.min(.205,(u-f+10)/(2*t))),w=Math.max(.044,Math.min(.12,(p-d+10)/(2*i)));l={x:(f+u)*.5/t,y:(d+.4*(p-d))/i,rx:b,ry:w,score:E}}if(l)break}return l||{x:.5,y:.31,rx:.082,ry:.057}}function E1(n,e){let t=n.width,i=n.height,s=n.getContext("2d",{willReadFrequently:!0});s.clearRect(0,0,t,i),s.drawImage(e,0,0,t,i);let r=s.getImageData(0,0,t,i),a=r.data,o=Cp(e),l=document.createElement("canvas");l.width=Math.min(32,t),l.height=Math.round(l.width*i/t),l.getContext("2d").drawImage(n,0,0,l.width,l.height),s.clearRect(0,0,t,i),s.drawImage(l,0,0,t,i);let c=s.getImageData(0,0,t,i).data,h=new Float32Array(t*i);for(let u=0;u<i;u++)for(let d=0;d<t;d++){let p=u*t+d,v=4*p,g=d/t,m=u/i,S=A1(c[v],c[v+1],c[v+2])/255;h[p]=1.3*Math.sin(5.7*g+1.35*Math.sin(4.6*m))+.97*Math.cos(5.2*m-2*g)+.49*S}let f=.064;for(let u=0;u<i;u++)for(let d=0;d<t;d++){let p=u*t+d,v=p*4,g=a[v+3];if(g===0)continue;let m=a[v],S=a[v+1],M=a[v+2],y=A1(m,S,M),E=d/t,b=u/i,w=h[p],C=w-Math.floor(w)-.5,_=Math.round(C/f+1.5);if(a[v+3]=0,_<0||_>3)continue;let x=h[u*t+Math.min(t-1,d+1)]-h[u*t+Math.max(0,d-1)],R=h[Math.min(i-1,u+1)*t+d]-h[Math.max(0,u-1)*t+d],L=Math.max(.0034,.5*Math.hypot(x,R*i/t)),U=(C-(_-1.5)*f)/L,N=t/640,V=Gf(1.08-Math.abs(U-.52*N)/(1.05*N+.42)),J=Gf(1.04-Math.abs(U+.89*N)/(.87*N+.42)),ce=Math.max(V,J);if(!ce)continue;let Z=Gf((.4+.48*Math.sin(12.1*E-8.4*b+.8*Math.sin(6.2*b)+Math.floor(w)*1.27)-.08*Math.abs(_-1.5))*2.1),oe=Math.hypot((E-o.x)/o.rx,(b-o.y)/o.ry),xe=Z*(.15+.85*Gf((oe-.62)/.52));if(xe<.018)continue;let we=(V*(15+.17*Math.min(y,255-y))-J*(13+.2*y))/ce,Be=.5+.5*Math.sin(5.4*E+3.5*b+.48*_),Re=-40+80*Be,j=48-18*Be,k=-(.213*Re+.072*j)/.715,re=.38+.53*V/ce;a[v]=m+we+re*Re,a[v+1]=S+we+re*k,a[v+2]=M+we+re*j,a[v+3]=g*xe*ce}return s.putImageData(r,0,0),o}var ri=640,ai=896;function R1(n,e,t,i,s,r){let a=1/$r;if(n.save(),n.translate(ri*((1-a)/2-e*zs*a),ai*((1-a)/2-t*zs*a)),n.scale(a,a),!s&&r){n.save(),n.beginPath(),n.ellipse(r.x*ri,(r.y+.18)*ai,ri*.24,ai*.46,0,0,Math.PI*2),n.clip(),Ep(n,ri,ai,r,e,t,i),n.restore();let l=new Path2D;l.rect(0,0,ri,ai),l.moveTo((r.x+r.rx)*ri,r.y*ai),l.ellipse(r.x*ri,r.y*ai,r.rx*ri,r.ry*ai,0,0,Math.PI*2),n.clip(l,"evenodd")}n.globalCompositeOperation="screen";let o=n.createLinearGradient(0,0,ri,ai*.73);for(let l=0;l<=8;l++)o.addColorStop(l/8,Ri(l/8-e*1.6+t*.78+.09*Math.sin(i*.56),.18+.09*Math.sin(l*.73)**2));n.fillStyle=o,n.fillRect(0,0,ri,ai),S1(n,e,t,i),n.globalAlpha*=.18,Hf(n,Vf(n,e,t,i,.24)),n.restore()}function P1(n,e,t){let i=E1(e,n);if(!t)return{face:i};let s=document.createElement("canvas");s.width=e.width,s.height=e.height,s.getContext("2d").drawImage(n,0,0,e.width,e.height);let r=document.createElement("canvas");r.width=e.width,r.height=e.height;let a=document.createElement("canvas");a.width=160,a.height=224;let o=a.getContext("2d",{willReadFrequently:!0});o.drawImage(n,0,0,160,224);let l=o.getImageData(0,0,160,224),c=l.data,h=new Uint8ClampedArray(35840);for(let u=0;u<h.length;u++)h[u]=c[u*4+3];let f=(u,d)=>h[Math.min(223,Math.max(0,d))*160+Math.min(159,Math.max(0,u))];for(let u=0;u<224;u++)for(let d=0;d<160;d++){let p=(u*160+d)*4,v=f(d,u),g=Math.max(f(d-6,u-6),f(d+6,u-6),f(d-6,u+6),f(d+6,u+6)),m=Math.min(f(d-3,u),f(d+3,u),f(d,u-3),f(d,u+3)),S=Math.hypot((d/160-i.x)/i.rx,(u/224-i.y)/i.ry),M=.15+.85*Math.min(1,Math.max(0,(S-.62)/.52));c[p+3]=Math.max(g*(1-v/255),Math.max(0,v-m))*M}return o.putImageData(l,0,0),{face:i,mask:e,silhouette:s,reflection:r,starMask:a,ctx:r.getContext("2d")}}function C1(n,e,t,i,s){let{silhouette:r,reflection:a,ctx:o}=e,l=r.width,c=r.height;o.globalCompositeOperation="copy",o.drawImage(r,t*.35,i*.35),o.globalCompositeOperation="destination-out",o.drawImage(r,-t*.65,-i*.65),o.globalCompositeOperation="source-in",o.fillStyle=s,o.fillRect(0,0,l,c),n.drawImage(a,0,0,ri,ai)}function I1(n,e,t,i,s){let{mask:r,reflection:a,ctx:o}=e,l=r.width,c=r.height,h=.84+.64*t+.34*i+.23*Math.sin(s*.45),f=1.1/l,u=.62/c,d=f*f+u*u,p=(h-.49)/d,v=(h+.49)/d,g=o.createLinearGradient(p*f,p*u,v*f,v*u);g.addColorStop(0,"rgba(0,0,0,.15)"),g.addColorStop(.36/.98,"#000"),g.addColorStop(.62/.98,"#000"),g.addColorStop(1,"rgba(0,0,0,.15)"),o.globalCompositeOperation="copy",o.drawImage(r,0,0),o.globalCompositeOperation="destination-in",o.fillStyle=g,o.fillRect(0,0,l,c),n.save(),n.globalAlpha*=.36,n.drawImage(a,0,0,ri,ai),n.restore();let m=-1.97-s*.33+t*2.6+i*1.7,S=Math.max(1,l*.0033),M=Math.cos(m)*S,y=Math.sin(m)*S;C1(n,e,M,y,"#e5edf67a"),C1(n,e,-M,-y,"#eadcdb4f"),o.clearRect(0,0,l,c),o.save(),o.globalCompositeOperation="source-over",Ep(o,l,c,e.face,t,i,s),o.restore(),o.globalCompositeOperation="destination-in",o.drawImage(e.silhouette,0,0),n.drawImage(a,0,0,ri,ai),o.clearRect(0,0,l,c),o.save(),o.globalCompositeOperation="source-over",o.scale(l/ri,c/ai),w1(o,s,t),b1(o,t,i,s,1.05),o.restore(),o.globalCompositeOperation="destination-in",o.drawImage(e.starMask,0,0,l,c),n.drawImage(a,0,0,ri,ai)}var ss=640,rs=896,L1="M51 71H147Q153 71 158 67L182 48Q186 45 192 45H509L528 61H585Q608 61 608 84V780Q608 795 596 804L568 825H488L468 846H66Q32 846 32 811V104Q32 89 42 79Z",D1=["#708aa7","#69b6c4","#fbfdff"],hr,Kr,Ka,U1;function Rp(n,e,t,i,s,r){let a=n.createLinearGradient(e,t,i,s);for(let[o,l]of r)a.addColorStop(o,l);return a}function Wf(n,e,t,i){n.strokeStyle=t,n.lineWidth=i,n.stroke(e)}function BS(){let n=D1.map(()=>new Path2D),e=new Path2D("M-1.2 0Q-1.2 -4.3 1.4 -7.5Q3.6 -10.5 5.1 -11Q3.5 -7.5 2.5 -3.8L0.8 4.8Q0.1 7.1 -1.6 8.2Z");for(let[t,i,s,r,a]of[[101,18,0,16,5.1],[332,24,0,25,5],[625,168,90,22,5.4],[621,451,90,32,5.6],[534,871,180,21,5.3],[239,868,180,22,5.1],[15,632,-90,24,5.6],[17,283,-90,25,5.2]]){let o=new DOMMatrix().translate(t,i).rotate(s);for(let l=0;l<r;l++){let c=l/(r-1),h=Math.sin(Math.PI*c),f=(l-(r-1)*.5)*a,d=o.translate(f,2.5*Math.sin(c*Math.PI*2)).rotate(25*(c-.5)).scale(.9,.35+.76*h);n[l%7<3?1:0].addPath(e,d),n[2].addPath(e,d.translate(1.9,-.3).scale(.5,.93))}}return n}function Xf(){if(hr)return hr;hr=document.createElement("canvas"),hr.width=ss*2,hr.height=rs*2;let n=hr.getContext("2d");n.scale(2,2);let e=new Path2D(L1);Ka=new Path2D(e),Ka.rect(0,0,ss,rs),n.save(),n.clip(Ka,"evenodd"),n.fillStyle=Rp(n,0,0,ss*.94,rs*.67,[[0,"#d2e8ed"],[.21,"#f2f6f6"],[.44,"#d7e2ed"],[.64,"#edf3f6"],[.81,"#ccdee4"],[1,"#f0f5f4"]]),n.fillRect(0,0,ss,rs),n.fillStyle=Rp(n,0,0,ss,rs,[[0,"#ffffffd9"],[.5,"#9db7c461"],[1,"#e6f6f9aa"]]),n.fill(new Path2D("M0 0H198L174 10H37L9 36V323L0 339Z M640 896H440L461 886H600L630 859V609L640 588Z"));let t=Rp(n,0,0,ss,rs*.74,[[0,"#8299a7"],[.28,"#b7cbd2"],[.48,"#f5faf9"],[.69,"#91a6b8"],[1,"#b6cbd1"]]);return Wf(n,e,t,9),Wf(n,e,"#f4fafb",4),Wf(n,e,"#5b7384",1.6),n.restore(),U1=BS(),hr}function Pp(){if(Kr)return Kr;Xf(),Kr=document.createElement("canvas"),Kr.width=ss,Kr.height=rs;let n=Kr.getContext("2d");return n.clip(Ka,"evenodd"),U1.forEach((e,t)=>{n.fillStyle=D1[t],n.fill(e)}),Kr}function F1(n,e,t,i){Xf(),n.save(),n.clip(Ka,"evenodd"),n.drawImage(hr,0,0,ss,rs);let s=i*ar;for(let[r,a]of fp.entries()){let o=r===0?.95:.79+.16*Math.abs(e);n.fillStyle=Vf(n,e,t,s,a.outer,a.center,o,a.inner),n.fillRect(0,0,ss,rs)}Hf(n),n.globalCompositeOperation="screen",n.globalAlpha*=.1,n.drawImage(Pp(),0,0,ss,rs),n.restore(),n.save(),n.clip(Ka,"evenodd"),Wf(n,new Path2D(L1),"#f4f6ffb0",3),n.strokeStyle="#fff9",n.lineWidth=1.8,n.strokeRect(.9,.9,ss-1.8,rs-1.8),y1(n,i),n.restore()}function qf(n,e){let t=Math.floor(n),i=Math.floor(t/e),s=(t+1)%e===0?n-t:0;return{current:i||e===1?String(i%10):"",next:String((i+1)%10),offset:s}}var In="#120e20",Ms="#251e3d",Ii="#f2f0f7",Xt="#d6d2e6",Gt="#ffc800",k1="#fff000",qt="#6d38ff",Li="#e62e8a",Zr=["#f5b800","#e6324b","#2b66ff",Li],Ll=[Xt,"#c8baf1","#8a5cff","#d0a6ff",Gt],rC={hit:"#ffb800",dodge:qt,skill:Li,critical:Gt,burn:Zr[1]};var{clamp:Dl,lerp:OS,smoothstep:zS}=ka,Ip=n=>zS(n,0,1),oi=.894,fr=2.18,Ul=34;function Yf(n,e,t,i){let s=Math.hypot(e[0]-n[0],e[1]-n[1]),r=(e[0]-n[0])/s,a=(e[1]-n[1])/s,o=(t[0]-n[0])*a-(t[1]-n[1])*r,l=(i[1]-n[1])*r-(i[0]-n[0])*a;return{left:n,width:s,height:o,bodyDepth:l,ux:r,uy:a}}function $f(n,e,t){if(!n?.width)return!1;let{left:i,width:s,bodyDepth:r,ux:a,uy:o}=n,l=e-i[0],c=t-i[1],h=l*a+c*o,f=c*a-l*o;return h>=0&&h<=s&&f>0&&f<=r}function Lp(n,e,t,i=e,s=t){if(!n?.width)return null;let{left:r,width:a,height:o,ux:l,uy:c}=n,h=i-r[0],f=s-r[1],u=e-i,d=t-s,p=5,v=0,g=1;for(let[S,M,y,E]of[[h*l+f*c,u*l+d*c,-p,a+p],[h*c-f*l,u*c-d*l,-p,o+p]]){if(!M){if(S<y||S>E)return null;continue}let b=(y-S)/M,w=(E-S)/M;if(v=Math.max(v,Math.min(b,w)),g=Math.min(g,Math.max(b,w)),v>g)return null}let m=(h+u*v)*l+(f+d*v)*c;return{width:a,ux:l,uy:c,left:r,grip:Dl(m/a,0,1)}}function N1(n,e,t,i){let{left:s,width:r,ux:a,uy:o,grip:l}=e,c=(t-s[0])*a+(i-s[1])*o,h=c-l*r,f=n?.direction||(Math.abs(h)<2?0:Math.sign(h));if(!f)return{start:l,end:l,exit:0,direction:f};let u=Dl(c/r,0,1);return f>0?{start:0,end:Math.max(n?.end??l,u),exit:0,direction:f}:{start:Math.min(n?.start??l,u),end:1,exit:0,direction:f}}function B1(n,e){let t=n.direction||1,i=n.start,s=1-n.end,r=i+s,a=.62*r,o=0,l=1;if(e<a){let c=r*Ip(e/a);o=Dl(i-(t<0?c:Math.max(0,c-s)),0,1),l=Dl(n.end+(t>0?c:Math.max(0,c-i)),0,1)}return{start:o,end:l,exit:Ip(Dl((e-a)/(1-a),0,1)),direction:t}}function Kf(n,{start:e,end:t}){let i=t-e;if(n<e||n>t||i<=0)return 0;let s=Math.min(.18,i*.52),r=e===0?1:(n-e)/s,a=t===1?1:(t-n)/s;return Math.min(1,i*9)*Ip(Math.min(1,r,a))}function Zf(n,e){return n*OS(.48,1.34,e)}var H1=["N","R","SR","SSR","UR"],Dp=["#cbd1dc","#b7d4e7","#38eadc","#cf9bff","#e1fa51"],VS=["\u65E5\u5E38\u4E0E\u5FAE\u5149","\u534E\u5F69\u793C\u88C5","\u5F02\u754C\u6B66\u88C5","\u4E56\u79BB\u4E0E\u79D8\u85CF"],HS=["#caff18","#ff6f8c","#35efff","#c39aff"],Ye=640,gt=896,kn="#0a0c10",Hp="#191d24",Up="#cfd6e2",Ui="#f4f6fa",Fp="#ccff00",GS="#00f0ff",G1='"Deck Display","Bahnschrift","Arial","Microsoft YaHei","PingFang SC",system-ui,sans-serif',Qf='"Cascadia Mono","Consolas","SFMono-Regular",monospace';function kl(n){let e=String(n.name||"\u95EA\u5361"),t=n.formPrefix||e.match(/^([^·]+型)·/)?.[1]||"",i=t&&e.startsWith(t)?e.slice(t.length).replace(/^·/,""):"";return{prefix:t,name:n.characterName||i||e}}function an(n){return Math.max(0,H1.indexOf(n?.rarity))}function as(n){let e=2166136261;for(let t of String(n))e=Math.imul(e^t.charCodeAt(0),16777619);return e>>>0}function Jr(n=871){return()=>(n=Math.imul(n,1664525)+1013904223>>>0,n/4294967296)}function Nn(n,e){let t=document.createElement("canvas");return t.width=n,t.height=e,t}function bn(n,e,t,i,s,r){n.fillStyle=e,n.fillRect(t,i,s,r)}function li(n,e,t){n.fillStyle=t,n.beginPath(),n.moveTo(e[0],e[1]);for(let i=2;i<e.length;i+=2)n.lineTo(e[i],e[i+1]);n.closePath(),n.fill()}function Bi(n,e,t,i,s,r,a=12){li(n,[e+a,t,e+i,t,e+i-a,t+s,e,t+s],r)}function jr(n,e,t=700,i=G1){n.font=t+" "+e+"px "+i}function dn(n,e,t,i,s,r=Ui,a={}){jr(n,s,a.weight??800,a.mono?Qf:G1),n.fillStyle=r,n.textAlign=a.align??"left",n.textBaseline="alphabetic",a.width?n.fillText(String(e??""),t,i,a.width):n.fillText(String(e??""),t,i)}function z1(n,e,t){let i=[],s="";for(let r of String(e??""))(r===`
`||s&&n.measureText(s+r).width>t&&!/[，。！？、；：”’）]/u.test(r))&&(i.push(s),s="",r===`
`)||(s+=r);return s&&i.push(s),i}function W1(n,e,t,i,s,r){let a,o;do{if(jr(n,s,r),a=z1(n,e,t),o=s*1.27,a.length*o<=i||s<=12)break;s--}while(s>0);if(a.length===2&&!String(e).includes(`
`)&&n.measureText(a[1]).width<t*.32){let l=n.measureText(String(e)).width,c=z1(n,e,Math.min(t,l*.59));c.length===2&&(a=c)}return{lines:a,step:Math.min(o,i/Math.max(1,a.length))}}function X1(n,{lines:e,step:t},i,s,r,a){n.fillStyle=a,n.textAlign="left",n.textBaseline="top",e.forEach((o,l)=>n.fillText(o,i,s+l*t,r)),n.textBaseline="alphabetic"}function q1(n,e,t,i,s,r,a,o,l=500){X1(n,W1(n,e,s,r,a,l),t,i,s,o)}function Fl(n,e,t,i,s,r,a){let o=Jr(r),l=[],c=0;for(let h=0;h<32;h++){let f=1+Math.floor(o()*4),u=1+Math.floor(o()*2);l.push([c,f]),c+=f+u}n.fillStyle=a;for(let[h,f]of l)n.fillRect(e+h*i/c,t,f*i/c,s)}function WS(n,e,t,i,s,r,a=17){n.save(),n.beginPath(),n.rect(e,t,i,s),n.clip();for(let o=-s;o<i+s;o+=a)Bi(n,e+o,t,a*.52+s*.36,s,r,s*.36);n.restore()}function Y1(n,e,t,i,s,r,a=13){n.fillStyle=r;for(let o=0;o*a<s;o++)for(let l=0;l*a<i;l++){let c=l*a+o%2*a*.5,h=.8+2.3*(1-c/i);n.beginPath(),n.arc(e+c,t+o*a,Math.max(.6,h),0,Math.PI*2),n.fill()}}function kp(n,e,t,i,s){let r=n.createLinearGradient(e,t,e+i,t+s);for(let[a,o]of[[0,"#666e7a"],[.21,"#f0f4fb"],[.34,"#a3acb9"],[.48,"#737b87"],[.51,"#d9dfe7"],[.73,"#f4f6fa"],[1,"#79828f"]])r.addColorStop(a,o);return r}function XS(n,e,t){bn(n,Hp,0,0,Ye,gt),li(n,[0,40,368,0,150,678,0,724],"#292f38"),li(n,[640,190,640,850,251,896],"#101317");let i=Jr(e);for(let s=0;s<64;s++){let r=i()*Ye;bn(n,"rgba(226,233,246,.055)",r,0,.7,gt)}Y1(n,13,89,208,459,"#e1e8f51a",16),Bi(n,35,462,111,9,t,4)}function $1(n,e,t,i,s,r=!0){n.save(),n.translate(e,t),n.scale(i,i);let a=[0,62,51,0,226,0,175,62,113,62,148,20,118,20,84,62],o=[41,152,92,89,151,89,117,132,147,132,181,89,267,89,215,152];r&&(n.translate(5,7),li(n,a,kn),li(n,o,kn),n.translate(-5,-7)),li(n,a,s),li(n,o,s),li(n,[23,89,40,69,236,69,219,89],Fp),n.restore()}function Np(n,e,t,i,s,r,a=.24){if(!e?.width||!e.height)return;let o=Math.max(s/e.width,r/e.height),l=s/o,c=r/o;n.drawImage(e,(e.width-l)*.5,(e.height-c)*a,l,c,t,i,s,r)}function qS(n,e,t,i,s,r){let a=Math.min(s/e.width,r/e.height),o=e.width*a,l=e.height*a;n.drawImage(e,t+(s-o)/2,i+(r-l)/2,o,l)}function K1(n,e,t,i,s,r,a,o,l="left"){if(t==null||Number.isInteger(t)){dn(n,e,i,s,r,a,{mono:!0,width:o,align:l});return}let c=String(Math.ceil(t)).length;jr(n,r,800,Qf);let h=Math.min(n.measureText("0").width,o/c),f=l==="right"?i-c*h:i;n.save(),n.beginPath(),n.rect(f,s-r*.82,c*h,r),n.clip(),n.fillStyle=a,n.textAlign="center",n.textBaseline="alphabetic";for(let u=0;u<c;u++){let{current:d,next:p,offset:v}=qf(t,10**(c-u-1)),g=f+(u+.5)*h,m=s-v*r;n.fillText(d,g,m,h),v&&n.fillText(p,g,m+r,h)}n.restore()}function jf(n,e,t,i,s,r=!1,a){let o=String(a==null?t??0:Math.ceil(a));jr(n,48,800,Qf);let l=Math.min(132,n.measureText(o).width),c=49,h=r?24:11,f=i-(c+h+l)/2;Bi(n,f,s-28,c,29,Hp,5),dn(n,e,f+c/2,s-7,16,Ui,{mono:!0,align:"center"}),r&&Ai(n,f+c+12,s-15,9,"#f7e4ff"),K1(n,t??0,a,f+c+h,s+2,48,r?Nl(n,f,s):Ui,l)}function YS(n,e,t){bn(n,"#5c636d",0,797,Ye,99),bn(n,an(e)===1?"#141921":"#0b0b0c",0,800,Ye,85),bn(n,"#929ba7",319,812,2,56),bn(n,"#171a1f",309,823,22,33),Fl(n,303,831,34,15,878,"#747b87"),t||(jf(n,"ATK",e.atk,161,853),jf(n,"HP",e.hp,479,853)),bn(n,kn,0,885,Ye,11)}function Nl(n,e,t){let i=n.createLinearGradient(e,t-28,e+85,t+6);for(let[s,r]of[[0,"#ffffff"],[.29,"#c8e5ff"],[.5,"#fffdf6"],[.66,"#f4d8fa"],[.79,"#f8f9ff"],[1,"#ffe6be"]])i.addColorStop(s,r);return i}function eu(n,e,t,i=!1){let s=Math.min(5,Math.max(0,Number(e.breaks)||0)),r=t<2?617:Ye-(t===4?45:31),a=t<2?85:86,o=t<2?31:16,l=t<2?8:5.8,c=t<2?7:5.8;n.save();for(let h=0;h<5;h++){let f=r-(4-h)*o;n.beginPath(),n.moveTo(f,a-c),n.lineTo(f+l,a),n.lineTo(f,a+c),n.lineTo(f-l,a),n.closePath(),h<s?(n.fillStyle=i?Nl(n,f-28,a):t>=3?"#ffe1a8":"#e2edf9",s===5&&(n.shadowColor=i?"#daa6ff":t>=3?"#ffe1a8":"#b8d4ef",n.shadowBlur=Math.max(2,3*Math.abs(n.getTransform().a))),n.fill(),n.strokeStyle=i?"#fcf5ff":"#ffffffaa",n.lineWidth=.8):(n.strokeStyle="#abbacd99",n.lineWidth=1.45),n.stroke()}n.restore()}var Bp=14,Z1=5;function Gp(n,e,t,i){let s=t<2,r=t===4?45:32,a=s?123:r,o=s?666:798,l=s?53:44,h=(s?479:Ye-r*2-180)-(i?Bp*2+Z1:0);jr(n,l,900);let f=n.measureText(e).width,d=s&&(f>580||i&&e.includes(`
`))?W1(n,e,h,65,40,850):null,p=d?n.measureText(d.lines[0]||"").width:f,v=d?Math.max(...d.lines.map(g=>n.measureText(g).width)):f;return{x:a,y:o,size:l,width:h,wrapped:d,inkWidth:Math.min(v,h),end:a+Math.min(p,h)}}function tu(n,e,t,i,s=Ui,r=Gp(n,e,t,i)){let{x:a,y:o,size:l,width:c,wrapped:h}=r;return h?X1(n,h,a,613,c,s):dn(n,e,a,o,l,s,{weight:900,width:c}),r}function Wp(n,e,t,i,s){if(t===0||!e.isFoil||s<.96)return;let r=yf(i,as(e.id));if(r<0)return;let a=kl(e).name,o=Gp(n,a,t,!0);if(!o.inkWidth)return;let l=o.x+(1.84*r-.42)*o.inkWidth,c=o.inkWidth*.34,h=t<2?641:771.5,f=n.createLinearGradient(l-c,h-c*.24,l+c,h+c*.24);for(let[u,d]of[[0,"#66efff00"],[.22,"#66efff"],[.38,"#fff5c4"],[.52,"#c280ff"],[.76,"#ff87c7"],[1,"#ff87c700"]])f.addColorStop(u,d);tu(n,a,t,!0,f,o)}function Op(n,e,t){return(i,s,r,a,o=1)=>{i.drawImage(n,0,0,Ye,gt),Wp(i,e,t,a,o)}}function $S(n,e,t,i){let s=Math.max(0,Math.min(1,(i-.86)/.11));if(!s)return;let{end:r}=Gp(n,kl(e).name,t,!0),a=r+Z1+Bp*.75,o=t<2?628:767,l=Bp*(1+Math.sin(Math.PI*s)*.13),c=n.createLinearGradient(a-l*.72,o-l,a+l*.72,o+l);for(let[h,f]of[[0,"#96f7ff"],[.27,"#c2eeff"],[.5,"#fffaf3"],[.71,"#ffd8fb"],[.86,"#d5a2f8"],[1,"#ffe3a3"]])c.addColorStop(h,f);n.save(),n.globalAlpha*=s,Ai(n,a,o,l,c),n.restore()}function zp(n,e,t,i,s=!1,r){if(s){jr(n,29,800,Qf);let a=Math.min(93,n.measureText(String(e)).width);Ai(n,t-a-11,i-10,6,"#f3dfff")}K1(n,e??0,r,t,i+2,29,s?Nl(n,t-76,i):Ui,s?93:100,"right")}function KS(n,e,t,i,s,r){let[a,o]=s,l=i>=.48;if(i>=.96&&e.isFoil){let c=t===4?Ye-45:Ye-24;Bi(n,c-91,95,91,16,Nl(n,c-88,104),4),dn(n,"\u2726 \u95EA / KIRA",c-45,107,12,kn,{mono:!0,align:"center",width:80})}if($S(n,e,t,i),i>=.96&&e.breaks>=5&&eu(n,e,t,!0),t<2)jf(n,"ATK",a,161,853,l,r?.atk),jf(n,"HP",o,479,853,l,r?.hp);else{let c=Ye-(t===4?45:32);zp(n,a,c,803,l,r?.atk),zp(n,o,c,840,l,r?.hp)}}function Xp(n,e,t,i,s){let r=s?.level??e.breaks,a=s?[s.atk,s.hp]:[Hr(e,"atk",i),Hr(e,"hp",i)],o={...e,breaks:r};KS(n,o,t,e.isFoil?i:0,a,s?.statRoll),e.revealInk&&!(e.isFoil&&i>=.96&&r===5)&&eu(n,o,t)}function J1(n,e,t,i,s){if(!(i<=0)){if(n.save(),ys(n,Ye,gt,i),t===1){let r=n.createLinearGradient(0,0,Ye,gt*.76);r.addColorStop(0,"#a7c9ed99"),r.addColorStop(.32+.19*Math.sin(s*.63),"#f2ddffb0"),r.addColorStop(1,"#d4f4ff62"),n.strokeStyle=r,n.lineWidth=5,n.strokeRect(3,3,Ye-6,gt-6)}if(t!==2&&t!==0){let r=Jr(as(e.id)%541+62);for(let a=0;a<(t===4?9:14);a++){let o=Ye*(.04+.92*r()),l=r(),c=1.2+2.2*r(),h=114+(l+s*(t===4?.033:.016))%1*570;t>=3&&o>182&&o<452&&h<435||(n.globalAlpha=.27+.52*(.5+.5*Math.sin(a*3.4+s)),Ai(n,o,h,c,["#f9e1ff","#c6efff","#fff6ca"][a%3]))}}n.restore(),vl(n,Ye,gt,i)}}function j1(n,e,t,i){let s=Math.min(1.6,t/Ye),{height:r,hudHeight:a,strips:o,nameStrip:l}=ns(e),c=Nn(Math.round(Ye*s),Math.round(r*s)),h=c.getContext("2d"),f=[0,1],u=Math.round(a*c.height/r);if(n.isFoil){h.save(),h.scale(c.width/Ye,c.height/r),h.translate(0,-l.offset);let{x:v,inkWidth:g}=tu(h,kl(n).name,e,!0);f=[v,g],h.restore()}let d;function p(v,g){let m=g?[g.atk,g.hp]:[Hr(n,"atk",v),Hr(n,"hp",v)],S=g?.level??n.breaks,M=g?.statRoll,y=[S,...m,M&&Math.round(M.atk*16),M&&Math.round(M.hp*16),v>=.48,v>=.96,Math.round(Math.max(0,Math.min(1,(v-.86)/.11))*20)].join(":");if(d===y)return!1;d=y,h.resetTransform(),h.clearRect(0,0,c.width,u);for(let{start:E,end:b,offset:w}of o)h.save(),h.setTransform(c.width/Ye,0,0,c.height/r,0,0),h.beginPath(),h.rect(0,E-w,Ye,b-E),h.clip(),h.translate(0,-w),Xp(h,n,e,v,g),h.restore();return!0}return p(i),{canvas:c,paint:p,nameSpan:f}}function nu(n,e=!1,t=e?"#667184":Nl(n,8,18)){Ai(n,7,11,5.5,t),dn(n,"KIRA EDITION",17,15,12,t,{mono:!0,width:99})}function ZS(n,e,t){let i=t===1?"#758293":"#fafafa",s=t===1?2:9;n.strokeStyle=i,n.lineWidth=s,n.strokeRect(s/2,s/2,Ye-s,gt-s),t===0&&Zg(n),e.revealInk||eu(n,e,t)}function JS(n,e,t,i,s,r){let a=an(e),o=as(e.id||e.name),l=Dp[a],c=Number(e.seriesId)||1;if(Jg(n,e,a,r),t?Lf(n,t):$1(n,172,234,1.1,"#667079"),e.artStatus==="pending"){bn(n,e.previewUrl?"#08323d40":"#071b28bb",0,0,Ye,608);for(let p=110;p<572;p+=11)bn(n,"rgba(19,236,246,.15)",0,p,Ye,1);let u=Math.round(Math.max(0,Math.min(1,Number(e.artProgress)||0))*100),d=442-u*2.8;bn(n,"#11e8ff65",0,d-10,Ye,10),bn(n,"#b5ffff",0,d,Ye,2),Bi(n,30,454,250,59,kn),Fl(n,56,466,96,22,o,Fp),dn(n,u+"%",253,489,27,GS,{mono:!0,align:"right"}),dn(n,"\u663E\u5F71\u4E2D",59,506,12,Ui)}li(n,[0,0,311,0,286,66,0,66],Ui),Fl(n,20,14,75,33,o,kn),dn(n,"SERIES 0"+c,106,27,13,Hp,{mono:!0}),dn(n,e.number||"\u2014",105,52,24,kn,{mono:!0,width:154}),li(n,[493,0,640,0,640,99,461,99],kn),a===0&&(Bi(n,493,11,132,62,"#e7e7e7",17),dn(n,"N",558,59,46,kn,{align:"center",weight:900})),jg(n,a),a===0&&li(n,[0,592,166,592,209,563,537,563,564,539,640,539,640,545,568,545,540,569,212,569,169,598,0,598],l);let{prefix:h,name:f}=kl(e);if(Bi(n,24,607,88,65,"#2a303a",11),i?qS(n,i,27,594,82,82):dn(n,Ts[e.classId]||"\u7279\u6B8A",69,646,25,Ui,{align:"center"}),h){jr(n,17,800);let u=Math.min(190,Math.max(69,n.measureText(h).width+22));Bi(n,126,587,u,25,l,6),dn(n,h,137,605,16,kn,{width:u-21})}tu(n,f,a,e.isFoil),bn(n,"#424a56",31,683,577,2),bn(n,Fp,31,683,43,3),dn(n,"SKILL",33,716,15,Up,{mono:!0}),dn(n,e.skillName||"\u2014",106,719,29,Ui,{width:489,weight:850}),q1(n,e.skillEffect,32,735,576,55,22,"#e0e5ec"),YS(n,e,s||e.revealInk),a===1&&If(n,kp(n,0,gt,Ye,-gt)),ZS(n,e,a)}function jS(n,e,t){let i=Zr[e-1];XS(n,93+e,i),bn(n,kp(n,-94,-70,940,990),0,0,Ye,gt),li(n,[0,47,543,47,380,739,0,837],kn),t?Np(n,t,9,89,622,720,0):$1(n,94,281,1.68,kp(n,0,0,311,182)),li(n,[0,681,179,681,211,652,640,652,640,864,0,864],kn),Bi(n,24,687,132,25,i,7),dn(n,"SERIES 0"+e,39,706,18,kn,{mono:!0}),dn(n,VS[e-1],26,771,59,Ui,{width:529,weight:900}),dn(n,"05 CARDS",33,810,21,Up,{mono:!0}),Fl(n,425,786,179,28,e*79,Up),bn(n,k1,0,0,Ye,91),n.strokeStyle="#391498",n.lineWidth=5,n.strokeRect(2.5,2.5,Ye-5,86),bn(n,kn,0,86,Ye,5),WS(n,14,18,83,36,kn,15),dn(n,"\u6495\u5F00",117,53,30,kn),dn(n,"TEAR   >>>",602,52,24,kn,{mono:!0,align:"right"});for(let s=0;s<Ul;s++)bn(n,kn,(s+.5)*Ye/Ul-4.5,72,9,4);bn(n,"#acb4bf",0,827,Ye,69);for(let s=2;s<Ye;s+=7)bn(n,s%2?"#7d8794":"#d4dce5",s,832,2,61)}var Vp=class{constructor(){this.images=new Map}get(e){if(!e)return Promise.resolve(null);if(this.images.has(e))return this.images.get(e);let t=new Image;t.crossOrigin="anonymous",t.decoding="async";let i=new Promise(s=>{let r=()=>{this.images.get(e)===i&&this.images.delete(e),s(null)};t.onload=()=>t.decode().then(()=>s(t),r),t.onerror=r});return t.src=e,this.images.set(e,i),this.images.size>48&&this.images.delete(this.images.keys().next().value),i}dispose(){this.images.clear()}};function QS(n,e){let t=1.2432432432432432;n.save(),n.translate(e-45*t,27),n.scale(t,t),n.transform(1,0,-Math.tan(Math.PI/18),1,0,0);let i=n.createLinearGradient(-3.1,6.6,48.1,30.4);i.addColorStop(0,"#8cf2e7"),i.addColorStop(.5,"#e7b7ff"),i.addColorStop(1,"#f0ff79"),bn(n,i,0,0,45,37);let s=new Path2D("M11.1 11.5H13.6V21.2Q13.6 24.1 16.1 24.1Q18.6 24.1 18.6 21.2V11.5H21.1V21.4Q21.1 26.7 16.1 26.7Q11.1 26.7 11.1 21.4Z M24.1 11.5H29.5Q34.6 11.5 34.6 16.1Q34.6 19 31.7 20.2L34.8 26.4H32.0L29 20.8H26.6V26.4H24.1Z M26.6 13.8V18.3H29.4Q32 18.3 32 16.1Q32 13.8 29.4 13.8Z");for(let[r,a]of[[-.68,"#397bd2"],[.68,"#c96643"],[0,"#161a1e"]])n.save(),n.translate(r,0),n.fillStyle=a,n.fill(s,"evenodd"),n.restore();n.restore()}var Za;function ew(){if(Za)return Za;Za=Nn(Ye,Math.ceil(gt*.22));let n=Za.getContext("2d"),e=Za.height,t=n.createLinearGradient(0,0,0,e);for(let[s,r]of[[0,0],[.32,.48],[.86,.88],[.91,.84],[.99,0]])t.addColorStop(s,`rgba(10,12,15,${r})`);n.fillStyle=t,n.fillRect(0,0,Ye,e);let i=n.createLinearGradient(0,0,Ye,0);for(let[s,r]of[[.018,0],[.061,1],[.939,1],[.982,0]])i.addColorStop(s,`rgba(0,0,0,${r})`);return n.globalCompositeOperation="destination-in",n.fillStyle=i,n.fillRect(0,0,Ye,e),Za}function V1(n,e,t){let i=t===4?45:32,s=Ye-i,r="#e5ff00",a=as(e.id||e.name);if(t===4)n.drawImage(ew(),0,gt*.78,Ye,gt*.22);else{let c=n.createLinearGradient(0,gt*.78,0,gt);c.addColorStop(0,"rgba(10,12,15,0)"),c.addColorStop(.32,"rgba(10,12,15,.48)"),c.addColorStop(1,"rgba(10,12,15,.88)"),bn(n,c,0,gt*.78,Ye,gt*.22)}if(Bi(n,i-5,29,154,37,"#0a0c10b8",8),Fl(n,i+8,41,36,12,a,"#e9edf2"),dn(n,e.number||"\u2014",i+53,55,17,Ui,{mono:!0,width:85}),t===4)QS(n,s+4);else if(t===3)dn(n,"SSR",s-38,60,30,"#23152b",{align:"center",weight:900,mono:!0});else{let c=n.createLinearGradient(0,24,22,83);for(let[h,f]of[[0,"#ffffff"],[.38,Dp[t]],[.48,"#858996"],[.56,"#f7f4ed"],[1,Dp[t]]])c.addColorStop(h,f);Bi(n,s-84,27,88,46,t===2?"#102026d9":c,13),dn(n,H1[t],s-38,60,30,t===2?"#d7fff5":kn,{align:"center",weight:900,mono:!0})}e.revealInk||eu(n,e,t),t===3&&Bi(n,i-11,724,s-i+22,140,"#bcd7d916",12),n.save(),n.shadowColor="#040509",n.shadowBlur=5;let{prefix:o,name:l}=kl(e);dn(n,[o,Ts[e.classId]].filter(Boolean).join("  /  "),i,751,16,r,{width:295}),tu(n,l,t,e.isFoil),dn(n,e.skillName||"",i,831,23,Ui,{width:s-i-176}),q1(n,e.skillEffect||"",i,843,s-i-174,31,16,"#ebeff4",600);for(let[c,[h,f]]of[["ATK",e.atk],["HP",e.hp]].entries()){let u=803+c*37;dn(n,h,s-145,u,15,r,{mono:!0}),!e.isFoil&&!e.revealInk&&zp(n,f,s,u)}e.artStatus==="pending"&&dn(n,"\u663E\u5F71 "+Math.round(100*(e.artProgress||0))+"%",i,93,17,Ui,{mono:!0}),n.restore(),t===2&&(n.strokeStyle="#a8dbd666",n.lineWidth=1.3,n.strokeRect(2,2,Ye-4,gt-4))}function tw(n,e){bn(n,"#0e141c",0,0,Ye,gt);let t=n.createRadialGradient(402,302,9,402,302,640);t.addColorStop(0,e+"a3"),t.addColorStop(1,e+"03"),bn(n,t,0,0,Ye,gt),n.lineWidth=1,n.strokeStyle="#dff4fc2e",n.beginPath();for(let i=-680;i<=Ye;i+=49)n.moveTo(i,0),n.lineTo(i+670,gt);for(let i=55;i<gt;i+=55)n.moveTo(0,i),n.lineTo(Ye,i);n.stroke(),li(n,[0,107,130,0,308,0,0,374],e+"42"),li(n,[0,513,483,0,506,0,0,560],"#caf9fa26"),Y1(n,6,248,145,410,"#e5f6ff51",11)}function Jf(n){let e=n.getContext("2d");return e.imageSmoothingQuality="high",e.setTransform(n.width/Ye,0,0,n.height/gt,0,0),e}function nw(n,e,t,i,s,r){let a=an(e),o=Math.max(1,Math.min(4,Number(e.seriesId)||1)),l=(k=t)=>Nn(k,Math.ceil(k*gt/Ye)),c=i==="layers",h=i==="inspect-front",f="./assets/series-"+o+".webp",u=e.artUrl||"",d=!e.artLayout&&(e.artStatus==="ready"||u.includes("/game-media/")),p=e.artLayout==="scene"||d||a===3&&e.previewUrl&&e.artLayout!=="layered",v=a===2||!p,g=u===f?"":u,m=v?e.sceneSubjectUrl||e.cutoutUrl||(!e.artLayout||a===2?g:""):"",S=a===2?"":e.previewUrl||(e.artLayout||p?u:f),M=HS[o-1],y=Math.min(t,2048),E=a===4?Math.min(Math.max(2048,t),Math.ceil(y*(1+2*.216)/(1+2*.06))):y,b=r?{...r.images,featureCenter:r.meta.featureCenter}:c||h||a>=3?{hud:l(),subject:m?l(E):Nn(1,1),subjectFoil:a===4?m?l(Math.min(640,y)):Nn(1,1):null,ssrGuide:a===3?u1():null,scene:a>2||h?l(y):null,accentColor:M}:null,w=r||c?b.hud:l();b&&!r&&V1(Jf(b.hud),e,a);let C=!0,_=null,x=null,R=null,L=null,U=null,N=null,V={x:.5,y:.25},J=as(e.id);function ce(k){a===4&&x&&!x.transparent?Np(k,x.image,0,0,Ye,gt,.12):a===2?f1(k,Ye,gt,M,J):_?Np(k,_,0,0,Ye,gt,.12):tw(k,M),a===3&&x&&!x.transparent&&Mp(k,x,35,30,Ye-70,gt*1.02)}function Z(k){if(!x||a===3&&!x.transparent)return;if(a===4){if(x.transparent){let ye=.06,ue=gt*.03;$g(k,x,-Ye*ye,ue,Ye*(1+2*ye),gt*(1+ye)-ue)}return}let re=x.transparent?0:35;Mp(k,x,re,30,Ye-2*re,gt*1.02)}function oe(k,re=0,ye=0,ue=0,Fe=1,nt){if(a===4){let vt=(1-$r)/(2*zs);re=Math.max(-vt,Math.min(vt,re)),ye=Math.max(-vt,Math.min(vt,ye))}if(k.save(),k.beginPath(),k.rect(0,0,Ye,gt),k.clip(),b?.scene)if(a===4){let vt=1/$r;k.drawImage(b.scene,Ye*((1-vt)/2-re*zs*vt),gt*((1-vt)/2-ye*zs*vt),Ye*vt,gt*vt)}else if(a===3&&x?.transparent){let vt=Math.min(.04,Math.max(-.04,re*.04)),Me=Math.min(.04,Math.max(-.04,ye*.04));k.drawImage(b.scene,Ye*vt,gt*Me,Ye,gt)}else{let vt=a===2?7:0;k.drawImage(b.scene,-vt*(1+re),-vt*(1+ye),Ye+2*vt,gt+2*vt)}else ce(k);a===2?(Ap(k,Ye,gt,M,J,re,ye),e.isFoil&&Fe>0&&(k.save(),ys(k,Ye,gt,Fe),Ap(k,Ye,gt,M,J,re,ye,!0),k.restore())):a===4?(R1(k,re,ye,ue,x?.transparent,b.featureCenter),F1(k,re,ye,ue)):(v1(k,ue,re,ye,V),m1(k,re,ye,ue)),k.save(),a===2&&x?.transparent&&(k.shadowColor=M,k.shadowOffsetX=2+3*re,k.shadowOffsetY=-2-3*ye,k.shadowBlur=3),x&&(a===4?(k.translate(Ye*(Il*re-.216),gt*(Il*ye-.216)),k.scale(1+2*.216,1+2*.216),k.save(),k.shadowColor="rgba(41,43,66,.24)",k.shadowBlur=b.subject.width*.009,k.shadowOffsetX=(.007-re*.024)*k.canvas.width,k.shadowOffsetY=(.009-ye*.024)*k.canvas.height,k.drawImage(b.subject,0,0,Ye,gt),k.restore(),R&&I1(k,R,re,ye,ue)):a===3&&x.transparent?(k.shadowColor="#ddbb7f",k.shadowBlur=2,k.drawImage(b.subject,-Ye*re*.02,-gt*ye*.02,Ye,gt)):b?k.drawImage(b.subject,0,0,Ye,gt):Z(k)),k.restore(),a===3&&g1(k,ue,re),b?k.drawImage(b.hud,0,0,Ye,gt):V1(k,e,a),e.isFoil&&J1(k,e,a,Fe,ue),(e.isFoil||e.revealInk)&&Xp(k,e,a,Fe,nt),Wp(k,e,a,ue,Fe),a===3&&kg(k,re,ye,ue),k.restore()}function xe(){if(b){if(b.accentColor=M,b.hasSubject=!!x?.transparent,b.scene&&ce(Jf(b.scene)),x){let k=Jf(b.subject);if(k.clearRect(0,0,Ye,gt),k.save(),a===4){let re=1/(1+2*.216);k.scale(re,re),k.translate(Ye*.216,gt*.216)}Z(k),a===4&&x.transparent&&L!==x&&(R=P1(b.subject,b.subjectFoil,!c),b.featureCenter=R.face,L=x),k.restore()}if(a===4&&!b.hasSubject&&(!m||x)&&(x||_)&&U!==(x||_)&&(b.featureCenter=Cp(b.scene),U=x||_),a===3){let k=x||_,re=x?.transparent?null:_;k&&(k!==U||re!==N)&&(V=d1(b.ssrGuide,x?.transparent?b.subject:b.scene,!!x?.transparent),U=k,N=re)}}c||oe(Jf(w))}if(r){if(x=r.meta.hasFigure?{transparent:r.meta.transparent}:null,V=r.meta.faceCenter,b.mask){let k=Nn(b.mask.width,b.mask.height);R={...b,face:b.featureCenter,reflection:k,ctx:k.getContext("2d")}}return{canvas:w,drawPaper:oe,dispose(){}}}let we=[];xe(),m&&we.push(n.get(m).then(async k=>{if(!C)return;let re=wl(k,m===e.fallbackPortrait);if(!re&&a===2&&g&&g!==m&&(re=wl(await n.get(g),g===e.fallbackPortrait)),a>=3&&!re?.transparent&&e.cutoutUrl&&e.cutoutUrl!==m){let ye=wl(await n.get(e.cutoutUrl),e.cutoutUrl===e.fallbackPortrait);ye?.transparent&&(re=ye)}if(!(!C||!re))return x=re,M=x?.accent||M,xe(),s(),!!k})),a>2&&we.push(n.get(S||f).then(async k=>{let re=!!k;if(!k&&C&&e.previewUrl&&u&&(k=await n.get(u)),!k&&C&&S!==f&&(k=await n.get(f)),!(!C||!k))return _=k,xe(),s(),re}));let Be=h||a>=3&&!c?oe:i==="front"&&e.isFoil?Op(w,e,a):null,Re=()=>Promise.all(we);async function j(){if(!(await Re()).every(Boolean)||!C)return null;if(a<3)return{images:{face:w}};let k={scene:b.scene,hud:b.hud};return x&&(k.subject=b.subject),R&&Object.assign(k,{mask:R.mask,silhouette:R.silhouette,starMask:R.starMask}),{images:k,meta:{hasFigure:!!x,transparent:!!x?.transparent,faceCenter:V,featureCenter:b.featureCenter}}}return{canvas:w,layers:b,drawPaper:Be,ready:Re,snapshot:j,dispose(){C=!1}}}function Q1(){let n=new Vp,e,t=new Map,i=new Map;return{anisotropy:1,detailWidth:1024,tableWidth:512,backMask(s){return t.has(s)||t.set(s,r1(s)),t.get(s)},sheet(s,r={},a=1024,o=()=>{},l){let c=["front","layers","inspect-front","webgl-front"].includes(s),h=Math.max(128,Math.round(a));if(l?.images.face){let oe=l.images.face,xe=Nn(oe.width,oe.height);return xe.getContext("2d").drawImage(oe,0,0),{canvas:xe,drawPaper:Op(xe,r,an(r)),dispose(){}}}if(c&&!r.mystery&&an(r)>=2)return nw(n,r,h,s,o,l);let f=an(r),u=!!(c&&!r.mystery&&r.isFoil),d=s==="inspect-front",p=f===0&&u,v=s==="webgl-front"&&(f===1||p)&&!r.mystery,g=u&&(d||s==="webgl-front");if(c&&(s=r.mystery?"hidden":"front"),s==="back"||s==="hidden"){let oe=s==="hidden"||r.mystery?0:an(r),xe=i.get(oe);if(!xe||xe.width<h){xe=Nn(h,Math.ceil(h*gt/Ye));let we=xe.getContext("2d",{alpha:!1});we.scale(xe.width/Ye,xe.height/gt),s1(we,oe),i.set(oe,xe)}return{canvas:xe,dispose(){}}}let m=Nn(h,Math.ceil(h*gt/Ye)),S=m.getContext("2d",{alpha:!1}),M=Math.min(h,1024),y=()=>Nn(M,Math.round(M*gt/Ye)),E=v||p?y():null,b=null,w=null,C=!0,_=null,x=null,R=null,L=Math.max(1,Math.min(4,Number(r.seriesId)||1));function U(oe,xe,we,Be,Re=0,j=0){if(p&&we>0){let k=Math.round((Re*.93-j*.46)*640);if(w!==k){b??=y();let re=b.getContext("2d");re.setTransform(b.width/Ye,0,0,b.height/gt,0,0),re.clearRect(0,0,Ye,gt),Uf(re,Re,j),re.globalCompositeOperation="destination-in",re.drawImage(E,0,0,Ye,gt),re.globalCompositeOperation="source-over",w=k}oe.save(),ys(oe,Ye,gt,we),oe.drawImage(b,0,0,Ye,gt),oe.restore()}u&&J1(oe,r,f,we,xe),Xp(oe,r,f,we,Be)}let N=()=>{C&&(S.setTransform(m.width/Ye,0,0,m.height/gt,0,0),s==="pack"?jS(S,L,_):(f===0&&(e??=Rf(S)),JS(S,r,x,R,u,e),E&&(p?Qg(E,x,r.artStatus==="pending"):bp(E,x,r.artStatus==="pending",v),w=null),u&&!g&&U(S,0,1)))};N();let V=[];if(s==="pack"||s==="front"){let oe="./assets/series-"+L+".webp",xe=r.artUrl!==oe?r.artUrl:"",we=s==="pack"?"./assets/street/series-"+L+".png":r.cutoutUrl||xe,Be=()=>{C&&(N(),o())};V.push(n.get(we).then(async Re=>{let j=!we||!!Re,k=!Re&&C&&s==="front"&&xe?xe:we;return k!==we&&(Re=await n.get(k)),C&&Re&&(s==="pack"?_=Re:x=wl(Re,k===r.fallbackPortrait),Be()),j})),s==="front"&&Ts[r.classId]&&V.push(n.get("./assets/street/"+r.classId+".png").then(Re=>(C&&Re&&(R=Re,Be()),!!Re)))}let J=d&&(f===1||u||r.revealInk)?(oe,xe,we,Be,Re=1,j)=>{if(oe.drawImage(m,0,0,Ye,gt),f===1){E||(E=y(),b=y(),bp(E,x,r.artStatus==="pending",!1));let k=Math.round(-xe*474+we*245);k!==w&&(e1(E,b,k),w=k),oe.drawImage(b,0,0,Ye,gt)}(u||r.revealInk)&&U(oe,Be,Re,j,xe,we),Wp(oe,r,f,Be,Re)}:u&&!g?Op(m,r,f):null,ce=()=>Promise.all(V);async function Z(){return(await ce()).every(Boolean)&&C?{images:{face:m}}:null}return{canvas:m,spotPlate:v?E:null,drawPaper:J,ready:ce,snapshot:Z,dispose(){C=!1,E=b=null}}},dispose(){i.clear(),t.clear(),n.dispose(),e=null}}}var iw=12963029,yn=(n=0,e=0,t=0)=>new B(n,e,t),kt=ka.clamp,Bn=ka.lerp,Jn=n=>n*n*(3-2*n),pi=Math.PI*2;function Bl(n,e,t){let i=new Ki,s=-n/2,r=-e/2;return i.moveTo(s+t,r),i.lineTo(s+n-t,r),i.quadraticCurveTo(s+n,r,s+n,r+t),i.lineTo(s+n,r+e-t),i.quadraticCurveTo(s+n,r+e,s+n-t,r+e),i.lineTo(s+t,r+e),i.quadraticCurveTo(s,r+e,s,r+e-t),i.lineTo(s,r+t),i.quadraticCurveTo(s,r,s+t,r),i}function ev(){let n=Nn(256,256),e=n.getContext("2d"),t=Jr(1654);e.fillStyle="#929292",e.fillRect(0,0,256,256);for(let s=0;s<256;s++){let r=Math.floor(95+t()*90);e.fillStyle="rgb("+[r,r,r].join(",")+")",e.fillRect(0,s,256,1);for(let a=0;a<4;a++)e.fillStyle="rgba(255,255,255,.13)",e.fillRect(t()*256,s,4+t()*28,1)}let i=new bi(n);return i.wrapS=i.wrapT=js,i.repeat.set(2,2),i}function tv(n,e){n.traverse(t=>{for(let i of[].concat(t.material||[]))for(let s of[...Object.values(i),...Object.values(i.uniforms||{}).map(r=>r.value)])s?.userData?.sharedCardBack||s?.isTexture&&!s.isRenderTargetTexture&&s.anisotropy!==e&&(s.anisotropy=e,s.needsUpdate=!0)})}function Ja(n=iw,e=.28){return new ni({color:n,metalness:.78,roughness:e})}function Sn(n,e,t,i=0,s=0,r=0){let a=new tn(e,t);return a.position.set(i,s,r),n.add(a),a}function qp(n,e,t,i,s,r,a=0,o=0,l=0,c=.025,{curveSegments:h=7,bevelSegments:f=3}={}){let u=new ks(Bl(e,t,s),{depth:i,bevelEnabled:c>0,bevelSegments:f,steps:1,bevelSize:c,bevelThickness:c,curveSegments:h});u.translate(0,0,-i*.5);let d=Sn(n,u,r,a,o,l);return d.castShadow=!0,d.receiveShadow=!0,d}function ur(n,e,t,i=1){let s=[];for(let l of e)for(let c=1;c<l.length;c++)s.push(...l[c-1],...l[c]);let r=new jt;r.setAttribute("position",new Ct(s,3));let a=new Qs({color:t,transparent:i<1,opacity:i,depthWrite:!1}),o=new Fo(r,a);return n.add(o),o}function Yp(n,e,t,i,s=0,r=0){return Bl(n,e,t).getPoints(10).map(a=>[a.x+s,a.y+r,i])}function ja(n){let e=new Set,t=new Set,i=new Set;n.traverse(s=>{if(s.geometry&&e.add(s.geometry),s.material)for(let r of[].concat(s.material))t.add(r);s.userData.cancelPrint?.(),s.userData.disposeTarget?.(),s.isInstancedMesh&&s.dispose()});for(let s of t)if(!s.userData.sharedCardBack){for(let r of Object.values(s))r?.isTexture&&i.add(r);for(let r of Object.values(s.uniforms||{}))r?.value?.isTexture&&i.add(r.value);s.dispose()}for(let s of e)s.dispose();for(let s of i)s.userData.sharedCardBack||s.dispose();n.clear()}function nv(n){let e=new Cr;e.background=new dt(5923436);let t=[[-5,2,4,5,8,1,16777215,3.8],[4,2,3,1.4,7,1,14086143,3.7],[2,-4,4,7,.7,.7,13953018,1.7],[-2,6,-2,6,2,3,15069183,1.9],[0,0,-5,8,8,1,4607576,.8]];for(let[r,a,o,l,c,h,f,u]of t)Sn(e,new ms(l,c,h),new rn({color:new dt(f).multiplyScalar(u)}),r,a,o);let i=new za(n),s=i.fromScene(e,.025,.1,35);return i.dispose(),ja(e),s}function iv(n,e,t){let o=t-.012,l=[[n/2-t,e/2-t],[-n/2+t,e/2-t],[-n/2+t,-e/2+t],[n/2-t,-e/2+t]],c=[];l.forEach(([M,y],E)=>{for(let b=0;b<=24;b++){let w=(E+b/24)*Math.PI/2;c.push([M,y,Math.cos(w),Math.sin(w)])}});let h=[0,0,.02],f=[.5,.5],u=[];for(let[M,[y,E,b,w]]of c.entries()){let C=y+o*b,_=E+o*w;h.push(C,_,.02),f.push(.5+C/(n-2*.012),.5+_/(e-2*.012)),u.push(0,M+1,(M+1)%c.length+1)}let d=new jt;d.setAttribute("position",new Ct(h,3)),d.setAttribute("uv",new Ct(f,2)),d.setIndex(u),d.computeVertexNormals();let p=[],v=[],g=[];function m(M,y){let E=y/8*Math.PI/2,b=y===8?0:Math.cos(E),w=Math.sin(E),C=o+.012*b,_=M*(.02-.012*(1-w)),x=p.length/3;for(let[R,[L,U,N,V]]of c.entries()){if(p.push(L+C*N,U+C*V,_),v.push(b*N,b*V,w*M),x===0)continue;let J=x-c.length+R,ce=x-c.length+(R+1)%c.length;g.push(J,ce,J+c.length,ce,ce+c.length,J+c.length)}}for(let M=8;M>=0;M--)m(-1,M);for(let M=0;M<=8;M++)m(1,M);let S=new jt;return S.setAttribute("position",new Ct(p,3)),S.setAttribute("normal",new Ct(v,3)),S.setIndex(g),{face:d,rim:S}}var sv=`
${wf}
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
  float frameTime=uTime*${ar};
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
`;var rv=`
${Fg}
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
`;var av=`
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
  breathTime *= ${ar};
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
`,ov=`
varying vec2 printUV;
varying vec2 uTilt;
uniform float uRarityLevel;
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
`,lv=ov+Wa+Ag+`
uniform sampler2D face;
uniform sampler2D spotPlate;
#if CARD_RANK == 0
${Df}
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
`,cv=ov+Wa+Tg+`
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
${c1}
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
${rv}
#elif CARD_RANK == 4
${sv}
#endif

#if CARD_RANK == 4
vec2 subjectUV() {
  // Every pass samples the same moving silhouette, including shadow and outer glints.
  vec2 shift=clamp(subjectProjection*${3.6.toFixed(1)}+uTilt*${Il},-${.216},${.216});
  return (trimUV+shift+${.216})/(1.+2.*${.216});
}
vec4 urLayer(vec2 p) {
#if UR_LAYER == 0
  // Limit travel, not the sampled UV: an edge-on view never repeats the outer texel row.
  const float crop=${$r}, bleed=(1.-crop)*.5;
  vec2 travel=clamp((p-trimUV)*crop-uTilt*${zs},-bleed,bleed);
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
`;function Kp(n){return"vec3("+n.slice(1).match(/../g).map(t=>{let i=parseInt(t,16)/255;return(i<=.04045?i/12.92:((i+.055)/1.055)**2.4).toFixed(6)}).join(",")+")"}var hv=`
uniform sampler2D machiningMap;
#if BACK_LEVEL == 3
const vec3 champagneValley=${Kp(nn.valley)};
const vec3 champagneFace=${Kp(nn.face)};
const vec3 champagnePeak=${Kp(nn.peak)};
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
  float run=(corner.x+corner.y-${or.start.toFixed(1)})/${or.span.toFixed(1)};
#if BACK_LEVEL == 2
  float flowPhase=run-uTime*${or.silverRate}-quadrant*${or.stagger};
#else
  float flowPhase=1.-run-uTime*${or.goldRate}-quadrant*${or.stagger};
#endif
  float head=studioStrip(flowPhase,.036), tail=studioStrip(flowPhase+.044,.062);
  metal+=rail*(flash*.82*head+face*.28*tail)*(.55+.45*float(BACK_DETAIL));
  return mix(original,metal,tool.a);
}
`;var fv=`
${wf}
float perimeterGlint(vec2 centered, float t) {
  float turns = atan(centered.y,centered.x+.000001)/6.2831853;
  return pow(abs(cos(6.2831853*(turns-t*.135))),19.);
}
`,rw=`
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
`,aw=`
uniform sampler2D baseMap, backMaskMap;
uniform sampler2D kiraBackPrint;
uniform float uFoilCue;
uniform float uTime, uRarityLevel;
varying vec2 printUV, uTilt;
${Wa}
#if BACK_LEVEL == 0
${Df}
#endif
const float TAU = 6.28318530718;
#if BACK_LEVEL == 4
${fv}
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
${Yg}
#endif
#if BACK_LEVEL == 2 || BACK_LEVEL == 3
${hv}
#endif
#if BACK_LEVEL == 4
${Bg}
${Og}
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
`;function Zp(n,e){let t=new Aa(n.data,n.width,n.height,ui);return t.flipY=!0,t.minFilter=ki,t.magFilter=ei,t.generateMipmaps=!0,t.anisotropy=e,t.needsUpdate=!0,t}function uv(n,e,t,i,s,r,a){return new Wt({name:"CardBackHoloShader",defines:{BACK_LEVEL:i,BACK_DETAIL:Number(r)},uniforms:{baseMap:n,backMaskMap:{value:e},kiraBackPrint:{value:t},...a&&{machiningMap:{value:a}},uRarityLevel:{value:i},uTime:s,uIsFoil:{value:0},uFoilSweep:{value:1},uFoilCue:{value:0}},vertexShader:rw,fragmentShader:aw,toneMapped:!1})}function dv(n,e,t,i,s){n.onBeforeCompile=r=>{r.uniforms.uBackTime=e.uTime,r.uniforms.uIsFoil=e.uIsFoil,r.uniforms.uFoilSweep=e.uFoilSweep,r.uniforms.uBackSize={value:new Pe(i,s)},r.vertexShader=`varying vec2 vBackCoord; varying vec3 vBackView; uniform vec2 uBackSize;
`+r.vertexShader,r.vertexShader=r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vBackCoord=vec2(-position.x,position.y)/uBackSize;
      vec3 e=normalize(-modelViewMatrix[3].xyz);
      vBackView=vec3(-dot(e,normalize(modelViewMatrix[0].xyz)),dot(e,normalize(modelViewMatrix[1].xyz)),-dot(e,normalize(modelViewMatrix[2].xyz)));`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
      varying vec2 vBackCoord; varying vec3 vBackView; uniform float uBackTime;
      #define KIRA_CLOCK uBackTime
      #define KIRA_UR ${+(t===4)}
      ${Wa}
      ${t===4?fv:""}`),r.fragmentShader=r.fragmentShader.replace("#include <metalnessmap_fragment>",`
      #include <metalnessmap_fragment>
      float rimSlash;
      float rimCoat=kiraSweepMask(vec2(-vBackCoord.x,vBackCoord.y)+.5,rimSlash);
      roughnessFactor=mix(roughnessFactor,.18,rimCoat);
      metalnessFactor=mix(metalnessFactor,.94,rimCoat);
    `),r.fragmentShader=r.fragmentShader.replace("#include <opaque_fragment>",`
      float back=smoothstep(-.04,.30,vBackView.z);
      float studio=dot(outgoingLight,vec3(.2126,.7152,.0722));
      #if KIRA_UR == 1
      float edgeTime=uBackTime*mix(${ar},1.,back);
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
      #include <opaque_fragment>`)},n.customProgramCacheKey=()=>"card-kira-bevel-"+t}function bs(n,e,t=!1){let i=new bi(n);return i.colorSpace=t?es:Cn,i.premultiplyAlpha=t,i.anisotropy=e.anisotropy||1,i.minFilter=ki,i.magFilter=ei,i}function Qp(n,e){let t=n.userData.cancelPrint;n.userData.cancelPrint=()=>{t?.(),e.dispose()}}function ow(n,e,t,i,s=1024){let r,a=e.sheet(t,i,s,()=>{r&&(r.needsUpdate=!0)});return Qp(n,a),r=bs(a.canvas,e),r}function yv(n,e){let t=new Map,i={value:0},s=Nn(232,44),r=s.getContext("2d");r.scale(2,2),nu(r);let a=bs(s,n,!0);return{time:i,material(o,l,c){let h=o.mystery?0:an(o),{canvas:f}=n.sheet("back",o,h>=3?l:Math.min(l,2048)),u=t.get(h);if(u?.baseMap.value.image!==f){let v=bs(f,n);if(h>=3&&(v.anisotropy=e),v.userData.sharedCardBack=!0,u)u.baseMap.value.dispose(),u.baseMap.value=v;else{let g=h===4?o1():h>=2?a1(h):null;u={baseMap:{value:v},mask:Zp(n.backMask(h),v.anisotropy),machining:g?Zp(g,v.anisotropy):null,materials:[]},h===3&&(u.mask.userData.sharedCardBack=!0,u.machining.userData.sharedCardBack=!0),t.set(h,u)}}let d=Number(h>=2&&c),p=u.materials[d];return p||(p=uv(u.baseMap,u.mask,a,h,i,d,u.machining),p.userData.sharedCardBack=!0,u.materials[d]=p),p},dispose(){for(let{baseMap:o,mask:l,machining:c,materials:h}of t.values()){for(let f of h)f?.dispose();o.value.dispose(),l.dispose(),c?.dispose()}t.clear(),a.dispose()}}}var Jp,pv,mv;function lw(n,e,t,i,s,r,a){let o={uTime:{value:0},uRarityLevel:{value:i},flash:{value:0},uSkillSweep:{value:0},uSkillWeight:{value:1},seed:{value:as(t.id)%113},coating:{value:t.coating||0},uIsFoil:{value:+(!t.mystery&&!!t.isFoil)},uFoilSweep:{value:r},uStatPulse:{value:0},uFusionFlash:{value:0},uAscendProgress:{value:0},uMaxArrival:{value:+!!t.isMaxBreakNow},uRevealInk:{value:+!!t.revealInk},uNameSpan:{value:new Pe(0,1)},uKiraArrival:{value:0},kiraPrint:{value:null}};if(o.uIsFoil.value||t.revealInk){let l=j1(t,i,s,r);o.uNameSpan.value.fromArray(l.nameSpan);let c=bs(l.canvas,e,!0);o.kiraPrint.value=c,n.userData.paintFoil=(h,f)=>{l.paint(h,f)&&(c.needsUpdate=!0)}}if(i<2)if(t.mystery)o.face=e.cardBacks.material(t,s,!1).uniforms.baseMap;else{let l=a??e.sheet("webgl-front",t,s,()=>{o.face.value.needsUpdate=!0,o.spotPlate&&(o.spotPlate.value.needsUpdate=!0)});Qp(n,l),o.face={value:bs(l.canvas,e)},l.spotPlate&&(o.spotPlate={value:bs(l.spotPlate,e,!0)})}else{let l=[],c=new dt,h=a??e.sheet("layers",t,s,()=>{for(let u of l)u.needsUpdate=!0;if(c.set(h.layers.accentColor),i===4&&h.layers.featureCenter){let{x:u,y:d,rx:p,ry:v}=h.layers.featureCenter;o.uFeatureCenter.value.set(u,1-d,p,v)}i>=3&&(o.uSeparateSubject.value=Number(h.layers.hasSubject))});Qp(n,h);let f=(u,d,p)=>{let v=bs(d,e,p);l.push(v),o[u]={value:v}};if(c.set(h.layers.accentColor),o.accent={value:c},f("hud",h.layers.hud,!0),f("subject",h.layers.subject,!0),i>=3&&(f("scenePrint",h.layers.scene),o.uSeparateSubject={value:Number(h.layers.hasSubject)}),i===3&&(f("ssrRegistration",h.layers.ssrGuide,!0),Jp??=hp().map(u=>{let d=bs(u,e,!0);return d.wrapS=d.wrapT=js,d}),o.ssrFirstStars={value:Jp[0].clone()},o.ssrSecondStars={value:Jp[1].clone()}),i===4){let u=h.layers.featureCenter||{x:.5,y:.3,rx:.082,ry:.057};o.uFeatureCenter={value:new gn(u.x,1-u.y,u.rx,u.ry)},f("subjectFoil",h.layers.subjectFoil,!0),pv??=bs(Xf(),e,!0),o.bezelPrint={value:pv.clone()},mv??=bs(Pp(),e,!0),o.bezelEtching={value:mv.clone()}}}return new Wt({name:["Printed Card","Printed Card","Printed Card","Champagne Violet Relief","Holographic Diffraction Foil"][i],defines:{CARD_RANK:i},uniforms:o,vertexShader:av,fragmentShader:i<2?lv:cv})}function Qr(n,e={},{printWidth:t=n.detailWidth,backFacing:i=!1,fullBack:s=!0,sweep:r=1,foilCue:a=!1,frontSheet:o}={}){let l=new Jt,c=1.55,h=2.17,f=.065,u=e.mystery?0:an(e),d=u===0?{color:2434860,metalness:0,roughness:.93}:u===1?{color:6911365,metalness:.76,roughness:.46}:{color:14278375,metalness:.83,roughness:.37},p=new gs({...d,clearcoat:u===0?0:.33,clearcoatRoughness:.32,iridescence:u===3?.56:0,iridescenceIOR:1.42,iridescenceThicknessRange:[150,465]}),{face:v,rim:g}=iv(c,h,f);Sn(l,g,p).castShadow=!0;let m=lw(l,n,e,u,t,r,o),{uIsFoil:S,uFoilSweep:M}=m.uniforms;if((u>=2||S.value)&&dv(p,m.uniforms,u,c,h),u===4){let b=[-.045,0,.028,.042],w=["Scene","Bezel","Character Glints","Foreground and HUD"];b.forEach((C,_)=>{let x=_===0?m:new Wt({vertexShader:m.vertexShader,fragmentShader:m.fragmentShader,uniforms:m.uniforms,transparent:!0,depthWrite:!1});x.name="UR "+w[_],x.defines={CARD_RANK:4,UR_LAYER:_,UR_DEPTH:C.toFixed(3)},Sn(l,v,x,0,0,C).castShadow=_===1})}else Sn(l,v,m).castShadow=!0;let y=Sn(l,v,p);y.quaternion.set(0,1,0,0),y.castShadow=!0;function E(){y.material=n.cardBacks.material(e,t,s),y.onBeforeRender=()=>{let b=y.material;b.uniforms.uIsFoil.value=S.value,b.uniforms.uFoilSweep.value=M.value,b.uniforms.uFoilCue.value=Number(a),b.uniformsNeedUpdate=!0}}return!s&&!i&&!e.mystery?l.userData.mountBack=E:E(),l.userData.surface=m.uniforms,l.userData.card=e,l}function tm(n,e){let t=n?.userData.surface.uFoilSweep;!t||t.value===e||(t.value=e,n.userData.paintFoil?.(e))}var gv=new B,cw=new B;function _v(n,e,t){t.getWorldPosition(gv),n.traverseVisible(i=>{let s=i.userData;if(s.surface){let r=s.surface,a=r.uRarityLevel.value===0&&r.uFoilSweep.value>=1&&!(r.uKiraArrival.value>0&&r.uKiraArrival.value<1);r.uTime.value=a?0:e}s.mountBack&&i.worldToLocal(cw.copy(gv)).z<0&&(s.mountBack(),delete s.mountBack)})}var em=3.31;function jp(n,e){return 1-Math.abs(n*e%1*2-1)}function Ss(n,e,t){let i=n*2-1,s=e*2-1,r=Math.max(0,1-Math.abs(e-oi)/.014),a=i*(fr*.5-.021*(1-s*s)-r*.048),o=Math.min(e,1-e),l=e===1?jp(n,43)*.045:e===0?-jp(n,43)*.032:0,c=Math.max(0,1-Math.abs(e-oi)/.012)*(jp(n,28)*.023+Math.sin(n*14)*.01),h=s*em*.5+l+c,f=Math.pow(Math.max(0,Math.sin(Math.PI*n)*Math.sin(Math.PI*e)),.57),u=1-Math.min(1,Math.exp(-o*27)),d=Math.exp(-Math.pow((Math.abs(i)-.76-.092*Math.sin(9*e+t))*14,2))*.044,p=Math.exp(-Math.pow((Math.abs(i)-.48-.38*Math.cos(5*e))*19,2))*.028,v=Math.sin(e*58+Math.cos(i*19))*Math.pow(Math.abs(i),2.7)*.018,g=Math.max(0,1-o/.084),m=.008*Math.cos(n*Math.PI*108),S=.025+g*m+(1-g)*(f*.201-(d+p-v)*u);return[a,h,t*Math.max(.012,S)]}var Mv=[Ss(0,oi,1),Ss(1,oi,1),Ss(.5,1,1),Ss(.5,0,1)];function vv(n,e,t){let s=Math.max(10,Math.round((e-n)*94)),r=[],a=[],o=[];for(let c=0;c<=s;c++)for(let h=0;h<=129;h++){let f=h/129,u=n+(e-n)*c/s;r.push(...Ss(f,u,t)),a.push(t>0?f:1-f,u)}for(let c=0;c<s;c++)for(let h=0;h<129;h++){let f=c*130+h,u=f+1,d=f+129+1,p=d+1;t>0?o.push(f,u,d,u,p,d):o.push(f,d,u,u,d,p)}let l=new jt;return l.setAttribute("position",new Ct(r,3)),l.setAttribute("uv",new Ct(a,2)),l.setIndex(o),l.computeVertexNormals(),l}function hw(n,e){let t=[],i=[],s=[];function r(l){let c=t.length/3;for(let[h,f]of l)t.push(...Ss(h,f,1),...Ss(h,f,-1)),n===oi&&s.push(h,h);for(let h=0;h+1<l.length;h++){let f=c+h*2;i.push(f,f+1,f+2,f+1,f+3,f+2)}}for(let l of[0,1])r(Array.from({length:65},(c,h)=>[l,n+(e-n)*h/64]));for(let l of[n,e])l!==oi&&r(Array.from({length:130},(c,h)=>[h/129,l]));let a=e===oi?-1:1;for(let l of[1,-1]){let c=t.length/3;for(let h=0;h<=129;h++){let[f,u,d]=Ss(h/129,oi,l);if(t.push(f,u,d,f,u+a*.045,d*.83),n===oi&&s.push(h/129,h/129),h<129){let p=c+h*2;i.push(p,p+1,p+2,p+1,p+3,p+2)}}}let o=new jt;return o.setAttribute("position",new Ct(t,3)),o.setIndex(i),o.computeVertexNormals(),s.length&&(o.userData.sealColumns=s),o}function bv(n){let e=em/2,t=em*(1-oi),i=n.children.map(({geometry:a})=>{let o=a.getAttribute("position"),l=a.getAttribute("uv"),c=o.array.slice(),h=a.userData.sealColumns??Float32Array.from({length:o.count},(f,u)=>l?o.getZ(u)>0?l.getX(u):1-l.getX(u):o.getX(u)/fr+.5);return{geometry:a,position:o,base:c,columns:h}}),s=0,r=0;return a=>{if(!(a.start===s&&a.end===r)){s=a.start,r=a.end;for(let{geometry:o,position:l,base:c,columns:h}of i){for(let f=0;f<l.count;f++){let u=Kf(h[f],a),d=c[f*3+1]-e,p=c[f*3+2],v=Zf(u,kt(-d/t,0,1)),g=Math.cos(v),m=Math.sin(v);l.setY(f,e+d*g+p*m+u*fr*.14),l.setZ(f,p*g-d*m+u*fr*.035)}l.needsUpdate=!0,o.getAttribute("normal")&&o.computeVertexNormals()}}}}var xv;function iu(n,e){let t=new Jt,i=new Jt,s=new Jt;t.add(i,s);let r=ow(t,n,"pack",{seriesId:e}),a=new gs({map:r,color:16777215,metalness:.47,roughness:.31,clearcoat:.79,clearcoatRoughness:.22,iridescence:.28,iridescenceIOR:1.48,iridescenceThicknessRange:[170,455]}),o=new gs({map:r,color:16777215,metalness:.27,roughness:.34,clearcoat:.46,emissive:2760192,emissiveIntensity:.42}),l=new gs({color:12897495,metalness:.89,roughness:.31,clearcoat:.3,side:Dn}),c=new ni({color:2567217,metalness:.74,roughness:.3});xv??=[[0,oi],[oi,1]].map(([h,f])=>({front:vv(h,f,1),back:vv(h,f,-1),edge:hw(h,f)}));for(let[h,[f,u]]of[[i,a],[s,o]].entries()){let{front:d,back:p,edge:v}=xv[h],g=Sn(f,d.clone(),u);g.castShadow=!0,Sn(f,p.clone(),l),Sn(f,v.clone(),l)}qp(i,1.93,.026,.16,.011,c,0,1.18,0,.003);for(let h of[.033,.963]){let f=[];for(let u=0;u<54;u++){let d=(u+.5)/54,p=Ss(d,h-.026,1),v=Ss(d,h+.025,1);p[2]+=.002,v[2]+=.002,f.push([p,v])}ur(h>.5?s:i,f,h>.5?13933312:6910850,.44)}return qp(i,.145,2.55,.018,.015,c,.17,-.09,-.206,.006),{pack:t,lower:i,strip:s}}var fw={saber:"melee",shielder:"melee",ranger:"ranged",caster:"magic",ex:"phase"};function nm(n){return n.type==="reflect"?"reflect":n.cue?n.cue:["heal","relay","skip"].includes(n.type)?n.type:["burn","mine","poison"].includes(n.type)||n.type==="skill"&&n.text?.includes("\u5EF6\u65F6\u96F7\u5F15\u7206")?"dot":n.type==="overheat"||!(n.damage||n.absorbed||n.type==="dodge")?"status":n.actor===n.target?"dot":n.type==="burst"?"magic":fw[n.actorClass]||"melee"}var wv="#eef4ff",pr="#ffb830",Vs="#4be8c8",mi="#49d2ff",Oi="#ffd24c",Gn="#fff6d6",dr="#bcefff",su="#eaf8ff",ea=Math.PI*2,_n=(n,e,t=1)=>[n*Math.cos(e),n*Math.sin(e)*t],On=(n,e=32,t=0,i=1)=>Array.from({length:e+1},(s,r)=>_n(n,t+r/e*ea,i)),ws=(n,e,t=4,i=.31)=>Array.from({length:2*t+1},(s,r)=>_n(r%2?n*i:n,e+r*Math.PI/t)),Tt=(n,e,t,i,s,r=!1)=>n(e,t,i,s,r,!0),Ol="#bb2865";function ru(n,e,t,i,s){let r=i.role==="secondary",a=!r&&(t==="SSR"||t==="UR"||t==="burst"),o=i.castStyle==="support"?Gt:i.castStyle==="trick"?Li:s,{progress:l,lift:c,weight:h,gesture:f}=e,u=c*h,d=1+(r?.18:.46)*(1-l),p=Math.max(0,(l-.84)/.16)**2;for(let g=0;g<(a?2:1);g++){let m=g?-f*.23:a?.16*(1-l):0,S=d+.13*g,M=([y,E])=>[y*Math.cos(m)-E*Math.sin(m),y*Math.sin(m)+E*Math.cos(m)];for(let y of[-1,1])for(let E of[-1,1]){let b=y*.83*S,w=E*1.15*S,C=[[b-y*.3,w],[b,w],[b,w-E*.28]].map(M);n(C,g?Li:o,.065,u*.46),Tt(n,C,Xt,.018,u*(.48+.39*p))}}let v=.13+.14*(1-l);if(Tt(n,[[-v,0],[v,0]],Xt,.013,u*(.19+.57*p)),Tt(n,[[0,-v],[0,v]],Xt,.013,u*(.19+.57*p)),a&&Tt(n,On(.83+.24*(1-l),36,-l*3,.86),o,.018,u*(.27+.5*p)),a||i.castStyle==="support")for(let g=0;g<(a?10:5);g++){let m=(l*2.1+g*.38197)%1,S=Math.cos(g*2.4+l)*(.64+m*.38),M=-1.07+m*2.24;Tt(n,ws(.043+.032*p,m*7).map(([y,E])=>[S+y,M+E]),g%2?Gt:o,.012,u*Math.sin(m*Math.PI))}}function au(n,e,t,i){if(e==="magic"){let s=o=>o.map(([l,c])=>[l*.47,c+l*.15]),r=t*.72,a=Math.max(0,1-Math.abs(1-t)*5);n(s(On(.71,40)),"#10476b",0,i*.26,!0),Tt(n,s(On(.73,40)),mi,.025,i),Tt(n,s(On(.53,36)),Oi,.016,i*.8),Tt(n,s(ws(.5,r,8,.71)),Gn,.016,i*.82);for(let o=0;o<24;o++){let l=o*ea/24+r;Tt(n,s([_n(.62,l),_n(o%3?.66:.7,l)]),o%3?mi:Gn,.014,i)}Tt(n,s(ws(.24,-r)),Gn,.018,i,!0),Tt(n,s(On(.78+.07*a,40)),Gn,.022,i*a)}else if(e==="phase"){let s=(a,o)=>a.map(([l,c])=>[l*o+c*.27,c*.55]),r=s(On(.76,4,t*.48),1.13);n(r,"#1b0a2c",0,i*.88,!0),Tt(n,r,qt,.048,i),Tt(n,s(On(.59,4,-t*.32),1),Ol,.029,i),Tt(n,[[-.31,.13],[-.11,-.06],[.06,.04],[.29,-.16]],"#dd85f7",.02,i*.74)}else{let s=[[-.52,.6],[.38,.6],[.62,.34],[.49,-.32],[0,-.71],[-.49,-.32],[-.62,.34],[-.52,.6]];n(s,qt,0,i*.26,!0),Tt(n,s,pr,.042,i*.74),Tt(n,s.map(([r,a])=>[r*.88,a*.88]),Xt,.022,i),Tt(n,[[-.25,0],[0,.23],[.25,0],[0,-.23],[-.25,0]],Xt,.023,i)}}function ou(n,e,t,i){if(e==="ranged"){let s=(r,a)=>{let o=l=>l.map(([c,h])=>[c-r,h]);n(o([[-.79,0],[.1,0]]),"#176b62",.074,.72*a),Tt(n,o([[-.76,0],[.07,0]]),Vs,.037,a),Tt(n,o([[-.14,0],[-.01,.071],[.135,0],[-.01,-.071]]),Gn,0,a,!0);for(let l of[-1,1])Tt(n,o([[-.82,l*.08],[-.63,l*.064],[-.52,0]]),Vs,.02,.82*a)};i&&t>.26&&s(.32,.32),s(0,1);return}if(e==="reflect"){for(let s of[0,.23,.46])Tt(n,On(.21,4).map(([r,a])=>[r-s,a*1.47]),pr,.04,1-s),Tt(n,On(.16,4).map(([r,a])=>[r-s,a*1.47]),Xt,.02,1-s);return}if(e==="phase"){let s=Math.min(1,.22+t*2.5),r=(o,...l)=>n(o.map(([c,h])=>[c<0?c*s:c,h]),...l),a=[[-.94,.02],[-.48,.16],[-.1,.18],[.26,0],[-.1,-.18],[-.48,-.16],[-.94,.02]];r(a,"#150b28",0,.96,!0),Tt(r,a,qt,.038,.88),Tt(r,[[-.55,0],[-.23,.08],[.12,0],[-.23,-.08],[-.55,0]],Ol,.023,.87);for(let o of[-1,1]){let l=Array.from({length:9},(c,h)=>[-.11-h*.108,o*(.21-h*.011)+.033*Math.sin(h*5+t*22)]);Tt(r,l,o<0?Ol:qt,.025,.79);for(let c=1;c<5;c++){let h=-c*.17,f=o*(.22+.05*Math.sin(c*4+t*10));Tt(r,[[h,f],[h-.076,f-.034]],"#c180ff",.013,1-c*.18)}}return}n([[-.88,0],[-.3,.15],[.16,.095],[.29,0],[.16,-.095],[-.3,-.15]],"#176e9d",0,.78,!0),Tt(n,[[-.76,0],[-.28,.081],[.24,0],[-.28,-.081]],mi,0,.82,!0),Tt(n,[[-.5,0],[.015,.043],[.28,0],[.015,-.043]],Gn,0,.99,!0),Tt(n,ws(.19,t*5),Oi,.018,.86);for(let s of[-1,1]){Tt(n,[[-.24,s*.14],[-.7,s*.14],[-.94,s*.23]],mi,.018,.77),Tt(n,[[-.36,s*.21],[-.59,s*.21]],Oi,.013,.63);for(let r=0;r<3;r++){let a=-.43-r*.25,o=s*(.19+r*.045);Tt(n,ws(.043-r*.007,0).map(([l,c])=>[a+l,o+c]),Gn,.011,.79-r*.17)}}}var uw=Array.from({length:11},(n,e)=>{let t=(e+.19*Math.sin(e*712))*ea/11,[i,s]=_n(1,t),r=.96/Math.max(Math.abs(i)/.775,Math.abs(s)/1.085),a=_n(r,t),o=_n(r*.43,t+Math.sin(e*9)*.25),l=_n(r*.71,t-.09);return[[[0,0],o,l,a],[o,_n(r*.72,t+.23),_n(r*.89,t+.31)],[l,_n(r*.88,t-.25)]]}).flat(),zl=[[[-.91,-.43],[1,-.27],[-.27,.84]],[[-.85,-.58],[.53,-.43],[.91,.69],[-.49,.36]],[[-.73,-.35],[.89,-.76],[.26,.88]]],Sv=["#ffffff","#e4f6ff","#b8e8ff"];function lu(n,e){if(n.isFoil||n.rarity==="SSR"||n.rarity==="UR"){if(e%13===0)return"#fff1cc";if(e%11===0)return"#b8eff8"}return Sv[e%Sv.length]}var Vl=n=>Math.abs(Math.cos(n))**6;function Hl(n,e,t){let i=Math.max(0,1-t/.31),s=Math.min(1,.43+e*15);for(let r of uw){let a=r.map(([o,l])=>[o*s,l*s]);n(a,"#28344a",.024,i*.58),Tt(n,a,dr,.02,i*.67),Tt(n,a,"#ffffff",.011,i*.89)}for(let r=0;r<5;r++){let a=r*2.4;Tt(n,[_n(.028,a),_n(.16*s,a+.12),_n(.09*s,a+.52)],r%2?dr:"#ffffff",0,i*.63,!0)}}var Qa=[[-.6,1.09],[.6,1.09],[.79,.89],[.79,-.89],[.6,-1.09],[-.6,-1.09],[-.79,-.89],[-.79,.89],[-.6,1.09]],Gl=[-1,1].flatMap(n=>[-1,1].map(e=>[[.4*n,1.04*e],[.58*n,1.04*e],[.74*n,.87*e],[.74*n,.72*e]])),Wl=(n,e)=>e?.78:.78+.1*Math.sin(n*1.9);function cu(n,e){let t=Math.min(1,e*3.8),i=(1-t)**2;Tt(n,Qa.map(([s,r])=>[s*(1+t*.43),r*(1+t*.3)]),dr,.026,i*.78);for(let s of Gl)Tt(n,s,"#ffffff",.027,i)}function hu(n,e,t){for(let i=0;i<4;i++){let s=i%2?-1:1,r=(e*.43+i*.237)%1,a=(1-Math.abs(2*r-1))*t,o=Array.from({length:10},(h,f)=>{let u=f/9;return[s*(.69+.042*Math.sin(u*5+r*4)),-.86+r*1.56+(u-.45)*.48]});n(o,"#261044",.049,a*.51),Tt(n,o,i<2?"#9560ed":Ol,.01,a*.52);let[l,c]=o[7];Tt(n,On(.034,4,r*3).map(([h,f])=>[l+h,c+f]),qt,.012,a*.62)}}function fu(n,e,t,i,s,r){let a=[mi,Oi,qt][r%3],o=i*(r%2?-1.4:1.4),l=.52+.13*i;Tt(n,On(l,24,o,.79),a,.021,s),Tt(n,ws(l*.86,o,6,.72),Gn,.014,.74*s);let c=Math.hypot(e,t)||1,h=(r-1)*.22;Tt(n,[[0,0],[e*.62-t/c*h,t*.62+e/c*h],[e,t]],a,.032,.92*s),Tt(n,[[e*.65,t*.65],[e,t]],Gn,.013,.82*s)}function uu(n,e,t,i){let{cue:s,dotType:r,tint:a}=e,o=(1-t)**1.5;if((e.critical||e.advantage>1)&&Tt(n,ws(.38+t*.54,i,6,.47),e.edgeTint,.021,o**2),e.type==="burst"){let l=.71+t*2.18;for(let[c,h]of[Oi,mi,qt].entries()){let f=l*(1-c*.15);Tt(n,ws(f,t*(c%2?-4:4)+c*.16,8,.74),h,.035,o)}for(let c=0;c<12;c++){let h=c*ea/12+t*.84;Tt(n,[_n(l*.66,h),_n(l*(1.12+c%3*.14),h+.12)],c%3?mi:Gn,.022,o)}return}if(e.shieldBroken){n(On(.6+t*2.18,6,t*3),Xt,.034,o);for(let l=0;l<9;l++){let c=l*ea/9,[h,f]=_n(.52+t*(1.7+l%4*.3),c);n(On(.15,6,c+t*7).map(([u,d])=>[h+u,f+d]),l%3?Xt:qt,.023,o)}}if(s==="dot"&&r==="burn")for(let l=0;l<13;l++){let c=(t*2.2+l*.38197)%1,h=.7*Math.sin(l*11+c*4),f=-.9+c*1.95;n([[h-.04,f-.09],[h,f],[h+.027,f+.11]],l%3?a:"#ffb749",.031,o*Math.sin(c*Math.PI))}else if(s==="dot"&&r==="mine"){let l=.38+t*1.77;n(On(l,24,0,.74),Gt,.075,o);for(let c of[0,Math.PI/2])n([_n(-.57,c),_n(.57,c)],"#fff6cd",.044,Math.max(0,1-t*10))}else if(s==="phase"){Tt(n,On(.46+t*1.76,4,t*6),qt,.043,o),Tt(n,On(.34+t*1.41,4,-t*4),Ol,.026,o);for(let l=0;l<6;l++){let c=l*ea/6,h=.47+t*1.6;n([_n(h,c),_n(h+.16,c+.12),_n(h+.18,c-.06),_n(h+.31,c+.025)],a,.023,o)}}else if(s==="magic"&&e.type!=="burst"){Tt(n,ws(.71+t*1.35,t*1.3,8,.8),mi,.028,o),Tt(n,On(.43+t*1.2,32),Gn,.023,o);for(let l=0;l<8;l++){let[c,h]=_n(.53+t*(1.25+l%2*.27),l*ea/8);Tt(n,ws(.095,l+t*4,8,.4).map(([f,u])=>[c+f,h+u]),l%2?Gn:Oi,.014,o)}}else if(s==="melee"&&e.actorClass==="shielder")for(let l of[.42,.64])Tt(n,On(l+t*1.63,18,0,.33).map(([c,h])=>[c,h-.58]),l<.5?Xt:pr,.035,o);else s==="ranged"&&Tt(n,On(.26+t*.76,20,i,.85),Vs,.025,o)}var hn=.36,qn=.17,Wn=n=>Math.max(0,Math.min(1,n)),Xl=n=>{let e=Wn(n);return e*e*(3-2*e)},dw=new Set(["status","heal","relay","skip"]),pw=new Set(["defend","struck","low","lethal"]),Tv=/防反|反击|反震|装死|锁血|掀桌|猜拳|硬币|赌命|不死|绝境/,mw={saber:wv,shielder:Xt,ranger:Vs,caster:mi,ex:qt},gw={saber:Gt,shielder:pr,ranger:Gn,caster:Oi,ex:Li};function im(n){return(n.casts||[]).map(e=>{let t=e.gambleWon!==void 0||n.gambleWon!==void 0&&e.actor===n.actor,i=t||pw.has(e.timing)||n.type==="reflect"||e.actor!==n.actor||Tv.test(e.title||"")||!e.timing&&Tv.test(n.text||""),s=!n.damage&&(e.timing==="opening"||n.ward||n.cue==="heal"||n.cue==="status"&&!n.statusEffects?.some(a=>a.kind==="debuff")),r=n.type==="burst"?"offensive":i?"trick":s?"support":"offensive";return{...e,castStyle:r,gamble:t,role:e.actor===n.actor?"primary":"secondary"}})}function Av(n,e=1){let t=n.casts||[],i=1/(1+Math.max(0,e-1)*.72),s=t.some(a=>a.castStyle!=="support"),r=n.type==="burst"?1500:s?1400:790;return{entrance:140*i,release:t.length?r*i:0,exit:175*i}}function ql(n,e,t){let i=e.x-n.x,s=e.y-n.y,r=Math.hypot(i,s)||1,a=t.type==="dodge"&&/马枪炮/.test(t.text||"");return{x:e.x+(i*.32+s*.48)/r,y:e.y+(s*.32-i*.48)/r-(a?.38:0),z:e.z}}function du(n,e,t,i,s,r){if(i==="phase"){let h=Math.max(0,r-s.y),f=Math.min(1.38*s.scale,Math.max(h*.35,h-.56*s.scale));return{x:s.x,y:s.y+f,z:s.z}}let a=e.x-n.x,o=e.y-n.y,l=Math.hypot(a,o)||1,c=t*(i==="magic"?.56:.42);return{x:n.x+a/l*c,y:n.y+o/l*c,z:n.z}}function Ev(n){let e=new Map(n.map(({key:s})=>[s,{from:s,to:s}])),t=new Set,i=new Set;return{progress:1,coversHealth:s=>i.has(s),retire(s){if(t.has(s))return!1;t.add(s);let r=n.find(h=>h.key===s).side,a=n.filter(h=>h.side===r),o=a.filter(h=>!t.has(h.key)),l=new Set;for(let h of e.values())h.from=h.to;let c=!1;for(let[h,f]of o.entries()){let u=e.get(f.key);u.to=a[h].key,l.add(u.to),c||=u.from!==u.to}for(let h of a)t.has(h.key)&&l.has(e.get(h.key).to)&&i.add(h.key);return this.progress=c?0:1,c},seats(s){let r=new Map(s.map(l=>[l.f.key,l])),a=this.progress*this.progress*(3-2*this.progress),o=(l,c)=>l+(c-l)*a;return s.map(({f:l})=>{let c=e.get(l.key),h=r.get(c.to);if(a===1||c.from===c.to)return{...h,f:l};let f=r.get(c.from);return{...h,f:l,x:o(f.x,h.x),y:o(f.y,h.y),z:o(f.z,h.z),roll:o(f.roll,h.roll),yaw:o(f.yaw,h.yaw),scale:o(f.scale,h.scale)}})}}}function Cv(n,e,t,i,s,r=0){let a={...n,actorClass:n.actorClass??e.classId,targetClass:n.targetClass??t.classId};a.absorbed===void 0&&!a.cue&&["hit","critical","combo","skill","assist","burst","reflect"].includes(a.type)&&(a.absorbed=Math.max(0,r-(a.shield??r)),a.blocked=!a.damage&&a.absorbed>0,a.shieldBroken=a.absorbed>0&&!a.shield),a.cue=nm(a),a.ward??=a.cue==="status"&&(a.type==="assist"||a.actor===a.target&&a.actorShield>0),a.quiet=dw.has(a.cue),a.ko=!!a.dead&&!a.quiet&&a.type!=="dodge",a.critical=!!a.critical||a.type==="critical",a.heavy=a.critical||a.advantage>1||a.shieldBroken||!a.quiet&&a.type==="skill";let o=a.ko||a.type==="burst";return a.duration=a.ko?2450:o?1200:a.quiet?400:a.heavy?850:620,a.statusEffects?.length&&(a.duration=Math.max(850,a.duration)),a.readTime=o?2100:a.heavy?1650:a.quiet?1400:1250,a.stop=a.quiet||a.type==="dodge"?0:a.ko?480:a.type==="burst"?110:a.cue==="melee"&&a.actorClass==="shielder"?a.heavy?85:56:a.cue==="melee"&&a.actorClass==="saber"?a.heavy?72:26:a.heavy?55:30,a.followIn=a.cue==="ranged"&&a.type==="combo"&&i?.actor===a.actor&&i?.target===a.target&&nm({...i,actorClass:a.actorClass})==="ranged"&&!i.dead,a.followOut=a.cue==="ranged"&&s?.type==="combo"&&s.actor===a.actor&&s.target===a.target,a.dotType??=a.cue==="dot"?/延时雷/.test(a.text||"")?"mine":a.type:void 0,a.tint=a.cue==="dot"?{burn:"#ff543e",mine:"#ffab33"}[a.dotType]||Li:a.type==="overheat"?"#ef684a":a.cue==="heal"||a.type==="burst"?Oi:a.ward||a.cue==="reflect"?Xt:mw[a.actorClass]||Xt,a.edgeTint=a.type==="burst"?Gn:a.cue==="reflect"?pr:a.critical?"#ffffff":a.advantage>1?Oi:gw[a.actorClass]||Gn,a.casts=n.casts===void 0?void 0:im(a),a}function sm(n,e,t,i,s=e*hn){let r=Wn((n-s)/(e-s)),a=n<s?hn*Wn(n/s):hn+(1-hn)*r,o=Wn((n-s-t)/(e-s-t)),l=Wn(a/.24),c=Wn((a-.24)/(hn-.24)),h=a<hn?c**4:(1-o)**3,f=n-s,u=Math.min(t,110),d=f>0&&f<u?Math.sin(f*.25)*.009*(1-f/u):0,p=a<hn?a:hn+o*(1-hn),v=i.release?i.prelude+n:0,g=i.release?Wn(v/i.entrance):0,m=i.release?Wn((v-i.entrance)/(i.release-i.entrance)):0,S=i.release?Wn((v-i.release)/i.exit):1,M=i.release?Wn(v/i.release):0;return{t:a,recovery:o,motionTime:p,tremor:d,castExit:S,castEnter:g,castDrift:m,castProgress:M,flight:Wn((a-qn)/(hn-qn)),drive:h,brace:(1-(1-l)**2)*(1-c),after:r,recoil:a<hn?0:Math.exp(-7*o)*Math.cos(8*o)*(1-o)}}function ta(n,e){let t=e.role==="secondary",i=t?.18:0,s=Wn((n.castProgress-i)/(1-i)),r=Xl(s/.3)*(1-Xl(n.castExit)),a=Xl((s-.3)/.7);return{progress:s,lift:r,gesture:a,weight:t?.62:1,sweep:n.castExit<1?.82*s+.18*n.castExit:0}}function pu(n,e,t,i,s){let r=n.classId==="ex"&&i?i.lift*i.weight:0,o=s&&(e.cue==="phase"&&e.type!=="dodge"&&e.target===n.key||e.statusEffects?.some(l=>l.kind==="debuff"&&l.target===n.key))?Math.min(1,.58+t.after*5)*(1-t.after)**1.4:0;return Math.max(r,o)}function Rv(n){let e=Wn(n/.25),t=Math.min(1,e/.12)*(1-e)**2;return{opacity:t,width:1.6+2.8*(1-(1-e)**3),kickX:.13*Math.sin(e*16)*t,kickY:.085*Math.sin(e*23+.6)*t}}function mu(n,e,t,i){let s=(i?.left||0)+n/2;return{left:-s/t,right:((i?.width??n)-s)/t,top:((i?.top||0)+e/2)/t}}var gu={y:-1.06,pitch:.2,widthScale:.86},rm={y:-.7,pitch:.7,widthScale:.4};function Yl(n,e){return n.y+.145/Math.cos(n.pitch)-e*Math.tan(n.pitch)}function vu(n,e,t,i){return Yl(n,e)+i*(1.085*Math.abs(Math.cos(t))+.775*Math.abs(Math.sin(t)))+.06}function xu(n,e,t,i,s,r,a,o=i.casts?.find(l=>l.actor===n.f.key)){let{drive:l,brace:c,recovery:h,recoil:f,t:u}=s,d=n.x,p=n.y,v=n.z,g=n.roll,m=n.scale,S=1,M=0,y=0,b=i.type==="dodge"&&n.f.key===i.actor?ql(e,t,i):t,w=b.x-e.x,C=b.y-e.y,_=Math.hypot(w,C)||1,x=w/_,R=C/_,L=r?.12:1,U=!r&&o&&ta(s,o);if(U&&U.lift>0){let{lift:N,gesture:V,weight:J}=U,ce=o.castStyle==="support",Z=o.castStyle==="trick",oe=N*J,xe=(Math.sign(x)||(n.f.side==="player"?1:-1))*(o.role==="secondary"?-1:1);if(p+=N*(o.role==="secondary"?.5:1)*(ce?.34:Z?.26:.29),v+=.2*oe,m*=1+.05*oe,ce)g-=n.roll*oe,M+=xe*.19*Math.sin(Math.PI*V)*oe;else if(Z)o.gamble?M+=xe*Math.PI*2*V:(d-=xe*.16*V*oe,M-=xe*.21*V*oe);else{let we=.105*Math.sin(Math.PI*V)-.14*Xl((V-.46)/.54);y+=we*oe,v+=.08*Xl((V-.48)/.52)*oe}}if(n.f.key===i.actor){let N=0,V=0,J=0,ce=0;switch(i.cue){case"melee":{let Z=i.actorClass==="shielder",oe=i.ko?.74*Math.abs(x)+1*Math.abs(R):.47,xe=Z?.26:.22,we=Wn((u-xe)/(hn-xe)),Be=(1-(1-Wn(u/xe))**2)*(1-we),Re=u<hn?Z?we**2.65:we**1.8:(1-h)**(Z?2:4);N=Math.max(.15,_-(e.scale+t.scale)*oe)*Re-Be*(Z?.055:.19),V=Z?0:Re*(.19+.15*Math.sin(Math.PI*Re/2)),ce=Z?0:.18*Be-.37*Re,M-=Z?0:.26*Re*L,y-=L*(Z?.19:.07)*Re,p-=Z?.16*Be*L:-.22*Re*L,J=Re*(Z?.1:.31),m*=1+L*(Z?.16*Be+.1*Re:.04*(Re+Be));break}case"ranged":{let Z=Math.sin(Math.PI*Wn(u/qn)),oe=Wn((s.motionTime-qn)/.28),xe=Math.sin(Math.PI*Math.min(1,oe*3))*(1-oe);N=-.11*xe,ce=(x||1)*(.13*Z-.075*xe+(i.followIn||i.followOut?.045*Math.sin(Math.PI*u):0)),m*=1-.035*Z*L;break}case"magic":J=.31*(c+l),p+=L*.24*(c+l),y+=L*(.12*c-.09*l),ce=.06*c-.035*l;break;case"phase":J=.26*(c+l),p+=L*.19*(c+l),S-=L*.12*c,y-=L*.055*l;break;case"reflect":J=.13*(c+l),y-=L*.14*l,m*=1+.07*L*(c+l);break;case"status":case"relay":case"heal":case"skip":J=.12*(c+l),p+=L*J;break}d+=L*(x*N-R*V),p+=L*(R*N+x*V),v+=L*J,g+=L*(ce+(i.cue==="phase"?0:s.tremor))}if(n.f.key===i.target&&!i.quiet)if(i.type==="dodge"){let N=Wn((u-.15)/(hn-.15)),V=u<hn?N*N*(3-2*N):(1-h)**2;d-=R*V*.56*L,p+=x*V*.56*L,g+=V*.26*L}else{let N=(i.ko?.22:i.cue==="melee"&&i.actorClass==="shielder"?.29:i.heavy?.22:.12)*(i.ko&&!r&&u>=hn?1:f);if(d+=x*N*L,p+=R*N*L,g+=L*(s.tremor+(x||1)*f*.11),i.ko&&h>0){let V=Math.sign(t.x)||Math.sign(w)||(t.f.side==="player"?-1:1),J=r?h>=.25?Math.PI:0:Math.PI*h/.46;if(M+=V*J,!r){y=-Math.PI*h*(3.6-.7*h);let ce=1.65*m,Z=Math.min(J,Math.PI);d+=((V<0?a.left:a.right)+V*ce-d)*h,p+=(a.top+ce-p)*h,v+=m*.5*Math.sin(Z),g-=V*.22*h}}}return n.grounded&&(p=Math.max(p,vu(n.grounded,v,g,m))),{x:d,y:p,z:v,roll:g,scale:m,width:S,yaw:M,pitch:y}}var $l=new B;function zi(n,e,t,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;$l.copy(e),$l[i]=0,$l.normalize();let c=.5*a/(a+o),h=1-$l.angleTo(n)/l;return Math.sign($l[t])===1?h*c:o/(a+o)+c+c*(1-h)}var yu=class extends ms{constructor(e=1,t=1,i=1,s=2,r=.1){if(s=s*2+1,r=Math.min(e/2,t/2,i/2,r),super(1,1,1,s,s,s),s===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new B,l=new B,c=new B(e,t,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,u=this.attributes.uv.array,d=h.length/6,p=new B,v=.5/s;for(let g=0,m=0;g<h.length;g+=3,m+=2)switch(o.fromArray(h,g),l.copy(o),l.x-=Math.sign(l.x)*v,l.y-=Math.sign(l.y)*v,l.z-=Math.sign(l.z)*v,l.normalize(),h[g+0]=c.x*Math.sign(o.x)+l.x*r,h[g+1]=c.y*Math.sign(o.y)+l.y*r,h[g+2]=c.z*Math.sign(o.z)+l.z*r,f[g+0]=l.x,f[g+1]=l.y,f[g+2]=l.z,Math.floor(g/d)){case 0:p.set(1,0,0),u[m+0]=zi(p,l,"z","y",r,i),u[m+1]=1-zi(p,l,"y","z",r,t);break;case 1:p.set(-1,0,0),u[m+0]=1-zi(p,l,"z","y",r,i),u[m+1]=1-zi(p,l,"y","z",r,t);break;case 2:p.set(0,1,0),u[m+0]=1-zi(p,l,"x","z",r,e),u[m+1]=zi(p,l,"z","x",r,i);break;case 3:p.set(0,-1,0),u[m+0]=1-zi(p,l,"x","z",r,e),u[m+1]=1-zi(p,l,"z","x",r,i);break;case 4:p.set(0,0,1),u[m+0]=1-zi(p,l,"x","y",r,e),u[m+1]=1-zi(p,l,"y","x",r,t);break;case 5:p.set(0,0,-1),u[m+0]=zi(p,l,"x","y",r,e),u[m+1]=1-zi(p,l,"y","x",r,t);break}}};var na=78,_u=.225,am=(n,e)=>[[e,18+e],[18+e,e],[n-e,e],[n-e,na-20-e],[n-20-e,na-e],[e,na-e]],om=(n,e,t,i)=>[[n+4,e],[n+t,e],[n+t-4,e+i],[n,e+i]];function Mu(n,e){let t=new Map;if(!e)return t;for(let i of["player","enemy"]){let h=function(f,u,d,p){c.push({points:f,color:u,top:d,depth:p})},s=n.find(f=>f.f.side===i);if(!s)continue;let{f:r}=s,a=i==="player";if(a?!Number.isInteger(r.stamina)||!(r.maxStamina>0):!r.mystery)continue;let o=a?438:385,l=a?r.stamina<=1?Gt:Xt:"#af96ff",c=[];if(h(am(o,0),"#9e9caf",0,13),h(am(o,3),"#393547",2,2),h(am(o,7),In,4,2),h([[11,24],[25,10],[83,10],[63,67],[11,67]],a?l:qt,7,3),a){h([[44,17],[60,17],[48,34],[61,34],[33,60],[40,42],[28,42]],In,9,2);let f=127/r.maxStamina;for(let u=0;u<r.maxStamina;u++)h(om(91+u*f,52,f-3,9),u<r.stamina?l:"#554d61",6,2);r.stamina<=1&&h(om(o-100,17,84,44),l,6,2)}else h([[22,31],[47,37],[66,25],[56,44],[41,53],[33,42]],Ii,9,2),h(om(90,59,o-123,3),qt,6,2);t.set(r.key,{w:o,layers:c,card:r,player:a,scale:s.scale*.0036})}return t}function Pv(n,{player:e,card:t,w:i}){n.textBaseline="middle",n.textAlign="left",n.fillStyle=Ii;let s='"Microsoft YaHei",Arial,sans-serif';e?(n.font="800 31px "+s,n.fillText("\u7CBE\u529B",91,32),n.font="900 50px Consolas,monospace",n.textAlign="center",n.fillText(t.stamina+"/"+t.maxStamina,t.stamina<=1?265:315,40),t.stamina<=1&&(n.fillStyle=In,n.font="900 27px "+s,n.fillText(t.stamina===0?"\u8FC7\u70ED":"\u5FAE\u70ED",i-58,40))):(n.font="italic 900 34px Arial,sans-serif",n.fillText("CHALLENGER",92,37))}function Iv(n){let e=new Jt,t=new ni({color:"#585467",metalness:.55,roughness:.42});for(let{points:o,color:l,top:c,depth:h}of n.layers){let f=new Ki(o.map(([v,g])=>new Pe(v-n.w/2,na/2-g))),u=new ks(f,{depth:h,bevelEnabled:!1}),d=new rn({color:l,toneMapped:!1}),p=new tn(u,[d,t]);p.position.z=c-h,e.add(p)}let i=document.createElement("canvas");i.width=n.w*2,i.height=na*2;let s=i.getContext("2d");s.scale(2,2),Pv(s,n);let r=new bi(i);r.colorSpace=Cn;let a=new tn(new un(n.w,na),new rn({map:r,transparent:!0,depthWrite:!1,toneMapped:!1}));return a.position.z=9.5,e.add(a),e.scale.setScalar(n.scale),e.rotation.x=-.095,e}function Lv(n,e,t,i,s){n.save(),n.translate(t,i),n.scale(s*e.scale,s*e.scale),n.translate(-e.w/2,-na/2);function r(a,o,l){n.fillStyle=o,n.beginPath(),a.forEach(([c,h],f)=>{f===0?n.moveTo(c,h+l):n.lineTo(c,h+l)}),n.closePath(),n.fill()}for(let{points:a,color:o,depth:l,top:c}of e.layers)r(a,"#393545",(l-c)*.48),r(a,o,-c*.48);n.translate(0,-3),Pv(n,e),n.restore()}var vw='Consolas,"Courier New",monospace',jl='"Arial Black","Microsoft YaHei",Arial,sans-serif',Kt={x:-.08,y:.5,z:-.12,pitch:-.2,yaw:.54,roll:.25,scale:1.4,widthScale:1.14},os=new B(0,0,1).applyEuler(new Mi(Kt.pitch,Kt.yaw,Kt.roll)),ia={width:6.4,y:-2.16},Zl=1.16,eo={yaw:-.31,z:.86},xw=[{x:-4.83,y:-.55,z:-2.22,roll:.2,yaw:.17,scale:.95},{x:-3.15,y:-.01,z:-1.78,roll:.19,yaw:.18,scale:1.03},{mounted:!0,x:Kt.x-.07,y:Kt.y+.07,z:1,roll:Kt.roll,yaw:Kt.yaw+eo.yaw,scale:Kt.scale*Zl},{x:3.02,y:.89,z:-1.68,roll:.28,yaw:.16,scale:1.06},{x:4.7,y:.91,z:-2.18,roll:.26,yaw:.14,scale:.94}];function sa(n,e){return xw[2+n-Math.floor(e/2)]}function Ql(n){return{width:n>=4?12.2:n>=2?8.9:7.4,height:6.38}}var lm=.7;function ec(n,e={}){let t=n.filter(c=>c.side==="player"),i=n.filter(c=>c.side!=="player"),s=!!(e.preview||!i.length),r=[...n],a=(c,h)=>({id:"sealed-"+c+h,key:"sealed-"+c+h,side:c,mystery:!0,name:c==="player"?"\u5F85\u7F16\u961F":"\u6311\u6218\u8005",seriesId:1,rarity:"N",artIndex:0});if(s&&(t.length||r.push(a("player",0)),!i.length)){let c=e.mode==="royale"?4:yr(e.mode)?3:1;for(let h=0;h<c;h++)r.push(a("enemy",h))}let o=r.filter(c=>c.side==="player"),l=r.filter(c=>c.side!=="player");return r.map((c,h)=>{let f=c.side==="player"?-1:1,u=f<0?o:l,d=u.indexOf(c);if(e.mode==="royale"&&r.length===5){let p=f<0?0:[-2,-1,1,2][d],v=Math.abs(p),g=1.12-v*.99,m=1.03-v*.05,S=-p*.034;return{f:c,x:p*1.51,y:vu(gu,g,S,m),z:g,scale:m,roll:S,yaw:-p*.105,grounded:gu}}if(!s&&r.length>6){let p=h<4,v=h%4;return{f:c,x:(v-1.5)*1.91*(p?1:-1),y:(p?-.2:1.6)+Math.sin(Math.PI*v/3)*(p?-.06:.06),z:.3,scale:.69,roll:(v-1.5)*(p?.034:-.034),yaw:.025*(v-1.5)}}return u.length===1||d===0?{f:c,x:f*(u.length===1?2.05:1.83),y:!s&&u.length>1?.44:.14,z:.53,scale:u.length===1?1.4:1.2,roll:f*.055,yaw:-f*.19}:{f:c,x:f*(d===1?3.03:3.58),y:s?d===1?.54:-.64:d===1?1.64:.02,z:-.54-d*.13,scale:s?.83:.69,roll:f*(d===1?.09:.16),yaw:-f*.29}})}function bu(n,e,t){return .32+(t?0:.04*Math.sin(n*1.55+e*2.3))}function wu(n,e){return yr(e)?["player","enemy"].map(t=>n.find(i=>i.side===t)).filter(Boolean):n}function Tu(n,e,t=!1){return t&&n===5?e?{width:3.65,height:4.75}:{width:9.3,height:4.05}:t&&n>2?e?{width:3.2,height:6.08}:{width:4.85,height:3.25}:e?{width:n>2?3:1.84,height:t?5.32:4.67}:{width:n>2?4.6:3.46,height:2.43}}function to(n,e,t,i,s,r){let a=Math.sin(e),o=t*(1.085*Math.cos(e)+.775*Math.abs(a));return{x:s/2+i*(n.x+t*1.085*a),y:r/2+i*(o-n.y)}}var Au=[[-1,-1],[1,-1],[1,1],[-1,1]];function Eu(n,e){let t=n.map(([s])=>s),i=n.map(([,s])=>s);return{corners:n,depth:e,left:Math.min(...t),right:Math.max(...t),top:Math.min(...i),bottom:Math.max(...i)}}function Cu(n,e,t,i=!1){let s=n.filter(({f:a})=>e.includes(a.key)).sort((a,o)=>a.x-o.x||a.y-o.y),r=0;return n.map(a=>{let o=s.indexOf(a);if(a.grounded){if(!t)return a;let h=o>=0,f=h?(o-.5)*1.62:(r++-1)*1.08,u=h?1.28:-1.3,d=h?.88:.61,p=-f*.025;return{...a,x:f,z:u,scale:d,roll:p,yaw:-f*.06,grounded:rm,y:vu(rm,u,p,d)}}if(o>=0){let h=o===0?-1:1;return{...a,x:h*(t?.095:.84),y:t?-h*(i?1.46:1.135):0,z:.17,scale:1,yaw:-h*.05,roll:h*.026}}let l=r%2===0?-1:1,c=Math.floor(r++/2);return{...a,x:l*(t?1.16:1.96),y:(1-c)*(t?.93:.77),z:-.22,scale:t?.35:.3,yaw:0,roll:0}})}function no(n,e){let t=n?.f,i=e?.f;if(!t?.classId||!i?.classId||t.mystery||i.mystery)return{top:"VS",bottom:"\u5BF9\u624B\u5F85\u63ED\u6653",active:!1};let s=n.x>e.x||n.x===e.x&&n.y>e.y,r=Ts[t.classId],a=Ts[i.classId],o=bm(t.classId,i.classId),l=o+(o>1&&t.advantageBonus||0);return{top:s?a+" \u2190 "+r:r+" \u2192 "+a,bottom:(l>1?"\u514B\u5236  \xD7":"\u4F24\u5BB3  \xD7")+l.toFixed(2),active:l>1}}function Uv(n){let e=new bi(n);return e.colorSpace=Cn,e}function Vi(n,e,t,i,s,r,a,o,l){let c=Sn(n,new yu(e,t,i,2,s),r,a,o,l);return c.castShadow=!0,c.receiveShadow=!0,c}function tc(n,e,t){let i=Nn(n,e),s=i.getContext("2d");return t(s,n,e),Uv(i)}function yw(n,e,t,i,s,r,a,o=!1){let l=tc(512,112,(c,h,f)=>{c.fillStyle=o?Gt:Ii,c.beginPath(),c.moveTo(17,0),c.lineTo(h,0),c.lineTo(h-18,f),c.lineTo(0,f),c.fill(),c.fillStyle=In,c.font="900 54px "+jl,c.textBaseline="middle",c.fillText(a,26,f*.5,h-52)});return Sn(n,new un(s,r),new rn({map:l,transparent:!0,depthWrite:!1,toneMapped:!1}),e,t,i)}function Jl(n){return new rn({color:n,toneMapped:!1})}function Fv(n,e,t,i,s){n.strokeStyle=s,n.lineWidth=Math.max(2,i*.16),n.beginPath(),n.arc(e,t,i,0,Math.PI*2),n.moveTo(e-i,t),n.lineTo(e+i,t),n.moveTo(e,t-i),n.lineTo(e,t+i),n.stroke()}function Su(n,e,t,i,s){let r=tc(128,128,o=>{let l=o.createRadialGradient(64,64,4,64,64,62);l.addColorStop(0,"rgba(0,0,0,.9)"),l.addColorStop(.59,"rgba(0,0,0,.60)"),l.addColorStop(1,"rgba(0,0,0,0)"),o.fillStyle=l,o.fillRect(0,0,128,128)}),a=Sn(n,new un(i,s),new rn({map:r,transparent:!0,depthWrite:!1}),e,-1.73+t*.11,t);return a.rotation.x=-Math.PI/2+.06,a.renderOrder=1,a}function Kl(n,e,t,i,s,r,a,o,l){let c=new Ki;[[-e/2+s,-t/2],[e/2-s,-t/2],[e/2,-t/2+s],[e/2,t/2-s],[e/2-s,t/2],[-e/2+s,t/2],[-e/2,t/2-s],[-e/2,-t/2+s]].forEach(([d,p],v)=>v?c.lineTo(d,p):c.moveTo(d,p)),c.closePath();let f=new ks(c,{depth:i,bevelEnabled:!0,bevelThickness:.018,bevelSize:.018,bevelSegments:2});f.translate(0,0,-i/2);let u=Sn(n,f,r,a,o,l);return u.castShadow=u.receiveShadow=!0,u}function cm(n,e,t,i=2.3,s=Ja(Ms,.58)){let r=new Jt;r.position.y=t,r.rotation.set(.2,-.12,0),n.add(r);let a=new ni({color:In,roughness:.66,metalness:.34});return Vi(r,e,.22,i,.055,a,0,-.18,0),Vi(r,e*.9,.22,i*.88,.038,s,0,.035,-.04),r}function _w(){return tc(512,768,(n,e,t)=>{n.fillStyle=In,n.fillRect(0,0,e,t),n.strokeStyle="#3a2e58",n.lineWidth=5;for(let i=-3;i<11;i++)n.beginPath(),n.moveTo(i*69,0),n.lineTo(i*69-215,t),n.stroke();n.save(),n.translate(83,570),n.rotate(-Math.PI/2),n.fillStyle=Ii,n.font="italic 900 74px "+jl,n.fillText("PRISM",0,0),n.fillStyle=Xt,n.font="700 20px "+vw,n.fillText("COLLECTOR   /   ARCHIVE",3,35),n.restore(),Fv(n,56,693,16,Gt),n.lineWidth=3,n.strokeStyle=Xt,n.beginPath(),n.moveTo(87,693),n.lineTo(174,693),n.stroke()})}function Mw(n){let e=new Jt;e.position.set(Kt.x,Kt.y,Kt.z),e.rotation.set(Kt.pitch,Kt.yaw,Kt.roll),e.scale.setScalar(Kt.scale),e.scale.x*=Kt.widthScale,n.add(e);let t=ev(),i=Ja(8293015,.39);i.bumpMap=t,i.bumpScale=.018;let s=Ja(11451332,.24),r=Ja(Ms,.44),a=new ni({color:In,roughness:.71,metalness:.22}),o=[Jl(Gt),Jl(qt)];Kl(e,1.93,2.65,.69,.2,r,0,0,0);for(let h of[-1,1]){Kl(e,1.99,2.72,.14,.21,i,0,0,h*.36);for(let f=0;f<6;f++)Vi(e,.025,.068,.45,.01,a,h*.976,-.78+f*.23,0)}Kl(e,1.67,2.4,.065,.15,s,0,0,.435),Kl(e,1.59,2.32,.07,.13,a,0,0,.48),Sn(e,new un(1.26,2.02),new rn({map:_w(),toneMapped:!1}),0,0,.541);for(let h of[-1,1]){for(let f=0;f<5;f++){let u=Vi(e,.16,.024,.014,.004,r,h*.84,h*(.42+f*.082),.446);u.rotation.z=-.52}Vi(e,.04,.58,.13,.009,i,h*1.004,.53,-.12)}Kl(e,2.02,.4,.81,.13,i,0,1.12,0),Vi(e,1.81,.038,.05,.01,r,0,.88,.53);for(let h of[-1,1])Vi(e,.038,.09,.84,.012,a,h*.994,.89,0),Vi(e,.045,.2,.58,.016,r,h*1.005,-.72,0);let l=new Fs(.072,.072,.022,16),c=new Fs(.031,.031,.013,6);for(let h of[-1,1])for(let f of[-1,1])Sn(e,l,r,h*.853,f*1.166,.445).rotation.x=Math.PI/2,Sn(e,c,a,h*.853,f*1.166,.462).rotation.x=Math.PI/2;for(let h=0;h<3;h++)Vi(e,.086,.23,.022,.008,o[h%2],.28+h*.146,-.9,.555).rotation.z=-.45;return e}function nc(n,e){return{x:(n-1.5)*2.04,y:(n-1.5)*.21,z:n===e?.42:-.16}}function kv(n,e,t){let i=new dt(Ii),s=e.map((o,l)=>{let c=nc(l,-1),h=new dt(Zr[o.id-1]||Gt),f=Ja(Ms,.58);f.emissive.copy(h);let u=cm(n,2.11,c.y-1.5,1.65,f);u.position.x=c.x,u.rotation.y=-.18;let d=new rn({color:Ii,toneMapped:!1}),p=new un(1.14,.203);Sn(u,p,d,0,-.16,.84);let v=tc(360,64,m=>{Fv(m,34,32,13,In),m.fillStyle=In,m.font="900 37px "+jl,m.fillText("0"+o.id+"  /  "+o.price,68,46,262)});Sn(u,p,new rn({map:v,transparent:!0,depthWrite:!1,toneMapped:!1}),0,-.16,.844);let g=+(o.id===t);return d.color.lerpColors(i,h,g),f.emissiveIntensity=.12*g,{id:o.id,accent:h,stock:d,top:f,amount:g,previous:g}}),r=.24,a=r;return{select(o){if(o!==t){t=o,a=0;for(let l of s)l.previous=l.amount}},update(o,l){if(a===r)return;a=l?r:Math.min(r,a+o);let c=Jn(a/r);for(let h of s)h.amount=Bn(h.previous,+(h.id===t),c),h.stock.color.lerpColors(i,h.accent,h.amount),h.top.emissiveIntensity=.12*h.amount}}}function bw(n){let e=cm(n,9.8,-1.72,4.4);e.scale.x=.86;let t=[[[-4.36,.16,1.62],[-3.84,.16,1.91],[3.83,.16,1.91],[4.36,.16,1.62]]];ur(e,t,qt).material.toneMapped=!1,Vi(e,7.7,.036,.018,.005,Jl(Xt),0,-.075,2.205);for(let i=0;i<5;i++){let s=Vi(e,.13,.063,.02,.005,Jl(Gt),-.48+.23*i,-.17,2.21);s.rotation.z=-.26}for(let i of[-1,1])Vi(e,1.18,.036,.025,.006,Jl(i<0?qt:Gt),i*3.04,-.14,2.21);return e}function Ru(n){let e=Bl(1.565,2.185,.068);e.holes.push(Bl(1.545,2.165,.063));let t=Sn(n,new Zo(e),new rn({color:4410200,side:Dn,toneMapped:!1}));t.raycast=()=>{}}function Sw(n){let e=tc(144,184,i=>{i.shadowColor="rgba(42,54,76,0.46)",i.shadowBlur=9,i.fillStyle="rgba(47,59,76,0.23)",i.fillRect(18,19,108,146)}),t=Sn(n,new un(2.07,2.71),new rn({map:e,transparent:!0,depthWrite:!1}),.034,-.05,-.11);return t.raycast=()=>{},t}function Dv(n,e,t,i,s,r=[]){return i.map((a,o)=>{let l=sa(o,i.length),c=(s-l.z)/s,h={...l,x:l.x*c,y:l.y*c,scale:l.scale*c},f=r[o]??Qr(t,a,{printWidth:t.tableWidth,fullBack:!1});return f.userData.card=a,f.userData.index=o,f.userData.slot=h,f.userData.focus=0,r[o]||Ru(f),l.mounted?(h.scale=Zl,f.scale.set(Zl/Kt.widthScale,Zl,Zl),f.position.set(0,0,eo.z),f.rotation.set(0,eo.yaw,0),e.add(f),f):(f.rotation.set(-.026,h.yaw,h.roll),f.scale.setScalar(h.scale),f.position.set(h.x,h.y,h.z),r[o]||Sw(f),n.add(f),f)})}function Nv(n,e,t){let i=new Jt,s=Su(i,0,0,6.7,2.2);s.position.set(.08,ia.y-.31,-.3),s.rotation.x=-1.12,s.material.opacity=.4;let r=cm(i,ia.width,ia.y);r.rotation.y=.12;let a=Su(r,Kt.x,.01,3.65,1.5);a.position.y=.152;let o=yw(r,-1.44,-.15,1.16,1.14,.15,"PRISM  /  05");o.rotation.x=-.04;let l=Mw(i),c=new Jt;return i.add(c),{root:i,cassette:l,base:r,cards:Dv(c,l,n,e,t),refill(h,f=[]){let u=new Jt;c.add(u);let d=f.map((p,v)=>{let g=this.cards[p];return g&&g.userData.slot.mounted===sa(v,h.length).mounted?g:null});for(let p of this.cards)d.includes(p)||u.attach(p);return this.cards=Dv(c,l,n,h,t,d),u}}}function ww(){let n=Nn(650,350),e=n.getContext("2d"),t=Uv(n),i="";function s(r,a){let o=no(r,a),l=o.top+o.bottom;l!==i&&(i=l,e.clearRect(0,0,650,350),e.textAlign="center",e.fillStyle=In,e.beginPath(),e.moveTo(66,39),e.lineTo(641,39),e.lineTo(583,254),e.lineTo(8,254),e.fill(),e.strokeStyle=qt,e.lineWidth=5,e.stroke(),e.fillStyle=o.active?Gt:Ii,e.font="italic 900 "+(o.top==="VS"?177:95)+"px "+jl,e.fillText(o.top,326,216,560),e.fillStyle=o.active?Gt:Xt,e.fillRect(80,255,485,65),e.fillStyle=In,e.font="900 40px "+jl,e.fillText(o.bottom,325,303,460),t.needsUpdate=!0)}return{map:t,update:s}}function Bv(n,e,t={}){let i=new Jt,s=new Jt;i.add(s);let r=ec(e,t),a=new Map,o=t.mode==="royale"&&r.length===5,l=!t.compact||o?bw(i):null;o&&(l.position.y=gu.y);let c=Mu(r,t.preview),h=t.compact?null:ww();if(h){let v=Sn(i,new un(1.67,.94),new rn({map:h.map,transparent:!0,depthWrite:!1,toneMapped:!1}),0,.15,.14);o?(v.position.set(0,1.83,0),v.scale.setScalar(.8)):r.length>6&&(v.scale.setScalar(.67),v.position.set(0,lm,.12))}let f=r.length>2?n.tableWidth:Math.min(1536,n.detailWidth);for(let[v,g]of r.entries()){let{f:m,x:S,y:M,z:y,roll:E,scale:b,yaw:w}=g,C=Qr(n,m,{printWidth:f,backFacing:!!m.mystery,fullBack:!1});s.add(C),C.position.set(S,M,y),C.rotation.set(-.018,w+(m.mystery?Math.PI:0),E),C.scale.setScalar(b),C.userData.index=m.mystery?-1:v;let _=null;if((t.preview||o)&&l&&!t.compact){let N=l.worldToLocal(new B(S,l.position.y,y));_=Su(l,N.x,N.z,2.4*b,1.05*b),_.rotation.x=-Math.PI/2,_.position.y=.15,_.material.opacity=.29,C.traverse(V=>{V.castShadow=!1})}else l&&!t.compact&&(_=Su(s,S,y,2.1*b,1.16*b));let x=ur(C,[[[.7,.92,.068],[.51,.71,.068],[.53,.55,.068],[.32,.36,.068],[.38,.12,.068],[.15,-.02,.068]],[[.53,.55,.068],[.3,.61,.068],[.18,.53,.068]],[[-.68,-.41,.068],[-.46,-.26,.068],[-.49,-.13,.068],[-.31,-.01,.068]]],16742523,.4),R=ur(C,[Qa,...Gl].map(N=>N.map(([V,J])=>[V,J,.1])),Xt,.78);R.visible=!1,x.visible=!1;let L=null,U=1.085*b+_u;c.has(m.key)&&(L=Iv(c.get(m.key)),s.add(L),L.position.set(S,M+bu(0,v,!0)-U,y+.16)),a.set(m.key,{card:C,slot:g,shadow:_,cracks:x,ward:R,yaw:w,tag:L,tagOffset:U,home:C.position.clone(),scale:b,angle:E,hp:m.hp||1,totalHp:m.hp||1})}let u=r.find(v=>v.f.side==="player"),d=r.find(v=>v.f.side==="enemy");h?.update(u,d);function p(v,g){for(let[m,S]of r.entries()){let{card:M,tag:y,tagOffset:E}=a.get(S.f.key);M.position.y=S.y+bu(v,m,g),y&&(y.position.y=M.position.y-E)}}return{root:i,board:s,floor:l,entries:a,slots:r,matchup:h?.update,floatPreview:t.preview?p:null}}function Ov(n){let e=Jr(3549),t=184,i=[],s=new Float32Array(t),r=new Float32Array(t),a=new Float32Array(t*3),o=new Float32Array(t*3),l=new Float32Array(t),c=new Float32Array(t),h=new jt;for(let[Me,Te,A]of[["position",a,3],["color",o,3],["scale",l,1],["shape",c,1]])h.setAttribute(Me,new Vn(Te,A).setUsage(ul));for(let Me=0;Me<t;Me++)a[Me*3+2]=-50,i[Me]=yn();let f=new Wt({vertexShader:["attribute vec3 color; attribute float scale, shape; varying vec3 vColor; varying float vShape;","uniform float px;void main(){vColor=color;vShape=shape;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=max(.01,scale*px);}"].join(`
`),fragmentShader:["varying vec3 vColor;varying float vShape;void main(){vec2 p=abs(gl_PointCoord-.5)*2.;","vec2 q=gl_PointCoord-.5;float angle=vShape*3.14-.65;vec2 u=mat2(cos(angle),-sin(angle),sin(angle),cos(angle))*q;","float blade=1.-smoothstep(.045,.135,abs(u.x+u.y*.19));float cut=1.-smoothstep(.31,.52,abs(u.y));","float dotCore=1.-smoothstep(.12,.48,abs(q.x)+abs(q.y));float a=vShape>.82?dotCore:blade*cut;","a*=1.-smoothstep(.78,1.,length(p));if(a<.0001)discard;gl_FragColor=vec4(vColor*1.85,a);}"].join(`
`),transparent:!0,depthWrite:!1,blending:hi,uniforms:{px:{value:1}}}),u=new ko(h,f);u.frustumCulled=!1,u.renderOrder=5,n.add(u);let d=0;function p(Me,Te=Gt,A=44,H=1,te=0,ae=null){let ie=new dt(Te);for(let He=0;He<A;He++){let _e=d++%t,I=e()*pi,T=(.6+e()*2.9)*H,K=i[_e];if(K.set(Math.cos(I)*T,Math.sin(I)*T+te,(e()-.12)*2.8),ae){let me=Math.atan2(ae.y,ae.x)+(e()-.5)*(ae.spread??.92);K.set(Math.cos(me)*T,Math.sin(me)*T,e()*.9)}a.set([Me.x,Me.y,Me.z+.1],_e*3);let he=e()*.62;o.set([ie.r*(1-he)+he,ie.g*(1-he)+he,ie.b*(1-he)+he],_e*3),l[_e]=3+e()*8,c[_e]=e(),s[_e]=r[_e]=.35+e()*.66}h.attributes.color.needsUpdate=h.attributes.shape.needsUpdate=!0}function v(Me,Te,A,H,te){p(Me,A,H,te,0,Te)}let g=new jt().setFromPoints([yn(),yn()]),m=new Qs({color:qt,transparent:!0,opacity:0,depthWrite:!1,blending:hi}),S=new Ca(g,m);S.frustumCulled=!1,n.add(S);let M=0,y=new Wt({uniforms:{tint:{value:new dt},life:{value:0}},vertexShader:"varying vec2 vUv; void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:["varying vec2 vUv;uniform vec3 tint;uniform float life;void main(){","float cross=vUv.y-.5;float r=abs(cross)*2.;float flare=pow(max(0.,1.-r),3.2);float runner=fract(vUv.x*6.-life*2.5);","float stripe=exp(-61.*abs(cross-.14*sin(vUv.x*9.+life*3.)))*(.48+.52*step(.22,runner));","float ribbon=exp(-100.*abs(cross+.30-.08*vUv.x));float taper=pow(max(0.,sin(3.14159*vUv.x)),.22);float a=(flare+stripe*.83+ribbon*.62)*taper*life;","a*=smoothstep(0.,.06,min(vUv.x,1.-vUv.x))*(1.-smoothstep(.82,1.,r));","if(a<.0001)discard;gl_FragColor=vec4(mix(tint,vec3(1.),flare*.8)*2.2,a);}"].join(`
`),transparent:!0,depthWrite:!1,blending:hi,side:Dn}),E=new tn(new un(1,1),y);E.renderOrder=4,n.add(E);let b=.38;function w(Me,Te,A,H=.3,te=.38){let ae=S.geometry.attributes.position;ae.setXYZ(0,Me.x,Me.y,Me.z+.12),ae.setXYZ(1,Te.x,Te.y,Te.z+.12),ae.needsUpdate=!0,m.color.set(A).multiplyScalar(2.2),m.opacity=1,M=b=te,E.position.lerpVectors(Me,Te,.5),E.position.z+=.14,E.rotation.z=Math.atan2(Te.y-Me.y,Te.x-Me.x),E.scale.set(Math.hypot(Te.y-Me.y,Te.x-Me.x),H,1),y.uniforms.tint.value.set(A),y.uniforms.life.value=1;let ie=yn();for(let He=0;He<13;He++)p(ie.lerpVectors(Me,Te,He/12),A,2,.21)}let C=[!1,!0].map(Me=>{let Te=new jt,A=new Vn(new Float32Array(12e3*3),3).setUsage(ul),H=new Vn(new Float32Array(12e3*4),4).setUsage(ul);Te.setAttribute("position",A),Te.setAttribute("ink",H),Te.setDrawRange(0,0);let te=new tn(Te,new Wt({uniforms:{inkGain:{value:Me?2.35:1}},vertexShader:`attribute vec4 ink; varying vec4 vInk;
        void main() { vInk=ink; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec4 vInk; uniform float inkGain;
        void main() { gl_FragColor=vec4(vInk.rgb * inkGain, vInk.a);
        #include <colorspace_fragment>
        }`,blending:Me?hi:Yi,transparent:!0,depthTest:!1,depthWrite:!1,side:Dn,forceSinglePass:!0}));return te.frustumCulled=!1,te.renderOrder=Me?9:8,n.add(te),{geometry:Te,positions:A,colors:H,count:0}}),_=new dt,x=yn(),R=yn();function L(Me,Te=1,A=0,H=null){let te=H&&new en().copy(n.matrixWorld).invert().multiply(H.matrixWorld),ae=Math.cos(A),ie=Math.sin(A);return(He,_e,I,T,K=!1,he=!1)=>{if(T<.005)return;_.set(_e);let me=C[Number(he)];function fe(Ve,Ue){te?x.set(Ve,Ue,.18).applyMatrix4(te):x.set(Me.x+Te*(Ve*ae-Ue*ie),Me.y+Te*(Ve*ie+Ue*ae),Me.z+.31),me.positions.setXYZ(me.count,x.x,x.y,x.z),me.colors.setXYZW(me.count++,_.r,_.g,_.b,T)}for(let Ve=1;Ve<He.length&&!(me.count+6>me.positions.count);Ve++){let[Ue,ht]=He[Ve-1],[ot,Ee]=He[Ve];if(K)Ve>1&&(fe(...He[0]),fe(Ue,ht),fe(ot,Ee));else{let Oe=Math.hypot(ot-Ue,Ee-ht)||1,$e=(ht-Ee)*I/(2*Oe),at=(ot-Ue)*I/(2*Oe);fe(Ue+$e,ht+at),fe(Ue-$e,ht-at),fe(ot+$e,Ee+at),fe(Ue-$e,ht-at),fe(ot-$e,Ee-at),fe(ot+$e,Ee+at)}}}}function U(Me,Te,A,H,te,ae){H<=0||H>1||(R.lerpVectors(Me,Te,H),R.z=Math.max(Me.z,Te.z),ou(L(R,ae,Math.atan2(Te.y-Me.y,Te.x-Me.x)),A,H,te))}let N=Array.from({length:2},()=>{let Me=new Wt({uniforms:{tint:{value:new dt},life:{value:0}},vertexShader:y.vertexShader,fragmentShader:`varying vec2 vUv;uniform vec3 tint;uniform float life;
        void main(){float x=vUv.x;float taper=max(0.,sin(3.14159*x));
        float d=abs(vUv.y-.19-.62*taper);
        float blade=1.-smoothstep(.009,.055*taper+.011,d);
        float glow=exp(-19.*d)*taper;
        float sweep=smoothstep(x-.18,x,.45+2.6*(1.-life));
        float edge=min(min(x,1.-x),min(vUv.y,1.-vUv.y));
        float a=(blade+glow*.55)*life*sweep*taper*smoothstep(0.,.06,edge);
        if(a<.0001)discard;gl_FragColor=vec4(mix(tint,vec3(1.),blade)*1.8,a);}`,transparent:!0,depthWrite:!1,depthTest:!1,blending:hi}),Te=new tn(E.geometry,Me);return Te.renderOrder=7,Te.visible=!1,n.add(Te),Te}),V=0;function J(Me,Te,A,H){let te=N[V++%N.length];te.position.copy(Me),te.position.z+=.28,te.rotation.z=Te,te.scale.set(H*1.9,H*.65,1),te.material.uniforms.tint.value.set(A),te.material.uniforms.life.value=1,te.visible=!0}let ce=new Wt({uniforms:{tint:{value:new dt},life:{value:0}},vertexShader:"varying vec2 vUv;void main(){vUv=(uv-.5)*1.25;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:["varying vec2 vUv;uniform vec3 tint;uniform float life;uniform float diamond;void main(){float r=mix(length(vUv),abs(vUv.x)+abs(vUv.y),diamond)*2.;","float angle=atan(vUv.y,vUv.x);float arc=step(.27,fract(angle*1.59+life*.15));float outer=exp(-90.*abs(r-.87))*mix(.22,1.,arc);","float flare=exp(-17.*abs(r-.85));float inner=exp(-124.*abs(r-.70))*arc;","float a=life*(outer+.32*flare+inner*.62)*(1.-smoothstep(.95,1.23,r));","if(a<.0001)discard;gl_FragColor=vec4(tint*2.+.45,a);}"].join(`
`),transparent:!0,depthWrite:!1,blending:hi});ce.uniforms.diamond={value:0};let Z=new tn(new un(1.25,1.25),ce);Z.renderOrder=4,n.add(Z);let oe=0,xe=1,we=zl.map(Me=>{let Te=new jt,A=[],H=(ae,ie)=>A.push(Me[ae][0]*.105,Me[ae][1]*.091,ie);for(let ae=1;ae<Me.length-1;ae++)H(0,.01),H(ae,.01),H(ae+1,.01),H(0,-.01),H(ae+1,-.01),H(ae,-.01);for(let ae=0;ae<Me.length;ae++){let ie=(ae+1)%Me.length;H(ae,.01),H(ae,-.01),H(ie,-.01),H(ae,.01),H(ie,-.01),H(ie,.01)}Te.setAttribute("position",new Ct(A,3)),Te.computeVertexNormals();let te=new Rr(Te,new gs({metalness:.36,roughness:.13,clearcoat:.82,clearcoatRoughness:.09,transparent:!0,opacity:.73,side:Dn,depthWrite:!1,forceSinglePass:!0}),20);return te.frustumCulled=!1,te.visible=!1,n.add(te),te}),Be=[],Re=new An,j=0;function k(Me,Te){Be.length=0,j=.88;for(let A of we){A.visible=!0;for(let H=0;H<A.count;H++){let te=e()*pi,ae=1.1+e()*4.2,ie=new dt(lu(Te,Be.length));A.setColorAt(H,ie),Be.push({mesh:A,i:H,p:Me.clone().add(yn((e()-.5)*.57,(e()-.5)*.82,.22)),v:yn(Math.cos(te)*ae,Math.sin(te)*ae+.55,e()*1.7),r:e()*7,spin:7+e()*13,color:ie,s:[.46+e()*1.4,.42+e()*.82,.52+e()*.88]})}A.instanceColor.needsUpdate=!0}}function re(Me,Te,A=2.4,H="ring"){ce.uniforms.diamond.value=+(H==="diamond"),Z.userData.flat=H==="ground",Z.position.copy(Me),Z.position.z+=.21,xe=A,oe=.53,ce.uniforms.tint.value.set(Te)}let ye=[];for(let Me of[qt,Li,Gt]){let Te=ur(n,[Yp(1.48,2.15,.09,0),Yp(1.41,2.08,.08,.005)],Me,.66);Te.visible=!1,ye.push(Te)}let ue=0;function Fe(Me,Te,A,H=qt,te=!1){ue=.48,ye.forEach((ae,ie)=>{ae.visible=!te||!ie,ae.userData.active=ae.visible,ae.material.color.set(ie===0?H:ie===1?Xt:Li),ae.position.copy(Me),ae.position.y+=ie*.19,ae.position.z+=.16+ie*.02,ae.rotation.z=A+ie*.078,ae.scale.setScalar(Te)})}function nt(Me,Te){for(let H of C){if(H.geometry.setDrawRange(0,H.count),H.count)for(let te of[H.positions,H.colors])te.clearUpdateRanges(),te.addUpdateRange(0,H.count*te.itemSize),te.needsUpdate=!0;H.count=0}for(let H of N){let te=H.material.uniforms.life;te.value=Math.max(0,te.value-Me*3.8),H.visible=te.value>0}let A=!1;for(let H=0;H<t;H++){if(s[H]<=0)continue;A=!0,s[H]-=Me;let te=i[H],ae=H*3;a[ae]+=te.x*Me,a[ae+1]+=te.y*Me,a[ae+2]+=te.z*Me,te.y-=Me*2.6,te.multiplyScalar(Math.exp(-Me*1.4)),l[H]=s[H]>0?(3+c[H]*10)*kt(s[H]/r[H]*2,0,1):0}if(A&&(h.attributes.position.needsUpdate=h.attributes.scale.needsUpdate=!0),M=Math.max(0,M-Me),m.opacity=M/b,E.visible=M>0,y.uniforms.life.value=Math.sqrt(M/b),oe=Math.max(0,oe-Me),Z.visible=oe>0,Z.scale.setScalar(xe*(1-(oe/.53)**2)),Z.userData.flat&&(Z.scale.y*=.35),ce.uniforms.life.value=oe/.53,ue=Math.max(0,ue-Me),ye.forEach((H,te)=>{H.visible=ue>0&&H.userData.active,H.material.opacity=(.36+te*.12)*ue/.48}),j>0){j=Math.max(0,j-Me);for(let H of we)H.visible=j>0,H.material.opacity=.73*Math.min(1,j*4);for(let H of Be){H.p.addScaledVector(H.v,Me),H.v.y-=Me*3.2,Re.position.copy(H.p);let te=.88-j,ae=H.r+te*H.spin;Re.rotation.set(ae,H.i+te*H.spin*.7,ae*.63),Re.scale.set(...H.s),Re.updateMatrix(),H.mesh.setMatrixAt(H.i,Re.matrix),H.mesh.setColorAt(H.i,_.copy(H.color).multiplyScalar(.6+1.54*Vl(ae)))}for(let H of we)H.instanceMatrix.needsUpdate=!0,H.instanceColor.needsUpdate=!0}f.uniforms.px.value=Te}function vt(){for(let Me of C)Me.count=0,Me.geometry.setDrawRange(0,0);for(let Me of N)Me.material.uniforms.life.value=0;s.fill(0),l.fill(0),h.attributes.scale.needsUpdate=!0,M=oe=ue=j=0;for(let Me of we)Me.visible=!1}return{burst:p,beam:w,shock:re,sparks:v,slash:J,projectile:U,inkAt:L,shatter:k,afterimage:Fe,reset:vt,update:nt}}var hm=new Map;function Hi(n,e,t,i,s,r,a=0){n.save(),n.translate(e,t),n.rotate(a),n.scale(i,s);let o=n.createRadialGradient(0,0,0,0,0,1);for(let[l,c]of r)o.addColorStop(l,c);n.fillStyle=o,n.fillRect(-1,-1,2,2),n.restore()}function fm(n){if(hm.has(n))return hm.get(n);let e=document.createElement("canvas");e.width=384,e.height=256;let t=e.getContext("2d");if(t.globalCompositeOperation="lighter",n==="impact"){let i=[[0,"#ffffff"],[.2,"#fffaffd8"],[.54,"#e8ddff64"],[1,"#d7cfff00"]],s=[[0,"#ffffff"],[.28,"#fffffff2"],[.66,"#fff8ff5a"],[1,"#ffffff00"]];Hi(t,192,128,152,120,i),Hi(t,192,128,191,15,s,-.07),Hi(t,192,128,98,7,s,-.92),Hi(t,192,128,48,45,s)}else if(n==="curse"){t.globalCompositeOperation="source-over";let i=[[0,"#38166298"],[.47,"#51238a63"],[1,"#33104e00"]];Hi(t,192,251,188,34,i);for(let s of[-1,1]){let r=192+s*174;Hi(t,r,142,32,112,i),Hi(t,r-8*s,209,25,48,[[0,"#66267f79"],[1,"#38165000"]],s*.18)}}else{let i=n==="buff",s=i?Gt:Li,r=i?"#ff9a19":"#884bff",a=[[0,s+"c0"],[.43,r+"85"],[1,r+"00"]],o=[[0,i?"#fff5c5":"#ffc4fc"],[.28,s+"cb"],[1,s+"00"]];Hi(t,192,128,186,76,[[0,s+"46"],[.65,s+"24"],[1,s+"00"]]);for(let l of[-1,1]){let c=192+l*143;Hi(t,c,130,44,117,a),Hi(t,c,128,10,109,o,l*.035),Hi(t,c-l*18,142+l*12,5,66,a,l*.08),Hi(t,c+l*6,112,21,33,o)}}return hm.set(n,e),e}function zv(n){let e=new bi(fm(n));return e.colorSpace=Cn,new rn({map:e,transparent:!0,depthWrite:!1,blending:n==="curse"?Yi:hi,toneMapped:!1})}var Tw=2.04,Aw=1.43,Vv=n=>n==="curse"?[1.55,2.17]:[Tw,Aw];function Hv(n,e,t){return{y:(n==="buff"?1:-1)*(t?-.05:-.74+1.52*e),opacity:t?.6:Math.min(1,.32+e*6,(1-e)*4)}}function um(n,e,t,i,s,r,a){let o=e==="curse"?{y:0,opacity:a}:Hv(e,t,i),[l,c]=Vv(e);n.save(),n.scale(s/1.55,r/2.17),n.globalCompositeOperation=e==="curse"?"source-over":"lighter",n.globalAlpha*=o.opacity,n.drawImage(fm(e),-l/2,-o.y-c/2,l,c),n.restore()}function dm(n,e,t,i,s){let r=e==="curse",a=n.userData.statusInk??={},o=a[e];if(!o){if(r&&!s)return;o=a[e]=new tn(new un(...Vv(e)),zv(e)),n.add(o),o.renderOrder=r?7:12}let l=r?{y:0,opacity:s}:Hv(e,t,i);o.visible=r?s>.005:t<1,o.position.set(0,l.y,.12),o.material.opacity=l.opacity}function Gv(n,e,t,i,s){n.save(),n.globalCompositeOperation="lighter",n.globalAlpha*=s,n.drawImage(fm("impact"),e-i/2,t-i/3,i,i*2/3),n.restore()}function Wv(n,e,t,i,s,r){let a=n.impactLight;!a&&r>0&&(a=n.impactLight=new tn(new un(1,2/3),zv("impact")),a.material.depthTest=!1,a.renderOrder=18,n.board.add(a)),a&&(a.visible=r>0,a.material.opacity=r,a.position.set(e,t,i),a.scale.setScalar(s))}var Pu=240,io=145,ic=.36,sc=1.15,Ew=[{start:.2,height:3.1,speed:1,drift:-.72,arc:.29,spin:-.44,restitution:.25,exitDelay:.025},{start:.36,height:3.9,speed:4,drift:.46,arc:-.43,spin:.29,restitution:.16,exitDelay:.066},{start:.245,height:4.35,speed:2,drift:.82,arc:.15,spin:.53,restitution:.22,exitDelay:0},{start:.32,height:2.85,speed:2,drift:-.32,arc:-.31,spin:-.24,restitution:.31,exitDelay:.042},{start:.43,height:4.65,speed:3,drift:-.19,arc:.18,spin:.19,restitution:.17,exitDelay:.012}];function Cw(n){let{start:e,height:t,speed:i,drift:s,arc:r,spin:a,restitution:o,exitDelay:l}=n,c=Math.sqrt(i*i+2*io*t),h=(c-i)/io,f=e+h,u=[],d=[],p=f,v=c*o;for(let g=0;g<=Math.ceil(sc*Pu);g++){let m=g/Pu,S=Math.max(0,m-e),M=m-f,y=M>=0,E,b,w=Math.max(0,1-S/h);if(!y)E=t-i*S-.5*io*S*S,b=a*w;else{for(;v>.35&&m>=p+2*v/io;)p+=2*v/io,v*=o;let _=m-p;E=v>.35?Math.max(0,v*_-.5*io*_*_):0,b=-a/h/31*Math.sin(31*M)*Math.exp(-21*M)}let C=w*w;if(u.push({visible:m>=e,landed:y,distance:E,x:s*C,y:r*C,roll:b,pitch:-.42*b,yaw:.65*b,flash:y?Math.max(0,1-M/.115):0,recoil:y?Math.sin(M*42)*Math.exp(-19*M):0}),g<=Math.ceil(ic*Pu)){let _=Math.max(0,m-l);d.push({x:-(1.65+s*.6)*_-4*_*_,y:(4.1+r)*_-1.9*_*_,roll:(a*4.2+.36)*_})}}return{arrival:u,departure:d}}var Xv=Ew.map(Cw);function so(n,e){let t=as(n.map(r=>r.id).join("|")),i=t%4,s=t&4?1:3;return n.map((r,a)=>{if(a===e)return Xv[4];let o=Xv[i];return i=(i+s)%4,o})}function qv(n,e){return n[Math.min(n.length-1,Math.max(0,Math.round(e*Pu)))]}var Iu=(n,e)=>qv(e.departure,n),mr=(n,e)=>qv(e.arrival,n);var gi={width:1.65,height:2.34};function Lu(){let n=0,e=0,t=0,i=.3,s=!1;return{open(r,a){n=r-a*1.45,this.select(r)},select(r){e=n,t=r,i=0,s=!1},drag(r){s=!0,n=t-r},update(r,a){a?n=t:s||(i=Math.min(.3,i+r),n=Bn(e,t,Jn(i/.3)))},slot(r){let a=r-n,o=Math.min(2,Math.abs(a));return{x:a*.67,y:-o*.032,z:-o*.44,yaw:-kt(a,-1,1)*.15,roll:-kt(a,-1,1)*.105,scale:1-o*.125}}}}function Hs(n,e,t,i,s=0){let r=Math.cos(s),a=Math.sin(s);return(o,l,c,h,f=!1,u=!1)=>{if(!(h<.005)){n.save(),n.translate(e,t),n.transform(i*r,-i*a,-i*a,-i*r,0,0),n.globalAlpha*=Math.min(1,h),n.beginPath();for(let[d,[p,v]]of o.entries())d?n.lineTo(p,v):n.moveTo(p,v);if(f)n.fillStyle=l,n.fill();else{if(n.strokeStyle=l,u){let d=n.globalAlpha;n.globalAlpha=d*.3,n.lineWidth=c+.033,n.stroke(),n.globalAlpha=d}n.lineWidth=c,n.stroke()}n.restore()}}}function Rw(n,e,t,i,s,r,a,o,l,c,h,f){let{t:u,flight:d,after:p,recovery:v}=l,g=t.x-e.x,m=t.y-e.y,S=Math.atan2(m,g),M=o.cue==="melee"&&o.actorClass==="shielder",y=o.type==="dodge",E=c*(e.scale??1),b=du({x:e.x,y:-e.y},{x:t.x,y:-t.y},E,o.cue,{x:i.x,y:-i.y,scale:c*f.scale},a);b.y*=-1;let w=Math.atan2(b.y-t.y,t.x-b.x),C=e;if(!h){let x=r.filter(Boolean);if(x.length&&u>0&&u<.7){C={x:x.reduce((N,V)=>N+V.x,0)/x.length,y:x.reduce((N,V)=>N+V.y,0)/x.length-c*.28};let U=Math.sin(Math.PI*Math.min(1,u/.7));r.forEach((N,V)=>{if(!N)return;let J=Math.max(.55,N.scale)*c;fu(Hs(n,N.x,N.y,J),(C.x-N.x)/J,(N.y-C.y)/J,u,U,V)})}let R=M?"shield":o.type!=="burst"&&["magic","phase","reflect"].includes(o.cue)&&o.cue;if(R&&u<hn){let U=(M?kt((u-qn)*12,0,1):o.cue==="phase"?kt((u-.095)/(qn-.095),0,1):.38*l.castProgress+.62*l.brace)*(1-d*.58),N=o.cue==="phase"?Math.max(.18*c,Math.min(c*f.scale,(a+b.y)*1.7)):E,V=o.cue==="magic"?w:M?-.18*Math.sign(g):0;U>.01&&au(Hs(n,b.x,b.y,N,V),R,Math.max(l.castDrift,Math.min(1,u/qn)),U)}if(u<=hn&&d>0&&o.type!=="burst"&&["ranged","magic","phase","reflect"].includes(o.cue)){let U=b.x+(t.x-b.x)*d,N=b.y+(t.y-b.y)*d;ou(Hs(n,U,N,o.cue==="phase"?c*f.scale:E,w),o.cue,d,o.heavy)}if((o.cue==="ranged"||o.cue==="reflect")&&u>=qn&&u<hn+.035){let U=Math.min(1,(u-qn)/(.035+hn-qn)),N=(.2+U*.52)*E;n.save(),n.globalAlpha=(1-U)*.86,n.strokeStyle=o.cue==="reflect"?pr:Vs,n.lineWidth=c*.023,n.beginPath(),n.ellipse(b.x,b.y,N,N*.61,S+Math.PI/2,0,pi),n.stroke(),n.restore()}let L=y?i:e;if((y||o.cue==="phase")&&u>=.18&&u<.59){n.save(),n.translate(L.x,L.y),n.rotate(L.roll??-.08),n.globalAlpha=(y?.66:.36)*(1-(u-.18)/.41),n.strokeStyle=y?"#b29bff":qt,n.lineWidth=c*.036;let U=c*(L.scale??1);n.strokeRect(-U*.76,-U*1.08,U*1.52,U*2.16),n.strokeStyle=Xt,n.lineWidth=c*.013,n.strokeRect(-U*.71,-U*1.03,U*1.42,U*2.06),n.restore()}}if(u<hn||p>=1||o.cue==="status"&&o.statusEffects?.length)return;if(!h&&o.ko&&v>0){Pw(n,i,s,c,v,f);return}let _=o.quiet&&!(o.type==="assist"&&o.ward)?e:t;if(!h&&!y&&uu(Hs(n,_.x,_.y,c*(f.scale??1)),o,p,-S),n.save(),n.translate(_.x,_.y),n.scale(c,c),n.globalAlpha=(1-p)*(h?.42:.94),n.strokeStyle=o.tint,n.lineWidth=.033,!y||M&&!h){let x=(y?.14:.21)+(y||o.cue==="ranged"?.57:.95)*p;if(n.beginPath(),(o.cue==="phase"||o.cue==="reflect")&&!o.quiet)for(let R of[x,x*.78])n.moveTo(R,0),n.lineTo(0,R),n.lineTo(-R,0),n.lineTo(0,-R),n.closePath();else n.ellipse(0,0,x,M?x*.36:x,0,0,pi);n.stroke()}if(!h&&o.type==="burst"){let x=t.x-C.x,R=t.y-C.y,L=Math.hypot(x,R)/c;n.save(),n.rotate(Math.atan2(R,x));let U=n.createLinearGradient(-L,0,0,0);U.addColorStop(0,"#a977ff20"),U.addColorStop(.42,mi),U.addColorStop(1,Gn),n.globalAlpha*=Math.max(0,1-p*5),n.strokeStyle=U,n.lineWidth=.23,n.beginPath(),n.moveTo(-L,0),n.lineTo(0,0),n.stroke(),n.strokeStyle="#fffad0",n.lineWidth=.055,n.beginPath(),n.moveTo(-L,0),n.lineTo(0,0),n.stroke(),n.restore()}if(!h&&!o.quiet&&o.cue==="melee"&&!M){n.save(),n.rotate(S-.54),n.scale(y?.73:1,y?.73:1);for(let x=0;x<(o.heavy&&!y?2:1);x++)n.rotate(x*1.4),n.beginPath(),n.moveTo(-.94,.17),n.quadraticCurveTo(-.18,-.64,.98,-.14),n.quadraticCurveTo(-.12,-.4,-.94,.17),n.fillStyle=x?o.edgeTint:o.tint,n.fill();n.restore()}if(!h&&(!o.quiet||o.cue==="heal")){let x=y?5:o.shieldBroken||M||o.dotType==="mine"?24:15;for(let R=0;R<x;R++){let L=o.cue==="heal"||o.dotType==="burn"?-Math.PI/2+Math.sin(R*4)*.48:M||o.cue==="dot"?R*2.4:S+Math.sin(R*4)*(o.cue==="ranged"?.18:.53),U=.13+p*(y?.45:.76+R%5*.26);n.save(),n.rotate(L),n.translate(U,0),n.fillStyle=R%3?o.tint:o.edgeTint,n.beginPath(),n.moveTo(-.15,0),n.lineTo(.09,-.02),n.lineTo(.14,.016),n.fill(),n.restore()}}n.restore()}function Pw(n,e,t,i,s,r){n.save();let a=Math.max(0,1-s/.72);for(let o=0;o<60;o++){let l=o*2.399963,c=(.31+o%11*.18)*s*2.8,h=e.x+Math.cos(l)*i*c,f=e.y+i*(Math.sin(l)*c+s**2*1.7),u=i*(.028+o%7*.009);n.save(),n.translate(h,f);let d=l+s*(o%2?36:-28),p=Vl(d+o);n.rotate(d),n.scale(1,.13+.87*Math.abs(Math.cos(d+o))),n.beginPath();let v=zl[o%zl.length];n.moveTo(v[0][0]*u,v[0][1]*u);for(let[g,m]of v.slice(1))n.lineTo(g*u,m*u);n.closePath(),n.globalAlpha=a*(.28+.47*p),n.fillStyle=lu(r,o),n.fill(),n.globalAlpha=a*(.51+.43*p),n.strokeStyle=p>.38?"#ffffff":dr,n.lineWidth=i*.008,n.stroke(),n.restore()}if(s<.7)for(let o=1;o<=12;o++){let l=.012*o,c=Math.max(0,s-l)/s;n.globalAlpha=(1-o/13)*(1-s/.7)*(.52+.48*Vl(s*30+o)),n.fillStyle=o%3?su:"#ffffff";let h=e.x+(t.x-e.x)*c+Math.sin(o*7)*i*.19,f=e.y+(t.y-e.y)*c+Math.cos(o*9)*i*.15;n.beginPath(),n.moveTo(h-i*.02,f),n.lineTo(h+i*.024,f-i*.01),n.lineTo(h+i*.013,f+i*.013),n.fill()}n.restore()}function Iw(n,e,t,i,s,r,a,o){let l=t+i*.36,c=i*(a?.72:.64)*(o?.85:1);n.save(),n.translate(e,t);let h=n.createRadialGradient(0,0,0,0,0,c*2.6);h.addColorStop(0,"#17122bc7"),h.addColorStop(.55,"#17122ba6"),h.addColorStop(1,"#17122b00"),n.save(),n.translate(0,-l*.52),n.scale(1,l/(c*2.6)),n.globalAlpha=r.exposure*(.5+.5*r.strength),n.fillStyle=h,n.fillRect(-c*2.6,-c*2.6,c*5.2,c*5.2),n.restore();let f=l*r.head,u=l*r.tail;if(n.globalAlpha=r.exposure,n.strokeStyle="#fff4a4",n.lineWidth=Math.max(1,i*.009),n.beginPath(),n.moveTo(0,-u),n.lineTo(0,-l*r.pilot),n.stroke(),f>u&&r.strength>.001){let d=c*r.spread,p=n.createLinearGradient(-d,0,d,0),v=[[0,"#6d38ff00"],[.045,"#8a5cff38"],[.15,"#ffb80068"],[.37,"#ffcf7359"],[.48,"#ffebadcc"],[.52,"#fffdf0dc"],[.64,"#ffde9577"],[.84,"#fbb54044"],[.95,"#6d38ff2e"],[1,"#6d38ff00"]];for(let[g,m]of v)p.addColorStop(g,m);n.save(),n.beginPath(),n.moveTo(-d,-u),n.lineTo(-d,-Math.max(u,f*.84)),n.quadraticCurveTo(-d*.92,-f*.94,0,-f),n.quadraticCurveTo(d*.92,-f*.94,d,-Math.max(u,f*.84)),n.lineTo(d,-u),n.closePath(),n.clip(),n.globalAlpha=r.strength,n.fillStyle=p,n.fillRect(-d,-f,d*2,f-u),n.strokeStyle="#fff6cbb3",n.lineWidth=Math.max(1,i*.025);for(let g of[0,Math.PI]){n.beginPath();for(let m=0;m<=32;m++){let S=u+(f-u)*m/32,M=d*.92*Math.sin(S/l*9-s*14+g);m===0?n.moveTo(M,-S):n.lineTo(M,-S)}n.stroke()}n.strokeStyle="#fff4b5",n.lineWidth=i*.012;for(let g=0;g<9;g++){let m=(g/9+s*2.9)%1,S=d*Math.sin(g*2.4+m*3);n.beginPath(),n.moveTo(S,-f*m),n.lineTo(S+d*.035,-f*m+i*.32),n.stroke()}n.restore()}if(r.aftershock>.001){n.globalAlpha=r.aftershock,n.strokeStyle="#fff4bc",n.lineWidth=Math.max(1,i*.022);for(let d of[-1,1]){n.beginPath(),n.moveTo(d*c*.46,0);for(let p=1;p<=14;p++){let v=r.second*p/14;n.lineTo(d*c*(.46+1.06*Math.pow(v,.73)),-l*v)}n.stroke()}}n.strokeStyle="#ffdc6a",n.lineWidth=Math.max(1,i*.01),n.globalAlpha=r.exposure;for(let d of[.77,1,1.38])n.beginPath(),n.ellipse(0,0,d*c*r.charge,d*c*.205*r.charge,0,0,Math.PI*2),n.stroke();for(let d of a?[.285,.423,.62]:[.285,.423]){let p=kt((s-d)/(d===.62?.2:.3),0,1);if(p<=0||p>=1)continue;n.globalAlpha=Math.sin(p*Math.PI),n.strokeStyle=d===.423?Gt:"#fff4b3";let v=c*(.46+.75*Math.sin(p*1.9));n.beginPath(),n.ellipse(0,-l*p*p,v,v*.19,0,0,Math.PI*2),n.stroke()}n.restore()}function pm(n,e){let t=n.getContext("2d"),i="",s=null,r=0,a=0,o=0,l=0,c=0,h=[],f=[],u=[],d=0,p=null,v=new Set,g=!1,m=0,S=-1,M=[],y=new Map,E=null,b=null,w=[],C=[],_=new Map,x=new Map,R,L=[],U=[],N,V,J=0,ce=0,Z=new Path2D("M-.93 -1.3H.66L.87 -1.1V1.12L.62 1.47 -1.12 1.5 -1.31 1.29 -1.32 -.99 -1.08 -1.12Z"),oe=new Map,xe=new Map,we=new Map,Be=Lu(),Re=!1,j=0,k=0,re=0,ye=0,ue=!1,Fe=null,nt=!1,vt=null,Me=new Set,Te=new Map,A=O=>O?.phase==="foil"?.35*Math.sin(pi*kt((O.t-.95)/.7,0,1)):0,H=(O=!1)=>{if(!O&&V){for(let ve of V.sheets)ve?.dispose();V=null}y.clear(),Me.clear(),Te.clear(),R=null;for(let ve of L)ve.sheet.dispose();L=[],g=!1;for(let ve of f)ve?.dispose();f=[],h=[]};function te(O,ve){if(V?.mode!==O||V.key!==ve)return!1;let be=V;return V=null,H(),f=be.sheets,!0}function ae(O,ve,be,Q,D){if(Q<=0)return;t.save(),t.translate(-O/2,-ve/2),t.scale(O/640,ve/896),t.save(),ys(t,640,896,Q);let G=t.createLinearGradient(0,0,640,896);G.addColorStop(0,be===3?"#b8b4cf":"#bde9fd"),G.addColorStop(.51,be===3?"#fffdf7":"#fff3cb"),G.addColorStop(1,be===3?"#c4d5d6":"#edccff"),t.globalAlpha=D?.65+.25*Math.sin(a*3):.34,t.strokeStyle=G,t.lineWidth=D?4:2;let ee=be===2||be===3;if(ee?Gg(t,be,G):t.strokeRect(9,9,622,878),t.globalAlpha=1,t.save(),be===3?t.translate(402,804):be===2?(t.translate(301,837),t.scale(.8,.8),t.beginPath(),t.rect(0,0,47,22),t.clip()):be===0?t.translate(438,823):t.translate(465,838),nu(t,be===4,ee?be===2?"#494949":"#ddd3c0":void 0),t.restore(),be===3)for(let le=0;le<48;le++){let pe=65+le*173%510,Se=100+le*233%690,ze=.5+.5*Math.cos(le*2.7+a*1.4);t.globalAlpha=.78*ze**4,Ai(t,pe,Se,1.2+2.8*ze,le%3?"#ddd3c0":"#c6bccf")}if(D)for(let[le,pe]of[[29,35],[611,35],[29,861],[611,861]])t.globalAlpha=.6+.31*Math.sin(a*3+pe+le),Ai(t,le,pe,13,G);t.restore(),ee||vl(t,640,896,Q),t.restore()}function ie(O,ve,be,Q,D,G=0,ee=null,le=null,pe=1,Se=0,ze=0,Ie){if(t.save(),t.translate(ve,be),t.rotate(G),t.shadowColor=i==="arena"&&nt?"transparent":"#02070fbb",t.shadowBlur=Math.abs(Q)*.07,t.shadowOffsetY=D*.035,O.drawPaper&&ee?(t.fillStyle="#15171a",t.fillRect(-Q/2,-D/2,Q,D),t.shadowColor="transparent",t.translate(-Q/2,-D/2),t.scale(Q/640,D/896),O.drawPaper(t,Se,ze,a,pe,Ie)):t.drawImage(O.canvas,-Q/2,-D/2,Q,D),le&&!le.mystery){t.shadowColor="transparent";let Ke=an(le);Tp(t,Q,D,Ke,0,0,a,le.isFoil?pe:0),le.isFoil&&ae(Q,D,Ke,pe,le.foilRevealMode==="direct")}t.restore()}function He(O,ve,be,Q,D,G,ee){let le=Math.round(ot*O.height);t.save(),t.translate(ve,be+ee.exit*D*1.25),t.rotate(G-ee.exit*.27),t.drawImage(O,0,le,O.width,O.height-le,-Q/2,(ot-.5)*D,Q,(1-ot)*D),t.restore(),t.save(),t.translate(ve+ee.direction*ee.exit*Q*.64,be-ee.exit*Q*.94),t.rotate(G+ee.direction*ee.exit*.45);let pe=Ul*3,Se=ot*D,ze=Q/pe;t.fillStyle=Xt;for(let Ie=0;Ie<pe;Ie++){let Ke=(Ie+.5)/pe,Le=Kf(Ke,ee),pt=(Ie/pe-.5)*Q,We=-D/2-Le*Q*.14,ct=Se*Math.cos(Zf(Le,.72));t.drawImage(O,Ie*O.width/pe,0,O.width/pe,le,pt,We,ze,ct),Le>0&&t.fillRect(pt,We+ct,ze,Le*Se*.12)}t.restore()}function _e(O,ve,be){t.beginPath(),O.forEach(([Q,D],G)=>G?t.lineTo(Q,D):t.moveTo(Q,D)),t.closePath(),t.fillStyle=ve,t.fill(),be&&(t.strokeStyle=be,t.lineWidth=1.5,t.stroke())}function I(O,ve){_e([[O*.08,ve*.74],[O*.88,ve*.69],[O*.98,ve*.87],[O*.16,ve*.94]],Ms,qt),_e([[O*.16,ve*.94],[O*.98,ve*.87],[O*.98,ve*.89],[O*.16,ve*.96]],In),_e([[O*.18,ve*.9],[O*.71,ve*.86],[O*.7,ve*.865],[O*.18,ve*.906]],Gt)}function T(O,ve,be,Q,D,G=0){for(let ee=0;ee<2;ee++){let le=be*(1-ee*.1),pe=Q,Se=ve-ee*pe*.68,ze=[[O-le/2,Se],[O+le*.37,Se+pe*.14],[O+le/2,Se-pe*.56],[O-le*.38,Se-pe*.67]];if(_e(ze,"#3a3058"),ee===1&&G>0){t.save(),t.globalAlpha=G*.19;let Ie=t.createLinearGradient(O,Se-pe*.67,O,Se+pe*.14);Ie.addColorStop(0,"transparent"),Ie.addColorStop(.82,D),_e(ze,Ie),t.restore()}_e([[O-le/2,Se],[O+le*.37,Se+pe*.14],[O+le*.37,Se+pe*.64],[O-le/2,Se+pe*.48]],Ms),_e([[O+le*.37,Se+pe*.14],[O+le/2,Se-pe*.56],[O+le/2,Se-pe*.05],[O+le*.37,Se+pe*.64]],In)}}function K(O,ve,be){t.save(),t.translate(O,ve),t.scale(be,be),t.rotate(-Kt.roll),t.scale(Math.cos(Kt.yaw)*Kt.widthScale,1);let Q=t.createLinearGradient(-1,-1,1,1.3);for(let[D,G]of[[0,Ii],[.31,"#8c84a3"],[.53,"#eeeaf6"],[.81,"#817796"],[1,Xt]])Q.addColorStop(D,G);t.fillStyle=Ms,t.fill(Z),R=new Path2D,R.addPath(Z,t.getTransform()),_e([[-.93,-1.3],[.66,-1.3],[.87,-1.1],[.87,1.12],[.66,1.32],[-.9,1.32],[-1.08,1.13],[-1.08,-1.1]],Q),t.fillStyle=In,t.fillRect(-.91,-1.1,1.58,2.2),t.fillStyle=Xt,t.save(),t.translate(-.62,.6),t.rotate(-Math.PI/2),t.font="900 .26px Arial",t.fillText("PRISM",0,0),t.restore();for(let D of[-.93,.72])for(let G of[-1.16,1.16])t.fillStyle=Ms,t.beginPath(),t.arc(D,G,.044,0,pi),t.fill();for(let D=0;D<3;D++)t.fillStyle=D===2?Gt:qt,t.fillRect(.02+D*.15,.78,.07,.2);t.restore()}function he(O,ve,be,Q,D,G,ee){t.save(),t.translate(O,ve),t.rotate(D),t.globalAlpha=G;let le=1-G;for(let pe of[-1,1])for(let Se of[-1,1]){let ze=pe*be,Ie=Se*Q;t.strokeStyle=pe===Se?Gt:qt,t.lineWidth=Math.max(1.5,be*(ee?.023:.014)),t.beginPath(),t.moveTo(ze*(.47+.08*le),Ie*(.46+.06*le)),t.lineTo(ze*(ee?.72:.61),Ie*.59),t.stroke()}t.restore()}function me(O,ve,be){let Q=[];if(O){let D=so(u,i==="binder"?Math.floor(u.length/2):0);for(let{index:G}of U){let ee=h[G];!ee||!f[G]||(Q.push({card:u[G],sheet:f[G],box:ee,track:D[G],mounted:i==="binder"&&sa(G,u.length).mounted}),f[G]=null)}}H(),L=Q,g=O&&so(ve,be)}function fe(O,ve){if(L.length)for(let be of L){if(!!be.mounted!==ve)continue;let Q=Iu(r,be.track),[D,G,ee,le,,pe]=be.box;ie(be.sheet,D+Q.x*O,G-Q.y*O,ee,le,pe-Q.roll,be.card)}}function Ve(O,ve=0,be){te("binder",be)||(me(i==="binder"&&ve!==m,O,Math.floor(O.length/2)),f=O.map(Q=>Q?e.sheet("front",Q,e.tableWidth):null)),N=be,m=ve,S=-1,r=0,i="binder",u=O,U=O.map((Q,D)=>({index:D,z:sa(D,O.length).z})),U.push({index:-2,z:Kt.z}),U.sort((Q,D)=>Q.z-D.z)}function Ue(O,ve,be=0,Q){te("carousel",Q)||(me(i==="carousel"&&be!==0,O,0),f=O.map(D=>e.sheet(an(D)===1||an(D)===0&&D.isFoil?"inspect-front":"front",D,e.tableWidth))),N=Q,i="carousel",r=0,u=O,Be.open(ve,0)}function ht(O,ve=[]){H();let be=Number(O)||1;i="pack",r=0,J=ce=0,f=[be,...ve].map(Q=>e.sheet("pack",{seriesId:Q},1024))}let ot=1-oi,Ee=-.04;function Oe(O,ve,be=0){let Q=Math.min(ve*.77,O*(f.length>1?.79:.97))*(1+be*.14);return{pw:Q*2/3,ph:Q}}function $e(O,ve){if(i!=="pack")return null;let{pw:be,ph:Q}=Oe(O,ve,ce),D=Ee+J,G=(ee,le)=>[O/2+ee*Math.cos(D)-le*Math.sin(D),ve/2+ee*Math.sin(D)+le*Math.cos(D)];return Yf(G(-be/2,(ot-.5)*Q),G(be/2,(ot-.5)*Q),G(0,-Q/2),G(0,Q/2))}function at(O,ve){H(),i!=="shop"&&(oe.clear(),oe.set(O,1)),i="shop",d=O,u=ve,f=ve.map(({id:be})=>e.sheet("pack",{seriesId:be},768))}let st=null;function St(O,ve){let be=h[ve??u.findIndex(D=>D.id===O)];if(st=null,!be||!["binder","carousel","reveal"].includes(i))return;let Q=n.getBoundingClientRect();st=[Q.left+be[0],Q.top+be[1],be[2]]}function Mt(O,ve=1,be=!1,Q=!1,D){let G=i==="inspect"&&u[0]?.id===O.id,ee=G&&O.isFoil&&!u[0]?.isFoil&&ve===0;if((i==="binder"||i==="carousel")&&(V={mode:i,sheets:f,key:N},f=[]),H(!0),b=st,st=null,b){let le=n.getBoundingClientRect();b[0]-=le.left,b[1]-=le.top}i="inspect",Re=be,u=[O],w=[ve],r=0,f=[D??e.sheet("inspect-front",O,e.detailWidth),e.sheet("back",O,Math.min(e.detailWidth,2048))],!G||Q?(o=c=0,Q&&(l=0)):ee&&(l=0,o=c=Math.round(o/pi)*pi)}function Et(O,ve,be=[],Q=!1){let D=i==="reveal"&&u.length===O.length&&u.every((G,ee)=>G.id===O[ee]?.id);H(),i="reveal",u=O,D||(r=0,C=[]);for(let G of ve)Me.add(G);ue=Q,Q&&Be.open(ve.at(-1)??0,0),w=be.slice(),f=[...O.map(G=>e.sheet(G.isFoil||G.didLimitBreak?"inspect-front":"front",G.didLimitBreak?{...G,revealInk:!0}:G,e.tableWidth)),...O.map(G=>e.sheet("back",G,e.tableWidth))]}function X(O,ve={}){if(H(),i="arena",nt=!!ve.preview,vt=ve.relayFormation,r=0,u=O,v=new Set,x.clear(),p=null,M=ec(O,ve),y=Mu(M,nt),Fe=ve.compact?{pair:["player","enemy"].map(be=>O.find(Q=>Q.side===be)?.key)}:null,_.clear(),!ve.preview)for(let be of wu(O,ve.mode))Ge(be);E=no(M.find(be=>be.f.side==="player"),M.find(be=>be.f.side==="enemy")),f=M.map(({f:be})=>e.sheet(be.mystery?"hidden":"front",be,e.tableWidth))}function Xe(O){x.set(O.actor,{hp:O.actorHp,shield:O.actorShield}),x.set(O.target,{hp:O.hp,shield:O.shield}),O.ko&&v.add(O.target)}function ge(O){Fe&&!vt&&O.some(ve=>!Fe.pair.includes(ve))&&(Fe.pair=O,Fe.seats=null),E=no(...O.map(ve=>M.find(be=>be.f.key===ve)))}function Ae(O,ve){let be=new Map;p={event:O,clock:ve,backs:be};let Q=M.find(({f:ee})=>ee.key===O.actor),D=M.find(({f:ee})=>ee.key===O.target),G=new Set((O.casts||[]).filter(ee=>ee.gamble).map(ee=>ee.actor));O.ko&&G.add(O.target);for(let ee of G){let le=M.findIndex(({f:Se})=>Se.key===ee);if(le<0)continue;let pe=M.length+le;be.set(ee,f[pe]??=e.sheet("back",M[le].f,e.tableWidth))}ge(O.matchupPair),O.shieldBefore!==void 0&&x.set(O.target,{...x.get(O.target),shield:O.shieldBefore}),Ge(Q?.f),Ge(D?.f)}function Ge(O){O?.isFoil&&!O.mystery&&!_.has(O.key)&&_.set(O.key,r)}function Qe(O,ve,be,Q,D=null,G=0,ee=0){let le=n.width/(s?.width??O),pe=O,Se=ve;t.setTransform(le,0,0,le,0,0),t.imageSmoothingQuality="high",t.clearRect(0,0,n.width/le,n.height/le),s&&t.translate(s.left,s.top),r+=be,a=Q?0:r;let ze=Q?1:1-Math.exp(-be*12);if(j+=((Q?0:re)-j)*ze,k+=((Q?0:ye)-k)*ze,h=[],r>=ic||Q){for(let Ie of L)Ie.sheet.dispose();L=[]}if((r>=sc||Q)&&(g=!1),i==="binder"){let Ie=Ql(u.length),Ke=Math.min(pe/Ie.width,Se/Ie.height),Le=Se/2-ia.y*Ke;T(pe/2,Le,ia.width*Ke,.32*Ke),t.save(),t.translate(pe/2+Kt.x*Ke,Le-.22*Ke),t.scale(1.3*Ke,.12*Ke);let pt=t.createRadialGradient(0,0,0,0,0,1);pt.addColorStop(0,"#120e2099"),pt.addColorStop(1,"#120e2000"),t.fillStyle=pt,t.fillRect(-1,-1,2,2),t.restore(),fe(Se,!1);let We=Math.floor(u.length/2);for(let Nt of U)Nt.index!==-2&&(Nt.drop=g&&mr(r,g[Nt.index]),Nt.z=sa(Nt.index,u.length).z+os.z*(Nt.drop?.distance||0));U.sort((Nt,Ot)=>Nt.z-Ot.z);let ct=g&&g[We]?mr(r,g[We]).recoil*-.19*Ke:0,Ze=pe/2+Kt.x*Ke+os.x*ct,At=Se/2-Kt.y*Ke-os.y*ct;for(let{index:Nt,drop:Ot}of U){if(Nt===-2){K(Ze,At,Ke*Kt.scale),fe(Se,!0);continue}let zt=sa(Nt,u.length);if(Ot&&!Ot.visible)continue;let vn=zt.scale*(!g&&S===Nt&&!zt.mounted?1.075:1),P=(Ot?.distance||0)*Ke+(zt.mounted?ct:0),q=pe/2+(zt.x+(Ot?.x||0))*Ke+os.x*P,ne=Se/2-(zt.y+(Ot?.y||0))*Ke-os.y*P,se=zt.yaw+(Ot?.yaw||0),Y=Ot?.pitch||0,Ce=vn*Ke*1.55*Math.cos(se),Ne=vn*Ke*2.17*Math.cos(Y),Je=-zt.roll-(Ot?.roll||0);Ot?.flash>0&&he(q,ne,Ce,Ne,Je,Ot.flash,zt.mounted),ie(f[Nt],q,ne,Ce,Ne,Je,u[Nt],null,1,se,Y),h[Nt]=[q,ne,Ce,Ne,void 0,Je]}}else if(i==="carousel"){fe(Se,!1),Be.update(be,Q);let Ie=Math.min(pe/gi.width,Se/gi.height);U=u.map((Ke,Le)=>{let pt=Be.slot(Le),We=g&&mr(r,g[Le]);return{...pt,index:Le,drop:We,z:pt.z+os.z*(We?.distance||0)}}).sort((Ke,Le)=>Ke.z-Le.z);for(let Ke of U){let{index:Le,scale:pt,drop:We}=Ke;if(We&&!We.visible)continue;let ct=(We?.distance||0)*Ie,Ze=pe/2+(Ke.x+(We?.x||0))*Ie+os.x*ct,At=Se/2-(Ke.y+(We?.y||0))*Ie-os.y*ct,Nt=Ke.yaw+j+(We?.yaw||0),Ot=k+(We?.pitch||0),zt=1.55*pt*Ie*Math.cos(Nt),vn=2.17*pt*Ie*Math.cos(Ot);if(Ze+zt/2<0||Ze-zt/2>pe)continue;let P=-Ke.roll+j*.1-(We?.roll||0);We?.flash>0&&he(Ze,At,zt,vn,P,We.flash,Le===0),ie(f[Le],Ze,At,zt,vn,P,u[Le],null,1,Nt,Ot),h[Le]=[Ze,At,zt,vn,void 0,P]}}else if(i==="shop"){let Ie=Math.min(pe/9.26,Se/4.7),Ke=Q?1:be/.24;f.forEach((Le,pt)=>{let We=nc(pt,d-1),ct=pe/2+We.x*Ie,Ze=Se/2-We.y*Ie,{id:At,price:Nt}=u[pt],Ot=At===d,zt=Zr[At-1]??Gt,vn=kt((oe.get(At)??0)+(Ot?Ke:-Ke),0,1);oe.set(At,vn),T(ct,Ze+1.48*Ie,2.14*Ie,.31*Ie,zt,vn);let P=ct-.62*Ie,q=Ze+1.46*Ie,ne=P+.13*Ie,se=q+.115*Ie,Y=.052*Ie;t.save(),t.fillStyle=Ii,t.fillRect(P,q,Ie,.23*Ie),t.globalAlpha=vn,t.fillStyle=zt,t.fillRect(P,q,Ie,.23*Ie),t.globalAlpha=1,t.strokeStyle=In,t.lineWidth=Math.max(.75,.013*Ie),t.beginPath(),t.arc(ne,se,Y,0,pi),t.moveTo(ne-Y,se),t.lineTo(ne+Y,se),t.moveTo(ne,se-Y),t.lineTo(ne,se+Y),t.stroke(),t.fillStyle=In,t.textAlign="center",t.textBaseline="middle",t.font="900 "+Math.max(7,.145*Ie)+"px Consolas",t.fillText("0"+At+" / "+Nt,P+.6*Ie,se,.75*Ie),t.restore();let Ce=(pt+1===d?2.84:2.55)*Ie;ie(Le,ct,Ze,Ce*2/3,Ce,.085),h[pt]=[ct,Ze,Ce*2/3,Ce]})}else if(i==="inspect"){o+=(c-o)*(Q?1:1-Math.exp(-be*13));let Ie=o+ee+j+A(Te.get(0)),Ke=l+k,Le=(Re?Math.min(pe/gi.width,Se/gi.height)*2.17:Math.min(Se*.87,pe*1.25))*Math.cos(k),pt=Le*(1024/1434),We=Math.cos(Ie);t.save();let ct=b&&!Q?Jn(kt(r/.32,0,1)):1;if(t.translate(b?b[0]+(pe*.5-b[0])*ct:pe*.5,b?b[1]+(Se*.5-b[1])*ct:Se*.5),b){let Ot=b[2]/pt+(1-b[2]/pt)*ct;t.scale(Ot,Ot)}let Ze=w[0]??1,At=!Q&&Ze>0&&Ze<.32?Math.sin(Ze*59)*(.32-Ze)*.075:0;t.rotate(l*.035+j*.1+At),h[0]=[pe/2,Se/2,pt,Le];let Nt=Math.max(3,pt*Math.abs(We));if(We>.01&&f[0].drawPaper)t.save(),t.translate(-Nt/2,-Le/2),t.scale(Nt/640,Le/896),f[0].drawPaper(t,Math.sin(Ie),Ke,a,Ze,Te.get(0)),t.restore();else{let Ot=f[We>=0?0:1];ie(Ot,0,0,Nt,Le)}We<-.01&&(Tp(t,Nt,Le,u[0].mystery?0:an(u[0]),Math.sin(Ie),Ke*.4,a,u[0].isFoil?Ze:0),!u[0].mystery&&u[0].isFoil&&ae(Nt,Le,an(u[0]),Ze,!1)),t.restore()}else if(i==="pack"){if(D?.exit===1)return;ce=G;let{pw:Ie,ph:Ke}=Oe(pe,Se),Le=D?.exit??0;for(let pt=f.length-1;pt>=0;pt--){let We=pt===0?0:pt===1?-1:1;if(pt!==0)ie(f[pt],pe/2+We*Ie*.32,Se/2-Ke*.025+Le*Ke*1.25,Ie,Ke,We*.21+Ee+Le*.27);else{let ct=Ee+J,Ze=Oe(pe,Se,G);D&&D.start!==D.end?He(f[pt].canvas,pe/2,Se/2,Ze.pw,Ze.ph,ct,D):ie(f[pt],pe/2,Se/2,Ze.pw,Ze.ph,ct)}}}else if(i==="reveal"){let Ie=pe/Se<1.1,Ke=Ie?3:5,Le=Math.min(pe/gi.width,Se/gi.height),pt=Math.min(pe/(Ke+.6),Se/(Ie?3.6:1.98)),We=pt*1.5,ct=Q?1:Jn(kt(r/.56,0,1));ue&&Be.update(be,Q),U=u.map((Ze,At)=>({index:At,...ue?Be.slot(At):{}})),ue&&U.sort((Ze,At)=>Ze.z-At.z);for(let Ze of U){let At=Ze.index,Nt=u[At],Ot=Ie&&At>2?1:0,zt=Ot?u.length-3:Math.min(Ke,u.length),vn=ue?Le*1.55*Ze.scale:pt,P=ue?Le*2.17*Ze.scale:We,q=ue?0:(At%Ke-(zt-1)/2)*pt*1.1,ne=pe/2+(ue?Ze.x*Le:q*ct),se=Se/2+(ue?-Ze.y*Le:Ie?(Ot-.5)*We*1.1:0);if(ne+vn/2<0||ne-vn/2>pe)continue;let Y=r-(C[At]??-1),Ce=Q||Y>=.3?1:Jn(kt(Y/.3,0,1)),Ne=Me.has(At),Je=Ne&&Ce>=.5,it=Ne?Math.max(2,vn*Math.abs(Math.cos(Ce*Math.PI))*Math.cos(A(Te.get(At)))):vn,yt=w[At]??1,wt=!Q&&yt>0&&yt<.32?Math.sin(yt*59)*(.32-yt)*.072:0,ft=Te.get(At),je=(ft?.pillar?.lift??0)*P/2.17;ft?.pillar&&Iw(t,ne,se+P*.55,vn,ft.t,ft.pillar,Nt.isMaxBreakNow,ft.compact),ie(f[Je?At:At+u.length],ne,se-je,it,P,(ue?-Ze.roll:Ie?0:(At-2)*.032)+wt,Je?Nt:null,Je?null:Nt,yt,A(ft),0,ft);let ut={x:pe/2+q,bottom:ue?Se/2+Le*1.085:se+We/2,width:ue?Le*1.55:pt};h[At]=[ne,se-je,vn,P,ut]}}else if(i==="arena"){let yt=function(je,ut,tt,Ut){return Eu(Au.map(([lt,_t])=>{let sn=lt*ut/2,Ft=_t*tt/2;return[(je.a*sn+je.c*Ft+je.e)/le-(s?.left??0),(je.b*sn+je.d*Ft+je.f)/le-(s?.top??0)]}),Ut)};xe.clear(),we.clear();let Ie=Fe&&!nt?matchMedia("(orientation: portrait)").matches:pe/Se<.86;Fe&&(!Fe.seats||Fe.portrait!==Ie)&&(Fe.portrait=Ie,Fe.seats=Cu(M,Fe.pair,Ie,!nt));let Ke=Fe?.seats||M,Le=vt?.seats(Ke)??Ke,pt=Fe?Tu(Le.length,Ie,!nt):{width:9.3,height:5.32},We=Math.min(pe/pt.width,Se/pt.height),ct=p?.clock.frame,Ze=p?.event,At=ct?.t??1,Nt=mu(pe,Se,We,s),Ot=Le.find(je=>je.f.key===Ze?.actor),zt=Le.find(je=>je.f.key===Ze?.target),vn=p?.clock.impacted&&!Ze.quiet&&Ze.type!=="dodge",P={},q={},ne={},se=[],Y=je=>({x:pe/2+je.x*We,y:Se/2-je.y*We,scale:je.scale,roll:-je.roll}),Ce=zt&&Y(zt),Ne=Le[0]?.grounded;if(t.save(),vn&&!Q){let je=zt.x-Ot.x,ut=zt.y-Ot.y,tt=Math.hypot(je,ut)||1,Ut=We*ct.recoil*(Ze.heavy||Ze.ko?.085:.025);if(t.translate(je/tt*Ut,-ut/tt*Ut),ct.burst&&t.translate(We*ct.burst.kickX,-We*ct.burst.kickY),Ze.heavy||Ze.ko||Ze.type==="burst"){let lt=.035*(1-ct.recovery);t.translate(-pe*lt/2,-Se*lt/2),t.scale(1+lt,1+lt)}}if(Ne){let je=4.9*Ne.widthScale*We,ut=Se/2-Yl(Ne,-1.8)*We,tt=Se/2-Yl(Ne,1.8)*We,Ut=pe/2-je,lt=pe/2+je;_e([[Ut+je*.1,ut],[lt-je*.1,ut],[lt,tt],[Ut,tt]],Ms,qt),_e([[Ut,tt],[lt,tt],[lt,tt+.18*We],[Ut,tt+.18*We]],In)}else Fe||I(pe,Se);if(nt&&!Fe)for(let je of Le){t.save();let ut=Ne?Se/2-Yl(Ne,je.z)*We:Se*(.81-.025*je.x/4);t.translate(pe/2+je.x*We,ut),t.scale(We*je.scale*1.12,We*je.scale*.11);let tt=t.createRadialGradient(0,0,0,0,0,1);tt.addColorStop(0,"rgba(0,0,0,.25)"),tt.addColorStop(.55,"rgba(0,0,0,.11)"),tt.addColorStop(1,"transparent"),t.fillStyle=tt,t.fillRect(-1,-1,2,2),t.restore()}let Je=!nt&&Le.length>2,it=Je&&t.getTransform(),wt=Ne||vt?[...Le.entries()].sort((je,ut)=>je[1].z-ut[1].z):Le.entries(),ft=0;for(let[je,ut]of wt){ft++;let{f:tt}=ut,Ut=Ze?.casts?.find(xt=>xt.actor===tt.key),lt=Ze?xu(ut,Ot,zt,Ze,ct,Q,Nt,Ut):ut,_t=nt?bu(r,je,Q):0,sn=!Q&&Ut&&ta(ct,Ut),Ft=ut===zt&&Ze?.ko&&ct.recovery>0,wn=Ft?0:(lt.z-ut.z)*.12,$=lt.scale*(1+wn*.38),z=pe/2+We*lt.x,de=Se/2-We*(lt.y+_t+wn),W=We*$*1.55*(lt.width??1),F=We*$*2.17,De=Ze?.type==="burst"?(Ze.members||[]).indexOf(tt.key):-1,ke=De>=0&&p.clock.elapsed>=0&&At<1&&!Q;if(ke){let xt=Math.sin(Math.PI*ct.motionTime),Zt=Ze.type==="burst"?De-1:ut.x<0?-1:1;z+=(pe/2+Zt*We*(Ie?.83:1.55)-z)*xt,de+=(Se/2-We*.4-de)*xt,W+=(We*(Ie?.8:1.32)-W)*xt,F=W*1.4,se[De]={x:z,y:de,scale:W/(1.55*We)}}if(ut===Ot&&Object.assign(P,{x:z,y:de,scale:lt.scale}),Je)if(Ft||!ke&&v.has(tt.key))we.set(tt.key,{...to(ut,ut.roll,ut.scale,We,pe,Se),width:ut.scale*1.55*We,depth:ft});else{let xt=Math.abs(Math.cos(lt.roll)),Zt=Math.abs(Math.sin(lt.roll)),Tn=de+(F*xt+W*Zt)/2;we.set(tt.key,{x:(it.a*z+it.e)/le-(s?.left??0),y:(it.d*Tn+it.f)/le-(s?.top??0),width:(W*xt+F*Zt)*it.a/le,depth:ft})}if(ut===zt&&(Object.assign(q,Ft?Ce:{x:z,y:de}),Ft&&Object.assign(ne,{x:z,y:de})),!ke&&v.has(tt.key))continue;if(Ut&&ct.castExit<1&&xe.set(tt.key,to(ut,ut.roll,ut.scale,We,pe,Se)),t.save(),Ft){let xt=Math.cos(lt.yaw),Zt=Math.cos(lt.pitch),Tn=xt*Zt<0;t.translate(z,de),t.transform(xt,-Math.sin(lt.pitch)*Math.sin(lt.yaw),0,Zt,0,0),t.rotate(-lt.roll),Tn&&t.scale(-1,1),Je&&(we.get(tt.key).silhouette=yt(t.getTransform(),W,F,ft)),ie(Tn?p.backs.get(tt.key):f[je],0,0,W,F,0,Tn?null:tt,Tn?tt:null),!Q&&!Tn&&ct.recovery<.31&&Hl(Hs(t,0,0,We*$),ct.after,ct.recovery),t.restore();continue}let qe=Math.cos(lt.yaw||0),mt=Ut?.gamble&&qe<0;if(W*=Math.max(.016,Math.abs(qe)),F*=Math.cos(lt.pitch||0),Je){let xt=it.translate(z,de).rotate(-lt.roll*180/Math.PI);we.get(tt.key).silhouette=yt(xt,W,F,ft)}ie(mt?p.backs.get(tt.key):f[je],z,de,W,F,-lt.roll,mt?null:tt,mt?tt:null,1,lt.yaw,lt.pitch);let et=x.get(tt.key),Pt=p?.clock.impacted&&ut===zt,En=Pt?Ze.shield:p?.clock.impacted&&ut===Ot?Ze.actorShield:et?.shield,ln=Pt?Ze.hp:et?.hp;t.save(),t.translate(z,de),t.rotate(-lt.roll);let Rt=Pt&&Ze.absorbed>0&&!Ze.shieldBroken;if(En>0||!Q&&Pt&&Ze.shieldBroken&&ct.after<.11){let xt=En>0?Math.max(Wl(r,Q),Rt?1-ct.after*3:0):Math.max(0,1-ct.after/.11);t.save(),t.scale(W/1.55,F/2.17);let Zt=Hs(t,0,0,1);Zt(Qa,"#4c6576",.04,xt*.64),Zt(Qa,Xt,.02,xt);for(let Tn of Gl)Zt(Tn,dr,.032,xt);!Q&&Rt&&ct.after<.27&&cu(Zt,ct.after),t.restore()}vn&&ut===zt&&(t.fillStyle="#fff",t.globalAlpha=Ze.ko?(Q?.07:.3)*Math.max(0,1-ct.after*12)**2:(Q?.09:.52)*(1-ct.after)**4,t.fillRect(-W/2,-F/2,W,F),t.globalAlpha=1,!Q&&Ze.ko&&Hl(Hs(t,0,0,We*$),ct.after,0)),ln>0&&ln<tt.hp*.32&&(t.globalAlpha=.4+(Pt?.6*(1-ct.after)**3:0),t.strokeStyle="#ff989e",t.lineWidth=Math.max(1,We*.022),t.beginPath(),t.moveTo(W*.47,-F*.45),t.lineTo(W*.27,-F*.31),t.lineTo(W*.3,-F*.23),t.lineTo(W*.13,-F*.1),t.stroke()),t.restore();let It=r-(_.get(tt.key)??-1),Lt=sn&&sn.lift>0;!mt&&(Lt||ke||!Q&&It<.46)&&(t.save(),t.translate(z,de),t.rotate(-lt.roll),t.translate(-W/2,-F/2),t.beginPath(),t.rect(0,0,W,F),t.clip(),t.globalAlpha*=Lt?(.6+.32*sn.progress)*sn.weight:.43,vl(t,W,F,Lt?sn.sweep:ke?At:It/.46),t.restore()),Lt&&ru(Hs(t,z,de,We*$,lt.roll),sn,Ze.type==="burst"?"burst":tt.rarity,Ut,Ze.tint);let Ht=y.get(tt.key);if(Ze&&!mt){let xt=pu(tt,Ze,ct,sn,p.clock.impacted),Zt=p.clock.impacted&&ct.after<1&&Ze.statusEffects?.some(Tn=>Tn.target===tt.key&&Tn.kind==="buff");t.save(),t.translate(z,de),t.rotate(-lt.roll),xt>0&&(um(t,"curse",ct.after,Q,W,F,xt*(Q?.52:1)),Q||(t.save(),t.scale(W/1.55,F/2.17),hu(Hs(t,0,0,1),r,xt),t.restore())),Zt&&um(t,"buff",ct.after,Q,W,F),t.restore()}Ht&&Lv(t,Ht,z,de+F/2+We*_u,We),t.restore()}if(!Fe){let je=Se/2-(Ne?1.83:Le.length>6?lm:0)*We,ut=E.top,tt=We*(Ne?.8:Le.length>6?.67:1);t.textAlign="center",t.fillStyle=In,t.fillRect(pe/2-tt*.8,je-tt*.38,tt*1.6,tt*.7),t.fillStyle=qt,t.fillRect(pe/2-tt*.8,je-tt*.38,tt*1.6,tt*.035),t.fillStyle=E.active?Gt:Ii,t.font="italic 900 "+tt*(ut==="VS"?.55:.28)+"px Arial,sans-serif",t.fillText(ut,pe/2,je+.02*tt,tt*1.5),t.fillStyle=Gt,t.font="700 "+Math.max(9,tt*.15)+"px Arial,sans-serif",t.fillText(E.bottom,pe/2,je+tt*.22,tt*1.5)}if(p){let je=Ze.type==="dodge"?Y(ql(Ot,zt,Ze)):q;Rw(t,P,je,Ce,ne,se,s?.top||0,Ze,ct,We,Q,{...zt.f,scale:zt.scale}),ct.burst?.opacity>0&&Gv(t,pe/2+We*(Ot.x+zt.x)/2,Se/2-We*(Ot.y+zt.y)/2,We*ct.burst.width,ct.burst.opacity),At>=1&&(Xe(Ze),p=null)}t.restore()}}return{clear(){H(),i="",u=[],t.setTransform(1,0,0,1,0,0),t.clearRect(0,0,n.width,n.height)},showBinder:Ve,cardFoot:O=>xe.get(O),healthAnchor:O=>vt?.coversHealth(O)?null:we.get(O),plinthPosition(O,ve){let be=Ql(u.length),Q=Math.min(O/be.width,ve/be.height);return[O/2+1.45*Q,ve/2-(ia.y+.12)*Q]},showCarousel:Ue,selectCarousel:O=>Be.select(O),dragCarousel:O=>Be.drag(O),setTilt(O,ve){re=O,ye=ve},captureInspectionOrigin:St,showInspect:Mt,showPack:ht,packSeal:$e,showShop:at,revealPack:Et,showArena:X,attack:Ae,applySnapshot:Xe,showMatchup:ge,draw:Qe,turnSlot(O,ve){C[O]=ve?r-.31:r,Me.add(O),ue&&Be.select(O)},location(O){let ve=h[O];if(!ve)return null;let[be,Q,D,G,ee]=ve;return{x:be,y:Q,width:D,statAnchor:ee??{x:be,bottom:Q+G/2,width:D}}},revealFrame(O,ve){w[O]=ve?.sweep??1,ve?Te.set(O,ve):Te.delete(O)},setFoilSweep(O,ve){w[O]=ve},flip(){return c=Math.round(c/Math.PI)*Math.PI+Math.PI,Math.cos(c)<0},drag(O,ve){if(i==="pack"){J=kt(J+O*.0012+ve*7e-4,-.22,.22);return}c+=O*.014,l=kt(l+ve*.012,-1,1)},pick(O,ve){let be=Q=>Q&&Math.abs(O-Q[0])<Q[2]/2&&Math.abs(ve-Q[1])<Q[3]/2;if(i==="binder"){for(let Q=U.length-1;Q>=0;Q--){let{index:D}=U[Q];if(D===-2){if(!R)continue;let Ie=t.getTransform().a;t.save(),t.resetTransform();let Ke=t.isPointInPath(R,O*Ie,ve*Ie);if(t.restore(),Ke)return-2;continue}let G=h[D];if(!G)continue;let ee=G[5],le=O-G[0],pe=ve-G[1],Se=le*Math.cos(ee)+pe*Math.sin(ee),ze=pe*Math.cos(ee)-le*Math.sin(ee);if(Math.abs(Se)<=G[2]/2&&Math.abs(ze)<=G[3]/2)return D}return-1}if(i==="carousel"||i==="reveal"&&ue){for(let Q=U.length-1;Q>=0;Q--){let{index:D}=U[Q];if(be(h[D]))return D}return-1}return h.findIndex(be)},hover(O,ve){return S=this.pick(O,ve),S},dispose:H,resize(O,ve,be,Q,D=null){s=D,n.width=Math.max(1,(D?.width??O)*be),n.height=Math.max(1,(D?.height??ve)*be)}}}var Gi=(n,e,t)=>Math.max(0,Math.min(1,(n-e)/(t-e))),Gs=n=>n*n*(3-2*n),ro=-1.19;function Yv(n,e){let t=Gs(Gi(n,.02,.29)),i=Gi(n,.285,.54),s=e?Gi(n,.62,.815):0,r=Gs(Gi(n,.8,.95)),a=Gs(Gi(n,.285,.38))*(1-r),o=i*i*(2.35-1.35*i),l=Math.sin(s*Math.PI);return{charge:t,head:o,second:s,aftershock:l,release:r,strength:a,pilot:Gs(Gi(n,.22,.38)),tail:.96*r*r,spread:.57+.43*Gs(Gi(n,.32,.54))+.23*l,exposure:Gs(Gi(n,.035,.25))*(1-r),lift:-.065*t*(1-Gs(Gi(n,.285,.37)))+(.34*Gs(Gi(n,.3,.49))+.11*l)*(1-Gs(Gi(n,.69,.95)))}}var Lw=`varying vec2 inkUV;
void main(){inkUV=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,Dw=`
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
}`,Uw=`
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
}`,Fw=`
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
}`,kw=`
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
}`;function $v(n,e){let t=Object.fromEntries(["clock","charge","head","tail","pilot","second","exposure","strength","spread","release","overdrive"].map(h=>[h,{value:0}]));function i(h,f=Lw){return new Wt({vertexShader:f,fragmentShader:h,uniforms:t,transparent:!0,depthWrite:!1})}let s=n(new un(1,1),i(Fw)),r=n(new Fs(1,1,1,40,22,!0),i(Uw,Dw)),a=n(new un(1,1),i(kw));a.position.set(0,ro,.12);let o=Array.from({length:e?3:2},(h,f)=>{let u=n(new Jo(1,.024,6,72),new rn({color:f===1?16762880:16770967,transparent:!0,depthWrite:!1}));return u.rotation.x=1.32,u});function l(h,f,u,d){t.clock.value=h;for(let m of["charge","head","tail","pilot","second","exposure","strength","spread","release"])t[m].value=f[m];t.overdrive.value=f.aftershock;let p=(e?1.13:1)*(d?.85:1);r.position.set(0,ro,-.61),r.scale.set(p,u,.38),r.visible=f.head>.001&&f.strength>.001;let v=.68;s.position.set(0,ro+(u-v)/2,-.99),s.scale.set(p*(d?3.35:5.7),u+v,1),s.visible=f.exposure>.001;let g=p*(2.85*f.charge+.52*f.strength+.28*f.aftershock);a.scale.set(g,g*.235,1),o.forEach((m,S)=>{let M=[.285,.423,.62][S],y=Gi(h,M,M+(S===2?.2:.3));if(m.visible=y>0&&y<1,!m.visible)return;let E=p*(.46+.75*Math.sin(y*1.9));m.position.set(0,ro+u*y*y,-.45),m.scale.set(E,E*.73,E),m.material.opacity=Math.min(1,y*8,(1-y)*5)*.86})}function c(){for(let h of[s,r,a,...o])h.visible=!1}return{draw:l,hide:c}}var Kv=`varying vec2 vUv;
void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,Nw=`varying vec2 vUv;uniform sampler2D plate;uniform float opacity;
void main(){vec4 ink=texture2D(plate,vUv);
  float rim=step(.48,max(abs(vUv.x-.5),abs(vUv.y-.5)));
  float luma=dot(ink.rgb,vec3(.21,.72,.07));
  gl_FragColor=vec4(mix(vec3(.30,.16,.019),vec3(1.,.91,.59),max(luma,rim)),opacity*(.35+.65*max(ink.a,rim)));
}`,rc=n=>Math.min(1,Math.max(0,n)),Zv=[16730298,12827903,16767849,11497983,16514303],Bw=[Gt,16774607,16768666,16777202,12888063],ls=new An;function Jv(n,e,t){let i=new Jt,s=[];function r(m,S,M){let y=M?new Rr(m,S,M):new tn(m,S);return y.frustumCulled=!1,i.add(y),s.push(()=>{M&&y.dispose(),m.dispose(),S.dispose()}),y}let a=e==="foil",o=a?32:t?48:26,l=a?Zv:Bw,c=r(a?new $o(1):new Bo(1,2,3),new ni({metalness:a?.78:.24,roughness:.21,emissive:a?4469317:6837777,transparent:!0,depthWrite:!1}),o);for(let m=0;m<o;m++)c.setColorAt(m,new dt(l[m%l.length]).multiplyScalar(1.45));let h=r(new Ko(.955,1,a?44:4),new rn({color:a?16568575:16767570,transparent:!0,depthWrite:!1,side:Dn})),f,u,d;if(a){let m=new Pa([new B(-.5,-.46,0),new B(-.22,-.08,.14),new B(.24,.14,.03),new B(.59,.53,-.04)]);d=r(new jo(m,14,.014,3,!1),new rn({transparent:!0,depthWrite:!1}),6);for(let S=0;S<6;S++)d.setColorAt(S,new dt(Zv[S%5]).multiplyScalar(1.8))}else{f=$v(r,t);let m=n.userData.surface;u=r(new un(1.55,2.17),new Wt({vertexShader:Kv,fragmentShader:Nw,uniforms:{plate:m.face||m.subject,opacity:{value:0}},transparent:!0,depthWrite:!1}))}let p=t&&!a?r(new un(3.65,3.65),new Wt({vertexShader:Kv,uniforms:{burst:{value:0}},transparent:!0,depthWrite:!1,fragmentShader:`varying vec2 vUv;uniform float burst;
    void main(){
      vec2 p=vUv-.5;float a=atan(p.y,p.x),r=length(p);
      float outer=exp(-abs(r-.27-.20*burst)*35.)*pow(abs(cos(8.*a)),24.);
      float inner=exp(-abs(r-.20-.16*burst)*42.)*pow(abs(sin(6.*a)),24.);
      vec3 gold=mix(vec3(1.,.73,.14),vec3(1.,.97,.79),inner);
      gl_FragColor=vec4(mix(gold,vec3(.76,.64,1.),outer*.12)*1.45,
        (outer+inner)*sin(3.14159*burst));
    }`})):null;p&&(p.position.z=.25);function v(m,S,M,y){p&&(p.material.uniforms.burst.value=rc((m-.57)/.38));let E=rc(a?(m-.18)/.81:(m-.31)/.64);c.visible=E>0&&E<1,c.material.opacity=Math.min(1,E*12,(1-E)*5);for(let w=0;c.visible&&w<o;w++){let C=w*2.39996,_=w*37%101/101,x=w%2?1:-1;if(a)ls.position.set(Math.cos(C)*(.43+E*(.62+_))+.48*E,Math.sin(C)*(.64+E*(.45+_))+.61*E,.14+E*(.24+.64*_));else{let L=(_+E*(1.46+.57*_))%1,U=(y?.8:1)*(.74+.38*_+.13*L);ls.position.set(x*U+.045*Math.sin(C+E*10),ro+L*M*S.head,-.16+.2*Math.cos(C))}let R=.035+_*.054;ls.scale.set(R*(a?1:.52),R*(a?1.7:2.3+3.2*_),R*.58),ls.rotation.set(a?C+E*4:0,C+E*6,a?C+E*2:0),ls.updateMatrix(),c.setMatrixAt(w,ls.matrix)}c.instanceMatrix.needsUpdate=c.visible;let b=rc((m-(a?.54:.28))/(a?.34:.36));if(h.visible=b>0&&b<1,h.position.set(a?.53:0,a?.62:0,.19),h.scale.setScalar((a?.47:1.55)*Math.sqrt(b)+.04),h.material.opacity=(1-b)*.92,a){d.visible=c.visible,d.material.opacity=.82*Math.sin(E*Math.PI);for(let w=0;w<6;w++){let C=w*1.047;ls.position.set(Math.cos(C)*(.6+E*.56),Math.sin(C)*(.86+E*.63),.22),ls.rotation.set(0,C*.5,-.27+C*.16),ls.scale.setScalar(.18+.83*E),ls.updateMatrix(),d.setMatrixAt(w,ls.matrix)}d.instanceMatrix.needsUpdate=!0}else{f.draw(m,S,M,y);let w=rc((m-.04)/.15),C=rc((m-.19)/.13),_=w*(1-C*C);u.visible=_>.001,u.position.set(.69*_,.47*_,.19),u.rotation.z=-.14*_,u.material.uniforms.opacity.value=.8*_}}function g(m){h.visible=!1,u&&(u.visible=!1),f?.hide(),p&&(p.visible=!1),c.material.opacity=Math.min(c.material.opacity,m),d&&(d.material.opacity=Math.min(d.material.opacity,m))}return{root:i,draw:v,fade:g,dispose(){i.removeFromParent();for(let m of s)m();i.clear()}}}var mm=n=>Math.max(0,Math.min(1,n)),Du=(n,e,t)=>mm((n-e)/(t-e)),Ow=n=>n*n*(3-2*n),zw=1.5,Vw=1.2,jv=.3,ao=n=>!!(n.didLimitBreak&&(n.drawnIsFoil||n.didFoilUpgrade)),Fu=n=>n.isNew??n.gain==="new";function Hw(n){let e=[];return Fu(n)&&e.push(["new",.82]),ao(n)?[...e,["foil",1.65]]:(n.didLimitBreak?e.push(["ascend",.95]):n.overflowDust>0&&e.push(["dust",.67]),(n.drawnIsFoil||n.didFoilUpgrade)&&(n.overflowDust>0&&e.push(["pause",.22]),e.push(["foil",1.65])),e)}function gm(n,e){let t=n.statStages,i=e==="foil",s=i&&!n.didLimitBreak;return{fromAtk:s?t.afterBreakAtk:t.beforeAtk,fromHp:s?t.afterBreakHp:t.beforeHp,toAtk:i?t.finalAtk:t.afterBreakAtk,toHp:i?t.finalHp:t.afterBreakHp}}function Qv(n,e,t){let i=n.card,s=i.isFoil&&!i.didFoilUpgrade&&!i.isNew,r=e==="foil",a=e==="ascend",o=r?Du(t,.18,.72)**1.75:Number(s&&!n.hasFoil),l=Ow(r?Du(t,.54,1.2):a?Du(t,.3,.74):1),{fromAtk:c,fromHp:h,toAtk:f,toHp:u}=gm(i,e),d=c+(f-c)*l,p=h+(u-h)*l,v=a&&t<.5||r&&t<.57?i.prevBreakLevel:i.newBreakLevel;return{phase:e,t,sweep:o,level:v,pillar:a?Yv(t,i.isMaxBreakNow):null,showFoil:r?t>=.57:!!o,atk:Math.round(d),hp:Math.round(p),statRoll:(r||a)&&(f>c||u>h)?{atk:d,hp:p,progress:l}:null,ascend:a?Du(t,.3,.94):0,compact:n.compact}}var Uu=class{constructor({flip:e,frame:t,phase:i,settle:s,done:r}){Object.assign(this,{flip:e,frame:t,phase:i,settle:s,done:r}),this.tracks=[]}get active(){return this.tracks.length>0}play(e,{compact:t=!1,manual:i=!1,reduced:s=!1,append:r=!1}={}){r||this.finish();let a=this.active,o=performance.now(),l=0,c=e.map(({card:u,index:d})=>{let p=Hw(u),v=p.every(([g])=>g==="new");return{card:u,index:d,origin:o,sequence:p,compact:t,manual:i,ordinaryFlip:v,hasFoil:p.some(([g])=>g==="foil"),flipAt:t&&v?l++*.055:0,flipped:!1,current:null}}),h=0;for(let u of c)t&&!u.ordinaryFlip&&(u.flipAt=(l?(l-1)*.055+.3:0)+h++*.115),u.rate=t?.6:1,u.start=u.flipAt+(i||Fu(u.card)||ao(u.card)?0:u.card.foilRevealMode==="reversal"&&!u.card.didLimitBreak?.32:.14)*u.rate;if(this.tracks.push(...c),s){this.finish();return}if(a){for(let u of c)this.advance(u,0);return}let f=u=>{for(let d of this.tracks)this.advance(d,(u-d.origin)/1e3);this.tracks.every(d=>d.finished)?this.finish(!1):this.raf=requestAnimationFrame(f)};f(o)}advance(e,t){if(e.finished||t<e.flipAt)return;if(e.flipped||(e.flipped=!0,this.flip(e)),!e.sequence.length){this.settle(e),e.finished=!0;return}let i=t-e.start;if(i<0){this.frame(e,{...Qv(e,"waiting",0),atk:e.card.statStages.beforeAtk,hp:e.card.statStages.beforeHp,level:e.card.prevBreakLevel});return}for(let[s,r]of e.sequence){let a=s==="ascend"||s==="foil",o=e.rate*(a?zw:1),l=s==="pause"?r:r*o,c=l+(a?Vw+jv:0);if(i<c){let h=r*mm(i/l);e.current!==s&&(e.current=s,this.phase(e,s,l/r));let f=Qv(e,s,h);a&&(f.statOpacity=mm((c-i)/jv)),this.frame(e,f);return}i-=c}this.settle(e),e.finished=!0}finish(e=!0){if(!this.active)return!1;cancelAnimationFrame(this.raf);for(let t of this.tracks)e&&this.flip(t,!0),t.finished||this.settle(t,e);return this.tracks=[],this.done(),!0}};var ex=n=>Math.min(1,Math.max(0,n)),Gw=n=>1-(1-ex(n))**3,tx=["#fff6ab","#ffcd43","#b56d17","#fffbea"],nx=["#fff1ff","#c3bcff","#9957ec","#ff83cc"];function gr(n,e,t){n.beginPath(),n.moveTo(t[0],t[1]);for(let i=2;i<t.length;i+=2)n.lineTo(t[i],t[i+1]);n.closePath(),n.fillStyle=e,n.fill()}function Ww(n,e){let t=n.createLinearGradient(0,-.72,.56,.69);t.addColorStop(0,e[3]),t.addColorStop(.26,e[1]),t.addColorStop(.5,e[2]),t.addColorStop(.83,e[0]),t.addColorStop(1,e[2]),gr(n,t,[0,-1,.83,-.12,0,1]);let i=n.createLinearGradient(0,-1,.83,-.12);i.addColorStop(0,e[2]),i.addColorStop(.54,e[0]),i.addColorStop(1,e[1]),gr(n,i,[0,-1,.83,-.12,.24,.05]),gr(n,e[3],[0,-1,.24,.05,0,-.12]),gr(n,e[0],[0,-.12,.24,.05,0,1]),gr(n,e[1],[.24,.05,.83,-.12,.44,.23]),gr(n,e[3],[.24,.05,.83,-.12,.31,.065]),gr(n,e[2],[0,1,.24,.05,.13,.53])}function Xw(n,e,t,i,s){n.save(),n.globalAlpha=i;for(let r=0;r<s;r++){n.save(),n.rotate(r*2.39996);let a=e*(.32+t*(.78+r%5*.14)),o=e*(.12+r%4*.1),l=e*(r%3===0?.024:.008);gr(n,(r%2?tx:nx)[r%4],[a,0,a+o,-l,a+o*1.24,0]),n.restore()}n.restore()}function ix(n,e){let t=e.compact,i=document.createElement("div");i.className="double-reveal"+(t?" batch":""),i.setAttribute("aria-hidden","true");let s=document.createElement("canvas");i.append(s),n.append(i);let r=n.getBoundingClientRect(),a=s.width=t?320:720,o=s.height=t?448:a,l=s.getContext("2d");function c(h,f){let u=ex((h-.42)/.85);if(i.hidden=!f||u===0||u===1,i.hidden)return;i.style.left=f.x+"px",i.style.top=f.y+"px",i.style.width=(t?f.width:Math.min(f.width*2.25,r.width*1.2))+"px",i.style.opacity=String(Math.sin(u*Math.PI)),l.clearRect(0,0,a,o),l.save(),l.translate(a*.5,o*.5);let d=Math.min(a,o)*.41,p=Gw(u);Xw(l,d,p,1-u,t?12:28);for(let v of[-1,1]){l.save(),l.scale(v,1),l.translate(d*(.32+.38*p),d*.05);for(let g=0;g<3;g++)l.save(),l.rotate(.34+p*.44+g*.26),l.translate(d*(.08+g*.085)*p,-d*(.04+g*.085)*p),l.scale(d*(.29-g*.049),d*(.87-g*.16)),Ww(l,v<0?tx:nx),l.restore();l.restore()}l.restore()}return{paint:c,remove:()=>i.remove()}}var vi=n=>Math.min(1,Math.max(0,n)),on=(n,e)=>{let t=document.createElement("div");return t.className=n,e&&(t.textContent=e),t};function sx(n,e,t,i){let s=on("stat-counter"),r=on("stat-caption",e);i>t&&r.append(on("stat-gain","+"+(i-t)));let a=on("stat-wheels"),o=String(i).length,l=Array.from({length:o},(c,h)=>{let f=on("stat-digit"),u=on("stat-strip");return f.append(u),a.append(f),{place:10**(o-1-h),strip:u,current:null}});return s.append(r,a),n.append(s),c=>{for(let h of l){let{current:f,next:u,offset:d}=qf(c,h.place);h.current!==f&&(h.strip.textContent=(f||"\xA0")+`
`+u,h.current=f),h.strip.style.transform="translateY("+-d+"em)"}}}function rx(n){let e=new Map;function t(r){let a=e.get(r);a?.root?.remove(),a?.statAnchor?.remove(),a?.doubleEffect?.remove(),e.delete(r),e.size||n.classList.remove("is-lit")}function i(r,a){if(t(r.index),a==="pause")return;if(a==="new"){let R=on("new-reveal"+(r.compact?" batch":""));R.dataset.slot=r.index,R.setAttribute("aria-hidden","true");let L=on("new-seal"),U=on("new-impact");for(let N=0;N<10;N++){let V=on("new-ray");V.style.setProperty("--angle",N*36+9+"deg"),U.append(V)}L.append(on("new-word","NEW"),on("new-caption","\u9996\u6B21\u6536\u5F55")),R.append(U,L),n.append(R),e.set(r.index,{root:R,seal:L,rays:U});return}let o=r.card,l=a==="foil",c=a==="dust",h=l&&ao(o),f=h?ix(n,r):null,u=on("reveal-card-fx "+a+(r.compact?" batch":""));u.dataset.slot=r.index;let d=c?null:on("reveal-stat-anchor "+a+(r.compact?" batch":"")),p=on("reveal-slug"),v=on("reveal-title",l?o.didFoilUpgrade?"\u2726 FOIL UPGRADE":"\u2726 KIRA FOIL":c?"\u6EE1\u7834\u8F6C\u5316":"LIMIT BREAK"),g=on("reveal-subtitle",h?o.isMaxBreakNow?"\u95EA\u5361 \xD7 \u6EE1\u7834":"\u95EA\u5361 \xD7 \u7A81\u7834":l?o.didFoilUpgrade?"\u95EA\u5361\u5347\u683C":"\u9540\u5F69\u95EA\u5361":c?"+"+o.overflowDust+" \u8679\u5F69\u95EA\u7C89":"\u754C\u9650\u7A81\u7834");p.append(v,g);let m=on("kira-die","\u2726 \u95EA / KIRA"),S=on("reveal-stat-jump"),M=on("reveal-register"),y=[],E=on("max-break-seal","\u2605 MAX LIMIT BREAK // \u6EE1\u7834\u8FBE\u6210 \xD71.25 \u2605"),b,w;if(c)o.dustMultiplier>1&&p.append(on("dust-mult","\xD7"+o.dustMultiplier));else{S.append(on("jump-mult",h?"\u7A81\u7834 "+o.prevBreakLevel+" \u2192 "+o.newBreakLevel:l?"\xD71.1":"\u5F53\u524D\u500D\u7387 \xD7"+(1+.05*o.newBreakLevel).toFixed(2)));let{fromAtk:R,fromHp:L,toAtk:U,toHp:N}=gm(o,a);if(U>R||N>L){S.classList.add("has-gains");let V=on("stat-pair");b=sx(V,"ATK",R,U),w=sx(V,"HP",L,N),S.append(V)}}if(a==="ascend"){M.append(on("break-counter",o.prevBreakLevel+" \u2192 "+o.newBreakLevel));for(let R=1;R<=5;R++){let L=on("break-gem");M.append(L),y.push(L)}p.append(M),u.append(E,on("ascend-trails"))}let C=[];if(c)for(let R=0;R<8;R++){let L=on("dust-mote");u.append(L),C.push(L)}u.append(p),l&&u.append(m),n.append(u),d&&(d.dataset.slot=r.index,d.append(S),n.append(d));let _=n.getBoundingClientRect(),x=document.querySelector('.wallet [title="\u8679\u5F69\u95EA\u7C89"]')?.getBoundingClientRect();e.set(r.index,{layerWidth:_.width,root:u,heading:p,stamp:m,stats:S,statAnchor:d,crown:E,chain:y,dustMotes:C,atkCounter:b,hpCounter:w,doubleEffect:f,dustX:x?x.x+x.width/2-_.x:_.width,dustY:x?x.y+x.height/2-_.y:0})}function s(r,a,o){let l=e.get(r.index);if(l?.doubleEffect?.paint(a.t,o),l?.seal){let{root:x,seal:R,rays:L}=l,U=o?.statAnchor;x.hidden=!U&&r.compact,U&&(x.style.left=U.x+"px",x.style.top=U.bottom-U.width*.64+"px",x.style.width=U.width+"px");let N=vi(a.t/.16),V=vi((a.t-.54)/.28),J=1+.24*(1-N)**2-.07*Math.sin(Math.PI*N)-.34*V*V;R.style.transform="translate(-50%,-50%) translateY("+-63*V+"%) rotate("+(-9+3*N)+"deg) scale("+J+")",x.style.opacity=String(1-V**3);let ce=vi((a.t-.06)/.38);L.style.transform="scale("+(.6+.63*(1-(1-ce)**3))+")",L.style.opacity=String(1-ce*ce);return}if(!l?.root||!o)return;let{root:c,heading:h,stamp:f,stats:u,crown:d,chain:p,dustMotes:v}=l,{phase:g,t:m}=a,S=g==="foil",M=g==="dust",y=o.width,E=y*1.4;c.style.left=o.x+"px",c.style.top=o.y+"px",c.style.width=y+"px",c.style.setProperty("--head-inset",Math.max(10,115+E/2-o.y)+"px");let b=vi(((S?1.65:M?.67:.95)-m)/(S?.18:.09));c.style.opacity=String(b);let w=vi((m-(S?.49:M?0:.2))/.105);if(h.style.opacity=String(w),h.style.transform="translateX(-50%) skewX(-10deg) rotate(-3deg) translateX("+(1-w)*-22+"px)",S){r.compact||(n.classList.add("is-lit"),n.style.setProperty("--spot-x",o.x+"px"),n.style.setProperty("--spot-y",o.y+"px"),n.style.setProperty("--spot-size",y*.92+"px"),n.style.setProperty("--spot-opacity",String(vi(m/.08)*vi((1.65-m)/.25))));let x=vi((m-.55)/.22);f.style.opacity=String(vi(x*5)*vi((.89-m)/.11)),f.style.transform="rotate(8deg) scale("+(1+1.2*(1-x)**3-.13*Math.sin(x*Math.PI*2))+")"}else if(M)v.forEach((x,R)=>{let L=vi((m-R*.017)/.49),U=(1-L)*Math.cos(R*2.4)*y*.51+(l.dustX-o.x)*L*L,N=(1-L)*Math.sin(R*2.4)*E*.46+(l.dustY-o.y)*L*L-E*.4*Math.sin(L*Math.PI);x.style.transform="translate("+U+"px,"+N+"px) rotate(45deg) scale("+(1-L)+")",x.style.opacity=String(Math.sin(Math.PI*L))});else{if(!r.compact){let R=o.x+y*.72+100<l.layerWidth?1:-1,L=Math.min(110,l.layerWidth/2),U=Math.max(L,Math.min(l.layerWidth-L,o.x+R*y*.67));h.style.left=y/2+U-o.x+"px"}c.style.setProperty("--rise",-E*.48*a.pillar.head+"px"),c.style.setProperty("--rise-alpha",String(Math.sin(Math.PI*vi((m-.3)/.65)))),p.forEach((R,L)=>{R.classList.toggle("lit",L<a.level);let U=vi((m-(r.card.isMaxBreakNow?.52+L*.064:.49))/.2),N=r.card.isMaxBreakNow||L===a.level-1?Math.sin(U*Math.PI):0;R.style.setProperty("--burst",String(N))});let x=r.card.isMaxBreakNow&&m>=.7;d.hidden=!x,c.classList.toggle("maxed",x)}if(M)return;let C=o.statAnchor;l.statAnchor.style.left=C.x+"px",l.statAnchor.style.width=C.width+"px",l.statAnchor.style.setProperty("--slot-bottom",C.bottom+"px"),a.statRoll&&l.atkCounter&&(l.atkCounter(a.statRoll.atk),l.hpCounter(a.statRoll.hp),u.classList.toggle("landed",a.statRoll.progress===1));let _=vi((m-(S?.37:.13))/.13);l.statAnchor.style.opacity=String(_*a.statOpacity)}return{mount:i,paint:s,clear:t}}var qw=.24,Yw=.56;function $w(n,e,t,i){let s=new uf({canvas:n,context:t,alpha:!0,antialias:!0,powerPreference:"high-performance"});s.setClearColor(0,0),s.toneMapping=Ji;let r=s.capabilities.getMaxAnisotropy();e.anisotropy=Math.min(16,r);let a=yv(e,r);e.cardBacks=a,s.shadowMap.enabled=!i,s.shadowMap.type=ch;let o=new Cr,l=new Kn(26,1,.1,60);l.position.set(0,0,14),l.lookAt(0,0,0);let c=nv(s);o.environment=c.texture,o.environmentIntensity=1.05;let h=new Dr(16054527,2.12);h.position.set(-3.8,5,7),h.castShadow=!i,h.shadow.mapSize.set(2048,2048),Object.assign(h.shadow.camera,{left:-6,right:6,top:5,bottom:-5}),h.shadow.bias=-7e-4,h.shadow.normalBias=.008,o.add(h);let f=new Dr(14478591,1);f.position.set(4,-1,4),o.add(f);let u=new Dr(16777215,1.4);u.position.set(2.5,4,-3),o.add(u),o.add(new nl(15528954,5069156,.77));let d=new Jt,p=new Jt,v=new Jt;o.add(d),d.add(p,v);let g=Ov(v),m,S,M,y,b=!i&&s.extensions.has("EXT_color_buffer_float")?[...t.getInternalformatParameter(t.RENDERBUFFER,t.RGBA16F,t.SAMPLES)].filter($=>$>=2&&$<=8):[];if(b.length){let $=new Hn(1,1,{type:fi});m=new gf(s,$),y=new vf(o,l),m.addPass(y),S=new Ga(new Pe(1,1),.21,.2,1.03),Object.assign(S.blendMaterial,{blending:hh,blendSrc:La,blendDst:La,blendEquation:$i,blendSrcAlpha:fh,blendDstAlpha:La,blendEquationAlpha:$i}),m.addPass(S),M=new xf,M.needsSwap=!1,m.addPass(M)}let w=1,C=1,_=1,x=null,R=1,L="",U=0,N=0,V=5,J=4,ce=0,Z=0,oe=0,xe=0,we=0,Be=0,Re=null,j=null,k=null,re=null,ye=[],ue=null,Fe=null,nt=0,vt=0,Me=-1,Te=9,A=null,H=null,te=null,ae=null,ie=null,He=null,_e=0,I=[],T=null,K=null,he=0,me=0,fe=!1,Ve=[],Ue=0,ht=new Pe,ot=new sl,Ee=new Pe,Oe=yn(),$e=yn(),at=Lu(),st=yn(),St=yn(),Mt=!1,Et=null,X=0,Xe=0,ge=0,Ae=0;function Ge($){$&&($.removeFromParent(),ja($))}function Qe(){O(),A&&Ge(A.outgoing);let $=new Jt;$.add(...p.children),ie={mode:L,root:$,book:Re,picks:Ve,key:ae}}function O(){Ge(ie?.root),ie=null}function ve($,z){if(ie?.mode!==$||$==="carousel"&&ie.key!==z)return null;let de=ie;return ie=null,ee($),p.add(...de.root.children),Re=de.book,Ve=de.picks,de}let be=new Map,Q=new Set,D=new Map;function G(){for(let $ of D.keys())$.dispose();D.clear();for(let $ of be.values())$.dispose();be.clear()}function ee($){(L==="binder"&&$!=="binder"&&$!=="carousel"||L==="carousel"&&$==="inspect")&&Qe(),($==="binder"||$==="carousel"||$!=="inspect"&&ie?.mode==="carousel")&&O(),k?.root.removeFromParent(),G(),Q.clear(),ja(p),g.reset(),n.style.cursor="";let F=$==="pack"||$==="shop";h.intensity=F?1.26:2.12,o.environmentIntensity=F?.82:1.05,l.position.set(0,0,14),l.zoom=1,l.lookAt(0,0,0),L=$,N=0,Ue=0,Re=j=k=re=ue=Fe=A=H=null,ye=[],Ve=[],St.set(0,0,0),he=me=0,Me=-1,nt=vt=oe=xe=0,$!=="inspect"&&(T=null)}function le($,z){V=$,J=z,pe()}function pe(){l.aspect=w/C;let $=Se()*(C/_);if(l.fov=2*Math.atan($/28)*180/Math.PI,x){let{left:z,top:de,width:W,height:F}=x;l.setViewOffset(w,_,-z,-de,W,F)}else l.clearViewOffset()}function Se(){return Math.max(J,V*_/w)}function ze($,z,de,W=0,F=null){if(w=$,_=z,C=z+2*W,x=F,R=de,s.setDrawingBufferSize(F?.width??w,F?.height??C,R),m){s.getDrawingBufferSize(Ee);let{x:De,y:ke}=Ee,qe=De*ke<=175e4?8:4,mt=Math.max(Math.min(...b),...b.filter(Pt=>Pt<=qe)),et=m.readBuffer;et.samples!==mt&&(et.dispose(),et.samples=mt),m.setSize(De,ke)}L==="reveal"?Ot():L==="arena"&&Et&&Et.portrait!==Ce()?Ne():pe()}function Ie($,z,de){let W=$.children.map(ke=>ke.userData.card),F=so(W,de?0:Math.floor(W.length/2)),De=$.children.map((ke,qe)=>({model:ke,position:ke.position.clone(),roll:ke.rotation.z,track:F[qe]}));return{outgoing:$,departing:De,elapsed:0,tracks:so(z,de?0:Math.floor(z.length/2))}}function Ke($,z=0,de){let W=L==="binder",F=W?Math.sign(z-_e):0,De=W?ae:ve("binder",de)?.key;if(!Re)ee("binder"),Re=Nv(e,$.slice(0,5),l.position.z),p.add(Re.root);else if(F||De!==de){A&&Ge(A.outgoing);let qe=!F&&De?.width===de.width?de.slots.map(et=>De.slots.indexOf(et)):[],mt=Re.refill($.slice(0,5),qe);F?A=Ie(mt,$,!1):(Ge(mt),A=null)}ae=de,_e=z,Me=-1,Re.cassette.userData.index=-2,Ve=[...Re.cards,...Re.cassette.children.filter(qe=>!qe.userData.slot)];let ke=Ql(Re.cards.length);le(ke.width,ke.height)}function Le($,z,de=0,W){if(!ve("carousel",W)){if(de&&L==="carousel"){A&&Ge(A.outgoing);let F=new Jt;p.add(F),F.add(...Ve),A=Ie(F,$,!0)}else ee("carousel");Ve=$.map((F,De)=>{let ke=Qr(e,F,{printWidth:e.tableWidth,fullBack:!1});return ke.userData.index=De,Ru(ke),p.add(ke),ke})}ae=W,at.open(z,0),le(gi.width,gi.height)}function pt($=1,z=[]){ee("pack"),ce=Z=0;let de=new Jt,W=new Jt,F=iu(e,$);for(let[De,ke]of z.entries()){let qe=iu(e,ke);qe.pack.rotation.set(-.1,De?-.26:.2,De?-.23:.23),qe.pack.position.set(De?.7:-.73,De?.08:.02,-.35-De*.055),W.add(qe.pack)}F.pack.rotation.set(-.02,-.09,-.065),F.pack.position.z=.24,de.add(W,F.pack),j={group:de,background:W,...F,deformSeal:bv(F.strip)},p.add(de),le(z.length?4.42:3.96,4.22)}function We($,z){let de=JSON.stringify(z.map(({id:F,price:De})=>[F,De]));if(k?.key!==de){if(ee("shop"),He?.key!==de){Ge(He?.root);let F=new Jt,De=kv(F,z,$),ke=z.map(({id:qe},mt)=>{let{pack:et}=iu(e,qe);return et.rotation.set(-.03,-.22,-.09),et.userData.index=mt,F.add(et),et});He={key:de,root:F,items:ke,...De}}k=He,Ve=k.items,p.add(k.root),le(9.26,4.7)}k.select($);let W=z.findIndex(F=>F.id===$);for(let[F,De]of z.entries()){let ke=Ve[F],qe=nc(F,W);ke.position.set(qe.x,qe.y,qe.z),ke.scale.setScalar(De.id===$?.92:.81)}}function ct(){return L!=="pack"||!j?null:Yf(...Mv.map($=>{let z=j.pack.localToWorld(Oe.fromArray($)).project(l);return[(1+z.x)*w/2,(1-z.y)*C/2]}))}function Ze($){let z=Math.max(0,...$.map(an)),de=Ll[z],W=p.worldToLocal(j.pack.localToWorld(yn(0,1.34,.22)));g.beam(W,yn(W.x+.47,W.y+3.4,W.z-.25),z>=2?de:qt,1.39,.6),g.shock(W,de,2.24),g.burst(W,de,82,1.17,1.38)}function At($,z){let de=z===void 0?Ve.find(ke=>ke.userData.card?.id===$):ye[z];if(te=null,!de||!["binder","carousel","reveal"].includes(L))return;let W=n.getBoundingClientRect(),F=de.getWorldPosition(yn()).project(l),De=de.localToWorld(yn(.775,0,0)).project(l);te={x:W.left+(F.x+1)*W.width/2,y:W.top+(1-F.y)*W.height/2,width:Math.abs(De.x-F.x)*W.width}}function Nt($,z=1,de=!1,W=!1,F){let De=L==="inspect"&&$.id===T,ke=De&&K==="pending",qe=De&&$.isFoil&&!I[0]?.isFoil&&z===0,mt=te;if(te=null,ee("inspect"),!De||W){xe=oe=0;let et=$.mystery||an($)===2;ce=et?-.12:0,Z=et?-.06:0,Be=W?ce:-.39,we=W?Z:-.12}if(qe&&(ce=Be=Math.round(Be/pi)*pi,Z=we=0),T=$.id,K=$.artStatus,I=[$],re=Qr(e,$,{sweep:z,frontSheet:F}),Ru(re),p.add(re),Ve=[re],de?le(gi.width,gi.height):le(2.12,2.79),mt){let et=n.getBoundingClientRect(),Pt=Se()/_;H={source:yn((mt.x-et.left-et.width/2)*Pt,(et.top+et.height/2-mt.y)*Pt,0),scale:mt.width*Pt/1.55}}if(ke&&$.artStatus==="ready"){let et=yn(0,.08,.25),Pt=Ll[an($)];g.shock(et,Pt,2.8),g.burst(et,Pt,88,1.35)}}function Ot(){Mt?le(gi.width,gi.height):w/_<1.12?le(5.85,5.47):le(9.15,3.58)}function zt($){let z=w/_<1.12,de=z?3:5,W=Math.floor($/de),F=Math.min(de,ye.length-W*de),De=$%de-(F-1)/2;return{x:De*(z?1.63:1.64),y:z?(.5-W)*2.38:Math.cos(De*.68)*.21,z:.06+$*.014,roll:De*-.052}}function vn($,z,de=[],W=!1){let F=L==="reveal"&&$.length===I.length&&$.every((ke,qe)=>ke.id===I[qe]?.id),De=F?ye.map(ke=>ke.rotation.y):null;ee("reveal"),I=$;for(let ke of z)Q.add(ke);Mt=W,W&&at.open(z.at(-1)??0,0),F&&(N=1.1),ye=$.map((ke,qe)=>{let mt=Qr(e,ke.didLimitBreak?{...ke,revealInk:!0}:ke,{printWidth:e.tableWidth,backFacing:!0,sweep:de[qe]??1,foilCue:ke.foilRevealMode==="direct"});return mt.userData.index=qe,mt.rotation.y=De?.[qe]??(Q.has(qe)?0:Math.PI),mt.userData.flipAngle=mt.rotation.y,p.add(mt),mt}),Ve=ye,Ot()}function P($,z,de){if(!z&&de&&!fe&&!Q.has($)){let W=an(I[$]),F=ye[$].position;W>1&&g.shock(F,Ll[W],2.29),g.burst(F,Ll[W],W>1?47:18,W>1?.8:.56)}Q.add($),z&&ye[$]&&(ye[$].userData.flipAngle=0),Mt&&at.select($)}function q($,z,de){let W=L==="inspect"?re:ye[$];if(!W)return;let F=W.userData,De=F.surface,ke=["ascend","foil"].includes(z?.phase)?z.phase:null;if(F.reveal?.phase!==z?.phase||!z){let et=be.get($);if(de&&et?(et.fade(1),D.set(et,.1)):et?.dispose(),be.delete($),ke){let Pt=Jv(W,ke,F.card.isMaxBreakNow);v.add(Pt.root),be.set($,Pt)}}F.reveal=z,(!z||z.phase!=="ascend")&&(De.flash.value=0),De.uFusionFlash.value=z?.phase==="ascend"?Math.max(0,1-Math.abs(z.t-.32)/.035):0;let qe=z?.phase==="foil",mt=z&&(qe||z.phase==="ascend")?kt((z.t-(qe?.65:.43))/.4,0,1):0;De.uStatPulse.value=Math.sin(Math.PI*mt)*(qe?-1:1),De.uAscendProgress.value=z?.ascend??0,De.uFoilSweep.value=z?.sweep??1,F.paintFoil?.(De.uFoilSweep.value,z)}function ne($){let z=L==="inspect"?re:ye[$];if(!z)return null;let de=z.getWorldPosition(Oe).project(l),W=z.localToWorld($e.set(.775,0,0)).project(l),F=L==="reveal"&&!Mt?zt($):{x:0,y:0,z:0},De=_/Se()*l.position.z/(l.position.z-F.z);return{x:(1+de.x)*w/2,y:(1-de.y)*C/2-(C-_)/2,width:Math.max(1.1*_/Se(),Math.abs(W.x-de.x)*w),statAnchor:{x:w/2+F.x*De,bottom:_/2+(1.085-F.y)*De,width:1.55*De}}}function se($,z){let de=L==="inspect"?re:ye[$],W=de?.userData.surface;W?.uIsFoil.value&&(!fe&&W.uFoilSweep.value===0&&z>0&&z<1&&(L==="inspect"&&(me=Math.max(me,.022)),g.burst(de.position,Xt,19,.62,.46)),tm(de,z))}function Y($,z={}){if(ee("arena"),ue=Bv(e,$,z),ue.relay=z.relayFormation,ue.seats=ue.slots,p.add(ue.root),Et=z.compact?{battle:!z.preview,pair:["player","enemy"].map(de=>$.find(W=>W.side===de)?.key),portrait:null}:null,Et?Ne():(le(9.3,5.32),ue.relay&&Je()),Ve=[...ue.entries.values()].map(de=>de.card),!z.preview)for(let de of wu($,z.mode))it(ue.entries.get(de.key))}function Ce(){return Et.battle?matchMedia("(orientation: portrait)").matches:w/_<.86}function Ne(){Et.portrait=Ce();let $=Tu(ue.slots.length,Et.portrait,Et.battle);le($.width,$.height),ue.seats=Cu(ue.slots,Et.pair,Et.portrait,Et.battle);let z=ue.seats[0]?.grounded;z&&(ue.floor.scale.x=z.widthScale,ue.floor.rotation.x=z.pitch,ue.floor.position.y=z.y),Je()}function Je(){let $=ue.relay?.seats(ue.seats)??ue.seats;ue.relayProgress=ue.relay?.progress;for(let{f:z,x:de,y:W,z:F,roll:De,scale:ke,yaw:qe,grounded:mt}of $){let et=ue.entries.get(z.key);et.grounded=mt,et.home.set(de,W,F),et.scale=ke,et.angle=De,et.yaw=qe,et.card.position.copy(et.home),et.card.scale.setScalar(ke),et.card.rotation.set(-.018,qe+(z.mystery?Math.PI:0),De),ue.relay&&et.shadow&&(et.shadow.position.set(de,-1.73+F*.11,F),et.shadow.scale.setScalar(ke/et.slot.scale))}}function it({card:$,slot:z}){z.f.mystery||!z.f.isFoil||$.userData.foilEntered||($.userData.foilArrival=N,$.userData.foilEntered=!0)}function yt($){for(let[z,de,W]of[[$.actor,$.actorHp,$.actorShield],[$.target,$.hp,$.shield]]){let F=ue.entries.get(z);F&&(F.hp=de??F.hp,F.ward.visible=W>0,F.cracks.visible=F.hp>0&&F.hp/F.totalHp<.32)}if($.ko){let z=ue.entries.get($.target);z.card.visible=!1,z.shadow&&(z.shadow.visible=!1)}}function wt($){Et&&!ue.relay&&$.some(z=>!Et.pair.includes(z))&&(Et.pair=$,Ne()),ue.matchup?.(...$.map(z=>ue.entries.get(z).slot))}function ft($,z){let de=ue.entries.get($.actor),W=ue.entries.get($.target);wt($.matchupPair),$.shieldBefore!==void 0&&(W.ward.visible=$.shieldBefore>0),it(de),it(W);let F=($.type==="burst"?$.members||[]:[]).map(qe=>ue.entries.get(qe)).filter(Boolean).map(qe=>({entry:qe,visible:qe.card.visible})),De=new Map;for(let qe of $.casts||[]){let mt=ue.entries.get(qe.actor);mt&&!De.has(mt)&&De.set(mt,qe)}let ke=new Set([de,W,...De.keys()]);for(let qe of $.statusEffects||[]){let mt=ue.entries.get(qe.target);mt&&ke.add(mt)}Fe={a:de,b:W,e:$,clock:z,burstMembers:F,casters:De,afflicted:ke,moving:new Set([de,W,...De.keys()])}}function je($,z){if(!Fe)return;let{a:de,b:W,e:F,clock:De,burstMembers:ke,casters:qe,afflicted:mt,moving:et}=Fe,Pt=De.frame,{t:En,after:ln,recoil:Rt,recovery:It,flight:Lt}=Pt,Ht=bt=>({...bt.home,f:bt.slot.f,roll:bt.angle,scale:bt.scale,grounded:bt.grounded??bt.slot.grounded}),xt=Ht(de),Zt=Ht(W),Tn=mu(w,_,_/Se(),x);for(let bt of et){let cn=qe.get(bt),fn=xu(bt===de?xt:bt===W?Zt:Ht(bt),xt,Zt,F,Pt,z,Tn,cn);if(cn){let pn=ta(Pt,cn);bt.card.userData.surface.uSkillSweep.value=z?0:pn.sweep,bt.card.userData.surface.uSkillWeight.value=pn.weight}bt.card.position.set(fn.x,fn.y,fn.z),bt.card.rotation.z=fn.roll,bt.card.rotation.y=bt.yaw+fn.yaw,bt.card.rotation.x=-.018+fn.pitch,bt===W&&F.ko&&bt.shadow&&It>0&&!z&&(bt.shadow.visible=!1),bt.card.scale.set(fn.scale*fn.width,fn.scale,fn.scale)}if(ke.length&&De.elapsed>=0){let bt=z?0:Math.sin(Math.PI*Pt.motionTime);ke.forEach(({entry:cn,visible:fn},pn)=>{let Xn=cn.card;Xn.visible=!z&&En<1||fn;let fo=Et?.portrait?.83:1.55,ox=(pn-1)*fo;et.has(cn)||(Xn.position.copy(cn.home),Xn.scale.setScalar(cn.scale),Xn.rotation.z=cn.angle),Xn.position.set(Bn(Xn.position.x,ox,bt),Bn(Xn.position.y,.4,bt),Xn.position.z+bt*1.1),Xn.scale.setScalar(Bn(Xn.scale.y,Et?.portrait?.52:.85,bt)),Xn.rotation.z*=1-bt,tm(Xn,z?1:En)})}ue.board.updateWorldMatrix(!0,!0),v.worldToLocal(de.card.getWorldPosition(Oe)),v.worldToLocal(W.card.getWorldPosition($e));let jn=yn(Zt.x-xt.x,Zt.y-xt.y,0).normalize(),oo=F.type==="dodge",xi=F.cue==="melee"&&F.actorClass==="shielder",lo=bt=>v.worldToLocal(ue.board.localToWorld(yn(bt.x,bt.y,bt.z))),vr=oo&&lo(ql(xt,Zt,F)),ra=vr||$e,ku=lo(Zt);ku.scale=W.scale;let vm=Tn.top*(l.position.z-ku.z-.4)/l.position.z-.06,xr=du(Oe,ra,de.scale,F.cue,ku,vm),xm=Math.atan2(ra.y-xr.y,ra.x-xr.x),co=Oe;if(!z){for(let[cn,fn]of qe){let pn=ta(Pt,fn);pn.lift>0&&ru(g.inkAt(null,1,0,cn.card),pn,F.type==="burst"?"burst":cn.slot.f.rarity,fn,F.tint)}if(ke.length&&De.elapsed>=0&&En<.7){let cn=ke.map(({entry:pn})=>v.worldToLocal(pn.card.getWorldPosition(yn())));co=cn.reduce((pn,Xn)=>pn.add(Xn),yn()).multiplyScalar(1/cn.length),co.y+=.28;let fn=Math.sin(Math.PI*Math.min(1,En/.7));cn.forEach((pn,Xn)=>{let fo=Math.max(.55,ke[Xn].entry.card.scale.y);fu(g.inkAt(pn,fo),(co.x-pn.x)/fo,(co.y-pn.y)/fo,En,fn,Xn)})}let bt=xi?"shield":F.type!=="burst"&&["magic","phase","reflect"].includes(F.cue)&&F.cue;if(bt&&En<hn){let cn=(xi?kt((En-qn)*12,0,1):F.cue==="phase"?kt((En-.095)/(qn-.095),0,1):.38*Pt.castProgress+.62*Pt.brace)*(1-Lt*.58),fn=F.cue==="phase"?Math.max(.18,Math.min(W.scale,(vm-xr.y)*1.7)):de.scale,pn=xi?-.18*jn.x:F.cue==="magic"?xm:0;cn>.01&&au(g.inkAt(xr,fn,pn),bt,Math.max(Pt.castDrift,Math.min(1,En/qn)),cn)}F.type!=="burst"&&["ranged","magic","phase","reflect"].includes(F.cue)&&En<=hn&&g.projectile(xr,ra,F.cue,Lt,F.heavy,F.cue==="phase"?W.scale:de.scale),!Fe.launched&&En>=qn&&(Fe.launched=!0,F.cue==="ranged"&&g.shock(xr,Vs,.75),F.cue==="phase"&&g.afterimage(Oe,de.scale,de.angle,qt,!0),F.cue==="reflect"&&g.shock(xr,Gt,1.15,"diamond")),oo&&!Fe.evaded&&En>=.18&&(Fe.evaded=!0,g.afterimage(lo(Zt),W.scale,W.angle,"#d4beff",!0))}if(De.contact){let bt=z?.9:F.ko?3.1:F.heavy?2.55:1.8,cn=F.quiet&&!(F.type==="assist"&&F.ward)?Oe:$e;if(F.quiet)(F.cue!=="status"||!F.statusEffects?.length)&&g.shock(cn,F.tint,bt*.78),F.cue==="heal"&&g.burst(Oe,Gt,z?5:20,.29,1.65);else if(oo)!z&&F.cue==="melee"&&(xi?g.shock(vr,Xt,.93,"ground"):g.slash(vr,Math.atan2(jn.y,jn.x)+.54,Xt,.72)),g.sparks(vr,jn,Xt,z?3:9,.62);else if(!z&&F.cue==="melee"&&!xi&&(g.slash($e,Math.atan2(jn.y,jn.x)+.54,F.tint,F.heavy?1.34:1),F.heavy&&g.slash($e,Math.atan2(jn.y,jn.x)-.65,F.edgeTint,1.12)),!z&&F.type==="burst"&&(g.beam(co,$e,Oi,.69,.27),g.burst($e,mi,36,1.6,.73)),g.shock($e,F.tint,bt*(F.cue==="ranged"||F.cue==="melee"&&!xi?.74:1),xi?"ground":F.cue==="phase"||F.cue==="reflect"?"diamond":"ring"),F.cue==="dot"||xi||F.cue==="magic"){let fn=F.dotType==="burn";g.burst($e,F.tint,z?5:xi||F.dotType==="mine"?42:27,xi?1.35:.86,fn?2.9:.55)}else{let fn=Math.atan2(jn.y,jn.x)+(F.cue==="melee"?.48:0),pn={x:Math.cos(fn),y:Math.sin(fn),spread:F.cue==="ranged"?.3:.75};g.sparks($e,pn,F.tint,z?5:F.heavy?29:24,F.cue==="ranged"||F.heavy?1.7:1.2),!z&&F.heavy&&g.sparks($e,pn,F.edgeTint,11,1.82)}}if(De.impacted){for(let bt of F.statusEffects||[]){let cn=ue.entries.get(bt.target);cn&&bt.kind==="buff"&&dm(cn.card,"buff",ln,z)}de.ward.visible=F.actorShield>0,W.ward.visible=F.shield>0||!z&&F.shieldBroken&&ln<.11,W.ward.material.opacity=F.shieldBroken&&!F.shield?.96*Math.max(0,1-ln/.11):Math.max(Wl(N,z),F.absorbed>0&&!F.shieldBroken?1-ln*3:0),W.cracks.visible=F.hp>0&&F.hp/W.totalHp<.32}for(let bt of mt){let cn=qe.get(bt),fn=!z&&cn&&ta(Pt,cn),pn=F.ko&&bt===W&&De.koReleased?0:pu(bt.slot.f,F,Pt,fn,De.impacted);(pn>0||bt.card.userData.statusInk?.curse)&&(dm(bt.card,"curse",ln,z,pn*(z?.52:1)),!z&&pn>0&&hu(g.inkAt(null,1,0,bt.card),N,pn))}let ho=De.impacted&&!F.quiet&&F.type!=="dodge",ym=ho?(1-ln)**4:0;W.card.userData.surface.flash.value=F.ko?(z?.08:.45)*Math.max(0,1-ln*12)**2*Number(ho):ym*(z?.1:F.blocked?.28:.7),W.cracks.material.opacity=.4+.59*ym,!z&&ho&&ln<1&&((!F.ko||!De.koReleased)&&uu(g.inkAt($e,W.scale),F,ln,xm),F.absorbed>0&&!F.shieldBroken&&ln<.27&&cu(g.inkAt(null,1,0,W.card),ln),F.ko&&It<.31&&Hl(g.inkAt(null,1,0,W.card),ln,It),F.ko&&De.koReleased&&!Fe.shattered&&(Fe.shattered=!0,g.shatter($e,W.slot.f),g.shock($e,dr,1.42)),F.ko&&It>0&&It<.7&&(Fe.trail=(Fe.trail??.05)+$,Fe.trail>=.042&&(Fe.trail%=.042,g.burst($e,su,4,.54,-.28))));let ax=!z&&ho?Rt*(xi?.13:F.heavy||F.ko?.085:.025):0;if(St.set(Zt.x-xt.x,Zt.y-xt.y,0).normalize().multiplyScalar(ax),F.ko){let bt=Pt.burst;Wv(ue,(xt.x+Zt.x)/2,(xt.y+Zt.y)/2,Math.max(xt.z,Zt.z)+.4,bt?.width||0,bt?.opacity||0),bt&&(St.x+=bt.kickX,St.y+=bt.kickY)}he=!z&&ho&&(F.heavy||F.ko||F.type==="burst")?.035*(1-It):0,En>=1&&(yt(F),Fe=null)}function ut($,z){if(!A)return;if(A.elapsed+=$,z||A.elapsed>=sc){Ge(A.outgoing),A=null;return}let{outgoing:de,elapsed:W}=A;if(de.visible=W<ic,!de.visible)return;let F=Se();for(let{model:De,position:ke,roll:qe,track:mt}of A.departing){let et=Iu(W,mt);De.position.set(ke.x+et.x*F,ke.y+et.y*F,ke.z),De.rotation.z=qe+et.roll}}function tt($,z){Te+=$;let de=1-Math.exp(-$*6);l.position.x=Bn(l.position.x,z?0:nt*.21,de),l.position.y=Bn(l.position.y,z?0:-vt*.1,de),l.lookAt(0,0,0);let W=A;Re.cassette.rotation.z=Kt.roll,Re.cassette.rotation.y=Kt.yaw+(z?0:nt*.065),Re.cassette.rotation.x=Kt.pitch+(z?0:vt*.04),st.set(0,0,1).applyQuaternion(Re.cassette.quaternion);let F=Math.floor(Re.cards.length/2),De=W&&W.tracks[F]?mr(W.elapsed,W.tracks[F]).recoil:0;Re.cassette.position.set(Kt.x,Kt.y+(z?0:Math.sin(U*.81)*.028),Kt.z).addScaledVector(st,-.19*De);for(let ke of Re.cards){let qe=ke.userData,mt=qe.slot,et=W&&mr(W.elapsed,W.tracks[qe.index]),Pt=et?.distance||0;ke.visible=et?.visible??!0;let En=qe.index===Me&&!W?1:0;qe.focus=Bn(qe.focus,En,z?1:1-Math.exp(-$*13));let ln=qe.focus;if(qe.surface.flash.value=ln*(z?.15:.21+.25*Math.exp(-Math.pow(Te/.24,2))),et&&(qe.surface.flash.value=Math.max(qe.surface.flash.value,et.flash*(mt.mounted?.52:.23))),mt.mounted){let It=Re.cassette.scale;ke.position.set((et?.x||0)/It.x,(et?.y||0)/It.y,eo.z+Pt/It.z),ke.rotation.set(et?.pitch||0,eo.yaw+(et?.yaw||0),et?.roll||0),et?.landed&&!W.flashed&&(W.flashed=!0,ke.getWorldPosition($e),g.shock($e,qt,1.85),me=Math.max(me,.065));continue}let Rt=z?0:Math.sin(U*.85+qe.index*.77)*.026;ke.position.set(mt.x+(et?.x||0),mt.y+(et?.y||0)+Rt+ln*.17,mt.z+ln*.46).addScaledVector(st,Pt),ke.rotation.set(-.026+ln*oe+(et?.pitch||0),mt.yaw+ln*xe+(et?.yaw||0),mt.roll*(1-ln*.35)+(et?.roll||0)),ke.scale.setScalar(mt.scale*(1+ln*.075))}}function Ut($,z,de,W,F=null,De=0,ke=0){U+=de,N+=de,fe=W;let qe=W?1:1-Math.exp(-de*12);if(X=Bn(X,W?0:ge,qe),Xe=Bn(Xe,W?0:Ae,qe),Ue=kt(Ue+de/.3,0,1),L==="pack"&&j)if(j.group.visible=F?.exit!==1,F)j.deformSeal(F),j.strip.position.set(F.direction*F.exit*fr*.64,F.exit*fr*.94,F.exit*.26),j.strip.rotation.z=-F.direction*F.exit*.45,j.lower.position.y=-F.exit*4.4,j.lower.rotation.z=F.exit*.27,j.background.position.y=-F.exit*4.4;else{let Rt=W?0:1-De;j.group.rotation.y=Math.sin(U*.48)*.13*Rt+ce,j.group.rotation.x=Math.cos(U*.42)*.037*Rt+Z,j.group.position.y=Math.sin(U*.81)*.045*Rt,j.pack.scale.setScalar(1+De*.14),j.deformSeal({start:0,end:0}),j.strip.position.set(0,0,0),j.strip.rotation.z=0,j.lower.position.set(0,0,0),j.lower.rotation.z=0,j.background.position.y=0}if(L==="inspect"&&re){let Rt=W?1:1-Math.exp(-de*15),It=!I[0]?.mystery&&an(I[0])>=3,Lt=It&&!W?1:0;we=Bn(we,Z+oe+Xe+Lt*.021*Math.sin(U*.54),Rt),Be=Bn(Be,ce+xe+X+Lt*.038*Math.sin(U*.43),Rt);let Ht=Be+ke;re.rotation.set(we,Ht,It||an(I[0])<2||Math.cos(Ht)<0?0:.015),H||re.scale.setScalar(1);let xt=H&&!W?Jn(kt(N/.32,0,1)):1,Zt=an(I[0])===0||an(I[0])===1&&!I[0]?.isFoil,Tn=W||Zt||I[0]?.rarity==="SSR"||Math.cos(Ht)<0?0:Math.sin(U*.8)*.013;H?(re.position.copy(H.source).multiplyScalar(1-xt),re.position.y+=Tn,re.scale.setScalar(Bn(H.scale,1,xt)),xt===1&&(H=null)):re.position.set(0,Tn,0)}if(ut(de,W),L==="binder"&&Re&&tt(de,W),k?.update(de,W),L==="carousel"&&(at.update(de,W),Ve.forEach((Rt,It)=>{let Lt=at.slot(It),Ht=A&&mr(A.elapsed,A.tracks[It]);Rt.position.set(Lt.x+(Ht?.x||0),Lt.y+(Ht?.y||0),Lt.z).addScaledVector(os,Ht?.distance||0),Rt.visible=(Ht?.visible??!0)&&(!!A||Math.abs(Lt.x)<Se()*w/_/2+.79),Rt.rotation.set(Xe+(Ht?.pitch||0),Lt.yaw+X+(Ht?.yaw||0),Lt.roll+(Ht?.roll||0)),Rt.userData.surface.flash.value=(Ht?.flash||0)*(It===0?.48:.2),It===0&&Ht?.landed&&!A.flashed&&(A.flashed=!0,me=Math.max(me,.037)),Rt.scale.setScalar(Lt.scale)})),L==="reveal"&&(Mt&&at.update(de,W),ye.forEach((Rt,It)=>{if(Mt){let Ht=at.slot(It);Rt.visible=Math.abs(Ht.x)<Se()*w/_/2+.79,Rt.position.set(Ht.x,Ht.y,Ht.z),Rt.rotation.z=Ht.roll,Rt.scale.setScalar(Ht.scale)}else{let Ht=zt(It),xt=W?1:Jn(kt((N-It*.045)/.6,0,1));Rt.position.set(Ht.x*xt,Bn(-.26,Ht.y,xt),Ht.z+.4*Math.sin(xt*Math.PI)),Rt.rotation.z=Bn(-.18,Ht.roll,xt)}let Lt=Q.has(It)?0:Math.PI;Rt.userData.flipAngle=Bn(Rt.userData.flipAngle,Lt,W?1:1-Math.exp(-de*13)),Rt.rotation.y=Rt.userData.flipAngle,Rt.rotation.x=0,Mt||Rt.scale.setScalar(1)})),L==="arena"){ue.relay&&ue.relayProgress!==ue.relay.progress&&Je(),ue.floatPreview?.(N,W);for(let{card:Rt,ward:It}of ue.entries.values()){It.visible&&(It.material.opacity=Wl(N,W));let Lt=Rt.userData.foilArrival;if(Lt==null)continue;let Ht=W?1:kt((N-Lt)/.46,0,1);Rt.userData.surface.uKiraArrival.value=Ht,Ht===1&&delete Rt.userData.foilArrival}je(de,W)}he*=Math.exp(-de*5),me*=Math.exp(-de*9);for(let[Rt,It]of D)It<=de?(Rt.dispose(),D.delete(Rt)):(Rt.fade((It-de)/.1),D.set(Rt,It-de));let mt=0,et=0,Pt=0;for(let[Rt,It]of be){let Lt=L==="inspect"?re:ye[Rt],{phase:Ht,t:xt,compact:Zt,pillar:Tn}=Lt.userData.reveal;It.root.position.copy(Lt.position);let jn=Ht==="foil",oo=Math.min(1,xt/.1,Math.max(0,((jn?1.65:.95)-xt)/.21));if(L==="inspect"&&!Zt&&jn&&(mt=.105*Jn(oo),et=Lt.position.x,Pt=Lt.position.y),jn){let vr=kt((xt-.95)/.7,0,1);Lt.rotation.y+=Math.sin(vr*Math.PI*2)*.4*Math.sin(Math.PI*vr)**.22;let ra=xt<.1?Jn(xt/.1):xt<.18?1:Math.max(0,1-(xt-.18)/.16);Lt.rotation.x-=.11*ra,xt>=.1&&xt<.18&&(It.hold??={y:Lt.rotation.y,height:Lt.position.y},Lt.rotation.y=It.hold.y,Lt.position.y=It.hold.height),xt>.18&&xt<.72&&(Lt.position.x+=.014*Math.sin(xt*88))}else Lt.position.y+=Tn.lift*Lt.scale.y,L==="inspect"&&!Zt&&(Pt=.09*Tn.strength),xt>.29&&xt<.37&&(Lt.position.x+=.033*Math.sin(xt*125),L==="inspect"&&(me=Math.max(me,.021))),Lt.userData.surface.flash.value=Math.max(0,1-Math.abs(xt-.32)/.041);jn&&It.root.position.copy(Lt.position),It.root.scale.copy(Lt.scale);let xi=Se()*C/_*.56,lo=Math.max(3.8,1.32+(xi-It.root.position.y)/Lt.scale.y);It.draw(xt,Tn,lo,Zt)}(L==="inspect"||L==="reveal")&&(l.position.x=et*mt/(1+mt),l.position.y=mt?Pt*mt/(1+mt):Pt),l.zoom=1+he+mt,l.updateProjectionMatrix(),d.position.x=L==="arena"?St.x:Math.sin(U*74)*me,d.position.y=L==="arena"?St.y:Math.cos(U*69)*me*.52,p.scale.setScalar(W?1:.979+.021*Jn(Ue)),a.time.value=W?0:U,_v(p,a.time.value,l);let ln=!W&&Fe?.e.ko&&Fe.clock.impacted?.35+.65*Math.min(1,Fe.clock.frame.recovery*2):1;g.update(de*ln,R),m?m.render():s.render(o,l)}function lt($,z){ht.set($/w*2-1,1-z/C*2),ot.setFromCamera(ht,l);let W=ot.intersectObjects(Ve.filter(F=>F.visible),!0)[0]?.object;for(;W&&W.userData.index==null;)W=W.parent;return W?.userData.index??-1}function _t($,z){if(L==="inspect"&&!I[0]?.mystery&&(I[0]?.isFoil||an(I[0])!==2||Math.cos(Be)<0)){let W=($-w*.5)/Math.min(w*.4,C*.32),F=(z-C*.5)/Math.min(w*.56,C*.45),De=$>=0&&Math.abs(W)<=1&&Math.abs(F)<=1;xe=De?W*.14:0,oe=De?F*.1:0;return}if(L!=="binder")return;nt=$<0?0:$/w*2-1,vt=z<0?0:z/C*2-1;let de=$<0||z<0?-1:lt($,z);if(de>=0){let W=Re.cards[de].getWorldPosition(Oe).project(l);xe=kt((nt-W.x)*1.7,-.18,.18),oe=kt((vt+W.y)*.55,-.11,.11)}return n.style.cursor=de>=0||de===-2?"pointer":"",de!==Me&&(Me=de,Te=0),de}function sn($,z){L==="inspect"&&(xe=oe=0,ce+=$*.015,Z=kt(Z+z*.011,-1.16,1.16)),L==="pack"&&(ce=kt(ce+$*.007,-.37,.37),Z=kt(Z+z*.004,-.2,.2))}function Ft(){G(),O(),Ge(He?.root),ja(p),a.dispose(),ja(v),h.shadow.map?.dispose(),S?.dispose(),M?.dispose(),y?.dispose(),m?.dispose(),o.environment=null,c.dispose(),o.clear();let $=t.isContextLost();s.dispose(),$||s.forceContextLoss()}function wn($){return(...z)=>{$(...z),tv(p,e.anisotropy)}}return{showPack:wn(pt),showShop:wn(We),packSeal:ct,playTear:Ze,clear(){ee(""),s.clear()},showBinder:wn(Ke),cardFoot($){let z=ue.entries.get($);if(!z?.card.visible)return null;let de=l.position.z,W=_/Se()*de/(de-z.home.z);return to(z.home,z.angle,z.scale,W,w,_)},healthAnchor($){if(ue.relay?.coversHealth($))return null;let z=ue.entries.get($),de=z.card,W=x,F=de.matrixWorld,De=de.visible?Eu(Au.map(([Pt,En])=>{let ln=F.elements[10]<0?-.05:.05,Rt=Oe.set(Pt*.775,En*1.085,ln).applyMatrix4(F).project(l);return[(1+Rt.x)*(W?.width??w)/2-(W?.left??0),(1-Rt.y)*(W?.height??_)/2-(W?.top??0)]}),F.elements[14]):null;if(!de.visible||Fe?.e.ko&&Fe.b===z&&Fe.clock.frame.recovery>0){let Pt=_/Se()*14/(14-z.home.z);return{...to(z.home,z.angle,z.scale,Pt,w,_),width:1.55*Pt*z.scale,depth:z.home.z,silhouette:De}}let{left:ke,right:qe,bottom:mt,depth:et}=De;return{x:(ke+qe)/2,y:mt,width:qe-ke,depth:et,silhouette:De}},plinthPosition(){let $=Re.base.localToWorld(Oe.set(1.5,.16,.44)).project(l);return[(1+$.x)*w/2,(1-$.y)*C/2]},showCarousel:wn(Le),selectCarousel:$=>at.select($),dragCarousel:$=>at.drag($),setTilt($,z){ge=$,Ae=z},captureInspectionOrigin:At,showInspect:wn(Nt),revealPack:wn(vn),turnSlot:P,revealFrame:q,location:ne,setFoilSweep:se,showArena:wn(Y),attack:ft,applySnapshot:yt,showMatchup:wt,resize:ze,draw:Ut,pick:lt,hover:_t,drag:sn,dispose:Ft,flip(){return ce=Math.round(ce/Math.PI)*Math.PI+Math.PI,Z=-.04,Math.cos(ce)<0}}}function Kw(n,{onCard:e,onTear:t,canTear:i,onTearStart:s,onTearMotion:r,onFlip:a,onCase:o,onHoverCard:l,onPlinthPosition:c,onHealthFrame:h,onSwipe:f,onRevealNext:u,onRevealSlot:d,onSkip:p}={}){let v=Q1(),g=new AbortController,m=matchMedia("(prefers-reduced-motion: reduce)"),S=new Map,M=-1,y=new IntersectionObserver(D=>{for(let G of D){let ee=S.get(G.target);ee&&(ee.visible=G.isIntersecting,G.isIntersecting&&m.matches&&ee.paint(0))}}),E,b,w=null,C=!1,_=0,x="",R=[],L=0,U=0,N=!1,V=null,J=!1,ce=1,Z=[],oe={},xe=!1,we=!0,Be=!0,Re=0,j=0,k=1,re=1,ye=0,ue=null,Fe=null,nt=!0,vt=!1,Me=!1,Te=null,A=null,H=!1,te=1/0,ae=2048,ie=[],He=null,_e=null,I=[],T=-1;function K(){let D=document.createElement("canvas");D.style.cssText="touch-action:none;outline-offset:-3px;",D.setAttribute("role","img"),D.setAttribute("aria-label","\u95EA\u5361\u6536\u85CF\u9986\u4E09\u7EF4\u821E\u53F0"),E?.replaceWith(D),D.isConnected||n.append(D),E=D}K();try{let D=E.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"high-performance"});if(D){let G=D.getExtension("WEBGL_debug_renderer_info"),ee=G?D.getParameter(G.UNMASKED_RENDERER_WEBGL):"",le=D.getParameter(D.MAX_TEXTURE_SIZE),pe=/swiftshader|llvmpipe|software|microsoft basic render/i.test(ee)||le<8192;b=$w(E,v,D,pe),te=Math.min(le,D.getParameter(D.MAX_RENDERBUFFER_SIZE)),ae=Math.min(pe?2048:3072,Math.floor(le/1.4)),H=!0}}catch(D){console.warn("[\u95EA\u5361\u5BF9\u51B3] \u4E09\u7EF4\u821E\u53F0\u4F7F\u7528\u5370\u5237\u6A21\u5F0F",D.message)}b||(K(),b=pm(E,v));let he=new Set,me=new Map,fe=["id","name","characterName","formPrefix","rarity","seriesId","number","classId","skillName","skillEffect","atk","hp","breaks","coating","isFoil","artLayout","artStatus","artProgress","artUrl","cutoutUrl","sceneSubjectUrl","fallbackPortrait","previewUrl","mystery","revealInk"];function Ve(){let D=R.map(G=>{let ee=fe.map(le=>G[le]);return Te?.slots.find(le=>ee.every((pe,Se)=>pe===le[Se]))??ee});return(Te?.width!==v.tableWidth||D.length!==Te.slots.length||D.some((G,ee)=>G!==Te.slots[ee]))&&(Te={width:v.tableWidth,slots:D}),Te}function Ue(D,G=0,ee){let le=D==="showShop"?[ce,R]:D==="showPack"?[ce,Z]:D==="showArena"?[R,oe]:D==="showInspect"?[R[0],I[0],N,!!G,ee]:D==="showCarousel"?[R,U,G,Ve()]:D==="showBinder"?[R,L,Ve()]:D==="revealPack"?[R,[...he],I,J]:[R];b[D](...le),nt=!0}function ht(){if(x){Ue(x);for(let[D,G]of me)b.revealFrame(D,G);if(x==="showArena"){for(let D of ie)b.applySnapshot(D);He?b.attack(He.e,He):ie.length&&b.showMatchup(ie.at(-1).matchupPair)}}}function ot(){V?.finish(),V=null}function Ee(){w?.released&&(w.done=!0,w.resolve?.(),w.resolve=null)}function Oe(){Ee(),w=null}function $e(){w?.released?Ee():x==="showPack"&&Ge()}function at(D=!0){let G=n.getBoundingClientRect();if(k=G.width,re=G.height,k<=0||re<=0){$e();return}let ee=H&&(x==="showPack"||x==="revealPack"&&!J);if(x==="showArena"&&!oe.preview){let At=(n.closest("#game")||document.documentElement).getBoundingClientRect();ue={left:G.left-At.left,top:G.top-At.top,width:At.width,height:At.height}}else ue=null;E.classList.toggle("battle-viewport",!!ue);for(let At of["left","top","width","height"])if(ue){let Nt=ue[At]*(At==="left"||At==="top"?-1:1);E.style.setProperty(At,Nt+"px")}else E.style.removeProperty(At);ye=ee?Math.round(kt(re*.14,56,104)):0,E.style.setProperty("--stage-light-outset",`${ye}px`);let le=ue?.width??k,pe=ue?.height??re+2*ye,Se=Math.min(Math.max(1.6,(devicePixelRatio||1)*1.2),3.5,Math.max(1,Math.sqrt(5e6/(le*pe))),te/Math.max(le,pe)),ze=Math.min(k*.9,re*.66)*Se,Ie=N?ze:Math.min(k*.8,re*.65)*Se,Le=x==="showCarousel"||x==="revealPack"&&J?ze:Math.min(k*.34,re*.42)*Se,pt=kt(Math.ceil(Ie*1.8/256)*256,1024,ae),We=kt(Math.ceil(Le*1.5/128)*128,768,Math.min(1024,ae)),ct=x==="showInspect"?pt>v.detailWidth:We>v.tableWidth;v.detailWidth=pt,v.tableWidth=We;let Ze=[k,re,Se,ye,ue?.left,ue?.top,ue?.width,ue?.height];(!Fe||Ze.some((At,Nt)=>At!==Fe[Nt]))&&(Fe=Ze,b.resize(k,re,Se,ye,ue),nt=!0),D&&ct&&x&&x!=="showPack"&&ht()}function st(D){if(xe)return;if(Re=requestAnimationFrame(st),Be&&!Me&&S.size){let Le=m.matches?0:D/1e3;if(Le<M||Le-M>=1/24){for(let pt of S.values())pt.visible&&pt.paint(Le);M=Le}}let G=vt&&!nt&&!w&&x!=="revealPack"&&(x!=="showArena"||oe.preview);if(!Be||!we||k<1||re<1||!x||G){j=0;return}let ee=j?Math.min(.2,(D-j)/1e3):.016;j=D;let le=w;if(x==="showPack"&&!le){let Le=Number(C);_=m.matches?Le:kt(_+(Le?1:-1)*ee/.3,0,1)}let pe=le?.released&&!le.done?Math.min(ee,.055):ee,Se=le?.pose??null;if(le?.released){let Le=le.done||m.matches?1:kt((D-le.releasedAt)/300,0,1);Se=B1(le.pose,Le)}let ze=He;if(_e){let Le=oe.relayFormation;Le.progress=m.matches?1:Math.min(1,Le.progress+pe/.3)}if(ze){let Le=ze.contactTime,pt=Math.min(ze.duration,ze.elapsed+pe*1e3);ze.contact=!ze.impacted&&pt>=Le,ze.elapsed=ze.contact?Le:pt,ze.frame=sm(ze.elapsed,ze.duration,m.matches?0:ze.stop,ze.timing,Le),ze.e.ko&&!m.matches&&(ze.frame.burst=Rv(ze.frame.recovery)),!ze.launched&&ze.elapsed>=ze.launchTime&&(ze.launched=!0,ze.onLaunch?.()),ze.contact&&(ze.impacted=!0,ze.onImpact()),ze.e.ko&&!ze.koReleased&&ze.frame.recovery>0&&(ze.koReleased=!0,ze.onKnockoutRelease?.())}let Ie=0,Ke=!1;if(V){V.elapsed=V.elapsed===null?0:V.elapsed+Math.min(ee,.08);let Le=m.matches?1:kt((V.elapsed-qw)/Yw,0,1);Ie=V.direction*Math.PI*(1-Jn(Le)),Ke=Le===1}if(b.draw(k,re,pe,m.matches,Se,Jn(_),Ie),Ke&&ot(),nt=!1,x==="showArena"&&!oe.preview&&R.length>2&&h?.(b.healthAnchor,k,re),_e&&oe.relayFormation.progress===1){let Le=_e;_e=null,Le()}if(ze&&ze===He&&(ze.prelude&&!ze.stripDone&&(ze.onCastFrame?.(ze.frame,b.cardFoot),ze.stripDone=ze.frame.castExit===1),ze.contact=!1,ze.frame.t===1&&(ie.push(ze.e),He=null,ze.e.ko&&oe.relayFormation?.retire(ze.e.target)?_e=ze.onComplete:ze.onComplete())),x==="showBinder"&&c){let[Le,pt]=b.plinthPosition(k,re);c(Math.round(Le),Math.round(pt))}Se?.exit===1&&!le.done&&Ee()}let St=g.signal;function Mt(D){let G=E.getBoundingClientRect();return[D.clientX-G.left,D.clientY-G.top]}function Et(D,G){if(x==="showPack"){let le=!w&&D>=0&&G>=0?b.packSeal(k,re):null;X()&&Lp(le,D,G)?E.style.cursor="grab":E.style.cursor=$f(le,D,G)?"pointer":"";return}if(x==="revealPack"){E.style.cursor=D>=0&&G>=0&&b.pick(D,G)>=0?"pointer":"";return}let ee=b.hover?.(D,G)??-1;ee!==T&&(T=ee,(x==="showBinder"||x==="showCarousel")&&ee>=0&&l?.(ee))}function X(){return t&&(i?.()??!0)}function Xe(D,G){if(!w){if(!X())return;let ze=Lp(b.packSeal(k,re),D,G,A.lastX,A.lastY);if(!ze)return;w={origin:ze,lastMotion:performance.now(),released:!1,done:!1},E.style.cursor="grabbing",s?.()}let ee=w.pose;w.pose=N1(w.pose,w.origin,D,G);let le=w.pose.end-w.pose.start,pe=ee?le-(ee.end-ee.start):0,Se=performance.now();r?.(pe*260/Math.max(8,Se-w.lastMotion),le),w.lastMotion=Se}async function ge(D){r?.(0,1),D.released=!0,D.releasedAt=performance.now(),E.style.cursor="",(!we||!Be)&&Ee();try{await t()}finally{w===D&&Oe()}}function Ae(){let{id:D}=A;A=null,E.hasPointerCapture(D)&&E.releasePointerCapture(D),ge(w)}function Ge(){let D=A;D&&(A=null,E.hasPointerCapture(D.id)&&E.releasePointerCapture(D.id),x==="showCarousel"&&b.selectCarousel(U),x==="showPack"&&!w?.released&&(r?.(0,0),Oe(),E.style.cursor=""))}function Qe(D,G,ee){let le=G-D.lastX,pe=ee-D.lastY,Se=Math.max(1,Math.ceil(Math.hypot(le,pe)/Math.max(12,k/30)));for(let ze=1;ze<=Se;ze++){let Ie=D.lastX+le*ze/Se,Ke=D.lastY+pe*ze/Se;if(Ie<0||Ie>=k||Ke<ye||Ke>=re+ye)continue;let Le=b.pick(Ie,Ke);Le>=0&&!he.has(Le)&&d?.(Le)&&(D.flipped=!0)}}function O(){E.addEventListener("pointerdown",G=>{if(G.button!==0||A||w||V)return;let[ee,le]=Mt(G);le<ye||le>=ye+re||(A={id:G.pointerId,x:ee,y:le,lastX:ee,lastY:le,max:0},E.setPointerCapture(G.pointerId),A.sweeping=x==="revealPack"&&!J&&G.pointerType==="mouse",A.sweeping&&Qe(A,ee,le),x==="showPack"&&(Xe(ee,le),A.packBody=!w&&$f(b.packSeal(k,re),ee,le)))},{signal:St}),E.addEventListener("pointermove",G=>{let[ee,le]=Mt(G);if(!A){Et(ee,le);return}if(A.id===G.pointerId){if(A.max=Math.max(A.max,Math.hypot(ee-A.x,le-A.y)),A.sweeping)Qe(A,ee,le);else if(x==="showPack")(ee!==A.lastX||le!==A.lastY)&&Xe(ee,le),!w&&A.packBody&&A.max>6&&b.drag(ee-A.lastX,le-A.lastY);else if(x==="showCarousel"){let pe=ee-A.x;if(!m.matches&&Math.abs(pe)>Math.abs(le-A.y)){let Se=pe>0?U===0:U===R.length-1;b.dragCarousel(kt(pe/(k*.42),-1,1)*(Se?.45:1))}}else b.drag(ee-A.lastX,le-A.lastY);A.lastX=ee,A.lastY=le}},{signal:St}),E.addEventListener("pointerup",G=>{if(!A||G.pointerId!==A.id)return;let[ee,le]=Mt(G),pe=A;if(x==="showPack"&&(ee!==pe.lastX||le!==pe.lastY)&&Xe(ee,le),x==="showPack"&&w){Ae();return}if(pe.sweeping&&Qe(pe,ee,le),A=null,E.hasPointerCapture(G.pointerId)&&E.releasePointerCapture(G.pointerId),x==="showPack"){pe.packBody&&Math.max(pe.max,Math.hypot(ee-pe.x,le-pe.y))<=8&&$f(b.packSeal(k,re),ee,le)&&(C=!C);return}if(pe.flipped)return;let Se=Math.abs(ee-pe.x),ze=Math.abs(le-pe.y),Ie=Se>=Math.max(30,k*.08)&&Se>ze*1.25;if(x==="showCarousel"){if(b.selectCarousel(U),Ie){f?.(ee<pe.x?1:-1);return}}else if(x==="revealPack"&&J&&Ie){u?.();return}if(Math.max(pe.max,Math.hypot(Se,ze))<=10){if(x!=="revealPack"&&p?.())return;if(x==="showInspect"){V||a?.(b.flip());return}let Ke=b.pick(ee,le);Ke>=0?e?.(Ke):Ke===-2&&x==="showBinder"&&o?.()}},{signal:St}),E.addEventListener("pointerleave",()=>{w||Et(-1,-1)},{signal:St});let D=G=>{if(A?.id!==G.pointerId)return;let ee=w?.pose;if(ee&&ee.end>ee.start&&we&&Be&&!document.hidden){(G.type==="pointercancel"||G.buttons===0)&&Ae();return}Ge()};E.addEventListener("lostpointercapture",D,{signal:St}),E.addEventListener("pointercancel",D,{signal:St}),E.addEventListener("webglcontextlost",G=>{xe||!H||(G.preventDefault(),Ge(),Ee(),H=!1,te=1/0,ae=2048,b.dispose(),K(),b=pm(E,v),Fe=null,at(),ht(),O())},{signal:St})}O(),window.addEventListener("pointerup",D=>{if(D.target===E||A?.id!==D.pointerId||!w)return;let[G,ee]=Mt(D);(G!==A.lastX||ee!==A.lastY)&&Xe(G,ee),Ae()},{signal:St,capture:!0});let ve=new ResizeObserver(()=>at());ve.observe(n);let be=new IntersectionObserver(D=>{we=D.some(G=>G.isIntersecting),we||$e()});be.observe(n),document.addEventListener("visibilitychange",()=>{Be=!document.hidden,j=0,Be||$e()},{signal:St}),at(),Re=requestAnimationFrame(st);function Q(D,G,ee,le=0,pe){if(xe)return;(D!==x||x==="showPack"||D==="showInspect"&&le)&&Ge(),Oe(),C=!1,_=0,he.clear(),me.clear();let Se=x==="showPack"||x==="revealPack";if(D!==x&&(j=0),(D!=="showInspect"||D!==x||le||R[0]?.id!==G[0]?.id||ee===0)&&ot(),D==="showInspect"){if(I=[m.matches?1:ee],le&&!m.matches){let Ie,Ke=new Promise(Le=>{Ie=Le});V={direction:le,elapsed:null,done:Ke,finish:Ie}}}else if(D==="revealPack"){let Ie=D===x&&R.length===G.length&&R.every((Ke,Le)=>Ke.id===G[Le]?.id);for(let Ke of ee)he.add(Ke);Ie||(I=G.map((Ke,Le)=>!m.matches&&!he.has(Le)&&Ke.foilRevealMode==="reversal"?0:1))}else I=[];D!==x&&(T=-1),x=D,R=G,(D==="showPack"||D==="showShop")&&(ce=ee),D==="showBinder"&&(L=ee),D==="showCarousel"&&(U=ee),He=_e=null,D==="showArena"&&(ie=[]),(D==="showArena"||ue||D==="showInspect"||D==="showBinder"||D==="showCarousel"||D==="revealPack"||H&&Se!==(D==="showPack"||D==="revealPack"))&&at(!1),Ue(D,le,pe),!H&&k>0&&re>0&&!V&&b.draw(k,re,0,m.matches)}return{get renderer(){return H?"webgl":"canvas"},setCatalogOverlay(D,G=!1){vt=D,Me=G,j=0},thumbnail(D,G,ee){let le=an(D);if(D.mystery||le===0||le<3&&!D.isFoil)return v.sheet("front",D,G,void 0,ee);let pe=as(D.id),Se=!1,ze=v.sheet("front",D,G,()=>Le(m.matches?0:performance.now()/1e3,!0),ee),Ie=Nn(ze.canvas.width,ze.canvas.height),Ke=Ie.getContext("2d",{alpha:!1});Ke.scale(Ie.width/640,Ie.height/896);function Le(We,ct=!1){let Ze=le>=3||yf(We,pe)>=0;!Ze&&!Se&&!ct||(ze.drawPaper(Ke,0,0,We),Se=Ze)}function pt(){y.unobserve(Ie),S.delete(Ie),ze.dispose()}return Le(m.matches?0:performance.now()/1e3,!0),S.set(Ie,{visible:!1,paint:Le,release:pt}),y.observe(Ie),{canvas:Ie,snapshot:ze.snapshot,dispose:pt}},captureInspectionOrigin(D,G){b.captureInspectionOrigin(D,G)},showBinder:(D=[],G=0)=>Q("showBinder",D,G),showCarousel:(D,G,ee)=>Q("showCarousel",D,G,ee),selectCarousel(D){x==="showCarousel"&&(U=D,b.selectCarousel(D))},prepareInspect(D){let G=H?"webgl":"canvas",ee=H?an(D)>=2?"layers":"webgl-front":"inspect-front",le=v.sheet(ee,D,v.detailWidth);return{renderer:G,sheet:le,ready:le.ready?.()}},inspectionTurnDone(){return V?.done},showInspect(D,G=1,ee=!1,le=0,pe){N=ee,Q("showInspect",[D],G,le,pe)},setTilt(D,G){b.setTilt(D,G)},showPack(D=1,G=1){Z=Array.isArray(G)?G.map(Number).filter(ee=>Number.isInteger(ee)&&ee>=1&&ee<=4).slice(0,2):Array(kt(Math.trunc(Number(G)||1),1,3)-1).fill(D),Q("showPack",[],D)},showShop:(D,G)=>Q("showShop",G,D),tearPack(D){let G=w;return!G?.released||G.done?Promise.resolve():(b.playTear?.(D),new Promise(ee=>{G.resolve=ee}))},clear(){ot(),!xe&&(Ge(),Oe(),he.clear(),me.clear(),x="",R=[],ie=[],He=null,I=[],T=-1,(ye||ue)&&at(!1),b.clear())},revealPack(D,G=[],ee=!1){J=ee,Q("revealPack",D,G)},turnSlot(D,G=!1,ee=!1){he.add(D),b.turnSlot(D,G,ee)},location(D){return b.location(D)},revealFrame(D,G,ee){G?me.set(D,G):me.delete(D),I[D]=G?.sweep??1,b.revealFrame(D,G,ee)},setFoilSweep(D,G){if(xe||x!=="showInspect"&&x!=="revealPack"||!R[D]?.isFoil)return;let ee=m.matches?1:kt(G,0,1);I[D]=ee,b.setFoilSweep(D,ee)},flip(){V||a?.(b.flip())},showArena(D,G={}){oe=!G.preview&&yr(G.mode)?{...G,relayFormation:Ev(D)}:G,Q("showArena",D)},setArenaCompact(D){x!=="showArena"||oe.compact===D||(oe={...oe,compact:D},at(!1),ht())},attack(D,{duration:G,speed:ee=1,onCastFrame:le,onLaunch:pe,onImpact:Se,onKnockoutRelease:ze,onComplete:Ie}){if(oe.compact){let Ze=n.getBoundingClientRect();(k!==Ze.width||re!==Ze.height)&&at(!1)}let Ke=D.stop/ee,Le=D.ko?310/ee:G*hn,pt=Le*qn/hn,We=Av(D,ee),ct=Math.max(0,We.release-pt);We.prelude=ct,He={e:D,duration:G,stop:Ke,contactTime:Le,launchTime:pt,prelude:ct,timing:We,elapsed:-ct,frame:sm(-ct,G,Ke,We,Le),onCastFrame:le,onLaunch:pe,impacted:!1,contact:!1,koReleased:!1,onImpact:Se,onKnockoutRelease:ze,onComplete:Ie},b.attack(D,He)},dispose(){if(ot(),!xe){xe=!0,Ge(),Oe(),g.abort(),cancelAnimationFrame(Re),ve.disconnect(),be.disconnect();for(let D of S.values())D.release();y.disconnect(),b.dispose(),v.dispose(),E.remove()}}}}return dx(Zw);})();

HoloStage.catalogPrintRevision="0f2a69f4ffe7e2ebd577428287ca54c0654ad6bbff02a9cee3bd58e584f2579b";

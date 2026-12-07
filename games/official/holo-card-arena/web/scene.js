/*! 嘶啦！闪卡对决 | Three.js r176 | see scene-LICENSE.txt | rebuild with npm ci && npm run build in scene/ */
var HoloStage=(()=>{var Xd=Object.defineProperty;var Oy=Object.getOwnPropertyDescriptor;var zy=Object.getOwnPropertyNames;var Vy=Object.prototype.hasOwnProperty;var Hy=(t,e)=>{for(var n in e)Xd(t,n,{get:e[n],enumerable:!0})},Gy=(t,e,n,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of zy(e))!Vy.call(t,s)&&s!==n&&Xd(t,s,{get:()=>e[s],enumerable:!(i=Oy(e,s))||i.enumerable});return t};var Wy=t=>Gy(Xd({},"__esModule",{value:!0}),t);var p4={};Hy(p4,{PackRevealChoreographer:()=>Od,arenaSlots:()=>$c,battleCasts:()=>D0,battlePresentation:()=>qx,casterDescription:()=>pg,casterSpecialistDescription:()=>mg,classNames:()=>Ji,createRevealOverlay:()=>Uy,createStage:()=>d4,curseDescription:()=>vg,curseSpecialistWeaken:()=>gg,isDoubleReveal:()=>Y0,isFoilReveal:()=>Js,isNewReveal:()=>no,isTeamMode:()=>lo,matchup:()=>al,rollFoilStat:()=>ko,smallArtwork:()=>u0,teamBondProgress:()=>qd,teamBonds:()=>hg});var lo=t=>t==="relay"||t==="cup",Xy=t=>t.rarity==="N"||t.rarity==="R",qy=t=>t.rarity==="SSR"||t.rarity==="UR";var fg={daily:"\u65E5\u5E38\u7684\u9006\u88AD",festival:"\u76DB\u5178\u4F59\u97F5",armored:"\u706B\u529B\u538B\u5236",awakened:"\u4E56\u79BB\u9886\u57DF"};function qd(t){let e=[];function n(o,a,l,c=l.length,f=2,h=""){c&&e.push({id:o,name:a,members:l.map(u=>u.id),level:c,required:f,detail:h,active:c>=f})}for(let[o,a]of Object.entries(fg))n(o,a,t.filter(l=>l.lineage===o));if(t.length<=3){let o=new Set(t.map(f=>f.classId));n("balanced","\u4E09\u8272\u5747\u8861",t,o.size,3);let a=[];for(let f of o){let h=t.filter(u=>u.classId===f);h.length>a.length&&(a=h)}n("specialist","\u540C\u9636\u7279\u5316",a,a.length,3,a[0]?.classId);let l=Math.min(2,t.filter(Xy).length),c=Number(t.some(qy));n("ace","\u738B\u724C\u5E26\u5947\u5175",t,l+c,3,`N/R ${l}/2 \xB7 SSR/UR ${c}/1`)}for(let o of new Set(t.map(a=>a.characterId))){let a=t.filter(l=>l.characterId===o);n("parallel","\u5E73\u884C\u81EA\u6211",a,new Set(a.map(l=>l.formPrefix)).size,2,a[0].characterName)}let i=new Set,s=0,r="";for(let o of new Set(t.flatMap(a=>a.characterTraits||[]))){let a=t.filter(c=>c.characterTraits?.includes(o)),l=new Set(a.map(c=>c.characterId)).size;if(l>s&&(s=l,r=o),l>=2)for(let c of a)i.add(c)}return n("partners","\u9ED8\u5951\u642D\u6863",[...i],s,2,r),e}function hg(t){let e=qd(t).filter(i=>i.active).map(({id:i,name:s,level:r,members:o})=>({id:i,name:s,level:r,members:o})),n=e.find(i=>i.level===3&&(i.id in fg||i.id==="parallel"));return{bonds:e,bonusPercent:Math.min(3,e.length)*15,burst:n?.id||null}}var Ji={saber:"\u7834\u950B",caster:"\u9B54\u5BFC",shielder:"\u91CD\u88C5",ranger:"\u6E38\u4FA0",ex:"\u5384\u5492"},Yy={saber:"shielder",shielder:"ranger",ranger:"saber",caster:"ex",ex:"caster"};function ug(t,e){return Yy[t]===e?1.25:1}var dg=4,$y=16,Ky=24,pg=`\u6BCF\u6B21\u51FA\u624B\u524D\uFF0C\u653B\u51FB\u529B\u63D0\u9AD8 ${dg}%\uFF0C\u6700\u591A\u7D2F\u8BA1\u63D0\u9AD8 ${$y}%\u3002`,mg=`\u5168\u961F\u5171\u4EAB\u53E0\u653B\u8FDB\u5EA6\uFF0C\u6BCF\u6B21\u51FA\u624B\u524D\u653B\u51FB\u529B\u63D0\u9AD8 ${dg}%\uFF0C\u6700\u591A\u7D2F\u8BA1\u63D0\u9AD8 ${Ky}%\u3002`,Zy=20,gg=30,vg=`\u7B2C 1\u30013\u30015\u2026\u6B21\u51FA\u624B\u547D\u4E2D\u65F6\uFF0C\u4F7F\u76EE\u6807\u4E0B\u56DE\u5408\u653B\u51FB\u964D\u4F4E ${Zy}%\u3002\u53EF\u51C0\u5316\uFF0C\u4E0E\u666E\u901A\u8870\u5F31\u53D6\u8F83\u5F3A\u503C\u3002`;var e1=0,kp=1,t1=2;var Fp=1,lh=2,Gs=3,xs=0,Si=1,An=2,bs=0,ys=1,Di=2,Up=3,Bp=4,ch=5,_s=100,n1=101,i1=102,s1=103,r1=104,fh=200,Ia=201,o1=202,a1=203,Lf=204,Df=205,l1=206,c1=207,f1=208,h1=209,u1=210,d1=211,p1=212,m1=213,g1=214,hh=0,uh=1,dh=2,mo=3,ph=4,mh=5,gh=6,vh=7,Np=0,v1=1,x1=2,Ss=0,xh=1,yh=2,_h=3,Mh=4,bh=5,Sh=6,wh=7;var Op=300,To=301,Ao=302,Th=303,Ah=304,rc=306,Dr=1e3,Lr=1001,kf=1002,Li=1003,y1=1004;var oc=1005;var ti=1006,Eh=1007;var ns=1008;var ws=1009,zp=1010,Vp=1011,La=1012,Ch=1013,Br=1014,Ts=1015,ki=1016,Rh=1017,Ph=1018,Da=1020,Hp=35902,Gp=1021,Wp=1022,Fi=1023,xa=1026,ka=1027,Ih=1028,Lh=1029,Xp=1030,Dh=1031;var kh=1033,ac=33776,lc=33777,cc=33778,fc=33779,Fh=35840,Uh=35841,Bh=35842,Nh=35843,Oh=36196,zh=37492,Vh=37496,Hh=37808,Gh=37809,Wh=37810,Xh=37811,qh=37812,Yh=37813,$h=37814,Kh=37815,Zh=37816,jh=37817,Jh=37818,Qh=37819,eu=37820,tu=37821,hc=36492,nu=36494,iu=36495,qp=36283,su=36284,ru=36285,ou=36286;var El=2300,Ff=2301,If=2302,_p=2400,Mp=2401,bp=2402;var _1=3200,M1=3201;var Yp=0,b1=1,As="",Ln="srgb",lr="srgb-linear",Cl="linear",cn="srgb";var po=7680;var Sp=519,S1=512,w1=513,T1=514,$p=515,A1=516,E1=517,C1=518,R1=519,wp=35044,dr=35048;var Kp="300 es",Us=2e3,Rl=2001;var cr=class{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(n);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let n=this._listeners;if(n===void 0)return;let i=n[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},ui=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],xg=1234567,ga=Math.PI/180,ya=180/Math.PI;function Eo(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ui[t&255]+ui[t>>8&255]+ui[t>>16&255]+ui[t>>24&255]+"-"+ui[e&255]+ui[e>>8&255]+"-"+ui[e>>16&15|64]+ui[e>>24&255]+"-"+ui[n&63|128]+ui[n>>8&255]+"-"+ui[n>>16&255]+ui[n>>24&255]+ui[i&255]+ui[i>>8&255]+ui[i>>16&255]+ui[i>>24&255]).toLowerCase()}function Vt(t,e,n){return Math.max(e,Math.min(n,t))}function Zp(t,e){return(t%e+e)%e}function jy(t,e,n,i,s){return i+(t-e)*(s-i)/(n-e)}function Jy(t,e,n){return t!==e?(n-t)/(e-t):0}function wl(t,e,n){return(1-n)*t+n*e}function Qy(t,e,n,i){return wl(t,e,1-Math.exp(-n*i))}function e_(t,e=1){return e-Math.abs(Zp(t,e*2)-e)}function t_(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*(3-2*t))}function n_(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*t*(t*(t*6-15)+10))}function i_(t,e){return t+Math.floor(Math.random()*(e-t+1))}function s_(t,e){return t+Math.random()*(e-t)}function r_(t){return t*(.5-Math.random())}function o_(t){t!==void 0&&(xg=t);let e=xg+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function a_(t){return t*ga}function l_(t){return t*ya}function c_(t){return(t&t-1)===0&&t!==0}function f_(t){return Math.pow(2,Math.ceil(Math.log(t)/Math.LN2))}function h_(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function u_(t,e,n,i,s){let r=Math.cos,o=Math.sin,a=r(n/2),l=o(n/2),c=r((e+i)/2),f=o((e+i)/2),h=r((e-i)/2),u=o((e-i)/2),d=r((i-e)/2),p=o((i-e)/2);switch(s){case"XYX":t.set(a*f,l*h,l*u,a*c);break;case"YZY":t.set(l*u,a*f,l*h,a*c);break;case"ZXZ":t.set(l*h,l*u,a*f,a*c);break;case"XZX":t.set(a*f,l*p,l*d,a*c);break;case"YXY":t.set(l*d,a*f,l*p,a*c);break;case"ZYZ":t.set(l*p,l*d,a*f,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ma(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function _i(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw new Error("Invalid component type.")}}var au={DEG2RAD:ga,RAD2DEG:ya,generateUUID:Eo,clamp:Vt,euclideanModulo:Zp,mapLinear:jy,inverseLerp:Jy,lerp:wl,damp:Qy,pingpong:e_,smoothstep:t_,smootherstep:n_,randInt:i_,randFloat:s_,randFloatSpread:r_,seededRandom:o_,degToRad:a_,radToDeg:l_,isPowerOfTwo:c_,ceilPowerOfTwo:f_,floorPowerOfTwo:h_,setQuaternionFromProperEuler:u_,normalize:_i,denormalize:ma},Oe=class t{constructor(e=0,n=0){t.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let n=this.x,i=this.y,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=Vt(this.x,e.x,n.x),this.y=Vt(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=Vt(this.x,e,n),this.y=Vt(this.y,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Vt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(Vt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){let i=Math.cos(n),s=Math.sin(n),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Bt=class t{constructor(e,n,i,s,r,o,a,l,c){t.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,s,r,o,a,l,c)}set(e,n,i,s,r,o,a,l,c){let f=this.elements;return f[0]=e,f[1]=s,f[2]=a,f[3]=n,f[4]=r,f[5]=l,f[6]=i,f[7]=o,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,s=n.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],f=i[4],h=i[7],u=i[2],d=i[5],p=i[8],g=s[0],v=s[3],m=s[6],M=s[1],y=s[4],x=s[7],E=s[2],A=s[5],b=s[8];return r[0]=o*g+a*M+l*E,r[3]=o*v+a*y+l*A,r[6]=o*m+a*x+l*b,r[1]=c*g+f*M+h*E,r[4]=c*v+f*y+h*A,r[7]=c*m+f*x+h*b,r[2]=u*g+d*M+p*E,r[5]=u*v+d*y+p*A,r[8]=u*m+d*x+p*b,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8];return n*o*f-n*a*c-i*r*f+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8],h=f*o-a*c,u=a*l-f*r,d=c*r-o*l,p=n*h+i*u+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/p;return e[0]=h*g,e[1]=(s*c-f*i)*g,e[2]=(a*i-s*o)*g,e[3]=u*g,e[4]=(f*n-s*l)*g,e[5]=(s*r-a*n)*g,e[6]=d*g,e[7]=(i*l-c*n)*g,e[8]=(o*n-i*r)*g,this}transpose(){let e,n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+n,0,0,1),this}scale(e,n){return this.premultiply(Yd.makeScale(e,n)),this}rotate(e){return this.premultiply(Yd.makeRotation(-e)),this}translate(e,n){return this.premultiply(Yd.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){let n=this.elements,i=e.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Yd=new Bt;function jp(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function _a(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function P1(){let t=_a("canvas");return t.style.display="block",t}var yg={};function uc(t){t in yg||(yg[t]=!0,console.warn(t))}function I1(t,e,n){return new Promise(function(i,s){function r(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:s();break;case t.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}function L1(t){let e=t.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function D1(t){let e=t.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var _g=new Bt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Mg=new Bt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function d_(){let t={enabled:!0,workingColorSpace:lr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===cn&&(s.r=ar(s.r),s.g=ar(s.g),s.b=ar(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===cn&&(s.r=va(s.r),s.g=va(s.g),s.b=va(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===As?Cl:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[lr]:{primaries:e,whitePoint:i,transfer:Cl,toXYZ:_g,fromXYZ:Mg,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Ln},outputColorSpaceConfig:{drawingBufferColorSpace:Ln}},[Ln]:{primaries:e,whitePoint:i,transfer:cn,toXYZ:_g,fromXYZ:Mg,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Ln}}}),t}var Jt=d_();function ar(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function va(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}var na,Uf=class{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{na===void 0&&(na=_a("canvas")),na.width=e.width,na.height=e.height;let s=na.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=na}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let n=_a("canvas");n.width=e.width,n.height=e.height;let i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ar(r[o]/255)*255;return i.putImageData(s,0,0),n}else if(e.data){let n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(ar(n[i]/255)*255):n[i]=ar(n[i]);return{data:n,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},p_=0,Ma=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:p_++}),this.uuid=Eo(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push($d(s[o].image)):r.push($d(s[o]))}else r=$d(s);i.url=r}return n||(e.images[this.uuid]=i),i}};function $d(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?Uf.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var m_=0,Mi=class t extends cr{constructor(e=t.DEFAULT_IMAGE,n=t.DEFAULT_MAPPING,i=Lr,s=Lr,r=ti,o=ns,a=Fi,l=ws,c=t.DEFAULT_ANISOTROPY,f=As){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:m_++}),this.uuid=Eo(),this.name="",this.source=new Ma(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Oe(0,0),this.repeat=new Oe(1,1),this.center=new Oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Bt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isTextureArray=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isTextureArray=e.isTextureArray,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Op)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Dr:e.x=e.x-Math.floor(e.x);break;case Lr:e.x=e.x<0?0:1;break;case kf:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Dr:e.y=e.y-Math.floor(e.y);break;case Lr:e.y=e.y<0?0:1;break;case kf:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Mi.DEFAULT_IMAGE=null;Mi.DEFAULT_MAPPING=Op;Mi.DEFAULT_ANISOTROPY=1;var on=class t{constructor(e=0,n=0,i=0,s=1){t.prototype.isVector4=!0,this.x=e,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,s){return this.x=e,this.y=n,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let n=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*n+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*n+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*n+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*n+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,s,r,l=e.elements,c=l[0],f=l[4],h=l[8],u=l[1],d=l[5],p=l[9],g=l[2],v=l[6],m=l[10];if(Math.abs(f-u)<.01&&Math.abs(h-g)<.01&&Math.abs(p-v)<.01){if(Math.abs(f+u)<.1&&Math.abs(h+g)<.1&&Math.abs(p+v)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let y=(c+1)/2,x=(d+1)/2,E=(m+1)/2,A=(f+u)/4,b=(h+g)/4,w=(p+v)/4;return y>x&&y>E?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=A/i,r=b/i):x>E?x<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),i=A/s,r=w/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=b/r,s=w/r),this.set(i,s,r,n),this}let M=Math.sqrt((v-p)*(v-p)+(h-g)*(h-g)+(u-f)*(u-f));return Math.abs(M)<.001&&(M=1),this.x=(v-p)/M,this.y=(h-g)/M,this.z=(u-f)/M,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=Vt(this.x,e.x,n.x),this.y=Vt(this.y,e.y,n.y),this.z=Vt(this.z,e.z,n.z),this.w=Vt(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=Vt(this.x,e,n),this.y=Vt(this.y,e,n),this.z=Vt(this.z,e,n),this.w=Vt(this.w,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Vt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Bf=class extends cr{constructor(e=1,n=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth?i.depth:1,this.scissor=new on(0,0,e,n),this.scissorTest=!1,this.viewport=new on(0,0,e,n);let s={width:e,height:n,depth:this.depth};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ti,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,multiview:!1},i);let r=new Mi(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=n,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let s=Object.assign({},e.textures[n].image);this.textures[n].source=new Ma(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xn=class extends Bf{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}},Pl=class extends Mi{constructor(e=null,n=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:s},this.magFilter=Li,this.minFilter=Li,this.wrapR=Lr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Nf=class extends Mi{constructor(e=null,n=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:s},this.magFilter=Li,this.minFilter=Li,this.wrapR=Lr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var fr=class{constructor(e=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=s}static slerpFlat(e,n,i,s,r,o,a){let l=i[s+0],c=i[s+1],f=i[s+2],h=i[s+3],u=r[o+0],d=r[o+1],p=r[o+2],g=r[o+3];if(a===0){e[n+0]=l,e[n+1]=c,e[n+2]=f,e[n+3]=h;return}if(a===1){e[n+0]=u,e[n+1]=d,e[n+2]=p,e[n+3]=g;return}if(h!==g||l!==u||c!==d||f!==p){let v=1-a,m=l*u+c*d+f*p+h*g,M=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){let E=Math.sqrt(y),A=Math.atan2(E,m*M);v=Math.sin(v*A)/E,a=Math.sin(a*A)/E}let x=a*M;if(l=l*v+u*x,c=c*v+d*x,f=f*v+p*x,h=h*v+g*x,v===1-a){let E=1/Math.sqrt(l*l+c*c+f*f+h*h);l*=E,c*=E,f*=E,h*=E}}e[n]=l,e[n+1]=c,e[n+2]=f,e[n+3]=h}static multiplyQuaternionsFlat(e,n,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],f=i[s+3],h=r[o],u=r[o+1],d=r[o+2],p=r[o+3];return e[n]=a*p+f*h+l*d-c*u,e[n+1]=l*p+f*u+c*h-a*d,e[n+2]=c*p+f*d+a*u-l*h,e[n+3]=f*p-a*h-l*u-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,s){return this._x=e,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),f=a(s/2),h=a(r/2),u=l(i/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=u*f*h+c*d*p,this._y=c*d*h-u*f*p,this._z=c*f*p+u*d*h,this._w=c*f*h-u*d*p;break;case"YXZ":this._x=u*f*h+c*d*p,this._y=c*d*h-u*f*p,this._z=c*f*p-u*d*h,this._w=c*f*h+u*d*p;break;case"ZXY":this._x=u*f*h-c*d*p,this._y=c*d*h+u*f*p,this._z=c*f*p+u*d*h,this._w=c*f*h-u*d*p;break;case"ZYX":this._x=u*f*h-c*d*p,this._y=c*d*h+u*f*p,this._z=c*f*p-u*d*h,this._w=c*f*h+u*d*p;break;case"YZX":this._x=u*f*h+c*d*p,this._y=c*d*h+u*f*p,this._z=c*f*p-u*d*h,this._w=c*f*h-u*d*p;break;case"XZY":this._x=u*f*h-c*d*p,this._y=c*d*h-u*f*p,this._z=c*f*p+u*d*h,this._w=c*f*h+u*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){let i=n/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let n=e.elements,i=n[0],s=n[4],r=n[8],o=n[1],a=n[5],l=n[9],c=n[2],f=n[6],h=n[10],u=i+a+h;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(f-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>h){let d=2*Math.sqrt(1+i-a-h);this._w=(f-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>h){let d=2*Math.sqrt(1+a-i-h);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+f)/d}else{let d=2*Math.sqrt(1+h-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Vt(this.dot(e),-1,1)))}rotateTowards(e,n){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,n/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){let i=e._x,s=e._y,r=e._z,o=e._w,a=n._x,l=n._y,c=n._z,f=n._w;return this._x=i*f+o*a+s*c-r*l,this._y=s*f+o*l+r*a-i*c,this._z=r*f+o*c+i*l-s*a,this._w=o*f-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,n){if(n===0)return this;if(n===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-n;return this._w=d*o+n*this._w,this._x=d*i+n*this._x,this._y=d*s+n*this._y,this._z=d*r+n*this._z,this.normalize(),this}let c=Math.sqrt(l),f=Math.atan2(c,a),h=Math.sin((1-n)*f)/c,u=Math.sin(n*f)/c;return this._w=o*h+this._w*u,this._x=i*h+this._x*u,this._y=s*h+this._y*u,this._z=r*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){let e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(n),r*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class t{constructor(e=0,n=0,i=0){t.prototype.isVector3=!0,this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(bg.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(bg.setFromAxisAngle(e,n))}applyMatrix3(e){let n=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6]*s,this.y=r[1]*n+r[4]*i+r[7]*s,this.z=r[2]*n+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let n=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*n+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*n+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*n+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*n+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let n=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),f=2*(a*n-r*s),h=2*(r*i-o*n);return this.x=n+l*c+o*h-a*f,this.y=i+l*f+a*c-r*h,this.z=s+l*h+r*f-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let n=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*n+r[4]*i+r[8]*s,this.y=r[1]*n+r[5]*i+r[9]*s,this.z=r[2]*n+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=Vt(this.x,e.x,n.x),this.y=Vt(this.y,e.y,n.y),this.z=Vt(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=Vt(this.x,e,n),this.y=Vt(this.y,e,n),this.z=Vt(this.z,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Vt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){let i=e.x,s=e.y,r=e.z,o=n.x,a=n.y,l=n.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let n=e.lengthSq();if(n===0)return this.set(0,0,0);let i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Kd.copy(this).projectOnVector(e),this.sub(Kd)}reflect(e){return this.sub(Kd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(Vt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return n*n+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){let s=Math.sin(n)*e;return this.x=s*Math.sin(i),this.y=Math.cos(n)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){let n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Kd=new z,bg=new fr,Ns=class{constructor(e=new z(1/0,1/0,1/0),n=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(ms.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(ms.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){let i=ms.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(n===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ms):ms.fromBufferAttribute(r,o),ms.applyMatrix4(e.matrixWorld),this.expandByPoint(ms);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),tf.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),tf.copy(i.boundingBox)),tf.applyMatrix4(e.matrixWorld),this.union(tf)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ms),ms.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ml),nf.subVectors(this.max,ml),ia.subVectors(e.a,ml),sa.subVectors(e.b,ml),ra.subVectors(e.c,ml),Ar.subVectors(sa,ia),Er.subVectors(ra,sa),co.subVectors(ia,ra);let n=[0,-Ar.z,Ar.y,0,-Er.z,Er.y,0,-co.z,co.y,Ar.z,0,-Ar.x,Er.z,0,-Er.x,co.z,0,-co.x,-Ar.y,Ar.x,0,-Er.y,Er.x,0,-co.y,co.x,0];return!Zd(n,ia,sa,ra,nf)||(n=[1,0,0,0,1,0,0,0,1],!Zd(n,ia,sa,ra,nf))?!1:(sf.crossVectors(Ar,Er),n=[sf.x,sf.y,sf.z],Zd(n,ia,sa,ra,nf))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ms).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ms).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(tr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),tr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),tr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),tr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),tr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),tr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),tr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),tr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(tr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},tr=[new z,new z,new z,new z,new z,new z,new z,new z],ms=new z,tf=new Ns,ia=new z,sa=new z,ra=new z,Ar=new z,Er=new z,co=new z,ml=new z,nf=new z,sf=new z,fo=new z;function Zd(t,e,n,i,s){for(let r=0,o=t.length-3;r<=o;r+=3){fo.fromArray(t,r);let a=s.x*Math.abs(fo.x)+s.y*Math.abs(fo.y)+s.z*Math.abs(fo.z),l=e.dot(fo),c=n.dot(fo),f=i.dot(fo);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>a)return!1}return!0}var g_=new Ns,gl=new z,jd=new z,Os=class{constructor(e=new z,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){let i=this.center;n!==void 0?i.copy(n):g_.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){let i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;gl.subVectors(e,this.center);let n=gl.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector(gl,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(jd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(gl.copy(e.center).add(jd)),this.expandByPoint(gl.copy(e.center).sub(jd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},nr=new z,Jd=new z,rf=new z,Cr=new z,Qd=new z,of=new z,ep=new z,go=class{constructor(e=new z,n=new z(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,nr)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let n=nr.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(nr.copy(this.origin).addScaledVector(this.direction,n),nr.distanceToSquared(e))}distanceSqToSegment(e,n,i,s){Jd.copy(e).add(n).multiplyScalar(.5),rf.copy(n).sub(e).normalize(),Cr.copy(this.origin).sub(Jd);let r=e.distanceTo(n)*.5,o=-this.direction.dot(rf),a=Cr.dot(this.direction),l=-Cr.dot(rf),c=Cr.lengthSq(),f=Math.abs(1-o*o),h,u,d,p;if(f>0)if(h=o*l-a,u=o*a-l,p=r*f,h>=0)if(u>=-p)if(u<=p){let g=1/f;h*=g,u*=g,d=h*(h+o*u+2*a)+u*(o*h+u+2*l)+c}else u=r,h=Math.max(0,-(o*u+a)),d=-h*h+u*(u+2*l)+c;else u=-r,h=Math.max(0,-(o*u+a)),d=-h*h+u*(u+2*l)+c;else u<=-p?(h=Math.max(0,-(-o*r+a)),u=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+u*(u+2*l)+c):u<=p?(h=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(h=Math.max(0,-(o*r+a)),u=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+u*(u+2*l)+c);else u=o>0?-r:r,h=Math.max(0,-(o*u+a)),d=-h*h+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Jd).addScaledVector(rf,u),d}intersectSphere(e,n){nr.subVectors(e.center,this.origin);let i=nr.dot(this.direction),s=nr.dot(nr)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,n):this.at(a,n)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){let i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){let n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,s,r,o,a,l,c=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),f>=0?(r=(e.min.y-u.y)*f,o=(e.max.y-u.y)*f):(r=(e.max.y-u.y)*f,o=(e.min.y-u.y)*f),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-u.z)*h,l=(e.max.z-u.z)*h):(a=(e.max.z-u.z)*h,l=(e.min.z-u.z)*h),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(e){return this.intersectBox(e,nr)!==null}intersectTriangle(e,n,i,s,r){Qd.subVectors(n,e),of.subVectors(i,e),ep.crossVectors(Qd,of);let o=this.direction.dot(ep),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Cr.subVectors(this.origin,e);let l=a*this.direction.dot(of.crossVectors(Cr,of));if(l<0)return null;let c=a*this.direction.dot(Qd.cross(Cr));if(c<0||l+c>o)return null;let f=-a*Cr.dot(ep);return f<0?null:this.at(f/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},an=class t{constructor(e,n,i,s,r,o,a,l,c,f,h,u,d,p,g,v){t.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,s,r,o,a,l,c,f,h,u,d,p,g,v)}set(e,n,i,s,r,o,a,l,c,f,h,u,d,p,g,v){let m=this.elements;return m[0]=e,m[4]=n,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=f,m[10]=h,m[14]=u,m[3]=d,m[7]=p,m[11]=g,m[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new t().fromArray(this.elements)}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){let n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){let n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){let n=this.elements,i=e.elements,s=1/oa.setFromMatrixColumn(e,0).length(),r=1/oa.setFromMatrixColumn(e,1).length(),o=1/oa.setFromMatrixColumn(e,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*r,n[5]=i[5]*r,n[6]=i[6]*r,n[7]=0,n[8]=i[8]*o,n[9]=i[9]*o,n[10]=i[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){let n=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let u=o*f,d=o*h,p=a*f,g=a*h;n[0]=l*f,n[4]=-l*h,n[8]=c,n[1]=d+p*c,n[5]=u-g*c,n[9]=-a*l,n[2]=g-u*c,n[6]=p+d*c,n[10]=o*l}else if(e.order==="YXZ"){let u=l*f,d=l*h,p=c*f,g=c*h;n[0]=u+g*a,n[4]=p*a-d,n[8]=o*c,n[1]=o*h,n[5]=o*f,n[9]=-a,n[2]=d*a-p,n[6]=g+u*a,n[10]=o*l}else if(e.order==="ZXY"){let u=l*f,d=l*h,p=c*f,g=c*h;n[0]=u-g*a,n[4]=-o*h,n[8]=p+d*a,n[1]=d+p*a,n[5]=o*f,n[9]=g-u*a,n[2]=-o*c,n[6]=a,n[10]=o*l}else if(e.order==="ZYX"){let u=o*f,d=o*h,p=a*f,g=a*h;n[0]=l*f,n[4]=p*c-d,n[8]=u*c+g,n[1]=l*h,n[5]=g*c+u,n[9]=d*c-p,n[2]=-c,n[6]=a*l,n[10]=o*l}else if(e.order==="YZX"){let u=o*l,d=o*c,p=a*l,g=a*c;n[0]=l*f,n[4]=g-u*h,n[8]=p*h+d,n[1]=h,n[5]=o*f,n[9]=-a*f,n[2]=-c*f,n[6]=d*h+p,n[10]=u-g*h}else if(e.order==="XZY"){let u=o*l,d=o*c,p=a*l,g=a*c;n[0]=l*f,n[4]=-h,n[8]=c*f,n[1]=u*h+g,n[5]=o*f,n[9]=d*h-p,n[2]=p*h-d,n[6]=a*f,n[10]=g*h+u}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(v_,e,x_)}lookAt(e,n,i){let s=this.elements;return Vi.subVectors(e,n),Vi.lengthSq()===0&&(Vi.z=1),Vi.normalize(),Rr.crossVectors(i,Vi),Rr.lengthSq()===0&&(Math.abs(i.z)===1?Vi.x+=1e-4:Vi.z+=1e-4,Vi.normalize(),Rr.crossVectors(i,Vi)),Rr.normalize(),af.crossVectors(Vi,Rr),s[0]=Rr.x,s[4]=af.x,s[8]=Vi.x,s[1]=Rr.y,s[5]=af.y,s[9]=Vi.y,s[2]=Rr.z,s[6]=af.z,s[10]=Vi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,s=n.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],f=i[1],h=i[5],u=i[9],d=i[13],p=i[2],g=i[6],v=i[10],m=i[14],M=i[3],y=i[7],x=i[11],E=i[15],A=s[0],b=s[4],w=s[8],_=s[12],S=s[1],P=s[5],F=s[9],k=s[13],L=s[2],B=s[6],W=s[10],ee=s[14],q=s[3],le=s[7],_e=s[11],Se=s[15];return r[0]=o*A+a*S+l*L+c*q,r[4]=o*b+a*P+l*B+c*le,r[8]=o*w+a*F+l*W+c*_e,r[12]=o*_+a*k+l*ee+c*Se,r[1]=f*A+h*S+u*L+d*q,r[5]=f*b+h*P+u*B+d*le,r[9]=f*w+h*F+u*W+d*_e,r[13]=f*_+h*k+u*ee+d*Se,r[2]=p*A+g*S+v*L+m*q,r[6]=p*b+g*P+v*B+m*le,r[10]=p*w+g*F+v*W+m*_e,r[14]=p*_+g*k+v*ee+m*Se,r[3]=M*A+y*S+x*L+E*q,r[7]=M*b+y*P+x*B+E*le,r[11]=M*w+y*F+x*W+E*_e,r[15]=M*_+y*k+x*ee+E*Se,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],f=e[2],h=e[6],u=e[10],d=e[14],p=e[3],g=e[7],v=e[11],m=e[15];return p*(+r*l*h-s*c*h-r*a*u+i*c*u+s*a*d-i*l*d)+g*(+n*l*d-n*c*u+r*o*u-s*o*d+s*c*f-r*l*f)+v*(+n*c*h-n*a*d-r*o*h+i*o*d+r*a*f-i*c*f)+m*(-s*a*f-n*l*h+n*a*u+s*o*h-i*o*u+i*l*f)}transpose(){let e=this.elements,n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=n,s[14]=i),this}invert(){let e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8],h=e[9],u=e[10],d=e[11],p=e[12],g=e[13],v=e[14],m=e[15],M=h*v*c-g*u*c+g*l*d-a*v*d-h*l*m+a*u*m,y=p*u*c-f*v*c-p*l*d+o*v*d+f*l*m-o*u*m,x=f*g*c-p*h*c+p*a*d-o*g*d-f*a*m+o*h*m,E=p*h*l-f*g*l-p*a*u+o*g*u+f*a*v-o*h*v,A=n*M+i*y+s*x+r*E;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let b=1/A;return e[0]=M*b,e[1]=(g*u*r-h*v*r-g*s*d+i*v*d+h*s*m-i*u*m)*b,e[2]=(a*v*r-g*l*r+g*s*c-i*v*c-a*s*m+i*l*m)*b,e[3]=(h*l*r-a*u*r-h*s*c+i*u*c+a*s*d-i*l*d)*b,e[4]=y*b,e[5]=(f*v*r-p*u*r+p*s*d-n*v*d-f*s*m+n*u*m)*b,e[6]=(p*l*r-o*v*r-p*s*c+n*v*c+o*s*m-n*l*m)*b,e[7]=(o*u*r-f*l*r+f*s*c-n*u*c-o*s*d+n*l*d)*b,e[8]=x*b,e[9]=(p*h*r-f*g*r-p*i*d+n*g*d+f*i*m-n*h*m)*b,e[10]=(o*g*r-p*a*r+p*i*c-n*g*c-o*i*m+n*a*m)*b,e[11]=(f*a*r-o*h*r-f*i*c+n*h*c+o*i*d-n*a*d)*b,e[12]=E*b,e[13]=(f*g*s-p*h*s+p*i*u-n*g*u-f*i*v+n*h*v)*b,e[14]=(p*a*s-o*g*s-p*i*l+n*g*l+o*i*v-n*a*v)*b,e[15]=(o*h*s-f*a*s+f*i*l-n*h*l-o*i*u+n*a*u)*b,this}scale(e){let n=this.elements,i=e.x,s=e.y,r=e.z;return n[0]*=i,n[4]*=s,n[8]*=r,n[1]*=i,n[5]*=s,n[9]*=r,n[2]*=i,n[6]*=s,n[10]*=r,n[3]*=i,n[7]*=s,n[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){let n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){let i=Math.cos(n),s=Math.sin(n),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,f=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,f*a+i,f*l-s*o,0,c*l-s*a,f*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,n,s,1,0,0,0,0,1),this}compose(e,n,i){let s=this.elements,r=n._x,o=n._y,a=n._z,l=n._w,c=r+r,f=o+o,h=a+a,u=r*c,d=r*f,p=r*h,g=o*f,v=o*h,m=a*h,M=l*c,y=l*f,x=l*h,E=i.x,A=i.y,b=i.z;return s[0]=(1-(g+m))*E,s[1]=(d+x)*E,s[2]=(p-y)*E,s[3]=0,s[4]=(d-x)*A,s[5]=(1-(u+m))*A,s[6]=(v+M)*A,s[7]=0,s[8]=(p+y)*b,s[9]=(v-M)*b,s[10]=(1-(u+g))*b,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,n,i){let s=this.elements,r=oa.set(s[0],s[1],s[2]).length(),o=oa.set(s[4],s[5],s[6]).length(),a=oa.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],gs.copy(this);let c=1/r,f=1/o,h=1/a;return gs.elements[0]*=c,gs.elements[1]*=c,gs.elements[2]*=c,gs.elements[4]*=f,gs.elements[5]*=f,gs.elements[6]*=f,gs.elements[8]*=h,gs.elements[9]*=h,gs.elements[10]*=h,n.setFromRotationMatrix(gs),i.x=r,i.y=o,i.z=a,this}makePerspective(e,n,i,s,r,o,a=Us){let l=this.elements,c=2*r/(n-e),f=2*r/(i-s),h=(n+e)/(n-e),u=(i+s)/(i-s),d,p;if(a===Us)d=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===Rl)d=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=f,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,n,i,s,r,o,a=Us){let l=this.elements,c=1/(n-e),f=1/(i-s),h=1/(o-r),u=(n+e)*c,d=(i+s)*f,p,g;if(a===Us)p=(o+r)*h,g=-2*h;else if(a===Rl)p=r*h,g=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*f,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=g,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let n=this.elements,i=e.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}},oa=new z,gs=new an,v_=new z(0,0,0),x_=new z(1,1,1),Rr=new z,af=new z,Vi=new z,Sg=new an,wg=new fr,Gi=class t{constructor(e=0,n=0,i=0,s=t.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,s=this._order){return this._x=e,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],f=s[9],h=s[2],u=s[6],d=s[10];switch(n){case"XYZ":this._y=Math.asin(Vt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Vt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Vt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Vt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Vt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Vt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return Sg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Sg,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return wg.setFromEuler(this),this.setFromQuaternion(wg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Gi.DEFAULT_ORDER="XYZ";var ba=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},y_=0,Tg=new z,aa=new fr,ir=new an,lf=new z,vl=new z,__=new z,M_=new fr,Ag=new z(1,0,0),Eg=new z(0,1,0),Cg=new z(0,0,1),Rg={type:"added"},b_={type:"removed"},la={type:"childadded",child:null},tp={type:"childremoved",child:null},Dn=class t extends cr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:y_++}),this.uuid=Eo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=t.DEFAULT_UP.clone();let e=new z,n=new Gi,i=new fr,s=new z(1,1,1);function r(){i.setFromEuler(n,!1)}function o(){n.setFromQuaternion(i,void 0,!1)}n._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new an},normalMatrix:{value:new Bt}}),this.matrix=new an,this.matrixWorld=new an,this.matrixAutoUpdate=t.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ba,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return aa.setFromAxisAngle(e,n),this.quaternion.multiply(aa),this}rotateOnWorldAxis(e,n){return aa.setFromAxisAngle(e,n),this.quaternion.premultiply(aa),this}rotateX(e){return this.rotateOnAxis(Ag,e)}rotateY(e){return this.rotateOnAxis(Eg,e)}rotateZ(e){return this.rotateOnAxis(Cg,e)}translateOnAxis(e,n){return Tg.copy(e).applyQuaternion(this.quaternion),this.position.add(Tg.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(Ag,e)}translateY(e){return this.translateOnAxis(Eg,e)}translateZ(e){return this.translateOnAxis(Cg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ir.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?lf.copy(e):lf.set(e,n,i);let s=this.parent;this.updateWorldMatrix(!0,!1),vl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ir.lookAt(vl,lf,this.up):ir.lookAt(lf,vl,this.up),this.quaternion.setFromRotationMatrix(ir),s&&(ir.extractRotation(s.matrixWorld),aa.setFromRotationMatrix(ir),this.quaternion.premultiply(aa.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Rg),la.child=e,this.dispatchEvent(la),la.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(b_),tp.child=e,this.dispatchEvent(tp),tp.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ir.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ir.multiply(e.parent.matrixWorld)),e.applyMatrix4(ir),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Rg),la.child=e,this.dispatchEvent(la),la.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,n);if(o!==void 0)return o}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vl,e,__),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vl,M_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(e)}traverseAncestors(e){let n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?{min:a.boundingBox.min.toArray(),max:a.boundingBox.max.toArray()}:void 0,boundingSphere:a.boundingSphere?{radius:a.boundingSphere.radius,center:a.boundingSphere.center.toArray()}:void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:this.boundingSphere.center.toArray(),radius:this.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:this.boundingBox.min.toArray(),max:this.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(n){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),f=o(e.images),h=o(e.shapes),u=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),f.length>0&&(i.images=f),h.length>0&&(i.shapes=h),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){let l=[];for(let c in a){let f=a[c];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Dn.DEFAULT_UP=new z(0,1,0);Dn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var vs=new z,sr=new z,np=new z,rr=new z,ca=new z,fa=new z,Pg=new z,ip=new z,sp=new z,rp=new z,op=new on,ap=new on,lp=new on,or=class t{constructor(e=new z,n=new z,i=new z){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,s){s.subVectors(i,n),vs.subVectors(e,n),s.cross(vs);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,n,i,s,r){vs.subVectors(s,n),sr.subVectors(i,n),np.subVectors(e,n);let o=vs.dot(vs),a=vs.dot(sr),l=vs.dot(np),c=sr.dot(sr),f=sr.dot(np),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let u=1/h,d=(c*l-a*f)*u,p=(o*f-a*l)*u;return r.set(1-d-p,p,d)}static containsPoint(e,n,i,s){return this.getBarycoord(e,n,i,s,rr)===null?!1:rr.x>=0&&rr.y>=0&&rr.x+rr.y<=1}static getInterpolation(e,n,i,s,r,o,a,l){return this.getBarycoord(e,n,i,s,rr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,rr.x),l.addScaledVector(o,rr.y),l.addScaledVector(a,rr.z),l)}static getInterpolatedAttribute(e,n,i,s,r,o){return op.setScalar(0),ap.setScalar(0),lp.setScalar(0),op.fromBufferAttribute(e,n),ap.fromBufferAttribute(e,i),lp.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(op,r.x),o.addScaledVector(ap,r.y),o.addScaledVector(lp,r.z),o}static isFrontFacing(e,n,i,s){return vs.subVectors(i,n),sr.subVectors(e,n),vs.cross(sr).dot(s)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,s){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,n,i,s){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return vs.subVectors(this.c,this.b),sr.subVectors(this.a,this.b),vs.cross(sr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return t.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return t.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,s,r){return t.getInterpolation(e,this.a,this.b,this.c,n,i,s,r)}containsPoint(e){return t.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return t.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){let i=this.a,s=this.b,r=this.c,o,a;ca.subVectors(s,i),fa.subVectors(r,i),ip.subVectors(e,i);let l=ca.dot(ip),c=fa.dot(ip);if(l<=0&&c<=0)return n.copy(i);sp.subVectors(e,s);let f=ca.dot(sp),h=fa.dot(sp);if(f>=0&&h<=f)return n.copy(s);let u=l*h-f*c;if(u<=0&&l>=0&&f<=0)return o=l/(l-f),n.copy(i).addScaledVector(ca,o);rp.subVectors(e,r);let d=ca.dot(rp),p=fa.dot(rp);if(p>=0&&d<=p)return n.copy(r);let g=d*c-l*p;if(g<=0&&c>=0&&p<=0)return a=c/(c-p),n.copy(i).addScaledVector(fa,a);let v=f*p-d*h;if(v<=0&&h-f>=0&&d-p>=0)return Pg.subVectors(r,s),a=(h-f)/(h-f+(d-p)),n.copy(s).addScaledVector(Pg,a);let m=1/(v+g+u);return o=g*m,a=u*m,n.copy(i).addScaledVector(ca,o).addScaledVector(fa,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},k1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pr={h:0,s:0,l:0},cf={h:0,s:0,l:0};function cp(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}var ct=class{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=Ln){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Jt.toWorkingColorSpace(this,n),this}setRGB(e,n,i,s=Jt.workingColorSpace){return this.r=e,this.g=n,this.b=i,Jt.toWorkingColorSpace(this,s),this}setHSL(e,n,i,s=Jt.workingColorSpace){if(e=Zp(e,1),n=Vt(n,0,1),i=Vt(i,0,1),n===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+n):i+n-i*n,o=2*i-r;this.r=cp(o,r,e+1/3),this.g=cp(o,r,e),this.b=cp(o,r,e-1/3)}return Jt.toWorkingColorSpace(this,s),this}setStyle(e,n=Ln){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,n);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,n);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,n);if(o===6)return this.setHex(parseInt(r,16),n);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=Ln){let i=k1[e.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ar(e.r),this.g=ar(e.g),this.b=ar(e.b),this}copyLinearToSRGB(e){return this.r=va(e.r),this.g=va(e.g),this.b=va(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ln){return Jt.fromWorkingColorSpace(di.copy(this),e),Math.round(Vt(di.r*255,0,255))*65536+Math.round(Vt(di.g*255,0,255))*256+Math.round(Vt(di.b*255,0,255))}getHexString(e=Ln){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=Jt.workingColorSpace){Jt.fromWorkingColorSpace(di.copy(this),n);let i=di.r,s=di.g,r=di.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,f=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=f<=.5?h/(o+a):h/(2-o-a),o){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=f,e}getRGB(e,n=Jt.workingColorSpace){return Jt.fromWorkingColorSpace(di.copy(this),n),e.r=di.r,e.g=di.g,e.b=di.b,e}getStyle(e=Ln){Jt.fromWorkingColorSpace(di.copy(this),e);let n=di.r,i=di.g,s=di.b;return e!==Ln?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,n,i){return this.getHSL(Pr),this.setHSL(Pr.h+e,Pr.s+n,Pr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(Pr),e.getHSL(cf);let i=wl(Pr.h,cf.h,n),s=wl(Pr.s,cf.s,n),r=wl(Pr.l,cf.l,n);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let n=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*n+r[3]*i+r[6]*s,this.g=r[1]*n+r[4]*i+r[7]*s,this.b=r[2]*n+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},di=new ct;ct.NAMES=k1;var S_=0,zs=class extends cr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:S_++}),this.uuid=Eo(),this.name="",this.type="Material",this.blending=ys,this.side=xs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Lf,this.blendDst=Df,this.blendEquation=_s,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ct(0,0,0),this.blendAlpha=0,this.depthFunc=mo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=po,this.stencilZFail=po,this.stencilZPass=po,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let n in e){let i=e[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(e){let n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ys&&(i.blending=this.blending),this.side!==xs&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Lf&&(i.blendSrc=this.blendSrc),this.blendDst!==Df&&(i.blendDst=this.blendDst),this.blendEquation!==_s&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==mo&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Sp&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==po&&(i.stencilFail=this.stencilFail),this.stencilZFail!==po&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==po&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(n){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let n=e.clippingPlanes,i=null;if(n!==null){let s=n.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=n[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Qt=class extends zs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gi,this.combine=Np,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Wn=new z,ff=new Oe,w_=0,ei=class{constructor(e,n,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:w_++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=wp,this.updateRanges=[],this.gpuType=Ts,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=n.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)ff.fromBufferAttribute(this,n),ff.applyMatrix3(e),this.setXY(n,ff.x,ff.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Wn.fromBufferAttribute(this,n),Wn.applyMatrix3(e),this.setXYZ(n,Wn.x,Wn.y,Wn.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)Wn.fromBufferAttribute(this,n),Wn.applyMatrix4(e),this.setXYZ(n,Wn.x,Wn.y,Wn.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Wn.fromBufferAttribute(this,n),Wn.applyNormalMatrix(e),this.setXYZ(n,Wn.x,Wn.y,Wn.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Wn.fromBufferAttribute(this,n),Wn.transformDirection(e),this.setXYZ(n,Wn.x,Wn.y,Wn.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=ma(i,this.array)),i}setComponent(e,n,i){return this.normalized&&(i=_i(i,this.array)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=ma(n,this.array)),n}setX(e,n){return this.normalized&&(n=_i(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=ma(n,this.array)),n}setY(e,n){return this.normalized&&(n=_i(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=ma(n,this.array)),n}setZ(e,n){return this.normalized&&(n=_i(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=ma(n,this.array)),n}setW(e,n){return this.normalized&&(n=_i(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=_i(n,this.array),i=_i(i,this.array)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,s){return e*=this.itemSize,this.normalized&&(n=_i(n,this.array),i=_i(i,this.array),s=_i(s,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,n,i,s,r){return e*=this.itemSize,this.normalized&&(n=_i(n,this.array),i=_i(i,this.array),s=_i(s,this.array),r=_i(r,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==wp&&(e.usage=this.usage),e}};var Il=class extends ei{constructor(e,n,i){super(new Uint16Array(e),n,i)}};var Ll=class extends ei{constructor(e,n,i){super(new Uint32Array(e),n,i)}};var wt=class extends ei{constructor(e,n,i){super(new Float32Array(e),n,i)}},T_=0,Qi=new an,fp=new Dn,ha=new z,Hi=new Ns,xl=new Ns,Qn=new z,Wt=class t extends cr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:T_++}),this.uuid=Eo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(jp(e)?Ll:Il)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Bt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Qi.makeRotationFromQuaternion(e),this.applyMatrix4(Qi),this}rotateX(e){return Qi.makeRotationX(e),this.applyMatrix4(Qi),this}rotateY(e){return Qi.makeRotationY(e),this.applyMatrix4(Qi),this}rotateZ(e){return Qi.makeRotationZ(e),this.applyMatrix4(Qi),this}translate(e,n,i){return Qi.makeTranslation(e,n,i),this.applyMatrix4(Qi),this}scale(e,n,i){return Qi.makeScale(e,n,i),this.applyMatrix4(Qi),this}lookAt(e){return fp.lookAt(e),fp.updateMatrix(),this.applyMatrix4(fp.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ha).negate(),this.translate(ha.x,ha.y,ha.z),this}setFromPoints(e){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new wt(i,3))}else{let i=Math.min(e.length,n.count);for(let s=0;s<i;s++){let r=e[s];n.setXYZ(s,r.x,r.y,r.z||0)}e.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ns);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,s=n.length;i<s;i++){let r=n[i];Hi.setFromBufferAttribute(r),this.morphTargetsRelative?(Qn.addVectors(this.boundingBox.min,Hi.min),this.boundingBox.expandByPoint(Qn),Qn.addVectors(this.boundingBox.max,Hi.max),this.boundingBox.expandByPoint(Qn)):(this.boundingBox.expandByPoint(Hi.min),this.boundingBox.expandByPoint(Hi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Os);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let i=this.boundingSphere.center;if(Hi.setFromBufferAttribute(e),n)for(let r=0,o=n.length;r<o;r++){let a=n[r];xl.setFromBufferAttribute(a),this.morphTargetsRelative?(Qn.addVectors(Hi.min,xl.min),Hi.expandByPoint(Qn),Qn.addVectors(Hi.max,xl.max),Hi.expandByPoint(Qn)):(Hi.expandByPoint(xl.min),Hi.expandByPoint(xl.max))}Hi.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Qn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Qn));if(n)for(let r=0,o=n.length;r<o;r++){let a=n[r],l=this.morphTargetsRelative;for(let c=0,f=a.count;c<f;c++)Qn.fromBufferAttribute(a,c),l&&(ha.fromBufferAttribute(e,c),Qn.add(ha)),s=Math.max(s,i.distanceToSquared(Qn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,s=n.normal,r=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ei(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let w=0;w<i.count;w++)a[w]=new z,l[w]=new z;let c=new z,f=new z,h=new z,u=new Oe,d=new Oe,p=new Oe,g=new z,v=new z;function m(w,_,S){c.fromBufferAttribute(i,w),f.fromBufferAttribute(i,_),h.fromBufferAttribute(i,S),u.fromBufferAttribute(r,w),d.fromBufferAttribute(r,_),p.fromBufferAttribute(r,S),f.sub(c),h.sub(c),d.sub(u),p.sub(u);let P=1/(d.x*p.y-p.x*d.y);isFinite(P)&&(g.copy(f).multiplyScalar(p.y).addScaledVector(h,-d.y).multiplyScalar(P),v.copy(h).multiplyScalar(d.x).addScaledVector(f,-p.x).multiplyScalar(P),a[w].add(g),a[_].add(g),a[S].add(g),l[w].add(v),l[_].add(v),l[S].add(v))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let w=0,_=M.length;w<_;++w){let S=M[w],P=S.start,F=S.count;for(let k=P,L=P+F;k<L;k+=3)m(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let y=new z,x=new z,E=new z,A=new z;function b(w){E.fromBufferAttribute(s,w),A.copy(E);let _=a[w];y.copy(_),y.sub(E.multiplyScalar(E.dot(_))).normalize(),x.crossVectors(A,_);let P=x.dot(l[w])<0?-1:1;o.setXYZW(w,y.x,y.y,y.z,P)}for(let w=0,_=M.length;w<_;++w){let S=M[w],P=S.start,F=S.count;for(let k=P,L=P+F;k<L;k+=3)b(e.getX(k+0)),b(e.getX(k+1)),b(e.getX(k+2))}}computeVertexNormals(){let e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ei(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let s=new z,r=new z,o=new z,a=new z,l=new z,c=new z,f=new z,h=new z;if(e)for(let u=0,d=e.count;u<d;u+=3){let p=e.getX(u+0),g=e.getX(u+1),v=e.getX(u+2);s.fromBufferAttribute(n,p),r.fromBufferAttribute(n,g),o.fromBufferAttribute(n,v),f.subVectors(o,r),h.subVectors(s,r),f.cross(h),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,v),a.add(f),l.add(f),c.add(f),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(v,c.x,c.y,c.z)}else for(let u=0,d=n.count;u<d;u+=3)s.fromBufferAttribute(n,u+0),r.fromBufferAttribute(n,u+1),o.fromBufferAttribute(n,u+2),f.subVectors(o,r),h.subVectors(s,r),f.cross(h),i.setXYZ(u+0,f.x,f.y,f.z),i.setXYZ(u+1,f.x,f.y,f.z),i.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)Qn.fromBufferAttribute(e,n),Qn.normalize(),e.setXYZ(n,Qn.x,Qn.y,Qn.z)}toNonIndexed(){function e(a,l){let c=a.array,f=a.itemSize,h=a.normalized,u=new c.constructor(l.length*f),d=0,p=0;for(let g=0,v=l.length;g<v;g++){a.isInterleavedBufferAttribute?d=l[g]*a.data.stride+a.offset:d=l[g]*f;for(let m=0;m<f;m++)u[p++]=c[d++]}return new ei(u,f,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new t,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);n.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let f=0,h=c.length;f<h;f++){let u=c[f],d=e(u,i);l.push(d)}n.morphAttributes[a]=l}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let h=0,u=c.length;h<u;h++){let d=c[h];f.push(d.toJSON(e.data))}f.length>0&&(s[l]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(n))}let r=e.morphAttributes;for(let c in r){let f=[],h=r[c];for(let u=0,d=h.length;u<d;u++)f.push(h[u].clone(n));this.morphAttributes[c]=f}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,f=o.length;c<f;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ig=new an,ho=new go,hf=new Os,Lg=new z,uf=new z,df=new z,pf=new z,hp=new z,mf=new z,Dg=new z,gf=new z,nn=class extends Dn{constructor(e=new Wt,n=new Qt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,n){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;n.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){mf.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let f=a[l],h=r[l];f!==0&&(hp.fromBufferAttribute(h,e),o?mf.addScaledVector(hp,f):mf.addScaledVector(hp.sub(n),f))}n.add(mf)}return n}raycast(e,n){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),hf.copy(i.boundingSphere),hf.applyMatrix4(r),ho.copy(e.ray).recast(e.near),!(hf.containsPoint(ho.origin)===!1&&(ho.intersectSphere(hf,Lg)===null||ho.origin.distanceToSquared(Lg)>(e.far-e.near)**2))&&(Ig.copy(r).invert(),ho.copy(e.ray).applyMatrix4(Ig),!(i.boundingBox!==null&&ho.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,ho)))}_computeIntersections(e,n,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,h=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,g=u.length;p<g;p++){let v=u[p],m=o[v.materialIndex],M=Math.max(v.start,d.start),y=Math.min(a.count,Math.min(v.start+v.count,d.start+d.count));for(let x=M,E=y;x<E;x+=3){let A=a.getX(x),b=a.getX(x+1),w=a.getX(x+2);s=vf(this,m,e,i,c,f,h,A,b,w),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=v.materialIndex,n.push(s))}}else{let p=Math.max(0,d.start),g=Math.min(a.count,d.start+d.count);for(let v=p,m=g;v<m;v+=3){let M=a.getX(v),y=a.getX(v+1),x=a.getX(v+2);s=vf(this,o,e,i,c,f,h,M,y,x),s&&(s.faceIndex=Math.floor(v/3),n.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,g=u.length;p<g;p++){let v=u[p],m=o[v.materialIndex],M=Math.max(v.start,d.start),y=Math.min(l.count,Math.min(v.start+v.count,d.start+d.count));for(let x=M,E=y;x<E;x+=3){let A=x,b=x+1,w=x+2;s=vf(this,m,e,i,c,f,h,A,b,w),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=v.materialIndex,n.push(s))}}else{let p=Math.max(0,d.start),g=Math.min(l.count,d.start+d.count);for(let v=p,m=g;v<m;v+=3){let M=v,y=v+1,x=v+2;s=vf(this,o,e,i,c,f,h,M,y,x),s&&(s.faceIndex=Math.floor(v/3),n.push(s))}}}};function A_(t,e,n,i,s,r,o,a){let l;if(e.side===Si?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===xs,a),l===null)return null;gf.copy(a),gf.applyMatrix4(t.matrixWorld);let c=n.ray.origin.distanceTo(gf);return c<n.near||c>n.far?null:{distance:c,point:gf.clone(),object:t}}function vf(t,e,n,i,s,r,o,a,l,c){t.getVertexPosition(a,uf),t.getVertexPosition(l,df),t.getVertexPosition(c,pf);let f=A_(t,e,n,i,uf,df,pf,Dg);if(f){let h=new z;or.getBarycoord(Dg,uf,df,pf,h),s&&(f.uv=or.getInterpolatedAttribute(s,a,l,c,h,new Oe)),r&&(f.uv1=or.getInterpolatedAttribute(r,a,l,c,h,new Oe)),o&&(f.normal=or.getInterpolatedAttribute(o,a,l,c,h,new z),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new z,materialIndex:0};or.getNormal(uf,df,pf,u.normal),f.face=u,f.barycoord=h}return f}var es=class t extends Wt{constructor(e=1,n=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],f=[],h=[],u=0,d=0;p("z","y","x",-1,-1,i,n,e,o,r,0),p("z","y","x",1,-1,i,n,-e,o,r,1),p("x","z","y",1,1,e,i,n,s,o,2),p("x","z","y",1,-1,e,i,-n,s,o,3),p("x","y","z",1,-1,e,n,i,s,r,4),p("x","y","z",-1,-1,e,n,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new wt(c,3)),this.setAttribute("normal",new wt(f,3)),this.setAttribute("uv",new wt(h,2));function p(g,v,m,M,y,x,E,A,b,w,_){let S=x/b,P=E/w,F=x/2,k=E/2,L=A/2,B=b+1,W=w+1,ee=0,q=0,le=new z;for(let _e=0;_e<W;_e++){let Se=_e*P-k;for(let Ne=0;Ne<B;Ne++){let We=Ne*S-F;le[g]=We*M,le[v]=Se*y,le[m]=L,c.push(le.x,le.y,le.z),le[g]=0,le[v]=0,le[m]=A>0?1:-1,f.push(le.x,le.y,le.z),h.push(Ne/b),h.push(1-_e/w),ee+=1}}for(let _e=0;_e<w;_e++)for(let Se=0;Se<b;Se++){let Ne=u+Se+B*_e,We=u+Se+B*(_e+1),fe=u+(Se+1)+B*(_e+1),ye=u+(Se+1)+B*_e;l.push(Ne,We,ye),l.push(We,fe,ye),q+=6}a.addGroup(d,q,_),d+=q,u+=ee}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Co(t){let e={};for(let n in t){e[n]={};for(let i in t[n]){let s=t[n][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=s.clone():Array.isArray(s)?e[n][i]=s.slice():e[n][i]=s}}return e}function pi(t){let e={};for(let n=0;n<t.length;n++){let i=Co(t[n]);for(let s in i)e[s]=i[s]}return e}function E_(t){let e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function Jp(t){let e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Jt.workingColorSpace}var pr={clone:Co,merge:pi},C_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,R_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Dt=class extends zs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=C_,this.fragmentShader=R_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Co(e.uniforms),this.uniformsGroups=E_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?n.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?n.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?n.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?n.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?n.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?n.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?n.uniforms[s]={type:"m4",value:o.toArray()}:n.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}},Dl=class extends Dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new an,this.projectionMatrix=new an,this.projectionMatrixInverse=new an,this.coordinateSystem=Us}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ir=new z,kg=new Oe,Fg=new Oe,oi=class extends Dl{constructor(e=50,n=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let n=.5*this.getFilmHeight()/e;this.fov=ya*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ga*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ya*2*Math.atan(Math.tan(ga*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){Ir.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ir.x,Ir.y).multiplyScalar(-e/Ir.z),Ir.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ir.x,Ir.y).multiplyScalar(-e/Ir.z)}getViewSize(e,n){return this.getViewBounds(e,kg,Fg),n.subVectors(Fg,kg)}setViewOffset(e,n,i,s,r,o){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,n=e*Math.tan(ga*.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,n-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,n,n-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}},ua=-90,da=1,Of=class extends Dn{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new oi(ua,da,e,n);s.layers=this.layers,this.add(s);let r=new oi(ua,da,e,n);r.layers=this.layers,this.add(r);let o=new oi(ua,da,e,n);o.layers=this.layers,this.add(o);let a=new oi(ua,da,e,n);a.layers=this.layers,this.add(a);let l=new oi(ua,da,e,n);l.layers=this.layers,this.add(l);let c=new oi(ua,da,e,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,n=this.children.concat(),[i,s,r,o,a,l]=n;for(let c of n)this.remove(c);if(e===Us)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Rl)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of n)this.add(c),c.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,f]=this.children,h=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(n,r),e.setRenderTarget(i,1,s),e.render(n,o),e.setRenderTarget(i,2,s),e.render(n,a),e.setRenderTarget(i,3,s),e.render(n,l),e.setRenderTarget(i,4,s),e.render(n,c),i.texture.generateMipmaps=g,e.setRenderTarget(i,5,s),e.render(n,f),e.setRenderTarget(h,u,d),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},kl=class extends Mi{constructor(e=[],n=To,i,s,r,o,a,l,c,f){super(e,n,i,s,r,o,a,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},zf=class extends Xn{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new kl(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:ti}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new es(5,5,5),r=new Dt({name:"CubemapFromEquirect",uniforms:Co(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Si,blending:bs});r.uniforms.tEquirect.value=n;let o=new nn(s,r),a=n.minFilter;return n.minFilter===ns&&(n.minFilter=ti),new Of(1,10,this).update(e,o),n.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,n=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(n,i,s);e.setRenderTarget(r)}},Ut=class extends Dn{constructor(){super(),this.isGroup=!0,this.type="Group"}},P_={type:"move"},Sa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ut,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ut,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ut,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let n=this._hand;if(n)for(let i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let g of e.hand.values()){let v=n.getJointPose(g,i),m=this._getHandJoint(c,g);v!==null&&(m.matrix.fromArray(v.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=v.radius),m.visible=v!==null}let f=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],u=f.position.distanceTo(h.position),d=.02,p=.005;c.inputState.pinching&&u>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=n.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=n.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(P_)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){let i=new Ut;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}};var vo=class extends Dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gi,this.environmentIntensity=1,this.environmentRotation=new Gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}};var wa=class extends Mi{constructor(e=null,n=1,i=1,s,r,o,a,l,c=Li,f=Li,h,u){super(null,o,a,l,c,f,s,r,h,u),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var xo=class extends ei{constructor(e,n,i,s=1){super(e,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},pa=new an,Ug=new an,xf=[],Bg=new Ns,I_=new an,yl=new nn,_l=new Os,Ms=class extends nn{constructor(e,n,i){super(e,n),this.isInstancedMesh=!0,this.instanceMatrix=new xo(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,I_)}computeBoundingBox(){let e=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new Ns),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,pa),Bg.copy(e.boundingBox).applyMatrix4(pa),this.boundingBox.union(Bg)}computeBoundingSphere(){let e=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new Os),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,pa),_l.copy(e.boundingSphere).applyMatrix4(pa),this.boundingSphere.union(_l)}copy(e,n){return super.copy(e,n),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,n){n.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,n){n.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,n){let i=n.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,n){let i=this.matrixWorld,s=this.count;if(yl.geometry=this.geometry,yl.material=this.material,yl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_l.copy(this.boundingSphere),_l.applyMatrix4(i),e.ray.intersectsSphere(_l)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,pa),Ug.multiplyMatrices(i,pa),yl.matrixWorld=Ug,yl.raycast(e,xf);for(let o=0,a=xf.length;o<a;o++){let l=xf[o];l.instanceId=r,l.object=this,n.push(l)}xf.length=0}}setColorAt(e,n){this.instanceColor===null&&(this.instanceColor=new xo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,n){n.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,n){let i=n.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new wa(new Float32Array(s*this.count),s,this.count,Ih,Ts));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},up=new z,L_=new z,D_=new Bt,Fs=class{constructor(e=new z(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,s){return this.normal.set(e,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){let s=up.subVectors(i,n).cross(L_.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n){let i=e.delta(up),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:n.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){let i=n||D_.getNormalMatrix(e),s=this.coplanarPoint(up).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},uo=new Os,yf=new z,Ta=class{constructor(e=new Fs,n=new Fs,i=new Fs,s=new Fs,r=new Fs,o=new Fs){this.planes=[e,n,i,s,r,o]}set(e,n,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(n),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=Us){let i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],f=s[5],h=s[6],u=s[7],d=s[8],p=s[9],g=s[10],v=s[11],m=s[12],M=s[13],y=s[14],x=s[15];if(i[0].setComponents(l-r,u-c,v-d,x-m).normalize(),i[1].setComponents(l+r,u+c,v+d,x+m).normalize(),i[2].setComponents(l+o,u+f,v+p,x+M).normalize(),i[3].setComponents(l-o,u-f,v-p,x-M).normalize(),i[4].setComponents(l-a,u-h,v-g,x-y).normalize(),n===Us)i[5].setComponents(l+a,u+h,v+g,x+y).normalize();else if(n===Rl)i[5].setComponents(a,h,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),uo.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),uo.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(uo)}intersectsSprite(e){return uo.center.set(0,0,0),uo.radius=.7071067811865476,uo.applyMatrix4(e.matrixWorld),this.intersectsSphere(uo)}intersectsSphere(e){let n=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(n[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let n=this.planes;for(let i=0;i<6;i++){let s=n[i];if(yf.x=s.normal.x>0?e.max.x:e.min.x,yf.y=s.normal.y>0?e.max.y:e.min.y,yf.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(yf)<0)return!1}return!0}containsPoint(e){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ts=class extends zs{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ct(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Vf=new z,Hf=new z,Ng=new an,Ml=new go,_f=new Os,dp=new z,Og=new z,yo=class extends Dn{constructor(e=new Wt,n=new ts){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let n=e.attributes.position,i=[0];for(let s=1,r=n.count;s<r;s++)Vf.fromBufferAttribute(n,s-1),Hf.fromBufferAttribute(n,s),i[s]=i[s-1],i[s]+=Vf.distanceTo(Hf);e.setAttribute("lineDistance",new wt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,n){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),_f.copy(i.boundingSphere),_f.applyMatrix4(s),_f.radius+=r,e.ray.intersectsSphere(_f)===!1)return;Ng.copy(s).invert(),Ml.copy(e.ray).applyMatrix4(Ng);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,f=i.index,u=i.attributes.position;if(f!==null){let d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let g=d,v=p-1;g<v;g+=c){let m=f.getX(g),M=f.getX(g+1),y=Mf(this,e,Ml,l,m,M,g);y&&n.push(y)}if(this.isLineLoop){let g=f.getX(p-1),v=f.getX(d),m=Mf(this,e,Ml,l,g,v,p-1);m&&n.push(m)}}else{let d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let g=d,v=p-1;g<v;g+=c){let m=Mf(this,e,Ml,l,g,g+1,g);m&&n.push(m)}if(this.isLineLoop){let g=Mf(this,e,Ml,l,p-1,d,p-1);g&&n.push(g)}}}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Mf(t,e,n,i,s,r,o){let a=t.geometry.attributes.position;if(Vf.fromBufferAttribute(a,s),Hf.fromBufferAttribute(a,r),n.distanceSqToSegment(Vf,Hf,dp,Og)>i)return;dp.applyMatrix4(t.matrixWorld);let c=e.ray.origin.distanceTo(dp);if(!(c<e.near||c>e.far))return{distance:c,point:Og.clone().applyMatrix4(t.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:t}}var zg=new z,Vg=new z,_o=class extends yo{constructor(e,n){super(e,n),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let n=e.attributes.position,i=[];for(let s=0,r=n.count;s<r;s+=2)zg.fromBufferAttribute(n,s),Vg.fromBufferAttribute(n,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+zg.distanceTo(Vg);e.setAttribute("lineDistance",new wt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Fl=class extends yo{constructor(e,n){super(e,n),this.isLineLoop=!0,this.type="LineLoop"}},Gf=class extends zs{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ct(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Hg=new an,Tp=new go,bf=new Os,Sf=new z,Ul=class extends Dn{constructor(e=new Wt,n=new Gf){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,n){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),bf.copy(i.boundingSphere),bf.applyMatrix4(s),bf.radius+=r,e.ray.intersectsSphere(bf)===!1)return;Hg.copy(s).invert(),Tp.copy(e.ray).applyMatrix4(Hg);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,h=i.attributes.position;if(c!==null){let u=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=u,g=d;p<g;p++){let v=c.getX(p);Sf.fromBufferAttribute(h,v),Gg(Sf,v,l,s,e,n,this)}}else{let u=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let p=u,g=d;p<g;p++)Sf.fromBufferAttribute(h,p),Gg(Sf,p,l,s,e,n,this)}}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Gg(t,e,n,i,s,r,o){let a=Tp.distanceSqToPoint(t);if(a<n){let l=new z;Tp.closestPointToPoint(t,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var ni=class extends Mi{constructor(e,n,i,s,r,o,a,l,c){super(e,n,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Bl=class extends Mi{constructor(e,n,i=Br,s,r,o,a=Li,l=Li,c,f=xa){if(f!==xa&&f!==ka)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super(null,s,r,o,a,l,f,i,c),this.isDepthTexture=!0,this.image={width:e,height:n},this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ma(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let n=super.toJSON(e);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}};var hr=class t extends Wt{constructor(e=1,n=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let f=[],h=[],u=[],d=[],p=0,g=[],v=i/2,m=0;M(),o===!1&&(e>0&&y(!0),n>0&&y(!1)),this.setIndex(f),this.setAttribute("position",new wt(h,3)),this.setAttribute("normal",new wt(u,3)),this.setAttribute("uv",new wt(d,2));function M(){let x=new z,E=new z,A=0,b=(n-e)/i;for(let w=0;w<=r;w++){let _=[],S=w/r,P=S*(n-e)+e;for(let F=0;F<=s;F++){let k=F/s,L=k*l+a,B=Math.sin(L),W=Math.cos(L);E.x=P*B,E.y=-S*i+v,E.z=P*W,h.push(E.x,E.y,E.z),x.set(B,b,W).normalize(),u.push(x.x,x.y,x.z),d.push(k,1-S),_.push(p++)}g.push(_)}for(let w=0;w<s;w++)for(let _=0;_<r;_++){let S=g[_][w],P=g[_+1][w],F=g[_+1][w+1],k=g[_][w+1];(e>0||_!==0)&&(f.push(S,P,k),A+=3),(n>0||_!==r-1)&&(f.push(P,F,k),A+=3)}c.addGroup(m,A,0),m+=A}function y(x){let E=p,A=new Oe,b=new z,w=0,_=x===!0?e:n,S=x===!0?1:-1;for(let F=1;F<=s;F++)h.push(0,v*S,0),u.push(0,S,0),d.push(.5,.5),p++;let P=p;for(let F=0;F<=s;F++){let L=F/s*l+a,B=Math.cos(L),W=Math.sin(L);b.x=_*W,b.y=v*S,b.z=_*B,h.push(b.x,b.y,b.z),u.push(0,S,0),A.x=B*.5+.5,A.y=W*.5*S+.5,d.push(A.x,A.y),p++}for(let F=0;F<s;F++){let k=E+F,L=P+F;x===!0?f.push(L,L+1,k):f.push(L+1,L,k),w+=3}c.addGroup(m,w,x===!0?1:2),m+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Nl=class t extends hr{constructor(e=1,n=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,n,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new t(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Wf=class t extends Wt{constructor(e=[],n=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:n,radius:i,detail:s};let r=[],o=[];a(s),c(i),f(),this.setAttribute("position",new wt(r,3)),this.setAttribute("normal",new wt(r.slice(),3)),this.setAttribute("uv",new wt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let y=new z,x=new z,E=new z;for(let A=0;A<n.length;A+=3)d(n[A+0],y),d(n[A+1],x),d(n[A+2],E),l(y,x,E,M)}function l(M,y,x,E){let A=E+1,b=[];for(let w=0;w<=A;w++){b[w]=[];let _=M.clone().lerp(x,w/A),S=y.clone().lerp(x,w/A),P=A-w;for(let F=0;F<=P;F++)F===0&&w===A?b[w][F]=_:b[w][F]=_.clone().lerp(S,F/P)}for(let w=0;w<A;w++)for(let _=0;_<2*(A-w)-1;_++){let S=Math.floor(_/2);_%2===0?(u(b[w][S+1]),u(b[w+1][S]),u(b[w][S])):(u(b[w][S+1]),u(b[w+1][S+1]),u(b[w+1][S]))}}function c(M){let y=new z;for(let x=0;x<r.length;x+=3)y.x=r[x+0],y.y=r[x+1],y.z=r[x+2],y.normalize().multiplyScalar(M),r[x+0]=y.x,r[x+1]=y.y,r[x+2]=y.z}function f(){let M=new z;for(let y=0;y<r.length;y+=3){M.x=r[y+0],M.y=r[y+1],M.z=r[y+2];let x=v(M)/2/Math.PI+.5,E=m(M)/Math.PI+.5;o.push(x,1-E)}p(),h()}function h(){for(let M=0;M<o.length;M+=6){let y=o[M+0],x=o[M+2],E=o[M+4],A=Math.max(y,x,E),b=Math.min(y,x,E);A>.9&&b<.1&&(y<.2&&(o[M+0]+=1),x<.2&&(o[M+2]+=1),E<.2&&(o[M+4]+=1))}}function u(M){r.push(M.x,M.y,M.z)}function d(M,y){let x=M*3;y.x=e[x+0],y.y=e[x+1],y.z=e[x+2]}function p(){let M=new z,y=new z,x=new z,E=new z,A=new Oe,b=new Oe,w=new Oe;for(let _=0,S=0;_<r.length;_+=9,S+=6){M.set(r[_+0],r[_+1],r[_+2]),y.set(r[_+3],r[_+4],r[_+5]),x.set(r[_+6],r[_+7],r[_+8]),A.set(o[S+0],o[S+1]),b.set(o[S+2],o[S+3]),w.set(o[S+4],o[S+5]),E.copy(M).add(y).add(x).divideScalar(3);let P=v(E);g(A,S+0,M,P),g(b,S+2,y,P),g(w,S+4,x,P)}}function g(M,y,x,E){E<0&&M.x===1&&(o[y]=M.x-1),x.x===0&&x.z===0&&(o[y]=E/2/Math.PI+.5)}function v(M){return Math.atan2(M.z,-M.x)}function m(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.vertices,e.indices,e.radius,e.details)}};var wf=new z,Tf=new z,pp=new z,Af=new or,Ol=class extends Wt{constructor(e=null,n=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:n},e!==null){let s=Math.pow(10,4),r=Math.cos(ga*n),o=e.getIndex(),a=e.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],f=["a","b","c"],h=new Array(3),u={},d=[];for(let p=0;p<l;p+=3){o?(c[0]=o.getX(p),c[1]=o.getX(p+1),c[2]=o.getX(p+2)):(c[0]=p,c[1]=p+1,c[2]=p+2);let{a:g,b:v,c:m}=Af;if(g.fromBufferAttribute(a,c[0]),v.fromBufferAttribute(a,c[1]),m.fromBufferAttribute(a,c[2]),Af.getNormal(pp),h[0]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,h[1]=`${Math.round(v.x*s)},${Math.round(v.y*s)},${Math.round(v.z*s)}`,h[2]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let M=0;M<3;M++){let y=(M+1)%3,x=h[M],E=h[y],A=Af[f[M]],b=Af[f[y]],w=`${x}_${E}`,_=`${E}_${x}`;_ in u&&u[_]?(pp.dot(u[_].normal)<=r&&(d.push(A.x,A.y,A.z),d.push(b.x,b.y,b.z)),u[_]=null):w in u||(u[w]={index0:c[M],index1:c[y],normal:pp.clone()})}}for(let p in u)if(u[p]){let{index0:g,index1:v}=u[p];wf.fromBufferAttribute(a,g),Tf.fromBufferAttribute(a,v),d.push(wf.x,wf.y,wf.z),d.push(Tf.x,Tf.y,Tf.z)}this.setAttribute("position",new wt(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Wi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,n){let i=this.getUtoTmapping(e);return this.getPoint(i,n)}getPoints(e=5){let n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return n}getSpacedPoints(e=5){let n=[];for(let i=0;i<=e;i++)n.push(this.getPointAt(i/e));return n}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let n=[],i,s=this.getPoint(0),r=0;n.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),n.push(r),s=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,n=null){let i=this.getLengths(),s=0,r=i.length,o;n?o=n:o=e*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let f=i[s],u=i[s+1]-f,d=(o-f)/u;return(s+d)/(r-1)}getTangent(e,n){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=n||(o.isVector2?new Oe:new z);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,n){let i=this.getUtoTmapping(e);return this.getTangent(i,n)}computeFrenetFrames(e,n=!1){let i=new z,s=[],r=[],o=[],a=new z,l=new an;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new z)}r[0]=new z,o[0]=new z;let c=Number.MAX_VALUE,f=Math.abs(s[0].x),h=Math.abs(s[0].y),u=Math.abs(s[0].z);f<=c&&(c=f,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),u<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Vt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(n===!0){let d=Math.acos(Vt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Aa=class extends Wi{constructor(e=0,n=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=n,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,n=new Oe){let i=n,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let f=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*f-d*h+this.aX,c=u*h+d*f+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Xf=class extends Aa{constructor(e,n,i,s,r,o){super(e,n,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Qp(){let t=0,e=0,n=0,i=0;function s(r,o,a,l){t=r,e=a,n=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,f,h){let u=(o-r)/c-(a-r)/(c+f)+(a-o)/f,d=(a-o)/f-(l-o)/(f+h)+(l-a)/h;u*=f,d*=f,s(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return t+e*r+n*o+i*a}}}var Ef=new z,mp=new Qp,gp=new Qp,vp=new Qp,Ea=class extends Wi{constructor(e=[],n=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=n,this.curveType=i,this.tension=s}getPoint(e,n=new z){let i=n,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,f;this.closed||a>0?c=s[(a-1)%r]:(Ef.subVectors(s[0],s[1]).add(s[0]),c=Ef);let h=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?f=s[(a+2)%r]:(Ef.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=Ef),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(h),d),g=Math.pow(h.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d);g<1e-4&&(g=1),p<1e-4&&(p=g),v<1e-4&&(v=g),mp.initNonuniformCatmullRom(c.x,h.x,u.x,f.x,p,g,v),gp.initNonuniformCatmullRom(c.y,h.y,u.y,f.y,p,g,v),vp.initNonuniformCatmullRom(c.z,h.z,u.z,f.z,p,g,v)}else this.curveType==="catmullrom"&&(mp.initCatmullRom(c.x,h.x,u.x,f.x,this.tension),gp.initCatmullRom(c.y,h.y,u.y,f.y,this.tension),vp.initCatmullRom(c.z,h.z,u.z,f.z,this.tension));return i.set(mp.calc(l),gp.calc(l),vp.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let s=e.points[n];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){let s=this.points[n];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let s=e.points[n];this.points.push(new z().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Wg(t,e,n,i,s){let r=(i-e)*.5,o=(s-n)*.5,a=t*t,l=t*a;return(2*n-2*i+r+o)*l+(-3*n+3*i-2*r-o)*a+r*t+n}function k_(t,e){let n=1-t;return n*n*e}function F_(t,e){return 2*(1-t)*t*e}function U_(t,e){return t*t*e}function Tl(t,e,n,i){return k_(t,e)+F_(t,n)+U_(t,i)}function B_(t,e){let n=1-t;return n*n*n*e}function N_(t,e){let n=1-t;return 3*n*n*t*e}function O_(t,e){return 3*(1-t)*t*t*e}function z_(t,e){return t*t*t*e}function Al(t,e,n,i,s){return B_(t,e)+N_(t,n)+O_(t,i)+z_(t,s)}var zl=class extends Wi{constructor(e=new Oe,n=new Oe,i=new Oe,s=new Oe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=n,this.v2=i,this.v3=s}getPoint(e,n=new Oe){let i=n,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Al(e,s.x,r.x,o.x,a.x),Al(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},qf=class extends Wi{constructor(e=new z,n=new z,i=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=n,this.v2=i,this.v3=s}getPoint(e,n=new z){let i=n,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Al(e,s.x,r.x,o.x,a.x),Al(e,s.y,r.y,o.y,a.y),Al(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Vl=class extends Wi{constructor(e=new Oe,n=new Oe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=n}getPoint(e,n=new Oe){let i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new Oe){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Yf=class extends Wi{constructor(e=new z,n=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=n}getPoint(e,n=new z){let i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new z){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Hl=class extends Wi{constructor(e=new Oe,n=new Oe,i=new Oe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new Oe){let i=n,s=this.v0,r=this.v1,o=this.v2;return i.set(Tl(e,s.x,r.x,o.x),Tl(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Gl=class extends Wi{constructor(e=new z,n=new z,i=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new z){let i=n,s=this.v0,r=this.v1,o=this.v2;return i.set(Tl(e,s.x,r.x,o.x),Tl(e,s.y,r.y,o.y),Tl(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wl=class extends Wi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,n=new Oe){let i=n,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],f=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return i.set(Wg(a,l.x,c.x,f.x,h.x),Wg(a,l.y,c.y,f.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let s=e.points[n];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){let s=this.points[n];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let s=e.points[n];this.points.push(new Oe().fromArray(s))}return this}},$f=Object.freeze({__proto__:null,ArcCurve:Xf,CatmullRomCurve3:Ea,CubicBezierCurve:zl,CubicBezierCurve3:qf,EllipseCurve:Aa,LineCurve:Vl,LineCurve3:Yf,QuadraticBezierCurve:Hl,QuadraticBezierCurve3:Gl,SplineCurve:Wl}),Kf=class extends Wi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),n=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(n)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new $f[i](n,e))}return this}getPoint(e,n){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,n)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],n=0;for(let i=0,s=this.curves.length;i<s;i++)n+=this.curves[i].getLength(),e.push(n);return this.cacheLengths=e,e}getSpacedPoints(e=40){let n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return this.autoClose&&n.push(n[0]),n}getPoints(e=12){let n=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let f=l[c];i&&i.equals(f)||(n.push(f),i=f)}}return this.autoClose&&n.length>1&&!n[n.length-1].equals(n[0])&&n.push(n[0]),n}copy(e){super.copy(e),this.curves=[];for(let n=0,i=e.curves.length;n<i;n++){let s=e.curves[n];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let n=0,i=this.curves.length;n<i;n++){let s=this.curves[n];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let n=0,i=e.curves.length;n<i;n++){let s=e.curves[n];this.curves.push(new $f[s.type]().fromJSON(s))}return this}},Xl=class extends Kf{constructor(e){super(),this.type="Path",this.currentPoint=new Oe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let n=1,i=e.length;n<i;n++)this.lineTo(e[n].x,e[n].y);return this}moveTo(e,n){return this.currentPoint.set(e,n),this}lineTo(e,n){let i=new Vl(this.currentPoint.clone(),new Oe(e,n));return this.curves.push(i),this.currentPoint.set(e,n),this}quadraticCurveTo(e,n,i,s){let r=new Hl(this.currentPoint.clone(),new Oe(e,n),new Oe(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,n,i,s,r,o){let a=new zl(this.currentPoint.clone(),new Oe(e,n),new Oe(i,s),new Oe(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let n=[this.currentPoint.clone()].concat(e),i=new Wl(n);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,n,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,n+l,i,s,r,o),this}absarc(e,n,i,s,r,o){return this.absellipse(e,n,i,i,s,r,o),this}ellipse(e,n,i,s,r,o,a,l){let c=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(e+c,n+f,i,s,r,o,a,l),this}absellipse(e,n,i,s,r,o,a,l){let c=new Aa(e,n,i,s,r,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let f=c.getPoint(1);return this.currentPoint.copy(f),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Xi=class extends Xl{constructor(e){super(e),this.uuid=Eo(),this.type="Shape",this.holes=[]}getPointsHoles(e){let n=[];for(let i=0,s=this.holes.length;i<s;i++)n[i]=this.holes[i].getPoints(e);return n}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let n=0,i=e.holes.length;n<i;n++){let s=e.holes[n];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let n=0,i=this.holes.length;n<i;n++){let s=this.holes[n];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let n=0,i=e.holes.length;n<i;n++){let s=e.holes[n];this.holes.push(new Xl().fromJSON(s))}return this}};function V_(t,e,n=2){let i=e&&e.length,s=i?e[0]*n:t.length,r=F1(t,0,s,n,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=q_(t,e,r,n)),t.length>80*n){a=1/0,l=1/0;let f=-1/0,h=-1/0;for(let u=n;u<s;u+=n){let d=t[u],p=t[u+1];d<a&&(a=d),p<l&&(l=p),d>f&&(f=d),p>h&&(h=p)}c=Math.max(f-a,h-l),c=c!==0?32767/c:0}return ql(r,o,n,a,l,c,0),o}function F1(t,e,n,i,s){let r;if(s===iM(t,e,n,i)>0)for(let o=e;o<n;o+=i)r=Xg(o/i|0,t[o],t[o+1],r);else for(let o=n-i;o>=e;o-=i)r=Xg(o/i|0,t[o],t[o+1],r);return r&&Ca(r,r.next)&&($l(r),r=r.next),r}function Mo(t,e){if(!t)return t;e||(e=t);let n=t,i;do if(i=!1,!n.steiner&&(Ca(n,n.next)||Fn(n.prev,n,n.next)===0)){if($l(n),n=e=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==e);return e}function ql(t,e,n,i,s,r,o){if(!t)return;!o&&r&&j_(t,i,s,r);let a=t;for(;t.prev!==t.next;){let l=t.prev,c=t.next;if(r?G_(t,i,s,r):H_(t)){e.push(l.i,t.i,c.i),$l(t),t=c.next,a=c.next;continue}if(t=c,t===a){o?o===1?(t=W_(Mo(t),e),ql(t,e,n,i,s,r,2)):o===2&&X_(t,e,n,i,s,r):ql(Mo(t),e,n,i,s,r,1);break}}}function H_(t){let e=t.prev,n=t,i=t.next;if(Fn(e,n,i)>=0)return!1;let s=e.x,r=n.x,o=i.x,a=e.y,l=n.y,c=i.y,f=Math.min(s,r,o),h=Math.min(a,l,c),u=Math.max(s,r,o),d=Math.max(a,l,c),p=i.next;for(;p!==e;){if(p.x>=f&&p.x<=u&&p.y>=h&&p.y<=d&&Sl(s,a,r,l,o,c,p.x,p.y)&&Fn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function G_(t,e,n,i){let s=t.prev,r=t,o=t.next;if(Fn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,f=s.y,h=r.y,u=o.y,d=Math.min(a,l,c),p=Math.min(f,h,u),g=Math.max(a,l,c),v=Math.max(f,h,u),m=Ap(d,p,e,n,i),M=Ap(g,v,e,n,i),y=t.prevZ,x=t.nextZ;for(;y&&y.z>=m&&x&&x.z<=M;){if(y.x>=d&&y.x<=g&&y.y>=p&&y.y<=v&&y!==s&&y!==o&&Sl(a,f,l,h,c,u,y.x,y.y)&&Fn(y.prev,y,y.next)>=0||(y=y.prevZ,x.x>=d&&x.x<=g&&x.y>=p&&x.y<=v&&x!==s&&x!==o&&Sl(a,f,l,h,c,u,x.x,x.y)&&Fn(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;y&&y.z>=m;){if(y.x>=d&&y.x<=g&&y.y>=p&&y.y<=v&&y!==s&&y!==o&&Sl(a,f,l,h,c,u,y.x,y.y)&&Fn(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;x&&x.z<=M;){if(x.x>=d&&x.x<=g&&x.y>=p&&x.y<=v&&x!==s&&x!==o&&Sl(a,f,l,h,c,u,x.x,x.y)&&Fn(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function W_(t,e){let n=t;do{let i=n.prev,s=n.next.next;!Ca(i,s)&&B1(i,n,n.next,s)&&Yl(i,s)&&Yl(s,i)&&(e.push(i.i,n.i,s.i),$l(n),$l(n.next),n=t=s),n=n.next}while(n!==t);return Mo(n)}function X_(t,e,n,i,s,r){let o=t;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&eM(o,a)){let l=N1(o,a);o=Mo(o,o.next),l=Mo(l,l.next),ql(o,e,n,i,s,r,0),ql(l,e,n,i,s,r,0);return}a=a.next}o=o.next}while(o!==t)}function q_(t,e,n,i){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*i,l=r<o-1?e[r+1]*i:t.length,c=F1(t,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Q_(c))}s.sort(Y_);for(let r=0;r<s.length;r++)n=$_(s[r],n);return n}function Y_(t,e){let n=t.x-e.x;if(n===0&&(n=t.y-e.y,n===0)){let i=(t.next.y-t.y)/(t.next.x-t.x),s=(e.next.y-e.y)/(e.next.x-e.x);n=i-s}return n}function $_(t,e){let n=K_(t,e);if(!n)return e;let i=N1(n,t);return Mo(i,i.next),Mo(n,n.next)}function K_(t,e){let n=e,i=t.x,s=t.y,r=-1/0,o;if(Ca(t,n))return n;do{if(Ca(t,n.next))return n.next;if(s<=n.y&&s>=n.next.y&&n.next.y!==n.y){let h=n.x+(s-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(h<=i&&h>r&&(r=h,o=n.x<n.next.x?n:n.next,h===i))return o}n=n.next}while(n!==e);if(!o)return null;let a=o,l=o.x,c=o.y,f=1/0;n=o;do{if(i>=n.x&&n.x>=l&&i!==n.x&&U1(s<c?i:r,s,l,c,s<c?r:i,s,n.x,n.y)){let h=Math.abs(s-n.y)/(i-n.x);Yl(n,t)&&(h<f||h===f&&(n.x>o.x||n.x===o.x&&Z_(o,n)))&&(o=n,f=h)}n=n.next}while(n!==a);return o}function Z_(t,e){return Fn(t.prev,t,e.prev)<0&&Fn(e.next,t,t.next)<0}function j_(t,e,n,i){let s=t;do s.z===0&&(s.z=Ap(s.x,s.y,e,n,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==t);s.prevZ.nextZ=null,s.prevZ=null,J_(s)}function J_(t){let e,n=1;do{let i=t,s;t=null;let r=null;for(e=0;i;){e++;let o=i,a=0;for(let c=0;c<n&&(a++,o=o.nextZ,!!o);c++);let l=n;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:t=s,s.prevZ=r,r=s;i=o}r.nextZ=null,n*=2}while(e>1);return t}function Ap(t,e,n,i,s){return t=(t-n)*s|0,e=(e-i)*s|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t|e<<1}function Q_(t){let e=t,n=t;do(e.x<n.x||e.x===n.x&&e.y<n.y)&&(n=e),e=e.next;while(e!==t);return n}function U1(t,e,n,i,s,r,o,a){return(s-o)*(e-a)>=(t-o)*(r-a)&&(t-o)*(i-a)>=(n-o)*(e-a)&&(n-o)*(r-a)>=(s-o)*(i-a)}function Sl(t,e,n,i,s,r,o,a){return!(t===o&&e===a)&&U1(t,e,n,i,s,r,o,a)}function eM(t,e){return t.next.i!==e.i&&t.prev.i!==e.i&&!tM(t,e)&&(Yl(t,e)&&Yl(e,t)&&nM(t,e)&&(Fn(t.prev,t,e.prev)||Fn(t,e.prev,e))||Ca(t,e)&&Fn(t.prev,t,t.next)>0&&Fn(e.prev,e,e.next)>0)}function Fn(t,e,n){return(e.y-t.y)*(n.x-e.x)-(e.x-t.x)*(n.y-e.y)}function Ca(t,e){return t.x===e.x&&t.y===e.y}function B1(t,e,n,i){let s=Rf(Fn(t,e,n)),r=Rf(Fn(t,e,i)),o=Rf(Fn(n,i,t)),a=Rf(Fn(n,i,e));return!!(s!==r&&o!==a||s===0&&Cf(t,n,e)||r===0&&Cf(t,i,e)||o===0&&Cf(n,t,i)||a===0&&Cf(n,e,i))}function Cf(t,e,n){return e.x<=Math.max(t.x,n.x)&&e.x>=Math.min(t.x,n.x)&&e.y<=Math.max(t.y,n.y)&&e.y>=Math.min(t.y,n.y)}function Rf(t){return t>0?1:t<0?-1:0}function tM(t,e){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==e.i&&n.next.i!==e.i&&B1(n,n.next,t,e))return!0;n=n.next}while(n!==t);return!1}function Yl(t,e){return Fn(t.prev,t,t.next)<0?Fn(t,e,t.next)>=0&&Fn(t,t.prev,e)>=0:Fn(t,e,t.prev)<0||Fn(t,t.next,e)<0}function nM(t,e){let n=t,i=!1,s=(t.x+e.x)/2,r=(t.y+e.y)/2;do n.y>r!=n.next.y>r&&n.next.y!==n.y&&s<(n.next.x-n.x)*(r-n.y)/(n.next.y-n.y)+n.x&&(i=!i),n=n.next;while(n!==t);return i}function N1(t,e){let n=Ep(t.i,t.x,t.y),i=Ep(e.i,e.x,e.y),s=t.next,r=e.prev;return t.next=e,e.prev=t,n.next=s,s.prev=n,i.next=n,n.prev=i,r.next=i,i.prev=r,i}function Xg(t,e,n,i){let s=Ep(t,e,n);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function $l(t){t.next.prev=t.prev,t.prev.next=t.next,t.prevZ&&(t.prevZ.nextZ=t.nextZ),t.nextZ&&(t.nextZ.prevZ=t.prevZ)}function Ep(t,e,n){return{i:t,x:e,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function iM(t,e,n,i){let s=0;for(let r=e,o=n-i;r<n;r+=i)s+=(t[o]-t[r])*(t[r+1]+t[o+1]),o=r;return s}var Cp=class{static triangulate(e,n,i=2){return V_(e,n,i)}},Bs=class t{static area(e){let n=e.length,i=0;for(let s=n-1,r=0;r<n;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return t.area(e)<0}static triangulateShape(e,n){let i=[],s=[],r=[];qg(e),Yg(i,e);let o=e.length;n.forEach(qg);for(let l=0;l<n.length;l++)s.push(o),o+=n[l].length,Yg(i,n[l]);let a=Cp.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function qg(t){let e=t.length;e>2&&t[e-1].equals(t[0])&&t.pop()}function Yg(t,e){for(let n=0;n<e.length;n++)t.push(e[n].x),t.push(e[n].y)}var ur=class t extends Wt{constructor(e=new Xi([new Oe(.5,.5),new Oe(-.5,.5),new Oe(-.5,-.5),new Oe(.5,-.5)]),n={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:n},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new wt(s,3)),this.setAttribute("uv",new wt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=n.curveSegments!==void 0?n.curveSegments:12,f=n.steps!==void 0?n.steps:1,h=n.depth!==void 0?n.depth:1,u=n.bevelEnabled!==void 0?n.bevelEnabled:!0,d=n.bevelThickness!==void 0?n.bevelThickness:.2,p=n.bevelSize!==void 0?n.bevelSize:d-.1,g=n.bevelOffset!==void 0?n.bevelOffset:0,v=n.bevelSegments!==void 0?n.bevelSegments:3,m=n.extrudePath,M=n.UVGenerator!==void 0?n.UVGenerator:sM,y,x=!1,E,A,b,w;m&&(y=m.getSpacedPoints(f),x=!0,u=!1,E=m.computeFrenetFrames(f,!1),A=new z,b=new z,w=new z),u||(v=0,d=0,p=0,g=0);let _=a.extractPoints(c),S=_.shape,P=_.holes;if(!Bs.isClockWise(S)){S=S.reverse();for(let R=0,$=P.length;R<$;R++){let se=P[R];Bs.isClockWise(se)&&(P[R]=se.reverse())}}function k(R){let se=10000000000000001e-36,re=R[0];for(let ne=1;ne<=R.length;ne++){let Ve=ne%R.length,ie=R[Ve],I=ie.x-re.x,C=ie.y-re.y,Z=I*I+C*C,me=Math.max(Math.abs(ie.x),Math.abs(ie.y),Math.abs(re.x),Math.abs(re.y)),ge=se*me*me;if(Z<=ge){R.splice(Ve,1),ne--;continue}re=ie}}k(S),P.forEach(k);let L=P.length,B=S;for(let R=0;R<L;R++){let $=P[R];S=S.concat($)}function W(R,$,se){return $||console.error("THREE.ExtrudeGeometry: vec does not exist"),R.clone().addScaledVector($,se)}let ee=S.length;function q(R,$,se){let re,ne,Ve,ie=R.x-$.x,I=R.y-$.y,C=se.x-R.x,Z=se.y-R.y,me=ie*ie+I*I,ge=ie*Z-I*C;if(Math.abs(ge)>Number.EPSILON){let oe=Math.sqrt(me),Je=Math.sqrt(C*C+Z*Z),He=$.x-I/oe,nt=$.y+ie/oe,at=se.x-Z/Je,Ee=se.y+C/Je,et=((at-He)*Z-(Ee-nt)*C)/(ie*Z-I*C);re=He+ie*et-R.x,ne=nt+I*et-R.y;let ut=re*re+ne*ne;if(ut<=2)return new Oe(re,ne);Ve=Math.sqrt(ut/2)}else{let oe=!1;ie>Number.EPSILON?C>Number.EPSILON&&(oe=!0):ie<-Number.EPSILON?C<-Number.EPSILON&&(oe=!0):Math.sign(I)===Math.sign(Z)&&(oe=!0),oe?(re=-I,ne=ie,Ve=Math.sqrt(me)):(re=ie,ne=I,Ve=Math.sqrt(me/2))}return new Oe(re/Ve,ne/Ve)}let le=[];for(let R=0,$=B.length,se=$-1,re=R+1;R<$;R++,se++,re++)se===$&&(se=0),re===$&&(re=0),le[R]=q(B[R],B[se],B[re]);let _e=[],Se,Ne=le.concat();for(let R=0,$=L;R<$;R++){let se=P[R];Se=[];for(let re=0,ne=se.length,Ve=ne-1,ie=re+1;re<ne;re++,Ve++,ie++)Ve===ne&&(Ve=0),ie===ne&&(ie=0),Se[re]=q(se[re],se[Ve],se[ie]);_e.push(Se),Ne=Ne.concat(Se)}let We;if(v===0)We=Bs.triangulateShape(B,P);else{let R=[],$=[];for(let se=0;se<v;se++){let re=se/v,ne=d*Math.cos(re*Math.PI/2),Ve=p*Math.sin(re*Math.PI/2)+g;for(let ie=0,I=B.length;ie<I;ie++){let C=W(B[ie],le[ie],Ve);ke(C.x,C.y,-ne),re===0&&R.push(C)}for(let ie=0,I=L;ie<I;ie++){let C=P[ie];Se=_e[ie];let Z=[];for(let me=0,ge=C.length;me<ge;me++){let oe=W(C[me],Se[me],Ve);ke(oe.x,oe.y,-ne),re===0&&Z.push(oe)}re===0&&$.push(Z)}}We=Bs.triangulateShape(R,$)}let fe=We.length,ye=p+g;for(let R=0;R<ee;R++){let $=u?W(S[R],Ne[R],ye):S[R];x?(b.copy(E.normals[0]).multiplyScalar($.x),A.copy(E.binormals[0]).multiplyScalar($.y),w.copy(y[0]).add(b).add(A),ke(w.x,w.y,w.z)):ke($.x,$.y,0)}for(let R=1;R<=f;R++)for(let $=0;$<ee;$++){let se=u?W(S[$],Ne[$],ye):S[$];x?(b.copy(E.normals[R]).multiplyScalar(se.x),A.copy(E.binormals[R]).multiplyScalar(se.y),w.copy(y[R]).add(b).add(A),ke(w.x,w.y,w.z)):ke(se.x,se.y,h/f*R)}for(let R=v-1;R>=0;R--){let $=R/v,se=d*Math.cos($*Math.PI/2),re=p*Math.sin($*Math.PI/2)+g;for(let ne=0,Ve=B.length;ne<Ve;ne++){let ie=W(B[ne],le[ne],re);ke(ie.x,ie.y,h+se)}for(let ne=0,Ve=P.length;ne<Ve;ne++){let ie=P[ne];Se=_e[ne];for(let I=0,C=ie.length;I<C;I++){let Z=W(ie[I],Se[I],re);x?ke(Z.x,Z.y+y[f-1].y,y[f-1].x+se):ke(Z.x,Z.y,h+se)}}}De(),Me();function De(){let R=s.length/3;if(u){let $=0,se=ee*$;for(let re=0;re<fe;re++){let ne=We[re];Ce(ne[2]+se,ne[1]+se,ne[0]+se)}$=f+v*2,se=ee*$;for(let re=0;re<fe;re++){let ne=We[re];Ce(ne[0]+se,ne[1]+se,ne[2]+se)}}else{for(let $=0;$<fe;$++){let se=We[$];Ce(se[2],se[1],se[0])}for(let $=0;$<fe;$++){let se=We[$];Ce(se[0]+ee*f,se[1]+ee*f,se[2]+ee*f)}}i.addGroup(R,s.length/3-R,0)}function Me(){let R=s.length/3,$=0;te(B,$),$+=B.length;for(let se=0,re=P.length;se<re;se++){let ne=P[se];te(ne,$),$+=ne.length}i.addGroup(R,s.length/3-R,1)}function te(R,$){let se=R.length;for(;--se>=0;){let re=se,ne=se-1;ne<0&&(ne=R.length-1);for(let Ve=0,ie=f+v*2;Ve<ie;Ve++){let I=ee*Ve,C=ee*(Ve+1),Z=$+re+I,me=$+ne+I,ge=$+ne+C,oe=$+re+C;Re(Z,me,ge,oe)}}}function ke(R,$,se){l.push(R),l.push($),l.push(se)}function Ce(R,$,se){V(R),V($),V(se);let re=s.length/3,ne=M.generateTopUV(i,s,re-3,re-2,re-1);ce(ne[0]),ce(ne[1]),ce(ne[2])}function Re(R,$,se,re){V(R),V($),V(re),V($),V(se),V(re);let ne=s.length/3,Ve=M.generateSideWallUV(i,s,ne-6,ne-3,ne-2,ne-1);ce(Ve[0]),ce(Ve[1]),ce(Ve[3]),ce(Ve[1]),ce(Ve[2]),ce(Ve[3])}function V(R){s.push(l[R*3+0]),s.push(l[R*3+1]),s.push(l[R*3+2])}function ce(R){r.push(R.x),r.push(R.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),n=this.parameters.shapes,i=this.parameters.options;return rM(n,i,e)}static fromJSON(e,n){let i=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=n[e.shapes[r]];i.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new $f[s.type]().fromJSON(s)),new t(i,e.options)}},sM={generateTopUV:function(t,e,n,i,s){let r=e[n*3],o=e[n*3+1],a=e[i*3],l=e[i*3+1],c=e[s*3],f=e[s*3+1];return[new Oe(r,o),new Oe(a,l),new Oe(c,f)]},generateSideWallUV:function(t,e,n,i,s,r){let o=e[n*3],a=e[n*3+1],l=e[n*3+2],c=e[i*3],f=e[i*3+1],h=e[i*3+2],u=e[s*3],d=e[s*3+1],p=e[s*3+2],g=e[r*3],v=e[r*3+1],m=e[r*3+2];return Math.abs(a-f)<Math.abs(o-c)?[new Oe(o,1-l),new Oe(c,1-h),new Oe(u,1-p),new Oe(g,1-m)]:[new Oe(a,1-l),new Oe(f,1-h),new Oe(d,1-p),new Oe(v,1-m)]}};function rM(t,e,n){if(n.shapes=[],Array.isArray(t))for(let i=0,s=t.length;i<s;i++){let r=t[i];n.shapes.push(r.uuid)}else n.shapes.push(t.uuid);return n.options=Object.assign({},e),e.extrudePath!==void 0&&(n.options.extrudePath=e.extrudePath.toJSON()),n}var Vs=class t extends Wf{constructor(e=1,n=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,n),this.type="OctahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new t(e.radius,e.detail)}},Zt=class t extends Wt{constructor(e=1,n=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:s};let r=e/2,o=n/2,a=Math.floor(i),l=Math.floor(s),c=a+1,f=l+1,h=e/a,u=n/l,d=[],p=[],g=[],v=[];for(let m=0;m<f;m++){let M=m*u-o;for(let y=0;y<c;y++){let x=y*h-r;p.push(x,-M,0),g.push(0,0,1),v.push(y/a),v.push(1-m/l)}}for(let m=0;m<l;m++)for(let M=0;M<a;M++){let y=M+c*m,x=M+c*(m+1),E=M+1+c*(m+1),A=M+1+c*m;d.push(y,x,A),d.push(x,E,A)}this.setIndex(d),this.setAttribute("position",new wt(p,3)),this.setAttribute("normal",new wt(g,3)),this.setAttribute("uv",new wt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.widthSegments,e.heightSegments)}},Kl=class t extends Wt{constructor(e=.5,n=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:n,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],f=[],h=e,u=(n-e)/s,d=new z,p=new Oe;for(let g=0;g<=s;g++){for(let v=0;v<=i;v++){let m=r+v/i*o;d.x=h*Math.cos(m),d.y=h*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/n+1)/2,p.y=(d.y/n+1)/2,f.push(p.x,p.y)}h+=u}for(let g=0;g<s;g++){let v=g*(i+1);for(let m=0;m<i;m++){let M=m+v,y=M,x=M+i+1,E=M+i+2,A=M+1;a.push(y,x,A),a.push(x,E,A)}}this.setIndex(a),this.setAttribute("position",new wt(l,3)),this.setAttribute("normal",new wt(c,3)),this.setAttribute("uv",new wt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Zl=class t extends Wt{constructor(e=new Xi([new Oe(0,.5),new Oe(-.5,-.5),new Oe(.5,-.5)]),n=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:n};let i=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let f=0;f<e.length;f++)c(e[f]),this.addGroup(a,l,f),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new wt(s,3)),this.setAttribute("normal",new wt(r,3)),this.setAttribute("uv",new wt(o,2));function c(f){let h=s.length/3,u=f.extractPoints(n),d=u.shape,p=u.holes;Bs.isClockWise(d)===!1&&(d=d.reverse());for(let v=0,m=p.length;v<m;v++){let M=p[v];Bs.isClockWise(M)===!0&&(p[v]=M.reverse())}let g=Bs.triangulateShape(d,p);for(let v=0,m=p.length;v<m;v++){let M=p[v];d=d.concat(M)}for(let v=0,m=d.length;v<m;v++){let M=d[v];s.push(M.x,M.y,0),r.push(0,0,1),o.push(M.x,M.y)}for(let v=0,m=g.length;v<m;v++){let M=g[v],y=M[0]+h,x=M[1]+h,E=M[2]+h;i.push(y,x,E),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),n=this.parameters.shapes;return oM(n,e)}static fromJSON(e,n){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=n[e.shapes[s]];i.push(o)}return new t(i,e.curveSegments)}};function oM(t,e){if(e.shapes=[],Array.isArray(t))for(let n=0,i=t.length;n<i;n++){let s=t[n];e.shapes.push(s.uuid)}else e.shapes.push(t.uuid);return e}var kr=class t extends Wt{constructor(e=1,n=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:n,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],c=[],f=new z,h=new z,u=new z;for(let d=0;d<=i;d++)for(let p=0;p<=s;p++){let g=p/s*r,v=d/i*Math.PI*2;h.x=(e+n*Math.cos(v))*Math.cos(g),h.y=(e+n*Math.cos(v))*Math.sin(g),h.z=n*Math.sin(v),a.push(h.x,h.y,h.z),f.x=e*Math.cos(g),f.y=e*Math.sin(g),u.subVectors(h,f).normalize(),l.push(u.x,u.y,u.z),c.push(p/s),c.push(d/i)}for(let d=1;d<=i;d++)for(let p=1;p<=s;p++){let g=(s+1)*d+p-1,v=(s+1)*(d-1)+p-1,m=(s+1)*(d-1)+p,M=(s+1)*d+p;o.push(g,v,M),o.push(v,m,M)}this.setIndex(o),this.setAttribute("position",new wt(a,3)),this.setAttribute("normal",new wt(l,3)),this.setAttribute("uv",new wt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var jl=class t extends Wt{constructor(e=new Gl(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),n=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:n,radius:i,radialSegments:s,closed:r};let o=e.computeFrenetFrames(n,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new z,l=new z,c=new Oe,f=new z,h=[],u=[],d=[],p=[];g(),this.setIndex(p),this.setAttribute("position",new wt(h,3)),this.setAttribute("normal",new wt(u,3)),this.setAttribute("uv",new wt(d,2));function g(){for(let y=0;y<n;y++)v(y);v(r===!1?n:0),M(),m()}function v(y){f=e.getPointAt(y/n,f);let x=o.normals[y],E=o.binormals[y];for(let A=0;A<=s;A++){let b=A/s*Math.PI*2,w=Math.sin(b),_=-Math.cos(b);l.x=_*x.x+w*E.x,l.y=_*x.y+w*E.y,l.z=_*x.z+w*E.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=f.x+i*l.x,a.y=f.y+i*l.y,a.z=f.z+i*l.z,h.push(a.x,a.y,a.z)}}function m(){for(let y=1;y<=n;y++)for(let x=1;x<=s;x++){let E=(s+1)*(y-1)+(x-1),A=(s+1)*y+(x-1),b=(s+1)*y+x,w=(s+1)*(y-1)+x;p.push(E,A,w),p.push(A,b,w)}}function M(){for(let y=0;y<=n;y++)for(let x=0;x<=s;x++)c.x=y/n,c.y=x/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new t(new $f[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Jl=class extends Dt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},bi=class extends zs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ct(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yp,this.normalScale=new Oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Hs=class extends bi{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Oe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Vt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(n){this.ior=(1+.4*n)/(1-.4*n)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ct(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ct(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ct(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Zf=class extends zs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},jf=class extends zs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Pf(t,e){return!t||t.constructor===e?t:typeof e.BYTES_PER_ELEMENT=="number"?new e(t):Array.prototype.slice.call(t)}function aM(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}var bo=class{constructor(e,n,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let n=this.parameterPositions,i=this._cachedIndex,s=n[i],r=n[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=n[++i],e<s)break e}o=n.length;break t}if(!(e>=r)){let a=n[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=n[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<n[a]?o=a:i=a+1}if(s=n[i],r=n[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let n=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)n[o]=i[r+o];return n}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Jf=class extends bo{constructor(e,n,i,s){super(e,n,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:_p,endingEnd:_p}}intervalChanged_(e,n,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Mp:r=e,a=2*n-i;break;case bp:r=s.length-2,a=n+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Mp:o=e,l=2*i-n;break;case bp:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=n}let c=(i-n)*.5,f=this.valueSize;this._weightPrev=c/(n-a),this._weightNext=c/(l-i),this._offsetPrev=r*f,this._offsetNext=o*f}interpolate_(e,n,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,f=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(i-n)/(s-n),g=p*p,v=g*p,m=-u*v+2*u*g-u*p,M=(1+u)*v+(-1.5-2*u)*g+(-.5+u)*p+1,y=(-1-d)*v+(1.5+d)*g+.5*p,x=d*v-d*g;for(let E=0;E!==a;++E)r[E]=m*o[f+E]+M*o[c+E]+y*o[l+E]+x*o[h+E];return r}},Qf=class extends bo{constructor(e,n,i,s){super(e,n,i,s)}interpolate_(e,n,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,f=(i-n)/(s-n),h=1-f;for(let u=0;u!==a;++u)r[u]=o[c+u]*h+o[l+u]*f;return r}},eh=class extends bo{constructor(e,n,i,s){super(e,n,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},qi=class{constructor(e,n,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Pf(n,this.TimeBufferType),this.values=Pf(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let n=e.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(e);else{i={name:e.name,times:Pf(e.times,Array),values:Pf(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new eh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Qf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Jf(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let n;switch(e){case El:n=this.InterpolantFactoryMethodDiscrete;break;case Ff:n=this.InterpolantFactoryMethodLinear;break;case If:n=this.InterpolantFactoryMethodSmooth;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return El;case this.InterpolantFactoryMethodLinear:return Ff;case this.InterpolantFactoryMethodSmooth:return If}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]+=e}return this}scale(e){if(e!==1){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]*=e}return this}trim(e,n){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>n;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&aM(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===If,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],f=e[a+1];if(c!==f&&(a!==1||c!==e[0]))if(s)l=!0;else{let h=a*i,u=h-i,d=h+i;for(let p=0;p!==i;++p){let g=n[h+p];if(g!==n[u+p]||g!==n[d+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*i,u=o*i;for(let d=0;d!==i;++d)n[u+d]=n[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)n[l+c]=n[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=n.slice(0,o*i)):(this.times=e,this.values=n),this}clone(){let e=this.times.slice(),n=this.values.slice(),i=this.constructor,s=new i(this.name,e,n);return s.createInterpolant=this.createInterpolant,s}};qi.prototype.ValueTypeName="";qi.prototype.TimeBufferType=Float32Array;qi.prototype.ValueBufferType=Float32Array;qi.prototype.DefaultInterpolation=Ff;var Fr=class extends qi{constructor(e,n,i){super(e,n,i)}};Fr.prototype.ValueTypeName="bool";Fr.prototype.ValueBufferType=Array;Fr.prototype.DefaultInterpolation=El;Fr.prototype.InterpolantFactoryMethodLinear=void 0;Fr.prototype.InterpolantFactoryMethodSmooth=void 0;var th=class extends qi{constructor(e,n,i,s){super(e,n,i,s)}};th.prototype.ValueTypeName="color";var nh=class extends qi{constructor(e,n,i,s){super(e,n,i,s)}};nh.prototype.ValueTypeName="number";var ih=class extends bo{constructor(e,n,i,s){super(e,n,i,s)}interpolate_(e,n,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-n)/(s-n),c=e*a;for(let f=c+a;c!==f;c+=4)fr.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ql=class extends qi{constructor(e,n,i,s){super(e,n,i,s)}InterpolantFactoryMethodLinear(e){return new ih(this.times,this.values,this.getValueSize(),e)}};Ql.prototype.ValueTypeName="quaternion";Ql.prototype.InterpolantFactoryMethodSmooth=void 0;var Ur=class extends qi{constructor(e,n,i){super(e,n,i)}};Ur.prototype.ValueTypeName="string";Ur.prototype.ValueBufferType=Array;Ur.prototype.DefaultInterpolation=El;Ur.prototype.InterpolantFactoryMethodLinear=void 0;Ur.prototype.InterpolantFactoryMethodSmooth=void 0;var sh=class extends qi{constructor(e,n,i,s){super(e,n,i,s)}};sh.prototype.ValueTypeName="vector";var Rp={enabled:!1,files:{},add:function(t,e){this.enabled!==!1&&(this.files[t]=e)},get:function(t){if(this.enabled!==!1)return this.files[t]},remove:function(t){delete this.files[t]},clear:function(){this.files={}}},rh=class{constructor(e,n,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=n,this.onError=i,this.itemStart=function(f){a++,r===!1&&s.onStart!==void 0&&s.onStart(f,o,a),r=!0},this.itemEnd=function(f){o++,s.onProgress!==void 0&&s.onProgress(f,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,h){return c.push(f,h),this},this.removeHandler=function(f){let h=c.indexOf(f);return h!==-1&&c.splice(h,2),this},this.getHandler=function(f){for(let h=0,u=c.length;h<u;h+=2){let d=c[h],p=c[h+1];if(d.global&&(d.lastIndex=0),d.test(f))return p}return null}}},O1=new rh,ec=class{constructor(e){this.manager=e!==void 0?e:O1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,n){let i=this;return new Promise(function(s,r){i.load(e,s,n,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};ec.DEFAULT_MATERIAL_NAME="__DEFAULT";var tc=class extends ec{constructor(e){super(e)}load(e,n,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Rp.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){n&&n(o),r.manager.itemEnd(e)},0),o;let a=_a("img");function l(){f(),Rp.add(e,this),n&&n(this),r.manager.itemEnd(e)}function c(h){f(),s&&s(h),r.manager.itemError(e),r.manager.itemEnd(e)}function f(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}};var Ra=class extends Dn{constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new ct(e),this.intensity=n}dispose(){}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,this.groundColor!==void 0&&(n.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(n.object.distance=this.distance),this.angle!==void 0&&(n.object.angle=this.angle),this.decay!==void 0&&(n.object.decay=this.decay),this.penumbra!==void 0&&(n.object.penumbra=this.penumbra),this.shadow!==void 0&&(n.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(n.object.target=this.target.uuid),n}},nc=class extends Ra{constructor(e,n,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Dn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ct(n)}copy(e,n){return super.copy(e,n),this.groundColor.copy(e.groundColor),this}},xp=new an,$g=new z,Kg=new z,oh=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Oe(512,512),this.mapType=ws,this.map=null,this.mapPass=null,this.matrix=new an,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ta,this._frameExtents=new Oe(1,1),this._viewportCount=1,this._viewports=[new on(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let n=this.camera,i=this.matrix;$g.setFromMatrixPosition(e.matrixWorld),n.position.copy($g),Kg.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(Kg),n.updateMatrixWorld(),xp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(xp),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(xp)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Zg=new an,bl=new z,yp=new z,Pp=class extends oh{constructor(){super(new oi(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Oe(4,2),this._viewportCount=6,this._viewports=[new on(2,1,1,1),new on(0,1,1,1),new on(3,1,1,1),new on(1,1,1,1),new on(3,0,1,1),new on(1,0,1,1)],this._cubeDirections=[new z(1,0,0),new z(-1,0,0),new z(0,0,1),new z(0,0,-1),new z(0,1,0),new z(0,-1,0)],this._cubeUps=[new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,0,1),new z(0,0,-1)]}updateMatrices(e,n=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),bl.setFromMatrixPosition(e.matrixWorld),i.position.copy(bl),yp.copy(i.position),yp.add(this._cubeDirections[n]),i.up.copy(this._cubeUps[n]),i.lookAt(yp),i.updateMatrixWorld(),s.makeTranslation(-bl.x,-bl.y,-bl.z),Zg.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zg)}},Pa=class extends Ra{constructor(e,n,i=0,s=2){super(e,n),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Pp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},So=class extends Dl{constructor(e=-1,n=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+n,l=s-n;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=f*this.view.offsetY,l=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}},Ip=class extends oh{constructor(){super(new So(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},wo=class extends Ra{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Dn.DEFAULT_UP),this.updateMatrix(),this.target=new Dn,this.shadow=new Ip}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ah=class extends oi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},ic=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=jg(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let n=jg();e=(n-this.oldTime)/1e3,this.oldTime=n,this.elapsedTime+=e}return e}};function jg(){return performance.now()}var em="\\[\\]\\.:\\/",lM=new RegExp("["+em+"]","g"),tm="[^"+em+"]",cM="[^"+em.replace("\\.","")+"]",fM=/((?:WC+[\/:])*)/.source.replace("WC",tm),hM=/(WCOD+)?/.source.replace("WCOD",cM),uM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",tm),dM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",tm),pM=new RegExp("^"+fM+hM+uM+dM+"$"),mM=["material","materials","bones","map"],Lp=class{constructor(e,n,i){let s=i||Cn.parseTrackName(n);this._targetGroup=e,this._bindings=e.subscribe_(n,s)}getValue(e,n){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,n)}setValue(e,n){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,n)}bind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].bind()}unbind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].unbind()}},Cn=class t{constructor(e,n,i){this.path=n,this.parsedPath=i||t.parseTrackName(n),this.node=t.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,n,i){return e&&e.isAnimationObjectGroup?new t.Composite(e,n,i):new t(e,n,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(lM,"")}static parseTrackName(e){let n=pM.exec(e);if(n===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);mM.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,n){if(n===void 0||n===""||n==="."||n===-1||n===e.name||n===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(n);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===n||a.uuid===n)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,n){e[n]=this.targetObject[this.propertyName]}_getValue_array(e,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[n++]=i[s]}_getValue_arrayElement(e,n){e[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,n){this.resolvedProperty.toArray(e,n)}_setValue_direct(e,n){this.targetObject[this.propertyName]=e[n]}_setValue_direct_setNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[n++]}_setValue_array_setNeedsUpdate(e,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,n){this.resolvedProperty[this.propertyIndex]=e[n]}_setValue_arrayElement_setNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,n){this.resolvedProperty.fromArray(e,n)}_setValue_fromArray_setNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,n){this.bind(),this.getValue(e,n)}_setValue_unbound(e,n){this.bind(),this.setValue(e,n)}bind(){let e=this.node,n=this.parsedPath,i=n.objectName,s=n.propertyName,r=n.propertyIndex;if(e||(e=t.findNode(this.rootNode,n.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=n.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===c){c=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=n.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Cn.Composite=Lp;Cn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Cn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Cn.prototype.GetterByBindingType=[Cn.prototype._getValue_direct,Cn.prototype._getValue_array,Cn.prototype._getValue_arrayElement,Cn.prototype._getValue_toArray];Cn.prototype.SetterByBindingTypeAndVersioning=[[Cn.prototype._setValue_direct,Cn.prototype._setValue_direct_setNeedsUpdate,Cn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Cn.prototype._setValue_array,Cn.prototype._setValue_array_setNeedsUpdate,Cn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Cn.prototype._setValue_arrayElement,Cn.prototype._setValue_arrayElement_setNeedsUpdate,Cn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Cn.prototype._setValue_fromArray,Cn.prototype._setValue_fromArray_setNeedsUpdate,Cn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var x4=new Float32Array(1);var Jg=new an,sc=class{constructor(e,n,i=0,s=1/0){this.ray=new go(e,n),this.near=i,this.far=s,this.camera=null,this.layers=new ba,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,n){this.ray.set(e,n)}setFromCamera(e,n){n.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(n).sub(this.ray.origin).normalize(),this.camera=n):n.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(n.near+n.far)/(n.near-n.far)).unproject(n),this.ray.direction.set(0,0,-1).transformDirection(n.matrixWorld),this.camera=n):console.error("THREE.Raycaster: Unsupported camera type: "+n.type)}setFromXRController(e){return Jg.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Jg),this}intersectObject(e,n=!0,i=[]){return Dp(e,this,i,n),i.sort(Qg),i}intersectObjects(e,n=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Dp(e[s],this,i,n);return i.sort(Qg),i}};function Qg(t,e){return t.distance-e.distance}function Dp(t,e,n,i){let s=!0;if(t.layers.test(e.layers)&&t.raycast(e,n)===!1&&(s=!1),s===!0&&i===!0){let r=t.children;for(let o=0,a=r.length;o<a;o++)Dp(r[o],e,n,!0)}}function nm(t,e,n,i){let s=gM(i);switch(n){case Gp:return t*e;case Ih:return t*e/s.components*s.byteLength;case Lh:return t*e/s.components*s.byteLength;case Xp:return t*e*2/s.components*s.byteLength;case Dh:return t*e*2/s.components*s.byteLength;case Wp:return t*e*3/s.components*s.byteLength;case Fi:return t*e*4/s.components*s.byteLength;case kh:return t*e*4/s.components*s.byteLength;case ac:case lc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case cc:case fc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Uh:case Nh:return Math.max(t,16)*Math.max(e,8)/4;case Fh:case Bh:return Math.max(t,8)*Math.max(e,8)/2;case Oh:case zh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Vh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Hh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Gh:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case Wh:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case Xh:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case qh:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case Yh:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case $h:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case Kh:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case Zh:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case jh:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case Jh:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case Qh:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case eu:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case tu:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case hc:case nu:case iu:return Math.ceil(t/4)*Math.ceil(e/4)*16;case qp:case su:return Math.ceil(t/4)*Math.ceil(e/4)*8;case ru:case ou:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function gM(t){switch(t){case ws:case zp:return{byteLength:1,components:1};case La:case Vp:case ki:return{byteLength:2,components:1};case Rh:case Ph:return{byteLength:2,components:4};case Br:case Ch:case Ts:return{byteLength:4,components:1};case Hp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"176"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="176");function cv(){let t=null,e=!1,n=null,i=null;function s(r,o){n(r,o),i=t.requestAnimationFrame(s)}return{start:function(){e!==!0&&n!==null&&(i=t.requestAnimationFrame(s),e=!0)},stop:function(){t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){n=r},setContext:function(r){t=r}}}function xM(t){let e=new WeakMap;function n(a,l){let c=a.array,f=a.usage,h=c.byteLength,u=t.createBuffer();t.bindBuffer(l,u),t.bufferData(l,c,f),a.onUploadCallback();let d;if(c instanceof Float32Array)d=t.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=t.HALF_FLOAT:d=t.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=t.SHORT;else if(c instanceof Uint32Array)d=t.UNSIGNED_INT;else if(c instanceof Int32Array)d=t.INT;else if(c instanceof Int8Array)d=t.BYTE;else if(c instanceof Uint8Array)d=t.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){let f=l.array,h=l.updateRanges;if(t.bindBuffer(c,a),h.length===0)t.bufferSubData(c,0,f);else{h.sort((d,p)=>d.start-p.start);let u=0;for(let d=1;d<h.length;d++){let p=h[u],g=h[d];g.start<=p.start+p.count+1?p.count=Math.max(p.count,g.start+g.count-p.start):(++u,h[u]=g)}h.length=u+1;for(let d=0,p=h.length;d<p;d++){let g=h[d];t.bufferSubData(c,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(t.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let f=e.get(a);(!f||f.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,n(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var yM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_M=`#ifdef USE_ALPHAHASH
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
#endif`,MM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,SM=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,TM=`#ifdef USE_AOMAP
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
#endif`,AM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,EM=`#ifdef USE_BATCHING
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
#endif`,CM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,RM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,PM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,IM=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,LM=`#ifdef USE_IRIDESCENCE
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
#endif`,DM=`#ifdef USE_BUMPMAP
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
#endif`,kM=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,FM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,UM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,BM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,NM=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,OM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,zM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,VM=`#if defined( USE_COLOR_ALPHA )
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
#endif`,HM=`#define PI 3.141592653589793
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
} // validated`,GM=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,WM=`vec3 transformedNormal = objectNormal;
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
#endif`,XM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,YM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$M=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,KM="gl_FragColor = linearToOutputTexel( gl_FragColor );",ZM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,jM=`#ifdef USE_ENVMAP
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
#endif`,JM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,QM=`#ifdef USE_ENVMAP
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
#endif`,eb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,tb=`#ifdef USE_ENVMAP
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
#endif`,nb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ib=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,rb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ob=`#ifdef USE_GRADIENTMAP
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
}`,ab=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,cb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,fb=`uniform bool receiveShadow;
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
#endif`,hb=`#ifdef USE_ENVMAP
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
#endif`,ub=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,db=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,pb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,mb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,gb=`PhysicalMaterial material;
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
#endif`,vb=`struct PhysicalMaterial {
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
}`,xb=`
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
#endif`,yb=`#if defined( RE_IndirectDiffuse )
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
#endif`,_b=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Mb=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,bb=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sb=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wb=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Tb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ab=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Eb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Cb=`#if defined( USE_POINTS_UV )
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
#endif`,Rb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Pb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ib=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Lb=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Db=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kb=`#ifdef USE_MORPHTARGETS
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
#endif`,Fb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ub=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Bb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Nb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ob=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Vb=`#ifdef USE_NORMALMAP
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
#endif`,Hb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Gb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Wb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Xb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Yb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$b=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Kb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Zb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,jb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Qb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,eS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,iS=`float getShadowMask() {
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
}`,sS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,rS=`#ifdef USE_SKINNING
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
#endif`,oS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,aS=`#ifdef USE_SKINNING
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
#endif`,lS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,cS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,fS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,uS=`#ifdef USE_TRANSMISSION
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
#endif`,dS=`#ifdef USE_TRANSMISSION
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
#endif`,pS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,xS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,yS=`uniform sampler2D t2D;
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
}`,_S=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,MS=`#ifdef ENVMAP_TYPE_CUBE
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
}`,bS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,SS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wS=`#include <common>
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
}`,TS=`#if DEPTH_PACKING == 3200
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
}`,AS=`#define DISTANCE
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
}`,ES=`#define DISTANCE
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
}`,CS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,RS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,PS=`uniform float scale;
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
}`,IS=`uniform vec3 diffuse;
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
}`,LS=`#include <common>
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
}`,DS=`uniform vec3 diffuse;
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
}`,kS=`#define LAMBERT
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
}`,FS=`#define LAMBERT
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
}`,US=`#define MATCAP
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
}`,BS=`#define MATCAP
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
}`,NS=`#define NORMAL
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
}`,OS=`#define NORMAL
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
}`,zS=`#define PHONG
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
}`,VS=`#define PHONG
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
}`,HS=`#define STANDARD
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
}`,GS=`#define STANDARD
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
}`,WS=`#define TOON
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
}`,XS=`#define TOON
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
}`,qS=`uniform float size;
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
}`,YS=`uniform vec3 diffuse;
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
}`,$S=`#include <common>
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
}`,KS=`uniform vec3 color;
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
}`,ZS=`uniform float rotation;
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
}`,jS=`uniform vec3 diffuse;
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
}`,zt={alphahash_fragment:yM,alphahash_pars_fragment:_M,alphamap_fragment:MM,alphamap_pars_fragment:bM,alphatest_fragment:SM,alphatest_pars_fragment:wM,aomap_fragment:TM,aomap_pars_fragment:AM,batching_pars_vertex:EM,batching_vertex:CM,begin_vertex:RM,beginnormal_vertex:PM,bsdfs:IM,iridescence_fragment:LM,bumpmap_pars_fragment:DM,clipping_planes_fragment:kM,clipping_planes_pars_fragment:FM,clipping_planes_pars_vertex:UM,clipping_planes_vertex:BM,color_fragment:NM,color_pars_fragment:OM,color_pars_vertex:zM,color_vertex:VM,common:HM,cube_uv_reflection_fragment:GM,defaultnormal_vertex:WM,displacementmap_pars_vertex:XM,displacementmap_vertex:qM,emissivemap_fragment:YM,emissivemap_pars_fragment:$M,colorspace_fragment:KM,colorspace_pars_fragment:ZM,envmap_fragment:jM,envmap_common_pars_fragment:JM,envmap_pars_fragment:QM,envmap_pars_vertex:eb,envmap_physical_pars_fragment:hb,envmap_vertex:tb,fog_vertex:nb,fog_pars_vertex:ib,fog_fragment:sb,fog_pars_fragment:rb,gradientmap_pars_fragment:ob,lightmap_pars_fragment:ab,lights_lambert_fragment:lb,lights_lambert_pars_fragment:cb,lights_pars_begin:fb,lights_toon_fragment:ub,lights_toon_pars_fragment:db,lights_phong_fragment:pb,lights_phong_pars_fragment:mb,lights_physical_fragment:gb,lights_physical_pars_fragment:vb,lights_fragment_begin:xb,lights_fragment_maps:yb,lights_fragment_end:_b,logdepthbuf_fragment:Mb,logdepthbuf_pars_fragment:bb,logdepthbuf_pars_vertex:Sb,logdepthbuf_vertex:wb,map_fragment:Tb,map_pars_fragment:Ab,map_particle_fragment:Eb,map_particle_pars_fragment:Cb,metalnessmap_fragment:Rb,metalnessmap_pars_fragment:Pb,morphinstance_vertex:Ib,morphcolor_vertex:Lb,morphnormal_vertex:Db,morphtarget_pars_vertex:kb,morphtarget_vertex:Fb,normal_fragment_begin:Ub,normal_fragment_maps:Bb,normal_pars_fragment:Nb,normal_pars_vertex:Ob,normal_vertex:zb,normalmap_pars_fragment:Vb,clearcoat_normal_fragment_begin:Hb,clearcoat_normal_fragment_maps:Gb,clearcoat_pars_fragment:Wb,iridescence_pars_fragment:Xb,opaque_fragment:qb,packing:Yb,premultiplied_alpha_fragment:$b,project_vertex:Kb,dithering_fragment:Zb,dithering_pars_fragment:jb,roughnessmap_fragment:Jb,roughnessmap_pars_fragment:Qb,shadowmap_pars_fragment:eS,shadowmap_pars_vertex:tS,shadowmap_vertex:nS,shadowmask_pars_fragment:iS,skinbase_vertex:sS,skinning_pars_vertex:rS,skinning_vertex:oS,skinnormal_vertex:aS,specularmap_fragment:lS,specularmap_pars_fragment:cS,tonemapping_fragment:fS,tonemapping_pars_fragment:hS,transmission_fragment:uS,transmission_pars_fragment:dS,uv_pars_fragment:pS,uv_pars_vertex:mS,uv_vertex:gS,worldpos_vertex:vS,background_vert:xS,background_frag:yS,backgroundCube_vert:_S,backgroundCube_frag:MS,cube_vert:bS,cube_frag:SS,depth_vert:wS,depth_frag:TS,distanceRGBA_vert:AS,distanceRGBA_frag:ES,equirect_vert:CS,equirect_frag:RS,linedashed_vert:PS,linedashed_frag:IS,meshbasic_vert:LS,meshbasic_frag:DS,meshlambert_vert:kS,meshlambert_frag:FS,meshmatcap_vert:US,meshmatcap_frag:BS,meshnormal_vert:NS,meshnormal_frag:OS,meshphong_vert:zS,meshphong_frag:VS,meshphysical_vert:HS,meshphysical_frag:GS,meshtoon_vert:WS,meshtoon_frag:XS,points_vert:qS,points_frag:YS,shadow_vert:$S,shadow_frag:KS,sprite_vert:ZS,sprite_frag:jS},ot={common:{diffuse:{value:new ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Bt}},envmap:{envMap:{value:null},envMapRotation:{value:new Bt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Bt},normalScale:{value:new Oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ct(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0},uvTransform:{value:new Bt}},sprite:{diffuse:{value:new ct(16777215)},opacity:{value:1},center:{value:new Oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}}},Ws={basic:{uniforms:pi([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.fog]),vertexShader:zt.meshbasic_vert,fragmentShader:zt.meshbasic_frag},lambert:{uniforms:pi([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new ct(0)}}]),vertexShader:zt.meshlambert_vert,fragmentShader:zt.meshlambert_frag},phong:{uniforms:pi([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new ct(0)},specular:{value:new ct(1118481)},shininess:{value:30}}]),vertexShader:zt.meshphong_vert,fragmentShader:zt.meshphong_frag},standard:{uniforms:pi([ot.common,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.roughnessmap,ot.metalnessmap,ot.fog,ot.lights,{emissive:{value:new ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag},toon:{uniforms:pi([ot.common,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.gradientmap,ot.fog,ot.lights,{emissive:{value:new ct(0)}}]),vertexShader:zt.meshtoon_vert,fragmentShader:zt.meshtoon_frag},matcap:{uniforms:pi([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,{matcap:{value:null}}]),vertexShader:zt.meshmatcap_vert,fragmentShader:zt.meshmatcap_frag},points:{uniforms:pi([ot.points,ot.fog]),vertexShader:zt.points_vert,fragmentShader:zt.points_frag},dashed:{uniforms:pi([ot.common,ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:zt.linedashed_vert,fragmentShader:zt.linedashed_frag},depth:{uniforms:pi([ot.common,ot.displacementmap]),vertexShader:zt.depth_vert,fragmentShader:zt.depth_frag},normal:{uniforms:pi([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,{opacity:{value:1}}]),vertexShader:zt.meshnormal_vert,fragmentShader:zt.meshnormal_frag},sprite:{uniforms:pi([ot.sprite,ot.fog]),vertexShader:zt.sprite_vert,fragmentShader:zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:zt.background_vert,fragmentShader:zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Bt}},vertexShader:zt.backgroundCube_vert,fragmentShader:zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:zt.cube_vert,fragmentShader:zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:zt.equirect_vert,fragmentShader:zt.equirect_frag},distanceRGBA:{uniforms:pi([ot.common,ot.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:zt.distanceRGBA_vert,fragmentShader:zt.distanceRGBA_frag},shadow:{uniforms:pi([ot.lights,ot.fog,{color:{value:new ct(0)},opacity:{value:1}}]),vertexShader:zt.shadow_vert,fragmentShader:zt.shadow_frag}};Ws.physical={uniforms:pi([Ws.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Bt},clearcoatNormalScale:{value:new Oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Bt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Bt},sheen:{value:0},sheenColor:{value:new ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Bt},transmissionSamplerSize:{value:new Oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Bt},attenuationDistance:{value:0},attenuationColor:{value:new ct(0)},specularColor:{value:new ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Bt},anisotropyVector:{value:new Oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Bt}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag};var lu={r:0,b:0,g:0},Ro=new Gi,JS=new an;function QS(t,e,n,i,s,r,o){let a=new ct(0),l=r===!0?0:1,c,f,h=null,u=0,d=null;function p(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?n:e).get(x)),x}function g(y){let x=!1,E=p(y);E===null?m(a,l):E&&E.isColor&&(m(E,1),x=!0);let A=t.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(t.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function v(y,x){let E=p(x);E&&(E.isCubeTexture||E.mapping===rc)?(f===void 0&&(f=new nn(new es(1,1,1),new Dt({name:"BackgroundCubeMaterial",uniforms:Co(Ws.backgroundCube.uniforms),vertexShader:Ws.backgroundCube.vertexShader,fragmentShader:Ws.backgroundCube.fragmentShader,side:Si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(A,b,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),Ro.copy(x.backgroundRotation),Ro.x*=-1,Ro.y*=-1,Ro.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Ro.y*=-1,Ro.z*=-1),f.material.uniforms.envMap.value=E,f.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(JS.makeRotationFromEuler(Ro)),f.material.toneMapped=Jt.getTransfer(E.colorSpace)!==cn,(h!==E||u!==E.version||d!==t.toneMapping)&&(f.material.needsUpdate=!0,h=E,u=E.version,d=t.toneMapping),f.layers.enableAll(),y.unshift(f,f.geometry,f.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new nn(new Zt(2,2),new Dt({name:"BackgroundMaterial",uniforms:Co(Ws.background.uniforms),vertexShader:Ws.background.vertexShader,fragmentShader:Ws.background.fragmentShader,side:xs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=Jt.getTransfer(E.colorSpace)!==cn,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(h!==E||u!==E.version||d!==t.toneMapping)&&(c.material.needsUpdate=!0,h=E,u=E.version,d=t.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function m(y,x){y.getRGB(lu,Jp(t)),i.buffers.color.setClear(lu.r,lu.g,lu.b,x,o)}function M(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,x=1){a.set(y),l=x,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,m(a,l)},render:g,addToRenderList:v,dispose:M}}function e3(t,e){let n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function a(S,P,F,k,L){let B=!1,W=h(k,F,P);r!==W&&(r=W,c(r.object)),B=d(S,k,F,L),B&&p(S,k,F,L),L!==null&&e.update(L,t.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,x(S,P,F,k),L!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function l(){return t.createVertexArray()}function c(S){return t.bindVertexArray(S)}function f(S){return t.deleteVertexArray(S)}function h(S,P,F){let k=F.wireframe===!0,L=i[S.id];L===void 0&&(L={},i[S.id]=L);let B=L[P.id];B===void 0&&(B={},L[P.id]=B);let W=B[k];return W===void 0&&(W=u(l()),B[k]=W),W}function u(S){let P=[],F=[],k=[];for(let L=0;L<n;L++)P[L]=0,F[L]=0,k[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:F,attributeDivisors:k,object:S,attributes:{},index:null}}function d(S,P,F,k){let L=r.attributes,B=P.attributes,W=0,ee=F.getAttributes();for(let q in ee)if(ee[q].location>=0){let _e=L[q],Se=B[q];if(Se===void 0&&(q==="instanceMatrix"&&S.instanceMatrix&&(Se=S.instanceMatrix),q==="instanceColor"&&S.instanceColor&&(Se=S.instanceColor)),_e===void 0||_e.attribute!==Se||Se&&_e.data!==Se.data)return!0;W++}return r.attributesNum!==W||r.index!==k}function p(S,P,F,k){let L={},B=P.attributes,W=0,ee=F.getAttributes();for(let q in ee)if(ee[q].location>=0){let _e=B[q];_e===void 0&&(q==="instanceMatrix"&&S.instanceMatrix&&(_e=S.instanceMatrix),q==="instanceColor"&&S.instanceColor&&(_e=S.instanceColor));let Se={};Se.attribute=_e,_e&&_e.data&&(Se.data=_e.data),L[q]=Se,W++}r.attributes=L,r.attributesNum=W,r.index=k}function g(){let S=r.newAttributes;for(let P=0,F=S.length;P<F;P++)S[P]=0}function v(S){m(S,0)}function m(S,P){let F=r.newAttributes,k=r.enabledAttributes,L=r.attributeDivisors;F[S]=1,k[S]===0&&(t.enableVertexAttribArray(S),k[S]=1),L[S]!==P&&(t.vertexAttribDivisor(S,P),L[S]=P)}function M(){let S=r.newAttributes,P=r.enabledAttributes;for(let F=0,k=P.length;F<k;F++)P[F]!==S[F]&&(t.disableVertexAttribArray(F),P[F]=0)}function y(S,P,F,k,L,B,W){W===!0?t.vertexAttribIPointer(S,P,F,L,B):t.vertexAttribPointer(S,P,F,k,L,B)}function x(S,P,F,k){g();let L=k.attributes,B=F.getAttributes(),W=P.defaultAttributeValues;for(let ee in B){let q=B[ee];if(q.location>=0){let le=L[ee];if(le===void 0&&(ee==="instanceMatrix"&&S.instanceMatrix&&(le=S.instanceMatrix),ee==="instanceColor"&&S.instanceColor&&(le=S.instanceColor)),le!==void 0){let _e=le.normalized,Se=le.itemSize,Ne=e.get(le);if(Ne===void 0)continue;let We=Ne.buffer,fe=Ne.type,ye=Ne.bytesPerElement,De=fe===t.INT||fe===t.UNSIGNED_INT||le.gpuType===Ch;if(le.isInterleavedBufferAttribute){let Me=le.data,te=Me.stride,ke=le.offset;if(Me.isInstancedInterleavedBuffer){for(let Ce=0;Ce<q.locationSize;Ce++)m(q.location+Ce,Me.meshPerAttribute);S.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=Me.meshPerAttribute*Me.count)}else for(let Ce=0;Ce<q.locationSize;Ce++)v(q.location+Ce);t.bindBuffer(t.ARRAY_BUFFER,We);for(let Ce=0;Ce<q.locationSize;Ce++)y(q.location+Ce,Se/q.locationSize,fe,_e,te*ye,(ke+Se/q.locationSize*Ce)*ye,De)}else{if(le.isInstancedBufferAttribute){for(let Me=0;Me<q.locationSize;Me++)m(q.location+Me,le.meshPerAttribute);S.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let Me=0;Me<q.locationSize;Me++)v(q.location+Me);t.bindBuffer(t.ARRAY_BUFFER,We);for(let Me=0;Me<q.locationSize;Me++)y(q.location+Me,Se/q.locationSize,fe,_e,Se*ye,Se/q.locationSize*Me*ye,De)}}else if(W!==void 0){let _e=W[ee];if(_e!==void 0)switch(_e.length){case 2:t.vertexAttrib2fv(q.location,_e);break;case 3:t.vertexAttrib3fv(q.location,_e);break;case 4:t.vertexAttrib4fv(q.location,_e);break;default:t.vertexAttrib1fv(q.location,_e)}}}}M()}function E(){w();for(let S in i){let P=i[S];for(let F in P){let k=P[F];for(let L in k)f(k[L].object),delete k[L];delete P[F]}delete i[S]}}function A(S){if(i[S.id]===void 0)return;let P=i[S.id];for(let F in P){let k=P[F];for(let L in k)f(k[L].object),delete k[L];delete P[F]}delete i[S.id]}function b(S){for(let P in i){let F=i[P];if(F[S.id]===void 0)continue;let k=F[S.id];for(let L in k)f(k[L].object),delete k[L];delete F[S.id]}}function w(){_(),o=!0,r!==s&&(r=s,c(r.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:w,resetDefaultState:_,dispose:E,releaseStatesOfGeometry:A,releaseStatesOfProgram:b,initAttributes:g,enableAttribute:v,disableUnusedAttributes:M}}function t3(t,e,n){let i;function s(c){i=c}function r(c,f){t.drawArrays(i,c,f),n.update(f,i,1)}function o(c,f,h){h!==0&&(t.drawArraysInstanced(i,c,f,h),n.update(f,i,h))}function a(c,f,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,f,0,h);let d=0;for(let p=0;p<h;p++)d+=f[p];n.update(d,i,1)}function l(c,f,h,u){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<c.length;p++)o(c[p],f[p],u[p]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,f,0,u,0,h);let p=0;for(let g=0;g<h;g++)p+=f[g]*u[g];n.update(p,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function n3(t,e,n,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let b=e.get("EXT_texture_filter_anisotropic");s=t.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(b){return!(b!==Fi&&i.convert(b)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(b){let w=b===ki&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==ws&&i.convert(b)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==Ts&&!w)}function l(b){if(b==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp",f=l(c);f!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let h=n.logarithmicDepthBuffer===!0,u=n.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),p=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=t.getParameter(t.MAX_TEXTURE_SIZE),v=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),m=t.getParameter(t.MAX_VERTEX_ATTRIBS),M=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),y=t.getParameter(t.MAX_VARYING_VECTORS),x=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),E=p>0,A=t.getParameter(t.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:g,maxCubemapSize:v,maxAttributes:m,maxVertexUniforms:M,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:E,maxSamples:A}}function i3(t){let e=this,n=null,i=0,s=!1,r=!1,o=new Fs,a=new Bt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||i!==0||s;return s=u,i=h.length,d},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){n=f(h,u,0)},this.setState=function(h,u,d){let p=h.clippingPlanes,g=h.clipIntersection,v=h.clipShadows,m=t.get(h);if(!s||p===null||p.length===0||r&&!v)r?f(null):c();else{let M=r?0:i,y=M*4,x=m.clippingState||null;l.value=x,x=f(p,u,y,d);for(let E=0;E!==y;++E)x[E]=n[E];m.clippingState=x,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(h,u,d,p){let g=h!==null?h.length:0,v=null;if(g!==0){if(v=l.value,p!==!0||v===null){let m=d+g*4,M=u.matrixWorldInverse;a.getNormalMatrix(M),(v===null||v.length<m)&&(v=new Float32Array(m));for(let y=0,x=d;y!==g;++y,x+=4)o.copy(h[y]).applyMatrix4(M,a),o.normal.toArray(v,x),v[x+3]=o.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,v}}function s3(t){let e=new WeakMap;function n(o,a){return a===Th?o.mapping=To:a===Ah&&(o.mapping=Ao),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Th||a===Ah)if(e.has(o)){let l=e.get(o).texture;return n(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new zf(l.height);return c.fromEquirectangularTexture(t,o),e.set(o,c),o.addEventListener("dispose",s),n(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Ua=4,z1=[.125,.215,.35,.446,.526,.582],Lo=20,im=new So,V1=new ct,sm=null,rm=0,om=0,am=!1,Io=(1+Math.sqrt(5))/2,Fa=1/Io,H1=[new z(-Io,Fa,0),new z(Io,Fa,0),new z(-Fa,0,Io),new z(Fa,0,Io),new z(0,Io,-Fa),new z(0,Io,Fa),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],r3=new z,Na=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,n=0,i=.1,s=100,r={}){let{size:o=256,position:a=r3}=r;sm=this._renderer.getRenderTarget(),rm=this._renderer.getActiveCubeFace(),om=this._renderer.getActiveMipmapLevel(),am=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,a),n>0&&this._blur(l,0,0,n),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=X1(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=W1(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(sm,rm,om),this._renderer.xr.enabled=am,e.scissorTest=!1,cu(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===To||e.mapping===Ao?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),sm=this._renderer.getRenderTarget(),rm=this._renderer.getActiveCubeFace(),om=this._renderer.getActiveMipmapLevel(),am=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=n||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:ti,minFilter:ti,generateMipmaps:!1,type:ki,format:Fi,colorSpace:lr,depthBuffer:!1},s=G1(e,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=G1(e,n,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=o3(r)),this._blurMaterial=a3(r,e,n)}return s}_compileMaterial(e){let n=new nn(this._lodPlanes[0],e);this._renderer.compile(n,im)}_sceneToCubeUV(e,n,i,s,r){let l=new oi(90,1,n,i),c=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(V1),h.toneMapping=Ss,h.autoClear=!1;let p=new Qt({name:"PMREM.Background",side:Si,depthWrite:!1,depthTest:!1}),g=new nn(new es,p),v=!1,m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,v=!0):(p.color.copy(V1),v=!0);for(let M=0;M<6;M++){let y=M%3;y===0?(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+f[M],r.y,r.z)):y===1?(l.up.set(0,0,c[M]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+f[M],r.z)):(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+f[M]));let x=this._cubeSize;cu(s,y*x,M>2?x:0,x,x),h.setRenderTarget(s),v&&h.render(g,l),h.render(e,l)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=m}_textureToCubeUV(e,n){let i=this._renderer,s=e.mapping===To||e.mapping===Ao;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=X1()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=W1());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new nn(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;cu(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(o,im)}_applyPMREM(e){let n=this._renderer,i=n.autoClear;n.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=H1[(s-r-1)%H1.length];this._blur(e,r-1,r,o,a)}n.autoClear=i}_blur(e,n,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,n,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,n,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,h=new nn(this._lodPlanes[s],c),u=c.uniforms,d=this._sizeLods[i]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Lo-1),g=r/p,v=isFinite(r)?1+Math.floor(f*g):Lo;v>Lo&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${Lo}`);let m=[],M=0;for(let b=0;b<Lo;++b){let w=b/g,_=Math.exp(-w*w/2);m.push(_),b===0?M+=_:b<v&&(M+=2*_)}for(let b=0;b<m.length;b++)m[b]=m[b]/M;u.envMap.value=e.texture,u.samples.value=v,u.weights.value=m,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:y}=this;u.dTheta.value=p,u.mipInt.value=y-i;let x=this._sizeLods[s],E=3*x*(s>y-Ua?s-y+Ua:0),A=4*(this._cubeSize-x);cu(n,E,A,3*x,2*x),l.setRenderTarget(n),l.render(h,im)}};function o3(t){let e=[],n=[],i=[],s=t,r=t-Ua+1+z1.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);n.push(a);let l=1/a;o>t-Ua?l=z1[o-t+Ua-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),f=-c,h=1+c,u=[f,f,h,f,h,h,f,f,h,h,f,h],d=6,p=6,g=3,v=2,m=1,M=new Float32Array(g*p*d),y=new Float32Array(v*p*d),x=new Float32Array(m*p*d);for(let A=0;A<d;A++){let b=A%3*2/3-1,w=A>2?0:-1,_=[b,w,0,b+2/3,w,0,b+2/3,w+1,0,b,w,0,b+2/3,w+1,0,b,w+1,0];M.set(_,g*p*A),y.set(u,v*p*A);let S=[A,A,A,A,A,A];x.set(S,m*p*A)}let E=new Wt;E.setAttribute("position",new ei(M,g)),E.setAttribute("uv",new ei(y,v)),E.setAttribute("faceIndex",new ei(x,m)),e.push(E),s>Ua&&s--}return{lodPlanes:e,sizeLods:n,sigmas:i}}function G1(t,e,n){let i=new Xn(t,e,n);return i.texture.mapping=rc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function cu(t,e,n,i,s){t.viewport.set(e,n,i,s),t.scissor.set(e,n,i,s)}function a3(t,e,n){let i=new Float32Array(Lo),s=new z(0,1,0);return new Dt({name:"SphericalGaussianBlur",defines:{n:Lo,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:vm(),fragmentShader:`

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
		`,blending:bs,depthTest:!1,depthWrite:!1})}function W1(){return new Dt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:vm(),fragmentShader:`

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
		`,blending:bs,depthTest:!1,depthWrite:!1})}function X1(){return new Dt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:vm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:bs,depthTest:!1,depthWrite:!1})}function vm(){return`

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
	`}function l3(t){let e=new WeakMap,n=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Th||l===Ah,f=l===To||l===Ao;if(c||f){let h=e.get(a),u=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return n===null&&(n=new Na(t)),h=c?n.fromEquirectangular(a,h):n.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return c&&d&&d.height>0||f&&d&&s(d)?(n===null&&(n=new Na(t)),h=c?n.fromEquirectangular(a):n.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0,c=6;for(let f=0;f<c;f++)a[f]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:o}}function c3(t){let e={};function n(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=t.getExtension(i)}return e[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);return s===null&&uc("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function f3(t,e,n,i){let s={},r=new WeakMap;function o(h){let u=h.target;u.index!==null&&e.remove(u.index);for(let p in u.attributes)e.remove(u.attributes[p]);u.removeEventListener("dispose",o),delete s[u.id];let d=r.get(u);d&&(e.remove(d),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,n.memory.geometries--}function a(h,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,n.memory.geometries++),u}function l(h){let u=h.attributes;for(let d in u)e.update(u[d],t.ARRAY_BUFFER)}function c(h){let u=[],d=h.index,p=h.attributes.position,g=0;if(d!==null){let M=d.array;g=d.version;for(let y=0,x=M.length;y<x;y+=3){let E=M[y+0],A=M[y+1],b=M[y+2];u.push(E,A,A,b,b,E)}}else if(p!==void 0){let M=p.array;g=p.version;for(let y=0,x=M.length/3-1;y<x;y+=3){let E=y+0,A=y+1,b=y+2;u.push(E,A,A,b,b,E)}}else return;let v=new(jp(u)?Ll:Il)(u,1);v.version=g;let m=r.get(h);m&&e.remove(m),r.set(h,v)}function f(h){let u=r.get(h);if(u){let d=h.index;d!==null&&u.version<d.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:f}}function h3(t,e,n){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){t.drawElements(i,d,r,u*o),n.update(d,i,1)}function c(u,d,p){p!==0&&(t.drawElementsInstanced(i,d,r,u*o,p),n.update(d,i,p))}function f(u,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,p);let v=0;for(let m=0;m<p;m++)v+=d[m];n.update(v,i,1)}function h(u,d,p,g){if(p===0)return;let v=e.get("WEBGL_multi_draw");if(v===null)for(let m=0;m<u.length;m++)c(u[m]/o,d[m],g[m]);else{v.multiDrawElementsInstancedWEBGL(i,d,0,r,u,0,g,0,p);let m=0;for(let M=0;M<p;M++)m+=d[M]*g[M];n.update(m,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=f,this.renderMultiDrawInstances=h}function u3(t){let e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(n.calls++,o){case t.TRIANGLES:n.triangles+=a*(r/3);break;case t.LINES:n.lines+=a*(r/2);break;case t.LINE_STRIP:n.lines+=a*(r-1);break;case t.LINE_LOOP:n.lines+=a*r;break;case t.POINTS:n.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:s,update:i}}function d3(t,e,n){let i=new WeakMap,s=new on;function r(o,a,l){let c=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=f!==void 0?f.length:0,u=i.get(a);if(u===void 0||u.count!==h){let _=function(){b.dispose(),i.delete(a),a.removeEventListener("dispose",_)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,v=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],y=0;d===!0&&(y=1),p===!0&&(y=2),g===!0&&(y=3);let x=a.attributes.position.count*y,E=1;x>e.maxTextureSize&&(E=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let A=new Float32Array(x*E*4*h),b=new Pl(A,x,E,h);b.type=Ts,b.needsUpdate=!0;let w=y*4;for(let S=0;S<h;S++){let P=v[S],F=m[S],k=M[S],L=x*E*4*S;for(let B=0;B<P.count;B++){let W=B*w;d===!0&&(s.fromBufferAttribute(P,B),A[L+W+0]=s.x,A[L+W+1]=s.y,A[L+W+2]=s.z,A[L+W+3]=0),p===!0&&(s.fromBufferAttribute(F,B),A[L+W+4]=s.x,A[L+W+5]=s.y,A[L+W+6]=s.z,A[L+W+7]=0),g===!0&&(s.fromBufferAttribute(k,B),A[L+W+8]=s.x,A[L+W+9]=s.y,A[L+W+10]=s.z,A[L+W+11]=k.itemSize===4?s.w:1)}}u={count:h,texture:b,size:new Oe(x,E)},i.set(a,u),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",o.morphTexture,n);else{let d=0;for(let g=0;g<c.length;g++)d+=c[g];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(t,"morphTargetBaseInfluence",p),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",u.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",u.size)}return{update:r}}function p3(t,e,n,i){let s=new WeakMap;function r(l){let c=i.render.frame,f=l.geometry,h=e.get(l,f);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(n.update(l.instanceMatrix,t.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,t.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return h}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),n.remove(c.instanceMatrix),c.instanceColor!==null&&n.remove(c.instanceColor)}return{update:r,dispose:o}}var fv=new Mi,q1=new Bl(1,1),hv=new Pl,uv=new Nf,dv=new kl,Y1=[],$1=[],K1=new Float32Array(16),Z1=new Float32Array(9),j1=new Float32Array(4);function Oa(t,e,n){let i=t[0];if(i<=0||i>0)return t;let s=e*n,r=Y1[s];if(r===void 0&&(r=new Float32Array(s),Y1[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=n,t[o].toArray(r,a)}return r}function Kn(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function Zn(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function uu(t,e){let n=$1[e];n===void 0&&(n=new Int32Array(e),$1[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function m3(t,e){let n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function g3(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Kn(n,e))return;t.uniform2fv(this.addr,e),Zn(n,e)}}function v3(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(Kn(n,e))return;t.uniform3fv(this.addr,e),Zn(n,e)}}function x3(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Kn(n,e))return;t.uniform4fv(this.addr,e),Zn(n,e)}}function y3(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Kn(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Zn(n,e)}else{if(Kn(n,i))return;j1.set(i),t.uniformMatrix2fv(this.addr,!1,j1),Zn(n,i)}}function _3(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Kn(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Zn(n,e)}else{if(Kn(n,i))return;Z1.set(i),t.uniformMatrix3fv(this.addr,!1,Z1),Zn(n,i)}}function M3(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Kn(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Zn(n,e)}else{if(Kn(n,i))return;K1.set(i),t.uniformMatrix4fv(this.addr,!1,K1),Zn(n,i)}}function b3(t,e){let n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function S3(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Kn(n,e))return;t.uniform2iv(this.addr,e),Zn(n,e)}}function w3(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Kn(n,e))return;t.uniform3iv(this.addr,e),Zn(n,e)}}function T3(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Kn(n,e))return;t.uniform4iv(this.addr,e),Zn(n,e)}}function A3(t,e){let n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function E3(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Kn(n,e))return;t.uniform2uiv(this.addr,e),Zn(n,e)}}function C3(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Kn(n,e))return;t.uniform3uiv(this.addr,e),Zn(n,e)}}function R3(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Kn(n,e))return;t.uniform4uiv(this.addr,e),Zn(n,e)}}function P3(t,e,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s);let r;this.type===t.SAMPLER_2D_SHADOW?(q1.compareFunction=$p,r=q1):r=fv,n.setTexture2D(e||r,s)}function I3(t,e,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s),n.setTexture3D(e||uv,s)}function L3(t,e,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s),n.setTextureCube(e||dv,s)}function D3(t,e,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s),n.setTexture2DArray(e||hv,s)}function k3(t){switch(t){case 5126:return m3;case 35664:return g3;case 35665:return v3;case 35666:return x3;case 35674:return y3;case 35675:return _3;case 35676:return M3;case 5124:case 35670:return b3;case 35667:case 35671:return S3;case 35668:case 35672:return w3;case 35669:case 35673:return T3;case 5125:return A3;case 36294:return E3;case 36295:return C3;case 36296:return R3;case 35678:case 36198:case 36298:case 36306:case 35682:return P3;case 35679:case 36299:case 36307:return I3;case 35680:case 36300:case 36308:case 36293:return L3;case 36289:case 36303:case 36311:case 36292:return D3}}function F3(t,e){t.uniform1fv(this.addr,e)}function U3(t,e){let n=Oa(e,this.size,2);t.uniform2fv(this.addr,n)}function B3(t,e){let n=Oa(e,this.size,3);t.uniform3fv(this.addr,n)}function N3(t,e){let n=Oa(e,this.size,4);t.uniform4fv(this.addr,n)}function O3(t,e){let n=Oa(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function z3(t,e){let n=Oa(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function V3(t,e){let n=Oa(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function H3(t,e){t.uniform1iv(this.addr,e)}function G3(t,e){t.uniform2iv(this.addr,e)}function W3(t,e){t.uniform3iv(this.addr,e)}function X3(t,e){t.uniform4iv(this.addr,e)}function q3(t,e){t.uniform1uiv(this.addr,e)}function Y3(t,e){t.uniform2uiv(this.addr,e)}function $3(t,e){t.uniform3uiv(this.addr,e)}function K3(t,e){t.uniform4uiv(this.addr,e)}function Z3(t,e,n){let i=this.cache,s=e.length,r=uu(n,s);Kn(i,r)||(t.uniform1iv(this.addr,r),Zn(i,r));for(let o=0;o!==s;++o)n.setTexture2D(e[o]||fv,r[o])}function j3(t,e,n){let i=this.cache,s=e.length,r=uu(n,s);Kn(i,r)||(t.uniform1iv(this.addr,r),Zn(i,r));for(let o=0;o!==s;++o)n.setTexture3D(e[o]||uv,r[o])}function J3(t,e,n){let i=this.cache,s=e.length,r=uu(n,s);Kn(i,r)||(t.uniform1iv(this.addr,r),Zn(i,r));for(let o=0;o!==s;++o)n.setTextureCube(e[o]||dv,r[o])}function Q3(t,e,n){let i=this.cache,s=e.length,r=uu(n,s);Kn(i,r)||(t.uniform1iv(this.addr,r),Zn(i,r));for(let o=0;o!==s;++o)n.setTexture2DArray(e[o]||hv,r[o])}function ew(t){switch(t){case 5126:return F3;case 35664:return U3;case 35665:return B3;case 35666:return N3;case 35674:return O3;case 35675:return z3;case 35676:return V3;case 5124:case 35670:return H3;case 35667:case 35671:return G3;case 35668:case 35672:return W3;case 35669:case 35673:return X3;case 5125:return q3;case 36294:return Y3;case 36295:return $3;case 36296:return K3;case 35678:case 36198:case 36298:case 36306:case 35682:return Z3;case 35679:case 36299:case 36307:return j3;case 35680:case 36300:case 36308:case 36293:return J3;case 36289:case 36303:case 36311:case 36292:return Q3}}var cm=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=k3(n.type)}},fm=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=ew(n.type)}},hm=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,n[a.id],i)}}},lm=/(\w+)(\])?(\[|\.)?/g;function J1(t,e){t.seq.push(e),t.map[e.id]=e}function tw(t,e,n){let i=t.name,s=i.length;for(lm.lastIndex=0;;){let r=lm.exec(i),o=lm.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){J1(n,c===void 0?new cm(a,t,e):new fm(a,t,e));break}else{let h=n.map[a];h===void 0&&(h=new hm(a),J1(n,h)),n=h}}}var Ba=class{constructor(e,n){this.seq=[],this.map={};let i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(n,s),o=e.getUniformLocation(n,r.name);tw(r,o,this)}}setValue(e,n,i,s){let r=this.map[n];r!==void 0&&r.setValue(e,i,s)}setOptional(e,n,i){let s=n[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,n,i,s){for(let r=0,o=n.length;r!==o;++r){let a=n[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,n){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in n&&i.push(o)}return i}};function Q1(t,e,n){let i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}var nw=37297,iw=0;function sw(t,e){let n=t.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,n.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}var ev=new Bt;function rw(t){Jt._getMatrix(ev,Jt.workingColorSpace,t);let e=`mat3( ${ev.elements.map(n=>n.toFixed(4))} )`;switch(Jt.getTransfer(t)){case Cl:return[e,"LinearTransferOETF"];case cn:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function tv(t,e,n){let i=t.getShaderParameter(e,t.COMPILE_STATUS),s=t.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return n.toUpperCase()+`

`+s+`

`+sw(t.getShaderSource(e),o)}else return s}function ow(t,e){let n=rw(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function aw(t,e){let n;switch(e){case xh:n="Linear";break;case yh:n="Reinhard";break;case _h:n="Cineon";break;case Mh:n="ACESFilmic";break;case Sh:n="AgX";break;case wh:n="Neutral";break;case bh:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var fu=new z;function lw(){Jt.getLuminanceCoefficients(fu);let t=fu.x.toFixed(4),e=fu.y.toFixed(4),n=fu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function cw(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(dc).join(`
`)}function fw(t){let e=[];for(let n in t){let i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function hw(t,e){let n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=t.getActiveAttrib(e,s),o=r.name,a=1;r.type===t.FLOAT_MAT2&&(a=2),r.type===t.FLOAT_MAT3&&(a=3),r.type===t.FLOAT_MAT4&&(a=4),n[o]={type:r.type,location:t.getAttribLocation(e,o),locationSize:a}}return n}function dc(t){return t!==""}function nv(t,e){let n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function iv(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var uw=/^[ \t]*#include +<([\w\d./]+)>/gm;function um(t){return t.replace(uw,pw)}var dw=new Map;function pw(t,e){let n=zt[e];if(n===void 0){let i=dw.get(e);if(i!==void 0)n=zt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return um(n)}var mw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sv(t){return t.replace(mw,gw)}function gw(t,e,n,i){let s="";for(let r=parseInt(e);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function rv(t){let e=`precision ${t.precision} float;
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
#define LOW_PRECISION`),e}function vw(t){let e="SHADOWMAP_TYPE_BASIC";return t.shadowMapType===Fp?e="SHADOWMAP_TYPE_PCF":t.shadowMapType===lh?e="SHADOWMAP_TYPE_PCF_SOFT":t.shadowMapType===Gs&&(e="SHADOWMAP_TYPE_VSM"),e}function xw(t){let e="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case To:case Ao:e="ENVMAP_TYPE_CUBE";break;case rc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function yw(t){let e="ENVMAP_MODE_REFLECTION";if(t.envMap)switch(t.envMapMode){case Ao:e="ENVMAP_MODE_REFRACTION";break}return e}function _w(t){let e="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case Np:e="ENVMAP_BLENDING_MULTIPLY";break;case v1:e="ENVMAP_BLENDING_MIX";break;case x1:e="ENVMAP_BLENDING_ADD";break}return e}function Mw(t){let e=t.envMapCubeUVHeight;if(e===null)return null;let n=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function bw(t,e,n,i){let s=t.getContext(),r=n.defines,o=n.vertexShader,a=n.fragmentShader,l=vw(n),c=xw(n),f=yw(n),h=_w(n),u=Mw(n),d=cw(n),p=fw(r),g=s.createProgram(),v,m,M=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(v=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(dc).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(dc).join(`
`),m.length>0&&(m+=`
`)):(v=[rv(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+f:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(dc).join(`
`),m=[rv(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+f:"",n.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Ss?"#define TONE_MAPPING":"",n.toneMapping!==Ss?zt.tonemapping_pars_fragment:"",n.toneMapping!==Ss?aw("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",zt.colorspace_pars_fragment,ow("linearToOutputTexel",n.outputColorSpace),lw(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(dc).join(`
`)),o=um(o),o=nv(o,n),o=iv(o,n),a=um(a),a=nv(a,n),a=iv(a,n),o=sv(o),a=sv(a),n.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",n.glslVersion===Kp?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Kp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=M+v+o,x=M+m+a,E=Q1(s,s.VERTEX_SHADER,y),A=Q1(s,s.FRAGMENT_SHADER,x);s.attachShader(g,E),s.attachShader(g,A),n.index0AttributeName!==void 0?s.bindAttribLocation(g,0,n.index0AttributeName):n.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function b(P){if(t.debug.checkShaderErrors){let F=s.getProgramInfoLog(g).trim(),k=s.getShaderInfoLog(E).trim(),L=s.getShaderInfoLog(A).trim(),B=!0,W=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(B=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(s,g,E,A);else{let ee=tv(s,E,"vertex"),q=tv(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+F+`
`+ee+`
`+q)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(k===""||L==="")&&(W=!1);W&&(P.diagnostics={runnable:B,programLog:F,vertexShader:{log:k,prefix:v},fragmentShader:{log:L,prefix:m}})}s.deleteShader(E),s.deleteShader(A),w=new Ba(s,g),_=hw(s,g)}let w;this.getUniforms=function(){return w===void 0&&b(this),w};let _;this.getAttributes=function(){return _===void 0&&b(this),_};let S=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(g,nw)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=iw++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=E,this.fragmentShader=A,this}var Sw=0,dm=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let n=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(n),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let n=this.materialCache.get(e);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let n=this.materialCache,i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){let n=this.shaderCache,i=n.get(e);return i===void 0&&(i=new pm(e),n.set(e,i)),i}},pm=class{constructor(e){this.id=Sw++,this.code=e,this.usedTimes=0}};function ww(t,e,n,i,s,r,o){let a=new ba,l=new dm,c=new Set,f=[],h=s.logarithmicDepthBuffer,u=s.vertexTextures,d=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(_){return c.add(_),_===0?"uv":`uv${_}`}function v(_,S,P,F,k){let L=F.fog,B=k.geometry,W=_.isMeshStandardMaterial?F.environment:null,ee=(_.isMeshStandardMaterial?n:e).get(_.envMap||W),q=ee&&ee.mapping===rc?ee.image.height:null,le=p[_.type];_.precision!==null&&(d=s.getMaxPrecision(_.precision),d!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",d,"instead."));let _e=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,Se=_e!==void 0?_e.length:0,Ne=0;B.morphAttributes.position!==void 0&&(Ne=1),B.morphAttributes.normal!==void 0&&(Ne=2),B.morphAttributes.color!==void 0&&(Ne=3);let We,fe,ye,De;if(le){let Ht=Ws[le];We=Ht.vertexShader,fe=Ht.fragmentShader}else We=_.vertexShader,fe=_.fragmentShader,l.update(_),ye=l.getVertexShaderID(_),De=l.getFragmentShaderID(_);let Me=t.getRenderTarget(),te=t.state.buffers.depth.getReversed(),ke=k.isInstancedMesh===!0,Ce=k.isBatchedMesh===!0,Re=!!_.map,V=!!_.matcap,ce=!!ee,R=!!_.aoMap,$=!!_.lightMap,se=!!_.bumpMap,re=!!_.normalMap,ne=!!_.displacementMap,Ve=!!_.emissiveMap,ie=!!_.metalnessMap,I=!!_.roughnessMap,C=_.anisotropy>0,Z=_.clearcoat>0,me=_.dispersion>0,ge=_.iridescence>0,oe=_.sheen>0,Je=_.transmission>0,He=C&&!!_.anisotropyMap,nt=Z&&!!_.clearcoatMap,at=Z&&!!_.clearcoatNormalMap,Ee=Z&&!!_.clearcoatRoughnessMap,et=ge&&!!_.iridescenceMap,ut=ge&&!!_.iridescenceThicknessMap,mt=oe&&!!_.sheenColorMap,rt=oe&&!!_.sheenRoughnessMap,it=!!_.specularMap,Ye=!!_.specularColorMap,Mt=!!_.specularIntensityMap,J=Je&&!!_.transmissionMap,Qe=Je&&!!_.thicknessMap,ve=!!_.gradientMap,Ae=!!_.alphaMap,tt=_.alphaTest>0,$e=!!_.alphaHash,Tt=!!_.extensions,un=Ss;_.toneMapped&&(Me===null||Me.isXRRenderTarget===!0)&&(un=t.toneMapping);let tn={shaderID:le,shaderType:_.type,shaderName:_.name,vertexShader:We,fragmentShader:fe,defines:_.defines,customVertexShaderID:ye,customFragmentShaderID:De,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:d,batching:Ce,batchingColor:Ce&&k._colorsTexture!==null,instancing:ke,instancingColor:ke&&k.instanceColor!==null,instancingMorph:ke&&k.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:Me===null?t.outputColorSpace:Me.isXRRenderTarget===!0?Me.texture.colorSpace:lr,alphaToCoverage:!!_.alphaToCoverage,map:Re,matcap:V,envMap:ce,envMapMode:ce&&ee.mapping,envMapCubeUVHeight:q,aoMap:R,lightMap:$,bumpMap:se,normalMap:re,displacementMap:u&&ne,emissiveMap:Ve,normalMapObjectSpace:re&&_.normalMapType===b1,normalMapTangentSpace:re&&_.normalMapType===Yp,metalnessMap:ie,roughnessMap:I,anisotropy:C,anisotropyMap:He,clearcoat:Z,clearcoatMap:nt,clearcoatNormalMap:at,clearcoatRoughnessMap:Ee,dispersion:me,iridescence:ge,iridescenceMap:et,iridescenceThicknessMap:ut,sheen:oe,sheenColorMap:mt,sheenRoughnessMap:rt,specularMap:it,specularColorMap:Ye,specularIntensityMap:Mt,transmission:Je,transmissionMap:J,thicknessMap:Qe,gradientMap:ve,opaque:_.transparent===!1&&_.blending===ys&&_.alphaToCoverage===!1,alphaMap:Ae,alphaTest:tt,alphaHash:$e,combine:_.combine,mapUv:Re&&g(_.map.channel),aoMapUv:R&&g(_.aoMap.channel),lightMapUv:$&&g(_.lightMap.channel),bumpMapUv:se&&g(_.bumpMap.channel),normalMapUv:re&&g(_.normalMap.channel),displacementMapUv:ne&&g(_.displacementMap.channel),emissiveMapUv:Ve&&g(_.emissiveMap.channel),metalnessMapUv:ie&&g(_.metalnessMap.channel),roughnessMapUv:I&&g(_.roughnessMap.channel),anisotropyMapUv:He&&g(_.anisotropyMap.channel),clearcoatMapUv:nt&&g(_.clearcoatMap.channel),clearcoatNormalMapUv:at&&g(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ee&&g(_.clearcoatRoughnessMap.channel),iridescenceMapUv:et&&g(_.iridescenceMap.channel),iridescenceThicknessMapUv:ut&&g(_.iridescenceThicknessMap.channel),sheenColorMapUv:mt&&g(_.sheenColorMap.channel),sheenRoughnessMapUv:rt&&g(_.sheenRoughnessMap.channel),specularMapUv:it&&g(_.specularMap.channel),specularColorMapUv:Ye&&g(_.specularColorMap.channel),specularIntensityMapUv:Mt&&g(_.specularIntensityMap.channel),transmissionMapUv:J&&g(_.transmissionMap.channel),thicknessMapUv:Qe&&g(_.thicknessMap.channel),alphaMapUv:Ae&&g(_.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(re||C),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!B.attributes.uv&&(Re||Ae),fog:!!L,useFog:_.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:te,skinning:k.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:Se,morphTextureStride:Ne,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:t.shadowMap.enabled&&P.length>0,shadowMapType:t.shadowMap.type,toneMapping:un,decodeVideoTexture:Re&&_.map.isVideoTexture===!0&&Jt.getTransfer(_.map.colorSpace)===cn,decodeVideoTextureEmissive:Ve&&_.emissiveMap.isVideoTexture===!0&&Jt.getTransfer(_.emissiveMap.colorSpace)===cn,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===An,flipSided:_.side===Si,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Tt&&_.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Tt&&_.extensions.multiDraw===!0||Ce)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return tn.vertexUv1s=c.has(1),tn.vertexUv2s=c.has(2),tn.vertexUv3s=c.has(3),c.clear(),tn}function m(_){let S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(let P in _.defines)S.push(P),S.push(_.defines[P]);return _.isRawShaderMaterial===!1&&(M(S,_),y(S,_),S.push(t.outputColorSpace)),S.push(_.customProgramCacheKey),S.join()}function M(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapCubeUVHeight),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.morphAttributeCount),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbes),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function y(_,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),_.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),_.push(a.mask)}function x(_){let S=p[_.type],P;if(S){let F=Ws[S];P=pr.clone(F.uniforms)}else P=_.uniforms;return P}function E(_,S){let P;for(let F=0,k=f.length;F<k;F++){let L=f[F];if(L.cacheKey===S){P=L,++P.usedTimes;break}}return P===void 0&&(P=new bw(t,S,_,r),f.push(P)),P}function A(_){if(--_.usedTimes===0){let S=f.indexOf(_);f[S]=f[f.length-1],f.pop(),_.destroy()}}function b(_){l.remove(_)}function w(){l.dispose()}return{getParameters:v,getProgramCacheKey:m,getUniforms:x,acquireProgram:E,releaseProgram:A,releaseShaderCache:b,programs:f,dispose:w}}function Tw(){let t=new WeakMap;function e(o){return t.has(o)}function n(o){let a=t.get(o);return a===void 0&&(a={},t.set(o,a)),a}function i(o){t.delete(o)}function s(o,a,l){t.get(o)[a]=l}function r(){t=new WeakMap}return{has:e,get:n,remove:i,update:s,dispose:r}}function Aw(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.z!==e.z?t.z-e.z:t.id-e.id}function ov(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function av(){let t=[],e=0,n=[],i=[],s=[];function r(){e=0,n.length=0,i.length=0,s.length=0}function o(h,u,d,p,g,v){let m=t[e];return m===void 0?(m={id:h.id,object:h,geometry:u,material:d,groupOrder:p,renderOrder:h.renderOrder,z:g,group:v},t[e]=m):(m.id=h.id,m.object=h,m.geometry=u,m.material=d,m.groupOrder=p,m.renderOrder=h.renderOrder,m.z=g,m.group=v),e++,m}function a(h,u,d,p,g,v){let m=o(h,u,d,p,g,v);d.transmission>0?i.push(m):d.transparent===!0?s.push(m):n.push(m)}function l(h,u,d,p,g,v){let m=o(h,u,d,p,g,v);d.transmission>0?i.unshift(m):d.transparent===!0?s.unshift(m):n.unshift(m)}function c(h,u){n.length>1&&n.sort(h||Aw),i.length>1&&i.sort(u||ov),s.length>1&&s.sort(u||ov)}function f(){for(let h=e,u=t.length;h<u;h++){let d=t[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:f,sort:c}}function Ew(){let t=new WeakMap;function e(i,s){let r=t.get(i),o;return r===void 0?(o=new av,t.set(i,[o])):s>=r.length?(o=new av,r.push(o)):o=r[s],o}function n(){t=new WeakMap}return{get:e,dispose:n}}function Cw(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new z,color:new ct};break;case"SpotLight":n={position:new z,direction:new z,color:new ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new z,color:new ct,distance:0,decay:0};break;case"HemisphereLight":n={direction:new z,skyColor:new ct,groundColor:new ct};break;case"RectAreaLight":n={color:new ct,position:new z,halfWidth:new z,halfHeight:new z};break}return t[e.id]=n,n}}}function Rw(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}var Pw=0;function Iw(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function Lw(t){let e=new Cw,n=Rw(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new z);let s=new z,r=new an,o=new an;function a(c){let f=0,h=0,u=0;for(let _=0;_<9;_++)i.probe[_].set(0,0,0);let d=0,p=0,g=0,v=0,m=0,M=0,y=0,x=0,E=0,A=0,b=0;c.sort(Iw);for(let _=0,S=c.length;_<S;_++){let P=c[_],F=P.color,k=P.intensity,L=P.distance,B=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)f+=F.r*k,h+=F.g*k,u+=F.b*k;else if(P.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(P.sh.coefficients[W],k);b++}else if(P.isDirectionalLight){let W=e.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let ee=P.shadow,q=n.get(P);q.shadowIntensity=ee.intensity,q.shadowBias=ee.bias,q.shadowNormalBias=ee.normalBias,q.shadowRadius=ee.radius,q.shadowMapSize=ee.mapSize,i.directionalShadow[d]=q,i.directionalShadowMap[d]=B,i.directionalShadowMatrix[d]=P.shadow.matrix,M++}i.directional[d]=W,d++}else if(P.isSpotLight){let W=e.get(P);W.position.setFromMatrixPosition(P.matrixWorld),W.color.copy(F).multiplyScalar(k),W.distance=L,W.coneCos=Math.cos(P.angle),W.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),W.decay=P.decay,i.spot[g]=W;let ee=P.shadow;if(P.map&&(i.spotLightMap[E]=P.map,E++,ee.updateMatrices(P),P.castShadow&&A++),i.spotLightMatrix[g]=ee.matrix,P.castShadow){let q=n.get(P);q.shadowIntensity=ee.intensity,q.shadowBias=ee.bias,q.shadowNormalBias=ee.normalBias,q.shadowRadius=ee.radius,q.shadowMapSize=ee.mapSize,i.spotShadow[g]=q,i.spotShadowMap[g]=B,x++}g++}else if(P.isRectAreaLight){let W=e.get(P);W.color.copy(F).multiplyScalar(k),W.halfWidth.set(P.width*.5,0,0),W.halfHeight.set(0,P.height*.5,0),i.rectArea[v]=W,v++}else if(P.isPointLight){let W=e.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),W.distance=P.distance,W.decay=P.decay,P.castShadow){let ee=P.shadow,q=n.get(P);q.shadowIntensity=ee.intensity,q.shadowBias=ee.bias,q.shadowNormalBias=ee.normalBias,q.shadowRadius=ee.radius,q.shadowMapSize=ee.mapSize,q.shadowCameraNear=ee.camera.near,q.shadowCameraFar=ee.camera.far,i.pointShadow[p]=q,i.pointShadowMap[p]=B,i.pointShadowMatrix[p]=P.shadow.matrix,y++}i.point[p]=W,p++}else if(P.isHemisphereLight){let W=e.get(P);W.skyColor.copy(P.color).multiplyScalar(k),W.groundColor.copy(P.groundColor).multiplyScalar(k),i.hemi[m]=W,m++}}v>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ot.LTC_FLOAT_1,i.rectAreaLTC2=ot.LTC_FLOAT_2):(i.rectAreaLTC1=ot.LTC_HALF_1,i.rectAreaLTC2=ot.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=h,i.ambient[2]=u;let w=i.hash;(w.directionalLength!==d||w.pointLength!==p||w.spotLength!==g||w.rectAreaLength!==v||w.hemiLength!==m||w.numDirectionalShadows!==M||w.numPointShadows!==y||w.numSpotShadows!==x||w.numSpotMaps!==E||w.numLightProbes!==b)&&(i.directional.length=d,i.spot.length=g,i.rectArea.length=v,i.point.length=p,i.hemi.length=m,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=x+E-A,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=b,w.directionalLength=d,w.pointLength=p,w.spotLength=g,w.rectAreaLength=v,w.hemiLength=m,w.numDirectionalShadows=M,w.numPointShadows=y,w.numSpotShadows=x,w.numSpotMaps=E,w.numLightProbes=b,i.version=Pw++)}function l(c,f){let h=0,u=0,d=0,p=0,g=0,v=f.matrixWorldInverse;for(let m=0,M=c.length;m<M;m++){let y=c[m];if(y.isDirectionalLight){let x=i.directional[h];x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(v),h++}else if(y.isSpotLight){let x=i.spot[d];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(v),x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(v),d++}else if(y.isRectAreaLight){let x=i.rectArea[p];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(v),o.identity(),r.copy(y.matrixWorld),r.premultiply(v),o.extractRotation(r),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),p++}else if(y.isPointLight){let x=i.point[u];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(v),u++}else if(y.isHemisphereLight){let x=i.hemi[g];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(v),g++}}}return{setup:a,setupView:l,state:i}}function lv(t){let e=new Lw(t),n=[],i=[];function s(f){c.camera=f,n.length=0,i.length=0}function r(f){n.push(f)}function o(f){i.push(f)}function a(){e.setup(n)}function l(f){e.setupView(n,f)}let c={lightsArray:n,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Dw(t){let e=new WeakMap;function n(s,r=0){let o=e.get(s),a;return o===void 0?(a=new lv(t),e.set(s,[a])):r>=o.length?(a=new lv(t),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:n,dispose:i}}var kw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Fw=`uniform sampler2D shadow_pass;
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
}`;function Uw(t,e,n){let i=new Ta,s=new Oe,r=new Oe,o=new on,a=new Zf({depthPacking:M1}),l=new jf,c={},f=n.maxTextureSize,h={[xs]:Si,[Si]:xs,[An]:An},u=new Dt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Oe},radius:{value:4}},vertexShader:kw,fragmentShader:Fw}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new Wt;p.setAttribute("position",new ei(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new nn(p,u),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fp;let m=this.type;this.render=function(A,b,w){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||A.length===0)return;let _=t.getRenderTarget(),S=t.getActiveCubeFace(),P=t.getActiveMipmapLevel(),F=t.state;F.setBlending(bs),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let k=m!==Gs&&this.type===Gs,L=m===Gs&&this.type!==Gs;for(let B=0,W=A.length;B<W;B++){let ee=A[B],q=ee.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",ee,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let le=q.getFrameExtents();if(s.multiply(le),r.copy(q.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/le.x),s.x=r.x*le.x,q.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/le.y),s.y=r.y*le.y,q.mapSize.y=r.y)),q.map===null||k===!0||L===!0){let Se=this.type!==Gs?{minFilter:Li,magFilter:Li}:{};q.map!==null&&q.map.dispose(),q.map=new Xn(s.x,s.y,Se),q.map.texture.name=ee.name+".shadowMap",q.camera.updateProjectionMatrix()}t.setRenderTarget(q.map),t.clear();let _e=q.getViewportCount();for(let Se=0;Se<_e;Se++){let Ne=q.getViewport(Se);o.set(r.x*Ne.x,r.y*Ne.y,r.x*Ne.z,r.y*Ne.w),F.viewport(o),q.updateMatrices(ee,Se),i=q.getFrustum(),x(b,w,q.camera,ee,this.type)}q.isPointLightShadow!==!0&&this.type===Gs&&M(q,w),q.needsUpdate=!1}m=this.type,v.needsUpdate=!1,t.setRenderTarget(_,S,P)};function M(A,b){let w=e.update(g);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Xn(s.x,s.y)),u.uniforms.shadow_pass.value=A.map.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,t.setRenderTarget(A.mapPass),t.clear(),t.renderBufferDirect(b,null,w,u,g,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,t.setRenderTarget(A.map),t.clear(),t.renderBufferDirect(b,null,w,d,g,null)}function y(A,b,w,_){let S=null,P=w.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(P!==void 0)S=P;else if(S=w.isPointLight===!0?l:a,t.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let F=S.uuid,k=b.uuid,L=c[F];L===void 0&&(L={},c[F]=L);let B=L[k];B===void 0&&(B=S.clone(),L[k]=B,b.addEventListener("dispose",E)),S=B}if(S.visible=b.visible,S.wireframe=b.wireframe,_===Gs?S.side=b.shadowSide!==null?b.shadowSide:b.side:S.side=b.shadowSide!==null?b.shadowSide:h[b.side],S.alphaMap=b.alphaMap,S.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,S.map=b.map,S.clipShadows=b.clipShadows,S.clippingPlanes=b.clippingPlanes,S.clipIntersection=b.clipIntersection,S.displacementMap=b.displacementMap,S.displacementScale=b.displacementScale,S.displacementBias=b.displacementBias,S.wireframeLinewidth=b.wireframeLinewidth,S.linewidth=b.linewidth,w.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let F=t.properties.get(S);F.light=w}return S}function x(A,b,w,_,S){if(A.visible===!1)return;if(A.layers.test(b.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&S===Gs)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,A.matrixWorld);let k=e.update(A),L=A.material;if(Array.isArray(L)){let B=k.groups;for(let W=0,ee=B.length;W<ee;W++){let q=B[W],le=L[q.materialIndex];if(le&&le.visible){let _e=y(A,le,_,S);A.onBeforeShadow(t,A,b,w,k,_e,q),t.renderBufferDirect(w,null,k,_e,A,q),A.onAfterShadow(t,A,b,w,k,_e,q)}}}else if(L.visible){let B=y(A,L,_,S);A.onBeforeShadow(t,A,b,w,k,B,null),t.renderBufferDirect(w,null,k,B,A,null),A.onAfterShadow(t,A,b,w,k,B,null)}}let F=A.children;for(let k=0,L=F.length;k<L;k++)x(F[k],b,w,_,S)}function E(A){A.target.removeEventListener("dispose",E);for(let w in c){let _=c[w],S=A.target.uuid;S in _&&(_[S].dispose(),delete _[S])}}}var Bw={[hh]:uh,[dh]:gh,[ph]:vh,[mo]:mh,[uh]:hh,[gh]:dh,[vh]:ph,[mh]:mo};function Nw(t,e){function n(){let J=!1,Qe=new on,ve=null,Ae=new on(0,0,0,0);return{setMask:function(tt){ve!==tt&&!J&&(t.colorMask(tt,tt,tt,tt),ve=tt)},setLocked:function(tt){J=tt},setClear:function(tt,$e,Tt,un,tn){tn===!0&&(tt*=un,$e*=un,Tt*=un),Qe.set(tt,$e,Tt,un),Ae.equals(Qe)===!1&&(t.clearColor(tt,$e,Tt,un),Ae.copy(Qe))},reset:function(){J=!1,ve=null,Ae.set(-1,0,0,0)}}}function i(){let J=!1,Qe=!1,ve=null,Ae=null,tt=null;return{setReversed:function($e){if(Qe!==$e){let Tt=e.get("EXT_clip_control");$e?Tt.clipControlEXT(Tt.LOWER_LEFT_EXT,Tt.ZERO_TO_ONE_EXT):Tt.clipControlEXT(Tt.LOWER_LEFT_EXT,Tt.NEGATIVE_ONE_TO_ONE_EXT),Qe=$e;let un=tt;tt=null,this.setClear(un)}},getReversed:function(){return Qe},setTest:function($e){$e?Me(t.DEPTH_TEST):te(t.DEPTH_TEST)},setMask:function($e){ve!==$e&&!J&&(t.depthMask($e),ve=$e)},setFunc:function($e){if(Qe&&($e=Bw[$e]),Ae!==$e){switch($e){case hh:t.depthFunc(t.NEVER);break;case uh:t.depthFunc(t.ALWAYS);break;case dh:t.depthFunc(t.LESS);break;case mo:t.depthFunc(t.LEQUAL);break;case ph:t.depthFunc(t.EQUAL);break;case mh:t.depthFunc(t.GEQUAL);break;case gh:t.depthFunc(t.GREATER);break;case vh:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}Ae=$e}},setLocked:function($e){J=$e},setClear:function($e){tt!==$e&&(Qe&&($e=1-$e),t.clearDepth($e),tt=$e)},reset:function(){J=!1,ve=null,Ae=null,tt=null,Qe=!1}}}function s(){let J=!1,Qe=null,ve=null,Ae=null,tt=null,$e=null,Tt=null,un=null,tn=null;return{setTest:function(Ht){J||(Ht?Me(t.STENCIL_TEST):te(t.STENCIL_TEST))},setMask:function(Ht){Qe!==Ht&&!J&&(t.stencilMask(Ht),Qe=Ht)},setFunc:function(Ht,On,Jn){(ve!==Ht||Ae!==On||tt!==Jn)&&(t.stencilFunc(Ht,On,Jn),ve=Ht,Ae=On,tt=Jn)},setOp:function(Ht,On,Jn){($e!==Ht||Tt!==On||un!==Jn)&&(t.stencilOp(Ht,On,Jn),$e=Ht,Tt=On,un=Jn)},setLocked:function(Ht){J=Ht},setClear:function(Ht){tn!==Ht&&(t.clearStencil(Ht),tn=Ht)},reset:function(){J=!1,Qe=null,ve=null,Ae=null,tt=null,$e=null,Tt=null,un=null,tn=null}}}let r=new n,o=new i,a=new s,l=new WeakMap,c=new WeakMap,f={},h={},u=new WeakMap,d=[],p=null,g=!1,v=null,m=null,M=null,y=null,x=null,E=null,A=null,b=new ct(0,0,0),w=0,_=!1,S=null,P=null,F=null,k=null,L=null,B=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,ee=0,q=t.getParameter(t.VERSION);q.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(q)[1]),W=ee>=1):q.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),W=ee>=2);let le=null,_e={},Se=t.getParameter(t.SCISSOR_BOX),Ne=t.getParameter(t.VIEWPORT),We=new on().fromArray(Se),fe=new on().fromArray(Ne);function ye(J,Qe,ve,Ae){let tt=new Uint8Array(4),$e=t.createTexture();t.bindTexture(J,$e),t.texParameteri(J,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(J,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Tt=0;Tt<ve;Tt++)J===t.TEXTURE_3D||J===t.TEXTURE_2D_ARRAY?t.texImage3D(Qe,0,t.RGBA,1,1,Ae,0,t.RGBA,t.UNSIGNED_BYTE,tt):t.texImage2D(Qe+Tt,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,tt);return $e}let De={};De[t.TEXTURE_2D]=ye(t.TEXTURE_2D,t.TEXTURE_2D,1),De[t.TEXTURE_CUBE_MAP]=ye(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),De[t.TEXTURE_2D_ARRAY]=ye(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),De[t.TEXTURE_3D]=ye(t.TEXTURE_3D,t.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Me(t.DEPTH_TEST),o.setFunc(mo),se(!1),re(kp),Me(t.CULL_FACE),R(bs);function Me(J){f[J]!==!0&&(t.enable(J),f[J]=!0)}function te(J){f[J]!==!1&&(t.disable(J),f[J]=!1)}function ke(J,Qe){return h[J]!==Qe?(t.bindFramebuffer(J,Qe),h[J]=Qe,J===t.DRAW_FRAMEBUFFER&&(h[t.FRAMEBUFFER]=Qe),J===t.FRAMEBUFFER&&(h[t.DRAW_FRAMEBUFFER]=Qe),!0):!1}function Ce(J,Qe){let ve=d,Ae=!1;if(J){ve=u.get(Qe),ve===void 0&&(ve=[],u.set(Qe,ve));let tt=J.textures;if(ve.length!==tt.length||ve[0]!==t.COLOR_ATTACHMENT0){for(let $e=0,Tt=tt.length;$e<Tt;$e++)ve[$e]=t.COLOR_ATTACHMENT0+$e;ve.length=tt.length,Ae=!0}}else ve[0]!==t.BACK&&(ve[0]=t.BACK,Ae=!0);Ae&&t.drawBuffers(ve)}function Re(J){return p!==J?(t.useProgram(J),p=J,!0):!1}let V={[_s]:t.FUNC_ADD,[n1]:t.FUNC_SUBTRACT,[i1]:t.FUNC_REVERSE_SUBTRACT};V[s1]=t.MIN,V[r1]=t.MAX;let ce={[fh]:t.ZERO,[Ia]:t.ONE,[o1]:t.SRC_COLOR,[Lf]:t.SRC_ALPHA,[u1]:t.SRC_ALPHA_SATURATE,[f1]:t.DST_COLOR,[l1]:t.DST_ALPHA,[a1]:t.ONE_MINUS_SRC_COLOR,[Df]:t.ONE_MINUS_SRC_ALPHA,[h1]:t.ONE_MINUS_DST_COLOR,[c1]:t.ONE_MINUS_DST_ALPHA,[d1]:t.CONSTANT_COLOR,[p1]:t.ONE_MINUS_CONSTANT_COLOR,[m1]:t.CONSTANT_ALPHA,[g1]:t.ONE_MINUS_CONSTANT_ALPHA};function R(J,Qe,ve,Ae,tt,$e,Tt,un,tn,Ht){if(J===bs){g===!0&&(te(t.BLEND),g=!1);return}if(g===!1&&(Me(t.BLEND),g=!0),J!==ch){if(J!==v||Ht!==_){if((m!==_s||x!==_s)&&(t.blendEquation(t.FUNC_ADD),m=_s,x=_s),Ht)switch(J){case ys:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Di:t.blendFunc(t.ONE,t.ONE);break;case Up:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Bp:t.blendFuncSeparate(t.ZERO,t.SRC_COLOR,t.ZERO,t.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",J);break}else switch(J){case ys:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Di:t.blendFunc(t.SRC_ALPHA,t.ONE);break;case Up:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Bp:t.blendFunc(t.ZERO,t.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",J);break}M=null,y=null,E=null,A=null,b.set(0,0,0),w=0,v=J,_=Ht}return}tt=tt||Qe,$e=$e||ve,Tt=Tt||Ae,(Qe!==m||tt!==x)&&(t.blendEquationSeparate(V[Qe],V[tt]),m=Qe,x=tt),(ve!==M||Ae!==y||$e!==E||Tt!==A)&&(t.blendFuncSeparate(ce[ve],ce[Ae],ce[$e],ce[Tt]),M=ve,y=Ae,E=$e,A=Tt),(un.equals(b)===!1||tn!==w)&&(t.blendColor(un.r,un.g,un.b,tn),b.copy(un),w=tn),v=J,_=!1}function $(J,Qe){J.side===An?te(t.CULL_FACE):Me(t.CULL_FACE);let ve=J.side===Si;Qe&&(ve=!ve),se(ve),J.blending===ys&&J.transparent===!1?R(bs):R(J.blending,J.blendEquation,J.blendSrc,J.blendDst,J.blendEquationAlpha,J.blendSrcAlpha,J.blendDstAlpha,J.blendColor,J.blendAlpha,J.premultipliedAlpha),o.setFunc(J.depthFunc),o.setTest(J.depthTest),o.setMask(J.depthWrite),r.setMask(J.colorWrite);let Ae=J.stencilWrite;a.setTest(Ae),Ae&&(a.setMask(J.stencilWriteMask),a.setFunc(J.stencilFunc,J.stencilRef,J.stencilFuncMask),a.setOp(J.stencilFail,J.stencilZFail,J.stencilZPass)),Ve(J.polygonOffset,J.polygonOffsetFactor,J.polygonOffsetUnits),J.alphaToCoverage===!0?Me(t.SAMPLE_ALPHA_TO_COVERAGE):te(t.SAMPLE_ALPHA_TO_COVERAGE)}function se(J){S!==J&&(J?t.frontFace(t.CW):t.frontFace(t.CCW),S=J)}function re(J){J!==e1?(Me(t.CULL_FACE),J!==P&&(J===kp?t.cullFace(t.BACK):J===t1?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):te(t.CULL_FACE),P=J}function ne(J){J!==F&&(W&&t.lineWidth(J),F=J)}function Ve(J,Qe,ve){J?(Me(t.POLYGON_OFFSET_FILL),(k!==Qe||L!==ve)&&(t.polygonOffset(Qe,ve),k=Qe,L=ve)):te(t.POLYGON_OFFSET_FILL)}function ie(J){J?Me(t.SCISSOR_TEST):te(t.SCISSOR_TEST)}function I(J){J===void 0&&(J=t.TEXTURE0+B-1),le!==J&&(t.activeTexture(J),le=J)}function C(J,Qe,ve){ve===void 0&&(le===null?ve=t.TEXTURE0+B-1:ve=le);let Ae=_e[ve];Ae===void 0&&(Ae={type:void 0,texture:void 0},_e[ve]=Ae),(Ae.type!==J||Ae.texture!==Qe)&&(le!==ve&&(t.activeTexture(ve),le=ve),t.bindTexture(J,Qe||De[J]),Ae.type=J,Ae.texture=Qe)}function Z(){let J=_e[le];J!==void 0&&J.type!==void 0&&(t.bindTexture(J.type,null),J.type=void 0,J.texture=void 0)}function me(){try{t.compressedTexImage2D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function ge(){try{t.compressedTexImage3D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function oe(){try{t.texSubImage2D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function Je(){try{t.texSubImage3D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function He(){try{t.compressedTexSubImage2D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function nt(){try{t.compressedTexSubImage3D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function at(){try{t.texStorage2D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function Ee(){try{t.texStorage3D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function et(){try{t.texImage2D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function ut(){try{t.texImage3D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function mt(J){We.equals(J)===!1&&(t.scissor(J.x,J.y,J.z,J.w),We.copy(J))}function rt(J){fe.equals(J)===!1&&(t.viewport(J.x,J.y,J.z,J.w),fe.copy(J))}function it(J,Qe){let ve=c.get(Qe);ve===void 0&&(ve=new WeakMap,c.set(Qe,ve));let Ae=ve.get(J);Ae===void 0&&(Ae=t.getUniformBlockIndex(Qe,J.name),ve.set(J,Ae))}function Ye(J,Qe){let Ae=c.get(Qe).get(J);l.get(Qe)!==Ae&&(t.uniformBlockBinding(Qe,Ae,J.__bindingPointIndex),l.set(Qe,Ae))}function Mt(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),o.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),f={},le=null,_e={},h={},u=new WeakMap,d=[],p=null,g=!1,v=null,m=null,M=null,y=null,x=null,E=null,A=null,b=new ct(0,0,0),w=0,_=!1,S=null,P=null,F=null,k=null,L=null,We.set(0,0,t.canvas.width,t.canvas.height),fe.set(0,0,t.canvas.width,t.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Me,disable:te,bindFramebuffer:ke,drawBuffers:Ce,useProgram:Re,setBlending:R,setMaterial:$,setFlipSided:se,setCullFace:re,setLineWidth:ne,setPolygonOffset:Ve,setScissorTest:ie,activeTexture:I,bindTexture:C,unbindTexture:Z,compressedTexImage2D:me,compressedTexImage3D:ge,texImage2D:et,texImage3D:ut,updateUBOMapping:it,uniformBlockBinding:Ye,texStorage2D:at,texStorage3D:Ee,texSubImage2D:oe,texSubImage3D:Je,compressedTexSubImage2D:He,compressedTexSubImage3D:nt,scissor:mt,viewport:rt,reset:Mt}}function Ow(t,e,n,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Oe,f=new WeakMap,h,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(I,C){return d?new OffscreenCanvas(I,C):_a("canvas")}function g(I,C,Z){let me=1,ge=ie(I);if((ge.width>Z||ge.height>Z)&&(me=Z/Math.max(ge.width,ge.height)),me<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let oe=Math.floor(me*ge.width),Je=Math.floor(me*ge.height);h===void 0&&(h=p(oe,Je));let He=C?p(oe,Je):h;return He.width=oe,He.height=Je,He.getContext("2d").drawImage(I,0,0,oe,Je),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ge.width+"x"+ge.height+") to ("+oe+"x"+Je+")."),He}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ge.width+"x"+ge.height+")."),I;return I}function v(I){return I.generateMipmaps}function m(I){t.generateMipmap(I)}function M(I){return I.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?t.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function y(I,C,Z,me,ge=!1){if(I!==null){if(t[I]!==void 0)return t[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let oe=C;if(C===t.RED&&(Z===t.FLOAT&&(oe=t.R32F),Z===t.HALF_FLOAT&&(oe=t.R16F),Z===t.UNSIGNED_BYTE&&(oe=t.R8)),C===t.RED_INTEGER&&(Z===t.UNSIGNED_BYTE&&(oe=t.R8UI),Z===t.UNSIGNED_SHORT&&(oe=t.R16UI),Z===t.UNSIGNED_INT&&(oe=t.R32UI),Z===t.BYTE&&(oe=t.R8I),Z===t.SHORT&&(oe=t.R16I),Z===t.INT&&(oe=t.R32I)),C===t.RG&&(Z===t.FLOAT&&(oe=t.RG32F),Z===t.HALF_FLOAT&&(oe=t.RG16F),Z===t.UNSIGNED_BYTE&&(oe=t.RG8)),C===t.RG_INTEGER&&(Z===t.UNSIGNED_BYTE&&(oe=t.RG8UI),Z===t.UNSIGNED_SHORT&&(oe=t.RG16UI),Z===t.UNSIGNED_INT&&(oe=t.RG32UI),Z===t.BYTE&&(oe=t.RG8I),Z===t.SHORT&&(oe=t.RG16I),Z===t.INT&&(oe=t.RG32I)),C===t.RGB_INTEGER&&(Z===t.UNSIGNED_BYTE&&(oe=t.RGB8UI),Z===t.UNSIGNED_SHORT&&(oe=t.RGB16UI),Z===t.UNSIGNED_INT&&(oe=t.RGB32UI),Z===t.BYTE&&(oe=t.RGB8I),Z===t.SHORT&&(oe=t.RGB16I),Z===t.INT&&(oe=t.RGB32I)),C===t.RGBA_INTEGER&&(Z===t.UNSIGNED_BYTE&&(oe=t.RGBA8UI),Z===t.UNSIGNED_SHORT&&(oe=t.RGBA16UI),Z===t.UNSIGNED_INT&&(oe=t.RGBA32UI),Z===t.BYTE&&(oe=t.RGBA8I),Z===t.SHORT&&(oe=t.RGBA16I),Z===t.INT&&(oe=t.RGBA32I)),C===t.RGB&&Z===t.UNSIGNED_INT_5_9_9_9_REV&&(oe=t.RGB9_E5),C===t.RGBA){let Je=ge?Cl:Jt.getTransfer(me);Z===t.FLOAT&&(oe=t.RGBA32F),Z===t.HALF_FLOAT&&(oe=t.RGBA16F),Z===t.UNSIGNED_BYTE&&(oe=Je===cn?t.SRGB8_ALPHA8:t.RGBA8),Z===t.UNSIGNED_SHORT_4_4_4_4&&(oe=t.RGBA4),Z===t.UNSIGNED_SHORT_5_5_5_1&&(oe=t.RGB5_A1)}return(oe===t.R16F||oe===t.R32F||oe===t.RG16F||oe===t.RG32F||oe===t.RGBA16F||oe===t.RGBA32F)&&e.get("EXT_color_buffer_float"),oe}function x(I,C){let Z;return I?C===null||C===Br||C===Da?Z=t.DEPTH24_STENCIL8:C===Ts?Z=t.DEPTH32F_STENCIL8:C===La&&(Z=t.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Br||C===Da?Z=t.DEPTH_COMPONENT24:C===Ts?Z=t.DEPTH_COMPONENT32F:C===La&&(Z=t.DEPTH_COMPONENT16),Z}function E(I,C){return v(I)===!0||I.isFramebufferTexture&&I.minFilter!==Li&&I.minFilter!==ti?Math.log2(Math.max(C.width,C.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?C.mipmaps.length:1}function A(I){let C=I.target;C.removeEventListener("dispose",A),w(C),C.isVideoTexture&&f.delete(C)}function b(I){let C=I.target;C.removeEventListener("dispose",b),S(C)}function w(I){let C=i.get(I);if(C.__webglInit===void 0)return;let Z=I.source,me=u.get(Z);if(me){let ge=me[C.__cacheKey];ge.usedTimes--,ge.usedTimes===0&&_(I),Object.keys(me).length===0&&u.delete(Z)}i.remove(I)}function _(I){let C=i.get(I);t.deleteTexture(C.__webglTexture);let Z=I.source,me=u.get(Z);delete me[C.__cacheKey],o.memory.textures--}function S(I){let C=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let me=0;me<6;me++){if(Array.isArray(C.__webglFramebuffer[me]))for(let ge=0;ge<C.__webglFramebuffer[me].length;ge++)t.deleteFramebuffer(C.__webglFramebuffer[me][ge]);else t.deleteFramebuffer(C.__webglFramebuffer[me]);C.__webglDepthbuffer&&t.deleteRenderbuffer(C.__webglDepthbuffer[me])}else{if(Array.isArray(C.__webglFramebuffer))for(let me=0;me<C.__webglFramebuffer.length;me++)t.deleteFramebuffer(C.__webglFramebuffer[me]);else t.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&t.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&t.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let me=0;me<C.__webglColorRenderbuffer.length;me++)C.__webglColorRenderbuffer[me]&&t.deleteRenderbuffer(C.__webglColorRenderbuffer[me]);C.__webglDepthRenderbuffer&&t.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let Z=I.textures;for(let me=0,ge=Z.length;me<ge;me++){let oe=i.get(Z[me]);oe.__webglTexture&&(t.deleteTexture(oe.__webglTexture),o.memory.textures--),i.remove(Z[me])}i.remove(I)}let P=0;function F(){P=0}function k(){let I=P;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),P+=1,I}function L(I){let C=[];return C.push(I.wrapS),C.push(I.wrapT),C.push(I.wrapR||0),C.push(I.magFilter),C.push(I.minFilter),C.push(I.anisotropy),C.push(I.internalFormat),C.push(I.format),C.push(I.type),C.push(I.generateMipmaps),C.push(I.premultiplyAlpha),C.push(I.flipY),C.push(I.unpackAlignment),C.push(I.colorSpace),C.join()}function B(I,C){let Z=i.get(I);if(I.isVideoTexture&&ne(I),I.isRenderTargetTexture===!1&&I.version>0&&Z.__version!==I.version){let me=I.image;if(me===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(me.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{fe(Z,I,C);return}}n.bindTexture(t.TEXTURE_2D,Z.__webglTexture,t.TEXTURE0+C)}function W(I,C){let Z=i.get(I);if(I.version>0&&Z.__version!==I.version){fe(Z,I,C);return}n.bindTexture(t.TEXTURE_2D_ARRAY,Z.__webglTexture,t.TEXTURE0+C)}function ee(I,C){let Z=i.get(I);if(I.version>0&&Z.__version!==I.version){fe(Z,I,C);return}n.bindTexture(t.TEXTURE_3D,Z.__webglTexture,t.TEXTURE0+C)}function q(I,C){let Z=i.get(I);if(I.version>0&&Z.__version!==I.version){ye(Z,I,C);return}n.bindTexture(t.TEXTURE_CUBE_MAP,Z.__webglTexture,t.TEXTURE0+C)}let le={[Dr]:t.REPEAT,[Lr]:t.CLAMP_TO_EDGE,[kf]:t.MIRRORED_REPEAT},_e={[Li]:t.NEAREST,[y1]:t.NEAREST_MIPMAP_NEAREST,[oc]:t.NEAREST_MIPMAP_LINEAR,[ti]:t.LINEAR,[Eh]:t.LINEAR_MIPMAP_NEAREST,[ns]:t.LINEAR_MIPMAP_LINEAR},Se={[S1]:t.NEVER,[R1]:t.ALWAYS,[w1]:t.LESS,[$p]:t.LEQUAL,[T1]:t.EQUAL,[C1]:t.GEQUAL,[A1]:t.GREATER,[E1]:t.NOTEQUAL};function Ne(I,C){if(C.type===Ts&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===ti||C.magFilter===Eh||C.magFilter===oc||C.magFilter===ns||C.minFilter===ti||C.minFilter===Eh||C.minFilter===oc||C.minFilter===ns)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(I,t.TEXTURE_WRAP_S,le[C.wrapS]),t.texParameteri(I,t.TEXTURE_WRAP_T,le[C.wrapT]),(I===t.TEXTURE_3D||I===t.TEXTURE_2D_ARRAY)&&t.texParameteri(I,t.TEXTURE_WRAP_R,le[C.wrapR]),t.texParameteri(I,t.TEXTURE_MAG_FILTER,_e[C.magFilter]),t.texParameteri(I,t.TEXTURE_MIN_FILTER,_e[C.minFilter]),C.compareFunction&&(t.texParameteri(I,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(I,t.TEXTURE_COMPARE_FUNC,Se[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Li||C.minFilter!==oc&&C.minFilter!==ns||C.type===Ts&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){let Z=e.get("EXT_texture_filter_anisotropic");t.texParameterf(I,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function We(I,C){let Z=!1;I.__webglInit===void 0&&(I.__webglInit=!0,C.addEventListener("dispose",A));let me=C.source,ge=u.get(me);ge===void 0&&(ge={},u.set(me,ge));let oe=L(C);if(oe!==I.__cacheKey){ge[oe]===void 0&&(ge[oe]={texture:t.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),ge[oe].usedTimes++;let Je=ge[I.__cacheKey];Je!==void 0&&(ge[I.__cacheKey].usedTimes--,Je.usedTimes===0&&_(C)),I.__cacheKey=oe,I.__webglTexture=ge[oe].texture}return Z}function fe(I,C,Z){let me=t.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(me=t.TEXTURE_2D_ARRAY),C.isData3DTexture&&(me=t.TEXTURE_3D);let ge=We(I,C),oe=C.source;n.bindTexture(me,I.__webglTexture,t.TEXTURE0+Z);let Je=i.get(oe);if(oe.version!==Je.__version||ge===!0){n.activeTexture(t.TEXTURE0+Z);let He=Jt.getPrimaries(Jt.workingColorSpace),nt=C.colorSpace===As?null:Jt.getPrimaries(C.colorSpace),at=C.colorSpace===As||He===nt?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,C.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,at);let Ee=g(C.image,!1,s.maxTextureSize);Ee=Ve(C,Ee);let et=r.convert(C.format,C.colorSpace),ut=r.convert(C.type),mt=y(C.internalFormat,et,ut,C.colorSpace,C.isVideoTexture);Ne(me,C);let rt,it=C.mipmaps,Ye=C.isVideoTexture!==!0,Mt=Je.__version===void 0||ge===!0,J=oe.dataReady,Qe=E(C,Ee);if(C.isDepthTexture)mt=x(C.format===ka,C.type),Mt&&(Ye?n.texStorage2D(t.TEXTURE_2D,1,mt,Ee.width,Ee.height):n.texImage2D(t.TEXTURE_2D,0,mt,Ee.width,Ee.height,0,et,ut,null));else if(C.isDataTexture)if(it.length>0){Ye&&Mt&&n.texStorage2D(t.TEXTURE_2D,Qe,mt,it[0].width,it[0].height);for(let ve=0,Ae=it.length;ve<Ae;ve++)rt=it[ve],Ye?J&&n.texSubImage2D(t.TEXTURE_2D,ve,0,0,rt.width,rt.height,et,ut,rt.data):n.texImage2D(t.TEXTURE_2D,ve,mt,rt.width,rt.height,0,et,ut,rt.data);C.generateMipmaps=!1}else Ye?(Mt&&n.texStorage2D(t.TEXTURE_2D,Qe,mt,Ee.width,Ee.height),J&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,Ee.width,Ee.height,et,ut,Ee.data)):n.texImage2D(t.TEXTURE_2D,0,mt,Ee.width,Ee.height,0,et,ut,Ee.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){Ye&&Mt&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Qe,mt,it[0].width,it[0].height,Ee.depth);for(let ve=0,Ae=it.length;ve<Ae;ve++)if(rt=it[ve],C.format!==Fi)if(et!==null)if(Ye){if(J)if(C.layerUpdates.size>0){let tt=nm(rt.width,rt.height,C.format,C.type);for(let $e of C.layerUpdates){let Tt=rt.data.subarray($e*tt/rt.data.BYTES_PER_ELEMENT,($e+1)*tt/rt.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ve,0,0,$e,rt.width,rt.height,1,et,Tt)}C.clearLayerUpdates()}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ve,0,0,0,rt.width,rt.height,Ee.depth,et,rt.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,ve,mt,rt.width,rt.height,Ee.depth,0,rt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ye?J&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,ve,0,0,0,rt.width,rt.height,Ee.depth,et,ut,rt.data):n.texImage3D(t.TEXTURE_2D_ARRAY,ve,mt,rt.width,rt.height,Ee.depth,0,et,ut,rt.data)}else{Ye&&Mt&&n.texStorage2D(t.TEXTURE_2D,Qe,mt,it[0].width,it[0].height);for(let ve=0,Ae=it.length;ve<Ae;ve++)rt=it[ve],C.format!==Fi?et!==null?Ye?J&&n.compressedTexSubImage2D(t.TEXTURE_2D,ve,0,0,rt.width,rt.height,et,rt.data):n.compressedTexImage2D(t.TEXTURE_2D,ve,mt,rt.width,rt.height,0,rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ye?J&&n.texSubImage2D(t.TEXTURE_2D,ve,0,0,rt.width,rt.height,et,ut,rt.data):n.texImage2D(t.TEXTURE_2D,ve,mt,rt.width,rt.height,0,et,ut,rt.data)}else if(C.isDataArrayTexture)if(Ye){if(Mt&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Qe,mt,Ee.width,Ee.height,Ee.depth),J)if(C.layerUpdates.size>0){let ve=nm(Ee.width,Ee.height,C.format,C.type);for(let Ae of C.layerUpdates){let tt=Ee.data.subarray(Ae*ve/Ee.data.BYTES_PER_ELEMENT,(Ae+1)*ve/Ee.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,Ae,Ee.width,Ee.height,1,et,ut,tt)}C.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,Ee.width,Ee.height,Ee.depth,et,ut,Ee.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,mt,Ee.width,Ee.height,Ee.depth,0,et,ut,Ee.data);else if(C.isData3DTexture)Ye?(Mt&&n.texStorage3D(t.TEXTURE_3D,Qe,mt,Ee.width,Ee.height,Ee.depth),J&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,Ee.width,Ee.height,Ee.depth,et,ut,Ee.data)):n.texImage3D(t.TEXTURE_3D,0,mt,Ee.width,Ee.height,Ee.depth,0,et,ut,Ee.data);else if(C.isFramebufferTexture){if(Mt)if(Ye)n.texStorage2D(t.TEXTURE_2D,Qe,mt,Ee.width,Ee.height);else{let ve=Ee.width,Ae=Ee.height;for(let tt=0;tt<Qe;tt++)n.texImage2D(t.TEXTURE_2D,tt,mt,ve,Ae,0,et,ut,null),ve>>=1,Ae>>=1}}else if(it.length>0){if(Ye&&Mt){let ve=ie(it[0]);n.texStorage2D(t.TEXTURE_2D,Qe,mt,ve.width,ve.height)}for(let ve=0,Ae=it.length;ve<Ae;ve++)rt=it[ve],Ye?J&&n.texSubImage2D(t.TEXTURE_2D,ve,0,0,et,ut,rt):n.texImage2D(t.TEXTURE_2D,ve,mt,et,ut,rt);C.generateMipmaps=!1}else if(Ye){if(Mt){let ve=ie(Ee);n.texStorage2D(t.TEXTURE_2D,Qe,mt,ve.width,ve.height)}J&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,et,ut,Ee)}else n.texImage2D(t.TEXTURE_2D,0,mt,et,ut,Ee);v(C)&&m(me),Je.__version=oe.version,C.onUpdate&&C.onUpdate(C)}I.__version=C.version}function ye(I,C,Z){if(C.image.length!==6)return;let me=We(I,C),ge=C.source;n.bindTexture(t.TEXTURE_CUBE_MAP,I.__webglTexture,t.TEXTURE0+Z);let oe=i.get(ge);if(ge.version!==oe.__version||me===!0){n.activeTexture(t.TEXTURE0+Z);let Je=Jt.getPrimaries(Jt.workingColorSpace),He=C.colorSpace===As?null:Jt.getPrimaries(C.colorSpace),nt=C.colorSpace===As||Je===He?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,C.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let at=C.isCompressedTexture||C.image[0].isCompressedTexture,Ee=C.image[0]&&C.image[0].isDataTexture,et=[];for(let Ae=0;Ae<6;Ae++)!at&&!Ee?et[Ae]=g(C.image[Ae],!0,s.maxCubemapSize):et[Ae]=Ee?C.image[Ae].image:C.image[Ae],et[Ae]=Ve(C,et[Ae]);let ut=et[0],mt=r.convert(C.format,C.colorSpace),rt=r.convert(C.type),it=y(C.internalFormat,mt,rt,C.colorSpace),Ye=C.isVideoTexture!==!0,Mt=oe.__version===void 0||me===!0,J=ge.dataReady,Qe=E(C,ut);Ne(t.TEXTURE_CUBE_MAP,C);let ve;if(at){Ye&&Mt&&n.texStorage2D(t.TEXTURE_CUBE_MAP,Qe,it,ut.width,ut.height);for(let Ae=0;Ae<6;Ae++){ve=et[Ae].mipmaps;for(let tt=0;tt<ve.length;tt++){let $e=ve[tt];C.format!==Fi?mt!==null?Ye?J&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,tt,0,0,$e.width,$e.height,mt,$e.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,tt,it,$e.width,$e.height,0,$e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ye?J&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,tt,0,0,$e.width,$e.height,mt,rt,$e.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,tt,it,$e.width,$e.height,0,mt,rt,$e.data)}}}else{if(ve=C.mipmaps,Ye&&Mt){ve.length>0&&Qe++;let Ae=ie(et[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,Qe,it,Ae.width,Ae.height)}for(let Ae=0;Ae<6;Ae++)if(Ee){Ye?J&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,et[Ae].width,et[Ae].height,mt,rt,et[Ae].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,it,et[Ae].width,et[Ae].height,0,mt,rt,et[Ae].data);for(let tt=0;tt<ve.length;tt++){let Tt=ve[tt].image[Ae].image;Ye?J&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,tt+1,0,0,Tt.width,Tt.height,mt,rt,Tt.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,tt+1,it,Tt.width,Tt.height,0,mt,rt,Tt.data)}}else{Ye?J&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,mt,rt,et[Ae]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,it,mt,rt,et[Ae]);for(let tt=0;tt<ve.length;tt++){let $e=ve[tt];Ye?J&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,tt+1,0,0,mt,rt,$e.image[Ae]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,tt+1,it,mt,rt,$e.image[Ae])}}}v(C)&&m(t.TEXTURE_CUBE_MAP),oe.__version=ge.version,C.onUpdate&&C.onUpdate(C)}I.__version=C.version}function De(I,C,Z,me,ge,oe){let Je=r.convert(Z.format,Z.colorSpace),He=r.convert(Z.type),nt=y(Z.internalFormat,Je,He,Z.colorSpace),at=i.get(C),Ee=i.get(Z);if(Ee.__renderTarget=C,!at.__hasExternalTextures){let et=Math.max(1,C.width>>oe),ut=Math.max(1,C.height>>oe);ge===t.TEXTURE_3D||ge===t.TEXTURE_2D_ARRAY?n.texImage3D(ge,oe,nt,et,ut,C.depth,0,Je,He,null):n.texImage2D(ge,oe,nt,et,ut,0,Je,He,null)}n.bindFramebuffer(t.FRAMEBUFFER,I),re(C)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,me,ge,Ee.__webglTexture,0,se(C)):(ge===t.TEXTURE_2D||ge>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&ge<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,me,ge,Ee.__webglTexture,oe),n.bindFramebuffer(t.FRAMEBUFFER,null)}function Me(I,C,Z){if(t.bindRenderbuffer(t.RENDERBUFFER,I),C.depthBuffer){let me=C.depthTexture,ge=me&&me.isDepthTexture?me.type:null,oe=x(C.stencilBuffer,ge),Je=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,He=se(C);re(C)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,He,oe,C.width,C.height):Z?t.renderbufferStorageMultisample(t.RENDERBUFFER,He,oe,C.width,C.height):t.renderbufferStorage(t.RENDERBUFFER,oe,C.width,C.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,Je,t.RENDERBUFFER,I)}else{let me=C.textures;for(let ge=0;ge<me.length;ge++){let oe=me[ge],Je=r.convert(oe.format,oe.colorSpace),He=r.convert(oe.type),nt=y(oe.internalFormat,Je,He,oe.colorSpace),at=se(C);Z&&re(C)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,at,nt,C.width,C.height):re(C)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,at,nt,C.width,C.height):t.renderbufferStorage(t.RENDERBUFFER,nt,C.width,C.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function te(I,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(t.FRAMEBUFFER,I),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let me=i.get(C.depthTexture);me.__renderTarget=C,(!me.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),B(C.depthTexture,0);let ge=me.__webglTexture,oe=se(C);if(C.depthTexture.format===xa)re(C)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,ge,0,oe):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,ge,0);else if(C.depthTexture.format===ka)re(C)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,ge,0,oe):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,ge,0);else throw new Error("Unknown depthTexture format")}function ke(I){let C=i.get(I),Z=I.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==I.depthTexture){let me=I.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),me){let ge=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,me.removeEventListener("dispose",ge)};me.addEventListener("dispose",ge),C.__depthDisposeCallback=ge}C.__boundDepthTexture=me}if(I.depthTexture&&!C.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");let me=I.texture.mipmaps;me&&me.length>0?te(C.__webglFramebuffer[0],I):te(C.__webglFramebuffer,I)}else if(Z){C.__webglDepthbuffer=[];for(let me=0;me<6;me++)if(n.bindFramebuffer(t.FRAMEBUFFER,C.__webglFramebuffer[me]),C.__webglDepthbuffer[me]===void 0)C.__webglDepthbuffer[me]=t.createRenderbuffer(),Me(C.__webglDepthbuffer[me],I,!1);else{let ge=I.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,oe=C.__webglDepthbuffer[me];t.bindRenderbuffer(t.RENDERBUFFER,oe),t.framebufferRenderbuffer(t.FRAMEBUFFER,ge,t.RENDERBUFFER,oe)}}else{let me=I.texture.mipmaps;if(me&&me.length>0?n.bindFramebuffer(t.FRAMEBUFFER,C.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=t.createRenderbuffer(),Me(C.__webglDepthbuffer,I,!1);else{let ge=I.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,oe=C.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,oe),t.framebufferRenderbuffer(t.FRAMEBUFFER,ge,t.RENDERBUFFER,oe)}}n.bindFramebuffer(t.FRAMEBUFFER,null)}function Ce(I,C,Z){let me=i.get(I);C!==void 0&&De(me.__webglFramebuffer,I,I.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),Z!==void 0&&ke(I)}function Re(I){let C=I.texture,Z=i.get(I),me=i.get(C);I.addEventListener("dispose",b);let ge=I.textures,oe=I.isWebGLCubeRenderTarget===!0,Je=ge.length>1;if(Je||(me.__webglTexture===void 0&&(me.__webglTexture=t.createTexture()),me.__version=C.version,o.memory.textures++),oe){Z.__webglFramebuffer=[];for(let He=0;He<6;He++)if(C.mipmaps&&C.mipmaps.length>0){Z.__webglFramebuffer[He]=[];for(let nt=0;nt<C.mipmaps.length;nt++)Z.__webglFramebuffer[He][nt]=t.createFramebuffer()}else Z.__webglFramebuffer[He]=t.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){Z.__webglFramebuffer=[];for(let He=0;He<C.mipmaps.length;He++)Z.__webglFramebuffer[He]=t.createFramebuffer()}else Z.__webglFramebuffer=t.createFramebuffer();if(Je)for(let He=0,nt=ge.length;He<nt;He++){let at=i.get(ge[He]);at.__webglTexture===void 0&&(at.__webglTexture=t.createTexture(),o.memory.textures++)}if(I.samples>0&&re(I)===!1){Z.__webglMultisampledFramebuffer=t.createFramebuffer(),Z.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let He=0;He<ge.length;He++){let nt=ge[He];Z.__webglColorRenderbuffer[He]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,Z.__webglColorRenderbuffer[He]);let at=r.convert(nt.format,nt.colorSpace),Ee=r.convert(nt.type),et=y(nt.internalFormat,at,Ee,nt.colorSpace,I.isXRRenderTarget===!0),ut=se(I);t.renderbufferStorageMultisample(t.RENDERBUFFER,ut,et,I.width,I.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+He,t.RENDERBUFFER,Z.__webglColorRenderbuffer[He])}t.bindRenderbuffer(t.RENDERBUFFER,null),I.depthBuffer&&(Z.__webglDepthRenderbuffer=t.createRenderbuffer(),Me(Z.__webglDepthRenderbuffer,I,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(oe){n.bindTexture(t.TEXTURE_CUBE_MAP,me.__webglTexture),Ne(t.TEXTURE_CUBE_MAP,C);for(let He=0;He<6;He++)if(C.mipmaps&&C.mipmaps.length>0)for(let nt=0;nt<C.mipmaps.length;nt++)De(Z.__webglFramebuffer[He][nt],I,C,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+He,nt);else De(Z.__webglFramebuffer[He],I,C,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+He,0);v(C)&&m(t.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(Je){for(let He=0,nt=ge.length;He<nt;He++){let at=ge[He],Ee=i.get(at);n.bindTexture(t.TEXTURE_2D,Ee.__webglTexture),Ne(t.TEXTURE_2D,at),De(Z.__webglFramebuffer,I,at,t.COLOR_ATTACHMENT0+He,t.TEXTURE_2D,0),v(at)&&m(t.TEXTURE_2D)}n.unbindTexture()}else{let He=t.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(He=I.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(He,me.__webglTexture),Ne(He,C),C.mipmaps&&C.mipmaps.length>0)for(let nt=0;nt<C.mipmaps.length;nt++)De(Z.__webglFramebuffer[nt],I,C,t.COLOR_ATTACHMENT0,He,nt);else De(Z.__webglFramebuffer,I,C,t.COLOR_ATTACHMENT0,He,0);v(C)&&m(He),n.unbindTexture()}I.depthBuffer&&ke(I)}function V(I){let C=I.textures;for(let Z=0,me=C.length;Z<me;Z++){let ge=C[Z];if(v(ge)){let oe=M(I),Je=i.get(ge).__webglTexture;n.bindTexture(oe,Je),m(oe),n.unbindTexture()}}}let ce=[],R=[];function $(I){if(I.samples>0){if(re(I)===!1){let C=I.textures,Z=I.width,me=I.height,ge=t.COLOR_BUFFER_BIT,oe=I.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Je=i.get(I),He=C.length>1;if(He)for(let at=0;at<C.length;at++)n.bindFramebuffer(t.FRAMEBUFFER,Je.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+at,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,Je.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+at,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,Je.__webglMultisampledFramebuffer);let nt=I.texture.mipmaps;nt&&nt.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Je.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Je.__webglFramebuffer);for(let at=0;at<C.length;at++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ge|=t.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ge|=t.STENCIL_BUFFER_BIT)),He){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,Je.__webglColorRenderbuffer[at]);let Ee=i.get(C[at]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,Ee,0)}t.blitFramebuffer(0,0,Z,me,0,0,Z,me,ge,t.NEAREST),l===!0&&(ce.length=0,R.length=0,ce.push(t.COLOR_ATTACHMENT0+at),I.depthBuffer&&I.resolveDepthBuffer===!1&&(ce.push(oe),R.push(oe),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,R)),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,ce))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),He)for(let at=0;at<C.length;at++){n.bindFramebuffer(t.FRAMEBUFFER,Je.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+at,t.RENDERBUFFER,Je.__webglColorRenderbuffer[at]);let Ee=i.get(C[at]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,Je.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+at,t.TEXTURE_2D,Ee,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Je.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let C=I.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[C])}}}function se(I){return Math.min(s.maxSamples,I.samples)}function re(I){let C=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function ne(I){let C=o.render.frame;f.get(I)!==C&&(f.set(I,C),I.update())}function Ve(I,C){let Z=I.colorSpace,me=I.format,ge=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||Z!==lr&&Z!==As&&(Jt.getTransfer(Z)===cn?(me!==Fi||ge!==ws)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),C}function ie(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=F,this.setTexture2D=B,this.setTexture2DArray=W,this.setTexture3D=ee,this.setTextureCube=q,this.rebindTextures=Ce,this.setupRenderTarget=Re,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=$,this.setupDepthRenderbuffer=ke,this.setupFrameBufferTexture=De,this.useMultisampledRTT=re}function zw(t,e){function n(i,s=As){let r,o=Jt.getTransfer(s);if(i===ws)return t.UNSIGNED_BYTE;if(i===Rh)return t.UNSIGNED_SHORT_4_4_4_4;if(i===Ph)return t.UNSIGNED_SHORT_5_5_5_1;if(i===Hp)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===zp)return t.BYTE;if(i===Vp)return t.SHORT;if(i===La)return t.UNSIGNED_SHORT;if(i===Ch)return t.INT;if(i===Br)return t.UNSIGNED_INT;if(i===Ts)return t.FLOAT;if(i===ki)return t.HALF_FLOAT;if(i===Gp)return t.ALPHA;if(i===Wp)return t.RGB;if(i===Fi)return t.RGBA;if(i===xa)return t.DEPTH_COMPONENT;if(i===ka)return t.DEPTH_STENCIL;if(i===Ih)return t.RED;if(i===Lh)return t.RED_INTEGER;if(i===Xp)return t.RG;if(i===Dh)return t.RG_INTEGER;if(i===kh)return t.RGBA_INTEGER;if(i===ac||i===lc||i===cc||i===fc)if(o===cn)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ac)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===lc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===cc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===fc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ac)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===lc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===cc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===fc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Fh||i===Uh||i===Bh||i===Nh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Fh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Uh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Bh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Nh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Oh||i===zh||i===Vh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Oh||i===zh)return o===cn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Vh)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Hh||i===Gh||i===Wh||i===Xh||i===qh||i===Yh||i===$h||i===Kh||i===Zh||i===jh||i===Jh||i===Qh||i===eu||i===tu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Hh)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Gh)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Wh)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Xh)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===qh)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Yh)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===$h)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Kh)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Zh)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===jh)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Jh)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Qh)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===eu)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===tu)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===hc||i===nu||i===iu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===hc)return o===cn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===nu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===iu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===qp||i===su||i===ru||i===ou)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===hc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===su)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ru)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ou)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Da?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}var Vw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Hw=`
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

}`,mm=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n,i){if(this.texture===null){let s=new Mi,r=e.properties.get(s);r.__webglTexture=n.texture,(n.depthNear!==i.depthNear||n.depthFar!==i.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let n=e.cameras[0].viewport,i=new Dt({vertexShader:Vw,fragmentShader:Hw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new nn(new Zt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},gm=class extends cr{constructor(e,n){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,f=null,h=null,u=null,d=null,p=null,g=new mm,v=n.getContextAttributes(),m=null,M=null,y=[],x=[],E=new Oe,A=null,b=new oi;b.viewport=new on;let w=new oi;w.viewport=new on;let _=[b,w],S=new ah,P=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(fe){let ye=y[fe];return ye===void 0&&(ye=new Sa,y[fe]=ye),ye.getTargetRaySpace()},this.getControllerGrip=function(fe){let ye=y[fe];return ye===void 0&&(ye=new Sa,y[fe]=ye),ye.getGripSpace()},this.getHand=function(fe){let ye=y[fe];return ye===void 0&&(ye=new Sa,y[fe]=ye),ye.getHandSpace()};function k(fe){let ye=x.indexOf(fe.inputSource);if(ye===-1)return;let De=y[ye];De!==void 0&&(De.update(fe.inputSource,fe.frame,c||o),De.dispatchEvent({type:fe.type,data:fe.inputSource}))}function L(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",B);for(let fe=0;fe<y.length;fe++){let ye=x[fe];ye!==null&&(x[fe]=null,y[fe].disconnect(ye))}P=null,F=null,g.reset(),e.setRenderTarget(m),d=null,u=null,h=null,s=null,M=null,We.stop(),i.isPresenting=!1,e.setPixelRatio(A),e.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(fe){r=fe,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(fe){a=fe,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(fe){c=fe},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(fe){if(s=fe,s!==null){if(m=e.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",L),s.addEventListener("inputsourceschange",B),v.xrCompatible!==!0&&await n.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(E),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let De=null,Me=null,te=null;v.depth&&(te=v.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,De=v.stencil?ka:xa,Me=v.stencil?Da:Br);let ke={colorFormat:n.RGBA8,depthFormat:te,scaleFactor:r};h=new XRWebGLBinding(s,n),u=h.createProjectionLayer(ke),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),M=new Xn(u.textureWidth,u.textureHeight,{format:Fi,type:ws,depthTexture:new Bl(u.textureWidth,u.textureHeight,Me,void 0,void 0,void 0,void 0,void 0,void 0,De),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let De={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,n,De),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Xn(d.framebufferWidth,d.framebufferHeight,{format:Fi,type:ws,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),We.setContext(s),We.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function B(fe){for(let ye=0;ye<fe.removed.length;ye++){let De=fe.removed[ye],Me=x.indexOf(De);Me>=0&&(x[Me]=null,y[Me].disconnect(De))}for(let ye=0;ye<fe.added.length;ye++){let De=fe.added[ye],Me=x.indexOf(De);if(Me===-1){for(let ke=0;ke<y.length;ke++)if(ke>=x.length){x.push(De),Me=ke;break}else if(x[ke]===null){x[ke]=De,Me=ke;break}if(Me===-1)break}let te=y[Me];te&&te.connect(De)}}let W=new z,ee=new z;function q(fe,ye,De){W.setFromMatrixPosition(ye.matrixWorld),ee.setFromMatrixPosition(De.matrixWorld);let Me=W.distanceTo(ee),te=ye.projectionMatrix.elements,ke=De.projectionMatrix.elements,Ce=te[14]/(te[10]-1),Re=te[14]/(te[10]+1),V=(te[9]+1)/te[5],ce=(te[9]-1)/te[5],R=(te[8]-1)/te[0],$=(ke[8]+1)/ke[0],se=Ce*R,re=Ce*$,ne=Me/(-R+$),Ve=ne*-R;if(ye.matrixWorld.decompose(fe.position,fe.quaternion,fe.scale),fe.translateX(Ve),fe.translateZ(ne),fe.matrixWorld.compose(fe.position,fe.quaternion,fe.scale),fe.matrixWorldInverse.copy(fe.matrixWorld).invert(),te[10]===-1)fe.projectionMatrix.copy(ye.projectionMatrix),fe.projectionMatrixInverse.copy(ye.projectionMatrixInverse);else{let ie=Ce+ne,I=Re+ne,C=se-Ve,Z=re+(Me-Ve),me=V*Re/I*ie,ge=ce*Re/I*ie;fe.projectionMatrix.makePerspective(C,Z,me,ge,ie,I),fe.projectionMatrixInverse.copy(fe.projectionMatrix).invert()}}function le(fe,ye){ye===null?fe.matrixWorld.copy(fe.matrix):fe.matrixWorld.multiplyMatrices(ye.matrixWorld,fe.matrix),fe.matrixWorldInverse.copy(fe.matrixWorld).invert()}this.updateCamera=function(fe){if(s===null)return;let ye=fe.near,De=fe.far;g.texture!==null&&(g.depthNear>0&&(ye=g.depthNear),g.depthFar>0&&(De=g.depthFar)),S.near=w.near=b.near=ye,S.far=w.far=b.far=De,(P!==S.near||F!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),P=S.near,F=S.far),b.layers.mask=fe.layers.mask|2,w.layers.mask=fe.layers.mask|4,S.layers.mask=b.layers.mask|w.layers.mask;let Me=fe.parent,te=S.cameras;le(S,Me);for(let ke=0;ke<te.length;ke++)le(te[ke],Me);te.length===2?q(S,b,w):S.projectionMatrix.copy(b.projectionMatrix),_e(fe,S,Me)};function _e(fe,ye,De){De===null?fe.matrix.copy(ye.matrixWorld):(fe.matrix.copy(De.matrixWorld),fe.matrix.invert(),fe.matrix.multiply(ye.matrixWorld)),fe.matrix.decompose(fe.position,fe.quaternion,fe.scale),fe.updateMatrixWorld(!0),fe.projectionMatrix.copy(ye.projectionMatrix),fe.projectionMatrixInverse.copy(ye.projectionMatrixInverse),fe.isPerspectiveCamera&&(fe.fov=ya*2*Math.atan(1/fe.projectionMatrix.elements[5]),fe.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(fe){l=fe,u!==null&&(u.fixedFoveation=fe),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=fe)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(S)};let Se=null;function Ne(fe,ye){if(f=ye.getViewerPose(c||o),p=ye,f!==null){let De=f.views;d!==null&&(e.setRenderTargetFramebuffer(M,d.framebuffer),e.setRenderTarget(M));let Me=!1;De.length!==S.cameras.length&&(S.cameras.length=0,Me=!0);for(let Ce=0;Ce<De.length;Ce++){let Re=De[Ce],V=null;if(d!==null)V=d.getViewport(Re);else{let R=h.getViewSubImage(u,Re);V=R.viewport,Ce===0&&(e.setRenderTargetTextures(M,R.colorTexture,R.depthStencilTexture),e.setRenderTarget(M))}let ce=_[Ce];ce===void 0&&(ce=new oi,ce.layers.enable(Ce),ce.viewport=new on,_[Ce]=ce),ce.matrix.fromArray(Re.transform.matrix),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.projectionMatrix.fromArray(Re.projectionMatrix),ce.projectionMatrixInverse.copy(ce.projectionMatrix).invert(),ce.viewport.set(V.x,V.y,V.width,V.height),Ce===0&&(S.matrix.copy(ce.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),Me===!0&&S.cameras.push(ce)}let te=s.enabledFeatures;if(te&&te.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&h){let Ce=h.getDepthInformation(De[0]);Ce&&Ce.isValid&&Ce.texture&&g.init(e,Ce,s.renderState)}}for(let De=0;De<y.length;De++){let Me=x[De],te=y[De];Me!==null&&te!==void 0&&te.update(Me,ye,c||o)}Se&&Se(fe,ye),ye.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ye}),p=null}let We=new cv;We.setAnimationLoop(Ne),this.setAnimationLoop=function(fe){Se=fe},this.dispose=function(){}}},Po=new Gi,Gw=new an;function Ww(t,e){function n(v,m){v.matrixAutoUpdate===!0&&v.updateMatrix(),m.value.copy(v.matrix)}function i(v,m){m.color.getRGB(v.fogColor.value,Jp(t)),m.isFog?(v.fogNear.value=m.near,v.fogFar.value=m.far):m.isFogExp2&&(v.fogDensity.value=m.density)}function s(v,m,M,y,x){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(v,m):m.isMeshToonMaterial?(r(v,m),h(v,m)):m.isMeshPhongMaterial?(r(v,m),f(v,m)):m.isMeshStandardMaterial?(r(v,m),u(v,m),m.isMeshPhysicalMaterial&&d(v,m,x)):m.isMeshMatcapMaterial?(r(v,m),p(v,m)):m.isMeshDepthMaterial?r(v,m):m.isMeshDistanceMaterial?(r(v,m),g(v,m)):m.isMeshNormalMaterial?r(v,m):m.isLineBasicMaterial?(o(v,m),m.isLineDashedMaterial&&a(v,m)):m.isPointsMaterial?l(v,m,M,y):m.isSpriteMaterial?c(v,m):m.isShadowMaterial?(v.color.value.copy(m.color),v.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(v,m){v.opacity.value=m.opacity,m.color&&v.diffuse.value.copy(m.color),m.emissive&&v.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(v.map.value=m.map,n(m.map,v.mapTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,n(m.alphaMap,v.alphaMapTransform)),m.bumpMap&&(v.bumpMap.value=m.bumpMap,n(m.bumpMap,v.bumpMapTransform),v.bumpScale.value=m.bumpScale,m.side===Si&&(v.bumpScale.value*=-1)),m.normalMap&&(v.normalMap.value=m.normalMap,n(m.normalMap,v.normalMapTransform),v.normalScale.value.copy(m.normalScale),m.side===Si&&v.normalScale.value.negate()),m.displacementMap&&(v.displacementMap.value=m.displacementMap,n(m.displacementMap,v.displacementMapTransform),v.displacementScale.value=m.displacementScale,v.displacementBias.value=m.displacementBias),m.emissiveMap&&(v.emissiveMap.value=m.emissiveMap,n(m.emissiveMap,v.emissiveMapTransform)),m.specularMap&&(v.specularMap.value=m.specularMap,n(m.specularMap,v.specularMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest);let M=e.get(m),y=M.envMap,x=M.envMapRotation;y&&(v.envMap.value=y,Po.copy(x),Po.x*=-1,Po.y*=-1,Po.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Po.y*=-1,Po.z*=-1),v.envMapRotation.value.setFromMatrix4(Gw.makeRotationFromEuler(Po)),v.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,v.reflectivity.value=m.reflectivity,v.ior.value=m.ior,v.refractionRatio.value=m.refractionRatio),m.lightMap&&(v.lightMap.value=m.lightMap,v.lightMapIntensity.value=m.lightMapIntensity,n(m.lightMap,v.lightMapTransform)),m.aoMap&&(v.aoMap.value=m.aoMap,v.aoMapIntensity.value=m.aoMapIntensity,n(m.aoMap,v.aoMapTransform))}function o(v,m){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,m.map&&(v.map.value=m.map,n(m.map,v.mapTransform))}function a(v,m){v.dashSize.value=m.dashSize,v.totalSize.value=m.dashSize+m.gapSize,v.scale.value=m.scale}function l(v,m,M,y){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,v.size.value=m.size*M,v.scale.value=y*.5,m.map&&(v.map.value=m.map,n(m.map,v.uvTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,n(m.alphaMap,v.alphaMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest)}function c(v,m){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,v.rotation.value=m.rotation,m.map&&(v.map.value=m.map,n(m.map,v.mapTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,n(m.alphaMap,v.alphaMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest)}function f(v,m){v.specular.value.copy(m.specular),v.shininess.value=Math.max(m.shininess,1e-4)}function h(v,m){m.gradientMap&&(v.gradientMap.value=m.gradientMap)}function u(v,m){v.metalness.value=m.metalness,m.metalnessMap&&(v.metalnessMap.value=m.metalnessMap,n(m.metalnessMap,v.metalnessMapTransform)),v.roughness.value=m.roughness,m.roughnessMap&&(v.roughnessMap.value=m.roughnessMap,n(m.roughnessMap,v.roughnessMapTransform)),m.envMap&&(v.envMapIntensity.value=m.envMapIntensity)}function d(v,m,M){v.ior.value=m.ior,m.sheen>0&&(v.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),v.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(v.sheenColorMap.value=m.sheenColorMap,n(m.sheenColorMap,v.sheenColorMapTransform)),m.sheenRoughnessMap&&(v.sheenRoughnessMap.value=m.sheenRoughnessMap,n(m.sheenRoughnessMap,v.sheenRoughnessMapTransform))),m.clearcoat>0&&(v.clearcoat.value=m.clearcoat,v.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(v.clearcoatMap.value=m.clearcoatMap,n(m.clearcoatMap,v.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,n(m.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(v.clearcoatNormalMap.value=m.clearcoatNormalMap,n(m.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Si&&v.clearcoatNormalScale.value.negate())),m.dispersion>0&&(v.dispersion.value=m.dispersion),m.iridescence>0&&(v.iridescence.value=m.iridescence,v.iridescenceIOR.value=m.iridescenceIOR,v.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],v.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(v.iridescenceMap.value=m.iridescenceMap,n(m.iridescenceMap,v.iridescenceMapTransform)),m.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=m.iridescenceThicknessMap,n(m.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),m.transmission>0&&(v.transmission.value=m.transmission,v.transmissionSamplerMap.value=M.texture,v.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(v.transmissionMap.value=m.transmissionMap,n(m.transmissionMap,v.transmissionMapTransform)),v.thickness.value=m.thickness,m.thicknessMap&&(v.thicknessMap.value=m.thicknessMap,n(m.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=m.attenuationDistance,v.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(v.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(v.anisotropyMap.value=m.anisotropyMap,n(m.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=m.specularIntensity,v.specularColor.value.copy(m.specularColor),m.specularColorMap&&(v.specularColorMap.value=m.specularColorMap,n(m.specularColorMap,v.specularColorMapTransform)),m.specularIntensityMap&&(v.specularIntensityMap.value=m.specularIntensityMap,n(m.specularIntensityMap,v.specularIntensityMapTransform))}function p(v,m){m.matcap&&(v.matcap.value=m.matcap)}function g(v,m){let M=e.get(m).light;v.referencePosition.value.setFromMatrixPosition(M.matrixWorld),v.nearDistance.value=M.shadow.camera.near,v.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Xw(t,e,n,i){let s={},r={},o=[],a=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,y){let x=y.program;i.uniformBlockBinding(M,x)}function c(M,y){let x=s[M.id];x===void 0&&(p(M),x=f(M),s[M.id]=x,M.addEventListener("dispose",v));let E=y.program;i.updateUBOMapping(M,E);let A=e.render.frame;r[M.id]!==A&&(u(M),r[M.id]=A)}function f(M){let y=h();M.__bindingPointIndex=y;let x=t.createBuffer(),E=M.__size,A=M.usage;return t.bindBuffer(t.UNIFORM_BUFFER,x),t.bufferData(t.UNIFORM_BUFFER,E,A),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,y,x),x}function h(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(M){let y=s[M.id],x=M.uniforms,E=M.__cache;t.bindBuffer(t.UNIFORM_BUFFER,y);for(let A=0,b=x.length;A<b;A++){let w=Array.isArray(x[A])?x[A]:[x[A]];for(let _=0,S=w.length;_<S;_++){let P=w[_];if(d(P,A,_,E)===!0){let F=P.__offset,k=Array.isArray(P.value)?P.value:[P.value],L=0;for(let B=0;B<k.length;B++){let W=k[B],ee=g(W);typeof W=="number"||typeof W=="boolean"?(P.__data[0]=W,t.bufferSubData(t.UNIFORM_BUFFER,F+L,P.__data)):W.isMatrix3?(P.__data[0]=W.elements[0],P.__data[1]=W.elements[1],P.__data[2]=W.elements[2],P.__data[3]=0,P.__data[4]=W.elements[3],P.__data[5]=W.elements[4],P.__data[6]=W.elements[5],P.__data[7]=0,P.__data[8]=W.elements[6],P.__data[9]=W.elements[7],P.__data[10]=W.elements[8],P.__data[11]=0):(W.toArray(P.__data,L),L+=ee.storage/Float32Array.BYTES_PER_ELEMENT)}t.bufferSubData(t.UNIFORM_BUFFER,F,P.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function d(M,y,x,E){let A=M.value,b=y+"_"+x;if(E[b]===void 0)return typeof A=="number"||typeof A=="boolean"?E[b]=A:E[b]=A.clone(),!0;{let w=E[b];if(typeof A=="number"||typeof A=="boolean"){if(w!==A)return E[b]=A,!0}else if(w.equals(A)===!1)return w.copy(A),!0}return!1}function p(M){let y=M.uniforms,x=0,E=16;for(let b=0,w=y.length;b<w;b++){let _=Array.isArray(y[b])?y[b]:[y[b]];for(let S=0,P=_.length;S<P;S++){let F=_[S],k=Array.isArray(F.value)?F.value:[F.value];for(let L=0,B=k.length;L<B;L++){let W=k[L],ee=g(W),q=x%E,le=q%ee.boundary,_e=q+le;x+=le,_e!==0&&E-_e<ee.storage&&(x+=E-_e),F.__data=new Float32Array(ee.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=x,x+=ee.storage}}}let A=x%E;return A>0&&(x+=E-A),M.__size=x,M.__cache={},this}function g(M){let y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=48,y.storage=48):M.isMatrix4?(y.boundary=64,y.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),y}function v(M){let y=M.target;y.removeEventListener("dispose",v);let x=o.indexOf(y.__bindingPointIndex);o.splice(x,1),t.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function m(){for(let M in s)t.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}var hu=class{constructor(e={}){let{canvas:n=P1(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let p=new Uint32Array(4),g=new Int32Array(4),v=null,m=null,M=[],y=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ss,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,E=!1;this._outputColorSpace=Ln;let A=0,b=0,w=null,_=-1,S=null,P=new on,F=new on,k=null,L=new ct(0),B=0,W=n.width,ee=n.height,q=1,le=null,_e=null,Se=new on(0,0,W,ee),Ne=new on(0,0,W,ee),We=!1,fe=new Ta,ye=!1,De=!1,Me=new an,te=new an,ke=new z,Ce=new on,Re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},V=!1;function ce(){return w===null?q:1}let R=i;function $(T,U){return n.getContext(T,U)}try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${"176"}`),n.addEventListener("webglcontextlost",Ae,!1),n.addEventListener("webglcontextrestored",tt,!1),n.addEventListener("webglcontextcreationerror",$e,!1),R===null){let U="webgl2";if(R=$(U,T),R===null)throw $(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let se,re,ne,Ve,ie,I,C,Z,me,ge,oe,Je,He,nt,at,Ee,et,ut,mt,rt,it,Ye,Mt,J;function Qe(){se=new c3(R),se.init(),Ye=new zw(R,se),re=new n3(R,se,e,Ye),ne=new Nw(R,se),re.reverseDepthBuffer&&u&&ne.buffers.depth.setReversed(!0),Ve=new u3(R),ie=new Tw,I=new Ow(R,se,ne,ie,re,Ye,Ve),C=new s3(x),Z=new l3(x),me=new xM(R),Mt=new e3(R,me),ge=new f3(R,me,Ve,Mt),oe=new p3(R,ge,me,Ve),mt=new d3(R,re,I),Ee=new i3(ie),Je=new ww(x,C,Z,se,re,Mt,Ee),He=new Ww(x,ie),nt=new Ew,at=new Dw(se),ut=new QS(x,C,Z,ne,oe,d,l),et=new Uw(x,oe,re),J=new Xw(R,Ve,re,ne),rt=new t3(R,se,Ve),it=new h3(R,se,Ve),Ve.programs=Je.programs,x.capabilities=re,x.extensions=se,x.properties=ie,x.renderLists=nt,x.shadowMap=et,x.state=ne,x.info=Ve}Qe();let ve=new gm(x,R);this.xr=ve,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let T=se.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=se.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(T){T!==void 0&&(q=T,this.setSize(W,ee,!1))},this.getSize=function(T){return T.set(W,ee)},this.setSize=function(T,U,N=!0){if(ve.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=T,ee=U,n.width=Math.floor(T*q),n.height=Math.floor(U*q),N===!0&&(n.style.width=T+"px",n.style.height=U+"px"),this.setViewport(0,0,T,U)},this.getDrawingBufferSize=function(T){return T.set(W*q,ee*q).floor()},this.setDrawingBufferSize=function(T,U,N){W=T,ee=U,q=N,n.width=Math.floor(T*N),n.height=Math.floor(U*N),this.setViewport(0,0,T,U)},this.getCurrentViewport=function(T){return T.copy(P)},this.getViewport=function(T){return T.copy(Se)},this.setViewport=function(T,U,N,j){T.isVector4?Se.set(T.x,T.y,T.z,T.w):Se.set(T,U,N,j),ne.viewport(P.copy(Se).multiplyScalar(q).round())},this.getScissor=function(T){return T.copy(Ne)},this.setScissor=function(T,U,N,j){T.isVector4?Ne.set(T.x,T.y,T.z,T.w):Ne.set(T,U,N,j),ne.scissor(F.copy(Ne).multiplyScalar(q).round())},this.getScissorTest=function(){return We},this.setScissorTest=function(T){ne.setScissorTest(We=T)},this.setOpaqueSort=function(T){le=T},this.setTransparentSort=function(T){_e=T},this.getClearColor=function(T){return T.copy(ut.getClearColor())},this.setClearColor=function(){ut.setClearColor(...arguments)},this.getClearAlpha=function(){return ut.getClearAlpha()},this.setClearAlpha=function(){ut.setClearAlpha(...arguments)},this.clear=function(T=!0,U=!0,N=!0){let j=0;if(T){let G=!1;if(w!==null){let xe=w.texture.format;G=xe===kh||xe===Dh||xe===Lh}if(G){let xe=w.texture.type,Te=xe===ws||xe===Br||xe===La||xe===Da||xe===Rh||xe===Ph,ze=ut.getClearColor(),Ge=ut.getClearAlpha(),lt=ze.r,Ze=ze.g,qe=ze.b;Te?(p[0]=lt,p[1]=Ze,p[2]=qe,p[3]=Ge,R.clearBufferuiv(R.COLOR,0,p)):(g[0]=lt,g[1]=Ze,g[2]=qe,g[3]=Ge,R.clearBufferiv(R.COLOR,0,g))}else j|=R.COLOR_BUFFER_BIT}U&&(j|=R.DEPTH_BUFFER_BIT),N&&(j|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",Ae,!1),n.removeEventListener("webglcontextrestored",tt,!1),n.removeEventListener("webglcontextcreationerror",$e,!1),ut.dispose(),nt.dispose(),at.dispose(),ie.dispose(),C.dispose(),Z.dispose(),oe.dispose(),Mt.dispose(),J.dispose(),Je.dispose(),ve.dispose(),ve.removeEventListener("sessionstart",yi),ve.removeEventListener("sessionend",zn),hi.stop()};function Ae(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function tt(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let T=Ve.autoReset,U=et.enabled,N=et.autoUpdate,j=et.needsUpdate,G=et.type;Qe(),Ve.autoReset=T,et.enabled=U,et.autoUpdate=N,et.needsUpdate=j,et.type=G}function $e(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Tt(T){let U=T.target;U.removeEventListener("dispose",Tt),un(U)}function un(T){tn(T),ie.remove(T)}function tn(T){let U=ie.get(T).programs;U!==void 0&&(U.forEach(function(N){Je.releaseProgram(N)}),T.isShaderMaterial&&Je.releaseShaderCache(T))}this.renderBufferDirect=function(T,U,N,j,G,xe){U===null&&(U=Re);let Te=G.isMesh&&G.matrixWorld.determinant()<0,ze=Q(T,U,N,j,G);ne.setMaterial(j,Te);let Ge=N.index,lt=1;if(j.wireframe===!0){if(Ge=ge.getWireframeAttribute(N),Ge===void 0)return;lt=2}let Ze=N.drawRange,qe=N.attributes.position,_t=Ze.start*lt,Rt=(Ze.start+Ze.count)*lt;xe!==null&&(_t=Math.max(_t,xe.start*lt),Rt=Math.min(Rt,(xe.start+xe.count)*lt)),Ge!==null?(_t=Math.max(_t,0),Rt=Math.min(Rt,Ge.count)):qe!=null&&(_t=Math.max(_t,0),Rt=Math.min(Rt,qe.count));let Ot=Rt-_t;if(Ot<0||Ot===1/0)return;Mt.setup(G,j,ze,N,Ge);let Gt,yt=rt;if(Ge!==null&&(Gt=me.get(Ge),yt=it,yt.setIndex(Gt)),G.isMesh)j.wireframe===!0?(ne.setLineWidth(j.wireframeLinewidth*ce()),yt.setMode(R.LINES)):yt.setMode(R.TRIANGLES);else if(G.isLine){let gt=j.linewidth;gt===void 0&&(gt=1),ne.setLineWidth(gt*ce()),G.isLineSegments?yt.setMode(R.LINES):G.isLineLoop?yt.setMode(R.LINE_LOOP):yt.setMode(R.LINE_STRIP)}else G.isPoints?yt.setMode(R.POINTS):G.isSprite&&yt.setMode(R.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)uc("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),yt.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(se.get("WEBGL_multi_draw"))yt.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let gt=G._multiDrawStarts,Pn=G._multiDrawCounts,kt=G._multiDrawCount,vt=Ge?me.get(Ge).bytesPerElement:1,It=ie.get(j).currentProgram.getUniforms();for(let st=0;st<kt;st++)It.setValue(R,"_gl_DrawID",st),yt.render(gt[st]/vt,Pn[st])}else if(G.isInstancedMesh)yt.renderInstances(_t,Ot,G.count);else if(N.isInstancedBufferGeometry){let gt=N._maxInstanceCount!==void 0?N._maxInstanceCount:1/0,Pn=Math.min(N.instanceCount,gt);yt.renderInstances(_t,Ot,Pn)}else yt.render(_t,Ot)};function Ht(T,U,N){T.transparent===!0&&T.side===An&&T.forceSinglePass===!1?(T.side=Si,T.needsUpdate=!0,Ke(T,U,N),T.side=xs,T.needsUpdate=!0,Ke(T,U,N),T.side=An):Ke(T,U,N)}this.compile=function(T,U,N=null){N===null&&(N=T),m=at.get(N),m.init(U),y.push(m),N.traverseVisible(function(G){G.isLight&&G.layers.test(U.layers)&&(m.pushLight(G),G.castShadow&&m.pushShadow(G))}),T!==N&&T.traverseVisible(function(G){G.isLight&&G.layers.test(U.layers)&&(m.pushLight(G),G.castShadow&&m.pushShadow(G))}),m.setupLights();let j=new Set;return T.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let xe=G.material;if(xe)if(Array.isArray(xe))for(let Te=0;Te<xe.length;Te++){let ze=xe[Te];Ht(ze,N,G),j.add(ze)}else Ht(xe,N,G),j.add(xe)}),m=y.pop(),j},this.compileAsync=function(T,U,N=null){let j=this.compile(T,U,N);return new Promise(G=>{function xe(){if(j.forEach(function(Te){ie.get(Te).currentProgram.isReady()&&j.delete(Te)}),j.size===0){G(T);return}setTimeout(xe,10)}se.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let On=null;function Jn(T){On&&On(T)}function yi(){hi.stop()}function zn(){hi.start()}let hi=new cv;hi.setAnimationLoop(Jn),typeof self<"u"&&hi.setContext(self),this.setAnimationLoop=function(T){On=T,ve.setAnimationLoop(T),T===null?hi.stop():hi.start()},ve.addEventListener("sessionstart",yi),ve.addEventListener("sessionend",zn),this.render=function(T,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ve.enabled===!0&&ve.isPresenting===!0&&(ve.cameraAutoUpdate===!0&&ve.updateCamera(U),U=ve.getCamera()),T.isScene===!0&&T.onBeforeRender(x,T,U,w),m=at.get(T,y.length),m.init(U),y.push(m),te.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),fe.setFromProjectionMatrix(te),De=this.localClippingEnabled,ye=Ee.init(this.clippingPlanes,De),v=nt.get(T,M.length),v.init(),M.push(v),ve.enabled===!0&&ve.isPresenting===!0){let xe=x.xr.getDepthSensingMesh();xe!==null&&K(xe,U,-1/0,x.sortObjects)}K(T,U,0,x.sortObjects),v.finish(),x.sortObjects===!0&&v.sort(le,_e),V=ve.enabled===!1||ve.isPresenting===!1||ve.hasDepthSensing()===!1,V&&ut.addToRenderList(v,T),this.info.render.frame++,ye===!0&&Ee.beginShadows();let N=m.state.shadowsArray;et.render(N,T,U),ye===!0&&Ee.endShadows(),this.info.autoReset===!0&&this.info.reset();let j=v.opaque,G=v.transmissive;if(m.setupLights(),U.isArrayCamera){let xe=U.cameras;if(G.length>0)for(let Te=0,ze=xe.length;Te<ze;Te++){let Ge=xe[Te];Le(j,G,T,Ge)}V&&ut.render(T);for(let Te=0,ze=xe.length;Te<ze;Te++){let Ge=xe[Te];we(v,T,Ge,Ge.viewport)}}else G.length>0&&Le(j,G,T,U),V&&ut.render(T),we(v,T,U);w!==null&&b===0&&(I.updateMultisampleRenderTarget(w),I.updateRenderTargetMipmap(w)),T.isScene===!0&&T.onAfterRender(x,T,U),Mt.resetDefaultState(),_=-1,S=null,y.pop(),y.length>0?(m=y[y.length-1],ye===!0&&Ee.setGlobalState(x.clippingPlanes,m.state.camera)):m=null,M.pop(),M.length>0?v=M[M.length-1]:v=null};function K(T,U,N,j){if(T.visible===!1)return;if(T.layers.test(U.layers)){if(T.isGroup)N=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(U);else if(T.isLight)m.pushLight(T),T.castShadow&&m.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||fe.intersectsSprite(T)){j&&Ce.setFromMatrixPosition(T.matrixWorld).applyMatrix4(te);let Te=oe.update(T),ze=T.material;ze.visible&&v.push(T,Te,ze,N,Ce.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||fe.intersectsObject(T))){let Te=oe.update(T),ze=T.material;if(j&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ce.copy(T.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),Ce.copy(Te.boundingSphere.center)),Ce.applyMatrix4(T.matrixWorld).applyMatrix4(te)),Array.isArray(ze)){let Ge=Te.groups;for(let lt=0,Ze=Ge.length;lt<Ze;lt++){let qe=Ge[lt],_t=ze[qe.materialIndex];_t&&_t.visible&&v.push(T,Te,_t,N,Ce.z,qe)}}else ze.visible&&v.push(T,Te,ze,N,Ce.z,null)}}let xe=T.children;for(let Te=0,ze=xe.length;Te<ze;Te++)K(xe[Te],U,N,j)}function we(T,U,N,j){let G=T.opaque,xe=T.transmissive,Te=T.transparent;m.setupLightsView(N),ye===!0&&Ee.setGlobalState(x.clippingPlanes,N),j&&ne.viewport(P.copy(j)),G.length>0&&he(G,U,N),xe.length>0&&he(xe,U,N),Te.length>0&&he(Te,U,N),ne.buffers.depth.setTest(!0),ne.buffers.depth.setMask(!0),ne.buffers.color.setMask(!0),ne.setPolygonOffset(!1)}function Le(T,U,N,j){if((N.isScene===!0?N.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[j.id]===void 0&&(m.state.transmissionRenderTarget[j.id]=new Xn(1,1,{generateMipmaps:!0,type:se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float")?ki:ws,minFilter:ns,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Jt.workingColorSpace}));let xe=m.state.transmissionRenderTarget[j.id],Te=j.viewport||P;xe.setSize(Te.z*x.transmissionResolutionScale,Te.w*x.transmissionResolutionScale);let ze=x.getRenderTarget();x.setRenderTarget(xe),x.getClearColor(L),B=x.getClearAlpha(),B<1&&x.setClearColor(16777215,.5),x.clear(),V&&ut.render(N);let Ge=x.toneMapping;x.toneMapping=Ss;let lt=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),m.setupLightsView(j),ye===!0&&Ee.setGlobalState(x.clippingPlanes,j),he(T,N,j),I.updateMultisampleRenderTarget(xe),I.updateRenderTargetMipmap(xe),se.has("WEBGL_multisampled_render_to_texture")===!1){let Ze=!1;for(let qe=0,_t=U.length;qe<_t;qe++){let Rt=U[qe],Ot=Rt.object,Gt=Rt.geometry,yt=Rt.material,gt=Rt.group;if(yt.side===An&&Ot.layers.test(j.layers)){let Pn=yt.side;yt.side=Si,yt.needsUpdate=!0,Pe(Ot,N,j,Gt,yt,gt),yt.side=Pn,yt.needsUpdate=!0,Ze=!0}}Ze===!0&&(I.updateMultisampleRenderTarget(xe),I.updateRenderTargetMipmap(xe))}x.setRenderTarget(ze),x.setClearColor(L,B),lt!==void 0&&(j.viewport=lt),x.toneMapping=Ge}function he(T,U,N){let j=U.isScene===!0?U.overrideMaterial:null;for(let G=0,xe=T.length;G<xe;G++){let Te=T[G],ze=Te.object,Ge=Te.geometry,lt=Te.group,Ze=Te.material;Ze.allowOverride===!0&&j!==null&&(Ze=j),ze.layers.test(N.layers)&&Pe(ze,U,N,Ge,Ze,lt)}}function Pe(T,U,N,j,G,xe){T.onBeforeRender(x,U,N,j,G,xe),T.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),G.onBeforeRender(x,U,N,j,T,xe),G.transparent===!0&&G.side===An&&G.forceSinglePass===!1?(G.side=Si,G.needsUpdate=!0,x.renderBufferDirect(N,U,j,G,T,xe),G.side=xs,G.needsUpdate=!0,x.renderBufferDirect(N,U,j,G,T,xe),G.side=An):x.renderBufferDirect(N,U,j,G,T,xe),T.onAfterRender(x,U,N,j,G,xe)}function Ke(T,U,N){U.isScene!==!0&&(U=Re);let j=ie.get(T),G=m.state.lights,xe=m.state.shadowsArray,Te=G.state.version,ze=Je.getParameters(T,G.state,xe,U,N),Ge=Je.getProgramCacheKey(ze),lt=j.programs;j.environment=T.isMeshStandardMaterial?U.environment:null,j.fog=U.fog,j.envMap=(T.isMeshStandardMaterial?Z:C).get(T.envMap||j.environment),j.envMapRotation=j.environment!==null&&T.envMap===null?U.environmentRotation:T.envMapRotation,lt===void 0&&(T.addEventListener("dispose",Tt),lt=new Map,j.programs=lt);let Ze=lt.get(Ge);if(Ze!==void 0){if(j.currentProgram===Ze&&j.lightsStateVersion===Te)return H(T,ze),Ze}else ze.uniforms=Je.getUniforms(T),T.onBeforeCompile(ze,x),Ze=Je.acquireProgram(ze,Ge),lt.set(Ge,Ze),j.uniforms=ze.uniforms;let qe=j.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(qe.clippingPlanes=Ee.uniform),H(T,ze),j.needsLights=be(T),j.lightsStateVersion=Te,j.needsLights&&(qe.ambientLightColor.value=G.state.ambient,qe.lightProbe.value=G.state.probe,qe.directionalLights.value=G.state.directional,qe.directionalLightShadows.value=G.state.directionalShadow,qe.spotLights.value=G.state.spot,qe.spotLightShadows.value=G.state.spotShadow,qe.rectAreaLights.value=G.state.rectArea,qe.ltc_1.value=G.state.rectAreaLTC1,qe.ltc_2.value=G.state.rectAreaLTC2,qe.pointLights.value=G.state.point,qe.pointLightShadows.value=G.state.pointShadow,qe.hemisphereLights.value=G.state.hemi,qe.directionalShadowMap.value=G.state.directionalShadowMap,qe.directionalShadowMatrix.value=G.state.directionalShadowMatrix,qe.spotShadowMap.value=G.state.spotShadowMap,qe.spotLightMatrix.value=G.state.spotLightMatrix,qe.spotLightMap.value=G.state.spotLightMap,qe.pointShadowMap.value=G.state.pointShadowMap,qe.pointShadowMatrix.value=G.state.pointShadowMatrix),j.currentProgram=Ze,j.uniformsList=null,Ze}function D(T){if(T.uniformsList===null){let U=T.currentProgram.getUniforms();T.uniformsList=Ba.seqWithValue(U.seq,T.uniforms)}return T.uniformsList}function H(T,U){let N=ie.get(T);N.outputColorSpace=U.outputColorSpace,N.batching=U.batching,N.batchingColor=U.batchingColor,N.instancing=U.instancing,N.instancingColor=U.instancingColor,N.instancingMorph=U.instancingMorph,N.skinning=U.skinning,N.morphTargets=U.morphTargets,N.morphNormals=U.morphNormals,N.morphColors=U.morphColors,N.morphTargetsCount=U.morphTargetsCount,N.numClippingPlanes=U.numClippingPlanes,N.numIntersection=U.numClipIntersection,N.vertexAlphas=U.vertexAlphas,N.vertexTangents=U.vertexTangents,N.toneMapping=U.toneMapping}function Q(T,U,N,j,G){U.isScene!==!0&&(U=Re),I.resetTextureUnits();let xe=U.fog,Te=j.isMeshStandardMaterial?U.environment:null,ze=w===null?x.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:lr,Ge=(j.isMeshStandardMaterial?Z:C).get(j.envMap||Te),lt=j.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,Ze=!!N.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),qe=!!N.morphAttributes.position,_t=!!N.morphAttributes.normal,Rt=!!N.morphAttributes.color,Ot=Ss;j.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(Ot=x.toneMapping);let Gt=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,yt=Gt!==void 0?Gt.length:0,gt=ie.get(j),Pn=m.state.lights;if(ye===!0&&(De===!0||T!==S)){let X=T===S&&j.id===_;Ee.setState(j,T,X)}let kt=!1;j.version===gt.__version?(gt.needsLights&&gt.lightsStateVersion!==Pn.state.version||gt.outputColorSpace!==ze||G.isBatchedMesh&&gt.batching===!1||!G.isBatchedMesh&&gt.batching===!0||G.isBatchedMesh&&gt.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&gt.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&gt.instancing===!1||!G.isInstancedMesh&&gt.instancing===!0||G.isSkinnedMesh&&gt.skinning===!1||!G.isSkinnedMesh&&gt.skinning===!0||G.isInstancedMesh&&gt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&gt.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&gt.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&gt.instancingMorph===!1&&G.morphTexture!==null||gt.envMap!==Ge||j.fog===!0&&gt.fog!==xe||gt.numClippingPlanes!==void 0&&(gt.numClippingPlanes!==Ee.numPlanes||gt.numIntersection!==Ee.numIntersection)||gt.vertexAlphas!==lt||gt.vertexTangents!==Ze||gt.morphTargets!==qe||gt.morphNormals!==_t||gt.morphColors!==Rt||gt.toneMapping!==Ot||gt.morphTargetsCount!==yt)&&(kt=!0):(kt=!0,gt.__version=j.version);let vt=gt.currentProgram;kt===!0&&(vt=Ke(j,U,G));let It=!1,st=!1,bn=!1,dt=vt.getUniforms(),In=gt.uniforms;if(ne.useProgram(vt.program)&&(It=!0,st=!0,bn=!0),j.id!==_&&(_=j.id,st=!0),It||S!==T){ne.buffers.depth.getReversed()?(Me.copy(T.projectionMatrix),L1(Me),D1(Me),dt.setValue(R,"projectionMatrix",Me)):dt.setValue(R,"projectionMatrix",T.projectionMatrix),dt.setValue(R,"viewMatrix",T.matrixWorldInverse);let pe=dt.map.cameraPosition;pe!==void 0&&pe.setValue(R,ke.setFromMatrixPosition(T.matrixWorld)),re.logarithmicDepthBuffer&&dt.setValue(R,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&dt.setValue(R,"isOrthographic",T.isOrthographicCamera===!0),S!==T&&(S=T,st=!0,bn=!0)}if(G.isSkinnedMesh){dt.setOptional(R,G,"bindMatrix"),dt.setOptional(R,G,"bindMatrixInverse");let X=G.skeleton;X&&(X.boneTexture===null&&X.computeBoneTexture(),dt.setValue(R,"boneTexture",X.boneTexture,I))}G.isBatchedMesh&&(dt.setOptional(R,G,"batchingTexture"),dt.setValue(R,"batchingTexture",G._matricesTexture,I),dt.setOptional(R,G,"batchingIdTexture"),dt.setValue(R,"batchingIdTexture",G._indirectTexture,I),dt.setOptional(R,G,"batchingColorTexture"),G._colorsTexture!==null&&dt.setValue(R,"batchingColorTexture",G._colorsTexture,I));let Y=N.morphAttributes;if((Y.position!==void 0||Y.normal!==void 0||Y.color!==void 0)&&mt.update(G,N,vt),(st||gt.receiveShadow!==G.receiveShadow)&&(gt.receiveShadow=G.receiveShadow,dt.setValue(R,"receiveShadow",G.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(In.envMap.value=Ge,In.flipEnvMap.value=Ge.isCubeTexture&&Ge.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&U.environment!==null&&(In.envMapIntensity.value=U.environmentIntensity),st&&(dt.setValue(R,"toneMappingExposure",x.toneMappingExposure),gt.needsLights&&ue(In,bn),xe&&j.fog===!0&&He.refreshFogUniforms(In,xe),He.refreshMaterialUniforms(In,j,q,ee,m.state.transmissionRenderTarget[T.id]),Ba.upload(R,D(gt),In,I)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Ba.upload(R,D(gt),In,I),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&dt.setValue(R,"center",G.center),dt.setValue(R,"modelViewMatrix",G.modelViewMatrix),dt.setValue(R,"normalMatrix",G.normalMatrix),dt.setValue(R,"modelMatrix",G.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let X=j.uniformsGroups;for(let pe=0,ae=X.length;pe<ae;pe++){let O=X[pe];J.update(O,vt),J.bind(O,vt)}}return vt}function ue(T,U){T.ambientLightColor.needsUpdate=U,T.lightProbe.needsUpdate=U,T.directionalLights.needsUpdate=U,T.directionalLightShadows.needsUpdate=U,T.pointLights.needsUpdate=U,T.pointLightShadows.needsUpdate=U,T.spotLights.needsUpdate=U,T.spotLightShadows.needsUpdate=U,T.rectAreaLights.needsUpdate=U,T.hemisphereLights.needsUpdate=U}function be(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(T,U,N){let j=ie.get(T);j.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),ie.get(T.texture).__webglTexture=U,ie.get(T.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:N,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,U){let N=ie.get(T);N.__webglFramebuffer=U,N.__useDefaultFramebuffer=U===void 0};let Fe=R.createFramebuffer();this.setRenderTarget=function(T,U=0,N=0){w=T,A=U,b=N;let j=!0,G=null,xe=!1,Te=!1;if(T){let Ge=ie.get(T);if(Ge.__useDefaultFramebuffer!==void 0)ne.bindFramebuffer(R.FRAMEBUFFER,null),j=!1;else if(Ge.__webglFramebuffer===void 0)I.setupRenderTarget(T);else if(Ge.__hasExternalTextures)I.rebindTextures(T,ie.get(T.texture).__webglTexture,ie.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let qe=T.depthTexture;if(Ge.__boundDepthTexture!==qe){if(qe!==null&&ie.has(qe)&&(T.width!==qe.image.width||T.height!==qe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(T)}}let lt=T.texture;(lt.isData3DTexture||lt.isDataArrayTexture||lt.isCompressedArrayTexture)&&(Te=!0);let Ze=ie.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ze[U])?G=Ze[U][N]:G=Ze[U],xe=!0):T.samples>0&&I.useMultisampledRTT(T)===!1?G=ie.get(T).__webglMultisampledFramebuffer:Array.isArray(Ze)?G=Ze[N]:G=Ze,P.copy(T.viewport),F.copy(T.scissor),k=T.scissorTest}else P.copy(Se).multiplyScalar(q).floor(),F.copy(Ne).multiplyScalar(q).floor(),k=We;if(N!==0&&(G=Fe),ne.bindFramebuffer(R.FRAMEBUFFER,G)&&j&&ne.drawBuffers(T,G),ne.viewport(P),ne.scissor(F),ne.setScissorTest(k),xe){let Ge=ie.get(T.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+U,Ge.__webglTexture,N)}else if(Te){let Ge=ie.get(T.texture),lt=U;R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,Ge.__webglTexture,N,lt)}else if(T!==null&&N!==0){let Ge=ie.get(T.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Ge.__webglTexture,N)}_=-1},this.readRenderTargetPixels=function(T,U,N,j,G,xe,Te){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=ie.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Te!==void 0&&(ze=ze[Te]),ze){ne.bindFramebuffer(R.FRAMEBUFFER,ze);try{let Ge=T.texture,lt=Ge.format,Ze=Ge.type;if(!re.textureFormatReadable(lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!re.textureTypeReadable(Ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=T.width-j&&N>=0&&N<=T.height-G&&R.readPixels(U,N,j,G,Ye.convert(lt),Ye.convert(Ze),xe)}finally{let Ge=w!==null?ie.get(w).__webglFramebuffer:null;ne.bindFramebuffer(R.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(T,U,N,j,G,xe,Te){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ze=ie.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Te!==void 0&&(ze=ze[Te]),ze)if(U>=0&&U<=T.width-j&&N>=0&&N<=T.height-G){ne.bindFramebuffer(R.FRAMEBUFFER,ze);let Ge=T.texture,lt=Ge.format,Ze=Ge.type;if(!re.textureFormatReadable(lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!re.textureTypeReadable(Ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let qe=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,qe),R.bufferData(R.PIXEL_PACK_BUFFER,xe.byteLength,R.STREAM_READ),R.readPixels(U,N,j,G,Ye.convert(lt),Ye.convert(Ze),0);let _t=w!==null?ie.get(w).__webglFramebuffer:null;ne.bindFramebuffer(R.FRAMEBUFFER,_t);let Rt=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await I1(R,Rt,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,qe),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,xe),R.deleteBuffer(qe),R.deleteSync(Rt),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,U=null,N=0){let j=Math.pow(2,-N),G=Math.floor(T.image.width*j),xe=Math.floor(T.image.height*j),Te=U!==null?U.x:0,ze=U!==null?U.y:0;I.setTexture2D(T,0),R.copyTexSubImage2D(R.TEXTURE_2D,N,0,0,Te,ze,G,xe),ne.unbindTexture()};let de=R.createFramebuffer(),Xe=R.createFramebuffer();this.copyTextureToTexture=function(T,U,N=null,j=null,G=0,xe=null){xe===null&&(G!==0?(uc("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),xe=G,G=0):xe=0);let Te,ze,Ge,lt,Ze,qe,_t,Rt,Ot,Gt=T.isCompressedTexture?T.mipmaps[xe]:T.image;if(N!==null)Te=N.max.x-N.min.x,ze=N.max.y-N.min.y,Ge=N.isBox3?N.max.z-N.min.z:1,lt=N.min.x,Ze=N.min.y,qe=N.isBox3?N.min.z:0;else{let Y=Math.pow(2,-G);Te=Math.floor(Gt.width*Y),ze=Math.floor(Gt.height*Y),T.isDataArrayTexture?Ge=Gt.depth:T.isData3DTexture?Ge=Math.floor(Gt.depth*Y):Ge=1,lt=0,Ze=0,qe=0}j!==null?(_t=j.x,Rt=j.y,Ot=j.z):(_t=0,Rt=0,Ot=0);let yt=Ye.convert(U.format),gt=Ye.convert(U.type),Pn;U.isData3DTexture?(I.setTexture3D(U,0),Pn=R.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(I.setTexture2DArray(U,0),Pn=R.TEXTURE_2D_ARRAY):(I.setTexture2D(U,0),Pn=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,U.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,U.unpackAlignment);let kt=R.getParameter(R.UNPACK_ROW_LENGTH),vt=R.getParameter(R.UNPACK_IMAGE_HEIGHT),It=R.getParameter(R.UNPACK_SKIP_PIXELS),st=R.getParameter(R.UNPACK_SKIP_ROWS),bn=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,Gt.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Gt.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,lt),R.pixelStorei(R.UNPACK_SKIP_ROWS,Ze),R.pixelStorei(R.UNPACK_SKIP_IMAGES,qe);let dt=T.isDataArrayTexture||T.isData3DTexture,In=U.isDataArrayTexture||U.isData3DTexture;if(T.isDepthTexture){let Y=ie.get(T),X=ie.get(U),pe=ie.get(Y.__renderTarget),ae=ie.get(X.__renderTarget);ne.bindFramebuffer(R.READ_FRAMEBUFFER,pe.__webglFramebuffer),ne.bindFramebuffer(R.DRAW_FRAMEBUFFER,ae.__webglFramebuffer);for(let O=0;O<Ge;O++)dt&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,ie.get(T).__webglTexture,G,qe+O),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,ie.get(U).__webglTexture,xe,Ot+O)),R.blitFramebuffer(lt,Ze,Te,ze,_t,Rt,Te,ze,R.DEPTH_BUFFER_BIT,R.NEAREST);ne.bindFramebuffer(R.READ_FRAMEBUFFER,null),ne.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(G!==0||T.isRenderTargetTexture||ie.has(T)){let Y=ie.get(T),X=ie.get(U);ne.bindFramebuffer(R.READ_FRAMEBUFFER,de),ne.bindFramebuffer(R.DRAW_FRAMEBUFFER,Xe);for(let pe=0;pe<Ge;pe++)dt?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Y.__webglTexture,G,qe+pe):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Y.__webglTexture,G),In?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,X.__webglTexture,xe,Ot+pe):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,X.__webglTexture,xe),G!==0?R.blitFramebuffer(lt,Ze,Te,ze,_t,Rt,Te,ze,R.COLOR_BUFFER_BIT,R.NEAREST):In?R.copyTexSubImage3D(Pn,xe,_t,Rt,Ot+pe,lt,Ze,Te,ze):R.copyTexSubImage2D(Pn,xe,_t,Rt,lt,Ze,Te,ze);ne.bindFramebuffer(R.READ_FRAMEBUFFER,null),ne.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else In?T.isDataTexture||T.isData3DTexture?R.texSubImage3D(Pn,xe,_t,Rt,Ot,Te,ze,Ge,yt,gt,Gt.data):U.isCompressedArrayTexture?R.compressedTexSubImage3D(Pn,xe,_t,Rt,Ot,Te,ze,Ge,yt,Gt.data):R.texSubImage3D(Pn,xe,_t,Rt,Ot,Te,ze,Ge,yt,gt,Gt):T.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,xe,_t,Rt,Te,ze,yt,gt,Gt.data):T.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,xe,_t,Rt,Gt.width,Gt.height,yt,Gt.data):R.texSubImage2D(R.TEXTURE_2D,xe,_t,Rt,Te,ze,yt,gt,Gt);R.pixelStorei(R.UNPACK_ROW_LENGTH,kt),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,vt),R.pixelStorei(R.UNPACK_SKIP_PIXELS,It),R.pixelStorei(R.UNPACK_SKIP_ROWS,st),R.pixelStorei(R.UNPACK_SKIP_IMAGES,bn),xe===0&&U.generateMipmaps&&R.generateMipmap(Pn),ne.unbindTexture()},this.copyTextureToTexture3D=function(T,U,N=null,j=null,G=0){return uc('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,U,N,j,G)},this.initRenderTarget=function(T){ie.get(T).__webglFramebuffer===void 0&&I.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?I.setTextureCube(T,0):T.isData3DTexture?I.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?I.setTexture2DArray(T,0):I.setTexture2D(T,0),ne.unbindTexture()},this.resetState=function(){A=0,b=0,w=null,ne.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Us}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let n=this.getContext();n.drawingBufferColorSpace=Jt._getDrawingBufferColorSpace(e),n.unpackColorSpace=Jt._getUnpackColorSpace()}};var za={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Yi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},qw=new So(-1,1,1,-1,0,1),xm=class extends Wt{constructor(){super(),this.setAttribute("position",new wt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new wt([0,2,0,0,2,0],2))}},Yw=new xm,Nr=class{constructor(e){this._mesh=new nn(Yw,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,qw)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var du=class extends Yi{constructor(e,n="tDiffuse"){super(),this.textureID=n,this.uniforms=null,this.material=null,e instanceof Dt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=pr.clone(e.uniforms),this.material=new Dt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Nr(this.material)}render(e,n,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var pc=class extends Yi{constructor(e,n){super(),this.scene=e,this.camera=n,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,n,i){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},pu=class extends Yi{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var mu=class{constructor(e,n){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),n===void 0){let i=e.getSize(new Oe);this._width=i.width,this._height=i.height,n=new Xn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ki}),n.texture.name="EffectComposer.rt1"}else this._width=n.width,this._height=n.height;this.renderTarget1=n,this.renderTarget2=n.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new du(za),this.copyPass.material.blending=bs,this.clock=new ic}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,n){this.passes.splice(n,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let n=this.passes.indexOf(e);n!==-1&&this.passes.splice(n,1)}isLastEnabledPass(e){for(let n=e+1;n<this.passes.length;n++)if(this.passes[n].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let n=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}pc!==void 0&&(o instanceof pc?i=!0:o instanceof pu&&(i=!1))}}this.renderer.setRenderTarget(n)}reset(e){if(e===void 0){let n=this.renderer.getSize(new Oe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=n.width,this._height=n.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,n){this._width=e,this._height=n;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var gu=class extends Yi{constructor(e,n,i=null,s=null,r=null){super(),this.scene=e,this.camera=n,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new ct}render(e,n,i){let s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}};var pv={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ct(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Va=class t extends Yi{constructor(e,n=1,i,s){super(),this.strength=n,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new Oe(e.x,e.y):new Oe(256,256),this.clearColor=new ct(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Xn(r,o,{type:ki}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){let h=new Xn(r,o,{type:ki});h.texture.name="UnrealBloomPass.h"+f,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);let u=new Xn(r,o,{type:ki});u.texture.name="UnrealBloomPass.v"+f,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),o=Math.round(o/2)}let a=pv;this.highPassUniforms=pr.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Dt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new Oe(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=n,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=pr.clone(za.uniforms),this.blendMaterial=new Dt({uniforms:this.copyUniforms,vertexShader:za.vertexShader,fragmentShader:za.fragmentShader,blending:Di,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new ct,this._oldClearAlpha=1,this._basic=new Qt,this._fsQuad=new Nr(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,n){let i=Math.round(e/2),s=Math.round(n/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Oe(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,n,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=t.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=t.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){let n=[];for(let i=0;i<e;i++)n.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new Dt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Oe(.5,.5)},direction:{value:new Oe(.5,.5)},gaussianCoefficients:{value:n}},vertexShader:`varying vec2 vUv;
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
				}`})}_getCompositeMaterial(e){return new Dt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};Va.BlurDirectionX=new Oe(1,0);Va.BlurDirectionY=new Oe(0,1);var mc={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var vu=class extends Yi{constructor(){super(),this.uniforms=pr.clone(mc.uniforms),this.material=new Jl({name:mc.name,uniforms:this.uniforms,vertexShader:mc.vertexShader,fragmentShader:mc.fragmentShader}),this._fsQuad=new Nr(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,n,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Jt.getTransfer(this._outputColorSpace)===cn&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===xh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===yh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===_h?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Mh?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Sh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===wh?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===bh&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Do=`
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
`;function Es(t){let e=t<2?[[68,116],[776,896]]:[[68,116],[747,896]],n=8,i=0,s=e.map(([l,c])=>{let f=l-i;return i+=c-l+n,{start:l,end:c,offset:f}}),r=t<2?596:730,o=t<2?686:813,a={start:r,end:o,offset:r-i};return{height:i+o-r,hudHeight:i-n,strips:s,nameStrip:a}}var gv=4.8,vv=1.15;function xu(t,e){if(t<=0)return-1;let n=(t+e%113*.031)%gv/vv;return n<=1?n:-1}function mv(t){let{height:e,strips:n}=Es(t);return n.map(({start:i,end:s,offset:r})=>`if(row>=${i}. && row<${s}.) ink=texture2D(kiraPrint,vec2(p.x,1.-(row-${r}.)/${e}.));`).join(`
  `)}var xv=(t=!1)=>`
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
  ${mv(0)}
#else
  ${mv(2)}
#endif
  ink.rgb=clamp(ink.rgb/max(ink.a,1./255.),0.,1.);
  ink=sRGBTransferEOTF(ink);
  float pulse=pow(.5+.5*cos(6.2831853*(p.x*.74+p.y*.39+dot(uTilt,vec2(.87,-.48))-uTime*.17)),8.);
  float faint=step(.89,uFoilSweep)*(.26+.74*pulse)${t?"*step(.5,uIsFoil)":""};
  // The printed lettering and counters keep their contrast under the prism.
  ink.rgb=kiraScreen(ink.rgb,ink.rgb*kiraPrism(p.x*1.3+p.y*.4+uTilt.x)*faint*.58);
  if(uIsFoil>.5 && uFoilSweep>=.96 && uTime>0.) {
    float pass=mod(uTime+seed*.031,${gv})/${vv};
#if CARD_RANK < 2
    const float top=${Es(0).nameStrip.start}., bottom=${Es(0).nameStrip.end}.;
    const float offset=${Es(0).nameStrip.offset}., height=${Es(0).height}.;
#else
    const float top=${Es(2).nameStrip.start}., bottom=${Es(2).nameStrip.end}.;
    const float offset=${Es(2).nameStrip.offset}., height=${Es(2).height}.;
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
`,yv=xv(),ym=xv(!0);function ko(t,e,n){let i=t[e]??0,s=t[e==="atk"?"normalAtk":"normalHp"]??i,r=Math.max(0,Math.min(1,(n-.35)/.65));return Math.round(s+(i-s)*r*r*(3-2*r))}function mi(t,e,n,i){let s=-.1+1.2*i,r=o=>(s-(1-o)*.35)/.65*e;t.beginPath(),t.moveTo(0,0),t.lineTo(r(0),0),t.lineTo(r(1),n),t.lineTo(0,n),t.closePath(),t.clip()}function Ha(t,e,n,i){if(i<=0||i>=1)return;let s=-.1+1.2*i,r=a=>(s-(1-a)*.35)/.65*e,o=t.createLinearGradient(r(0),0,r(1),n);for(let[a,l]of[[0,"#f9d6ff"],[.24,"#e5ffff"],[.53,"#fff8d9"],[.78,"#d0e4ff"],[1,"#f9deff"]])o.addColorStop(a,l);t.save(),t.shadowColor="#e3d4ff",t.shadowBlur=12,t.globalAlpha*=Math.min(1,i*12,(1-i)*12),t.strokeStyle=o,t.lineWidth=e*.15,t.beginPath(),t.moveTo(r(0),0),t.lineTo(r(1),n),t.stroke(),t.lineWidth=e*.017,t.strokeStyle="#fffafa",t.stroke(),t.restore()}function is(t,e,n,i,s){t.beginPath(),t.moveTo(e,n-i),t.quadraticCurveTo(e+i*.16,n-i*.16,e+i*.75,n),t.quadraticCurveTo(e+i*.16,n+i*.16,e,n+i),t.quadraticCurveTo(e-i*.16,n+i*.16,e-i*.75,n),t.quadraticCurveTo(e-i*.16,n-i*.16,e,n-i),t.fillStyle=s,t.fill()}var Ui=640,Bi=896,Sv=.73,wv=.27,Or=.3,_u=.055,_m=.17,Tv=.48,Mm=.49,Fo=[[2.2,-3.3],[3.6,-5.3]],Av=.65,Mu=.82,$w=["#52e6ff","#5cffdb","#ffe86e","#ff70c8","#ad88ff"],Kw=["#ffe08a","#fff6dc","#c684ff","#8f52e8"],Zw,jw,Jw,Qw;function _v(t,e,n,i,s){t.beginPath(),t.moveTo(e,n-i*1.15),t.lineTo(e+i*.48,n),t.lineTo(e,n+i*1.15),t.lineTo(e-i*.48,n),t.closePath(),t.fillStyle=s,t.fill()}function eT(t,e,n,i,s,r,o,a=!1){let l=o[r],c=o[(r+2)%o.length];if(t.save(),t.translate(e,n),t.scale(Mm,Mm),t.rotate(s),i>9){let h=t.createRadialGradient(0,0,0,0,0,i);h.addColorStop(0,l+"e2"),h.addColorStop(.28,l+"86"),h.addColorStop(.66,c+"28"),h.addColorStop(1,c+"00"),t.fillStyle=h,t.fillRect(-i,-i,i*2,i*2),a||(t.save(),t.rotate(Math.PI/4),is(t,0,0,i*.64,c),t.restore())}let f=t.createLinearGradient(-i*.36,-i*.65,i*.36,i*.65);f.addColorStop(0,l),f.addColorStop(.42,l),f.addColorStop(.54,"#fff8eb"),f.addColorStop(.68,c),f.addColorStop(1,c),a&&r%2===1?(_v(t,0,0,i*.92,f),_v(t,0,0,i*.38,"#fffaf0")):(is(t,0,0,i,f),is(t,0,0,i*.42,"#fffaff")),t.restore()}function Ev(t,e=!1){let n=Fo.map(()=>{let a=document.createElement("canvas");return a.width=Ui,a.height=Bi,a}),i=n.map(a=>a.getContext("2d")),s=e?5419:3917;function r(){return s=Math.imul(s,1664525)+1013904223>>>0,s/4294967296}let o=e?[[9,13,6.2,20],[18,25,1.8,4.5]]:[[9,13,7.6,25],[18,25,2,5.5]];for(let[a,l,c,f]of o)for(let h=0;h<l;h++)for(let u=0;u<a;u++){let d=(u+r())*Ui/a,p=(h+r())*Bi/l,g=c+f*r()**2,v=i[(u+h)%2],m=(r()-.5)*.95,M=Math.floor(r()*t.length),y=g*Mm+1,x=[d],E=[p];d<y&&x.push(d+Ui),d>Ui-y&&x.push(d-Ui),p<y&&E.push(p+Bi),p>Bi-y&&E.push(p-Bi);for(let A of x)for(let b of E)eT(v,A,b,g,m,M,t,e)}return n}function bm(){return Zw??=Ev($w,!1)}function Sm(){return jw??=Ev(Kw,!0)}var Cv=`
varying vec2 ssrView;
uniform sampler2D ssrFirstStars, ssrSecondStars;
uniform sampler2D ssrGildedFirst, ssrGildedSecond;
float ssrStarReflection(float distance,float phase) {
  float lobe=1.-smoothstep(0.,${Or},abs(distance));
  float glint=.76+.24*cos(phase+distance*21.);
  return lobe*glint;
}
vec3 ssrStarFinish(vec3 color,vec2 p) {
  float tilt=-ssrView.x+.30*ssrView.y, angle=abs(tilt);
  float baseVis=1.-smoothstep(${Av},${Mu},angle);
  if(baseVis<=0.) return color;
  float signedTravel=clamp(tilt/${Mu},-1.,1.);
  float center=.5+.42*signedTravel+.10*sin(uTime*.62+seed*.17);
  float position=p.x*${Sv}+(1.-p.y)*${wv};
  float d=position-center;
  vec2 travelUV=uTime/vec2(${Ui}.,-${Bi}.);
  float phase=uTime*2.65+signedTravel*18.;
  float a=ssrStarReflection(d-${_u},phase);
  float b=ssrStarReflection(d+${_u},phase+2.6);
  float veil=1.-smoothstep(0.,${Or},abs(d));

  // Normal SSR: gilded champagne-amethyst foil flakes & velvet silk sweep (non-rainbow).
  float normalVis=baseVis*mix(.56,1.,smoothstep(0.,.18,angle));
  vec4 gFirst=decodeInk(texture2D(ssrGildedFirst,p-travelUV*vec2(${Fo[0].join(",")})));
  vec4 gSecond=decodeInk(texture2D(ssrGildedSecond,p-travelUV*vec2(${Fo[1].join(",")})));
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
  vec4 fFirst=decodeInk(texture2D(ssrFirstStars,p-travelUV*vec2(${Fo[0].join(",")})));
  vec4 fSecond=decodeInk(texture2D(ssrSecondStars,p-travelUV*vec2(${Fo[1].join(",")})));
  vec3 foilColor=mix(color,fFirst.rgb,fFirst.a*foilVis*${_m});
  foilColor=mix(foilColor,fSecond.rgb,fSecond.a*foilVis*${_m});
  vec3 spectral=kiraPrism(d*1.85+p.x*.32+uTime*.08);
  vec3 fReflected=fFirst.a*a*(fFirst.rgb*1.06+.18*spectral)+fSecond.a*b*(fSecond.rgb*1.06+.18*spectral);
  foilColor+=foilVis*(fReflected*${Tv}+.075*veil*veil*spectral);
  return mix(normalColor,foilColor,foilMask);
}
`;function gc(t,e,n){let i=Math.min(1,Math.max(0,(n-t)/(e-t)));return i*i*(3-2*i)}function Mv(t,e,n){let i=n*Sv/Ui,s=n*wv/Bi,r=i*i+s*s,o=n>0?0:1,a=(e-Or-o)/r,l=(e+Or-o)/r;return t.createLinearGradient(a*i,a*s,l*i,l*s)}var Ga;function bv(t,e,n,i){let s=i?Jw??=bm().map(a=>t.createPattern(a,"repeat")):Qw??=Sm().map(a=>t.createPattern(a,"repeat")),r=Fo[e][0]*n%Ui,o=Fo[e][1]*n%Bi;t.save(),t.translate(r,o),t.fillStyle=s[e],t.fillRect(-r,-o,Ui,Bi),t.restore()}function yu(t,e,n,i,s){let r=e+.3*n,o=Math.abs(r),a=1-gc(Av,Mu,o);if(a<=0)return;let l=a*(s?.68+.32*gc(0,.18,o):.56+.44*gc(0,.18,o)),c=Math.max(-1,Math.min(1,r/Mu)),f=.5+.42*c+.1*Math.sin(i*.62),h=1,u=i*2.65+c*18;Ga||(Ga=document.createElement("canvas"),Ga.width=Ui,Ga.height=Bi);let d=Ga.getContext("2d");t.save(),t.globalAlpha*=l,t.save(),t.globalAlpha*=s?_m:.22;for(let g=0;g<2;g++)bv(t,g,i,s);t.restore(),t.globalCompositeOperation="screen";let p=Mv(t,f,h);for(let g=0;g<=12;g++){let v=g/12,m=(2*v-1)*Or,M=1-gc(0,Or,Math.abs(m));if(s){let y=[0,2.094,4.188].map(x=>Math.round(255*(.08+.92*Math.pow(.5+.5*Math.cos(m*13+i*.5+x),1.18))));p.addColorStop(v,`rgba(${y.join(",")},${.14*M*M})`)}else{let y=Math.pow(M,1.4),x=[Math.round(61+194*y),Math.round(15+194*y),Math.round(107-5*y)];p.addColorStop(v,`rgba(${x.join(",")},${.2*M})`)}}t.fillStyle=p,t.fillRect(0,0,Ui,Bi),t.globalAlpha*=s?Tv:.72;for(let g=0;g<2;g++){d.clearRect(0,0,Ui,Bi),bv(d,g,i,s),d.save(),d.globalCompositeOperation="destination-in";let v=Mv(d,f+(g===0?_u:-_u),h);for(let m=0;m<=12;m++){let M=m/12,y=(2*M-1)*Or,x=1-gc(0,Or,Math.abs(y)),E=.76+.24*Math.cos(u+2.6*g+y*21);v.addColorStop(M,`rgba(255,255,255,${x*E})`)}d.fillStyle=v,d.fillRect(0,0,Ui,Bi),d.restore(),t.drawImage(Ga,0,0)}t.restore()}function Rv(t,e,n,i,s=0){if(s<=0){yu(t,e,n,i,!1);return}if(s<1){yu(t,e,n,i,!1),t.save(),mi(t,Ui,Bi,s),yu(t,e,n,i,!0),t.restore();return}yu(t,e,n,i,!0)}var vc=[[255,111,216],[56,242,255],[255,225,90],[185,124,255]],Vr=1.5;function Pv(t,e,n){let i=(e+n)*.5*1.5,s=(n-e)*.5*1.3;return{center:t,inner:i-s,outer:i+s}}var wm=[Pv(-.041,.035,.145),Pv(.229,.019,.093)],tT=wm.map(({center:t,inner:e,outer:n})=>`vec3(${t.toFixed(5)}, ${e.toFixed(5)}, ${n.toFixed(5)})`);function Ti(t,e=1){let n=(t-Math.floor(t))*vc.length,i=Math.floor(n),s=n-i,r=s*s*(3-2*s);return`rgba(${vc[i].map((a,l)=>Math.round(a+r*(vc[(i+1)%vc.length][l]-a))).join(",")},${e})`}var zr=vc.map(t=>"vec3("+t.map(e=>(e/255).toFixed(5)).join(",")+")"),Wa=`
vec3 opalSpectrum(float phase) {
  float x = fract(phase) * 4.;
  float f = smoothstep(0.,1.,fract(x));
  vec3 stone = x < 1. ? mix(${zr[0]},${zr[1]},f)
             : x < 2. ? mix(${zr[1]},${zr[2]},f)
             : x < 3. ? mix(${zr[2]},${zr[3]},f)
                      : mix(${zr[3]},${zr[0]},f);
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
  return opalBands(uv,tilt,frameTime,${tT.join(", ")});
}
`;var Tm=[[320,95,16],[320,785,15],[92,417,12],[548,417,13],[132,268,8],[508,268,8],[340.3,384.5,6.5],[396.4,427,8]],nT=Tm.map(([t,e,n])=>`jewelPin(pixel, vec2(${t.toFixed(2)},${e.toFixed(2)}), ${n.toFixed(1)}, aa)`).join(" + "),Iv=`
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
  return ${nT};
}
`,Lv=`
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
`;var Xa=640,qa=896,iT={mirror:[.18,"#c9d1dd"],groove:[.38,"#4e586b"],rail:[.34,"#b6c1d0"],satin:[.48,"#c1cad7"],pearl:[.92,"#dae1ec"],facet:[.24,"#e3e8f1"],trace:[.055,"#eef3fb"],recess:[.52,"#79869a"],etch:[.64,"#66758b"]};function Am(t,e){let n=t,i=t+e;return new Path2D(`M${i} ${n}H${Xa-i}L${Xa-n} ${i}V${qa-i}L${Xa-i} ${qa-n}H${i}L${n} ${qa-i}V${i}Z`)}var sT="M19 37L37 19H104L116 31L99 48H81L48 81V99L31 116L19 104Z",rT="M23 38L38 23H102L109 30L95 44H79L44 79V96L30 109L23 102Z",oT="M38 129L129 38H202L169 71H143L71 143V228L38 261Z",aT="M174 75L207 42H307V68L278 97H202Z",lT="M38 278L75 241V163L108 130H141L96 175V268L58 306V365L38 385Z";function cT(){return[0,1,2].map(t=>{let e=t*8;return new Path2D(`M${50+e} ${75-e}L${104+e} ${129-e}V${167-e}L${154+e} ${217-e}H${185+e}L${218+e} ${250-e}V${300-e}`)})}function Em(t,e,n){t.translate(e<0?Xa:0,n<0?qa:0),t.scale(e,n)}function Uo(t,e,n){let i=new Path2D;return i.arc(t,e,n,0,Math.PI*2),i}var bu;function Dv(){if(bu)return bu;let t=new Path2D(sT),e=new Path2D("M0 0H640V896H0Z M320 95L548 417L320 785L92 417Z");for(let n of[1,-1])for(let i of[1,-1])e.addPath(t,new DOMMatrix([n,0,0,i,n<0?Xa:0,i<0?qa:0]));return bu={clasps:t,cap:new Path2D(rT),exposed:e,lip:Am(8,14),rail:Am(29,31),traces:cT(),plates:[[new Path2D(oT),45],[new Path2D(aT),0],[new Path2D(lT),-45]]},bu}function Cm(t,e=!1){t.save(),t.lineJoin="round";let n=(l,c,f=0)=>{let[h,u]=iT[l],d=f==="contour"?255:Math.round((f+180)%180*254/180);return e?`rgb(${Math.round(c*255)},${d},${Math.round(h*255)})`:u};function i(l,c,f,h){t.fillStyle=n(c,f,h),t.fill(l)}function s(l,c,f,h,u){t.strokeStyle=n(f,h,u),t.lineWidth=c,t.stroke(l)}let r=Dv(),o=new Path2D;o.rect(0,0,Xa,qa),i(o,"mirror",.37,"contour");for(let[l,c,f,h]of[[2,14,"facet",.52],[4,14,"mirror",.68],[7,14,"mirror",.78],[12,14,"facet",.73],[14,15,"recess",.43],[15.5,16,"groove",.17],[20.5,18,"recess",.31],[22.5,22,"facet",.58],[25,27,"rail",.65],[33,35,"mirror",.59],[35,36,"groove",.25],[37,37,"pearl",.42]])i(Am(l,c),f,h,"contour");s(r.rail,4.2,"recess",.32,"contour"),s(r.rail,2.3,"trace",.61,"contour");for(let l of[1,-1])for(let c of[1,-1]){t.save(),Em(t,l,c);let f=l*c*45;for(let[g,v]of r.plates){let m=v*l*c;s(g,3.4,"recess",.28,m),s(g,1.9,"facet",.52,m),i(g,"satin",.47,m)}let h=new Path2D("M39 388L62 365V326L109 279V192L145 156H185L239 102H282L303 81");s(h,1.8,"recess",.3,f),s(h,.65,"facet",.41,f);for(let[g,v]of r.traces.entries()){let m=g===0?6.1:4.5;s(v,m,"recess",.24,f),s(v,m-1.65,"mirror",.53,f),s(v,m-2.65,"trace",.68,f);let M=g*8,y=Uo(218+M,300-M,3.5-g*.45);i(y,"recess",.3),s(y,1.6,"trace",.62,f)}let u=new Path2D;for(let g=0;g<23;g++){let v=138+g*9,m=g%5===0?6:3;u.moveTo(25,v),u.lineTo(25+m,v)}for(let g=0;g<17;g++){let v=140+g*8;u.moveTo(v,25),u.lineTo(v,g%4===0?31:28)}s(u,1.2,"etch",.39),s(r.clasps,4.8,"groove",.19,f),i(r.clasps,"mirror",.58,f),s(r.cap,3.4,"facet",.76,f),i(r.cap,"satin",.82,-f);let d=Uo(44,44,13.5);i(d,"groove",.16),s(d,1.8,"facet",.78),i(Uo(44,44,10.5),"rail",.56,f),s(Uo(44,44,7),1.4,"recess",.25);let p=new Path2D("M32 44H40 M48 44H56 M44 32V40 M44 48V56");s(p,1.55,"etch",.19),i(Uo(44,44,1.85),"facet",.8);for(let[g,v]of[[86,32],[32,86]])i(Uo(g,v,5.2),"groove",.18),i(Uo(g-.3,v-.5,3.4),"mirror",.62,f),s(new Path2D(`M${g-1.8} ${v+1.8}l3.6 -3.6`),1.45,"groove",.19);t.restore()}let a=new Path2D("M187 836L194 829H446L453 836L446 843H194Z");s(a,2.8,"recess",.28),i(a,"satin",.49),t.font='600 8px Consolas, "Liberation Mono", monospace',t.textAlign="center",t.textBaseline="middle",t.letterSpacing=".60px",t.fillStyle=n("etch",.24),t.fillText("UR // OPAL PRISM FOIL \xB7 LIMITED ARCHIVE",320,836.5),t.restore()}function kv(t,e,n,i,s=!1){let r=Dv();t.save();let o=t.createConicGradient(i*.24+e*2.4+n,320,448),a=[[0,"#cbd4e0"],[.12,"#73839b"],[.15,"#f5f8fc"],[.19,"#bcc9dc"],[.34,"#dae0e8"],[.65,"#78869b"],[.69,"#f8fbff"],[.73,"#c5d0e0"],[1,"#cbd4e0"]];for(let[l,c]of a)o.addColorStop(l,c);t.lineWidth=6,t.strokeStyle=o,t.stroke(r.lip),t.globalCompositeOperation="soft-light";for(let l of[1,-1])for(let c of[1,-1]){t.save(),Em(t,l,c);for(let[f,h]of[...r.plates,[r.cap,-45]]){let u=h/45,d=60+l*e*190+c*n*60,p=t.createLinearGradient(d-54,78-u*54,d+54,78+u*54);for(let[g,v]of[[0,"#f7faff00"],[.33,"#64738a95"],[.48,"#d0dbe5a8"],[.54,"#ffffffed"],[1,"#fafcff18"]])p.addColorStop(g,v);if(t.fillStyle=p,t.fill(f),s){let g=t.createLinearGradient(d-54,78-u*54,d+54,78+u*54),v=e*.9-n*.6+u*.2+i*.13;g.addColorStop(.42,Ti(v,0)),g.addColorStop(.5,Ti(v,.18)),g.addColorStop(.54,Ti(v+.14,.43)),g.addColorStop(.6,Ti(v+.34,.19)),g.addColorStop(.67,Ti(v+.34,0)),t.save(),t.globalCompositeOperation="source-over",t.fillStyle=g,t.fill(f),t.restore()}}t.restore()}t.globalCompositeOperation="source-over",t.clip(r.exposed,"evenodd"),t.strokeStyle="#eef3fa",t.lineWidth=2,t.setLineDash([36,560]),t.lineDashOffset=-i*115,t.stroke(r.rail);for(let l of[1,-1])for(let c of[1,-1]){t.save(),Em(t,l,c),t.strokeStyle=l===c?"#c5d6ea":"#dbe4f2",t.lineWidth=2.6,t.setLineDash([33,410]),t.lineDashOffset=28-i*100;for(let f of r.traces)t.stroke(f);t.restore()}t.restore()}var Rm=new Map,Hr={start:48,span:480,stagger:.21,silverRate:.26,goldRate:.2},fn={valley:"#6d6354",face:"#ddd3c0",peak:"#fffdf7"},fT={pit:[.92,"#101010","#100e18"],etch:[.86,"#292929","#332e40"],plate:[.76,"#363636","#161321"],wing:[.64,"#484848","#201b2c"],satin:[.43,"#888888","#241f33"],lip:[.25,"#dddddd",fn.face],edge:[.18,"#eeeeee",fn.peak],trace:[.06,"#c3c3c3",fn.face]};function xc(t,e,n,i,s){return new Path2D(`M${t+s} ${e}h${n-2*s}l${s} ${s}v${i-2*s}l-${s} ${s}h-${n-2*s}l-${s} -${s}v-${i-2*s}Z`)}function Ya(t,e,n){let i=new Path2D;return i.arc(t,e,n,0,Math.PI*2),i}function hT(t){if(Rm.has(t))return Rm.get(t);let e=t===3,n=[],i=new DOMMatrix,s=1;function r(f,h,u,d=0,p=0){let g=new Path2D;g.addPath(typeof f=="string"?new Path2D(f):f,i);let v=d==="rim"?255:Math.round((d*s+180)%180*254/180),[m,M,y]=fT[h],x=+(i.a<0)+2*+(i.d<0);n.push({path:g,width:p,finish:h,ink:e?y:M,axis:v,corner:x,data:`rgb(${Math.round(u*255)},${v},${Math.round(m*255)})`})}function o(f,h,u,d,p){r(xc(f,f,640-f*2,896-f*2,h),d,p,"rim",u)}o(11,15,23,"pit",.16),o(8,15,14,"satin",.52),o(8,15,e?4:9,"lip",.75),o(4.5,15,1.8,"edge",.65),o(16,16,3.2,"etch",.27),o(e?27:23,24,e?15:10,"pit",.14),o(e?27:23,24,e?10:6.8,"satin",.48),o(e?27:23,24,e?3:4.2,e?"lip":"wing",.62),e&&(o(39,28,7.2,"pit",.2),o(39,28,4.3,"satin",.51),o(38,28,1.35,"edge",.66));function a(f,h,u,d){r(f,"pit",.17,d,5.4),r(f,"satin",u-.12,d,2.5),r(f,h,u,d)}function l(f,h,u){r(Ya(f,h,u+1.6),"pit",.14),r(Ya(f,h,u),"lip",.63),r(Ya(f,h,u*.75),"satin",.55,45),r(`M${f-u*.39} ${h}l${u*.2} -${u*.33}h${u*.38}l${u*.2} ${u*.33}l-${u*.2} ${u*.33}h-${u*.38}Z`,"pit",.19)}for(let f of[1,-1])for(let h of[1,-1]){if(s=f*h,i=new DOMMatrix([f,0,0,h,f<0?640:0,h<0?896:0]),e)a("M47 186V140L139 47H291L257 77H164L116 123H109Z","wing",.45,38),a("M47 267L76 228V168L106 140L91 207V276L71 299V356L47 382Z","plate",.42,-58),a("M45 389L72 361V292L90 273V342L80 378V411L64 431H45Z","wing",.46,67),r("M46 391L70 367V386L53 409H46Z","satin",.57,-54),r("M49 418L65 400V379","etch",.29,62,1.8),a("M177 99L203 82H256L287 51H316V80L279 118H199Z","satin",.57,14),r("M201 107H273L302 78","etch",.3,14,1.6),r("M56 161L148 69H190","lip",.6,45,1.4);else{a("M32 153V112L112 32H268L238 61H159L83 138V183L54 212V151Z","plate",.47,43),a("M33 231L89 175V146L143 92H207L183 117H156L114 159V206L70 250V320L33 358Z","wing",.44,-53),r("M34 233L88 179V186L40 236V347L34 354Z","satin",.51,-53),a("M33 371L72 331V282L89 265V325L72 349V404L55 424H33Z","plate",.45,70),r("M35 374L69 339V350L42 380V415H35Z","wing",.54,-70),r("M43 402L62 383 M43 393L62 374 M43 384L62 365","etch",.32,-45,2.4),a("M153 80L190 44H254L266 32H316V67L274 107H180Z","plate",.43,0),r("M157 80L191 46H250L244 52H194L165 82Z","wing",.5,-44);for(let d=0;d<5;d++){let p=212+d*11;r(`M${p} 87l9 -9`,"etch",.32,45,2.2)}r("M35 367L78 324V255L118 215","etch",.23,-53,2)}for(let d=0;d<2;d++){let p=d*11,g=e?`M${66+p} ${60-p}L${122+p} ${116-p}V${151-p}L${162+p} ${191-p}H${190+p}L${212+p} ${213-p}`:`M${55+p} 82V${120-p}L${101+p} ${166-p}V${195-p}L${144+p} ${238-p}H${177+p}L${194+p} ${255-p}`;r(g,"pit",.17,45,e?6.8:8),r(g,"satin",.43,45,e?4.85:5.7),r(g,"trace",.7,45,e?2.65:3.1);let v=(e?212:194)+p,m=(e?213:255)-p;r(Ya(v,m,4.8),"pit",.19),r(Ya(v,m,3.25),"trace",.62),r(Ya(v,m,1.35),"etch",.26)}let u=new Path2D;for(let d=0;d<(e?18:5);d++){let p=(e?144:147)+d*(e?6:12);u.moveTo(p,e?25:20),u.lineTo(p+(e?2:4),e?29:26)}r(u,"pit",.23,45,e?1.2:2.5),e?(a("M15 45L45 15H113L126 29L106 49L85 53L53 85L49 106L29 126L15 113Z","satin",.71,38),r("M18 108V46L46 18H111","lip",.82,-45,2.1),r("M34 96L46 80L81 45L98 33L108 33L90 47L49 89L39 107Z","wing",.51,65),r("M72 35L90 31 M35 72L31 90","edge",.81,45,1.6),l(52,52,6.5),r("M62 42L75 29 M42 62L29 75","pit",.23,-45,2)):(a("M15 37L37 15H95L108 27L86 49H67L49 67V86L27 108L15 95Z","satin",.69,45),r("M19 39L39 19H91L85 25H43L25 43V83L19 90Z","lip",.79,-45),r("M59 33H83 M33 59V83","etch",.29,0,3.3),l(40,40,10.2))}if(i=new DOMMatrix,s=1,e)r("M144 832H198 M442 832H496","etch",.27,0,1.6),r("M159 832H197 M443 832H481","edge",.4,0,.9);else{let f=xc(157,817,326,38,8);a(f,"satin",.56,0),r(xc(161,820,318,32,6),"lip",.65),r("M178 845H280 M360 845H462","etch",.33,0,1.05),l(168,836,3.5),l(472,836,3.5)}let c={cuts:n,title:e?"SSR // IMPERIAL RELIEF FOIL":"SR // OPTICAL DISC EDITION"};return Rm.set(t,c),c}function Su(t,e,n,i){n?(t.strokeStyle=i,t.lineWidth=n,t.stroke(e)):(t.fillStyle=i,t.fill(e))}function wu(t,e,n=!1,i=null){let{cuts:s,title:r}=hT(e);t.save(),t.lineJoin="round";for(let o of s)Su(t,o.path,o.width,n?o.data:o.ink),i&&i(o);t.font='600 12px Consolas, "Liberation Mono", monospace',t.textAlign="center",t.textBaseline="middle",t.letterSpacing="1.0px",t.fillStyle=n?"rgb(160,0,230)":e===2?"#292929":fn.face,t.fillText(r,320,832),t.restore()}function Fv(t,e,n,i,s){let r=e===2,o=n*2.2-i*1.3+.08*Math.sin(s*.65),a=t.createConicGradient(o,320,448);for(let[v,m,M]of[[0,"#484848",fn.valley],[.13,"#dddddd",fn.face],[.18,"#ffffff",fn.peak],[.27,"#535353",fn.valley],[.54,"#acacac",fn.face],[.66,"#ffffff",fn.peak],[.82,"#454545",fn.valley],[1,"#484848",fn.valley]])a.addColorStop(v,r?m:M);let{start:l,span:c,stagger:f,silverRate:h,goldRate:u}=Hr,d=Array.from({length:4},(v,m)=>{let M=(s*(r?h:u)+m*f)%1,y=l+c*(r?M:1-M),x=r?1:-1,E=(y-62*x)/2,A=(y+34*x)/2,b=m%2===1,w=m>=2,_=t.createLinearGradient(b?640-E:E,w?896-E:E,b?640-A:A,w?896-A:A);return _.addColorStop(0,"transparent"),_.addColorStop(.39,r?"#d8d8d84d":"#ddd3c069"),_.addColorStop(.65,r?"#ffffff":fn.peak),_.addColorStop(1,"transparent"),_}),p=new Map,g=t.globalAlpha;wu(t,e,!1,v=>{if(v.finish==="lip"||v.finish==="trace"||v.finish==="edge")t.globalAlpha=.56*g,Su(t,v.path,v.width,a),v.finish==="trace"&&(t.globalAlpha=.91*g,Su(t,v.path,v.width,d[v.corner]));else if(["plate","wing","satin"].includes(v.finish)){if(!p.has(v.axis)){let m=v.axis*Math.PI/254,M=Math.cos(m)*208,y=Math.sin(m)*208,x=t.createLinearGradient(320+(o-1)*M,448+(o-1)*y,320+(o+1)*M,448+(o+1)*y);for(let[E,A]of[[0,"#00000028"],[.29,"#00000052"],[.48,"#ffffff4d"],[.57,"#ffffff12"],[1,"#00000026"]])x.addColorStop(E,A);p.set(v.axis,x)}r||(t.globalAlpha=.31*g),Su(t,v.path,v.width,p.get(v.axis))}t.globalAlpha=g})}function Uv(t,e,n){t.strokeStyle=n,t.lineWidth=1.8,t.stroke(xc(8,8,624,880,15)),e===2&&t.stroke(xc(158,818,324,36,8))}var ss=320,$i=434,Bo=44,Cs=199,Bv=4.25,Tu=2*Math.PI,yc;function Pm(){if(!yc){yc=new Path2D;for(let t=Bo;t<=Cs;t+=Bv)yc.moveTo(ss+t,$i),yc.arc(ss,$i,t,0,Tu)}return yc}function Nv(t){t.save(),t.globalAlpha*=.79;let e=t.createRadialGradient(ss,$i,Bo,ss,$i,Cs);e.addColorStop(0,"#15181e"),e.addColorStop(.86,"#21262e"),e.addColorStop(1,"#12151a"),t.beginPath(),t.arc(ss,$i,Cs,0,Tu),t.fillStyle=e,t.fill(),t.strokeStyle="#69707c",t.lineWidth=1,t.stroke(),t.strokeStyle="#424853",t.lineWidth=.8,t.stroke(Pm()),t.restore(),t.save();let n=t.createLinearGradient(122,465,218,607);n.addColorStop(0,"#8c9bad00"),n.addColorStop(.38,"#b3becb"),n.addColorStop(.6,"#81909d"),n.addColorStop(1,"#8c9bad00"),t.strokeStyle=n,t.lineWidth=2.8,t.beginPath(),t.arc(ss,$i,Cs,.65*Math.PI,.96*Math.PI),t.stroke(),t.restore()}function Ov(t,e,n,i,s){let r=.37+e*2.4-n*1.65+.17*i;t.save(),t.beginPath(),t.arc(ss,$i,Cs,0,Tu),t.moveTo(ss+Bo,$i),t.arc(ss,$i,Bo,0,Tu),t.clip("evenodd");let o=t.globalAlpha;t.globalAlpha=o*.46;let a=t.createConicGradient(-r,ss,$i);for(let l of[0,.5])for(let[c,f]of[[0,"#e4e8ef86"],[.022,"#d3d7dd48"],[.09,"#ffffff00"],[.41,"#ffffff00"],[.478,"#d3d7dd48"],[.5,"#e4e8ef86"]])a.addColorStop(l+c,f);if(t.fillStyle=a,t.fillRect(ss-Cs,$i-Cs,Cs*2,Cs*2),t.strokeStyle=a,t.lineWidth=1.3,t.stroke(Pm()),s>0){mi(t,640,896,s);let l=t.createConicGradient(-r,ss,$i);for(let c of[0,.5])for(let[f,h]of[[0,"#ffffff00"],[.018,"#ffcbe6"],[.04,"#9de5eb"],[.055,"#f7deb1"],[.076,"#c6b3ee"],[.1,"#ffffff00"],[.4,"#ffffff00"],[.424,"#c6b3ee"],[.445,"#f7deb1"],[.46,"#9de5eb"],[.482,"#ffcbe6"],[.5,"#ffffff00"]])l.addColorStop(c+f,h);t.strokeStyle=l,t.globalAlpha=o*.56,t.stroke(Pm())}t.restore()}var zv=`
// q is in card widths, centered on the disc. The logo mask excludes the raised silver ink.
vec3 srBackFinish(vec3 ink, vec4 m, vec2 uv, float rake, float brush, float relief) {
  vec2 q=(uv-vec2(.5,${1-$i/896}))*vec2(1.,1.4);
  float r=length(q), px=r*640.;
  vec2 radial=q/max(r,.00001);
  float axis=.37+dot(uTilt,vec2(2.4,-1.65))+.17*uTime;
  float incidence=abs(dot(radial,vec2(cos(axis),sin(axis))));
  float fan=pow(incidence,10.), peak=pow(incidence,66.);
  float trackPhase=(px-${Bo}.)*TAU/${Bv};
  float groove=.5+.5*cos(trackPhase)*(1.-smoothstep(1.,3.14,fwidth(trackPhase)));
  float disc=smoothstep(${Bo-1}.,${Bo+2}.,px)*(1.-smoothstep(${Cs-2}.,${Cs}.,px))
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
`;var Im=new WeakMap,_c=new WeakMap,Hv=5;function Vv(t){return t?"#"+t.slice(1,4).map(e=>Math.round(e/t[4]).toString(16).padStart(2,"0")).join(""):""}function uT(t){if(_c.has(t))return _c.get(t);let e=document.createElement("canvas"),n=Math.min(1,1024/Math.max(t.width,t.height)),i=e.width=Math.max(1,Math.round(t.width*n)),s=e.height=Math.max(1,Math.round(t.height*n)),r=e.getContext("2d",{willReadFrequently:!0});r.drawImage(t,0,0,i,s);let o=r.getImageData(0,0,i,s),a=o.data,l=new Int32Array(i*s),c=0,f=0,h=0;function u(p){let g=p*4;a[g+3]!==255||Math.min(a[g],a[g+1],a[g+2])<232||(a[g+3]=0,l[c++]=p)}function d(p){f++,a[p*4+3]<255?h++:u(p)}for(let p=0;p<i;p++)d(p),s>1&&d((s-1)*i+p);for(let p=1;p<s-1;p++)d(p*i),i>1&&d(p*i+i-1);if(h||c*2<f)return _c.set(t,t),t;for(let p=0;p<c;p++){let g=l[p],v=g%i;v>0&&u(g-1),v+1<i&&u(g+1),g>=i&&u(g-i),g+i<i*s&&u(g+i)}return c===l.length?(_c.set(t,t),t):(r.putImageData(o,0,0),_c.set(t,e),e)}function Mc(t,e=!1){if(!t?.width)return null;if(e&&(t=uT(t)),Im.has(t))return Im.get(t);let n=Math.min(1,320/Math.max(t.width,t.height)),i=document.createElement("canvas"),s=i.width=Math.max(1,Math.round(t.width*n)),r=i.height=Math.max(1,Math.round(t.height*n)),o=i.getContext("2d",{willReadFrequently:!0});o.drawImage(t,0,0,s,r);let l=o.getImageData(0,0,s,r).data,c=0;for(let b=3;b<l.length;b+=52)l[b]<48&&c++;let f=c>s*r/13*.015,h=s,u=-1,d=r,p=-1,g=new Map;for(let b=0;b<r;b++)for(let w=0;w<s;w++){let _=(b*s+w)*4;if(l[_+3]<110)continue;h=Math.min(h,w),u=Math.max(u,w),d=Math.min(d,b),p=Math.max(p,b);let S=l[_],P=l[_+1],F=l[_+2],k=Math.max(S,P,F)-Math.min(S,P,F);if(k<28||Math.max(S,P,F)<55)continue;let L=(S>>5)*64+(P>>5)*8+(F>>5),B=g.get(L)||[0,0,0,0,0];B[0]+=k*k,B[1]+=S,B[2]+=P,B[3]+=F,B[4]++,g.set(L,B)}let v=[...g.values()].sort((b,w)=>w[0]-b[0])[0],m,M=0;for(let b of g.values()){let[w,_,S,P,F]=b,k=_/F,L=S/F,B=P/F,W=k-Math.max(L,B),ee=k-Math.min(L,B),q=W>0&&W<k*.58&&B>=L-ee*.72&&B<=L+ee*.4,le=w*(q?.27:1);le>M&&(M=le,m=b)}let y=!1;if(f&&d===0){o.clearRect(0,0,s,1),o.drawImage(t,0,0,t.width,1,0,0,s,1);let b=o.getImageData(0,0,s,1).data,w=0;for(let _=3;_<b.length;_+=4)b[_]>=110&&w++;y=w>=Math.max(2,Math.ceil(s*.02))}let x=Math.floor(Math.max(0,h-1)*t.width/s),E=Math.floor(Math.max(0,d-1)*t.height/r),A=u<0?null:{image:t,transparent:f,accent:Vv(v),discAccent:Vv(m),croppedTop:y,x,y:E,w:Math.ceil(Math.min(s,u+2)*t.width/s)-x,h:Math.ceil(Math.min(r,p+2)*t.height/r)-E};return Im.set(t,A),A}function Lm(t,e,n,i,s,r,o,a,l,c){t.imageSmoothingQuality="high",t.drawImage(e.image,n,i,s,r,o,a,l,c)}function bc(t,e,n,i,s,r,o=i){let a=e.image,l=Math.max(s/a.width,r/a.height),c=s/l,f=r/l,h=Math.max(0,(a.height-f)*.035),u=e.transparent?Math.min(h,e.y):h,d=i;if(e.transparent){let g=i+(u-h)*l-Hv;d=e.croppedTop?o:Math.max(o,g)}let p=Math.min(a.height-u,(i+r-d)/l);Lm(t,e,Math.max(0,(a.width-c)/2),u,c,p,n,d,s,p*l)}function Gv(t,e,n,i,s,r){let o=Math.min(Math.max(s/e.w,r/e.h),s*1.17/e.w),a=e.w*o;Lm(t,e,e.x,e.y,e.w,e.h,n+(s-a)/2,i,a,e.h*o)}function Dm(t,e,n,i,s,r,o){if(!e)return;let a=e.transparent?Math.min(e.h,e.w*1.86):e.h,l=Math.min(s/e.w,r/a),c=e.w*l,f=a*l,h=i+Math.min(r*.11,(r-f)/2),u=o!==void 0&&e.transparent,d=u?e.croppedTop?o:Math.max(o,h-Hv):h,p=u?e.h:a;Lm(t,e,e.x,e.y,e.w,p,n+(s-c)/2,d,c,p*l)}var Um="#8ed2ff",Yv="M12 597H167L210 568H535L565 543H628",$v=18,Au=new Path2D(`M314.2 ${$v}H486L456 112H622V543H565L535 568H210L167 597H18V72H290Z`),Bm=new Path2D("M0 0H640V896H0Z");Bm.addPath(Au);var dT=new Path2D("M2 2H638V894H2Z M44 12H608L628 32V852L596 884H44L12 852V44Z"),pT=new Path2D("M12 72H18V595H12Z M314 12H488L486 18H312Z M622 112H628V543H622Z"),mT="M17 77V570L29 585 M316 17H485 M622 115V528L610 539 M44 12L12 44 M12 852L44 884 M596 884L628 852",gT=new Path2D(Yv+"V884H12Z"),vT=new Path2D("M12 594H166L209 565H534L564 540H628V546H566L536 571H211L168 600H12Z"),xT=new Path2D("M14 14H316L290 72H14Z"),yT=new Path2D("M488 12H628V112H456Z"),_T=new Path2D("M506 17H621L605 70H490Z"),MT=new Path2D("M12 791H36L46 797H594L604 791H628V805H605L595 802H45L35 805H12Z"),bT=new Path2D("M300 821H336L340 825V853L336 857H304L300 853Z M304 825H336V853H304Z"),Fm=new Path2D("M60 88H580L590 98V546L580 556H60L50 546V98Z"),Wv=new Path2D("M46 104V94L56 84H84L80 91H60L53 98V104Z M556 84H584L594 94V104H587V98L580 91H560Z M46 540H53V546L60 553H80L84 560H56L46 550Z M587 540H594V550L584 560H556L560 553H580L587 546Z"),Kv=[[18,23],[627,13],[18,875],[622,875]],ST=[[0,"#596679"],[.29,"#8e9eaf"],[.49,"#c8d4e0"],[.56,"#9aa8ba"],[.74,"#728194"],[1,"#536073"]],wT=[[0,"#596679"],[.25,"#b6c5d4"],[.45,"#edf4fb"],[.51,"#c2cfdd"],[.76,"#8e9eaf"],[1,"#c8d4e0"]],TT=[[0,"#a8b6c8"],[.28,"#dde5ef"],[.56,"#bac6d6"],[.73,"#d5e0ec"],[1,"#95a5b9"]],Xv={saber:"M-112 85L71 -100L112 -118L96 -74L-85 110ZM-90 50L-49 91",caster:"M0 -120L69 -24L0 33L-69 -24ZM0 33V116M-97 11L-72 60L-27 78M97 11L72 60L27 78",shielder:"M0 -116L102 -76L84 27L48 83L0 119L-48 83L-84 27L-102 -76ZM0 -84V81",ranger:"M-104 -76Q72 -85 89 101L8 5ZM-75 89L90 -77M42 -73L96 -84L85 -32",ex:"M0 -118L112 -13L0 119L-112 -13ZM-112 -13H112M0 -118L-38 -13L0 119L38 -13Z"};function qn(t,e,n,i){t.strokeStyle=n,t.lineWidth=i,t.stroke(new Path2D(e))}function Ai(t,e,n,i,s,r){let o=t.createLinearGradient(e,n,i,s);for(let[a,l]of r)o.addColorStop(a,l);return o}function Rs(t,e,n,i="nonzero"){t.fillStyle=n,t.fill(e,i)}var km=new Map;function Zv(t,e,n,i=2.4){if(!km.has(i)){let o=[new Path2D,new Path2D],a=71243;for(let l=0;l<955;l+=i)a=Math.imul(a,1664525)+1013904223>>>0,o[a>>>8&1].rect((a>>>18)%930-270,l,65+(a>>>6)%520,.78);km.set(i,o)}let[s,r]=km.get(i);t.save(),t.transform(1,-.09,0,1,0,0),Rs(t,s,n),Rs(t,r,e),t.restore()}function qv(t,e,n,i,s="nonzero"){t.save(),t.clip(e,s),t.fillStyle=n,t.fillRect(0,0,640,896),t.globalAlpha=i,Zv(t,"#e2f0ff","#182230"),t.restore()}function jv(t,e,n,i,s){t.beginPath(),t.arc(e,n,i,0,Math.PI*2),t.strokeStyle=s,t.lineWidth=1.05,t.stroke()}function Eu(t){let e=document.createElement("canvas");e.width=e.height=96;let n=e.getContext("2d"),i=n.createImageData(96,96),s=314159;for(let r=0;r<96;r++)for(let o=0;o<96;o++){s=Math.imul(s,1664525)+1013904223>>>0;let a=(r*96+o)*4,l=s>>>31?255:0;i.data[a]=i.data[a+1]=i.data[a+2]=l,i.data[a+3]=2+(s>>>26)*.19+((o+r)%8<2?3:0)}return n.putImageData(i,0,0),t.createPattern(e,"repeat")}function Cu(t,e,n,i,s){t.fillStyle=s,t.beginPath();for(let r=0;r<i;r+=7)for(let o=r%14?3.5:0;o<=640;o+=7){let a=1-Math.abs(r+.71*o-e)/n;if(a<=.04)continue;let l=2.1*Math.sqrt(a);t.moveTo(o+l,r),t.arc(o,r,l,0,Math.PI*2)}t.fill()}function AT(t,e,n){t.fillStyle="#2f333d",t.fill(new Path2D("M0 380L190 245H230L0 408Z M640 106L548 170H495L640 69Z")),Cu(t,518,95,608,"#626872"),qn(t,"M32 134V463L51 482 M607 128V189 M607 405V485L587 505 M40 477L120 420 M533 177L601 129","#636a76",1),t.beginPath();for(let i=0;i<34;i++){let s=151+i*9;t.moveTo(32,s),t.lineTo(32+(i%5===0?12:4),s)}t.stroke(),t.save(),t.translate(607,204),t.rotate(Math.PI/2),t.font="600 13px Consolas, monospace",t.textAlign="left",t.fillStyle="#a2a8b1",t.fillText("ARCHIVE // UNIT-"+String(e.seriesId||1).padStart(2,"0"),0,0),t.restore();for(let[i,s]of[[32,120],[603,505],[100,500]])qn(t,`M${i-7} ${s}h14 M${i} ${s-7}v14`,"#9298a3",1);t.globalAlpha=.58,t.fillStyle=n,t.fillRect(0,0,640,612)}function Jv(t){t.save(),t.strokeStyle="#424751",t.lineWidth=1,t.strokeRect(3.5,3.5,633,889),t.strokeRect(6.5,6.5,627,883),qn(t,"M259 39l9 -13 M267 39l9 -13 M275 39l9 -13","#454953",2.3),t.setLineDash([2,5]),qn(t,"M18 606H165L210 576H533L565 552H622","#a2a6ad",1.2),t.restore()}function Qv(t,e,n,i){if(n===1){t.fillStyle="#0c1016",t.fillRect(0,0,640,896),t.save(),Gr(t),t.fillStyle=Ai(t,45,24,565,595,[[0,"#1c2531"],[1,"#10151d"]]),t.fillRect(0,0,640,600),t.fillStyle=Ai(t,155,145,380,570,[[0,"#738eab00"],[.42,"#738eab2b"],[.53,"#9ebbd834"],[1,"#738eab00"]]),t.fillRect(0,0,640,600),Zv(t,"#bad1eb11","#05091037",3.6),t.save(),t.translate(247,284),t.scale(2.06,2.06),t.lineJoin="bevel";let r=Xv[e.classId]||Xv.ex;qn(t,r,"#060a11a6",8),t.translate(-1,-1),qn(t,r,"#a4bfd73d",6),t.restore(),qn(t,"M35 116V93H57 M583 128H605V151 M35 558V580H57 M583 526H604V504","#8ca7bf9c",1.2),t.restore();return}let s=t.createLinearGradient(42,0,555,612);s.addColorStop(0,"#23262d"),s.addColorStop(1,"#16181e"),t.fillStyle=s,t.fillRect(0,0,640,896),t.save(),t.beginPath(),t.rect(0,0,640,601),t.clip(),AT(t,e,i),t.restore()}var ET="M0 601H167L210 572H535L565 547H640V805H0Z";function Nm(t,e){if(e===0){Rs(t,new Path2D(ET),"#0b0b0c");return}t.save(),t.clip(gT),t.fillStyle=Ai(t,130,560,425,885,[[0,"#1a222d"],[.31,"#121720"],[1,"#0d1118"]]),t.fillRect(12,543,616,341),t.fillStyle="#05091035";for(let n=31;n<628;n+=37)t.fillRect(n,543,8,341);t.beginPath();for(let n=-190;n<850;n+=5)t.moveTo(n,543),t.lineTo(n-211,884);t.lineWidth=.8,t.strokeStyle="#bfcfe01a",t.stroke(),t.restore()}function Gr(t){t.clip(Au)}function e2(t){t.save(),Gr(t),t.lineJoin="bevel",t.strokeStyle="#05080dc0",t.lineWidth=4,t.stroke(Au),t.strokeStyle="#05080d58",t.lineWidth=12,t.stroke(Au),t.restore()}function Ru(t,e,n){let i=n||Ai(t,20,0,606,865,ST),s=[[dT,i,"evenodd"],[vT,i],[MT,i],[bT,i,"evenodd"],[xT,n||Ai(t,21,19,304,65,TT)],[_T,n||Ai(t,490,67,621,16,wT)]];for(let[r,o,a]of s)n?Rs(t,r,o,a):qv(t,r,o,.16,a);e&&(t.save(),Gr(t),n?Rs(t,Wv,n):qv(t,Wv,i,.16),t.restore())}function t2(t,e){t.save(),Rs(t,pT,Ai(t,12,0,628,375,[[0,"#435063"],[.11,"#111923"],[.48,"#566579"],[1,"#1b2431"]])),Rs(t,yT,Ai(t,480,14,606,112,[[0,"#394453"],[.42,"#101821"],[1,"#0b111a"]])),qn(t,Yv,"#070b10",11),Ru(t,e),qn(t,"M44 12H608L628 32V852L596 884H44L12 852V44Z","#101720",1.6),qn(t,"M3.5 23V873L23 892.5H617L636.5 873V23L617 3.5H23Z","#dbebfc66",1),Rs(t,new Path2D("M488 77H626V93H482Z"),"#080c12"),qn(t,"M483 93H626","#778697",1),qn(t,"M478 72L493 29M482 72L493 41","#647388",1.1),qn(t,"M513 23h21m-24 4h9 M586 63h14","#3d4c60",1.25),qn(t,"M19 69H160m6 0h13",Um,2.4),t.font="900 46px Bahnschrift, Arial, sans-serif",t.textAlign="center",t.textBaseline="alphabetic",t.fillStyle="#f2f7fd",t.fillText("R",556.8,60),t.fillStyle="#10151d",t.fillText("R",556,59);for(let[n,i]of Kv)jv(t,n,i,3.8,"#3b4858"),Rs(t,new Path2D(`M${n-2.3} ${i-1.3}l2.3 -1.4 2.3 1.4v2.6l-2.3 1.4-2.3-1.4Z`),"#161e2a");qn(t,"M279 889H361 M302 887V891 M311 887V891 M320 886V892 M329 887V891 M338 887V891","#364456",1.25),t.restore()}function Sc(t,e){t.save(),t.lineJoin="bevel",qn(t,mT,e,1.5),qn(t,"M22 14H316L290 72 M490 70L506 17H621 M605 70H568 M37 608H111L100 671H25Z",e,1.5),qn(t,"M19 594H166L209 565H534L564 540H621 M37 792L46 797H594L603 792 M304 821H336L340 825",e,1.35),qn(t,"M75 683.5H608 M320 810V819 M320 858V868 M289 891H351",e,1);for(let[n,i]of Kv)jv(t,n,i,3.2,e);for(let n=0;n<8;n++){let i=537+n*8;qn(t,`M${i} 678l-3 ${n%3?5:9}`,e,1.4)}t.restore()}function wc(t,e,n=0){if(n===1){t.save(),Gr(t),e.transparent?bc(t,e,18,22,604,575,$v+2):(t.clip(Fm),bc(t,e,50,88,540,468)),t.restore();return}e.transparent?bc(t,e,0,19,640,597,10):bc(t,e,58,92,524,490)}function n2(t){t.save(),Gr(t),t.lineJoin="bevel",t.strokeStyle="#0a0f17",t.lineWidth=6,t.stroke(Fm),t.strokeStyle="#7f90a4",t.lineWidth=1.2,t.stroke(Fm),t.restore()}function i2(t,e,n){let i=t.getContext("2d");i.save(),i.scale(t.width/640,t.height/896),i.clearRect(0,0,640,896),i.fillStyle="#fff",n||(i.fill(new Path2D("M0 66H286L311 0H493L461 99H640V539H564L537 563H209L166 592H0Z")),i.globalCompositeOperation="destination-out",e?wc(i,e):i.fillRect(166,230,304,177),i.globalCompositeOperation="source-over"),i.strokeStyle="#fff",i.lineWidth=7,i.strokeRect(3.5,3.5,633,889),i.restore()}function CT(t,e,n){!e||n||(wc(t,e,1),t.globalCompositeOperation="source-in",t.fillStyle="#000",t.fillRect(0,0,640,896),t.globalCompositeOperation="source-over")}function Om(t,e,n,i=!1){let s=t.getContext("2d");s.save(),s.scale(t.width/640,t.height/896),s.clearRect(0,0,640,896);let r=!!(e&&!e.transparent);CT(s,e,n),i&&(s.globalCompositeOperation="destination-out"),Rs(s,Bm,"#0000ff","evenodd"),Ru(s,r,"#ff0000"),Sc(s,"#00ff00"),s.restore()}function s2(t,e,n,i){let s=580+n,r=e.getContext("2d");r.save(),r.setTransform(e.width/640,0,0,e.height/896,0,0),r.clearRect(0,0,640,896),r.drawImage(t,0,0,640,896),r.globalCompositeOperation="source-in";let o=Ai(r,s-92,315,s+90,223,[[0,"#eaf5ff00"],[.35,"#eaf5ff0a"],[.5,"#eff8ff3b"],[.57,"#eaf5ff18"],[1,"#eaf5ff00"]]);r.fillStyle=o,r.fillRect(0,0,640,896),r.globalCompositeOperation="source-over";let a=Ai(r,s-400,640,s+100,480,[[0,"#b8d7ff00"],[.53,"#b8d7ff08"],[1,"#b8d7ff00"]]);Rs(r,Bm,a,"evenodd");let l=Ai(r,s-385,310,s+82,170,[[0,"#dcf0ff00"],[.3,"#dcf0ff13"],[.52,"#eff8ff3d"],[.63,"#d6edff2a"],[1,"#dcf0ff00"]]);Ru(r,i,l);let c=Ai(r,s-380,310,s+20,108,[[0,"#65748719"],[.31,"#99a8bb44"],[.48,"#f4f8ffe6"],[.54,"#ccd6e175"],[.78,"#58647633"],[1,"#95a3b719"]]);Sc(r,c),r.restore()}var No;function r2(t,e,n,i=0,s=0,r=0){let o=!!(e&&!e.transparent),a=Math.round(i*320-s*190),l=.2+.8*Math.min(1,Math.hypot(i,s)/.32);if(!n){No??=document.createElement("canvas"),(No.width!==640||No.height!==896)&&(No.width=640,No.height=896);let h=No.getContext("2d");h.setTransform(1,0,0,1,0,0),h.clearRect(0,0,640,896),h.save(),Gr(h),h.globalAlpha=l;let u=Ai(h,60+a,20,580+a,590,[[0,"#44ebff00"],[.22,"#66dcff12"],[.43,"#9b6bff25"],[.58,"#ff6ec72b"],[.74,"#ffe79b18"],[1,"#44ebff00"]]);if(h.fillStyle=u,h.fillRect(0,0,640,610),h.restore(),e){h.save(),h.globalCompositeOperation="destination-out",h.globalAlpha=.65,wc(h,e,1),h.globalAlpha=1;let d=h.createRadialGradient(320,225,25,320,225,125);d.addColorStop(0,"#000000d9"),d.addColorStop(1,"#00000000"),h.fillStyle=d,h.fillRect(160,60,320,330),h.restore()}t.save(),t.globalCompositeOperation="screen",t.drawImage(No,0,0,640,896),t.restore()}t.save(),t.globalCompositeOperation="screen",t.globalAlpha=l;let c=Ai(t,30+a,20,610+a,870,[[0,"#4be9ff00"],[.24,"#63cfff22"],[.44,"#9e75ff46"],[.59,"#ff81ca4a"],[.74,"#ffe6a02c"],[1,"#58f2ff00"]]);Ru(t,o,c);let f=Ai(t,40+a*.7,860,600+a*.7,40,[[0,"#62f5ff44"],[.33,"#ff77cf44"],[.66,"#ffe97d44"],[1,"#9d74ff44"]]);Sc(t,f),t.restore()}var RT=25.6.toFixed(1),Pu=`
vec3 archiveFoil(vec3 ink, vec2 uv, vec2 tilt, float coverage, float strength) {
  vec2 paper = uv * vec2(1.,1.4);
  vec2 grid = vec2(paper.x + paper.y, paper.x - paper.y) * ${RT};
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
`;function Iu(t,e,n,i=!1){t.save();let s=320+(e*.93-n*.46)*640/.81,r=[[0,"#ff66c44c"],[.2,"#ffe45e50"],[.42,"#5effcb50"],[.64,"#48d9ff50"],[.84,"#ad75ff50"],[1,"#ff66c44c"]],o=t.createLinearGradient(s-260,720,s+260,180);for(let[f,h]of r)o.addColorStop(f,h.slice(0,7)+(i?"0e":"16"));t.fillStyle=o,t.fillRect(0,0,640,896);let a=t.createLinearGradient(s-210,610,s+210,270);for(let[f,h]of r)a.addColorStop(f,h);t.globalAlpha*=i?.45:.82,t.strokeStyle=a,t.lineWidth=1.5,t.beginPath();for(let f=-900;f<1550;f+=25)t.moveTo(f,0),t.lineTo(f+896,896);t.stroke();let l=t.createLinearGradient(s+210,610,s-210,270);for(let[f,h]of r)l.addColorStop(f,h);t.strokeStyle=l,t.beginPath();for(let f=-900;f<1550;f+=25)t.moveTo(f,0),t.lineTo(f-896,896);t.stroke();let c=["#ff77d6","#ffe768","#5ff5ff","#c28fff"];for(let f=0;f<55;f++){let h=(f*281+37)%640,u=(f*157+f*f*3+19)%896,d=(h/640-.5)*.81+(.5-u/896)*.62-e*.93+n*.46,p=Math.exp(-d*d/.09);if(p<.08)continue;t.save(),t.globalAlpha*=.18+.34*p,t.fillStyle=c[f%c.length];let g=1.5+f%5*.48;t.beginPath(),t.moveTo(h,u-g*1.6),t.lineTo(h+g*.3,u-g*.3),t.lineTo(h+g,u),t.lineTo(h+g*.3,u+g*.3),t.lineTo(h,u+g*1.6),t.lineTo(h-g*.3,u+g*.3),t.lineTo(h-g,u),t.lineTo(h-g*.3,u-g*.3),t.closePath(),t.fill(),t.restore()}t.restore()}var mn=640,Sn=896,Wr=[[126,446,234,307,372,307,344,342,253,342,180,436,232,436,300,350,350,350,264,460,140,460],[285,516,375,400,501,400,516,416,407,557,269,557,296,522,387,522,463,424,409,424,336,516],[198,490,212,472,427,374,414,392]],Fu=[38,94,94,38,525,38,602,115,602,790,535,858,116,858,38,780];function en(t,e,n,i,s=1){t.beginPath(),t.moveTo(e[0],e[1]);for(let r=2;r<e.length;r+=2)t.lineTo(e[r],e[r+1]);t.closePath(),n&&(t.fillStyle=n,t.fill()),i&&(t.strokeStyle=i,t.lineWidth=s,t.stroke())}function Ei(t,e,n,i=1){if(n){t.beginPath(),t.moveTo(e[0],e[1]);for(let s=2;s<e.length;s+=2)t.lineTo(e[s],e[s+1]);t.lineWidth=i,t.strokeStyle=n,t.stroke()}}function l2(t,e){t.save();for(let[n,i]of[[44,45],[596,45],[44,851],[596,851]])t.strokeStyle=e,t.lineWidth=1.5,t.beginPath(),t.arc(n,i,7,0,2*Math.PI),t.stroke(),Ei(t,[n-13,i,n+13,i],e),Ei(t,[n,i-13,n,i+13],e);t.restore()}function PT(t){return[58+t,308,58+t,202+t,135+t,125+t,301+t,125+t,329+t,97+t]}var Ni=[["#20262b","#2c343b","#424a50","#586269"],["#29323b","#43515b","#667480","#96a7b1"],["#5b6575","#9da5b2","#dce3ee","#ffffff"],["#100d18",fn.valley,fn.face,fn.peak],["#6d7892","#adb7c9","#e2e6ed","#fffdf6"]],IT=[["#30363d","#151a20","#222930","#101419"],["#202020","#1b1b1b","#161616","#101010"],["#1a122b","#0d0916","#181124","#100c18"],["#dfe5ef","#dbe1ec","#cdd5e4","#bcc7da"]],o2=[.8,.84,.6,.49,.39];function Xr(t,e){t.translate(320,434),t.scale(o2[e],o2[e]),t.translate(-320,-434)}function qr(t,e,n){if(e===2)return;let[i,s,r,o]=n;if(e===3){for(let a of[-1,1]){t.save(),t.translate(320,0),t.scale(a,1),en(t,[10,178,174,231,238,303,204,408,181,355,207,308,152,255,10,208],s,r,2),en(t,[15,180,175,232,235,302,218,305,164,249,15,198],r),en(t,[175,240,222,294,203,295,164,250],o),en(t,[220,438,195,560,135,618,8,707,36,649,149,557,181,494],s,r,2),en(t,[195,554,188,573,12,707,73,638],r),Ei(t,[228,434,206,560,135,631,13,716],o,2.5);for(let l=0;l<4;l++){let c=125+10*l,f=270+l*4;Ei(t,[c,f,c+7,f+11],o,2)}t.restore()}return}for(let a of[-1,1]){t.save(),t.translate(320,0),t.scale(a,1),en(t,[0,95,107,263,62,333,0,257],a>0?r:s,r,2),en(t,[0,95,63,333,0,257],a>0?s:i),en(t,[117,258,228,417,146,502,97,414,65,338],a>0?i:s,r,2),en(t,[117,258,227,417,188,430,158,361],r),en(t,[193,445,232,425,104,633,67,599],s,r,2),en(t,[98,639,0,785,0,598,56,560],a>0?s:r,r,2),en(t,[65,607,0,785,6,660],a>0?i:s),en(t,[188,268,273,379,247,396,218,329],s,r,2),en(t,[231,525,253,495,210,595,175,627],s,r,1.5),Ei(t,[0,95,106,263,164,340],o,3),Ei(t,[228,431,103,636,0,785],o,2);for(let l=1;l<8;l++){let c=10*l;Ei(t,[1,111+c*1.5,c*.65,212+c],r,1.1)}t.restore()}}function c2(t,e=0,n=0){let i=t.createRadialGradient(320-e*48,434-n*48,12,320,434,300);i.addColorStop(0,"#b2bdd4"),i.addColorStop(1,"#cbd4e4"),Uu(t,4,i),t.save(),t.clip();for(let[s,r]of[[21,"#4351720b"],[12,"#43517213"],[5,"#43517220"]])t.strokeStyle=r,t.lineWidth=s,t.stroke();t.restore()}function Vm(t,e,n=0,i=0){en(t,Fu,null,e||"#606875",2.4),t.save(),t.translate(320,448),t.scale(.974,.981),t.translate(-320,-448),en(t,Fu,null,e||"#424955",1.4),t.restore(),l2(t,e||"#8a929d"),t.save(),Xr(t,0);for(let[s,r]of Wr.entries())e||(t.save(),t.translate(-1.1+n*1.6,-1.8-i*1.6),en(t,r,"#0d1015","#14171c",2),t.restore()),en(t,r,e||["#838d9c","#78828f","#8a93a2"][s]);t.restore(),t.textAlign="center",t.textBaseline="alphabetic",t.font="600 17px Consolas, monospace",t.fillStyle=e||"#a1a8b3",t.fillText("N // STANDARD ARCHIVE",320,788);for(let s=0;s<29;s++)t.fillRect(265+s*3.8,801,s%3===0?2.2:1.1,s%5===0?12:8)}function $a(t,e,n){if(!e)return Vm(t,n);en(t,Fu,null,n,e?2.5:2),l2(t,n),t.save(),Xr(t,e);for(let i of Wr)en(t,i,n);t.restore(),t.textAlign="center",t.textBaseline="alphabetic",t.font="600 15px Consolas, monospace",t.fillStyle=n,t.fillText("R // TITANIUM EDITION",320,806)}function LT(t,e){if(!e){t.fillStyle="#1b1e24",t.fillRect(0,0,mn,Sn),en(t,[0,0,478,0,0,335],"#262a33"),en(t,[640,466,640,896,68,896],"#262a33"),Cu(t,321,42,338,"#464d58"),Cu(t,924,46,896,"#383e49");for(let s=0;s<5;s++){let r=109+s*11;Ei(t,[r,78,r+10,63],"#737c89",3),Ei(t,[665-r,764,655-r,779],"#737c89",3)}t.save(),t.globalAlpha=.58,t.fillStyle=Eu(t),t.fillRect(0,0,mn,Sn),t.restore(),Vm(t);return}let n=t.createLinearGradient(32,32,586,850);if(n.addColorStop(0,"#232a35"),n.addColorStop(1,"#151a22"),t.fillStyle=n,t.fillRect(0,0,mn,Sn),e){t.save(),t.transform(1,-.09,0,1,0,0);let s=71243;for(let r=0;r<960;r+=1.7){s=Math.imul(s,1664525)+1013904223>>>0;let o=(s>>>18)%930-270;t.fillStyle=s&256?"#d0e0f415":"#03060b4d",t.fillRect(o,r,65+(s>>>6)%520,.78)}t.restore()}t.save(),t.translate(.8,1.1),$a(t,e,"#090e14"),t.translate(-1.6,-2.2),$a(t,e,"#4f5d6e"),t.restore();let i=t.createLinearGradient(142,190,498,640);for(let[s,r]of[[0,"#596679"],[.37,"#8e9eaf"],[.5,"#c1ccd8"],[.64,"#728194"],[1,"#536073"]])i.addColorStop(s,r);$a(t,e,i)}function f2(t,e){if(t.save(),e<2){LT(t,e),t.restore();return}let n=e===2||e===4?t.createRadialGradient(320,420,16,320,448,547):t.createLinearGradient(30,0,585,Sn),i=IT[Math.max(0,e-1)];n.addColorStop(0,i[0]),n.addColorStop(.28,i[1]),n.addColorStop(.65,i[2]),n.addColorStop(1,i[3]),t.fillStyle=n,t.fillRect(0,0,mn,Sn),t.save(),e===4?Cm(t):(wu(t,e),e===2&&Nv(t)),t.restore(),qr(t,e,Ni[e]),e===4&&c2(t),zm(t,e),t.restore()}function zm(t,e){let n=e>=2;t.save(),Xr(t,e);let i=t.createLinearGradient(110,270,477,578);i.addColorStop(0,n?Ni[e][2]:"#56606a"),i.addColorStop(.35,n?Ni[e][0]:"#323b44"),i.addColorStop(.52,n?Ni[e][3]:Ni[e][2]),i.addColorStop(.7,n?Ni[e][1]:"#38414b"),i.addColorStop(1,n?Ni[e][0]:"#252d35");for(let r of Wr)t.save(),t.translate(1.5,4),en(t,r,n?Ni[e][0]:"#090c10",n?Ni[e][0]:"#0e1318",2),t.restore(),en(t,r,i,Ni[e][2],1.7);let s=n?Ni[e][3]:e===1?"#798590":"#565f69";Ei(t,[126,446,234,307,370,307],s,2.5),Ei(t,[516,416,407,557,271,557],s,2),e>=2&&(Ei(t,[218,326,234,307,279,307],e===2?Ni[2][3]:e===4?"#efdfc9":fn.peak,2),Ei(t,[449,502,407,557,375,557],e===2?Ni[2][2]:e===4?"#c8d8e8":fn.face,1.5)),t.restore()}function Uu(t,e,n){e===3?en(t,[320,207,466,259,522,315,492,493,463,555,320,662,177,555,148,493,118,315,174,259],n):e===4&&en(t,[320,137,523,434,320,731,117,434],n)}function h2(t){let e=t===3?1536:768,n=Math.round(e*Sn/mn),i=document.createElement("canvas");i.width=e,i.height=n;let s=i.getContext("2d",{willReadFrequently:!0,alpha:!1});s.scale(e/mn,n/Sn);let r=new Uint8Array(e*n*4);function o(a,l){s.fillStyle="#000",s.fillRect(0,0,mn,Sn),l();let c=s.getImageData(0,0,e,n).data;for(let f=0;f<c.length;f+=4)r[f+a]=c[f]}return o(0,()=>{if(t<2)return $a(s,t,"#fff");t!==2&&t!==3&&en(s,Fu,null,"#767676",3),qr(s,t,["#383838","#666666","#979797","#b4b4b4"]),s.save(),Xr(s,t);for(let a of Wr)en(s,a,"#fff","#eee",1.7);s.restore()}),t===4&&(o(1,()=>Ei(s,PT(0),"#fff",1.3)),o(2,()=>{s.save(),Xr(s,4);for(let a of Wr)en(s,a,"#fff");s.restore()})),t===3&&o(2,()=>{let a=s.createLinearGradient(30,200,610,695);for(let[l,c]of[[0,"#acacac"],[.42,"#565656"],[.67,"#484848"],[1,"#a0a0a0"]])a.addColorStop(l,c);s.fillStyle=a,s.fillRect(0,0,mn,Sn),qr(s,t,["#666","#888","#bdbdbd","#aaa"])}),t>=3&&o(3,()=>Uu(s,t,"#fff")),{data:r,width:e,height:n}}function u2(t){let e=document.createElement("canvas");e.width=t===3?1280:960,e.height=e.width*Sn/mn;let n=e.getContext("2d",{willReadFrequently:!0});n.scale(e.width/mn,e.height/Sn),wu(n,t,!0),n.globalCompositeOperation="destination-out",qr(n,t,["#fff","#fff","#fff","#fff"]),t===3?Uu(n,t,"#fff"):(n.beginPath(),n.arc(320,434,199,0,2*Math.PI),n.fillStyle="#fff",n.fill());let{data:i,width:s,height:r}=n.getImageData(0,0,e.width,e.height);return{data:new Uint8Array(i.buffer),width:s,height:r}}function d2(){let t=document.createElement("canvas");t.width=960,t.height=1344;let e=t.getContext("2d",{willReadFrequently:!0});e.scale(t.width/mn,t.height/Sn),Cm(e,!0),e.globalCompositeOperation="destination-out",qr(e,4,["#fff","#fff","#fff","#fff"]),en(e,[320,124,533,434,320,744,107,434],"#fff");let{data:n,width:i,height:s}=e.getImageData(0,0,t.width,t.height);return{data:new Uint8Array(n.buffer),width:i,height:s}}var Lu,Du;function DT(t,e,n,i){if(!Lu){Lu=new Path2D,Du=new Path2D;let c=293,f=()=>(c=Math.imul(c,1664525)+1013904223>>>0)/4294967296;for(let h=0;h<Sn;h+=6)for(let u=0;u<mn;u+=6){if(f()<.4)continue;let d=u+f()*5,p=h+f()*5;Lu.rect(d,p,.48+f()*.42,.65)}for(let h=-mn;h<Sn+mn;h+=3.4)Du.moveTo(0,h),Du.lineTo(mn,h+mn*.66)}t.save(),t.beginPath(),t.rect(0,0,mn,Sn),t.moveTo(320,95),t.lineTo(548,417),t.lineTo(320,785),t.lineTo(92,417),t.closePath(),t.clip("evenodd");let s=.72/mn,r=-.68/Sn,o=s*s+r*r,a=.02+.85*e-.38*n+.1*Math.sin(i*.65),l=t.createLinearGradient((a-.54)*s/o,(a-.54)*r/o,(a+.54)*s/o,(a+.54)*r/o);for(let c=0;c<=24;c++){let f=(c/24-.5)*1.08,h=.1*Math.exp(-((f/.22)**2))+.08*Math.exp(-(((f+.027)/.085)**2));l.addColorStop(c/24,"rgba("+(f<0?"210,219,235":"184,196,216")+","+h+")")}t.fillStyle=l,t.fillRect(0,0,mn,Sn),t.strokeStyle=l,t.lineWidth=.5,t.stroke(Du),t.fill(Lu),t.restore()}function kT(t,e,n,i){t.save();for(let[s,r,o]of Tm){let a=.71*(s/mn-r/Sn),l=a-.76*e+.43*n-.085*Math.sin(i*.57),c=a-.86*e+.46*n-.065*Math.sin(i*.51),h=Math.max(Math.exp(-((c/.088)**2)),Math.exp(-(((l+.037)/.095)**2)),.79*Math.exp(-(((l-.208)/.059)**2)))**3*(.44+.56*Math.min(1,Math.hypot(e,n)*3));if(!(h<.02)){t.save(),t.translate(s,r);for(let[u,d,p]of[[0,o,h],[Math.PI/4,o*.42,h*.45]])t.save(),t.rotate(u),t.globalAlpha=p,en(t,[0,-d,.65,-.65,d,0,.65,.65,0,d,-.65,.65,-d,0,-.65,-.65],"#fffffc"),t.restore();t.restore()}}t.restore()}var Tc,a2=["#5d5082","#4a6375","#725277"];function FT(t,e,n,i,s=!1){if(!Tc){Tc=Array.from({length:16},()=>new Path2D);let a=21973,l=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296,c=Array.from({length:17},(f,h)=>Array.from({length:13},(u,d)=>[(d-1+l()*.63)*64,(h-1+l()*.63)*64]));for(let f=1;f<c.length;f++)for(let h=1;h<c[f].length;h++){let u=Tc[Math.floor(l()*Tc.length)];u.moveTo(...c[f-1][h-1]),u.lineTo(...c[f-1][h]),u.lineTo(...c[f][h]),u.lineTo(...c[f][h-1]),u.closePath()}}let r=Math.min(1,Math.hypot(e,n)*3),o=.5+.5*Math.cos(i*.59);t.save();for(let[a,l]of Tc.entries()){let c=.5+.5*Math.cos(a*Math.PI/8+e*4.8+n*3.2+(s?i*.35:0));s?(t.fillStyle=a2[a%a2.length],t.globalAlpha=.032+.055*c+(.04*o+.18*r)*c**6):(t.fillStyle="#4a257a",t.globalAlpha=.018+.038*c+(.06*o+.57*r)*c**15),t.fill(l)}t.restore()}function ku(t,e,n,i,s,r,o){let a=i*.9+s*.45,l=2*Math.PI;if(n===4)DT(t,i,s,r),kv(t,i,s,r,o);else if(n>=2){if(n===3&&(FT(t,i,s,r,o),o)){let c=t.createLinearGradient(0,0,mn,Sn);c.addColorStop(0,"rgba(170,225,255,0)"),c.addColorStop(.45,"rgba(205,190,255,.045)"),c.addColorStop(.6,"rgba(245,215,190,.045)"),c.addColorStop(1,"rgba(170,225,255,0)"),t.save(),t.globalCompositeOperation="screen",t.fillStyle=c,t.fillRect(0,0,mn,Sn),t.restore()}if(Fv(t,n,i,s,r),n===3){let c=a*410+16*Math.sin(r*.56),f=t.createLinearGradient(90+c,315,423+c,531);for(let[h,u]of[[0,fn.valley],[.35,fn.face],[.49,fn.peak],[.66,fn.valley],[1,fn.face]])f.addColorStop(h,u);if(qr(t,n,[Ni[n][0],f,fn.face,fn.peak]),o){t.save(),t.globalCompositeOperation="screen";let h=t.createLinearGradient(90+c,315,423+c,531);for(let[u,d]of[[0,"rgba(180,235,255,.09)"],[.5,"rgba(235,205,255,.11)"],[1,"rgba(255,230,190,.08)"]])h.addColorStop(u,d);qr(t,n,[null,h,h,h]),t.restore()}}if(n===2){Ov(t,i,s,r,o?1:0),zm(t,n);let c=320+i*440-s*210,f=t.createLinearGradient(c-85,445,c+85,484);f.addColorStop(0,"transparent"),f.addColorStop(.48,"#f5f7fb9c"),f.addColorStop(1,"transparent"),t.save(),Xr(t,n);for(let h of Wr)en(t,h,f);t.restore()}}if(n>=3){if(n===4){let c=i*105+s*70+38*Math.sin(r*.39),f=t.createLinearGradient(248+c,486,391+c,385);f.addColorStop(0,Ti(0,0)),f.addColorStop(.4,Ti(.14+i*.9,.87)),f.addColorStop(.62,Ti(.47+i*.9,.7)),f.addColorStop(1,Ti(0,0)),qr(t,n,[null,f,f,f])}if(t.save(),n===4?c2(t,i,s):Uu(t,n,"#15101e"),t.clip(),n===3&&o){t.save(),t.globalCompositeOperation="screen";let c=t.createRadialGradient(320-i*32,434-s*32,20,320,434,205);c.addColorStop(0,"rgba(160,220,255,.065)"),c.addColorStop(.55,"rgba(195,155,255,.075)"),c.addColorStop(1,"rgba(245,215,180,0)"),t.fillStyle=c,t.fillRect(90,190,460,490),t.restore();let f=t.createLinearGradient(117,137,523,731);f.addColorStop(0,"rgba(170,225,255,.14)"),f.addColorStop(.5,"rgba(205,175,255,.16)"),f.addColorStop(1,"rgba(245,220,180,.14)"),t.strokeStyle=f,t.lineWidth=5,t.stroke()}if(t.translate(320,434),n===4)for(let c=0;c<4;c++){let f=(c/4+r*.2)%1,h=28+f*257;t.save(),t.translate(-i*(1-f)*54,-s*(1-f)*54),t.globalAlpha=.84*Math.sin(Math.PI*f);let u=f>.55?"#ffffff":"#ebd8ff";en(t,[0,-h,h*.69,0,0,h,-h*.69,0],null,u,1.8),t.restore()}for(let[c,f,h]of[[134,.29,n===3?fn.face:"#f8fbff"],[103,-.37,n===3?"#57455e":"#fffaf3"]]){t.save(),t.translate(-i*c*.13,-s*c*.13),t.rotate(r*f),n===4&&(t.globalAlpha=.88),t.strokeStyle=h,t.lineWidth=n===4?1.35:.95,t.setLineDash([9,6]),t.beginPath(),t.arc(0,0,c,0,l),t.stroke(),t.setLineDash([]);for(let u=0;u<48;u++)Ei(t,[0,c+6,0,c+(u%4===0?15:10)],h,n===3?1.15:1.9),t.rotate(l/48);(n===4||o)&&(n===4?t.strokeStyle=c>110?"#b4f4ff":"#e1ccff":t.strokeStyle=c>110?"#66f0ff":"#ff92dd",t.lineWidth=n===4?2.3:2.6,t.beginPath(),t.arc(0,0,c,r*.55+c,r*.55+c+.45),t.stroke()),t.restore()}if(n===4){t.save(),t.filter="blur("+Math.max(.7,e/mn*3.6)+"px)",t.translate(-320+2.5-i*42,-421+s*42),Xr(t,4);for(let c of Wr)en(t,c,"#44547155");t.restore()}if(t.restore(),zm(t,n),n===4){let c=i*115+36*Math.sin(r*.57),f=t.createLinearGradient(230+c,474,394+c,389),h=Ti(0,0);f.addColorStop(0,h),f.addColorStop(.45,Ti(r*.1+i,.76)),f.addColorStop(1,h),t.save(),Xr(t,n);for(let u of Wr)en(t,u,f);t.restore(),kT(t,i,s,r)}}}function Hm(t,e,n,i,s,r,o=0,a=0){t.save(),t.translate(-e/2,-n/2),t.scale(e/mn,n/Sn),t.beginPath(),t.rect(0,0,mn,Sn),t.clip();let l=s*.9+r*.45;if(i<2){if(i===0)a>0&&(t.save(),mi(t,mn,Sn,a),Iu(t,-s,r,!0),t.restore()),Vm(t,null,s,r);else{let c=395+l*640,f=t.createLinearGradient(300,c-202,328,c+198);for(let[u,d]of[[0,"#afc6e000"],[.5,"#afc6e020"],[1,"#afc6e000"]])f.addColorStop(u,d);t.fillStyle=f,t.fillRect(0,0,mn,Sn);let h=t.createLinearGradient(94+l*490,364,542+l*490,203);for(let[u,d]of[[0,"#607186"],[.27,"#8f9fb0"],[.48,"#f4f8ff"],[.57,"#cbd7e3"],[.81,"#66778b"],[1,"#8594a4"]])h.addColorStop(u,d);if($a(t,i,h),a>0){t.save(),mi(t,mn,Sn,a),t.globalCompositeOperation="screen";let u=.2+.8*Math.min(1,Math.hypot(s,r)/.32),d=l*490,p=t.createLinearGradient(65+d,90,575+d,790);for(let[g,v]of[[0,"#62dfff00"],[.22,"#62dfff24"],[.43,"#a27bff38"],[.59,"#ff91cf3b"],[.76,"#ffe9ab24"],[1,"#62dfff00"]])p.addColorStop(g,v);t.globalAlpha=u*.48,t.fillStyle=p,t.fillRect(0,0,mn,Sn),t.globalAlpha=u,$a(t,i,p),t.restore()}}t.restore();return}a<=0?ku(t,e,i,s,r,o,!1):a>=1?ku(t,e,i,s,r,o,!0):(ku(t,e,i,s,r,o,!1),t.save(),mi(t,mn,Sn,a),ku(t,e,i,s,r,o,!0),t.restore()),t.restore()}var $m=.785,m2=.412,Xs=.568,Ka=.126,g2=.17,Bu=86,Za=.69,Nu=-.18,Ac=.08,Ps=640,Oo=896,Xm=6,Ou=14,mr=20,zo="#38eadc",v2=Ou+2,x2=`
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
  vec2 corner = (.5 - abs(p - .5)) * vec2(${Ps}.0,${Oo}.0);
  // Distances to the two sides and their miter, in master-print pixels.
  float miter = (corner.x + corner.y - ${mr}.0) * .5;
  float edge = min(min(corner.x, corner.y), miter);
  float outerRail = engravedLine((edge - ${Xm}.0) / ${Ps}.0,.00135);
  float innerRail = engravedLine((edge - ${Ou}.0) / ${Ps}.0,.00085);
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
  vec2 hub = vec2(${$m},1.0 - ${m2});
  vec2 q = (uv - hub) * vec2(1.0, 1.4);
  q.x -= q.y * ${g2};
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
  float stripCoord = uv.x - uv.y * ${Za};
  float swath = smoothstep(${Nu}, ${Nu+.008}, stripCoord) * (1.0 - smoothstep(${Ac-.008}, ${Ac}, stripCoord));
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
  float die = 1.0 - smoothstep(${Xs-.004}, ${Xs}, r);
  float cutTrack = smoothstep(${Ka}, ${Ka+.004}, r) * die;
  float groove = grooveLine(r * ${Bu}.0 + 0.10 * sin(a * 4.0 + registerPhase), 0.12);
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
  float labelEdge = engravedLine(r - ${Ka}, 0.0017) + engravedLine(r - 0.113, 0.0009);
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
    float foundation=cutTrack*diffraction*(.31+.47*groove)*(1.-smoothstep(.52,${Xs},r));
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
`;function y2(t,e,n){t.translate(e*$m,n*m2),t.transform(1,0,-g2,1,0,0),t.scale(e,-e)}function Gm(t,e,n,i){t.strokeStyle=n,t.lineWidth=i,t.beginPath(),t.arc(0,0,e,0,Math.PI*2),t.stroke()}function qm(t,e,n,i){t.moveTo((i+Za)*e,0),t.lineTo(i*e,n)}function Ym(t,e,n){t.beginPath(),qm(t,e,n,Nu),t.lineTo(Ac*e,n),t.lineTo((Ac+Za)*e,0),t.closePath()}function UT(t,e,n){let i=e*(1-$m),s=e/Ps;t.strokeStyle="#c3d6e575",t.lineWidth=s,t.beginPath();for(let r of[n*.27,n*.7]){t.moveTo(i-8*s,r),t.lineTo(i+8*s,r),t.moveTo(i,r-8*s),t.lineTo(i,r+8*s);for(let o of[-28,-22,-16,16,22,28])t.moveTo(i-3*s,r+o*s),t.lineTo(i+3*s,r+o*s)}t.stroke()}function _2(t){let e=t.slice(1).match(/../g).map(i=>parseInt(i,16)),n=220/Math.max(96,...e);return"#"+e.map(i=>Math.round(i*n).toString(16).padStart(2,"0")).join("")}function M2(t,e,n,i,s){let r=s%113,o=r%11*.27,a=e/Ps,l=_2(i);t.save();let c=t.createLinearGradient(e*.9,0,0,n);c.addColorStop(0,"#262e39"),c.addColorStop(1,"#181e27"),t.fillStyle=c,t.fillRect(0,0,e,n),t.strokeStyle="#d8edff18",t.lineWidth=.65*a,t.beginPath();for(let h=-e*.14;h<n;h+=3.2*a)t.moveTo(0,h),t.lineTo(e,h+e*.14);t.stroke(),Ym(t,e,n),t.fillStyle=l+"4d",t.fill(),t.save(),t.clip(),t.strokeStyle="#e8f3fa2f",t.lineWidth=1.2*a,t.beginPath();for(let h=0;h<n+e;h+=22*a)t.moveTo(0,h),t.lineTo(e,h-e*.92);t.stroke(),t.restore();for(let[h,u,d]of[[.006,"#e8f3fa7a",1.7],[-.002,l+"86",1.2]])t.strokeStyle=u,t.lineWidth=d*a,t.beginPath(),qm(t,e,n,Nu+h),qm(t,e,n,Ac-h),t.stroke();UT(t,e,n),y2(t,e,n);let f=t.createLinearGradient(-Xs,-Xs,Xs,Xs);f.addColorStop(0,"#3b4654"),f.addColorStop(.47,"#596978"),f.addColorStop(1,"#343e4b"),t.fillStyle=f,t.beginPath(),t.arc(0,0,Xs,0,Math.PI*2),t.fill(),t.fillStyle=l+"78",t.fill();for(let h=Math.ceil(Ka*Bu);h<Xs*Bu;h++)Gm(t,h/Bu,h%5===0?"#d5e5ed41":l+"4c",.0018);Gm(t,.0715,"#9fb2c466",.027);for(let[h,u]of[[.058,.0027],[.085,.0018],[.113,.0017],[Ka,.0028],[.539,.0025],[.552,.002]])Gm(t,h,"#e8f3fa92",u);for(let h of[-1,1]){t.beginPath();for(let u=0;u<=360;u++){let d=Math.PI*u/180,p=.477+.008*Math.sin(d*5+o)+h*.021*Math.sin(d*16+o+(h>0?0:.34)),g=p*Math.cos(d),v=p*Math.sin(d);u===0?t.moveTo(g,v):t.lineTo(g,v)}t.strokeStyle=h>0?"#e8f3faaa":zo+"82",t.lineWidth=.002,t.stroke()}t.beginPath();for(let h=0;h<96;h++){if((h/32+o*.17)%1<.33)continue;let u=Math.PI*2*h/96-Math.PI,d=h%8===0?.596:.587;t.moveTo(Math.cos(u)*.577,Math.sin(u)*.577),t.lineTo(Math.cos(u)*d,Math.sin(u)*d)}t.strokeStyle="#dae4e5a6",t.lineWidth=.0025,t.stroke(),t.restore()}function Km(t,e,n,i,s,r,o,a=!1){let l=s%113,c=_2(i);if(a){t.save(),Ym(t,e,n),t.clip();let h=t.createLinearGradient(0,n,e,0);h.addColorStop(0,"#4beeff2e"),h.addColorStop(.32,"#aa75ff36"),h.addColorStop(.66,"#ff6bc938"),h.addColorStop(1,"#ffe66d30"),t.fillStyle=h,t.fillRect(0,0,e,n),t.restore()}else{let h=-.05+Math.max(-.1,Math.min(.1,r*.34-o*.2)),u=[1/e,Za/n],d=u[0]**2+u[1]**2,p=(h+Za-.078)/d,g=(h+Za+.078)/d,v=t.createLinearGradient(p*u[0],p*u[1],g*u[0],g*u[1]);v.addColorStop(0,c+"00"),v.addColorStop(.32,c+"29"),v.addColorStop(.5,"#e8f3fa44"),v.addColorStop(.68,c+"29"),v.addColorStop(1,c+"00"),t.save(),Ym(t,e,n),t.clip(),t.fillStyle=v,t.globalAlpha*=.46+.54*Math.min(1,Math.hypot(r,o)),t.fillRect(0,0,e,n),t.restore()}t.save(),y2(t,e,n);let f=.67+l%11*.27*.19+r*1.48-o*.97;if(t.beginPath(),t.arc(0,0,Xs,0,Math.PI*2),t.arc(0,0,Ka,0,Math.PI*2,!0),a){let h=t.createConicGradient(f-.54,0,0),u=[[0,"#cb84ff00"],[.035,"#d592fdc2"],[.07,"#5ef4ffdc"],[.11,"#a6ffb8c8"],[.15,"#ffe36ec8"],[.19,"#ff72c9b8"],[.235,"#fd9ad300"]];for(let d of[0,.5])for(let[p,g]of u)h.addColorStop(d+p,g);h.addColorStop(1,"#cb84ff00"),t.fillStyle=h}else{let h=t.createConicGradient(f,0,0);for(let u of[0,.5])for(let[d,p]of[[0,"#e8f3fa91"],[.024,"#c3d9ea66"],[.075,c+"76"],[.14,c+"2a"],[.25,c+"00"],[.36,c+"2a"],[.425,c+"76"],[.476,"#c3d9ea66"]])h.addColorStop(u+d,p);h.addColorStop(1,"#e8f3fa91"),t.fillStyle=h}t.fill("evenodd"),t.restore()}function Wm(t){let e=new Path2D,n=t,i=Ps-t,s=t,r=Oo-t;return e.moveTo(n+mr,s),e.lineTo(i-mr,s),e.lineTo(i,s+mr),e.lineTo(i,r-mr),e.lineTo(i-mr,r),e.lineTo(n+mr,r),e.lineTo(n,r-mr),e.lineTo(n,s+mr),e.closePath(),e}var p2;function b2(t,e,n,i=0,s=0,r=0,o=!1,a=1){p2??=[Wm(Xm),Wm((Xm+Ou)/2),Wm(Ou)];let[l,c,f]=p2;t.save(),t.scale(e/Ps,n/Oo),t.lineJoin="round",t.strokeStyle="#111821cc",t.lineWidth=8,t.stroke(c);let h=.38+Math.max(-.25,Math.min(.25,i*.37-s*.22)),u=t.createLinearGradient(0,Oo,Ps,0);u.addColorStop(0,"#8094a6"),u.addColorStop(h,"#e8f3fa"),u.addColorStop(1,"#9fb2c4"),t.strokeStyle=u,t.lineWidth=1.7,t.stroke(l),t.lineWidth=1.1,t.stroke(f);let d=new Path2D;for(let p of[1,-1])for(let g of[1,-1]){let v=p<0?Ps:0,m=g<0?Oo:0;d.moveTo(v+p*31,m+g*12),d.lineTo(v+p*12,m+g*31),t.save(),t.translate(v,m),t.scale(p,g),t.beginPath(),t.moveTo(32,7),t.lineTo(27,7),t.lineTo(7,27),t.lineTo(7,32),t.lineTo(13,32),t.lineTo(32,13),t.closePath();let M=t.createLinearGradient(5,5,26,26);M.addColorStop(0,"#e8f3fa"),M.addColorStop(.48,"#8197a9"),M.addColorStop(1,"#414e5d"),t.fillStyle=M,t.fill(),t.strokeStyle="#263543",t.lineWidth=1,t.beginPath(),t.moveTo(23,15),t.lineTo(27,11),t.moveTo(28,14),t.lineTo(31,11),t.moveTo(15,23),t.lineTo(11,27),t.moveTo(14,28),t.lineTo(11,31),t.stroke(),t.fillStyle="#d5e6ef",t.beginPath(),t.arc(17,17,1.65,0,Math.PI*2),t.fill();let y=.48+.24*Math.sin(r*.72+p*1.5-g*2+i*p*2+s*g);t.globalAlpha*=y,t.strokeStyle=zo,t.lineWidth=1.6,t.beginPath(),t.moveTo(6,32),t.lineTo(6,26),t.lineTo(26,6),t.lineTo(32,6),t.stroke(),t.restore()}if(o&&a>0){mi(t,Ps,Oo,a);let p=t.createLinearGradient(0,Oo,Ps,0);p.addColorStop(0,"#85e9ff18"),p.addColorStop(h*.7,"#a1aafd86"),p.addColorStop(h,"#cbfaffbd"),p.addColorStop((h+1)/2,"#93f9e07d"),p.addColorStop(1,"#d0b7ff2b"),t.strokeStyle=p,t.lineWidth=2.3,t.stroke(l),t.lineWidth=1.3,t.stroke(f),t.stroke(d)}t.restore()}var gr=t=>Math.min(1,Math.max(0,t));function S2(){let t=document.createElement("canvas");return t.width=160,t.height=224,t}function w2(t,e,n){let i=t.width,s=t.height,r=t.getContext("2d",{willReadFrequently:!0});r.clearRect(0,0,i,s),r.drawImage(e,0,0,i,s);let o=r.getImageData(0,0,i,s),a=o.data,l=i*s,c=new Float32Array(l),f=new Float32Array((i+1)*(s+1));for(let b=0;b<s;b++){let w=0;for(let _=0;_<i;_++){let S=b*i+_,P=S*4,F=a[P],k=a[P+1],L=a[P+2];c[S]=gr((F-k-2)/16)*gr((F-L+1)/16)*gr((k-L+29)/26)*gr((F-65)/70)*gr((115-F+k)/45)*a[P+3]/255,w+=c[S],f[(b+1)*(i+1)+_+1]=f[b*(i+1)+_+1]+w}}let h=.5,u=.245,d=.13,p=8,g=7,v=i+1;for(let b=15;b<s*.59;b+=2)for(let w=18;w<i-18;w+=2){let _=(b-g)*v,S=(b+g)*v,F=(f[S+w+p]-f[_+w+p]-f[S+w-p]+f[_+w-p])/(4*p*g)*(.44+.56*Math.exp(-((w/i-.5)**2/.1+(b/s-.23)**2/.065)));F>d&&(d=F,h=w/i,u=b/s)}let m=new Float32Array(l),M=new Float32Array(l),y=new Float32Array(l),x=new Float32Array(l),E=new Float32Array(l);function A(b,w){return 1+31*(Math.max(Math.abs(a[b]-a[w]),Math.abs(a[b+1]-a[w+1]),Math.abs(a[b+2]-a[w+2]))/255)}for(let b=0;b<s;b++)for(let w=0;w<i;w++){let _=b*i+w,S=w/i-h,P=b/s-u,F=Math.hypot(S/.146,(P+.012)/.108);if(E[_]=gr((1.37-F)*3.4),n)continue;let k=P<-.06?.15:.22+.07*Math.sin(Math.PI*gr(P/.72)),L=Math.hypot(S/k,(P-.15)/.57);m[_]=F<.63||P>0&&P<.62&&Math.abs(S)<.046?0:1e4,M[_]=L>1.7||w<3||w>=i-3||b>=s-2?0:1e4,w&&(y[_]=A(_*4,(_-1)*4)),b&&(x[_]=A(_*4,(_-i)*4))}if(!n)for(let b of[m,M])for(let w=0;w<3;w++){for(let _=0;_<l;_++)_%i&&(b[_]=Math.min(b[_],b[_-1]+y[_])),_>=i&&(b[_]=Math.min(b[_],b[_-i]+x[_]));for(let _=l-1;_>=0;_--)_%i<i-1&&(b[_]=Math.min(b[_],b[_+1]+y[_+1])),_<l-i&&(b[_]=Math.min(b[_],b[_+i]+x[_+i]))}for(let b=0;b<l;b++){let w=b*4;a[w]=n?a[w+3]:255*gr(.5+(M[b]-m[b])/37),a[w+1]=255*Math.max(E[b],gr(c[b]*1.65)),a[w+2]=0,a[w+3]=255}return r.putImageData(o,0,0),{x:h,y:u}}function zu(t,e,n,i,s){let r=new Path2D;return r.moveTo(t+s,e),r.lineTo(t+n-s,e),r.lineTo(t+n,e+s),r.lineTo(t+n,e+i-s),r.lineTo(t+n-s,e+i),r.lineTo(t+s,e+i),r.lineTo(t,e+i-s),r.lineTo(t,e+s),r.closePath(),r}var Vu,Ec;function T2(){Ec||(Vu=zu(24,24,592,848,23),Ec=zu(0,0,640,896,11),Ec.addPath(Vu))}function A2(t,e,n,i,s=!1){T2(),t.save();let r=54*Math.sin(i*.37)+e*102+n*63,o=t.createLinearGradient(0,r-60,570,870+r);for(let[a,l]of[[0,"#673792"],[.15,"#edc879"],[.26,"#705380"],[.45,"#442263"],[.58,"#ffdf91"],[.74,"#9862b7"],[.9,"#d5ae68"],[1,"#44234f"]])o.addColorStop(a,l);if(t.fillStyle=o,t.fill(Ec,"evenodd"),t.save(),t.clip(Ec,"evenodd"),s){let a=t.createLinearGradient(0,r-40,640,896+r);for(let[c,f]of[[0,"#46ecff52"],[.22,"#a473ff54"],[.46,"#ff6bc458"],[.7,"#ffe56d56"],[1,"#46ecff52"]])a.addColorStop(c,f);t.fillStyle=a,t.fillRect(0,0,640,896);let l=["#54f4ff4c","#ff77cf4c","#ffe9704c","#b788ff4c"];for(let c=0;c<32;c++){let f=c*137%640,h=c*211%896,u=36+c%4*16;t.fillStyle=l[c+Math.round(e*5)&3],t.beginPath(),t.moveTo(f,h-u),t.lineTo(f+u*.9,h),t.lineTo(f,h+u),t.lineTo(f-u*.9,h),t.closePath(),t.fill()}}t.strokeStyle=s?"#ffffff9e":"#ffdf9f77",t.lineWidth=1;for(let a=-896;a<640;a+=13)t.beginPath(),t.moveTo(a,0),t.lineTo(a+896,896),t.stroke();t.restore(),t.strokeStyle=s?"#a8f6ff":"#f8d484",t.lineWidth=2.2,t.stroke(Vu),t.strokeStyle="#351b47",t.lineWidth=2.6,t.stroke(zu(19,19,602,858,25)),t.strokeStyle=s?"#ff9de0":"#ffdf9c",t.lineWidth=1.3,t.stroke(zu(4,4,632,888,16)),t.restore()}function E2(t,e,n){let l=t.createLinearGradient(510,27,618,63),c=.5+.2*Math.sin(e*.55+n*4);l.addColorStop(0,"#9366b4"),l.addColorStop(c,"#ffdf92"),l.addColorStop(1,"#bf8f58"),t.save(),t.fillStyle=l,t.beginPath(),t.moveTo(537,27),t.lineTo(612,27),t.lineTo(599,73),t.lineTo(524,73),t.closePath(),t.fill(),t.fillStyle=l,t.fillRect(34,724,182,1.5),t.restore()}function C2(t,e,n,i,s,r=!1){if(T2(),t.save(),t.clip(Vu),s){let a=new Path2D;a.rect(0,0,640,896),a.moveTo(s.x*640+99,s.y*896),a.ellipse(s.x*640,s.y*896,99,112,0,0,2*Math.PI),t.clip(a,"evenodd")}t.globalCompositeOperation="screen";for(let a=0;a<3;a++){let l=90+a*207+32*Math.sin(e*.38+a)+n*16,c=t.createLinearGradient(l,0,l+114,65);if(r){let f=a===0?"#4beeff1e":a===1?"#ff70cc1e":"#ffe6681e";c.addColorStop(0,"#ffffff00"),c.addColorStop(.49,f),c.addColorStop(1,"#ffffff00")}else c.addColorStop(0,"#ffe08a00"),c.addColorStop(.49,a===1?"#bf86ff26":"#ffe08a2c"),c.addColorStop(1,"#ffe08a00");t.fillStyle=c,t.beginPath(),t.moveTo(l,0),t.lineTo(l+104,0),t.lineTo(l-125,685),t.lineTo(l-325,685),t.fill()}let o=r?["#5ef5ff6e","#ff7bd06e","#ffe8706e","#b788ff58"]:["#ffe39dad","#b967ff48"];for(let a=0;a<22;a++){let l=(a*97+55*Math.sin(a))%600+12+n*(a%3?18:38),c=856-(a*193+e*(8+a%9)+i*18)%844;t.fillStyle=r?o[a%o.length]:a%3?o[0]:o[1],t.beginPath(),t.ellipse(l,c,a%3?2.8:6,a%3?1.3:6,e*.35+a,0,2*Math.PI),t.fill()}t.restore()}var ja=Math.PI*2,Ja=640,Yr=896,vr=.71/Ja,xr=-.71/Yr;function Zm(t,e,n){return-.76*t+.43*e+.085*Math.sin(n*.57)}function jm(t,e,n,i,s,r=-.037,o=.95,a=s*.24){let l=Zm(e,n,i)+r,c=vr*vr+xr*xr,f=(l-s)/c,h=(l+s)/c,u=t.createLinearGradient(f*vr,f*xr,h*vr,h*xr);for(let d=0;d<=16;d++){let p=d/16,g=Math.abs(2*p-1)*s,v=Math.min(1,Math.max(0,(g-a)/(s-a)));u.addColorStop(p,Ti(p*.66-e*1.21+n*.78+.12*Math.sin(i*.57)+r,o*(1-v*v*(3-2*v))))}return u}function R2(t,e,n,i,s,r=-.037,o=.45,a=s*.24){let l=Zm(e,n,i)+r,c=vr*vr+xr*xr,f=(l-s)/c,h=(l+s)/c,u=t.createLinearGradient(f*vr,f*xr,h*vr,h*xr);for(let d=0;d<=16;d++){let p=d/16,g=Math.abs(2*p-1)*s,v=Math.min(1,Math.max(0,(g-a)/(s-a))),m=d%2===0?[182,200,226]:[224,228,236];u.addColorStop(p,`rgba(${m.join(",")},${o*(1-v*v*(3-2*v))})`)}return u}var Cc;function P2(t,e="rgba(72,75,89,.045)"){if(!Cc){Cc=new Path2D;for(let n=-Yr;n<Ja;n+=3.6)Cc.moveTo(n,0),Cc.lineTo(n+Yr,Yr)}t.strokeStyle=e,t.lineWidth=.65,t.stroke(Cc)}function ii(t,e){let n=Math.sin(t*12.9898+e*78.233)*43758.5453;return n-Math.floor(n)}var I2=[];for(let[t,e,n]of[[14,20,3],[24,33,17]])for(let i=0;i<e;i++)for(let s=-1;s<t;s++)ii(s+n,i+2)<.48||I2.push({x:(s+i%2*.43+.19)*Ja/t,y:(i+.16)*Yr/e,w:(.28+.22*ii(s+n,i+21))*Ja/t,h:(.28+.21*ii(s,i+n))*Yr/e,phase:ii(s+n,i),threshold:.61+.2*ii(i+n,s),strength:t===14?.45:.32});var L2=[];for(let t=0;t<13;t++)for(let e=0;e<9;e++)ii(e+5,t)<.42||L2.push({x:(e+.18+.59*ii(e,t+2))*Ja/9,y:(t+.22+.55*ii(e,t+3))*Yr/13,nx:(ii(e+3,t)-.5)*1.1,ny:(ii(e+9,t)-.5)*1.1,size:4.5+5*ii(e+1,t+1)});var Hu=["#5ff5ff","#ff77cf","#ffe873","#c18bff"];function D2(t,e,n,i,s,r=!1){for(let[o,a]of L2.entries()){let l=a.nx+e*.57+.09-.06*Math.sin(i*.53),c=a.ny-n*.57-.15,f=(.29+.71*Math.exp(-11*(l*l+c*c)))*s*(.57+.43*Math.sin(i*.94+a.nx*16));if(f<.14)continue;let h=a.size*Math.sqrt(f)*(r?1.18:1);t.save(),r?(t.globalAlpha*=Math.min(1,f),t.fillStyle=Hu[o%Hu.length]):t.fillStyle="rgba(255,250,255,"+Math.min(1,f)+")",t.beginPath(),t.moveTo(a.x,a.y-h),t.quadraticCurveTo(a.x,a.y,a.x+h*.76,a.y),t.quadraticCurveTo(a.x,a.y,a.x,a.y+h),t.quadraticCurveTo(a.x,a.y,a.x-h*.76,a.y),t.quadraticCurveTo(a.x,a.y,a.x,a.y-h),t.fill(),t.restore()}}function k2(t,e,n,i){let s=-1.18*e-.84*n+.1*Math.sin(i*.5);for(let r of I2){let o=.5+.5*Math.cos(ja*(r.phase-s)),a=r.threshold-.1;if(o<=a)continue;let l=Math.abs(vr*r.x+xr*r.y-Zm(e,n,i)),c=l>=.52?.35:.35+.65*(1-l/.52),f=Math.min(1,(o-a)/(.9-a))*r.strength*c*.7,h=r.phase>.5;t.fillStyle=h?`rgba(224,228,236,${f})`:`rgba(174,194,224,${f})`,t.fillRect(r.x,r.y,r.w,r.h)}}function F2(t,e,n,i=!1){for(let s=0;s<225;s++){let r=ii(s,71),o=ii(s,12)*Ja+3*Math.sin(e*.37+r*ja)+n*9,a=Yr*(1-(ii(s,61)+e*(.002+.004*r))%1),l=.2+.48*(.5+.5*Math.cos(e*.87+r*ja))**2;t.fillStyle=i?Hu[s%Hu.length]+Math.round(Math.min(1,l*1.35)*255).toString(16).padStart(2,"0"):"rgba(223,235,249,"+l+")",t.beginPath(),t.arc(o,a,(i?.9:.7)+1.1*r,0,ja),t.fill()}}var U2=[];for(let t=0;t<58;t++)for(let e=0;e<42;e++){if(ii(e+7,t)<.78)continue;let n=ii(e,t+33);U2.push({x:(e+.23+.54*ii(e+51,t))/42,y:(t+.23+.54*ii(e,t+82))/58,pick:n,color:["#88edff","#ff95ce","#ffdc96","#f5faff"][Math.floor(n*4)]})}function Jm(t,e,n,i,s,r,o){for(let a of U2){let l=Math.hypot((a.x-i.x)/i.rx,(a.y-i.y)/i.ry),c=.15+.85*Math.min(1,Math.max(0,(l-.62)/.52)),f=.5+.5*Math.cos(a.pick*ja-s*14+r*10+o*2.2);t.globalAlpha=c*(.14+.86*f**3);let h=e*(.074+.052*a.pick)/42;t.fillStyle=a.color,t.beginPath(),t.arc(a.x*e,a.y*n,h,0,ja),t.fill()}}var Rc=.11520000000000001,yr=.085,Vo=1/1.18;var Gu=t=>Math.min(1,Math.max(0,t)),B2=(t,e,n)=>.213*t+.715*e+.072*n;function Qm(t){let e=document.createElement("canvas"),n=160,i=224;e.width=n,e.height=i;let s=e.getContext("2d",{willReadFrequently:!0});s.drawImage(t,0,0,n,i);let r=s.getImageData(0,0,n,i).data,o=new Uint8Array(n*i),a=new Int32Array(n*i),l=null;for(let c of[184,102]){for(let f=0;f<o.length;f++){let h=f*4,u=r[h],d=r[h+1],p=r[h+2],g=u-d,v=d-p;o[f]=r[h+3]>180&&u>c&&g>9&&g<90&&u-p>16&&v<.7*g+1&&v>-5}for(let f=0;f<o.length;f++){if(!o[f])continue;let h=n,u=0,d=i,p=0,g=1,v=0,m=0;a[0]=f,o[f]=0;let M=w=>{o[w]&&(o[w]=0,a[g++]=w)};for(let w=0;w<g;w++){let _=a[w],S=_%n,P=Math.floor(_/n);v+=S,m+=P,h=Math.min(h,S),u=Math.max(u,S),d=Math.min(d,P),p=Math.max(p,P),S>0&&M(_-1),S+1<n&&M(_+1),P>0&&M(_-n),P+1<i&&M(_+n)}let y=v/g/n,x=m/g/i;if(g<60||y<.15||y>.85||x<.1||x>.57||p-d>i*.4)continue;let E=Math.sqrt(g)*Math.exp(-((y-.48)**2/.13+(x-.32)**2/.12));if(l&&E<=l.score)continue;let A=Math.max(.057,Math.min(.205,(u-h+10)/(2*n))),b=Math.max(.044,Math.min(.12,(p-d+10)/(2*i)));l={x:(h+u)*.5/n,y:(d+.4*(p-d))/i,rx:A,ry:b,score:E}}if(l)break}return l||{x:.5,y:.31,rx:.082,ry:.057}}function N2(t,e){let n=t.width,i=t.height,s=t.getContext("2d",{willReadFrequently:!0});s.clearRect(0,0,n,i),s.drawImage(e,0,0,n,i);let r=s.getImageData(0,0,n,i),o=r.data,a=Qm(e),l=document.createElement("canvas");l.width=Math.min(32,n),l.height=Math.round(l.width*i/n),l.getContext("2d").drawImage(t,0,0,l.width,l.height),s.clearRect(0,0,n,i),s.drawImage(l,0,0,n,i);let c=s.getImageData(0,0,n,i).data,f=new Float32Array(n*i);for(let u=0;u<i;u++)for(let d=0;d<n;d++){let p=u*n+d,g=4*p,v=d/n,m=u/i,M=B2(c[g],c[g+1],c[g+2])/255;f[p]=1.3*Math.sin(5.7*v+1.35*Math.sin(4.6*m))+.97*Math.cos(5.2*m-2*v)+.49*M}let h=.064;for(let u=0;u<i;u++)for(let d=0;d<n;d++){let p=u*n+d,g=p*4,v=o[g+3];if(v===0)continue;let m=o[g],M=o[g+1],y=o[g+2],x=B2(m,M,y),E=d/n,A=u/i,b=f[p],w=b-Math.floor(b)-.5,_=Math.round(w/h+1.5);if(o[g+3]=0,_<0||_>3)continue;let S=f[u*n+Math.min(n-1,d+1)]-f[u*n+Math.max(0,d-1)],P=f[Math.min(i-1,u+1)*n+d]-f[Math.max(0,u-1)*n+d],F=Math.max(.0034,.5*Math.hypot(S,P*i/n)),k=(w-(_-1.5)*h)/F,L=n/640,B=Gu(1.08-Math.abs(k-.52*L)/(1.05*L+.42)),W=Gu(1.04-Math.abs(k+.89*L)/(.87*L+.42)),ee=Math.max(B,W);if(!ee)continue;let q=Gu((.4+.48*Math.sin(12.1*E-8.4*A+.8*Math.sin(6.2*A)+Math.floor(b)*1.27)-.08*Math.abs(_-1.5))*2.1),le=Math.hypot((E-a.x)/a.rx,(A-a.y)/a.ry),_e=q*(.15+.85*Gu((le-.62)/.52));if(_e<.018)continue;let Se=(B*(15+.17*Math.min(x,255-x))-W*(13+.2*x))/ee,Ne=.5+.5*Math.sin(5.4*E+3.5*A+.48*_),We=-40+80*Ne,fe=48-18*Ne,ye=-(.213*We+.072*fe)/.715,De=.38+.53*B/ee;o[g]=m+Se+De*We,o[g+1]=M+Se+De*ye,o[g+2]=y+Se+De*fe,o[g+3]=v*_e*ee}return s.putImageData(r,0,0),a}var Ci=640,Ri=896;function z2(t,e,n,i,s,r){let o=1/Vo;if(t.save(),t.translate(Ci*((1-o)/2-e*yr*o),Ri*((1-o)/2-n*yr*o)),t.scale(o,o),!s&&r){t.save(),t.beginPath(),t.ellipse(r.x*Ci,(r.y+.18)*Ri,Ci*.24,Ri*.46,0,0,Math.PI*2),t.clip(),Jm(t,Ci,Ri,r,e,n,i),t.restore();let l=new Path2D;l.rect(0,0,Ci,Ri),l.moveTo((r.x+r.rx)*Ci,r.y*Ri),l.ellipse(r.x*Ci,r.y*Ri,r.rx*Ci,r.ry*Ri,0,0,Math.PI*2),t.clip(l,"evenodd")}t.globalCompositeOperation="screen";let a=t.createLinearGradient(0,0,Ci,Ri*.73);a.addColorStop(0,"rgba(176,196,226,.12)"),a.addColorStop(.5,"rgba(222,226,236,.16)"),a.addColorStop(1,"rgba(172,190,220,.12)"),t.fillStyle=a,t.fillRect(0,0,Ci,Ri),k2(t,e,n,i),t.globalAlpha*=.19,P2(t,R2(t,e,n,i,.26)),t.restore()}function V2(t,e,n){let i=N2(e,t);if(!n)return{face:i};let s=document.createElement("canvas");s.width=e.width,s.height=e.height,s.getContext("2d").drawImage(t,0,0,e.width,e.height);let r=document.createElement("canvas");r.width=e.width,r.height=e.height;let o=document.createElement("canvas");o.width=160,o.height=224;let a=o.getContext("2d",{willReadFrequently:!0});a.drawImage(t,0,0,160,224);let l=a.getImageData(0,0,160,224),c=l.data,f=new Uint8ClampedArray(35840);for(let u=0;u<f.length;u++)f[u]=c[u*4+3];let h=(u,d)=>f[Math.min(223,Math.max(0,d))*160+Math.min(159,Math.max(0,u))];for(let u=0;u<224;u++)for(let d=0;d<160;d++){let p=(u*160+d)*4,g=h(d,u),v=Math.max(h(d-6,u-6),h(d+6,u-6),h(d-6,u+6),h(d+6,u+6)),m=Math.min(h(d-3,u),h(d+3,u),h(d,u-3),h(d,u+3)),M=Math.hypot((d/160-i.x)/i.rx,(u/224-i.y)/i.ry),y=.15+.85*Math.min(1,Math.max(0,(M-.62)/.52));c[p+3]=Math.max(v*(1-g/255),Math.max(0,g-m))*y}return a.putImageData(l,0,0),{face:i,mask:e,silhouette:s,reflection:r,starMask:o,ctx:r.getContext("2d")}}function O2(t,e,n,i,s){let{silhouette:r,reflection:o,ctx:a}=e,l=r.width,c=r.height;a.globalCompositeOperation="copy",a.drawImage(r,n*.35,i*.35),a.globalCompositeOperation="destination-out",a.drawImage(r,-n*.65,-i*.65),a.globalCompositeOperation="source-in",a.fillStyle=s,a.fillRect(0,0,l,c),t.drawImage(o,0,0,Ci,Ri)}function H2(t,e,n,i,s,r=!1){let{mask:o,reflection:a,ctx:l}=e,c=o.width,f=o.height,h=.84+.64*n+.34*i+.23*Math.sin(s*.45),u=1.1/c,d=.62/f,p=u*u+d*d,g=(h-.49)/p,v=(h+.49)/p,m=l.createLinearGradient(g*u,g*d,v*u,v*d);m.addColorStop(0,"rgba(0,0,0,.15)"),m.addColorStop(.36/.98,"#000"),m.addColorStop(.62/.98,"#000"),m.addColorStop(1,"rgba(0,0,0,.15)"),l.globalCompositeOperation="copy",l.drawImage(o,0,0),l.globalCompositeOperation="destination-in",l.fillStyle=m,l.fillRect(0,0,c,f),t.save(),t.globalAlpha*=.36,t.drawImage(a,0,0,Ci,Ri),t.restore();let M=-1.97-s*.33+n*2.6+i*1.7,y=Math.max(1,c*.0033),x=Math.cos(M)*y,E=Math.sin(M)*y;O2(t,e,x,E,r?"#5df5ff9e":"#e5edf67a"),O2(t,e,-x,-E,r?"#ff79d380":"#eadcdb4f"),l.clearRect(0,0,c,f),l.save(),l.globalCompositeOperation="source-over",Jm(l,c,f,e.face,n,i,s),l.restore(),l.globalCompositeOperation="destination-in",l.drawImage(e.silhouette,0,0),t.drawImage(a,0,0,Ci,Ri),l.clearRect(0,0,c,f),l.save(),l.globalCompositeOperation="source-over",l.scale(c/Ci,f/Ri),F2(l,s,n,r),D2(l,n,i,s,r?1.5:1.05,r),l.restore(),l.globalCompositeOperation="destination-in",l.drawImage(e.starMask,0,0,c,f),t.drawImage(a,0,0,Ci,Ri)}var qs=640,Ys=896,G2="M51 71H147Q153 71 158 67L182 48Q186 45 192 45H509L528 61H585Q608 61 608 84V780Q608 795 596 804L568 825H488L468 846H66Q32 846 32 811V104Q32 89 42 79Z",$r,Pc;function e0(t,e,n,i,s,r){let o=t.createLinearGradient(e,n,i,s);for(let[a,l]of r)o.addColorStop(a,l);return o}function Wu(t,e,n,i){t.strokeStyle=n,t.lineWidth=i,t.stroke(e)}function t0(){if($r)return $r;$r=document.createElement("canvas"),$r.width=qs*2,$r.height=Ys*2;let t=$r.getContext("2d");t.scale(2,2);let e=new Path2D(G2);Pc=new Path2D(e),Pc.rect(0,0,qs,Ys),t.save(),t.clip(Pc,"evenodd"),t.fillStyle=e0(t,0,0,qs*.94,Ys*.67,[[0,"#d2e8ed"],[.21,"#f2f6f6"],[.44,"#d7e2ed"],[.64,"#edf3f6"],[.81,"#ccdee4"],[1,"#f0f5f4"]]),t.fillRect(0,0,qs,Ys),t.fillStyle=e0(t,0,0,qs,Ys,[[0,"#ffffffd9"],[.5,"#9db7c461"],[1,"#e6f6f9aa"]]),t.fill(new Path2D("M0 0H198L174 10H37L9 36V323L0 339Z M640 896H440L461 886H600L630 859V609L640 588Z"));let n=e0(t,0,0,qs,Ys*.74,[[0,"#8299a7"],[.28,"#b7cbd2"],[.48,"#f5faf9"],[.69,"#91a6b8"],[1,"#b6cbd1"]]);return Wu(t,e,n,9),Wu(t,e,"#f4fafb",4),Wu(t,e,"#5b7384",1.6),t.restore(),$r}function W2(t,e,n,i,s=!1){t0(),t.save(),t.clip(Pc,"evenodd"),t.drawImage($r,0,0,qs,Ys);let r=i*Vr;for(let[o,a]of wm.entries()){let l=o===0?.95:.79+.16*Math.abs(e);t.fillStyle=jm(t,e,n,r,a.outer,a.center,l,a.inner),t.fillRect(0,0,qs,Ys)}s&&(t.globalCompositeOperation="screen",t.globalAlpha*=.36,t.fillStyle=jm(t,e,n,r*1.25,.42,.05,.85,.1),t.fillRect(0,0,qs,Ys)),t.restore(),t.save(),t.clip(Pc,"evenodd"),Wu(t,new Path2D(G2),s?"#bdf7ffd4":"#f4f6ffb0",s?3.5:3),t.strokeStyle=s?"#ff9ee0cc":"#fff9",t.lineWidth=s?2.4:1.8,t.strokeRect(.9,.9,qs-1.8,Ys-1.8),t.restore()}function Xu(t,e){let n=Math.floor(t),i=Math.floor(n/e),s=(n+1)%e===0?t-n:0;return{current:i||e===1?String(i%10):"",next:String((i+1)%10),offset:s}}var Vn="#120e20",$s="#251e3d",Ki="#f2f0f7",jt="#d6d2e6",Yt="#ffc800",X2="#fff000",Et="#6d38ff",Hn="#e62e8a",Ho=["#f5b800","#e6324b","#2b66ff",Hn],qu=[jt,"#c8baf1","#8a5cff","#d0a6ff",Yt],yR={hit:"#ffb800",dodge:Et,skill:Hn,critical:Yt,burn:Ho[1]};var MR=Math.PI/180,bR=180/Math.PI;function q2(t,e,n){return Math.max(e,Math.min(n,t))}function Y2(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*(3-2*t))}var gi=.894,Pi=2.18,Qa=3.31,Yu=(gi-.5)*Qa,Ic=34;function $u(t,e,n,i,s=1){let r=Math.hypot(e[0]-t[0],e[1]-t[1]),o=(e[0]-t[0])/r,a=(e[1]-t[1])/r,l=(n[0]-t[0])*a-(n[1]-t[1])*o,c=(i[1]-t[1])*o-(i[0]-t[0])*a;return{left:t,width:r,height:l,bodyDepth:c,ux:o,uy:a,depthRatio:s}}function Ku(t,e,n){if(!t?.width)return!1;let{left:i,width:s,bodyDepth:r,ux:o,uy:a}=t,l=e-i[0],c=n-i[1],f=l*o+c*a,h=c*o-l*a;return f>=0&&f<=s&&h>0&&h<=r}function Zu(t,e,n,i=e,s=n){if(!t?.width)return null;let{left:r,width:o,height:a,ux:l,uy:c}=t,f=i-r[0],h=s-r[1],u=e-i,d=n-s,p=5,g=0,v=1;for(let[M,y,x,E]of[[f*l+h*c,u*l+d*c,-p,o+p],[f*c-h*l,u*c-d*l,-p,a+p]]){if(!y){if(M<x||M>E)return null;continue}let A=(x-M)/y,b=(E-M)/y;if(g=Math.max(g,Math.min(A,b)),v=Math.min(v,Math.max(A,b)),g>v)return null}let m=(f+u*g)*l+(h+d*g)*c;return{width:o,ux:l,uy:c,left:r,along:m,seal:t}}function n0(t,e,n,i,s){let{left:r,width:o,ux:a,uy:l,along:c}=e,f=n-r[0]-c*a,h=i-r[1]-c*l,u=f*a+h*l,d=t.direction||(Math.abs(u)>=5&&Math.abs(u)>=Math.abs(h*a-f*l)*.6?Math.sign(u):0);if(!d)return t;let p=q2((n-s.left[0])/(s.width*s.ux),0,1),g=p/(p+(1-p)*s.depthRatio);return{progress:d>0?g:1-g,direction:d,strength:Y2(d*u,2,o*.15),exit:0}}function ju(t,{progress:e,direction:n,strength:i}){let s=e-(n>0?t:1-t);if(s<=0||!i)return{offset:0,rise:0,depth:0,sin:0,cos:1};let r=.2/i,o=Math.min(s/r,3),a=Math.sin(o),l=Math.cos(o),c=s-o*r;return{offset:n*(s-r*a-c*l),rise:r*(1-l)+c*a,depth:s*i*.13,sin:n*a,cos:l}}var BT=["N","R","SR","SSR","UR"],NT=["#cbd1dc",Um,zo,"#cf9bff","#e1fa51"],OT=["\u65E5\u5E38\u4E0E\u5FAE\u5149","\u534E\u5F69\u793C\u88C5","\u5F02\u754C\u6B66\u88C5","\u4E56\u79BB\u4E0E\u79D8\u85CF"],zT=["#caff18","#ff6f8c","#35efff","#c39aff"],je=640,pt=896,Go={x:38,y:27,width:158,height:41},J2=[Go.x/je,1-(Go.y+Go.height)/pt,Go.width/je,Go.height/pt],ai="#0a0c10",f0="#191d24",i0="#cfd6e2",ji="#f4f6fa",s0="#ccff00",VT="#00f0ff",Q2='"Deck Display","Bahnschrift","Arial","Microsoft YaHei","PingFang SC",system-ui,sans-serif',h0='"Cascadia Mono","Consolas","SFMono-Regular",monospace';function ed(t){let e=String(t.name||"\u95EA\u5361"),n=t.formPrefix||e.match(/^([^·]+型)·/)?.[1]||"",i=n&&e.startsWith(n)?e.slice(n.length).replace(/^·/,""):"";return{prefix:n,name:t.characterName||i||e}}function gn(t){return Math.max(0,BT.indexOf(t?.rarity))}function os(t){let e=2166136261;for(let n of String(t))e=Math.imul(e^n.charCodeAt(0),16777619);return e>>>0}function as(t=871){return()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296)}function Yn(t,e){let n=document.createElement("canvas");return n.width=t,n.height=e,n}function u0(t,e=!1){return t?.startsWith("/")||/^\.\/assets\/series-[1-4]\.webp$/.test(t)?"/api/games/holo-card-arena/ext/thumbnail-art?source="+encodeURIComponent(t)+(e?"&display=hd":""):""}function Kr(t,e,n){return t.get(e.compactArtwork?u0(n,e.compactArtwork==="display")||(/^\.\/assets\/street\//.test(n)?n:""):n)}function Mn(t,e,n,i,s,r){t.fillStyle=e,t.fillRect(n,i,s,r)}function li(t,e,n){t.fillStyle=n,t.beginPath(),t.moveTo(e[0],e[1]);for(let i=2;i<e.length;i+=2)t.lineTo(e[i],e[i+1]);t.closePath(),t.fill()}function rs(t,e,n,i,s,r,o=12){li(t,[e+o,n,e+i,n,e+i-o,n+s,e,n+s],r)}function tl(t,e,n=700,i=Q2){t.font=n+" "+e+"px "+i}function Rn(t,e,n,i,s,r=ji,o={}){tl(t,s,o.weight??800,o.mono?h0:Q2),t.fillStyle=r,t.textAlign=o.align??"left",t.textBaseline="alphabetic",o.width?t.fillText(String(e??""),n,i,o.width):t.fillText(String(e??""),n,i)}function K2(t,e,n){let i=[],s="";for(let r of String(e??""))(r===`
`||s&&t.measureText(s+r).width>n&&!/[，。！？、；：”’）]/u.test(r))&&(i.push(s),s="",r===`
`)||(s+=r);return s&&i.push(s),i}function ex(t,e,n,i,s,r){let o,a;do{if(tl(t,s,r),o=K2(t,e,n),a=s*1.27,o.length*a<=i||s<=12)break;s--}while(s>0);if(o.length===2&&!String(e).includes(`
`)&&t.measureText(o[1]).width<n*.32){let l=t.measureText(String(e)).width,c=K2(t,e,Math.min(n,l*.59));c.length===2&&(o=c)}return{lines:o,step:Math.min(a,i/Math.max(1,o.length))}}function tx(t,{lines:e,step:n},i,s,r,o){t.fillStyle=o,t.textAlign="left",t.textBaseline="top",e.forEach((a,l)=>t.fillText(a,i,s+l*n,r)),t.textBaseline="alphabetic"}function nx(t,e,n,i,s,r,o,a,l=500){tx(t,ex(t,e,s,r,o,l),n,i,s,a)}function Lc(t,e,n,i,s,r,o){let a=as(r),l=[],c=0;for(let f=0;f<32;f++){let h=1+Math.floor(a()*4),u=1+Math.floor(a()*2);l.push([c,h]),c+=h+u}t.fillStyle=o;for(let[f,h]of l)t.fillRect(e+f*i/c,n,h*i/c,s)}function HT(t,e,n,i,s,r,o=17){t.save(),t.beginPath(),t.rect(e,n,i,s),t.clip();for(let a=-s;a<i+s;a+=o)rs(t,e+a,n,o*.52+s*.36,s,r,s*.36);t.restore()}function ix(t,e,n,i,s,r,o=13){t.fillStyle=r;for(let a=0;a*o<s;a++)for(let l=0;l*o<i;l++){let c=l*o+a%2*o*.5,f=.8+2.3*(1-c/i);t.beginPath(),t.arc(e+c,n+a*o,Math.max(.6,f),0,Math.PI*2),t.fill()}}function r0(t,e,n,i,s){let r=t.createLinearGradient(e,n,e+i,n+s);for(let[o,a]of[[0,"#666e7a"],[.21,"#f0f4fb"],[.34,"#a3acb9"],[.48,"#737b87"],[.51,"#d9dfe7"],[.73,"#f4f6fa"],[1,"#79828f"]])r.addColorStop(o,a);return r}function GT(t,e,n){Mn(t,f0,0,0,je,pt),li(t,[0,40,368,0,150,678,0,724],"#292f38"),li(t,[640,190,640,850,251,896],"#101317");let i=as(e);for(let s=0;s<64;s++){let r=i()*je;Mn(t,"rgba(226,233,246,.055)",r,0,.7,pt)}ix(t,13,89,208,459,"#e1e8f51a",16),rs(t,35,462,111,9,n,4)}function sx(t,e,n,i,s,r=!0){t.save(),t.translate(e,n),t.scale(i,i);let o=[0,62,51,0,226,0,175,62,113,62,148,20,118,20,84,62],a=[41,152,92,89,151,89,117,132,147,132,181,89,267,89,215,152];r&&(t.translate(5,7),li(t,o,ai),li(t,a,ai),t.translate(-5,-7)),li(t,o,s),li(t,a,s),li(t,[23,89,40,69,236,69,219,89],s0),t.restore()}function o0(t,e,n,i,s,r,o=.24){if(!e?.width||!e.height)return;let a=Math.max(s/e.width,r/e.height),l=s/a,c=r/a;t.drawImage(e,(e.width-l)*.5,(e.height-c)*o,l,c,n,i,s,r)}function WT(t,e,n,i,s,r){let o=Math.min(s/e.width,r/e.height),a=e.width*o,l=e.height*o;t.drawImage(e,n+(s-a)/2,i+(r-l)/2,a,l)}function rx(t,e,n,i,s,r,o,a,l="left"){if(n==null||Number.isInteger(n)){Rn(t,e,i,s,r,o,{mono:!0,width:a,align:l});return}let c=String(Math.ceil(n)).length;tl(t,r,800,h0);let f=Math.min(t.measureText("0").width,a/c),h=l==="right"?i-c*f:i;t.save(),t.beginPath(),t.rect(h,s-r*.82,c*f,r),t.clip(),t.fillStyle=o,t.textAlign="center",t.textBaseline="alphabetic";for(let u=0;u<c;u++){let{current:d,next:p,offset:g}=Xu(n,10**(c-u-1)),v=h+(u+.5)*f,m=s-g*r;t.fillText(d,v,m,f),g&&t.fillText(p,v,m+r,f)}t.restore()}function Qu(t,e,n,i,s,r=!1,o){let a=String(o==null?n??0:Math.ceil(o));tl(t,48,800,h0);let l=Math.min(132,t.measureText(a).width),c=49,f=11,h=i-(c+f+l)/2;rs(t,h,s-28,c,29,f0,5),Rn(t,e,h+c/2,s-7,16,ji,{mono:!0,align:"center"}),rx(t,n??0,o,h+c+f,s+2,48,r?d0(t,h,s):ji,l)}function Z2(t,e,n,i){i===0?(Mn(t,"#5c636d",0,797,je,99),Mn(t,"#0b0b0c",0,800,je,85),Mn(t,"#929ba7",319,812,2,56),Mn(t,"#171a1f",309,823,22,33)):Mn(t,"#080c12",302,823,36,32),Lc(t,303,831,34,15,878,"#747b87"),n||(Qu(t,"ATK",e.atk,161,853),Qu(t,"HP",e.hp,479,853)),i===0&&Mn(t,ai,0,885,je,11)}function d0(t,e,n){let i=t.createLinearGradient(e,n-28,e+92,n+6);for(let[s,r]of[[0,"#88f5ff"],[.24,"#ffffff"],[.48,"#ffe88f"],[.72,"#ebb0ff"],[.88,"#ff93cf"],[1,"#ffe6be"]])i.addColorStop(s,r);return i}function td(t,e,n,i=!1){let s=Math.min(5,Math.max(0,Number(e.breaks)||0)),r=n<2?617:je-(n===4?45:31),o=n<2?85:86,a=n<2?31:16,l=n<2?8:5.8,c=n<2?7:5.8;t.save();for(let f=0;f<5;f++){let h=r-(4-f)*a;t.beginPath(),t.moveTo(h,o-c),t.lineTo(h+l,o),t.lineTo(h,o+c),t.lineTo(h-l,o),t.closePath(),f<s?(t.fillStyle=i?d0(t,h-28,o):n>=3?"#ffe1a8":"#e2edf9",s===5&&(t.shadowColor=i?"#daa6ff":n>=3?"#ffe1a8":"#b8d4ef",t.shadowBlur=Math.max(2,3*Math.abs(t.getTransform().a))),t.fill(),t.strokeStyle=i?"#fcf5ff":"#ffffffaa",t.lineWidth=.8):(t.strokeStyle="#abbacd99",t.lineWidth=1.45),t.stroke()}t.restore()}function ox(t,e,n,i){let s=n<2,r=n===4?45:32,o=s?123:r,a=s?666:798,l=s?53:44,c=s?479:je-r*2-180;tl(t,l,900);let f=t.measureText(e).width,u=s&&(f>580||i&&e.includes(`
`))?ex(t,e,c,65,40,850):null,d=u?Math.max(...u.lines.map(p=>t.measureText(p).width)):f;return{x:o,y:a,size:l,width:c,wrapped:u,inkWidth:Math.min(d,c)}}function nd(t,e,n,i,s=ji,r=ox(t,e,n,i)){let{x:o,y:a,size:l,width:c,wrapped:f}=r;return f?tx(t,f,o,613,c,s):Rn(t,e,o,a,l,s,{weight:900,width:c}),r}function p0(t,e,n,i,s){if(n===0||!e.isFoil||s<.96)return;let r=xu(i,os(e.id));if(r<0)return;let o=ed(e).name,a=ox(t,o,n,!0);if(!a.inkWidth)return;let l=a.x+(1.84*r-.42)*a.inkWidth,c=a.inkWidth*.34,f=n<2?641:771.5,h=t.createLinearGradient(l-c,f-c*.24,l+c,f+c*.24);for(let[u,d]of[[0,"#66efff00"],[.22,"#66efff"],[.38,"#fff5c4"],[.52,"#c280ff"],[.76,"#ff87c7"],[1,"#ff87c700"]])h.addColorStop(u,d);nd(t,o,n,!0,h,a)}function a0(t,e,n){return(i,s,r,o,a=1)=>{i.drawImage(t,0,0,je,pt),p0(i,e,n,o,a)}}function l0(t,e,n,i,s=!1,r){rx(t,e??0,r,n,i+2,29,s?d0(t,n-76,i):ji,100,"right")}function XT(t,e,n,i,s,r){let[o,a]=s,l=i>=.48;if(i>=.96&&e.breaks>=5&&td(t,e,n,!0),n<2)Qu(t,"ATK",o,161,853,l,r?.atk),Qu(t,"HP",a,479,853,l,r?.hp);else{let c=je-(n===4?45:32);l0(t,o,c,803,l,r?.atk),l0(t,a,c,840,l,r?.hp)}}function id(t,e,n,i,s){let r=s?.level??e.breaks,o=s?[s.atk,s.hp]:[ko(e,"atk",i),ko(e,"hp",i)],a={...e,breaks:r};XT(t,a,n,e.isFoil?i:0,o,s?.statRoll),e.revealInk&&!(e.isFoil&&i>=.96&&r===5)&&td(t,a,n)}function ax(t,e,n,i,s,r=null,o=0,a=0){if(!(i<=0)){if(t.save(),mi(t,je,pt,i),n===1){r2(t,r,e.artStatus==="pending",o,a,s);let l=t.createLinearGradient(0,0,je,pt*.76);l.addColorStop(0,"#5ef4ff44"),l.addColorStop(.32+.19*Math.sin(s*.63),"#ff78d248"),l.addColorStop(.68,"#ffe77044"),l.addColorStop(1,"#9d74ff38"),t.strokeStyle=l,t.lineWidth=3,t.strokeRect(1.5,1.5,je-3,pt-3)}if(n===2){let l=as(os(e.id)%541+62),c=["#5cf4ff","#ff75cf","#ffe870","#b68aff"];for(let f=0;f<18;f++){let h=je*(.048+.135*l()),u=f%2===0?h:je-h,d=118+580*l(),p=1.6+1.5*l();t.globalAlpha=.34+.42*(.5+.5*Math.sin(f*3.4+s*.95)),is(t,u,d,p,c[f%c.length])}}else if(n===3){let l=as(os(e.id)%541+62),c=["#5ff5ff","#ff73ce","#ffe86e","#b88aff"];for(let f=0;f<22;f++){let h=je*(.04+.92*l()),u=l(),d=1.6+2.6*l(),p=114+(u+s*.016)%1*570;h>182&&h<452&&p<435||(t.globalAlpha=.36+.56*(.5+.5*Math.sin(f*3.4+s)),is(t,h,p,d,c[f%c.length]))}}t.restore(),Ha(t,je,pt,i)}}function lx(t,e,n,i){let s=Math.min(1.6,n/je),{height:r,hudHeight:o,strips:a,nameStrip:l}=Es(e),c=Yn(Math.round(je*s),Math.round(r*s)),f=c.getContext("2d"),h=[0,1],u=Math.round(o*c.height/r);if(t.isFoil){f.save(),f.scale(c.width/je,c.height/r),f.translate(0,-l.offset);let{x:g,inkWidth:v}=nd(f,ed(t).name,e,!0);h=[g,v],f.restore()}let d;function p(g,v){let m=v?[v.atk,v.hp]:[ko(t,"atk",g),ko(t,"hp",g)],M=v?.level??t.breaks,y=v?.statRoll,x=[M,...m,y&&Math.round(y.atk*16),y&&Math.round(y.hp*16),g>=.48,g>=.96].join(":");if(d===x)return!1;d=x,f.resetTransform(),f.clearRect(0,0,c.width,u);for(let{start:E,end:A,offset:b}of a)f.save(),f.setTransform(c.width/je,0,0,c.height/r,0,0),f.beginPath(),f.rect(0,E-b,je,A-E),f.clip(),f.translate(0,-b),id(f,t,e,g,v),f.restore();return!0}return p(i),{canvas:c,paint:p,nameSpan:h}}function qT(t,e,n){n===0&&(t.strokeStyle="#fafafa",t.lineWidth=9,t.strokeRect(4.5,4.5,je-9,pt-9),Jv(t)),e.revealInk||td(t,e,n)}function YT(t,e,n,i,s,r){let o=gn(e),a=os(e.id||e.name),l=NT[o],c=Number(e.seriesId)||1,f=s||e.revealInk,h=!!(n&&!n.transparent);if(Qv(t,e,o,r),n?wc(t,n,o):o===0&&sx(t,172,234,1.1,"#667079"),o===1&&h&&n2(t),e.artStatus==="pending"){t.save(),o===1&&Gr(t),Mn(t,e.previewUrl?"#08323d40":"#071b28bb",0,0,je,608);for(let v=110;v<572;v+=11)Mn(t,"rgba(19,236,246,.15)",0,v,je,1);let p=Math.round(Math.max(0,Math.min(1,Number(e.artProgress)||0))*100),g=442-p*2.8;Mn(t,"#11e8ff65",0,g-10,je,10),Mn(t,"#b5ffff",0,g,je,2),rs(t,30,454,250,59,ai),Lc(t,56,466,96,22,a,s0),Rn(t,p+"%",253,489,27,VT,{mono:!0,align:"right"}),Rn(t,"\u663E\u5F71\u4E2D",59,506,12,ji),t.restore()}o===1?(e2(t),Nm(t,o),Z2(t,e,f,o),t2(t,h)):li(t,[0,0,311,0,286,66,0,66],ji),Lc(t,o===1?25:20,o===1?25:14,75,33,a,ai),Rn(t,"SERIES 0"+c,o===1?111:106,o===1?33:27,13,f0,{mono:!0}),Rn(t,e.number||"\u2014",o===1?110:105,o===1?58:52,24,ai,{mono:!0,width:154}),o===0&&(li(t,[493,0,640,0,640,99,461,99],ai),rs(t,493,11,132,62,"#e7e7e7",17),Rn(t,"N",558,59,46,ai,{align:"center",weight:900}),Nm(t,o),li(t,[0,592,166,592,209,563,537,563,564,539,640,539,640,545,568,545,540,569,212,569,169,598,0,598],l));let{prefix:u,name:d}=ed(e);if(rs(t,24,607,88,65,"#2a303a",11),i?WT(t,i,27,594,82,82):Rn(t,Ji[e.classId]||"\u7279\u6B8A",69,646,25,ji,{align:"center"}),u){tl(t,17,800);let p=Math.min(190,Math.max(69,t.measureText(u).width+22));rs(t,126,587,p,25,l,6),Rn(t,u,137,605,16,ai,{width:p-21})}nd(t,d,o,e.isFoil),Mn(t,"#424a56",31,683,577,2),o===1?li(t,[31,683,75,683,72,687,31,687],l):Mn(t,s0,31,683,43,3),Rn(t,"SKILL",33,716,15,i0,{mono:!0}),Rn(t,e.skillName||"\u2014",106,719,29,ji,{width:489,weight:850}),nx(t,e.skillEffect,32,735,576,55,22,"#e0e5ec"),o===1?Sc(t,r0(t,0,pt,je,-pt)):Z2(t,e,f,o),qT(t,e,o)}function $T(t,e,n){let i=Ho[e-1];GT(t,93+e,i),Mn(t,r0(t,-94,-70,940,990),0,0,je,pt),li(t,[0,47,543,47,380,739,0,837],ai),n?o0(t,n,9,89,622,720,0):sx(t,94,281,1.68,r0(t,0,0,311,182)),li(t,[0,681,179,681,211,652,640,652,640,864,0,864],ai),rs(t,24,687,132,25,i,7),Rn(t,"SERIES 0"+e,39,706,18,ai,{mono:!0}),Rn(t,OT[e-1],26,771,59,ji,{width:529,weight:900}),Rn(t,"01 CARD",33,810,21,i0,{mono:!0}),Lc(t,425,786,179,28,e*79,i0),Mn(t,X2,0,0,je,91),t.strokeStyle="#391498",t.lineWidth=5,t.strokeRect(2.5,2.5,je-5,86),Mn(t,ai,0,86,je,5),HT(t,14,18,83,36,ai,15),Rn(t,"\u6495\u5F00",117,53,30,ai),Rn(t,"TEAR   >>>",602,52,24,ai,{mono:!0,align:"right"});for(let s=0;s<Ic;s++)Mn(t,ai,(s+.5)*je/Ic-4.5,72,9,4);Mn(t,"#acb4bf",0,827,je,69);for(let s=2;s<je;s+=7)Mn(t,s%2?"#7d8794":"#d4dce5",s,832,2,61)}var c0=class{constructor(e){this.images=new Map,this.displayImages=new Map,this.loadImage=e}get(e){if(!e)return Promise.resolve(null);let n=e.endsWith("&display=hd"),i=n?this.displayImages:this.images;if(i.has(e))return i.get(e);let s;if(this.loadImage)s=Promise.resolve().then(()=>this.loadImage(e)).catch(()=>null);else{let r=new Image;r.crossOrigin="anonymous",r.decoding="async",s=new Promise(o=>{let a=()=>{i.get(e)===s&&i.delete(e),o(null)};r.onload=()=>r.decode().then(()=>o(r),a),r.onerror=a}),r.src=e}return i.set(e,s),i.size>(n?8:48)&&i.delete(i.keys().next().value),s}dispose(){this.images.clear(),this.displayImages.clear()}};function KT(t,e){let n=1.2432432432432432;t.save(),t.translate(e-45*n,27),t.scale(n,n),t.transform(1,0,-Math.tan(Math.PI/18),1,0,0);let i=t.createLinearGradient(-3.1,6.6,48.1,30.4);i.addColorStop(0,"#8cf2e7"),i.addColorStop(.5,"#e7b7ff"),i.addColorStop(1,"#f0ff79"),Mn(t,i,0,0,45,37);let s=new Path2D("M11.1 11.5H13.6V21.2Q13.6 24.1 16.1 24.1Q18.6 24.1 18.6 21.2V11.5H21.1V21.4Q21.1 26.7 16.1 26.7Q11.1 26.7 11.1 21.4Z M24.1 11.5H29.5Q34.6 11.5 34.6 16.1Q34.6 19 31.7 20.2L34.8 26.4H32.0L29 20.8H26.6V26.4H24.1Z M26.6 13.8V18.3H29.4Q32 18.3 32 16.1Q32 13.8 29.4 13.8Z");for(let[r,o]of[[-.68,"#397bd2"],[.68,"#c96643"],[0,"#161a1e"]])t.save(),t.translate(r,0),t.fillStyle=o,t.fill(s,"evenodd"),t.restore();t.restore()}var el;function ZT(){if(el)return el;el=Yn(je,Math.ceil(pt*.22));let t=el.getContext("2d"),e=el.height,n=t.createLinearGradient(0,0,0,e);for(let[s,r]of[[0,0],[.32,.48],[.86,.88],[.91,.84],[.99,0]])n.addColorStop(s,`rgba(10,12,15,${r})`);t.fillStyle=n,t.fillRect(0,0,je,e);let i=t.createLinearGradient(0,0,je,0);for(let[s,r]of[[.018,0],[.061,1],[.939,1],[.982,0]])i.addColorStop(s,`rgba(0,0,0,${r})`);return t.globalCompositeOperation="destination-in",t.fillStyle=i,t.fillRect(0,0,je,e),el}function jT(t,e){let n=e-84,i=t.createLinearGradient(n,23,n+69,78);for(let[s,r]of[[0,"#e8f3fa"],[.37,"#a4b9c9"],[.56,"#879bab"],[.81,"#c1d9e6"],[1,"#b1f1ed"]])i.addColorStop(s,r);rs(t,n,27,88,46,i,13),t.strokeStyle="#bdf9f2",t.lineWidth=1.5,t.stroke(),t.save(),t.clip(),t.strokeStyle="#e8f3fa48",t.lineWidth=.8,t.beginPath();for(let s=25;s<75;s+=2.6)t.moveTo(n,s),t.lineTo(n+88,s-3);t.stroke(),Mn(t,zo,n,71,88,1.6),t.restore(),Rn(t,"SR",e-38,61,30,"#edf9ff",{align:"center",weight:900,mono:!0}),Rn(t,"SR",e-38,60,30,"#121b22",{align:"center",weight:900,mono:!0})}function JT(t,e,n){let i=t.createLinearGradient(0,726,0,876);i.addColorStop(0,"#313d4d8a"),i.addColorStop(1,"#171f2bb9"),li(t,[34,726,616,726,616,866,606,876,24,876,24,736],i),t.lineWidth=1,t.strokeStyle="#9fb2c43e",t.stroke(),Mn(t,"#a3b8c7a6",e+4,727,n-e-7,1),Mn(t,zo,e+4,726,50,2);for(let s=n-3;s>n-33;s-=6)Mn(t,"#c0d7e799",s,729,1,4);for(let s of[803,840])rs(t,n-152,s-15,42,20,"#17202ad9",4),t.strokeStyle="#89a1b25e",t.lineWidth=1,t.stroke()}function cx(t,e,n,i){rs(t,i-5,29,154,37,n===2?"#17202ad9":"#0a0c10b8",8),n===2&&(t.lineWidth=1.15,t.strokeStyle="#9fb2c4b8",t.stroke(),t.strokeStyle=zo,t.beginPath(),t.moveTo(i-3,53),t.lineTo(i+3,29),t.lineTo(i+39,29),t.stroke()),Lc(t,i+8,41,36,12,os(e.id||e.name),"#e9edf2"),Rn(t,e.number||"\u2014",i+53,55,17,ji,{mono:!0,width:85})}function QT(t,e){let{x:n,y:i,width:s,height:r}=Go,o=Yn(Math.ceil(e*s/je),Math.ceil(e*r/je)),a=o.getContext("2d");return a.scale(o.width/s,o.height/r),a.translate(-n,-i),cx(a,t,4,45),o}function j2(t,e,n){let i=n===4?45:32,s=je-i,r="#e5ff00";if(n===4)t.drawImage(ZT(),0,pt*.78,je,pt*.22);else{let l=t.createLinearGradient(0,pt*.78,0,pt);l.addColorStop(0,"rgba(10,12,15,0)"),l.addColorStop(.32,n===2?"#151d2852":"rgba(10,12,15,.48)"),l.addColorStop(1,n===2?"#101823bf":"rgba(10,12,15,.88)"),Mn(t,l,0,pt*.78,je,pt*.22),cx(t,e,n,i)}n===4?KT(t,s+4):n===3?Rn(t,"SSR",s-38,60,30,"#23152b",{align:"center",weight:900,mono:!0}):jT(t,s),e.revealInk||td(t,e,n),n===2?JT(t,i,s):n===3&&rs(t,i-11,724,s-i+22,140,"#bcd7d916",12),t.save(),t.shadowColor="#040509",t.shadowBlur=5;let{prefix:o,name:a}=ed(e);Rn(t,[o,Ji[e.classId]].filter(Boolean).join("  /  "),i,751,16,r,{width:295}),nd(t,a,n,e.isFoil),Rn(t,e.skillName||"",i,831,23,ji,{width:s-i-176}),nx(t,e.skillEffect||"",i,843,s-i-174,31,16,"#ebeff4",600);for(let[l,[c,f]]of[["ATK",e.atk],["HP",e.hp]].entries()){let h=803+l*37;Rn(t,c,s-145,h,15,r,{mono:!0}),!e.isFoil&&!e.revealInk&&l0(t,f,s,h)}e.artStatus==="pending"&&Rn(t,"\u663E\u5F71 "+Math.round(100*(e.artProgress||0))+"%",i,93,17,ji,{mono:!0}),t.restore()}function e5(t,e){Mn(t,"#0e141c",0,0,je,pt);let n=t.createRadialGradient(402,302,9,402,302,640);n.addColorStop(0,e+"a3"),n.addColorStop(1,e+"03"),Mn(t,n,0,0,je,pt),t.lineWidth=1,t.strokeStyle="#dff4fc2e",t.beginPath();for(let i=-680;i<=je;i+=49)t.moveTo(i,0),t.lineTo(i+670,pt);for(let i=55;i<pt;i+=55)t.moveTo(0,i),t.lineTo(je,i);t.stroke(),li(t,[0,107,130,0,308,0,0,374],e+"42"),li(t,[0,513,483,0,506,0,0,560],"#caf9fa26"),ix(t,6,248,145,410,"#e5f6ff51",11)}function Ju(t){let e=t.getContext("2d");return e.imageSmoothingQuality="high",e.setTransform(t.width/je,0,0,t.height/pt,0,0),e}function t5(t,e,n,i,s,r){let o=gn(e),a=Math.max(1,Math.min(4,Number(e.seriesId)||1)),l=(te=n)=>Yn(te,Math.ceil(te*pt/je)),c=i==="layers",f=i==="inspect-front",h=i==="flat-reveal-front",u=i==="flat-front"||h,d="./assets/series-"+a+".webp",p=e.artUrl||"",g=!e.artLayout&&(e.artStatus==="ready"||p.includes("/game-media/")),v=e.artLayout==="scene"||g||o===3&&e.previewUrl&&e.artLayout!=="layered",m=o===2||!v,M=p===d?"":p,y=m?e.sceneSubjectUrl||e.cutoutUrl||(!e.artLayout||o===2?M:""):"",x=o===2?"":!e.compactArtwork&&e.previewUrl||(e.artLayout||v?p:d),E=o===2?"#657785":zT[a-1],A=Math.min(n,2048),b=o===4?Math.min(Math.max(2048,n),Math.ceil(A*(1+2*.216)/(1+2*.06))):A,w=r?{...r.images,featureCenter:r.meta.featureCenter}:!u&&(c||f||o>=3)?{hud:l(),subject:y?l(b):Yn(1,1),subjectFoil:o===4?y?l(Math.min(640,A)):Yn(1,1):null,ssrGuide:o===3?S2():null,scene:o>2||f?l(A):null,accentColor:E}:null,_=r||c?w.hud:l(),S=o===4?QT(e,n):null;w&&S&&(w.numberPlate=S),w&&!r&&j2(Ju(w.hud),e,o);let P=!0,F=null,k=null,L=null,B=null,W=null,ee=null,q={x:.5,y:.25},le=os(e.id);function _e(te){o===4&&k&&!k.transparent?o0(te,k.image,0,0,je,pt,.12):o===2?M2(te,je,pt,E,le):F?o0(te,F,0,0,je,pt,.12):e5(te,E),o===3&&k&&!k.transparent&&Dm(te,k,35,30,je-70,pt*1.02)}function Se(te){if(!k||o===3&&!k.transparent)return;if(o===4){if(k.transparent){let Ce=.06,Re=pt*.03;Gv(te,k,-je*Ce,Re,je*(1+2*Ce),pt*(1+Ce)-Re)}return}let ke=k.transparent?0:35;Dm(te,k,ke,30,je-2*ke,pt*1.02,o===2?v2:void 0)}function Ne(te,ke=0,Ce=0,Re=0,V=1,ce){if(o===4){let R=(1-Vo)/(2*yr);ke=Math.max(-R,Math.min(R,ke)),Ce=Math.max(-R,Math.min(R,Ce))}if(te.save(),te.beginPath(),te.rect(0,0,je,pt),te.clip(),w?.scene)if(o===4){let R=1/Vo;te.drawImage(w.scene,je*((1-R)/2-ke*yr*R),pt*((1-R)/2-Ce*yr*R),je*R,pt*R)}else if(o===3&&k?.transparent){let R=Math.min(.04,Math.max(-.04,ke*.04)),$=Math.min(.04,Math.max(-.04,Ce*.04));te.drawImage(w.scene,je*R,pt*$,je,pt)}else{let R=o===2?7:0;te.drawImage(w.scene,-R*(1+ke),-R*(1+Ce),je+2*R,pt+2*R)}else _e(te);if(o===2)Km(te,je,pt,E,le,ke,Ce),e.isFoil&&V>0&&(te.save(),mi(te,je,pt,V),Km(te,je,pt,E,le,ke,Ce,!0),te.restore()),b2(te,je,pt,ke,Ce,Re,e.isFoil,V);else if(o===4){let R=e.isFoil?V:0;u||z2(te,ke,Ce,Re,k?.transparent,w.featureCenter),W2(te,ke,Ce,Re,R>0);let{x:$,y:se,width:re,height:ne}=Go;te.drawImage(S,$,se,re,ne)}else{let R=!!(e.isFoil&&V>0);u||C2(te,Re,ke,Ce,q,R),A2(te,ke,Ce,Re,R)}if(te.save(),o===2&&k?.transparent){let R=te.getTransform().a;te.shadowColor="#080e19a6",te.shadowOffsetX=-(6+5*ke)*R,te.shadowOffsetY=-(4-5*Ce)*R,te.shadowBlur=11*R}k&&(u?Se(te):o===4?(te.translate(je*(Rc*ke-.216),pt*(Rc*Ce-.216)),te.scale(1+2*.216,1+2*.216),te.save(),te.shadowColor="rgba(41,43,66,.24)",te.shadowBlur=w.subject.width*.009,te.shadowOffsetX=(.007-ke*.024)*te.canvas.width,te.shadowOffsetY=(.009-Ce*.024)*te.canvas.height,te.drawImage(w.subject,0,0,je,pt),te.restore(),L&&H2(te,L,ke,Ce,Re,!!(e.isFoil&&V>0))):o===3&&k.transparent?(te.shadowColor="#ddbb7f",te.shadowBlur=2,te.drawImage(w.subject,-je*ke*.02,-pt*Ce*.02,je,pt)):w?te.drawImage(w.subject,0,0,je,pt):Se(te)),te.restore(),o===3&&E2(te,Re,ke),w?te.drawImage(w.hud,0,0,je,pt):j2(te,e,o),!h&&e.isFoil&&ax(te,e,o,V,Re),!h&&(e.isFoil||e.revealInk)&&id(te,e,o,V,ce),p0(te,e,o,Re,V),o===3&&!u&&Rv(te,ke,Ce,Re,e.isFoil?V:0),te.restore()}function We(){if(w){if(w.accentColor=E,w.hasSubject=!!k?.transparent,w.scene&&_e(Ju(w.scene)),k){let te=Ju(w.subject);if(te.clearRect(0,0,je,pt),te.save(),o===4){let ke=1/(1+2*.216);te.scale(ke,ke),te.translate(je*.216,pt*.216)}Se(te),o===4&&k.transparent&&B!==k&&(L=V2(w.subject,w.subjectFoil,!c),w.featureCenter=L.face,B=k),te.restore()}if(o===4&&!w.hasSubject&&(!y||k)&&(k||F)&&W!==(k||F)&&(w.featureCenter=Qm(w.scene),W=k||F),o===3){let te=k||F,ke=k?.transparent?null:F;te&&(te!==W||ke!==ee)&&(q=w2(w.ssrGuide,k?.transparent?w.subject:w.scene,!!k?.transparent),W=te,ee=ke)}}c||Ne(Ju(_))}if(r){if(k=r.meta.hasFigure?{transparent:r.meta.transparent}:null,q=r.meta.faceCenter,w.mask){let te=Yn(w.mask.width,w.mask.height);L={...w,face:w.featureCenter,reflection:te,ctx:te.getContext("2d")}}return{canvas:_,drawPaper:Ne,dispose(){}}}let fe=[];We(),y&&fe.push(Kr(t,e,y).then(async te=>{if(!P)return;let ke=Mc(te,y===e.fallbackPortrait);if(!ke&&o===2&&M&&M!==y&&(ke=Mc(await Kr(t,e,M),M===e.fallbackPortrait)),o>=3&&!ke?.transparent&&e.cutoutUrl&&e.cutoutUrl!==y){let Ce=Mc(await Kr(t,e,e.cutoutUrl),e.cutoutUrl===e.fallbackPortrait);Ce?.transparent&&(ke=Ce)}if(!(!P||!ke))return k=ke,E=(o===2?k.discAccent:k.accent)||E,We(),s(),!!te})),o>2&&fe.push(Kr(t,e,x||d).then(async te=>{let ke=!!te;if(!te&&P&&e.previewUrl&&p&&(te=await Kr(t,e,p)),!te&&P&&x!==d&&(te=await Kr(t,e,d)),!(!P||!te))return F=te,We(),s(),ke}));let ye=h?fx(_,e,o):!u&&(f||o>=3&&!c)?Ne:i==="front"&&e.isFoil?a0(_,e,o):null,De=()=>Promise.all(fe);async function Me(){if(!(await De()).every(Boolean)||!P)return null;if(u||o<3)return{images:{face:_}};let te={scene:w.scene,hud:w.hud};return k&&(te.subject=w.subject),L&&Object.assign(te,{mask:L.mask,silhouette:L.silhouette,starMask:L.starMask}),{images:te,meta:{hasFigure:!!k,transparent:!!k?.transparent,faceCenter:q,featureCenter:w.featureCenter}}}return{canvas:_,layers:w,drawPaper:ye,ready:De,snapshot:Me,dispose(){P=!1}}}function fx(t,e,n){return(i,s,r,o,a=1,l)=>{i.drawImage(t,0,0,je,pt),e.isFoil&&a>0&&a<1&&Ha(i,je,pt,a),id(i,e,n,a,l)}}function hx({loadImage:t}={}){let e=new c0(t),n,i=new Map,s=new Map;return{anisotropy:1,detailWidth:1024,tableWidth:512,backMask(r){return i.has(r)||i.set(r,h2(r)),i.get(r)},sheet(r,o={},a=1024,l=()=>{},c){let f=["front","flat-front","flat-reveal-front","layers","inspect-front","webgl-front"].includes(r),h=Math.max(128,Math.round(a));if(c?.images.face){let Se=c.images.face,Ne=Yn(Se.width,Se.height);return Ne.getContext("2d").drawImage(Se,0,0),{canvas:Ne,drawPaper:a0(Ne,o,gn(o)),dispose(){}}}if(f&&!o.mystery&&gn(o)>=2)return t5(e,o,h,r,l,c);let u=gn(o),d=!!(f&&!o.mystery&&o.isFoil),p=r==="inspect-front",g=r==="flat-reveal-front",v=u===0&&d&&r!=="flat-front"&&!g,m=r==="webgl-front"&&(u===1||v)&&!o.mystery,M=d&&(p||r==="webgl-front"||g);if(f&&(r=o.mystery?"hidden":"front"),r==="back"||r==="hidden"){let Se=r==="hidden"||o.mystery?0:gn(o),Ne=s.get(Se);if(!Ne||Ne.width<h){Ne=Yn(h,Math.ceil(h*pt/je));let We=Ne.getContext("2d",{alpha:!1});We.scale(Ne.width/je,Ne.height/pt),f2(We,Se),s.set(Se,Ne)}return{canvas:Ne,dispose(){}}}let y=Yn(h,Math.ceil(h*pt/je)),x=y.getContext("2d",{alpha:!1});o.compactArtwork==="display"&&(x.imageSmoothingQuality="high");let E=Math.min(h,1024),A=()=>Yn(E,Math.round(E*pt/je)),b=m||v?A():null,w=null,_=null,S=!0,P=null,F=null,k=null,L=Math.max(1,Math.min(4,Number(o.seriesId)||1));function B(Se,Ne,We,fe,ye=0,De=0){if(v&&We>0){let Me=Math.round((ye*.93-De*.46)*640);if(_!==Me){w??=A();let te=w.getContext("2d");te.setTransform(w.width/je,0,0,w.height/pt,0,0),te.clearRect(0,0,je,pt),Iu(te,ye,De),te.globalCompositeOperation="destination-in",te.drawImage(b,0,0,je,pt),te.globalCompositeOperation="source-over",_=Me}Se.save(),mi(Se,je,pt,We),Se.drawImage(w,0,0,je,pt),Se.restore()}d&&ax(Se,o,u,We,Ne,F,ye,De),id(Se,o,u,We,fe)}let W=()=>{S&&(x.setTransform(y.width/je,0,0,y.height/pt,0,0),r==="pack"?$T(x,L,P):(u===0&&(n??=Eu(x)),YT(x,o,F,k,d,n),b&&(v?i2(b,F,o.artStatus==="pending"):Om(b,F,o.artStatus==="pending",p),_=null),d&&!M&&B(x,0,1)))};W();let ee=[];if(r==="pack"||r==="front"){let Se="./assets/series-"+L+".webp",Ne=o.artUrl!==Se?o.artUrl:"",We=r==="pack"?"./assets/street/series-"+L+".png":o.cutoutUrl||Ne,fe=()=>{S&&(W(),l())};ee.push(Kr(e,o,We).then(async ye=>{let De=!We||!!ye,Me=!ye&&S&&r==="front"&&Ne?Ne:We;return Me!==We&&(ye=await Kr(e,o,Me)),S&&ye&&(r==="pack"?P=ye:F=Mc(ye,Me===o.fallbackPortrait),fe()),De})),r==="front"&&Ji[o.classId]&&ee.push(e.get("./assets/street/"+o.classId+".png").then(ye=>(S&&ye&&(k=ye,fe()),!!ye)))}let q=g?fx(y,o,u):p&&(u===1||d||o.revealInk)?(Se,Ne,We,fe,ye=1,De)=>{if(Se.drawImage(y,0,0,je,pt),u===1){b||(b=A(),w=A(),Om(b,F,o.artStatus==="pending",!0));let Me=Math.round(-Ne*474+We*245);Me!==_&&(s2(b,w,Me,!!(F&&!F.transparent)),_=Me),Se.drawImage(w,0,0,je,pt)}(d||o.revealInk)&&B(Se,fe,ye,De,Ne,We),p0(Se,o,u,fe,ye)}:d&&!M?a0(y,o,u):null,le=()=>Promise.all(ee);async function _e(){return(await le()).every(Boolean)&&S?{images:{face:y}}:null}return{canvas:y,spotPlate:m?b:null,drawPaper:q,ready:le,snapshot:_e,dispose(){S=!1,b=w=null}}},dispose(){s.clear(),i.clear(),e.dispose(),n=null}}}var n5=12963029,Bn=(t=0,e=0,n=0)=>new z(t,e,n),Ct=au.clamp,wn=au.lerp,$t=t=>t*t*(3-2*t),vi=Math.PI*2;function ux(t,e,n){let i=new Xi,s=-t/2,r=-e/2;return i.moveTo(s+n,r),i.lineTo(s+t-n,r),i.quadraticCurveTo(s+t,r,s+t,r+n),i.lineTo(s+t,r+e-n),i.quadraticCurveTo(s+t,r+e,s+t-n,r+e),i.lineTo(s+n,r+e),i.quadraticCurveTo(s,r+e,s,r+e-n),i.lineTo(s,r+n),i.quadraticCurveTo(s,r,s+n,r),i}function dx(){let t=Yn(256,256),e=t.getContext("2d"),n=as(1654);e.fillStyle="#929292",e.fillRect(0,0,256,256);for(let s=0;s<256;s++){let r=Math.floor(95+n()*90);e.fillStyle="rgb("+[r,r,r].join(",")+")",e.fillRect(0,s,256,1);for(let o=0;o<4;o++)e.fillStyle="rgba(255,255,255,.13)",e.fillRect(n()*256,s,4+n()*28,1)}let i=new ni(t);return i.wrapS=i.wrapT=Dr,i.repeat.set(2,2),i}function px(t,e){t.traverse(n=>{for(let i of[].concat(n.material||[]))for(let s of[...Object.values(i),...Object.values(i.uniforms||{}).map(r=>r.value)])s?.userData?.sharedCardBack||s?.isTexture&&!s.isRenderTargetTexture&&s.anisotropy!==e&&(s.anisotropy=e,s.needsUpdate=!0)})}function nl(t=n5,e=.28){return new bi({color:t,metalness:.78,roughness:e})}function Kt(t,e,n,i=0,s=0,r=0){let o=new nn(e,n);return o.position.set(i,s,r),t.add(o),o}function m0(t,e,n,i,s,r,o=0,a=0,l=0,c=.025,{curveSegments:f=7,bevelSegments:h=3}={}){let u=new ur(ux(e,n,s),{depth:i,bevelEnabled:c>0,bevelSegments:h,steps:1,bevelSize:c,bevelThickness:c,curveSegments:f});u.translate(0,0,-i*.5);let d=Kt(t,u,r,o,a,l);return d.castShadow=!0,d.receiveShadow=!0,d}function Zr(t,e,n,i=1){let s=[];for(let l of e)for(let c=1;c<l.length;c++)s.push(...l[c-1],...l[c]);let r=new Wt;r.setAttribute("position",new wt(s,3));let o=new ts({color:n,transparent:i<1,opacity:i,depthWrite:!1}),a=new _o(r,o);return t.add(a),a}function g0(t,e,n,i,s=0,r=0){return ux(t,e,n).getPoints(10).map(o=>[o.x+s,o.y+r,i])}function jr(t){let e=new Set,n=new Set,i=new Set;t.traverse(s=>{if(s.geometry&&e.add(s.geometry),s.material)for(let r of[].concat(s.material))n.add(r);s.userData.cancelPrint?.(),s.userData.disposeTarget?.(),s.isInstancedMesh&&s.dispose()});for(let s of n)if(!s.userData.sharedCardBack){for(let r of Object.values(s))r?.isTexture&&i.add(r);for(let r of Object.values(s.uniforms||{}))r?.value?.isTexture&&i.add(r.value);s.dispose()}for(let s of e)s.dispose();for(let s of i)s.userData.sharedCardBack||s.dispose();t.clear()}function mx(t){let e=new vo;e.background=new ct(5923436);let n=[[-5,2,4,5,8,1,16777215,3.8],[4,2,3,1.4,7,1,14086143,3.7],[2,-4,4,7,.7,.7,13953018,1.7],[-2,6,-2,6,2,3,15069183,1.9],[0,0,-5,8,8,1,4607576,.8]];for(let[r,o,a,l,c,f,h,u]of n)Kt(e,new es(l,c,f),new Qt({color:new ct(h).multiplyScalar(u)}),r,o,a);let i=new Na(t),s=i.fromScene(e,.025,.1,35);return i.dispose(),jr(e),s}var Dc=1.55,kc=2.17;function gx(t,e,n,i){let o=i?8:24,a=i?2:8,l=n-.012,c=[[t/2-n,e/2-n],[-t/2+n,e/2-n],[-t/2+n,-e/2+n],[t/2-n,-e/2+n]],f=[];c.forEach(([x,E],A)=>{for(let b=0;b<=o;b++){let w=(A+b/o)*Math.PI/2;f.push([x,E,Math.cos(w),Math.sin(w)])}});let h=[0,0,.02],u=[.5,.5],d=[];for(let[x,[E,A,b,w]]of f.entries()){let _=E+l*b,S=A+l*w;h.push(_,S,.02),u.push(.5+_/(t-2*.012),.5+S/(e-2*.012)),d.push(0,x+1,(x+1)%f.length+1)}let p=new Wt;p.setAttribute("position",new wt(h,3)),p.setAttribute("uv",new wt(u,2)),p.setIndex(d),p.computeVertexNormals();let g=[],v=[],m=[];function M(x,E){let A=E/a*Math.PI/2,b=E===a?0:Math.cos(A),w=Math.sin(A),_=l+.012*b,S=x*(.02-.012*(1-w)),P=g.length/3;for(let[F,[k,L,B,W]]of f.entries()){if(g.push(k+_*B,L+_*W,S),v.push(b*B,b*W,w*x),P===0)continue;let ee=P-f.length+F,q=P-f.length+(F+1)%f.length;m.push(ee,q,ee+f.length,q,q+f.length,ee+f.length)}}for(let x=a;x>=0;x--)M(-1,x);for(let x=0;x<=a;x++)M(1,x);let y=new Wt;return y.setAttribute("position",new wt(g,3)),y.setAttribute("normal",new wt(v,3)),y.setIndex(m),{face:p,rim:y}}var Wo;function v0(t){let e=(t%2.6-.48)/1.02;return e>0&&e<1?Math.floor(e*20)+1:0}function x0(){if(Wo)return Wo;Wo=document.createElement("canvas"),Wo.width=2016,Wo.height=64;let t=Wo.getContext("2d"),e=new Path2D("M0 0h1v5H0zM4 0h1v5H4zM1 1h1v1H1zM2 2h1v1H2zM3 3h1v1H3zM6 0h5v1H7v1h3v1H7v1h4v1H6zM12 0h1v4h1V3h1V2h1v1h1v1h1V0h1v5h-3V4h-1v1h-3zM20 0h1.5v3.25H20zM20 4h1.5v1H20z"),n=new Path2D("M-44 -8 L-37 -9 L-39 -16 L-17 -13 L-12 -17 L14 -13 L34 -16 L32 -11 L44 -12 L40 1 L44 2 L36 12 L14 12 L9 16 L-14 13 L-36 16 L-35 10 L-44 11 L-40 1 Z");for(let i=0;i<21;i++){if(t.save(),t.translate((i+.5)*96,64/2),t.rotate(-17*Math.PI/180),t.translate(1,2),t.fillStyle="#7e50dd",t.fill(n),t.translate(-1,-2),t.fillStyle="#171125",t.fill(n),t.strokeStyle="#fff09a",t.lineWidth=1.4,t.stroke(n),t.translate(-33.325,-8),t.scale(3.1,3.2),t.fillStyle="#fff000",i){let s=-10+i*33/20,r=t.createLinearGradient(s,1,s+8,4);for(let[o,a]of[[0,"#fff000"],[.2,"#ff86e9"],[.38,"#b899ff"],[.52,"#fff"],[.65,"#85f6ff"],[.81,"#a7ff9d"],[1,"#fff000"]])r.addColorStop(o,a);t.fillStyle=r}t.fill(e),t.restore()}return Wo}function y0(t,e,n,i){let s=e*.32,r=n/1.4*.32/_0;t.drawImage(x0(),v0(i)*96,0,96,64,e*(.11-.5)-s/2,n*(-.005-.5)-r/2,s,r)}var _0=96/64;var vx=`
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
vec3 frameFoil(vec2 p, float plateValue) {
  float frameTime=uTime*${Vr};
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
`;var xx=`
${Cv}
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
`;var yx=`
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
  breathTime *= ${Vr};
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
`,b0=`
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
`,_x=`
varying vec2 printUV;
varying vec2 uTilt;
void main() {
  printUV = uv;
  vec3 eye = normalize(-modelViewMatrix[3].xyz);
  uTilt = vec2(dot(eye, normalize(modelViewMatrix[0].xyz)),
              dot(eye, normalize(modelViewMatrix[1].xyz)));
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
}
`,Mx=b0+Do+ym+`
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
`,bx=b0+Do+ym+`
uniform sampler2D face;
uniform sampler2D spotPlate;
#if CARD_RANK == 0
${Pu}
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
`,Sx=b0+Do+yv+`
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
${x2}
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
${xx}
#elif CARD_RANK == 4
${vx}
#endif

#if CARD_RANK == 4
vec2 subjectUV() {
  // Every pass samples the same moving silhouette, including shadow and outer glints.
  vec2 shift=clamp(subjectProjection*${3.6.toFixed(1)}+uTilt*${Rc},-${.216},${.216});
  vec2 portraitPoint=trimUV-vec2(0.,.135*uUrCharge);
  return (portraitPoint+shift+${.216})/(1.+2.*${.216});
}
vec4 urLayer(vec2 p) {
#if UR_LAYER == 0
  // Limit travel, not the sampled UV: an edge-on view never repeats the outer texel row.
  const float crop=${Vo}, bleed=(1.-crop)*.5;
  vec2 travel=clamp((p-trimUV)*crop-uTilt*${yr},-bleed,bleed);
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
`;function S0(t){return"vec3("+t.slice(1).match(/../g).map(n=>{let i=parseInt(n,16)/255;return(i<=.04045?i/12.92:((i+.055)/1.055)**2.4).toFixed(6)}).join(",")+")"}var wx=`
uniform sampler2D machiningMap;
#if BACK_LEVEL == 3
const vec3 champagneValley=${S0(fn.valley)};
const vec3 champagneFace=${S0(fn.face)};
const vec3 champagnePeak=${S0(fn.peak)};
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
  float run=(corner.x+corner.y-${Hr.start.toFixed(1)})/${Hr.span.toFixed(1)};
#if BACK_LEVEL == 2
  float flowPhase=run-uTime*${Hr.silverRate}-quadrant*${Hr.stagger};
#else
  float flowPhase=1.-run-uTime*${Hr.goldRate}-quadrant*${Hr.stagger};
#endif
  float head=studioStrip(flowPhase,.036), tail=studioStrip(flowPhase+.044,.062);
  metal+=rail*(flash*.82*head+face*.28*tail)*(.55+.45*float(BACK_DETAIL));
  return mix(original,metal,tool.a);
}
`;var Tx=`
${Wa}
float perimeterGlint(vec2 centered, float t) {
  float turns = atan(centered.y,centered.x+.000001)/6.2831853;
  return pow(abs(cos(6.2831853*(turns-t*.135))),19.);
}
`,Ax=`
vec3 titaniumFoilHue(float angle) {
  vec3 spectral=.5+.5*cos(6.2831853*(angle+vec3(.0,.33,.67)));
  return mix(vec3(.72,.80,.94),spectral,.68);
}
`,s5=`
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
`,r5=`
uniform sampler2D baseMap, backMaskMap;
uniform float uFoilCue;
#if BACK_DETAIL == 1
varying float vInspectionStrip;
uniform float uInspectionLight;
#endif
uniform float uTime, uRarityLevel;
varying vec2 printUV, uTilt;
${Do}
#if BACK_LEVEL == 1
${Ax}
#endif
#if BACK_LEVEL == 0
${Pu}
#endif
const float TAU = 6.28318530718;
#if BACK_LEVEL == 4
${Tx}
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
${zv}
#endif
#if BACK_LEVEL == 2 || BACK_LEVEL == 3
${wx}
#endif
#if BACK_LEVEL == 4
${Iv}
${Lv}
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
`;function w0(t,e){let n=new wa(t.data,t.width,t.height,Fi);return n.flipY=!0,n.minFilter=ns,n.magFilter=ti,n.generateMipmaps=!0,n.anisotropy=e,n.needsUpdate=!0,n}function Ex(t,e,n,i,s,r){return new Dt({name:"CardBackHoloShader",defines:{BACK_LEVEL:n,BACK_DETAIL:Number(s)},uniforms:{baseMap:t,backMaskMap:{value:e},...r&&{machiningMap:{value:r}},uRarityLevel:{value:n},uTime:i,uIsFoil:{value:0},uFoilSweep:{value:1},uFoilCue:{value:0},uInspectionLight:{value:0}},vertexShader:s5,fragmentShader:r5,toneMapped:!1})}function Cx(t,e,n,i,s){t.onBeforeCompile=r=>{r.uniforms.uBackTime=e.uTime,r.uniforms.uIsFoil=e.uIsFoil,r.uniforms.uFoilSweep=e.uFoilSweep,r.uniforms.uBackSize={value:new Oe(i,s)},r.vertexShader=`varying vec2 vBackCoord; varying vec3 vBackView; uniform vec2 uBackSize;
`+r.vertexShader,r.vertexShader=r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vBackCoord=vec2(-position.x,position.y)/uBackSize;
      vec3 e=normalize(-modelViewMatrix[3].xyz);
      vBackView=vec3(-dot(e,normalize(modelViewMatrix[0].xyz)),dot(e,normalize(modelViewMatrix[1].xyz)),-dot(e,normalize(modelViewMatrix[2].xyz)));`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
      varying vec2 vBackCoord; varying vec3 vBackView; uniform float uBackTime;
      #define KIRA_CLOCK uBackTime
      #define KIRA_UR ${+(n===4)}
      ${Do}
      ${n===1?Ax:""}
      ${n===4?Tx:""}`),r.fragmentShader=r.fragmentShader.replace("#include <metalnessmap_fragment>",`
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
      float edgeTime=uBackTime*mix(${Vr},1.,back);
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
      #include <opaque_fragment>`)},t.customProgramCacheKey=()=>"card-kira-bevel-"+n}function Ks(t,e,n=!1){let i=new ni(t);return i.colorSpace=n?As:Ln,i.premultiplyAlpha=n,i.anisotropy=e.anisotropy||1,i.minFilter=ns,i.magFilter=ti,i}function sd(t,e){let n=t.userData.cancelPrint;t.userData.cancelPrint=()=>{n?.(),e.dispose()}}function a5(t,e,n,i,s=1024){let r,o=e.sheet(n,i,s,()=>{r&&(r.needsUpdate=!0)});return sd(t,o),r=Ks(o.canvas,e),r}function Dx(t,e){let n=new Map,i={value:0};return{time:i,material(s,r,o){let a=s.mystery?0:gn(s),{canvas:l}=t.sheet("back",s,a>=3?r:Math.min(r,2048)),c=n.get(a);if(c?.baseMap.value.image!==l){let u=Ks(l,t);if(a>=3&&(u.anisotropy=e),u.userData.sharedCardBack=!0,c)c.baseMap.value.dispose(),c.baseMap.value=u;else{let d=a===4?d2():a>=2?u2(a):null;c={baseMap:{value:u},mask:w0(t.backMask(a),u.anisotropy),machining:d?w0(d,u.anisotropy):null,materials:[]},a===3&&(c.mask.userData.sharedCardBack=!0,c.machining.userData.sharedCardBack=!0),n.set(a,c)}}let f=Number(o),h=c.materials[f];return h||(h=Ex(c.baseMap,c.mask,a,i,f,c.machining),h.userData.sharedCardBack=!0,c.materials[f]=h),h},dispose(){for(let{baseMap:s,mask:r,machining:o,materials:a}of n.values()){for(let l of a)l?.dispose();s.value.dispose(),r.dispose(),o?.dispose()}n.clear()}}}var T0,A0,Px;function l5(t,e,n,i,s,r,o,a,l){let c={uTime:{value:0},uRarityLevel:{value:i},flash:{value:0},uSkillSweep:{value:0},uSkillWeight:{value:1},seed:{value:os(n.id)%113},uIsFoil:{value:+(!n.mystery&&!!n.isFoil)},uFoilSweep:{value:r},uStatPulse:{value:0},uFusionFlash:{value:0},uAscendProgress:{value:0},uMaxArrival:{value:+!!n.isMaxBreakNow},uRevealInk:{value:+!!n.revealInk},uNameSpan:{value:new Oe(0,1)},uKiraArrival:{value:0},uNewPulse:{value:0},kiraPrint:{value:null}},f=!n.mystery&&(n.revealInk||l==="reveal"&&n.isFoil);if(!a&&c.uIsFoil.value||f){let h=lx(n,i,s,r);c.uNameSpan.value.fromArray(h.nameSpan);let u=Ks(h.canvas,e,!0);c.kiraPrint.value=u,t.userData.paintFoil=(d,p)=>{h.paint(d,p)&&(u.needsUpdate=!0)}}if(a){let h=e.sheet(f?"flat-reveal-front":"flat-front",n,s,()=>{u.needsUpdate=!0});sd(t,h);let u=Ks(h.canvas,e);if(!l){let p=new Qt({map:u,toneMapped:!1});return p.uniforms=c,p}c.face={value:u};let d={CARD_RANK:i};return f&&(d.COMPACT_REVEAL_INK=1),l==="display"&&(d.COMPACT_DISPLAY=1),new Dt({defines:d,uniforms:c,vertexShader:_x,fragmentShader:Mx})}if(i<2)if(n.mystery)c.face=e.cardBacks.material(n,s,!1).uniforms.baseMap;else{let h=o??e.sheet("webgl-front",n,s,()=>{c.face.value.needsUpdate=!0,c.spotPlate&&(c.spotPlate.value.needsUpdate=!0)});sd(t,h),c.face={value:Ks(h.canvas,e)},h.spotPlate&&(c.spotPlate={value:Ks(h.spotPlate,e,!0)})}else{let h=[],u=new ct,d=o??e.sheet("layers",n,s,()=>{for(let g of h)g.needsUpdate=!0;if(u.set(d.layers.accentColor),i===4&&d.layers.featureCenter){let{x:g,y:v,rx:m,ry:M}=d.layers.featureCenter;c.uFeatureCenter.value.set(g,1-v,m,M)}i>=3&&(c.uSeparateSubject.value=Number(d.layers.hasSubject))});sd(t,d);let p=(g,v,m)=>{let M=Ks(v,e,m);h.push(M),c[g]={value:M}};if(u.set(d.layers.accentColor),c.accent={value:u},p("hud",d.layers.hud,!0),p("subject",d.layers.subject,!0),i>=3&&(p("scenePrint",d.layers.scene),c.uSeparateSubject={value:Number(d.layers.hasSubject)}),i===3){p("ssrRegistration",d.layers.ssrGuide,!0);let g=v=>v.map(m=>{let M=Ks(m,e,!0);return M.wrapS=M.wrapT=Dr,M});T0??=g(bm()),A0??=g(Sm()),c.ssrFirstStars={value:T0[0].clone()},c.ssrSecondStars={value:T0[1].clone()},c.ssrGildedFirst={value:A0[0].clone()},c.ssrGildedSecond={value:A0[1].clone()}}if(i===4){c.uUrCharge={value:0};let g=d.layers.featureCenter||{x:.5,y:.3,rx:.082,ry:.057};c.uFeatureCenter={value:new on(g.x,1-g.y,g.rx,g.ry)},p("subjectFoil",d.layers.subjectFoil,!0),c.numberPrint={value:Ks(d.layers.numberPlate,e,!0)},c.uNumberUv={value:new on().fromArray(J2)},Px??=Ks(t0(),e,!0),c.bezelPrint={value:Px.clone()}}}return new Dt({name:["Printed Card","Printed Card","Printed Card","Champagne Violet Relief","Holographic Diffraction Foil"][i],defines:{CARD_RANK:i},uniforms:c,vertexShader:yx,fragmentShader:i<2?bx:Sx})}function Xo(t,e={},{printWidth:n=t.detailWidth,backFacing:i=!1,fullBack:s=!0,sweep:r=1,foilCue:o=!1,frontSheet:a,newBadge:l=e.newBadge,deferFront:c=!1,flatFront:f=!1,compactEffects:h}={}){let u=new Ut,d=Dc,p=kc,g=.065,v=e.mystery?0:gn(e),m=v===0?{color:2434860,metalness:0,roughness:.93}:v===1?{color:7964310,metalness:.76,roughness:.46}:{color:14278375,metalness:.83,roughness:.37},M=new Hs({...m,clearcoat:v===0?0:.33,clearcoatRoughness:.32,iridescence:v===3?.56:0,iridescenceIOR:1.42,iridescenceThicknessRange:[150,465]}),{face:y,rim:x}=gx(d,p,g,t.touchStage.matches);Kt(u,x,M).castShadow=!0;let E;function A(){if(E)return;E=l5(u,t,e,v,n,r,a,f,h);let{uIsFoil:_}=E.uniforms;if(!f&&(v>=2||_.value)&&Cx(M,E.uniforms,v,d,p),!f&&v===4){let S=[-.045,0,.028,.042],P=["Scene","Bezel","Character Glints","Foreground and HUD"];S.forEach((F,k)=>{let L=k===0?E:new Dt({vertexShader:E.vertexShader,fragmentShader:E.fragmentShader,uniforms:E.uniforms,transparent:!0,depthWrite:!1});L.name="UR "+P[k],L.defines={CARD_RANK:4,UR_LAYER:k,UR_DEPTH:F.toFixed(3)},Kt(u,y,L,0,0,F).castShadow=k===1})}else Kt(u,y,E).castShadow=!0;if(l){let S=new ni(x0());S.colorSpace=Ln,S.minFilter=S.magFilter=ti,S.generateMipmaps=!1,S.repeat.x=1/21;let P=d*.32,F=P/_0,k=Kt(u,new Zt(P,F),new Qt({map:S,alphaTest:.5}),d*(.11-.5),p*(.5- -.005),v===4?.065:.023);k.onBeforeRender=()=>{S.offset.x=v0(t.cardBacks.time.value)/21}}u.userData.surface=E.uniforms}c?u.userData.mountFront=A:A();let b=Kt(u,y,M);b.quaternion.set(0,1,0,0),b.castShadow=!0;function w(){b.material=t.cardBacks.material(e,n,s),b.onBeforeRender=()=>{let _=b.material;_.uniforms.uIsFoil.value=E?.uniforms.uIsFoil.value??+(!e.mystery&&!!e.isFoil),_.uniforms.uFoilSweep.value=E?.uniforms.uFoilSweep.value??r,_.uniforms.uFoilCue.value=Number(o),_.uniforms.uInspectionLight.value=u.userData.inspectionLight??0,_.uniformsNeedUpdate=!0}}return!s&&!i&&!e.mystery?u.userData.mountBack=w:w(),u.userData.card=e,u}function I0(t,e){let n=t?.userData.surface.uFoilSweep;!n||n.value===e||(n.value=e,t.userData.paintFoil?.(e))}var Ix=new z,c5=new z;function kx(t,e,n){n.getWorldPosition(Ix),t.traverseVisible(i=>{let s=i.userData;if(s.surface){let r=s.surface,o=r.uRarityLevel.value===0&&r.uIsFoil.value<.5&&r.uFoilSweep.value>=1&&!(r.uKiraArrival.value>0&&r.uKiraArrival.value<1);r.uTime.value=o?0:e}s.mountBack&&i.worldToLocal(c5.copy(Ix)).z<0&&(s.mountBack(),delete s.mountBack)})}function E0(t,e){return 1-Math.abs(t*e%1*2-1)}function Zs(t,e,n){let i=t*2-1,s=e*2-1,r=Math.max(0,1-Math.abs(e-gi)/.014),o=i*(Pi*.5-.021*(1-s*s)-r*.048),a=Math.min(e,1-e),l=e===1?E0(t,43)*.045:e===0?-E0(t,43)*.032:0,c=Math.max(0,1-Math.abs(e-gi)/.012)*(E0(t,28)*.023+Math.sin(t*14)*.01),f=s*Qa*.5+l+c,h=Math.pow(Math.max(0,Math.sin(Math.PI*t)*Math.sin(Math.PI*e)),.57),u=1-Math.min(1,Math.exp(-a*27)),d=Math.exp(-Math.pow((Math.abs(i)-.76-.092*Math.sin(9*e+n))*14,2))*.044,p=Math.exp(-Math.pow((Math.abs(i)-.48-.38*Math.cos(5*e))*19,2))*.028,g=Math.sin(e*58+Math.cos(i*19))*Math.pow(Math.abs(i),2.7)*.018,v=Math.max(0,1-a/.084),m=.008*Math.cos(t*Math.PI*108),M=.025+v*m+(1-v)*(h*.201-(d+p-g)*u);return[o,f,n*Math.max(.012,M)]}var Fx=[Zs(0,gi,1),Zs(1,gi,1),Zs(.5,1,1),Zs(.5,0,1)];function Lx(t,e,n,i){let s=i?68:129,r=Math.max(6,Math.round((e-t)*(i?32:94))),o=[],a=[],l=[];for(let f=0;f<=r;f++)for(let h=0;h<=s;h++){let u=h/s,d=t+(e-t)*f/r;o.push(...Zs(u,d,n)),a.push(n>0?u:1-u,d)}for(let f=0;f<r;f++)for(let h=0;h<s;h++){let u=f*(s+1)+h,d=u+1,p=u+s+1,g=p+1;n>0?l.push(u,d,p,d,g,p):l.push(u,p,d,d,p,g)}let c=new Wt;return c.setAttribute("position",new wt(o,3)),c.setAttribute("uv",new wt(a,2)),c.setIndex(l),c.computeVertexNormals(),c}function f5(t,e){let n=[],i=[],s=[];function r(l){let c=n.length/3;for(let[f,h]of l)n.push(...Zs(f,h,1),...Zs(f,h,-1)),t===gi&&s.push(f,f);for(let f=0;f+1<l.length;f++){let h=c+f*2;i.push(h,h+1,h+2,h+1,h+3,h+2)}}for(let l of[0,1])r(Array.from({length:65},(c,f)=>[l,t+(e-t)*f/64]));for(let l of[t,e])l!==gi&&r(Array.from({length:130},(c,f)=>[f/129,l]));let o=e===gi?-1:1;for(let l of[1,-1]){let c=n.length/3;for(let f=0;f<=129;f++){let[h,u,d]=Zs(f/129,gi,l);if(n.push(h,u,d,h,u+o*.045,d*.83),t===gi&&s.push(f/129,f/129),f<129){let p=c+f*2;i.push(p,p+1,p+2,p+1,p+3,p+2)}}}let a=new Wt;return a.setAttribute("position",new wt(n,3)),a.setIndex(i),a.computeVertexNormals(),s.length&&(a.userData.sealColumns=s),a}function Ux(t){let e=(gi-.5)*Qa,n=new Map,i=t.children.map(({geometry:a})=>{let l=a.getAttribute("position"),c=a.getAttribute("uv"),f=l.array.slice(),h=a.userData.sealColumns??Float32Array.from({length:l.count},(u,d)=>c?l.getZ(d)>0?c.getX(d):1-c.getX(d):l.getX(d)/Pi+.5);for(let u of h)n.set(u,null);return l.setUsage(dr),{geometry:a,position:l,base:f,columns:h}}),s=0,r=0,o=0;return a=>{if(!(a.progress===s&&a.direction===r&&a.strength===o)){s=a.progress,r=a.direction,o=a.strength;for(let l of n.keys())n.set(l,ju(l,a));for(let{geometry:l,position:c,base:f,columns:h}of i){for(let u=0;u<c.count;u++){let{offset:d,rise:p,depth:g,sin:v,cos:m}=n.get(h[u]),M=u*3,y=f[M+1]-e;c.setXYZ(u,f[M]+d*Pi+y*v,e+p*Pi+y*m,f[M+2]+g*Pi)}c.needsUpdate=!0,l.getAttribute("normal")&&l.computeVertexNormals()}}}}var C0=new Map;function rd(t,e,n=!1){let i=new Ut,s=new Ut,r=new Ut;i.add(s,r);let o=a5(i,t,"pack",{seriesId:e},n?512:1024),a=new Hs({map:o,color:16777215,metalness:.47,roughness:.31,clearcoat:.79,clearcoatRoughness:.22,iridescence:.28,iridescenceIOR:1.48,iridescenceThicknessRange:[170,455]}),l=new Hs({map:o,color:16777215,metalness:.27,roughness:.34,clearcoat:.46,emissive:2760192,emissiveIntensity:.42}),c=new Hs({color:12897495,metalness:.89,roughness:.31,clearcoat:.3,side:An}),f=new bi({color:2567217,metalness:.74,roughness:.3});C0.has(n)||C0.set(n,[[0,gi],[gi,1]].map(([h,u])=>({front:Lx(h,u,1,n),back:Lx(h,u,-1,n),edge:f5(h,u)})));for(let[h,[u,d]]of[[s,a],[r,l]].entries()){let{front:p,back:g,edge:v}=C0.get(n)[h],m=Kt(u,p.clone(),d);m.castShadow=!0,Kt(u,g.clone(),c),Kt(u,v.clone(),c)}m0(s,1.93,.026,.16,.011,f,0,1.18,0,.003);for(let h of[.033,.963]){let u=[];for(let p=0;p<54;p++){let g=(p+.5)/54,v=Zs(g,h-.026,1),m=Zs(g,h+.025,1);v[2]+=.002,m[2]+=.002,u.push([v,m])}let d=Zr(h>.5?r:s,u,h>.5?13933312:6910850,.44);h>.5&&(d.geometry.userData.sealColumns=u.flatMap((p,g)=>Array(2).fill((g+.5)/u.length)))}return m0(s,.145,2.55,.018,.015,f,.17,-.09,-.206,.006),{pack:i,lower:s,strip:r}}var _r=1.9,jn=.84,cs=.055,Is=512,ls=3,Bx=[{colors:[[194,208,232]],reach:.06,power:.68,dust:3,rim:"#dee9ff"},{colors:[[89,166,253]],reach:.105,power:.92,dust:8,rim:"#8bc7ff"},{colors:[[156,99,250],[207,145,255]],reach:.16,power:1.13,dust:16,rim:"#bf8aff"},{colors:[[255,168,51],[255,209,103]],reach:.235,power:1.42,dust:28,rim:"#ffba50",burst:{hold:.26,duration:.42,colors:[[255,158,24],[255,221,132],[255,178,44]],angles:[-.22,.03,.24]}},{colors:[[99,221,244],[178,126,254],[251,144,187],[255,194,104]],reach:.3,power:1.65,dust:41,rim:"#ffe1c0",burst:{hold:.62,duration:.8,spread:2.7,colors:[[0,199,255],[255,240,211],[224,21,247]],angles:[-1.27,.02,1.18]}}],Jr=t=>Bx[t]??Bx[0],Nn=t=>Math.min(1,Math.max(0,t)),il=t=>(1-Nn(t/.28))**2;function od(t,e){if(e||t?.rank!==4||!t.burstAge)return null;let n=(t.burstAge-.065)/.53;return n<=0||n>=1?null:{offset:.04+.47*n,drop:.035+.44*n,power:Nn(n*11)*(1-n)*il(t.exit)}}function h5(t,e,n){let i=new Float32Array(e*n);for(let s=0;s<n;s++){let r=jn-(s+.5)/n*(jn+cs);for(let o=0;o<e;o++){let a=((o+.5)/e-.5)*t,l=Math.abs(a),c=Nn((t/2-l)/.22)*Math.exp(-l*1.1),f=r-.051-a*.038,h=Math.exp(-Math.abs(f)/(.009+l*.006)),u=Math.exp(-Math.abs(f)/.046-l*1.4),d=.052+l*(.09+.18*l)+.018*Math.sin(a*8),p=(r-d)/(.015+l*.058),g=Math.exp(-p*p)*(.32+.68*Math.cos(4.2*p+4*a)**4);i[s*e+o]=c*(3.6*h+.48*u+1.8*g)*Nn((r+cs)/.034)}}return i}function Nx(t,e,n,i){let s=t-e*(i?.39:.32)-(i?Math.abs(n-1)*.13:0);return s>0?Nn(s/.085)*Math.exp(-s*(i&&n===1?8:4.8))*Nn((1-t)*8):0}function ad(t,e){let n=!e&&Jr(t.rank).burst;return!n||!t.burstAge||t.burstAge>=n.duration?0:Nx(t.burstAge/n.duration,0,1,t.rank===4)}function u5(t,e,n){let i=t.burst?.spread??_r,s=as(7193),r=Array.from({length:27},()=>({x:s(),radius:.003+s()**2*.051,transmission:.16+s()**2*1.2})),o=new Float32Array(Is);for(let p=0;p<Is;p++){let g=p/(Is-1),v=.09;for(let m of r)v+=m.transmission*Math.exp(-(((g-m.x)/m.radius)**2));o[p]=v}let a=e*n,l=new Uint16Array(a*ls),c=new Float32Array(a*ls),f=t.burst?new Float32Array(a*ls):null,h=new Float32Array(n),u=Float32Array.from({length:Is},(p,g)=>{let v=g/(Is-1);return Nn((v-.016)/.045)*Nn((.48-v)/.18)*(.5+.5*Math.cos(113*v+Math.sin(21*v)))**4});for(let p=0;p<n;p++){let g=jn-(p+.5)/n*(jn+cs);h[p]=Math.exp(-Math.abs(g)/.019);for(let v=0;v<ls;v++){let m=Math.max(0,g),M=1+m*(.58+.42*v),y=m*(v-.85)*.19,x=Math.exp(-m/(t.reach*(.76+v*.2)))*Math.exp(Math.min(0,g)/.009)*Nn((jn-g)/.14);for(let E=0;E<e;E++){let A=((E+.5)/e-.5)*i;if(f){let P=t.burst.angles[v],F=(v-1)*.155,k=.088+m*(v===1?.13:.23),L=(A-F-P*m)/k,B=Math.cos(L*10+v)*.5+.5,W=Nn((i/2-Math.abs(A))/.13);f[(p*e+E)*ls+v]=Math.exp(-L*L-m*2.6)*(.6+B**3)*W*Nn((jn-g)/.16)*Math.exp(Math.min(0,g)/.009)}let b=.5+(A-y)/M;if(b<=0||b>=1)continue;let w=Math.round(b*(Is-1)),_=(p*e+E)*ls+v;l[_]=w;let S=Nn(Math.min(b,1-b)/.018);c[_]=x*S*(.19+o[w]*(.62-v*.12))}}}let d=t.burst?.spread?h5(i,e,n):null;return{origins:l,energy:c,core:h,plumes:f,flare:d,filaments:u}}function d5(){let t=as(1231),e=Float32Array.from({length:256},()=>t()),n=new Float32Array(16384);function i(s,r,o){let a=Math.floor(s),l=Math.floor(r),c=s-a,f=r-l,h=c*c*(3-2*c),u=f*f*(3-2*f),d=(p,g)=>e[(p&o)+(g&15)*16];return(d(a,l)*(1-h)+d(a+1,l)*h)*(1-u)+(d(a,l+1)*(1-h)+d(a+1,l+1)*h)*u}for(let s=0;s<128;s++)for(let r=0;r<128;r++)n[s*128+r]=.45+i(r/16,s/8,7)*.62+i(r/4,s/4,15)*.21;return n}function ld(t=!1){let e=t?176:352,n=Math.round(e*(jn+cs)/_r),i=Yn(e,n),s=i.getContext("2d"),r=s.createImageData(e,n),o=new Float32Array(Is),a=d5(),l=as(923),c=Array.from({length:41},()=>({u:l(),phase:l(),speed:.3+l()*.48,size:.45+l()**2*1.1,drift:(l()-.5)*.12,rise:.12+l()*.88})),f=new Float32Array(ls),h=new Float32Array(ls),u=new Float32Array(e),d,p,g,v,m,M,y,x;function E(A,b,w){let _=Jr(A.rank),{progress:S,direction:P,strength:F,exit:k}=A,L=!w&&_.burst&&A.burstAge>0&&A.burstAge<_.burst.duration?A.burstAge/_.burst.duration:0,B=_.burst?.spread??_r,W=w?-1:Math.floor(b*30);if(_===d&&W===g&&S===v&&k===M&&F===m&&P===y&&L===x)return!1;_!==d&&(p=u5(_,e,n)),d=_,g=W,v=S,M=k,m=F,y=P,x=L;for(let Ce=0;Ce<Is;Ce++){let Re=Ce/(Is-1),V=S-(P>0?Re:1-Re),ce=_.burst&&!w?1+.34*Math.sin(b*5.1-P*Re*16)+.18*Math.sin(b*3.8+Re*31):1;o[Ce]=Nn(V/.045)*F*ce}let{origins:ee,energy:q,core:le,plumes:_e,flare:Se,filaments:Ne}=p,{colors:We}=_,fe=r.data,ye=Math.max(0,W)/30,De=Math.floor(ye*4),Me=Math.floor(ye*12),te=_.power,ke=w?0:1-Nn((A.burstAge??0)/.16);if(Se&&L)for(let Ce=0;Ce<e;Ce++){let Re=Math.abs((Ce+.5)/e-.5)*2,V=L-.09-Re*.34;u[Ce]=V>0?28*Nn(V/.055)*Math.exp(-5.2*V)*Nn((1-L)*7):0}for(let Ce=0,Re=0;Ce<n;Ce++){let V=le[Ce],ce=w?te*V:te,R=(Ce+Me&127)*128,$=Math.max(0,jn-(Ce+.5)/n*(jn+cs)),se=ke*Nn(($-.015)/.09);for(let re=0;re<ls;re++){let ne=.5+.5*Math.cos(ye*4.1-$*12.5+re*.85);h[re]=.58*se*ne*ne}if(L)for(let re=0;re<ls;re++)f[re]=24*Nx(L,$,re,A.rank===4);for(let re=0;re<e;re++,Re++){let ne=Re*ls,Ve=0,ie=0;for(let it=0;it<ls;it++){let Ye=ee[ne+it],Mt=q[ne+it]*o[Ye]*(1+Ne[Ye]*h[it]);Ve+=Mt,ie+=Ye*Mt}let I=Re*4,C=L?f[0]*_e[ne]:0,Z=L?f[1]*_e[ne+1]:0,me=L?f[2]*_e[ne+2]:0,ge=Se&&L?Se[Re]*u[re]:0,oe=C+Z+me+ge;if(Ve+oe<.002||ce<.002){fe[I+3]=0;continue}let Je=ie/Math.max(1e-6,Ve)/(Is-1)*(We.length-1),He=Math.min(We.length-1,Math.floor(Je)),nt=We[He],at=We[Math.min(We.length-1,He+1)],Ee=Je-He,et=a[R+(re+De&127)],ut=Ve*ce*(et+V*.48),mt=ut+oe,rt=Nn((ut*.4+V*.74)*Math.min(1,Ve)+V*oe*.19);for(let it=0;it<3;it++){let Ye=nt[it]+(at[it]-nt[it])*Ee;if(oe){let Mt=_.burst.colors,J=re<e/2?Mt[0]:Mt[2],Qe=Math.min(.95,ge*.022),ve=J[it]+(255-J[it])*Qe;Ye=(Ye*ut+Mt[0][it]*C+Mt[1][it]*Z+Mt[2][it]*me+ve*ge)/mt}fe[I+it]=Ye+(255-Ye)*rt}fe[I+3]=255*(mt/(1+mt))}}if(s.putImageData(r,0,0),!w){s.fillStyle=_.rim,s.shadowColor=_.rim,s.shadowBlur=2;for(let Ce=0;Ce<_.dust;Ce++){let Re=c[Ce],V=(Re.phase+ye*Re.speed)%1,ce=o[Math.round(Re.u*(Is-1))];if(!ce)continue;let R=(.5+(Re.u-.5+Re.drift*V)/B)*e,$=V*Re.rise*_.reach*(1.4+k),se=(jn-$)/(jn+cs)*n;s.globalAlpha=Nn(ce*Math.sin(Math.PI*V)**2*.85),s.beginPath(),s.arc(R,se,Re.size,0,2*Math.PI),s.fill()}if(L){let Ce=A.rank===4,Re=e/B,V=n/(jn+cs);s.lineCap="round";for(let ce=0;ce<_.dust;ce++){let R=c[ce],$=L-.2*R.phase;if($<=0)continue;let se=R.u-.5,re=se*(Ce?3.6:.56)+R.drift,ne=.28+R.rise*(Ce?.86:.72),Ve=e/2+(se*.83+re*$)*Re,ie=(jn-$*ne+.16*$*$)*V;if(s.strokeStyle=Ce?se<0?"#64f6ff":"#ff8eff":"#ffcb63",s.globalAlpha=Nn($*24)*(1-L)*Nn(ie/8)*Nn(Math.min(Ve,e-Ve)/8),s.lineWidth=R.size,s.beginPath(),s.moveTo(Ve-re*Re*.025,ie+ne*V*.025),s.lineTo(Ve,ie),s.stroke(),Ce&&ce%3===0){let I=Math.sin($*16+R.phase*5)**6;s.save(),s.translate(Ve,ie),s.rotate(R.phase*4+$*(5+R.speed*9)),s.fillStyle=I>.5?"#fff6ce":s.strokeStyle,s.shadowColor=s.fillStyle,s.shadowBlur=2+I*4,s.beginPath(),s.ellipse(0,0,1+R.size*1.8,.3+I,0,0,2*Math.PI),s.fill(),s.restore()}}}s.globalAlpha=1,s.shadowBlur=0}return!0}return{canvas:i,paint:E}}var p5={saber:"melee",shielder:"melee",ranger:"ranged",caster:"magic",ex:"phase"};function L0(t){return t.type==="reflect"?"reflect":t.cue?t.cue:["heal","relay","skip"].includes(t.type)?t.type:["burn","mine","poison"].includes(t.type)||t.type==="skill"&&t.text?.includes("\u5EF6\u65F6\u96F7\u5F15\u7206")?"dot":t.type==="overheat"||!(t.damage||t.absorbed||t.type==="dodge")?"status":t.actor===t.target?"dot":t.type==="burst"?"magic":p5[t.actorClass]||"melee"}var zx="#eef4ff",br="#ffb830",js="#4be8c8",Ii="#49d2ff",fs="#ffd24c",si="#fff6d6",Mr="#bcefff",cd="#eaf8ff",Qr=Math.PI*2,En=(t,e,n=1)=>[t*Math.cos(e),t*Math.sin(e)*n],hn=(t,e=32,n=0,i=1)=>Array.from({length:e+1},(s,r)=>En(t,n+r/e*Qr,i)),Ls=(t,e,n=4,i=.31)=>Array.from({length:2*n+1},(s,r)=>En(r%2?t*i:t,e+r*Math.PI/n)),ft=(t,e,n,i,s,r=!1)=>t(e,n,i,s,r,!0),ci="#e62e8a",eo="#150628";function fd(t,e,n,i,s,r=""){let o=i.role==="secondary",a=r==="ex",l=!o&&(n==="SSR"||n==="UR"||n==="burst"),c=a?Et:i.castStyle==="support"?Yt:i.castStyle==="trick"?Hn:s,f=a?ci:Hn,{progress:h,lift:u,weight:d,gesture:p}=e,g=u*d,v=1+(o?.18:.46)*(1-h),m=Math.max(0,(h-.84)/.16)**2;for(let y=0;y<(l||a?2:1);y++){let x=y?-p*.23:l||a?.16*(1-h):0,E=v+.13*y,A=([b,w])=>[b*Math.cos(x)-w*Math.sin(x),b*Math.sin(x)+w*Math.cos(x)];for(let b of[-1,1])for(let w of[-1,1]){let _=b*.83*E,S=w*1.15*E,P=[[_-b*.3,S],[_,S],[_,S-w*.28]].map(A);t(P,y?f:c,.065,g*.46),ft(t,P,a&&y?"#f0c6ff":jt,.018,g*(.48+.39*m))}}let M=.13+.14*(1-h);if(ft(t,[[-M,0],[M,0]],jt,.013,g*(.19+.57*m)),ft(t,[[0,-M],[0,M]],jt,.013,g*(.19+.57*m)),a){let y=.92+.26*(1-h),x=h*1.15,E=hn(y,4,x).map(([A,b])=>[A*.86+b*.14,b*1.12]);t(E,eo,.085,g*.58),ft(t,E,Et,.024,g*(.62+.35*m)),ft(t,hn(y*.84,4,-x*.8).map(([A,b])=>[A*.86-b*.12,b*1.08]),ci,.018,g*(.54+.38*m)),ft(t,hn(.92+.18*(1-h),36,-h*2.4,.92),Et,.016,g*(.42+.45*m));for(let A=0;A<4;A++){let b=A*Qr/4+x*.5,w=y*1.14,_=y*.82;ft(t,[En(w,b),En(_,b)],A%2?ci:"#e3b8ff",.022,g*(.45+.5*m))}}if(l&&!a&&ft(t,hn(.83+.24*(1-h),36,-h*3,.86),c,.018,g*(.27+.5*m)),l||a||i.castStyle==="support"){let y=a?l?12:8:l?10:5;for(let x=0;x<y;x++){let E=(h*(a?2.4:2.1)+x*.38197)%1,A=Math.cos(x*2.4+h)*(.64+E*.38),b=-1.07+E*2.24,w=a?hn(.052+.026*m,4,E*5).map(([_,S])=>[A+_,b+S]):Ls(.043+.032*m,E*7).map(([_,S])=>[A+_,b+S]);ft(t,w,a?x%2?ci:"#d29dff":x%2?Yt:c,.015,g*Math.sin(E*Math.PI))}}}function hd(t,e,n,i){if(e==="magic"){let s=a=>a.map(([l,c])=>[l*.47,c+l*.15]),r=n*.72,o=Math.max(0,1-Math.abs(1-n)*5);t(s(hn(.71,40)),"#10476b",0,i*.26,!0),ft(t,s(hn(.73,40)),Ii,.025,i),ft(t,s(hn(.53,36)),fs,.016,i*.8),ft(t,s(Ls(.5,r,8,.71)),si,.016,i*.82);for(let a=0;a<24;a++){let l=a*Qr/24+r;ft(t,s([En(.62,l),En(a%3?.66:.7,l)]),a%3?Ii:si,.014,i)}ft(t,s(Ls(.24,-r)),si,.018,i,!0),ft(t,s(hn(.78+.07*o,40)),si,.022,i*o)}else if(e==="phase"){let s=(l,c)=>l.map(([f,h])=>[f*c+h*.26,h*.5]),r=Math.min(1,.35+n*.75),o=Math.max(0,1-Math.abs(1-n)*4),a=s(hn(.84*r,4,n*.42),1.24);t(a,eo,0,i*.94,!0),t(s(hn(.94*r,4,n*.42),1.28),"#260a47",.082,i*.65),ft(t,a,Et,.054,i),ft(t,s(hn(.67*r,4,-n*.36),1.08),ci,.034,i),ft(t,s(hn(.44*r,4,n*.65),.92),"#f2d8ff",.018,i*(.75+.25*o)),ft(t,s(Ls(.62*r,n*.9,4,.28),1.15),Et,.022,i*.86),ft(t,[[-.44*r,.14],[-.15,-.07],[.08,.06],[.42*r,-.15]],"#f0b8ff",.022,i*.88);for(let l of[-1,0,1]){let c=l*.26*r;ft(t,[[c,-.12],[c*.55,-.42-.16*o],[0,-.58-.18*o]],l===0?"#ffe0ff":ci,l===0?.024:.016,i*.84)}o>.01&&ft(t,s(hn(.92+.14*o,4,n*.42),1.28),"#ffe6ff",.026,i*o)}else{let s=[[-.52,.6],[.38,.6],[.62,.34],[.49,-.32],[0,-.71],[-.49,-.32],[-.62,.34],[-.52,.6]];t(s,Et,0,i*.26,!0),ft(t,s,br,.042,i*.74),ft(t,s.map(([r,o])=>[r*.88,o*.88]),jt,.022,i),ft(t,[[-.25,0],[0,.23],[.25,0],[0,-.23],[-.25,0]],jt,.023,i)}}function ud(t,e,n,i,s=1.2){if(e==="ranged"){let r=(o,a)=>{let l=c=>c.map(([f,h])=>[f-o,h]);t(l([[-.79,0],[.1,0]]),"#176b62",.074,.72*a),ft(t,l([[-.76,0],[.07,0]]),js,.037,a),ft(t,l([[-.14,0],[-.01,.071],[.135,0],[-.01,-.071]]),si,0,a,!0);for(let c of[-1,1])ft(t,l([[-.82,c*.08],[-.63,c*.064],[-.52,0]]),js,.02,.82*a)};i&&n>.26&&r(.32,.32),r(0,1);return}if(e==="reflect"){for(let r of[0,.23,.46])ft(t,hn(.21,4).map(([o,a])=>[o-r,a*1.47]),br,.04,1-r),ft(t,hn(.16,4).map(([o,a])=>[o-r,a*1.47]),jt,.02,1-r);return}if(e==="phase"){let r=Math.max(.75,n*s);t([[-r,0],[.22,0]],eo,.22,.88),ft(t,[[-r,0],[.26,0]],Et,.105,.86),ft(t,[[-r*.92,0],[.3,0]],"#f6d8ff",.034,.98);let o=[[-.82,.03],[-.38,.22],[-.06,.24],[.36,0],[-.06,-.24],[-.38,-.22],[-.82,.03]];t(o,eo,0,.96,!0),ft(t,o,Et,.046,.95),ft(t,[[-.56,0],[-.2,.11],[.22,0],[-.2,-.11],[-.56,0]],ci,.03,.94);for(let a of[.26,.64]){let l=-r*a;ft(t,hn(.26*(1-a*.3),4,a*2+n*4).map(([c,f])=>[l+c*.35,f*1.45]),a<.5?ci:Et,.026,.84)}for(let a of[-1,1]){let l=Array.from({length:10},(c,f)=>[-f*r/9,a*(.24-f*.014)+.046*Math.sin(f*4.7+n*24)]);ft(t,l,a<0?ci:Et,.028,.86);for(let c=1;c<5;c++){let f=-c*r*.22,h=a*(.26+.06*Math.sin(c*4+n*10));ft(t,[[f,h],[f-.09,h-.04]],"#dcb0ff",.016,1-c*.16)}}return}t([[-.88,0],[-.3,.15],[.16,.095],[.29,0],[.16,-.095],[-.3,-.15]],"#176e9d",0,.78,!0),ft(t,[[-.76,0],[-.28,.081],[.24,0],[-.28,-.081]],Ii,0,.82,!0),ft(t,[[-.5,0],[.015,.043],[.28,0],[.015,-.043]],si,0,.99,!0),ft(t,Ls(.19,n*5),fs,.018,.86);for(let r of[-1,1]){ft(t,[[-.24,r*.14],[-.7,r*.14],[-.94,r*.23]],Ii,.018,.77),ft(t,[[-.36,r*.21],[-.59,r*.21]],fs,.013,.63);for(let o=0;o<3;o++){let a=-.43-o*.25,l=r*(.19+o*.045);ft(t,Ls(.043-o*.007,0).map(([c,f])=>[a+c,l+f]),si,.011,.79-o*.17)}}}var m5=Array.from({length:11},(t,e)=>{let n=(e+.19*Math.sin(e*712))*Qr/11,[i,s]=En(1,n),r=.96/Math.max(Math.abs(i)/.775,Math.abs(s)/1.085),o=En(r,n),a=En(r*.43,n+Math.sin(e*9)*.25),l=En(r*.71,n-.09);return[[[0,0],a,l,o],[a,En(r*.72,n+.23),En(r*.89,n+.31)],[l,En(r*.88,n-.25)]]}).flat(),Fc=[[[-.91,-.43],[1,-.27],[-.27,.84]],[[-.85,-.58],[.53,-.43],[.91,.69],[-.49,.36]],[[-.73,-.35],[.89,-.76],[.26,.88]]],Ox=["#ffffff","#e4f6ff","#b8e8ff"];function dd(t,e){if(t.isFoil||t.rarity==="SSR"||t.rarity==="UR"){if(e%13===0)return"#fff1cc";if(e%11===0)return"#b8eff8"}return Ox[e%Ox.length]}var Uc=t=>Math.abs(Math.cos(t))**6;function Bc(t,e,n){let i=Math.max(0,1-n/.31),s=Math.min(1,.43+e*15);for(let r of m5){let o=r.map(([a,l])=>[a*s,l*s]);t(o,"#28344a",.024,i*.58),ft(t,o,Mr,.02,i*.67),ft(t,o,"#ffffff",.011,i*.89)}for(let r=0;r<5;r++){let o=r*2.4;ft(t,[En(.028,o),En(.16*s,o+.12),En(.09*s,o+.52)],r%2?Mr:"#ffffff",0,i*.63,!0)}}var sl=[[-.6,1.09],[.6,1.09],[.79,.89],[.79,-.89],[.6,-1.09],[-.6,-1.09],[-.79,-.89],[-.79,.89],[-.6,1.09]],Nc=[-1,1].flatMap(t=>[-1,1].map(e=>[[.4*t,1.04*e],[.58*t,1.04*e],[.74*t,.87*e],[.74*t,.72*e]])),Oc=(t,e)=>e?.78:.78+.1*Math.sin(t*1.9);function pd(t,e){let n=Math.min(1,e*3.8),i=(1-n)**2;ft(t,sl.map(([s,r])=>[s*(1+n*.43),r*(1+n*.3)]),Mr,.026,i*.78);for(let s of Nc)ft(t,s,"#ffffff",.027,i)}function md(t,e,n){for(let s=0;s<3;s++){let r=(s-1)*.22,o=e*1.45+s*2.1,a=Array.from({length:9},(l,c)=>{let f=c/8;return[(f-.5)*1.62,-.92+.14*Math.sin(f*5+o)+r*.32]});t(a,eo,.135,n*.64),ft(t,a,s===1?ci:"#9e62ff",.022,n*.68)}let i=e*.85;ft(t,hn(.74,24,i,.26).map(([s,r])=>[s,r-.88]),Et,.018,n*.74),ft(t,hn(.54,4,-i*1.2,.3).map(([s,r])=>[s,r-.88]),ci,.016,n*.68);for(let s=0;s<6;s++){let r=s%2?-1:1,o=(e*.48+s*.167)%1,a=Math.sin(o*Math.PI)*n,l=Array.from({length:9},(h,u)=>{let d=u/8;return[r*(.68+.11*Math.sin(d*4.5+o*4.2+s)+.05*d),-.96+o*1.65+(d-.4)*.54]});t(l,eo,.084,a*.72),ft(t,l,s%3===0?ci:"#a66bff",.019,a*.84);let[c,f]=l[6];ft(t,hn(.055,4,o*4+s).map(([h,u])=>[c+h,f+u]),s%2?"#e9b8ff":ci,.016,a*.88)}}function gd(t,e,n,i,s,r){let o=[Ii,fs,Et][r%3],a=i*(r%2?-1.4:1.4),l=.52+.13*i;ft(t,hn(l,24,a,.79),o,.021,s),ft(t,Ls(l*.86,a,6,.72),si,.014,.74*s);let c=Math.hypot(e,n)||1,f=(r-1)*.22;ft(t,[[0,0],[e*.62-n/c*f,n*.62+e/c*f],[e,n]],o,.032,.92*s),ft(t,[[e*.65,n*.65],[e,n]],si,.013,.82*s)}function vd(t,e,n,i){let{cue:s,dotType:r,tint:o}=e,a=(1-n)**1.5;if((e.critical||e.advantage>1)&&ft(t,Ls(.38+n*.54,i,6,.47),e.edgeTint,.021,a**2),e.type==="burst"){let l=.71+n*2.18;for(let[c,f]of[fs,Ii,Et].entries()){let h=l*(1-c*.15);ft(t,Ls(h,n*(c%2?-4:4)+c*.16,8,.74),f,.035,a)}for(let c=0;c<12;c++){let f=c*Qr/12+n*.84;ft(t,[En(l*.66,f),En(l*(1.12+c%3*.14),f+.12)],c%3?Ii:si,.022,a)}return}if(e.shieldBroken){t(hn(.6+n*2.18,6,n*3),jt,.034,a);for(let l=0;l<9;l++){let c=l*Qr/9,[f,h]=En(.52+n*(1.7+l%4*.3),c);t(hn(.15,6,c+n*7).map(([u,d])=>[f+u,h+d]),l%3?jt:Et,.023,a)}}if(s==="dot"&&r==="burn")for(let l=0;l<13;l++){let c=(n*2.2+l*.38197)%1,f=.7*Math.sin(l*11+c*4),h=-.9+c*1.95;t([[f-.04,h-.09],[f,h],[f+.027,h+.11]],l%3?o:"#ffb749",.031,a*Math.sin(c*Math.PI))}else if(s==="dot"&&r==="mine"){let l=.38+n*1.77;t(hn(l,24,0,.74),Yt,.075,a);for(let c of[0,Math.PI/2])t([En(-.57,c),En(.57,c)],"#fff6cd",.044,Math.max(0,1-n*10))}else if(s==="phase"){if(n<.24){let c=1-n/.24;t(hn(.62+n*2.1,4,n*3).map(([f,h])=>[f*1.05,h*1.25]),eo,0,c*.78,!0)}ft(t,hn(.52+n*1.92,4,n*5.2),Et,.048,a),ft(t,hn(.38+n*1.54,4,-n*3.8),ci,.032,a);let l=1.05-Math.min(.22,n*.8);for(let c of[-1,1])for(let f of[-1,1]){let h=c*.58*l,u=f*.78*l;ft(t,[[h-c*.26,u],[h,u],[h,u-f*.26]],c===f?Et:ci,.028,a*.9)}if(n<.58){let c=(1-n/.58)**.75;ft(t,hn(.42,4,.18).map(([f,h])=>[f*.9+h*.16,h*1.15]),"#f0c8ff",.022,c*.85),ft(t,[[-.32,-.38],[.32,.38]],ci,.02,c*.82),ft(t,[[-.32,.38],[.32,-.38]],Et,.02,c*.82)}for(let c=0;c<8;c++){let f=c*Qr/8+.2,h=.44+n*1.75,u=[En(h,f),En(h+.18,f+.13),En(h+.22,f-.07),En(h+.38,f+.03)];t(u,eo,.052,a*.65),ft(t,u,c%2?ci:Et,.022,a)}}else if(s==="magic"&&e.type!=="burst"){ft(t,Ls(.71+n*1.35,n*1.3,8,.8),Ii,.028,a),ft(t,hn(.43+n*1.2,32),si,.023,a);for(let l=0;l<8;l++){let[c,f]=En(.53+n*(1.25+l%2*.27),l*Qr/8);ft(t,Ls(.095,l+n*4,8,.4).map(([h,u])=>[c+h,f+u]),l%2?si:fs,.014,a)}}else if(s==="melee"&&e.actorClass==="shielder")for(let l of[.42,.64])ft(t,hn(l+n*1.63,18,0,.33).map(([c,f])=>[c,f-.58]),l<.5?jt:br,.035,a);else s==="ranged"&&ft(t,hn(.26+n*.76,20,i,.85),js,.025,a)}var vn=.36,fi=.17,$n=t=>Math.max(0,Math.min(1,t)),qo=t=>{let e=$n(t);return e*e*(3-2*e)},g5=new Set(["status","heal","relay","skip"]),v5=new Set(["defend","struck","low","lethal"]),Vx=/防反|反击|反震|装死|锁血|掀桌|猜拳|硬币|赌命|不死|绝境|返照|互换|契约|轮盘|左轮|传花|换血|盲盒/,x5={saber:zx,shielder:jt,ranger:js,caster:Ii,ex:Et},Hx={saber:Yt,shielder:br,ranger:si,caster:fs,ex:Hn},y5={saber:"#ff724c",caster:Ii,shielder:br,ranger:js,ex:"#dc62ff"};function Gx(t,e){return e?{duration:900/t,launchTime:0,leapTime:0,contactTime:470/t,entrance:1,release:800/t,exit:90/t,prelude:0}:{duration:2200/t,launchTime:250/t,leapTime:1e3/t,contactTime:1720/t,entrance:190/t,release:1310/t,exit:280/t,prelude:-250/t}}function D0(t){return(t.casts||[]).map(e=>{let n=e.gambleWon!==void 0||t.gambleWon!==void 0&&e.actor===t.actor,i=n||v5.has(e.timing)||t.type==="reflect"||e.actor!==t.actor||Vx.test(e.title||"")||!e.timing&&Vx.test(t.text||""),s=!t.damage&&(e.timing==="opening"||t.ward||t.cue==="heal"||t.cue==="status"&&!t.statusEffects?.some(o=>o.kind==="debuff")),r=t.type==="burst"?"offensive":i?"trick":s?"support":"offensive";return{...e,castStyle:r,gamble:n,role:e.actor===t.actor?"primary":"secondary"}})}function Wx(t,e=1){let n=t.casts||[];if(t.compactPresentation&&t.type!=="burst"&&(n.length||t.type==="assist")){let o=1/(1+Math.max(0,e-1)*.6);return{entrance:100*o,release:620*o,exit:120*o}}if(t.type==="assist"&&!n.length)return{entrance:300/e,release:500/e,exit:300/e};let i=1/(1+Math.max(0,e-1)*.72),s=n.some(o=>o.castStyle!=="support"),r=t.type==="burst"?1500:s?1400:790;return{entrance:140*i,release:n.length?r*i:0,exit:175*i}}function zc(t,e,n){let i=e.x-t.x,s=e.y-t.y,r=Math.hypot(i,s)||1,o=n.type==="dodge"&&/马枪炮/.test(n.text||"");return{x:e.x+(i*.32+s*.48)/r,y:e.y+(s*.32-i*.48)/r-(o?.38:0),z:e.z}}function xd(t,e,n,i,s,r){if(i==="phase"){let f=Math.max(0,r-s.y),h=Math.min(1.36*s.scale,Math.max(.72*s.scale,f-.46*s.scale));return{x:s.x,y:s.y+h,z:s.z}}let o=e.x-t.x,a=e.y-t.y,l=Math.hypot(o,a)||1,c=n*(i==="magic"?.56:.42);return{x:t.x+o/l*c,y:t.y+a/l*c,z:t.z}}function Xx(t){let e=new Map(t.map(({key:s})=>[s,{from:s,to:s}])),n=new Set,i=new Set;return{progress:1,coversHealth:s=>i.has(s),retire(s){if(n.has(s))return!1;n.add(s);let r=t.find(f=>f.key===s).side,o=t.filter(f=>f.side===r),a=o.filter(f=>!n.has(f.key)),l=new Set;for(let f of e.values())f.from=f.to;let c=!1;for(let[f,h]of a.entries()){let u=e.get(h.key);u.to=o[f].key,l.add(u.to),c||=u.from!==u.to}for(let f of o)n.has(f.key)&&l.has(e.get(f.key).to)&&i.add(f.key);return this.progress=c?0:1,c},seats(s){let r=new Map(s.map(l=>[l.f.key,l])),o=this.progress*this.progress*(3-2*this.progress),a=(l,c)=>l+(c-l)*o;return s.map(({f:l})=>{let c=e.get(l.key),f=r.get(c.to);if(o===1||c.from===c.to)return{...f,f:l};let h=r.get(c.from);return{...f,f:l,x:a(h.x,f.x),y:a(h.y,f.y),z:a(h.z,f.z),roll:a(h.roll,f.roll),yaw:a(h.yaw,f.yaw),scale:a(h.scale,f.scale)}})}}}function qx(t,e,n,i,s,r=0){let o={...t,actorClass:t.actorClass??e.classId,targetClass:t.targetClass??n.classId};o.absorbed===void 0&&!o.cue&&["hit","critical","combo","skill","assist","burst","reflect"].includes(o.type)&&(o.absorbed=Math.max(0,r-(o.shield??r)),o.blocked=!o.damage&&o.absorbed>0,o.shieldBroken=o.absorbed>0&&!o.shield),o.cue=L0(o),o.ward??=o.cue==="status"&&(o.type==="assist"||o.actor===o.target&&o.actorShield>0),o.quiet=g5.has(o.cue)||o.type==="skip";let a=o.cue==="status"&&o.actor===o.target&&o.damage>0;o.ko=!!o.dead&&o.type!=="dodge"&&(!o.quiet||a),o.critical=!!o.critical||o.type==="critical",o.heavy=o.critical||o.advantage>1||o.shieldBroken||!o.quiet&&o.type==="skill";let l=o.ko||o.type==="burst";return o.duration=o.ko?2450:l?1200:o.quiet?400:o.heavy?850:620,o.statusEffects?.length&&(o.duration=Math.max(850,o.duration)),o.readTime=l?2100:o.heavy?1650:o.quiet?1400:1250,o.stop=o.quiet||o.type==="dodge"?0:o.ko?480:o.type==="burst"?110:o.cue==="melee"&&o.actorClass==="shielder"?o.heavy?85:56:o.cue==="melee"&&o.actorClass==="saber"?o.heavy?72:26:o.heavy?55:30,o.followIn=o.cue==="ranged"&&o.type==="combo"&&i?.actor===o.actor&&i?.target===o.target&&L0({...i,actorClass:o.actorClass})==="ranged"&&!i.dead,o.followOut=o.cue==="ranged"&&s?.type==="combo"&&s.actor===o.actor&&s.target===o.target,o.dotType??=o.cue==="dot"?/延时雷/.test(o.text||"")?"mine":o.type:void 0,o.tint=o.cue==="dot"?{burn:"#ff543e",mine:"#ffab33"}[o.dotType]||Hn:o.type==="overheat"?"#ef684a":o.cue==="heal"||o.type==="burst"?fs:o.ward||o.cue==="reflect"?jt:x5[o.actorClass]||jt,o.edgeTint=o.type==="burst"?si:o.cue==="reflect"?br:o.critical?"#ffffff":o.advantage>1?fs:Hx[o.actorClass]||si,o.casts=t.casts===void 0?void 0:D0(o),o.awakening&&(o.quiet=!(o.damage||o.shieldBroken),o.heavy=!0,o.duration=2200,o.readTime=350,o.stop=105,o.tint=y5[o.actorClass],o.edgeTint=Hx[o.actorClass],o.casts=[{actor:o.actor,castStyle:"offensive",role:"primary",awakening:!0}]),o}function k0(t,e,n,i,s=e*vn){let r=$n((t-s)/(e-s)),o=t<s?vn*$n(t/s):vn+(1-vn)*r,a=$n((t-s-n)/(e-s-n)),l=$n(o/.24),c=$n((o-.24)/(vn-.24)),f=o<vn?c**4:(1-a)**3,h=t-s,u=Math.min(n,110),d=h>0&&h<u?Math.sin(h*.25)*.009*(1-h/u):0,p=o<vn?o:vn+a*(1-vn),g=i.release?i.prelude+t:0,v=i.release?$n(g/i.entrance):0,m=i.release?$n((g-i.entrance)/(i.release-i.entrance)):0,M=i.release?$n((g-i.release)/i.exit):1,y=i.release?$n(g/i.release):0,x=i.leapTime===void 0?0:$n((t-i.leapTime)/Math.max(1,s-i.leapTime));return{t:o,recovery:a,motionTime:p,tremor:d,castExit:M,castEnter:v,castDrift:m,castProgress:y,awakeningMotion:x,flight:$n((o-fi)/(vn-fi)),drive:f,brace:(1-(1-l)**2)*(1-c),after:r,recoil:o<vn?0:Math.exp(-7*a)*Math.cos(8*a)*(1-a)}}function Yo(t,e){let n=e.role==="secondary",i=n?.18:0,s=$n((t.castProgress-i)/(1-i)),r=e.awakening?1.4*Math.sin(Math.PI*t.awakeningMotion):qo(s/.3)*(1-qo(t.castExit)),o=qo((s-.3)/.7),a=qo(s/.32)*(1-qo((s-.56)/.38));return{progress:s,lift:r,gesture:o,portraitLift:a,weight:n?.62:1,sweep:t.castExit<1?.82*s+.18*t.castExit:0}}function yd(t,e,n,i,s){let r=n.t<vn?Math.sin(Math.PI*$n(n.t/vn))*.88:0,o=t.classId==="ex"&&(i?Math.min(1,Math.max(i.lift*i.weight,r)):e.cue==="phase"?r:0),l=s&&(e.cue==="phase"&&e.type!=="dodge"&&e.target===t.key||e.statusEffects?.some(c=>c.kind==="debuff"&&c.target===t.key))?Math.min(1,.8+n.after*5)*(1-n.after)**1.05:0;return Math.max(o,l)}function Yx(t){let e=$n(t/.25),n=Math.min(1,e/.12)*(1-e)**2;return{opacity:n,width:1.6+2.8*(1-(1-e)**3),kickX:.13*Math.sin(e*16)*n,kickY:.085*Math.sin(e*23+.6)*n}}function _d(t,e,n,i){let s=(i?.left||0)+t/2;return{left:-s/n,right:((i?.width??t)-s)/n,top:((i?.top||0)+e/2)/n}}var Md={y:-1.06,pitch:.2,widthScale:.86},F0={y:-.7,pitch:.7,widthScale:.4};function Vc(t,e){return t.y+.145/Math.cos(t.pitch)-e*Math.tan(t.pitch)}function bd(t,e,n,i){return Vc(t,e)+i*(1.085*Math.abs(Math.cos(n))+.775*Math.abs(Math.sin(n)))+.06}function Sd(t,e,n,i,s,r,o,a=i.casts?.find(l=>l.actor===t.f.key)){let{drive:l,brace:c,recovery:f,recoil:h,t:u}=s,d=t.x,p=t.y,g=t.z,v=t.roll,m=t.scale,M=1,y=0,x=0,A=i.type==="dodge"&&t.f.key===i.actor?zc(e,n,i):n,b=A.x-e.x,w=A.y-e.y,_=Math.hypot(b,w)||1,S=b/_,P=w/_,F=r?.12:1,k=!r&&a&&Yo(s,a);if(k&&k.lift>0){let{lift:L,gesture:B,weight:W}=k,ee=a.castStyle==="support",q=a.castStyle==="trick",le=L*W,_e=(Math.sign(S)||(t.f.side==="player"?1:-1))*(a.role==="secondary"?-1:1);if(p+=L*(a.role==="secondary"?.5:1)*(ee?.34:q?.26:.29),g+=.2*le,m*=1+.05*le,ee)v-=t.roll*le,y+=_e*.19*Math.sin(Math.PI*B)*le;else if(q)a.gamble?y+=_e*Math.PI*2*B:(d-=_e*.16*B*le,y-=_e*.21*B*le);else{let Se=.105*Math.sin(Math.PI*B)-.14*qo((B-.46)/.54);x+=Se*le,g+=.08*qo((B-.48)/.52)*le}}if(t.f.key===i.actor){let L=0,B=0,W=0,ee=0;switch(i.cue){case"melee":{let q=i.actorClass==="shielder",le=i.ko?.74*Math.abs(S)+1*Math.abs(P):.47,_e=q?.26:.22,Se=$n((u-_e)/(vn-_e)),Ne=(1-(1-$n(u/_e))**2)*(1-Se),We=u<vn?q?Se**2.65:Se**1.8:(1-f)**(q?2:4);L=Math.max(.15,_-(e.scale+n.scale)*le)*We-Ne*(q?.055:.19),B=q?0:We*(.19+.15*Math.sin(Math.PI*We/2)),ee=q?0:.18*Ne-.37*We,y-=q?0:.26*We*F,x-=F*(q?.19:.07)*We,p-=q?.16*Ne*F:-.22*We*F,W=We*(q?.1:.31),m*=1+F*(q?.16*Ne+.1*We:.04*(We+Ne));break}case"ranged":{let q=Math.sin(Math.PI*$n(u/fi)),le=$n((s.motionTime-fi)/.28),_e=Math.sin(Math.PI*Math.min(1,le*3))*(1-le);L=-.11*_e,ee=(S||1)*(.13*q-.075*_e+(i.followIn||i.followOut?.045*Math.sin(Math.PI*u):0)),m*=1-.035*q*F;break}case"magic":W=.31*(c+l),p+=F*.24*(c+l),x+=F*(.12*c-.09*l),ee=.06*c-.035*l;break;case"phase":W=.26*(c+l),p+=F*.19*(c+l),M-=F*.12*c,x-=F*.055*l;break;case"reflect":W=.13*(c+l),x-=F*.14*l,m*=1+.07*F*(c+l);break;case"status":case"relay":case"heal":case"skip":W=.12*(c+l),p+=F*W;break}d+=F*(S*L-P*B),p+=F*(P*L+S*B),g+=F*W,v+=F*(ee+(i.cue==="phase"?0:s.tremor))}if(t.f.key===i.target&&!i.quiet)if(i.type==="dodge"){let L=$n((u-.15)/(vn-.15)),B=u<vn?L*L*(3-2*L):(1-f)**2;d-=P*B*.56*F,p+=S*B*.56*F,v+=B*.26*F}else{let L=(i.ko?.22:i.cue==="melee"&&i.actorClass==="shielder"?.29:i.heavy?.22:.12)*(i.ko&&!r&&u>=vn?1:h);if(d+=S*L*F,p+=P*L*F,v+=F*(s.tremor+(S||1)*h*.11),i.ko&&f>0){let B=Math.sign(n.x)||Math.sign(b)||(n.f.side==="player"?-1:1),W=r?f>=.25?Math.PI:0:Math.PI*f/.46;if(y+=B*W,!r){x=-Math.PI*f*(3.6-.7*f);let ee=1.65*m,q=Math.min(W,Math.PI);d+=((B<0?o.left:o.right)+B*ee-d)*f,p+=(o.top+ee-p)*f,g+=m*.5*Math.sin(q),v-=B*.22*f}}}return t.grounded&&(p=Math.max(p,bd(t.grounded,g,v,m))),{x:d,y:p,z:g,roll:v,scale:m,width:M,yaw:y,pitch:x}}var Hc=new z;function hs(t,e,n,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Hc.copy(e),Hc[i]=0,Hc.normalize();let c=.5*o/(o+a),f=1-Hc.angleTo(t)/l;return Math.sign(Hc[n])===1?f*c:a/(o+a)+c+c*(1-f)}var wd=class extends es{constructor(e=1,n=1,i=1,s=2,r=.1){if(s=s*2+1,r=Math.min(e/2,n/2,i/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new z,l=new z,c=new z(e,n,i).divideScalar(2).subScalar(r),f=this.attributes.position.array,h=this.attributes.normal.array,u=this.attributes.uv.array,d=f.length/6,p=new z,g=.5/s;for(let v=0,m=0;v<f.length;v+=3,m+=2)switch(a.fromArray(f,v),l.copy(a),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),f[v+0]=c.x*Math.sign(a.x)+l.x*r,f[v+1]=c.y*Math.sign(a.y)+l.y*r,f[v+2]=c.z*Math.sign(a.z)+l.z*r,h[v+0]=l.x,h[v+1]=l.y,h[v+2]=l.z,Math.floor(v/d)){case 0:p.set(1,0,0),u[m+0]=hs(p,l,"z","y",r,i),u[m+1]=1-hs(p,l,"y","z",r,n);break;case 1:p.set(-1,0,0),u[m+0]=1-hs(p,l,"z","y",r,i),u[m+1]=1-hs(p,l,"y","z",r,n);break;case 2:p.set(0,1,0),u[m+0]=1-hs(p,l,"x","z",r,e),u[m+1]=hs(p,l,"z","x",r,i);break;case 3:p.set(0,-1,0),u[m+0]=1-hs(p,l,"x","z",r,e),u[m+1]=1-hs(p,l,"z","x",r,i);break;case 4:p.set(0,0,1),u[m+0]=1-hs(p,l,"x","y",r,e),u[m+1]=1-hs(p,l,"y","x",r,n);break;case 5:p.set(0,0,-1),u[m+0]=hs(p,l,"x","y",r,e),u[m+1]=1-hs(p,l,"y","x",r,n);break}}};var $o=78,Td=.225,U0=(t,e)=>[[e,18+e],[18+e,e],[t-e,e],[t-e,$o-20-e],[t-20-e,$o-e],[e,$o-e]],B0=(t,e,n,i)=>[[t+4,e],[t+n,e],[t+n-4,e+i],[t,e+i]];function Ad(t,e){let n=new Map;if(!e)return n;for(let i of["player","enemy"]){let f=function(h,u,d,p){c.push({points:h,color:u,top:d,depth:p})},s=t.find(h=>h.f.side===i);if(!s)continue;let{f:r}=s,o=i==="player";if(o?!Number.isInteger(r.stamina)||!(r.maxStamina>0):!r.mystery)continue;let a=o?438:385,l=o?r.stamina<=1?Yt:jt:"#af96ff",c=[];if(f(U0(a,0),"#9e9caf",0,13),f(U0(a,3),"#393547",2,2),f(U0(a,7),Vn,4,2),f([[11,24],[25,10],[83,10],[63,67],[11,67]],o?l:Et,7,3),o){f([[44,17],[60,17],[48,34],[61,34],[33,60],[40,42],[28,42]],Vn,9,2);let h=127/r.maxStamina;for(let u=0;u<r.maxStamina;u++)f(B0(91+u*h,52,h-3,9),u<r.stamina?l:"#554d61",6,2);r.stamina<=1&&f(B0(a-100,17,84,44),l,6,2)}else f([[22,31],[47,37],[66,25],[56,44],[41,53],[33,42]],Ki,9,2),f(B0(90,59,a-123,3),Et,6,2);n.set(r.key,{w:a,layers:c,card:r,player:o,scale:s.scale*.0036})}return n}function $x(t,{player:e,card:n,w:i}){t.textBaseline="middle",t.textAlign="left",t.fillStyle=Ki;let s='"Microsoft YaHei",Arial,sans-serif';e?(t.font="800 31px "+s,t.fillText("\u7CBE\u529B",91,32),t.font="900 50px Consolas,monospace",t.textAlign="center",t.fillText(n.stamina+"/"+n.maxStamina,n.stamina<=1?265:315,40),n.stamina<=1&&(t.fillStyle=Vn,t.font="900 27px "+s,t.fillText(n.stamina===0?"\u8FC7\u70ED":"\u5FAE\u70ED",i-58,40))):(t.font="italic 900 34px Arial,sans-serif",t.fillText("CHALLENGER",92,37))}function Kx(t){let e=new Ut,n=new bi({color:"#585467",metalness:.55,roughness:.42});for(let{points:a,color:l,top:c,depth:f}of t.layers){let h=new Xi(a.map(([g,v])=>new Oe(g-t.w/2,$o/2-v))),u=new ur(h,{depth:f,bevelEnabled:!1}),d=new Qt({color:l,toneMapped:!1}),p=new nn(u,[d,n]);p.position.z=c-f,e.add(p)}let i=document.createElement("canvas");i.width=t.w*2,i.height=$o*2;let s=i.getContext("2d");s.scale(2,2),$x(s,t);let r=new ni(i);r.colorSpace=Ln;let o=new nn(new Zt(t.w,$o),new Qt({map:r,transparent:!0,depthWrite:!1,toneMapped:!1}));return o.position.z=9.5,e.add(o),e.scale.setScalar(t.scale),e.rotation.x=-.095,e}function Zx(t,e,n,i,s){t.save(),t.translate(n,i),t.scale(s*e.scale,s*e.scale),t.translate(-e.w/2,-$o/2);function r(o,a,l){t.fillStyle=a,t.beginPath(),o.forEach(([c,f],h)=>{h===0?t.moveTo(c,f+l):t.lineTo(c,f+l)}),t.closePath(),t.fill()}for(let{points:o,color:a,depth:l,top:c}of e.layers)r(o,"#393545",(l-c)*.48),r(o,a,-c*.48);t.translate(0,-3),$x(t,e),t.restore()}var _5='Consolas,"Courier New",monospace',qc='"Arial Black","Microsoft YaHei",Arial,sans-serif',sn={x:-.08,y:.5,z:-.12,pitch:-.2,yaw:.54,roll:.25,scale:1.4,widthScale:1.14},Ds=new z(0,0,1).applyEuler(new Gi(sn.pitch,sn.yaw,sn.roll)),Ko={width:6.4,y:-2.16},Wc=1.16,rl={yaw:-.31,z:.86},M5=[{x:-4.83,y:-.55,z:-2.22,roll:.2,yaw:.17,scale:.95},{x:-3.15,y:-.01,z:-1.78,roll:.19,yaw:.18,scale:1.03},{mounted:!0,x:sn.x-.07,y:sn.y+.07,z:1,roll:sn.roll,yaw:sn.yaw+rl.yaw,scale:sn.scale*Wc},{x:3.02,y:.89,z:-1.68,roll:.28,yaw:.16,scale:1.06},{x:4.7,y:.91,z:-2.18,roll:.26,yaw:.14,scale:.94}];function Zo(t,e){return M5[2+t-Math.floor(e/2)]}function Yc(t){return{width:t>=4?12.2:t>=2?8.9:7.4,height:6.38}}var N0=.7;function Rd(t,e=!1){return e&&t===3?{width:3.5,height:3.45}:{width:t===1?1.98:t===2?3.48:4.28,height:2.52}}function $c(t,e={}){let n=t.filter(c=>c.side==="player"),i=t.filter(c=>c.side!=="player"),s=!!(e.preview||!i.length),r=[...t],o=(c,f)=>({id:"sealed-"+c+f,key:"sealed-"+c+f,side:c,mystery:!0,name:c==="player"?"\u5F85\u7F16\u961F":"\u6311\u6218\u8005",seriesId:1,rarity:"N",artIndex:0});if(s&&(n.length||r.push(o("player",0)),!i.length&&!e.homePreview)){let c=e.mode==="royale"?4:lo(e.mode)?3:1;for(let f=0;f<c;f++)r.push(o("enemy",f))}if(e.homePreview)return r.map((c,f)=>{let h=r.length!==3||f===0,u=r.length===2?f*2-1:h?0:f===1?-1:1;return e.portraitPreview&&r.length===3?{f:c,x:u*.93,y:h?-.46:.53,z:h?.38:-.16,scale:h?1.08:.91,roll:u*-.045,yaw:u*-.1}:{f:c,x:u*(h?.86:1.36),y:h?.03:.14,z:h?.38:-.16,scale:r.length===2?.96:h?1.04:.86,roll:u*-.045,yaw:u*-.1}});let a=r.filter(c=>c.side==="player"),l=r.filter(c=>c.side!=="player");return r.map((c,f)=>{let h=c.side==="player"?-1:1,u=h<0?a:l,d=u.indexOf(c);if(e.mode==="royale"&&r.length===5){let p=h<0?0:[-2,-1,1,2][d],g=Math.abs(p),v=1.12-g*.99,m=1.03-g*.05,M=-p*.034;return{f:c,x:p*1.51,y:bd(Md,v,M,m),z:v,scale:m,roll:M,yaw:-p*.105,grounded:Md}}if(!s&&r.length>6){let p=f<4,g=f%4;return{f:c,x:(g-1.5)*1.91*(p?1:-1),y:(p?-.2:1.6)+Math.sin(Math.PI*g/3)*(p?-.06:.06),z:.3,scale:.69,roll:(g-1.5)*(p?.034:-.034),yaw:.025*(g-1.5)}}return u.length===1||d===0?{f:c,x:h*(u.length===1?2.05:1.83),y:!s&&u.length>1?.44:.14,z:.53,scale:u.length===1?1.4:1.2,roll:h*.055,yaw:-h*.19}:{f:c,x:h*(d===1?3.03:3.58),y:s?d===1?.54:-.64:d===1?1.64:.02,z:-.54-d*.13,scale:s?.83:.69,roll:h*(d===1?.09:.16),yaw:-h*.29}})}function Ed(t,e,n){return .32+(n?0:.04*Math.sin(t*1.55+e*2.3))}function Pd(t,e){return lo(e)?["player","enemy"].map(n=>t.find(i=>i.side===n)).filter(Boolean):t}function Id(t,e,n=!1){return n&&t===5?e?{width:3.65,height:4.75}:{width:9.3,height:4.05}:n&&t>2?e?{width:3.62,height:6.08}:{width:4.85,height:3.25}:e?{width:t>2?3:1.84,height:n?5.7:4.67}:{width:t>2?4.6:3.46,height:2.43}}function ol(t,e,n,i,s,r){let o=Math.sin(e),a=n*(1.085*Math.cos(e)+.775*Math.abs(o));return{x:s/2+i*(t.x+n*1.085*o),y:r/2+i*(a-t.y)}}var Ld=[[-1,-1],[1,-1],[1,1],[-1,1]];function Dd(t,e){let n=t.map(([s])=>s),i=t.map(([,s])=>s);return{corners:t,depth:e,left:Math.min(...n),right:Math.max(...n),top:Math.min(...i),bottom:Math.max(...i)}}function kd(t,e,n,i=!1){let s=t.filter(({f:a})=>e.includes(a.key)).sort((a,l)=>a.x-l.x||a.y-l.y),r=i&&t.length===6,o=0;return t.map(a=>{let l=s.indexOf(a);if(a.grounded){if(!n)return a;let h=l>=0,u=h?(l-.5)*1.62:(o++-1)*1.08,d=h?1.28:-1.3,p=h?.88:.61,g=-u*.025;return{...a,x:u,z:d,scale:p,roll:g,yaw:-u*.06,grounded:F0,y:bd(F0,d,g,p)}}if(l>=0){let h=l===0?-1:1;return{...a,x:h*(n?.095:.84),y:n?-h*(i?1.46:1.135)+(i&&h<0?.1:0):0,z:.17,scale:1,yaw:-h*.05,roll:h*.026}}if(r){let h=a.f.side==="player"?1:-1,u=Math.abs(a.x)<3.3?-1:1;return n?{...a,x:u*1.23,y:h*1.46+.27+(h>0?.1:0),z:-.22,scale:.72,yaw:-u*.07,roll:u*.025}:{...a,x:-h*1.78,y:-u*.59,z:-.22-u*.04,scale:.58,yaw:h*.1,roll:-h*.038}}let c=o%2===0?-1:1,f=Math.floor(o++/2);return{...a,x:c*(n?1.16:1.96),y:(1-f)*(n?.93:.77),z:-.22,scale:n?.35:.3,yaw:0,roll:0}})}function al(t,e,n=!1){let i=t?.f,s=e?.f;if(!i?.classId||!s?.classId||i.mystery||s.mystery)return{top:"VS",bottom:"\u5BF9\u624B\u5F85\u63ED\u6653",active:!1};let r=n?i.side==="enemy":t.x>e.x||t.x===e.x&&t.y>e.y,o=Ji[i.classId],a=Ji[s.classId],l=ug(i.classId,s.classId),c=l+(l>1&&i.advantageBonus||0);return{top:r?a+(n?" \u2191 ":" \u2190 ")+o:o+(n?" \u2193 ":" \u2192 ")+a,bottom:(c>1?"\u514B\u5236  \xD7":"\u4F24\u5BB3  \xD7")+c.toFixed(2),active:c>1}}function Jx(t){let e=new ni(t);return e.colorSpace=Ln,e}function us(t,e,n,i,s,r,o,a,l){let c=Kt(t,new wd(e,n,i,2,s),r,o,a,l);return c.castShadow=!0,c.receiveShadow=!0,c}function Kc(t,e,n){let i=Yn(t,e),s=i.getContext("2d");return n(s,t,e),Jx(i)}function b5(t,e,n,i,s,r,o,a=!1){let l=Kc(512,112,(c,f,h)=>{c.fillStyle=a?Yt:Ki,c.beginPath(),c.moveTo(17,0),c.lineTo(f,0),c.lineTo(f-18,h),c.lineTo(0,h),c.fill(),c.fillStyle=Vn,c.font="900 54px "+qc,c.textBaseline="middle",c.fillText(o,26,h*.5,f-52)});return Kt(t,new Zt(s,r),new Qt({map:l,transparent:!0,depthWrite:!1,toneMapped:!1}),e,n,i)}function Xc(t){return new Qt({color:t,toneMapped:!1})}function Qx(t,e,n,i,s){t.strokeStyle=s,t.lineWidth=Math.max(2,i*.16),t.beginPath(),t.arc(e,n,i,0,Math.PI*2),t.moveTo(e-i,n),t.lineTo(e+i,n),t.moveTo(e,n-i),t.lineTo(e,n+i),t.stroke()}function Cd(t,e,n,i,s){let r=Kc(128,128,a=>{let l=a.createRadialGradient(64,64,4,64,64,62);l.addColorStop(0,"rgba(0,0,0,.9)"),l.addColorStop(.59,"rgba(0,0,0,.60)"),l.addColorStop(1,"rgba(0,0,0,0)"),a.fillStyle=l,a.fillRect(0,0,128,128)}),o=Kt(t,new Zt(i,s),new Qt({map:r,transparent:!0,depthWrite:!1}),e,-1.73+n*.11,n);return o.rotation.x=-Math.PI/2+.06,o.renderOrder=1,o}function Gc(t,e,n,i,s,r,o,a,l){let c=new Xi;[[-e/2+s,-n/2],[e/2-s,-n/2],[e/2,-n/2+s],[e/2,n/2-s],[e/2-s,n/2],[-e/2+s,n/2],[-e/2,n/2-s],[-e/2,-n/2+s]].forEach(([d,p],g)=>g?c.lineTo(d,p):c.moveTo(d,p)),c.closePath();let h=new ur(c,{depth:i,bevelEnabled:!0,bevelThickness:.018,bevelSize:.018,bevelSegments:2});h.translate(0,0,-i/2);let u=Kt(t,h,r,o,a,l);return u.castShadow=u.receiveShadow=!0,u}function O0(t,e,n,i=2.3,s=nl($s,.58)){let r=new Ut;r.position.y=n,r.rotation.set(.2,-.12,0),t.add(r);let o=new bi({color:Vn,roughness:.66,metalness:.34});return us(r,e,.22,i,.055,o,0,-.18,0),us(r,e*.9,.22,i*.88,.038,s,0,.035,-.04),r}function S5(){return Kc(512,768,(t,e,n)=>{t.fillStyle=Vn,t.fillRect(0,0,e,n),t.strokeStyle="#3a2e58",t.lineWidth=5;for(let i=-3;i<11;i++)t.beginPath(),t.moveTo(i*69,0),t.lineTo(i*69-215,n),t.stroke();t.save(),t.translate(83,570),t.rotate(-Math.PI/2),t.fillStyle=Ki,t.font="italic 900 74px "+qc,t.fillText("PRISM",0,0),t.fillStyle=jt,t.font="700 20px "+_5,t.fillText("COLLECTOR   /   ARCHIVE",3,35),t.restore(),Qx(t,56,693,16,Yt),t.lineWidth=3,t.strokeStyle=jt,t.beginPath(),t.moveTo(87,693),t.lineTo(174,693),t.stroke()})}function w5(t){let e=new Ut;e.position.set(sn.x,sn.y,sn.z),e.rotation.set(sn.pitch,sn.yaw,sn.roll),e.scale.setScalar(sn.scale),e.scale.x*=sn.widthScale,t.add(e);let n=dx(),i=nl(8293015,.39);i.bumpMap=n,i.bumpScale=.018;let s=nl(11451332,.24),r=nl($s,.44),o=new bi({color:Vn,roughness:.71,metalness:.22}),a=[Xc(Yt),Xc(Et)];Gc(e,1.93,2.65,.69,.2,r,0,0,0);for(let f of[-1,1]){Gc(e,1.99,2.72,.14,.21,i,0,0,f*.36);for(let h=0;h<6;h++)us(e,.025,.068,.45,.01,o,f*.976,-.78+h*.23,0)}Gc(e,1.67,2.4,.065,.15,s,0,0,.435),Gc(e,1.59,2.32,.07,.13,o,0,0,.48),Kt(e,new Zt(1.26,2.02),new Qt({map:S5(),toneMapped:!1}),0,0,.541);for(let f of[-1,1]){for(let h=0;h<5;h++){let u=us(e,.16,.024,.014,.004,r,f*.84,f*(.42+h*.082),.446);u.rotation.z=-.52}us(e,.04,.58,.13,.009,i,f*1.004,.53,-.12)}Gc(e,2.02,.4,.81,.13,i,0,1.12,0),us(e,1.81,.038,.05,.01,r,0,.88,.53);for(let f of[-1,1])us(e,.038,.09,.84,.012,o,f*.994,.89,0),us(e,.045,.2,.58,.016,r,f*1.005,-.72,0);let l=new hr(.072,.072,.022,16),c=new hr(.031,.031,.013,6);for(let f of[-1,1])for(let h of[-1,1])Kt(e,l,r,f*.853,h*1.166,.445).rotation.x=Math.PI/2,Kt(e,c,o,f*.853,h*1.166,.462).rotation.x=Math.PI/2;for(let f=0;f<3;f++)us(e,.086,.23,.022,.008,a[f%2],.28+f*.146,-.9,.555).rotation.z=-.45;return e}function Zc(t,e){return{x:(t-1.5)*2.04,y:(t-1.5)*.21,z:t===e?.42:-.16}}function ey(t,e,n){let i=new ct(Ki),s=e.map((a,l)=>{let c=Zc(l,-1),f=new ct(Ho[a.id-1]||Yt),h=nl($s,.58);h.emissive.copy(f);let u=O0(t,2.11,c.y-1.5,1.65,h);u.position.x=c.x,u.rotation.y=-.18;let d=new Qt({color:Ki,toneMapped:!1}),p=new Zt(1.14,.203);Kt(u,p,d,0,-.16,.84);let g=Kc(360,64,m=>{Qx(m,34,32,13,Vn),m.fillStyle=Vn,m.font="900 37px "+qc,m.fillText("0"+a.id+"  /  "+a.price,68,46,262)});Kt(u,p,new Qt({map:g,transparent:!0,depthWrite:!1,toneMapped:!1}),0,-.16,.844);let v=+(a.id===n);return d.color.lerpColors(i,f,v),h.emissiveIntensity=.12*v,{id:a.id,accent:f,stock:d,top:h,amount:v,previous:v}}),r=.24,o=r;return{select(a){if(a!==n){n=a,o=0;for(let l of s)l.previous=l.amount}},update(a,l){if(o===r)return;o=l?r:Math.min(r,o+a);let c=$t(o/r);for(let f of s)f.amount=wn(f.previous,+(f.id===n),c),f.stock.color.lerpColors(i,f.accent,f.amount),f.top.emissiveIntensity=.12*f.amount}}}function T5(t){let e=O0(t,9.8,-1.72,4.4);e.scale.x=.86;let n=[[[-4.36,.16,1.62],[-3.84,.16,1.91],[3.83,.16,1.91],[4.36,.16,1.62]]];Zr(e,n,Et).material.toneMapped=!1,us(e,7.7,.036,.018,.005,Xc(jt),0,-.075,2.205);for(let i=0;i<5;i++){let s=us(e,.13,.063,.02,.005,Xc(Yt),-.48+.23*i,-.17,2.21);s.rotation.z=-.26}for(let i of[-1,1])us(e,1.18,.036,.025,.006,Xc(i<0?Et:Yt),i*3.04,-.14,2.21);return e}function A5(t){let e=Kc(144,184,i=>{i.shadowColor="rgba(42,54,76,0.46)",i.shadowBlur=9,i.fillStyle="rgba(47,59,76,0.23)",i.fillRect(18,19,108,146)}),n=Kt(t,new Zt(2.07,2.71),new Qt({map:e,transparent:!0,depthWrite:!1}),.034,-.05,-.11);return n.raycast=()=>{},n}function jx(t,e,n,i,s,r=[]){return i.map((o,a)=>{let l=Zo(a,i.length),c=(s-l.z)/s,f={...l,x:l.x*c,y:l.y*c,scale:l.scale*c},h=r[a]??Xo(n,o,{printWidth:n.tableWidth,fullBack:!1});return h.userData.card=o,h.userData.index=a,h.userData.slot=f,h.userData.focus=0,l.mounted?(f.scale=Wc,h.scale.set(Wc/sn.widthScale,Wc,Wc),h.position.set(0,0,rl.z),h.rotation.set(0,rl.yaw,0),e.add(h),h):(h.rotation.set(-.026,f.yaw,f.roll),h.scale.setScalar(f.scale),h.position.set(f.x,f.y,f.z),r[a]||A5(h),t.add(h),h)})}function ty(t,e,n){let i=new Ut,s=Cd(i,0,0,6.7,2.2);s.position.set(.08,Ko.y-.31,-.3),s.rotation.x=-1.12,s.material.opacity=.4;let r=O0(i,Ko.width,Ko.y);r.rotation.y=.12;let o=Cd(r,sn.x,.01,3.65,1.5);o.position.y=.152;let a=b5(r,-1.44,-.15,1.16,1.14,.15,"PRISM  /  05");a.rotation.x=-.04;let l=w5(i),c=new Ut;return i.add(c),{root:i,cassette:l,base:r,cards:jx(c,l,t,e,n),refill(f,h=[]){let u=new Ut;c.add(u);let d=h.map((p,g)=>{let v=this.cards[p];return v&&v.userData.slot.mounted===Zo(g,f.length).mounted?v:null});for(let p of this.cards)d.includes(p)||u.attach(p);return this.cards=jx(c,l,t,f,n,d),u}}}function E5(){let t=Yn(650,350),e=t.getContext("2d"),n=Jx(t),i="";function s(r,o){let a=al(r,o),l=a.top+a.bottom;l!==i&&(i=l,e.clearRect(0,0,650,350),e.textAlign="center",e.fillStyle=Vn,e.beginPath(),e.moveTo(66,39),e.lineTo(641,39),e.lineTo(583,254),e.lineTo(8,254),e.fill(),e.strokeStyle=Et,e.lineWidth=5,e.stroke(),e.fillStyle=a.active?Yt:Ki,e.font="italic 900 "+(a.top==="VS"?177:95)+"px "+qc,e.fillText(a.top,326,216,560),e.fillStyle=a.active?Yt:jt,e.fillRect(80,255,485,65),e.fillStyle=Vn,e.font="900 40px "+qc,e.fillText(a.bottom,325,303,460),n.needsUpdate=!0)}return{map:n,update:s}}function ny(t,e,n={}){let i=new Ut,s=new Ut;i.add(s);let r=$c(e,n),o=new Map,a=n.mode==="royale"&&r.length===5,l=!n.compact&&!n.homePreview||a?T5(i):null;a&&(l.position.y=Md.y);let c=Ad(r,n.preview&&!n.homePreview),f=n.compact||n.homePreview?null:E5();if(f){let g=Kt(i,new Zt(1.67,.94),new Qt({map:f.map,transparent:!0,depthWrite:!1,toneMapped:!1}),0,.15,.14);a?(g.position.set(0,1.83,0),g.scale.setScalar(.8)):r.length>6&&(g.scale.setScalar(.67),g.position.set(0,N0,.12))}let h=r.length>2||n.compact||n.homePreview?t.tableWidth:Math.min(1536,t.detailWidth);for(let[g,v]of r.entries()){let{f:m,x:M,y,z:x,roll:E,scale:A,yaw:b}=v,w=Xo(t,m,{printWidth:h,backFacing:!!m.mystery,fullBack:!1,flatFront:m.compactArtwork,compactEffects:m.compactArtwork?n.preview?"display":"battle":void 0});s.add(w),w.position.set(M,y,x),w.rotation.set(-.018,b+(m.mystery?Math.PI:0),E),w.scale.setScalar(A),w.userData.index=m.mystery?-1:g;let _=null;if((n.preview||a)&&l&&!n.compact){let L=l.worldToLocal(new z(M,l.position.y,x));_=Cd(l,L.x,L.z,2.4*A,1.05*A),_.rotation.x=-Math.PI/2,_.position.y=.15,_.material.opacity=.29,w.traverse(B=>{B.castShadow=!1})}else l&&!n.compact&&(_=Cd(s,M,x,2.1*A,1.16*A));let S=Zr(w,[[[.7,.92,.068],[.51,.71,.068],[.53,.55,.068],[.32,.36,.068],[.38,.12,.068],[.15,-.02,.068]],[[.53,.55,.068],[.3,.61,.068],[.18,.53,.068]],[[-.68,-.41,.068],[-.46,-.26,.068],[-.49,-.13,.068],[-.31,-.01,.068]]],16742523,.4),P=Zr(w,[sl,...Nc].map(L=>L.map(([B,W])=>[B,W,.1])),jt,.78);P.visible=!1,S.visible=!1;let F=null,k=1.085*A+Td;c.has(m.key)&&(F=Kx(c.get(m.key)),s.add(F),F.position.set(M,y+Ed(0,g,!0)-k,x+.16)),o.set(m.key,{card:w,slot:v,shadow:_,cracks:S,ward:P,yaw:b,tag:F,tagOffset:k,home:w.position.clone(),scale:A,angle:E,hp:m.hp||1,totalHp:m.hp||1})}let u=r.find(g=>g.f.side==="player"),d=r.find(g=>g.f.side==="enemy");f?.update(u,d);function p(g,v){for(let[m,M]of r.entries()){let{card:y,tag:x,tagOffset:E}=o.get(M.f.key);y.position.y=M.y+(n.homePreview?0:Ed(g,m,v)),x&&(x.position.y=y.position.y-E)}}return{root:i,board:s,floor:l,entries:o,slots:r,matchup:f?.update,floatPreview:n.preview?p:null}}function iy(t){let e=as(3549),n=184,i=[],s=new Float32Array(n),r=new Float32Array(n),o=new Float32Array(n*3),a=new Float32Array(n*3),l=new Float32Array(n),c=new Float32Array(n),f=new Wt;for(let[V,ce,R]of[["position",o,3],["color",a,3],["scale",l,1],["shape",c,1]])f.setAttribute(V,new ei(ce,R).setUsage(dr));for(let V=0;V<n;V++)o[V*3+2]=-50,i[V]=Bn();let h=new Dt({vertexShader:["attribute vec3 color; attribute float scale, shape; varying vec3 vColor; varying float vShape;","uniform float px;void main(){vColor=color;vShape=shape;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=max(.01,scale*px);}"].join(`
`),fragmentShader:["varying vec3 vColor;varying float vShape;void main(){vec2 p=abs(gl_PointCoord-.5)*2.;","vec2 q=gl_PointCoord-.5;float angle=vShape*3.14-.65;vec2 u=mat2(cos(angle),-sin(angle),sin(angle),cos(angle))*q;","float blade=1.-smoothstep(.045,.135,abs(u.x+u.y*.19));float cut=1.-smoothstep(.31,.52,abs(u.y));","float dotCore=1.-smoothstep(.12,.48,abs(q.x)+abs(q.y));float a=vShape>.82?dotCore:blade*cut;","a*=1.-smoothstep(.78,1.,length(p));if(a<.0001)discard;gl_FragColor=vec4(vColor*1.85,a);}"].join(`
`),transparent:!0,depthWrite:!1,blending:Di,uniforms:{px:{value:1}}}),u=new Ul(f,h);u.frustumCulled=!1,u.renderOrder=5,t.add(u);let d=0;function p(V,ce=Yt,R=44,$=1,se=0,re=null){let ne=new ct(ce);for(let Ve=0;Ve<R;Ve++){let ie=d++%n,I=e()*vi,C=(.6+e()*2.9)*$,Z=i[ie];if(Z.set(Math.cos(I)*C,Math.sin(I)*C+se,(e()-.12)*2.8),re){let ge=Math.atan2(re.y,re.x)+(e()-.5)*(re.spread??.92);Z.set(Math.cos(ge)*C,Math.sin(ge)*C,e()*.9)}o.set([V.x,V.y,V.z+.1],ie*3);let me=e()*.62;a.set([ne.r*(1-me)+me,ne.g*(1-me)+me,ne.b*(1-me)+me],ie*3),l[ie]=3+e()*8,c[ie]=e(),s[ie]=r[ie]=.35+e()*.66}f.attributes.color.needsUpdate=f.attributes.shape.needsUpdate=!0}function g(V,ce,R,$,se){p(V,R,$,se,0,ce)}let v=new Wt().setFromPoints([Bn(),Bn()]),m=new ts({color:Et,transparent:!0,opacity:0,depthWrite:!1,blending:Di}),M=new yo(v,m);M.frustumCulled=!1,t.add(M);let y=0,x=new Dt({uniforms:{tint:{value:new ct},life:{value:0}},vertexShader:"varying vec2 vUv; void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:["varying vec2 vUv;uniform vec3 tint;uniform float life;void main(){","float cross=vUv.y-.5;float r=abs(cross)*2.;float flare=pow(max(0.,1.-r),3.2);float runner=fract(vUv.x*6.-life*2.5);","float stripe=exp(-61.*abs(cross-.14*sin(vUv.x*9.+life*3.)))*(.48+.52*step(.22,runner));","float ribbon=exp(-100.*abs(cross+.30-.08*vUv.x));float taper=pow(max(0.,sin(3.14159*vUv.x)),.22);float a=(flare+stripe*.83+ribbon*.62)*taper*life;","a*=smoothstep(0.,.06,min(vUv.x,1.-vUv.x))*(1.-smoothstep(.82,1.,r));","if(a<.0001)discard;gl_FragColor=vec4(mix(tint,vec3(1.),flare*.8)*2.2,a);}"].join(`
`),transparent:!0,depthWrite:!1,blending:Di,side:An}),E=new nn(new Zt(1,1),x);E.renderOrder=4,t.add(E);let A=.38;function b(V,ce,R,$=.3,se=.38){let re=M.geometry.attributes.position;re.setXYZ(0,V.x,V.y,V.z+.12),re.setXYZ(1,ce.x,ce.y,ce.z+.12),re.needsUpdate=!0,m.color.set(R).multiplyScalar(2.2),m.opacity=1,y=A=se,E.position.lerpVectors(V,ce,.5),E.position.z+=.14,E.rotation.z=Math.atan2(ce.y-V.y,ce.x-V.x),E.scale.set(Math.hypot(ce.y-V.y,ce.x-V.x),$,1),x.uniforms.tint.value.set(R),x.uniforms.life.value=1;let ne=Bn();for(let Ve=0;Ve<13;Ve++)p(ne.lerpVectors(V,ce,Ve/12),R,2,.21)}let w=[!1,!0].map(V=>{let ce=new Wt,R=new ei(new Float32Array(12e3*3),3).setUsage(dr),$=new ei(new Float32Array(12e3*4),4).setUsage(dr);ce.setAttribute("position",R),ce.setAttribute("ink",$),ce.setDrawRange(0,0);let se=new nn(ce,new Dt({uniforms:{inkGain:{value:V?2.35:1}},vertexShader:`attribute vec4 ink; varying vec4 vInk;
        void main() { vInk=ink; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec4 vInk; uniform float inkGain;
        void main() { gl_FragColor=vec4(vInk.rgb * inkGain, vInk.a);
        #include <colorspace_fragment>
        }`,blending:V?Di:ys,transparent:!0,depthTest:!1,depthWrite:!1,side:An,forceSinglePass:!0}));return se.frustumCulled=!1,se.renderOrder=V?9:8,t.add(se),{geometry:ce,positions:R,colors:$,count:0}}),_=new ct,S=Bn(),P=Bn();function F(V,ce=1,R=0,$=null){let se=$&&new an().copy(t.matrixWorld).invert().multiply($.matrixWorld),re=Math.cos(R),ne=Math.sin(R);return(Ve,ie,I,C,Z=!1,me=!1)=>{if(C<.005)return;_.set(ie);let ge=w[Number(me)];function oe(Je,He){se?S.set(Je,He,.18).applyMatrix4(se):S.set(V.x+ce*(Je*re-He*ne),V.y+ce*(Je*ne+He*re),V.z+.31),ge.positions.setXYZ(ge.count,S.x,S.y,S.z),ge.colors.setXYZW(ge.count++,_.r,_.g,_.b,C)}for(let Je=1;Je<Ve.length&&!(ge.count+6>ge.positions.count);Je++){let[He,nt]=Ve[Je-1],[at,Ee]=Ve[Je];if(Z)Je>1&&(oe(...Ve[0]),oe(He,nt),oe(at,Ee));else{let et=Math.hypot(at-He,Ee-nt)||1,ut=(nt-Ee)*I/(2*et),mt=(at-He)*I/(2*et);oe(He+ut,nt+mt),oe(He-ut,nt-mt),oe(at+ut,Ee+mt),oe(He-ut,nt-mt),oe(at-ut,Ee-mt),oe(at+ut,Ee+mt)}}}}function k(V,ce,R,$,se,re){if($<=0||$>1)return;P.lerpVectors(V,ce,$),P.z=Math.max(V.z,ce.z);let ne=Math.hypot(ce.x-V.x,ce.y-V.y)/Math.max(.01,re);ud(F(P,re,Math.atan2(ce.y-V.y,ce.x-V.x)),R,$,se,ne)}let L=Array.from({length:2},()=>{let V=new Dt({uniforms:{tint:{value:new ct},life:{value:0}},vertexShader:x.vertexShader,fragmentShader:`varying vec2 vUv;uniform vec3 tint;uniform float life;
        void main(){float x=vUv.x;float taper=max(0.,sin(3.14159*x));
        float d=abs(vUv.y-.19-.62*taper);
        float blade=1.-smoothstep(.009,.055*taper+.011,d);
        float glow=exp(-19.*d)*taper;
        float sweep=smoothstep(x-.18,x,.45+2.6*(1.-life));
        float edge=min(min(x,1.-x),min(vUv.y,1.-vUv.y));
        float a=(blade+glow*.55)*life*sweep*taper*smoothstep(0.,.06,edge);
        if(a<.0001)discard;gl_FragColor=vec4(mix(tint,vec3(1.),blade)*1.8,a);}`,transparent:!0,depthWrite:!1,depthTest:!1,blending:Di}),ce=new nn(E.geometry,V);return ce.renderOrder=7,ce.visible=!1,t.add(ce),ce}),B=0;function W(V,ce,R,$){let se=L[B++%L.length];se.position.copy(V),se.position.z+=.28,se.rotation.z=ce,se.scale.set($*1.9,$*.65,1),se.material.uniforms.tint.value.set(R),se.material.uniforms.life.value=1,se.visible=!0}let ee=new Dt({uniforms:{tint:{value:new ct},life:{value:0}},vertexShader:"varying vec2 vUv;void main(){vUv=(uv-.5)*1.25;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:["varying vec2 vUv;uniform vec3 tint;uniform float life;uniform float diamond;void main(){float r=mix(length(vUv),abs(vUv.x)+abs(vUv.y),diamond)*2.;","float angle=atan(vUv.y,vUv.x);float arc=step(.27,fract(angle*1.59+life*.15));float outer=exp(-90.*abs(r-.87))*mix(.22,1.,arc);","float flare=exp(-17.*abs(r-.85));float inner=exp(-124.*abs(r-.70))*arc;","float a=life*(outer+.32*flare+inner*.62)*(1.-smoothstep(.95,1.23,r));","if(a<.0001)discard;gl_FragColor=vec4(tint*2.+.45,a);}"].join(`
`),transparent:!0,depthWrite:!1,blending:Di});ee.uniforms.diamond={value:0};let q=new nn(new Zt(1.25,1.25),ee);q.renderOrder=4,t.add(q);let le=0,_e=1,Se=Fc.map(V=>{let ce=new Wt,R=[],$=(re,ne)=>R.push(V[re][0]*.105,V[re][1]*.091,ne);for(let re=1;re<V.length-1;re++)$(0,.01),$(re,.01),$(re+1,.01),$(0,-.01),$(re+1,-.01),$(re,-.01);for(let re=0;re<V.length;re++){let ne=(re+1)%V.length;$(re,.01),$(re,-.01),$(ne,-.01),$(re,.01),$(ne,-.01),$(ne,.01)}ce.setAttribute("position",new wt(R,3)),ce.computeVertexNormals();let se=new Ms(ce,new Hs({metalness:.36,roughness:.13,clearcoat:.82,clearcoatRoughness:.09,transparent:!0,opacity:.73,side:An,depthWrite:!1,forceSinglePass:!0}),20);return se.frustumCulled=!1,se.visible=!1,t.add(se),se}),Ne=[],We=new Dn,fe=0;function ye(V,ce){Ne.length=0,fe=.88;for(let R of Se){R.visible=!0;for(let $=0;$<R.count;$++){let se=e()*vi,re=1.1+e()*4.2,ne=new ct(dd(ce,Ne.length));R.setColorAt($,ne),Ne.push({mesh:R,i:$,p:V.clone().add(Bn((e()-.5)*.57,(e()-.5)*.82,.22)),v:Bn(Math.cos(se)*re,Math.sin(se)*re+.55,e()*1.7),r:e()*7,spin:7+e()*13,color:ne,s:[.46+e()*1.4,.42+e()*.82,.52+e()*.88]})}R.instanceColor.needsUpdate=!0}}function De(V,ce,R=2.4,$="ring"){ee.uniforms.diamond.value=+($==="diamond"),q.userData.flat=$==="ground",q.position.copy(V),q.position.z+=.21,_e=R,le=.53,ee.uniforms.tint.value.set(ce)}let Me=[];for(let V of[Et,Hn,Yt]){let ce=Zr(t,[g0(1.48,2.15,.09,0),g0(1.41,2.08,.08,.005)],V,.66);ce.visible=!1,Me.push(ce)}let te=0;function ke(V,ce,R,$=Et,se=!1){te=.48,Me.forEach((re,ne)=>{re.visible=!se||!ne,re.userData.active=re.visible,re.material.color.set(ne===0?$:ne===1?jt:Hn),re.position.copy(V),re.position.y+=ne*.19,re.position.z+=.16+ne*.02,re.rotation.z=R+ne*.078,re.scale.setScalar(ce)})}function Ce(V,ce){for(let $ of w){if($.geometry.setDrawRange(0,$.count),$.count)for(let se of[$.positions,$.colors])se.clearUpdateRanges(),se.addUpdateRange(0,$.count*se.itemSize),se.needsUpdate=!0;$.count=0}for(let $ of L){let se=$.material.uniforms.life;se.value=Math.max(0,se.value-V*3.8),$.visible=se.value>0}let R=!1;for(let $=0;$<n;$++){if(s[$]<=0)continue;R=!0,s[$]-=V;let se=i[$],re=$*3;o[re]+=se.x*V,o[re+1]+=se.y*V,o[re+2]+=se.z*V,se.y-=V*2.6,se.multiplyScalar(Math.exp(-V*1.4)),l[$]=s[$]>0?(3+c[$]*10)*Ct(s[$]/r[$]*2,0,1):0}if(R&&(f.attributes.position.needsUpdate=f.attributes.scale.needsUpdate=!0),y=Math.max(0,y-V),m.opacity=y/A,E.visible=y>0,x.uniforms.life.value=Math.sqrt(y/A),le=Math.max(0,le-V),q.visible=le>0,q.scale.setScalar(_e*(1-(le/.53)**2)),q.userData.flat&&(q.scale.y*=.35),ee.uniforms.life.value=le/.53,te=Math.max(0,te-V),Me.forEach(($,se)=>{$.visible=te>0&&$.userData.active,$.material.opacity=(.36+se*.12)*te/.48}),fe>0){fe=Math.max(0,fe-V);for(let $ of Se)$.visible=fe>0,$.material.opacity=.73*Math.min(1,fe*4);for(let $ of Ne){$.p.addScaledVector($.v,V),$.v.y-=V*3.2,We.position.copy($.p);let se=.88-fe,re=$.r+se*$.spin;We.rotation.set(re,$.i+se*$.spin*.7,re*.63),We.scale.set(...$.s),We.updateMatrix(),$.mesh.setMatrixAt($.i,We.matrix),$.mesh.setColorAt($.i,_.copy($.color).multiplyScalar(.6+1.54*Uc(re)))}for(let $ of Se)$.instanceMatrix.needsUpdate=!0,$.instanceColor.needsUpdate=!0}h.uniforms.px.value=ce}function Re(){for(let V of w)V.count=0,V.geometry.setDrawRange(0,0);for(let V of L)V.material.uniforms.life.value=0;s.fill(0),l.fill(0),f.attributes.scale.needsUpdate=!0,y=le=te=fe=0;for(let V of Se)V.visible=!1}return{burst:p,beam:b,shock:De,sparks:g,slash:W,projectile:k,inkAt:F,shatter:ye,afterimage:ke,reset:Re,update:Ce}}var z0=new Map;function Gn(t,e,n,i,s,r,o=0){t.save(),t.translate(e,n),t.rotate(o),t.scale(i,s);let a=t.createRadialGradient(0,0,0,0,0,1);for(let[l,c]of r)a.addColorStop(l,c);t.fillStyle=a,t.fillRect(-1,-1,2,2),t.restore()}function jc(t){if(z0.has(t))return z0.get(t);let e=document.createElement("canvas");e.width=384,e.height=256;let n=e.getContext("2d");if(n.globalCompositeOperation="lighter",t==="impact"){let i=[[0,"#ffffff"],[.2,"#fffaffd8"],[.54,"#e8ddff64"],[1,"#d7cfff00"]],s=[[0,"#ffffff"],[.28,"#fffffff2"],[.66,"#fff8ff5a"],[1,"#ffffff00"]];Gn(n,192,128,152,120,i),Gn(n,192,128,191,15,s,-.07),Gn(n,192,128,98,7,s,-.92),Gn(n,192,128,48,45,s)}else if(t==="curse"){n.globalCompositeOperation="source-over";let i=[[0,"#180630e0"],[.46,"#391368a8"],[.78,"#551c914d"],[1,"#260a4700"]],s=[[0,"#4c145acc"],[.52,"#7d207c70"],[1,"#310a4400"]];Gn(n,192,242,204,56,i),Gn(n,118,232,134,48,s,-.14),Gn(n,266,232,134,48,s,.14);for(let r of[-1,1]){let o=192+r*168;Gn(n,o,142,54,130,i),Gn(n,o-18*r,206,56,74,s,r*.22),Gn(n,o-10*r,76,40,74,i,-r*.15)}Gn(n,192,10,174,24,[[0,"#300f5988"],[.65,"#3b146e38"],[1,"#20083c00"]])}else if(t==="curseGlow"){let i=[[0,"#9e5eff96"],[.44,"#7030ec4c"],[1,"#4f1db800"]],s=[[0,"#e62e8a7e"],[.48,"#a41c6438"],[1,"#68104000"]];Gn(n,192,238,172,42,i),Gn(n,192,248,128,28,s);for(let r of[-1,1]){let o=192+r*166;Gn(n,o,152,34,106,i,r*.06),Gn(n,o-12*r,196,26,62,s,r*.18),Gn(n,o-6*r,94,22,58,i,-r*.12)}}else{let i=t==="buff",s=i?Yt:Hn,r=i?"#ff9a19":"#884bff",o=[[0,s+"c0"],[.43,r+"85"],[1,r+"00"]],a=[[0,i?"#fff5c5":"#ffc4fc"],[.28,s+"cb"],[1,s+"00"]];Gn(n,192,128,186,76,[[0,s+"46"],[.65,s+"24"],[1,s+"00"]]);for(let l of[-1,1]){let c=192+l*143;Gn(n,c,130,44,117,o),Gn(n,c,128,10,109,a,l*.035),Gn(n,c-l*18,142+l*12,5,66,o,l*.08),Gn(n,c+l*6,112,21,33,a)}}return z0.set(t,e),e}function V0(t){let e=new ni(jc(t));return e.colorSpace=Ln,new Qt({map:e,transparent:!0,depthWrite:!1,blending:t==="curse"?ys:Di,toneMapped:!1})}var C5=2.04,R5=1.43,Fd=t=>t==="curse"||t==="curseGlow"?[1.62,2.24]:[C5,R5];function sy(t,e,n){return{y:(t==="buff"?1:-1)*(n?-.05:-.74+1.52*e),opacity:n?.6:Math.min(1,.32+e*6,(1-e)*4)}}function H0(t,e,n,i,s,r,o,a=0){if(e==="curse"){let[h,u]=Fd("curse"),d=i?.85:.74+.26*Math.sin(a*5.2);t.save(),t.scale(s/1.55,r/2.17),t.globalCompositeOperation="source-over",t.globalAlpha*=o,t.drawImage(jc("curse"),-h/2,-u/2,h,u),t.globalCompositeOperation="lighter",t.globalAlpha*=d,t.drawImage(jc("curseGlow"),-h/2,-u/2,h,u),t.restore();return}let l=sy(e,n,i),[c,f]=Fd(e);t.save(),t.scale(s/1.55,r/2.17),t.globalCompositeOperation="lighter",t.globalAlpha*=l.opacity,t.drawImage(jc(e),-c/2,-l.y-f/2,c,f),t.restore()}function G0(t,e,n,i,s,r=0){let o=e==="curse",a=t.userData.statusInk??={};if(o){let f=s>.005;if(!f&&!a.curse&&!a.curseGlow)return;for(let[h,u,d,p]of[["curse",7,.1,1],["curseGlow",10,.13,i?.85:.74+.26*Math.sin(r*5.2)]]){let g=a[h];if(!g){if(!f)continue;g=a[h]=new nn(new Zt(...Fd(h)),V0(h)),t.add(g),g.renderOrder=u}g.visible=f,g.position.set(0,0,d),g.material.opacity=s*p}return}let l=a[e];l||(l=a[e]=new nn(new Zt(...Fd(e)),V0(e)),t.add(l),l.renderOrder=12);let c=sy(e,n,i);l.visible=n<1,l.position.set(0,c.y,.12),l.material.opacity=c.opacity}function ry(t,e,n,i,s){t.save(),t.globalCompositeOperation="lighter",t.globalAlpha*=s,t.drawImage(jc("impact"),e-i/2,n-i/3,i,i*2/3),t.restore()}function oy(t,e,n,i,s,r){let o=t.impactLight;!o&&r>0&&(o=t.impactLight=new nn(new Zt(1,2/3),V0("impact")),o.material.depthTest=!1,o.renderOrder=18,t.board.add(o)),o&&(o.visible=r>0,o.material.opacity=r,o.position.set(e,n,i),o.scale.setScalar(s))}var Ud=240,ll=145,Jc=.36,Qc=1.15,P5=[{start:.2,height:3.1,speed:1,drift:-.72,arc:.29,spin:-.44,restitution:.25,exitDelay:.025},{start:.36,height:3.9,speed:4,drift:.46,arc:-.43,spin:.29,restitution:.16,exitDelay:.066},{start:.245,height:4.35,speed:2,drift:.82,arc:.15,spin:.53,restitution:.22,exitDelay:0},{start:.32,height:2.85,speed:2,drift:-.32,arc:-.31,spin:-.24,restitution:.31,exitDelay:.042},{start:.43,height:4.65,speed:3,drift:-.19,arc:.18,spin:.19,restitution:.17,exitDelay:.012}];function I5(t){let{start:e,height:n,speed:i,drift:s,arc:r,spin:o,restitution:a,exitDelay:l}=t,c=Math.sqrt(i*i+2*ll*n),f=(c-i)/ll,h=e+f,u=[],d=[],p=h,g=c*a;for(let v=0;v<=Math.ceil(Qc*Ud);v++){let m=v/Ud,M=Math.max(0,m-e),y=m-h,x=y>=0,E,A,b=Math.max(0,1-M/f);if(!x)E=n-i*M-.5*ll*M*M,A=o*b;else{for(;g>.35&&m>=p+2*g/ll;)p+=2*g/ll,g*=a;let _=m-p;E=g>.35?Math.max(0,g*_-.5*ll*_*_):0,A=-o/f/31*Math.sin(31*y)*Math.exp(-21*y)}let w=b*b;if(u.push({visible:m>=e,landed:x,distance:E,x:s*w,y:r*w,roll:A,pitch:-.42*A,yaw:.65*A,flash:x?Math.max(0,1-y/.115):0,recoil:x?Math.sin(y*42)*Math.exp(-19*y):0}),v<=Math.ceil(Jc*Ud)){let _=Math.max(0,m-l);d.push({x:-(1.65+s*.6)*_-4*_*_,y:(4.1+r)*_-1.9*_*_,roll:(o*4.2+.36)*_})}}return{arrival:u,departure:d}}var ay=P5.map(I5);function cl(t,e){let n=os(t.map(r=>r.id).join("|")),i=n%4,s=n&4?1:3;return t.map((r,o)=>{if(o===e)return ay[4];let a=ay[i];return i=(i+s)%4,a})}function ly(t,e){return t[Math.min(t.length-1,Math.max(0,Math.round(e*Ud)))]}var Bd=(t,e)=>ly(e.departure,t),to=(t,e)=>ly(e.arrival,t);var ds=(t,e,n)=>Math.max(0,Math.min(1,(t-e)/(n-e))),Sr=t=>t*t*(3-2*t),jo=-1.19;function Nd(t,e){let n=Sr(ds(t,.02,.29)),i=ds(t,.285,.54),s=e?ds(t,.58,.815):0,r=Sr(ds(t,.8,.95)),o=Sr(ds(t,.285,.38))*(1-r),a=i*i*(2.35-1.35*i),l=Math.sin(s*Math.PI);return{charge:n,head:a,second:s,aftershock:l,release:r,strength:o,pilot:Sr(ds(t,.22,.38)),tail:.96*r*r,spread:.57+.43*Sr(ds(t,.32,.54))+.23*l,exposure:Sr(ds(t,.035,.25))*(1-r),lift:-.065*n*(1-Sr(ds(t,.285,.37)))+(.34*Sr(ds(t,.3,.49))+.11*l)*(1-Sr(ds(t,.69,.95)))}}var L5=`varying vec2 inkUV;
void main(){inkUV=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,D5=`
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
}`,k5=`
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
}`,F5=`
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
}`,U5=`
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
}`;function W0(t,e,{smoke:n=!0}={}){let i=Object.fromEntries(["clock","charge","head","tail","pilot","second","exposure","strength","spread","release","overdrive"].map(h=>[h,{value:0}]));i.smokeOpacity={value:Number(n)};function s(h,u=L5){return new Dt({vertexShader:u,fragmentShader:h,uniforms:i,transparent:!0,depthWrite:!1})}let r=t(new Zt(1,1),s(F5)),o=t(new hr(1,1,1,40,22,!0),s(k5,D5)),a=t(new Zt(1,1),s(U5));a.position.set(0,jo,.12);let l=Array.from({length:e?3:2},(h,u)=>{let d=t(new kr(1,.024,6,72),new Qt({color:u===1?16762880:16770967,transparent:!0,depthWrite:!1}));return d.rotation.x=1.32,d});function c(h,u,d,p){i.clock.value=h;for(let y of["charge","head","tail","pilot","second","exposure","strength","spread","release"])i[y].value=u[y];i.overdrive.value=u.aftershock;let g=(e?1.13:1)*(p?.52:1);i.smokeOpacity.value=Number(n&&!p),o.position.set(0,jo,-.61),o.scale.set(g,d,.38),o.visible=u.head>.001&&u.strength>.001;let v=.68;r.position.set(0,jo+(d-v)/2,-.99),r.scale.set(p?1.52:g*5.7,d+v,1),r.visible=u.exposure>.001;let m=g*(2.85*u.charge+.52*u.strength+.28*u.aftershock),M=p?Math.min(1.52,m):m;a.scale.set(M,M*.235,1),l.forEach((y,x)=>{let E=[.285,.423,.62][x],A=ds(h,E,E+(x===2?.2:.3));if(y.visible=A>0&&A<1,!y.visible)return;let b=g*(.46+.75*Math.sin(A*1.9));y.position.set(0,jo+d*A*A,-.45),y.scale.set(b,b*.73,b),y.material.opacity=Math.min(1,A*8,(1-A)*5)*.86})}function f(){for(let h of[r,o,a,...l])h.visible=!1}return{draw:c,hide:f}}var X0=t=>Math.max(0,Math.min(1,t)),ps=(t,e,n)=>X0((t-e)/(n-e)),Jo=t=>t*t*(3-2*t),cy=1.5,B5=1.2,fy=.3,q0=.92,uy=.95,no=t=>t.isNew??t.gain==="new",Js=t=>!!(t.didFoilUpgrade||no(t)&&t.drawnIsFoil),Y0=t=>!!(t.didLimitBreak&&Js(t));function N5(t){if(Y0(t))return[["cutin",q0],["double",1.68]];let e=[];return no(t)&&e.push(["new",.82]),t.didLimitBreak&&e.push(["ascend",uy]),Js(t)&&e.push(["foil",1.65]),e}function $0(t,e){let n=t.statStages,i=e==="foil";return{fromAtk:i?n.afterBreakAtk:n.beforeAtk,fromHp:i?n.afterBreakHp:n.beforeHp,toAtk:i||e==="double"?n.finalAtk:n.afterBreakAtk,toHp:i||e==="double"?n.finalHp:n.afterBreakHp}}function hy(t,e,n,i){let s=t.card,r=e==="double",o=e==="foil"||r,a=e==="ascend"||r,l=e==="new",c=e==="cutin",f=o?ps(n,r?.24:.18,r?.84:.72)**1.75:+!t.hasFoil,h=s.statStages,{fromAtk:u,fromHp:d,toAtk:p,toHp:g}=$0(s,e),v=Jo(ps(n,.3,r?.68:.74)),m=Jo(ps(n,r?.68:.54,1.2)),M=o?m:a?v:0,y=r?h.afterBreakAtk:u,x=r?h.afterBreakHp:d,E=u+(y-u)*v+(p-y)*M,A=d+(x-d)*v+(g-x)*M,b=a?Nd(n,s.isMaxBreakNow):null,w=l?Math.sin(Math.PI*ps(n,0,.53)):0,_=a?Math.max(0,1-Math.abs(n-.32)/.065):0,S=Jo(ps(n,.285,.35))*(1-Jo(ps(n,.4,.95))),P=o?Jo(ps(n,.18,.66))*(1-Jo(ps(n,1.2,i))):0,F=o?ps(n,.85,i):0,k=c?Jo(ps(n,0,.24)):0;return{phase:e,t:n,length:i,sweep:f,pillar:b,impact:_,charge:k,level:s.didLimitBreak&&(!a||n<.49)?s.prevBreakLevel:s.newBreakLevel,showFoil:o?n>=(r?.68:.57):!!(s.isFoil&&!t.hasFoil),atk:Math.round(E),hp:Math.round(A),statRoll:(o||a)&&(p>u||g>d)?{atk:E,hp:A,progress:M}:null,ascend:a?ps(n,.3,.94):0,newPulse:l?ps(n,0,.62):0,lift:(b?.lift??0)+.23*w-.095*k,depth:.42*w+(a?.53*S-.13*b.charge*(1-S)*(1-b.release):0)+.24*P-.16*k,rock:Math.sin(F*Math.PI*2)*.4*Math.sin(Math.PI*F)**.22,push:.065*P+.045*_,shake:.026*_+(l&&["SR","SSR","UR"].includes(s.rarity)?.015*w:0),compact:t.compact,multiCard:t.multiCard}}var Od=class{constructor({flip:e,frame:n,phase:i,settle:s,done:r}){Object.assign(this,{flip:e,frame:n,phase:i,settle:s,done:r}),this.tracks=[],this.sweeping=!1}get active(){return this.tracks.length>0}setSweeping(e){if(this.sweeping=e,e)return;let n=performance.now();for(let i of this.tracks)i.breakOnly&&!i.current&&(i.start=Math.max(i.start,(n-i.origin)/1e3))}play(e,{compact:n=!1,manual:i=!1,multiCard:s=e.length>1,reduced:r=!1,append:o=!1}={}){o||this.finish();let a=this.active,l=performance.now(),c=0,f=e.map(({card:g,index:v})=>{let m=N5(g),M=m.length===0,y=M||m.length===1&&m[0][0]==="new";return{card:g,index:v,origin:l,sequence:m,compact:n,manual:i,multiCard:s,ordinaryFlip:M,quickCascade:y,hasFoil:Js(g),cutIn:m[0]?.[0]==="cutin",breakOnly:m[0]?.[0]==="ascend",flipAt:n&&y?c++*.055:0,flipped:!1,current:null}}),h=0;for(let g of f){n&&!g.quickCascade&&(g.flipAt=(c?(c-1)*.055+.3:0)+h++*.115),g.rate=n?.6:1;let v=i||g.ordinaryFlip?0:g.hasFoil&&g.card.foilRevealMode==="reversal"?.32:.15;g.start=g.flipAt+v}let u=-1/0,d=-1/0;for(let g of this.tracks)g.finished||(g.cutIn&&(u=Math.max(u,g.origin+(g.start+q0*g.rate)*1e3)),g.current==="ascend"&&(d=Math.max(d,g.origin+(g.start+uy*g.rate*cy)*1e3)));for(let g of f)g.cutIn&&(g.start=Math.max(g.start,(Math.max(u,d)-g.origin)/1e3),u=g.origin+(g.start+q0*g.rate)*1e3);this.tracks.push(...f);for(let g of this.tracks)g.breakOnly&&!g.current&&(g.start=Math.max(g.start,(u-g.origin)/1e3));if(r){this.finish();return}if(a){for(let g of f)this.advance(g,0);return}let p=g=>{for(let v of this.tracks)v.cutIn&&this.advance(v,(g-v.origin)/1e3);for(let v of this.tracks)v.cutIn||this.advance(v,(g-v.origin)/1e3);this.tracks.every(v=>v.finished)?this.finish(!1):this.raf=requestAnimationFrame(p)};p(l)}advance(e,n){if(e.finished||n<e.flipAt)return;if(e.flipped||(e.flipped=!0,this.flip(e)),!e.sequence.length){this.settle(e),e.finished=!0;return}let i=n-e.start;if(i<0||this.sweeping&&e.breakOnly&&!e.current){this.frame(e,{...hy(e,"waiting",0),atk:e.card.statStages.beforeAtk,hp:e.card.statStages.beforeHp,level:e.card.prevBreakLevel});return}for(let[s,r]of e.sequence){let o=s==="ascend"||s==="foil",a=o||s==="double",l=r*e.rate*(o?cy:1),c=l+(a?B5+fy:0);if(i<c){let f=r*X0(i/l);e.current!==s&&(e.current=s,this.phase(e,s,l/r));let h=hy(e,s,f,r);a&&(h.statOpacity=X0((c-i)/fy)),this.frame(e,h);return}i-=c}this.settle(e),e.finished=!0}finish(e=!0){if(!this.active)return!1;cancelAnimationFrame(this.raf);for(let n of this.tracks)e&&this.flip(n,!0),n.finished||this.settle(n,e);return this.tracks=[],this.done(),!0}};var Oi={width:1.65,height:2.34};function zd(){let t=0,e=0,n=0,i=.3,s=!1;return{open(r,o){t=r-o*1.45,this.select(r)},select(r){e=t,n=r,i=0,s=!1},drag(r){s=!0,t=n-r},update(r,o){o?t=n:s||(i=Math.min(.3,i+r),t=wn(e,n,$t(i/.3)))},slot(r){let o=r-t,a=Math.min(2,Math.abs(o));return{x:o*.67,y:-a*.032,z:-a*.44,yaw:-Ct(o,-1,1)*.15,roll:-Ct(o,-1,1)*.105,scale:1-a*.125}}}}function wr(t,e,n,i,s=0){let r=Math.cos(s),o=Math.sin(s);return(a,l,c,f,h=!1,u=!1)=>{if(!(f<.005)){t.save(),t.translate(e,n),t.transform(i*r,-i*o,-i*o,-i*r,0,0),t.globalAlpha*=Math.min(1,f),t.beginPath();for(let[d,[p,g]]of a.entries())d?t.lineTo(p,g):t.moveTo(p,g);if(h)t.fillStyle=l,t.fill();else{if(t.strokeStyle=l,u){let d=t.globalAlpha;t.globalAlpha=d*.3,t.lineWidth=c+.033,t.stroke(),t.globalAlpha=d}t.lineWidth=c,t.stroke()}t.restore()}}}function O5(t,e,n,i,s,r,o,a,l,c,f,h){let{t:u,flight:d,after:p,recovery:g}=l,v=n.x-e.x,m=n.y-e.y,M=Math.atan2(m,v),y=a.cue==="melee"&&a.actorClass==="shielder",x=a.type==="dodge",E=c*(e.scale??1),A=xd({x:e.x,y:-e.y},{x:n.x,y:-n.y},E,a.cue,{x:i.x,y:-i.y,scale:c*h.scale},o);A.y*=-1;let b=Math.atan2(A.y-n.y,n.x-A.x),w=e;if(!f){let P=r.filter(Boolean);if(P.length&&u>0&&u<.7){w={x:P.reduce((ee,q)=>ee+q.x,0)/P.length,y:P.reduce((ee,q)=>ee+q.y,0)/P.length-c*.28};let W=Math.sin(Math.PI*Math.min(1,u/.7));r.forEach((ee,q)=>{if(!ee)return;let le=Math.max(.55,ee.scale)*c;gd(wr(t,ee.x,ee.y,le),(w.x-ee.x)/le,(ee.y-w.y)/le,u,W,q)})}let F=c*(h.scale??1),k=y?"shield":a.type!=="burst"&&["magic","phase","reflect"].includes(a.cue)&&a.cue,L=k==="phase"&&a.casts?.some(W=>W.actor===a.actor)&&l.castProgress>=.42;if(k&&(u<vn||k==="phase"&&p<.32)){let W=Math.max(L?Ct((l.castProgress-.42)/.58,0,1)*.72:0,Ct((u-.02)/(fi-.02),0,1)),ee=p>0?Ct(1-p/.32,0,1)*(1-d*.58):1-d*.58,q=k==="phase"?W*ee:(y?Ct((u-fi)*12,0,1):.38*l.castProgress+.62*l.brace)*(1-d*.58),le=a.cue==="phase"?Math.max(.62*F,Math.min(F*1.15,(o+A.y)*2.35)):E,_e=a.cue==="magic"?b:y?-.18*Math.sign(v):0;q>.01&&hd(wr(t,A.x,A.y,le,_e),k,Math.max(l.castDrift,Math.min(1,u/fi)),q)}if(u<=vn&&d>0&&a.type!=="burst"&&["ranged","magic","phase","reflect"].includes(a.cue)){let W=A.x+(n.x-A.x)*d,ee=A.y+(n.y-A.y)*d,q=a.cue==="phase"?F:E,le=Math.hypot(n.x-A.x,n.y-A.y)/Math.max(.01,q);ud(wr(t,W,ee,q,b),a.cue,d,a.heavy,le)}if((a.cue==="ranged"||a.cue==="reflect")&&u>=fi&&u<vn+.035){let W=Math.min(1,(u-fi)/(.035+vn-fi)),ee=(.2+W*.52)*E;t.save(),t.globalAlpha=(1-W)*.86,t.strokeStyle=a.cue==="reflect"?br:js,t.lineWidth=c*.023,t.beginPath(),t.ellipse(A.x,A.y,ee,ee*.61,M+Math.PI/2,0,vi),t.stroke(),t.restore()}let B=x?i:e;if((x||a.cue==="phase")&&u>=.18&&u<.59){t.save(),t.translate(B.x,B.y),t.rotate(B.roll??-.08),t.globalAlpha=(x?.66:.36)*(1-(u-.18)/.41),t.strokeStyle=x?"#b29bff":Et,t.lineWidth=c*.036;let W=c*(B.scale??1);t.strokeRect(-W*.76,-W*1.08,W*1.52,W*2.16),t.strokeStyle=jt,t.lineWidth=c*.013,t.strokeRect(-W*.71,-W*1.03,W*1.42,W*2.06),t.restore()}}let _=a.cue==="status"&&a.statusEffects?.some(P=>P.kind==="debuff");if(u<vn||p>=1||a.cue==="status"&&a.statusEffects?.length&&!_)return;if(!f&&a.ko&&g>0){z5(t,i,s,c,g,h);return}let S=a.quiet&&!(a.type==="assist"&&a.ward)&&!_?e:n;if(!f&&!x&&!_&&vd(wr(t,S.x,S.y,c*(h.scale??1)),a,p,-M),t.save(),t.translate(S.x,S.y),t.scale(c,c),t.globalAlpha=(1-p)*(f?.42:_?.86:.94),t.strokeStyle=_?Et:a.tint,t.lineWidth=.033,!x||y&&!f){let P=(x?.14:_?.26:.21)+(x||a.cue==="ranged"?.57:_?.88:.95)*p;if(t.beginPath(),(a.cue==="phase"||a.cue==="reflect")&&!a.quiet||_)for(let F of[P,P*(_?.72:.78)])t.moveTo(F,0),t.lineTo(0,F),t.lineTo(-F,0),t.lineTo(0,-F),t.closePath();else t.ellipse(0,0,P,y?P*.36:P,0,0,vi);if(t.stroke(),_&&!f){let F=.18+.64*p;t.save(),t.rotate(.42+p*.7),t.strokeStyle=Hn,t.lineWidth=.024,t.beginPath(),t.moveTo(F,0),t.lineTo(0,F),t.lineTo(-F,0),t.lineTo(0,-F),t.closePath(),t.stroke(),t.restore()}}if(!f&&a.type==="burst"){let P=n.x-w.x,F=n.y-w.y,k=Math.hypot(P,F)/c;t.save(),t.rotate(Math.atan2(F,P));let L=t.createLinearGradient(-k,0,0,0);L.addColorStop(0,"#a977ff20"),L.addColorStop(.42,Ii),L.addColorStop(1,si),t.globalAlpha*=Math.max(0,1-p*5),t.strokeStyle=L,t.lineWidth=.23,t.beginPath(),t.moveTo(-k,0),t.lineTo(0,0),t.stroke(),t.strokeStyle="#fffad0",t.lineWidth=.055,t.beginPath(),t.moveTo(-k,0),t.lineTo(0,0),t.stroke(),t.restore()}if(!f&&!a.quiet&&a.cue==="melee"&&!y){t.save(),t.rotate(M-.54),t.scale(x?.73:1,x?.73:1);for(let P=0;P<(a.heavy&&!x?2:1);P++)t.rotate(P*1.4),t.beginPath(),t.moveTo(-.94,.17),t.quadraticCurveTo(-.18,-.64,.98,-.14),t.quadraticCurveTo(-.12,-.4,-.94,.17),t.fillStyle=P?a.edgeTint:a.tint,t.fill();t.restore()}if(!f&&(!a.quiet||a.cue==="heal"||_)){let P=_||a.cue==="phase"&&!x&&!a.quiet,F=x?5:_?14:a.shieldBroken||y||a.dotType==="mine"?24:P?20:15;for(let k=0;k<F;k++){let L=P?-Math.PI/2+Math.sin(k*3.7+p*4.2)*.72:a.cue==="heal"||a.dotType==="burn"?-Math.PI/2+Math.sin(k*4)*.48:y||a.cue==="dot"?k*2.4:M+Math.sin(k*4)*(a.cue==="ranged"?.18:.53),B=(P?.16:.13)+p*(x?.45:P?.82+k%5*.28:.76+k%5*.26);t.save(),t.rotate(L),t.translate(B,0),t.fillStyle=P?k%2?Et:Hn:k%3?a.tint:a.edgeTint,t.beginPath(),t.moveTo(-.15,0),t.lineTo(.09,-.02),t.lineTo(.14,.016),t.fill(),t.restore()}}t.restore()}function z5(t,e,n,i,s,r){t.save();let o=Math.max(0,1-s/.72);for(let a=0;a<60;a++){let l=a*2.399963,c=(.31+a%11*.18)*s*2.8,f=e.x+Math.cos(l)*i*c,h=e.y+i*(Math.sin(l)*c+s**2*1.7),u=i*(.028+a%7*.009);t.save(),t.translate(f,h);let d=l+s*(a%2?36:-28),p=Uc(d+a);t.rotate(d),t.scale(1,.13+.87*Math.abs(Math.cos(d+a))),t.beginPath();let g=Fc[a%Fc.length];t.moveTo(g[0][0]*u,g[0][1]*u);for(let[v,m]of g.slice(1))t.lineTo(v*u,m*u);t.closePath(),t.globalAlpha=o*(.28+.47*p),t.fillStyle=dd(r,a),t.fill(),t.globalAlpha=o*(.51+.43*p),t.strokeStyle=p>.38?"#ffffff":Mr,t.lineWidth=i*.008,t.stroke(),t.restore()}if(s<.7)for(let a=1;a<=12;a++){let l=.012*a,c=Math.max(0,s-l)/s;t.globalAlpha=(1-a/13)*(1-s/.7)*(.52+.48*Uc(s*30+a)),t.fillStyle=a%3?cd:"#ffffff";let f=e.x+(n.x-e.x)*c+Math.sin(a*7)*i*.19,h=e.y+(n.y-e.y)*c+Math.cos(a*9)*i*.15;t.beginPath(),t.moveTo(f-i*.02,h),t.lineTo(f+i*.024,h-i*.01),t.lineTo(f+i*.013,h+i*.013),t.fill()}t.restore()}function V5(t,e,n,i,s,r,o,a,l){let c=a?i*2.08:n+i*.36,f=i*(o?.72:.64)*(a?.48:1);if(t.save(),t.translate(e,n),l&&!a){let d=t.createRadialGradient(0,0,0,0,0,f*2.6);d.addColorStop(0,"#17122bc7"),d.addColorStop(.55,"#17122ba6"),d.addColorStop(1,"#17122b00"),t.save(),t.translate(0,-c*.52),t.scale(1,c/(f*2.6)),t.globalAlpha=r.exposure*(.5+.5*r.strength),t.fillStyle=d,t.fillRect(-f*2.6,-f*2.6,f*5.2,f*5.2),t.restore()}let h=c*r.head,u=c*r.tail;if(t.globalAlpha=r.exposure,t.strokeStyle="#fff4a4",t.lineWidth=Math.max(1,i*.009),t.beginPath(),t.moveTo(0,-u),t.lineTo(0,-c*r.pilot),t.stroke(),h>u&&r.strength>.001){let d=f*r.spread,p=t.createLinearGradient(-d,0,d,0),g=[[0,"#6d38ff00"],[.045,"#8a5cff38"],[.15,"#ffb80068"],[.37,"#ffcf7359"],[.48,"#ffebadcc"],[.52,"#fffdf0dc"],[.64,"#ffde9577"],[.84,"#fbb54044"],[.95,"#6d38ff2e"],[1,"#6d38ff00"]];for(let[v,m]of g)p.addColorStop(v,m);t.save(),t.beginPath(),t.moveTo(-d,-u),t.lineTo(-d,-Math.max(u,h*.84)),t.quadraticCurveTo(-d*.92,-h*.94,0,-h),t.quadraticCurveTo(d*.92,-h*.94,d,-Math.max(u,h*.84)),t.lineTo(d,-u),t.closePath(),t.clip(),t.globalAlpha=r.strength,t.fillStyle=p,t.fillRect(-d,-h,d*2,h-u),t.strokeStyle="#fff6cbb3",t.lineWidth=Math.max(1,i*.025);for(let v of[0,Math.PI]){t.beginPath();for(let m=0;m<=32;m++){let M=u+(h-u)*m/32,y=d*.92*Math.sin(M/c*9-s*14+v);m===0?t.moveTo(y,-M):t.lineTo(y,-M)}t.stroke()}t.strokeStyle="#fff4b5",t.lineWidth=i*.012;for(let v=0;v<9;v++){let m=(v/9+s*2.9)%1,M=d*Math.sin(v*2.4+m*3);t.beginPath(),t.moveTo(M,-h*m),t.lineTo(M+d*.035,-h*m+i*.32),t.stroke()}t.restore()}if(r.aftershock>.001){t.globalAlpha=r.aftershock,t.strokeStyle="#fff4bc",t.lineWidth=Math.max(1,i*.022);for(let d of[-1,1]){t.beginPath(),t.moveTo(d*f*.46,0);for(let p=1;p<=14;p++){let g=r.second*p/14;t.lineTo(d*f*(.46+1.06*Math.pow(g,.73)),-c*g)}t.stroke()}}t.strokeStyle="#ffdc6a",t.lineWidth=Math.max(1,i*.01),t.globalAlpha=r.exposure;for(let d of[.77,1,1.38])t.beginPath(),t.ellipse(0,0,d*f*r.charge,d*f*.205*r.charge,0,0,Math.PI*2),t.stroke();for(let d of o?[.285,.423,.58]:[.285,.423]){let p=Ct((s-d)/(d===.58?.2:.3),0,1);if(p<=0||p>=1)continue;t.globalAlpha=Math.sin(p*Math.PI),t.strokeStyle=d===.423?Yt:"#fff4b3";let g=f*(.46+.75*Math.sin(p*1.9));t.beginPath(),t.ellipse(0,-c*p*p,g,g*.19,0,0,Math.PI*2),t.stroke()}for(let[d,p]of["#ffdb68","#8f5cff"].entries()){let g=Ct((s-.285-d*.035)/.43,0,1);if(g===0||g===1)continue;let v=f*Math.sqrt(g)*(a?1.4:1.8+.3*d),m=-i*.68;t.globalAlpha=(1-g)*.86,t.strokeStyle=p,t.beginPath(),t.moveTo(-v,m),t.lineTo(0,m-v),t.lineTo(v,m),t.lineTo(0,m+v),t.closePath(),t.stroke()}t.restore()}function H5(t,e,n,i,s,{phase:r,t:o,charge:a,multiCard:l}){let c=r==="new",f=r==="cutin",d=Ct((o-(c||f?.035:r==="double"?.32:.48))/(c?.65:f?.885:1.08),0,1);if(d===0||d===1||r==="ascend"||r==="waiting")return;let p=c?["#ffe64d","#ccff00","#8f5cff","#fff9c7"]:["#ffc971","#ff83cc","#b899ff","#f8fbff"];t.save(),t.translate(e,n),l&&t.scale(c?.49:.45,c?.54:.65),t.globalAlpha=Math.sin(d*Math.PI)**.65;let g=i*(.47+.31*Math.sqrt(d)),v=c?20+s*3:f?18:28;for(let m=0;m<v;m++){let M=m*37%101/101,y=m*2.39996+(f?a*2+o*3:0),x=f?i*(.81-.37*d)*(.6+.5*M):g*(.75+.65*M),E=f?i*(.6-M*.77):c?0:(m%2?1:-1)*i*.24*d;is(t,Math.cos(y)*x+E*.35,Math.sin(y)*x*1.26+E,i*(.014+.028*M),p[m%4])}if(t.lineWidth=Math.max(1,i*.012),c){let m=g*1.4,M=g*.15;t.strokeStyle=p[0],t.shadowColor=p[2],t.shadowBlur=i*.06,t.beginPath(),t.moveTo(-g+M,-m),t.lineTo(g-M,-m),t.lineTo(g,-m+M),t.lineTo(g,m-M),t.lineTo(g-M,m),t.lineTo(-g+M,m),t.lineTo(-g,m-M),t.lineTo(-g,-m+M),t.closePath(),t.stroke()}else{let m=t.createLinearGradient(-g,g,g,-g);p.forEach((M,y)=>m.addColorStop(y/3,M)),t.strokeStyle=m,t.beginPath(),t.ellipse(0,f?i*.68:0,g*.91,g*(f?.19:.89),0,0,vi),t.stroke(),f||is(t,0,0,g*.51*(1-d),"#fff7e5")}t.restore()}function K0(t,e,n){let i=t.getContext("2d"),s="",r=null,o=0,a=0,l=0,c=0,f=0,h=[],u=[],d=[],p=0,g=null,v=new Set,m=!1,M=0,y=-1,x=[],E=new Map,A=null,b=null,w=null,_=[],S=[],P=new Map,F=new Map,k,L=[],B=[],W,ee,q=0,le,_e,Se=new Path2D("M-.93 -1.3H.66L.87 -1.1V1.12L.62 1.47 -1.12 1.5 -1.31 1.29 -1.32 -.99 -1.08 -1.12Z"),Ne=new Map,We=new Map,fe=new Map,ye=zd(),De=!1,Me=0,te=0,ke=0,Ce=0,Re=!1,V=null,ce=!1,R=!1,$=!1,se=null,re=new Set,ne=new Map,Ve=K=>K?.rock??0,ie=(K=!1)=>{if(w=null,!K&&ee){for(let we of ee.sheets)we?.dispose();ee=null}E.clear(),re.clear(),ne.clear(),k=null;for(let we of L)we.sheet.dispose();L=[],m=!1;for(let we of u)we?.dispose();u=[],_e=null,h=[]};function I(K,we){if(ee?.mode!==K||ee.key!==we)return!1;let Le=ee;return ee=null,ie(),u=Le.sheets,!0}function C(K,we,Le,he,Pe,Ke=0){if(he<=0||Le===4)return;i.save(),i.translate(-K/2,-we/2),i.scale(K/640,we/896),i.save(),mi(i,640,896,he);let D=Le===1?i.createLinearGradient(0,896,640,0):i.createLinearGradient(0,0,640,896);if(Le===3)D.addColorStop(0,"#c2b9dd"),D.addColorStop(.5,"#fff8e8"),D.addColorStop(1,"#a9dce8");else if(Le===1){let ue=Ct(.5-Ke*.45,.16,.84);D.addColorStop(ue-.12,"#9fbbdc30"),D.addColorStop(ue,"#cad9ee"),D.addColorStop(ue+.12,"#b4a7d630")}else D.addColorStop(0,"#bde9fd"),D.addColorStop(.51,"#fff3cb"),D.addColorStop(1,"#edccff");let H=Le===3?.28:Le===1?.58:.34;i.globalAlpha=Pe&&Le!==1?.62+.25*Math.sin(a*3):H,i.strokeStyle=D,i.lineWidth=Le===1?1.6:Pe?3.5:Le===3?1.8:2.2;let Q=Le===2||Le===3;if(Q?Uv(i,Le,D):i.strokeRect(9,9,622,878),i.globalAlpha=1,Le===3){let ue=["#d8f4ff","#f3e8ff","#ffeec8","#ffd8f0"];for(let be=0;be<18;be++){let Fe=72+be*211%496,de=108+be*277%680,Xe=.5+.5*Math.cos(be*2.7+a*1.3),T=.9+1.6*Xe;i.globalAlpha=.14+.32*Xe**3,is(i,Fe,de,T,ue[be%ue.length])}}if(Pe&&Le!==1)for(let[ue,be]of[[29,35],[611,35],[29,861],[611,861]])i.globalAlpha=.6+.31*Math.sin(a*3+be+ue),is(i,ue,be,13,D);i.restore(),!Q&&Le!==1&&Ha(i,640,896,he),i.restore()}function Z(K,we,Le,he,Pe,Ke=0,D=null,H=null,Q=1,ue=0,be=0,Fe){if(i.save(),i.translate(we,Le),i.rotate(Ke),i.shadowColor=s==="arena"&&ce?"transparent":"#02070fbb",i.shadowBlur=Math.abs(he)*.07,i.shadowOffsetY=Pe*.035,K.drawPaper&&D?(i.fillStyle="#15171a",i.fillRect(-he/2,-Pe/2,he,Pe),i.shadowColor="transparent",i.translate(-he/2,-Pe/2),i.scale(he/640,Pe/896),Fe?.multiCard&&(i.beginPath(),i.rect(0,0,640,896),i.clip()),K.drawPaper(i,ue,be,a,Q,Fe)):i.drawImage(K.canvas,-he/2,-Pe/2,he,Pe),H&&!H.mystery){i.shadowColor="transparent",Fe?.multiCard&&(i.beginPath(),i.rect(-he/2,-Pe/2,he,Pe),i.clip());let Xe=gn(H);Hm(i,he,Pe,Xe,0,0,a,H.isFoil?Q:0),H.isFoil&&C(he,Pe,Xe,Q,Js(H)&&H.foilRevealMode==="direct")}let de=Fe?.newPulse;if(D&&de>0&&de<1){i.restore(),i.save(),i.translate(we,Le),i.rotate(Ke);let Xe=i.createLinearGradient(-he/2,Pe/2,he/2,-Pe/2),T=(U,N)=>Xe.addColorStop(Ct(de+U,0,1),N);T(-.15,"#fff8bf00"),T(-.045,"#fff19669"),T(0,"#f4faffb2"),T(.12,"#fff8bf00"),i.globalAlpha=Math.sin(de*Math.PI),i.fillStyle=Xe,i.fillRect(-he/2,-Pe/2,he,Pe),i.strokeStyle="#ffef9b",i.lineWidth=Math.max(1,he*.012),i.strokeRect(-he/2+i.lineWidth,-Pe/2+i.lineWidth,he-2*i.lineWidth,Pe-2*i.lineWidth)}i.restore()}function me(K,we,Le,he,Pe){i.translate(K,we+Pe*Le*1.25),i.rotate(he-Pe*.27)}function ge(K,we,Le,he,Pe,Ke,D,H){let Q=Math.round(Ye*K.height);i.save(),me(we,Le,Pe,Ke,D.exit),i.drawImage(K,0,Q,K.width,K.height-Q,-he/2,(Ye-.5)*Pe,he,(1-Ye)*Pe),i.save();let ue=D.progress*he,be=D.direction>0?-he/2:he/2-ue,Fe=(Ye-.5)*Pe;i.beginPath(),i.rect(be,Fe,ue,Pe*.12),i.clip(),i.translate(be+ue*(D.direction>0?.82:.18),Fe),i.scale(he*.26,he*.065);let de=Jr(D.rank).rim,Xe=i.createRadialGradient(0,0,0,0,0,1);Xe.addColorStop(0,de),Xe.addColorStop(.35,de+"70"),Xe.addColorStop(1,de+"00"),i.globalCompositeOperation="screen",i.globalAlpha=D.strength*il(D.exit)*Math.min(1,.8+ad(D,H)),i.fillStyle=Xe,i.fillRect(-1,0,2,1),i.restore();let T=od(D,H);if(T){i.beginPath(),i.rect(-he/2,Fe,he,(1-Ye)*Pe),i.clip(),i.globalCompositeOperation="screen",i.globalAlpha=T.power*.92;for(let G of[-1,1]){i.save(),i.translate(G*T.offset*he,Fe+T.drop*he),i.rotate(-G*.42),i.scale(he*.12,he*.38);let xe=G<0?"#14dcff":"#f32bff",Te=i.createRadialGradient(0,0,0,0,0,1);Te.addColorStop(0,"#fffbef"),Te.addColorStop(.14,xe),Te.addColorStop(.5,xe+"80"),Te.addColorStop(1,xe+"00"),i.fillStyle=Te,i.fillRect(-1,-1,2,2),i.restore()}}i.restore(),i.save(),i.translate(we+D.direction*D.exit*he*.78,Le-D.exit*he*.62),i.rotate(Ke+D.direction*D.exit*.26);let U=Ic*3,N=Ye*Pe,j=he/U;for(let G=0;G<U;G++){let xe=(G+.5)/U,{offset:Te,rise:ze,sin:Ge,cos:lt}=ju(xe,D);i.save(),i.transform(lt,Ge,-Ge,lt,(xe-.5+Te)*he,(Ye-.5)*Pe-ze*he);let Ze=-j/2,qe=j+.45;i.drawImage(K,G*K.width/U,0,K.width/U,Q,Ze,-N,qe,N),ze>0&&(i.fillStyle=`rgba(29, 15, 56, ${.38*Math.abs(Ge)})`,i.fillRect(Ze,-N,qe,N),i.fillStyle=jt,i.fillRect(Ze,0,qe,.6+Math.abs(Ge)*.9)),i.restore()}i.restore()}function oe(K,we,Le){i.beginPath(),K.forEach(([he,Pe],Ke)=>Ke?i.lineTo(he,Pe):i.moveTo(he,Pe)),i.closePath(),i.fillStyle=we,i.fill(),Le&&(i.strokeStyle=Le,i.lineWidth=1.5,i.stroke())}function Je(K,we){oe([[K*.08,we*.74],[K*.88,we*.69],[K*.98,we*.87],[K*.16,we*.94]],$s,Et),oe([[K*.16,we*.94],[K*.98,we*.87],[K*.98,we*.89],[K*.16,we*.96]],Vn),oe([[K*.18,we*.9],[K*.71,we*.86],[K*.7,we*.865],[K*.18,we*.906]],Yt)}function He(K,we,Le,he,Pe,Ke=0){for(let D=0;D<2;D++){let H=Le*(1-D*.1),Q=he,ue=we-D*Q*.68,be=[[K-H/2,ue],[K+H*.37,ue+Q*.14],[K+H/2,ue-Q*.56],[K-H*.38,ue-Q*.67]];if(oe(be,"#3a3058"),D===1&&Ke>0){i.save(),i.globalAlpha=Ke*.19;let Fe=i.createLinearGradient(K,ue-Q*.67,K,ue+Q*.14);Fe.addColorStop(0,"transparent"),Fe.addColorStop(.82,Pe),oe(be,Fe),i.restore()}oe([[K-H/2,ue],[K+H*.37,ue+Q*.14],[K+H*.37,ue+Q*.64],[K-H/2,ue+Q*.48]],$s),oe([[K+H*.37,ue+Q*.14],[K+H/2,ue-Q*.56],[K+H/2,ue-Q*.05],[K+H*.37,ue+Q*.64]],Vn)}}function nt(K,we,Le){i.save(),i.translate(K,we),i.scale(Le,Le),i.rotate(-sn.roll),i.scale(Math.cos(sn.yaw)*sn.widthScale,1);let he=i.createLinearGradient(-1,-1,1,1.3);for(let[Pe,Ke]of[[0,Ki],[.31,"#8c84a3"],[.53,"#eeeaf6"],[.81,"#817796"],[1,jt]])he.addColorStop(Pe,Ke);i.fillStyle=$s,i.fill(Se),k=new Path2D,k.addPath(Se,i.getTransform()),oe([[-.93,-1.3],[.66,-1.3],[.87,-1.1],[.87,1.12],[.66,1.32],[-.9,1.32],[-1.08,1.13],[-1.08,-1.1]],he),i.fillStyle=Vn,i.fillRect(-.91,-1.1,1.58,2.2),i.fillStyle=jt,i.save(),i.translate(-.62,.6),i.rotate(-Math.PI/2),i.font="900 .26px Arial",i.fillText("PRISM",0,0),i.restore();for(let Pe of[-.93,.72])for(let Ke of[-1.16,1.16])i.fillStyle=$s,i.beginPath(),i.arc(Pe,Ke,.044,0,vi),i.fill();for(let Pe=0;Pe<3;Pe++)i.fillStyle=Pe===2?Yt:Et,i.fillRect(.02+Pe*.15,.78,.07,.2);i.restore()}function at(K,we,Le,he,Pe,Ke,D){i.save(),i.translate(K,we),i.rotate(Pe),i.globalAlpha=Ke;let H=1-Ke;for(let Q of[-1,1])for(let ue of[-1,1]){let be=Q*Le,Fe=ue*he;i.strokeStyle=Q===ue?Yt:Et,i.lineWidth=Math.max(1.5,Le*(D?.023:.014)),i.beginPath(),i.moveTo(be*(.47+.08*H),Fe*(.46+.06*H)),i.lineTo(be*(D?.72:.61),Fe*.59),i.stroke()}i.restore()}function Ee(K,we,Le){let he=[];if(K){let Pe=cl(d,s==="binder"?Math.floor(d.length/2):0);for(let{index:Ke}of B){let D=h[Ke];!D||!u[Ke]||(he.push({card:d[Ke],sheet:u[Ke],box:D,track:Pe[Ke],mounted:s==="binder"&&Zo(Ke,d.length).mounted}),u[Ke]=null)}}ie(),L=he,m=K&&cl(we,Le)}function et(K,we){if(L.length)for(let Le of L){if(!!Le.mounted!==we)continue;let he=Bd(o,Le.track),[Pe,Ke,D,H,,Q]=Le.box;Z(Le.sheet,Pe+he.x*K,Ke-he.y*K,D,H,Q-he.roll,Le.card)}}function ut(K,we=0,Le){I("binder",Le)||(Ee(s==="binder"&&we!==M,K,Math.floor(K.length/2)),u=K.map(he=>he?e.sheet("front",he,e.tableWidth):null)),W=Le,M=we,y=-1,o=0,s="binder",d=K,B=K.map((he,Pe)=>({index:Pe,z:Zo(Pe,K.length).z})),B.push({index:-2,z:sn.z}),B.sort((he,Pe)=>he.z-Pe.z)}function mt(K,we,Le=0,he){I("carousel",he)||(Ee(s==="carousel"&&Le!==0,K,0),u=K.map(Pe=>e.sheet(n.matches?"flat-front":gn(Pe)===1||gn(Pe)===0&&Pe.isFoil?"inspect-front":"front",Pe,e.tableWidth))),W=he,s="carousel",o=0,d=K,ye.open(we,0)}let rt=!1;function it(K,we=[],Le=!1){ie(),rt=Le;let he=Number(K)||1;s="pack",o=0,q=0,u=[he,...we].map(Pe=>e.sheet("pack",{seriesId:Pe},n.matches?512:1024))}let Ye=1-gi,Mt=-.04;function J(K,we){let Le=rt?Math.min(we*.86,K*(u.length>1?.95:1.15)):Math.min(we*.77,K*(u.length>1?.79:.97));return{pw:Le*2/3,ph:Le}}function Qe(K,we){let{pitch:Le,yaw:he,roll:Pe,bob:Ke,inspection:D,free:H}=le,{pw:Q,ph:ue}=J(K,we),be=1+D*.14;return{x:K/2,y:we/2-Ke*ue/Qa,pw:Q*be*Math.cos(he),ph:ue*be*Math.cos(Le),angle:-Pe+q*H}}function ve(K,we){if(s!=="pack")return null;let{x:Le,y:he,pw:Pe,ph:Ke,angle:D}=Qe(K,we),H=(Q,ue)=>[Le+Q*Math.cos(D)-ue*Math.sin(D),he+Q*Math.sin(D)+ue*Math.cos(D)];return $u(H(-Pe/2,(Ye-.5)*Ke),H(Pe/2,(Ye-.5)*Ke),H(0,-Ke/2),H(0,Ke/2))}function Ae(K,we){ie(),s!=="shop"&&(Ne.clear(),Ne.set(K,1)),s="shop",p=K,d=we,u=we.map(({id:Le})=>e.sheet("pack",{seriesId:Le},768))}let tt=null;function $e(K,we){let Le=h[we??d.findIndex(Pe=>Pe.id===K)];if(tt=null,!Le||!["binder","carousel","reveal"].includes(s))return;let he=t.getBoundingClientRect();tt=[he.left+Le[0],he.top+Le[1],Le[2]]}function Tt(K,we=1,Le=!1,he=!1,Pe){let Ke=s==="inspect"&&d[0]?.id===K.id,D=null;he&&s==="inspect"&&t.width&&t.height&&(D=document.createElement("canvas"),D.width=t.width,D.height=t.height,D.getContext("2d").drawImage(t,0,0));let H=Ke&&K.isFoil&&!d[0]?.isFoil&&we===0;if((s==="binder"||s==="carousel")&&(ee={mode:s,sheets:u,key:W},u=[]),ie(!0),w=D,b=tt,tt=null,b){let Q=t.getBoundingClientRect();b[0]-=Q.left,b[1]-=Q.top}s="inspect",De=Le,d=[K],_=[we],o=0,u=[Pe??e.sheet("inspect-front",K,e.detailWidth),e.sheet("back",K,Math.min(e.detailWidth,2048))],!Ke||he?(l=f=0,he&&(c=0)):H&&(c=0,l=f=Math.round(l/vi)*vi)}function un(K,we,Le=[],he=!1){let Pe=s==="reveal"&&d.length===K.length&&d.every((Ke,D)=>Ke.id===K[D]?.id);ie(),s="reveal",d=K,Pe||(o=0,S=[]);for(let Ke of we)re.add(Ke);Re=he,he&&ye.open(we.at(-1)??0,0),_=Le.slice(),u=[...K.map((Ke,D)=>n.matches&&he&&!re.has(D)?null:tn(Ke)),...K.map(Ke=>e.sheet("back",Ke,e.tableWidth))]}function tn(K){let we=K.isFoil||K.didLimitBreak,Le=n.matches?we?"flat-reveal-front":"flat-front":we?"inspect-front":"front";return e.sheet(Le,K.didLimitBreak?{...K,revealInk:!0}:K,e.tableWidth)}function Ht(K,we={}){if(ie(),s="arena",ce=!!we.preview,R=!!we.homePreview,$=!!we.portraitPreview,se=we.relayFormation,o=0,d=K,v=new Set,F.clear(),g=null,x=$c(K,we),E=Ad(x,ce&&!R),V=we.compact?{pair:["player","enemy"].map(Le=>K.find(he=>he.side===Le)?.key)}:null,P.clear(),!we.preview)for(let Le of Pd(K,we.mode))zn(Le);A=al(x.find(Le=>Le.f.side==="player"),x.find(Le=>Le.f.side==="enemy")),u=x.map(({f:Le})=>e.sheet(Le.mystery?"hidden":n.matches?"flat-front":"front",Le,e.tableWidth))}function On(K){F.set(K.actor,{hp:K.actorHp,shield:K.actorShield}),F.set(K.target,{hp:K.hp,shield:K.shield}),K.ko&&v.add(K.target)}function Jn(K){V&&!se&&K.some(we=>!V.pair.includes(we))&&(V.pair=K,V.seats=null),A=al(...K.map(we=>x.find(Le=>Le.f.key===we)))}function yi(K,we){let Le=new Map;g={event:K,clock:we,backs:Le};let he=x.find(({f:D})=>D.key===K.actor),Pe=x.find(({f:D})=>D.key===K.target),Ke=new Set((K.casts||[]).filter(D=>D.gamble).map(D=>D.actor));K.ko&&Ke.add(K.target);for(let D of Ke){let H=x.findIndex(({f:ue})=>ue.key===D);if(H<0)continue;let Q=x.length+H;Le.set(D,u[Q]??=e.sheet("back",x[H].f,e.tableWidth))}Jn(K.matchupPair),K.shieldBefore!==void 0&&F.set(K.target,{...F.get(K.target),shield:K.shieldBefore}),zn(he?.f),zn(Pe?.f)}function zn(K){K?.isFoil&&!K.mystery&&!P.has(K.key)&&P.set(K.key,o)}function hi(K,we,Le,he,Pe=null,Ke=null){let D=t.width/(r?.width??K),H=K,Q=we;i.setTransform(D,0,0,D,0,0),i.imageSmoothingQuality="high",i.clearRect(0,0,t.width/D,t.height/D),r&&i.translate(r.left,r.top),o+=Le,a=he?0:o;let ue=he?1:1-Math.exp(-Le*12);if(Me+=((he?0:ke)-Me)*ue,te+=((he?0:Ce)-te)*ue,h=[],o>=Jc||he){for(let be of L)be.sheet.dispose();L=[]}if((o>=Qc||he)&&(m=!1),s==="binder"){let be=Yc(d.length),Fe=Math.min(H/be.width,Q/be.height),de=Q/2-Ko.y*Fe;He(H/2,de,Ko.width*Fe,.32*Fe),i.save(),i.translate(H/2+sn.x*Fe,de-.22*Fe),i.scale(1.3*Fe,.12*Fe);let Xe=i.createRadialGradient(0,0,0,0,0,1);Xe.addColorStop(0,"#120e2099"),Xe.addColorStop(1,"#120e2000"),i.fillStyle=Xe,i.fillRect(-1,-1,2,2),i.restore(),et(Q,!1);let T=Math.floor(d.length/2);for(let G of B)G.index!==-2&&(G.drop=m&&to(o,m[G.index]),G.z=Zo(G.index,d.length).z+Ds.z*(G.drop?.distance||0));B.sort((G,xe)=>G.z-xe.z);let U=m&&m[T]?to(o,m[T]).recoil*-.19*Fe:0,N=H/2+sn.x*Fe+Ds.x*U,j=Q/2-sn.y*Fe-Ds.y*U;for(let{index:G,drop:xe}of B){if(G===-2){nt(N,j,Fe*sn.scale),et(Q,!0);continue}let Te=Zo(G,d.length);if(xe&&!xe.visible)continue;let ze=Te.scale*(!m&&y===G&&!Te.mounted?1.075:1),Ge=(xe?.distance||0)*Fe+(Te.mounted?U:0),lt=H/2+(Te.x+(xe?.x||0))*Fe+Ds.x*Ge,Ze=Q/2-(Te.y+(xe?.y||0))*Fe-Ds.y*Ge,qe=Te.yaw+(xe?.yaw||0),_t=xe?.pitch||0,Rt=ze*Fe*1.55*Math.cos(qe),Ot=ze*Fe*2.17*Math.cos(_t),Gt=-Te.roll-(xe?.roll||0);xe?.flash>0&&at(lt,Ze,Rt,Ot,Gt,xe.flash,Te.mounted),Z(u[G],lt,Ze,Rt,Ot,Gt,d[G],null,1,qe,_t),h[G]=[lt,Ze,Rt,Ot,void 0,Gt]}}else if(s==="carousel"){et(Q,!1),ye.update(Le,he);let be=Math.min(H/Oi.width,Q/Oi.height);B=d.map((Fe,de)=>{let Xe=ye.slot(de),T=m&&to(o,m[de]);return{...Xe,index:de,drop:T,z:Xe.z+Ds.z*(T?.distance||0)}}).sort((Fe,de)=>Fe.z-de.z);for(let Fe of B){let{index:de,scale:Xe,drop:T}=Fe;if(T&&!T.visible)continue;let U=(T?.distance||0)*be,N=H/2+(Fe.x+(T?.x||0))*be+Ds.x*U,j=Q/2-(Fe.y+(T?.y||0))*be-Ds.y*U,G=Fe.yaw+Me+(T?.yaw||0),xe=te+(T?.pitch||0),Te=1.55*Xe*be*Math.cos(G),ze=2.17*Xe*be*Math.cos(xe);if(N+Te/2<0||N-Te/2>H)continue;let Ge=-Fe.roll+Me*.1-(T?.roll||0);T?.flash>0&&at(N,j,Te,ze,Ge,T.flash,de===0),Z(u[de],N,j,Te,ze,Ge,d[de],null,1,G,xe),h[de]=[N,j,Te,ze,void 0,Ge]}}else if(s==="shop"){let be=Math.min(H/9.26,Q/4.7),Fe=he?1:Le/.24;u.forEach((de,Xe)=>{let T=Zc(Xe,p-1),U=H/2+T.x*be,N=Q/2-T.y*be,{id:j,price:G}=d[Xe],xe=j===p,Te=Ho[j-1]??Yt,ze=Ct((Ne.get(j)??0)+(xe?Fe:-Fe),0,1);Ne.set(j,ze),He(U,N+1.48*be,2.14*be,.31*be,Te,ze);let Ge=U-.62*be,lt=N+1.46*be,Ze=Ge+.13*be,qe=lt+.115*be,_t=.052*be;i.save(),i.fillStyle=Ki,i.fillRect(Ge,lt,be,.23*be),i.globalAlpha=ze,i.fillStyle=Te,i.fillRect(Ge,lt,be,.23*be),i.globalAlpha=1,i.strokeStyle=Vn,i.lineWidth=Math.max(.75,.013*be),i.beginPath(),i.arc(Ze,qe,_t,0,vi),i.moveTo(Ze-_t,qe),i.lineTo(Ze+_t,qe),i.moveTo(Ze,qe-_t),i.lineTo(Ze,qe+_t),i.stroke(),i.fillStyle=Vn,i.textAlign="center",i.textBaseline="middle",i.font="900 "+Math.max(7,.145*be)+"px Consolas",i.fillText("0"+j+" / "+G,Ge+.6*be,qe,.75*be),i.restore();let Rt=(Xe+1===p?2.84:2.55)*be;Z(de,U,N,Rt*2/3,Rt,.085),h[Xe]=[U,N,Rt*2/3,Rt]})}else if(s==="inspect"){l+=(f-l)*(he?1:1-Math.exp(-Le*13));let be=(l+Me)*(Ke?.flip??1)+(Ke?.yaw??0)+Ve(ne.get(0)),Fe=c+te,de=(De?Math.min(H/Oi.width,Q/Oi.height)*2.17:Math.min(Q*.87,H*1.25))*Math.cos(te),Xe=de*(1024/1434),T=Math.cos(be);i.save();let U=b&&!he?$t(Ct(o/.32,0,1)):1;if(i.translate(b?b[0]+(H*.5-b[0])*U:H*.5,b?b[1]+(Q*.5-b[1])*U:Q*.5),b){let Ze=b[2]/Xe+(1-b[2]/Xe)*U;i.scale(Ze,Ze)}if(Ke){let Ze=1-Ke.travel;i.translate(Ke.direction*Xe*.87*Ze,0),i.rotate(-Ke.direction*.065*Ze),i.scale(1-.05*Ze,1-.05*Ze)}let N=_[0]??1,j=!he&&N>0&&N<.32?Math.sin(N*59)*(.32-N)*.075:0;i.rotate(c*.035+Me*.1+j);let G=Math.max(3,Xe*Math.abs(T)),{a:xe,b:Te,e:ze,f:Ge}=i.getTransform(),lt=Math.hypot(xe,Te)/D;if(h[0]=[ze/D,Ge/D,G*lt,de*lt,void 0,Math.atan2(Te,xe)],T>.01&&u[0].drawPaper)i.save(),i.translate(-G/2,-de/2),i.scale(G/640,de/896),u[0].drawPaper(i,Math.sin(be),Fe,a,N,ne.get(0)),i.restore();else{let Ze=u[T>=0?0:1];Z(Ze,0,0,G,de)}if(T<-.01&&(Hm(i,G,de,d[0].mystery?0:gn(d[0]),Math.sin(be),Fe*.4,a,d[0].isFoil?N:0),!d[0].mystery&&d[0].isFoil&&C(G,de,gn(d[0]),N,!1,Math.sin(be))),T>.01&&d[0].newBadge&&y0(i,G,de,a),i.restore(),w&&Ke&&Ke.travel<1){let Ze=Ke.direction*Ke.travel;i.save(),i.translate(H/2-Ze*(H*.55+Xe*.72),Q/2),i.scale(1-.12*Ke.travel,1-.03*Ke.travel),i.drawImage(w,-H/2,-Q/2,H,Q),i.restore()}else w=null}else if(s==="pack"){if(Pe?.exit===1)return;let{pw:be,ph:Fe}=J(H,Q),de=Pe?.exit??0,{x:Xe,y:T,pw:U,ph:N,angle:j}=Qe(H,Q);if(u.length>1){let{pitch:xe,yaw:Te}=le;i.save(),i.translate(Xe,T),i.rotate(j),i.scale(Math.cos(Te),Math.cos(xe));for(let ze=u.length-1;ze>0;ze--){let Ge=ze%2===1?-1:1,lt=Math.floor((ze-1)/2);Z(u[ze],Ge*be*(.32+lt*.12),Fe*(de*1.25-.025-lt*.04),be,Fe,Ge*(.21+lt*.12)+Mt+de*.27)}i.restore()}let G=il(de);if(Pe?.progress&&Pe.strength&&G){_e??=ld(n.matches),_e.paint(Pe,o,he);let xe=(Ye-.5)*N,Te=U*(Jr(Pe.rank).burst?.spread??_r);i.save(),me(Xe,T,N,j,de),i.globalAlpha=G,i.drawImage(_e.canvas,-Te/2,xe-jn*U,Te,(jn+cs)*U),i.restore()}Pe?.progress>0&&Pe.strength>0?ge(u[0].canvas,Xe,T,U,N,j,Pe,he):Z(u[0],Xe,T,U,N,j)}else if(s==="reveal"){let be=H/Q<1.1,Fe=Math.min(d.length,be?3:5),de=Math.min(H/Oi.width,Q/Oi.height),Xe=Math.min(H/(Fe+.6),Q/(be&&d.length>Fe?3.6:1.98)),T=Xe*1.5,U=he?1:$t(Ct(o/.56,0,1));Re&&ye.update(Le,he),B=d.map((N,j)=>({index:j,...Re?ye.slot(j):{}})),Re&&B.sort((N,j)=>N.z-j.z);for(let N of B){let j=N.index,G=d[j],xe=be&&j>2?1:0,Te=xe?d.length-3:Math.min(Fe,d.length),ze=Re?de*1.55*N.scale:Xe,Ge=Re?de*2.17*N.scale:T,lt=Re?0:(j%Fe-(Te-1)/2)*Xe*1.1,Ze=H/2+(Re?N.x*de:lt*U),qe=Q/2+(Re?-N.y*de:(be&&d.length>Fe?(xe-.5)*T*1.1*U:0)+T*.1*(1-U));if(Ze+ze/2<0||Ze-ze/2>H)continue;let _t=o-(S[j]??-1),Rt=he||_t>=.3?1:$t(Ct(_t/.3,0,1)),Ot=re.has(j),Gt=Ot&&Rt>=.5,yt=ne.get(j),gt=1+(yt?.depth??0)*(Re||d.length>1?.094:.16)+(yt?.push??0)*.48,Pn=Ot?Math.max(2,ze*gt*Math.abs(Math.cos(Rt*Math.PI))*Math.cos(Ve(yt))):ze,kt=_[j]??1,vt=!he&&kt>0&&kt<.32?Math.sin(kt*59)*(.32-kt)*.072:0,It=(yt?.lift??0)*Ge/2.17,st=(yt?.shake??0)*Math.sin(o*103)*ze*.36;yt?.pillar&&V5(i,Ze,qe+Ge*.55,ze,yt.t,yt.pillar,G.isMaxBreakNow,yt.compact||yt.multiCard,yt.phase==="ascend");let bn=(Re?-N.roll:be?0:(j-2)*.032)+vt;Z(u[Gt?j:j+d.length],Ze+st,qe-It,Pn,Ge*gt,bn,Gt?G:null,Gt?null:G,kt,Ve(yt),0,yt),yt&&H5(i,Ze+st,qe-It,ze,gn(G),yt),Gt&&no(G)&&(i.save(),i.translate(Ze+st,qe-It),i.rotate(bn),y0(i,Pn,Ge*gt,a),i.restore());let dt={x:H/2+lt,bottom:Re?Q/2+de*1.085:qe+T/2,width:Re?de*1.55:Xe};h[j]=[Ze+st,qe-It,ze*gt,Ge*gt,dt,bn]}}else if(s==="arena"){let gt=function(vt,It,st,bn){return Dd(Ld.map(([dt,In])=>{let Y=dt*It/2,X=In*st/2;return[(vt.a*Y+vt.c*X+vt.e)/D-(r?.left??0),(vt.b*Y+vt.d*X+vt.f)/D-(r?.top??0)]}),bn)};We.clear(),fe.clear();let be=V&&!ce?matchMedia("(orientation: portrait)").matches:H/Q<.86;V&&(!V.seats||V.portrait!==be)&&(V.portrait=be,V.seats=kd(x,V.pair,be,!ce));let Fe=V?.seats||x,de=se?.seats(Fe)??Fe,Xe=R?Rd(de.length,$):V?Id(de.length,be,!ce):{width:9.3,height:5.32},T=Math.min(H/Xe.width,Q/Xe.height),U=g?.clock.frame,N=g?.event,j=U?.t??1,G=_d(H,Q,T,r),xe=de.find(vt=>vt.f.key===N?.actor),Te=de.find(vt=>vt.f.key===N?.target),ze=g?.clock.impacted&&!N.quiet&&N.type!=="dodge",Ge={},lt={},Ze={},qe=[],_t=vt=>({x:H/2+vt.x*T,y:Q/2-vt.y*T,scale:vt.scale,roll:-vt.roll}),Rt=Te&&_t(Te),Ot=de[0]?.grounded;if(i.save(),ze&&!he){let vt=Te.x-xe.x,It=Te.y-xe.y,st=Math.hypot(vt,It)||1,bn=T*U.recoil*(N.heavy||N.ko?.085:.025);if(i.translate(vt/st*bn,-It/st*bn),U.burst&&i.translate(T*U.burst.kickX,-T*U.burst.kickY),N.heavy||N.ko||N.type==="burst"){let dt=.035*(1-U.recovery);i.translate(-H*dt/2,-Q*dt/2),i.scale(1+dt,1+dt)}}if(Ot){let vt=4.9*Ot.widthScale*T,It=Q/2-Vc(Ot,-1.8)*T,st=Q/2-Vc(Ot,1.8)*T,bn=H/2-vt,dt=H/2+vt;oe([[bn+vt*.1,It],[dt-vt*.1,It],[dt,st],[bn,st]],$s,Et),oe([[bn,st],[dt,st],[dt,st+.18*T],[bn,st+.18*T]],Vn)}else!V&&!R&&Je(H,Q);if(ce&&!V&&!R)for(let vt of de){i.save();let It=Ot?Q/2-Vc(Ot,vt.z)*T:Q*(.81-.025*vt.x/4);i.translate(H/2+vt.x*T,It),i.scale(T*vt.scale*1.12,T*vt.scale*.11);let st=i.createRadialGradient(0,0,0,0,0,1);st.addColorStop(0,"rgba(0,0,0,.25)"),st.addColorStop(.55,"rgba(0,0,0,.11)"),st.addColorStop(1,"transparent"),i.fillStyle=st,i.fillRect(-1,-1,2,2),i.restore()}let Gt=!ce&&(de.length>2||V&&be),yt=Gt&&i.getTransform(),Pn=Ot||se||R?[...de.entries()].sort((vt,It)=>vt[1].z-It[1].z):de.entries(),kt=0;for(let[vt,It]of Pn){kt++;let{f:st}=It,bn=N?.casts?.find(qt=>qt.actor===st.key),dt=N?Sd(It,xe,Te,N,U,he,G,bn):It,In=ce&&!R?Ed(o,vt,he):0,Y=!he&&bn&&Yo(U,bn),X=It===Te&&N?.ko&&U.recovery>0,pe=X?0:(dt.z-It.z)*.12,ae=dt.scale*(1+pe*.38),O=H/2+T*dt.x,Ie=Q/2-T*(dt.y+In+pe),Be=T*ae*1.55*(dt.width??1),Ue=T*ae*2.17,xt=N?.type==="burst"?(N.members||[]).indexOf(st.key):-1,ht=xt>=0&&g.clock.elapsed>=0&&j<1&&!he;if(ht){let qt=Math.sin(Math.PI*U.motionTime),rn=N.type==="burst"?xt-1:It.x<0?-1:1;O+=(H/2+rn*T*(be?.83:1.55)-O)*qt,Ie+=(Q/2-T*.4-Ie)*qt,Be+=(T*(be?.8:1.32)-Be)*qt,Ue=Be*1.4,qe[xt]={x:O,y:Ie,scale:Be/(1.55*T)}}if(It===xe&&Object.assign(Ge,{x:O,y:Ie,scale:dt.scale}),Gt)if(X||ht&&N.compactPresentation||!ht&&v.has(st.key))fe.set(st.key,{...ol(It,It.roll,It.scale,T,H,Q),width:It.scale*1.55*T,depth:kt});else{let qt=Math.abs(Math.cos(dt.roll)),rn=Math.abs(Math.sin(dt.roll)),xn=Ie+(Ue*qt+Be*rn)/2;fe.set(st.key,{x:(yt.a*O+yt.e)/D-(r?.left??0),y:(yt.d*xn+yt.f)/D-(r?.top??0),width:(Be*qt+Ue*rn)*yt.a/D,depth:kt})}if(It===Te&&(Object.assign(lt,X?Rt:{x:O,y:Ie}),X&&Object.assign(Ze,{x:O,y:Ie})),!ht&&v.has(st.key))continue;if(ce||We.set(st.key,ol(It,It.roll,It.scale,T,H,Q)),i.save(),X){let qt=Math.cos(dt.yaw),rn=Math.cos(dt.pitch),xn=qt*rn<0;i.translate(O,Ie),i.transform(qt,-Math.sin(dt.pitch)*Math.sin(dt.yaw),0,rn,0,0),i.rotate(-dt.roll),xn&&i.scale(-1,1),Gt&&(fe.get(st.key).silhouette=gt(i.getTransform(),Be,Ue,kt)),Z(xn?g.backs.get(st.key):u[vt],0,0,Be,Ue,0,xn?null:st,xn?st:null),!he&&!xn&&U.recovery<.31&&Bc(wr(i,0,0,T*ae),U.after,U.recovery),i.restore();continue}let Pt=Math.cos(dt.yaw||0),Ft=bn?.gamble&&Pt<0;if(Be*=Math.max(.016,Math.abs(Pt)),Ue*=Math.cos(dt.pitch||0),Gt){let qt=yt.translate(O,Ie).rotate(-dt.roll*180/Math.PI);fe.get(st.key).silhouette=gt(qt,Be,Ue,kt)}Z(Ft?g.backs.get(st.key):u[vt],O,Ie,Be,Ue,-dt.roll,Ft?null:st,Ft?st:null,1,dt.yaw,dt.pitch),ce&&h.push([O,Ie,Be,Ue,st.mystery?-1:vt,-dt.roll]);let ln=F.get(st.key),At=g?.clock.impacted&&It===Te,Lt=At?N.shield:g?.clock.impacted&&It===xe?N.actorShield:ln?.shield,Nt=At?N.hp:ln?.hp;i.save(),i.translate(O,Ie),i.rotate(-dt.roll);let St=At&&N.absorbed>0&&!N.shieldBroken;if(Lt>0||!he&&At&&N.shieldBroken&&U.after<.11){let qt=Lt>0?Math.max(Oc(o,he),St?1-U.after*3:0):Math.max(0,1-U.after/.11);i.save(),i.scale(Be/1.55,Ue/2.17);let rn=wr(i,0,0,1);rn(sl,"#4c6576",.04,qt*.64),rn(sl,jt,.02,qt);for(let xn of Nc)rn(xn,Mr,.032,qt);!he&&St&&U.after<.27&&pd(rn,U.after),i.restore()}ze&&It===Te&&(i.fillStyle="#fff",i.globalAlpha=N.ko?(he?.07:.3)*Math.max(0,1-U.after*12)**2:(he?.09:.52)*(1-U.after)**4,i.fillRect(-Be/2,-Ue/2,Be,Ue),i.globalAlpha=1,!he&&N.ko&&Bc(wr(i,0,0,T*ae),U.after,0)),Nt>0&&Nt<st.hp*.32&&(i.globalAlpha=.4+(At?.6*(1-U.after)**3:0),i.strokeStyle="#ff989e",i.lineWidth=Math.max(1,T*.022),i.beginPath(),i.moveTo(Be*.47,-Ue*.45),i.lineTo(Be*.27,-Ue*.31),i.lineTo(Be*.3,-Ue*.23),i.lineTo(Be*.13,-Ue*.1),i.stroke()),i.restore();let yn=o-(P.get(st.key)??-1),Tn=Y&&Y.lift>0;!Ft&&(Tn||ht||!he&&yn<.46)&&(i.save(),i.translate(O,Ie),i.rotate(-dt.roll),i.translate(-Be/2,-Ue/2),i.beginPath(),i.rect(0,0,Be,Ue),i.clip(),i.globalAlpha*=Tn?(.6+.32*Y.progress)*Y.weight:.43,Ha(i,Be,Ue,Tn?Y.sweep:ht?j:yn/.46),i.restore()),Tn&&fd(wr(i,O,Ie,T*ae,dt.roll),Y,N.type==="burst"?"burst":st.rarity,bn,N.tint,st.classId);let ks=E.get(st.key);if(N&&!Ft){let qt=yd(st,N,U,Y,g.clock.impacted),rn=g.clock.impacted&&U.after<1&&N.statusEffects?.some(xn=>xn.target===st.key&&xn.kind==="buff");i.save(),i.translate(O,Ie),i.rotate(-dt.roll),qt>0&&(H0(i,"curse",U.after,he,Be,Ue,qt*(he?.52:1),o),he||(i.save(),i.scale(Be/1.55,Ue/2.17),md(wr(i,0,0,1),o,qt),i.restore())),rn&&H0(i,"buff",U.after,he,Be,Ue),i.restore()}ks&&Zx(i,ks,O,Ie+Ue/2+T*Td,T),i.restore()}if(!V&&!R){let vt=Q/2-(Ot?1.83:de.length>6?N0:0)*T,It=A.top,st=T*(Ot?.8:de.length>6?.67:1);i.textAlign="center",i.fillStyle=Vn,i.fillRect(H/2-st*.8,vt-st*.38,st*1.6,st*.7),i.fillStyle=Et,i.fillRect(H/2-st*.8,vt-st*.38,st*1.6,st*.035),i.fillStyle=A.active?Yt:Ki,i.font="italic 900 "+st*(It==="VS"?.55:.28)+"px Arial,sans-serif",i.fillText(It,H/2,vt+.02*st,st*1.5),i.fillStyle=Yt,i.font="700 "+Math.max(9,st*.15)+"px Arial,sans-serif",i.fillText(A.bottom,H/2,vt+st*.22,st*1.5)}if(g){let vt=N.type==="dodge"?_t(zc(xe,Te,N)):lt;O5(i,Ge,vt,Rt,Ze,qe,r?.top||0,N,U,T,he,{...Te.f,scale:Te.scale}),U.burst?.opacity>0&&ry(i,H/2+T*(xe.x+Te.x)/2,Q/2-T*(xe.y+Te.y)/2,T*U.burst.width,U.burst.opacity),j>=1&&(On(N),g=null)}i.restore()}}return{clear(){ie(),s="",d=[],i.setTransform(1,0,0,1,0,0),i.clearRect(0,0,t.width,t.height)},showBinder:ut,cardFoot:K=>We.get(K),healthAnchor:K=>se?.coversHealth(K)?null:fe.get(K),plinthPosition(K,we){let Le=Yc(d.length),he=Math.min(K/Le.width,we/Le.height);return[K/2+1.45*he,we/2-(Ko.y+.12)*he]},showCarousel:mt,selectCarousel:K=>ye.select(K),dragCarousel:K=>ye.drag(K),setTilt(K,we){ke=K,Ce=we},captureInspectionOrigin:$e,showInspect:Tt,showPack:it,packSeal:ve,posePack(K){le=K},showShop:Ae,revealPack:un,showArena:Ht,attack:yi,applySnapshot:On,showMatchup:Jn,draw:hi,turnSlot(K,we){u[K]??=tn(d[K]),S[K]=we?o-.31:o,re.add(K),Re&&ye.select(K)},location(K){let we=h[K];if(!we)return null;let[Le,he,Pe,Ke,D,H]=we;return{x:Le,y:he,width:Pe,roll:H,statAnchor:D??{x:Le,bottom:he+Ke/2,width:Pe}}},revealFrame(K,we){_[K]=we?.sweep??1,we?ne.set(K,we):ne.delete(K)},setFoilSweep(K,we){_[K]=we},flip(){return f=Math.round(f/Math.PI)*Math.PI+Math.PI,Math.cos(f)<0},drag(K,we){if(s==="pack"){q=Ct(q+K*.0012+we*7e-4,-.22,.22);return}f+=K*.014,c=Ct(c+we*.012,-1,1)},pick(K,we){let Le=Pe=>Pe&&Math.abs(K-Pe[0])<Pe[2]/2&&Math.abs(we-Pe[1])<Pe[3]/2,he=Pe=>{if(!Pe)return!1;let[Ke,D,H,Q,,ue]=Pe,be=K-Ke,Fe=we-D,de=be*Math.cos(ue)+Fe*Math.sin(ue),Xe=Fe*Math.cos(ue)-be*Math.sin(ue);return Math.abs(de)<=H/2&&Math.abs(Xe)<=Q/2};if(s==="arena")return h.findLast(he)?.[4]??-1;if(s==="binder"){for(let Pe=B.length-1;Pe>=0;Pe--){let{index:Ke}=B[Pe];if(Ke===-2){if(!k)continue;let D=i.getTransform().a;i.save(),i.resetTransform();let H=i.isPointInPath(k,K*D,we*D);if(i.restore(),H)return-2;continue}if(he(h[Ke]))return Ke}return-1}if(s==="carousel"||s==="reveal"&&Re){for(let Pe=B.length-1;Pe>=0;Pe--){let{index:Ke}=B[Pe];if(Le(h[Ke]))return Ke}return-1}return h.findIndex(s==="inspect"?he:Le)},hover(K,we){return y=this.pick(K,we),y},dispose:ie,resize(K,we,Le,he,Pe=null){r=Pe,t.width=Math.max(1,(Pe?.width??K)*Le),t.height=Math.max(1,(Pe?.height??we)*Le)}}}function Qo(t,e){return new Dt({defines:{[t]:1},uniforms:{alpha:{value:1},phase:e},transparent:!0,depthWrite:!1,side:An,forceSinglePass:!0,toneMapped:!1,vertexShader:`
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
      }`})}var G5=t=>$t(Ct(t,0,1));function dy(t,e){let s=Dc/7,r=kc/9,o=new es(s*.966,r*.967,.02),a=[];for(let m=0;m<9;m++)for(let M=0;M<7;M++)a.push(M,m);o.setAttribute("cellIndex",new xo(new Float32Array(a),2));let l={value:0},c={value:1},f={value:new ct},h=document.createElement("canvas");h.width=h.height=96;let u=new ni(h),d=new tc,p;u.addEventListener("dispose",()=>{p=null});let g=new Dt({uniforms:{portrait:e.portrait,classStamp:{value:u},progress:l,direction:c,portraitTint:f,alpha:{value:1}},transparent:!0,depthWrite:!1,toneMapped:!1,vertexShader:`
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
        vec2 badgeUv=(filmUv-vec2(.045,.055))/vec2(.20,${.2*Dc/kc});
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
      }`}),v=new Ms(o,g,63);return v.frustumCulled=!1,t.add(v),(m,M,y,x)=>{if(!x?.userData.surface?.accent)return;let E=x.userData.card,A=Object.hasOwn(Ji,E?.classId)?E.classId:"ex";if(p!==A){p=A;let _=h.getContext("2d");_.clearRect(0,0,96,96),_.fillStyle="white",_.font="bold 30px sans-serif",_.textAlign="center",_.fillText(Ji[A],48,58),u.needsUpdate=!0,d.load("./assets/street/"+A+".png",S=>{if(p!==A)return;let P=96/Math.max(S.width,S.height),F=S.width*P,k=S.height*P;_.clearRect(0,0,96,96),_.drawImage(S,(96-F)/2,(96-k)/2,F,k),u.needsUpdate=!0})}y&&(c.value=y.direction),l.value=m,f.value.copy(x.userData.surface.accent.value);let b=G5((m-.36)/.64),w=y?.flip??1;v.position.set(.045*b,x.position.y,.17+.66*(1-w)),v.rotation.set(x.rotation.x,(x.rotation.y-(y?.yaw??0))*c.value,x.rotation.z*c.value)}}var py=t=>Ct(t,0,1),W5="varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}";function my(t,e,n,i,s){return Kt(t,new Zt(e,n),new Dt({uniforms:{phase:i,alpha:{value:1}},vertexShader:W5,fragmentShader:`varying vec2 vUv;uniform float phase,alpha;void main(){${s}
      #include <colorspace_fragment>
    }`,transparent:!0,depthWrite:!1,side:An,toneMapped:!1}))}function X5(){let t=[[0,.61,0],[.24,.15,0],[.15,-.4,0],[-.16,-.3,0],[-.23,.17,0]],e=[.035,.09,.16],n=[-.025,.04,-.11],i=[];for(let r=0;r<t.length;r++){let o=t[r],a=t[(r+1)%t.length];i.push(...o,...a,...e,...a,...o,...n)}let s=new Wt;return s.setAttribute("position",new wt(i,3)),s.computeVertexNormals(),s}function gy(t){let e={value:0},n=new Dt({uniforms:{phase:e,alpha:{value:1}},vertexShader:`varying vec3 nEye,eye,point;void main(){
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
    }`,transparent:!0,depthWrite:!1,side:An,toneMapped:!1}),i=X5(),s=new Ol(i,12),r=new ts({color:12119551,opacity:.65,transparent:!0,depthWrite:!1,toneMapped:!1}),o=[];for(let c=0;c<4;c++){let f=c%2?1:-1,h=c<2?1:-1,u=new Ut;t.add(u),Kt(u,i,n),u.add(new _o(s,r)),o.push({group:u,sx:f,sy:h,index:c})}let a=my(t,5.8,1.8,e,`
    vec2 p=(vUv-.5)*2.;float r=length(p);
    float t=max(phase,0.);
    float radius=.08+.84*(1.-pow(1.-clamp(t/.76,0.,1.),2.));
    float ring=exp(-pow((r-radius)/.023,2.));
    float haze=exp(-pow((r-radius)/.075,2.));
    float gate=step(0.,phase)*(1.-smoothstep(.42,.82,t));
    float side=.28+.72*abs(p.x)/max(r,.001);
    gl_FragColor=vec4(mix(vec3(.14,.36,.98),vec3(.76,.94,1.),ring),
      alpha*gate*side*(ring*.72+haze*.19));
  `);a.position.z=-.12;let l=[];for(let c=0;c<4;c++){let f=my(t,1.05,.23,e,`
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
    `);l.push(f)}return c=>{e.value=c;let f=$t(py((c+.195)/.195)),h=1-(1-py(c))**3;for(let{group:u,sx:d,sy:p,index:g}of o){let v=c<0?.19*(1-f):h;u.position.set(d*(.31+v*.99),p*(.43+v*.81),.2+h*(.48+g*.035)),u.rotation.set(p*(.11+h*.98),d*(.15+h*1.24),-d*p*(.62+h*(.64+g*.09)));let m=l[g];m.position.set(d*(.24+h*.49),p*(.29+h*.43),.3),m.rotation.z=Math.atan2(p*.81,d*.99),m.scale.x=.54+h*.56}}}var xy=.2,q5=.05,Z0=.36,io=.16,fl=.035,vy=xy+q5,xi=t=>Ct(t,0,1),Q0=t=>t>=-1e-6;function yy(t,e,n){let i=t.elapsed,s=i===null?0:i+Math.min(e,.08),r=vy+io;i<r&&s>=r+fl&&(s=r),t.elapsed=s;let o=n?1:$t(xi(s/xy)),a=n?Z0:Math.max(0,s-vy),l=s-r,c=$t(xi((a-io-fl)/(Z0-io-fl))),f;return a<=.085?f=Math.PI+.15*$t(a/.085):a<io?f=wn(Math.PI+.15,Math.PI/2,$t((a-.085)/(io-.085))):a<=io+fl?f=Math.PI/2:a<.305?f=wn(Math.PI/2,-.12,1-(1-xi((a-io-fl)/(.305-io-fl)))**2):f=wn(-.12,0,$t(xi((a-.305)/(Z0-.305)))),{direction:t.direction,travel:o,flip:c,edgeAge:l,yaw:t.direction*(f+.23*(1-o)),light:n?0:(1-c)*xi(s/.07)}}function j0(t,e,n,i=0){let s=[],r=[],o=n.map(l=>new ct(l));t.forEach((l,c)=>{let f=t[(c+1)%t.length];s.push(...l,0,...f,0,...e);for(let h=0;h<3;h++)r.push(...o[c%o.length].toArray());if(i){s.push(...f,0,...l,0,...l,-i,...l,-i,...f,-i,...f,0);for(let h=0;h<6;h++)r.push(...o[c%o.length].toArray())}});let a=new Wt;return a.setAttribute("position",new wt(s,3)),a.setAttribute("color",new wt(r,3)),a.computeVertexNormals(),a}var Y5="varying vec2 vUv; void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}";function Vd(t,e,n,i,s,r){let o=new Dt({vertexShader:Y5,fragmentShader:`varying vec2 vUv;uniform vec3 dye;uniform float alpha;uniform float phase;
      void main(){${i}
      #include <colorspace_fragment>
      }`,uniforms:{dye:{value:new ct(s)},alpha:{value:1},phase:r??{value:0}},transparent:!0,depthWrite:!1,side:An,toneMapped:!1});return Kt(t,new Zt(e,n),o)}function $5(t){let e=`
    vec2 p=abs(vUv-.5)*vec2(1.,1.4);
    float edge=max(max(p.x-.485,p.y-.684),(p.x+p.y-1.13)*.707);
    float line=1.-smoothstep(.005,.013,min(abs(edge),abs(edge+.030)));
    float dotDist=length(fract(vUv*vec2(41.,57.))-.5);
    float dots=(1.-smoothstep(.15,.26,dotDist))*(1.-smoothstep(.0,.16,-edge));
    gl_FragColor=vec4(dye,alpha*max(line,dots*.85)*(1.-smoothstep(0.,.014,edge)));`,n=Vd(t,1.55,2.17,e,1644830),i=Vd(t,1.55,2.17,e,16382194);return s=>{let r=.39*(1-$t(xi(s/.76)));n.position.set(-r,r*.2,-.1),i.position.set(r,-r*.2,-.06),n.rotation.z=r*.1,i.rotation.z=-n.rotation.z}}function K5(t,e){let n=Vd(t,3.6,3.6,`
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
    gl_FragColor=vec4(pigment,alpha*min(.94,marks+.38*band+.19*haze+.28*glow));`,16308139,e);return n.material.userData.afterglow=!0,n.position.z=-.51,n}function Z5(t,e){let i=new Ms(new Vs(1),Qo("CHAMPAGNE",e),24),s=new Dn;return i.instanceMatrix.setUsage(dr),i.frustumCulled=!1,i.position.z=.32,t.add(i),r=>{for(let o=0;o<24;o++){let a=o%2?1:-1,l=(o*47+11)%101/101,c=(o*31+7)%97/97,f=xi((r-l*.15)/(.72+c*.22)),h=1-(1-f)**2,u=.001+(.024+.037*l)*Math.sin(Math.PI*f)**.65;s.position.set(a*(.11+l*.29+h*(.57+l*1.2)),(c-.5)*(1.25+h*1.62)-.2*f*f,-.21+h*(.4+c*.75)),s.rotation.set(l*5+f*3,c*8-f*4,-a*(.62+l+f)),s.scale.set(u*.48,u*(1.1+l),u*.3),s.updateMatrix(),i.setMatrixAt(o,s.matrix)}i.instanceMatrix.needsUpdate=!0}}function j5(t){let e=[[[0,.94],[.59,.83],[.75,.52],[.14,.34],[-.06,.48]],[[-.06,.48],[.14,.34],[.75,.52],[.67,-.1],[.09,-.16]],[[.09,-.16],[.67,-.1],[.48,-.58],[-.045,-.42]],[[-.045,-.42],[.48,-.58],[0,-1.01],[.055,-.71]]],n={value:0},i=K5(t,n),s=Z5(t,n),r=[],o=Qo("AMETHYST",n),a=Qo("CHAMPAGNE",n),l=Qo("ENGRAVED_LINER",n),c=new ts({color:16768931,transparent:!0,opacity:.42,depthWrite:!1});for(let f of[-1,1]){let h=new Ut,u=new Ut;t.add(u,h);for(let[v,m]of e.entries()){let M=m.map(([w,_])=>[w>.2?f*w:w,_]),y=[f*(v===3?.14:.29),[.67,.14,-.36,-.72][v],.14],E=j0(M,y,[3479364,8603015,5056606,12159910,2693174],.085);Kt(h,E,o),Kt(u,E,l);let A=M.map(([w,_])=>new z(w,_,.012)),b=new Fl(new Wt().setFromPoints(A),c);h.add(b)}let d=[[0,.94],[.59,.83],[.75,.52],[.67,-.1],[.48,-.58],[0,-1.01]];for(let v=1;v<d.length;v++){let[m,M]=[d[v-1],d[v]].map(([x,E])=>[f*x,E]),y=([x,E])=>[x*.92,E*.94];Kt(h,j0([m,M,y(M),y(m)],[(m[0]+M[0])*.482,(m[1]+M[1])*.485,.045],[16773067,12294503,16771270,14859659]),a,0,0,.075)}let p=[[0,.94],[-.06,.48],[.14,.34],[.09,-.16],[-.045,-.42],[.055,-.71],[0,-1.01]],g=new Xi(p.map(([v,m])=>new Oe(v,m)));for(let[v,m]of p.slice().reverse())g.lineTo(v+f*.028,m);Kt(h,new Zl(g),a,0,0,.115),r.push({wing:h,liner:u,side:f})}return(f,h)=>{n.value=f+.2*h,i.scale.setScalar(.91+.29*$t(f)),i.rotation.z=f*.24+h*.08,s(f);let u=1-(1-f)**3;for(let{wing:d,liner:p,side:g}of r){d.position.set(g*(.075+1.5*u),.1*u,-.18+.5*u),d.rotation.set(.08*u,g*(.08+.99*u),-g*.18*u),d.scale.setScalar(1.08+.2*u);let v=$t(xi((f-.05)/.82));p.position.set(g*(.07+1.32*v),-.06*v,-.35-.24*v),p.rotation.set(-.13*v,g*(.08+.73*v),g*.12*v),p.scale.setScalar(1.02+.18*v)}}}function J5(t,e){let n=new Ut,i=[];t.add(n);let s={value:0},r=Qo("OPAL",s);e.jewel=n,r.uniforms.backdrop=e.backdrop;let o=[[0,1.08],[.82,0],[0,-1.08],[-.82,0]],a=[16754136,8975610,16770212,12297215];o.forEach((l,c)=>{let f=o[(c+1)%4],h=([u,d])=>[u*.82,d*.82];Kt(n,j0([l,f,h(f),h(l)],[(l[0]+f[0])*.455,(l[1]+f[1])*.455,.13],[a[c],16776433,a[(c+1)%4],15329275],.065),r)});for(let l=0;l<2;l++){let c=new Ut;t.add(c);let f=.88-l*.12,[h,u,d]=["STAR_ORBIT","ORBIT_HALO","ORBIT_STAR"].map(g=>{let v=Qo(g,s);return v.uniforms.nearRing={value:l},v.userData.afterglow=!0,v.side=xs,v});Kt(c,new kr(f,.015,12,80),h),Kt(c,new kr(f,.034,12,80),u);let p=new Vs(.062);for(let g=0;g<8;g++){let v=vi*g/8,m=Kt(c,p,d,Math.cos(v)*f,Math.sin(v)*f);m.scale.set(.68,1.65,.6),m.rotation.z=v-Math.PI/2}i.push(c)}return(l,c)=>{s.value=l+.2*c;let f=1-(1-l)**2;n.position.z=.26+9.6*f,n.scale.setScalar(.87+.39*f),n.rotation.set(.16*(1-f),-.26*(1-f),.1*f),i[0].position.set(-.075*f,.04*f,-.44-.88*f),i[1].position.set(.095*f,-.035*f,.12+1.58*f),i[0].rotation.set(.17+.54*l,.19+.5*l,1.7*l+.24*c),i[1].rotation.set(-.45-.4*l,1.12-.63*l,-1.85*l-.3*c);for(let h of i)h.scale.setScalar(1.05+.53*f)}}var Q5=[$5,gy,dy,j5,J5],J0=1.2,e4=[.17,.36,.44/J0,.395,.4];function _y(t){let e=new Map,n={jewel:null,backdrop:{value:null},portrait:{value:null}},i=new Oe,s=null,r=null,o=null,a=0,l=0;function c(h){r&&(r.root.visible=!1),n.portrait.value=null,r=h,r&&r.root.position.set(0,0,0),o=null,a=0,l=-1/0}let f=()=>c(null);return{select(h){if(!e.has(h)){let d=new Ut,p=new Ut;d.add(p);let g=Q5[h](p,n),v=new Map;p.traverse(S=>{S.material&&v.set(S.material,S.material.opacity)});let m=Vd(d,.24,2.52,`
          vec2 d=abs(vUv-.5)*2.;
          float glow=exp(-d.x*5.)*(1.-smoothstep(.60,1.,d.y));
          gl_FragColor=vec4(mix(dye,vec3(1.),exp(-d.x*17.)),alpha*glow);`,[16250348,10214911,13817850,16768938,12057343][h]);m.material.opacity=h===1?.86:1,d.visible=!1,t.add(d);let M=e4[h],y=h>=3,x=h===4,E=h===2,A=h===1,b=A?.07:E?.065/J0:0,w=x?.16:E?.1/J0:b?.1:0,_=x?.78:h===3?.42:A?.3:M/2;e.set(h,{root:d,burst:p,blade:m,pose:g,materials:v,motionTime:M,fadeTime:_,highTier:y,opal:x,flipScreen:E,thunder:A,leadTime:b,handoffTime:w})}let u=e.get(h);r?.handoffTime&&r.root.visible&&r.burst.visible?o=u:c(u)},draw(h,u,d,p,g){if(!r)return;if(d){f();return}let v=1;o&&(a+=Math.min(u,.05),a>=r.handoffTime||!h||h.edgeAge>=-.075?c(o):(v=1-$t(a/r.handoffTime),r.leadTime&&p&&r.root.position.copy(p.position),h=null));let{root:m,burst:M,blade:y,pose:x,materials:E,motionTime:A,fadeTime:b,highTier:w,opal:_,flipScreen:S,thunder:P,leadTime:F}=r;l=h?h.edgeAge:l+(w||P?Math.min(u,.05):u);let k=xi((l-A/2)/b);if(k===1||!h&&l<0){c(o);return}if(m.visible=l>=-.075,!m.visible)return;h&&(m.scale.x=h.direction);let L=(_||P)&&k>0?1-.5*(1-k)**(2*b/A):xi(l/A);if(M.visible=Q0(l+F),M.visible){S&&(o?p?.userData.surface?.subject?.value!==n.portrait.value&&(n.portrait.value=null):n.portrait.value=g?.userData.surface?.subject?.value??null,M.visible=!!n.portrait.value),(!o||_)&&x(l<0?l/A:L,$t(k),h,g);let W=1-$t(k),ee=_?1-$t(xi((l-.08)/.38)):w?1-$t(xi(k/.8)):W;n.jewel?.parent===M&&(n.jewel.visible=ee>0);let q=F&&l<0?$t(xi(1+l/F)):1;for(let[le,_e]of E){let Se=q*v*(le.userData.afterglow?W:ee);le.isShaderMaterial?le.uniforms.alpha.value=Se:le.opacity=_e*Se}}let B=h?h.yaw*h.direction:0;return y.position.set(l<0?-.76*Math.cos(B):0,0,.85),y.scale.set(.22+.96*(1-xi(Math.abs(l)/.075)),1,1),y.material.uniforms.alpha.value=y.material.opacity*v*(l<0?xi(1+l/.075):1-xi(l/.083)),y.visible=y.material.uniforms.alpha.value>0,!0},captureRefraction(h,u,d){if(!r?.root.visible||!r.burst.visible||!n.jewel?.visible||n.jewel.parent!==r.burst)return;h.getDrawingBufferSize(i);let p=Math.min(.5,1024/Math.max(i.x,i.y)),g=Math.max(1,Math.round(i.x*p)),v=Math.max(1,Math.round(i.y*p));s?s.setSize(g,v):(s=new Xn(g,v,{colorSpace:lr}),n.backdrop.value=s.texture);let m=h.getRenderTarget(),M=h.shadowMap.autoUpdate;n.jewel.visible=!1;try{h.shadowMap.autoUpdate=!1,h.setRenderTarget(s),h.render(u,d)}finally{h.setRenderTarget(m),h.shadowMap.autoUpdate=M,n.jewel.visible=!0}},dispose(){f(),n.backdrop.value=null,s?.dispose();for(let{root:h}of e.values())h.removeFromParent(),jr(h);e.clear()},stop:f}}var by=`varying vec2 vUv;
void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,so=t=>Math.min(1,Math.max(0,t)),eg=[16730298,12827903,16767849,11497983,16514303],Sy=[Yt,16774607,16768666,16777202,12888063],Un=new Dn,My=[16770637,13434624,16054015,9395455];function t4(t,e){let n=20+e*3,i=t(new Vs(1),new Qt({transparent:!0,depthWrite:!1}),n);for(let r=0;r<n;r++)i.setColorAt(r,new ct(My[r%My.length]));let s=t(new Zt(1.72,2.4),new Dt({vertexShader:by,uniforms:{progress:{value:0}},transparent:!0,depthWrite:!1,fragmentShader:`varying vec2 vUv;uniform float progress;
    void main(){
      vec2 p=abs(vUv-.5);
      float chamfer=max(max(p.x,p.y),.57*(p.x+p.y));
      float ink=1.-smoothstep(.003,.013,abs(chamfer-.443));
      float violet=1.-smoothstep(.003,.011,abs(chamfer-.474));
      float screen=1.-smoothstep(.11,.25,length(fract(vUv*vec2(41.,57.))-.5));
      float halo=screen*(1.-smoothstep(.38,.69,length(p)))*.40;
      gl_FragColor=vec4(mix(vec3(1.,.9,.23),vec3(.56,.36,1.),violet),
        (ink+violet*.82+halo)*(1.-progress));
    }`}));return s.position.z=-.1,(r,o,a,l)=>{let c=so((r-.05)/.5);s.visible=c>0&&c<1,s.scale.setScalar(l?.87+.08*Math.sqrt(c):.96+.61*Math.sqrt(c)),s.material.uniforms.progress.value=c;let f=so((r-.035)/.65);i.visible=f>0&&f<1,i.material.opacity=Math.sin(f*Math.PI)**.65;for(let h=0;i.visible&&h<n;h++){let u=h*2.39996,d=h*37%101/101,p=.64+Math.sqrt(f)*(.43+d*.72),g=l?.39+.37*Math.sqrt(f)*(.65+.35*d):p;Un.position.set(Math.cos(u)*g,Math.sin(u)*g*1.3,.1+d*.52*f);let v=.028+d*.042;Un.scale.set(v,v*(h%3===0?2.8:1.2),v),Un.rotation.set(u,u+f*4,u+f*3),Un.updateMatrix(),i.setMatrixAt(h,Un.matrix)}i.instanceMatrix.needsUpdate=i.visible}}function n4(t,e){let n=W0(t,e,{smoke:!1}),i=24,s=t(new Vs(.055),new Qt({transparent:!0,depthWrite:!1}),i);for(let r=0;r<i;r++)s.setColorAt(r,new ct((r%2?eg:Sy)[r%5]));return(r,o,a,l)=>{let c=.28*so(r/.92);n.draw(c,Nd(c,e),a,l),s.material.opacity=so(r/.19)*so((.92-r)/.14);for(let f=0;f<i;f++){let h=f/i,u=h*Math.PI*6+r*8,d=(.62+h*.65)*(1-.46*r);Un.position.set(d*Math.cos(u)*(l?.55:1),jo+h*(1.7+r),d*Math.sin(u)),Un.rotation.set(u,h,u),Un.scale.setScalar(.6+h),Un.updateMatrix(),s.setMatrixAt(f,Un.matrix)}s.instanceMatrix.needsUpdate=!0}}var i4=`varying vec2 vUv;uniform float burst;
void main(){
  vec2 p=vUv-.5; float r=length(p),a=atan(p.y,p.x);
  float wave=exp(-abs(r-mix(.04,.48,burst))*73.);
  float fresnel=pow(abs(cos(a*2.+burst*3.)),4.);
  float cross=pow(abs(cos(2.*(a-.12))),26.)*exp(-r*6.);
  float pin=exp(-r*26.);
  vec3 ink=.64+.36*cos(vec3(0.,2.1,4.2)+a*1.55+r*14.+burst*3.);
  float aOut=(wave*(.48+.52*fresnel)+.84*cross+.5*pin)*sin(3.14159*burst);
  gl_FragColor=vec4(mix(ink,vec3(1.,.98,1.),clamp(cross+pin,0.,1.))*1.32,aOut);
}`;function Hd(t,e,n,{smoke:i=!0}={}){if(t==="double"){let m=new Ut,M=Hd("ascend",e,n,{smoke:!1}),y=Hd("foil",!1,n);return m.add(M.root,y.root),{root:m,draw(x,E,A,b){M.draw(x,E,A,b),y.draw(x+.15,E,A,b)},dispose(){M.dispose(),y.dispose(),m.removeFromParent()}}}let s=new Ut,r=[];function o(m,M,y){let x=y?new Ms(m,M,y):new nn(m,M);return x.frustumCulled=!1,s.add(x),r.push(()=>{y&&x.dispose(),m.dispose(),M.dispose()}),x}let a=m=>({root:s,draw:m,dispose(){s.removeFromParent();for(let M of r)M();s.clear()}});if(t==="new")return a(t4(o,n));if(t==="cutin")return a(n4(o,e));let l=t==="foil",c=l?32:e?30:26,f=l?eg:Sy,h=o(l?new Vs(1):new Nl(1,2,3),new bi({metalness:l?.78:.24,roughness:.21,emissive:l?4469317:6837777,transparent:!0,depthWrite:!1}),c);for(let m=0;m<c;m++)h.setColorAt(m,new ct(f[m%f.length]).multiplyScalar(1.45));let u=l?[]:[16767570,9395455].map(m=>o(new Kl(.959,1,4),new Qt({color:m,transparent:!0,depthWrite:!1,side:An}))),d,p,g;if(l){g=o(new Zt(3.42,3.42),new Dt({vertexShader:by,fragmentShader:i4,uniforms:{burst:{value:0}},transparent:!0,depthWrite:!1})),g.position.z=.28;let m=new Ea([new z(-.5,-.46,0),new z(-.22,-.08,.14),new z(.24,.14,.03),new z(.59,.53,-.04)]);p=o(new jl(m,14,.014,3,!1),new Qt({transparent:!0,depthWrite:!1}),6);for(let M=0;M<6;M++)p.setColorAt(M,new ct(eg[M%5]).multiplyScalar(1.8))}else d=W0(o,e,{smoke:i});function v(m,M,y,x){let E=so(l?(m-.22)/1.34:(m-.31)/.64);h.visible=E>0&&E<1,h.material.opacity=Math.min(1,E*12,(1-E)*5);for(let A=0;h.visible&&A<c;A++){let b=A*2.39996,w=A*37%101/101,_=A%2?1:-1;if(l){let P=_*(.24+w*.84)*E;Un.position.set(Math.cos(b)*(.34+E*(.34+w*.28))+P,Math.sin(b)*(.49+E*(.4+w*.3))+P,.16+E*(.21+.43*w))}else{let P=(w+E*(1.46+.57*w))%1,F=(x?.54:1)*(.74+.38*w+.13*P);Un.position.set(_*F+.045*Math.sin(b+E*10),jo+P*y*M.head,-.16+.2*Math.cos(b))}x&&l&&(Un.position.x*=.36,Un.position.y*=.6);let S=(.035+w*.054)*(x?.72:1);Un.scale.set(S*(l?1:.52),S*(l?1.7:2.3+3.2*w),S*.58),Un.rotation.set(l?b+E*4:0,b+E*6,l?b+E*2:0),Un.updateMatrix(),h.setMatrixAt(A,Un.matrix)}if(h.instanceMatrix.needsUpdate=h.visible,l){let A=so((m-.48)/.52);g.visible=A>0&&A<1,g.scale.setScalar(x?.45:1),g.material.uniforms.burst.value=A,p.visible=h.visible,p.scale.set(x?.42:1,x?.65:1,1),p.material.opacity=.82*Math.sin(E*Math.PI);for(let b=0;b<6;b++){let w=b*1.047;Un.position.set(Math.cos(w)*(.6+E*.56),Math.sin(w)*(.86+E*.63),.22),Un.rotation.set(0,w*.5,-.27+w*.16),Un.scale.setScalar(.18+.83*E),Un.updateMatrix(),p.setMatrixAt(b,Un.matrix)}p.instanceMatrix.needsUpdate=!0}else u.forEach((A,b)=>{let w=so((m-.285-b*.035)/.43);A.visible=w>0&&w<1,A.position.z=.21-b*.04,A.scale.set((1.54+b*.22)*Math.sqrt(w)+.06,(1.83+b*.25)*Math.sqrt(w)+.08,1),x&&A.scale.multiplyScalar(.42),A.material.opacity=(1-w)*.94}),d.draw(m,M,y,x)}return a(v)}var wy=t=>Math.min(1,Math.max(0,t)),s4=t=>1-(1-wy(t))**3,Ty=["#fff6ab","#ffcd43","#b56d17","#fffbea"],Ay=["#fff1ff","#c3bcff","#9957ec","#ff83cc"];function ro(t,e,n){t.beginPath(),t.moveTo(n[0],n[1]);for(let i=2;i<n.length;i+=2)t.lineTo(n[i],n[i+1]);t.closePath(),t.fillStyle=e,t.fill()}function r4(t,e){let n=t.createLinearGradient(0,-.72,.56,.69);n.addColorStop(0,e[3]),n.addColorStop(.26,e[1]),n.addColorStop(.5,e[2]),n.addColorStop(.83,e[0]),n.addColorStop(1,e[2]),ro(t,n,[0,-1,.83,-.12,0,1]);let i=t.createLinearGradient(0,-1,.83,-.12);i.addColorStop(0,e[2]),i.addColorStop(.54,e[0]),i.addColorStop(1,e[1]),ro(t,i,[0,-1,.83,-.12,.24,.05]),ro(t,e[3],[0,-1,.24,.05,0,-.12]),ro(t,e[0],[0,-.12,.24,.05,0,1]),ro(t,e[1],[.24,.05,.83,-.12,.44,.23]),ro(t,e[3],[.24,.05,.83,-.12,.31,.065]),ro(t,e[2],[0,1,.24,.05,.13,.53])}function o4(t,e,n,i,s){t.save(),t.globalAlpha=i;for(let r=0;r<s;r++){t.save(),t.rotate(r*2.39996);let o=e*(.32+n*(.78+r%5*.14)),a=e*(.12+r%4*.1),l=e*(r%3===0?.024:.008);ro(t,(r%2?Ty:Ay)[r%4],[o,0,o+a,-l,o+a*1.24,0]),t.restore()}t.restore()}function Ey(t,e){let n=e.compact||e.multiCard,i=document.createElement("div");i.className="double-reveal"+(n?" batch":""),i.setAttribute("aria-hidden","true");let s=document.createElement("canvas");i.append(s),t.append(i);let r=s.width=n?320:720,o=s.height=n?448:r,a=s.getContext("2d");function l(c,f){let h=wy((c-.32)/1.03),u=f?Math.min(f.x,t.clientWidth-f.x,r/o*f.y,r/o*(t.clientHeight-f.y)):0,d=f?Math.min(e.multiCard?f.statAnchor.width:f.width*(n?1.55:2.75),2*(u-3)):0;if(i.hidden=d<=0||h===0||h===1,i.hidden)return;i.style.left=f.x+"px",i.style.top=f.y+"px",i.style.width=d+"px",i.style.opacity=String(Math.sin(h*Math.PI)),a.clearRect(0,0,r,o),a.save(),a.translate(r*.5,o*.5);let p=Math.min(r,o)*.225,g=s4(Math.min(1,h*2.2));o4(a,p,g,1-h,n?16:36);for(let v of[-1,1]){a.save(),a.scale(v,1),a.translate(p*(.32+.38*g),p*.05);for(let m=0;m<4;m++)a.save(),a.rotate(.34+g*.44+m*.26),a.translate(p*(.08+m*.085)*g,-p*(.04+m*.085)*g),a.scale(p*(.29-m*.049),p*(.87-m*.16)),r4(a,v<0?Ty:Ay),a.restore();a.restore()}a.restore()}return{paint:l,remove:()=>i.remove()}}var Cy=t=>Math.max(0,Math.min(1,t)),zi=(t,e,n)=>Cy((t-e)/(n-e)),Qs=new Path2D;Qs.moveTo(0,134);Qs.arcTo(-94,134,-94,127,7);Qs.arcTo(-94,-134,-87,-134,7);Qs.arcTo(94,-134,94,-127,7);Qs.arcTo(94,134,87,134,7);Qs.closePath();var Gd=2*456-56+2*Math.PI*7,hl=new Path2D("M0 -1 L.16 -.19 L1 0 L.16 .19 L0 1 L-.16 .19 L-1 0 L-.16 -.19 Z"),a4=new Path2D("M-91 -97 Q-90 -121 -69 -127 L-53 -130 M-86 -130 Q-76 -127 -81 -118 Q-90 -114 -90 -104 M-88 -125 L-82 -128 L-84 -121 L-90 -119 Z M-78 -123 Q-69 -124 -63 -128"),l4=new Path2D("M-41 -132 Q-21 -133 -10 -127 L0 -134 L10 -127 Q21 -133 41 -132 M-22 -128 L-10 -125 L0 -119 L10 -125 L22 -128 M0 -132 L5 -127 L0 -122 L-5 -127 Z"),Ry=.04,ng=Ry+.26/(1.25*1.25),ta=.3,ig=.06,Py=ng+ta+ig,Iy=.045,sg=[-52,-26,0,26,52],Wd=Py+Iy*(sg.length-1)+.06,Ly=Wd+.14,tg=new Path2D("M0 -6 L5 0 L0 6 L-5 0 Z");function Dy(t){let e=(t-Py)/Iy,n=zi(t,Wd,Ly);return{charge:e,lit:Math.min(sg.length,Math.max(0,1+Math.floor(e))),burst:n,flash:Math.sin(Math.PI*n),released:t>=Wd}}var ea;function c4(){if(ea)return ea;ea=document.createElement("canvas"),ea.width=448,ea.height=616;let t=ea.getContext("2d");t.setTransform(2,0,0,2,224,308);let e=t.createLinearGradient(-80,-134,67,134);e.addColorStop(0,"#ffcc5921"),e.addColorStop(.47,"#ffdc8010"),e.addColorStop(1,"#ffc3441c"),t.fillStyle=e,t.fill(Qs),t.strokeStyle="#ffb93491",t.shadowColor="#ffae25",t.shadowBlur=17,t.lineWidth=3.4,t.stroke(Qs);let n=t.createLinearGradient(-94,-134,94,134);n.addColorStop(0,"#fffad8"),n.addColorStop(.32,"#ffe491bb"),n.addColorStop(.62,"#fffbe6"),n.addColorStop(1,"#ffe996"),t.strokeStyle=n,t.shadowColor="#ffdf76",t.shadowBlur=6,t.lineWidth=1.45,t.stroke(Qs),t.lineCap="round",t.lineJoin="round";for(let i of[-1,1]){t.save(),t.scale(1,i),t.strokeStyle="#ffe596df",t.lineWidth=1.1,t.stroke(l4);for(let s of[-1,1])t.save(),t.scale(s,1),t.strokeStyle="#fff2b3",t.lineWidth=1.45,t.stroke(a4),t.translate(-83,-123),t.scale(3,5.5),t.fillStyle="#fffbe7",t.fill(hl),t.restore();t.restore()}return ea}function ky(t){let e=document.createElement("canvas");e.className="break-drop-frame",e.setAttribute("aria-hidden","true"),e.width=448,e.height=960;let n=e.getContext("2d");n.scale(2,2);function i(c,f){n.strokeStyle=c,n.lineWidth=f,n.stroke(Qs)}function s(c,f,h){let u=h*(1-zi(f,0,.09)),d=18+108*c*c;n.save();for(let p of[.48,.22])n.save(),n.translate(0,-p*d),n.globalAlpha=u*(p>.3?.2:.4),i(p>.3?"#dbb5ff":"#ffe09a",p>.3?1.3:2.3),n.restore();n.globalAlpha=u;for(let p of[-119,123]){let g=n.createLinearGradient(0,p-d,0,p);g.addColorStop(0,"#edb5ff00"),g.addColorStop(.3,"#ffbf6530"),g.addColorStop(.78,"#ffc75bcb"),g.addColorStop(1,"#fff9cb"),n.fillStyle=g;for(let v of[-1,1])n.save(),n.scale(v,1),n.beginPath(),n.moveTo(90,p),n.quadraticCurveTo(96,p-d*.62,91,p-d),n.quadraticCurveTo(91,p-d*.43,85,p),n.fill(),n.fillRect(82,p-d*.71,1.4,d*.71),n.fillRect(96,p-d*.91,1,d*.91),n.restore()}n.restore()}function r(c,f){if(c>ta+ig)return;let u=Gd*zi(c,0,ta),d=1-zi(c,ta,ta+ig);n.save(),n.lineCap="round",n.globalAlpha=f*(1-zi(c,0,.065))*.6,i("#fff4b8",3.8),n.globalAlpha=f*d;for(let[v,m,M]of[[154,7,"#ffb73966"],[92,4.4,"#ffcf66"],[37,2.8,"#fff6bc"],[12,2,"#ffffff"]]){let y=Math.min(u,v*d);y<=0||(n.setLineDash([y,Gd-y]),n.lineDashOffset=y-u,i(M,m))}let p=Math.PI*7/2,g=87+p/2;for(let[v,m,M]of[[-91,131,254],[-91,-131,174],[91,-131,254],[91,131,174]]){let y=Math.sin(Math.PI*zi(c,ta*g/Gd,ta*g/Gd+.07));y>.001&&(n.save(),n.translate(v,m),n.scale(9*y,14*y),n.fillStyle="#fffbe5",n.fill(hl),n.restore()),g+=M+p}n.restore()}function o(c){let f=zi(c,0,.31),h=Math.sin(Math.PI*f)**.65;if(h<=.001)return;let u=127-263*(1-(1-f)**1.7),d=134-203*f**2,p=(u+d)*.5,g=n.createLinearGradient(0,u,0,d);g.addColorStop(0,"#ffffff"),g.addColorStop(.16,"#fff3a3"),g.addColorStop(.42,"#ffd451"),g.addColorStop(.76,"#e9842bc9"),g.addColorStop(1,"#bb642300");for(let v of[-1,1])n.save(),n.scale(v,1),n.globalAlpha=h,n.fillStyle=g,n.beginPath(),n.moveTo(89,d),n.bezierCurveTo(57,p+31,86,p+4,82,u),n.bezierCurveTo(100,p-2,76,p+17,91,d),n.fill(),n.strokeStyle="#fff4ba",n.lineWidth=1.7,n.beginPath(),n.moveTo(91,d),n.bezierCurveTo(64,p+24,93,p,82,u),n.stroke(),n.translate(82,u),n.scale(7+7*h,21*h),n.fillStyle="#fffbda",n.fill(hl),n.restore()}function a(c){sg.forEach((f,h)=>{n.save(),n.translate(f,134);let u=h<c.lit,d=Math.sin(Math.PI*Cy(c.charge-h));n.strokeStyle=u?"#fff2af":"#ce9bff",n.fillStyle=u?"#ffc04d":"#553579",n.lineWidth=1.35,n.fill(tg),n.stroke(tg),n.beginPath(),n.moveTo(0,-4.7),n.lineTo(3.9,0),n.lineTo(0,3.8),n.fillStyle=u?"#fffadc":"#ad82cf",n.fill(),c.flash>.001&&(n.save(),n.globalAlpha*=c.flash,n.scale(1+2.6*c.burst,1+1.65*c.burst),n.lineWidth=1.2,n.strokeStyle="#cf8cff",n.shadowColor="#a944ff",n.shadowBlur=6,n.stroke(tg),n.restore());let p=Math.max(d,c.flash);p>.001&&(n.scale(3+11*p,4+12*p),n.fillStyle="#fff8c9",n.shadowColor="#ffbe31",n.shadowBlur=7*p,n.fill(hl)),n.restore()})}function l(c,f=0,h){let u=zi(c,Ry,ng),d=c-ng,p=zi(d,0,.22),g=h?1-zi(c,Wd+.055,Ly):1-zi(d,.22,.46);if(e.hidden=c<=0||g<=0,e.hidden)return;n.clearRect(0,0,224,480),n.save();let v=-145*(1-u**2.6);n.translate(112,322+v-4*Math.sin(Math.PI*p)),n.rotate(f);let m=zi(c,0,.075)*g;if(u>0&&d<.09&&s(u,d,m),n.globalAlpha=m,n.drawImage(c4(),-112,-154,224,308),h&&a(h),d>=0){o(d),r(d,g);for(let M of[-1,1]){let y=t?15:10;for(let E=0;E<y;E++){let A=(E*37+11)%97/97,b=zi(d,A*.045,.21+A*.22);b===0||b===1||(n.save(),n.globalAlpha=g*Math.sin(Math.PI*b)**.55,n.translate(M*(88-(9+A*22)*Math.sin(b*Math.PI)),121-(35+A*115)*b*(2-b)+18*b*b),n.rotate(M*(A*3+b*5)),n.scale(2+2.4*A,4+6*A),n.fillStyle=E%4===0?"#c293ff":E%2?"#fff6c1":"#ffb330",n.fill(hl),n.restore())}let x=Math.sin(Math.PI*zi(d,0,.17));n.save(),n.globalAlpha=x,n.translate(M*81,126),n.scale(17*x,34*x),n.fillStyle="#fffbe3",n.fill(hl),n.restore()}}n.restore()}return{canvas:e,paint:l}}var ri=t=>Math.min(1,Math.max(0,t)),Xt=(t,e)=>{let n=document.createElement("div");return n.className=t,e&&(n.textContent=e),n};function Fy(t,e,n,i){let s=Xt("stat-counter"),r=Xt("stat-caption",e);i>n&&r.append(Xt("stat-gain","+"+(i-n)));let o=Xt("stat-wheels"),a=String(i).length,l=Array.from({length:a},(c,f)=>{let h=Xt("stat-digit"),u=Xt("stat-strip");return h.append(u),o.append(h),{place:10**(a-1-f),strip:u,current:null}});return s.append(r,o),t.append(s),c=>{for(let f of l){let{current:h,next:u,offset:d}=Xu(c,f.place);f.current!==h&&(f.strip.textContent=(h||"\xA0")+`
`+u,f.current=h),f.strip.style.transform="translateY("+-d+"em)"}}}function h4(t,e){let n=t.isMaxBreakNow,i=Xt("double-cutin"),s=["upper","lower"].map(o=>{let a=Xt("double-cutin-half "+o),l=Xt("double-cutin-panel"),c=Xt("double-cutin-portrait"),f=document.createElement("img"),h="./assets/series-"+t.seriesId+".webp";f.alt="",f.src=e?.(t)||h,f.addEventListener("error",()=>{f.src=h},{once:!0}),c.append(f);let u=Xt("double-cutin-copy");return u.append(Xt("double-cutin-tag",n?"JACKPOT // MAX BREAK \xD7 KIRA":"JACKPOT // DOUBLE TRIGGER"),Xt("double-cutin-title","LIMIT BREAK \xD7 KIRA FOIL"),Xt("double-cutin-subtitle",n?"\u6EE1\u7834\u8FBE\u6210 \xD7 \u9540\u5F69\u95EA\u5361":"\u754C\u9650\u7A81\u7834 \xD7 \u9540\u5F69\u95EA\u5361"),Xt("double-cutin-card",t.name),Xt("double-cutin-level","\u25C6 "+t.prevBreakLevel+" \u2192 "+t.newBreakLevel+" \u25C6")),l.append(c,u),a.append(l),i.append(a),a});function r(o,a){let c=1-(1-ri(o/.19))**3,f=ri((o-a+.3)/.3),h=1+.045*ri(o/a);i.style.opacity=String(1-f**2),i.style.setProperty("--entry-x",-120*(1-c)+"%"),i.style.setProperty("--push",String(h)),s.forEach((u,d)=>{let p=d===0?-1:1;u.style.transform="translate("+p*105*f+"%, "+p*35*f+"%)"})}return{root:i,paint:r}}function Uy(t,e){let n=new Map;function i(){let a;for(let l of n.values())l.spot?.opacity>(a?.opacity??0)&&(a=l.spot);t.classList.toggle("is-lit",!!a),a&&(t.style.setProperty("--spot-x",a.box.x+"px"),t.style.setProperty("--spot-y",a.box.y+"px"),t.style.setProperty("--spot-size",a.box.width*.82+"px"),t.style.setProperty("--spot-opacity",String(a.opacity)),t.style.setProperty("--spot-ink",a.foil?"#57478c":"#675131"))}function s(a){let l=n.get(a);l?.root?.remove(),l?.statAnchor?.remove(),l?.doubleEffect?.remove(),n.delete(a),i()}function r(a,l){let c=a.card,f=l==="double";if(s(a.index),l==="cutin"){let B=h4(c,e);a.multiCard&&B.root.classList.add("slot-cutin"),B.root.dataset.slot=a.index,t.append(B.root),n.set(a.index,B);return}if(l==="new"){let B=Xt("new-reveal"+(a.multiCard||a.compact?" batch":""));B.dataset.slot=a.index,B.hidden=!0;let W=Xt("new-seal"),ee=Xt("new-impact"),q=Xt("new-register");for(let _e=0;_e<16;_e++){let Se=Xt("new-ray");Se.style.setProperty("--angle",_e*22.5+9+"deg"),ee.append(Se)}for(let _e=0;_e<4;_e++)q.append(Xt("new-corner"));let le=Xt("new-caption","// \u9996\u6B21\u6536\u5F55");le.append(Xt("new-rank",c.rarity)),W.append(Xt("new-word","NEW!"),le),B.append(ee,q,W),t.append(B),n.set(a.index,{root:B,seal:W,rays:ee,frame:q});return}let h=l==="foil"||f,u=l==="ascend"||f,d=f?Ey(t,a):null,p=l+(a.compact||a.multiCard?" batch":""),g=Xt("reveal-card-fx "+p),v=Xt("reveal-stat-anchor "+p);g.dataset.slot=v.dataset.slot=a.index,g.hidden=!0;let m=Xt("reveal-slug"),M=Xt("reveal-title",f?"LIMIT BREAK \xD7 KIRA":h?c.didFoilUpgrade?"\u2726 FOIL UPGRADE":"\u2726 KIRA FOIL":"LIMIT BREAK"),y=Xt("reveal-subtitle",f?c.isMaxBreakNow?"\u6EE1\u7834\u8FBE\u6210 \xD7 \u9540\u5F69\u95EA\u5361":"\u754C\u9650\u7A81\u7834 \xD7 \u9540\u5F69\u95EA\u5361":h?c.didFoilUpgrade?"\u95EA\u5361\u5347\u683C":"\u9540\u5F69\u95EA\u5361":"\u754C\u9650\u7A81\u7834");m.append(M,y);let x=Xt("reveal-stat-jump"),E=Xt("reveal-register"),A=[],b=Xt("max-break-seal","\u2605 MAX LIMIT BREAK \u2605");b.hidden=!0,x.append(Xt("jump-mult",f?"\u7A81\u7834 "+c.prevBreakLevel+"\u2192"+c.newBreakLevel+" \xB7 \u95EA\u5361 \xD71.1":h?"\xD71.1":"\u5F53\u524D\u500D\u7387 \xD7"+(1+.05*c.newBreakLevel).toFixed(2)));let{fromAtk:w,fromHp:_,toAtk:S,toHp:P}=$0(c,l),F={};if(S>w||P>_){x.classList.add("has-gains");let B=Xt("stat-pair");F.atk=Fy(B,"ATK",w,S),F.hp=Fy(B,"HP",_,P),x.append(B)}let k=u?ky(c.isMaxBreakNow):null;if(u){E.append(Xt("break-counter",c.prevBreakLevel+" \u2192 "+c.newBreakLevel));for(let B=1;B<=5;B++){let W=Xt("break-gem");E.append(W),A.push(W)}m.append(b,E),g.append(k.canvas,Xt("ascend-trails"))}g.append(m),t.append(g),v.append(x),t.append(v);let L=t.getBoundingClientRect();n.set(a.index,{layerWidth:L.width,root:g,heading:m,stats:x,statAnchor:v,crown:b,chain:A,counters:F,doubleEffect:d,dropFrame:k})}function o(a,l,c){let f=n.get(a.index);if(!f)return;let{phase:h,t:u,length:d}=l,p=h==="double",g=h==="foil"||p,v=h==="ascend"||p;if(h==="cutin"){if(a.multiCard){if(f.root.hidden=!c,!c)return;f.root.style.left=c.x+"px",f.root.style.top=c.y+"px",f.root.style.width=Math.min(c.width,c.statAnchor.width)+"px"}f.paint(u,d);return}if(!f.root||!c)return;f.root.hidden=u>=d,f.doubleEffect?.paint(u,c);let{root:m,seal:M,rays:y,heading:x,stats:E,crown:A,chain:b,counters:w,statAnchor:_}=f,S=c.width,P=S*1.4;m.style.left=c.x+"px",m.style.top=c.y+"px",m.style.width=S+"px";let F=ri((d-u)/(g?.24:.17)),k=h==="new"&&["SR","SSR","UR"].includes(a.card.rarity);if(a.multiCard||(f.spot=!p&&(g||v)||k?{box:c,foil:g,opacity:ri(u/.14)*F*(k?.49:a.compact?.72:.93)}:null,i()),M){let q=ri(u/.16),le=ri((u-.16)/.16),_e=ri((u-.54)/.28)**2,Se=1+.58*(1-q)**2+.09*Math.sin(le*Math.PI)-.76*_e;M.style.left=50+(100*.11-50)*_e+"%",M.style.top=56+(100*-.005-56)*_e+"%",M.style.transform="translate(-50%,-50%) rotate("+(-16+9*q+-10*_e)+"deg) scale("+Se+")",M.style.setProperty("--register-offset",(1-q)*.09+.018*Math.sin(le*Math.PI)+"em"),M.style.setProperty("--new-glint",150-200*ri((u-.16)/.38)+"%"),f.frame.style.transform="rotate("+(-7+7*q)+"deg) scale("+(1.19-.19*q+.035*Math.sin(le*Math.PI))+")",m.style.opacity=String(ri(u/.035)*F);let Ne=ri((u-.1)/.53);y.style.transform="scale("+(.54+.75*(1-(1-Ne)**3))+")",y.style.opacity=String(ri(u/.1)*(1-Ne*Ne));return}m.style.setProperty("--head-inset",Math.max(10,115+P/2-c.y)+"px");let L=v&&a.card.isMaxBreakNow?Dy(u):null;m.style.opacity=String(L?ri((d-u)/.085):F);let B=ri((u-(p?.15:g?.49:.2))/.105);if(x.style.opacity=String(B),x.style.transform="translateX(-50%) skewX(-10deg) rotate(-3deg) translateX("+(1-B)*-22+"px)",v){if(f.dropFrame.paint(u,c.roll,L),!p&&!a.multiCard&&!a.compact&&S>185&&f.layerWidth>560){let le=c.x+S*.72+100<f.layerWidth?1:-1,_e=Math.max(110,Math.min(f.layerWidth-110,c.x+le*S*.67));x.style.left=S/2+_e-c.x+"px"}m.style.setProperty("--rise",-P*.48*l.pillar.head+"px"),m.style.setProperty("--rise-alpha",String(Math.sin(Math.PI*ri((u-.3)/.65)))),b.forEach((le,_e)=>{let Se=!L&&_e===a.card.newBreakLevel-1&&l.level<a.card.newBreakLevel,Ne=L?Math.max(L.flash,Math.sin(Math.PI*ri(L.charge-_e))):_e===l.level-1?Math.sin(Math.PI*ri((u-.49)/.19)):0;le.classList.toggle("lit",_e<(L?L.lit:l.level)),le.classList.toggle("pending",Se),le.style.setProperty("--pending",String(.42+.58*Math.abs(Math.sin(u*17)))),le.style.setProperty("--burst",String(Ne))});let q=!!L?.released;A.hidden=!q,m.classList.toggle("maxed",q),q&&A.style.setProperty("--slam",String(1+.16*L.flash))}let W=c.statAnchor;_.style.left=W.x+"px",_.style.width=W.width+"px",_.style.setProperty("--slot-bottom",W.bottom+"px"),l.statRoll&&w.atk&&(w.atk(l.statRoll.atk),w.hp(l.statRoll.hp),E.classList.toggle("landed",l.statRoll.progress===1));let ee=ri((u-(g&&!p?.37:.13))/.13);_.style.opacity=String(ee*l.statOpacity)}return{mount:r,paint:o,clear:s}}var rg=class extends Va{setSize(e,n){super.setSize(Math.max(1,Math.round(e/2)),Math.max(1,Math.round(n/2)))}};function u4(t,e,n,i,s){let r=new hu({canvas:t,context:n,alpha:!0,antialias:!0,powerPreference:"high-performance"});r.setClearColor(0,0),r.toneMapping=Ss;let o=r.capabilities.getMaxAnisotropy();e.touchStage=s,e.anisotropy=Math.min(16,o);let a=Dx(e,o);e.cardBacks=a,r.shadowMap.enabled=!i,r.shadowMap.type=lh;let l=new vo,c=new oi(26,1,.1,60);c.position.set(0,0,14),c.lookAt(0,0,0);let f=mx(r);l.environment=f.texture,l.environmentIntensity=1.05;let h=new wo(16054527,2.12);h.position.set(-3.8,5,7),h.castShadow=!i,h.shadow.mapSize.set(2048,2048),Object.assign(h.shadow.camera,{left:-6,right:6,top:5,bottom:-5}),h.shadow.bias=-7e-4,h.shadow.normalBias=.008,l.add(h);let u=new wo(14478591,1);u.position.set(4,-1,4),l.add(u);let d=new wo(16777215,1.4);d.position.set(2.5,4,-3),l.add(d),l.add(new nc(15528954,5069156,.77));let p=new Ut,g=new Ut,v=new Ut;l.add(p),p.add(g,v);let m=iy(v),M=_y(p),y,x,E,A,w=!i&&r.extensions.has("EXT_color_buffer_float")?[...n.getInternalformatParameter(n.RENDERBUFFER,n.RGBA16F,n.SAMPLES)].filter(Y=>Y>=2&&Y<=8):[];if(w.length){let Y=new Xn(1,1,{type:ki});y=new mu(r,Y),A=new gu(l,c),y.addPass(A),x=new rg(new Oe(1,1),.21,.2,1.03),Object.assign(x.blendMaterial,{blending:ch,blendSrc:Ia,blendDst:Ia,blendEquation:_s,blendSrcAlpha:fh,blendDstAlpha:Ia,blendEquationAlpha:_s}),y.addPass(x),E=new vu,E.uniforms.packOutput={value:!1},E.material.fragmentShader=E.material.fragmentShader.replace("uniform sampler2D tDiffuse;",`uniform sampler2D tDiffuse;
uniform bool packOutput;`).replace("gl_FragColor = sRGBTransferOETF( gl_FragColor );",`
        float coverage = packOutput ? gl_FragColor.a : 1.0;
        gl_FragColor.rgb = coverage * sRGBTransferOETF(vec4(gl_FragColor.rgb / max(coverage, 1e-5), 1.0)).rgb;
      `),E.needsSwap=!1,y.addPass(E)}let _=1,S=1,P=1,F=!0,k=null,L=1,B="",W=0,ee=0,q=5,le=4,_e=0,Se=0,Ne=0,We=0,fe=0,ye=0,De=null,Me=null,te=null,ke=null,Ce=null,Re=[],V=null,ce=null,R=0,$=0,se=-1,re=9,ne=null,Ve=null,ie=null,I=null,C=null,Z=null,me=0,ge=[],oe=null,Je=null,He=0,nt=0,at=!1,Ee=[],et=0,ut=new Oe,mt=new sc,rt=new Oe,it=Bn(),Ye=Bn(),Mt=zd(),J=Bn(),Qe=Bn(),ve=!1,Ae=null,tt=0,$e=0,Tt=0,un=0;function tn(Y){Y&&(Y.removeFromParent(),jr(Y))}function Ht(){On(),ne&&tn(ne.outgoing);let Y=new Ut;Y.add(...g.children),C={mode:B,root:Y,book:De,picks:Ee,key:I}}function On(){tn(C?.root),C=null}function Jn(Y,X){if(C?.mode!==Y||Y==="carousel"&&C.key!==X)return null;let pe=C;return C=null,K(Y),g.add(...pe.root.children),De=pe.book,Ee=pe.picks,pe}let yi=new Map,zn=new Set;function hi(){for(let Y of yi.values())Y.dispose();yi.clear()}function K(Y,X=!1){X||(M.stop(),t.classList.remove("inspection-strike")),(B==="binder"&&Y!=="binder"&&Y!=="carousel"||B==="carousel"&&Y==="inspect")&&Ht(),(Y==="binder"||Y==="carousel"||Y!=="inspect"&&C?.mode==="carousel")&&On(),te?.root.removeFromParent(),hi(),zn.clear(),jr(g),Ce=null,m.reset(),t.style.cursor="";let Ie=Y==="pack"||Y==="shop";h.intensity=Ie?1.26:2.12,l.environmentIntensity=Ie?.82:1.05,c.position.set(0,0,14),c.zoom=1,c.lookAt(0,0,0),B=Y,E&&(E.uniforms.packOutput.value=Y==="pack"),ee=0,et=0,De=Me=te=ke=V=ce=ne=Ve=null,Re=[],Ee=[],Qe.set(0,0,0),He=nt=0,se=-1,R=$=Ne=We=0,Y!=="inspect"&&(oe=null)}function we(Y,X){q=Y,le=X,Le()}function Le(){c.aspect=_/S;let Y=he()*(S/P);if(c.fov=2*Math.atan(Y/28)*180/Math.PI,k){let{left:X,top:pe,width:ae,height:O}=k;c.setViewOffset(_,P,-X,-pe,ae,O)}else c.clearViewOffset()}function he(){return Math.max(le,q*P/_)}function Pe(Y,X,pe,ae=0,O=null,Ie=!0){if(_=Y,P=X,S=X+2*ae,k=O,F=Ie,L=pe,r.setDrawingBufferSize(O?.width??_,O?.height??S,L),y&&Ie){r.getDrawingBufferSize(rt);let{x:Be,y:Ue}=rt,xt=Be*Ue<=175e4?8:4,ht=Math.max(Math.min(...w),...w.filter(Ft=>Ft<=xt)),Pt=y.readBuffer;Pt.samples!==ht&&(Pt.dispose(),Pt.samples=ht),y.setSize(Be,Ue)}B==="reveal"?U():B==="arena"&&Ae&&Ae.portrait!==lt()?Ze():Le()}function Ke(Y,X,pe){let ae=Y.children.map(Be=>Be.userData.card),O=cl(ae,pe?0:Math.floor(ae.length/2)),Ie=Y.children.map((Be,Ue)=>({model:Be,position:Be.position.clone(),roll:Be.rotation.z,track:O[Ue]}));return{outgoing:Y,departing:Ie,elapsed:0,tracks:cl(X,pe?0:Math.floor(X.length/2))}}function D(Y,X=0,pe){let ae=B==="binder",O=ae?Math.sign(X-me):0,Ie=ae?I:Jn("binder",pe)?.key;if(!De)K("binder"),De=ty(e,Y.slice(0,5),c.position.z),g.add(De.root);else if(O||Ie!==pe){ne&&tn(ne.outgoing);let Ue=!O&&Ie?.width===pe.width?pe.slots.map(ht=>Ie.slots.indexOf(ht)):[],xt=De.refill(Y.slice(0,5),Ue);O?ne=Ke(xt,Y,!1):(tn(xt),ne=null)}I=pe,me=X,se=-1,De.cassette.userData.index=-2,Ee=[...De.cards,...De.cassette.children.filter(Ue=>!Ue.userData.slot)];let Be=Yc(De.cards.length);we(Be.width,Be.height)}function H(Y,X,pe=0,ae){if(!Jn("carousel",ae)){if(pe&&B==="carousel"){ne&&tn(ne.outgoing);let O=new Ut;g.add(O),O.add(...Ee),ne=Ke(O,Y,!0)}else K("carousel");Ee=Y.map((O,Ie)=>{let Be=s.matches,Ue=Xo(e,O,{printWidth:e.tableWidth,fullBack:!1,flatFront:Be,deferFront:Be,compactEffects:Be?"display":void 0});return Ue.userData.index=Ie,g.add(Ue),Ue})}I=ae,Mt.open(X,0),we(Oi.width,Oi.height)}function Q(Y=1,X=[],pe=!1){K("pack"),_e=Se=0;let ae=new Ut,O=new Ut,Ie=rd(e,Y,s.matches);for(let[Ft,ln]of X.entries()){let At=rd(e,ln,s.matches),Lt=Ft%2?1:-1,Nt=Math.floor(Ft/2);At.pack.rotation.set(-.1,Lt*-.23,Lt*(-.21-Nt*.12)),At.pack.position.set(Lt*(.69+Nt*.29),Nt*.13,-.35-Ft*.08),O.add(At.pack)}ae.position.z=.24,O.position.z=-ae.position.z;let Be=ld(s.matches),Ue=new ni(Be.canvas);Ue.colorSpace=Ln,Ue.generateMipmaps=!1,Ue.minFilter=ti;let xt=new nn(new Zt(Pi*_r,Pi*(jn+cs)),new Qt({map:Ue,transparent:!0,depthWrite:!1,toneMapped:!1}));xt.visible=!1;let ht=new Pa(16777215,0,1.25),Pt=new Pa(15936511,0,1.25);xt.position.set(0,Yu+Pi*(jn-cs)/2,-.09),Ie.lower.add(xt,ht,Pt),ae.add(O,Ie.pack),Me={group:ae,background:O,...Ie,radiance:Be,mist:xt,bounce:ht,prismBounce:Pt,deformSeal:Ux(Ie.strip)},g.add(ae),we(pe?X.length?3.8:2.9:X.length?4.42:3.96,pe?4:4.22)}function ue({pitch:Y,yaw:X,roll:pe,bob:ae,inspection:O,free:Ie}){Me.group.rotation.set(Y+Se*Ie,X+_e*Ie,pe,"YXZ"),Me.group.position.y=ae,Me.pack.scale.setScalar(1+O*.14)}function be(Y,X){let pe=JSON.stringify(X.map(({id:O,price:Ie})=>[O,Ie]));if(te?.key!==pe){if(K("shop"),Z?.key!==pe){tn(Z?.root);let O=new Ut,Ie=ey(O,X,Y),Be=X.map(({id:Ue},xt)=>{let{pack:ht}=rd(e,Ue);return ht.rotation.set(-.03,-.22,-.09),ht.userData.index=xt,O.add(ht),ht});Z={key:pe,root:O,items:Be,...Ie}}te=Z,Ee=te.items,g.add(te.root),we(9.26,4.7)}te.select(Y);let ae=X.findIndex(O=>O.id===Y);for(let[O,Ie]of X.entries()){let Be=Ee[O],Ue=Zc(O,ae);Be.position.set(Ue.x,Ue.y,Ue.z),Be.scale.setScalar(Ie.id===Y?.92:.81)}}function Fe(){if(B!=="pack"||!Me)return null;let Y=Fx.map(X=>(it.fromArray(X),de(Me.pack,it)));return $u(...Y,Y[1][2]/Y[0][2])}function de(Y,X){Y.localToWorld(X).applyMatrix4(c.matrixWorldInverse);let pe=-X.z;return X.applyMatrix4(c.projectionMatrix),[(1+X.x)*_/2,(1-X.y)*S/2,pe]}function Xe(Y,X){let pe=X===void 0?Ee.find(Be=>Be.userData.card?.id===Y):Re[X];if(ie=null,!pe||!["binder","carousel","reveal"].includes(B))return;let ae=t.getBoundingClientRect(),O=pe.getWorldPosition(Bn()).project(c),Ie=pe.localToWorld(Bn(.775,0,0)).project(c);ie={x:ae.left+(O.x+1)*ae.width/2,y:ae.top+(1-O.y)*ae.height/2,width:Math.abs(Ie.x-O.x)*ae.width}}function T(Y,X=1,pe=!1,ae=!1,O){let Ie=B==="inspect"&&Y.id===oe,Be=Ie&&Je==="pending",Ue=Ie&&Y.isFoil&&!ge[0]?.isFoil&&X===0,xt=ie;ie=null;let ht=ae&&B==="inspect"?ke:null;if(ht?.removeFromParent(),K("inspect",ae||Ie&&X!==0),ae&&M.select(Y.mystery?0:gn(Y)),ht&&(Ce={model:ht,position:ht.position.clone(),yaw:ht.rotation.y,light:ht.userData.inspectionLight??0},g.add(ht),et=1),!Ie||ae){We=Ne=0;let Pt=Y.mystery||gn(Y)===2;_e=Pt?-.12:0,Se=Pt?-.06:0,ye=ae?_e:-.39,fe=ae?Se:-.12}if(Ue&&(_e=ye=Math.round(ye/vi)*vi,Se=fe=0),oe=Y.id,Je=Y.artStatus,ge=[Y],ke=Xo(e,Y,{sweep:X,frontSheet:O}),ke.userData.index=0,g.add(ke),Ee=[ke],pe?we(Oi.width,Oi.height):we(2.12,2.79),xt){let Pt=t.parentElement.getBoundingClientRect(),Ft=he()/P;Ve={source:Bn((xt.x-Pt.left-Pt.width/2)*Ft,(Pt.top+Pt.height/2-xt.y)*Ft,0),scale:xt.width*Ft/1.55}}if(Be&&Y.artStatus==="ready"){let Pt=Bn(0,.08,.25),Ft=qu[gn(Y)];m.shock(Pt,Ft,2.8),m.burst(Pt,Ft,88,1.35)}}function U(){ve?we(Oi.width,Oi.height):Re.length>3&&_/P<1.12?we(5.85,5.47):we(Math.max(3.9,Re.length*1.83),3.58)}function N(Y){let X=_/P<1.12,pe=X?3:5,ae=Math.floor(Y/pe),O=Math.min(pe,Re.length-ae*pe),Ie=Y%pe-(O-1)/2;return{x:Ie*(X?1.63:1.64),y:X&&Re.length>pe?(.5-ae)*2.38:Math.cos(Ie*.68)*.21,z:.06+Y*.014,roll:Ie*-.052}}function j(Y,X,pe=[],ae=!1){let O=B==="reveal"&&Y.length===ge.length&&Y.every((Be,Ue)=>Be.id===ge[Ue]?.id),Ie=O?Re.map(Be=>Be.rotation.y):null;K("reveal"),ge=Y;for(let Be of X)zn.add(Be);ve=ae,ae&&Mt.open(X.at(-1)??0,0),O&&(ee=1.1),Re=Y.map((Be,Ue)=>{let xt=Xo(e,Be.didLimitBreak?{...Be,revealInk:!0}:Be,{printWidth:e.tableWidth,backFacing:!0,sweep:pe[Ue]??1,deferFront:s.matches&&ae&&!zn.has(Ue),fullBack:!s.matches,flatFront:s.matches,compactEffects:s.matches?"reveal":void 0,foilCue:Js(Be)&&Be.foilRevealMode==="direct",newBadge:no(Be)});return xt.userData.index=Ue,xt.rotation.y=Ie?.[Ue]??(zn.has(Ue)?0:Math.PI),xt.userData.flipAngle=xt.rotation.y,g.add(xt),xt}),Ee=Re,U()}function G(Y,X,pe){let ae=Re[Y];if(ae?.userData.mountFront?.(),ae&&delete ae.userData.mountFront,!X&&pe&&!at&&!zn.has(Y)){let O=gn(ge[Y]),Ie=Re[Y].position;O>1&&m.shock(Ie,qu[O],2.29),m.burst(Ie,qu[O],O>1?47:18,O>1?.8:.56)}zn.add(Y),X&&Re[Y]&&(Re[Y].userData.flipAngle=0),ve&&Mt.select(Y)}function xe(Y,X){let pe=B==="inspect"?ke:Re[Y];if(!pe)return;let ae=pe.userData,O=ae.surface,Ie=X?.phase==="waiting"?null:X?.phase;if(!O)return;if((ae.reveal?.phase!==X?.phase||!X)&&(yi.get(Y)?.dispose(),yi.delete(Y),Ie)){let Pt=Hd(Ie,ae.card.isMaxBreakNow,gn(ae.card));v.add(Pt.root),yi.set(Y,Pt)}ae.reveal=X;let Be=(X?.impact??0)*(X?.multiCard?.52:1);O.flash.value=Be,O.uFusionFlash.value=Be**2;let Ue=X?.phase==="foil"||X?.phase==="double",xt=X?.statRoll?.progress??0;O.uStatPulse.value=Math.sin(Math.PI*xt)*(Ue?-1:1),O.uAscendProgress.value=X?.ascend??0,O.uNewPulse.value=X?.newPulse??0,O.uFoilSweep.value=X?.sweep??1,ae.paintFoil?.(O.uFoilSweep.value,X)}function Te(Y){let X=B==="inspect"?ke:Re[Y];if(!X)return null;let pe=X.getWorldPosition(it).project(c),ae=X.localToWorld(Ye.set(.775,0,0)).project(c),O=B==="reveal"&&!ve?N(Y):{x:0,y:0,z:0},Ie=P/he()*c.position.z/(c.position.z-O.z),Be=k?.width??_,Ue=k?.height??S;return{x:(1+pe.x)*Be/2-(k?.left??0),y:(1-pe.y)*Ue/2-(k?.top??(S-P)/2),width:Math.max(1.1*P/he(),Math.abs(ae.x-pe.x)*Be),roll:-X.rotation.z,statAnchor:{x:_/2+O.x*Ie,bottom:P/2+(1.085-O.y)*Ie,width:1.55*Ie}}}function ze(Y,X){let pe=B==="inspect"?ke:Re[Y],ae=pe?.userData.surface;ae?.uIsFoil.value&&(!at&&ae.uFoilSweep.value===0&&X>0&&X<1&&(B==="inspect"&&(nt=Math.max(nt,.022)),m.burst(pe.position,jt,19,.62,.46)),I0(pe,X))}function Ge(Y,X={}){if(K("arena"),V=ny(e,Y,X),V.relay=X.relayFormation,V.seats=V.slots,g.add(V.root),Ae=X.compact?{battle:!X.preview,pair:["player","enemy"].map(pe=>Y.find(ae=>ae.side===pe)?.key),portrait:null}:null,Ae)Ze();else if(X.homePreview){let pe=Rd(V.slots.length,X.portraitPreview);we(pe.width,pe.height)}else we(9.3,5.32),V.relay&&qe();if(Ee=[...V.entries.values()].map(pe=>pe.card),!X.preview)for(let pe of Pd(Y,X.mode))_t(V.entries.get(pe.key))}function lt(){return Ae.battle?matchMedia("(orientation: portrait)").matches:_/P<.86}function Ze(){Ae.portrait=lt();let Y=Id(V.slots.length,Ae.portrait,Ae.battle);we(Y.width,Y.height),V.seats=kd(V.slots,Ae.pair,Ae.portrait,Ae.battle);let X=V.seats[0]?.grounded;X&&(V.floor.scale.x=X.widthScale,V.floor.rotation.x=X.pitch,V.floor.position.y=X.y),qe()}function qe(){let Y=V.relay?.seats(V.seats)??V.seats;V.relayProgress=V.relay?.progress;for(let{f:X,x:pe,y:ae,z:O,roll:Ie,scale:Be,yaw:Ue,grounded:xt}of Y){let ht=V.entries.get(X.key);ht.grounded=xt,ht.home.set(pe,ae,O),ht.scale=Be,ht.angle=Ie,ht.yaw=Ue,ht.card.position.copy(ht.home),ht.card.scale.setScalar(Be),ht.card.rotation.set(-.018,Ue+(X.mystery?Math.PI:0),Ie),V.relay&&ht.shadow&&(ht.shadow.position.set(pe,-1.73+O*.11,O),ht.shadow.scale.setScalar(Be/ht.slot.scale))}}function _t({card:Y,slot:X}){X.f.mystery||!X.f.isFoil||Y.userData.foilEntered||(Y.userData.foilArrival=ee,Y.userData.foilEntered=!0)}function Rt(Y){for(let[X,pe,ae]of[[Y.actor,Y.actorHp,Y.actorShield],[Y.target,Y.hp,Y.shield]]){let O=V.entries.get(X);O&&(O.hp=pe??O.hp,O.ward.visible=ae>0,O.cracks.visible=O.hp>0&&O.hp/O.totalHp<.32)}if(Y.ko){let X=V.entries.get(Y.target);X.card.visible=!1,X.shadow&&(X.shadow.visible=!1)}}function Ot(Y){Ae&&!V.relay&&Y.some(X=>!Ae.pair.includes(X))&&(Ae.pair=Y,Ze()),V.matchup?.(...Y.map(X=>V.entries.get(X).slot))}function Gt(Y,X){let pe=V.entries.get(Y.actor),ae=V.entries.get(Y.target);Ot(Y.matchupPair),Y.shieldBefore!==void 0&&(ae.ward.visible=Y.shieldBefore>0),_t(pe),_t(ae);let O=(Y.type==="burst"?Y.members||[]:[]).map(Ue=>V.entries.get(Ue)).filter(Boolean).map(Ue=>({entry:Ue,visible:Ue.card.visible})),Ie=new Map;for(let Ue of Y.casts||[]){let xt=V.entries.get(Ue.actor);xt&&!Ie.has(xt)&&Ie.set(xt,Ue)}let Be=new Set([pe,ae,...Ie.keys()]);for(let Ue of Y.statusEffects||[]){let xt=V.entries.get(Ue.target);xt&&Be.add(xt)}ce={a:pe,b:ae,e:Y,clock:X,burstMembers:O,casters:Ie,afflicted:Be,moving:new Set([pe,ae,...Ie.keys()])}}function yt(Y,X){if(!ce)return;let{a:pe,b:ae,e:O,clock:Ie,burstMembers:Be,casters:Ue,afflicted:xt,moving:ht}=ce,Pt=Ie.frame,{t:Ft,after:ln,recoil:At,recovery:Lt,flight:Nt}=Pt,St=bt=>({...bt.home,f:bt.slot.f,roll:bt.angle,scale:bt.scale,grounded:bt.grounded??bt.slot.grounded}),yn=St(pe),Tn=St(ae),ks=_d(_,P,P/he(),k);for(let bt of ht){let dn=Ue.get(bt),kn=Sd(bt===pe?yn:bt===ae?Tn:St(bt),yn,Tn,O,Pt,X,ks,dn);if(dn){let pn=Yo(Pt,dn),_n=bt.card.userData.surface;_n.uSkillSweep.value=X?0:pn.sweep,_n.uSkillWeight.value=pn.weight,_n.uUrCharge&&(_n.uUrCharge.value=!X&&_n.uSeparateSubject.value?pn.portraitLift:0)}bt.card.position.set(kn.x,kn.y,kn.z),bt.card.rotation.z=kn.roll,bt.card.rotation.y=bt.yaw+kn.yaw,bt.card.rotation.x=-.018+kn.pitch,bt===ae&&O.ko&&bt.shadow&&Lt>0&&!X&&(bt.shadow.visible=!1),bt.card.scale.set(kn.scale*kn.width,kn.scale,kn.scale)}if(Be.length&&Ie.elapsed>=0){let bt=X?0:Math.sin(Math.PI*Pt.motionTime);Be.forEach(({entry:dn,visible:kn},pn)=>{let _n=dn.card;_n.visible=!X&&Ft<1||kn;let pl=Ae?.portrait?.83:1.55,Ny=(pn-1)*pl;ht.has(dn)||(_n.position.copy(dn.home),_n.scale.setScalar(dn.scale),_n.rotation.z=dn.angle),_n.position.set(wn(_n.position.x,Ny,bt),wn(_n.position.y,.4,bt),_n.position.z+bt*1.1),_n.scale.setScalar(wn(_n.scale.y,Ae?.portrait?.52:.85,bt)),_n.rotation.z*=1-bt,I0(_n,X?1:Ft)})}V.board.updateWorldMatrix(!0,!0),v.worldToLocal(pe.card.getWorldPosition(it)),v.worldToLocal(ae.card.getWorldPosition(Ye));let qt=Bn(Tn.x-yn.x,Tn.y-yn.y,0).normalize(),rn=O.type==="dodge",xn=O.cue==="melee"&&O.actorClass==="shielder",oo=bt=>v.worldToLocal(V.board.localToWorld(Bn(bt.x,bt.y,bt.z))),Tr=rn&&oo(zc(yn,Tn,O)),ao=Tr||Ye,ul=oo(Tn);ul.scale=ae.scale;let og=ks.top*(c.position.z-ul.z-.4)/c.position.z-.06,er=xd(it,ao,pe.scale,O.cue,ul,og),ag=Math.atan2(ao.y-er.y,ao.x-er.x),dl=it;if(!X){for(let[dn,kn]of Ue){let pn=Yo(Pt,kn);pn.lift>0&&fd(m.inkAt(null,1,0,dn.card),pn,O.type==="burst"?"burst":dn.slot.f.rarity,kn,O.tint,dn.slot.f.classId)}if(!ce.curseCharged&&pe.slot.f.classId==="ex"&&Ue.has(pe)&&Pt.castProgress>=.68&&(ce.curseCharged=!0,m.shock(it,Et,1.65*pe.scale,"diamond"),m.burst(it,Et,20,.95,1.05),m.burst(it,Hn,14,.82,.85)),Be.length&&Ie.elapsed>=0&&Ft<.7){let dn=Be.map(({entry:pn})=>v.worldToLocal(pn.card.getWorldPosition(Bn())));dl=dn.reduce((pn,_n)=>pn.add(_n),Bn()).multiplyScalar(1/dn.length),dl.y+=.28;let kn=Math.sin(Math.PI*Math.min(1,Ft/.7));dn.forEach((pn,_n)=>{let pl=Math.max(.55,Be[_n].entry.card.scale.y);gd(m.inkAt(pn,pl),(dl.x-pn.x)/pl,(dl.y-pn.y)/pl,Ft,kn,_n)})}let bt=xn?"shield":O.type!=="burst"&&["magic","phase","reflect"].includes(O.cue)&&O.cue;if(bt&&(Ft<vn||bt==="phase"&&ln<.32)){let dn=0;if(bt==="phase"){let _n=Ue.has(pe)&&Pt.castProgress>=.42?Math.sin(Math.PI/2*Math.min(1,(Pt.castProgress-.42)/.58))*.72:0;dn=Ft<vn?Math.max(_n,Ct((Ft-.02)/(fi-.02),0,1))*(1-Nt*.32):(1-ln/.32)*.68}else dn=(xn?Ct((Ft-fi)*12,0,1):.38*Pt.castProgress+.62*Pt.brace)*(1-Nt*.58);let kn=O.cue==="phase"?Math.max(.62*ae.scale,Math.min(ae.scale*1.15,(og-er.y)*2.35)):pe.scale,pn=xn?-.18*qt.x:O.cue==="magic"?ag:0;dn>.01&&hd(m.inkAt(er,kn,pn),bt,Math.max(Pt.castDrift,Math.min(1,Ft/fi)),dn)}O.type!=="burst"&&["ranged","magic","phase","reflect"].includes(O.cue)&&Ft<=vn&&m.projectile(er,ao,O.cue,Nt,O.heavy,O.cue==="phase"?ae.scale:pe.scale),!ce.launched&&Ft>=fi&&(ce.launched=!0,O.cue==="ranged"&&m.shock(er,js,.75),O.cue==="phase"&&(m.afterimage(it,pe.scale,pe.angle,Et,!0),m.shock(er,Hn,1.35*ae.scale,"diamond"),m.burst(er,Et,16,.88,-.95)),O.cue==="reflect"&&m.shock(er,Yt,1.15,"diamond")),rn&&!ce.evaded&&Ft>=.18&&(ce.evaded=!0,m.afterimage(oo(Tn),ae.scale,ae.angle,"#d4beff",!0))}if(Ie.contact){let bt=X?.9:O.ko?3.1:O.heavy?2.55:1.8,dn=O.quiet&&!(O.type==="assist"&&O.ward)?it:Ye,kn=O.cue==="status"&&O.statusEffects?.some(pn=>pn.kind==="debuff");if(O.awakening)m.shock(it,O.tint,X?1.55:4.6),X||(m.shock(it,O.edgeTint,3.2),m.burst(it,O.tint,40,1.45,1.25),O.shieldBroken&&m.shock(Ye,Mr,2.1,"diamond"));else if(O.quiet)kn?(m.shock(Ye,Et,1.65*ae.scale,"diamond"),X||(m.burst(Ye,Hn,18,.92,1.25),m.burst(Ye,Et,18,1.05,1.45))):(O.cue!=="status"||!O.statusEffects?.length)&&m.shock(dn,O.tint,bt*.78),O.cue==="heal"&&m.burst(it,Yt,X?5:20,.29,1.65);else if(rn)!X&&O.cue==="melee"&&(xn?m.shock(Tr,jt,.93,"ground"):m.slash(Tr,Math.atan2(qt.y,qt.x)+.54,jt,.72)),m.sparks(Tr,qt,jt,X?3:9,.62);else if(!X&&O.cue==="melee"&&!xn&&(m.slash(Ye,Math.atan2(qt.y,qt.x)+.54,O.tint,O.heavy?1.34:1),O.heavy&&m.slash(Ye,Math.atan2(qt.y,qt.x)-.65,O.edgeTint,1.12)),!X&&O.type==="burst"&&(m.beam(dl,Ye,fs,.69,.27),m.burst(Ye,Ii,36,1.6,.73)),m.shock(Ye,O.tint,bt*(O.cue==="ranged"||O.cue==="melee"&&!xn?.74:1),xn?"ground":O.cue==="phase"||O.cue==="reflect"?"diamond":"ring"),O.cue==="phase")m.burst(Ye,Et,X?5:22,1.05,1.25),m.burst(Ye,Hn,X?4:18,.95,1.55);else if(O.cue==="dot"||xn||O.cue==="magic"){let pn=O.dotType==="burn";m.burst(Ye,O.tint,X?5:xn||O.dotType==="mine"?42:27,xn?1.35:.86,pn?2.9:.55)}else{let pn=Math.atan2(qt.y,qt.x)+(O.cue==="melee"?.48:0),_n={x:Math.cos(pn),y:Math.sin(pn),spread:O.cue==="ranged"?.3:.75};m.sparks(Ye,_n,O.tint,X?5:O.heavy?29:24,O.cue==="ranged"||O.heavy?1.7:1.2),!X&&O.heavy&&m.sparks(Ye,_n,O.edgeTint,11,1.82)}}if(Ie.impacted){for(let bt of O.statusEffects||[]){let dn=V.entries.get(bt.target);dn&&bt.kind==="buff"&&G0(dn.card,"buff",ln,X)}pe.ward.visible=O.actorShield>0,ae.ward.visible=O.shield>0||!X&&O.shieldBroken&&ln<.11,ae.ward.material.opacity=O.shieldBroken&&!O.shield?.96*Math.max(0,1-ln/.11):Math.max(Oc(ee,X),O.absorbed>0&&!O.shieldBroken?1-ln*3:0),ae.cracks.visible=O.hp>0&&O.hp/ae.totalHp<.32}for(let bt of xt){let dn=Ue.get(bt),kn=!X&&dn&&Yo(Pt,dn),pn=O.ko&&bt===ae&&Ie.koReleased?0:yd(bt.slot.f,O,Pt,kn,Ie.impacted);(pn>0||bt.card.userData.statusInk?.curse)&&(G0(bt.card,"curse",ln,X,pn*(X?.52:1),ee),!X&&pn>0&&md(m.inkAt(null,1,0,bt.card),ee,pn))}let ef=Ie.impacted&&!O.quiet&&O.type!=="dodge",lg=ef?(1-ln)**4:0;ae.card.userData.surface.flash.value=O.ko?(X?.08:.45)*Math.max(0,1-ln*12)**2*Number(ef):lg*(X?.1:O.blocked?.28:.7),ae.cracks.material.opacity=.4+.59*lg,!X&&ef&&ln<1&&((!O.ko||!Ie.koReleased)&&vd(m.inkAt(Ye,ae.scale),O,ln,ag),O.absorbed>0&&!O.shieldBroken&&ln<.27&&pd(m.inkAt(null,1,0,ae.card),ln),O.ko&&Lt<.31&&Bc(m.inkAt(null,1,0,ae.card),ln,Lt),O.ko&&Ie.koReleased&&!ce.shattered&&(ce.shattered=!0,m.shatter(Ye,ae.slot.f),m.shock(Ye,Mr,1.42)),O.ko&&Lt>0&&Lt<.7&&(ce.trail=(ce.trail??.05)+Y,ce.trail>=.042&&(ce.trail%=.042,m.burst(Ye,cd,4,.54,-.28))));let cg=!X&&(ef||O.awakening&&Ie.impacted),By=cg?At*(xn||O.awakening?.13:O.heavy||O.ko?.085:.025):0;if(Qe.set(Tn.x-yn.x,Tn.y-yn.y,0).normalize().multiplyScalar(By),O.ko){let bt=Pt.burst;oy(V,(yn.x+Tn.x)/2,(yn.y+Tn.y)/2,Math.max(yn.z,Tn.z)+.4,bt?.width||0,bt?.opacity||0),bt&&(Qe.x+=bt.kickX,Qe.y+=bt.kickY)}He=cg&&(O.heavy||O.ko||O.type==="burst")?.035*(1-Lt):0,Ft>=1&&(Rt(O),ce=null)}function gt(Y,X){if(!ne)return;if(ne.elapsed+=Y,X||ne.elapsed>=Qc){tn(ne.outgoing),ne=null;return}let{outgoing:pe,elapsed:ae}=ne;if(pe.visible=ae<Jc,!pe.visible)return;let O=he();for(let{model:Ie,position:Be,roll:Ue,track:xt}of ne.departing){let ht=Bd(ae,xt);Ie.position.set(Be.x+ht.x*O,Be.y+ht.y*O,Be.z),Ie.rotation.z=Ue+ht.roll}}function Pn(Y,X){re+=Y;let pe=1-Math.exp(-Y*6);c.position.x=wn(c.position.x,X?0:R*.21,pe),c.position.y=wn(c.position.y,X?0:-$*.1,pe),c.lookAt(0,0,0);let ae=ne;De.cassette.rotation.z=sn.roll,De.cassette.rotation.y=sn.yaw+(X?0:R*.065),De.cassette.rotation.x=sn.pitch+(X?0:$*.04),J.set(0,0,1).applyQuaternion(De.cassette.quaternion);let O=Math.floor(De.cards.length/2),Ie=ae&&ae.tracks[O]?to(ae.elapsed,ae.tracks[O]).recoil:0;De.cassette.position.set(sn.x,sn.y+(X?0:Math.sin(W*.81)*.028),sn.z).addScaledVector(J,-.19*Ie);for(let Be of De.cards){let Ue=Be.userData,xt=Ue.slot,ht=ae&&to(ae.elapsed,ae.tracks[Ue.index]),Pt=ht?.distance||0;Be.visible=ht?.visible??!0;let Ft=Ue.index===se&&!ae?1:0;Ue.focus=wn(Ue.focus,Ft,X?1:1-Math.exp(-Y*13));let ln=Ue.focus;if(Ue.surface.flash.value=ln*(X?.15:.21+.25*Math.exp(-Math.pow(re/.24,2))),ht&&(Ue.surface.flash.value=Math.max(Ue.surface.flash.value,ht.flash*(xt.mounted?.52:.23))),xt.mounted){let Lt=De.cassette.scale;Be.position.set((ht?.x||0)/Lt.x,(ht?.y||0)/Lt.y,rl.z+Pt/Lt.z),Be.rotation.set(ht?.pitch||0,rl.yaw+(ht?.yaw||0),ht?.roll||0),ht?.landed&&!ae.flashed&&(ae.flashed=!0,Be.getWorldPosition(Ye),m.shock(Ye,Et,1.85),nt=Math.max(nt,.065));continue}let At=X?0:Math.sin(W*.85+Ue.index*.77)*.026;Be.position.set(xt.x+(ht?.x||0),xt.y+(ht?.y||0)+At+ln*.17,xt.z+ln*.46).addScaledVector(J,Pt),Be.rotation.set(-.026+ln*Ne+(ht?.pitch||0),xt.yaw+ln*We+(ht?.yaw||0),xt.roll*(1-ln*.35)+(ht?.roll||0)),Be.scale.setScalar(xt.scale*(1+ln*.075))}}function kt(Y,X,pe,ae,O=null,Ie=null){W+=pe,ee+=pe,at=ae;let Be=ae?1:1-Math.exp(-pe*12);if(tt=wn(tt,ae?0:Tt,Be),$e=wn($e,ae?0:un,Be),et=Ct(et+pe/.3,0,1),B==="pack"&&Me){Me.group.visible=O?.exit!==1;let At=O?il(O.exit):0;if(Me.mist.visible=!!(O?.strength&&O.progress&&At),Me.bounce.intensity=0,Me.prismBounce.intensity=0,Me.mist.visible){Me.radiance.paint(O,W,ae)&&(Me.mist.material.map.needsUpdate=!0),Me.mist.material.opacity=At;let Lt=Jr(O.rank);Me.mist.scale.x=(Lt.burst?.spread??_r)/_r;let Nt=O.direction*(O.progress-.5);Me.bounce.position.set((Nt-O.direction*Math.min(.1,O.progress/2))*Pi,Yu+.05,.29),Me.bounce.color.set(Lt.rim),Me.bounce.intensity=(.42+1.7*ad(O,ae))*Lt.power*O.strength*Math.min(1,O.progress*8)*At;let St=od(O,ae);if(St){let yn=St.offset*Pi,Tn=Yu-St.drop*Pi;Me.bounce.color.set(1367295),Me.bounce.position.set(-yn,Tn,.38),Me.prismBounce.position.set(yn,Tn,.38),Me.bounce.intensity=Me.prismBounce.intensity=St.power*3.2}}O?(Me.deformSeal(O),Me.strip.position.set(O.direction*O.exit*Pi*.78,O.exit*Pi*.62,O.exit*.3),Me.strip.rotation.z=-O.direction*O.exit*.26,Me.lower.position.y=-O.exit*4.4,Me.lower.rotation.z=O.exit*.27,Me.background.position.y=-O.exit*4.4):(Me.deformSeal({progress:0,direction:0,strength:0}),Me.strip.position.set(0,0,0),Me.strip.rotation.z=0,Me.lower.position.set(0,0,0),Me.lower.rotation.z=0,Me.background.position.y=0)}if(B==="inspect"&&ke){let At=ae?1:1-Math.exp(-pe*15),Lt=!ge[0]?.mystery&&gn(ge[0])>=3,Nt=Lt&&!ae?1:0;fe=wn(fe,Se+Ne+$e+Nt*.021*Math.sin(W*.54),At),ye=wn(ye,_e+We+tt+Nt*.038*Math.sin(W*.43),At);let St=Ie?.flip??1,yn=ye*St+(Ie?.yaw??0);ke.rotation.set(fe*St,yn,Lt||gn(ge[0])<2||Math.cos(yn)<0?0:.015*St),Ve||ke.scale.setScalar(1);let Tn=Ve&&!ae?$t(Ct(ee/.32,0,1)):1,ks=gn(ge[0])===0||gn(ge[0])===1&&!ge[0]?.isFoil,qt=ae||ks||ge[0]?.rarity==="SSR"||Math.cos(yn)<0?0:Math.sin(W*.8)*.013;if(Ve?(ke.position.copy(Ve.source).multiplyScalar(1-Tn),ke.position.y+=qt,ke.scale.setScalar(wn(Ve.scale,1,Tn)),Tn===1&&(Ve=null)):ke.position.set(0,qt*St,0),ke.userData.inspectionLight=Ie?.light??0,Ie){let rn=1-Ie.travel;ke.position.x=Ie.direction*1.35*rn,ke.position.z=-.72*rn,ke.rotation.z+=Ie.direction*.065*rn}if(Ce){let{model:rn,position:xn,yaw:oo,light:Tr}=Ce;if(Ie&&Ie.travel<1){let ao=Ie.direction*Ie.travel,ul=he()*_/P*.55+1.1;rn.position.copy(xn),rn.position.x-=ao*ul,rn.position.z-=Ie.travel*.35,rn.rotation.y=oo+ao*.4,rn.userData.inspectionLight=Tr*(1-Ie.travel)}else tn(rn),Ce=null}t.classList.toggle("inspection-strike",!!M.draw(Ie,pe,ae,Ce?.model,ke))}if(gt(pe,ae),B==="binder"&&De&&Pn(pe,ae),te?.update(pe,ae),B==="carousel"&&(Mt.update(pe,ae),Ee.forEach((At,Lt)=>{let Nt=Mt.slot(Lt),St=ne&&to(ne.elapsed,ne.tracks[Lt]);At.position.set(Nt.x+(St?.x||0),Nt.y+(St?.y||0),Nt.z).addScaledVector(Ds,St?.distance||0),At.visible=(St?.visible??!0)&&(!!ne||Math.abs(Nt.x)<he()*_/P/2+.79),At.visible&&At.userData.mountFront&&(At.userData.mountFront(),delete At.userData.mountFront),At.rotation.set($e+(St?.pitch||0),Nt.yaw+tt+(St?.yaw||0),Nt.roll+(St?.roll||0)),At.userData.surface&&(At.userData.surface.flash.value=(St?.flash||0)*(Lt===0?.48:.2)),Lt===0&&St?.landed&&!ne.flashed&&(ne.flashed=!0,nt=Math.max(nt,.037)),At.scale.setScalar(Nt.scale)})),B==="reveal"&&(ve&&Mt.update(pe,ae),Re.forEach((At,Lt)=>{if(ve){let St=Mt.slot(Lt);At.visible=Math.abs(St.x)<he()*_/P/2+.79,At.position.set(St.x,St.y,St.z),At.rotation.z=St.roll,At.scale.setScalar(St.scale)}else{let St=N(Lt),yn=ae?1:$t(Ct((ee-Lt*.045)/.6,0,1));At.position.set(St.x*yn,wn(-.26,St.y,yn),St.z+.4*Math.sin(yn*Math.PI)),At.rotation.z=wn(-.18,St.roll,yn)}let Nt=zn.has(Lt)?0:Math.PI;At.userData.flipAngle=wn(At.userData.flipAngle,Nt,ae?1:1-Math.exp(-pe*13)),At.rotation.y=At.userData.flipAngle,At.rotation.x=0,ve||At.scale.setScalar(1)})),B==="arena"){V.relay&&V.relayProgress!==V.relay.progress&&qe(),V.floatPreview?.(ee,ae);for(let{card:At,ward:Lt}of V.entries.values()){Lt.visible&&(Lt.material.opacity=Oc(ee,ae));let Nt=At.userData.foilArrival;if(Nt==null)continue;let St=ae?1:Ct((ee-Nt)/.46,0,1);At.userData.surface.uKiraArrival.value=St,St===1&&delete At.userData.foilArrival}yt(pe,ae)}He*=Math.exp(-pe*5),nt*=Math.exp(-pe*9);let Ue=0,xt=0,ht=0,Pt=0;for(let[At,Lt]of yi){let Nt=B==="inspect"?ke:Re[At],St=Nt.userData.reveal,{phase:yn,t:Tn,compact:ks,pillar:qt}=St,rn=B==="inspect"?1:ks||Re.length>1?.58:.8;Lt.root.position.copy(Nt.position);let xn=St.multiCard?0:St.push*rn;xn>Ue&&(Ue=xn,xt=Nt.position.x,ht=Nt.position.y),St.multiCard||(Pt=Math.max(Pt,St.shake*rn)),Nt.position.y+=St.lift*Nt.scale.y,Nt.position.z+=St.depth*rn,Nt.rotation.y+=St.rock,Nt.rotation.x-=.08*St.charge+.12*St.rock,(yn==="foil"||yn==="new")&&Lt.root.position.copy(Nt.position),Lt.root.scale.copy(Nt.scale);let oo=he()*S/P*.56,Tr=Math.max(3.8,1.32+(oo-Lt.root.position.y)/Nt.scale.y);Lt.draw(Tn,qt,St.multiCard?3.22:Tr,ks||St.multiCard)}(B==="inspect"||B==="reveal")&&(c.position.x=xt*Ue/(1+Ue),c.position.y=Ue?ht*Ue/(1+Ue):ht),c.zoom=1+He+Ue,c.updateProjectionMatrix(),p.position.x=B==="arena"?Qe.x:Math.sin(W*74)*(nt+Pt),p.position.y=B==="arena"?Qe.y:Math.cos(W*69)*(nt+Pt)*.52,g.scale.setScalar(ae?1:.979+.021*$t(et)),a.time.value=ae?0:W,kx(g,a.time.value,c);let ln=!ae&&ce?.e.ko&&ce.clock.impacted?.35+.65*Math.min(1,ce.clock.frame.recovery*2):1;m.update(pe*ln,L),M.captureRefraction(r,l,c),r.shadowMap.enabled=!i&&F,y&&F?y.render():r.render(l,c)}function vt(Y,X){if(k){let{left:O,top:Ie,width:Be,height:Ue}=k;ut.set((Y+O)/Be*2-1,1-(X+Ie)/Ue*2)}else ut.set(Y/_*2-1,1-X/S*2);mt.setFromCamera(ut,c);let ae=mt.intersectObjects(Ee.filter(O=>O.visible),!0)[0]?.object;for(;ae&&ae.userData.index==null;)ae=ae.parent;return ae?.userData.index??-1}function It(Y,X){let pe=ge[0];if(Y===void 0||!pe||pe.mystery||!pe.isFoil&&gn(pe)===2&&Math.cos(ye)>=0){We=Ne=0;return}let ae=P/he(),O=(Y-_/2)/ae,Ie=(X-S/2)/ae,Be=O/(O<0?1.6:1.8),Ue=Ie/(Ie<0?1.87:1.55),xt=Math.abs(Be)<=1&&Math.abs(Ue)<=1;We=xt?Be*.28:0,Ne=xt?Ue*.2:0}function st(Y,X){if(B!=="binder")return;R=Y<0?0:Y/_*2-1,$=X<0?0:X/S*2-1;let pe=Y<0||X<0?-1:vt(Y,X);if(pe>=0){let ae=De.cards[pe].getWorldPosition(it).project(c);We=Ct((R-ae.x)*1.7,-.18,.18),Ne=Ct(($+ae.y)*.55,-.11,.11)}return t.style.cursor=pe>=0||pe===-2?"pointer":"",pe!==se&&(se=pe,re=0),pe}function bn(Y,X){B==="inspect"&&(We=Ne=0,_e+=Y*.015,Se=Ct(Se+X*.011,-1.16,1.16)),B==="pack"&&(_e=Ct(_e+Y*.007,-.37,.37),Se=Ct(Se+X*.004,-.2,.2))}function dt(){M.dispose(),hi(),On(),tn(Z?.root),jr(g),a.dispose(),jr(v),h.shadow.map?.dispose(),x?.dispose(),E?.dispose(),A?.dispose(),y?.dispose(),l.environment=null,f.dispose(),l.clear();let Y=n.isContextLost();r.dispose(),Y||r.forceContextLoss()}function In(Y){return(...X)=>{Y(...X),px(g,e.anisotropy)}}return{showPack:In(Q),showShop:In(be),packSeal:Fe,posePack:ue,clear(){K(""),r.clear()},showBinder:In(D),cardFoot(Y){let X=V.entries.get(Y);if(!X?.card.visible)return null;let pe=c.position.z,ae=P/he()*pe/(pe-X.home.z);return ol(X.home,X.angle,X.scale,ae,_,P)},healthAnchor(Y){if(V.relay?.coversHealth(Y))return null;let X=V.entries.get(Y),pe=X.card,ae=k,O=pe.matrixWorld,Ie=pe.visible?Dd(Ld.map(([Ft,ln])=>{let At=O.elements[10]<0?-.05:.05,Lt=it.set(Ft*.775,ln*1.085,At).applyMatrix4(O).project(c);return[(1+Lt.x)*(ae?.width??_)/2-(ae?.left??0),(1-Lt.y)*(ae?.height??P)/2-(ae?.top??0)]}),O.elements[14]):null,Be=ce?.e.compactPresentation&&ce.burstMembers.some(Ft=>Ft.entry===X);if(Be||!pe.visible||ce?.e.ko&&ce.b===X&&ce.clock.frame.recovery>0){let Ft=P/he()*14/(14-X.home.z);return{...ol(X.home,X.angle,X.scale,Ft,_,P),width:1.55*Ft*X.scale,depth:X.home.z,silhouette:Be?null:Ie}}let{left:Ue,right:xt,bottom:ht,depth:Pt}=Ie;return{x:(Ue+xt)/2,y:ht,width:xt-Ue,depth:Pt,silhouette:Ie}},plinthPosition(){let Y=De.base.localToWorld(it.set(1.5,.16,.44)).project(c);return[(1+Y.x)*_/2,(1-Y.y)*S/2]},showCarousel:In(H),selectCarousel:Y=>Mt.select(Y),dragCarousel:Y=>Mt.drag(Y),setTilt(Y,X){Tt=Y,un=X},captureInspectionOrigin:Xe,showInspect:In(T),revealPack:In(j),turnSlot:G,revealFrame:xe,location:Te,setFoilSweep:ze,showArena:In(Ge),attack:Gt,applySnapshot:Rt,showMatchup:Ot,resize:Pe,draw:kt,pick:vt,hover:st,hoverInspect:It,drag:bn,dispose:dt,flip(){return _e=Math.round(_e/Math.PI)*Math.PI+Math.PI,Se=-.04,Math.cos(_e)<0}}}function d4(t,{onCard:e,onTear:n,canTear:i,onTearStart:s,onTearMotion:r,onFlip:o,onCase:a,onHoverCard:l,onPlinthPosition:c,onArenaFrame:f,onSwipe:h,onRevealNext:u,onRevealSlot:d,onRevealSweep:p,touchStage:g=matchMedia("(pointer: coarse), (max-width: 700px)")}={}){let v=hx(),m=new AbortController,M=matchMedia("(prefers-reduced-motion: reduce)"),y=new Map,x=-1,E=new IntersectionObserver(D=>{for(let H of D){let Q=y.get(H.target);Q&&(Q.visible=H.isIntersecting,H.isIntersecting&&M.matches&&Q.paint(0))}}),A,b,w=null,_=0,S=!1,P=0,F=0,k=0,L="",B=[],W=0,ee=0,q=!1,le=null,_e=!1,Se=0,Ne=1,We=[],fe=!1,ye={},De=!1,Me=!0,te=!0,ke=0,Ce=0,Re=1,V=1,ce=0,R=null,$=null,se=!0,re=!1,ne=!1,Ve=null,ie=null,I=!1,C=1/0,Z=2048,me=[],ge=null,oe=null,Je=[],He=-1;function nt(){let D=document.createElement("canvas");D.style.cssText="touch-action:none;outline-offset:-3px;",D.setAttribute("role","img"),D.setAttribute("aria-label","\u95EA\u5361\u6536\u85CF\u9986\u4E09\u7EF4\u821E\u53F0"),A?.replaceWith(D),D.isConnected||t.append(D),A=D}nt();try{let D=A.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"high-performance"});if(D){let H=D.getExtension("WEBGL_debug_renderer_info"),Q=H?D.getParameter(H.UNMASKED_RENDERER_WEBGL):"",ue=D.getParameter(D.MAX_TEXTURE_SIZE),be=/swiftshader|llvmpipe|software|microsoft basic render/i.test(Q)||ue<8192;b=u4(A,v,D,be,g),C=Math.min(ue,D.getParameter(D.MAX_RENDERBUFFER_SIZE)),Z=Math.min(be?2048:3072,Math.floor(ue/1.4)),I=!0}}catch(D){console.warn("[\u95EA\u5361\u5BF9\u51B3] \u4E09\u7EF4\u821E\u53F0\u4F7F\u7528\u5370\u5237\u6A21\u5F0F",D.message)}b||(nt(),b=K0(A,v,g));let at=new Set,Ee=new Map,et=["id","name","characterName","formPrefix","rarity","seriesId","number","classId","skillName","skillEffect","atk","hp","breaks","isFoil","artLayout","artStatus","artProgress","artUrl","cutoutUrl","sceneSubjectUrl","fallbackPortrait","previewUrl","mystery","revealInk"];function ut(){let D=B.map(H=>{let Q=et.map(ue=>H[ue]);return Ve?.slots.find(ue=>Q.every((be,Fe)=>be===ue[Fe]))??Q});return(Ve?.width!==v.tableWidth||D.length!==Ve.slots.length||D.some((H,Q)=>H!==Ve.slots[Q]))&&(Ve={width:v.tableWidth,slots:D}),Ve}function mt(D,H=0,Q){let ue=D==="showShop"?[Ne,B]:D==="showPack"?[Ne,We,fe]:D==="showArena"?[B,ye]:D==="showInspect"?[B[0],Je[0],q,!!(H&&le),Q]:D==="showCarousel"?[B,ee,H,ut()]:D==="showBinder"?[B,W,ut()]:D==="revealPack"?[B,[...at],Je,_e]:[B];b[D](...ue),se=!0}function rt(){if(L){mt(L),L==="showPack"&&Ae(0);for(let[D,H]of Ee)b.revealFrame(D,H);if(L==="showArena"){for(let D of me)b.applySnapshot(D);ge?b.attack(ge.e,ge):me.length&&b.showMatchup(me.at(-1).matchupPair)}}}function it(D=!1){le?.release(),le?.strike(D),le=null}function Ye(){w?.released&&(w.done=!0,w.resolve?.(),w.resolve=null)}function Mt(){Ye(),w=null}function J(){w?.released?Ye():L==="showPack"&&(zn(),Mt())}function Qe(){return g.matches||!M.matches&&(le!==null||A.classList.contains("inspection-strike"))}function ve(D=!0){let H=t.getBoundingClientRect();if(Re=H.width,V=H.height,Re<=0||V<=0){J();return}let Q=I&&(L==="showPack"||L==="revealPack"&&!_e),ue=L==="showInspect"&&t.closest("#game")?.dataset.view==="inspect",be=I&&ue&&Qe(),Fe=L==="showArena"&&!ye.preview;if(be||Fe){let qe=(t.closest("#game")||document.documentElement).getBoundingClientRect();R={left:H.left-qe.left,top:H.top-qe.top,width:qe.width,height:qe.height}}else R=null;A.classList.toggle("battle-viewport",Fe),A.classList.toggle("inspection-viewport",be);for(let qe of["left","top","width","height"])if(R){let _t=R[qe]*(qe==="left"||qe==="top"?-1:1);A.style.setProperty(qe,_t+"px")}else A.style.removeProperty(qe);ce=Q?Math.round(Ct(V*.14,56,104)):0,A.style.setProperty("--stage-light-outset",`${ce}px`);let de=R?.width??Re,Xe=R?.height??V+2*ce,T=!g.matches||ue,U=L==="showCarousel"||L==="showArena"&&ye.preview,N=Math.min(Math.max(1.6,(devicePixelRatio||1)*1.2),T?3.5:U||Fe?2.25:1.5,Math.max(1,Math.sqrt(5e6/(de*Xe))),C/Math.max(de,Xe)),j=Math.min(Re*.9,V*.66)*N,G=q?j:Math.min(Re*.8,V*.65)*N,xe=L==="showCarousel"||L==="revealPack"&&_e,Te=xe?j:Math.min(Re*.34,V*.42)*N,ze=T?Ct(Math.ceil(G*1.8/256)*256,1024,Z):512,Ge=T?Ct(Math.ceil(Te*1.5/128)*128,768,Math.min(1024,Z)):U?L==="showCarousel"?1280:1024:Fe?1024:xe?512:384,lt=L==="showInspect"?ze>v.detailWidth:Ge>v.tableWidth;v.detailWidth=ze,v.tableWidth=Ge;let Ze=[Re,V,N,ce,R?.left,R?.top,R?.width,R?.height,T];(!$||Ze.some((qe,_t)=>qe!==$[_t]))&&($=Ze,b.resize(Re,V,N,ce,R,T),se=!0),D&&lt&&L&&L!=="showPack"&&rt()}function Ae(D){k+=D*.75;let H=+!!(w&&w.returningAt===void 0),Q=(de,Xe)=>M.matches?Xe:Ct(de+(Xe?1:-1)*D/.3,0,1);F=Q(F,H),w||(P=Q(P,Number(S)));let ue=1-$t(F),be=$t(P),Fe=M.matches?0:.5*ue*(1-be);b.posePack({yaw:Math.sin(k*.85)*.56*Fe,pitch:(Math.cos(k*.6)*.09-.03)*Fe,roll:(.055+Math.sin(k*.69)*.035)*Fe,bob:Math.sin(k*.81)*.045*Fe,inspection:be,free:ue})}function tt(D){if(De)return;if(ke=requestAnimationFrame(tt),te&&!ne&&y.size){let T=M.matches?0:D/1e3;if(T<x||T-x>=1/24){for(let U of y.values())U.visible&&U.paint(T);x=T}}let H=re&&!se&&!w&&L!=="revealPack"&&(L!=="showArena"||ye.preview);if(!te||!Me||Re<1||V<1||!L||H){Ce=0;return}if(g.matches&&L!=="showInspect"&&Ce&&D-Ce<14.5)return;let Q=Ce?Math.min(.2,(D-Ce)/1e3):.016;Ce=D;let ue=w,be=ue?.released&&!ue.done?Math.min(Q,.055):Q;L==="showPack"&&(Ae(Q),ie&&ue?.pose.direction&&(ue.pose=n0(ue.pose,ue.origin,ie.lastX,ie.lastY,b.packSeal(Re,V))));let Fe=ue?.pose??null;if(ue?.released){let T=M.matches||!ue.unzipMs?1:Ct((D-ue.releasedAt)/ue.unzipMs,0,1),U=!M.matches&&Jr(ue.rank??_).burst;T===1&&(ue.burstAge=(ue.burstAge??0)+be);let N=T===1&&ue.confirmedAt!==void 0&&(!U||ue.burstAge>=U.hold);N&&(ue.exitAge=(ue.exitAge??0)+be);let j=ue.done||N&&M.matches?1:$t(Ct((ue.exitAge??0)/.3,0,1));Fe={...ue.pose,progress:wn(ue.pose.progress,1,$t(T)),strength:wn(ue.pose.strength,1,$t(T)),burstAge:ue.burstAge,exit:j}}else if(ue?.returningAt!==void 0){let U=(1-(M.matches?1:Ct((D-ue.returningAt)/300,0,1)))**3;Fe={...ue.pose,progress:ue.pose.progress*U,strength:ue.pose.strength*U}}else ue?.sounding&&D-ue.lastMotion>70&&(r?.(0,ue.pose.progress),ue.sounding=!1);let de=ge;if(oe){let T=ye.relayFormation;T.progress=M.matches?1:Math.min(1,T.progress+be/.3)}if(de){let T=de.contactTime,U=Math.min(de.duration,de.elapsed+be*1e3);if(de.contact=!de.impacted&&U>=T,de.elapsed=de.contact?T:U,de.frame=k0(de.elapsed,de.duration,M.matches?0:de.stop,de.timing,T),de.e.awakening&&de.elapsed>=de.timing.leapTime&&ye.relayFormation){let N=ye.relayFormation;de.entered||(de.entered=!0,de.e.entryFrom&&N.retire(de.e.entryFrom)),N.progress=M.matches?1:de.frame.awakeningMotion}de.e.ko&&!M.matches&&(de.frame.burst=Yx(de.frame.recovery)),!de.launched&&de.elapsed>=de.launchTime&&(de.launched=!0,de.onLaunch?.()),de.contact&&(de.impacted=!0,de.onImpact()),de.e.ko&&!de.koReleased&&de.frame.recovery>0&&(de.koReleased=!0,de.onKnockoutRelease?.())}L==="showInspect"&&R&&!Qe()&&ve(!1);let Xe=null;if(le&&(Xe=yy(le,Q,M.matches)),Fe&&(Fe={...Fe,rank:ue.rank??_}),b.draw(Re,V,be,M.matches,Fe,Xe),Xe?.travel===1&&le.release(),Xe&&Q0(Xe.edgeAge)&&le.strike(!0),Xe?.flip===1&&it(!0),se=!1,L==="showArena"&&!ye.preview&&f?.(b.cardFoot,b.healthAnchor,Re,V),oe&&ye.relayFormation.progress===1){let T=oe;oe=null,T()}if(de&&de===ge&&((de.e.awakening||de.prelude&&!de.stripDone)&&(de.onCastFrame?.(de.frame,b.cardFoot),de.stripDone=de.frame.castExit===1),de.contact=!1,de.frame.t===1&&(me.push(de.e),ge=null,de.e.ko&&!de.e.awakeningEntry&&ye.relayFormation?.retire(de.e.target)?(oe=de.onComplete,de.onRelay?.()):de.onComplete())),L==="showBinder"&&c){let[T,U]=b.plinthPosition(Re,V);c(Math.round(T),Math.round(U))}Fe?.exit===1&&!ue.done?Ye():ue?.returningAt!==void 0&&!Fe.strength&&Mt(),L==="revealPack"&&B.length===1&&!at.has(0)&&d&&(Se+=Math.min(Q,.055),(M.matches||Se>=.3)&&d(0))}let $e=m.signal;function Tt(D){let H=(L==="showInspect"&&R?t:A).getBoundingClientRect();return[D.clientX-H.left,D.clientY-H.top]}function un(D,H){if(L==="showPack"){let ue=!w&&D>=0&&H>=0?b.packSeal(Re,V):null;tn()&&Zu(ue,D,H)?A.style.cursor="grab":A.style.cursor=Ku(ue,D,H)?"pointer":"";return}if(L==="revealPack"||L==="showArena"&&ye.preview){A.style.cursor=D>=0&&H>=0&&b.pick(D,H)>=0?"pointer":"";return}let Q=b.hover?.(D,H)??-1;Q!==He&&(He=Q,(L==="showBinder"||L==="showCarousel")&&Q>=0&&l?.(Q))}function tn(){return n&&(i?.()??!0)}function Ht(D,H){if(!w&&!tn())return;let Q=b.packSeal(Re,V);if(!w){let T=Zu(Q,D,H,ie.lastX,ie.lastY);if(!T)return;w={origin:T,pose:{progress:0,direction:0,strength:0,exit:0},lastMotion:performance.now()},A.style.cursor="grabbing",s?.()}let ue=w.pose;w.pose=n0(w.pose,w.origin,D,H,Q);let{progress:be}=w.pose,Fe=ue.direction&&w.pose.strength?be-ue.progress:0,de=performance.now(),Xe=Fe*260/Math.max(8,de-w.lastMotion);r?.(Xe,be),w.sounding=Xe>.02,w.lastMotion=de}async function On(D){r?.(0,1),D.released=!0,D.releasedAt=performance.now(),D.unzipMs=340*(1-D.pose.progress),D.pose.direction||=1,A.style.cursor="",(!Me||!te)&&Ye();try{await n()}finally{if(w===D)if(!D.done&&!D.confirmedAt){let H=M.matches||!D.unzipMs?1:$t(Ct((performance.now()-D.releasedAt)/D.unzipMs,0,1));D.pose.progress=wn(D.pose.progress,1,H),D.pose.strength=wn(D.pose.strength,1,H),D.released=!1,yi()}else Mt()}}function Jn(D,H){let{id:Q,max:ue}=ie,{origin:be,pose:Fe}=w,de=ue<=8&&!Fe.direction&&Zu(be.seal,D,H);ie=null,A.hasPointerCapture(Q)&&A.releasePointerCapture(Q),tn()&&(de||Fe.strength>0&&Fe.progress===1)?On(w):yi()}function yi(){r?.(0,0),A.style.cursor="",!w?.pose.strength||M.matches||!Me||!te?Mt():w.returningAt=performance.now()}function zn(){let D=ie;D&&(ie=null,A.hasPointerCapture(D.id)&&A.releasePointerCapture(D.id),D.sweeping&&p?.(!1),L==="showCarousel"&&b.selectCarousel(ee),L==="showPack"&&w&&!w.released&&yi())}function hi(D,H,Q){let ue=H-D.lastX,be=Q-D.lastY,Fe=Math.max(1,Math.ceil(Math.hypot(ue,be)/Math.max(12,Re/30)));for(let de=1;de<=Fe;de++){let Xe=D.lastX+ue*de/Fe,T=D.lastY+be*de/Fe;if(Xe<0||Xe>=Re||T<ce||T>=V+ce)continue;let U=b.pick(Xe,T);U>=0&&!at.has(U)&&d?.(U)&&(D.flipped=!0)}}function K(D){if(D.button!==0||ie||w||le)return;let[H,Q]=Tt(D);Q<ce||Q>=ce+V||(ie={id:D.pointerId,x:H,y:Q,lastX:H,lastY:Q,max:0},L==="showInspect"&&(ie.onInspectCard=b.pick(H,Q)===0),A.setPointerCapture(D.pointerId),ie.sweeping=L==="revealPack"&&!_e&&D.pointerType==="mouse",ie.sweeping&&(p?.(!0),hi(ie,H,Q)),L==="showPack"&&(Ht(H,Q),ie.packBody=!w&&Ku(b.packSeal(Re,V),H,Q)))}t.addEventListener("pointerdown",D=>{D.target===t&&A.classList.contains("inspection-viewport")&&K(D)},{signal:$e});function we(){A.addEventListener("pointerdown",K,{signal:$e}),A.addEventListener("pointermove",H=>{if(!ie&&L==="showInspect")return;let[Q,ue]=Tt(H);if(!ie){un(Q,ue);return}if(ie.id===H.pointerId){if(ie.max=Math.max(ie.max,Math.hypot(Q-ie.x,ue-ie.y)),ie.sweeping)hi(ie,Q,ue);else if(L==="showPack")(Q!==ie.lastX||ue!==ie.lastY)&&Ht(Q,ue),!w&&ie.packBody&&ie.max>6&&b.drag(Q-ie.lastX,ue-ie.lastY);else if(L==="showCarousel"){let be=Q-ie.x;if(!M.matches&&Math.abs(be)>Math.abs(ue-ie.y)){let Fe=be>0?ee===0:ee===B.length-1;b.dragCarousel(Ct(be/(Re*.42),-1,1)*(Fe?.45:1))}}else b.drag(Q-ie.lastX,ue-ie.lastY);ie.lastX=Q,ie.lastY=ue}},{signal:$e}),A.addEventListener("pointerup",H=>{if(!ie||H.pointerId!==ie.id)return;let[Q,ue]=Tt(H),be=ie;if(L==="showPack"&&(Q!==be.lastX||ue!==be.lastY)&&Ht(Q,ue),L==="showPack"&&w){be.max=Math.max(be.max,Math.hypot(Q-be.x,ue-be.y)),Jn(Q,ue);return}if(be.sweeping&&(hi(be,Q,ue),p?.(!1)),ie=null,A.hasPointerCapture(H.pointerId)&&A.releasePointerCapture(H.pointerId),L==="showPack"){be.packBody&&Math.max(be.max,Math.hypot(Q-be.x,ue-be.y))<=8&&Ku(b.packSeal(Re,V),Q,ue)&&(S=!S);return}if(be.flipped)return;let Fe=Math.abs(Q-be.x),de=Math.abs(ue-be.y),Xe=Fe>=Math.max(30,Re*.08)&&Fe>de*1.25;if(L==="showCarousel"){if(b.selectCarousel(ee),Xe){h?.(Q<be.x?1:-1);return}}else if(L==="revealPack"&&_e&&Xe){u?.();return}if(Math.max(be.max,Math.hypot(Fe,de))<=10){if(L==="showInspect"){!le&&!Ee.size&&be.onInspectCard&&b.pick(Q,ue)===0&&o?.(b.flip());return}let T=b.pick(Q,ue);T>=0?e?.(T):T===-2&&L==="showBinder"&&a?.()}},{signal:$e}),A.addEventListener("pointerleave",()=>{w||un(-1,-1)},{signal:$e});let D=H=>{ie?.id===H.pointerId&&zn()};A.addEventListener("lostpointercapture",D,{signal:$e}),A.addEventListener("pointercancel",D,{signal:$e}),A.addEventListener("webglcontextlost",H=>{De||!I||(H.preventDefault(),zn(),Ye(),I=!1,C=1/0,Z=2048,b.dispose(),nt(),b=K0(A,v,g),$=null,ve(),rt(),we())},{signal:$e})}we();let Le=t.closest("#game")??t;Le.addEventListener("pointermove",D=>{L!=="showInspect"||!b.hoverInspect||ie||D.pointerType==="touch"||(D.buttons||D.target.closest("dialog[open]")?b.hoverInspect():b.hoverInspect(...Tt(D)))},{signal:$e,passive:!0}),Le.addEventListener("pointerleave",()=>{L==="showInspect"&&b.hoverInspect?.()},{signal:$e}),window.addEventListener("pointerup",D=>{if(D.target===A||ie?.id!==D.pointerId||!w)return;let[H,Q]=Tt(D);(H!==ie.lastX||Q!==ie.lastY)&&Ht(H,Q),ie.max=Math.max(ie.max,Math.hypot(H-ie.x,Q-ie.y)),Jn(H,Q)},{signal:$e,capture:!0});let he=new ResizeObserver(()=>ve());he.observe(t);let Pe=new IntersectionObserver(D=>{Me=D.some(H=>H.isIntersecting),Me||J()});Pe.observe(t),document.addEventListener("visibilitychange",()=>{te=!document.hidden,Ce=0,te||J()},{signal:$e}),ve(),ke=requestAnimationFrame(tt);function Ke(D,H,Q,ue=0,be){if(De)return;if((L!==D||B!==H)&&(Se=0),(D!==L||L==="showPack"||D==="showInspect"&&ue)&&zn(),Mt(),S=!1,P=F=k=0,at.clear(),Ee.clear(),D!==L&&(Ce=0),(D!=="showInspect"||D!==L||ue||B[0]?.id!==H[0]?.id||Q===0)&&it(),D==="showInspect"){if(Je=[M.matches?1:Q],ue&&!M.matches){let de,Xe,T=new Promise(N=>{de=N}),U=new Promise(N=>{Xe=N});le={direction:ue,elapsed:null,centered:T,release:de,impact:U,strike:Xe}}}else if(D==="revealPack"){let de=D===L&&B.length===H.length&&B.every((Xe,T)=>Xe.id===H[T]?.id);for(let Xe of Q)at.add(Xe);de||(Je=H.map((Xe,T)=>!M.matches&&!at.has(T)&&Js(Xe)&&Xe.foilRevealMode==="reversal"?0:1))}else Je=[];D!==L&&(He=-1),L=D;let Fe=D==="showCarousel"||D==="showArena";B=g.matches&&["showArena","showCarousel","revealPack"].includes(D)?H.map(de=>({...de,compactArtwork:Fe?"display":!0,previewUrl:void 0})):H,(D==="showPack"||D==="showShop")&&(Ne=Q),D==="showBinder"&&(W=Q),D==="showCarousel"&&(ee=Q),ge=oe=null,D==="showArena"&&(me=[]),ve(!1),mt(D,ue,be),D==="showPack"&&Ae(0),!I&&Re>0&&V>0&&!le&&b.draw(Re,V,0,M.matches)}return{get renderer(){return I?"webgl":"canvas"},setCatalogOverlay(D,H=!1){re=D,ne=H,Ce=0},thumbnail(D,H,Q){let ue=gn(D);if(D.mystery||ue===0||ue<3&&!D.isFoil)return v.sheet("front",D,H,void 0,Q);let be=os(D.id),Fe=!1,de=v.sheet("front",D,H,()=>U(M.matches?0:performance.now()/1e3,!0),Q),Xe=Yn(de.canvas.width,de.canvas.height),T=Xe.getContext("2d",{alpha:!1});T.scale(Xe.width/640,Xe.height/896);function U(j,G=!1){let xe=ue>=3||xu(j,be)>=0;!xe&&!Fe&&!G||(de.drawPaper(T,0,0,j),Fe=xe)}function N(){E.unobserve(Xe),y.delete(Xe),de.dispose()}return U(M.matches?0:performance.now()/1e3,!0),y.set(Xe,{visible:!1,paint:U,release:N}),E.observe(Xe),{canvas:Xe,snapshot:de.snapshot,dispose:N}},captureInspectionOrigin(D,H){b.captureInspectionOrigin(D,H)},showBinder:(D=[],H=0)=>Ke("showBinder",D,H),showCarousel:(D,H,Q)=>Ke("showCarousel",D,H,Q),selectCarousel(D){L==="showCarousel"&&(ee=D,b.selectCarousel(D))},prepareInspect(D){let H=I?"webgl":"canvas",Q=I?gn(D)>=2?"layers":"webgl-front":"inspect-front",ue=v.sheet(Q,D,v.detailWidth);return{renderer:H,sheet:ue,ready:ue.ready?.()}},inspectionCentered(){return le?.centered},inspectionImpact(){return le?.impact},showInspect(D,H=1,Q=!1,ue=0,be){q=Q,Ke("showInspect",[D],H,ue,be)},setTilt(D,H){b.setTilt(D,H)},showPack(D=1,H=1,Q=0,ue=!1){_=Q,fe=ue,We=Array.isArray(H)?H.map(Number).filter(be=>Number.isInteger(be)&&be>=1&&be<=4).slice(0,4):Array(Ct(Math.trunc(Number(H)||1),1,5)-1).fill(D),Ke("showPack",[],D)},showShop:(D,H)=>Ke("showShop",H,D),openSeal(){if(!(L!=="showPack"||ie||w||!tn()))return w={pose:{progress:0,direction:1,strength:0,exit:0}},On(w)},tearPack(D){let H=w;return!H?.released||H.done?Promise.resolve():(H.rank=Math.max(0,...D.map(gn)),H.confirmedAt=performance.now(),new Promise(Q=>{H.resolve=Q}))},clear(){it(),!De&&(zn(),Mt(),at.clear(),Ee.clear(),L="",B=[],me=[],ge=null,Je=[],He=-1,(ce||R)&&ve(!1),b.clear())},revealPack(D,H=[],Q=!1){_e=Q,Ke("revealPack",D,H)},turnSlot(D,H=!1,Q=!1){at.add(D),b.turnSlot(D,H,Q)},location(D){return b.location(D)},revealFrame(D,H){H?Ee.set(D,H):Ee.delete(D),Je[D]=H?.sweep??1,b.revealFrame(D,H)},setFoilSweep(D,H){if(De||L!=="showInspect"&&L!=="revealPack"||!B[D]?.isFoil)return;let Q=M.matches?1:Ct(H,0,1);Je[D]=Q,b.setFoilSweep(D,Q)},flip(){if(!le){let D=b.flip();o?.(D)}},showArena(D,H={}){ye=!H.preview&&lo(H.mode)?{...H,relayFormation:Xx(D)}:H,Ke("showArena",D)},setArenaCompact(D){L!=="showArena"||ye.compact===D||(ye={...ye,compact:D},ve(!1),rt())},attack(D,{duration:H,speed:Q=1,onCastFrame:ue,onLaunch:be,onImpact:Fe,onKnockoutRelease:de,onRelay:Xe,onComplete:T}){if(ye.compact){let ze=t.getBoundingClientRect();(Re!==ze.width||V!==ze.height)&&ve(!1)}let U=D.stop/Q,N=D.awakening&&Gx(Q,M.matches);H=N?.duration??H;let j=N?.contactTime??(D.ko?310/Q:H*vn),G=N?.launchTime??j*fi/vn,xe=N||Wx(D,Q),Te=N?0:Math.max(0,xe.release-G);N||(xe.prelude=Te),ge={e:D,duration:H,stop:U,contactTime:j,launchTime:G,prelude:Te,timing:xe,elapsed:-Te,frame:k0(-Te,H,U,xe,j),onCastFrame:ue,onLaunch:be,impacted:!1,contact:!1,koReleased:!1,onImpact:Fe,onKnockoutRelease:de,onRelay:Xe,onComplete:T},b.attack(D,ge)},dispose(){if(it(),!De){De=!0,zn(),Mt(),m.abort(),cancelAnimationFrame(ke),he.disconnect(),Pe.disconnect();for(let D of y.values())D.release();E.disconnect(),b.dispose(),v.dispose(),A.remove()}}}}return Wy(p4);})();

HoloStage.catalogPrintRevision="4617c91552882d33be782e77dc2510c83fe53a20acec2d3c4264dec14648f1f0";

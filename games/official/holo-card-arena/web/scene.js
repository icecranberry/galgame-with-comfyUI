/*! 嘶啦！闪卡对决 | Three.js r176 | see scene-LICENSE.txt | rebuild with npm ci && npm run build in scene/ */
var HoloStage=(()=>{var tp=Object.defineProperty;var Zy=Object.getOwnPropertyDescriptor;var jy=Object.getOwnPropertyNames;var Jy=Object.prototype.hasOwnProperty;var Qy=(t,e)=>{for(var n in e)tp(t,n,{get:e[n],enumerable:!0})},e_=(t,e,n,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of jy(e))!Jy.call(t,s)&&s!==n&&tp(t,s,{get:()=>e[s],enumerable:!(i=Zy(e,s))||i.enumerable});return t};var t_=t=>e_(tp({},"__esModule",{value:!0}),t);var T4={};Qy(T4,{PackRevealChoreographer:()=>Kd,arenaSlots:()=>sf,battleCasts:()=>q0,battlePresentation:()=>iy,casterDescription:()=>Ag,casterSpecialistDescription:()=>Eg,classNames:()=>ki,createRevealOverlay:()=>$y,createStage:()=>w4,curseDescription:()=>Rg,curseSpecialistWeaken:()=>Cg,isDoubleReveal:()=>ag,isFoilReveal:()=>ir,isNewReveal:()=>oa,isTeamMode:()=>ha,matchup:()=>ul,rollFoilStat:()=>Ua,smallArtwork:()=>T0,teamBondProgress:()=>np,teamBonds:()=>wg});var ha=t=>t==="relay"||t==="cup",n_=t=>t.rarity==="N"||t.rarity==="R",i_=t=>t.rarity==="SSR"||t.rarity==="UR";var Sg={daily:"\u65E5\u5E38\u7684\u9006\u88AD",festival:"\u76DB\u5178\u4F59\u97F5",armored:"\u706B\u529B\u538B\u5236",awakened:"\u4E56\u79BB\u9886\u57DF"};function np(t){let e=[];function n(a,o,l,c=l.length,f=2,h=""){c&&e.push({id:a,name:o,members:l.map(u=>u.id),level:c,required:f,detail:h,active:c>=f})}for(let[a,o]of Object.entries(Sg))n(a,o,t.filter(l=>l.lineage===a));if(t.length<=3){let a=new Set(t.map(f=>f.classId));n("balanced","\u4E09\u8272\u5747\u8861",t,a.size,3);let o=[];for(let f of a){let h=t.filter(u=>u.classId===f);h.length>o.length&&(o=h)}n("specialist","\u540C\u9636\u7279\u5316",o,o.length,3,o[0]?.classId);let l=Math.min(2,t.filter(n_).length),c=Number(t.some(i_));n("ace","\u738B\u724C\u5E26\u5947\u5175",t,l+c,3,`N/R ${l}/2 \xB7 SSR/UR ${c}/1`)}for(let a of new Set(t.map(o=>o.characterId))){let o=t.filter(l=>l.characterId===a);n("parallel","\u5E73\u884C\u81EA\u6211",o,new Set(o.map(l=>l.formPrefix)).size,2,o[0].characterName)}let i=new Set,s=0,r="";for(let a of new Set(t.flatMap(o=>o.characterTraits||[]))){let o=t.filter(c=>c.characterTraits?.includes(a)),l=new Set(o.map(c=>c.characterId)).size;if(l>s&&(s=l,r=a),l>=2)for(let c of o)i.add(c)}return n("partners","\u9ED8\u5951\u642D\u6863",[...i],s,2,r),e}function wg(t){let e=np(t).filter(i=>i.active).map(({id:i,name:s,level:r,members:a})=>({id:i,name:s,level:r,members:a})),n=e.find(i=>i.level===3&&(i.id in Sg||i.id==="parallel"));return{bonds:e,bonusPercent:Math.min(3,e.length)*15,burst:n?.id||null}}var ki={saber:"\u7834\u950B",caster:"\u9B54\u5BFC",shielder:"\u91CD\u88C5",ranger:"\u6E38\u4FA0",ex:"\u5384\u5492"},s_={saber:"shielder",shielder:"ranger",ranger:"saber",caster:"ex",ex:"caster"};function ff(t,e){return s_[t]===e?1.25:1}var Tg=4,r_=16,a_=24,Ag=`\u6BCF\u6B21\u51FA\u624B\u524D\uFF0C\u653B\u51FB\u529B\u63D0\u9AD8 ${Tg}%\uFF0C\u6700\u591A\u7D2F\u8BA1\u63D0\u9AD8 ${r_}%\u3002`,Eg=`\u5168\u961F\u5171\u4EAB\u53E0\u653B\u8FDB\u5EA6\uFF0C\u6BCF\u6B21\u51FA\u624B\u524D\u653B\u51FB\u529B\u63D0\u9AD8 ${Tg}%\uFF0C\u6700\u591A\u7D2F\u8BA1\u63D0\u9AD8 ${a_}%\u3002`,o_=20,Cg=30,Rg=`\u7B2C 1\u30013\u30015\u2026\u6B21\u51FA\u624B\u547D\u4E2D\u65F6\uFF0C\u4F7F\u76EE\u6807\u4E0B\u56DE\u5408\u653B\u51FB\u964D\u4F4E ${o_}%\u3002\u53EF\u51C0\u5316\uFF0C\u4E0E\u666E\u901A\u8870\u5F31\u53D6\u8F83\u5F3A\u503C\u3002`;var u1=0,Wp=1,d1=2;var Xp=1,vh=2,Ks=3,Ss=0,Ti=1,_n=2,Es=0,ws=1,Ui=2,qp=3,$p=4,xh=5,Ts=100,p1=101,m1=102,g1=103,v1=104,yh=200,Fo=201,x1=202,y1=203,Vf=204,Hf=205,_1=206,M1=207,b1=208,S1=209,w1=210,T1=211,A1=212,E1=213,C1=214,_h=0,Mh=1,bh=2,va=3,Sh=4,wh=5,Th=6,Ah=7,Yp=0,R1=1,P1=2,Cs=0,Eh=1,Ch=2,Rh=3,Ph=4,Ih=5,Lh=6,Dh=7;var Kp=300,Ea=301,Ca=302,kh=303,Fh=304,cc=306,Br=1e3,Ur=1001,Gf=1002,Fi=1003,I1=1004;var fc=1005;var ei=1006,Uh=1007;var rs=1008;var Rs=1009,Zp=1010,jp=1011,Uo=1012,Bh=1013,Vr=1014,Ps=1015,Bi=1016,Nh=1017,Oh=1018,Bo=1020,Jp=35902,Qp=1021,em=1022,Ni=1023,bo=1026,No=1027,zh=1028,Vh=1029,tm=1030,Hh=1031;var Gh=1033,hc=33776,uc=33777,dc=33778,pc=33779,Wh=35840,Xh=35841,qh=35842,$h=35843,Yh=36196,Kh=37492,Zh=37496,jh=37808,Jh=37809,Qh=37810,eu=37811,tu=37812,nu=37813,iu=37814,su=37815,ru=37816,au=37817,ou=37818,lu=37819,cu=37820,fu=37821,mc=36492,hu=36494,uu=36495,nm=36283,du=36284,pu=36285,mu=36286;var Il=2300,Wf=2301,zf=2302,Pp=2400,Ip=2401,Lp=2402;var L1=3200,D1=3201;var im=0,k1=1,Is="",An="srgb",dr="srgb-linear",Ll="linear",an="srgb";var ga=7680;var Dp=519,F1=512,U1=513,B1=514,sm=515,N1=516,O1=517,z1=518,V1=519,kp=35044,xr=35048;var rm="300 es",Hs=2e3,Dl=2001;var pr=class{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(n);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let n=this._listeners;if(n===void 0)return;let i=n[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},di=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Pg=1234567,_o=Math.PI/180,So=180/Math.PI;function Ra(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(di[t&255]+di[t>>8&255]+di[t>>16&255]+di[t>>24&255]+"-"+di[e&255]+di[e>>8&255]+"-"+di[e>>16&15|64]+di[e>>24&255]+"-"+di[n&63|128]+di[n>>8&255]+"-"+di[n>>16&255]+di[n>>24&255]+di[i&255]+di[i>>8&255]+di[i>>16&255]+di[i>>24&255]).toLowerCase()}function Ot(t,e,n){return Math.max(e,Math.min(n,t))}function am(t,e){return(t%e+e)%e}function l_(t,e,n,i,s){return i+(t-e)*(s-i)/(n-e)}function c_(t,e,n){return t!==e?(n-t)/(e-t):0}function Cl(t,e,n){return(1-n)*t+n*e}function f_(t,e,n,i){return Cl(t,e,1-Math.exp(-n*i))}function h_(t,e=1){return e-Math.abs(am(t,e*2)-e)}function u_(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*(3-2*t))}function d_(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*t*(t*(t*6-15)+10))}function p_(t,e){return t+Math.floor(Math.random()*(e-t+1))}function m_(t,e){return t+Math.random()*(e-t)}function g_(t){return t*(.5-Math.random())}function v_(t){t!==void 0&&(Pg=t);let e=Pg+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function x_(t){return t*_o}function y_(t){return t*So}function __(t){return(t&t-1)===0&&t!==0}function M_(t){return Math.pow(2,Math.ceil(Math.log(t)/Math.LN2))}function b_(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function S_(t,e,n,i,s){let r=Math.cos,a=Math.sin,o=r(n/2),l=a(n/2),c=r((e+i)/2),f=a((e+i)/2),h=r((e-i)/2),u=a((e-i)/2),d=r((i-e)/2),p=a((i-e)/2);switch(s){case"XYX":t.set(o*f,l*h,l*u,o*c);break;case"YZY":t.set(l*u,o*f,l*h,o*c);break;case"ZXZ":t.set(l*h,l*u,o*f,o*c);break;case"XZX":t.set(o*f,l*p,l*d,o*c);break;case"YXY":t.set(l*d,o*f,l*p,o*c);break;case"ZYZ":t.set(l*p,l*d,o*f,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function yo(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function Si(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw new Error("Invalid component type.")}}var gu={DEG2RAD:_o,RAD2DEG:So,generateUUID:Ra,clamp:Ot,euclideanModulo:am,mapLinear:l_,inverseLerp:c_,lerp:Cl,damp:f_,pingpong:h_,smoothstep:u_,smootherstep:d_,randInt:p_,randFloat:m_,randFloatSpread:g_,seededRandom:v_,degToRad:x_,radToDeg:y_,isPowerOfTwo:__,ceilPowerOfTwo:M_,floorPowerOfTwo:b_,setQuaternionFromProperEuler:S_,normalize:Si,denormalize:yo},Oe=class t{constructor(e=0,n=0){t.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let n=this.x,i=this.y,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=Ot(this.x,e.x,n.x),this.y=Ot(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=Ot(this.x,e,n),this.y=Ot(this.y,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ot(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(Ot(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){let i=Math.cos(n),s=Math.sin(n),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ut=class t{constructor(e,n,i,s,r,a,o,l,c){t.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,s,r,a,o,l,c)}set(e,n,i,s,r,a,o,l,c){let f=this.elements;return f[0]=e,f[1]=s,f[2]=o,f[3]=n,f[4]=r,f[5]=l,f[6]=i,f[7]=a,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,s=n.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],f=i[4],h=i[7],u=i[2],d=i[5],p=i[8],g=s[0],v=s[3],m=s[6],M=s[1],_=s[4],x=s[7],E=s[2],A=s[5],b=s[8];return r[0]=a*g+o*M+l*E,r[3]=a*v+o*_+l*A,r[6]=a*m+o*x+l*b,r[1]=c*g+f*M+h*E,r[4]=c*v+f*_+h*A,r[7]=c*m+f*x+h*b,r[2]=u*g+d*M+p*E,r[5]=u*v+d*_+p*A,r[8]=u*m+d*x+p*b,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8];return n*a*f-n*o*c-i*r*f+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8],h=f*a-o*c,u=o*l-f*r,d=c*r-a*l,p=n*h+i*u+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/p;return e[0]=h*g,e[1]=(s*c-f*i)*g,e[2]=(o*i-s*a)*g,e[3]=u*g,e[4]=(f*n-s*l)*g,e[5]=(s*r-o*n)*g,e[6]=d*g,e[7]=(i*l-c*n)*g,e[8]=(a*n-i*r)*g,this}transpose(){let e,n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+n,0,0,1),this}scale(e,n){return this.premultiply(ip.makeScale(e,n)),this}rotate(e){return this.premultiply(ip.makeRotation(-e)),this}translate(e,n){return this.premultiply(ip.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){let n=this.elements,i=e.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ip=new Ut;function om(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function wo(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function H1(){let t=wo("canvas");return t.style.display="block",t}var Ig={};function gc(t){t in Ig||(Ig[t]=!0,console.warn(t))}function G1(t,e,n){return new Promise(function(i,s){function r(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:s();break;case t.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}function W1(t){let e=t.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function X1(t){let e=t.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Lg=new Ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Dg=new Ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function w_(){let t={enabled:!0,workingColorSpace:dr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===an&&(s.r=ur(s.r),s.g=ur(s.g),s.b=ur(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===an&&(s.r=Mo(s.r),s.g=Mo(s.g),s.b=Mo(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Is?Ll:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[dr]:{primaries:e,whitePoint:i,transfer:Ll,toXYZ:Lg,fromXYZ:Dg,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:An},outputColorSpaceConfig:{drawingBufferColorSpace:An}},[An]:{primaries:e,whitePoint:i,transfer:an,toXYZ:Lg,fromXYZ:Dg,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:An}}}),t}var jt=w_();function ur(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function Mo(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}var ro,Xf=class{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ro===void 0&&(ro=wo("canvas")),ro.width=e.width,ro.height=e.height;let s=ro.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=ro}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let n=wo("canvas");n.width=e.width,n.height=e.height;let i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ur(r[a]/255)*255;return i.putImageData(s,0,0),n}else if(e.data){let n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(ur(n[i]/255)*255):n[i]=ur(n[i]);return{data:n,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},T_=0,To=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:T_++}),this.uuid=Ra(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(sp(s[a].image)):r.push(sp(s[a]))}else r=sp(s);i.url=r}return n||(e.images[this.uuid]=i),i}};function sp(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?Xf.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var A_=0,wi=class t extends pr{constructor(e=t.DEFAULT_IMAGE,n=t.DEFAULT_MAPPING,i=Ur,s=Ur,r=ei,a=rs,o=Ni,l=Rs,c=t.DEFAULT_ANISOTROPY,f=Is){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:A_++}),this.uuid=Ra(),this.name="",this.source=new To(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Oe(0,0),this.repeat=new Oe(1,1),this.center=new Oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ut,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isTextureArray=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isTextureArray=e.isTextureArray,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Kp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Br:e.x=e.x-Math.floor(e.x);break;case Ur:e.x=e.x<0?0:1;break;case Gf:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Br:e.y=e.y-Math.floor(e.y);break;case Ur:e.y=e.y<0?0:1;break;case Gf:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};wi.DEFAULT_IMAGE=null;wi.DEFAULT_MAPPING=Kp;wi.DEFAULT_ANISOTROPY=1;var sn=class t{constructor(e=0,n=0,i=0,s=1){t.prototype.isVector4=!0,this.x=e,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,s){return this.x=e,this.y=n,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let n=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*n+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*n+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*n+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*n+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,s,r,l=e.elements,c=l[0],f=l[4],h=l[8],u=l[1],d=l[5],p=l[9],g=l[2],v=l[6],m=l[10];if(Math.abs(f-u)<.01&&Math.abs(h-g)<.01&&Math.abs(p-v)<.01){if(Math.abs(f+u)<.1&&Math.abs(h+g)<.1&&Math.abs(p+v)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let _=(c+1)/2,x=(d+1)/2,E=(m+1)/2,A=(f+u)/4,b=(h+g)/4,w=(p+v)/4;return _>x&&_>E?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=A/i,r=b/i):x>E?x<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),i=A/s,r=w/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=b/r,s=w/r),this.set(i,s,r,n),this}let M=Math.sqrt((v-p)*(v-p)+(h-g)*(h-g)+(u-f)*(u-f));return Math.abs(M)<.001&&(M=1),this.x=(v-p)/M,this.y=(h-g)/M,this.z=(u-f)/M,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=Ot(this.x,e.x,n.x),this.y=Ot(this.y,e.y,n.y),this.z=Ot(this.z,e.z,n.z),this.w=Ot(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=Ot(this.x,e,n),this.y=Ot(this.y,e,n),this.z=Ot(this.z,e,n),this.w=Ot(this.w,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ot(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},qf=class extends pr{constructor(e=1,n=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth?i.depth:1,this.scissor=new sn(0,0,e,n),this.scissorTest=!1,this.viewport=new sn(0,0,e,n);let s={width:e,height:n,depth:this.depth};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ei,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,multiview:!1},i);let r=new wi(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=n,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let s=Object.assign({},e.textures[n].image);this.textures[n].source=new To(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hn=class extends qf{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}},kl=class extends wi{constructor(e=null,n=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:s},this.magFilter=Fi,this.minFilter=Fi,this.wrapR=Ur,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var $f=class extends wi{constructor(e=null,n=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:s},this.magFilter=Fi,this.minFilter=Fi,this.wrapR=Ur,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var mr=class{constructor(e=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=s}static slerpFlat(e,n,i,s,r,a,o){let l=i[s+0],c=i[s+1],f=i[s+2],h=i[s+3],u=r[a+0],d=r[a+1],p=r[a+2],g=r[a+3];if(o===0){e[n+0]=l,e[n+1]=c,e[n+2]=f,e[n+3]=h;return}if(o===1){e[n+0]=u,e[n+1]=d,e[n+2]=p,e[n+3]=g;return}if(h!==g||l!==u||c!==d||f!==p){let v=1-o,m=l*u+c*d+f*p+h*g,M=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){let E=Math.sqrt(_),A=Math.atan2(E,m*M);v=Math.sin(v*A)/E,o=Math.sin(o*A)/E}let x=o*M;if(l=l*v+u*x,c=c*v+d*x,f=f*v+p*x,h=h*v+g*x,v===1-o){let E=1/Math.sqrt(l*l+c*c+f*f+h*h);l*=E,c*=E,f*=E,h*=E}}e[n]=l,e[n+1]=c,e[n+2]=f,e[n+3]=h}static multiplyQuaternionsFlat(e,n,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],f=i[s+3],h=r[a],u=r[a+1],d=r[a+2],p=r[a+3];return e[n]=o*p+f*h+l*d-c*u,e[n+1]=l*p+f*u+c*h-o*d,e[n+2]=c*p+f*d+o*u-l*h,e[n+3]=f*p-o*h-l*u-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,s){return this._x=e,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),f=o(s/2),h=o(r/2),u=l(i/2),d=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=u*f*h+c*d*p,this._y=c*d*h-u*f*p,this._z=c*f*p+u*d*h,this._w=c*f*h-u*d*p;break;case"YXZ":this._x=u*f*h+c*d*p,this._y=c*d*h-u*f*p,this._z=c*f*p-u*d*h,this._w=c*f*h+u*d*p;break;case"ZXY":this._x=u*f*h-c*d*p,this._y=c*d*h+u*f*p,this._z=c*f*p+u*d*h,this._w=c*f*h-u*d*p;break;case"ZYX":this._x=u*f*h-c*d*p,this._y=c*d*h+u*f*p,this._z=c*f*p-u*d*h,this._w=c*f*h+u*d*p;break;case"YZX":this._x=u*f*h+c*d*p,this._y=c*d*h+u*f*p,this._z=c*f*p-u*d*h,this._w=c*f*h-u*d*p;break;case"XZY":this._x=u*f*h-c*d*p,this._y=c*d*h-u*f*p,this._z=c*f*p+u*d*h,this._w=c*f*h+u*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){let i=n/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let n=e.elements,i=n[0],s=n[4],r=n[8],a=n[1],o=n[5],l=n[9],c=n[2],f=n[6],h=n[10],u=i+o+h;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(f-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(i>o&&i>h){let d=2*Math.sqrt(1+i-o-h);this._w=(f-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>h){let d=2*Math.sqrt(1+o-i-h);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+f)/d}else{let d=2*Math.sqrt(1+h-i-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ot(this.dot(e),-1,1)))}rotateTowards(e,n){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,n/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){let i=e._x,s=e._y,r=e._z,a=e._w,o=n._x,l=n._y,c=n._z,f=n._w;return this._x=i*f+a*o+s*c-r*l,this._y=s*f+a*l+r*o-i*c,this._z=r*f+a*c+i*l-s*o,this._w=a*f-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,n){if(n===0)return this;if(n===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let d=1-n;return this._w=d*a+n*this._w,this._x=d*i+n*this._x,this._y=d*s+n*this._y,this._z=d*r+n*this._z,this.normalize(),this}let c=Math.sqrt(l),f=Math.atan2(c,o),h=Math.sin((1-n)*f)/c,u=Math.sin(n*f)/c;return this._w=a*h+this._w*u,this._x=i*h+this._x*u,this._y=s*h+this._y*u,this._z=r*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){let e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(n),r*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class t{constructor(e=0,n=0,i=0){t.prototype.isVector3=!0,this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(kg.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(kg.setFromAxisAngle(e,n))}applyMatrix3(e){let n=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6]*s,this.y=r[1]*n+r[4]*i+r[7]*s,this.z=r[2]*n+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let n=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*n+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*n+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*n+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*n+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let n=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),f=2*(o*n-r*s),h=2*(r*i-a*n);return this.x=n+l*c+a*h-o*f,this.y=i+l*f+o*c-r*h,this.z=s+l*h+r*f-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let n=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*n+r[4]*i+r[8]*s,this.y=r[1]*n+r[5]*i+r[9]*s,this.z=r[2]*n+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=Ot(this.x,e.x,n.x),this.y=Ot(this.y,e.y,n.y),this.z=Ot(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=Ot(this.x,e,n),this.y=Ot(this.y,e,n),this.z=Ot(this.z,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ot(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){let i=e.x,s=e.y,r=e.z,a=n.x,o=n.y,l=n.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let n=e.lengthSq();if(n===0)return this.set(0,0,0);let i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return rp.copy(this).projectOnVector(e),this.sub(rp)}reflect(e){return this.sub(rp.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(Ot(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return n*n+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){let s=Math.sin(n)*e;return this.x=s*Math.sin(i),this.y=Math.cos(n)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){let n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},rp=new H,kg=new mr,Ws=class{constructor(e=new H(1/0,1/0,1/0),n=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(_s.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(_s.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){let i=_s.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(n===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,_s):_s.fromBufferAttribute(r,a),_s.applyMatrix4(e.matrixWorld),this.expandByPoint(_s);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),hf.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),hf.copy(i.boundingBox)),hf.applyMatrix4(e.matrixWorld),this.union(hf)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,_s),_s.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(yl),uf.subVectors(this.max,yl),ao.subVectors(e.a,yl),oo.subVectors(e.b,yl),lo.subVectors(e.c,yl),Pr.subVectors(oo,ao),Ir.subVectors(lo,oo),ua.subVectors(ao,lo);let n=[0,-Pr.z,Pr.y,0,-Ir.z,Ir.y,0,-ua.z,ua.y,Pr.z,0,-Pr.x,Ir.z,0,-Ir.x,ua.z,0,-ua.x,-Pr.y,Pr.x,0,-Ir.y,Ir.x,0,-ua.y,ua.x,0];return!ap(n,ao,oo,lo,uf)||(n=[1,0,0,0,1,0,0,0,1],!ap(n,ao,oo,lo,uf))?!1:(df.crossVectors(Pr,Ir),n=[df.x,df.y,df.z],ap(n,ao,oo,lo,uf))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_s).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(_s).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ar[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ar[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ar[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ar[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ar[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ar[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ar[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ar[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ar),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ar=[new H,new H,new H,new H,new H,new H,new H,new H],_s=new H,hf=new Ws,ao=new H,oo=new H,lo=new H,Pr=new H,Ir=new H,ua=new H,yl=new H,uf=new H,df=new H,da=new H;function ap(t,e,n,i,s){for(let r=0,a=t.length-3;r<=a;r+=3){da.fromArray(t,r);let o=s.x*Math.abs(da.x)+s.y*Math.abs(da.y)+s.z*Math.abs(da.z),l=e.dot(da),c=n.dot(da),f=i.dot(da);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}var E_=new Ws,_l=new H,op=new H,Xs=class{constructor(e=new H,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){let i=this.center;n!==void 0?i.copy(n):E_.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){let i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;_l.subVectors(e,this.center);let n=_l.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector(_l,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(op.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(_l.copy(e.center).add(op)),this.expandByPoint(_l.copy(e.center).sub(op))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},or=new H,lp=new H,pf=new H,Lr=new H,cp=new H,mf=new H,fp=new H,xa=class{constructor(e=new H,n=new H(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,or)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let n=or.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(or.copy(this.origin).addScaledVector(this.direction,n),or.distanceToSquared(e))}distanceSqToSegment(e,n,i,s){lp.copy(e).add(n).multiplyScalar(.5),pf.copy(n).sub(e).normalize(),Lr.copy(this.origin).sub(lp);let r=e.distanceTo(n)*.5,a=-this.direction.dot(pf),o=Lr.dot(this.direction),l=-Lr.dot(pf),c=Lr.lengthSq(),f=Math.abs(1-a*a),h,u,d,p;if(f>0)if(h=a*l-o,u=a*o-l,p=r*f,h>=0)if(u>=-p)if(u<=p){let g=1/f;h*=g,u*=g,d=h*(h+a*u+2*o)+u*(a*h+u+2*l)+c}else u=r,h=Math.max(0,-(a*u+o)),d=-h*h+u*(u+2*l)+c;else u=-r,h=Math.max(0,-(a*u+o)),d=-h*h+u*(u+2*l)+c;else u<=-p?(h=Math.max(0,-(-a*r+o)),u=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+u*(u+2*l)+c):u<=p?(h=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(h=Math.max(0,-(a*r+o)),u=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+u*(u+2*l)+c);else u=a>0?-r:r,h=Math.max(0,-(a*u+o)),d=-h*h+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(lp).addScaledVector(pf,u),d}intersectSphere(e,n){or.subVectors(e.center,this.origin);let i=or.dot(this.direction),s=or.dot(or)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){let i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){let n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,s,r,a,o,l,c=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),f>=0?(r=(e.min.y-u.y)*f,a=(e.max.y-u.y)*f):(r=(e.max.y-u.y)*f,a=(e.min.y-u.y)*f),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-u.z)*h,l=(e.max.z-u.z)*h):(o=(e.max.z-u.z)*h,l=(e.min.z-u.z)*h),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(e){return this.intersectBox(e,or)!==null}intersectTriangle(e,n,i,s,r){cp.subVectors(n,e),mf.subVectors(i,e),fp.crossVectors(cp,mf);let a=this.direction.dot(fp),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Lr.subVectors(this.origin,e);let l=o*this.direction.dot(mf.crossVectors(Lr,mf));if(l<0)return null;let c=o*this.direction.dot(cp.cross(Lr));if(c<0||l+c>a)return null;let f=-o*Lr.dot(fp);return f<0?null:this.at(f/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},rn=class t{constructor(e,n,i,s,r,a,o,l,c,f,h,u,d,p,g,v){t.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,s,r,a,o,l,c,f,h,u,d,p,g,v)}set(e,n,i,s,r,a,o,l,c,f,h,u,d,p,g,v){let m=this.elements;return m[0]=e,m[4]=n,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=f,m[10]=h,m[14]=u,m[3]=d,m[7]=p,m[11]=g,m[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new t().fromArray(this.elements)}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){let n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){let n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){let n=this.elements,i=e.elements,s=1/co.setFromMatrixColumn(e,0).length(),r=1/co.setFromMatrixColumn(e,1).length(),a=1/co.setFromMatrixColumn(e,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*r,n[5]=i[5]*r,n[6]=i[6]*r,n[7]=0,n[8]=i[8]*a,n[9]=i[9]*a,n[10]=i[10]*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){let n=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let u=a*f,d=a*h,p=o*f,g=o*h;n[0]=l*f,n[4]=-l*h,n[8]=c,n[1]=d+p*c,n[5]=u-g*c,n[9]=-o*l,n[2]=g-u*c,n[6]=p+d*c,n[10]=a*l}else if(e.order==="YXZ"){let u=l*f,d=l*h,p=c*f,g=c*h;n[0]=u+g*o,n[4]=p*o-d,n[8]=a*c,n[1]=a*h,n[5]=a*f,n[9]=-o,n[2]=d*o-p,n[6]=g+u*o,n[10]=a*l}else if(e.order==="ZXY"){let u=l*f,d=l*h,p=c*f,g=c*h;n[0]=u-g*o,n[4]=-a*h,n[8]=p+d*o,n[1]=d+p*o,n[5]=a*f,n[9]=g-u*o,n[2]=-a*c,n[6]=o,n[10]=a*l}else if(e.order==="ZYX"){let u=a*f,d=a*h,p=o*f,g=o*h;n[0]=l*f,n[4]=p*c-d,n[8]=u*c+g,n[1]=l*h,n[5]=g*c+u,n[9]=d*c-p,n[2]=-c,n[6]=o*l,n[10]=a*l}else if(e.order==="YZX"){let u=a*l,d=a*c,p=o*l,g=o*c;n[0]=l*f,n[4]=g-u*h,n[8]=p*h+d,n[1]=h,n[5]=a*f,n[9]=-o*f,n[2]=-c*f,n[6]=d*h+p,n[10]=u-g*h}else if(e.order==="XZY"){let u=a*l,d=a*c,p=o*l,g=o*c;n[0]=l*f,n[4]=-h,n[8]=c*f,n[1]=u*h+g,n[5]=a*f,n[9]=d*h-p,n[2]=p*h-d,n[6]=o*f,n[10]=g*h+u}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(C_,e,R_)}lookAt(e,n,i){let s=this.elements;return Xi.subVectors(e,n),Xi.lengthSq()===0&&(Xi.z=1),Xi.normalize(),Dr.crossVectors(i,Xi),Dr.lengthSq()===0&&(Math.abs(i.z)===1?Xi.x+=1e-4:Xi.z+=1e-4,Xi.normalize(),Dr.crossVectors(i,Xi)),Dr.normalize(),gf.crossVectors(Xi,Dr),s[0]=Dr.x,s[4]=gf.x,s[8]=Xi.x,s[1]=Dr.y,s[5]=gf.y,s[9]=Xi.y,s[2]=Dr.z,s[6]=gf.z,s[10]=Xi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,s=n.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],f=i[1],h=i[5],u=i[9],d=i[13],p=i[2],g=i[6],v=i[10],m=i[14],M=i[3],_=i[7],x=i[11],E=i[15],A=s[0],b=s[4],w=s[8],y=s[12],S=s[1],R=s[5],F=s[9],k=s[13],L=s[2],B=s[6],Y=s[10],ee=s[14],K=s[3],fe=s[7],pe=s[11],_e=s[15];return r[0]=a*A+o*S+l*L+c*K,r[4]=a*b+o*R+l*B+c*fe,r[8]=a*w+o*F+l*Y+c*pe,r[12]=a*y+o*k+l*ee+c*_e,r[1]=f*A+h*S+u*L+d*K,r[5]=f*b+h*R+u*B+d*fe,r[9]=f*w+h*F+u*Y+d*pe,r[13]=f*y+h*k+u*ee+d*_e,r[2]=p*A+g*S+v*L+m*K,r[6]=p*b+g*R+v*B+m*fe,r[10]=p*w+g*F+v*Y+m*pe,r[14]=p*y+g*k+v*ee+m*_e,r[3]=M*A+_*S+x*L+E*K,r[7]=M*b+_*R+x*B+E*fe,r[11]=M*w+_*F+x*Y+E*pe,r[15]=M*y+_*k+x*ee+E*_e,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],f=e[2],h=e[6],u=e[10],d=e[14],p=e[3],g=e[7],v=e[11],m=e[15];return p*(+r*l*h-s*c*h-r*o*u+i*c*u+s*o*d-i*l*d)+g*(+n*l*d-n*c*u+r*a*u-s*a*d+s*c*f-r*l*f)+v*(+n*c*h-n*o*d-r*a*h+i*a*d+r*o*f-i*c*f)+m*(-s*o*f-n*l*h+n*o*u+s*a*h-i*a*u+i*l*f)}transpose(){let e=this.elements,n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=n,s[14]=i),this}invert(){let e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8],h=e[9],u=e[10],d=e[11],p=e[12],g=e[13],v=e[14],m=e[15],M=h*v*c-g*u*c+g*l*d-o*v*d-h*l*m+o*u*m,_=p*u*c-f*v*c-p*l*d+a*v*d+f*l*m-a*u*m,x=f*g*c-p*h*c+p*o*d-a*g*d-f*o*m+a*h*m,E=p*h*l-f*g*l-p*o*u+a*g*u+f*o*v-a*h*v,A=n*M+i*_+s*x+r*E;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let b=1/A;return e[0]=M*b,e[1]=(g*u*r-h*v*r-g*s*d+i*v*d+h*s*m-i*u*m)*b,e[2]=(o*v*r-g*l*r+g*s*c-i*v*c-o*s*m+i*l*m)*b,e[3]=(h*l*r-o*u*r-h*s*c+i*u*c+o*s*d-i*l*d)*b,e[4]=_*b,e[5]=(f*v*r-p*u*r+p*s*d-n*v*d-f*s*m+n*u*m)*b,e[6]=(p*l*r-a*v*r-p*s*c+n*v*c+a*s*m-n*l*m)*b,e[7]=(a*u*r-f*l*r+f*s*c-n*u*c-a*s*d+n*l*d)*b,e[8]=x*b,e[9]=(p*h*r-f*g*r-p*i*d+n*g*d+f*i*m-n*h*m)*b,e[10]=(a*g*r-p*o*r+p*i*c-n*g*c-a*i*m+n*o*m)*b,e[11]=(f*o*r-a*h*r-f*i*c+n*h*c+a*i*d-n*o*d)*b,e[12]=E*b,e[13]=(f*g*s-p*h*s+p*i*u-n*g*u-f*i*v+n*h*v)*b,e[14]=(p*o*s-a*g*s-p*i*l+n*g*l+a*i*v-n*o*v)*b,e[15]=(a*h*s-f*o*s+f*i*l-n*h*l-a*i*u+n*o*u)*b,this}scale(e){let n=this.elements,i=e.x,s=e.y,r=e.z;return n[0]*=i,n[4]*=s,n[8]*=r,n[1]*=i,n[5]*=s,n[9]*=r,n[2]*=i,n[6]*=s,n[10]*=r,n[3]*=i,n[7]*=s,n[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){let n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){let i=Math.cos(n),s=Math.sin(n),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,f=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,f*o+i,f*l-s*a,0,c*l-s*o,f*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,n,s,1,0,0,0,0,1),this}compose(e,n,i){let s=this.elements,r=n._x,a=n._y,o=n._z,l=n._w,c=r+r,f=a+a,h=o+o,u=r*c,d=r*f,p=r*h,g=a*f,v=a*h,m=o*h,M=l*c,_=l*f,x=l*h,E=i.x,A=i.y,b=i.z;return s[0]=(1-(g+m))*E,s[1]=(d+x)*E,s[2]=(p-_)*E,s[3]=0,s[4]=(d-x)*A,s[5]=(1-(u+m))*A,s[6]=(v+M)*A,s[7]=0,s[8]=(p+_)*b,s[9]=(v-M)*b,s[10]=(1-(u+g))*b,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,n,i){let s=this.elements,r=co.set(s[0],s[1],s[2]).length(),a=co.set(s[4],s[5],s[6]).length(),o=co.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Ms.copy(this);let c=1/r,f=1/a,h=1/o;return Ms.elements[0]*=c,Ms.elements[1]*=c,Ms.elements[2]*=c,Ms.elements[4]*=f,Ms.elements[5]*=f,Ms.elements[6]*=f,Ms.elements[8]*=h,Ms.elements[9]*=h,Ms.elements[10]*=h,n.setFromRotationMatrix(Ms),i.x=r,i.y=a,i.z=o,this}makePerspective(e,n,i,s,r,a,o=Hs){let l=this.elements,c=2*r/(n-e),f=2*r/(i-s),h=(n+e)/(n-e),u=(i+s)/(i-s),d,p;if(o===Hs)d=-(a+r)/(a-r),p=-2*a*r/(a-r);else if(o===Dl)d=-a/(a-r),p=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=f,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,n,i,s,r,a,o=Hs){let l=this.elements,c=1/(n-e),f=1/(i-s),h=1/(a-r),u=(n+e)*c,d=(i+s)*f,p,g;if(o===Hs)p=(a+r)*h,g=-2*h;else if(o===Dl)p=r*h,g=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*f,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=g,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let n=this.elements,i=e.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}},co=new H,Ms=new rn,C_=new H(0,0,0),R_=new H(1,1,1),Dr=new H,gf=new H,Xi=new H,Fg=new rn,Ug=new mr,$i=class t{constructor(e=0,n=0,i=0,s=t.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,s=this._order){return this._x=e,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],f=s[9],h=s[2],u=s[6],d=s[10];switch(n){case"XYZ":this._y=Math.asin(Ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ot(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ot(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ot(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ot(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return Fg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Fg,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return Ug.setFromEuler(this),this.setFromQuaternion(Ug,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$i.DEFAULT_ORDER="XYZ";var Ao=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},P_=0,Bg=new H,fo=new mr,lr=new rn,vf=new H,Ml=new H,I_=new H,L_=new mr,Ng=new H(1,0,0),Og=new H(0,1,0),zg=new H(0,0,1),Vg={type:"added"},D_={type:"removed"},ho={type:"childadded",child:null},hp={type:"childremoved",child:null},En=class t extends pr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:P_++}),this.uuid=Ra(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=t.DEFAULT_UP.clone();let e=new H,n=new $i,i=new mr,s=new H(1,1,1);function r(){i.setFromEuler(n,!1)}function a(){n.setFromQuaternion(i,void 0,!1)}n._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new rn},normalMatrix:{value:new Ut}}),this.matrix=new rn,this.matrixWorld=new rn,this.matrixAutoUpdate=t.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ao,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return fo.setFromAxisAngle(e,n),this.quaternion.multiply(fo),this}rotateOnWorldAxis(e,n){return fo.setFromAxisAngle(e,n),this.quaternion.premultiply(fo),this}rotateX(e){return this.rotateOnAxis(Ng,e)}rotateY(e){return this.rotateOnAxis(Og,e)}rotateZ(e){return this.rotateOnAxis(zg,e)}translateOnAxis(e,n){return Bg.copy(e).applyQuaternion(this.quaternion),this.position.add(Bg.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(Ng,e)}translateY(e){return this.translateOnAxis(Og,e)}translateZ(e){return this.translateOnAxis(zg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(lr.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?vf.copy(e):vf.set(e,n,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ml.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?lr.lookAt(Ml,vf,this.up):lr.lookAt(vf,Ml,this.up),this.quaternion.setFromRotationMatrix(lr),s&&(lr.extractRotation(s.matrixWorld),fo.setFromRotationMatrix(lr),this.quaternion.premultiply(fo.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Vg),ho.child=e,this.dispatchEvent(ho),ho.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(D_),hp.child=e,this.dispatchEvent(hp),hp.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),lr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),lr.multiply(e.parent.matrixWorld)),e.applyMatrix4(lr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Vg),ho.child=e,this.dispatchEvent(ho),ho.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,n);if(a!==void 0)return a}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ml,e,I_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ml,L_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(e)}traverseAncestors(e){let n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?{min:o.boundingBox.min.toArray(),max:o.boundingBox.max.toArray()}:void 0,boundingSphere:o.boundingSphere?{radius:o.boundingSphere.radius,center:o.boundingSphere.center.toArray()}:void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:this.boundingSphere.center.toArray(),radius:this.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:this.boundingBox.min.toArray(),max:this.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(n){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),f=a(e.images),h=a(e.shapes),u=a(e.skeletons),d=a(e.animations),p=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),f.length>0&&(i.images=f),h.length>0&&(i.shapes=h),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){let l=[];for(let c in o){let f=o[c];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};En.DEFAULT_UP=new H(0,1,0);En.DEFAULT_MATRIX_AUTO_UPDATE=!0;En.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var bs=new H,cr=new H,up=new H,fr=new H,uo=new H,po=new H,Hg=new H,dp=new H,pp=new H,mp=new H,gp=new sn,vp=new sn,xp=new sn,hr=class t{constructor(e=new H,n=new H,i=new H){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,s){s.subVectors(i,n),bs.subVectors(e,n),s.cross(bs);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,n,i,s,r){bs.subVectors(s,n),cr.subVectors(i,n),up.subVectors(e,n);let a=bs.dot(bs),o=bs.dot(cr),l=bs.dot(up),c=cr.dot(cr),f=cr.dot(up),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let u=1/h,d=(c*l-o*f)*u,p=(a*f-o*l)*u;return r.set(1-d-p,p,d)}static containsPoint(e,n,i,s){return this.getBarycoord(e,n,i,s,fr)===null?!1:fr.x>=0&&fr.y>=0&&fr.x+fr.y<=1}static getInterpolation(e,n,i,s,r,a,o,l){return this.getBarycoord(e,n,i,s,fr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,fr.x),l.addScaledVector(a,fr.y),l.addScaledVector(o,fr.z),l)}static getInterpolatedAttribute(e,n,i,s,r,a){return gp.setScalar(0),vp.setScalar(0),xp.setScalar(0),gp.fromBufferAttribute(e,n),vp.fromBufferAttribute(e,i),xp.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(gp,r.x),a.addScaledVector(vp,r.y),a.addScaledVector(xp,r.z),a}static isFrontFacing(e,n,i,s){return bs.subVectors(i,n),cr.subVectors(e,n),bs.cross(cr).dot(s)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,s){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,n,i,s){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return bs.subVectors(this.c,this.b),cr.subVectors(this.a,this.b),bs.cross(cr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return t.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return t.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,s,r){return t.getInterpolation(e,this.a,this.b,this.c,n,i,s,r)}containsPoint(e){return t.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return t.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){let i=this.a,s=this.b,r=this.c,a,o;uo.subVectors(s,i),po.subVectors(r,i),dp.subVectors(e,i);let l=uo.dot(dp),c=po.dot(dp);if(l<=0&&c<=0)return n.copy(i);pp.subVectors(e,s);let f=uo.dot(pp),h=po.dot(pp);if(f>=0&&h<=f)return n.copy(s);let u=l*h-f*c;if(u<=0&&l>=0&&f<=0)return a=l/(l-f),n.copy(i).addScaledVector(uo,a);mp.subVectors(e,r);let d=uo.dot(mp),p=po.dot(mp);if(p>=0&&d<=p)return n.copy(r);let g=d*c-l*p;if(g<=0&&c>=0&&p<=0)return o=c/(c-p),n.copy(i).addScaledVector(po,o);let v=f*p-d*h;if(v<=0&&h-f>=0&&d-p>=0)return Hg.subVectors(r,s),o=(h-f)/(h-f+(d-p)),n.copy(s).addScaledVector(Hg,o);let m=1/(v+g+u);return a=g*m,o=u*m,n.copy(i).addScaledVector(uo,a).addScaledVector(po,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},q1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},kr={h:0,s:0,l:0},xf={h:0,s:0,l:0};function yp(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}var ct=class{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=An){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,jt.toWorkingColorSpace(this,n),this}setRGB(e,n,i,s=jt.workingColorSpace){return this.r=e,this.g=n,this.b=i,jt.toWorkingColorSpace(this,s),this}setHSL(e,n,i,s=jt.workingColorSpace){if(e=am(e,1),n=Ot(n,0,1),i=Ot(i,0,1),n===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+n):i+n-i*n,a=2*i-r;this.r=yp(a,r,e+1/3),this.g=yp(a,r,e),this.b=yp(a,r,e-1/3)}return jt.toWorkingColorSpace(this,s),this}setStyle(e,n=An){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,n);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,n);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,n);if(a===6)return this.setHex(parseInt(r,16),n);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=An){let i=q1[e.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ur(e.r),this.g=ur(e.g),this.b=ur(e.b),this}copyLinearToSRGB(e){return this.r=Mo(e.r),this.g=Mo(e.g),this.b=Mo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=An){return jt.fromWorkingColorSpace(pi.copy(this),e),Math.round(Ot(pi.r*255,0,255))*65536+Math.round(Ot(pi.g*255,0,255))*256+Math.round(Ot(pi.b*255,0,255))}getHexString(e=An){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=jt.workingColorSpace){jt.fromWorkingColorSpace(pi.copy(this),n);let i=pi.r,s=pi.g,r=pi.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,f=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=f<=.5?h/(a+o):h/(2-a-o),a){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=f,e}getRGB(e,n=jt.workingColorSpace){return jt.fromWorkingColorSpace(pi.copy(this),n),e.r=pi.r,e.g=pi.g,e.b=pi.b,e}getStyle(e=An){jt.fromWorkingColorSpace(pi.copy(this),e);let n=pi.r,i=pi.g,s=pi.b;return e!==An?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,n,i){return this.getHSL(kr),this.setHSL(kr.h+e,kr.s+n,kr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(kr),e.getHSL(xf);let i=Cl(kr.h,xf.h,n),s=Cl(kr.s,xf.s,n),r=Cl(kr.l,xf.l,n);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let n=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*n+r[3]*i+r[6]*s,this.g=r[1]*n+r[4]*i+r[7]*s,this.b=r[2]*n+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pi=new ct;ct.NAMES=q1;var k_=0,qs=class extends pr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:k_++}),this.uuid=Ra(),this.name="",this.type="Material",this.blending=ws,this.side=Ss,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vf,this.blendDst=Hf,this.blendEquation=Ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ct(0,0,0),this.blendAlpha=0,this.depthFunc=va,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Dp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ga,this.stencilZFail=ga,this.stencilZPass=ga,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let n in e){let i=e[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(e){let n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ws&&(i.blending=this.blending),this.side!==Ss&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Vf&&(i.blendSrc=this.blendSrc),this.blendDst!==Hf&&(i.blendDst=this.blendDst),this.blendEquation!==Ts&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==va&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Dp&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ga&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ga&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ga&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(n){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let n=e.clippingPlanes,i=null;if(n!==null){let s=n.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=n[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Yt=class extends qs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $i,this.combine=Yp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Vn=new H,yf=new Oe,F_=0,Qn=class{constructor(e,n,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:F_++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=kp,this.updateRanges=[],this.gpuType=Ps,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=n.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)yf.fromBufferAttribute(this,n),yf.applyMatrix3(e),this.setXY(n,yf.x,yf.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Vn.fromBufferAttribute(this,n),Vn.applyMatrix3(e),this.setXYZ(n,Vn.x,Vn.y,Vn.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)Vn.fromBufferAttribute(this,n),Vn.applyMatrix4(e),this.setXYZ(n,Vn.x,Vn.y,Vn.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Vn.fromBufferAttribute(this,n),Vn.applyNormalMatrix(e),this.setXYZ(n,Vn.x,Vn.y,Vn.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Vn.fromBufferAttribute(this,n),Vn.transformDirection(e),this.setXYZ(n,Vn.x,Vn.y,Vn.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=yo(i,this.array)),i}setComponent(e,n,i){return this.normalized&&(i=Si(i,this.array)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=yo(n,this.array)),n}setX(e,n){return this.normalized&&(n=Si(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=yo(n,this.array)),n}setY(e,n){return this.normalized&&(n=Si(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=yo(n,this.array)),n}setZ(e,n){return this.normalized&&(n=Si(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=yo(n,this.array)),n}setW(e,n){return this.normalized&&(n=Si(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=Si(n,this.array),i=Si(i,this.array)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,s){return e*=this.itemSize,this.normalized&&(n=Si(n,this.array),i=Si(i,this.array),s=Si(s,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,n,i,s,r){return e*=this.itemSize,this.normalized&&(n=Si(n,this.array),i=Si(i,this.array),s=Si(s,this.array),r=Si(r,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==kp&&(e.usage=this.usage),e}};var Fl=class extends Qn{constructor(e,n,i){super(new Uint16Array(e),n,i)}};var Ul=class extends Qn{constructor(e,n,i){super(new Uint32Array(e),n,i)}};var At=class extends Qn{constructor(e,n,i){super(new Float32Array(e),n,i)}},U_=0,ns=new rn,_p=new En,mo=new H,qi=new Ws,bl=new Ws,Jn=new H,Gt=class t extends pr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:U_++}),this.uuid=Ra(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(om(e)?Ul:Fl)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ut().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ns.makeRotationFromQuaternion(e),this.applyMatrix4(ns),this}rotateX(e){return ns.makeRotationX(e),this.applyMatrix4(ns),this}rotateY(e){return ns.makeRotationY(e),this.applyMatrix4(ns),this}rotateZ(e){return ns.makeRotationZ(e),this.applyMatrix4(ns),this}translate(e,n,i){return ns.makeTranslation(e,n,i),this.applyMatrix4(ns),this}scale(e,n,i){return ns.makeScale(e,n,i),this.applyMatrix4(ns),this}lookAt(e){return _p.lookAt(e),_p.updateMatrix(),this.applyMatrix4(_p.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(mo).negate(),this.translate(mo.x,mo.y,mo.z),this}setFromPoints(e){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new At(i,3))}else{let i=Math.min(e.length,n.count);for(let s=0;s<i;s++){let r=e[s];n.setXYZ(s,r.x,r.y,r.z||0)}e.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ws);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,s=n.length;i<s;i++){let r=n[i];qi.setFromBufferAttribute(r),this.morphTargetsRelative?(Jn.addVectors(this.boundingBox.min,qi.min),this.boundingBox.expandByPoint(Jn),Jn.addVectors(this.boundingBox.max,qi.max),this.boundingBox.expandByPoint(Jn)):(this.boundingBox.expandByPoint(qi.min),this.boundingBox.expandByPoint(qi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xs);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){let i=this.boundingSphere.center;if(qi.setFromBufferAttribute(e),n)for(let r=0,a=n.length;r<a;r++){let o=n[r];bl.setFromBufferAttribute(o),this.morphTargetsRelative?(Jn.addVectors(qi.min,bl.min),qi.expandByPoint(Jn),Jn.addVectors(qi.max,bl.max),qi.expandByPoint(Jn)):(qi.expandByPoint(bl.min),qi.expandByPoint(bl.max))}qi.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Jn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Jn));if(n)for(let r=0,a=n.length;r<a;r++){let o=n[r],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)Jn.fromBufferAttribute(o,c),l&&(mo.fromBufferAttribute(e,c),Jn.add(mo)),s=Math.max(s,i.distanceToSquared(Jn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,s=n.normal,r=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Qn(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let w=0;w<i.count;w++)o[w]=new H,l[w]=new H;let c=new H,f=new H,h=new H,u=new Oe,d=new Oe,p=new Oe,g=new H,v=new H;function m(w,y,S){c.fromBufferAttribute(i,w),f.fromBufferAttribute(i,y),h.fromBufferAttribute(i,S),u.fromBufferAttribute(r,w),d.fromBufferAttribute(r,y),p.fromBufferAttribute(r,S),f.sub(c),h.sub(c),d.sub(u),p.sub(u);let R=1/(d.x*p.y-p.x*d.y);isFinite(R)&&(g.copy(f).multiplyScalar(p.y).addScaledVector(h,-d.y).multiplyScalar(R),v.copy(h).multiplyScalar(d.x).addScaledVector(f,-p.x).multiplyScalar(R),o[w].add(g),o[y].add(g),o[S].add(g),l[w].add(v),l[y].add(v),l[S].add(v))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let w=0,y=M.length;w<y;++w){let S=M[w],R=S.start,F=S.count;for(let k=R,L=R+F;k<L;k+=3)m(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let _=new H,x=new H,E=new H,A=new H;function b(w){E.fromBufferAttribute(s,w),A.copy(E);let y=o[w];_.copy(y),_.sub(E.multiplyScalar(E.dot(y))).normalize(),x.crossVectors(A,y);let R=x.dot(l[w])<0?-1:1;a.setXYZW(w,_.x,_.y,_.z,R)}for(let w=0,y=M.length;w<y;++w){let S=M[w],R=S.start,F=S.count;for(let k=R,L=R+F;k<L;k+=3)b(e.getX(k+0)),b(e.getX(k+1)),b(e.getX(k+2))}}computeVertexNormals(){let e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Qn(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let s=new H,r=new H,a=new H,o=new H,l=new H,c=new H,f=new H,h=new H;if(e)for(let u=0,d=e.count;u<d;u+=3){let p=e.getX(u+0),g=e.getX(u+1),v=e.getX(u+2);s.fromBufferAttribute(n,p),r.fromBufferAttribute(n,g),a.fromBufferAttribute(n,v),f.subVectors(a,r),h.subVectors(s,r),f.cross(h),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,v),o.add(f),l.add(f),c.add(f),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(v,c.x,c.y,c.z)}else for(let u=0,d=n.count;u<d;u+=3)s.fromBufferAttribute(n,u+0),r.fromBufferAttribute(n,u+1),a.fromBufferAttribute(n,u+2),f.subVectors(a,r),h.subVectors(s,r),f.cross(h),i.setXYZ(u+0,f.x,f.y,f.z),i.setXYZ(u+1,f.x,f.y,f.z),i.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)Jn.fromBufferAttribute(e,n),Jn.normalize(),e.setXYZ(n,Jn.x,Jn.y,Jn.z)}toNonIndexed(){function e(o,l){let c=o.array,f=o.itemSize,h=o.normalized,u=new c.constructor(l.length*f),d=0,p=0;for(let g=0,v=l.length;g<v;g++){o.isInterleavedBufferAttribute?d=l[g]*o.data.stride+o.offset:d=l[g]*f;for(let m=0;m<f;m++)u[p++]=c[d++]}return new Qn(u,f,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new t,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);n.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let f=0,h=c.length;f<h;f++){let u=c[f],d=e(u,i);l.push(d)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let h=0,u=c.length;h<u;h++){let d=c[h];f.push(d.toJSON(e.data))}f.length>0&&(s[l]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(n))}let r=e.morphAttributes;for(let c in r){let f=[],h=r[c];for(let u=0,d=h.length;u<d;u++)f.push(h[u].clone(n));this.morphAttributes[c]=f}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,f=a.length;c<f;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gg=new rn,pa=new xa,_f=new Xs,Wg=new H,Mf=new H,bf=new H,Sf=new H,Mp=new H,wf=new H,Xg=new H,Tf=new H,en=class extends En{constructor(e=new Gt,n=new Yt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,n){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;n.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){wf.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let f=o[l],h=r[l];f!==0&&(Mp.fromBufferAttribute(h,e),a?wf.addScaledVector(Mp,f):wf.addScaledVector(Mp.sub(n),f))}n.add(wf)}return n}raycast(e,n){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),_f.copy(i.boundingSphere),_f.applyMatrix4(r),pa.copy(e.ray).recast(e.near),!(_f.containsPoint(pa.origin)===!1&&(pa.intersectSphere(_f,Wg)===null||pa.origin.distanceToSquared(Wg)>(e.far-e.near)**2))&&(Gg.copy(r).invert(),pa.copy(e.ray).applyMatrix4(Gg),!(i.boundingBox!==null&&pa.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,pa)))}_computeIntersections(e,n,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,h=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,g=u.length;p<g;p++){let v=u[p],m=a[v.materialIndex],M=Math.max(v.start,d.start),_=Math.min(o.count,Math.min(v.start+v.count,d.start+d.count));for(let x=M,E=_;x<E;x+=3){let A=o.getX(x),b=o.getX(x+1),w=o.getX(x+2);s=Af(this,m,e,i,c,f,h,A,b,w),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=v.materialIndex,n.push(s))}}else{let p=Math.max(0,d.start),g=Math.min(o.count,d.start+d.count);for(let v=p,m=g;v<m;v+=3){let M=o.getX(v),_=o.getX(v+1),x=o.getX(v+2);s=Af(this,a,e,i,c,f,h,M,_,x),s&&(s.faceIndex=Math.floor(v/3),n.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,g=u.length;p<g;p++){let v=u[p],m=a[v.materialIndex],M=Math.max(v.start,d.start),_=Math.min(l.count,Math.min(v.start+v.count,d.start+d.count));for(let x=M,E=_;x<E;x+=3){let A=x,b=x+1,w=x+2;s=Af(this,m,e,i,c,f,h,A,b,w),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=v.materialIndex,n.push(s))}}else{let p=Math.max(0,d.start),g=Math.min(l.count,d.start+d.count);for(let v=p,m=g;v<m;v+=3){let M=v,_=v+1,x=v+2;s=Af(this,a,e,i,c,f,h,M,_,x),s&&(s.faceIndex=Math.floor(v/3),n.push(s))}}}};function B_(t,e,n,i,s,r,a,o){let l;if(e.side===Ti?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Ss,o),l===null)return null;Tf.copy(o),Tf.applyMatrix4(t.matrixWorld);let c=n.ray.origin.distanceTo(Tf);return c<n.near||c>n.far?null:{distance:c,point:Tf.clone(),object:t}}function Af(t,e,n,i,s,r,a,o,l,c){t.getVertexPosition(o,Mf),t.getVertexPosition(l,bf),t.getVertexPosition(c,Sf);let f=B_(t,e,n,i,Mf,bf,Sf,Xg);if(f){let h=new H;hr.getBarycoord(Xg,Mf,bf,Sf,h),s&&(f.uv=hr.getInterpolatedAttribute(s,o,l,c,h,new Oe)),r&&(f.uv1=hr.getInterpolatedAttribute(r,o,l,c,h,new Oe)),a&&(f.normal=hr.getInterpolatedAttribute(a,o,l,c,h,new H),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new H,materialIndex:0};hr.getNormal(Mf,bf,Sf,u.normal),f.face=u,f.barycoord=h}return f}var is=class t extends Gt{constructor(e=1,n=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],f=[],h=[],u=0,d=0;p("z","y","x",-1,-1,i,n,e,a,r,0),p("z","y","x",1,-1,i,n,-e,a,r,1),p("x","z","y",1,1,e,i,n,s,a,2),p("x","z","y",1,-1,e,i,-n,s,a,3),p("x","y","z",1,-1,e,n,i,s,r,4),p("x","y","z",-1,-1,e,n,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new At(c,3)),this.setAttribute("normal",new At(f,3)),this.setAttribute("uv",new At(h,2));function p(g,v,m,M,_,x,E,A,b,w,y){let S=x/b,R=E/w,F=x/2,k=E/2,L=A/2,B=b+1,Y=w+1,ee=0,K=0,fe=new H;for(let pe=0;pe<Y;pe++){let _e=pe*R-k;for(let ke=0;ke<B;ke++){let Ge=ke*S-F;fe[g]=Ge*M,fe[v]=_e*_,fe[m]=L,c.push(fe.x,fe.y,fe.z),fe[g]=0,fe[v]=0,fe[m]=A>0?1:-1,f.push(fe.x,fe.y,fe.z),h.push(ke/b),h.push(1-pe/w),ee+=1}}for(let pe=0;pe<w;pe++)for(let _e=0;_e<b;_e++){let ke=u+_e+B*pe,Ge=u+_e+B*(pe+1),ue=u+(_e+1)+B*(pe+1),xe=u+(_e+1)+B*pe;l.push(ke,Ge,xe),l.push(Ge,ue,xe),K+=6}o.addGroup(d,K,y),d+=K,u+=ee}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Pa(t){let e={};for(let n in t){e[n]={};for(let i in t[n]){let s=t[n][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=s.clone():Array.isArray(s)?e[n][i]=s.slice():e[n][i]=s}}return e}function gi(t){let e={};for(let n=0;n<t.length;n++){let i=Pa(t[n]);for(let s in i)e[s]=i[s]}return e}function N_(t){let e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function lm(t){let e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:jt.workingColorSpace}var yr={clone:Pa,merge:gi},O_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,z_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Dt=class extends qs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=O_,this.fragmentShader=z_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Pa(e.uniforms),this.uniformsGroups=N_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?n.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?n.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?n.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?n.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?n.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?n.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?n.uniforms[s]={type:"m4",value:a.toArray()}:n.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}},Bl=class extends En{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new rn,this.projectionMatrix=new rn,this.projectionMatrixInverse=new rn,this.coordinateSystem=Hs}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Fr=new H,qg=new Oe,$g=new Oe,ri=class extends Bl{constructor(e=50,n=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let n=.5*this.getFilmHeight()/e;this.fov=So*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(_o*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return So*2*Math.atan(Math.tan(_o*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){Fr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Fr.x,Fr.y).multiplyScalar(-e/Fr.z),Fr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Fr.x,Fr.y).multiplyScalar(-e/Fr.z)}getViewSize(e,n){return this.getViewBounds(e,qg,$g),n.subVectors($g,qg)}setViewOffset(e,n,i,s,r,a){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,n=e*Math.tan(_o*.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,n-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,n,n-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}},go=-90,vo=1,Yf=class extends En{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ri(go,vo,e,n);s.layers=this.layers,this.add(s);let r=new ri(go,vo,e,n);r.layers=this.layers,this.add(r);let a=new ri(go,vo,e,n);a.layers=this.layers,this.add(a);let o=new ri(go,vo,e,n);o.layers=this.layers,this.add(o);let l=new ri(go,vo,e,n);l.layers=this.layers,this.add(l);let c=new ri(go,vo,e,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,n=this.children.concat(),[i,s,r,a,o,l]=n;for(let c of n)this.remove(c);if(e===Hs)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Dl)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of n)this.add(c),c.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,f]=this.children,h=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(n,r),e.setRenderTarget(i,1,s),e.render(n,a),e.setRenderTarget(i,2,s),e.render(n,o),e.setRenderTarget(i,3,s),e.render(n,l),e.setRenderTarget(i,4,s),e.render(n,c),i.texture.generateMipmaps=g,e.setRenderTarget(i,5,s),e.render(n,f),e.setRenderTarget(h,u,d),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Nl=class extends wi{constructor(e=[],n=Ea,i,s,r,a,o,l,c,f){super(e,n,i,s,r,a,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Kf=class extends Hn{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Nl(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:ei}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new is(5,5,5),r=new Dt({name:"CubemapFromEquirect",uniforms:Pa(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ti,blending:Es});r.uniforms.tEquirect.value=n;let a=new en(s,r),o=n.minFilter;return n.minFilter===rs&&(n.minFilter=ei),new Yf(1,10,this).update(e,a),n.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,n=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(n,i,s);e.setRenderTarget(r)}},kt=class extends En{constructor(){super(),this.isGroup=!0,this.type="Group"}},V_={type:"move"},Eo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new kt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new kt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new kt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let n=this._hand;if(n)for(let i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let g of e.hand.values()){let v=n.getJointPose(g,i),m=this._getHandJoint(c,g);v!==null&&(m.matrix.fromArray(v.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=v.radius),m.visible=v!==null}let f=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],u=f.position.distanceTo(h.position),d=.02,p=.005;c.inputState.pinching&&u>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=n.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=n.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(V_)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){let i=new kt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}};var ya=class extends En{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $i,this.environmentIntensity=1,this.environmentRotation=new $i,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}};var Co=class extends wi{constructor(e=null,n=1,i=1,s,r,a,o,l,c=Fi,f=Fi,h,u){super(null,a,o,l,c,f,s,r,h,u),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var _a=class extends Qn{constructor(e,n,i,s=1){super(e,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},xo=new rn,Yg=new rn,Ef=[],Kg=new Ws,H_=new rn,Sl=new en,wl=new Xs,As=class extends en{constructor(e,n,i){super(e,n),this.isInstancedMesh=!0,this.instanceMatrix=new _a(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,H_)}computeBoundingBox(){let e=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new Ws),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,xo),Kg.copy(e.boundingBox).applyMatrix4(xo),this.boundingBox.union(Kg)}computeBoundingSphere(){let e=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new Xs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,xo),wl.copy(e.boundingSphere).applyMatrix4(xo),this.boundingSphere.union(wl)}copy(e,n){return super.copy(e,n),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,n){n.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,n){n.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,n){let i=n.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,n){let i=this.matrixWorld,s=this.count;if(Sl.geometry=this.geometry,Sl.material=this.material,Sl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wl.copy(this.boundingSphere),wl.applyMatrix4(i),e.ray.intersectsSphere(wl)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,xo),Yg.multiplyMatrices(i,xo),Sl.matrixWorld=Yg,Sl.raycast(e,Ef);for(let a=0,o=Ef.length;a<o;a++){let l=Ef[a];l.instanceId=r,l.object=this,n.push(l)}Ef.length=0}}setColorAt(e,n){this.instanceColor===null&&(this.instanceColor=new _a(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,n){n.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,n){let i=n.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Co(new Float32Array(s*this.count),s,this.count,zh,Ps));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},bp=new H,G_=new H,W_=new Ut,Vs=class{constructor(e=new H(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,s){return this.normal.set(e,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){let s=bp.subVectors(i,n).cross(G_.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n){let i=e.delta(bp),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:n.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){let i=n||W_.getNormalMatrix(e),s=this.coplanarPoint(bp).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ma=new Xs,Cf=new H,Ro=class{constructor(e=new Vs,n=new Vs,i=new Vs,s=new Vs,r=new Vs,a=new Vs){this.planes=[e,n,i,s,r,a]}set(e,n,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(n),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=Hs){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],f=s[5],h=s[6],u=s[7],d=s[8],p=s[9],g=s[10],v=s[11],m=s[12],M=s[13],_=s[14],x=s[15];if(i[0].setComponents(l-r,u-c,v-d,x-m).normalize(),i[1].setComponents(l+r,u+c,v+d,x+m).normalize(),i[2].setComponents(l+a,u+f,v+p,x+M).normalize(),i[3].setComponents(l-a,u-f,v-p,x-M).normalize(),i[4].setComponents(l-o,u-h,v-g,x-_).normalize(),n===Hs)i[5].setComponents(l+o,u+h,v+g,x+_).normalize();else if(n===Dl)i[5].setComponents(o,h,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ma.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),ma.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ma)}intersectsSprite(e){return ma.center.set(0,0,0),ma.radius=.7071067811865476,ma.applyMatrix4(e.matrixWorld),this.intersectsSphere(ma)}intersectsSphere(e){let n=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(n[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let n=this.planes;for(let i=0;i<6;i++){let s=n[i];if(Cf.x=s.normal.x>0?e.max.x:e.min.x,Cf.y=s.normal.y>0?e.max.y:e.min.y,Cf.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Cf)<0)return!1}return!0}containsPoint(e){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ss=class extends qs{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ct(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Zf=new H,jf=new H,Zg=new rn,Tl=new xa,Rf=new Xs,Sp=new H,jg=new H,Ma=class extends En{constructor(e=new Gt,n=new ss){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let n=e.attributes.position,i=[0];for(let s=1,r=n.count;s<r;s++)Zf.fromBufferAttribute(n,s-1),jf.fromBufferAttribute(n,s),i[s]=i[s-1],i[s]+=Zf.distanceTo(jf);e.setAttribute("lineDistance",new At(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,n){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Rf.copy(i.boundingSphere),Rf.applyMatrix4(s),Rf.radius+=r,e.ray.intersectsSphere(Rf)===!1)return;Zg.copy(s).invert(),Tl.copy(e.ray).applyMatrix4(Zg);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,f=i.index,u=i.attributes.position;if(f!==null){let d=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let g=d,v=p-1;g<v;g+=c){let m=f.getX(g),M=f.getX(g+1),_=Pf(this,e,Tl,l,m,M,g);_&&n.push(_)}if(this.isLineLoop){let g=f.getX(p-1),v=f.getX(d),m=Pf(this,e,Tl,l,g,v,p-1);m&&n.push(m)}}else{let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let g=d,v=p-1;g<v;g+=c){let m=Pf(this,e,Tl,l,g,g+1,g);m&&n.push(m)}if(this.isLineLoop){let g=Pf(this,e,Tl,l,p-1,d,p-1);g&&n.push(g)}}}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Pf(t,e,n,i,s,r,a){let o=t.geometry.attributes.position;if(Zf.fromBufferAttribute(o,s),jf.fromBufferAttribute(o,r),n.distanceSqToSegment(Zf,jf,Sp,jg)>i)return;Sp.applyMatrix4(t.matrixWorld);let c=e.ray.origin.distanceTo(Sp);if(!(c<e.near||c>e.far))return{distance:c,point:jg.clone().applyMatrix4(t.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:t}}var Jg=new H,Qg=new H,ba=class extends Ma{constructor(e,n){super(e,n),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let n=e.attributes.position,i=[];for(let s=0,r=n.count;s<r;s+=2)Jg.fromBufferAttribute(n,s),Qg.fromBufferAttribute(n,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Jg.distanceTo(Qg);e.setAttribute("lineDistance",new At(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ol=class extends Ma{constructor(e,n){super(e,n),this.isLineLoop=!0,this.type="LineLoop"}},Jf=class extends qs{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ct(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},e1=new rn,Fp=new xa,If=new Xs,Lf=new H,zl=class extends En{constructor(e=new Gt,n=new Jf){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,n){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),If.copy(i.boundingSphere),If.applyMatrix4(s),If.radius+=r,e.ray.intersectsSphere(If)===!1)return;e1.copy(s).invert(),Fp.copy(e.ray).applyMatrix4(e1);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,h=i.attributes.position;if(c!==null){let u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=u,g=d;p<g;p++){let v=c.getX(p);Lf.fromBufferAttribute(h,v),t1(Lf,v,l,s,e,n,this)}}else{let u=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let p=u,g=d;p<g;p++)Lf.fromBufferAttribute(h,p),t1(Lf,p,l,s,e,n,this)}}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function t1(t,e,n,i,s,r,a){let o=Fp.distanceSqToPoint(t);if(o<n){let l=new H;Fp.closestPointToPoint(t,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var ti=class extends wi{constructor(e,n,i,s,r,a,o,l,c){super(e,n,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Vl=class extends wi{constructor(e,n,i=Vr,s,r,a,o=Fi,l=Fi,c,f=bo){if(f!==bo&&f!==No)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super(null,s,r,a,o,l,f,i,c),this.isDepthTexture=!0,this.image={width:e,height:n},this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new To(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let n=super.toJSON(e);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}};var gr=class t extends Gt{constructor(e=1,n=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let f=[],h=[],u=[],d=[],p=0,g=[],v=i/2,m=0;M(),a===!1&&(e>0&&_(!0),n>0&&_(!1)),this.setIndex(f),this.setAttribute("position",new At(h,3)),this.setAttribute("normal",new At(u,3)),this.setAttribute("uv",new At(d,2));function M(){let x=new H,E=new H,A=0,b=(n-e)/i;for(let w=0;w<=r;w++){let y=[],S=w/r,R=S*(n-e)+e;for(let F=0;F<=s;F++){let k=F/s,L=k*l+o,B=Math.sin(L),Y=Math.cos(L);E.x=R*B,E.y=-S*i+v,E.z=R*Y,h.push(E.x,E.y,E.z),x.set(B,b,Y).normalize(),u.push(x.x,x.y,x.z),d.push(k,1-S),y.push(p++)}g.push(y)}for(let w=0;w<s;w++)for(let y=0;y<r;y++){let S=g[y][w],R=g[y+1][w],F=g[y+1][w+1],k=g[y][w+1];(e>0||y!==0)&&(f.push(S,R,k),A+=3),(n>0||y!==r-1)&&(f.push(R,F,k),A+=3)}c.addGroup(m,A,0),m+=A}function _(x){let E=p,A=new Oe,b=new H,w=0,y=x===!0?e:n,S=x===!0?1:-1;for(let F=1;F<=s;F++)h.push(0,v*S,0),u.push(0,S,0),d.push(.5,.5),p++;let R=p;for(let F=0;F<=s;F++){let L=F/s*l+o,B=Math.cos(L),Y=Math.sin(L);b.x=y*Y,b.y=v*S,b.z=y*B,h.push(b.x,b.y,b.z),u.push(0,S,0),A.x=B*.5+.5,A.y=Y*.5*S+.5,d.push(A.x,A.y),p++}for(let F=0;F<s;F++){let k=E+F,L=R+F;x===!0?f.push(L,L+1,k):f.push(L+1,L,k),w+=3}c.addGroup(m,w,x===!0?1:2),m+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Hl=class t extends gr{constructor(e=1,n=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,n,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new t(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Qf=class t extends Gt{constructor(e=[],n=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:n,radius:i,detail:s};let r=[],a=[];o(s),c(i),f(),this.setAttribute("position",new At(r,3)),this.setAttribute("normal",new At(r.slice(),3)),this.setAttribute("uv",new At(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){let _=new H,x=new H,E=new H;for(let A=0;A<n.length;A+=3)d(n[A+0],_),d(n[A+1],x),d(n[A+2],E),l(_,x,E,M)}function l(M,_,x,E){let A=E+1,b=[];for(let w=0;w<=A;w++){b[w]=[];let y=M.clone().lerp(x,w/A),S=_.clone().lerp(x,w/A),R=A-w;for(let F=0;F<=R;F++)F===0&&w===A?b[w][F]=y:b[w][F]=y.clone().lerp(S,F/R)}for(let w=0;w<A;w++)for(let y=0;y<2*(A-w)-1;y++){let S=Math.floor(y/2);y%2===0?(u(b[w][S+1]),u(b[w+1][S]),u(b[w][S])):(u(b[w][S+1]),u(b[w+1][S+1]),u(b[w+1][S]))}}function c(M){let _=new H;for(let x=0;x<r.length;x+=3)_.x=r[x+0],_.y=r[x+1],_.z=r[x+2],_.normalize().multiplyScalar(M),r[x+0]=_.x,r[x+1]=_.y,r[x+2]=_.z}function f(){let M=new H;for(let _=0;_<r.length;_+=3){M.x=r[_+0],M.y=r[_+1],M.z=r[_+2];let x=v(M)/2/Math.PI+.5,E=m(M)/Math.PI+.5;a.push(x,1-E)}p(),h()}function h(){for(let M=0;M<a.length;M+=6){let _=a[M+0],x=a[M+2],E=a[M+4],A=Math.max(_,x,E),b=Math.min(_,x,E);A>.9&&b<.1&&(_<.2&&(a[M+0]+=1),x<.2&&(a[M+2]+=1),E<.2&&(a[M+4]+=1))}}function u(M){r.push(M.x,M.y,M.z)}function d(M,_){let x=M*3;_.x=e[x+0],_.y=e[x+1],_.z=e[x+2]}function p(){let M=new H,_=new H,x=new H,E=new H,A=new Oe,b=new Oe,w=new Oe;for(let y=0,S=0;y<r.length;y+=9,S+=6){M.set(r[y+0],r[y+1],r[y+2]),_.set(r[y+3],r[y+4],r[y+5]),x.set(r[y+6],r[y+7],r[y+8]),A.set(a[S+0],a[S+1]),b.set(a[S+2],a[S+3]),w.set(a[S+4],a[S+5]),E.copy(M).add(_).add(x).divideScalar(3);let R=v(E);g(A,S+0,M,R),g(b,S+2,_,R),g(w,S+4,x,R)}}function g(M,_,x,E){E<0&&M.x===1&&(a[_]=M.x-1),x.x===0&&x.z===0&&(a[_]=E/2/Math.PI+.5)}function v(M){return Math.atan2(M.z,-M.x)}function m(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.vertices,e.indices,e.radius,e.details)}};var Df=new H,kf=new H,wp=new H,Ff=new hr,Gl=class extends Gt{constructor(e=null,n=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:n},e!==null){let s=Math.pow(10,4),r=Math.cos(_o*n),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],f=["a","b","c"],h=new Array(3),u={},d=[];for(let p=0;p<l;p+=3){a?(c[0]=a.getX(p),c[1]=a.getX(p+1),c[2]=a.getX(p+2)):(c[0]=p,c[1]=p+1,c[2]=p+2);let{a:g,b:v,c:m}=Ff;if(g.fromBufferAttribute(o,c[0]),v.fromBufferAttribute(o,c[1]),m.fromBufferAttribute(o,c[2]),Ff.getNormal(wp),h[0]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,h[1]=`${Math.round(v.x*s)},${Math.round(v.y*s)},${Math.round(v.z*s)}`,h[2]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let M=0;M<3;M++){let _=(M+1)%3,x=h[M],E=h[_],A=Ff[f[M]],b=Ff[f[_]],w=`${x}_${E}`,y=`${E}_${x}`;y in u&&u[y]?(wp.dot(u[y].normal)<=r&&(d.push(A.x,A.y,A.z),d.push(b.x,b.y,b.z)),u[y]=null):w in u||(u[w]={index0:c[M],index1:c[_],normal:wp.clone()})}}for(let p in u)if(u[p]){let{index0:g,index1:v}=u[p];Df.fromBufferAttribute(o,g),kf.fromBufferAttribute(o,v),d.push(Df.x,Df.y,Df.z),d.push(kf.x,kf.y,kf.z)}this.setAttribute("position",new At(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Yi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,n){let i=this.getUtoTmapping(e);return this.getPoint(i,n)}getPoints(e=5){let n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return n}getSpacedPoints(e=5){let n=[];for(let i=0;i<=e;i++)n.push(this.getPointAt(i/e));return n}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let n=[],i,s=this.getPoint(0),r=0;n.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),n.push(r),s=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,n=null){let i=this.getLengths(),s=0,r=i.length,a;n?a=n:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let f=i[s],u=i[s+1]-f,d=(a-f)/u;return(s+d)/(r-1)}getTangent(e,n){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=n||(a.isVector2?new Oe:new H);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,n){let i=this.getUtoTmapping(e);return this.getTangent(i,n)}computeFrenetFrames(e,n=!1){let i=new H,s=[],r=[],a=[],o=new H,l=new rn;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new H)}r[0]=new H,a[0]=new H;let c=Number.MAX_VALUE,f=Math.abs(s[0].x),h=Math.abs(s[0].y),u=Math.abs(s[0].z);f<=c&&(c=f,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),u<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(Ot(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(n===!0){let d=Math.acos(Ot(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Po=class extends Yi{constructor(e=0,n=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=n,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,n=new Oe){let i=n,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let f=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*f-d*h+this.aX,c=u*h+d*f+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},eh=class extends Po{constructor(e,n,i,s,r,a){super(e,n,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function cm(){let t=0,e=0,n=0,i=0;function s(r,a,o,l){t=r,e=o,n=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,f,h){let u=(a-r)/c-(o-r)/(c+f)+(o-a)/f,d=(o-a)/f-(l-a)/(f+h)+(l-o)/h;u*=f,d*=f,s(a,o,u,d)},calc:function(r){let a=r*r,o=a*r;return t+e*r+n*a+i*o}}}var Uf=new H,Tp=new cm,Ap=new cm,Ep=new cm,Io=class extends Yi{constructor(e=[],n=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=n,this.curveType=i,this.tension=s}getPoint(e,n=new H){let i=n,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,f;this.closed||o>0?c=s[(o-1)%r]:(Uf.subVectors(s[0],s[1]).add(s[0]),c=Uf);let h=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?f=s[(o+2)%r]:(Uf.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=Uf),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(h),d),g=Math.pow(h.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d);g<1e-4&&(g=1),p<1e-4&&(p=g),v<1e-4&&(v=g),Tp.initNonuniformCatmullRom(c.x,h.x,u.x,f.x,p,g,v),Ap.initNonuniformCatmullRom(c.y,h.y,u.y,f.y,p,g,v),Ep.initNonuniformCatmullRom(c.z,h.z,u.z,f.z,p,g,v)}else this.curveType==="catmullrom"&&(Tp.initCatmullRom(c.x,h.x,u.x,f.x,this.tension),Ap.initCatmullRom(c.y,h.y,u.y,f.y,this.tension),Ep.initCatmullRom(c.z,h.z,u.z,f.z,this.tension));return i.set(Tp.calc(l),Ap.calc(l),Ep.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let s=e.points[n];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){let s=this.points[n];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let s=e.points[n];this.points.push(new H().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function n1(t,e,n,i,s){let r=(i-e)*.5,a=(s-n)*.5,o=t*t,l=t*o;return(2*n-2*i+r+a)*l+(-3*n+3*i-2*r-a)*o+r*t+n}function X_(t,e){let n=1-t;return n*n*e}function q_(t,e){return 2*(1-t)*t*e}function $_(t,e){return t*t*e}function Rl(t,e,n,i){return X_(t,e)+q_(t,n)+$_(t,i)}function Y_(t,e){let n=1-t;return n*n*n*e}function K_(t,e){let n=1-t;return 3*n*n*t*e}function Z_(t,e){return 3*(1-t)*t*t*e}function j_(t,e){return t*t*t*e}function Pl(t,e,n,i,s){return Y_(t,e)+K_(t,n)+Z_(t,i)+j_(t,s)}var Wl=class extends Yi{constructor(e=new Oe,n=new Oe,i=new Oe,s=new Oe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=n,this.v2=i,this.v3=s}getPoint(e,n=new Oe){let i=n,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Pl(e,s.x,r.x,a.x,o.x),Pl(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},th=class extends Yi{constructor(e=new H,n=new H,i=new H,s=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=n,this.v2=i,this.v3=s}getPoint(e,n=new H){let i=n,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Pl(e,s.x,r.x,a.x,o.x),Pl(e,s.y,r.y,a.y,o.y),Pl(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Xl=class extends Yi{constructor(e=new Oe,n=new Oe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=n}getPoint(e,n=new Oe){let i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new Oe){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},nh=class extends Yi{constructor(e=new H,n=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=n}getPoint(e,n=new H){let i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new H){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ql=class extends Yi{constructor(e=new Oe,n=new Oe,i=new Oe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new Oe){let i=n,s=this.v0,r=this.v1,a=this.v2;return i.set(Rl(e,s.x,r.x,a.x),Rl(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$l=class extends Yi{constructor(e=new H,n=new H,i=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new H){let i=n,s=this.v0,r=this.v1,a=this.v2;return i.set(Rl(e,s.x,r.x,a.x),Rl(e,s.y,r.y,a.y),Rl(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Yl=class extends Yi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,n=new Oe){let i=n,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],f=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return i.set(n1(o,l.x,c.x,f.x,h.x),n1(o,l.y,c.y,f.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let s=e.points[n];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){let s=this.points[n];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let s=e.points[n];this.points.push(new Oe().fromArray(s))}return this}},ih=Object.freeze({__proto__:null,ArcCurve:eh,CatmullRomCurve3:Io,CubicBezierCurve:Wl,CubicBezierCurve3:th,EllipseCurve:Po,LineCurve:Xl,LineCurve3:nh,QuadraticBezierCurve:ql,QuadraticBezierCurve3:$l,SplineCurve:Yl}),sh=class extends Yi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),n=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(n)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ih[i](n,e))}return this}getPoint(e,n){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,n)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],n=0;for(let i=0,s=this.curves.length;i<s;i++)n+=this.curves[i].getLength(),e.push(n);return this.cacheLengths=e,e}getSpacedPoints(e=40){let n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return this.autoClose&&n.push(n[0]),n}getPoints(e=12){let n=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let f=l[c];i&&i.equals(f)||(n.push(f),i=f)}}return this.autoClose&&n.length>1&&!n[n.length-1].equals(n[0])&&n.push(n[0]),n}copy(e){super.copy(e),this.curves=[];for(let n=0,i=e.curves.length;n<i;n++){let s=e.curves[n];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let n=0,i=this.curves.length;n<i;n++){let s=this.curves[n];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let n=0,i=e.curves.length;n<i;n++){let s=e.curves[n];this.curves.push(new ih[s.type]().fromJSON(s))}return this}},Kl=class extends sh{constructor(e){super(),this.type="Path",this.currentPoint=new Oe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let n=1,i=e.length;n<i;n++)this.lineTo(e[n].x,e[n].y);return this}moveTo(e,n){return this.currentPoint.set(e,n),this}lineTo(e,n){let i=new Xl(this.currentPoint.clone(),new Oe(e,n));return this.curves.push(i),this.currentPoint.set(e,n),this}quadraticCurveTo(e,n,i,s){let r=new ql(this.currentPoint.clone(),new Oe(e,n),new Oe(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,n,i,s,r,a){let o=new Wl(this.currentPoint.clone(),new Oe(e,n),new Oe(i,s),new Oe(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let n=[this.currentPoint.clone()].concat(e),i=new Yl(n);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,n,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,n+l,i,s,r,a),this}absarc(e,n,i,s,r,a){return this.absellipse(e,n,i,i,s,r,a),this}ellipse(e,n,i,s,r,a,o,l){let c=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(e+c,n+f,i,s,r,a,o,l),this}absellipse(e,n,i,s,r,a,o,l){let c=new Po(e,n,i,s,r,a,o,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let f=c.getPoint(1);return this.currentPoint.copy(f),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ki=class extends Kl{constructor(e){super(e),this.uuid=Ra(),this.type="Shape",this.holes=[]}getPointsHoles(e){let n=[];for(let i=0,s=this.holes.length;i<s;i++)n[i]=this.holes[i].getPoints(e);return n}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let n=0,i=e.holes.length;n<i;n++){let s=e.holes[n];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let n=0,i=this.holes.length;n<i;n++){let s=this.holes[n];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let n=0,i=e.holes.length;n<i;n++){let s=e.holes[n];this.holes.push(new Kl().fromJSON(s))}return this}};function J_(t,e,n=2){let i=e&&e.length,s=i?e[0]*n:t.length,r=$1(t,0,s,n,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=iM(t,e,r,n)),t.length>80*n){o=1/0,l=1/0;let f=-1/0,h=-1/0;for(let u=n;u<s;u+=n){let d=t[u],p=t[u+1];d<o&&(o=d),p<l&&(l=p),d>f&&(f=d),p>h&&(h=p)}c=Math.max(f-o,h-l),c=c!==0?32767/c:0}return Zl(r,a,n,o,l,c,0),a}function $1(t,e,n,i,s){let r;if(s===pM(t,e,n,i)>0)for(let a=e;a<n;a+=i)r=i1(a/i|0,t[a],t[a+1],r);else for(let a=n-i;a>=e;a-=i)r=i1(a/i|0,t[a],t[a+1],r);return r&&Lo(r,r.next)&&(Jl(r),r=r.next),r}function Sa(t,e){if(!t)return t;e||(e=t);let n=t,i;do if(i=!1,!n.steiner&&(Lo(n,n.next)||Pn(n.prev,n,n.next)===0)){if(Jl(n),n=e=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==e);return e}function Zl(t,e,n,i,s,r,a){if(!t)return;!a&&r&&lM(t,i,s,r);let o=t;for(;t.prev!==t.next;){let l=t.prev,c=t.next;if(r?eM(t,i,s,r):Q_(t)){e.push(l.i,t.i,c.i),Jl(t),t=c.next,o=c.next;continue}if(t=c,t===o){a?a===1?(t=tM(Sa(t),e),Zl(t,e,n,i,s,r,2)):a===2&&nM(t,e,n,i,s,r):Zl(Sa(t),e,n,i,s,r,1);break}}}function Q_(t){let e=t.prev,n=t,i=t.next;if(Pn(e,n,i)>=0)return!1;let s=e.x,r=n.x,a=i.x,o=e.y,l=n.y,c=i.y,f=Math.min(s,r,a),h=Math.min(o,l,c),u=Math.max(s,r,a),d=Math.max(o,l,c),p=i.next;for(;p!==e;){if(p.x>=f&&p.x<=u&&p.y>=h&&p.y<=d&&El(s,o,r,l,a,c,p.x,p.y)&&Pn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function eM(t,e,n,i){let s=t.prev,r=t,a=t.next;if(Pn(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,f=s.y,h=r.y,u=a.y,d=Math.min(o,l,c),p=Math.min(f,h,u),g=Math.max(o,l,c),v=Math.max(f,h,u),m=Up(d,p,e,n,i),M=Up(g,v,e,n,i),_=t.prevZ,x=t.nextZ;for(;_&&_.z>=m&&x&&x.z<=M;){if(_.x>=d&&_.x<=g&&_.y>=p&&_.y<=v&&_!==s&&_!==a&&El(o,f,l,h,c,u,_.x,_.y)&&Pn(_.prev,_,_.next)>=0||(_=_.prevZ,x.x>=d&&x.x<=g&&x.y>=p&&x.y<=v&&x!==s&&x!==a&&El(o,f,l,h,c,u,x.x,x.y)&&Pn(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;_&&_.z>=m;){if(_.x>=d&&_.x<=g&&_.y>=p&&_.y<=v&&_!==s&&_!==a&&El(o,f,l,h,c,u,_.x,_.y)&&Pn(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;x&&x.z<=M;){if(x.x>=d&&x.x<=g&&x.y>=p&&x.y<=v&&x!==s&&x!==a&&El(o,f,l,h,c,u,x.x,x.y)&&Pn(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function tM(t,e){let n=t;do{let i=n.prev,s=n.next.next;!Lo(i,s)&&K1(i,n,n.next,s)&&jl(i,s)&&jl(s,i)&&(e.push(i.i,n.i,s.i),Jl(n),Jl(n.next),n=t=s),n=n.next}while(n!==t);return Sa(n)}function nM(t,e,n,i,s,r){let a=t;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&hM(a,o)){let l=Z1(a,o);a=Sa(a,a.next),l=Sa(l,l.next),Zl(a,e,n,i,s,r,0),Zl(l,e,n,i,s,r,0);return}o=o.next}a=a.next}while(a!==t)}function iM(t,e,n,i){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,l=r<a-1?e[r+1]*i:t.length,c=$1(t,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(fM(c))}s.sort(sM);for(let r=0;r<s.length;r++)n=rM(s[r],n);return n}function sM(t,e){let n=t.x-e.x;if(n===0&&(n=t.y-e.y,n===0)){let i=(t.next.y-t.y)/(t.next.x-t.x),s=(e.next.y-e.y)/(e.next.x-e.x);n=i-s}return n}function rM(t,e){let n=aM(t,e);if(!n)return e;let i=Z1(n,t);return Sa(i,i.next),Sa(n,n.next)}function aM(t,e){let n=e,i=t.x,s=t.y,r=-1/0,a;if(Lo(t,n))return n;do{if(Lo(t,n.next))return n.next;if(s<=n.y&&s>=n.next.y&&n.next.y!==n.y){let h=n.x+(s-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(h<=i&&h>r&&(r=h,a=n.x<n.next.x?n:n.next,h===i))return a}n=n.next}while(n!==e);if(!a)return null;let o=a,l=a.x,c=a.y,f=1/0;n=a;do{if(i>=n.x&&n.x>=l&&i!==n.x&&Y1(s<c?i:r,s,l,c,s<c?r:i,s,n.x,n.y)){let h=Math.abs(s-n.y)/(i-n.x);jl(n,t)&&(h<f||h===f&&(n.x>a.x||n.x===a.x&&oM(a,n)))&&(a=n,f=h)}n=n.next}while(n!==o);return a}function oM(t,e){return Pn(t.prev,t,e.prev)<0&&Pn(e.next,t,t.next)<0}function lM(t,e,n,i){let s=t;do s.z===0&&(s.z=Up(s.x,s.y,e,n,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==t);s.prevZ.nextZ=null,s.prevZ=null,cM(s)}function cM(t){let e,n=1;do{let i=t,s;t=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<n&&(o++,a=a.nextZ,!!a);c++);let l=n;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:t=s,s.prevZ=r,r=s;i=a}r.nextZ=null,n*=2}while(e>1);return t}function Up(t,e,n,i,s){return t=(t-n)*s|0,e=(e-i)*s|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t|e<<1}function fM(t){let e=t,n=t;do(e.x<n.x||e.x===n.x&&e.y<n.y)&&(n=e),e=e.next;while(e!==t);return n}function Y1(t,e,n,i,s,r,a,o){return(s-a)*(e-o)>=(t-a)*(r-o)&&(t-a)*(i-o)>=(n-a)*(e-o)&&(n-a)*(r-o)>=(s-a)*(i-o)}function El(t,e,n,i,s,r,a,o){return!(t===a&&e===o)&&Y1(t,e,n,i,s,r,a,o)}function hM(t,e){return t.next.i!==e.i&&t.prev.i!==e.i&&!uM(t,e)&&(jl(t,e)&&jl(e,t)&&dM(t,e)&&(Pn(t.prev,t,e.prev)||Pn(t,e.prev,e))||Lo(t,e)&&Pn(t.prev,t,t.next)>0&&Pn(e.prev,e,e.next)>0)}function Pn(t,e,n){return(e.y-t.y)*(n.x-e.x)-(e.x-t.x)*(n.y-e.y)}function Lo(t,e){return t.x===e.x&&t.y===e.y}function K1(t,e,n,i){let s=Nf(Pn(t,e,n)),r=Nf(Pn(t,e,i)),a=Nf(Pn(n,i,t)),o=Nf(Pn(n,i,e));return!!(s!==r&&a!==o||s===0&&Bf(t,n,e)||r===0&&Bf(t,i,e)||a===0&&Bf(n,t,i)||o===0&&Bf(n,e,i))}function Bf(t,e,n){return e.x<=Math.max(t.x,n.x)&&e.x>=Math.min(t.x,n.x)&&e.y<=Math.max(t.y,n.y)&&e.y>=Math.min(t.y,n.y)}function Nf(t){return t>0?1:t<0?-1:0}function uM(t,e){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==e.i&&n.next.i!==e.i&&K1(n,n.next,t,e))return!0;n=n.next}while(n!==t);return!1}function jl(t,e){return Pn(t.prev,t,t.next)<0?Pn(t,e,t.next)>=0&&Pn(t,t.prev,e)>=0:Pn(t,e,t.prev)<0||Pn(t,t.next,e)<0}function dM(t,e){let n=t,i=!1,s=(t.x+e.x)/2,r=(t.y+e.y)/2;do n.y>r!=n.next.y>r&&n.next.y!==n.y&&s<(n.next.x-n.x)*(r-n.y)/(n.next.y-n.y)+n.x&&(i=!i),n=n.next;while(n!==t);return i}function Z1(t,e){let n=Bp(t.i,t.x,t.y),i=Bp(e.i,e.x,e.y),s=t.next,r=e.prev;return t.next=e,e.prev=t,n.next=s,s.prev=n,i.next=n,n.prev=i,r.next=i,i.prev=r,i}function i1(t,e,n,i){let s=Bp(t,e,n);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Jl(t){t.next.prev=t.prev,t.prev.next=t.next,t.prevZ&&(t.prevZ.nextZ=t.nextZ),t.nextZ&&(t.nextZ.prevZ=t.prevZ)}function Bp(t,e,n){return{i:t,x:e,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function pM(t,e,n,i){let s=0;for(let r=e,a=n-i;r<n;r+=i)s+=(t[a]-t[r])*(t[r+1]+t[a+1]),a=r;return s}var Np=class{static triangulate(e,n,i=2){return J_(e,n,i)}},Gs=class t{static area(e){let n=e.length,i=0;for(let s=n-1,r=0;r<n;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return t.area(e)<0}static triangulateShape(e,n){let i=[],s=[],r=[];s1(e),r1(i,e);let a=e.length;n.forEach(s1);for(let l=0;l<n.length;l++)s.push(a),a+=n[l].length,r1(i,n[l]);let o=Np.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function s1(t){let e=t.length;e>2&&t[e-1].equals(t[0])&&t.pop()}function r1(t,e){for(let n=0;n<e.length;n++)t.push(e[n].x),t.push(e[n].y)}var vr=class t extends Gt{constructor(e=new Ki([new Oe(.5,.5),new Oe(-.5,.5),new Oe(-.5,-.5),new Oe(.5,-.5)]),n={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:n},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new At(s,3)),this.setAttribute("uv",new At(r,2)),this.computeVertexNormals();function a(o){let l=[],c=n.curveSegments!==void 0?n.curveSegments:12,f=n.steps!==void 0?n.steps:1,h=n.depth!==void 0?n.depth:1,u=n.bevelEnabled!==void 0?n.bevelEnabled:!0,d=n.bevelThickness!==void 0?n.bevelThickness:.2,p=n.bevelSize!==void 0?n.bevelSize:d-.1,g=n.bevelOffset!==void 0?n.bevelOffset:0,v=n.bevelSegments!==void 0?n.bevelSegments:3,m=n.extrudePath,M=n.UVGenerator!==void 0?n.UVGenerator:mM,_,x=!1,E,A,b,w;m&&(_=m.getSpacedPoints(f),x=!0,u=!1,E=m.computeFrenetFrames(f,!1),A=new H,b=new H,w=new H),u||(v=0,d=0,p=0,g=0);let y=o.extractPoints(c),S=y.shape,R=y.holes;if(!Gs.isClockWise(S)){S=S.reverse();for(let P=0,Z=R.length;P<Z;P++){let oe=R[P];Gs.isClockWise(oe)&&(R[P]=oe.reverse())}}function k(P){let oe=10000000000000001e-36,ie=P[0];for(let se=1;se<=P.length;se++){let Ue=se%P.length,Se=P[Ue],I=Se.x-ie.x,C=Se.y-ie.y,Q=I*I+C*C,ge=Math.max(Math.abs(Se.x),Math.abs(Se.y),Math.abs(ie.x),Math.abs(ie.y)),ye=oe*ge*ge;if(Q<=ye){P.splice(Ue,1),se--;continue}ie=Se}}k(S),R.forEach(k);let L=R.length,B=S;for(let P=0;P<L;P++){let Z=R[P];S=S.concat(Z)}function Y(P,Z,oe){return Z||console.error("THREE.ExtrudeGeometry: vec does not exist"),P.clone().addScaledVector(Z,oe)}let ee=S.length;function K(P,Z,oe){let ie,se,Ue,Se=P.x-Z.x,I=P.y-Z.y,C=oe.x-P.x,Q=oe.y-P.y,ge=Se*Se+I*I,ye=Se*Q-I*C;if(Math.abs(ye)>Number.EPSILON){let ce=Math.sqrt(ge),je=Math.sqrt(C*C+Q*Q),ze=Z.x-I/ce,$e=Z.y+Se/ce,ut=oe.x-Q/je,we=oe.y+C/je,Je=((ut-ze)*Q-(we-$e)*C)/(Se*Q-I*C);ie=ze+Se*Je-P.x,se=$e+I*Je-P.y;let ht=ie*ie+se*se;if(ht<=2)return new Oe(ie,se);Ue=Math.sqrt(ht/2)}else{let ce=!1;Se>Number.EPSILON?C>Number.EPSILON&&(ce=!0):Se<-Number.EPSILON?C<-Number.EPSILON&&(ce=!0):Math.sign(I)===Math.sign(Q)&&(ce=!0),ce?(ie=-I,se=Se,Ue=Math.sqrt(ge)):(ie=Se,se=I,Ue=Math.sqrt(ge/2))}return new Oe(ie/Ue,se/Ue)}let fe=[];for(let P=0,Z=B.length,oe=Z-1,ie=P+1;P<Z;P++,oe++,ie++)oe===Z&&(oe=0),ie===Z&&(ie=0),fe[P]=K(B[P],B[oe],B[ie]);let pe=[],_e,ke=fe.concat();for(let P=0,Z=L;P<Z;P++){let oe=R[P];_e=[];for(let ie=0,se=oe.length,Ue=se-1,Se=ie+1;ie<se;ie++,Ue++,Se++)Ue===se&&(Ue=0),Se===se&&(Se=0),_e[ie]=K(oe[ie],oe[Ue],oe[Se]);pe.push(_e),ke=ke.concat(_e)}let Ge;if(v===0)Ge=Gs.triangulateShape(B,R);else{let P=[],Z=[];for(let oe=0;oe<v;oe++){let ie=oe/v,se=d*Math.cos(ie*Math.PI/2),Ue=p*Math.sin(ie*Math.PI/2)+g;for(let Se=0,I=B.length;Se<I;Se++){let C=Y(B[Se],fe[Se],Ue);Pe(C.x,C.y,-se),ie===0&&P.push(C)}for(let Se=0,I=L;Se<I;Se++){let C=R[Se];_e=pe[Se];let Q=[];for(let ge=0,ye=C.length;ge<ye;ge++){let ce=Y(C[ge],_e[ge],Ue);Pe(ce.x,ce.y,-se),ie===0&&Q.push(ce)}ie===0&&Z.push(Q)}}Ge=Gs.triangulateShape(P,Z)}let ue=Ge.length,xe=p+g;for(let P=0;P<ee;P++){let Z=u?Y(S[P],ke[P],xe):S[P];x?(b.copy(E.normals[0]).multiplyScalar(Z.x),A.copy(E.binormals[0]).multiplyScalar(Z.y),w.copy(_[0]).add(b).add(A),Pe(w.x,w.y,w.z)):Pe(Z.x,Z.y,0)}for(let P=1;P<=f;P++)for(let Z=0;Z<ee;Z++){let oe=u?Y(S[Z],ke[Z],xe):S[Z];x?(b.copy(E.normals[P]).multiplyScalar(oe.x),A.copy(E.binormals[P]).multiplyScalar(oe.y),w.copy(_[P]).add(b).add(A),Pe(w.x,w.y,w.z)):Pe(oe.x,oe.y,h/f*P)}for(let P=v-1;P>=0;P--){let Z=P/v,oe=d*Math.cos(Z*Math.PI/2),ie=p*Math.sin(Z*Math.PI/2)+g;for(let se=0,Ue=B.length;se<Ue;se++){let Se=Y(B[se],fe[se],ie);Pe(Se.x,Se.y,h+oe)}for(let se=0,Ue=R.length;se<Ue;se++){let Se=R[se];_e=pe[se];for(let I=0,C=Se.length;I<C;I++){let Q=Y(Se[I],_e[I],ie);x?Pe(Q.x,Q.y+_[f-1].y,_[f-1].x+oe):Pe(Q.x,Q.y,h+oe)}}}Ie(),me();function Ie(){let P=s.length/3;if(u){let Z=0,oe=ee*Z;for(let ie=0;ie<ue;ie++){let se=Ge[ie];Ce(se[2]+oe,se[1]+oe,se[0]+oe)}Z=f+v*2,oe=ee*Z;for(let ie=0;ie<ue;ie++){let se=Ge[ie];Ce(se[0]+oe,se[1]+oe,se[2]+oe)}}else{for(let Z=0;Z<ue;Z++){let oe=Ge[Z];Ce(oe[2],oe[1],oe[0])}for(let Z=0;Z<ue;Z++){let oe=Ge[Z];Ce(oe[0]+ee*f,oe[1]+ee*f,oe[2]+ee*f)}}i.addGroup(P,s.length/3-P,0)}function me(){let P=s.length/3,Z=0;ne(B,Z),Z+=B.length;for(let oe=0,ie=R.length;oe<ie;oe++){let se=R[oe];ne(se,Z),Z+=se.length}i.addGroup(P,s.length/3-P,1)}function ne(P,Z){let oe=P.length;for(;--oe>=0;){let ie=oe,se=oe-1;se<0&&(se=P.length-1);for(let Ue=0,Se=f+v*2;Ue<Se;Ue++){let I=ee*Ue,C=ee*(Ue+1),Q=Z+ie+I,ge=Z+se+I,ye=Z+se+C,ce=Z+ie+C;Fe(Q,ge,ye,ce)}}}function Pe(P,Z,oe){l.push(P),l.push(Z),l.push(oe)}function Ce(P,Z,oe){W(P),W(Z),W(oe);let ie=s.length/3,se=M.generateTopUV(i,s,ie-3,ie-2,ie-1);ae(se[0]),ae(se[1]),ae(se[2])}function Fe(P,Z,oe,ie){W(P),W(Z),W(ie),W(Z),W(oe),W(ie);let se=s.length/3,Ue=M.generateSideWallUV(i,s,se-6,se-3,se-2,se-1);ae(Ue[0]),ae(Ue[1]),ae(Ue[3]),ae(Ue[1]),ae(Ue[2]),ae(Ue[3])}function W(P){s.push(l[P*3+0]),s.push(l[P*3+1]),s.push(l[P*3+2])}function ae(P){r.push(P.x),r.push(P.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),n=this.parameters.shapes,i=this.parameters.options;return gM(n,i,e)}static fromJSON(e,n){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=n[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new ih[s.type]().fromJSON(s)),new t(i,e.options)}},mM={generateTopUV:function(t,e,n,i,s){let r=e[n*3],a=e[n*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],f=e[s*3+1];return[new Oe(r,a),new Oe(o,l),new Oe(c,f)]},generateSideWallUV:function(t,e,n,i,s,r){let a=e[n*3],o=e[n*3+1],l=e[n*3+2],c=e[i*3],f=e[i*3+1],h=e[i*3+2],u=e[s*3],d=e[s*3+1],p=e[s*3+2],g=e[r*3],v=e[r*3+1],m=e[r*3+2];return Math.abs(o-f)<Math.abs(a-c)?[new Oe(a,1-l),new Oe(c,1-h),new Oe(u,1-p),new Oe(g,1-m)]:[new Oe(o,1-l),new Oe(f,1-h),new Oe(d,1-p),new Oe(v,1-m)]}};function gM(t,e,n){if(n.shapes=[],Array.isArray(t))for(let i=0,s=t.length;i<s;i++){let r=t[i];n.shapes.push(r.uuid)}else n.shapes.push(t.uuid);return n.options=Object.assign({},e),e.extrudePath!==void 0&&(n.options.extrudePath=e.extrudePath.toJSON()),n}var $s=class t extends Qf{constructor(e=1,n=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,n),this.type="OctahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new t(e.radius,e.detail)}},Wt=class t extends Gt{constructor(e=1,n=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:s};let r=e/2,a=n/2,o=Math.floor(i),l=Math.floor(s),c=o+1,f=l+1,h=e/o,u=n/l,d=[],p=[],g=[],v=[];for(let m=0;m<f;m++){let M=m*u-a;for(let _=0;_<c;_++){let x=_*h-r;p.push(x,-M,0),g.push(0,0,1),v.push(_/o),v.push(1-m/l)}}for(let m=0;m<l;m++)for(let M=0;M<o;M++){let _=M+c*m,x=M+c*(m+1),E=M+1+c*(m+1),A=M+1+c*m;d.push(_,x,A),d.push(x,E,A)}this.setIndex(d),this.setAttribute("position",new At(p,3)),this.setAttribute("normal",new At(g,3)),this.setAttribute("uv",new At(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.widthSegments,e.heightSegments)}},Ql=class t extends Gt{constructor(e=.5,n=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:n,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],f=[],h=e,u=(n-e)/s,d=new H,p=new Oe;for(let g=0;g<=s;g++){for(let v=0;v<=i;v++){let m=r+v/i*a;d.x=h*Math.cos(m),d.y=h*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/n+1)/2,p.y=(d.y/n+1)/2,f.push(p.x,p.y)}h+=u}for(let g=0;g<s;g++){let v=g*(i+1);for(let m=0;m<i;m++){let M=m+v,_=M,x=M+i+1,E=M+i+2,A=M+1;o.push(_,x,A),o.push(x,E,A)}}this.setIndex(o),this.setAttribute("position",new At(l,3)),this.setAttribute("normal",new At(c,3)),this.setAttribute("uv",new At(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},ec=class t extends Gt{constructor(e=new Ki([new Oe(0,.5),new Oe(-.5,-.5),new Oe(.5,-.5)]),n=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:n};let i=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let f=0;f<e.length;f++)c(e[f]),this.addGroup(o,l,f),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new At(s,3)),this.setAttribute("normal",new At(r,3)),this.setAttribute("uv",new At(a,2));function c(f){let h=s.length/3,u=f.extractPoints(n),d=u.shape,p=u.holes;Gs.isClockWise(d)===!1&&(d=d.reverse());for(let v=0,m=p.length;v<m;v++){let M=p[v];Gs.isClockWise(M)===!0&&(p[v]=M.reverse())}let g=Gs.triangulateShape(d,p);for(let v=0,m=p.length;v<m;v++){let M=p[v];d=d.concat(M)}for(let v=0,m=d.length;v<m;v++){let M=d[v];s.push(M.x,M.y,0),r.push(0,0,1),a.push(M.x,M.y)}for(let v=0,m=g.length;v<m;v++){let M=g[v],_=M[0]+h,x=M[1]+h,E=M[2]+h;i.push(_,x,E),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),n=this.parameters.shapes;return vM(n,e)}static fromJSON(e,n){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=n[e.shapes[s]];i.push(a)}return new t(i,e.curveSegments)}};function vM(t,e){if(e.shapes=[],Array.isArray(t))for(let n=0,i=t.length;n<i;n++){let s=t[n];e.shapes.push(s.uuid)}else e.shapes.push(t.uuid);return e}var Nr=class t extends Gt{constructor(e=1,n=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:n,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let a=[],o=[],l=[],c=[],f=new H,h=new H,u=new H;for(let d=0;d<=i;d++)for(let p=0;p<=s;p++){let g=p/s*r,v=d/i*Math.PI*2;h.x=(e+n*Math.cos(v))*Math.cos(g),h.y=(e+n*Math.cos(v))*Math.sin(g),h.z=n*Math.sin(v),o.push(h.x,h.y,h.z),f.x=e*Math.cos(g),f.y=e*Math.sin(g),u.subVectors(h,f).normalize(),l.push(u.x,u.y,u.z),c.push(p/s),c.push(d/i)}for(let d=1;d<=i;d++)for(let p=1;p<=s;p++){let g=(s+1)*d+p-1,v=(s+1)*(d-1)+p-1,m=(s+1)*(d-1)+p,M=(s+1)*d+p;a.push(g,v,M),a.push(v,m,M)}this.setIndex(a),this.setAttribute("position",new At(o,3)),this.setAttribute("normal",new At(l,3)),this.setAttribute("uv",new At(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var tc=class t extends Gt{constructor(e=new $l(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),n=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:n,radius:i,radialSegments:s,closed:r};let a=e.computeFrenetFrames(n,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new H,l=new H,c=new Oe,f=new H,h=[],u=[],d=[],p=[];g(),this.setIndex(p),this.setAttribute("position",new At(h,3)),this.setAttribute("normal",new At(u,3)),this.setAttribute("uv",new At(d,2));function g(){for(let _=0;_<n;_++)v(_);v(r===!1?n:0),M(),m()}function v(_){f=e.getPointAt(_/n,f);let x=a.normals[_],E=a.binormals[_];for(let A=0;A<=s;A++){let b=A/s*Math.PI*2,w=Math.sin(b),y=-Math.cos(b);l.x=y*x.x+w*E.x,l.y=y*x.y+w*E.y,l.z=y*x.z+w*E.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=f.x+i*l.x,o.y=f.y+i*l.y,o.z=f.z+i*l.z,h.push(o.x,o.y,o.z)}}function m(){for(let _=1;_<=n;_++)for(let x=1;x<=s;x++){let E=(s+1)*(_-1)+(x-1),A=(s+1)*_+(x-1),b=(s+1)*_+x,w=(s+1)*(_-1)+x;p.push(E,A,w),p.push(A,b,w)}}function M(){for(let _=0;_<=n;_++)for(let x=0;x<=s;x++)c.x=_/n,c.y=x/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new t(new ih[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var nc=class extends Dt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},mi=class extends qs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ct(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=im,this.normalScale=new Oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $i,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ys=class extends mi{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Oe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ot(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(n){this.ior=(1+.4*n)/(1-.4*n)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ct(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ct(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ct(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var rh=class extends qs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=L1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ah=class extends qs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Of(t,e){return!t||t.constructor===e?t:typeof e.BYTES_PER_ELEMENT=="number"?new e(t):Array.prototype.slice.call(t)}function xM(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}var wa=class{constructor(e,n,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let n=this.parameterPositions,i=this._cachedIndex,s=n[i],r=n[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=n[++i],e<s)break e}a=n.length;break t}if(!(e>=r)){let o=n[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=n[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<n[o]?a=o:i=o+1}if(s=n[i],r=n[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let n=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)n[a]=i[r+a];return n}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},oh=class extends wa{constructor(e,n,i,s){super(e,n,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Pp,endingEnd:Pp}}intervalChanged_(e,n,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ip:r=e,o=2*n-i;break;case Lp:r=s.length-2,o=n+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Ip:a=e,l=2*i-n;break;case Lp:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=n}let c=(i-n)*.5,f=this.valueSize;this._weightPrev=c/(n-o),this._weightNext=c/(l-i),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(e,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(i-n)/(s-n),g=p*p,v=g*p,m=-u*v+2*u*g-u*p,M=(1+u)*v+(-1.5-2*u)*g+(-.5+u)*p+1,_=(-1-d)*v+(1.5+d)*g+.5*p,x=d*v-d*g;for(let E=0;E!==o;++E)r[E]=m*a[f+E]+M*a[c+E]+_*a[l+E]+x*a[h+E];return r}},lh=class extends wa{constructor(e,n,i,s){super(e,n,i,s)}interpolate_(e,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=(i-n)/(s-n),h=1-f;for(let u=0;u!==o;++u)r[u]=a[c+u]*h+a[l+u]*f;return r}},ch=class extends wa{constructor(e,n,i,s){super(e,n,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Zi=class{constructor(e,n,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Of(n,this.TimeBufferType),this.values=Of(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let n=e.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(e);else{i={name:e.name,times:Of(e.times,Array),values:Of(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new ch(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new lh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new oh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let n;switch(e){case Il:n=this.InterpolantFactoryMethodDiscrete;break;case Wf:n=this.InterpolantFactoryMethodLinear;break;case zf:n=this.InterpolantFactoryMethodSmooth;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Il;case this.InterpolantFactoryMethodLinear:return Wf;case this.InterpolantFactoryMethodSmooth:return zf}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]+=e}return this}scale(e){if(e!==1){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]*=e}return this}trim(e,n){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>n;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&xM(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===zf,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],f=e[o+1];if(c!==f&&(o!==1||c!==e[0]))if(s)l=!0;else{let h=o*i,u=h-i,d=h+i;for(let p=0;p!==i;++p){let g=n[h+p];if(g!==n[u+p]||g!==n[d+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*i,u=a*i;for(let d=0;d!==i;++d)n[u+d]=n[h+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)n[l+c]=n[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=n.slice(0,a*i)):(this.times=e,this.values=n),this}clone(){let e=this.times.slice(),n=this.values.slice(),i=this.constructor,s=new i(this.name,e,n);return s.createInterpolant=this.createInterpolant,s}};Zi.prototype.ValueTypeName="";Zi.prototype.TimeBufferType=Float32Array;Zi.prototype.ValueBufferType=Float32Array;Zi.prototype.DefaultInterpolation=Wf;var Or=class extends Zi{constructor(e,n,i){super(e,n,i)}};Or.prototype.ValueTypeName="bool";Or.prototype.ValueBufferType=Array;Or.prototype.DefaultInterpolation=Il;Or.prototype.InterpolantFactoryMethodLinear=void 0;Or.prototype.InterpolantFactoryMethodSmooth=void 0;var fh=class extends Zi{constructor(e,n,i,s){super(e,n,i,s)}};fh.prototype.ValueTypeName="color";var hh=class extends Zi{constructor(e,n,i,s){super(e,n,i,s)}};hh.prototype.ValueTypeName="number";var uh=class extends wa{constructor(e,n,i,s){super(e,n,i,s)}interpolate_(e,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-n)/(s-n),c=e*o;for(let f=c+o;c!==f;c+=4)mr.slerpFlat(r,0,a,c-o,a,c,l);return r}},ic=class extends Zi{constructor(e,n,i,s){super(e,n,i,s)}InterpolantFactoryMethodLinear(e){return new uh(this.times,this.values,this.getValueSize(),e)}};ic.prototype.ValueTypeName="quaternion";ic.prototype.InterpolantFactoryMethodSmooth=void 0;var zr=class extends Zi{constructor(e,n,i){super(e,n,i)}};zr.prototype.ValueTypeName="string";zr.prototype.ValueBufferType=Array;zr.prototype.DefaultInterpolation=Il;zr.prototype.InterpolantFactoryMethodLinear=void 0;zr.prototype.InterpolantFactoryMethodSmooth=void 0;var dh=class extends Zi{constructor(e,n,i,s){super(e,n,i,s)}};dh.prototype.ValueTypeName="vector";var Op={enabled:!1,files:{},add:function(t,e){this.enabled!==!1&&(this.files[t]=e)},get:function(t){if(this.enabled!==!1)return this.files[t]},remove:function(t){delete this.files[t]},clear:function(){this.files={}}},ph=class{constructor(e,n,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=n,this.onError=i,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,h){return c.push(f,h),this},this.removeHandler=function(f){let h=c.indexOf(f);return h!==-1&&c.splice(h,2),this},this.getHandler=function(f){for(let h=0,u=c.length;h<u;h+=2){let d=c[h],p=c[h+1];if(d.global&&(d.lastIndex=0),d.test(f))return p}return null}}},j1=new ph,sc=class{constructor(e){this.manager=e!==void 0?e:j1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,n){let i=this;return new Promise(function(s,r){i.load(e,s,n,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};sc.DEFAULT_MATERIAL_NAME="__DEFAULT";var rc=class extends sc{constructor(e){super(e)}load(e,n,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Op.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){n&&n(a),r.manager.itemEnd(e)},0),a;let o=wo("img");function l(){f(),Op.add(e,this),n&&n(this),r.manager.itemEnd(e)}function c(h){f(),s&&s(h),r.manager.itemError(e),r.manager.itemEnd(e)}function f(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}};var Do=class extends En{constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new ct(e),this.intensity=n}dispose(){}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,this.groundColor!==void 0&&(n.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(n.object.distance=this.distance),this.angle!==void 0&&(n.object.angle=this.angle),this.decay!==void 0&&(n.object.decay=this.decay),this.penumbra!==void 0&&(n.object.penumbra=this.penumbra),this.shadow!==void 0&&(n.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(n.object.target=this.target.uuid),n}},ac=class extends Do{constructor(e,n,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(En.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ct(n)}copy(e,n){return super.copy(e,n),this.groundColor.copy(e.groundColor),this}},Cp=new rn,a1=new H,o1=new H,mh=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Oe(512,512),this.mapType=Rs,this.map=null,this.mapPass=null,this.matrix=new rn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ro,this._frameExtents=new Oe(1,1),this._viewportCount=1,this._viewports=[new sn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let n=this.camera,i=this.matrix;a1.setFromMatrixPosition(e.matrixWorld),n.position.copy(a1),o1.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(o1),n.updateMatrixWorld(),Cp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Cp),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Cp)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var l1=new rn,Al=new H,Rp=new H,zp=class extends mh{constructor(){super(new ri(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Oe(4,2),this._viewportCount=6,this._viewports=[new sn(2,1,1,1),new sn(0,1,1,1),new sn(3,1,1,1),new sn(1,1,1,1),new sn(3,0,1,1),new sn(1,0,1,1)],this._cubeDirections=[new H(1,0,0),new H(-1,0,0),new H(0,0,1),new H(0,0,-1),new H(0,1,0),new H(0,-1,0)],this._cubeUps=[new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,0,1),new H(0,0,-1)]}updateMatrices(e,n=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Al.setFromMatrixPosition(e.matrixWorld),i.position.copy(Al),Rp.copy(i.position),Rp.add(this._cubeDirections[n]),i.up.copy(this._cubeUps[n]),i.lookAt(Rp),i.updateMatrixWorld(),s.makeTranslation(-Al.x,-Al.y,-Al.z),l1.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(l1)}},ko=class extends Do{constructor(e,n,i=0,s=2){super(e,n),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new zp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Ta=class extends Bl{constructor(e=-1,n=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+n,l=s-n;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}},Vp=class extends mh{constructor(){super(new Ta(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Aa=class extends Do{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(En.DEFAULT_UP),this.updateMatrix(),this.target=new En,this.shadow=new Vp}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var gh=class extends ri{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},oc=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=c1(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let n=c1();e=(n-this.oldTime)/1e3,this.oldTime=n,this.elapsedTime+=e}return e}};function c1(){return performance.now()}var fm="\\[\\]\\.:\\/",yM=new RegExp("["+fm+"]","g"),hm="[^"+fm+"]",_M="[^"+fm.replace("\\.","")+"]",MM=/((?:WC+[\/:])*)/.source.replace("WC",hm),bM=/(WCOD+)?/.source.replace("WCOD",_M),SM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hm),wM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hm),TM=new RegExp("^"+MM+bM+SM+wM+"$"),AM=["material","materials","bones","map"],Hp=class{constructor(e,n,i){let s=i||bn.parseTrackName(n);this._targetGroup=e,this._bindings=e.subscribe_(n,s)}getValue(e,n){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,n)}setValue(e,n){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,n)}bind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].bind()}unbind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].unbind()}},bn=class t{constructor(e,n,i){this.path=n,this.parsedPath=i||t.parseTrackName(n),this.node=t.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,n,i){return e&&e.isAnimationObjectGroup?new t.Composite(e,n,i):new t(e,n,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(yM,"")}static parseTrackName(e){let n=TM.exec(e);if(n===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);AM.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,n){if(n===void 0||n===""||n==="."||n===-1||n===e.name||n===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(n);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===n||o.uuid===n)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,n){e[n]=this.targetObject[this.propertyName]}_getValue_array(e,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[n++]=i[s]}_getValue_arrayElement(e,n){e[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,n){this.resolvedProperty.toArray(e,n)}_setValue_direct(e,n){this.targetObject[this.propertyName]=e[n]}_setValue_direct_setNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[n++]}_setValue_array_setNeedsUpdate(e,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,n){this.resolvedProperty[this.propertyIndex]=e[n]}_setValue_arrayElement_setNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,n){this.resolvedProperty.fromArray(e,n)}_setValue_fromArray_setNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,n){this.bind(),this.getValue(e,n)}_setValue_unbound(e,n){this.bind(),this.setValue(e,n)}bind(){let e=this.node,n=this.parsedPath,i=n.objectName,s=n.propertyName,r=n.propertyIndex;if(e||(e=t.findNode(this.rootNode,n.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=n.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===c){c=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=n.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};bn.Composite=Hp;bn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};bn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};bn.prototype.GetterByBindingType=[bn.prototype._getValue_direct,bn.prototype._getValue_array,bn.prototype._getValue_arrayElement,bn.prototype._getValue_toArray];bn.prototype.SetterByBindingTypeAndVersioning=[[bn.prototype._setValue_direct,bn.prototype._setValue_direct_setNeedsUpdate,bn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[bn.prototype._setValue_array,bn.prototype._setValue_array_setNeedsUpdate,bn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[bn.prototype._setValue_arrayElement,bn.prototype._setValue_arrayElement_setNeedsUpdate,bn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[bn.prototype._setValue_fromArray,bn.prototype._setValue_fromArray_setNeedsUpdate,bn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var R4=new Float32Array(1);var f1=new rn,lc=class{constructor(e,n,i=0,s=1/0){this.ray=new xa(e,n),this.near=i,this.far=s,this.camera=null,this.layers=new Ao,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,n){this.ray.set(e,n)}setFromCamera(e,n){n.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(n).sub(this.ray.origin).normalize(),this.camera=n):n.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(n.near+n.far)/(n.near-n.far)).unproject(n),this.ray.direction.set(0,0,-1).transformDirection(n.matrixWorld),this.camera=n):console.error("THREE.Raycaster: Unsupported camera type: "+n.type)}setFromXRController(e){return f1.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(f1),this}intersectObject(e,n=!0,i=[]){return Gp(e,this,i,n),i.sort(h1),i}intersectObjects(e,n=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Gp(e[s],this,i,n);return i.sort(h1),i}};function h1(t,e){return t.distance-e.distance}function Gp(t,e,n,i){let s=!0;if(t.layers.test(e.layers)&&t.raycast(e,n)===!1&&(s=!1),s===!0&&i===!0){let r=t.children;for(let a=0,o=r.length;a<o;a++)Gp(r[a],e,n,!0)}}function um(t,e,n,i){let s=EM(i);switch(n){case Qp:return t*e;case zh:return t*e/s.components*s.byteLength;case Vh:return t*e/s.components*s.byteLength;case tm:return t*e*2/s.components*s.byteLength;case Hh:return t*e*2/s.components*s.byteLength;case em:return t*e*3/s.components*s.byteLength;case Ni:return t*e*4/s.components*s.byteLength;case Gh:return t*e*4/s.components*s.byteLength;case hc:case uc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case dc:case pc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Xh:case $h:return Math.max(t,16)*Math.max(e,8)/4;case Wh:case qh:return Math.max(t,8)*Math.max(e,8)/2;case Yh:case Kh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Zh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case jh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Jh:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case Qh:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case eu:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case tu:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case nu:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case iu:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case su:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case ru:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case au:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case ou:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case lu:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case cu:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case fu:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case mc:case hu:case uu:return Math.ceil(t/4)*Math.ceil(e/4)*16;case nm:case du:return Math.ceil(t/4)*Math.ceil(e/4)*8;case pu:case mu:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function EM(t){switch(t){case Rs:case Zp:return{byteLength:1,components:1};case Uo:case jp:case Bi:return{byteLength:2,components:1};case Nh:case Oh:return{byteLength:2,components:4};case Vr:case Bh:case Ps:return{byteLength:4,components:1};case Jp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"176"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="176");function Mv(){let t=null,e=!1,n=null,i=null;function s(r,a){n(r,a),i=t.requestAnimationFrame(s)}return{start:function(){e!==!0&&n!==null&&(i=t.requestAnimationFrame(s),e=!0)},stop:function(){t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){n=r},setContext:function(r){t=r}}}function RM(t){let e=new WeakMap;function n(o,l){let c=o.array,f=o.usage,h=c.byteLength,u=t.createBuffer();t.bindBuffer(l,u),t.bufferData(l,c,f),o.onUploadCallback();let d;if(c instanceof Float32Array)d=t.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=t.HALF_FLOAT:d=t.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=t.SHORT;else if(c instanceof Uint32Array)d=t.UNSIGNED_INT;else if(c instanceof Int32Array)d=t.INT;else if(c instanceof Int8Array)d=t.BYTE;else if(c instanceof Uint8Array)d=t.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,l,c){let f=l.array,h=l.updateRanges;if(t.bindBuffer(c,o),h.length===0)t.bufferSubData(c,0,f);else{h.sort((d,p)=>d.start-p.start);let u=0;for(let d=1;d<h.length;d++){let p=h[u],g=h[d];g.start<=p.start+p.count+1?p.count=Math.max(p.count,g.start+g.count-p.start):(++u,h[u]=g)}h.length=u+1;for(let d=0,p=h.length;d<p;d++){let g=h[d];t.bufferSubData(c,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(t.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=e.get(o);(!f||f.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,n(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var PM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,IM=`#ifdef USE_ALPHAHASH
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
#endif`,LM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,DM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,kM=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,FM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,UM=`#ifdef USE_AOMAP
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
#endif`,BM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,NM=`#ifdef USE_BATCHING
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
#endif`,OM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,zM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,VM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,HM=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,GM=`#ifdef USE_IRIDESCENCE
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
#endif`,WM=`#ifdef USE_BUMPMAP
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
#endif`,XM=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,qM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$M=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,YM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,KM=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ZM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,jM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,JM=`#if defined( USE_COLOR_ALPHA )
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
#endif`,QM=`#define PI 3.141592653589793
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
} // validated`,eb=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,tb=`vec3 transformedNormal = objectNormal;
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
#endif`,nb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ib=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,sb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ab="gl_FragColor = linearToOutputTexel( gl_FragColor );",ob=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,lb=`#ifdef USE_ENVMAP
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
#endif`,cb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,fb=`#ifdef USE_ENVMAP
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
#endif`,hb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ub=`#ifdef USE_ENVMAP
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
#endif`,db=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,pb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,mb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vb=`#ifdef USE_GRADIENTMAP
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
}`,xb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,yb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_b=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Mb=`uniform bool receiveShadow;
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
#endif`,bb=`#ifdef USE_ENVMAP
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
#endif`,Sb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Tb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ab=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Eb=`PhysicalMaterial material;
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
#endif`,Cb=`struct PhysicalMaterial {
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
}`,Rb=`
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
#endif`,Pb=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ib=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Lb=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Db=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kb=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fb=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ub=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Bb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Nb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ob=`#if defined( USE_POINTS_UV )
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
#endif`,zb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Hb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Gb=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Wb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xb=`#ifdef USE_MORPHTARGETS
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
#endif`,qb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$b=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Yb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Kb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Jb=`#ifdef USE_NORMALMAP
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
#endif`,Qb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,eS=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,tS=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,nS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,iS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,sS=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,rS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,aS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,oS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,lS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,fS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,hS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,uS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,pS=`float getShadowMask() {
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
}`,mS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,gS=`#ifdef USE_SKINNING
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
#endif`,vS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,xS=`#ifdef USE_SKINNING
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
#endif`,yS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_S=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,MS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,bS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,SS=`#ifdef USE_TRANSMISSION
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
#endif`,wS=`#ifdef USE_TRANSMISSION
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
#endif`,TS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,AS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ES=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,CS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,RS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,PS=`uniform sampler2D t2D;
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
}`,IS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,LS=`#ifdef ENVMAP_TYPE_CUBE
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
}`,DS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,FS=`#include <common>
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
}`,US=`#if DEPTH_PACKING == 3200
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
}`,BS=`#define DISTANCE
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
}`,NS=`#define DISTANCE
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
}`,OS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,VS=`uniform float scale;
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
}`,HS=`uniform vec3 diffuse;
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
}`,GS=`#include <common>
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
}`,WS=`uniform vec3 diffuse;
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
}`,XS=`#define LAMBERT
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
}`,qS=`#define LAMBERT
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
}`,$S=`#define MATCAP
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
}`,YS=`#define MATCAP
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
}`,KS=`#define NORMAL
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
}`,ZS=`#define NORMAL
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
}`,jS=`#define PHONG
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
}`,JS=`#define PHONG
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
}`,QS=`#define STANDARD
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
}`,e3=`#define STANDARD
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
}`,t3=`#define TOON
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
}`,n3=`#define TOON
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
}`,i3=`uniform float size;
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
}`,s3=`uniform vec3 diffuse;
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
}`,r3=`#include <common>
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
}`,a3=`uniform vec3 color;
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
}`,o3=`uniform float rotation;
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
}`,l3=`uniform vec3 diffuse;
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
}`,Bt={alphahash_fragment:PM,alphahash_pars_fragment:IM,alphamap_fragment:LM,alphamap_pars_fragment:DM,alphatest_fragment:kM,alphatest_pars_fragment:FM,aomap_fragment:UM,aomap_pars_fragment:BM,batching_pars_vertex:NM,batching_vertex:OM,begin_vertex:zM,beginnormal_vertex:VM,bsdfs:HM,iridescence_fragment:GM,bumpmap_pars_fragment:WM,clipping_planes_fragment:XM,clipping_planes_pars_fragment:qM,clipping_planes_pars_vertex:$M,clipping_planes_vertex:YM,color_fragment:KM,color_pars_fragment:ZM,color_pars_vertex:jM,color_vertex:JM,common:QM,cube_uv_reflection_fragment:eb,defaultnormal_vertex:tb,displacementmap_pars_vertex:nb,displacementmap_vertex:ib,emissivemap_fragment:sb,emissivemap_pars_fragment:rb,colorspace_fragment:ab,colorspace_pars_fragment:ob,envmap_fragment:lb,envmap_common_pars_fragment:cb,envmap_pars_fragment:fb,envmap_pars_vertex:hb,envmap_physical_pars_fragment:bb,envmap_vertex:ub,fog_vertex:db,fog_pars_vertex:pb,fog_fragment:mb,fog_pars_fragment:gb,gradientmap_pars_fragment:vb,lightmap_pars_fragment:xb,lights_lambert_fragment:yb,lights_lambert_pars_fragment:_b,lights_pars_begin:Mb,lights_toon_fragment:Sb,lights_toon_pars_fragment:wb,lights_phong_fragment:Tb,lights_phong_pars_fragment:Ab,lights_physical_fragment:Eb,lights_physical_pars_fragment:Cb,lights_fragment_begin:Rb,lights_fragment_maps:Pb,lights_fragment_end:Ib,logdepthbuf_fragment:Lb,logdepthbuf_pars_fragment:Db,logdepthbuf_pars_vertex:kb,logdepthbuf_vertex:Fb,map_fragment:Ub,map_pars_fragment:Bb,map_particle_fragment:Nb,map_particle_pars_fragment:Ob,metalnessmap_fragment:zb,metalnessmap_pars_fragment:Vb,morphinstance_vertex:Hb,morphcolor_vertex:Gb,morphnormal_vertex:Wb,morphtarget_pars_vertex:Xb,morphtarget_vertex:qb,normal_fragment_begin:$b,normal_fragment_maps:Yb,normal_pars_fragment:Kb,normal_pars_vertex:Zb,normal_vertex:jb,normalmap_pars_fragment:Jb,clearcoat_normal_fragment_begin:Qb,clearcoat_normal_fragment_maps:eS,clearcoat_pars_fragment:tS,iridescence_pars_fragment:nS,opaque_fragment:iS,packing:sS,premultiplied_alpha_fragment:rS,project_vertex:aS,dithering_fragment:oS,dithering_pars_fragment:lS,roughnessmap_fragment:cS,roughnessmap_pars_fragment:fS,shadowmap_pars_fragment:hS,shadowmap_pars_vertex:uS,shadowmap_vertex:dS,shadowmask_pars_fragment:pS,skinbase_vertex:mS,skinning_pars_vertex:gS,skinning_vertex:vS,skinnormal_vertex:xS,specularmap_fragment:yS,specularmap_pars_fragment:_S,tonemapping_fragment:MS,tonemapping_pars_fragment:bS,transmission_fragment:SS,transmission_pars_fragment:wS,uv_pars_fragment:TS,uv_pars_vertex:AS,uv_vertex:ES,worldpos_vertex:CS,background_vert:RS,background_frag:PS,backgroundCube_vert:IS,backgroundCube_frag:LS,cube_vert:DS,cube_frag:kS,depth_vert:FS,depth_frag:US,distanceRGBA_vert:BS,distanceRGBA_frag:NS,equirect_vert:OS,equirect_frag:zS,linedashed_vert:VS,linedashed_frag:HS,meshbasic_vert:GS,meshbasic_frag:WS,meshlambert_vert:XS,meshlambert_frag:qS,meshmatcap_vert:$S,meshmatcap_frag:YS,meshnormal_vert:KS,meshnormal_frag:ZS,meshphong_vert:jS,meshphong_frag:JS,meshphysical_vert:QS,meshphysical_frag:e3,meshtoon_vert:t3,meshtoon_frag:n3,points_vert:i3,points_frag:s3,shadow_vert:r3,shadow_frag:a3,sprite_vert:o3,sprite_frag:l3},lt={common:{diffuse:{value:new ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ut}},envmap:{envMap:{value:null},envMapRotation:{value:new Ut},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ut},normalScale:{value:new Oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ct(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0},uvTransform:{value:new Ut}},sprite:{diffuse:{value:new ct(16777215)},opacity:{value:1},center:{value:new Oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}}},Zs={basic:{uniforms:gi([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.fog]),vertexShader:Bt.meshbasic_vert,fragmentShader:Bt.meshbasic_frag},lambert:{uniforms:gi([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new ct(0)}}]),vertexShader:Bt.meshlambert_vert,fragmentShader:Bt.meshlambert_frag},phong:{uniforms:gi([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new ct(0)},specular:{value:new ct(1118481)},shininess:{value:30}}]),vertexShader:Bt.meshphong_vert,fragmentShader:Bt.meshphong_frag},standard:{uniforms:gi([lt.common,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.roughnessmap,lt.metalnessmap,lt.fog,lt.lights,{emissive:{value:new ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Bt.meshphysical_vert,fragmentShader:Bt.meshphysical_frag},toon:{uniforms:gi([lt.common,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.gradientmap,lt.fog,lt.lights,{emissive:{value:new ct(0)}}]),vertexShader:Bt.meshtoon_vert,fragmentShader:Bt.meshtoon_frag},matcap:{uniforms:gi([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,{matcap:{value:null}}]),vertexShader:Bt.meshmatcap_vert,fragmentShader:Bt.meshmatcap_frag},points:{uniforms:gi([lt.points,lt.fog]),vertexShader:Bt.points_vert,fragmentShader:Bt.points_frag},dashed:{uniforms:gi([lt.common,lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Bt.linedashed_vert,fragmentShader:Bt.linedashed_frag},depth:{uniforms:gi([lt.common,lt.displacementmap]),vertexShader:Bt.depth_vert,fragmentShader:Bt.depth_frag},normal:{uniforms:gi([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,{opacity:{value:1}}]),vertexShader:Bt.meshnormal_vert,fragmentShader:Bt.meshnormal_frag},sprite:{uniforms:gi([lt.sprite,lt.fog]),vertexShader:Bt.sprite_vert,fragmentShader:Bt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Bt.background_vert,fragmentShader:Bt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ut}},vertexShader:Bt.backgroundCube_vert,fragmentShader:Bt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Bt.cube_vert,fragmentShader:Bt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Bt.equirect_vert,fragmentShader:Bt.equirect_frag},distanceRGBA:{uniforms:gi([lt.common,lt.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Bt.distanceRGBA_vert,fragmentShader:Bt.distanceRGBA_frag},shadow:{uniforms:gi([lt.lights,lt.fog,{color:{value:new ct(0)},opacity:{value:1}}]),vertexShader:Bt.shadow_vert,fragmentShader:Bt.shadow_frag}};Zs.physical={uniforms:gi([Zs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ut},clearcoatNormalScale:{value:new Oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ut},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ut},sheen:{value:0},sheenColor:{value:new ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ut},transmissionSamplerSize:{value:new Oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ut},attenuationDistance:{value:0},attenuationColor:{value:new ct(0)},specularColor:{value:new ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ut},anisotropyVector:{value:new Oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ut}}]),vertexShader:Bt.meshphysical_vert,fragmentShader:Bt.meshphysical_frag};var vu={r:0,b:0,g:0},Ia=new $i,c3=new rn;function f3(t,e,n,i,s,r,a){let o=new ct(0),l=r===!0?0:1,c,f,h=null,u=0,d=null;function p(_){let x=_.isScene===!0?_.background:null;return x&&x.isTexture&&(x=(_.backgroundBlurriness>0?n:e).get(x)),x}function g(_){let x=!1,E=p(_);E===null?m(o,l):E&&E.isColor&&(m(E,1),x=!0);let A=t.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(t.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function v(_,x){let E=p(x);E&&(E.isCubeTexture||E.mapping===cc)?(f===void 0&&(f=new en(new is(1,1,1),new Dt({name:"BackgroundCubeMaterial",uniforms:Pa(Zs.backgroundCube.uniforms),vertexShader:Zs.backgroundCube.vertexShader,fragmentShader:Zs.backgroundCube.fragmentShader,side:Ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(A,b,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),Ia.copy(x.backgroundRotation),Ia.x*=-1,Ia.y*=-1,Ia.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Ia.y*=-1,Ia.z*=-1),f.material.uniforms.envMap.value=E,f.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(c3.makeRotationFromEuler(Ia)),f.material.toneMapped=jt.getTransfer(E.colorSpace)!==an,(h!==E||u!==E.version||d!==t.toneMapping)&&(f.material.needsUpdate=!0,h=E,u=E.version,d=t.toneMapping),f.layers.enableAll(),_.unshift(f,f.geometry,f.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new en(new Wt(2,2),new Dt({name:"BackgroundMaterial",uniforms:Pa(Zs.background.uniforms),vertexShader:Zs.background.vertexShader,fragmentShader:Zs.background.fragmentShader,side:Ss,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=jt.getTransfer(E.colorSpace)!==an,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(h!==E||u!==E.version||d!==t.toneMapping)&&(c.material.needsUpdate=!0,h=E,u=E.version,d=t.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function m(_,x){_.getRGB(vu,lm(t)),i.buffers.color.setClear(vu.r,vu.g,vu.b,x,a)}function M(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,x=1){o.set(_),l=x,m(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,m(o,l)},render:g,addToRenderList:v,dispose:M}}function h3(t,e){let n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(S,R,F,k,L){let B=!1,Y=h(k,F,R);r!==Y&&(r=Y,c(r.object)),B=d(S,k,F,L),B&&p(S,k,F,L),L!==null&&e.update(L,t.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,x(S,R,F,k),L!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function l(){return t.createVertexArray()}function c(S){return t.bindVertexArray(S)}function f(S){return t.deleteVertexArray(S)}function h(S,R,F){let k=F.wireframe===!0,L=i[S.id];L===void 0&&(L={},i[S.id]=L);let B=L[R.id];B===void 0&&(B={},L[R.id]=B);let Y=B[k];return Y===void 0&&(Y=u(l()),B[k]=Y),Y}function u(S){let R=[],F=[],k=[];for(let L=0;L<n;L++)R[L]=0,F[L]=0,k[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:F,attributeDivisors:k,object:S,attributes:{},index:null}}function d(S,R,F,k){let L=r.attributes,B=R.attributes,Y=0,ee=F.getAttributes();for(let K in ee)if(ee[K].location>=0){let pe=L[K],_e=B[K];if(_e===void 0&&(K==="instanceMatrix"&&S.instanceMatrix&&(_e=S.instanceMatrix),K==="instanceColor"&&S.instanceColor&&(_e=S.instanceColor)),pe===void 0||pe.attribute!==_e||_e&&pe.data!==_e.data)return!0;Y++}return r.attributesNum!==Y||r.index!==k}function p(S,R,F,k){let L={},B=R.attributes,Y=0,ee=F.getAttributes();for(let K in ee)if(ee[K].location>=0){let pe=B[K];pe===void 0&&(K==="instanceMatrix"&&S.instanceMatrix&&(pe=S.instanceMatrix),K==="instanceColor"&&S.instanceColor&&(pe=S.instanceColor));let _e={};_e.attribute=pe,pe&&pe.data&&(_e.data=pe.data),L[K]=_e,Y++}r.attributes=L,r.attributesNum=Y,r.index=k}function g(){let S=r.newAttributes;for(let R=0,F=S.length;R<F;R++)S[R]=0}function v(S){m(S,0)}function m(S,R){let F=r.newAttributes,k=r.enabledAttributes,L=r.attributeDivisors;F[S]=1,k[S]===0&&(t.enableVertexAttribArray(S),k[S]=1),L[S]!==R&&(t.vertexAttribDivisor(S,R),L[S]=R)}function M(){let S=r.newAttributes,R=r.enabledAttributes;for(let F=0,k=R.length;F<k;F++)R[F]!==S[F]&&(t.disableVertexAttribArray(F),R[F]=0)}function _(S,R,F,k,L,B,Y){Y===!0?t.vertexAttribIPointer(S,R,F,L,B):t.vertexAttribPointer(S,R,F,k,L,B)}function x(S,R,F,k){g();let L=k.attributes,B=F.getAttributes(),Y=R.defaultAttributeValues;for(let ee in B){let K=B[ee];if(K.location>=0){let fe=L[ee];if(fe===void 0&&(ee==="instanceMatrix"&&S.instanceMatrix&&(fe=S.instanceMatrix),ee==="instanceColor"&&S.instanceColor&&(fe=S.instanceColor)),fe!==void 0){let pe=fe.normalized,_e=fe.itemSize,ke=e.get(fe);if(ke===void 0)continue;let Ge=ke.buffer,ue=ke.type,xe=ke.bytesPerElement,Ie=ue===t.INT||ue===t.UNSIGNED_INT||fe.gpuType===Bh;if(fe.isInterleavedBufferAttribute){let me=fe.data,ne=me.stride,Pe=fe.offset;if(me.isInstancedInterleavedBuffer){for(let Ce=0;Ce<K.locationSize;Ce++)m(K.location+Ce,me.meshPerAttribute);S.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let Ce=0;Ce<K.locationSize;Ce++)v(K.location+Ce);t.bindBuffer(t.ARRAY_BUFFER,Ge);for(let Ce=0;Ce<K.locationSize;Ce++)_(K.location+Ce,_e/K.locationSize,ue,pe,ne*xe,(Pe+_e/K.locationSize*Ce)*xe,Ie)}else{if(fe.isInstancedBufferAttribute){for(let me=0;me<K.locationSize;me++)m(K.location+me,fe.meshPerAttribute);S.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let me=0;me<K.locationSize;me++)v(K.location+me);t.bindBuffer(t.ARRAY_BUFFER,Ge);for(let me=0;me<K.locationSize;me++)_(K.location+me,_e/K.locationSize,ue,pe,_e*xe,_e/K.locationSize*me*xe,Ie)}}else if(Y!==void 0){let pe=Y[ee];if(pe!==void 0)switch(pe.length){case 2:t.vertexAttrib2fv(K.location,pe);break;case 3:t.vertexAttrib3fv(K.location,pe);break;case 4:t.vertexAttrib4fv(K.location,pe);break;default:t.vertexAttrib1fv(K.location,pe)}}}}M()}function E(){w();for(let S in i){let R=i[S];for(let F in R){let k=R[F];for(let L in k)f(k[L].object),delete k[L];delete R[F]}delete i[S]}}function A(S){if(i[S.id]===void 0)return;let R=i[S.id];for(let F in R){let k=R[F];for(let L in k)f(k[L].object),delete k[L];delete R[F]}delete i[S.id]}function b(S){for(let R in i){let F=i[R];if(F[S.id]===void 0)continue;let k=F[S.id];for(let L in k)f(k[L].object),delete k[L];delete F[S.id]}}function w(){y(),a=!0,r!==s&&(r=s,c(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:w,resetDefaultState:y,dispose:E,releaseStatesOfGeometry:A,releaseStatesOfProgram:b,initAttributes:g,enableAttribute:v,disableUnusedAttributes:M}}function u3(t,e,n){let i;function s(c){i=c}function r(c,f){t.drawArrays(i,c,f),n.update(f,i,1)}function a(c,f,h){h!==0&&(t.drawArraysInstanced(i,c,f,h),n.update(f,i,h))}function o(c,f,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,f,0,h);let d=0;for(let p=0;p<h;p++)d+=f[p];n.update(d,i,1)}function l(c,f,h,u){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<c.length;p++)a(c[p],f[p],u[p]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,f,0,u,0,h);let p=0;for(let g=0;g<h;g++)p+=f[g]*u[g];n.update(p,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function d3(t,e,n,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let b=e.get("EXT_texture_filter_anisotropic");s=t.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(b){return!(b!==Ni&&i.convert(b)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(b){let w=b===Bi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==Rs&&i.convert(b)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==Ps&&!w)}function l(b){if(b==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp",f=l(c);f!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let h=n.logarithmicDepthBuffer===!0,u=n.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),p=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=t.getParameter(t.MAX_TEXTURE_SIZE),v=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),m=t.getParameter(t.MAX_VERTEX_ATTRIBS),M=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),_=t.getParameter(t.MAX_VARYING_VECTORS),x=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),E=p>0,A=t.getParameter(t.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:g,maxCubemapSize:v,maxAttributes:m,maxVertexUniforms:M,maxVaryings:_,maxFragmentUniforms:x,vertexTextures:E,maxSamples:A}}function p3(t){let e=this,n=null,i=0,s=!1,r=!1,a=new Vs,o=new Ut,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||i!==0||s;return s=u,i=h.length,d},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){n=f(h,u,0)},this.setState=function(h,u,d){let p=h.clippingPlanes,g=h.clipIntersection,v=h.clipShadows,m=t.get(h);if(!s||p===null||p.length===0||r&&!v)r?f(null):c();else{let M=r?0:i,_=M*4,x=m.clippingState||null;l.value=x,x=f(p,u,_,d);for(let E=0;E!==_;++E)x[E]=n[E];m.clippingState=x,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(h,u,d,p){let g=h!==null?h.length:0,v=null;if(g!==0){if(v=l.value,p!==!0||v===null){let m=d+g*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(v===null||v.length<m)&&(v=new Float32Array(m));for(let _=0,x=d;_!==g;++_,x+=4)a.copy(h[_]).applyMatrix4(M,o),a.normal.toArray(v,x),v[x+3]=a.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,v}}function m3(t){let e=new WeakMap;function n(a,o){return o===kh?a.mapping=Ea:o===Fh&&(a.mapping=Ca),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===kh||o===Fh)if(e.has(a)){let l=e.get(a).texture;return n(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Kf(l.height);return c.fromEquirectangularTexture(t,a),e.set(a,c),a.addEventListener("dispose",s),n(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var zo=4,J1=[.125,.215,.35,.446,.526,.582],ka=20,dm=new Ta,Q1=new ct,pm=null,mm=0,gm=0,vm=!1,Da=(1+Math.sqrt(5))/2,Oo=1/Da,ev=[new H(-Da,Oo,0),new H(Da,Oo,0),new H(-Oo,0,Da),new H(Oo,0,Da),new H(0,Da,-Oo),new H(0,Da,Oo),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)],g3=new H,Ho=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,n=0,i=.1,s=100,r={}){let{size:a=256,position:o=g3}=r;pm=this._renderer.getRenderTarget(),mm=this._renderer.getActiveCubeFace(),gm=this._renderer.getActiveMipmapLevel(),vm=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,o),n>0&&this._blur(l,0,0,n),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=iv(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=nv(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(pm,mm,gm),this._renderer.xr.enabled=vm,e.scissorTest=!1,xu(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===Ea||e.mapping===Ca?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),pm=this._renderer.getRenderTarget(),mm=this._renderer.getActiveCubeFace(),gm=this._renderer.getActiveMipmapLevel(),vm=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=n||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:ei,minFilter:ei,generateMipmaps:!1,type:Bi,format:Ni,colorSpace:dr,depthBuffer:!1},s=tv(e,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=tv(e,n,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=v3(r)),this._blurMaterial=x3(r,e,n)}return s}_compileMaterial(e){let n=new en(this._lodPlanes[0],e);this._renderer.compile(n,dm)}_sceneToCubeUV(e,n,i,s,r){let l=new ri(90,1,n,i),c=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Q1),h.toneMapping=Cs,h.autoClear=!1;let p=new Yt({name:"PMREM.Background",side:Ti,depthWrite:!1,depthTest:!1}),g=new en(new is,p),v=!1,m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,v=!0):(p.color.copy(Q1),v=!0);for(let M=0;M<6;M++){let _=M%3;_===0?(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+f[M],r.y,r.z)):_===1?(l.up.set(0,0,c[M]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+f[M],r.z)):(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+f[M]));let x=this._cubeSize;xu(s,_*x,M>2?x:0,x,x),h.setRenderTarget(s),v&&h.render(g,l),h.render(e,l)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=m}_textureToCubeUV(e,n){let i=this._renderer,s=e.mapping===Ea||e.mapping===Ca;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=iv()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=nv());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new en(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;xu(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(a,dm)}_applyPMREM(e){let n=this._renderer,i=n.autoClear;n.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=ev[(s-r-1)%ev.length];this._blur(e,r-1,r,a,o)}n.autoClear=i}_blur(e,n,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,n,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,n,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,h=new en(this._lodPlanes[s],c),u=c.uniforms,d=this._sizeLods[i]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*ka-1),g=r/p,v=isFinite(r)?1+Math.floor(f*g):ka;v>ka&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${ka}`);let m=[],M=0;for(let b=0;b<ka;++b){let w=b/g,y=Math.exp(-w*w/2);m.push(y),b===0?M+=y:b<v&&(M+=2*y)}for(let b=0;b<m.length;b++)m[b]=m[b]/M;u.envMap.value=e.texture,u.samples.value=v,u.weights.value=m,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:_}=this;u.dTheta.value=p,u.mipInt.value=_-i;let x=this._sizeLods[s],E=3*x*(s>_-zo?s-_+zo:0),A=4*(this._cubeSize-x);xu(n,E,A,3*x,2*x),l.setRenderTarget(n),l.render(h,dm)}};function v3(t){let e=[],n=[],i=[],s=t,r=t-zo+1+J1.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);n.push(o);let l=1/o;a>t-zo?l=J1[a-t+zo-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),f=-c,h=1+c,u=[f,f,h,f,h,h,f,f,h,h,f,h],d=6,p=6,g=3,v=2,m=1,M=new Float32Array(g*p*d),_=new Float32Array(v*p*d),x=new Float32Array(m*p*d);for(let A=0;A<d;A++){let b=A%3*2/3-1,w=A>2?0:-1,y=[b,w,0,b+2/3,w,0,b+2/3,w+1,0,b,w,0,b+2/3,w+1,0,b,w+1,0];M.set(y,g*p*A),_.set(u,v*p*A);let S=[A,A,A,A,A,A];x.set(S,m*p*A)}let E=new Gt;E.setAttribute("position",new Qn(M,g)),E.setAttribute("uv",new Qn(_,v)),E.setAttribute("faceIndex",new Qn(x,m)),e.push(E),s>zo&&s--}return{lodPlanes:e,sizeLods:n,sigmas:i}}function tv(t,e,n){let i=new Hn(t,e,n);return i.texture.mapping=cc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function xu(t,e,n,i,s){t.viewport.set(e,n,i,s),t.scissor.set(e,n,i,s)}function x3(t,e,n){let i=new Float32Array(ka),s=new H(0,1,0);return new Dt({name:"SphericalGaussianBlur",defines:{n:ka,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Em(),fragmentShader:`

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
		`,blending:Es,depthTest:!1,depthWrite:!1})}function nv(){return new Dt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Em(),fragmentShader:`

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
		`,blending:Es,depthTest:!1,depthWrite:!1})}function iv(){return new Dt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Em(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Es,depthTest:!1,depthWrite:!1})}function Em(){return`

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
	`}function y3(t){let e=new WeakMap,n=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===kh||l===Fh,f=l===Ea||l===Ca;if(c||f){let h=e.get(o),u=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return n===null&&(n=new Ho(t)),h=c?n.fromEquirectangular(o,h):n.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{let d=o.image;return c&&d&&d.height>0||f&&d&&s(d)?(n===null&&(n=new Ho(t)),h=c?n.fromEquirectangular(o):n.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",r),h.texture):null}}}return o}function s(o){let l=0,c=6;for(let f=0;f<c;f++)o[f]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:a}}function _3(t){let e={};function n(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=t.getExtension(i)}return e[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);return s===null&&gc("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function M3(t,e,n,i){let s={},r=new WeakMap;function a(h){let u=h.target;u.index!==null&&e.remove(u.index);for(let p in u.attributes)e.remove(u.attributes[p]);u.removeEventListener("dispose",a),delete s[u.id];let d=r.get(u);d&&(e.remove(d),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,n.memory.geometries--}function o(h,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,n.memory.geometries++),u}function l(h){let u=h.attributes;for(let d in u)e.update(u[d],t.ARRAY_BUFFER)}function c(h){let u=[],d=h.index,p=h.attributes.position,g=0;if(d!==null){let M=d.array;g=d.version;for(let _=0,x=M.length;_<x;_+=3){let E=M[_+0],A=M[_+1],b=M[_+2];u.push(E,A,A,b,b,E)}}else if(p!==void 0){let M=p.array;g=p.version;for(let _=0,x=M.length/3-1;_<x;_+=3){let E=_+0,A=_+1,b=_+2;u.push(E,A,A,b,b,E)}}else return;let v=new(om(u)?Ul:Fl)(u,1);v.version=g;let m=r.get(h);m&&e.remove(m),r.set(h,v)}function f(h){let u=r.get(h);if(u){let d=h.index;d!==null&&u.version<d.version&&c(h)}else c(h);return r.get(h)}return{get:o,update:l,getWireframeAttribute:f}}function b3(t,e,n){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){t.drawElements(i,d,r,u*a),n.update(d,i,1)}function c(u,d,p){p!==0&&(t.drawElementsInstanced(i,d,r,u*a,p),n.update(d,i,p))}function f(u,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,p);let v=0;for(let m=0;m<p;m++)v+=d[m];n.update(v,i,1)}function h(u,d,p,g){if(p===0)return;let v=e.get("WEBGL_multi_draw");if(v===null)for(let m=0;m<u.length;m++)c(u[m]/a,d[m],g[m]);else{v.multiDrawElementsInstancedWEBGL(i,d,0,r,u,0,g,0,p);let m=0;for(let M=0;M<p;M++)m+=d[M]*g[M];n.update(m,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f,this.renderMultiDrawInstances=h}function S3(t){let e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(n.calls++,a){case t.TRIANGLES:n.triangles+=o*(r/3);break;case t.LINES:n.lines+=o*(r/2);break;case t.LINE_STRIP:n.lines+=o*(r-1);break;case t.LINE_LOOP:n.lines+=o*r;break;case t.POINTS:n.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:s,update:i}}function w3(t,e,n){let i=new WeakMap,s=new sn;function r(a,o,l){let c=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=f!==void 0?f.length:0,u=i.get(o);if(u===void 0||u.count!==h){let y=function(){b.dispose(),i.delete(o),o.removeEventListener("dispose",y)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,v=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],_=0;d===!0&&(_=1),p===!0&&(_=2),g===!0&&(_=3);let x=o.attributes.position.count*_,E=1;x>e.maxTextureSize&&(E=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let A=new Float32Array(x*E*4*h),b=new kl(A,x,E,h);b.type=Ps,b.needsUpdate=!0;let w=_*4;for(let S=0;S<h;S++){let R=v[S],F=m[S],k=M[S],L=x*E*4*S;for(let B=0;B<R.count;B++){let Y=B*w;d===!0&&(s.fromBufferAttribute(R,B),A[L+Y+0]=s.x,A[L+Y+1]=s.y,A[L+Y+2]=s.z,A[L+Y+3]=0),p===!0&&(s.fromBufferAttribute(F,B),A[L+Y+4]=s.x,A[L+Y+5]=s.y,A[L+Y+6]=s.z,A[L+Y+7]=0),g===!0&&(s.fromBufferAttribute(k,B),A[L+Y+8]=s.x,A[L+Y+9]=s.y,A[L+Y+10]=s.z,A[L+Y+11]=k.itemSize===4?s.w:1)}}u={count:h,texture:b,size:new Oe(x,E)},i.set(o,u),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",a.morphTexture,n);else{let d=0;for(let g=0;g<c.length;g++)d+=c[g];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(t,"morphTargetBaseInfluence",p),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",u.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",u.size)}return{update:r}}function T3(t,e,n,i){let s=new WeakMap;function r(l){let c=i.render.frame,f=l.geometry,h=e.get(l,f);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(n.update(l.instanceMatrix,t.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,t.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return h}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),n.remove(c.instanceMatrix),c.instanceColor!==null&&n.remove(c.instanceColor)}return{update:r,dispose:a}}var bv=new wi,sv=new Vl(1,1),Sv=new kl,wv=new $f,Tv=new Nl,rv=[],av=[],ov=new Float32Array(16),lv=new Float32Array(9),cv=new Float32Array(4);function Go(t,e,n){let i=t[0];if(i<=0||i>0)return t;let s=e*n,r=rv[s];if(r===void 0&&(r=new Float32Array(s),rv[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=n,t[a].toArray(r,o)}return r}function $n(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function Yn(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function Mu(t,e){let n=av[e];n===void 0&&(n=new Int32Array(e),av[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function A3(t,e){let n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function E3(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if($n(n,e))return;t.uniform2fv(this.addr,e),Yn(n,e)}}function C3(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if($n(n,e))return;t.uniform3fv(this.addr,e),Yn(n,e)}}function R3(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if($n(n,e))return;t.uniform4fv(this.addr,e),Yn(n,e)}}function P3(t,e){let n=this.cache,i=e.elements;if(i===void 0){if($n(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Yn(n,e)}else{if($n(n,i))return;cv.set(i),t.uniformMatrix2fv(this.addr,!1,cv),Yn(n,i)}}function I3(t,e){let n=this.cache,i=e.elements;if(i===void 0){if($n(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Yn(n,e)}else{if($n(n,i))return;lv.set(i),t.uniformMatrix3fv(this.addr,!1,lv),Yn(n,i)}}function L3(t,e){let n=this.cache,i=e.elements;if(i===void 0){if($n(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Yn(n,e)}else{if($n(n,i))return;ov.set(i),t.uniformMatrix4fv(this.addr,!1,ov),Yn(n,i)}}function D3(t,e){let n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function k3(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if($n(n,e))return;t.uniform2iv(this.addr,e),Yn(n,e)}}function F3(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if($n(n,e))return;t.uniform3iv(this.addr,e),Yn(n,e)}}function U3(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if($n(n,e))return;t.uniform4iv(this.addr,e),Yn(n,e)}}function B3(t,e){let n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function N3(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if($n(n,e))return;t.uniform2uiv(this.addr,e),Yn(n,e)}}function O3(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if($n(n,e))return;t.uniform3uiv(this.addr,e),Yn(n,e)}}function z3(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if($n(n,e))return;t.uniform4uiv(this.addr,e),Yn(n,e)}}function V3(t,e,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s);let r;this.type===t.SAMPLER_2D_SHADOW?(sv.compareFunction=sm,r=sv):r=bv,n.setTexture2D(e||r,s)}function H3(t,e,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s),n.setTexture3D(e||wv,s)}function G3(t,e,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s),n.setTextureCube(e||Tv,s)}function W3(t,e,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s),n.setTexture2DArray(e||Sv,s)}function X3(t){switch(t){case 5126:return A3;case 35664:return E3;case 35665:return C3;case 35666:return R3;case 35674:return P3;case 35675:return I3;case 35676:return L3;case 5124:case 35670:return D3;case 35667:case 35671:return k3;case 35668:case 35672:return F3;case 35669:case 35673:return U3;case 5125:return B3;case 36294:return N3;case 36295:return O3;case 36296:return z3;case 35678:case 36198:case 36298:case 36306:case 35682:return V3;case 35679:case 36299:case 36307:return H3;case 35680:case 36300:case 36308:case 36293:return G3;case 36289:case 36303:case 36311:case 36292:return W3}}function q3(t,e){t.uniform1fv(this.addr,e)}function $3(t,e){let n=Go(e,this.size,2);t.uniform2fv(this.addr,n)}function Y3(t,e){let n=Go(e,this.size,3);t.uniform3fv(this.addr,n)}function K3(t,e){let n=Go(e,this.size,4);t.uniform4fv(this.addr,n)}function Z3(t,e){let n=Go(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function j3(t,e){let n=Go(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function J3(t,e){let n=Go(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function Q3(t,e){t.uniform1iv(this.addr,e)}function ew(t,e){t.uniform2iv(this.addr,e)}function tw(t,e){t.uniform3iv(this.addr,e)}function nw(t,e){t.uniform4iv(this.addr,e)}function iw(t,e){t.uniform1uiv(this.addr,e)}function sw(t,e){t.uniform2uiv(this.addr,e)}function rw(t,e){t.uniform3uiv(this.addr,e)}function aw(t,e){t.uniform4uiv(this.addr,e)}function ow(t,e,n){let i=this.cache,s=e.length,r=Mu(n,s);$n(i,r)||(t.uniform1iv(this.addr,r),Yn(i,r));for(let a=0;a!==s;++a)n.setTexture2D(e[a]||bv,r[a])}function lw(t,e,n){let i=this.cache,s=e.length,r=Mu(n,s);$n(i,r)||(t.uniform1iv(this.addr,r),Yn(i,r));for(let a=0;a!==s;++a)n.setTexture3D(e[a]||wv,r[a])}function cw(t,e,n){let i=this.cache,s=e.length,r=Mu(n,s);$n(i,r)||(t.uniform1iv(this.addr,r),Yn(i,r));for(let a=0;a!==s;++a)n.setTextureCube(e[a]||Tv,r[a])}function fw(t,e,n){let i=this.cache,s=e.length,r=Mu(n,s);$n(i,r)||(t.uniform1iv(this.addr,r),Yn(i,r));for(let a=0;a!==s;++a)n.setTexture2DArray(e[a]||Sv,r[a])}function hw(t){switch(t){case 5126:return q3;case 35664:return $3;case 35665:return Y3;case 35666:return K3;case 35674:return Z3;case 35675:return j3;case 35676:return J3;case 5124:case 35670:return Q3;case 35667:case 35671:return ew;case 35668:case 35672:return tw;case 35669:case 35673:return nw;case 5125:return iw;case 36294:return sw;case 36295:return rw;case 36296:return aw;case 35678:case 36198:case 36298:case 36306:case 35682:return ow;case 35679:case 36299:case 36307:return lw;case 35680:case 36300:case 36308:case 36293:return cw;case 36289:case 36303:case 36311:case 36292:return fw}}var ym=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=X3(n.type)}},_m=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=hw(n.type)}},Mm=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,n[o.id],i)}}},xm=/(\w+)(\])?(\[|\.)?/g;function fv(t,e){t.seq.push(e),t.map[e.id]=e}function uw(t,e,n){let i=t.name,s=i.length;for(xm.lastIndex=0;;){let r=xm.exec(i),a=xm.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){fv(n,c===void 0?new ym(o,t,e):new _m(o,t,e));break}else{let h=n.map[o];h===void 0&&(h=new Mm(o),fv(n,h)),n=h}}}var Vo=class{constructor(e,n){this.seq=[],this.map={};let i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(n,s),a=e.getUniformLocation(n,r.name);uw(r,a,this)}}setValue(e,n,i,s){let r=this.map[n];r!==void 0&&r.setValue(e,i,s)}setOptional(e,n,i){let s=n[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,n,i,s){for(let r=0,a=n.length;r!==a;++r){let o=n[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,n){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in n&&i.push(a)}return i}};function hv(t,e,n){let i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}var dw=37297,pw=0;function mw(t,e){let n=t.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,n.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}var uv=new Ut;function gw(t){jt._getMatrix(uv,jt.workingColorSpace,t);let e=`mat3( ${uv.elements.map(n=>n.toFixed(4))} )`;switch(jt.getTransfer(t)){case Ll:return[e,"LinearTransferOETF"];case an:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function dv(t,e,n){let i=t.getShaderParameter(e,t.COMPILE_STATUS),s=t.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return n.toUpperCase()+`

`+s+`

`+mw(t.getShaderSource(e),a)}else return s}function vw(t,e){let n=gw(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function xw(t,e){let n;switch(e){case Eh:n="Linear";break;case Ch:n="Reinhard";break;case Rh:n="Cineon";break;case Ph:n="ACESFilmic";break;case Lh:n="AgX";break;case Dh:n="Neutral";break;case Ih:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var yu=new H;function yw(){jt.getLuminanceCoefficients(yu);let t=yu.x.toFixed(4),e=yu.y.toFixed(4),n=yu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _w(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vc).join(`
`)}function Mw(t){let e=[];for(let n in t){let i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function bw(t,e){let n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=t.getActiveAttrib(e,s),a=r.name,o=1;r.type===t.FLOAT_MAT2&&(o=2),r.type===t.FLOAT_MAT3&&(o=3),r.type===t.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:t.getAttribLocation(e,a),locationSize:o}}return n}function vc(t){return t!==""}function pv(t,e){let n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function mv(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Sw=/^[ \t]*#include +<([\w\d./]+)>/gm;function bm(t){return t.replace(Sw,Tw)}var ww=new Map;function Tw(t,e){let n=Bt[e];if(n===void 0){let i=ww.get(e);if(i!==void 0)n=Bt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return bm(n)}var Aw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gv(t){return t.replace(Aw,Ew)}function Ew(t,e,n,i){let s="";for(let r=parseInt(e);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function vv(t){let e=`precision ${t.precision} float;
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
#define LOW_PRECISION`),e}function Cw(t){let e="SHADOWMAP_TYPE_BASIC";return t.shadowMapType===Xp?e="SHADOWMAP_TYPE_PCF":t.shadowMapType===vh?e="SHADOWMAP_TYPE_PCF_SOFT":t.shadowMapType===Ks&&(e="SHADOWMAP_TYPE_VSM"),e}function Rw(t){let e="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case Ea:case Ca:e="ENVMAP_TYPE_CUBE";break;case cc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Pw(t){let e="ENVMAP_MODE_REFLECTION";if(t.envMap)switch(t.envMapMode){case Ca:e="ENVMAP_MODE_REFRACTION";break}return e}function Iw(t){let e="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case Yp:e="ENVMAP_BLENDING_MULTIPLY";break;case R1:e="ENVMAP_BLENDING_MIX";break;case P1:e="ENVMAP_BLENDING_ADD";break}return e}function Lw(t){let e=t.envMapCubeUVHeight;if(e===null)return null;let n=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function Dw(t,e,n,i){let s=t.getContext(),r=n.defines,a=n.vertexShader,o=n.fragmentShader,l=Cw(n),c=Rw(n),f=Pw(n),h=Iw(n),u=Lw(n),d=_w(n),p=Mw(r),g=s.createProgram(),v,m,M=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(v=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(vc).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(vc).join(`
`),m.length>0&&(m+=`
`)):(v=[vv(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+f:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vc).join(`
`),m=[vv(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+f:"",n.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Cs?"#define TONE_MAPPING":"",n.toneMapping!==Cs?Bt.tonemapping_pars_fragment:"",n.toneMapping!==Cs?xw("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Bt.colorspace_pars_fragment,vw("linearToOutputTexel",n.outputColorSpace),yw(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(vc).join(`
`)),a=bm(a),a=pv(a,n),a=mv(a,n),o=bm(o),o=pv(o,n),o=mv(o,n),a=gv(a),o=gv(o),n.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",n.glslVersion===rm?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===rm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=M+v+a,x=M+m+o,E=hv(s,s.VERTEX_SHADER,_),A=hv(s,s.FRAGMENT_SHADER,x);s.attachShader(g,E),s.attachShader(g,A),n.index0AttributeName!==void 0?s.bindAttribLocation(g,0,n.index0AttributeName):n.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function b(R){if(t.debug.checkShaderErrors){let F=s.getProgramInfoLog(g).trim(),k=s.getShaderInfoLog(E).trim(),L=s.getShaderInfoLog(A).trim(),B=!0,Y=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(B=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(s,g,E,A);else{let ee=dv(s,E,"vertex"),K=dv(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+F+`
`+ee+`
`+K)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(k===""||L==="")&&(Y=!1);Y&&(R.diagnostics={runnable:B,programLog:F,vertexShader:{log:k,prefix:v},fragmentShader:{log:L,prefix:m}})}s.deleteShader(E),s.deleteShader(A),w=new Vo(s,g),y=bw(s,g)}let w;this.getUniforms=function(){return w===void 0&&b(this),w};let y;this.getAttributes=function(){return y===void 0&&b(this),y};let S=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(g,dw)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=pw++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=E,this.fragmentShader=A,this}var kw=0,Sm=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let n=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(n),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let n=this.materialCache.get(e);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let n=this.materialCache,i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){let n=this.shaderCache,i=n.get(e);return i===void 0&&(i=new wm(e),n.set(e,i)),i}},wm=class{constructor(e){this.id=kw++,this.code=e,this.usedTimes=0}};function Fw(t,e,n,i,s,r,a){let o=new Ao,l=new Sm,c=new Set,f=[],h=s.logarithmicDepthBuffer,u=s.vertexTextures,d=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(y){return c.add(y),y===0?"uv":`uv${y}`}function v(y,S,R,F,k){let L=F.fog,B=k.geometry,Y=y.isMeshStandardMaterial?F.environment:null,ee=(y.isMeshStandardMaterial?n:e).get(y.envMap||Y),K=ee&&ee.mapping===cc?ee.image.height:null,fe=p[y.type];y.precision!==null&&(d=s.getMaxPrecision(y.precision),d!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",d,"instead."));let pe=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,_e=pe!==void 0?pe.length:0,ke=0;B.morphAttributes.position!==void 0&&(ke=1),B.morphAttributes.normal!==void 0&&(ke=2),B.morphAttributes.color!==void 0&&(ke=3);let Ge,ue,xe,Ie;if(fe){let Nt=Zs[fe];Ge=Nt.vertexShader,ue=Nt.fragmentShader}else Ge=y.vertexShader,ue=y.fragmentShader,l.update(y),xe=l.getVertexShaderID(y),Ie=l.getFragmentShaderID(y);let me=t.getRenderTarget(),ne=t.state.buffers.depth.getReversed(),Pe=k.isInstancedMesh===!0,Ce=k.isBatchedMesh===!0,Fe=!!y.map,W=!!y.matcap,ae=!!ee,P=!!y.aoMap,Z=!!y.lightMap,oe=!!y.bumpMap,ie=!!y.normalMap,se=!!y.displacementMap,Ue=!!y.emissiveMap,Se=!!y.metalnessMap,I=!!y.roughnessMap,C=y.anisotropy>0,Q=y.clearcoat>0,ge=y.dispersion>0,ye=y.iridescence>0,ce=y.sheen>0,je=y.transmission>0,ze=C&&!!y.anisotropyMap,$e=Q&&!!y.clearcoatMap,ut=Q&&!!y.clearcoatNormalMap,we=Q&&!!y.clearcoatRoughnessMap,Je=ye&&!!y.iridescenceMap,ht=ye&&!!y.iridescenceThicknessMap,pt=ce&&!!y.sheenColorMap,ot=ce&&!!y.sheenRoughnessMap,st=!!y.specularMap,et=!!y.specularColorMap,Tt=!!y.specularIntensityMap,J=je&&!!y.transmissionMap,We=je&&!!y.thicknessMap,Me=!!y.gradientMap,be=!!y.alphaMap,tt=y.alphaTest>0,nt=!!y.alphaHash,St=!!y.extensions,nn=Cs;y.toneMapped&&(me===null||me.isXRRenderTarget===!0)&&(nn=t.toneMapping);let Ft={shaderID:fe,shaderType:y.type,shaderName:y.name,vertexShader:Ge,fragmentShader:ue,defines:y.defines,customVertexShaderID:xe,customFragmentShaderID:Ie,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:d,batching:Ce,batchingColor:Ce&&k._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&k.instanceColor!==null,instancingMorph:Pe&&k.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:me===null?t.outputColorSpace:me.isXRRenderTarget===!0?me.texture.colorSpace:dr,alphaToCoverage:!!y.alphaToCoverage,map:Fe,matcap:W,envMap:ae,envMapMode:ae&&ee.mapping,envMapCubeUVHeight:K,aoMap:P,lightMap:Z,bumpMap:oe,normalMap:ie,displacementMap:u&&se,emissiveMap:Ue,normalMapObjectSpace:ie&&y.normalMapType===k1,normalMapTangentSpace:ie&&y.normalMapType===im,metalnessMap:Se,roughnessMap:I,anisotropy:C,anisotropyMap:ze,clearcoat:Q,clearcoatMap:$e,clearcoatNormalMap:ut,clearcoatRoughnessMap:we,dispersion:ge,iridescence:ye,iridescenceMap:Je,iridescenceThicknessMap:ht,sheen:ce,sheenColorMap:pt,sheenRoughnessMap:ot,specularMap:st,specularColorMap:et,specularIntensityMap:Tt,transmission:je,transmissionMap:J,thicknessMap:We,gradientMap:Me,opaque:y.transparent===!1&&y.blending===ws&&y.alphaToCoverage===!1,alphaMap:be,alphaTest:tt,alphaHash:nt,combine:y.combine,mapUv:Fe&&g(y.map.channel),aoMapUv:P&&g(y.aoMap.channel),lightMapUv:Z&&g(y.lightMap.channel),bumpMapUv:oe&&g(y.bumpMap.channel),normalMapUv:ie&&g(y.normalMap.channel),displacementMapUv:se&&g(y.displacementMap.channel),emissiveMapUv:Ue&&g(y.emissiveMap.channel),metalnessMapUv:Se&&g(y.metalnessMap.channel),roughnessMapUv:I&&g(y.roughnessMap.channel),anisotropyMapUv:ze&&g(y.anisotropyMap.channel),clearcoatMapUv:$e&&g(y.clearcoatMap.channel),clearcoatNormalMapUv:ut&&g(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&g(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Je&&g(y.iridescenceMap.channel),iridescenceThicknessMapUv:ht&&g(y.iridescenceThicknessMap.channel),sheenColorMapUv:pt&&g(y.sheenColorMap.channel),sheenRoughnessMapUv:ot&&g(y.sheenRoughnessMap.channel),specularMapUv:st&&g(y.specularMap.channel),specularColorMapUv:et&&g(y.specularColorMap.channel),specularIntensityMapUv:Tt&&g(y.specularIntensityMap.channel),transmissionMapUv:J&&g(y.transmissionMap.channel),thicknessMapUv:We&&g(y.thicknessMap.channel),alphaMapUv:be&&g(y.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(ie||C),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!B.attributes.uv&&(Fe||be),fog:!!L,useFog:y.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:ne,skinning:k.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:_e,morphTextureStride:ke,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:t.shadowMap.enabled&&R.length>0,shadowMapType:t.shadowMap.type,toneMapping:nn,decodeVideoTexture:Fe&&y.map.isVideoTexture===!0&&jt.getTransfer(y.map.colorSpace)===an,decodeVideoTextureEmissive:Ue&&y.emissiveMap.isVideoTexture===!0&&jt.getTransfer(y.emissiveMap.colorSpace)===an,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===_n,flipSided:y.side===Ti,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:St&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(St&&y.extensions.multiDraw===!0||Ce)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Ft.vertexUv1s=c.has(1),Ft.vertexUv2s=c.has(2),Ft.vertexUv3s=c.has(3),c.clear(),Ft}function m(y){let S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(let R in y.defines)S.push(R),S.push(y.defines[R]);return y.isRawShaderMaterial===!1&&(M(S,y),_(S,y),S.push(t.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function M(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapCubeUVHeight),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.morphAttributeCount),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function _(y,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),y.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reverseDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),y.push(o.mask)}function x(y){let S=p[y.type],R;if(S){let F=Zs[S];R=yr.clone(F.uniforms)}else R=y.uniforms;return R}function E(y,S){let R;for(let F=0,k=f.length;F<k;F++){let L=f[F];if(L.cacheKey===S){R=L,++R.usedTimes;break}}return R===void 0&&(R=new Dw(t,S,y,r),f.push(R)),R}function A(y){if(--y.usedTimes===0){let S=f.indexOf(y);f[S]=f[f.length-1],f.pop(),y.destroy()}}function b(y){l.remove(y)}function w(){l.dispose()}return{getParameters:v,getProgramCacheKey:m,getUniforms:x,acquireProgram:E,releaseProgram:A,releaseShaderCache:b,programs:f,dispose:w}}function Uw(){let t=new WeakMap;function e(a){return t.has(a)}function n(a){let o=t.get(a);return o===void 0&&(o={},t.set(a,o)),o}function i(a){t.delete(a)}function s(a,o,l){t.get(a)[o]=l}function r(){t=new WeakMap}return{has:e,get:n,remove:i,update:s,dispose:r}}function Bw(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.z!==e.z?t.z-e.z:t.id-e.id}function xv(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function yv(){let t=[],e=0,n=[],i=[],s=[];function r(){e=0,n.length=0,i.length=0,s.length=0}function a(h,u,d,p,g,v){let m=t[e];return m===void 0?(m={id:h.id,object:h,geometry:u,material:d,groupOrder:p,renderOrder:h.renderOrder,z:g,group:v},t[e]=m):(m.id=h.id,m.object=h,m.geometry=u,m.material=d,m.groupOrder=p,m.renderOrder=h.renderOrder,m.z=g,m.group=v),e++,m}function o(h,u,d,p,g,v){let m=a(h,u,d,p,g,v);d.transmission>0?i.push(m):d.transparent===!0?s.push(m):n.push(m)}function l(h,u,d,p,g,v){let m=a(h,u,d,p,g,v);d.transmission>0?i.unshift(m):d.transparent===!0?s.unshift(m):n.unshift(m)}function c(h,u){n.length>1&&n.sort(h||Bw),i.length>1&&i.sort(u||xv),s.length>1&&s.sort(u||xv)}function f(){for(let h=e,u=t.length;h<u;h++){let d=t[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:f,sort:c}}function Nw(){let t=new WeakMap;function e(i,s){let r=t.get(i),a;return r===void 0?(a=new yv,t.set(i,[a])):s>=r.length?(a=new yv,r.push(a)):a=r[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}function Ow(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new H,color:new ct};break;case"SpotLight":n={position:new H,direction:new H,color:new ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new H,color:new ct,distance:0,decay:0};break;case"HemisphereLight":n={direction:new H,skyColor:new ct,groundColor:new ct};break;case"RectAreaLight":n={color:new ct,position:new H,halfWidth:new H,halfHeight:new H};break}return t[e.id]=n,n}}}function zw(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}var Vw=0;function Hw(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function Gw(t){let e=new Ow,n=zw(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new H);let s=new H,r=new rn,a=new rn;function o(c){let f=0,h=0,u=0;for(let y=0;y<9;y++)i.probe[y].set(0,0,0);let d=0,p=0,g=0,v=0,m=0,M=0,_=0,x=0,E=0,A=0,b=0;c.sort(Hw);for(let y=0,S=c.length;y<S;y++){let R=c[y],F=R.color,k=R.intensity,L=R.distance,B=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)f+=F.r*k,h+=F.g*k,u+=F.b*k;else if(R.isLightProbe){for(let Y=0;Y<9;Y++)i.probe[Y].addScaledVector(R.sh.coefficients[Y],k);b++}else if(R.isDirectionalLight){let Y=e.get(R);if(Y.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let ee=R.shadow,K=n.get(R);K.shadowIntensity=ee.intensity,K.shadowBias=ee.bias,K.shadowNormalBias=ee.normalBias,K.shadowRadius=ee.radius,K.shadowMapSize=ee.mapSize,i.directionalShadow[d]=K,i.directionalShadowMap[d]=B,i.directionalShadowMatrix[d]=R.shadow.matrix,M++}i.directional[d]=Y,d++}else if(R.isSpotLight){let Y=e.get(R);Y.position.setFromMatrixPosition(R.matrixWorld),Y.color.copy(F).multiplyScalar(k),Y.distance=L,Y.coneCos=Math.cos(R.angle),Y.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),Y.decay=R.decay,i.spot[g]=Y;let ee=R.shadow;if(R.map&&(i.spotLightMap[E]=R.map,E++,ee.updateMatrices(R),R.castShadow&&A++),i.spotLightMatrix[g]=ee.matrix,R.castShadow){let K=n.get(R);K.shadowIntensity=ee.intensity,K.shadowBias=ee.bias,K.shadowNormalBias=ee.normalBias,K.shadowRadius=ee.radius,K.shadowMapSize=ee.mapSize,i.spotShadow[g]=K,i.spotShadowMap[g]=B,x++}g++}else if(R.isRectAreaLight){let Y=e.get(R);Y.color.copy(F).multiplyScalar(k),Y.halfWidth.set(R.width*.5,0,0),Y.halfHeight.set(0,R.height*.5,0),i.rectArea[v]=Y,v++}else if(R.isPointLight){let Y=e.get(R);if(Y.color.copy(R.color).multiplyScalar(R.intensity),Y.distance=R.distance,Y.decay=R.decay,R.castShadow){let ee=R.shadow,K=n.get(R);K.shadowIntensity=ee.intensity,K.shadowBias=ee.bias,K.shadowNormalBias=ee.normalBias,K.shadowRadius=ee.radius,K.shadowMapSize=ee.mapSize,K.shadowCameraNear=ee.camera.near,K.shadowCameraFar=ee.camera.far,i.pointShadow[p]=K,i.pointShadowMap[p]=B,i.pointShadowMatrix[p]=R.shadow.matrix,_++}i.point[p]=Y,p++}else if(R.isHemisphereLight){let Y=e.get(R);Y.skyColor.copy(R.color).multiplyScalar(k),Y.groundColor.copy(R.groundColor).multiplyScalar(k),i.hemi[m]=Y,m++}}v>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=lt.LTC_FLOAT_1,i.rectAreaLTC2=lt.LTC_FLOAT_2):(i.rectAreaLTC1=lt.LTC_HALF_1,i.rectAreaLTC2=lt.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=h,i.ambient[2]=u;let w=i.hash;(w.directionalLength!==d||w.pointLength!==p||w.spotLength!==g||w.rectAreaLength!==v||w.hemiLength!==m||w.numDirectionalShadows!==M||w.numPointShadows!==_||w.numSpotShadows!==x||w.numSpotMaps!==E||w.numLightProbes!==b)&&(i.directional.length=d,i.spot.length=g,i.rectArea.length=v,i.point.length=p,i.hemi.length=m,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=x+E-A,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=b,w.directionalLength=d,w.pointLength=p,w.spotLength=g,w.rectAreaLength=v,w.hemiLength=m,w.numDirectionalShadows=M,w.numPointShadows=_,w.numSpotShadows=x,w.numSpotMaps=E,w.numLightProbes=b,i.version=Vw++)}function l(c,f){let h=0,u=0,d=0,p=0,g=0,v=f.matrixWorldInverse;for(let m=0,M=c.length;m<M;m++){let _=c[m];if(_.isDirectionalLight){let x=i.directional[h];x.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(v),h++}else if(_.isSpotLight){let x=i.spot[d];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(v),x.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(v),d++}else if(_.isRectAreaLight){let x=i.rectArea[p];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(v),a.identity(),r.copy(_.matrixWorld),r.premultiply(v),a.extractRotation(r),x.halfWidth.set(_.width*.5,0,0),x.halfHeight.set(0,_.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),p++}else if(_.isPointLight){let x=i.point[u];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(v),u++}else if(_.isHemisphereLight){let x=i.hemi[g];x.direction.setFromMatrixPosition(_.matrixWorld),x.direction.transformDirection(v),g++}}}return{setup:o,setupView:l,state:i}}function _v(t){let e=new Gw(t),n=[],i=[];function s(f){c.camera=f,n.length=0,i.length=0}function r(f){n.push(f)}function a(f){i.push(f)}function o(){e.setup(n)}function l(f){e.setupView(n,f)}let c={lightsArray:n,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Ww(t){let e=new WeakMap;function n(s,r=0){let a=e.get(s),o;return a===void 0?(o=new _v(t),e.set(s,[o])):r>=a.length?(o=new _v(t),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:n,dispose:i}}var Xw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qw=`uniform sampler2D shadow_pass;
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
}`;function $w(t,e,n){let i=new Ro,s=new Oe,r=new Oe,a=new sn,o=new rh({depthPacking:D1}),l=new ah,c={},f=n.maxTextureSize,h={[Ss]:Ti,[Ti]:Ss,[_n]:_n},u=new Dt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Oe},radius:{value:4}},vertexShader:Xw,fragmentShader:qw}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new Gt;p.setAttribute("position",new Qn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new en(p,u),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xp;let m=this.type;this.render=function(A,b,w){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||A.length===0)return;let y=t.getRenderTarget(),S=t.getActiveCubeFace(),R=t.getActiveMipmapLevel(),F=t.state;F.setBlending(Es),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let k=m!==Ks&&this.type===Ks,L=m===Ks&&this.type!==Ks;for(let B=0,Y=A.length;B<Y;B++){let ee=A[B],K=ee.shadow;if(K===void 0){console.warn("THREE.WebGLShadowMap:",ee,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;s.copy(K.mapSize);let fe=K.getFrameExtents();if(s.multiply(fe),r.copy(K.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/fe.x),s.x=r.x*fe.x,K.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/fe.y),s.y=r.y*fe.y,K.mapSize.y=r.y)),K.map===null||k===!0||L===!0){let _e=this.type!==Ks?{minFilter:Fi,magFilter:Fi}:{};K.map!==null&&K.map.dispose(),K.map=new Hn(s.x,s.y,_e),K.map.texture.name=ee.name+".shadowMap",K.camera.updateProjectionMatrix()}t.setRenderTarget(K.map),t.clear();let pe=K.getViewportCount();for(let _e=0;_e<pe;_e++){let ke=K.getViewport(_e);a.set(r.x*ke.x,r.y*ke.y,r.x*ke.z,r.y*ke.w),F.viewport(a),K.updateMatrices(ee,_e),i=K.getFrustum(),x(b,w,K.camera,ee,this.type)}K.isPointLightShadow!==!0&&this.type===Ks&&M(K,w),K.needsUpdate=!1}m=this.type,v.needsUpdate=!1,t.setRenderTarget(y,S,R)};function M(A,b){let w=e.update(g);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Hn(s.x,s.y)),u.uniforms.shadow_pass.value=A.map.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,t.setRenderTarget(A.mapPass),t.clear(),t.renderBufferDirect(b,null,w,u,g,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,t.setRenderTarget(A.map),t.clear(),t.renderBufferDirect(b,null,w,d,g,null)}function _(A,b,w,y){let S=null,R=w.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(R!==void 0)S=R;else if(S=w.isPointLight===!0?l:o,t.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let F=S.uuid,k=b.uuid,L=c[F];L===void 0&&(L={},c[F]=L);let B=L[k];B===void 0&&(B=S.clone(),L[k]=B,b.addEventListener("dispose",E)),S=B}if(S.visible=b.visible,S.wireframe=b.wireframe,y===Ks?S.side=b.shadowSide!==null?b.shadowSide:b.side:S.side=b.shadowSide!==null?b.shadowSide:h[b.side],S.alphaMap=b.alphaMap,S.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,S.map=b.map,S.clipShadows=b.clipShadows,S.clippingPlanes=b.clippingPlanes,S.clipIntersection=b.clipIntersection,S.displacementMap=b.displacementMap,S.displacementScale=b.displacementScale,S.displacementBias=b.displacementBias,S.wireframeLinewidth=b.wireframeLinewidth,S.linewidth=b.linewidth,w.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let F=t.properties.get(S);F.light=w}return S}function x(A,b,w,y,S){if(A.visible===!1)return;if(A.layers.test(b.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&S===Ks)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,A.matrixWorld);let k=e.update(A),L=A.material;if(Array.isArray(L)){let B=k.groups;for(let Y=0,ee=B.length;Y<ee;Y++){let K=B[Y],fe=L[K.materialIndex];if(fe&&fe.visible){let pe=_(A,fe,y,S);A.onBeforeShadow(t,A,b,w,k,pe,K),t.renderBufferDirect(w,null,k,pe,A,K),A.onAfterShadow(t,A,b,w,k,pe,K)}}}else if(L.visible){let B=_(A,L,y,S);A.onBeforeShadow(t,A,b,w,k,B,null),t.renderBufferDirect(w,null,k,B,A,null),A.onAfterShadow(t,A,b,w,k,B,null)}}let F=A.children;for(let k=0,L=F.length;k<L;k++)x(F[k],b,w,y,S)}function E(A){A.target.removeEventListener("dispose",E);for(let w in c){let y=c[w],S=A.target.uuid;S in y&&(y[S].dispose(),delete y[S])}}}var Yw={[_h]:Mh,[bh]:Th,[Sh]:Ah,[va]:wh,[Mh]:_h,[Th]:bh,[Ah]:Sh,[wh]:va};function Kw(t,e){function n(){let J=!1,We=new sn,Me=null,be=new sn(0,0,0,0);return{setMask:function(tt){Me!==tt&&!J&&(t.colorMask(tt,tt,tt,tt),Me=tt)},setLocked:function(tt){J=tt},setClear:function(tt,nt,St,nn,Ft){Ft===!0&&(tt*=nn,nt*=nn,St*=nn),We.set(tt,nt,St,nn),be.equals(We)===!1&&(t.clearColor(tt,nt,St,nn),be.copy(We))},reset:function(){J=!1,Me=null,be.set(-1,0,0,0)}}}function i(){let J=!1,We=!1,Me=null,be=null,tt=null;return{setReversed:function(nt){if(We!==nt){let St=e.get("EXT_clip_control");nt?St.clipControlEXT(St.LOWER_LEFT_EXT,St.ZERO_TO_ONE_EXT):St.clipControlEXT(St.LOWER_LEFT_EXT,St.NEGATIVE_ONE_TO_ONE_EXT),We=nt;let nn=tt;tt=null,this.setClear(nn)}},getReversed:function(){return We},setTest:function(nt){nt?me(t.DEPTH_TEST):ne(t.DEPTH_TEST)},setMask:function(nt){Me!==nt&&!J&&(t.depthMask(nt),Me=nt)},setFunc:function(nt){if(We&&(nt=Yw[nt]),be!==nt){switch(nt){case _h:t.depthFunc(t.NEVER);break;case Mh:t.depthFunc(t.ALWAYS);break;case bh:t.depthFunc(t.LESS);break;case va:t.depthFunc(t.LEQUAL);break;case Sh:t.depthFunc(t.EQUAL);break;case wh:t.depthFunc(t.GEQUAL);break;case Th:t.depthFunc(t.GREATER);break;case Ah:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}be=nt}},setLocked:function(nt){J=nt},setClear:function(nt){tt!==nt&&(We&&(nt=1-nt),t.clearDepth(nt),tt=nt)},reset:function(){J=!1,Me=null,be=null,tt=null,We=!1}}}function s(){let J=!1,We=null,Me=null,be=null,tt=null,nt=null,St=null,nn=null,Ft=null;return{setTest:function(Nt){J||(Nt?me(t.STENCIL_TEST):ne(t.STENCIL_TEST))},setMask:function(Nt){We!==Nt&&!J&&(t.stencilMask(Nt),We=Nt)},setFunc:function(Nt,On,zn){(Me!==Nt||be!==On||tt!==zn)&&(t.stencilFunc(Nt,On,zn),Me=Nt,be=On,tt=zn)},setOp:function(Nt,On,zn){(nt!==Nt||St!==On||nn!==zn)&&(t.stencilOp(Nt,On,zn),nt=Nt,St=On,nn=zn)},setLocked:function(Nt){J=Nt},setClear:function(Nt){Ft!==Nt&&(t.clearStencil(Nt),Ft=Nt)},reset:function(){J=!1,We=null,Me=null,be=null,tt=null,nt=null,St=null,nn=null,Ft=null}}}let r=new n,a=new i,o=new s,l=new WeakMap,c=new WeakMap,f={},h={},u=new WeakMap,d=[],p=null,g=!1,v=null,m=null,M=null,_=null,x=null,E=null,A=null,b=new ct(0,0,0),w=0,y=!1,S=null,R=null,F=null,k=null,L=null,B=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,ee=0,K=t.getParameter(t.VERSION);K.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(K)[1]),Y=ee>=1):K.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),Y=ee>=2);let fe=null,pe={},_e=t.getParameter(t.SCISSOR_BOX),ke=t.getParameter(t.VIEWPORT),Ge=new sn().fromArray(_e),ue=new sn().fromArray(ke);function xe(J,We,Me,be){let tt=new Uint8Array(4),nt=t.createTexture();t.bindTexture(J,nt),t.texParameteri(J,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(J,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let St=0;St<Me;St++)J===t.TEXTURE_3D||J===t.TEXTURE_2D_ARRAY?t.texImage3D(We,0,t.RGBA,1,1,be,0,t.RGBA,t.UNSIGNED_BYTE,tt):t.texImage2D(We+St,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,tt);return nt}let Ie={};Ie[t.TEXTURE_2D]=xe(t.TEXTURE_2D,t.TEXTURE_2D,1),Ie[t.TEXTURE_CUBE_MAP]=xe(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ie[t.TEXTURE_2D_ARRAY]=xe(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),Ie[t.TEXTURE_3D]=xe(t.TEXTURE_3D,t.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),me(t.DEPTH_TEST),a.setFunc(va),oe(!1),ie(Wp),me(t.CULL_FACE),P(Es);function me(J){f[J]!==!0&&(t.enable(J),f[J]=!0)}function ne(J){f[J]!==!1&&(t.disable(J),f[J]=!1)}function Pe(J,We){return h[J]!==We?(t.bindFramebuffer(J,We),h[J]=We,J===t.DRAW_FRAMEBUFFER&&(h[t.FRAMEBUFFER]=We),J===t.FRAMEBUFFER&&(h[t.DRAW_FRAMEBUFFER]=We),!0):!1}function Ce(J,We){let Me=d,be=!1;if(J){Me=u.get(We),Me===void 0&&(Me=[],u.set(We,Me));let tt=J.textures;if(Me.length!==tt.length||Me[0]!==t.COLOR_ATTACHMENT0){for(let nt=0,St=tt.length;nt<St;nt++)Me[nt]=t.COLOR_ATTACHMENT0+nt;Me.length=tt.length,be=!0}}else Me[0]!==t.BACK&&(Me[0]=t.BACK,be=!0);be&&t.drawBuffers(Me)}function Fe(J){return p!==J?(t.useProgram(J),p=J,!0):!1}let W={[Ts]:t.FUNC_ADD,[p1]:t.FUNC_SUBTRACT,[m1]:t.FUNC_REVERSE_SUBTRACT};W[g1]=t.MIN,W[v1]=t.MAX;let ae={[yh]:t.ZERO,[Fo]:t.ONE,[x1]:t.SRC_COLOR,[Vf]:t.SRC_ALPHA,[w1]:t.SRC_ALPHA_SATURATE,[b1]:t.DST_COLOR,[_1]:t.DST_ALPHA,[y1]:t.ONE_MINUS_SRC_COLOR,[Hf]:t.ONE_MINUS_SRC_ALPHA,[S1]:t.ONE_MINUS_DST_COLOR,[M1]:t.ONE_MINUS_DST_ALPHA,[T1]:t.CONSTANT_COLOR,[A1]:t.ONE_MINUS_CONSTANT_COLOR,[E1]:t.CONSTANT_ALPHA,[C1]:t.ONE_MINUS_CONSTANT_ALPHA};function P(J,We,Me,be,tt,nt,St,nn,Ft,Nt){if(J===Es){g===!0&&(ne(t.BLEND),g=!1);return}if(g===!1&&(me(t.BLEND),g=!0),J!==xh){if(J!==v||Nt!==y){if((m!==Ts||x!==Ts)&&(t.blendEquation(t.FUNC_ADD),m=Ts,x=Ts),Nt)switch(J){case ws:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Ui:t.blendFunc(t.ONE,t.ONE);break;case qp:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case $p:t.blendFuncSeparate(t.ZERO,t.SRC_COLOR,t.ZERO,t.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",J);break}else switch(J){case ws:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Ui:t.blendFunc(t.SRC_ALPHA,t.ONE);break;case qp:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case $p:t.blendFunc(t.ZERO,t.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",J);break}M=null,_=null,E=null,A=null,b.set(0,0,0),w=0,v=J,y=Nt}return}tt=tt||We,nt=nt||Me,St=St||be,(We!==m||tt!==x)&&(t.blendEquationSeparate(W[We],W[tt]),m=We,x=tt),(Me!==M||be!==_||nt!==E||St!==A)&&(t.blendFuncSeparate(ae[Me],ae[be],ae[nt],ae[St]),M=Me,_=be,E=nt,A=St),(nn.equals(b)===!1||Ft!==w)&&(t.blendColor(nn.r,nn.g,nn.b,Ft),b.copy(nn),w=Ft),v=J,y=!1}function Z(J,We){J.side===_n?ne(t.CULL_FACE):me(t.CULL_FACE);let Me=J.side===Ti;We&&(Me=!Me),oe(Me),J.blending===ws&&J.transparent===!1?P(Es):P(J.blending,J.blendEquation,J.blendSrc,J.blendDst,J.blendEquationAlpha,J.blendSrcAlpha,J.blendDstAlpha,J.blendColor,J.blendAlpha,J.premultipliedAlpha),a.setFunc(J.depthFunc),a.setTest(J.depthTest),a.setMask(J.depthWrite),r.setMask(J.colorWrite);let be=J.stencilWrite;o.setTest(be),be&&(o.setMask(J.stencilWriteMask),o.setFunc(J.stencilFunc,J.stencilRef,J.stencilFuncMask),o.setOp(J.stencilFail,J.stencilZFail,J.stencilZPass)),Ue(J.polygonOffset,J.polygonOffsetFactor,J.polygonOffsetUnits),J.alphaToCoverage===!0?me(t.SAMPLE_ALPHA_TO_COVERAGE):ne(t.SAMPLE_ALPHA_TO_COVERAGE)}function oe(J){S!==J&&(J?t.frontFace(t.CW):t.frontFace(t.CCW),S=J)}function ie(J){J!==u1?(me(t.CULL_FACE),J!==R&&(J===Wp?t.cullFace(t.BACK):J===d1?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):ne(t.CULL_FACE),R=J}function se(J){J!==F&&(Y&&t.lineWidth(J),F=J)}function Ue(J,We,Me){J?(me(t.POLYGON_OFFSET_FILL),(k!==We||L!==Me)&&(t.polygonOffset(We,Me),k=We,L=Me)):ne(t.POLYGON_OFFSET_FILL)}function Se(J){J?me(t.SCISSOR_TEST):ne(t.SCISSOR_TEST)}function I(J){J===void 0&&(J=t.TEXTURE0+B-1),fe!==J&&(t.activeTexture(J),fe=J)}function C(J,We,Me){Me===void 0&&(fe===null?Me=t.TEXTURE0+B-1:Me=fe);let be=pe[Me];be===void 0&&(be={type:void 0,texture:void 0},pe[Me]=be),(be.type!==J||be.texture!==We)&&(fe!==Me&&(t.activeTexture(Me),fe=Me),t.bindTexture(J,We||Ie[J]),be.type=J,be.texture=We)}function Q(){let J=pe[fe];J!==void 0&&J.type!==void 0&&(t.bindTexture(J.type,null),J.type=void 0,J.texture=void 0)}function ge(){try{t.compressedTexImage2D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function ye(){try{t.compressedTexImage3D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function ce(){try{t.texSubImage2D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function je(){try{t.texSubImage3D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function ze(){try{t.compressedTexSubImage2D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function $e(){try{t.compressedTexSubImage3D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function ut(){try{t.texStorage2D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function we(){try{t.texStorage3D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function Je(){try{t.texImage2D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function ht(){try{t.texImage3D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function pt(J){Ge.equals(J)===!1&&(t.scissor(J.x,J.y,J.z,J.w),Ge.copy(J))}function ot(J){ue.equals(J)===!1&&(t.viewport(J.x,J.y,J.z,J.w),ue.copy(J))}function st(J,We){let Me=c.get(We);Me===void 0&&(Me=new WeakMap,c.set(We,Me));let be=Me.get(J);be===void 0&&(be=t.getUniformBlockIndex(We,J.name),Me.set(J,be))}function et(J,We){let be=c.get(We).get(J);l.get(We)!==be&&(t.uniformBlockBinding(We,be,J.__bindingPointIndex),l.set(We,be))}function Tt(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),a.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),f={},fe=null,pe={},h={},u=new WeakMap,d=[],p=null,g=!1,v=null,m=null,M=null,_=null,x=null,E=null,A=null,b=new ct(0,0,0),w=0,y=!1,S=null,R=null,F=null,k=null,L=null,Ge.set(0,0,t.canvas.width,t.canvas.height),ue.set(0,0,t.canvas.width,t.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:me,disable:ne,bindFramebuffer:Pe,drawBuffers:Ce,useProgram:Fe,setBlending:P,setMaterial:Z,setFlipSided:oe,setCullFace:ie,setLineWidth:se,setPolygonOffset:Ue,setScissorTest:Se,activeTexture:I,bindTexture:C,unbindTexture:Q,compressedTexImage2D:ge,compressedTexImage3D:ye,texImage2D:Je,texImage3D:ht,updateUBOMapping:st,uniformBlockBinding:et,texStorage2D:ut,texStorage3D:we,texSubImage2D:ce,texSubImage3D:je,compressedTexSubImage2D:ze,compressedTexSubImage3D:$e,scissor:pt,viewport:ot,reset:Tt}}function Zw(t,e,n,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Oe,f=new WeakMap,h,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(I,C){return d?new OffscreenCanvas(I,C):wo("canvas")}function g(I,C,Q){let ge=1,ye=Se(I);if((ye.width>Q||ye.height>Q)&&(ge=Q/Math.max(ye.width,ye.height)),ge<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let ce=Math.floor(ge*ye.width),je=Math.floor(ge*ye.height);h===void 0&&(h=p(ce,je));let ze=C?p(ce,je):h;return ze.width=ce,ze.height=je,ze.getContext("2d").drawImage(I,0,0,ce,je),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ye.width+"x"+ye.height+") to ("+ce+"x"+je+")."),ze}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ye.width+"x"+ye.height+")."),I;return I}function v(I){return I.generateMipmaps}function m(I){t.generateMipmap(I)}function M(I){return I.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?t.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function _(I,C,Q,ge,ye=!1){if(I!==null){if(t[I]!==void 0)return t[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ce=C;if(C===t.RED&&(Q===t.FLOAT&&(ce=t.R32F),Q===t.HALF_FLOAT&&(ce=t.R16F),Q===t.UNSIGNED_BYTE&&(ce=t.R8)),C===t.RED_INTEGER&&(Q===t.UNSIGNED_BYTE&&(ce=t.R8UI),Q===t.UNSIGNED_SHORT&&(ce=t.R16UI),Q===t.UNSIGNED_INT&&(ce=t.R32UI),Q===t.BYTE&&(ce=t.R8I),Q===t.SHORT&&(ce=t.R16I),Q===t.INT&&(ce=t.R32I)),C===t.RG&&(Q===t.FLOAT&&(ce=t.RG32F),Q===t.HALF_FLOAT&&(ce=t.RG16F),Q===t.UNSIGNED_BYTE&&(ce=t.RG8)),C===t.RG_INTEGER&&(Q===t.UNSIGNED_BYTE&&(ce=t.RG8UI),Q===t.UNSIGNED_SHORT&&(ce=t.RG16UI),Q===t.UNSIGNED_INT&&(ce=t.RG32UI),Q===t.BYTE&&(ce=t.RG8I),Q===t.SHORT&&(ce=t.RG16I),Q===t.INT&&(ce=t.RG32I)),C===t.RGB_INTEGER&&(Q===t.UNSIGNED_BYTE&&(ce=t.RGB8UI),Q===t.UNSIGNED_SHORT&&(ce=t.RGB16UI),Q===t.UNSIGNED_INT&&(ce=t.RGB32UI),Q===t.BYTE&&(ce=t.RGB8I),Q===t.SHORT&&(ce=t.RGB16I),Q===t.INT&&(ce=t.RGB32I)),C===t.RGBA_INTEGER&&(Q===t.UNSIGNED_BYTE&&(ce=t.RGBA8UI),Q===t.UNSIGNED_SHORT&&(ce=t.RGBA16UI),Q===t.UNSIGNED_INT&&(ce=t.RGBA32UI),Q===t.BYTE&&(ce=t.RGBA8I),Q===t.SHORT&&(ce=t.RGBA16I),Q===t.INT&&(ce=t.RGBA32I)),C===t.RGB&&Q===t.UNSIGNED_INT_5_9_9_9_REV&&(ce=t.RGB9_E5),C===t.RGBA){let je=ye?Ll:jt.getTransfer(ge);Q===t.FLOAT&&(ce=t.RGBA32F),Q===t.HALF_FLOAT&&(ce=t.RGBA16F),Q===t.UNSIGNED_BYTE&&(ce=je===an?t.SRGB8_ALPHA8:t.RGBA8),Q===t.UNSIGNED_SHORT_4_4_4_4&&(ce=t.RGBA4),Q===t.UNSIGNED_SHORT_5_5_5_1&&(ce=t.RGB5_A1)}return(ce===t.R16F||ce===t.R32F||ce===t.RG16F||ce===t.RG32F||ce===t.RGBA16F||ce===t.RGBA32F)&&e.get("EXT_color_buffer_float"),ce}function x(I,C){let Q;return I?C===null||C===Vr||C===Bo?Q=t.DEPTH24_STENCIL8:C===Ps?Q=t.DEPTH32F_STENCIL8:C===Uo&&(Q=t.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Vr||C===Bo?Q=t.DEPTH_COMPONENT24:C===Ps?Q=t.DEPTH_COMPONENT32F:C===Uo&&(Q=t.DEPTH_COMPONENT16),Q}function E(I,C){return v(I)===!0||I.isFramebufferTexture&&I.minFilter!==Fi&&I.minFilter!==ei?Math.log2(Math.max(C.width,C.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?C.mipmaps.length:1}function A(I){let C=I.target;C.removeEventListener("dispose",A),w(C),C.isVideoTexture&&f.delete(C)}function b(I){let C=I.target;C.removeEventListener("dispose",b),S(C)}function w(I){let C=i.get(I);if(C.__webglInit===void 0)return;let Q=I.source,ge=u.get(Q);if(ge){let ye=ge[C.__cacheKey];ye.usedTimes--,ye.usedTimes===0&&y(I),Object.keys(ge).length===0&&u.delete(Q)}i.remove(I)}function y(I){let C=i.get(I);t.deleteTexture(C.__webglTexture);let Q=I.source,ge=u.get(Q);delete ge[C.__cacheKey],a.memory.textures--}function S(I){let C=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let ge=0;ge<6;ge++){if(Array.isArray(C.__webglFramebuffer[ge]))for(let ye=0;ye<C.__webglFramebuffer[ge].length;ye++)t.deleteFramebuffer(C.__webglFramebuffer[ge][ye]);else t.deleteFramebuffer(C.__webglFramebuffer[ge]);C.__webglDepthbuffer&&t.deleteRenderbuffer(C.__webglDepthbuffer[ge])}else{if(Array.isArray(C.__webglFramebuffer))for(let ge=0;ge<C.__webglFramebuffer.length;ge++)t.deleteFramebuffer(C.__webglFramebuffer[ge]);else t.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&t.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&t.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let ge=0;ge<C.__webglColorRenderbuffer.length;ge++)C.__webglColorRenderbuffer[ge]&&t.deleteRenderbuffer(C.__webglColorRenderbuffer[ge]);C.__webglDepthRenderbuffer&&t.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let Q=I.textures;for(let ge=0,ye=Q.length;ge<ye;ge++){let ce=i.get(Q[ge]);ce.__webglTexture&&(t.deleteTexture(ce.__webglTexture),a.memory.textures--),i.remove(Q[ge])}i.remove(I)}let R=0;function F(){R=0}function k(){let I=R;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),R+=1,I}function L(I){let C=[];return C.push(I.wrapS),C.push(I.wrapT),C.push(I.wrapR||0),C.push(I.magFilter),C.push(I.minFilter),C.push(I.anisotropy),C.push(I.internalFormat),C.push(I.format),C.push(I.type),C.push(I.generateMipmaps),C.push(I.premultiplyAlpha),C.push(I.flipY),C.push(I.unpackAlignment),C.push(I.colorSpace),C.join()}function B(I,C){let Q=i.get(I);if(I.isVideoTexture&&se(I),I.isRenderTargetTexture===!1&&I.version>0&&Q.__version!==I.version){let ge=I.image;if(ge===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ge.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ue(Q,I,C);return}}n.bindTexture(t.TEXTURE_2D,Q.__webglTexture,t.TEXTURE0+C)}function Y(I,C){let Q=i.get(I);if(I.version>0&&Q.__version!==I.version){ue(Q,I,C);return}n.bindTexture(t.TEXTURE_2D_ARRAY,Q.__webglTexture,t.TEXTURE0+C)}function ee(I,C){let Q=i.get(I);if(I.version>0&&Q.__version!==I.version){ue(Q,I,C);return}n.bindTexture(t.TEXTURE_3D,Q.__webglTexture,t.TEXTURE0+C)}function K(I,C){let Q=i.get(I);if(I.version>0&&Q.__version!==I.version){xe(Q,I,C);return}n.bindTexture(t.TEXTURE_CUBE_MAP,Q.__webglTexture,t.TEXTURE0+C)}let fe={[Br]:t.REPEAT,[Ur]:t.CLAMP_TO_EDGE,[Gf]:t.MIRRORED_REPEAT},pe={[Fi]:t.NEAREST,[I1]:t.NEAREST_MIPMAP_NEAREST,[fc]:t.NEAREST_MIPMAP_LINEAR,[ei]:t.LINEAR,[Uh]:t.LINEAR_MIPMAP_NEAREST,[rs]:t.LINEAR_MIPMAP_LINEAR},_e={[F1]:t.NEVER,[V1]:t.ALWAYS,[U1]:t.LESS,[sm]:t.LEQUAL,[B1]:t.EQUAL,[z1]:t.GEQUAL,[N1]:t.GREATER,[O1]:t.NOTEQUAL};function ke(I,C){if(C.type===Ps&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===ei||C.magFilter===Uh||C.magFilter===fc||C.magFilter===rs||C.minFilter===ei||C.minFilter===Uh||C.minFilter===fc||C.minFilter===rs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(I,t.TEXTURE_WRAP_S,fe[C.wrapS]),t.texParameteri(I,t.TEXTURE_WRAP_T,fe[C.wrapT]),(I===t.TEXTURE_3D||I===t.TEXTURE_2D_ARRAY)&&t.texParameteri(I,t.TEXTURE_WRAP_R,fe[C.wrapR]),t.texParameteri(I,t.TEXTURE_MAG_FILTER,pe[C.magFilter]),t.texParameteri(I,t.TEXTURE_MIN_FILTER,pe[C.minFilter]),C.compareFunction&&(t.texParameteri(I,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(I,t.TEXTURE_COMPARE_FUNC,_e[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Fi||C.minFilter!==fc&&C.minFilter!==rs||C.type===Ps&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){let Q=e.get("EXT_texture_filter_anisotropic");t.texParameterf(I,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function Ge(I,C){let Q=!1;I.__webglInit===void 0&&(I.__webglInit=!0,C.addEventListener("dispose",A));let ge=C.source,ye=u.get(ge);ye===void 0&&(ye={},u.set(ge,ye));let ce=L(C);if(ce!==I.__cacheKey){ye[ce]===void 0&&(ye[ce]={texture:t.createTexture(),usedTimes:0},a.memory.textures++,Q=!0),ye[ce].usedTimes++;let je=ye[I.__cacheKey];je!==void 0&&(ye[I.__cacheKey].usedTimes--,je.usedTimes===0&&y(C)),I.__cacheKey=ce,I.__webglTexture=ye[ce].texture}return Q}function ue(I,C,Q){let ge=t.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(ge=t.TEXTURE_2D_ARRAY),C.isData3DTexture&&(ge=t.TEXTURE_3D);let ye=Ge(I,C),ce=C.source;n.bindTexture(ge,I.__webglTexture,t.TEXTURE0+Q);let je=i.get(ce);if(ce.version!==je.__version||ye===!0){n.activeTexture(t.TEXTURE0+Q);let ze=jt.getPrimaries(jt.workingColorSpace),$e=C.colorSpace===Is?null:jt.getPrimaries(C.colorSpace),ut=C.colorSpace===Is||ze===$e?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,C.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut);let we=g(C.image,!1,s.maxTextureSize);we=Ue(C,we);let Je=r.convert(C.format,C.colorSpace),ht=r.convert(C.type),pt=_(C.internalFormat,Je,ht,C.colorSpace,C.isVideoTexture);ke(ge,C);let ot,st=C.mipmaps,et=C.isVideoTexture!==!0,Tt=je.__version===void 0||ye===!0,J=ce.dataReady,We=E(C,we);if(C.isDepthTexture)pt=x(C.format===No,C.type),Tt&&(et?n.texStorage2D(t.TEXTURE_2D,1,pt,we.width,we.height):n.texImage2D(t.TEXTURE_2D,0,pt,we.width,we.height,0,Je,ht,null));else if(C.isDataTexture)if(st.length>0){et&&Tt&&n.texStorage2D(t.TEXTURE_2D,We,pt,st[0].width,st[0].height);for(let Me=0,be=st.length;Me<be;Me++)ot=st[Me],et?J&&n.texSubImage2D(t.TEXTURE_2D,Me,0,0,ot.width,ot.height,Je,ht,ot.data):n.texImage2D(t.TEXTURE_2D,Me,pt,ot.width,ot.height,0,Je,ht,ot.data);C.generateMipmaps=!1}else et?(Tt&&n.texStorage2D(t.TEXTURE_2D,We,pt,we.width,we.height),J&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,we.width,we.height,Je,ht,we.data)):n.texImage2D(t.TEXTURE_2D,0,pt,we.width,we.height,0,Je,ht,we.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){et&&Tt&&n.texStorage3D(t.TEXTURE_2D_ARRAY,We,pt,st[0].width,st[0].height,we.depth);for(let Me=0,be=st.length;Me<be;Me++)if(ot=st[Me],C.format!==Ni)if(Je!==null)if(et){if(J)if(C.layerUpdates.size>0){let tt=um(ot.width,ot.height,C.format,C.type);for(let nt of C.layerUpdates){let St=ot.data.subarray(nt*tt/ot.data.BYTES_PER_ELEMENT,(nt+1)*tt/ot.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,Me,0,0,nt,ot.width,ot.height,1,Je,St)}C.clearLayerUpdates()}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,Me,0,0,0,ot.width,ot.height,we.depth,Je,ot.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,Me,pt,ot.width,ot.height,we.depth,0,ot.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else et?J&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,Me,0,0,0,ot.width,ot.height,we.depth,Je,ht,ot.data):n.texImage3D(t.TEXTURE_2D_ARRAY,Me,pt,ot.width,ot.height,we.depth,0,Je,ht,ot.data)}else{et&&Tt&&n.texStorage2D(t.TEXTURE_2D,We,pt,st[0].width,st[0].height);for(let Me=0,be=st.length;Me<be;Me++)ot=st[Me],C.format!==Ni?Je!==null?et?J&&n.compressedTexSubImage2D(t.TEXTURE_2D,Me,0,0,ot.width,ot.height,Je,ot.data):n.compressedTexImage2D(t.TEXTURE_2D,Me,pt,ot.width,ot.height,0,ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):et?J&&n.texSubImage2D(t.TEXTURE_2D,Me,0,0,ot.width,ot.height,Je,ht,ot.data):n.texImage2D(t.TEXTURE_2D,Me,pt,ot.width,ot.height,0,Je,ht,ot.data)}else if(C.isDataArrayTexture)if(et){if(Tt&&n.texStorage3D(t.TEXTURE_2D_ARRAY,We,pt,we.width,we.height,we.depth),J)if(C.layerUpdates.size>0){let Me=um(we.width,we.height,C.format,C.type);for(let be of C.layerUpdates){let tt=we.data.subarray(be*Me/we.data.BYTES_PER_ELEMENT,(be+1)*Me/we.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,be,we.width,we.height,1,Je,ht,tt)}C.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,we.width,we.height,we.depth,Je,ht,we.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,pt,we.width,we.height,we.depth,0,Je,ht,we.data);else if(C.isData3DTexture)et?(Tt&&n.texStorage3D(t.TEXTURE_3D,We,pt,we.width,we.height,we.depth),J&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,we.width,we.height,we.depth,Je,ht,we.data)):n.texImage3D(t.TEXTURE_3D,0,pt,we.width,we.height,we.depth,0,Je,ht,we.data);else if(C.isFramebufferTexture){if(Tt)if(et)n.texStorage2D(t.TEXTURE_2D,We,pt,we.width,we.height);else{let Me=we.width,be=we.height;for(let tt=0;tt<We;tt++)n.texImage2D(t.TEXTURE_2D,tt,pt,Me,be,0,Je,ht,null),Me>>=1,be>>=1}}else if(st.length>0){if(et&&Tt){let Me=Se(st[0]);n.texStorage2D(t.TEXTURE_2D,We,pt,Me.width,Me.height)}for(let Me=0,be=st.length;Me<be;Me++)ot=st[Me],et?J&&n.texSubImage2D(t.TEXTURE_2D,Me,0,0,Je,ht,ot):n.texImage2D(t.TEXTURE_2D,Me,pt,Je,ht,ot);C.generateMipmaps=!1}else if(et){if(Tt){let Me=Se(we);n.texStorage2D(t.TEXTURE_2D,We,pt,Me.width,Me.height)}J&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,Je,ht,we)}else n.texImage2D(t.TEXTURE_2D,0,pt,Je,ht,we);v(C)&&m(ge),je.__version=ce.version,C.onUpdate&&C.onUpdate(C)}I.__version=C.version}function xe(I,C,Q){if(C.image.length!==6)return;let ge=Ge(I,C),ye=C.source;n.bindTexture(t.TEXTURE_CUBE_MAP,I.__webglTexture,t.TEXTURE0+Q);let ce=i.get(ye);if(ye.version!==ce.__version||ge===!0){n.activeTexture(t.TEXTURE0+Q);let je=jt.getPrimaries(jt.workingColorSpace),ze=C.colorSpace===Is?null:jt.getPrimaries(C.colorSpace),$e=C.colorSpace===Is||je===ze?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,C.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,$e);let ut=C.isCompressedTexture||C.image[0].isCompressedTexture,we=C.image[0]&&C.image[0].isDataTexture,Je=[];for(let be=0;be<6;be++)!ut&&!we?Je[be]=g(C.image[be],!0,s.maxCubemapSize):Je[be]=we?C.image[be].image:C.image[be],Je[be]=Ue(C,Je[be]);let ht=Je[0],pt=r.convert(C.format,C.colorSpace),ot=r.convert(C.type),st=_(C.internalFormat,pt,ot,C.colorSpace),et=C.isVideoTexture!==!0,Tt=ce.__version===void 0||ge===!0,J=ye.dataReady,We=E(C,ht);ke(t.TEXTURE_CUBE_MAP,C);let Me;if(ut){et&&Tt&&n.texStorage2D(t.TEXTURE_CUBE_MAP,We,st,ht.width,ht.height);for(let be=0;be<6;be++){Me=Je[be].mipmaps;for(let tt=0;tt<Me.length;tt++){let nt=Me[tt];C.format!==Ni?pt!==null?et?J&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+be,tt,0,0,nt.width,nt.height,pt,nt.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+be,tt,st,nt.width,nt.height,0,nt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):et?J&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+be,tt,0,0,nt.width,nt.height,pt,ot,nt.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+be,tt,st,nt.width,nt.height,0,pt,ot,nt.data)}}}else{if(Me=C.mipmaps,et&&Tt){Me.length>0&&We++;let be=Se(Je[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,We,st,be.width,be.height)}for(let be=0;be<6;be++)if(we){et?J&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,Je[be].width,Je[be].height,pt,ot,Je[be].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,st,Je[be].width,Je[be].height,0,pt,ot,Je[be].data);for(let tt=0;tt<Me.length;tt++){let St=Me[tt].image[be].image;et?J&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+be,tt+1,0,0,St.width,St.height,pt,ot,St.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+be,tt+1,st,St.width,St.height,0,pt,ot,St.data)}}else{et?J&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,pt,ot,Je[be]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,st,pt,ot,Je[be]);for(let tt=0;tt<Me.length;tt++){let nt=Me[tt];et?J&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+be,tt+1,0,0,pt,ot,nt.image[be]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+be,tt+1,st,pt,ot,nt.image[be])}}}v(C)&&m(t.TEXTURE_CUBE_MAP),ce.__version=ye.version,C.onUpdate&&C.onUpdate(C)}I.__version=C.version}function Ie(I,C,Q,ge,ye,ce){let je=r.convert(Q.format,Q.colorSpace),ze=r.convert(Q.type),$e=_(Q.internalFormat,je,ze,Q.colorSpace),ut=i.get(C),we=i.get(Q);if(we.__renderTarget=C,!ut.__hasExternalTextures){let Je=Math.max(1,C.width>>ce),ht=Math.max(1,C.height>>ce);ye===t.TEXTURE_3D||ye===t.TEXTURE_2D_ARRAY?n.texImage3D(ye,ce,$e,Je,ht,C.depth,0,je,ze,null):n.texImage2D(ye,ce,$e,Je,ht,0,je,ze,null)}n.bindFramebuffer(t.FRAMEBUFFER,I),ie(C)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ge,ye,we.__webglTexture,0,oe(C)):(ye===t.TEXTURE_2D||ye>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&ye<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,ge,ye,we.__webglTexture,ce),n.bindFramebuffer(t.FRAMEBUFFER,null)}function me(I,C,Q){if(t.bindRenderbuffer(t.RENDERBUFFER,I),C.depthBuffer){let ge=C.depthTexture,ye=ge&&ge.isDepthTexture?ge.type:null,ce=x(C.stencilBuffer,ye),je=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ze=oe(C);ie(C)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,ze,ce,C.width,C.height):Q?t.renderbufferStorageMultisample(t.RENDERBUFFER,ze,ce,C.width,C.height):t.renderbufferStorage(t.RENDERBUFFER,ce,C.width,C.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,je,t.RENDERBUFFER,I)}else{let ge=C.textures;for(let ye=0;ye<ge.length;ye++){let ce=ge[ye],je=r.convert(ce.format,ce.colorSpace),ze=r.convert(ce.type),$e=_(ce.internalFormat,je,ze,ce.colorSpace),ut=oe(C);Q&&ie(C)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,ut,$e,C.width,C.height):ie(C)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,ut,$e,C.width,C.height):t.renderbufferStorage(t.RENDERBUFFER,$e,C.width,C.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function ne(I,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(t.FRAMEBUFFER,I),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ge=i.get(C.depthTexture);ge.__renderTarget=C,(!ge.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),B(C.depthTexture,0);let ye=ge.__webglTexture,ce=oe(C);if(C.depthTexture.format===bo)ie(C)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,ye,0,ce):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,ye,0);else if(C.depthTexture.format===No)ie(C)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,ye,0,ce):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,ye,0);else throw new Error("Unknown depthTexture format")}function Pe(I){let C=i.get(I),Q=I.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==I.depthTexture){let ge=I.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),ge){let ye=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,ge.removeEventListener("dispose",ye)};ge.addEventListener("dispose",ye),C.__depthDisposeCallback=ye}C.__boundDepthTexture=ge}if(I.depthTexture&&!C.__autoAllocateDepthBuffer){if(Q)throw new Error("target.depthTexture not supported in Cube render targets");let ge=I.texture.mipmaps;ge&&ge.length>0?ne(C.__webglFramebuffer[0],I):ne(C.__webglFramebuffer,I)}else if(Q){C.__webglDepthbuffer=[];for(let ge=0;ge<6;ge++)if(n.bindFramebuffer(t.FRAMEBUFFER,C.__webglFramebuffer[ge]),C.__webglDepthbuffer[ge]===void 0)C.__webglDepthbuffer[ge]=t.createRenderbuffer(),me(C.__webglDepthbuffer[ge],I,!1);else{let ye=I.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ce=C.__webglDepthbuffer[ge];t.bindRenderbuffer(t.RENDERBUFFER,ce),t.framebufferRenderbuffer(t.FRAMEBUFFER,ye,t.RENDERBUFFER,ce)}}else{let ge=I.texture.mipmaps;if(ge&&ge.length>0?n.bindFramebuffer(t.FRAMEBUFFER,C.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=t.createRenderbuffer(),me(C.__webglDepthbuffer,I,!1);else{let ye=I.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ce=C.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,ce),t.framebufferRenderbuffer(t.FRAMEBUFFER,ye,t.RENDERBUFFER,ce)}}n.bindFramebuffer(t.FRAMEBUFFER,null)}function Ce(I,C,Q){let ge=i.get(I);C!==void 0&&Ie(ge.__webglFramebuffer,I,I.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),Q!==void 0&&Pe(I)}function Fe(I){let C=I.texture,Q=i.get(I),ge=i.get(C);I.addEventListener("dispose",b);let ye=I.textures,ce=I.isWebGLCubeRenderTarget===!0,je=ye.length>1;if(je||(ge.__webglTexture===void 0&&(ge.__webglTexture=t.createTexture()),ge.__version=C.version,a.memory.textures++),ce){Q.__webglFramebuffer=[];for(let ze=0;ze<6;ze++)if(C.mipmaps&&C.mipmaps.length>0){Q.__webglFramebuffer[ze]=[];for(let $e=0;$e<C.mipmaps.length;$e++)Q.__webglFramebuffer[ze][$e]=t.createFramebuffer()}else Q.__webglFramebuffer[ze]=t.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){Q.__webglFramebuffer=[];for(let ze=0;ze<C.mipmaps.length;ze++)Q.__webglFramebuffer[ze]=t.createFramebuffer()}else Q.__webglFramebuffer=t.createFramebuffer();if(je)for(let ze=0,$e=ye.length;ze<$e;ze++){let ut=i.get(ye[ze]);ut.__webglTexture===void 0&&(ut.__webglTexture=t.createTexture(),a.memory.textures++)}if(I.samples>0&&ie(I)===!1){Q.__webglMultisampledFramebuffer=t.createFramebuffer(),Q.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let ze=0;ze<ye.length;ze++){let $e=ye[ze];Q.__webglColorRenderbuffer[ze]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,Q.__webglColorRenderbuffer[ze]);let ut=r.convert($e.format,$e.colorSpace),we=r.convert($e.type),Je=_($e.internalFormat,ut,we,$e.colorSpace,I.isXRRenderTarget===!0),ht=oe(I);t.renderbufferStorageMultisample(t.RENDERBUFFER,ht,Je,I.width,I.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ze,t.RENDERBUFFER,Q.__webglColorRenderbuffer[ze])}t.bindRenderbuffer(t.RENDERBUFFER,null),I.depthBuffer&&(Q.__webglDepthRenderbuffer=t.createRenderbuffer(),me(Q.__webglDepthRenderbuffer,I,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(ce){n.bindTexture(t.TEXTURE_CUBE_MAP,ge.__webglTexture),ke(t.TEXTURE_CUBE_MAP,C);for(let ze=0;ze<6;ze++)if(C.mipmaps&&C.mipmaps.length>0)for(let $e=0;$e<C.mipmaps.length;$e++)Ie(Q.__webglFramebuffer[ze][$e],I,C,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+ze,$e);else Ie(Q.__webglFramebuffer[ze],I,C,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0);v(C)&&m(t.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(je){for(let ze=0,$e=ye.length;ze<$e;ze++){let ut=ye[ze],we=i.get(ut);n.bindTexture(t.TEXTURE_2D,we.__webglTexture),ke(t.TEXTURE_2D,ut),Ie(Q.__webglFramebuffer,I,ut,t.COLOR_ATTACHMENT0+ze,t.TEXTURE_2D,0),v(ut)&&m(t.TEXTURE_2D)}n.unbindTexture()}else{let ze=t.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ze=I.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(ze,ge.__webglTexture),ke(ze,C),C.mipmaps&&C.mipmaps.length>0)for(let $e=0;$e<C.mipmaps.length;$e++)Ie(Q.__webglFramebuffer[$e],I,C,t.COLOR_ATTACHMENT0,ze,$e);else Ie(Q.__webglFramebuffer,I,C,t.COLOR_ATTACHMENT0,ze,0);v(C)&&m(ze),n.unbindTexture()}I.depthBuffer&&Pe(I)}function W(I){let C=I.textures;for(let Q=0,ge=C.length;Q<ge;Q++){let ye=C[Q];if(v(ye)){let ce=M(I),je=i.get(ye).__webglTexture;n.bindTexture(ce,je),m(ce),n.unbindTexture()}}}let ae=[],P=[];function Z(I){if(I.samples>0){if(ie(I)===!1){let C=I.textures,Q=I.width,ge=I.height,ye=t.COLOR_BUFFER_BIT,ce=I.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,je=i.get(I),ze=C.length>1;if(ze)for(let ut=0;ut<C.length;ut++)n.bindFramebuffer(t.FRAMEBUFFER,je.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ut,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,je.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+ut,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,je.__webglMultisampledFramebuffer);let $e=I.texture.mipmaps;$e&&$e.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,je.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,je.__webglFramebuffer);for(let ut=0;ut<C.length;ut++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ye|=t.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ye|=t.STENCIL_BUFFER_BIT)),ze){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,je.__webglColorRenderbuffer[ut]);let we=i.get(C[ut]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,we,0)}t.blitFramebuffer(0,0,Q,ge,0,0,Q,ge,ye,t.NEAREST),l===!0&&(ae.length=0,P.length=0,ae.push(t.COLOR_ATTACHMENT0+ut),I.depthBuffer&&I.resolveDepthBuffer===!1&&(ae.push(ce),P.push(ce),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,P)),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,ae))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),ze)for(let ut=0;ut<C.length;ut++){n.bindFramebuffer(t.FRAMEBUFFER,je.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ut,t.RENDERBUFFER,je.__webglColorRenderbuffer[ut]);let we=i.get(C[ut]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,je.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+ut,t.TEXTURE_2D,we,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,je.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let C=I.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[C])}}}function oe(I){return Math.min(s.maxSamples,I.samples)}function ie(I){let C=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function se(I){let C=a.render.frame;f.get(I)!==C&&(f.set(I,C),I.update())}function Ue(I,C){let Q=I.colorSpace,ge=I.format,ye=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||Q!==dr&&Q!==Is&&(jt.getTransfer(Q)===an?(ge!==Ni||ye!==Rs)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Q)),C}function Se(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=F,this.setTexture2D=B,this.setTexture2DArray=Y,this.setTexture3D=ee,this.setTextureCube=K,this.rebindTextures=Ce,this.setupRenderTarget=Fe,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=Z,this.setupDepthRenderbuffer=Pe,this.setupFrameBufferTexture=Ie,this.useMultisampledRTT=ie}function jw(t,e){function n(i,s=Is){let r,a=jt.getTransfer(s);if(i===Rs)return t.UNSIGNED_BYTE;if(i===Nh)return t.UNSIGNED_SHORT_4_4_4_4;if(i===Oh)return t.UNSIGNED_SHORT_5_5_5_1;if(i===Jp)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===Zp)return t.BYTE;if(i===jp)return t.SHORT;if(i===Uo)return t.UNSIGNED_SHORT;if(i===Bh)return t.INT;if(i===Vr)return t.UNSIGNED_INT;if(i===Ps)return t.FLOAT;if(i===Bi)return t.HALF_FLOAT;if(i===Qp)return t.ALPHA;if(i===em)return t.RGB;if(i===Ni)return t.RGBA;if(i===bo)return t.DEPTH_COMPONENT;if(i===No)return t.DEPTH_STENCIL;if(i===zh)return t.RED;if(i===Vh)return t.RED_INTEGER;if(i===tm)return t.RG;if(i===Hh)return t.RG_INTEGER;if(i===Gh)return t.RGBA_INTEGER;if(i===hc||i===uc||i===dc||i===pc)if(a===an)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===hc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===uc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===dc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===pc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===hc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===uc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===dc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===pc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Wh||i===Xh||i===qh||i===$h)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Wh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Xh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===qh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===$h)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Yh||i===Kh||i===Zh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Yh||i===Kh)return a===an?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Zh)return a===an?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===jh||i===Jh||i===Qh||i===eu||i===tu||i===nu||i===iu||i===su||i===ru||i===au||i===ou||i===lu||i===cu||i===fu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===jh)return a===an?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Jh)return a===an?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Qh)return a===an?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===eu)return a===an?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===tu)return a===an?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===nu)return a===an?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===iu)return a===an?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===su)return a===an?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ru)return a===an?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===au)return a===an?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ou)return a===an?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===lu)return a===an?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===cu)return a===an?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===fu)return a===an?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===mc||i===hu||i===uu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===mc)return a===an?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===hu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===uu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===nm||i===du||i===pu||i===mu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===mc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===du)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===pu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===mu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Bo?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}var Jw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Qw=`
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

}`,Tm=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n,i){if(this.texture===null){let s=new wi,r=e.properties.get(s);r.__webglTexture=n.texture,(n.depthNear!==i.depthNear||n.depthFar!==i.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let n=e.cameras[0].viewport,i=new Dt({vertexShader:Jw,fragmentShader:Qw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new en(new Wt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Am=class extends pr{constructor(e,n){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,f=null,h=null,u=null,d=null,p=null,g=new Tm,v=n.getContextAttributes(),m=null,M=null,_=[],x=[],E=new Oe,A=null,b=new ri;b.viewport=new sn;let w=new ri;w.viewport=new sn;let y=[b,w],S=new gh,R=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ue){let xe=_[ue];return xe===void 0&&(xe=new Eo,_[ue]=xe),xe.getTargetRaySpace()},this.getControllerGrip=function(ue){let xe=_[ue];return xe===void 0&&(xe=new Eo,_[ue]=xe),xe.getGripSpace()},this.getHand=function(ue){let xe=_[ue];return xe===void 0&&(xe=new Eo,_[ue]=xe),xe.getHandSpace()};function k(ue){let xe=x.indexOf(ue.inputSource);if(xe===-1)return;let Ie=_[xe];Ie!==void 0&&(Ie.update(ue.inputSource,ue.frame,c||a),Ie.dispatchEvent({type:ue.type,data:ue.inputSource}))}function L(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",B);for(let ue=0;ue<_.length;ue++){let xe=x[ue];xe!==null&&(x[ue]=null,_[ue].disconnect(xe))}R=null,F=null,g.reset(),e.setRenderTarget(m),d=null,u=null,h=null,s=null,M=null,Ge.stop(),i.isPresenting=!1,e.setPixelRatio(A),e.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ue){r=ue,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ue){o=ue,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ue){c=ue},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(ue){if(s=ue,s!==null){if(m=e.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",L),s.addEventListener("inputsourceschange",B),v.xrCompatible!==!0&&await n.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(E),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ie=null,me=null,ne=null;v.depth&&(ne=v.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,Ie=v.stencil?No:bo,me=v.stencil?Bo:Vr);let Pe={colorFormat:n.RGBA8,depthFormat:ne,scaleFactor:r};h=new XRWebGLBinding(s,n),u=h.createProjectionLayer(Pe),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),M=new Hn(u.textureWidth,u.textureHeight,{format:Ni,type:Rs,depthTexture:new Vl(u.textureWidth,u.textureHeight,me,void 0,void 0,void 0,void 0,void 0,void 0,Ie),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let Ie={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,n,Ie),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Hn(d.framebufferWidth,d.framebufferHeight,{format:Ni,type:Rs,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ge.setContext(s),Ge.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function B(ue){for(let xe=0;xe<ue.removed.length;xe++){let Ie=ue.removed[xe],me=x.indexOf(Ie);me>=0&&(x[me]=null,_[me].disconnect(Ie))}for(let xe=0;xe<ue.added.length;xe++){let Ie=ue.added[xe],me=x.indexOf(Ie);if(me===-1){for(let Pe=0;Pe<_.length;Pe++)if(Pe>=x.length){x.push(Ie),me=Pe;break}else if(x[Pe]===null){x[Pe]=Ie,me=Pe;break}if(me===-1)break}let ne=_[me];ne&&ne.connect(Ie)}}let Y=new H,ee=new H;function K(ue,xe,Ie){Y.setFromMatrixPosition(xe.matrixWorld),ee.setFromMatrixPosition(Ie.matrixWorld);let me=Y.distanceTo(ee),ne=xe.projectionMatrix.elements,Pe=Ie.projectionMatrix.elements,Ce=ne[14]/(ne[10]-1),Fe=ne[14]/(ne[10]+1),W=(ne[9]+1)/ne[5],ae=(ne[9]-1)/ne[5],P=(ne[8]-1)/ne[0],Z=(Pe[8]+1)/Pe[0],oe=Ce*P,ie=Ce*Z,se=me/(-P+Z),Ue=se*-P;if(xe.matrixWorld.decompose(ue.position,ue.quaternion,ue.scale),ue.translateX(Ue),ue.translateZ(se),ue.matrixWorld.compose(ue.position,ue.quaternion,ue.scale),ue.matrixWorldInverse.copy(ue.matrixWorld).invert(),ne[10]===-1)ue.projectionMatrix.copy(xe.projectionMatrix),ue.projectionMatrixInverse.copy(xe.projectionMatrixInverse);else{let Se=Ce+se,I=Fe+se,C=oe-Ue,Q=ie+(me-Ue),ge=W*Fe/I*Se,ye=ae*Fe/I*Se;ue.projectionMatrix.makePerspective(C,Q,ge,ye,Se,I),ue.projectionMatrixInverse.copy(ue.projectionMatrix).invert()}}function fe(ue,xe){xe===null?ue.matrixWorld.copy(ue.matrix):ue.matrixWorld.multiplyMatrices(xe.matrixWorld,ue.matrix),ue.matrixWorldInverse.copy(ue.matrixWorld).invert()}this.updateCamera=function(ue){if(s===null)return;let xe=ue.near,Ie=ue.far;g.texture!==null&&(g.depthNear>0&&(xe=g.depthNear),g.depthFar>0&&(Ie=g.depthFar)),S.near=w.near=b.near=xe,S.far=w.far=b.far=Ie,(R!==S.near||F!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),R=S.near,F=S.far),b.layers.mask=ue.layers.mask|2,w.layers.mask=ue.layers.mask|4,S.layers.mask=b.layers.mask|w.layers.mask;let me=ue.parent,ne=S.cameras;fe(S,me);for(let Pe=0;Pe<ne.length;Pe++)fe(ne[Pe],me);ne.length===2?K(S,b,w):S.projectionMatrix.copy(b.projectionMatrix),pe(ue,S,me)};function pe(ue,xe,Ie){Ie===null?ue.matrix.copy(xe.matrixWorld):(ue.matrix.copy(Ie.matrixWorld),ue.matrix.invert(),ue.matrix.multiply(xe.matrixWorld)),ue.matrix.decompose(ue.position,ue.quaternion,ue.scale),ue.updateMatrixWorld(!0),ue.projectionMatrix.copy(xe.projectionMatrix),ue.projectionMatrixInverse.copy(xe.projectionMatrixInverse),ue.isPerspectiveCamera&&(ue.fov=So*2*Math.atan(1/ue.projectionMatrix.elements[5]),ue.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(ue){l=ue,u!==null&&(u.fixedFoveation=ue),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=ue)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(S)};let _e=null;function ke(ue,xe){if(f=xe.getViewerPose(c||a),p=xe,f!==null){let Ie=f.views;d!==null&&(e.setRenderTargetFramebuffer(M,d.framebuffer),e.setRenderTarget(M));let me=!1;Ie.length!==S.cameras.length&&(S.cameras.length=0,me=!0);for(let Ce=0;Ce<Ie.length;Ce++){let Fe=Ie[Ce],W=null;if(d!==null)W=d.getViewport(Fe);else{let P=h.getViewSubImage(u,Fe);W=P.viewport,Ce===0&&(e.setRenderTargetTextures(M,P.colorTexture,P.depthStencilTexture),e.setRenderTarget(M))}let ae=y[Ce];ae===void 0&&(ae=new ri,ae.layers.enable(Ce),ae.viewport=new sn,y[Ce]=ae),ae.matrix.fromArray(Fe.transform.matrix),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.projectionMatrix.fromArray(Fe.projectionMatrix),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert(),ae.viewport.set(W.x,W.y,W.width,W.height),Ce===0&&(S.matrix.copy(ae.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),me===!0&&S.cameras.push(ae)}let ne=s.enabledFeatures;if(ne&&ne.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&h){let Ce=h.getDepthInformation(Ie[0]);Ce&&Ce.isValid&&Ce.texture&&g.init(e,Ce,s.renderState)}}for(let Ie=0;Ie<_.length;Ie++){let me=x[Ie],ne=_[Ie];me!==null&&ne!==void 0&&ne.update(me,xe,c||a)}_e&&_e(ue,xe),xe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:xe}),p=null}let Ge=new Mv;Ge.setAnimationLoop(ke),this.setAnimationLoop=function(ue){_e=ue},this.dispose=function(){}}},La=new $i,eT=new rn;function tT(t,e){function n(v,m){v.matrixAutoUpdate===!0&&v.updateMatrix(),m.value.copy(v.matrix)}function i(v,m){m.color.getRGB(v.fogColor.value,lm(t)),m.isFog?(v.fogNear.value=m.near,v.fogFar.value=m.far):m.isFogExp2&&(v.fogDensity.value=m.density)}function s(v,m,M,_,x){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(v,m):m.isMeshToonMaterial?(r(v,m),h(v,m)):m.isMeshPhongMaterial?(r(v,m),f(v,m)):m.isMeshStandardMaterial?(r(v,m),u(v,m),m.isMeshPhysicalMaterial&&d(v,m,x)):m.isMeshMatcapMaterial?(r(v,m),p(v,m)):m.isMeshDepthMaterial?r(v,m):m.isMeshDistanceMaterial?(r(v,m),g(v,m)):m.isMeshNormalMaterial?r(v,m):m.isLineBasicMaterial?(a(v,m),m.isLineDashedMaterial&&o(v,m)):m.isPointsMaterial?l(v,m,M,_):m.isSpriteMaterial?c(v,m):m.isShadowMaterial?(v.color.value.copy(m.color),v.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(v,m){v.opacity.value=m.opacity,m.color&&v.diffuse.value.copy(m.color),m.emissive&&v.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(v.map.value=m.map,n(m.map,v.mapTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,n(m.alphaMap,v.alphaMapTransform)),m.bumpMap&&(v.bumpMap.value=m.bumpMap,n(m.bumpMap,v.bumpMapTransform),v.bumpScale.value=m.bumpScale,m.side===Ti&&(v.bumpScale.value*=-1)),m.normalMap&&(v.normalMap.value=m.normalMap,n(m.normalMap,v.normalMapTransform),v.normalScale.value.copy(m.normalScale),m.side===Ti&&v.normalScale.value.negate()),m.displacementMap&&(v.displacementMap.value=m.displacementMap,n(m.displacementMap,v.displacementMapTransform),v.displacementScale.value=m.displacementScale,v.displacementBias.value=m.displacementBias),m.emissiveMap&&(v.emissiveMap.value=m.emissiveMap,n(m.emissiveMap,v.emissiveMapTransform)),m.specularMap&&(v.specularMap.value=m.specularMap,n(m.specularMap,v.specularMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest);let M=e.get(m),_=M.envMap,x=M.envMapRotation;_&&(v.envMap.value=_,La.copy(x),La.x*=-1,La.y*=-1,La.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(La.y*=-1,La.z*=-1),v.envMapRotation.value.setFromMatrix4(eT.makeRotationFromEuler(La)),v.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,v.reflectivity.value=m.reflectivity,v.ior.value=m.ior,v.refractionRatio.value=m.refractionRatio),m.lightMap&&(v.lightMap.value=m.lightMap,v.lightMapIntensity.value=m.lightMapIntensity,n(m.lightMap,v.lightMapTransform)),m.aoMap&&(v.aoMap.value=m.aoMap,v.aoMapIntensity.value=m.aoMapIntensity,n(m.aoMap,v.aoMapTransform))}function a(v,m){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,m.map&&(v.map.value=m.map,n(m.map,v.mapTransform))}function o(v,m){v.dashSize.value=m.dashSize,v.totalSize.value=m.dashSize+m.gapSize,v.scale.value=m.scale}function l(v,m,M,_){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,v.size.value=m.size*M,v.scale.value=_*.5,m.map&&(v.map.value=m.map,n(m.map,v.uvTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,n(m.alphaMap,v.alphaMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest)}function c(v,m){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,v.rotation.value=m.rotation,m.map&&(v.map.value=m.map,n(m.map,v.mapTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,n(m.alphaMap,v.alphaMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest)}function f(v,m){v.specular.value.copy(m.specular),v.shininess.value=Math.max(m.shininess,1e-4)}function h(v,m){m.gradientMap&&(v.gradientMap.value=m.gradientMap)}function u(v,m){v.metalness.value=m.metalness,m.metalnessMap&&(v.metalnessMap.value=m.metalnessMap,n(m.metalnessMap,v.metalnessMapTransform)),v.roughness.value=m.roughness,m.roughnessMap&&(v.roughnessMap.value=m.roughnessMap,n(m.roughnessMap,v.roughnessMapTransform)),m.envMap&&(v.envMapIntensity.value=m.envMapIntensity)}function d(v,m,M){v.ior.value=m.ior,m.sheen>0&&(v.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),v.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(v.sheenColorMap.value=m.sheenColorMap,n(m.sheenColorMap,v.sheenColorMapTransform)),m.sheenRoughnessMap&&(v.sheenRoughnessMap.value=m.sheenRoughnessMap,n(m.sheenRoughnessMap,v.sheenRoughnessMapTransform))),m.clearcoat>0&&(v.clearcoat.value=m.clearcoat,v.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(v.clearcoatMap.value=m.clearcoatMap,n(m.clearcoatMap,v.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,n(m.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(v.clearcoatNormalMap.value=m.clearcoatNormalMap,n(m.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ti&&v.clearcoatNormalScale.value.negate())),m.dispersion>0&&(v.dispersion.value=m.dispersion),m.iridescence>0&&(v.iridescence.value=m.iridescence,v.iridescenceIOR.value=m.iridescenceIOR,v.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],v.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(v.iridescenceMap.value=m.iridescenceMap,n(m.iridescenceMap,v.iridescenceMapTransform)),m.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=m.iridescenceThicknessMap,n(m.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),m.transmission>0&&(v.transmission.value=m.transmission,v.transmissionSamplerMap.value=M.texture,v.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(v.transmissionMap.value=m.transmissionMap,n(m.transmissionMap,v.transmissionMapTransform)),v.thickness.value=m.thickness,m.thicknessMap&&(v.thicknessMap.value=m.thicknessMap,n(m.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=m.attenuationDistance,v.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(v.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(v.anisotropyMap.value=m.anisotropyMap,n(m.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=m.specularIntensity,v.specularColor.value.copy(m.specularColor),m.specularColorMap&&(v.specularColorMap.value=m.specularColorMap,n(m.specularColorMap,v.specularColorMapTransform)),m.specularIntensityMap&&(v.specularIntensityMap.value=m.specularIntensityMap,n(m.specularIntensityMap,v.specularIntensityMapTransform))}function p(v,m){m.matcap&&(v.matcap.value=m.matcap)}function g(v,m){let M=e.get(m).light;v.referencePosition.value.setFromMatrixPosition(M.matrixWorld),v.nearDistance.value=M.shadow.camera.near,v.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function nT(t,e,n,i){let s={},r={},a=[],o=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,_){let x=_.program;i.uniformBlockBinding(M,x)}function c(M,_){let x=s[M.id];x===void 0&&(p(M),x=f(M),s[M.id]=x,M.addEventListener("dispose",v));let E=_.program;i.updateUBOMapping(M,E);let A=e.render.frame;r[M.id]!==A&&(u(M),r[M.id]=A)}function f(M){let _=h();M.__bindingPointIndex=_;let x=t.createBuffer(),E=M.__size,A=M.usage;return t.bindBuffer(t.UNIFORM_BUFFER,x),t.bufferData(t.UNIFORM_BUFFER,E,A),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,_,x),x}function h(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(M){let _=s[M.id],x=M.uniforms,E=M.__cache;t.bindBuffer(t.UNIFORM_BUFFER,_);for(let A=0,b=x.length;A<b;A++){let w=Array.isArray(x[A])?x[A]:[x[A]];for(let y=0,S=w.length;y<S;y++){let R=w[y];if(d(R,A,y,E)===!0){let F=R.__offset,k=Array.isArray(R.value)?R.value:[R.value],L=0;for(let B=0;B<k.length;B++){let Y=k[B],ee=g(Y);typeof Y=="number"||typeof Y=="boolean"?(R.__data[0]=Y,t.bufferSubData(t.UNIFORM_BUFFER,F+L,R.__data)):Y.isMatrix3?(R.__data[0]=Y.elements[0],R.__data[1]=Y.elements[1],R.__data[2]=Y.elements[2],R.__data[3]=0,R.__data[4]=Y.elements[3],R.__data[5]=Y.elements[4],R.__data[6]=Y.elements[5],R.__data[7]=0,R.__data[8]=Y.elements[6],R.__data[9]=Y.elements[7],R.__data[10]=Y.elements[8],R.__data[11]=0):(Y.toArray(R.__data,L),L+=ee.storage/Float32Array.BYTES_PER_ELEMENT)}t.bufferSubData(t.UNIFORM_BUFFER,F,R.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function d(M,_,x,E){let A=M.value,b=_+"_"+x;if(E[b]===void 0)return typeof A=="number"||typeof A=="boolean"?E[b]=A:E[b]=A.clone(),!0;{let w=E[b];if(typeof A=="number"||typeof A=="boolean"){if(w!==A)return E[b]=A,!0}else if(w.equals(A)===!1)return w.copy(A),!0}return!1}function p(M){let _=M.uniforms,x=0,E=16;for(let b=0,w=_.length;b<w;b++){let y=Array.isArray(_[b])?_[b]:[_[b]];for(let S=0,R=y.length;S<R;S++){let F=y[S],k=Array.isArray(F.value)?F.value:[F.value];for(let L=0,B=k.length;L<B;L++){let Y=k[L],ee=g(Y),K=x%E,fe=K%ee.boundary,pe=K+fe;x+=fe,pe!==0&&E-pe<ee.storage&&(x+=E-pe),F.__data=new Float32Array(ee.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=x,x+=ee.storage}}}let A=x%E;return A>0&&(x+=E-A),M.__size=x,M.__cache={},this}function g(M){let _={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(_.boundary=4,_.storage=4):M.isVector2?(_.boundary=8,_.storage=8):M.isVector3||M.isColor?(_.boundary=16,_.storage=12):M.isVector4?(_.boundary=16,_.storage=16):M.isMatrix3?(_.boundary=48,_.storage=48):M.isMatrix4?(_.boundary=64,_.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),_}function v(M){let _=M.target;_.removeEventListener("dispose",v);let x=a.indexOf(_.__bindingPointIndex);a.splice(x,1),t.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function m(){for(let M in s)t.deleteBuffer(s[M]);a=[],s={},r={}}return{bind:l,update:c,dispose:m}}var _u=class{constructor(e={}){let{canvas:n=H1(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=a;let p=new Uint32Array(4),g=new Int32Array(4),v=null,m=null,M=[],_=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Cs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,E=!1;this._outputColorSpace=An;let A=0,b=0,w=null,y=-1,S=null,R=new sn,F=new sn,k=null,L=new ct(0),B=0,Y=n.width,ee=n.height,K=1,fe=null,pe=null,_e=new sn(0,0,Y,ee),ke=new sn(0,0,Y,ee),Ge=!1,ue=new Ro,xe=!1,Ie=!1,me=new rn,ne=new rn,Pe=new H,Ce=new sn,Fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},W=!1;function ae(){return w===null?K:1}let P=i;function Z(T,N){return n.getContext(T,N)}try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${"176"}`),n.addEventListener("webglcontextlost",be,!1),n.addEventListener("webglcontextrestored",tt,!1),n.addEventListener("webglcontextcreationerror",nt,!1),P===null){let N="webgl2";if(P=Z(N,T),P===null)throw Z(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let oe,ie,se,Ue,Se,I,C,Q,ge,ye,ce,je,ze,$e,ut,we,Je,ht,pt,ot,st,et,Tt,J;function We(){oe=new _3(P),oe.init(),et=new jw(P,oe),ie=new d3(P,oe,e,et),se=new Kw(P,oe),ie.reverseDepthBuffer&&u&&se.buffers.depth.setReversed(!0),Ue=new S3(P),Se=new Uw,I=new Zw(P,oe,se,Se,ie,et,Ue),C=new m3(x),Q=new y3(x),ge=new RM(P),Tt=new h3(P,ge),ye=new M3(P,ge,Ue,Tt),ce=new T3(P,ye,ge,Ue),pt=new w3(P,ie,I),we=new p3(Se),je=new Fw(x,C,Q,oe,ie,Tt,we),ze=new tT(x,Se),$e=new Nw,ut=new Ww(oe),ht=new f3(x,C,Q,se,ce,d,l),Je=new $w(x,ce,ie),J=new nT(P,Ue,ie,se),ot=new u3(P,oe,Ue),st=new b3(P,oe,Ue),Ue.programs=je.programs,x.capabilities=ie,x.extensions=oe,x.properties=Se,x.renderLists=$e,x.shadowMap=Je,x.state=se,x.info=Ue}We();let Me=new Am(x,P);this.xr=Me,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let T=oe.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=oe.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(T){T!==void 0&&(K=T,this.setSize(Y,ee,!1))},this.getSize=function(T){return T.set(Y,ee)},this.setSize=function(T,N,z=!0){if(Me.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=T,ee=N,n.width=Math.floor(T*K),n.height=Math.floor(N*K),z===!0&&(n.style.width=T+"px",n.style.height=N+"px"),this.setViewport(0,0,T,N)},this.getDrawingBufferSize=function(T){return T.set(Y*K,ee*K).floor()},this.setDrawingBufferSize=function(T,N,z){Y=T,ee=N,K=z,n.width=Math.floor(T*z),n.height=Math.floor(N*z),this.setViewport(0,0,T,N)},this.getCurrentViewport=function(T){return T.copy(R)},this.getViewport=function(T){return T.copy(_e)},this.setViewport=function(T,N,z,X){T.isVector4?_e.set(T.x,T.y,T.z,T.w):_e.set(T,N,z,X),se.viewport(R.copy(_e).multiplyScalar(K).round())},this.getScissor=function(T){return T.copy(ke)},this.setScissor=function(T,N,z,X){T.isVector4?ke.set(T.x,T.y,T.z,T.w):ke.set(T,N,z,X),se.scissor(F.copy(ke).multiplyScalar(K).round())},this.getScissorTest=function(){return Ge},this.setScissorTest=function(T){se.setScissorTest(Ge=T)},this.setOpaqueSort=function(T){fe=T},this.setTransparentSort=function(T){pe=T},this.getClearColor=function(T){return T.copy(ht.getClearColor())},this.setClearColor=function(){ht.setClearColor(...arguments)},this.getClearAlpha=function(){return ht.getClearAlpha()},this.setClearAlpha=function(){ht.setClearAlpha(...arguments)},this.clear=function(T=!0,N=!0,z=!0){let X=0;if(T){let U=!1;if(w!==null){let te=w.texture.format;U=te===Gh||te===Hh||te===Vh}if(U){let te=w.texture.type,he=te===Rs||te===Vr||te===Uo||te===Bo||te===Nh||te===Oh,Ee=ht.getClearColor(),Le=ht.getClearAlpha(),He=Ee.r,Ne=Ee.g,qe=Ee.b;he?(p[0]=He,p[1]=Ne,p[2]=qe,p[3]=Le,P.clearBufferuiv(P.COLOR,0,p)):(g[0]=He,g[1]=Ne,g[2]=qe,g[3]=Le,P.clearBufferiv(P.COLOR,0,g))}else X|=P.COLOR_BUFFER_BIT}N&&(X|=P.DEPTH_BUFFER_BIT),z&&(X|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",be,!1),n.removeEventListener("webglcontextrestored",tt,!1),n.removeEventListener("webglcontextcreationerror",nt,!1),ht.dispose(),$e.dispose(),ut.dispose(),Se.dispose(),C.dispose(),Q.dispose(),ce.dispose(),Tt.dispose(),J.dispose(),je.dispose(),Me.dispose(),Me.removeEventListener("sessionstart",fi),Me.removeEventListener("sessionend",hi),ui.stop()};function be(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function tt(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let T=Ue.autoReset,N=Je.enabled,z=Je.autoUpdate,X=Je.needsUpdate,U=Je.type;We(),Ue.autoReset=T,Je.enabled=N,Je.autoUpdate=z,Je.needsUpdate=X,Je.type=U}function nt(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function St(T){let N=T.target;N.removeEventListener("dispose",St),nn(N)}function nn(T){Ft(T),Se.remove(T)}function Ft(T){let N=Se.get(T).programs;N!==void 0&&(N.forEach(function(z){je.releaseProgram(z)}),T.isShaderMaterial&&je.releaseShaderCache(T))}this.renderBufferDirect=function(T,N,z,X,U,te){N===null&&(N=Fe);let he=U.isMesh&&U.matrixWorld.determinant()<0,Ee=it(T,N,z,X,U);se.setMaterial(X,he);let Le=z.index,He=1;if(X.wireframe===!0){if(Le=ye.getWireframeAttribute(z),Le===void 0)return;He=2}let Ne=z.drawRange,qe=z.attributes.position,gt=Ne.start*He,rt=(Ne.start+Ne.count)*He;te!==null&&(gt=Math.max(gt,te.start*He),rt=Math.min(rt,(te.start+te.count)*He)),Le!==null?(gt=Math.max(gt,0),rt=Math.min(rt,Le.count)):qe!=null&&(gt=Math.max(gt,0),rt=Math.min(rt,qe.count));let Mt=rt-gt;if(Mt<0||Mt===1/0)return;Tt.setup(U,X,Ee,z,Le);let Lt,It=ot;if(Le!==null&&(Lt=ge.get(Le),It=st,It.setIndex(Lt)),U.isMesh)X.wireframe===!0?(se.setLineWidth(X.wireframeLinewidth*ae()),It.setMode(P.LINES)):It.setMode(P.TRIANGLES);else if(U.isLine){let xt=X.linewidth;xt===void 0&&(xt=1),se.setLineWidth(xt*ae()),U.isLineSegments?It.setMode(P.LINES):U.isLineLoop?It.setMode(P.LINE_LOOP):It.setMode(P.LINE_STRIP)}else U.isPoints?It.setMode(P.POINTS):U.isSprite&&It.setMode(P.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)gc("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),It.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(oe.get("WEBGL_multi_draw"))It.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{let xt=U._multiDrawStarts,Ht=U._multiDrawCounts,Ct=U._multiDrawCount,vn=Le?ge.get(Le).bytesPerElement:1,Di=Se.get(X).currentProgram.getUniforms();for(let Cn=0;Cn<Ct;Cn++)Di.setValue(P,"_gl_DrawID",Cn),It.render(xt[Cn]/vn,Ht[Cn])}else if(U.isInstancedMesh)It.renderInstances(gt,Mt,U.count);else if(z.isInstancedBufferGeometry){let xt=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,Ht=Math.min(z.instanceCount,xt);It.renderInstances(gt,Mt,Ht)}else It.render(gt,Mt)};function Nt(T,N,z){T.transparent===!0&&T.side===_n&&T.forceSinglePass===!1?(T.side=Ti,T.needsUpdate=!0,Be(T,N,z),T.side=Ss,T.needsUpdate=!0,Be(T,N,z),T.side=_n):Be(T,N,z)}this.compile=function(T,N,z=null){z===null&&(z=T),m=ut.get(z),m.init(N),_.push(m),z.traverseVisible(function(U){U.isLight&&U.layers.test(N.layers)&&(m.pushLight(U),U.castShadow&&m.pushShadow(U))}),T!==z&&T.traverseVisible(function(U){U.isLight&&U.layers.test(N.layers)&&(m.pushLight(U),U.castShadow&&m.pushShadow(U))}),m.setupLights();let X=new Set;return T.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;let te=U.material;if(te)if(Array.isArray(te))for(let he=0;he<te.length;he++){let Ee=te[he];Nt(Ee,z,U),X.add(Ee)}else Nt(te,z,U),X.add(te)}),m=_.pop(),X},this.compileAsync=function(T,N,z=null){let X=this.compile(T,N,z);return new Promise(U=>{function te(){if(X.forEach(function(he){Se.get(he).currentProgram.isReady()&&X.delete(he)}),X.size===0){U(T);return}setTimeout(te,10)}oe.get("KHR_parallel_shader_compile")!==null?te():setTimeout(te,10)})};let On=null;function zn(T){On&&On(T)}function fi(){ui.stop()}function hi(){ui.start()}let ui=new Mv;ui.setAnimationLoop(zn),typeof self<"u"&&ui.setContext(self),this.setAnimationLoop=function(T){On=T,Me.setAnimationLoop(T),T===null?ui.stop():ui.start()},Me.addEventListener("sessionstart",fi),Me.addEventListener("sessionend",hi),this.render=function(T,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),Me.enabled===!0&&Me.isPresenting===!0&&(Me.cameraAutoUpdate===!0&&Me.updateCamera(N),N=Me.getCamera()),T.isScene===!0&&T.onBeforeRender(x,T,N,w),m=ut.get(T,_.length),m.init(N),_.push(m),ne.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),ue.setFromProjectionMatrix(ne),Ie=this.localClippingEnabled,xe=we.init(this.clippingPlanes,Ie),v=$e.get(T,M.length),v.init(),M.push(v),Me.enabled===!0&&Me.isPresenting===!0){let te=x.xr.getDepthSensingMesh();te!==null&&qn(te,N,-1/0,x.sortObjects)}qn(T,N,0,x.sortObjects),v.finish(),x.sortObjects===!0&&v.sort(fe,pe),W=Me.enabled===!1||Me.isPresenting===!1||Me.hasDepthSensing()===!1,W&&ht.addToRenderList(v,T),this.info.render.frame++,xe===!0&&we.beginShadows();let z=m.state.shadowsArray;Je.render(z,T,N),xe===!0&&we.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=v.opaque,U=v.transmissive;if(m.setupLights(),N.isArrayCamera){let te=N.cameras;if(U.length>0)for(let he=0,Ee=te.length;he<Ee;he++){let Le=te[he];ys(X,U,T,Le)}W&&ht.render(T);for(let he=0,Ee=te.length;he<Ee;he++){let Le=te[he];yn(v,T,Le,Le.viewport)}}else U.length>0&&ys(X,U,T,N),W&&ht.render(T),yn(v,T,N);w!==null&&b===0&&(I.updateMultisampleRenderTarget(w),I.updateRenderTargetMipmap(w)),T.isScene===!0&&T.onAfterRender(x,T,N),Tt.resetDefaultState(),y=-1,S=null,_.pop(),_.length>0?(m=_[_.length-1],xe===!0&&we.setGlobalState(x.clippingPlanes,m.state.camera)):m=null,M.pop(),M.length>0?v=M[M.length-1]:v=null};function qn(T,N,z,X){if(T.visible===!1)return;if(T.layers.test(N.layers)){if(T.isGroup)z=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(N);else if(T.isLight)m.pushLight(T),T.castShadow&&m.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||ue.intersectsSprite(T)){X&&Ce.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ne);let he=ce.update(T),Ee=T.material;Ee.visible&&v.push(T,he,Ee,z,Ce.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||ue.intersectsObject(T))){let he=ce.update(T),Ee=T.material;if(X&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ce.copy(T.boundingSphere.center)):(he.boundingSphere===null&&he.computeBoundingSphere(),Ce.copy(he.boundingSphere.center)),Ce.applyMatrix4(T.matrixWorld).applyMatrix4(ne)),Array.isArray(Ee)){let Le=he.groups;for(let He=0,Ne=Le.length;He<Ne;He++){let qe=Le[He],gt=Ee[qe.materialIndex];gt&&gt.visible&&v.push(T,he,gt,z,Ce.z,qe)}}else Ee.visible&&v.push(T,he,Ee,z,Ce.z,null)}}let te=T.children;for(let he=0,Ee=te.length;he<Ee;he++)qn(te[he],N,z,X)}function yn(T,N,z,X){let U=T.opaque,te=T.transmissive,he=T.transparent;m.setupLightsView(z),xe===!0&&we.setGlobalState(x.clippingPlanes,z),X&&se.viewport(R.copy(X)),U.length>0&&j(U,N,z),te.length>0&&j(te,N,z),he.length>0&&j(he,N,z),se.buffers.depth.setTest(!0),se.buffers.depth.setMask(!0),se.buffers.color.setMask(!0),se.setPolygonOffset(!1)}function ys(T,N,z,X){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[X.id]===void 0&&(m.state.transmissionRenderTarget[X.id]=new Hn(1,1,{generateMipmaps:!0,type:oe.has("EXT_color_buffer_half_float")||oe.has("EXT_color_buffer_float")?Bi:Rs,minFilter:rs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:jt.workingColorSpace}));let te=m.state.transmissionRenderTarget[X.id],he=X.viewport||R;te.setSize(he.z*x.transmissionResolutionScale,he.w*x.transmissionResolutionScale);let Ee=x.getRenderTarget();x.setRenderTarget(te),x.getClearColor(L),B=x.getClearAlpha(),B<1&&x.setClearColor(16777215,.5),x.clear(),W&&ht.render(z);let Le=x.toneMapping;x.toneMapping=Cs;let He=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),m.setupLightsView(X),xe===!0&&we.setGlobalState(x.clippingPlanes,X),j(T,z,X),I.updateMultisampleRenderTarget(te),I.updateRenderTargetMipmap(te),oe.has("WEBGL_multisampled_render_to_texture")===!1){let Ne=!1;for(let qe=0,gt=N.length;qe<gt;qe++){let rt=N[qe],Mt=rt.object,Lt=rt.geometry,It=rt.material,xt=rt.group;if(It.side===_n&&Mt.layers.test(X.layers)){let Ht=It.side;It.side=Ti,It.needsUpdate=!0,Ae(Mt,z,X,Lt,It,xt),It.side=Ht,It.needsUpdate=!0,Ne=!0}}Ne===!0&&(I.updateMultisampleRenderTarget(te),I.updateRenderTargetMipmap(te))}x.setRenderTarget(Ee),x.setClearColor(L,B),He!==void 0&&(X.viewport=He),x.toneMapping=Le}function j(T,N,z){let X=N.isScene===!0?N.overrideMaterial:null;for(let U=0,te=T.length;U<te;U++){let he=T[U],Ee=he.object,Le=he.geometry,He=he.group,Ne=he.material;Ne.allowOverride===!0&&X!==null&&(Ne=X),Ee.layers.test(z.layers)&&Ae(Ee,N,z,Le,Ne,He)}}function Ae(T,N,z,X,U,te){T.onBeforeRender(x,N,z,X,U,te),T.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),U.onBeforeRender(x,N,z,X,T,te),U.transparent===!0&&U.side===_n&&U.forceSinglePass===!1?(U.side=Ti,U.needsUpdate=!0,x.renderBufferDirect(z,N,X,U,T,te),U.side=Ss,U.needsUpdate=!0,x.renderBufferDirect(z,N,X,U,T,te),U.side=_n):x.renderBufferDirect(z,N,X,U,T,te),T.onAfterRender(x,N,z,X,U,te)}function Be(T,N,z){N.isScene!==!0&&(N=Fe);let X=Se.get(T),U=m.state.lights,te=m.state.shadowsArray,he=U.state.version,Ee=je.getParameters(T,U.state,te,N,z),Le=je.getProgramCacheKey(Ee),He=X.programs;X.environment=T.isMeshStandardMaterial?N.environment:null,X.fog=N.fog,X.envMap=(T.isMeshStandardMaterial?Q:C).get(T.envMap||X.environment),X.envMapRotation=X.environment!==null&&T.envMap===null?N.environmentRotation:T.envMapRotation,He===void 0&&(T.addEventListener("dispose",St),He=new Map,X.programs=He);let Ne=He.get(Le);if(Ne!==void 0){if(X.currentProgram===Ne&&X.lightsStateVersion===he)return Re(T,Ee),Ne}else Ee.uniforms=je.getUniforms(T),T.onBeforeCompile(Ee,x),Ne=je.acquireProgram(Ee,Le),He.set(Le,Ne),X.uniforms=Ee.uniforms;let qe=X.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(qe.clippingPlanes=we.uniform),Re(T,Ee),X.needsLights=V(T),X.lightsStateVersion=he,X.needsLights&&(qe.ambientLightColor.value=U.state.ambient,qe.lightProbe.value=U.state.probe,qe.directionalLights.value=U.state.directional,qe.directionalLightShadows.value=U.state.directionalShadow,qe.spotLights.value=U.state.spot,qe.spotLightShadows.value=U.state.spotShadow,qe.rectAreaLights.value=U.state.rectArea,qe.ltc_1.value=U.state.rectAreaLTC1,qe.ltc_2.value=U.state.rectAreaLTC2,qe.pointLights.value=U.state.point,qe.pointLightShadows.value=U.state.pointShadow,qe.hemisphereLights.value=U.state.hemi,qe.directionalShadowMap.value=U.state.directionalShadowMap,qe.directionalShadowMatrix.value=U.state.directionalShadowMatrix,qe.spotShadowMap.value=U.state.spotShadowMap,qe.spotLightMatrix.value=U.state.spotLightMatrix,qe.spotLightMap.value=U.state.spotLightMap,qe.pointShadowMap.value=U.state.pointShadowMap,qe.pointShadowMatrix.value=U.state.pointShadowMatrix),X.currentProgram=Ne,X.uniformsList=null,Ne}function de(T){if(T.uniformsList===null){let N=T.currentProgram.getUniforms();T.uniformsList=Vo.seqWithValue(N.seq,T.uniforms)}return T.uniformsList}function Re(T,N){let z=Se.get(T);z.outputColorSpace=N.outputColorSpace,z.batching=N.batching,z.batchingColor=N.batchingColor,z.instancing=N.instancing,z.instancingColor=N.instancingColor,z.instancingMorph=N.instancingMorph,z.skinning=N.skinning,z.morphTargets=N.morphTargets,z.morphNormals=N.morphNormals,z.morphColors=N.morphColors,z.morphTargetsCount=N.morphTargetsCount,z.numClippingPlanes=N.numClippingPlanes,z.numIntersection=N.numClipIntersection,z.vertexAlphas=N.vertexAlphas,z.vertexTangents=N.vertexTangents,z.toneMapping=N.toneMapping}function it(T,N,z,X,U){N.isScene!==!0&&(N=Fe),I.resetTextureUnits();let te=N.fog,he=X.isMeshStandardMaterial?N.environment:null,Ee=w===null?x.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:dr,Le=(X.isMeshStandardMaterial?Q:C).get(X.envMap||he),He=X.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,Ne=!!z.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),qe=!!z.morphAttributes.position,gt=!!z.morphAttributes.normal,rt=!!z.morphAttributes.color,Mt=Cs;X.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(Mt=x.toneMapping);let Lt=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,It=Lt!==void 0?Lt.length:0,xt=Se.get(X),Ht=m.state.lights;if(xe===!0&&(Ie===!0||T!==S)){let q=T===S&&X.id===y;we.setState(X,T,q)}let Ct=!1;X.version===xt.__version?(xt.needsLights&&xt.lightsStateVersion!==Ht.state.version||xt.outputColorSpace!==Ee||U.isBatchedMesh&&xt.batching===!1||!U.isBatchedMesh&&xt.batching===!0||U.isBatchedMesh&&xt.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&xt.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&xt.instancing===!1||!U.isInstancedMesh&&xt.instancing===!0||U.isSkinnedMesh&&xt.skinning===!1||!U.isSkinnedMesh&&xt.skinning===!0||U.isInstancedMesh&&xt.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&xt.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&xt.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&xt.instancingMorph===!1&&U.morphTexture!==null||xt.envMap!==Le||X.fog===!0&&xt.fog!==te||xt.numClippingPlanes!==void 0&&(xt.numClippingPlanes!==we.numPlanes||xt.numIntersection!==we.numIntersection)||xt.vertexAlphas!==He||xt.vertexTangents!==Ne||xt.morphTargets!==qe||xt.morphNormals!==gt||xt.morphColors!==rt||xt.toneMapping!==Mt||xt.morphTargetsCount!==It)&&(Ct=!0):(Ct=!0,xt.__version=X.version);let vn=xt.currentProgram;Ct===!0&&(vn=Be(X,N,U));let Di=!1,Cn=!1,bi=!1,Ze=vn.getUniforms(),dt=xt.uniforms;if(se.useProgram(vn.program)&&(Di=!0,Cn=!0,bi=!0),X.id!==y&&(y=X.id,Cn=!0),Di||S!==T){se.buffers.depth.getReversed()?(me.copy(T.projectionMatrix),W1(me),X1(me),Ze.setValue(P,"projectionMatrix",me)):Ze.setValue(P,"projectionMatrix",T.projectionMatrix),Ze.setValue(P,"viewMatrix",T.matrixWorldInverse);let re=Ze.map.cameraPosition;re!==void 0&&re.setValue(P,Pe.setFromMatrixPosition(T.matrixWorld)),ie.logarithmicDepthBuffer&&Ze.setValue(P,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Ze.setValue(P,"isOrthographic",T.isOrthographicCamera===!0),S!==T&&(S=T,Cn=!0,bi=!0)}if(U.isSkinnedMesh){Ze.setOptional(P,U,"bindMatrix"),Ze.setOptional(P,U,"bindMatrixInverse");let q=U.skeleton;q&&(q.boneTexture===null&&q.computeBoneTexture(),Ze.setValue(P,"boneTexture",q.boneTexture,I))}U.isBatchedMesh&&(Ze.setOptional(P,U,"batchingTexture"),Ze.setValue(P,"batchingTexture",U._matricesTexture,I),Ze.setOptional(P,U,"batchingIdTexture"),Ze.setValue(P,"batchingIdTexture",U._indirectTexture,I),Ze.setOptional(P,U,"batchingColorTexture"),U._colorsTexture!==null&&Ze.setValue(P,"batchingColorTexture",U._colorsTexture,I));let O=z.morphAttributes;if((O.position!==void 0||O.normal!==void 0||O.color!==void 0)&&pt.update(U,z,vn),(Cn||xt.receiveShadow!==U.receiveShadow)&&(xt.receiveShadow=U.receiveShadow,Ze.setValue(P,"receiveShadow",U.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(dt.envMap.value=Le,dt.flipEnvMap.value=Le.isCubeTexture&&Le.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&N.environment!==null&&(dt.envMapIntensity.value=N.environmentIntensity),Cn&&(Ze.setValue(P,"toneMappingExposure",x.toneMappingExposure),xt.needsLights&&D(dt,bi),te&&X.fog===!0&&ze.refreshFogUniforms(dt,te),ze.refreshMaterialUniforms(dt,X,K,ee,m.state.transmissionRenderTarget[T.id]),Vo.upload(P,de(xt),dt,I)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Vo.upload(P,de(xt),dt,I),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Ze.setValue(P,"center",U.center),Ze.setValue(P,"modelViewMatrix",U.modelViewMatrix),Ze.setValue(P,"normalMatrix",U.normalMatrix),Ze.setValue(P,"modelMatrix",U.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let q=X.uniformsGroups;for(let re=0,le=q.length;re<le;re++){let G=q[re];J.update(G,vn),J.bind(G,vn)}}return vn}function D(T,N){T.ambientLightColor.needsUpdate=N,T.lightProbe.needsUpdate=N,T.directionalLights.needsUpdate=N,T.directionalLightShadows.needsUpdate=N,T.pointLights.needsUpdate=N,T.pointLightShadows.needsUpdate=N,T.spotLights.needsUpdate=N,T.spotLightShadows.needsUpdate=N,T.rectAreaLights.needsUpdate=N,T.hemisphereLights.needsUpdate=N}function V(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(T,N,z){let X=Se.get(T);X.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Se.get(T.texture).__webglTexture=N,Se.get(T.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:z,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,N){let z=Se.get(T);z.__webglFramebuffer=N,z.__useDefaultFramebuffer=N===void 0};let $=P.createFramebuffer();this.setRenderTarget=function(T,N=0,z=0){w=T,A=N,b=z;let X=!0,U=null,te=!1,he=!1;if(T){let Le=Se.get(T);if(Le.__useDefaultFramebuffer!==void 0)se.bindFramebuffer(P.FRAMEBUFFER,null),X=!1;else if(Le.__webglFramebuffer===void 0)I.setupRenderTarget(T);else if(Le.__hasExternalTextures)I.rebindTextures(T,Se.get(T.texture).__webglTexture,Se.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let qe=T.depthTexture;if(Le.__boundDepthTexture!==qe){if(qe!==null&&Se.has(qe)&&(T.width!==qe.image.width||T.height!==qe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(T)}}let He=T.texture;(He.isData3DTexture||He.isDataArrayTexture||He.isCompressedArrayTexture)&&(he=!0);let Ne=Se.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ne[N])?U=Ne[N][z]:U=Ne[N],te=!0):T.samples>0&&I.useMultisampledRTT(T)===!1?U=Se.get(T).__webglMultisampledFramebuffer:Array.isArray(Ne)?U=Ne[z]:U=Ne,R.copy(T.viewport),F.copy(T.scissor),k=T.scissorTest}else R.copy(_e).multiplyScalar(K).floor(),F.copy(ke).multiplyScalar(K).floor(),k=Ge;if(z!==0&&(U=$),se.bindFramebuffer(P.FRAMEBUFFER,U)&&X&&se.drawBuffers(T,U),se.viewport(R),se.scissor(F),se.setScissorTest(k),te){let Le=Se.get(T.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+N,Le.__webglTexture,z)}else if(he){let Le=Se.get(T.texture),He=N;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,Le.__webglTexture,z,He)}else if(T!==null&&z!==0){let Le=Se.get(T.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Le.__webglTexture,z)}y=-1},this.readRenderTargetPixels=function(T,N,z,X,U,te,he){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=Se.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&he!==void 0&&(Ee=Ee[he]),Ee){se.bindFramebuffer(P.FRAMEBUFFER,Ee);try{let Le=T.texture,He=Le.format,Ne=Le.type;if(!ie.textureFormatReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ie.textureTypeReadable(Ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=T.width-X&&z>=0&&z<=T.height-U&&P.readPixels(N,z,X,U,et.convert(He),et.convert(Ne),te)}finally{let Le=w!==null?Se.get(w).__webglFramebuffer:null;se.bindFramebuffer(P.FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(T,N,z,X,U,te,he){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=Se.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&he!==void 0&&(Ee=Ee[he]),Ee)if(N>=0&&N<=T.width-X&&z>=0&&z<=T.height-U){se.bindFramebuffer(P.FRAMEBUFFER,Ee);let Le=T.texture,He=Le.format,Ne=Le.type;if(!ie.textureFormatReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ie.textureTypeReadable(Ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let qe=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,qe),P.bufferData(P.PIXEL_PACK_BUFFER,te.byteLength,P.STREAM_READ),P.readPixels(N,z,X,U,et.convert(He),et.convert(Ne),0);let gt=w!==null?Se.get(w).__webglFramebuffer:null;se.bindFramebuffer(P.FRAMEBUFFER,gt);let rt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await G1(P,rt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,qe),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,te),P.deleteBuffer(qe),P.deleteSync(rt),te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,N=null,z=0){let X=Math.pow(2,-z),U=Math.floor(T.image.width*X),te=Math.floor(T.image.height*X),he=N!==null?N.x:0,Ee=N!==null?N.y:0;I.setTexture2D(T,0),P.copyTexSubImage2D(P.TEXTURE_2D,z,0,0,he,Ee,U,te),se.unbindTexture()};let Te=P.createFramebuffer(),ve=P.createFramebuffer();this.copyTextureToTexture=function(T,N,z=null,X=null,U=0,te=null){te===null&&(U!==0?(gc("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),te=U,U=0):te=0);let he,Ee,Le,He,Ne,qe,gt,rt,Mt,Lt=T.isCompressedTexture?T.mipmaps[te]:T.image;if(z!==null)he=z.max.x-z.min.x,Ee=z.max.y-z.min.y,Le=z.isBox3?z.max.z-z.min.z:1,He=z.min.x,Ne=z.min.y,qe=z.isBox3?z.min.z:0;else{let O=Math.pow(2,-U);he=Math.floor(Lt.width*O),Ee=Math.floor(Lt.height*O),T.isDataArrayTexture?Le=Lt.depth:T.isData3DTexture?Le=Math.floor(Lt.depth*O):Le=1,He=0,Ne=0,qe=0}X!==null?(gt=X.x,rt=X.y,Mt=X.z):(gt=0,rt=0,Mt=0);let It=et.convert(N.format),xt=et.convert(N.type),Ht;N.isData3DTexture?(I.setTexture3D(N,0),Ht=P.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(I.setTexture2DArray(N,0),Ht=P.TEXTURE_2D_ARRAY):(I.setTexture2D(N,0),Ht=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,N.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,N.unpackAlignment);let Ct=P.getParameter(P.UNPACK_ROW_LENGTH),vn=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Di=P.getParameter(P.UNPACK_SKIP_PIXELS),Cn=P.getParameter(P.UNPACK_SKIP_ROWS),bi=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,Lt.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Lt.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,He),P.pixelStorei(P.UNPACK_SKIP_ROWS,Ne),P.pixelStorei(P.UNPACK_SKIP_IMAGES,qe);let Ze=T.isDataArrayTexture||T.isData3DTexture,dt=N.isDataArrayTexture||N.isData3DTexture;if(T.isDepthTexture){let O=Se.get(T),q=Se.get(N),re=Se.get(O.__renderTarget),le=Se.get(q.__renderTarget);se.bindFramebuffer(P.READ_FRAMEBUFFER,re.__webglFramebuffer),se.bindFramebuffer(P.DRAW_FRAMEBUFFER,le.__webglFramebuffer);for(let G=0;G<Le;G++)Ze&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Se.get(T).__webglTexture,U,qe+G),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Se.get(N).__webglTexture,te,Mt+G)),P.blitFramebuffer(He,Ne,he,Ee,gt,rt,he,Ee,P.DEPTH_BUFFER_BIT,P.NEAREST);se.bindFramebuffer(P.READ_FRAMEBUFFER,null),se.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(U!==0||T.isRenderTargetTexture||Se.has(T)){let O=Se.get(T),q=Se.get(N);se.bindFramebuffer(P.READ_FRAMEBUFFER,Te),se.bindFramebuffer(P.DRAW_FRAMEBUFFER,ve);for(let re=0;re<Le;re++)Ze?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,O.__webglTexture,U,qe+re):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,O.__webglTexture,U),dt?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,q.__webglTexture,te,Mt+re):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,q.__webglTexture,te),U!==0?P.blitFramebuffer(He,Ne,he,Ee,gt,rt,he,Ee,P.COLOR_BUFFER_BIT,P.NEAREST):dt?P.copyTexSubImage3D(Ht,te,gt,rt,Mt+re,He,Ne,he,Ee):P.copyTexSubImage2D(Ht,te,gt,rt,He,Ne,he,Ee);se.bindFramebuffer(P.READ_FRAMEBUFFER,null),se.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else dt?T.isDataTexture||T.isData3DTexture?P.texSubImage3D(Ht,te,gt,rt,Mt,he,Ee,Le,It,xt,Lt.data):N.isCompressedArrayTexture?P.compressedTexSubImage3D(Ht,te,gt,rt,Mt,he,Ee,Le,It,Lt.data):P.texSubImage3D(Ht,te,gt,rt,Mt,he,Ee,Le,It,xt,Lt):T.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,te,gt,rt,he,Ee,It,xt,Lt.data):T.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,te,gt,rt,Lt.width,Lt.height,It,Lt.data):P.texSubImage2D(P.TEXTURE_2D,te,gt,rt,he,Ee,It,xt,Lt);P.pixelStorei(P.UNPACK_ROW_LENGTH,Ct),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,vn),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Di),P.pixelStorei(P.UNPACK_SKIP_ROWS,Cn),P.pixelStorei(P.UNPACK_SKIP_IMAGES,bi),te===0&&N.generateMipmaps&&P.generateMipmap(Ht),se.unbindTexture()},this.copyTextureToTexture3D=function(T,N,z=null,X=null,U=0){return gc('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,N,z,X,U)},this.initRenderTarget=function(T){Se.get(T).__webglFramebuffer===void 0&&I.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?I.setTextureCube(T,0):T.isData3DTexture?I.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?I.setTexture2DArray(T,0):I.setTexture2D(T,0),se.unbindTexture()},this.resetState=function(){A=0,b=0,w=null,se.reset(),Tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hs}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let n=this.getContext();n.drawingBufferColorSpace=jt._getDrawingBufferColorSpace(e),n.unpackColorSpace=jt._getUnpackColorSpace()}};var Wo={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var ji=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},iT=new Ta(-1,1,1,-1,0,1),Cm=class extends Gt{constructor(){super(),this.setAttribute("position",new At([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new At([0,2,0,0,2,0],2))}},sT=new Cm,Hr=class{constructor(e){this._mesh=new en(sT,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,iT)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var bu=class extends ji{constructor(e,n="tDiffuse"){super(),this.textureID=n,this.uniforms=null,this.material=null,e instanceof Dt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=yr.clone(e.uniforms),this.material=new Dt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Hr(this.material)}render(e,n,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var xc=class extends ji{constructor(e,n){super(),this.scene=e,this.camera=n,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,n,i){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Su=class extends ji{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var wu=class{constructor(e,n){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),n===void 0){let i=e.getSize(new Oe);this._width=i.width,this._height=i.height,n=new Hn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Bi}),n.texture.name="EffectComposer.rt1"}else this._width=n.width,this._height=n.height;this.renderTarget1=n,this.renderTarget2=n.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new bu(Wo),this.copyPass.material.blending=Es,this.clock=new oc}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,n){this.passes.splice(n,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let n=this.passes.indexOf(e);n!==-1&&this.passes.splice(n,1)}isLastEnabledPass(e){for(let n=e+1;n<this.passes.length;n++)if(this.passes[n].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let n=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}xc!==void 0&&(a instanceof xc?i=!0:a instanceof Su&&(i=!1))}}this.renderer.setRenderTarget(n)}reset(e){if(e===void 0){let n=this.renderer.getSize(new Oe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=n.width,this._height=n.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,n){this._width=e,this._height=n;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Tu=class extends ji{constructor(e,n,i=null,s=null,r=null){super(),this.scene=e,this.camera=n,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new ct}render(e,n,i){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var Av={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ct(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Xo=class t extends ji{constructor(e,n=1,i,s){super(),this.strength=n,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new Oe(e.x,e.y):new Oe(256,256),this.clearColor=new ct(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Hn(r,a,{type:Bi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){let h=new Hn(r,a,{type:Bi});h.texture.name="UnrealBloomPass.h"+f,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);let u=new Hn(r,a,{type:Bi});u.texture.name="UnrealBloomPass.v"+f,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),a=Math.round(a/2)}let o=Av;this.highPassUniforms=yr.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Dt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new Oe(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=n,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=yr.clone(Wo.uniforms),this.blendMaterial=new Dt({uniforms:this.copyUniforms,vertexShader:Wo.vertexShader,fragmentShader:Wo.fragmentShader,blending:Ui,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new ct,this._oldClearAlpha=1,this._basic=new Yt,this._fsQuad=new Hr(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,n){let i=Math.round(e/2),s=Math.round(n/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Oe(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,n,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=t.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=t.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let n=[];for(let i=0;i<e;i++)n.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new Dt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Oe(.5,.5)},direction:{value:new Oe(.5,.5)},gaussianCoefficients:{value:n}},vertexShader:`varying vec2 vUv;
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
				}`})}};Xo.BlurDirectionX=new Oe(1,0);Xo.BlurDirectionY=new Oe(0,1);var yc={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Au=class extends ji{constructor(){super(),this.uniforms=yr.clone(yc.uniforms),this.material=new nc({name:yc.name,uniforms:this.uniforms,vertexShader:yc.vertexShader,fragmentShader:yc.fragmentShader}),this._fsQuad=new Hr(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,n,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},jt.getTransfer(this._outputColorSpace)===an&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Eh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ch?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Rh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ph?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Lh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Dh?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Ih&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Fa=`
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
`;function Ls(t){let e=t<2?[[68,116],[776,896]]:[[68,116],[747,896]],n=8,i=0,s=e.map(([l,c])=>{let f=l-i;return i+=c-l+n,{start:l,end:c,offset:f}}),r=t<2?596:730,a=t<2?686:813,o={start:r,end:a,offset:r-i};return{height:i+a-r,hudHeight:i-n,strips:s,nameStrip:o}}var Cv=4.8,Rv=1.15;function Eu(t,e){if(t<=0)return-1;let n=(t+e%113*.031)%Cv/Rv;return n<=1?n:-1}function Ev(t){let{height:e,strips:n}=Ls(t);return n.map(({start:i,end:s,offset:r})=>`if(row>=${i}. && row<${s}.) ink=texture2D(kiraPrint,vec2(p.x,1.-(row-${r}.)/${e}.));`).join(`
  `)}var Pv=(t=!1)=>`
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
  ${Ev(0)}
#else
  ${Ev(2)}
#endif
  ink.rgb=clamp(ink.rgb/max(ink.a,1./255.),0.,1.);
  ink=sRGBTransferEOTF(ink);
  float pulse=pow(.5+.5*cos(6.2831853*(p.x*.74+p.y*.39+dot(uTilt,vec2(.87,-.48))-uTime*.17)),8.);
  float faint=step(.89,uFoilSweep)*(.26+.74*pulse)${t?"*step(.5,uIsFoil)":""};
  // The printed lettering and counters keep their contrast under the prism.
  ink.rgb=kiraScreen(ink.rgb,ink.rgb*kiraPrism(p.x*1.3+p.y*.4+uTilt.x)*faint*.58);
  if(uIsFoil>.5 && uFoilSweep>=.96 && uTime>0.) {
    float pass=mod(uTime+seed*.031,${Cv})/${Rv};
#if CARD_RANK < 2
    const float top=${Ls(0).nameStrip.start}., bottom=${Ls(0).nameStrip.end}.;
    const float offset=${Ls(0).nameStrip.offset}., height=${Ls(0).height}.;
#else
    const float top=${Ls(2).nameStrip.start}., bottom=${Ls(2).nameStrip.end}.;
    const float offset=${Ls(2).nameStrip.offset}., height=${Ls(2).height}.;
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
`,Iv=Pv(),Rm=Pv(!0);function Ua(t,e,n){let i=t[e]??0,s=t[e==="atk"?"normalAtk":"normalHp"]??i,r=Math.max(0,Math.min(1,(n-.35)/.65));return Math.round(s+(i-s)*r*r*(3-2*r))}function vi(t,e,n,i){let s=-.1+1.2*i,r=a=>(s-(1-a)*.35)/.65*e;t.beginPath(),t.moveTo(0,0),t.lineTo(r(0),0),t.lineTo(r(1),n),t.lineTo(0,n),t.closePath(),t.clip()}function qo(t,e,n,i){if(i<=0||i>=1)return;let s=-.1+1.2*i,r=o=>(s-(1-o)*.35)/.65*e,a=t.createLinearGradient(r(0),0,r(1),n);for(let[o,l]of[[0,"#f9d6ff"],[.24,"#e5ffff"],[.53,"#fff8d9"],[.78,"#d0e4ff"],[1,"#f9deff"]])a.addColorStop(o,l);t.save(),t.shadowColor="#e3d4ff",t.shadowBlur=12,t.globalAlpha*=Math.min(1,i*12,(1-i)*12),t.strokeStyle=a,t.lineWidth=e*.15,t.beginPath(),t.moveTo(r(0),0),t.lineTo(r(1),n),t.stroke(),t.lineWidth=e*.017,t.strokeStyle="#fffafa",t.stroke(),t.restore()}function as(t,e,n,i,s){t.beginPath(),t.moveTo(e,n-i),t.quadraticCurveTo(e+i*.16,n-i*.16,e+i*.75,n),t.quadraticCurveTo(e+i*.16,n+i*.16,e,n+i),t.quadraticCurveTo(e-i*.16,n+i*.16,e-i*.75,n),t.quadraticCurveTo(e-i*.16,n-i*.16,e,n-i),t.fillStyle=s,t.fill()}var Oi=640,zi=896,Fv=.73,Uv=.27,Gr=.3,Ru=.055,Pm=.17,Bv=.48,Im=.49,Ba=[[2.2,-3.3],[3.6,-5.3]],Nv=.65,Pu=.82,rT=["#52e6ff","#5cffdb","#ffe86e","#ff70c8","#ad88ff"],aT=["#ffe08a","#fff6dc","#c684ff","#8f52e8"],oT,lT,cT,fT;function Lv(t,e,n,i,s){t.beginPath(),t.moveTo(e,n-i*1.15),t.lineTo(e+i*.48,n),t.lineTo(e,n+i*1.15),t.lineTo(e-i*.48,n),t.closePath(),t.fillStyle=s,t.fill()}function hT(t,e,n,i,s,r,a,o=!1){let l=a[r],c=a[(r+2)%a.length];if(t.save(),t.translate(e,n),t.scale(Im,Im),t.rotate(s),i>9){let h=t.createRadialGradient(0,0,0,0,0,i);h.addColorStop(0,l+"e2"),h.addColorStop(.28,l+"86"),h.addColorStop(.66,c+"28"),h.addColorStop(1,c+"00"),t.fillStyle=h,t.fillRect(-i,-i,i*2,i*2),o||(t.save(),t.rotate(Math.PI/4),as(t,0,0,i*.64,c),t.restore())}let f=t.createLinearGradient(-i*.36,-i*.65,i*.36,i*.65);f.addColorStop(0,l),f.addColorStop(.42,l),f.addColorStop(.54,"#fff8eb"),f.addColorStop(.68,c),f.addColorStop(1,c),o&&r%2===1?(Lv(t,0,0,i*.92,f),Lv(t,0,0,i*.38,"#fffaf0")):(as(t,0,0,i,f),as(t,0,0,i*.42,"#fffaff")),t.restore()}function Ov(t,e=!1){let n=Ba.map(()=>{let o=document.createElement("canvas");return o.width=Oi,o.height=zi,o}),i=n.map(o=>o.getContext("2d")),s=e?5419:3917;function r(){return s=Math.imul(s,1664525)+1013904223>>>0,s/4294967296}let a=e?[[9,13,6.2,20],[18,25,1.8,4.5]]:[[9,13,7.6,25],[18,25,2,5.5]];for(let[o,l,c,f]of a)for(let h=0;h<l;h++)for(let u=0;u<o;u++){let d=(u+r())*Oi/o,p=(h+r())*zi/l,g=c+f*r()**2,v=i[(u+h)%2],m=(r()-.5)*.95,M=Math.floor(r()*t.length),_=g*Im+1,x=[d],E=[p];d<_&&x.push(d+Oi),d>Oi-_&&x.push(d-Oi),p<_&&E.push(p+zi),p>zi-_&&E.push(p-zi);for(let A of x)for(let b of E)hT(v,A,b,g,m,M,t,e)}return n}function Lm(){return oT??=Ov(rT,!1)}function Dm(){return lT??=Ov(aT,!0)}var zv=`
varying vec2 ssrView;
uniform sampler2D ssrFirstStars, ssrSecondStars;
uniform sampler2D ssrGildedFirst, ssrGildedSecond;
float ssrStarReflection(float distance,float phase) {
  float lobe=1.-smoothstep(0.,${Gr},abs(distance));
  float glint=.76+.24*cos(phase+distance*21.);
  return lobe*glint;
}
vec3 ssrStarFinish(vec3 color,vec2 p) {
  float tilt=-ssrView.x+.30*ssrView.y, angle=abs(tilt);
  float baseVis=1.-smoothstep(${Nv},${Pu},angle);
  if(baseVis<=0.) return color;
  float signedTravel=clamp(tilt/${Pu},-1.,1.);
  float center=.5+.42*signedTravel+.10*sin(uTime*.62+seed*.17);
  float position=p.x*${Fv}+(1.-p.y)*${Uv};
  float d=position-center;
  vec2 travelUV=uTime/vec2(${Oi}.,-${zi}.);
  float phase=uTime*2.65+signedTravel*18.;
  float a=ssrStarReflection(d-${Ru},phase);
  float b=ssrStarReflection(d+${Ru},phase+2.6);
  float veil=1.-smoothstep(0.,${Gr},abs(d));

  // Normal SSR: gilded champagne-amethyst foil flakes & velvet silk sweep (non-rainbow).
  float normalVis=baseVis*mix(.56,1.,smoothstep(0.,.18,angle));
  vec4 gFirst=decodeInk(texture2D(ssrGildedFirst,p-travelUV*vec2(${Ba[0].join(",")})));
  vec4 gSecond=decodeInk(texture2D(ssrGildedSecond,p-travelUV*vec2(${Ba[1].join(",")})));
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
  vec4 fFirst=decodeInk(texture2D(ssrFirstStars,p-travelUV*vec2(${Ba[0].join(",")})));
  vec4 fSecond=decodeInk(texture2D(ssrSecondStars,p-travelUV*vec2(${Ba[1].join(",")})));
  vec3 foilColor=mix(color,fFirst.rgb,fFirst.a*foilVis*${Pm});
  foilColor=mix(foilColor,fSecond.rgb,fSecond.a*foilVis*${Pm});
  vec3 spectral=kiraPrism(d*1.85+p.x*.32+uTime*.08);
  vec3 fReflected=fFirst.a*a*(fFirst.rgb*1.06+.18*spectral)+fSecond.a*b*(fSecond.rgb*1.06+.18*spectral);
  foilColor+=foilVis*(fReflected*${Bv}+.075*veil*veil*spectral);
  return mix(normalColor,foilColor,foilMask);
}
`;function _c(t,e,n){let i=Math.min(1,Math.max(0,(n-t)/(e-t)));return i*i*(3-2*i)}function Dv(t,e,n){let i=n*Fv/Oi,s=n*Uv/zi,r=i*i+s*s,a=n>0?0:1,o=(e-Gr-a)/r,l=(e+Gr-a)/r;return t.createLinearGradient(o*i,o*s,l*i,l*s)}var $o;function kv(t,e,n,i){let s=i?cT??=Lm().map(o=>t.createPattern(o,"repeat")):fT??=Dm().map(o=>t.createPattern(o,"repeat")),r=Ba[e][0]*n%Oi,a=Ba[e][1]*n%zi;t.save(),t.translate(r,a),t.fillStyle=s[e],t.fillRect(-r,-a,Oi,zi),t.restore()}function Cu(t,e,n,i,s){let r=e+.3*n,a=Math.abs(r),o=1-_c(Nv,Pu,a);if(o<=0)return;let l=o*(s?.68+.32*_c(0,.18,a):.56+.44*_c(0,.18,a)),c=Math.max(-1,Math.min(1,r/Pu)),f=.5+.42*c+.1*Math.sin(i*.62),h=1,u=i*2.65+c*18;$o||($o=document.createElement("canvas"),$o.width=Oi,$o.height=zi);let d=$o.getContext("2d");t.save(),t.globalAlpha*=l,t.save(),t.globalAlpha*=s?Pm:.22;for(let g=0;g<2;g++)kv(t,g,i,s);t.restore(),t.globalCompositeOperation="screen";let p=Dv(t,f,h);for(let g=0;g<=12;g++){let v=g/12,m=(2*v-1)*Gr,M=1-_c(0,Gr,Math.abs(m));if(s){let _=[0,2.094,4.188].map(x=>Math.round(255*(.08+.92*Math.pow(.5+.5*Math.cos(m*13+i*.5+x),1.18))));p.addColorStop(v,`rgba(${_.join(",")},${.14*M*M})`)}else{let _=Math.pow(M,1.4),x=[Math.round(61+194*_),Math.round(15+194*_),Math.round(107-5*_)];p.addColorStop(v,`rgba(${x.join(",")},${.2*M})`)}}t.fillStyle=p,t.fillRect(0,0,Oi,zi),t.globalAlpha*=s?Bv:.72;for(let g=0;g<2;g++){d.clearRect(0,0,Oi,zi),kv(d,g,i,s),d.save(),d.globalCompositeOperation="destination-in";let v=Dv(d,f+(g===0?Ru:-Ru),h);for(let m=0;m<=12;m++){let M=m/12,_=(2*M-1)*Gr,x=1-_c(0,Gr,Math.abs(_)),E=.76+.24*Math.cos(u+2.6*g+_*21);v.addColorStop(M,`rgba(255,255,255,${x*E})`)}d.fillStyle=v,d.fillRect(0,0,Oi,zi),d.restore(),t.drawImage($o,0,0)}t.restore()}function Vv(t,e,n,i,s=0){if(s<=0){Cu(t,e,n,i,!1);return}if(s<1){Cu(t,e,n,i,!1),t.save(),vi(t,Oi,zi,s),Cu(t,e,n,i,!0),t.restore();return}Cu(t,e,n,i,!0)}var Mc=[[255,111,216],[56,242,255],[255,225,90],[185,124,255]],Xr=1.5;function Hv(t,e,n){let i=(e+n)*.5*1.5,s=(n-e)*.5*1.3;return{center:t,inner:i-s,outer:i+s}}var km=[Hv(-.041,.035,.145),Hv(.229,.019,.093)],uT=km.map(({center:t,inner:e,outer:n})=>`vec3(${t.toFixed(5)}, ${e.toFixed(5)}, ${n.toFixed(5)})`);function Ei(t,e=1){let n=(t-Math.floor(t))*Mc.length,i=Math.floor(n),s=n-i,r=s*s*(3-2*s);return`rgba(${Mc[i].map((o,l)=>Math.round(o+r*(Mc[(i+1)%Mc.length][l]-o))).join(",")},${e})`}var Wr=Mc.map(t=>"vec3("+t.map(e=>(e/255).toFixed(5)).join(",")+")"),Yo=`
vec3 opalSpectrum(float phase) {
  float x = fract(phase) * 4.;
  float f = smoothstep(0.,1.,fract(x));
  vec3 stone = x < 1. ? mix(${Wr[0]},${Wr[1]},f)
             : x < 2. ? mix(${Wr[1]},${Wr[2]},f)
             : x < 3. ? mix(${Wr[2]},${Wr[3]},f)
                      : mix(${Wr[3]},${Wr[0]},f);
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
  return opalBands(uv,tilt,frameTime,${uT.join(", ")});
}
`;var Fm=[[320,95,16],[320,785,15],[92,417,12],[548,417,13],[132,268,8],[508,268,8],[340.3,384.5,6.5],[396.4,427,8]],dT=Fm.map(([t,e,n])=>`jewelPin(pixel, vec2(${t.toFixed(2)},${e.toFixed(2)}), ${n.toFixed(1)}, aa)`).join(" + "),Gv=`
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
  return ${dT};
}
`,Wv=`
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
`;var Ko=640,Zo=896,pT={mirror:[.18,"#c9d1dd"],groove:[.38,"#4e586b"],rail:[.34,"#b6c1d0"],satin:[.48,"#c1cad7"],pearl:[.92,"#dae1ec"],facet:[.24,"#e3e8f1"],trace:[.055,"#eef3fb"],recess:[.52,"#79869a"],etch:[.64,"#66758b"]};function Um(t,e){let n=t,i=t+e;return new Path2D(`M${i} ${n}H${Ko-i}L${Ko-n} ${i}V${Zo-i}L${Ko-i} ${Zo-n}H${i}L${n} ${Zo-i}V${i}Z`)}var mT="M19 37L37 19H104L116 31L99 48H81L48 81V99L31 116L19 104Z",gT="M23 38L38 23H102L109 30L95 44H79L44 79V96L30 109L23 102Z",vT="M38 129L129 38H202L169 71H143L71 143V228L38 261Z",xT="M174 75L207 42H307V68L278 97H202Z",yT="M38 278L75 241V163L108 130H141L96 175V268L58 306V365L38 385Z";function _T(){return[0,1,2].map(t=>{let e=t*8;return new Path2D(`M${50+e} ${75-e}L${104+e} ${129-e}V${167-e}L${154+e} ${217-e}H${185+e}L${218+e} ${250-e}V${300-e}`)})}function Bm(t,e,n){t.translate(e<0?Ko:0,n<0?Zo:0),t.scale(e,n)}function Na(t,e,n){let i=new Path2D;return i.arc(t,e,n,0,Math.PI*2),i}var Iu;function Xv(){if(Iu)return Iu;let t=new Path2D(mT),e=new Path2D("M0 0H640V896H0Z M320 95L548 417L320 785L92 417Z");for(let n of[1,-1])for(let i of[1,-1])e.addPath(t,new DOMMatrix([n,0,0,i,n<0?Ko:0,i<0?Zo:0]));return Iu={clasps:t,cap:new Path2D(gT),exposed:e,lip:Um(8,14),rail:Um(29,31),traces:_T(),plates:[[new Path2D(vT),45],[new Path2D(xT),0],[new Path2D(yT),-45]]},Iu}function Nm(t,e=!1){t.save(),t.lineJoin="round";let n=(l,c,f=0)=>{let[h,u]=pT[l],d=f==="contour"?255:Math.round((f+180)%180*254/180);return e?`rgb(${Math.round(c*255)},${d},${Math.round(h*255)})`:u};function i(l,c,f,h){t.fillStyle=n(c,f,h),t.fill(l)}function s(l,c,f,h,u){t.strokeStyle=n(f,h,u),t.lineWidth=c,t.stroke(l)}let r=Xv(),a=new Path2D;a.rect(0,0,Ko,Zo),i(a,"mirror",.37,"contour");for(let[l,c,f,h]of[[2,14,"facet",.52],[4,14,"mirror",.68],[7,14,"mirror",.78],[12,14,"facet",.73],[14,15,"recess",.43],[15.5,16,"groove",.17],[20.5,18,"recess",.31],[22.5,22,"facet",.58],[25,27,"rail",.65],[33,35,"mirror",.59],[35,36,"groove",.25],[37,37,"pearl",.42]])i(Um(l,c),f,h,"contour");s(r.rail,4.2,"recess",.32,"contour"),s(r.rail,2.3,"trace",.61,"contour");for(let l of[1,-1])for(let c of[1,-1]){t.save(),Bm(t,l,c);let f=l*c*45;for(let[g,v]of r.plates){let m=v*l*c;s(g,3.4,"recess",.28,m),s(g,1.9,"facet",.52,m),i(g,"satin",.47,m)}let h=new Path2D("M39 388L62 365V326L109 279V192L145 156H185L239 102H282L303 81");s(h,1.8,"recess",.3,f),s(h,.65,"facet",.41,f);for(let[g,v]of r.traces.entries()){let m=g===0?6.1:4.5;s(v,m,"recess",.24,f),s(v,m-1.65,"mirror",.53,f),s(v,m-2.65,"trace",.68,f);let M=g*8,_=Na(218+M,300-M,3.5-g*.45);i(_,"recess",.3),s(_,1.6,"trace",.62,f)}let u=new Path2D;for(let g=0;g<23;g++){let v=138+g*9,m=g%5===0?6:3;u.moveTo(25,v),u.lineTo(25+m,v)}for(let g=0;g<17;g++){let v=140+g*8;u.moveTo(v,25),u.lineTo(v,g%4===0?31:28)}s(u,1.2,"etch",.39),s(r.clasps,4.8,"groove",.19,f),i(r.clasps,"mirror",.58,f),s(r.cap,3.4,"facet",.76,f),i(r.cap,"satin",.82,-f);let d=Na(44,44,13.5);i(d,"groove",.16),s(d,1.8,"facet",.78),i(Na(44,44,10.5),"rail",.56,f),s(Na(44,44,7),1.4,"recess",.25);let p=new Path2D("M32 44H40 M48 44H56 M44 32V40 M44 48V56");s(p,1.55,"etch",.19),i(Na(44,44,1.85),"facet",.8);for(let[g,v]of[[86,32],[32,86]])i(Na(g,v,5.2),"groove",.18),i(Na(g-.3,v-.5,3.4),"mirror",.62,f),s(new Path2D(`M${g-1.8} ${v+1.8}l3.6 -3.6`),1.45,"groove",.19);t.restore()}let o=new Path2D("M187 836L194 829H446L453 836L446 843H194Z");s(o,2.8,"recess",.28),i(o,"satin",.49),t.font='600 8px Consolas, "Liberation Mono", monospace',t.textAlign="center",t.textBaseline="middle",t.letterSpacing=".60px",t.fillStyle=n("etch",.24),t.fillText("UR // OPAL PRISM FOIL \xB7 LIMITED ARCHIVE",320,836.5),t.restore()}function qv(t,e,n,i,s=!1){let r=Xv();t.save();let a=t.createConicGradient(i*.24+e*2.4+n,320,448),o=[[0,"#cbd4e0"],[.12,"#73839b"],[.15,"#f5f8fc"],[.19,"#bcc9dc"],[.34,"#dae0e8"],[.65,"#78869b"],[.69,"#f8fbff"],[.73,"#c5d0e0"],[1,"#cbd4e0"]];for(let[l,c]of o)a.addColorStop(l,c);t.lineWidth=6,t.strokeStyle=a,t.stroke(r.lip),t.globalCompositeOperation="soft-light";for(let l of[1,-1])for(let c of[1,-1]){t.save(),Bm(t,l,c);for(let[f,h]of[...r.plates,[r.cap,-45]]){let u=h/45,d=60+l*e*190+c*n*60,p=t.createLinearGradient(d-54,78-u*54,d+54,78+u*54);for(let[g,v]of[[0,"#f7faff00"],[.33,"#64738a95"],[.48,"#d0dbe5a8"],[.54,"#ffffffed"],[1,"#fafcff18"]])p.addColorStop(g,v);if(t.fillStyle=p,t.fill(f),s){let g=t.createLinearGradient(d-54,78-u*54,d+54,78+u*54),v=e*.9-n*.6+u*.2+i*.13;g.addColorStop(.42,Ei(v,0)),g.addColorStop(.5,Ei(v,.18)),g.addColorStop(.54,Ei(v+.14,.43)),g.addColorStop(.6,Ei(v+.34,.19)),g.addColorStop(.67,Ei(v+.34,0)),t.save(),t.globalCompositeOperation="source-over",t.fillStyle=g,t.fill(f),t.restore()}}t.restore()}t.globalCompositeOperation="source-over",t.clip(r.exposed,"evenodd"),t.strokeStyle="#eef3fa",t.lineWidth=2,t.setLineDash([36,560]),t.lineDashOffset=-i*115,t.stroke(r.rail);for(let l of[1,-1])for(let c of[1,-1]){t.save(),Bm(t,l,c),t.strokeStyle=l===c?"#c5d6ea":"#dbe4f2",t.lineWidth=2.6,t.setLineDash([33,410]),t.lineDashOffset=28-i*100;for(let f of r.traces)t.stroke(f);t.restore()}t.restore()}var Om=new Map,qr={start:48,span:480,stagger:.21,silverRate:.26,goldRate:.2},on={valley:"#6d6354",face:"#ddd3c0",peak:"#fffdf7"},MT={pit:[.92,"#101010","#100e18"],etch:[.86,"#292929","#332e40"],plate:[.76,"#363636","#161321"],wing:[.64,"#484848","#201b2c"],satin:[.43,"#888888","#241f33"],lip:[.25,"#dddddd",on.face],edge:[.18,"#eeeeee",on.peak],trace:[.06,"#c3c3c3",on.face]};function bc(t,e,n,i,s){return new Path2D(`M${t+s} ${e}h${n-2*s}l${s} ${s}v${i-2*s}l-${s} ${s}h-${n-2*s}l-${s} -${s}v-${i-2*s}Z`)}function jo(t,e,n){let i=new Path2D;return i.arc(t,e,n,0,Math.PI*2),i}function bT(t){if(Om.has(t))return Om.get(t);let e=t===3,n=[],i=new DOMMatrix,s=1;function r(f,h,u,d=0,p=0){let g=new Path2D;g.addPath(typeof f=="string"?new Path2D(f):f,i);let v=d==="rim"?255:Math.round((d*s+180)%180*254/180),[m,M,_]=MT[h],x=+(i.a<0)+2*+(i.d<0);n.push({path:g,width:p,finish:h,ink:e?_:M,axis:v,corner:x,data:`rgb(${Math.round(u*255)},${v},${Math.round(m*255)})`})}function a(f,h,u,d,p){r(bc(f,f,640-f*2,896-f*2,h),d,p,"rim",u)}a(11,15,23,"pit",.16),a(8,15,14,"satin",.52),a(8,15,e?4:9,"lip",.75),a(4.5,15,1.8,"edge",.65),a(16,16,3.2,"etch",.27),a(e?27:23,24,e?15:10,"pit",.14),a(e?27:23,24,e?10:6.8,"satin",.48),a(e?27:23,24,e?3:4.2,e?"lip":"wing",.62),e&&(a(39,28,7.2,"pit",.2),a(39,28,4.3,"satin",.51),a(38,28,1.35,"edge",.66));function o(f,h,u,d){r(f,"pit",.17,d,5.4),r(f,"satin",u-.12,d,2.5),r(f,h,u,d)}function l(f,h,u){r(jo(f,h,u+1.6),"pit",.14),r(jo(f,h,u),"lip",.63),r(jo(f,h,u*.75),"satin",.55,45),r(`M${f-u*.39} ${h}l${u*.2} -${u*.33}h${u*.38}l${u*.2} ${u*.33}l-${u*.2} ${u*.33}h-${u*.38}Z`,"pit",.19)}for(let f of[1,-1])for(let h of[1,-1]){if(s=f*h,i=new DOMMatrix([f,0,0,h,f<0?640:0,h<0?896:0]),e)o("M47 186V140L139 47H291L257 77H164L116 123H109Z","wing",.45,38),o("M47 267L76 228V168L106 140L91 207V276L71 299V356L47 382Z","plate",.42,-58),o("M45 389L72 361V292L90 273V342L80 378V411L64 431H45Z","wing",.46,67),r("M46 391L70 367V386L53 409H46Z","satin",.57,-54),r("M49 418L65 400V379","etch",.29,62,1.8),o("M177 99L203 82H256L287 51H316V80L279 118H199Z","satin",.57,14),r("M201 107H273L302 78","etch",.3,14,1.6),r("M56 161L148 69H190","lip",.6,45,1.4);else{o("M32 153V112L112 32H268L238 61H159L83 138V183L54 212V151Z","plate",.47,43),o("M33 231L89 175V146L143 92H207L183 117H156L114 159V206L70 250V320L33 358Z","wing",.44,-53),r("M34 233L88 179V186L40 236V347L34 354Z","satin",.51,-53),o("M33 371L72 331V282L89 265V325L72 349V404L55 424H33Z","plate",.45,70),r("M35 374L69 339V350L42 380V415H35Z","wing",.54,-70),r("M43 402L62 383 M43 393L62 374 M43 384L62 365","etch",.32,-45,2.4),o("M153 80L190 44H254L266 32H316V67L274 107H180Z","plate",.43,0),r("M157 80L191 46H250L244 52H194L165 82Z","wing",.5,-44);for(let d=0;d<5;d++){let p=212+d*11;r(`M${p} 87l9 -9`,"etch",.32,45,2.2)}r("M35 367L78 324V255L118 215","etch",.23,-53,2)}for(let d=0;d<2;d++){let p=d*11,g=e?`M${66+p} ${60-p}L${122+p} ${116-p}V${151-p}L${162+p} ${191-p}H${190+p}L${212+p} ${213-p}`:`M${55+p} 82V${120-p}L${101+p} ${166-p}V${195-p}L${144+p} ${238-p}H${177+p}L${194+p} ${255-p}`;r(g,"pit",.17,45,e?6.8:8),r(g,"satin",.43,45,e?4.85:5.7),r(g,"trace",.7,45,e?2.65:3.1);let v=(e?212:194)+p,m=(e?213:255)-p;r(jo(v,m,4.8),"pit",.19),r(jo(v,m,3.25),"trace",.62),r(jo(v,m,1.35),"etch",.26)}let u=new Path2D;for(let d=0;d<(e?18:5);d++){let p=(e?144:147)+d*(e?6:12);u.moveTo(p,e?25:20),u.lineTo(p+(e?2:4),e?29:26)}r(u,"pit",.23,45,e?1.2:2.5),e?(o("M15 45L45 15H113L126 29L106 49L85 53L53 85L49 106L29 126L15 113Z","satin",.71,38),r("M18 108V46L46 18H111","lip",.82,-45,2.1),r("M34 96L46 80L81 45L98 33L108 33L90 47L49 89L39 107Z","wing",.51,65),r("M72 35L90 31 M35 72L31 90","edge",.81,45,1.6),l(52,52,6.5),r("M62 42L75 29 M42 62L29 75","pit",.23,-45,2)):(o("M15 37L37 15H95L108 27L86 49H67L49 67V86L27 108L15 95Z","satin",.69,45),r("M19 39L39 19H91L85 25H43L25 43V83L19 90Z","lip",.79,-45),r("M59 33H83 M33 59V83","etch",.29,0,3.3),l(40,40,10.2))}if(i=new DOMMatrix,s=1,e)r("M144 832H198 M442 832H496","etch",.27,0,1.6),r("M159 832H197 M443 832H481","edge",.4,0,.9);else{let f=bc(157,817,326,38,8);o(f,"satin",.56,0),r(bc(161,820,318,32,6),"lip",.65),r("M178 845H280 M360 845H462","etch",.33,0,1.05),l(168,836,3.5),l(472,836,3.5)}let c={cuts:n,title:e?"SSR // IMPERIAL RELIEF FOIL":"SR // OPTICAL DISC EDITION"};return Om.set(t,c),c}function Lu(t,e,n,i){n?(t.strokeStyle=i,t.lineWidth=n,t.stroke(e)):(t.fillStyle=i,t.fill(e))}function Du(t,e,n=!1,i=null){let{cuts:s,title:r}=bT(e);t.save(),t.lineJoin="round";for(let a of s)Lu(t,a.path,a.width,n?a.data:a.ink),i&&i(a);t.font='600 12px Consolas, "Liberation Mono", monospace',t.textAlign="center",t.textBaseline="middle",t.letterSpacing="1.0px",t.fillStyle=n?"rgb(160,0,230)":e===2?"#292929":on.face,t.fillText(r,320,832),t.restore()}function $v(t,e,n,i,s){let r=e===2,a=n*2.2-i*1.3+.08*Math.sin(s*.65),o=t.createConicGradient(a,320,448);for(let[v,m,M]of[[0,"#484848",on.valley],[.13,"#dddddd",on.face],[.18,"#ffffff",on.peak],[.27,"#535353",on.valley],[.54,"#acacac",on.face],[.66,"#ffffff",on.peak],[.82,"#454545",on.valley],[1,"#484848",on.valley]])o.addColorStop(v,r?m:M);let{start:l,span:c,stagger:f,silverRate:h,goldRate:u}=qr,d=Array.from({length:4},(v,m)=>{let M=(s*(r?h:u)+m*f)%1,_=l+c*(r?M:1-M),x=r?1:-1,E=(_-62*x)/2,A=(_+34*x)/2,b=m%2===1,w=m>=2,y=t.createLinearGradient(b?640-E:E,w?896-E:E,b?640-A:A,w?896-A:A);return y.addColorStop(0,"transparent"),y.addColorStop(.39,r?"#d8d8d84d":"#ddd3c069"),y.addColorStop(.65,r?"#ffffff":on.peak),y.addColorStop(1,"transparent"),y}),p=new Map,g=t.globalAlpha;Du(t,e,!1,v=>{if(v.finish==="lip"||v.finish==="trace"||v.finish==="edge")t.globalAlpha=.56*g,Lu(t,v.path,v.width,o),v.finish==="trace"&&(t.globalAlpha=.91*g,Lu(t,v.path,v.width,d[v.corner]));else if(["plate","wing","satin"].includes(v.finish)){if(!p.has(v.axis)){let m=v.axis*Math.PI/254,M=Math.cos(m)*208,_=Math.sin(m)*208,x=t.createLinearGradient(320+(a-1)*M,448+(a-1)*_,320+(a+1)*M,448+(a+1)*_);for(let[E,A]of[[0,"#00000028"],[.29,"#00000052"],[.48,"#ffffff4d"],[.57,"#ffffff12"],[1,"#00000026"]])x.addColorStop(E,A);p.set(v.axis,x)}r||(t.globalAlpha=.31*g),Lu(t,v.path,v.width,p.get(v.axis))}t.globalAlpha=g})}function Yv(t,e,n){t.strokeStyle=n,t.lineWidth=1.8,t.stroke(bc(8,8,624,880,15)),e===2&&t.stroke(bc(158,818,324,36,8))}var os=320,Ji=434,Oa=44,Ds=199,Kv=4.25,ku=2*Math.PI,Sc;function zm(){if(!Sc){Sc=new Path2D;for(let t=Oa;t<=Ds;t+=Kv)Sc.moveTo(os+t,Ji),Sc.arc(os,Ji,t,0,ku)}return Sc}function Zv(t){t.save(),t.globalAlpha*=.79;let e=t.createRadialGradient(os,Ji,Oa,os,Ji,Ds);e.addColorStop(0,"#15181e"),e.addColorStop(.86,"#21262e"),e.addColorStop(1,"#12151a"),t.beginPath(),t.arc(os,Ji,Ds,0,ku),t.fillStyle=e,t.fill(),t.strokeStyle="#69707c",t.lineWidth=1,t.stroke(),t.strokeStyle="#424853",t.lineWidth=.8,t.stroke(zm()),t.restore(),t.save();let n=t.createLinearGradient(122,465,218,607);n.addColorStop(0,"#8c9bad00"),n.addColorStop(.38,"#b3becb"),n.addColorStop(.6,"#81909d"),n.addColorStop(1,"#8c9bad00"),t.strokeStyle=n,t.lineWidth=2.8,t.beginPath(),t.arc(os,Ji,Ds,.65*Math.PI,.96*Math.PI),t.stroke(),t.restore()}function jv(t,e,n,i,s){let r=.37+e*2.4-n*1.65+.17*i;t.save(),t.beginPath(),t.arc(os,Ji,Ds,0,ku),t.moveTo(os+Oa,Ji),t.arc(os,Ji,Oa,0,ku),t.clip("evenodd");let a=t.globalAlpha;t.globalAlpha=a*.46;let o=t.createConicGradient(-r,os,Ji);for(let l of[0,.5])for(let[c,f]of[[0,"#e4e8ef86"],[.022,"#d3d7dd48"],[.09,"#ffffff00"],[.41,"#ffffff00"],[.478,"#d3d7dd48"],[.5,"#e4e8ef86"]])o.addColorStop(l+c,f);if(t.fillStyle=o,t.fillRect(os-Ds,Ji-Ds,Ds*2,Ds*2),t.strokeStyle=o,t.lineWidth=1.3,t.stroke(zm()),s>0){vi(t,640,896,s);let l=t.createConicGradient(-r,os,Ji);for(let c of[0,.5])for(let[f,h]of[[0,"#ffffff00"],[.018,"#ffcbe6"],[.04,"#9de5eb"],[.055,"#f7deb1"],[.076,"#c6b3ee"],[.1,"#ffffff00"],[.4,"#ffffff00"],[.424,"#c6b3ee"],[.445,"#f7deb1"],[.46,"#9de5eb"],[.482,"#ffcbe6"],[.5,"#ffffff00"]])l.addColorStop(c+f,h);t.strokeStyle=l,t.globalAlpha=a*.56,t.stroke(zm())}t.restore()}var Jv=`
// q is in card widths, centered on the disc. The logo mask excludes the raised silver ink.
vec3 srBackFinish(vec3 ink, vec4 m, vec2 uv, float rake, float brush, float relief) {
  vec2 q=(uv-vec2(.5,${1-Ji/896}))*vec2(1.,1.4);
  float r=length(q), px=r*640.;
  vec2 radial=q/max(r,.00001);
  float axis=.37+dot(uTilt,vec2(2.4,-1.65))+.17*uTime;
  float incidence=abs(dot(radial,vec2(cos(axis),sin(axis))));
  float fan=pow(incidence,10.), peak=pow(incidence,66.);
  float trackPhase=(px-${Oa}.)*TAU/${Kv};
  float groove=.5+.5*cos(trackPhase)*(1.-smoothstep(1.,3.14,fwidth(trackPhase)));
  float disc=smoothstep(${Oa-1}.,${Oa+2}.,px)*(1.-smoothstep(${Ds-2}.,${Ds}.,px))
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
`;var Vm=new WeakMap,wc=new WeakMap,e2=5;function Qv(t){return t?"#"+t.slice(1,4).map(e=>Math.round(e/t[4]).toString(16).padStart(2,"0")).join(""):""}function ST(t){if(wc.has(t))return wc.get(t);let e=document.createElement("canvas"),n=Math.min(1,1024/Math.max(t.width,t.height)),i=e.width=Math.max(1,Math.round(t.width*n)),s=e.height=Math.max(1,Math.round(t.height*n)),r=e.getContext("2d",{willReadFrequently:!0});r.drawImage(t,0,0,i,s);let a=r.getImageData(0,0,i,s),o=a.data,l=new Int32Array(i*s),c=0,f=0,h=0;function u(p){let g=p*4;o[g+3]!==255||Math.min(o[g],o[g+1],o[g+2])<232||(o[g+3]=0,l[c++]=p)}function d(p){f++,o[p*4+3]<255?h++:u(p)}for(let p=0;p<i;p++)d(p),s>1&&d((s-1)*i+p);for(let p=1;p<s-1;p++)d(p*i),i>1&&d(p*i+i-1);if(h||c*2<f)return wc.set(t,t),t;for(let p=0;p<c;p++){let g=l[p],v=g%i;v>0&&u(g-1),v+1<i&&u(g+1),g>=i&&u(g-i),g+i<i*s&&u(g+i)}return c===l.length?(wc.set(t,t),t):(r.putImageData(a,0,0),wc.set(t,e),e)}function Tc(t,e=!1){if(!t?.width)return null;if(e&&(t=ST(t)),Vm.has(t))return Vm.get(t);let n=Math.min(1,320/Math.max(t.width,t.height)),i=document.createElement("canvas"),s=i.width=Math.max(1,Math.round(t.width*n)),r=i.height=Math.max(1,Math.round(t.height*n)),a=i.getContext("2d",{willReadFrequently:!0});a.drawImage(t,0,0,s,r);let l=a.getImageData(0,0,s,r).data,c=0;for(let b=3;b<l.length;b+=52)l[b]<48&&c++;let f=c>s*r/13*.015,h=s,u=-1,d=r,p=-1,g=new Map;for(let b=0;b<r;b++)for(let w=0;w<s;w++){let y=(b*s+w)*4;if(l[y+3]<110)continue;h=Math.min(h,w),u=Math.max(u,w),d=Math.min(d,b),p=Math.max(p,b);let S=l[y],R=l[y+1],F=l[y+2],k=Math.max(S,R,F)-Math.min(S,R,F);if(k<28||Math.max(S,R,F)<55)continue;let L=(S>>5)*64+(R>>5)*8+(F>>5),B=g.get(L)||[0,0,0,0,0];B[0]+=k*k,B[1]+=S,B[2]+=R,B[3]+=F,B[4]++,g.set(L,B)}let v=[...g.values()].sort((b,w)=>w[0]-b[0])[0],m,M=0;for(let b of g.values()){let[w,y,S,R,F]=b,k=y/F,L=S/F,B=R/F,Y=k-Math.max(L,B),ee=k-Math.min(L,B),K=Y>0&&Y<k*.58&&B>=L-ee*.72&&B<=L+ee*.4,fe=w*(K?.27:1);fe>M&&(M=fe,m=b)}let _=!1;if(f&&d===0){a.clearRect(0,0,s,1),a.drawImage(t,0,0,t.width,1,0,0,s,1);let b=a.getImageData(0,0,s,1).data,w=0;for(let y=3;y<b.length;y+=4)b[y]>=110&&w++;_=w>=Math.max(2,Math.ceil(s*.02))}let x=Math.floor(Math.max(0,h-1)*t.width/s),E=Math.floor(Math.max(0,d-1)*t.height/r),A=u<0?null:{image:t,transparent:f,accent:Qv(v),discAccent:Qv(m),croppedTop:_,x,y:E,w:Math.ceil(Math.min(s,u+2)*t.width/s)-x,h:Math.ceil(Math.min(r,p+2)*t.height/r)-E};return Vm.set(t,A),A}function Hm(t,e,n,i,s,r,a,o,l,c){t.imageSmoothingQuality="high",t.drawImage(e.image,n,i,s,r,a,o,l,c)}function Ac(t,e,n,i,s,r,a=i){let o=e.image,l=Math.max(s/o.width,r/o.height),c=s/l,f=r/l,h=Math.max(0,(o.height-f)*.035),u=e.transparent?Math.min(h,e.y):h,d=i;if(e.transparent){let g=i+(u-h)*l-e2;d=e.croppedTop?a:Math.max(a,g)}let p=Math.min(o.height-u,(i+r-d)/l);Hm(t,e,Math.max(0,(o.width-c)/2),u,c,p,n,d,s,p*l)}function t2(t,e,n,i,s,r){let a=Math.min(Math.max(s/e.w,r/e.h),s*1.17/e.w),o=e.w*a;Hm(t,e,e.x,e.y,e.w,e.h,n+(s-o)/2,i,o,e.h*a)}function Gm(t,e,n,i,s,r,a){if(!e)return;let o=e.transparent?Math.min(e.h,e.w*1.86):e.h,l=Math.min(s/e.w,r/o),c=e.w*l,f=o*l,h=i+Math.min(r*.11,(r-f)/2),u=a!==void 0&&e.transparent,d=u?e.croppedTop?a:Math.max(a,h-e2):h,p=u?e.h:o;Hm(t,e,e.x,e.y,e.w,p,n+(s-c)/2,d,c,p*l)}var qm="#8ed2ff",r2="M12 597H167L210 568H535L565 543H628",a2=18,Fu=new Path2D(`M314.2 ${a2}H486L456 112H622V543H565L535 568H210L167 597H18V72H290Z`),$m=new Path2D("M0 0H640V896H0Z");$m.addPath(Fu);var wT=new Path2D("M2 2H638V894H2Z M44 12H608L628 32V852L596 884H44L12 852V44Z"),TT=new Path2D("M12 72H18V595H12Z M314 12H488L486 18H312Z M622 112H628V543H622Z"),AT="M17 77V570L29 585 M316 17H485 M622 115V528L610 539 M44 12L12 44 M12 852L44 884 M596 884L628 852",ET=new Path2D(r2+"V884H12Z"),CT=new Path2D("M12 594H166L209 565H534L564 540H628V546H566L536 571H211L168 600H12Z"),RT=new Path2D("M14 14H316L290 72H14Z"),PT=new Path2D("M488 12H628V112H456Z"),IT=new Path2D("M506 17H621L605 70H490Z"),LT=new Path2D("M12 791H36L46 797H594L604 791H628V805H605L595 802H45L35 805H12Z"),DT=new Path2D("M300 821H336L340 825V853L336 857H304L300 853Z M304 825H336V853H304Z"),Xm=new Path2D("M60 88H580L590 98V546L580 556H60L50 546V98Z"),n2=new Path2D("M46 104V94L56 84H84L80 91H60L53 98V104Z M556 84H584L594 94V104H587V98L580 91H560Z M46 540H53V546L60 553H80L84 560H56L46 550Z M587 540H594V550L584 560H556L560 553H580L587 546Z"),o2=[[18,23],[627,13],[18,875],[622,875]],kT=[[0,"#596679"],[.29,"#8e9eaf"],[.49,"#c8d4e0"],[.56,"#9aa8ba"],[.74,"#728194"],[1,"#536073"]],FT=[[0,"#596679"],[.25,"#b6c5d4"],[.45,"#edf4fb"],[.51,"#c2cfdd"],[.76,"#8e9eaf"],[1,"#c8d4e0"]],UT=[[0,"#a8b6c8"],[.28,"#dde5ef"],[.56,"#bac6d6"],[.73,"#d5e0ec"],[1,"#95a5b9"]],i2={saber:"M-112 85L71 -100L112 -118L96 -74L-85 110ZM-90 50L-49 91",caster:"M0 -120L69 -24L0 33L-69 -24ZM0 33V116M-97 11L-72 60L-27 78M97 11L72 60L27 78",shielder:"M0 -116L102 -76L84 27L48 83L0 119L-48 83L-84 27L-102 -76ZM0 -84V81",ranger:"M-104 -76Q72 -85 89 101L8 5ZM-75 89L90 -77M42 -73L96 -84L85 -32",ex:"M0 -118L112 -13L0 119L-112 -13ZM-112 -13H112M0 -118L-38 -13L0 119L38 -13Z"};function Gn(t,e,n,i){t.strokeStyle=n,t.lineWidth=i,t.stroke(new Path2D(e))}function Ci(t,e,n,i,s,r){let a=t.createLinearGradient(e,n,i,s);for(let[o,l]of r)a.addColorStop(o,l);return a}function ks(t,e,n,i="nonzero"){t.fillStyle=n,t.fill(e,i)}var Wm=new Map;function l2(t,e,n,i=2.4){if(!Wm.has(i)){let a=[new Path2D,new Path2D],o=71243;for(let l=0;l<955;l+=i)o=Math.imul(o,1664525)+1013904223>>>0,a[o>>>8&1].rect((o>>>18)%930-270,l,65+(o>>>6)%520,.78);Wm.set(i,a)}let[s,r]=Wm.get(i);t.save(),t.transform(1,-.09,0,1,0,0),ks(t,s,n),ks(t,r,e),t.restore()}function s2(t,e,n,i,s="nonzero"){t.save(),t.clip(e,s),t.fillStyle=n,t.fillRect(0,0,640,896),t.globalAlpha=i,l2(t,"#e2f0ff","#182230"),t.restore()}function c2(t,e,n,i,s){t.beginPath(),t.arc(e,n,i,0,Math.PI*2),t.strokeStyle=s,t.lineWidth=1.05,t.stroke()}function Uu(t){let e=document.createElement("canvas");e.width=e.height=96;let n=e.getContext("2d"),i=n.createImageData(96,96),s=314159;for(let r=0;r<96;r++)for(let a=0;a<96;a++){s=Math.imul(s,1664525)+1013904223>>>0;let o=(r*96+a)*4,l=s>>>31?255:0;i.data[o]=i.data[o+1]=i.data[o+2]=l,i.data[o+3]=2+(s>>>26)*.19+((a+r)%8<2?3:0)}return n.putImageData(i,0,0),t.createPattern(e,"repeat")}function Bu(t,e,n,i,s){t.fillStyle=s,t.beginPath();for(let r=0;r<i;r+=7)for(let a=r%14?3.5:0;a<=640;a+=7){let o=1-Math.abs(r+.71*a-e)/n;if(o<=.04)continue;let l=2.1*Math.sqrt(o);t.moveTo(a+l,r),t.arc(a,r,l,0,Math.PI*2)}t.fill()}function BT(t,e,n){t.fillStyle="#2f333d",t.fill(new Path2D("M0 380L190 245H230L0 408Z M640 106L548 170H495L640 69Z")),Bu(t,518,95,608,"#626872"),Gn(t,"M32 134V463L51 482 M607 128V189 M607 405V485L587 505 M40 477L120 420 M533 177L601 129","#636a76",1),t.beginPath();for(let i=0;i<34;i++){let s=151+i*9;t.moveTo(32,s),t.lineTo(32+(i%5===0?12:4),s)}t.stroke(),t.save(),t.translate(607,204),t.rotate(Math.PI/2),t.font="600 13px Consolas, monospace",t.textAlign="left",t.fillStyle="#a2a8b1",t.fillText("ARCHIVE // UNIT-"+String(e.seriesId||1).padStart(2,"0"),0,0),t.restore();for(let[i,s]of[[32,120],[603,505],[100,500]])Gn(t,`M${i-7} ${s}h14 M${i} ${s-7}v14`,"#9298a3",1);t.globalAlpha=.58,t.fillStyle=n,t.fillRect(0,0,640,612)}function f2(t){t.save(),t.strokeStyle="#424751",t.lineWidth=1,t.strokeRect(3.5,3.5,633,889),t.strokeRect(6.5,6.5,627,883),Gn(t,"M259 39l9 -13 M267 39l9 -13 M275 39l9 -13","#454953",2.3),t.setLineDash([2,5]),Gn(t,"M18 606H165L210 576H533L565 552H622","#a2a6ad",1.2),t.restore()}function h2(t,e,n,i){if(n===1){t.fillStyle="#0c1016",t.fillRect(0,0,640,896),t.save(),$r(t),t.fillStyle=Ci(t,45,24,565,595,[[0,"#1c2531"],[1,"#10151d"]]),t.fillRect(0,0,640,600),t.fillStyle=Ci(t,155,145,380,570,[[0,"#738eab00"],[.42,"#738eab2b"],[.53,"#9ebbd834"],[1,"#738eab00"]]),t.fillRect(0,0,640,600),l2(t,"#bad1eb11","#05091037",3.6),t.save(),t.translate(247,284),t.scale(2.06,2.06),t.lineJoin="bevel";let r=i2[e.classId]||i2.ex;Gn(t,r,"#060a11a6",8),t.translate(-1,-1),Gn(t,r,"#a4bfd73d",6),t.restore(),Gn(t,"M35 116V93H57 M583 128H605V151 M35 558V580H57 M583 526H604V504","#8ca7bf9c",1.2),t.restore();return}let s=t.createLinearGradient(42,0,555,612);s.addColorStop(0,"#23262d"),s.addColorStop(1,"#16181e"),t.fillStyle=s,t.fillRect(0,0,640,896),t.save(),t.beginPath(),t.rect(0,0,640,601),t.clip(),BT(t,e,i),t.restore()}var NT="M0 601H167L210 572H535L565 547H640V805H0Z";function Ym(t,e){if(e===0){ks(t,new Path2D(NT),"#0b0b0c");return}t.save(),t.clip(ET),t.fillStyle=Ci(t,130,560,425,885,[[0,"#1a222d"],[.31,"#121720"],[1,"#0d1118"]]),t.fillRect(12,543,616,341),t.fillStyle="#05091035";for(let n=31;n<628;n+=37)t.fillRect(n,543,8,341);t.beginPath();for(let n=-190;n<850;n+=5)t.moveTo(n,543),t.lineTo(n-211,884);t.lineWidth=.8,t.strokeStyle="#bfcfe01a",t.stroke(),t.restore()}function $r(t){t.clip(Fu)}function u2(t){t.save(),$r(t),t.lineJoin="bevel",t.strokeStyle="#05080dc0",t.lineWidth=4,t.stroke(Fu),t.strokeStyle="#05080d58",t.lineWidth=12,t.stroke(Fu),t.restore()}function Nu(t,e,n){let i=n||Ci(t,20,0,606,865,kT),s=[[wT,i,"evenodd"],[CT,i],[LT,i],[DT,i,"evenodd"],[RT,n||Ci(t,21,19,304,65,UT)],[IT,n||Ci(t,490,67,621,16,FT)]];for(let[r,a,o]of s)n?ks(t,r,a,o):s2(t,r,a,.16,o);e&&(t.save(),$r(t),n?ks(t,n2,n):s2(t,n2,i,.16),t.restore())}function d2(t,e){t.save(),ks(t,TT,Ci(t,12,0,628,375,[[0,"#435063"],[.11,"#111923"],[.48,"#566579"],[1,"#1b2431"]])),ks(t,PT,Ci(t,480,14,606,112,[[0,"#394453"],[.42,"#101821"],[1,"#0b111a"]])),Gn(t,r2,"#070b10",11),Nu(t,e),Gn(t,"M44 12H608L628 32V852L596 884H44L12 852V44Z","#101720",1.6),Gn(t,"M3.5 23V873L23 892.5H617L636.5 873V23L617 3.5H23Z","#dbebfc66",1),ks(t,new Path2D("M488 77H626V93H482Z"),"#080c12"),Gn(t,"M483 93H626","#778697",1),Gn(t,"M478 72L493 29M482 72L493 41","#647388",1.1),Gn(t,"M513 23h21m-24 4h9 M586 63h14","#3d4c60",1.25),Gn(t,"M19 69H160m6 0h13",qm,2.4),t.font="900 46px Bahnschrift, Arial, sans-serif",t.textAlign="center",t.textBaseline="alphabetic",t.fillStyle="#f2f7fd",t.fillText("R",556.8,60),t.fillStyle="#10151d",t.fillText("R",556,59);for(let[n,i]of o2)c2(t,n,i,3.8,"#3b4858"),ks(t,new Path2D(`M${n-2.3} ${i-1.3}l2.3 -1.4 2.3 1.4v2.6l-2.3 1.4-2.3-1.4Z`),"#161e2a");Gn(t,"M279 889H361 M302 887V891 M311 887V891 M320 886V892 M329 887V891 M338 887V891","#364456",1.25),t.restore()}function Ec(t,e){t.save(),t.lineJoin="bevel",Gn(t,AT,e,1.5),Gn(t,"M22 14H316L290 72 M490 70L506 17H621 M605 70H568 M37 608H111L100 671H25Z",e,1.5),Gn(t,"M19 594H166L209 565H534L564 540H621 M37 792L46 797H594L603 792 M304 821H336L340 825",e,1.35),Gn(t,"M75 683.5H608 M320 810V819 M320 858V868 M289 891H351",e,1);for(let[n,i]of o2)c2(t,n,i,3.2,e);for(let n=0;n<8;n++){let i=537+n*8;Gn(t,`M${i} 678l-3 ${n%3?5:9}`,e,1.4)}t.restore()}function Cc(t,e,n=0){if(n===1){t.save(),$r(t),e.transparent?Ac(t,e,18,22,604,575,a2+2):(t.clip(Xm),Ac(t,e,50,88,540,468)),t.restore();return}e.transparent?Ac(t,e,0,19,640,597,10):Ac(t,e,58,92,524,490)}function p2(t){t.save(),$r(t),t.lineJoin="bevel",t.strokeStyle="#0a0f17",t.lineWidth=6,t.stroke(Xm),t.strokeStyle="#7f90a4",t.lineWidth=1.2,t.stroke(Xm),t.restore()}function m2(t,e,n){let i=t.getContext("2d");i.save(),i.scale(t.width/640,t.height/896),i.clearRect(0,0,640,896),i.fillStyle="#fff",n||(i.fill(new Path2D("M0 66H286L311 0H493L461 99H640V539H564L537 563H209L166 592H0Z")),i.globalCompositeOperation="destination-out",e?Cc(i,e):i.fillRect(166,230,304,177),i.globalCompositeOperation="source-over"),i.strokeStyle="#fff",i.lineWidth=7,i.strokeRect(3.5,3.5,633,889),i.restore()}function OT(t,e,n){!e||n||(Cc(t,e,1),t.globalCompositeOperation="source-in",t.fillStyle="#000",t.fillRect(0,0,640,896),t.globalCompositeOperation="source-over")}function Km(t,e,n,i=!1){let s=t.getContext("2d");s.save(),s.scale(t.width/640,t.height/896),s.clearRect(0,0,640,896);let r=!!(e&&!e.transparent);OT(s,e,n),i&&(s.globalCompositeOperation="destination-out"),ks(s,$m,"#0000ff","evenodd"),Nu(s,r,"#ff0000"),Ec(s,"#00ff00"),s.restore()}function g2(t,e,n,i){let s=580+n,r=e.getContext("2d");r.save(),r.setTransform(e.width/640,0,0,e.height/896,0,0),r.clearRect(0,0,640,896),r.drawImage(t,0,0,640,896),r.globalCompositeOperation="source-in";let a=Ci(r,s-92,315,s+90,223,[[0,"#eaf5ff00"],[.35,"#eaf5ff0a"],[.5,"#eff8ff3b"],[.57,"#eaf5ff18"],[1,"#eaf5ff00"]]);r.fillStyle=a,r.fillRect(0,0,640,896),r.globalCompositeOperation="source-over";let o=Ci(r,s-400,640,s+100,480,[[0,"#b8d7ff00"],[.53,"#b8d7ff08"],[1,"#b8d7ff00"]]);ks(r,$m,o,"evenodd");let l=Ci(r,s-385,310,s+82,170,[[0,"#dcf0ff00"],[.3,"#dcf0ff13"],[.52,"#eff8ff3d"],[.63,"#d6edff2a"],[1,"#dcf0ff00"]]);Nu(r,i,l);let c=Ci(r,s-380,310,s+20,108,[[0,"#65748719"],[.31,"#99a8bb44"],[.48,"#f4f8ffe6"],[.54,"#ccd6e175"],[.78,"#58647633"],[1,"#95a3b719"]]);Ec(r,c),r.restore()}var za;function v2(t,e,n,i=0,s=0,r=0){let a=!!(e&&!e.transparent),o=Math.round(i*320-s*190),l=.2+.8*Math.min(1,Math.hypot(i,s)/.32);if(!n){za??=document.createElement("canvas"),(za.width!==640||za.height!==896)&&(za.width=640,za.height=896);let h=za.getContext("2d");h.setTransform(1,0,0,1,0,0),h.clearRect(0,0,640,896),h.save(),$r(h),h.globalAlpha=l;let u=Ci(h,60+o,20,580+o,590,[[0,"#44ebff00"],[.22,"#66dcff12"],[.43,"#9b6bff25"],[.58,"#ff6ec72b"],[.74,"#ffe79b18"],[1,"#44ebff00"]]);if(h.fillStyle=u,h.fillRect(0,0,640,610),h.restore(),e){h.save(),h.globalCompositeOperation="destination-out",h.globalAlpha=.65,Cc(h,e,1),h.globalAlpha=1;let d=h.createRadialGradient(320,225,25,320,225,125);d.addColorStop(0,"#000000d9"),d.addColorStop(1,"#00000000"),h.fillStyle=d,h.fillRect(160,60,320,330),h.restore()}t.save(),t.globalCompositeOperation="screen",t.drawImage(za,0,0,640,896),t.restore()}t.save(),t.globalCompositeOperation="screen",t.globalAlpha=l;let c=Ci(t,30+o,20,610+o,870,[[0,"#4be9ff00"],[.24,"#63cfff22"],[.44,"#9e75ff46"],[.59,"#ff81ca4a"],[.74,"#ffe6a02c"],[1,"#58f2ff00"]]);Nu(t,a,c);let f=Ci(t,40+o*.7,860,600+o*.7,40,[[0,"#62f5ff44"],[.33,"#ff77cf44"],[.66,"#ffe97d44"],[1,"#9d74ff44"]]);Ec(t,f),t.restore()}var zT=25.6.toFixed(1),Ou=`
vec3 archiveFoil(vec3 ink, vec2 uv, vec2 tilt, float coverage, float strength) {
  vec2 paper = uv * vec2(1.,1.4);
  vec2 grid = vec2(paper.x + paper.y, paper.x - paper.y) * ${zT};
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
`;function zu(t,e,n,i=!1){t.save();let s=320+(e*.93-n*.46)*640/.81,r=[[0,"#ff66c44c"],[.2,"#ffe45e50"],[.42,"#5effcb50"],[.64,"#48d9ff50"],[.84,"#ad75ff50"],[1,"#ff66c44c"]],a=t.createLinearGradient(s-260,720,s+260,180);for(let[f,h]of r)a.addColorStop(f,h.slice(0,7)+(i?"0e":"16"));t.fillStyle=a,t.fillRect(0,0,640,896);let o=t.createLinearGradient(s-210,610,s+210,270);for(let[f,h]of r)o.addColorStop(f,h);t.globalAlpha*=i?.45:.82,t.strokeStyle=o,t.lineWidth=1.5,t.beginPath();for(let f=-900;f<1550;f+=25)t.moveTo(f,0),t.lineTo(f+896,896);t.stroke();let l=t.createLinearGradient(s+210,610,s-210,270);for(let[f,h]of r)l.addColorStop(f,h);t.strokeStyle=l,t.beginPath();for(let f=-900;f<1550;f+=25)t.moveTo(f,0),t.lineTo(f-896,896);t.stroke();let c=["#ff77d6","#ffe768","#5ff5ff","#c28fff"];for(let f=0;f<55;f++){let h=(f*281+37)%640,u=(f*157+f*f*3+19)%896,d=(h/640-.5)*.81+(.5-u/896)*.62-e*.93+n*.46,p=Math.exp(-d*d/.09);if(p<.08)continue;t.save(),t.globalAlpha*=.18+.34*p,t.fillStyle=c[f%c.length];let g=1.5+f%5*.48;t.beginPath(),t.moveTo(h,u-g*1.6),t.lineTo(h+g*.3,u-g*.3),t.lineTo(h+g,u),t.lineTo(h+g*.3,u+g*.3),t.lineTo(h,u+g*1.6),t.lineTo(h-g*.3,u+g*.3),t.lineTo(h-g,u),t.lineTo(h-g*.3,u-g*.3),t.closePath(),t.fill(),t.restore()}t.restore()}var un=640,xn=896,Yr=[[126,446,234,307,372,307,344,342,253,342,180,436,232,436,300,350,350,350,264,460,140,460],[285,516,375,400,501,400,516,416,407,557,269,557,296,522,387,522,463,424,409,424,336,516],[198,490,212,472,427,374,414,392]],Wu=[38,94,94,38,525,38,602,115,602,790,535,858,116,858,38,780];function Jt(t,e,n,i,s=1){t.beginPath(),t.moveTo(e[0],e[1]);for(let r=2;r<e.length;r+=2)t.lineTo(e[r],e[r+1]);t.closePath(),n&&(t.fillStyle=n,t.fill()),i&&(t.strokeStyle=i,t.lineWidth=s,t.stroke())}function Ri(t,e,n,i=1){if(n){t.beginPath(),t.moveTo(e[0],e[1]);for(let s=2;s<e.length;s+=2)t.lineTo(e[s],e[s+1]);t.lineWidth=i,t.strokeStyle=n,t.stroke()}}function _2(t,e){t.save();for(let[n,i]of[[44,45],[596,45],[44,851],[596,851]])t.strokeStyle=e,t.lineWidth=1.5,t.beginPath(),t.arc(n,i,7,0,2*Math.PI),t.stroke(),Ri(t,[n-13,i,n+13,i],e),Ri(t,[n,i-13,n,i+13],e);t.restore()}function VT(t){return[58+t,308,58+t,202+t,135+t,125+t,301+t,125+t,329+t,97+t]}var Vi=[["#20262b","#2c343b","#424a50","#586269"],["#29323b","#43515b","#667480","#96a7b1"],["#5b6575","#9da5b2","#dce3ee","#ffffff"],["#100d18",on.valley,on.face,on.peak],["#6d7892","#adb7c9","#e2e6ed","#fffdf6"]],HT=[["#30363d","#151a20","#222930","#101419"],["#202020","#1b1b1b","#161616","#101010"],["#1a122b","#0d0916","#181124","#100c18"],["#dfe5ef","#dbe1ec","#cdd5e4","#bcc7da"]],x2=[.8,.84,.6,.49,.39];function Kr(t,e){t.translate(320,434),t.scale(x2[e],x2[e]),t.translate(-320,-434)}function Zr(t,e,n){if(e===2)return;let[i,s,r,a]=n;if(e===3){for(let o of[-1,1]){t.save(),t.translate(320,0),t.scale(o,1),Jt(t,[10,178,174,231,238,303,204,408,181,355,207,308,152,255,10,208],s,r,2),Jt(t,[15,180,175,232,235,302,218,305,164,249,15,198],r),Jt(t,[175,240,222,294,203,295,164,250],a),Jt(t,[220,438,195,560,135,618,8,707,36,649,149,557,181,494],s,r,2),Jt(t,[195,554,188,573,12,707,73,638],r),Ri(t,[228,434,206,560,135,631,13,716],a,2.5);for(let l=0;l<4;l++){let c=125+10*l,f=270+l*4;Ri(t,[c,f,c+7,f+11],a,2)}t.restore()}return}for(let o of[-1,1]){t.save(),t.translate(320,0),t.scale(o,1),Jt(t,[0,95,107,263,62,333,0,257],o>0?r:s,r,2),Jt(t,[0,95,63,333,0,257],o>0?s:i),Jt(t,[117,258,228,417,146,502,97,414,65,338],o>0?i:s,r,2),Jt(t,[117,258,227,417,188,430,158,361],r),Jt(t,[193,445,232,425,104,633,67,599],s,r,2),Jt(t,[98,639,0,785,0,598,56,560],o>0?s:r,r,2),Jt(t,[65,607,0,785,6,660],o>0?i:s),Jt(t,[188,268,273,379,247,396,218,329],s,r,2),Jt(t,[231,525,253,495,210,595,175,627],s,r,1.5),Ri(t,[0,95,106,263,164,340],a,3),Ri(t,[228,431,103,636,0,785],a,2);for(let l=1;l<8;l++){let c=10*l;Ri(t,[1,111+c*1.5,c*.65,212+c],r,1.1)}t.restore()}}function M2(t,e=0,n=0){let i=t.createRadialGradient(320-e*48,434-n*48,12,320,434,300);i.addColorStop(0,"#b2bdd4"),i.addColorStop(1,"#cbd4e4"),Xu(t,4,i),t.save(),t.clip();for(let[s,r]of[[21,"#4351720b"],[12,"#43517213"],[5,"#43517220"]])t.strokeStyle=r,t.lineWidth=s,t.stroke();t.restore()}function jm(t,e,n=0,i=0){Jt(t,Wu,null,e||"#606875",2.4),t.save(),t.translate(320,448),t.scale(.974,.981),t.translate(-320,-448),Jt(t,Wu,null,e||"#424955",1.4),t.restore(),_2(t,e||"#8a929d"),t.save(),Kr(t,0);for(let[s,r]of Yr.entries())e||(t.save(),t.translate(-1.1+n*1.6,-1.8-i*1.6),Jt(t,r,"#0d1015","#14171c",2),t.restore()),Jt(t,r,e||["#838d9c","#78828f","#8a93a2"][s]);t.restore(),t.textAlign="center",t.textBaseline="alphabetic",t.font="600 17px Consolas, monospace",t.fillStyle=e||"#a1a8b3",t.fillText("N // STANDARD ARCHIVE",320,788);for(let s=0;s<29;s++)t.fillRect(265+s*3.8,801,s%3===0?2.2:1.1,s%5===0?12:8)}function Jo(t,e,n){if(!e)return jm(t,n);Jt(t,Wu,null,n,e?2.5:2),_2(t,n),t.save(),Kr(t,e);for(let i of Yr)Jt(t,i,n);t.restore(),t.textAlign="center",t.textBaseline="alphabetic",t.font="600 15px Consolas, monospace",t.fillStyle=n,t.fillText("R // TITANIUM EDITION",320,806)}function GT(t,e){if(!e){t.fillStyle="#1b1e24",t.fillRect(0,0,un,xn),Jt(t,[0,0,478,0,0,335],"#262a33"),Jt(t,[640,466,640,896,68,896],"#262a33"),Bu(t,321,42,338,"#464d58"),Bu(t,924,46,896,"#383e49");for(let s=0;s<5;s++){let r=109+s*11;Ri(t,[r,78,r+10,63],"#737c89",3),Ri(t,[665-r,764,655-r,779],"#737c89",3)}t.save(),t.globalAlpha=.58,t.fillStyle=Uu(t),t.fillRect(0,0,un,xn),t.restore(),jm(t);return}let n=t.createLinearGradient(32,32,586,850);if(n.addColorStop(0,"#232a35"),n.addColorStop(1,"#151a22"),t.fillStyle=n,t.fillRect(0,0,un,xn),e){t.save(),t.transform(1,-.09,0,1,0,0);let s=71243;for(let r=0;r<960;r+=1.7){s=Math.imul(s,1664525)+1013904223>>>0;let a=(s>>>18)%930-270;t.fillStyle=s&256?"#d0e0f415":"#03060b4d",t.fillRect(a,r,65+(s>>>6)%520,.78)}t.restore()}t.save(),t.translate(.8,1.1),Jo(t,e,"#090e14"),t.translate(-1.6,-2.2),Jo(t,e,"#4f5d6e"),t.restore();let i=t.createLinearGradient(142,190,498,640);for(let[s,r]of[[0,"#596679"],[.37,"#8e9eaf"],[.5,"#c1ccd8"],[.64,"#728194"],[1,"#536073"]])i.addColorStop(s,r);Jo(t,e,i)}function b2(t,e){if(t.save(),e<2){GT(t,e),t.restore();return}let n=e===2||e===4?t.createRadialGradient(320,420,16,320,448,547):t.createLinearGradient(30,0,585,xn),i=HT[Math.max(0,e-1)];n.addColorStop(0,i[0]),n.addColorStop(.28,i[1]),n.addColorStop(.65,i[2]),n.addColorStop(1,i[3]),t.fillStyle=n,t.fillRect(0,0,un,xn),t.save(),e===4?Nm(t):(Du(t,e),e===2&&Zv(t)),t.restore(),Zr(t,e,Vi[e]),e===4&&M2(t),Zm(t,e),t.restore()}function Zm(t,e){let n=e>=2;t.save(),Kr(t,e);let i=t.createLinearGradient(110,270,477,578);i.addColorStop(0,n?Vi[e][2]:"#56606a"),i.addColorStop(.35,n?Vi[e][0]:"#323b44"),i.addColorStop(.52,n?Vi[e][3]:Vi[e][2]),i.addColorStop(.7,n?Vi[e][1]:"#38414b"),i.addColorStop(1,n?Vi[e][0]:"#252d35");for(let r of Yr)t.save(),t.translate(1.5,4),Jt(t,r,n?Vi[e][0]:"#090c10",n?Vi[e][0]:"#0e1318",2),t.restore(),Jt(t,r,i,Vi[e][2],1.7);let s=n?Vi[e][3]:e===1?"#798590":"#565f69";Ri(t,[126,446,234,307,370,307],s,2.5),Ri(t,[516,416,407,557,271,557],s,2),e>=2&&(Ri(t,[218,326,234,307,279,307],e===2?Vi[2][3]:e===4?"#efdfc9":on.peak,2),Ri(t,[449,502,407,557,375,557],e===2?Vi[2][2]:e===4?"#c8d8e8":on.face,1.5)),t.restore()}function Xu(t,e,n){e===3?Jt(t,[320,207,466,259,522,315,492,493,463,555,320,662,177,555,148,493,118,315,174,259],n):e===4&&Jt(t,[320,137,523,434,320,731,117,434],n)}function S2(t){let e=t===3?1536:768,n=Math.round(e*xn/un),i=document.createElement("canvas");i.width=e,i.height=n;let s=i.getContext("2d",{willReadFrequently:!0,alpha:!1});s.scale(e/un,n/xn);let r=new Uint8Array(e*n*4);function a(o,l){s.fillStyle="#000",s.fillRect(0,0,un,xn),l();let c=s.getImageData(0,0,e,n).data;for(let f=0;f<c.length;f+=4)r[f+o]=c[f]}return a(0,()=>{if(t<2)return Jo(s,t,"#fff");t!==2&&t!==3&&Jt(s,Wu,null,"#767676",3),Zr(s,t,["#383838","#666666","#979797","#b4b4b4"]),s.save(),Kr(s,t);for(let o of Yr)Jt(s,o,"#fff","#eee",1.7);s.restore()}),t===4&&(a(1,()=>Ri(s,VT(0),"#fff",1.3)),a(2,()=>{s.save(),Kr(s,4);for(let o of Yr)Jt(s,o,"#fff");s.restore()})),t===3&&a(2,()=>{let o=s.createLinearGradient(30,200,610,695);for(let[l,c]of[[0,"#acacac"],[.42,"#565656"],[.67,"#484848"],[1,"#a0a0a0"]])o.addColorStop(l,c);s.fillStyle=o,s.fillRect(0,0,un,xn),Zr(s,t,["#666","#888","#bdbdbd","#aaa"])}),t>=3&&a(3,()=>Xu(s,t,"#fff")),{data:r,width:e,height:n}}function w2(t){let e=document.createElement("canvas");e.width=t===3?1280:960,e.height=e.width*xn/un;let n=e.getContext("2d",{willReadFrequently:!0});n.scale(e.width/un,e.height/xn),Du(n,t,!0),n.globalCompositeOperation="destination-out",Zr(n,t,["#fff","#fff","#fff","#fff"]),t===3?Xu(n,t,"#fff"):(n.beginPath(),n.arc(320,434,199,0,2*Math.PI),n.fillStyle="#fff",n.fill());let{data:i,width:s,height:r}=n.getImageData(0,0,e.width,e.height);return{data:new Uint8Array(i.buffer),width:s,height:r}}function T2(){let t=document.createElement("canvas");t.width=960,t.height=1344;let e=t.getContext("2d",{willReadFrequently:!0});e.scale(t.width/un,t.height/xn),Nm(e,!0),e.globalCompositeOperation="destination-out",Zr(e,4,["#fff","#fff","#fff","#fff"]),Jt(e,[320,124,533,434,320,744,107,434],"#fff");let{data:n,width:i,height:s}=e.getImageData(0,0,t.width,t.height);return{data:new Uint8Array(n.buffer),width:i,height:s}}var Vu,Hu;function WT(t,e,n,i){if(!Vu){Vu=new Path2D,Hu=new Path2D;let c=293,f=()=>(c=Math.imul(c,1664525)+1013904223>>>0)/4294967296;for(let h=0;h<xn;h+=6)for(let u=0;u<un;u+=6){if(f()<.4)continue;let d=u+f()*5,p=h+f()*5;Vu.rect(d,p,.48+f()*.42,.65)}for(let h=-un;h<xn+un;h+=3.4)Hu.moveTo(0,h),Hu.lineTo(un,h+un*.66)}t.save(),t.beginPath(),t.rect(0,0,un,xn),t.moveTo(320,95),t.lineTo(548,417),t.lineTo(320,785),t.lineTo(92,417),t.closePath(),t.clip("evenodd");let s=.72/un,r=-.68/xn,a=s*s+r*r,o=.02+.85*e-.38*n+.1*Math.sin(i*.65),l=t.createLinearGradient((o-.54)*s/a,(o-.54)*r/a,(o+.54)*s/a,(o+.54)*r/a);for(let c=0;c<=24;c++){let f=(c/24-.5)*1.08,h=.1*Math.exp(-((f/.22)**2))+.08*Math.exp(-(((f+.027)/.085)**2));l.addColorStop(c/24,"rgba("+(f<0?"210,219,235":"184,196,216")+","+h+")")}t.fillStyle=l,t.fillRect(0,0,un,xn),t.strokeStyle=l,t.lineWidth=.5,t.stroke(Hu),t.fill(Vu),t.restore()}function XT(t,e,n,i){t.save();for(let[s,r,a]of Fm){let o=.71*(s/un-r/xn),l=o-.76*e+.43*n-.085*Math.sin(i*.57),c=o-.86*e+.46*n-.065*Math.sin(i*.51),h=Math.max(Math.exp(-((c/.088)**2)),Math.exp(-(((l+.037)/.095)**2)),.79*Math.exp(-(((l-.208)/.059)**2)))**3*(.44+.56*Math.min(1,Math.hypot(e,n)*3));if(!(h<.02)){t.save(),t.translate(s,r);for(let[u,d,p]of[[0,a,h],[Math.PI/4,a*.42,h*.45]])t.save(),t.rotate(u),t.globalAlpha=p,Jt(t,[0,-d,.65,-.65,d,0,.65,.65,0,d,-.65,.65,-d,0,-.65,-.65],"#fffffc"),t.restore();t.restore()}}t.restore()}var Rc,y2=["#5d5082","#4a6375","#725277"];function qT(t,e,n,i,s=!1){if(!Rc){Rc=Array.from({length:16},()=>new Path2D);let o=21973,l=()=>(o=Math.imul(o,1664525)+1013904223>>>0)/4294967296,c=Array.from({length:17},(f,h)=>Array.from({length:13},(u,d)=>[(d-1+l()*.63)*64,(h-1+l()*.63)*64]));for(let f=1;f<c.length;f++)for(let h=1;h<c[f].length;h++){let u=Rc[Math.floor(l()*Rc.length)];u.moveTo(...c[f-1][h-1]),u.lineTo(...c[f-1][h]),u.lineTo(...c[f][h]),u.lineTo(...c[f][h-1]),u.closePath()}}let r=Math.min(1,Math.hypot(e,n)*3),a=.5+.5*Math.cos(i*.59);t.save();for(let[o,l]of Rc.entries()){let c=.5+.5*Math.cos(o*Math.PI/8+e*4.8+n*3.2+(s?i*.35:0));s?(t.fillStyle=y2[o%y2.length],t.globalAlpha=.032+.055*c+(.04*a+.18*r)*c**6):(t.fillStyle="#4a257a",t.globalAlpha=.018+.038*c+(.06*a+.57*r)*c**15),t.fill(l)}t.restore()}function Gu(t,e,n,i,s,r,a){let o=i*.9+s*.45,l=2*Math.PI;if(n===4)WT(t,i,s,r),qv(t,i,s,r,a);else if(n>=2){if(n===3&&(qT(t,i,s,r,a),a)){let c=t.createLinearGradient(0,0,un,xn);c.addColorStop(0,"rgba(170,225,255,0)"),c.addColorStop(.45,"rgba(205,190,255,.045)"),c.addColorStop(.6,"rgba(245,215,190,.045)"),c.addColorStop(1,"rgba(170,225,255,0)"),t.save(),t.globalCompositeOperation="screen",t.fillStyle=c,t.fillRect(0,0,un,xn),t.restore()}if($v(t,n,i,s,r),n===3){let c=o*410+16*Math.sin(r*.56),f=t.createLinearGradient(90+c,315,423+c,531);for(let[h,u]of[[0,on.valley],[.35,on.face],[.49,on.peak],[.66,on.valley],[1,on.face]])f.addColorStop(h,u);if(Zr(t,n,[Vi[n][0],f,on.face,on.peak]),a){t.save(),t.globalCompositeOperation="screen";let h=t.createLinearGradient(90+c,315,423+c,531);for(let[u,d]of[[0,"rgba(180,235,255,.09)"],[.5,"rgba(235,205,255,.11)"],[1,"rgba(255,230,190,.08)"]])h.addColorStop(u,d);Zr(t,n,[null,h,h,h]),t.restore()}}if(n===2){jv(t,i,s,r,a?1:0),Zm(t,n);let c=320+i*440-s*210,f=t.createLinearGradient(c-85,445,c+85,484);f.addColorStop(0,"transparent"),f.addColorStop(.48,"#f5f7fb9c"),f.addColorStop(1,"transparent"),t.save(),Kr(t,n);for(let h of Yr)Jt(t,h,f);t.restore()}}if(n>=3){if(n===4){let c=i*105+s*70+38*Math.sin(r*.39),f=t.createLinearGradient(248+c,486,391+c,385);f.addColorStop(0,Ei(0,0)),f.addColorStop(.4,Ei(.14+i*.9,.87)),f.addColorStop(.62,Ei(.47+i*.9,.7)),f.addColorStop(1,Ei(0,0)),Zr(t,n,[null,f,f,f])}if(t.save(),n===4?M2(t,i,s):Xu(t,n,"#15101e"),t.clip(),n===3&&a){t.save(),t.globalCompositeOperation="screen";let c=t.createRadialGradient(320-i*32,434-s*32,20,320,434,205);c.addColorStop(0,"rgba(160,220,255,.065)"),c.addColorStop(.55,"rgba(195,155,255,.075)"),c.addColorStop(1,"rgba(245,215,180,0)"),t.fillStyle=c,t.fillRect(90,190,460,490),t.restore();let f=t.createLinearGradient(117,137,523,731);f.addColorStop(0,"rgba(170,225,255,.14)"),f.addColorStop(.5,"rgba(205,175,255,.16)"),f.addColorStop(1,"rgba(245,220,180,.14)"),t.strokeStyle=f,t.lineWidth=5,t.stroke()}if(t.translate(320,434),n===4)for(let c=0;c<4;c++){let f=(c/4+r*.2)%1,h=28+f*257;t.save(),t.translate(-i*(1-f)*54,-s*(1-f)*54),t.globalAlpha=.84*Math.sin(Math.PI*f);let u=f>.55?"#ffffff":"#ebd8ff";Jt(t,[0,-h,h*.69,0,0,h,-h*.69,0],null,u,1.8),t.restore()}for(let[c,f,h]of[[134,.29,n===3?on.face:"#f8fbff"],[103,-.37,n===3?"#57455e":"#fffaf3"]]){t.save(),t.translate(-i*c*.13,-s*c*.13),t.rotate(r*f),n===4&&(t.globalAlpha=.88),t.strokeStyle=h,t.lineWidth=n===4?1.35:.95,t.setLineDash([9,6]),t.beginPath(),t.arc(0,0,c,0,l),t.stroke(),t.setLineDash([]);for(let u=0;u<48;u++)Ri(t,[0,c+6,0,c+(u%4===0?15:10)],h,n===3?1.15:1.9),t.rotate(l/48);(n===4||a)&&(n===4?t.strokeStyle=c>110?"#b4f4ff":"#e1ccff":t.strokeStyle=c>110?"#66f0ff":"#ff92dd",t.lineWidth=n===4?2.3:2.6,t.beginPath(),t.arc(0,0,c,r*.55+c,r*.55+c+.45),t.stroke()),t.restore()}if(n===4){t.save(),t.filter="blur("+Math.max(.7,e/un*3.6)+"px)",t.translate(-320+2.5-i*42,-421+s*42),Kr(t,4);for(let c of Yr)Jt(t,c,"#44547155");t.restore()}if(t.restore(),Zm(t,n),n===4){let c=i*115+36*Math.sin(r*.57),f=t.createLinearGradient(230+c,474,394+c,389),h=Ei(0,0);f.addColorStop(0,h),f.addColorStop(.45,Ei(r*.1+i,.76)),f.addColorStop(1,h),t.save(),Kr(t,n);for(let u of Yr)Jt(t,u,f);t.restore(),XT(t,i,s,r)}}}function Jm(t,e,n,i,s,r,a=0,o=0){t.save(),t.translate(-e/2,-n/2),t.scale(e/un,n/xn),t.beginPath(),t.rect(0,0,un,xn),t.clip();let l=s*.9+r*.45;if(i<2){if(i===0)o>0&&(t.save(),vi(t,un,xn,o),zu(t,-s,r,!0),t.restore()),jm(t,null,s,r);else{let c=395+l*640,f=t.createLinearGradient(300,c-202,328,c+198);for(let[u,d]of[[0,"#afc6e000"],[.5,"#afc6e020"],[1,"#afc6e000"]])f.addColorStop(u,d);t.fillStyle=f,t.fillRect(0,0,un,xn);let h=t.createLinearGradient(94+l*490,364,542+l*490,203);for(let[u,d]of[[0,"#607186"],[.27,"#8f9fb0"],[.48,"#f4f8ff"],[.57,"#cbd7e3"],[.81,"#66778b"],[1,"#8594a4"]])h.addColorStop(u,d);if(Jo(t,i,h),o>0){t.save(),vi(t,un,xn,o),t.globalCompositeOperation="screen";let u=.2+.8*Math.min(1,Math.hypot(s,r)/.32),d=l*490,p=t.createLinearGradient(65+d,90,575+d,790);for(let[g,v]of[[0,"#62dfff00"],[.22,"#62dfff24"],[.43,"#a27bff38"],[.59,"#ff91cf3b"],[.76,"#ffe9ab24"],[1,"#62dfff00"]])p.addColorStop(g,v);t.globalAlpha=u*.48,t.fillStyle=p,t.fillRect(0,0,un,xn),t.globalAlpha=u,Jo(t,i,p),t.restore()}}t.restore();return}o<=0?Gu(t,e,i,s,r,a,!1):o>=1?Gu(t,e,i,s,r,a,!0):(Gu(t,e,i,s,r,a,!1),t.save(),vi(t,un,xn,o),Gu(t,e,i,s,r,a,!0),t.restore()),t.restore()}var s0=.785,E2=.412,js=.568,Qo=.126,C2=.17,qu=86,el=.69,$u=-.18,Pc=.08,Fs=640,Va=896,t0=6,Yu=14,_r=20,Ha="#38eadc",R2=Yu+2,P2=`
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
  vec2 corner = (.5 - abs(p - .5)) * vec2(${Fs}.0,${Va}.0);
  // Distances to the two sides and their miter, in master-print pixels.
  float miter = (corner.x + corner.y - ${_r}.0) * .5;
  float edge = min(min(corner.x, corner.y), miter);
  float outerRail = engravedLine((edge - ${t0}.0) / ${Fs}.0,.00135);
  float innerRail = engravedLine((edge - ${Yu}.0) / ${Fs}.0,.00085);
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
  vec2 hub = vec2(${s0},1.0 - ${E2});
  vec2 q = (uv - hub) * vec2(1.0, 1.4);
  q.x -= q.y * ${C2};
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
  float stripCoord = uv.x - uv.y * ${el};
  float swath = smoothstep(${$u}, ${$u+.008}, stripCoord) * (1.0 - smoothstep(${Pc-.008}, ${Pc}, stripCoord));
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
  float die = 1.0 - smoothstep(${js-.004}, ${js}, r);
  float cutTrack = smoothstep(${Qo}, ${Qo+.004}, r) * die;
  float groove = grooveLine(r * ${qu}.0 + 0.10 * sin(a * 4.0 + registerPhase), 0.12);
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
  float labelEdge = engravedLine(r - ${Qo}, 0.0017) + engravedLine(r - 0.113, 0.0009);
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
    float foundation=cutTrack*diffraction*(.31+.47*groove)*(1.-smoothstep(.52,${js},r));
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
`;function I2(t,e,n){t.translate(e*s0,n*E2),t.transform(1,0,-C2,1,0,0),t.scale(e,-e)}function Qm(t,e,n,i){t.strokeStyle=n,t.lineWidth=i,t.beginPath(),t.arc(0,0,e,0,Math.PI*2),t.stroke()}function n0(t,e,n,i){t.moveTo((i+el)*e,0),t.lineTo(i*e,n)}function i0(t,e,n){t.beginPath(),n0(t,e,n,$u),t.lineTo(Pc*e,n),t.lineTo((Pc+el)*e,0),t.closePath()}function $T(t,e,n){let i=e*(1-s0),s=e/Fs;t.strokeStyle="#c3d6e575",t.lineWidth=s,t.beginPath();for(let r of[n*.27,n*.7]){t.moveTo(i-8*s,r),t.lineTo(i+8*s,r),t.moveTo(i,r-8*s),t.lineTo(i,r+8*s);for(let a of[-28,-22,-16,16,22,28])t.moveTo(i-3*s,r+a*s),t.lineTo(i+3*s,r+a*s)}t.stroke()}function L2(t){let e=t.slice(1).match(/../g).map(i=>parseInt(i,16)),n=220/Math.max(96,...e);return"#"+e.map(i=>Math.round(i*n).toString(16).padStart(2,"0")).join("")}function D2(t,e,n,i,s){let r=s%113,a=r%11*.27,o=e/Fs,l=L2(i);t.save();let c=t.createLinearGradient(e*.9,0,0,n);c.addColorStop(0,"#262e39"),c.addColorStop(1,"#181e27"),t.fillStyle=c,t.fillRect(0,0,e,n),t.strokeStyle="#d8edff18",t.lineWidth=.65*o,t.beginPath();for(let h=-e*.14;h<n;h+=3.2*o)t.moveTo(0,h),t.lineTo(e,h+e*.14);t.stroke(),i0(t,e,n),t.fillStyle=l+"4d",t.fill(),t.save(),t.clip(),t.strokeStyle="#e8f3fa2f",t.lineWidth=1.2*o,t.beginPath();for(let h=0;h<n+e;h+=22*o)t.moveTo(0,h),t.lineTo(e,h-e*.92);t.stroke(),t.restore();for(let[h,u,d]of[[.006,"#e8f3fa7a",1.7],[-.002,l+"86",1.2]])t.strokeStyle=u,t.lineWidth=d*o,t.beginPath(),n0(t,e,n,$u+h),n0(t,e,n,Pc-h),t.stroke();$T(t,e,n),I2(t,e,n);let f=t.createLinearGradient(-js,-js,js,js);f.addColorStop(0,"#3b4654"),f.addColorStop(.47,"#596978"),f.addColorStop(1,"#343e4b"),t.fillStyle=f,t.beginPath(),t.arc(0,0,js,0,Math.PI*2),t.fill(),t.fillStyle=l+"78",t.fill();for(let h=Math.ceil(Qo*qu);h<js*qu;h++)Qm(t,h/qu,h%5===0?"#d5e5ed41":l+"4c",.0018);Qm(t,.0715,"#9fb2c466",.027);for(let[h,u]of[[.058,.0027],[.085,.0018],[.113,.0017],[Qo,.0028],[.539,.0025],[.552,.002]])Qm(t,h,"#e8f3fa92",u);for(let h of[-1,1]){t.beginPath();for(let u=0;u<=360;u++){let d=Math.PI*u/180,p=.477+.008*Math.sin(d*5+a)+h*.021*Math.sin(d*16+a+(h>0?0:.34)),g=p*Math.cos(d),v=p*Math.sin(d);u===0?t.moveTo(g,v):t.lineTo(g,v)}t.strokeStyle=h>0?"#e8f3faaa":Ha+"82",t.lineWidth=.002,t.stroke()}t.beginPath();for(let h=0;h<96;h++){if((h/32+a*.17)%1<.33)continue;let u=Math.PI*2*h/96-Math.PI,d=h%8===0?.596:.587;t.moveTo(Math.cos(u)*.577,Math.sin(u)*.577),t.lineTo(Math.cos(u)*d,Math.sin(u)*d)}t.strokeStyle="#dae4e5a6",t.lineWidth=.0025,t.stroke(),t.restore()}function r0(t,e,n,i,s,r,a,o=!1){let l=s%113,c=L2(i);if(o){t.save(),i0(t,e,n),t.clip();let h=t.createLinearGradient(0,n,e,0);h.addColorStop(0,"#4beeff2e"),h.addColorStop(.32,"#aa75ff36"),h.addColorStop(.66,"#ff6bc938"),h.addColorStop(1,"#ffe66d30"),t.fillStyle=h,t.fillRect(0,0,e,n),t.restore()}else{let h=-.05+Math.max(-.1,Math.min(.1,r*.34-a*.2)),u=[1/e,el/n],d=u[0]**2+u[1]**2,p=(h+el-.078)/d,g=(h+el+.078)/d,v=t.createLinearGradient(p*u[0],p*u[1],g*u[0],g*u[1]);v.addColorStop(0,c+"00"),v.addColorStop(.32,c+"29"),v.addColorStop(.5,"#e8f3fa44"),v.addColorStop(.68,c+"29"),v.addColorStop(1,c+"00"),t.save(),i0(t,e,n),t.clip(),t.fillStyle=v,t.globalAlpha*=.46+.54*Math.min(1,Math.hypot(r,a)),t.fillRect(0,0,e,n),t.restore()}t.save(),I2(t,e,n);let f=.67+l%11*.27*.19+r*1.48-a*.97;if(t.beginPath(),t.arc(0,0,js,0,Math.PI*2),t.arc(0,0,Qo,0,Math.PI*2,!0),o){let h=t.createConicGradient(f-.54,0,0),u=[[0,"#cb84ff00"],[.035,"#d592fdc2"],[.07,"#5ef4ffdc"],[.11,"#a6ffb8c8"],[.15,"#ffe36ec8"],[.19,"#ff72c9b8"],[.235,"#fd9ad300"]];for(let d of[0,.5])for(let[p,g]of u)h.addColorStop(d+p,g);h.addColorStop(1,"#cb84ff00"),t.fillStyle=h}else{let h=t.createConicGradient(f,0,0);for(let u of[0,.5])for(let[d,p]of[[0,"#e8f3fa91"],[.024,"#c3d9ea66"],[.075,c+"76"],[.14,c+"2a"],[.25,c+"00"],[.36,c+"2a"],[.425,c+"76"],[.476,"#c3d9ea66"]])h.addColorStop(u+d,p);h.addColorStop(1,"#e8f3fa91"),t.fillStyle=h}t.fill("evenodd"),t.restore()}function e0(t){let e=new Path2D,n=t,i=Fs-t,s=t,r=Va-t;return e.moveTo(n+_r,s),e.lineTo(i-_r,s),e.lineTo(i,s+_r),e.lineTo(i,r-_r),e.lineTo(i-_r,r),e.lineTo(n+_r,r),e.lineTo(n,r-_r),e.lineTo(n,s+_r),e.closePath(),e}var A2;function k2(t,e,n,i=0,s=0,r=0,a=!1,o=1){A2??=[e0(t0),e0((t0+Yu)/2),e0(Yu)];let[l,c,f]=A2;t.save(),t.scale(e/Fs,n/Va),t.lineJoin="round",t.strokeStyle="#111821cc",t.lineWidth=8,t.stroke(c);let h=.38+Math.max(-.25,Math.min(.25,i*.37-s*.22)),u=t.createLinearGradient(0,Va,Fs,0);u.addColorStop(0,"#8094a6"),u.addColorStop(h,"#e8f3fa"),u.addColorStop(1,"#9fb2c4"),t.strokeStyle=u,t.lineWidth=1.7,t.stroke(l),t.lineWidth=1.1,t.stroke(f);let d=new Path2D;for(let p of[1,-1])for(let g of[1,-1]){let v=p<0?Fs:0,m=g<0?Va:0;d.moveTo(v+p*31,m+g*12),d.lineTo(v+p*12,m+g*31),t.save(),t.translate(v,m),t.scale(p,g),t.beginPath(),t.moveTo(32,7),t.lineTo(27,7),t.lineTo(7,27),t.lineTo(7,32),t.lineTo(13,32),t.lineTo(32,13),t.closePath();let M=t.createLinearGradient(5,5,26,26);M.addColorStop(0,"#e8f3fa"),M.addColorStop(.48,"#8197a9"),M.addColorStop(1,"#414e5d"),t.fillStyle=M,t.fill(),t.strokeStyle="#263543",t.lineWidth=1,t.beginPath(),t.moveTo(23,15),t.lineTo(27,11),t.moveTo(28,14),t.lineTo(31,11),t.moveTo(15,23),t.lineTo(11,27),t.moveTo(14,28),t.lineTo(11,31),t.stroke(),t.fillStyle="#d5e6ef",t.beginPath(),t.arc(17,17,1.65,0,Math.PI*2),t.fill();let _=.48+.24*Math.sin(r*.72+p*1.5-g*2+i*p*2+s*g);t.globalAlpha*=_,t.strokeStyle=Ha,t.lineWidth=1.6,t.beginPath(),t.moveTo(6,32),t.lineTo(6,26),t.lineTo(26,6),t.lineTo(32,6),t.stroke(),t.restore()}if(a&&o>0){vi(t,Fs,Va,o);let p=t.createLinearGradient(0,Va,Fs,0);p.addColorStop(0,"#85e9ff18"),p.addColorStop(h*.7,"#a1aafd86"),p.addColorStop(h,"#cbfaffbd"),p.addColorStop((h+1)/2,"#93f9e07d"),p.addColorStop(1,"#d0b7ff2b"),t.strokeStyle=p,t.lineWidth=2.3,t.stroke(l),t.lineWidth=1.3,t.stroke(f),t.stroke(d)}t.restore()}var Mr=t=>Math.min(1,Math.max(0,t));function F2(){let t=document.createElement("canvas");return t.width=160,t.height=224,t}function U2(t,e,n){let i=t.width,s=t.height,r=t.getContext("2d",{willReadFrequently:!0});r.clearRect(0,0,i,s),r.drawImage(e,0,0,i,s);let a=r.getImageData(0,0,i,s),o=a.data,l=i*s,c=new Float32Array(l),f=new Float32Array((i+1)*(s+1));for(let b=0;b<s;b++){let w=0;for(let y=0;y<i;y++){let S=b*i+y,R=S*4,F=o[R],k=o[R+1],L=o[R+2];c[S]=Mr((F-k-2)/16)*Mr((F-L+1)/16)*Mr((k-L+29)/26)*Mr((F-65)/70)*Mr((115-F+k)/45)*o[R+3]/255,w+=c[S],f[(b+1)*(i+1)+y+1]=f[b*(i+1)+y+1]+w}}let h=.5,u=.245,d=.13,p=8,g=7,v=i+1;for(let b=15;b<s*.59;b+=2)for(let w=18;w<i-18;w+=2){let y=(b-g)*v,S=(b+g)*v,F=(f[S+w+p]-f[y+w+p]-f[S+w-p]+f[y+w-p])/(4*p*g)*(.44+.56*Math.exp(-((w/i-.5)**2/.1+(b/s-.23)**2/.065)));F>d&&(d=F,h=w/i,u=b/s)}let m=new Float32Array(l),M=new Float32Array(l),_=new Float32Array(l),x=new Float32Array(l),E=new Float32Array(l);function A(b,w){return 1+31*(Math.max(Math.abs(o[b]-o[w]),Math.abs(o[b+1]-o[w+1]),Math.abs(o[b+2]-o[w+2]))/255)}for(let b=0;b<s;b++)for(let w=0;w<i;w++){let y=b*i+w,S=w/i-h,R=b/s-u,F=Math.hypot(S/.146,(R+.012)/.108);if(E[y]=Mr((1.37-F)*3.4),n)continue;let k=R<-.06?.15:.22+.07*Math.sin(Math.PI*Mr(R/.72)),L=Math.hypot(S/k,(R-.15)/.57);m[y]=F<.63||R>0&&R<.62&&Math.abs(S)<.046?0:1e4,M[y]=L>1.7||w<3||w>=i-3||b>=s-2?0:1e4,w&&(_[y]=A(y*4,(y-1)*4)),b&&(x[y]=A(y*4,(y-i)*4))}if(!n)for(let b of[m,M])for(let w=0;w<3;w++){for(let y=0;y<l;y++)y%i&&(b[y]=Math.min(b[y],b[y-1]+_[y])),y>=i&&(b[y]=Math.min(b[y],b[y-i]+x[y]));for(let y=l-1;y>=0;y--)y%i<i-1&&(b[y]=Math.min(b[y],b[y+1]+_[y+1])),y<l-i&&(b[y]=Math.min(b[y],b[y+i]+x[y+i]))}for(let b=0;b<l;b++){let w=b*4;o[w]=n?o[w+3]:255*Mr(.5+(M[b]-m[b])/37),o[w+1]=255*Math.max(E[b],Mr(c[b]*1.65)),o[w+2]=0,o[w+3]=255}return r.putImageData(a,0,0),{x:h,y:u}}function Ku(t,e,n,i,s){let r=new Path2D;return r.moveTo(t+s,e),r.lineTo(t+n-s,e),r.lineTo(t+n,e+s),r.lineTo(t+n,e+i-s),r.lineTo(t+n-s,e+i),r.lineTo(t+s,e+i),r.lineTo(t,e+i-s),r.lineTo(t,e+s),r.closePath(),r}var Zu,Ic;function B2(){Ic||(Zu=Ku(24,24,592,848,23),Ic=Ku(0,0,640,896,11),Ic.addPath(Zu))}function N2(t,e,n,i,s=!1){B2(),t.save();let r=54*Math.sin(i*.37)+e*102+n*63,a=t.createLinearGradient(0,r-60,570,870+r);for(let[o,l]of[[0,"#673792"],[.15,"#edc879"],[.26,"#705380"],[.45,"#442263"],[.58,"#ffdf91"],[.74,"#9862b7"],[.9,"#d5ae68"],[1,"#44234f"]])a.addColorStop(o,l);if(t.fillStyle=a,t.fill(Ic,"evenodd"),t.save(),t.clip(Ic,"evenodd"),s){let o=t.createLinearGradient(0,r-40,640,896+r);for(let[c,f]of[[0,"#46ecff52"],[.22,"#a473ff54"],[.46,"#ff6bc458"],[.7,"#ffe56d56"],[1,"#46ecff52"]])o.addColorStop(c,f);t.fillStyle=o,t.fillRect(0,0,640,896);let l=["#54f4ff4c","#ff77cf4c","#ffe9704c","#b788ff4c"];for(let c=0;c<32;c++){let f=c*137%640,h=c*211%896,u=36+c%4*16;t.fillStyle=l[c+Math.round(e*5)&3],t.beginPath(),t.moveTo(f,h-u),t.lineTo(f+u*.9,h),t.lineTo(f,h+u),t.lineTo(f-u*.9,h),t.closePath(),t.fill()}}t.strokeStyle=s?"#ffffff9e":"#ffdf9f77",t.lineWidth=1;for(let o=-896;o<640;o+=13)t.beginPath(),t.moveTo(o,0),t.lineTo(o+896,896),t.stroke();t.restore(),t.strokeStyle=s?"#a8f6ff":"#f8d484",t.lineWidth=2.2,t.stroke(Zu),t.strokeStyle="#351b47",t.lineWidth=2.6,t.stroke(Ku(19,19,602,858,25)),t.strokeStyle=s?"#ff9de0":"#ffdf9c",t.lineWidth=1.3,t.stroke(Ku(4,4,632,888,16)),t.restore()}function O2(t,e,n){let l=t.createLinearGradient(510,27,618,63),c=.5+.2*Math.sin(e*.55+n*4);l.addColorStop(0,"#9366b4"),l.addColorStop(c,"#ffdf92"),l.addColorStop(1,"#bf8f58"),t.save(),t.fillStyle=l,t.beginPath(),t.moveTo(537,27),t.lineTo(612,27),t.lineTo(599,73),t.lineTo(524,73),t.closePath(),t.fill(),t.fillStyle=l,t.fillRect(34,724,182,1.5),t.restore()}function z2(t,e,n,i,s,r=!1){if(B2(),t.save(),t.clip(Zu),s){let o=new Path2D;o.rect(0,0,640,896),o.moveTo(s.x*640+99,s.y*896),o.ellipse(s.x*640,s.y*896,99,112,0,0,2*Math.PI),t.clip(o,"evenodd")}t.globalCompositeOperation="screen";for(let o=0;o<3;o++){let l=90+o*207+32*Math.sin(e*.38+o)+n*16,c=t.createLinearGradient(l,0,l+114,65);if(r){let f=o===0?"#4beeff1e":o===1?"#ff70cc1e":"#ffe6681e";c.addColorStop(0,"#ffffff00"),c.addColorStop(.49,f),c.addColorStop(1,"#ffffff00")}else c.addColorStop(0,"#ffe08a00"),c.addColorStop(.49,o===1?"#bf86ff26":"#ffe08a2c"),c.addColorStop(1,"#ffe08a00");t.fillStyle=c,t.beginPath(),t.moveTo(l,0),t.lineTo(l+104,0),t.lineTo(l-125,685),t.lineTo(l-325,685),t.fill()}let a=r?["#5ef5ff6e","#ff7bd06e","#ffe8706e","#b788ff58"]:["#ffe39dad","#b967ff48"];for(let o=0;o<22;o++){let l=(o*97+55*Math.sin(o))%600+12+n*(o%3?18:38),c=856-(o*193+e*(8+o%9)+i*18)%844;t.fillStyle=r?a[o%a.length]:o%3?a[0]:a[1],t.beginPath(),t.ellipse(l,c,o%3?2.8:6,o%3?1.3:6,e*.35+o,0,2*Math.PI),t.fill()}t.restore()}var tl=Math.PI*2,nl=640,jr=896,br=.71/nl,Sr=-.71/jr;function a0(t,e,n){return-.76*t+.43*e+.085*Math.sin(n*.57)}function o0(t,e,n,i,s,r=-.037,a=.95,o=s*.24){let l=a0(e,n,i)+r,c=br*br+Sr*Sr,f=(l-s)/c,h=(l+s)/c,u=t.createLinearGradient(f*br,f*Sr,h*br,h*Sr);for(let d=0;d<=16;d++){let p=d/16,g=Math.abs(2*p-1)*s,v=Math.min(1,Math.max(0,(g-o)/(s-o)));u.addColorStop(p,Ei(p*.66-e*1.21+n*.78+.12*Math.sin(i*.57)+r,a*(1-v*v*(3-2*v))))}return u}function V2(t,e,n,i,s,r=-.037,a=.45,o=s*.24){let l=a0(e,n,i)+r,c=br*br+Sr*Sr,f=(l-s)/c,h=(l+s)/c,u=t.createLinearGradient(f*br,f*Sr,h*br,h*Sr);for(let d=0;d<=16;d++){let p=d/16,g=Math.abs(2*p-1)*s,v=Math.min(1,Math.max(0,(g-o)/(s-o))),m=d%2===0?[182,200,226]:[224,228,236];u.addColorStop(p,`rgba(${m.join(",")},${a*(1-v*v*(3-2*v))})`)}return u}var Lc;function H2(t,e="rgba(72,75,89,.045)"){if(!Lc){Lc=new Path2D;for(let n=-jr;n<nl;n+=3.6)Lc.moveTo(n,0),Lc.lineTo(n+jr,jr)}t.strokeStyle=e,t.lineWidth=.65,t.stroke(Lc)}function ni(t,e){let n=Math.sin(t*12.9898+e*78.233)*43758.5453;return n-Math.floor(n)}var G2=[];for(let[t,e,n]of[[14,20,3],[24,33,17]])for(let i=0;i<e;i++)for(let s=-1;s<t;s++)ni(s+n,i+2)<.48||G2.push({x:(s+i%2*.43+.19)*nl/t,y:(i+.16)*jr/e,w:(.28+.22*ni(s+n,i+21))*nl/t,h:(.28+.21*ni(s,i+n))*jr/e,phase:ni(s+n,i),threshold:.61+.2*ni(i+n,s),strength:t===14?.45:.32});var W2=[];for(let t=0;t<13;t++)for(let e=0;e<9;e++)ni(e+5,t)<.42||W2.push({x:(e+.18+.59*ni(e,t+2))*nl/9,y:(t+.22+.55*ni(e,t+3))*jr/13,nx:(ni(e+3,t)-.5)*1.1,ny:(ni(e+9,t)-.5)*1.1,size:4.5+5*ni(e+1,t+1)});var ju=["#5ff5ff","#ff77cf","#ffe873","#c18bff"];function X2(t,e,n,i,s,r=!1){for(let[a,o]of W2.entries()){let l=o.nx+e*.57+.09-.06*Math.sin(i*.53),c=o.ny-n*.57-.15,f=(.29+.71*Math.exp(-11*(l*l+c*c)))*s*(.57+.43*Math.sin(i*.94+o.nx*16));if(f<.14)continue;let h=o.size*Math.sqrt(f)*(r?1.18:1);t.save(),r?(t.globalAlpha*=Math.min(1,f),t.fillStyle=ju[a%ju.length]):t.fillStyle="rgba(255,250,255,"+Math.min(1,f)+")",t.beginPath(),t.moveTo(o.x,o.y-h),t.quadraticCurveTo(o.x,o.y,o.x+h*.76,o.y),t.quadraticCurveTo(o.x,o.y,o.x,o.y+h),t.quadraticCurveTo(o.x,o.y,o.x-h*.76,o.y),t.quadraticCurveTo(o.x,o.y,o.x,o.y-h),t.fill(),t.restore()}}function q2(t,e,n,i){let s=-1.18*e-.84*n+.1*Math.sin(i*.5);for(let r of G2){let a=.5+.5*Math.cos(tl*(r.phase-s)),o=r.threshold-.1;if(a<=o)continue;let l=Math.abs(br*r.x+Sr*r.y-a0(e,n,i)),c=l>=.52?.35:.35+.65*(1-l/.52),f=Math.min(1,(a-o)/(.9-o))*r.strength*c*.7,h=r.phase>.5;t.fillStyle=h?`rgba(224,228,236,${f})`:`rgba(174,194,224,${f})`,t.fillRect(r.x,r.y,r.w,r.h)}}function $2(t,e,n,i=!1){for(let s=0;s<225;s++){let r=ni(s,71),a=ni(s,12)*nl+3*Math.sin(e*.37+r*tl)+n*9,o=jr*(1-(ni(s,61)+e*(.002+.004*r))%1),l=.2+.48*(.5+.5*Math.cos(e*.87+r*tl))**2;t.fillStyle=i?ju[s%ju.length]+Math.round(Math.min(1,l*1.35)*255).toString(16).padStart(2,"0"):"rgba(223,235,249,"+l+")",t.beginPath(),t.arc(a,o,(i?.9:.7)+1.1*r,0,tl),t.fill()}}var Y2=[];for(let t=0;t<58;t++)for(let e=0;e<42;e++){if(ni(e+7,t)<.78)continue;let n=ni(e,t+33);Y2.push({x:(e+.23+.54*ni(e+51,t))/42,y:(t+.23+.54*ni(e,t+82))/58,pick:n,color:["#88edff","#ff95ce","#ffdc96","#f5faff"][Math.floor(n*4)]})}function l0(t,e,n,i,s,r,a){for(let o of Y2){let l=Math.hypot((o.x-i.x)/i.rx,(o.y-i.y)/i.ry),c=.15+.85*Math.min(1,Math.max(0,(l-.62)/.52)),f=.5+.5*Math.cos(o.pick*tl-s*14+r*10+a*2.2);t.globalAlpha=c*(.14+.86*f**3);let h=e*(.074+.052*o.pick)/42;t.fillStyle=o.color,t.beginPath(),t.arc(o.x*e,o.y*n,h,0,tl),t.fill()}}var Dc=.11520000000000001,wr=.085,Ga=1/1.18;var Ju=t=>Math.min(1,Math.max(0,t)),K2=(t,e,n)=>.213*t+.715*e+.072*n;function c0(t){let e=document.createElement("canvas"),n=160,i=224;e.width=n,e.height=i;let s=e.getContext("2d",{willReadFrequently:!0});s.drawImage(t,0,0,n,i);let r=s.getImageData(0,0,n,i).data,a=new Uint8Array(n*i),o=new Int32Array(n*i),l=null;for(let c of[184,102]){for(let f=0;f<a.length;f++){let h=f*4,u=r[h],d=r[h+1],p=r[h+2],g=u-d,v=d-p;a[f]=r[h+3]>180&&u>c&&g>9&&g<90&&u-p>16&&v<.7*g+1&&v>-5}for(let f=0;f<a.length;f++){if(!a[f])continue;let h=n,u=0,d=i,p=0,g=1,v=0,m=0;o[0]=f,a[f]=0;let M=w=>{a[w]&&(a[w]=0,o[g++]=w)};for(let w=0;w<g;w++){let y=o[w],S=y%n,R=Math.floor(y/n);v+=S,m+=R,h=Math.min(h,S),u=Math.max(u,S),d=Math.min(d,R),p=Math.max(p,R),S>0&&M(y-1),S+1<n&&M(y+1),R>0&&M(y-n),R+1<i&&M(y+n)}let _=v/g/n,x=m/g/i;if(g<60||_<.15||_>.85||x<.1||x>.57||p-d>i*.4)continue;let E=Math.sqrt(g)*Math.exp(-((_-.48)**2/.13+(x-.32)**2/.12));if(l&&E<=l.score)continue;let A=Math.max(.057,Math.min(.205,(u-h+10)/(2*n))),b=Math.max(.044,Math.min(.12,(p-d+10)/(2*i)));l={x:(h+u)*.5/n,y:(d+.4*(p-d))/i,rx:A,ry:b,score:E}}if(l)break}return l||{x:.5,y:.31,rx:.082,ry:.057}}function Z2(t,e){let n=t.width,i=t.height,s=t.getContext("2d",{willReadFrequently:!0});s.clearRect(0,0,n,i),s.drawImage(e,0,0,n,i);let r=s.getImageData(0,0,n,i),a=r.data,o=c0(e),l=document.createElement("canvas");l.width=Math.min(32,n),l.height=Math.round(l.width*i/n),l.getContext("2d").drawImage(t,0,0,l.width,l.height),s.clearRect(0,0,n,i),s.drawImage(l,0,0,n,i);let c=s.getImageData(0,0,n,i).data,f=new Float32Array(n*i);for(let u=0;u<i;u++)for(let d=0;d<n;d++){let p=u*n+d,g=4*p,v=d/n,m=u/i,M=K2(c[g],c[g+1],c[g+2])/255;f[p]=1.3*Math.sin(5.7*v+1.35*Math.sin(4.6*m))+.97*Math.cos(5.2*m-2*v)+.49*M}let h=.064;for(let u=0;u<i;u++)for(let d=0;d<n;d++){let p=u*n+d,g=p*4,v=a[g+3];if(v===0)continue;let m=a[g],M=a[g+1],_=a[g+2],x=K2(m,M,_),E=d/n,A=u/i,b=f[p],w=b-Math.floor(b)-.5,y=Math.round(w/h+1.5);if(a[g+3]=0,y<0||y>3)continue;let S=f[u*n+Math.min(n-1,d+1)]-f[u*n+Math.max(0,d-1)],R=f[Math.min(i-1,u+1)*n+d]-f[Math.max(0,u-1)*n+d],F=Math.max(.0034,.5*Math.hypot(S,R*i/n)),k=(w-(y-1.5)*h)/F,L=n/640,B=Ju(1.08-Math.abs(k-.52*L)/(1.05*L+.42)),Y=Ju(1.04-Math.abs(k+.89*L)/(.87*L+.42)),ee=Math.max(B,Y);if(!ee)continue;let K=Ju((.4+.48*Math.sin(12.1*E-8.4*A+.8*Math.sin(6.2*A)+Math.floor(b)*1.27)-.08*Math.abs(y-1.5))*2.1),fe=Math.hypot((E-o.x)/o.rx,(A-o.y)/o.ry),pe=K*(.15+.85*Ju((fe-.62)/.52));if(pe<.018)continue;let _e=(B*(15+.17*Math.min(x,255-x))-Y*(13+.2*x))/ee,ke=.5+.5*Math.sin(5.4*E+3.5*A+.48*y),Ge=-40+80*ke,ue=48-18*ke,xe=-(.213*Ge+.072*ue)/.715,Ie=.38+.53*B/ee;a[g]=m+_e+Ie*Ge,a[g+1]=M+_e+Ie*xe,a[g+2]=_+_e+Ie*ue,a[g+3]=v*pe*ee}return s.putImageData(r,0,0),o}var Pi=640,Ii=896;function J2(t,e,n,i,s,r){let a=1/Ga;if(t.save(),t.translate(Pi*((1-a)/2-e*wr*a),Ii*((1-a)/2-n*wr*a)),t.scale(a,a),!s&&r){t.save(),t.beginPath(),t.ellipse(r.x*Pi,(r.y+.18)*Ii,Pi*.24,Ii*.46,0,0,Math.PI*2),t.clip(),l0(t,Pi,Ii,r,e,n,i),t.restore();let l=new Path2D;l.rect(0,0,Pi,Ii),l.moveTo((r.x+r.rx)*Pi,r.y*Ii),l.ellipse(r.x*Pi,r.y*Ii,r.rx*Pi,r.ry*Ii,0,0,Math.PI*2),t.clip(l,"evenodd")}t.globalCompositeOperation="screen";let o=t.createLinearGradient(0,0,Pi,Ii*.73);o.addColorStop(0,"rgba(176,196,226,.12)"),o.addColorStop(.5,"rgba(222,226,236,.16)"),o.addColorStop(1,"rgba(172,190,220,.12)"),t.fillStyle=o,t.fillRect(0,0,Pi,Ii),q2(t,e,n,i),t.globalAlpha*=.19,H2(t,V2(t,e,n,i,.26)),t.restore()}function Q2(t,e,n){let i=Z2(e,t);if(!n)return{face:i};let s=document.createElement("canvas");s.width=e.width,s.height=e.height,s.getContext("2d").drawImage(t,0,0,e.width,e.height);let r=document.createElement("canvas");r.width=e.width,r.height=e.height;let a=document.createElement("canvas");a.width=160,a.height=224;let o=a.getContext("2d",{willReadFrequently:!0});o.drawImage(t,0,0,160,224);let l=o.getImageData(0,0,160,224),c=l.data,f=new Uint8ClampedArray(35840);for(let u=0;u<f.length;u++)f[u]=c[u*4+3];let h=(u,d)=>f[Math.min(223,Math.max(0,d))*160+Math.min(159,Math.max(0,u))];for(let u=0;u<224;u++)for(let d=0;d<160;d++){let p=(u*160+d)*4,g=h(d,u),v=Math.max(h(d-6,u-6),h(d+6,u-6),h(d-6,u+6),h(d+6,u+6)),m=Math.min(h(d-3,u),h(d+3,u),h(d,u-3),h(d,u+3)),M=Math.hypot((d/160-i.x)/i.rx,(u/224-i.y)/i.ry),_=.15+.85*Math.min(1,Math.max(0,(M-.62)/.52));c[p+3]=Math.max(v*(1-g/255),Math.max(0,g-m))*_}return o.putImageData(l,0,0),{face:i,mask:e,silhouette:s,reflection:r,starMask:a,ctx:r.getContext("2d")}}function j2(t,e,n,i,s){let{silhouette:r,reflection:a,ctx:o}=e,l=r.width,c=r.height;o.globalCompositeOperation="copy",o.drawImage(r,n*.35,i*.35),o.globalCompositeOperation="destination-out",o.drawImage(r,-n*.65,-i*.65),o.globalCompositeOperation="source-in",o.fillStyle=s,o.fillRect(0,0,l,c),t.drawImage(a,0,0,Pi,Ii)}function ex(t,e,n,i,s,r=!1){let{mask:a,reflection:o,ctx:l}=e,c=a.width,f=a.height,h=.84+.64*n+.34*i+.23*Math.sin(s*.45),u=1.1/c,d=.62/f,p=u*u+d*d,g=(h-.49)/p,v=(h+.49)/p,m=l.createLinearGradient(g*u,g*d,v*u,v*d);m.addColorStop(0,"rgba(0,0,0,.15)"),m.addColorStop(.36/.98,"#000"),m.addColorStop(.62/.98,"#000"),m.addColorStop(1,"rgba(0,0,0,.15)"),l.globalCompositeOperation="copy",l.drawImage(a,0,0),l.globalCompositeOperation="destination-in",l.fillStyle=m,l.fillRect(0,0,c,f),t.save(),t.globalAlpha*=.36,t.drawImage(o,0,0,Pi,Ii),t.restore();let M=-1.97-s*.33+n*2.6+i*1.7,_=Math.max(1,c*.0033),x=Math.cos(M)*_,E=Math.sin(M)*_;j2(t,e,x,E,r?"#5df5ff9e":"#e5edf67a"),j2(t,e,-x,-E,r?"#ff79d380":"#eadcdb4f"),l.clearRect(0,0,c,f),l.save(),l.globalCompositeOperation="source-over",l0(l,c,f,e.face,n,i,s),l.restore(),l.globalCompositeOperation="destination-in",l.drawImage(e.silhouette,0,0),t.drawImage(o,0,0,Pi,Ii),l.clearRect(0,0,c,f),l.save(),l.globalCompositeOperation="source-over",l.scale(c/Pi,f/Ii),$2(l,s,n,r),X2(l,n,i,s,r?1.5:1.05,r),l.restore(),l.globalCompositeOperation="destination-in",l.drawImage(e.starMask,0,0,c,f),t.drawImage(o,0,0,Pi,Ii)}var Js=640,Qs=896,tx="M51 71H147Q153 71 158 67L182 48Q186 45 192 45H509L528 61H585Q608 61 608 84V780Q608 795 596 804L568 825H488L468 846H66Q32 846 32 811V104Q32 89 42 79Z",Jr,kc;function f0(t,e,n,i,s,r){let a=t.createLinearGradient(e,n,i,s);for(let[o,l]of r)a.addColorStop(o,l);return a}function Qu(t,e,n,i){t.strokeStyle=n,t.lineWidth=i,t.stroke(e)}function h0(){if(Jr)return Jr;Jr=document.createElement("canvas"),Jr.width=Js*2,Jr.height=Qs*2;let t=Jr.getContext("2d");t.scale(2,2);let e=new Path2D(tx);kc=new Path2D(e),kc.rect(0,0,Js,Qs),t.save(),t.clip(kc,"evenodd"),t.fillStyle=f0(t,0,0,Js*.94,Qs*.67,[[0,"#d2e8ed"],[.21,"#f2f6f6"],[.44,"#d7e2ed"],[.64,"#edf3f6"],[.81,"#ccdee4"],[1,"#f0f5f4"]]),t.fillRect(0,0,Js,Qs),t.fillStyle=f0(t,0,0,Js,Qs,[[0,"#ffffffd9"],[.5,"#9db7c461"],[1,"#e6f6f9aa"]]),t.fill(new Path2D("M0 0H198L174 10H37L9 36V323L0 339Z M640 896H440L461 886H600L630 859V609L640 588Z"));let n=f0(t,0,0,Js,Qs*.74,[[0,"#8299a7"],[.28,"#b7cbd2"],[.48,"#f5faf9"],[.69,"#91a6b8"],[1,"#b6cbd1"]]);return Qu(t,e,n,9),Qu(t,e,"#f4fafb",4),Qu(t,e,"#5b7384",1.6),t.restore(),Jr}function nx(t,e,n,i,s=!1){h0(),t.save(),t.clip(kc,"evenodd"),t.drawImage(Jr,0,0,Js,Qs);let r=i*Xr;for(let[a,o]of km.entries()){let l=a===0?.95:.79+.16*Math.abs(e);t.fillStyle=o0(t,e,n,r,o.outer,o.center,l,o.inner),t.fillRect(0,0,Js,Qs)}s&&(t.globalCompositeOperation="screen",t.globalAlpha*=.36,t.fillStyle=o0(t,e,n,r*1.25,.42,.05,.85,.1),t.fillRect(0,0,Js,Qs)),t.restore(),t.save(),t.clip(kc,"evenodd"),Qu(t,new Path2D(tx),s?"#bdf7ffd4":"#f4f6ffb0",s?3.5:3),t.strokeStyle=s?"#ff9ee0cc":"#fff9",t.lineWidth=s?2.4:1.8,t.strokeRect(.9,.9,Js-1.8,Qs-1.8),t.restore()}function ed(t,e){let n=Math.floor(t),i=Math.floor(n/e),s=(n+1)%e===0?t-n:0;return{current:i||e===1?String(i%10):"",next:String((i+1)%10),offset:s}}var Sn="#120e20",ls="#251e3d",Qi="#f2f0f7",Xt="#d6d2e6",zt="#ffc800",ix="#fff000",Et="#6d38ff",Bn="#e62e8a",Wa=["#f5b800","#e6324b","#2b66ff",Bn],td=[Xt,"#c8baf1","#8a5cff","#d0a6ff",zt],PR={hit:"#ffb800",dodge:Et,skill:Bn,critical:zt,burn:Wa[1]};var LR=Math.PI/180,DR=180/Math.PI;function u0(t,e,n){return Math.max(e,Math.min(n,t))}function sx(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*(3-2*t))}var xi=.894,yi=2.18,Qr=3.31,nd=(xi-.5)*Qr,Fc=34,p0=.5;function d0(t){let e=0,n=1;for(let s=0;s<16;s++){let r=(e+n)/2;1.5*(1-r)**2*r+2.7*(1-r)*r*r+r**3<t?e=r:n=r}let i=(e+n)/2;return t<=0?0:t>=1?1:1.2*(1-i)*i*i+i**3}function Uc(t=0,e=!1){let n=u0(t,0,1),i=d0((n-.35)/.65),s=d0(n/.35);return{y:e?0:n<.35?-.02*s:-.02+.295*i,scale:e?1:n<.35?1+.04*s:1.04-.22*i,opacity:1-d0(n),strip:e?0:Math.min(1,(n*p0/.43)**1.4),pileOpacity:1-Math.min(1,n*2)}}function id(t,e,n,i,s=1){let r=Math.hypot(e[0]-t[0],e[1]-t[1]),a=(e[0]-t[0])/r,o=(e[1]-t[1])/r,l=(n[0]-t[0])*o-(n[1]-t[1])*a,c=(i[1]-t[1])*a-(i[0]-t[0])*o;return{left:t,width:r,height:l,bodyDepth:c,ux:a,uy:o,depthRatio:s}}function sd(t,e,n){if(!t?.width)return!1;let{left:i,width:s,bodyDepth:r,ux:a,uy:o}=t,l=e-i[0],c=n-i[1],f=l*a+c*o,h=c*a-l*o;return f>=0&&f<=s&&h>0&&h<=r}function rd(t,e,n,i=e,s=n){if(!t?.width)return null;let{left:r,width:a,height:o,ux:l,uy:c}=t,f=i-r[0],h=s-r[1],u=e-i,d=n-s,p=5,g=0,v=1;for(let[M,_,x,E]of[[f*l+h*c,u*l+d*c,-p,a+p],[f*c-h*l,u*c-d*l,-p,o+p]]){if(!_){if(M<x||M>E)return null;continue}let A=(x-M)/_,b=(E-M)/_;if(g=Math.max(g,Math.min(A,b)),v=Math.min(v,Math.max(A,b)),g>v)return null}let m=(f+u*g)*l+(h+d*g)*c;return{width:a,ux:l,uy:c,left:r,along:m,seal:t}}function m0(t,e,n,i,s){let{left:r,width:a,ux:o,uy:l,along:c}=e,f=n-r[0]-c*o,h=i-r[1]-c*l,u=f*o+h*l,d=t.direction||(Math.abs(u)>=5&&Math.abs(u)>=Math.abs(h*o-f*l)*.6?Math.sign(u):0);if(!d)return t;let p=u0((n-s.left[0])/(s.width*s.ux),0,1),g=p/(p+(1-p)*s.depthRatio);return{progress:d>0?g:1-g,direction:d,strength:sx(d*u,2,a*.15),exit:0}}function ad(t,{progress:e,direction:n,strength:i}){let s=e-(n>0?t:1-t);if(s<=0||!i)return{offset:0,rise:0,depth:0,sin:0,cos:1};let r=.2/i,a=Math.min(s/r,3),o=Math.sin(a),l=Math.cos(a),c=s-a*r;return{offset:n*(s-r*o-c*l),rise:r*(1-l)+c*o,depth:s*i*.13,sin:n*o,cos:l}}var YT=["N","R","SR","SSR","UR"],KT=["#cbd1dc",qm,Ha,"#cf9bff","#e1fa51"],ZT=["\u65E5\u5E38\u4E0E\u5FAE\u5149","\u534E\u5F69\u793C\u88C5","\u5F02\u754C\u6B66\u88C5","\u4E56\u79BB\u4E0E\u79D8\u85CF"],jT=["#caff18","#ff6f8c","#35efff","#c39aff"],Ke=640,mt=896,Xa={x:38,y:27,width:158,height:41},cx=[Xa.x/Ke,1-(Xa.y+Xa.height)/mt,Xa.width/Ke,Xa.height/mt],ai="#0a0c10",S0="#191d24",g0="#cfd6e2",ts="#f4f6fa",v0="#ccff00",JT="#00f0ff",fx='"Deck Display","Bahnschrift","Arial","Microsoft YaHei","PingFang SC",system-ui,sans-serif',w0='"Cascadia Mono","Consolas","SFMono-Regular",monospace';function cd(t){let e=String(t.name||"\u95EA\u5361"),n=t.formPrefix||e.match(/^([^·]+型)·/)?.[1]||"",i=n&&e.startsWith(n)?e.slice(n.length).replace(/^·/,""):"";return{prefix:n,name:t.characterName||i||e}}function dn(t){return Math.max(0,YT.indexOf(t?.rarity))}function fs(t){let e=2166136261;for(let n of String(t))e=Math.imul(e^n.charCodeAt(0),16777619);return e>>>0}function hs(t=871){return()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296)}function Wn(t,e){let n=document.createElement("canvas");return n.width=t,n.height=e,n}function T0(t,e=!1){return t?.startsWith("/")||/^\.\/assets\/series-[1-4]\.webp$/.test(t)?"/api/games/holo-card-arena/ext/thumbnail-art?source="+encodeURIComponent(t)+(e?"&display=hd":""):""}function ea(t,e,n){return t.get(e.compactArtwork?T0(n,e.compactArtwork==="display")||(/^\.\/assets\/street\//.test(n)?n:""):n)}function gn(t,e,n,i,s,r){t.fillStyle=e,t.fillRect(n,i,s,r)}function oi(t,e,n){t.fillStyle=n,t.beginPath(),t.moveTo(e[0],e[1]);for(let i=2;i<e.length;i+=2)t.lineTo(e[i],e[i+1]);t.closePath(),t.fill()}function cs(t,e,n,i,s,r,a=12){oi(t,[e+a,n,e+i,n,e+i-a,n+s,e,n+s],r)}function sl(t,e,n=700,i=fx){t.font=n+" "+e+"px "+i}function wn(t,e,n,i,s,r=ts,a={}){sl(t,s,a.weight??800,a.mono?w0:fx),t.fillStyle=r,t.textAlign=a.align??"left",t.textBaseline="alphabetic",a.width?t.fillText(String(e??""),n,i,a.width):t.fillText(String(e??""),n,i)}function ax(t,e,n){let i=[],s="";for(let r of String(e??""))(r===`
`||s&&t.measureText(s+r).width>n&&!/[，。！？、；：”’）]/u.test(r))&&(i.push(s),s="",r===`
`)||(s+=r);return s&&i.push(s),i}function hx(t,e,n,i,s,r){let a,o;do{if(sl(t,s,r),a=ax(t,e,n),o=s*1.27,a.length*o<=i||s<=12)break;s--}while(s>0);if(a.length===2&&!String(e).includes(`
`)&&t.measureText(a[1]).width<n*.32){let l=t.measureText(String(e)).width,c=ax(t,e,Math.min(n,l*.59));c.length===2&&(a=c)}return{lines:a,step:Math.min(o,i/Math.max(1,a.length))}}function ux(t,{lines:e,step:n},i,s,r,a){t.fillStyle=a,t.textAlign="left",t.textBaseline="top",e.forEach((o,l)=>t.fillText(o,i,s+l*n,r)),t.textBaseline="alphabetic"}function dx(t,e,n,i,s,r,a,o,l=500){ux(t,hx(t,e,s,r,a,l),n,i,s,o)}function Bc(t,e,n,i,s,r,a){let o=hs(r),l=[],c=0;for(let f=0;f<32;f++){let h=1+Math.floor(o()*4),u=1+Math.floor(o()*2);l.push([c,h]),c+=h+u}t.fillStyle=a;for(let[f,h]of l)t.fillRect(e+f*i/c,n,h*i/c,s)}function QT(t,e,n,i,s,r,a=17){t.save(),t.beginPath(),t.rect(e,n,i,s),t.clip();for(let o=-s;o<i+s;o+=a)cs(t,e+o,n,a*.52+s*.36,s,r,s*.36);t.restore()}function px(t,e,n,i,s,r,a=13){t.fillStyle=r;for(let o=0;o*a<s;o++)for(let l=0;l*a<i;l++){let c=l*a+o%2*a*.5,f=.8+2.3*(1-c/i);t.beginPath(),t.arc(e+c,n+o*a,Math.max(.6,f),0,Math.PI*2),t.fill()}}function x0(t,e,n,i,s){let r=t.createLinearGradient(e,n,e+i,n+s);for(let[a,o]of[[0,"#666e7a"],[.21,"#f0f4fb"],[.34,"#a3acb9"],[.48,"#737b87"],[.51,"#d9dfe7"],[.73,"#f4f6fa"],[1,"#79828f"]])r.addColorStop(a,o);return r}function e5(t,e,n){gn(t,S0,0,0,Ke,mt),oi(t,[0,40,368,0,150,678,0,724],"#292f38"),oi(t,[640,190,640,850,251,896],"#101317");let i=hs(e);for(let s=0;s<64;s++){let r=i()*Ke;gn(t,"rgba(226,233,246,.055)",r,0,.7,mt)}px(t,13,89,208,459,"#e1e8f51a",16),cs(t,35,462,111,9,n,4)}function mx(t,e,n,i,s,r=!0){t.save(),t.translate(e,n),t.scale(i,i);let a=[0,62,51,0,226,0,175,62,113,62,148,20,118,20,84,62],o=[41,152,92,89,151,89,117,132,147,132,181,89,267,89,215,152];r&&(t.translate(5,7),oi(t,a,ai),oi(t,o,ai),t.translate(-5,-7)),oi(t,a,s),oi(t,o,s),oi(t,[23,89,40,69,236,69,219,89],v0),t.restore()}function y0(t,e,n,i,s,r,a=.24){if(!e?.width||!e.height)return;let o=Math.max(s/e.width,r/e.height),l=s/o,c=r/o;t.drawImage(e,(e.width-l)*.5,(e.height-c)*a,l,c,n,i,s,r)}function t5(t,e,n,i,s,r){let a=Math.min(s/e.width,r/e.height),o=e.width*a,l=e.height*a;t.drawImage(e,n+(s-o)/2,i+(r-l)/2,o,l)}function gx(t,e,n,i,s,r,a,o,l="left"){if(n==null||Number.isInteger(n)){wn(t,e,i,s,r,a,{mono:!0,width:o,align:l});return}let c=String(Math.ceil(n)).length;sl(t,r,800,w0);let f=Math.min(t.measureText("0").width,o/c),h=l==="right"?i-c*f:i;t.save(),t.beginPath(),t.rect(h,s-r*.82,c*f,r),t.clip(),t.fillStyle=a,t.textAlign="center",t.textBaseline="alphabetic";for(let u=0;u<c;u++){let{current:d,next:p,offset:g}=ed(n,10**(c-u-1)),v=h+(u+.5)*f,m=s-g*r;t.fillText(d,v,m,f),g&&t.fillText(p,v,m+r,f)}t.restore()}function ld(t,e,n,i,s,r=!1,a){let o=String(a==null?n??0:Math.ceil(a));sl(t,48,800,w0);let l=Math.min(132,t.measureText(o).width),c=49,f=11,h=i-(c+f+l)/2;cs(t,h,s-28,c,29,S0,5),wn(t,e,h+c/2,s-7,16,ts,{mono:!0,align:"center"}),gx(t,n??0,a,h+c+f,s+2,48,r?A0(t,h,s):ts,l)}function ox(t,e,n,i){i===0?(gn(t,"#5c636d",0,797,Ke,99),gn(t,"#0b0b0c",0,800,Ke,85),gn(t,"#929ba7",319,812,2,56),gn(t,"#171a1f",309,823,22,33)):gn(t,"#080c12",302,823,36,32),Bc(t,303,831,34,15,878,"#747b87"),n||(ld(t,"ATK",e.atk,161,853),ld(t,"HP",e.hp,479,853)),i===0&&gn(t,ai,0,885,Ke,11)}function A0(t,e,n){let i=t.createLinearGradient(e,n-28,e+92,n+6);for(let[s,r]of[[0,"#88f5ff"],[.24,"#ffffff"],[.48,"#ffe88f"],[.72,"#ebb0ff"],[.88,"#ff93cf"],[1,"#ffe6be"]])i.addColorStop(s,r);return i}function fd(t,e,n,i=!1){let s=Math.min(5,Math.max(0,Number(e.breaks)||0)),r=n<2?617:Ke-(n===4?45:31),a=n<2?85:86,o=n<2?31:16,l=n<2?8:5.8,c=n<2?7:5.8;t.save();for(let f=0;f<5;f++){let h=r-(4-f)*o;t.beginPath(),t.moveTo(h,a-c),t.lineTo(h+l,a),t.lineTo(h,a+c),t.lineTo(h-l,a),t.closePath(),f<s?(t.fillStyle=i?A0(t,h-28,a):n>=3?"#ffe1a8":"#e2edf9",s===5&&(t.shadowColor=i?"#daa6ff":n>=3?"#ffe1a8":"#b8d4ef",t.shadowBlur=Math.max(2,3*Math.abs(t.getTransform().a))),t.fill(),t.strokeStyle=i?"#fcf5ff":"#ffffffaa",t.lineWidth=.8):(t.strokeStyle="#abbacd99",t.lineWidth=1.45),t.stroke()}t.restore()}function vx(t,e,n,i){let s=n<2,r=n===4?45:32,a=s?123:r,o=s?666:798,l=s?53:44,c=s?479:Ke-r*2-180;sl(t,l,900);let f=t.measureText(e).width,u=s&&(f>580||i&&e.includes(`
`))?hx(t,e,c,65,40,850):null,d=u?Math.max(...u.lines.map(p=>t.measureText(p).width)):f;return{x:a,y:o,size:l,width:c,wrapped:u,inkWidth:Math.min(d,c)}}function hd(t,e,n,i,s=ts,r=vx(t,e,n,i)){let{x:a,y:o,size:l,width:c,wrapped:f}=r;return f?ux(t,f,a,613,c,s):wn(t,e,a,o,l,s,{weight:900,width:c}),r}function E0(t,e,n,i,s){if(n===0||!e.isFoil||s<.96)return;let r=Eu(i,fs(e.id));if(r<0)return;let a=cd(e).name,o=vx(t,a,n,!0);if(!o.inkWidth)return;let l=o.x+(1.84*r-.42)*o.inkWidth,c=o.inkWidth*.34,f=n<2?641:771.5,h=t.createLinearGradient(l-c,f-c*.24,l+c,f+c*.24);for(let[u,d]of[[0,"#66efff00"],[.22,"#66efff"],[.38,"#fff5c4"],[.52,"#c280ff"],[.76,"#ff87c7"],[1,"#ff87c700"]])h.addColorStop(u,d);hd(t,a,n,!0,h,o)}function _0(t,e,n){return(i,s,r,a,o=1)=>{i.drawImage(t,0,0,Ke,mt),E0(i,e,n,a,o)}}function M0(t,e,n,i,s=!1,r){gx(t,e??0,r,n,i+2,29,s?A0(t,n-76,i):ts,100,"right")}function n5(t,e,n,i,s,r){let[a,o]=s,l=i>=.48;if(i>=.96&&e.breaks>=5&&fd(t,e,n,!0),n<2)ld(t,"ATK",a,161,853,l,r?.atk),ld(t,"HP",o,479,853,l,r?.hp);else{let c=Ke-(n===4?45:32);M0(t,a,c,803,l,r?.atk),M0(t,o,c,840,l,r?.hp)}}function ud(t,e,n,i,s){let r=s?.level??e.breaks,a=s?[s.atk,s.hp]:[Ua(e,"atk",i),Ua(e,"hp",i)],o={...e,breaks:r};n5(t,o,n,e.isFoil?i:0,a,s?.statRoll),e.revealInk&&!(e.isFoil&&i>=.96&&r===5)&&fd(t,o,n)}function xx(t,e,n,i,s,r=null,a=0,o=0){if(!(i<=0)){if(t.save(),vi(t,Ke,mt,i),n===1){v2(t,r,e.artStatus==="pending",a,o,s);let l=t.createLinearGradient(0,0,Ke,mt*.76);l.addColorStop(0,"#5ef4ff44"),l.addColorStop(.32+.19*Math.sin(s*.63),"#ff78d248"),l.addColorStop(.68,"#ffe77044"),l.addColorStop(1,"#9d74ff38"),t.strokeStyle=l,t.lineWidth=3,t.strokeRect(1.5,1.5,Ke-3,mt-3)}if(n===2){let l=hs(fs(e.id)%541+62),c=["#5cf4ff","#ff75cf","#ffe870","#b68aff"];for(let f=0;f<18;f++){let h=Ke*(.048+.135*l()),u=f%2===0?h:Ke-h,d=118+580*l(),p=1.6+1.5*l();t.globalAlpha=.34+.42*(.5+.5*Math.sin(f*3.4+s*.95)),as(t,u,d,p,c[f%c.length])}}else if(n===3){let l=hs(fs(e.id)%541+62),c=["#5ff5ff","#ff73ce","#ffe86e","#b88aff"];for(let f=0;f<22;f++){let h=Ke*(.04+.92*l()),u=l(),d=1.6+2.6*l(),p=114+(u+s*.016)%1*570;h>182&&h<452&&p<435||(t.globalAlpha=.36+.56*(.5+.5*Math.sin(f*3.4+s)),as(t,h,p,d,c[f%c.length]))}}t.restore(),qo(t,Ke,mt,i)}}function yx(t,e,n,i){let s=Math.min(1.6,n/Ke),{height:r,hudHeight:a,strips:o,nameStrip:l}=Ls(e),c=Wn(Math.round(Ke*s),Math.round(r*s)),f=c.getContext("2d"),h=[0,1],u=Math.round(a*c.height/r);if(t.isFoil){f.save(),f.scale(c.width/Ke,c.height/r),f.translate(0,-l.offset);let{x:g,inkWidth:v}=hd(f,cd(t).name,e,!0);h=[g,v],f.restore()}let d;function p(g,v){let m=v?[v.atk,v.hp]:[Ua(t,"atk",g),Ua(t,"hp",g)],M=v?.level??t.breaks,_=v?.statRoll,x=[M,...m,_&&Math.round(_.atk*16),_&&Math.round(_.hp*16),g>=.48,g>=.96].join(":");if(d===x)return!1;d=x,f.resetTransform(),f.clearRect(0,0,c.width,u);for(let{start:E,end:A,offset:b}of o)f.save(),f.setTransform(c.width/Ke,0,0,c.height/r,0,0),f.beginPath(),f.rect(0,E-b,Ke,A-E),f.clip(),f.translate(0,-b),ud(f,t,e,g,v),f.restore();return!0}return p(i),{canvas:c,paint:p,nameSpan:h}}function i5(t,e,n){n===0&&(t.strokeStyle="#fafafa",t.lineWidth=9,t.strokeRect(4.5,4.5,Ke-9,mt-9),f2(t)),e.revealInk||fd(t,e,n)}function s5(t,e,n,i,s,r){let a=dn(e),o=fs(e.id||e.name),l=KT[a],c=Number(e.seriesId)||1,f=s||e.revealInk,h=!!(n&&!n.transparent);if(h2(t,e,a,r),n?Cc(t,n,a):a===0&&mx(t,172,234,1.1,"#667079"),a===1&&h&&p2(t),e.artStatus==="pending"){t.save(),a===1&&$r(t),gn(t,e.previewUrl?"#08323d40":"#071b28bb",0,0,Ke,608);for(let v=110;v<572;v+=11)gn(t,"rgba(19,236,246,.15)",0,v,Ke,1);let p=Math.round(Math.max(0,Math.min(1,Number(e.artProgress)||0))*100),g=442-p*2.8;gn(t,"#11e8ff65",0,g-10,Ke,10),gn(t,"#b5ffff",0,g,Ke,2),cs(t,30,454,250,59,ai),Bc(t,56,466,96,22,o,v0),wn(t,p+"%",253,489,27,JT,{mono:!0,align:"right"}),wn(t,"\u663E\u5F71\u4E2D",59,506,12,ts),t.restore()}a===1?(u2(t),Ym(t,a),ox(t,e,f,a),d2(t,h)):oi(t,[0,0,311,0,286,66,0,66],ts),Bc(t,a===1?25:20,a===1?25:14,75,33,o,ai),wn(t,"SERIES 0"+c,a===1?111:106,a===1?33:27,13,S0,{mono:!0}),wn(t,e.number||"\u2014",a===1?110:105,a===1?58:52,24,ai,{mono:!0,width:154}),a===0&&(oi(t,[493,0,640,0,640,99,461,99],ai),cs(t,493,11,132,62,"#e7e7e7",17),wn(t,"N",558,59,46,ai,{align:"center",weight:900}),Ym(t,a),oi(t,[0,592,166,592,209,563,537,563,564,539,640,539,640,545,568,545,540,569,212,569,169,598,0,598],l));let{prefix:u,name:d}=cd(e);if(cs(t,24,607,88,65,"#2a303a",11),i?t5(t,i,27,594,82,82):wn(t,ki[e.classId]||"\u7279\u6B8A",69,646,25,ts,{align:"center"}),u){sl(t,17,800);let p=Math.min(190,Math.max(69,t.measureText(u).width+22));cs(t,126,587,p,25,l,6),wn(t,u,137,605,16,ai,{width:p-21})}hd(t,d,a,e.isFoil),gn(t,"#424a56",31,683,577,2),a===1?oi(t,[31,683,75,683,72,687,31,687],l):gn(t,v0,31,683,43,3),wn(t,"SKILL",33,716,15,g0,{mono:!0}),wn(t,e.skillName||"\u2014",106,719,29,ts,{width:489,weight:850}),dx(t,e.skillEffect,32,735,576,55,22,"#e0e5ec"),a===1?Ec(t,x0(t,0,mt,Ke,-mt)):ox(t,e,f,a),i5(t,e,a)}function r5(t,e,n){let i=Wa[e-1];e5(t,93+e,i),gn(t,x0(t,-94,-70,940,990),0,0,Ke,mt),oi(t,[0,47,543,47,380,739,0,837],ai),n?y0(t,n,9,89,622,720,0):mx(t,94,281,1.68,x0(t,0,0,311,182)),oi(t,[0,681,179,681,211,652,640,652,640,864,0,864],ai),cs(t,24,687,132,25,i,7),wn(t,"SERIES 0"+e,39,706,18,ai,{mono:!0}),wn(t,ZT[e-1],26,771,59,ts,{width:529,weight:900}),wn(t,"01 CARD",33,810,21,g0,{mono:!0}),Bc(t,425,786,179,28,e*79,g0),gn(t,ix,0,0,Ke,91),t.strokeStyle="#391498",t.lineWidth=5,t.strokeRect(2.5,2.5,Ke-5,86),gn(t,ai,0,86,Ke,5),QT(t,14,18,83,36,ai,15),wn(t,"\u6495\u5F00",117,53,30,ai),wn(t,"TEAR   >>>",602,52,24,ai,{mono:!0,align:"right"});for(let s=0;s<Fc;s++)gn(t,ai,(s+.5)*Ke/Fc-4.5,72,9,4);gn(t,"#acb4bf",0,827,Ke,69);for(let s=2;s<Ke;s+=7)gn(t,s%2?"#7d8794":"#d4dce5",s,832,2,61)}var b0=class{constructor(e){this.images=new Map,this.displayImages=new Map,this.loadImage=e,this.pending=new Set,this.failed=new Set}get(e){if(!e)return Promise.resolve(null);let n=e.endsWith("&display=hd"),i=n?this.displayImages:this.images;if(i.has(e))return i.get(e);let s;if(this.loadImage)s=Promise.resolve().then(()=>this.loadImage(e)).catch(()=>null);else{let r=new Image;r.crossOrigin="anonymous",r.decoding="async",s=new Promise(a=>{let o=()=>{i.get(e)===s&&i.delete(e),a(null)};r.onload=()=>r.decode().then(()=>a(r),o),r.onerror=o}),r.src=e}return i.set(e,s),this.pending.add(s),s.then(r=>{this.pending.delete(s),r?this.failed.delete(e):this.failed.add(e)}),i.size>(n?8:48)&&i.delete(i.keys().next().value),s}async ready(){for(;this.pending.size;)await Promise.all([...this.pending]);if(this.failed.size)throw new Error("\u5361\u9762\u7D20\u6750\u672A\u80FD\u5B8C\u6574\u52A0\u8F7D\uFF0C\u8BF7\u68C0\u67E5\u8FDE\u63A5\u540E\u91CD\u8BD5\u3002")}dispose(){this.images.clear(),this.displayImages.clear(),this.failed.clear()}};function a5(t,e){let n=1.2432432432432432;t.save(),t.translate(e-45*n,27),t.scale(n,n),t.transform(1,0,-Math.tan(Math.PI/18),1,0,0);let i=t.createLinearGradient(-3.1,6.6,48.1,30.4);i.addColorStop(0,"#8cf2e7"),i.addColorStop(.5,"#e7b7ff"),i.addColorStop(1,"#f0ff79"),gn(t,i,0,0,45,37);let s=new Path2D("M11.1 11.5H13.6V21.2Q13.6 24.1 16.1 24.1Q18.6 24.1 18.6 21.2V11.5H21.1V21.4Q21.1 26.7 16.1 26.7Q11.1 26.7 11.1 21.4Z M24.1 11.5H29.5Q34.6 11.5 34.6 16.1Q34.6 19 31.7 20.2L34.8 26.4H32.0L29 20.8H26.6V26.4H24.1Z M26.6 13.8V18.3H29.4Q32 18.3 32 16.1Q32 13.8 29.4 13.8Z");for(let[r,a]of[[-.68,"#397bd2"],[.68,"#c96643"],[0,"#161a1e"]])t.save(),t.translate(r,0),t.fillStyle=a,t.fill(s,"evenodd"),t.restore();t.restore()}var il;function o5(){if(il)return il;il=Wn(Ke,Math.ceil(mt*.22));let t=il.getContext("2d"),e=il.height,n=t.createLinearGradient(0,0,0,e);for(let[s,r]of[[0,0],[.32,.48],[.86,.88],[.91,.84],[.99,0]])n.addColorStop(s,`rgba(10,12,15,${r})`);t.fillStyle=n,t.fillRect(0,0,Ke,e);let i=t.createLinearGradient(0,0,Ke,0);for(let[s,r]of[[.018,0],[.061,1],[.939,1],[.982,0]])i.addColorStop(s,`rgba(0,0,0,${r})`);return t.globalCompositeOperation="destination-in",t.fillStyle=i,t.fillRect(0,0,Ke,e),il}function l5(t,e){let n=e-84,i=t.createLinearGradient(n,23,n+69,78);for(let[s,r]of[[0,"#e8f3fa"],[.37,"#a4b9c9"],[.56,"#879bab"],[.81,"#c1d9e6"],[1,"#b1f1ed"]])i.addColorStop(s,r);cs(t,n,27,88,46,i,13),t.strokeStyle="#bdf9f2",t.lineWidth=1.5,t.stroke(),t.save(),t.clip(),t.strokeStyle="#e8f3fa48",t.lineWidth=.8,t.beginPath();for(let s=25;s<75;s+=2.6)t.moveTo(n,s),t.lineTo(n+88,s-3);t.stroke(),gn(t,Ha,n,71,88,1.6),t.restore(),wn(t,"SR",e-38,61,30,"#edf9ff",{align:"center",weight:900,mono:!0}),wn(t,"SR",e-38,60,30,"#121b22",{align:"center",weight:900,mono:!0})}function c5(t,e,n){let i=t.createLinearGradient(0,726,0,876);i.addColorStop(0,"#313d4d8a"),i.addColorStop(1,"#171f2bb9"),oi(t,[34,726,616,726,616,866,606,876,24,876,24,736],i),t.lineWidth=1,t.strokeStyle="#9fb2c43e",t.stroke(),gn(t,"#a3b8c7a6",e+4,727,n-e-7,1),gn(t,Ha,e+4,726,50,2);for(let s=n-3;s>n-33;s-=6)gn(t,"#c0d7e799",s,729,1,4);for(let s of[803,840])cs(t,n-152,s-15,42,20,"#17202ad9",4),t.strokeStyle="#89a1b25e",t.lineWidth=1,t.stroke()}function _x(t,e,n,i){cs(t,i-5,29,154,37,n===2?"#17202ad9":"#0a0c10b8",8),n===2&&(t.lineWidth=1.15,t.strokeStyle="#9fb2c4b8",t.stroke(),t.strokeStyle=Ha,t.beginPath(),t.moveTo(i-3,53),t.lineTo(i+3,29),t.lineTo(i+39,29),t.stroke()),Bc(t,i+8,41,36,12,fs(e.id||e.name),"#e9edf2"),wn(t,e.number||"\u2014",i+53,55,17,ts,{mono:!0,width:85})}function f5(t,e){let{x:n,y:i,width:s,height:r}=Xa,a=Wn(Math.ceil(e*s/Ke),Math.ceil(e*r/Ke)),o=a.getContext("2d");return o.scale(a.width/s,a.height/r),o.translate(-n,-i),_x(o,t,4,45),a}function lx(t,e,n){let i=n===4?45:32,s=Ke-i,r="#e5ff00";if(n===4)t.drawImage(o5(),0,mt*.78,Ke,mt*.22);else{let l=t.createLinearGradient(0,mt*.78,0,mt);l.addColorStop(0,"rgba(10,12,15,0)"),l.addColorStop(.32,n===2?"#151d2852":"rgba(10,12,15,.48)"),l.addColorStop(1,n===2?"#101823bf":"rgba(10,12,15,.88)"),gn(t,l,0,mt*.78,Ke,mt*.22),_x(t,e,n,i)}n===4?a5(t,s+4):n===3?wn(t,"SSR",s-38,60,30,"#23152b",{align:"center",weight:900,mono:!0}):l5(t,s),e.revealInk||fd(t,e,n),n===2?c5(t,i,s):n===3&&cs(t,i-11,724,s-i+22,140,"#bcd7d916",12),t.save(),t.shadowColor="#040509",t.shadowBlur=5;let{prefix:a,name:o}=cd(e);wn(t,[a,ki[e.classId]].filter(Boolean).join("  /  "),i,751,16,r,{width:295}),hd(t,o,n,e.isFoil),wn(t,e.skillName||"",i,831,23,ts,{width:s-i-176}),dx(t,e.skillEffect||"",i,843,s-i-174,31,16,"#ebeff4",600);for(let[l,[c,f]]of[["ATK",e.atk],["HP",e.hp]].entries()){let h=803+l*37;wn(t,c,s-145,h,15,r,{mono:!0}),!e.isFoil&&!e.revealInk&&M0(t,f,s,h)}e.artStatus==="pending"&&wn(t,"\u663E\u5F71 "+Math.round(100*(e.artProgress||0))+"%",i,93,17,ts,{mono:!0}),t.restore()}function h5(t,e){gn(t,"#0e141c",0,0,Ke,mt);let n=t.createRadialGradient(402,302,9,402,302,640);n.addColorStop(0,e+"a3"),n.addColorStop(1,e+"03"),gn(t,n,0,0,Ke,mt),t.lineWidth=1,t.strokeStyle="#dff4fc2e",t.beginPath();for(let i=-680;i<=Ke;i+=49)t.moveTo(i,0),t.lineTo(i+670,mt);for(let i=55;i<mt;i+=55)t.moveTo(0,i),t.lineTo(Ke,i);t.stroke(),oi(t,[0,107,130,0,308,0,0,374],e+"42"),oi(t,[0,513,483,0,506,0,0,560],"#caf9fa26"),px(t,6,248,145,410,"#e5f6ff51",11)}function od(t){let e=t.getContext("2d");return e.imageSmoothingQuality="high",e.setTransform(t.width/Ke,0,0,t.height/mt,0,0),e}function u5(t,e,n,i,s,r){let a=dn(e),o=Math.max(1,Math.min(4,Number(e.seriesId)||1)),l=(ne=n)=>Wn(ne,Math.ceil(ne*mt/Ke)),c=i==="layers",f=i==="inspect-front",h=i==="flat-reveal-front",u=i==="flat-front"||h,d="./assets/series-"+o+".webp",p=e.artUrl||"",g=!e.artLayout&&(e.artStatus==="ready"||p.includes("/game-media/")),v=e.artLayout==="scene"||g||a===3&&e.previewUrl&&e.artLayout!=="layered",m=a===2||!v,M=p===d?"":p,_=m?e.sceneSubjectUrl||e.cutoutUrl||(!e.artLayout||a===2?M:""):"",x=a===2?"":!e.compactArtwork&&e.previewUrl||(e.artLayout||v?p:d),E=a===2?"#657785":jT[o-1],A=Math.min(n,2048),b=a===4?Math.min(Math.max(2048,n),Math.ceil(A*(1+2*.216)/(1+2*.06))):A,w=r?{...r.images,featureCenter:r.meta.featureCenter}:!u&&(c||f||a>=3)?{hud:l(),subject:_?l(b):Wn(1,1),subjectFoil:a===4?_?l(Math.min(640,A)):Wn(1,1):null,ssrGuide:a===3?F2():null,scene:a>2||f?l(A):null,accentColor:E}:null,y=r||c?w.hud:l(),S=a===4?f5(e,n):null;w&&S&&(w.numberPlate=S),w&&!r&&lx(od(w.hud),e,a);let R=!0,F=null,k=null,L=null,B=null,Y=null,ee=null,K={x:.5,y:.25},fe=fs(e.id);function pe(ne){a===4&&k&&!k.transparent?y0(ne,k.image,0,0,Ke,mt,.12):a===2?D2(ne,Ke,mt,E,fe):F?y0(ne,F,0,0,Ke,mt,.12):h5(ne,E),a===3&&k&&!k.transparent&&Gm(ne,k,35,30,Ke-70,mt*1.02)}function _e(ne){if(!k||a===3&&!k.transparent)return;if(a===4){if(k.transparent){let Ce=.06,Fe=mt*.03;t2(ne,k,-Ke*Ce,Fe,Ke*(1+2*Ce),mt*(1+Ce)-Fe)}return}let Pe=k.transparent?0:35;Gm(ne,k,Pe,30,Ke-2*Pe,mt*1.02,a===2?R2:void 0)}function ke(ne,Pe=0,Ce=0,Fe=0,W=1,ae){if(a===4){let P=(1-Ga)/(2*wr);Pe=Math.max(-P,Math.min(P,Pe)),Ce=Math.max(-P,Math.min(P,Ce))}if(ne.save(),ne.beginPath(),ne.rect(0,0,Ke,mt),ne.clip(),w?.scene)if(a===4){let P=1/Ga;ne.drawImage(w.scene,Ke*((1-P)/2-Pe*wr*P),mt*((1-P)/2-Ce*wr*P),Ke*P,mt*P)}else if(a===3&&k?.transparent){let P=Math.min(.04,Math.max(-.04,Pe*.04)),Z=Math.min(.04,Math.max(-.04,Ce*.04));ne.drawImage(w.scene,Ke*P,mt*Z,Ke,mt)}else{let P=a===2?7:0;ne.drawImage(w.scene,-P*(1+Pe),-P*(1+Ce),Ke+2*P,mt+2*P)}else pe(ne);if(a===2)r0(ne,Ke,mt,E,fe,Pe,Ce),e.isFoil&&W>0&&(ne.save(),vi(ne,Ke,mt,W),r0(ne,Ke,mt,E,fe,Pe,Ce,!0),ne.restore()),k2(ne,Ke,mt,Pe,Ce,Fe,e.isFoil,W);else if(a===4){let P=e.isFoil?W:0;u||J2(ne,Pe,Ce,Fe,k?.transparent,w.featureCenter),nx(ne,Pe,Ce,Fe,P>0);let{x:Z,y:oe,width:ie,height:se}=Xa;ne.drawImage(S,Z,oe,ie,se)}else{let P=!!(e.isFoil&&W>0);u||z2(ne,Fe,Pe,Ce,K,P),N2(ne,Pe,Ce,Fe,P)}if(ne.save(),a===2&&k?.transparent){let P=ne.getTransform().a;ne.shadowColor="#080e19a6",ne.shadowOffsetX=-(6+5*Pe)*P,ne.shadowOffsetY=-(4-5*Ce)*P,ne.shadowBlur=11*P}k&&(u?_e(ne):a===4?(ne.translate(Ke*(Dc*Pe-.216),mt*(Dc*Ce-.216)),ne.scale(1+2*.216,1+2*.216),ne.save(),ne.shadowColor="rgba(41,43,66,.24)",ne.shadowBlur=w.subject.width*.009,ne.shadowOffsetX=(.007-Pe*.024)*ne.canvas.width,ne.shadowOffsetY=(.009-Ce*.024)*ne.canvas.height,ne.drawImage(w.subject,0,0,Ke,mt),ne.restore(),L&&ex(ne,L,Pe,Ce,Fe,!!(e.isFoil&&W>0))):a===3&&k.transparent?(ne.shadowColor="#ddbb7f",ne.shadowBlur=2,ne.drawImage(w.subject,-Ke*Pe*.02,-mt*Ce*.02,Ke,mt)):w?ne.drawImage(w.subject,0,0,Ke,mt):_e(ne)),ne.restore(),a===3&&O2(ne,Fe,Pe),w?ne.drawImage(w.hud,0,0,Ke,mt):lx(ne,e,a),!h&&e.isFoil&&xx(ne,e,a,W,Fe),!h&&(e.isFoil||e.revealInk)&&ud(ne,e,a,W,ae),E0(ne,e,a,Fe,W),a===3&&!u&&Vv(ne,Pe,Ce,Fe,e.isFoil?W:0),ne.restore()}function Ge(){if(w){if(w.accentColor=E,w.hasSubject=!!k?.transparent,w.scene&&pe(od(w.scene)),k){let ne=od(w.subject);if(ne.clearRect(0,0,Ke,mt),ne.save(),a===4){let Pe=1/(1+2*.216);ne.scale(Pe,Pe),ne.translate(Ke*.216,mt*.216)}_e(ne),a===4&&k.transparent&&B!==k&&(L=Q2(w.subject,w.subjectFoil,!c),w.featureCenter=L.face,B=k),ne.restore()}if(a===4&&!w.hasSubject&&(!_||k)&&(k||F)&&Y!==(k||F)&&(w.featureCenter=c0(w.scene),Y=k||F),a===3){let ne=k||F,Pe=k?.transparent?null:F;ne&&(ne!==Y||Pe!==ee)&&(K=U2(w.ssrGuide,k?.transparent?w.subject:w.scene,!!k?.transparent),Y=ne,ee=Pe)}}c||ke(od(y))}if(r){if(k=r.meta.hasFigure?{transparent:r.meta.transparent}:null,K=r.meta.faceCenter,w.mask){let ne=Wn(w.mask.width,w.mask.height);L={...w,face:w.featureCenter,reflection:ne,ctx:ne.getContext("2d")}}return{canvas:y,drawPaper:ke,dispose(){}}}let ue=[];Ge(),_&&ue.push(ea(t,e,_).then(async ne=>{if(!R)return;let Pe=Tc(ne,_===e.fallbackPortrait);if(!Pe&&a===2&&M&&M!==_&&(Pe=Tc(await ea(t,e,M),M===e.fallbackPortrait)),a>=3&&!Pe?.transparent&&e.cutoutUrl&&e.cutoutUrl!==_){let Ce=Tc(await ea(t,e,e.cutoutUrl),e.cutoutUrl===e.fallbackPortrait);Ce?.transparent&&(Pe=Ce)}if(!(!R||!Pe))return k=Pe,E=(a===2?k.discAccent:k.accent)||E,Ge(),s(),!!ne})),a>2&&ue.push(ea(t,e,x||d).then(async ne=>{let Pe=!!ne;if(!ne&&R&&e.previewUrl&&p&&(ne=await ea(t,e,p)),!ne&&R&&x!==d&&(ne=await ea(t,e,d)),!(!R||!ne))return F=ne,Ge(),s(),Pe}));let xe=h?Mx(y,e,a):!u&&(f||a>=3&&!c)?ke:i==="front"&&e.isFoil?_0(y,e,a):null,Ie=()=>Promise.all(ue);async function me(){if(!(await Ie()).every(Boolean)||!R)return null;if(u||a<3)return{images:{face:y}};let ne={scene:w.scene,hud:w.hud};return k&&(ne.subject=w.subject),L&&Object.assign(ne,{mask:L.mask,silhouette:L.silhouette,starMask:L.starMask}),{images:ne,meta:{hasFigure:!!k,transparent:!!k?.transparent,faceCenter:K,featureCenter:w.featureCenter}}}return{canvas:y,layers:w,drawPaper:xe,ready:Ie,snapshot:me,dispose(){R=!1}}}function Mx(t,e,n){return(i,s,r,a,o=1,l)=>{i.drawImage(t,0,0,Ke,mt),e.isFoil&&o>0&&o<1&&qo(i,Ke,mt,o),ud(i,e,n,o,l)}}function bx({loadImage:t}={}){let e=new b0(t),n,i=new Map,s=new Map;return{anisotropy:1,ready:()=>e.ready(),detailWidth:1024,tableWidth:512,backMask(r){return i.has(r)||i.set(r,S2(r)),i.get(r)},sheet(r,a={},o=1024,l=()=>{},c){let f=["front","flat-front","flat-reveal-front","layers","inspect-front","webgl-front"].includes(r),h=Math.max(128,Math.round(o));if(c?.images.face){let _e=c.images.face,ke=Wn(_e.width,_e.height);return ke.getContext("2d").drawImage(_e,0,0),{canvas:ke,drawPaper:_0(ke,a,dn(a)),dispose(){}}}if(f&&!a.mystery&&dn(a)>=2)return u5(e,a,h,r,l,c);let u=dn(a),d=!!(f&&!a.mystery&&a.isFoil),p=r==="inspect-front",g=r==="flat-reveal-front",v=u===0&&d&&r!=="flat-front"&&!g,m=r==="webgl-front"&&(u===1||v)&&!a.mystery,M=d&&(p||r==="webgl-front"||g);if(f&&(r=a.mystery?"hidden":"front"),r==="back"||r==="hidden"){let _e=r==="hidden"||a.mystery?0:dn(a),ke=s.get(_e);if(!ke||ke.width<h){ke=Wn(h,Math.ceil(h*mt/Ke));let Ge=ke.getContext("2d",{alpha:!1});Ge.scale(ke.width/Ke,ke.height/mt),b2(Ge,_e),s.set(_e,ke)}return{canvas:ke,dispose(){}}}let _=Wn(h,Math.ceil(h*mt/Ke)),x=_.getContext("2d",{alpha:!1});a.compactArtwork==="display"&&(x.imageSmoothingQuality="high");let E=Math.min(h,1024),A=()=>Wn(E,Math.round(E*mt/Ke)),b=m||v?A():null,w=null,y=null,S=!0,R=null,F=null,k=null,L=Math.max(1,Math.min(4,Number(a.seriesId)||1));function B(_e,ke,Ge,ue,xe=0,Ie=0){if(v&&Ge>0){let me=Math.round((xe*.93-Ie*.46)*640);if(y!==me){w??=A();let ne=w.getContext("2d");ne.setTransform(w.width/Ke,0,0,w.height/mt,0,0),ne.clearRect(0,0,Ke,mt),zu(ne,xe,Ie),ne.globalCompositeOperation="destination-in",ne.drawImage(b,0,0,Ke,mt),ne.globalCompositeOperation="source-over",y=me}_e.save(),vi(_e,Ke,mt,Ge),_e.drawImage(w,0,0,Ke,mt),_e.restore()}d&&xx(_e,a,u,Ge,ke,F,xe,Ie),ud(_e,a,u,Ge,ue)}let Y=()=>{S&&(x.setTransform(_.width/Ke,0,0,_.height/mt,0,0),r==="pack"?r5(x,L,R):(u===0&&(n??=Uu(x)),s5(x,a,F,k,d,n),b&&(v?m2(b,F,a.artStatus==="pending"):Km(b,F,a.artStatus==="pending",p),y=null),d&&!M&&B(x,0,1)))};Y();let ee=[];if(r==="pack"||r==="front"){let _e="./assets/series-"+L+".webp",ke=a.artUrl!==_e?a.artUrl:"",Ge=r==="pack"?"./assets/street/series-"+L+".png":a.cutoutUrl||ke,ue=()=>{S&&(Y(),l())};ee.push(ea(e,a,Ge).then(async xe=>{let Ie=!Ge||!!xe,me=!xe&&S&&r==="front"&&ke?ke:Ge;return me!==Ge&&(xe=await ea(e,a,me)),S&&xe&&(r==="pack"?R=xe:F=Tc(xe,me===a.fallbackPortrait),ue()),Ie})),r==="front"&&ki[a.classId]&&ee.push(e.get("./assets/street/"+a.classId+".png").then(xe=>(S&&xe&&(k=xe,ue()),!!xe)))}let K=g?Mx(_,a,u):p&&(u===1||d||a.revealInk)?(_e,ke,Ge,ue,xe=1,Ie)=>{if(_e.drawImage(_,0,0,Ke,mt),u===1){b||(b=A(),w=A(),Km(b,F,a.artStatus==="pending",!0));let me=Math.round(-ke*474+Ge*245);me!==y&&(g2(b,w,me,!!(F&&!F.transparent)),y=me),_e.drawImage(w,0,0,Ke,mt)}(d||a.revealInk)&&B(_e,ue,xe,Ie,ke,Ge),E0(_e,a,u,ue,xe)}:d&&!M?_0(_,a,u):null,fe=()=>Promise.all(ee);async function pe(){return(await fe()).every(Boolean)&&S?{images:{face:_}}:null}return{canvas:_,spotPlate:m?b:null,drawPaper:K,ready:fe,snapshot:pe,dispose(){S=!1,b=w=null}}},dispose(){s.clear(),i.clear(),e.dispose(),n=null}}}var d5=12963029,Dn=(t=0,e=0,n=0)=>new H(t,e,n),Pt=gu.clamp,Qt=gu.lerp,Kt=t=>t*t*(3-2*t),_i=Math.PI*2;function Sx(t,e,n){let i=new Ki,s=-t/2,r=-e/2;return i.moveTo(s+n,r),i.lineTo(s+t-n,r),i.quadraticCurveTo(s+t,r,s+t,r+n),i.lineTo(s+t,r+e-n),i.quadraticCurveTo(s+t,r+e,s+t-n,r+e),i.lineTo(s+n,r+e),i.quadraticCurveTo(s,r+e,s,r+e-n),i.lineTo(s,r+n),i.quadraticCurveTo(s,r,s+n,r),i}function wx(){let t=Wn(256,256),e=t.getContext("2d"),n=hs(1654);e.fillStyle="#929292",e.fillRect(0,0,256,256);for(let s=0;s<256;s++){let r=Math.floor(95+n()*90);e.fillStyle="rgb("+[r,r,r].join(",")+")",e.fillRect(0,s,256,1);for(let a=0;a<4;a++)e.fillStyle="rgba(255,255,255,.13)",e.fillRect(n()*256,s,4+n()*28,1)}let i=new ti(t);return i.wrapS=i.wrapT=Br,i.repeat.set(2,2),i}function Tx(t,e){t.traverse(n=>{for(let i of[].concat(n.material||[]))for(let s of[...Object.values(i),...Object.values(i.uniforms||{}).map(r=>r.value)])s?.userData?.sharedCardBack||s?.isTexture&&!s.isRenderTargetTexture&&s.anisotropy!==e&&(s.anisotropy=e,s.needsUpdate=!0)})}function rl(t=d5,e=.28){return new mi({color:t,metalness:.78,roughness:e})}function Vt(t,e,n,i=0,s=0,r=0){let a=new en(e,n);return a.position.set(i,s,r),t.add(a),a}function C0(t,e,n,i,s,r,a=0,o=0,l=0,c=.025,{curveSegments:f=7,bevelSegments:h=3}={}){let u=new vr(Sx(e,n,s),{depth:i,bevelEnabled:c>0,bevelSegments:h,steps:1,bevelSize:c,bevelThickness:c,curveSegments:f});u.translate(0,0,-i*.5);let d=Vt(t,u,r,a,o,l);return d.castShadow=!0,d.receiveShadow=!0,d}function ta(t,e,n,i=1){let s=[];for(let l of e)for(let c=1;c<l.length;c++)s.push(...l[c-1],...l[c]);let r=new Gt;r.setAttribute("position",new At(s,3));let a=new ss({color:n,transparent:i<1,opacity:i,depthWrite:!1}),o=new ba(r,a);return t.add(o),o}function R0(t,e,n,i,s=0,r=0){return Sx(t,e,n).getPoints(10).map(a=>[a.x+s,a.y+r,i])}function na(t){let e=new Set,n=new Set,i=new Set;t.traverse(s=>{if(s.geometry&&e.add(s.geometry),s.material)for(let r of[].concat(s.material))n.add(r);s.userData.cancelPrint?.(),s.userData.disposeTarget?.(),s.isInstancedMesh&&s.dispose()});for(let s of n)if(!s.userData.sharedCardBack){for(let r of Object.values(s))r?.isTexture&&i.add(r);for(let r of Object.values(s.uniforms||{}))r?.value?.isTexture&&i.add(r.value);s.dispose()}for(let s of e)s.dispose();for(let s of i)s.userData.sharedCardBack||s.dispose();t.clear()}function Ax(t){let e=new ya;e.background=new ct(5923436);let n=[[-5,2,4,5,8,1,16777215,3.8],[4,2,3,1.4,7,1,14086143,3.7],[2,-4,4,7,.7,.7,13953018,1.7],[-2,6,-2,6,2,3,15069183,1.9],[0,0,-5,8,8,1,4607576,.8]];for(let[r,a,o,l,c,f,h,u]of n)Vt(e,new is(l,c,f),new Yt({color:new ct(h).multiplyScalar(u)}),r,a,o);let i=new Ho(t),s=i.fromScene(e,.025,.1,35);return i.dispose(),na(e),s}var Nc=1.55,Oc=2.17;function Ex(t,e,n,i){let a=i?8:24,o=i?2:8,l=n-.012,c=[[t/2-n,e/2-n],[-t/2+n,e/2-n],[-t/2+n,-e/2+n],[t/2-n,-e/2+n]],f=[];c.forEach(([x,E],A)=>{for(let b=0;b<=a;b++){let w=(A+b/a)*Math.PI/2;f.push([x,E,Math.cos(w),Math.sin(w)])}});let h=[0,0,.02],u=[.5,.5],d=[];for(let[x,[E,A,b,w]]of f.entries()){let y=E+l*b,S=A+l*w;h.push(y,S,.02),u.push(.5+y/(t-2*.012),.5+S/(e-2*.012)),d.push(0,x+1,(x+1)%f.length+1)}let p=new Gt;p.setAttribute("position",new At(h,3)),p.setAttribute("uv",new At(u,2)),p.setIndex(d),p.computeVertexNormals();let g=[],v=[],m=[];function M(x,E){let A=E/o*Math.PI/2,b=E===o?0:Math.cos(A),w=Math.sin(A),y=l+.012*b,S=x*(.02-.012*(1-w)),R=g.length/3;for(let[F,[k,L,B,Y]]of f.entries()){if(g.push(k+y*B,L+y*Y,S),v.push(b*B,b*Y,w*x),R===0)continue;let ee=R-f.length+F,K=R-f.length+(F+1)%f.length;m.push(ee,K,ee+f.length,K,K+f.length,ee+f.length)}}for(let x=o;x>=0;x--)M(-1,x);for(let x=0;x<=o;x++)M(1,x);let _=new Gt;return _.setAttribute("position",new At(g,3)),_.setAttribute("normal",new At(v,3)),_.setIndex(m),{face:p,rim:_}}var qa;function P0(t){let e=(t%2.6-.48)/1.02;return e>0&&e<1?Math.floor(e*20)+1:0}function I0(){if(qa)return qa;qa=document.createElement("canvas"),qa.width=2016,qa.height=64;let t=qa.getContext("2d"),e=new Path2D("M0 0h1v5H0zM4 0h1v5H4zM1 1h1v1H1zM2 2h1v1H2zM3 3h1v1H3zM6 0h5v1H7v1h3v1H7v1h4v1H6zM12 0h1v4h1V3h1V2h1v1h1v1h1V0h1v5h-3V4h-1v1h-3zM20 0h1.5v3.25H20zM20 4h1.5v1H20z"),n=new Path2D("M-44 -8 L-37 -9 L-39 -16 L-17 -13 L-12 -17 L14 -13 L34 -16 L32 -11 L44 -12 L40 1 L44 2 L36 12 L14 12 L9 16 L-14 13 L-36 16 L-35 10 L-44 11 L-40 1 Z");for(let i=0;i<21;i++){if(t.save(),t.translate((i+.5)*96,64/2),t.rotate(-17*Math.PI/180),t.translate(1,2),t.fillStyle="#7e50dd",t.fill(n),t.translate(-1,-2),t.fillStyle="#171125",t.fill(n),t.strokeStyle="#fff09a",t.lineWidth=1.4,t.stroke(n),t.translate(-33.325,-8),t.scale(3.1,3.2),t.fillStyle="#fff000",i){let s=-10+i*33/20,r=t.createLinearGradient(s,1,s+8,4);for(let[a,o]of[[0,"#fff000"],[.2,"#ff86e9"],[.38,"#b899ff"],[.52,"#fff"],[.65,"#85f6ff"],[.81,"#a7ff9d"],[1,"#fff000"]])r.addColorStop(a,o);t.fillStyle=r}t.fill(e),t.restore()}return qa}function L0(t,e,n,i){let s=e*.32,r=n/1.4*.32/D0;t.drawImage(I0(),P0(i)*96,0,96,64,e*(.11-.5)-s/2,n*(-.005-.5)-r/2,s,r)}var D0=96/64;var Cx=`
${Yo}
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
  float frameTime=uTime*${Xr};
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
`;var Rx=`
${zv}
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
`;var Px=`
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
  breathTime *= ${Xr};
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
`,F0=`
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
`,Ix=`
varying vec2 printUV;
varying vec2 uTilt;
void main() {
  printUV = uv;
  vec3 eye = normalize(-modelViewMatrix[3].xyz);
  uTilt = vec2(dot(eye, normalize(modelViewMatrix[0].xyz)),
              dot(eye, normalize(modelViewMatrix[1].xyz)));
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
}
`,Lx=F0+Fa+Rm+`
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
`,Dx=F0+Fa+Rm+`
uniform sampler2D face;
uniform sampler2D spotPlate;
#if CARD_RANK == 0
${Ou}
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
`,kx=F0+Fa+Iv+`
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
${P2}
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
${Rx}
#elif CARD_RANK == 4
${Cx}
#endif

#if CARD_RANK == 4
vec2 subjectUV() {
  // Every pass samples the same moving silhouette, including shadow and outer glints.
  vec2 shift=clamp(subjectProjection*${3.6.toFixed(1)}+uTilt*${Dc},-${.216},${.216});
  vec2 portraitPoint=trimUV-vec2(0.,.135*uUrCharge);
  return (portraitPoint+shift+${.216})/(1.+2.*${.216});
}
vec4 urLayer(vec2 p) {
#if UR_LAYER == 0
  // Limit travel, not the sampled UV: an edge-on view never repeats the outer texel row.
  const float crop=${Ga}, bleed=(1.-crop)*.5;
  vec2 travel=clamp((p-trimUV)*crop-uTilt*${wr},-bleed,bleed);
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
`;function U0(t){return"vec3("+t.slice(1).match(/../g).map(n=>{let i=parseInt(n,16)/255;return(i<=.04045?i/12.92:((i+.055)/1.055)**2.4).toFixed(6)}).join(",")+")"}var Fx=`
uniform sampler2D machiningMap;
#if BACK_LEVEL == 3
const vec3 champagneValley=${U0(on.valley)};
const vec3 champagneFace=${U0(on.face)};
const vec3 champagnePeak=${U0(on.peak)};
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
  float run=(corner.x+corner.y-${qr.start.toFixed(1)})/${qr.span.toFixed(1)};
#if BACK_LEVEL == 2
  float flowPhase=run-uTime*${qr.silverRate}-quadrant*${qr.stagger};
#else
  float flowPhase=1.-run-uTime*${qr.goldRate}-quadrant*${qr.stagger};
#endif
  float head=studioStrip(flowPhase,.036), tail=studioStrip(flowPhase+.044,.062);
  metal+=rail*(flash*.82*head+face*.28*tail)*(.55+.45*float(BACK_DETAIL));
  return mix(original,metal,tool.a);
}
`;var Ux=`
${Yo}
float perimeterGlint(vec2 centered, float t) {
  float turns = atan(centered.y,centered.x+.000001)/6.2831853;
  return pow(abs(cos(6.2831853*(turns-t*.135))),19.);
}
`,Bx=`
vec3 titaniumFoilHue(float angle) {
  vec3 spectral=.5+.5*cos(6.2831853*(angle+vec3(.0,.33,.67)));
  return mix(vec3(.72,.80,.94),spectral,.68);
}
`,m5=`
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
`,g5=`
uniform sampler2D baseMap, backMaskMap;
uniform float uFoilCue;
#if BACK_DETAIL == 1
varying float vInspectionStrip;
uniform float uInspectionLight;
#endif
uniform float uTime, uRarityLevel;
varying vec2 printUV, uTilt;
${Fa}
#if BACK_LEVEL == 1
${Bx}
#endif
#if BACK_LEVEL == 0
${Ou}
#endif
const float TAU = 6.28318530718;
#if BACK_LEVEL == 4
${Ux}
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
${Jv}
#endif
#if BACK_LEVEL == 2 || BACK_LEVEL == 3
${Fx}
#endif
#if BACK_LEVEL == 4
${Gv}
${Wv}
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
`;function B0(t,e){let n=new Co(t.data,t.width,t.height,Ni);return n.flipY=!0,n.minFilter=rs,n.magFilter=ei,n.generateMipmaps=!0,n.anisotropy=e,n.needsUpdate=!0,n}function Nx(t,e,n,i,s,r){return new Dt({name:"CardBackHoloShader",defines:{BACK_LEVEL:n,BACK_DETAIL:Number(s)},uniforms:{baseMap:t,backMaskMap:{value:e},...r&&{machiningMap:{value:r}},uRarityLevel:{value:n},uTime:i,uIsFoil:{value:0},uFoilSweep:{value:1},uFoilCue:{value:0},uInspectionLight:{value:0}},vertexShader:m5,fragmentShader:g5,toneMapped:!1})}function Ox(t,e,n,i,s){t.onBeforeCompile=r=>{r.uniforms.uBackTime=e.uTime,r.uniforms.uIsFoil=e.uIsFoil,r.uniforms.uFoilSweep=e.uFoilSweep,r.uniforms.uBackSize={value:new Oe(i,s)},r.vertexShader=`varying vec2 vBackCoord; varying vec3 vBackView; uniform vec2 uBackSize;
`+r.vertexShader,r.vertexShader=r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vBackCoord=vec2(-position.x,position.y)/uBackSize;
      vec3 e=normalize(-modelViewMatrix[3].xyz);
      vBackView=vec3(-dot(e,normalize(modelViewMatrix[0].xyz)),dot(e,normalize(modelViewMatrix[1].xyz)),-dot(e,normalize(modelViewMatrix[2].xyz)));`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
      varying vec2 vBackCoord; varying vec3 vBackView; uniform float uBackTime;
      #define KIRA_CLOCK uBackTime
      #define KIRA_UR ${+(n===4)}
      ${Fa}
      ${n===1?Bx:""}
      ${n===4?Ux:""}`),r.fragmentShader=r.fragmentShader.replace("#include <metalnessmap_fragment>",`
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
      float edgeTime=uBackTime*mix(${Xr},1.,back);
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
      #include <opaque_fragment>`)},t.customProgramCacheKey=()=>"card-kira-bevel-"+n}function er(t,e,n=!1){let i=new ti(t);return i.colorSpace=n?Is:An,i.premultiplyAlpha=n,i.anisotropy=e.anisotropy||1,i.minFilter=rs,i.magFilter=ei,i}function dd(t,e){let n=t.userData.cancelPrint;t.userData.cancelPrint=()=>{n?.(),e.dispose()}}function x5(t,e,n,i,s=1024){let r,a=e.sheet(n,i,s,()=>{r&&(r.needsUpdate=!0)});return dd(t,a),r=er(a.canvas,e),r}function Wx(t,e){let n=new Map,i={value:0};return{time:i,material(s,r,a){let o=s.mystery?0:dn(s),{canvas:l}=t.sheet("back",s,o>=3?r:Math.min(r,2048)),c=n.get(o);if(c?.baseMap.value.image!==l){let u=er(l,t);if(o>=3&&(u.anisotropy=e),u.userData.sharedCardBack=!0,c)c.baseMap.value.dispose(),c.baseMap.value=u;else{let d=o===4?T2():o>=2?w2(o):null;c={baseMap:{value:u},mask:B0(t.backMask(o),u.anisotropy),machining:d?B0(d,u.anisotropy):null,materials:[]},o===3&&(c.mask.userData.sharedCardBack=!0,c.machining.userData.sharedCardBack=!0),n.set(o,c)}}let f=Number(a),h=c.materials[f];return h||(h=Nx(c.baseMap,c.mask,o,i,f,c.machining),h.userData.sharedCardBack=!0,c.materials[f]=h),h},dispose(){for(let{baseMap:s,mask:r,machining:a,materials:o}of n.values()){for(let l of o)l?.dispose();s.value.dispose(),r.dispose(),a?.dispose()}n.clear()}}}var N0,O0,Vx;function y5(t,e,n,i,s,r,a,o,l){let c={uTime:{value:0},uRarityLevel:{value:i},flash:{value:0},uSkillSweep:{value:0},uSkillWeight:{value:1},seed:{value:fs(n.id)%113},uIsFoil:{value:+(!n.mystery&&!!n.isFoil)},uFoilSweep:{value:r},uStatPulse:{value:0},uFusionFlash:{value:0},uAscendProgress:{value:0},uMaxArrival:{value:+!!n.isMaxBreakNow},uRevealInk:{value:+!!n.revealInk},uNameSpan:{value:new Oe(0,1)},uKiraArrival:{value:0},uNewPulse:{value:0},kiraPrint:{value:null}},f=!n.mystery&&(n.revealInk||l==="reveal"&&n.isFoil);if(!o&&c.uIsFoil.value||f){let h=yx(n,i,s,r);c.uNameSpan.value.fromArray(h.nameSpan);let u=er(h.canvas,e,!0);c.kiraPrint.value=u,t.userData.paintFoil=(d,p)=>{h.paint(d,p)&&(u.needsUpdate=!0)}}if(o){let h=e.sheet(f?"flat-reveal-front":"flat-front",n,s,()=>{u.needsUpdate=!0});dd(t,h);let u=er(h.canvas,e);if(!l){let p=new Yt({map:u,toneMapped:!1});return p.uniforms=c,p}c.face={value:u};let d={CARD_RANK:i};return f&&(d.COMPACT_REVEAL_INK=1),l==="display"&&(d.COMPACT_DISPLAY=1),new Dt({defines:d,uniforms:c,vertexShader:Ix,fragmentShader:Lx})}if(i<2)if(n.mystery)c.face=e.cardBacks.material(n,s,!1).uniforms.baseMap;else{let h=a??e.sheet("webgl-front",n,s,()=>{c.face.value.needsUpdate=!0,c.spotPlate&&(c.spotPlate.value.needsUpdate=!0)});dd(t,h),c.face={value:er(h.canvas,e)},h.spotPlate&&(c.spotPlate={value:er(h.spotPlate,e,!0)})}else{let h=[],u=new ct,d=a??e.sheet("layers",n,s,()=>{for(let g of h)g.needsUpdate=!0;if(u.set(d.layers.accentColor),i===4&&d.layers.featureCenter){let{x:g,y:v,rx:m,ry:M}=d.layers.featureCenter;c.uFeatureCenter.value.set(g,1-v,m,M)}i>=3&&(c.uSeparateSubject.value=Number(d.layers.hasSubject))});dd(t,d);let p=(g,v,m)=>{let M=er(v,e,m);h.push(M),c[g]={value:M}};if(u.set(d.layers.accentColor),c.accent={value:u},p("hud",d.layers.hud,!0),p("subject",d.layers.subject,!0),i>=3&&(p("scenePrint",d.layers.scene),c.uSeparateSubject={value:Number(d.layers.hasSubject)}),i===3){p("ssrRegistration",d.layers.ssrGuide,!0);let g=v=>v.map(m=>{let M=er(m,e,!0);return M.wrapS=M.wrapT=Br,M});N0??=g(Lm()),O0??=g(Dm()),c.ssrFirstStars={value:N0[0].clone()},c.ssrSecondStars={value:N0[1].clone()},c.ssrGildedFirst={value:O0[0].clone()},c.ssrGildedSecond={value:O0[1].clone()}}if(i===4){c.uUrCharge={value:0};let g=d.layers.featureCenter||{x:.5,y:.3,rx:.082,ry:.057};c.uFeatureCenter={value:new sn(g.x,1-g.y,g.rx,g.ry)},p("subjectFoil",d.layers.subjectFoil,!0),c.numberPrint={value:er(d.layers.numberPlate,e,!0)},c.uNumberUv={value:new sn().fromArray(cx)},Vx??=er(h0(),e,!0),c.bezelPrint={value:Vx.clone()}}}return new Dt({name:["Printed Card","Printed Card","Printed Card","Champagne Violet Relief","Holographic Diffraction Foil"][i],defines:{CARD_RANK:i},uniforms:c,vertexShader:Px,fragmentShader:i<2?Dx:kx})}function $a(t,e={},{printWidth:n=t.detailWidth,backFacing:i=!1,fullBack:s=!0,sweep:r=1,foilCue:a=!1,frontSheet:o,newBadge:l=e.newBadge,deferFront:c=!1,flatFront:f=!1,compactEffects:h}={}){let u=new kt,d=Nc,p=Oc,g=.065,v=e.mystery?0:dn(e),m=v===0?{color:2434860,metalness:0,roughness:.93}:v===1?{color:7964310,metalness:.76,roughness:.46}:{color:14278375,metalness:.83,roughness:.37},M=new Ys({...m,clearcoat:v===0?0:.33,clearcoatRoughness:.32,iridescence:v===3?.56:0,iridescenceIOR:1.42,iridescenceThicknessRange:[150,465]}),{face:_,rim:x}=Ex(d,p,g,t.touchStage.matches);Vt(u,x,M).castShadow=!0;let E;function A(){if(E)return;E=y5(u,t,e,v,n,r,o,f,h);let{uIsFoil:y}=E.uniforms;if(!f&&(v>=2||y.value)&&Ox(M,E.uniforms,v,d,p),!f&&v===4){let S=[-.045,0,.028,.042],R=["Scene","Bezel","Character Glints","Foreground and HUD"];S.forEach((F,k)=>{let L=k===0?E:new Dt({vertexShader:E.vertexShader,fragmentShader:E.fragmentShader,uniforms:E.uniforms,transparent:!0,depthWrite:!1});L.name="UR "+R[k],L.defines={CARD_RANK:4,UR_LAYER:k,UR_DEPTH:F.toFixed(3)},Vt(u,_,L,0,0,F).castShadow=k===1})}else Vt(u,_,E).castShadow=!0;if(l){let S=new ti(I0());S.colorSpace=An,S.minFilter=S.magFilter=ei,S.generateMipmaps=!1,S.repeat.x=1/21;let R=d*.32,F=R/D0,k=Vt(u,new Wt(R,F),new Yt({map:S,alphaTest:.5}),d*(.11-.5),p*(.5- -.005),v===4?.065:.023);k.onBeforeRender=()=>{S.offset.x=P0(t.cardBacks.time.value)/21}}u.userData.surface=E.uniforms}c?u.userData.mountFront=A:A();let b=Vt(u,_,M);b.quaternion.set(0,1,0,0),b.castShadow=!0;function w(){b.material=t.cardBacks.material(e,n,s),b.onBeforeRender=()=>{let y=b.material;y.uniforms.uIsFoil.value=E?.uniforms.uIsFoil.value??+(!e.mystery&&!!e.isFoil),y.uniforms.uFoilSweep.value=E?.uniforms.uFoilSweep.value??r,y.uniforms.uFoilCue.value=Number(a),y.uniforms.uInspectionLight.value=u.userData.inspectionLight??0,y.uniformsNeedUpdate=!0}}return!s&&!i&&!e.mystery?u.userData.mountBack=w:w(),u.userData.card=e,u}function W0(t,e){let n=t?.userData.surface.uFoilSweep;!n||n.value===e||(n.value=e,t.userData.paintFoil?.(e))}var Hx=new H,_5=new H;function Xx(t,e,n){n.getWorldPosition(Hx),t.traverseVisible(i=>{let s=i.userData;if(s.surface){let r=s.surface,a=r.uRarityLevel.value===0&&r.uIsFoil.value<.5&&r.uFoilSweep.value>=1&&!(r.uKiraArrival.value>0&&r.uKiraArrival.value<1);r.uTime.value=a?0:e}s.mountBack&&i.worldToLocal(_5.copy(Hx)).z<0&&(s.mountBack(),delete s.mountBack)})}function z0(t,e){return 1-Math.abs(t*e%1*2-1)}function tr(t,e,n){let i=t*2-1,s=e*2-1,r=Math.max(0,1-Math.abs(e-xi)/.014),a=i*(yi*.5-.021*(1-s*s)-r*.048),o=Math.min(e,1-e),l=e===1?z0(t,43)*.045:e===0?-z0(t,43)*.032:0,c=Math.max(0,1-Math.abs(e-xi)/.012)*(z0(t,28)*.023+Math.sin(t*14)*.01),f=s*Qr*.5+l+c,h=Math.pow(Math.max(0,Math.sin(Math.PI*t)*Math.sin(Math.PI*e)),.57),u=1-Math.min(1,Math.exp(-o*27)),d=Math.exp(-Math.pow((Math.abs(i)-.76-.092*Math.sin(9*e+n))*14,2))*.044,p=Math.exp(-Math.pow((Math.abs(i)-.48-.38*Math.cos(5*e))*19,2))*.028,g=Math.sin(e*58+Math.cos(i*19))*Math.pow(Math.abs(i),2.7)*.018,v=Math.max(0,1-o/.084),m=.008*Math.cos(t*Math.PI*108),M=.025+v*m+(1-v)*(h*.201-(d+p-g)*u);return[a,f,n*Math.max(.012,M)]}var qx=[tr(0,xi,1),tr(1,xi,1),tr(.5,1,1),tr(.5,0,1)];function Gx(t,e,n,i){let s=i?68:129,r=Math.max(6,Math.round((e-t)*(i?32:94))),a=[],o=[],l=[];for(let f=0;f<=r;f++)for(let h=0;h<=s;h++){let u=h/s,d=t+(e-t)*f/r;a.push(...tr(u,d,n)),o.push(n>0?u:1-u,d)}for(let f=0;f<r;f++)for(let h=0;h<s;h++){let u=f*(s+1)+h,d=u+1,p=u+s+1,g=p+1;n>0?l.push(u,d,p,d,g,p):l.push(u,p,d,d,p,g)}let c=new Gt;return c.setAttribute("position",new At(a,3)),c.setAttribute("uv",new At(o,2)),c.setIndex(l),c.computeVertexNormals(),c}function M5(t,e){let n=[],i=[],s=[];function r(l){let c=n.length/3;for(let[f,h]of l)n.push(...tr(f,h,1),...tr(f,h,-1)),t===xi&&s.push(f,f);for(let f=0;f+1<l.length;f++){let h=c+f*2;i.push(h,h+1,h+2,h+1,h+3,h+2)}}for(let l of[0,1])r(Array.from({length:65},(c,f)=>[l,t+(e-t)*f/64]));for(let l of[t,e])l!==xi&&r(Array.from({length:130},(c,f)=>[f/129,l]));let a=e===xi?-1:1;for(let l of[1,-1]){let c=n.length/3;for(let f=0;f<=129;f++){let[h,u,d]=tr(f/129,xi,l);if(n.push(h,u,d,h,u+a*.045,d*.83),t===xi&&s.push(f/129,f/129),f<129){let p=c+f*2;i.push(p,p+1,p+2,p+1,p+3,p+2)}}}let o=new Gt;return o.setAttribute("position",new At(n,3)),o.setIndex(i),o.computeVertexNormals(),s.length&&(o.userData.sealColumns=s),o}function $x(t){let e=(xi-.5)*Qr,n=new Map,i=t.children.map(({geometry:o})=>{let l=o.getAttribute("position"),c=o.getAttribute("uv"),f=l.array.slice(),h=o.userData.sealColumns??Float32Array.from({length:l.count},(u,d)=>c?l.getZ(d)>0?c.getX(d):1-c.getX(d):l.getX(d)/yi+.5);for(let u of h)n.set(u,null);return l.setUsage(xr),{geometry:o,position:l,base:f,columns:h}}),s=0,r=0,a=0;return o=>{if(!(o.progress===s&&o.direction===r&&o.strength===a)){s=o.progress,r=o.direction,a=o.strength;for(let l of n.keys())n.set(l,ad(l,o));for(let{geometry:l,position:c,base:f,columns:h}of i){for(let u=0;u<c.count;u++){let{offset:d,rise:p,depth:g,sin:v,cos:m}=n.get(h[u]),M=u*3,_=f[M+1]-e;c.setXYZ(u,f[M]+d*yi+_*v,e+p*yi+_*m,f[M+2]+g*yi)}c.needsUpdate=!0,l.getAttribute("normal")&&l.computeVertexNormals()}}}}var V0=new Map;function pd(t,e,n=!1){let i=new kt,s=new kt,r=new kt;i.add(s,r);let a=x5(i,t,"pack",{seriesId:e},n?512:1024),o=new Ys({map:a,color:16777215,metalness:.47,roughness:.31,clearcoat:.79,clearcoatRoughness:.22,iridescence:.28,iridescenceIOR:1.48,iridescenceThicknessRange:[170,455]}),l=new Ys({map:a,color:16777215,metalness:.27,roughness:.34,clearcoat:.46,emissive:2760192,emissiveIntensity:.42}),c=new Ys({color:12897495,metalness:.89,roughness:.31,clearcoat:.3,side:_n}),f=new mi({color:2567217,metalness:.74,roughness:.3});V0.has(n)||V0.set(n,[[0,xi],[xi,1]].map(([h,u])=>({front:Gx(h,u,1,n),back:Gx(h,u,-1,n),edge:M5(h,u)})));for(let[h,[u,d]]of[[s,o],[r,l]].entries()){let{front:p,back:g,edge:v}=V0.get(n)[h],m=Vt(u,p.clone(),d);m.castShadow=!0,Vt(u,g.clone(),c),Vt(u,v.clone(),c)}C0(s,1.93,.026,.16,.011,f,0,1.18,0,.003);for(let h of[.033,.963]){let u=[];for(let p=0;p<54;p++){let g=(p+.5)/54,v=tr(g,h-.026,1),m=tr(g,h+.025,1);v[2]+=.002,m[2]+=.002,u.push([v,m])}let d=ta(h>.5?r:s,u,h>.5?13933312:6910850,.44);h>.5&&(d.geometry.userData.sealColumns=u.flatMap((p,g)=>Array(2).fill((g+.5)/u.length)))}return C0(s,.145,2.55,.018,.015,f,.17,-.09,-.206,.006),{pack:i,lower:s,strip:r}}var Tr=1.9,Kn=.84,ds=.055,Us=512,us=3,Yx=[{colors:[[194,208,232]],reach:.06,power:.68,dust:3,rim:"#dee9ff"},{colors:[[89,166,253]],reach:.105,power:.92,dust:8,rim:"#8bc7ff"},{colors:[[156,99,250],[207,145,255]],reach:.16,power:1.13,dust:16,rim:"#bf8aff"},{colors:[[255,168,51],[255,209,103]],reach:.235,power:1.42,dust:28,rim:"#ffba50",burst:{hold:.26,duration:.42,colors:[[255,158,24],[255,221,132],[255,178,44]],angles:[-.22,.03,.24]}},{colors:[[99,221,244],[178,126,254],[251,144,187],[255,194,104]],reach:.3,power:1.65,dust:41,rim:"#ffe1c0",burst:{hold:.62,duration:.8,spread:2.7,colors:[[0,199,255],[255,240,211],[224,21,247]],angles:[-1.27,.02,1.18]}}],ia=t=>Yx[t]??Yx[0],kn=t=>Math.min(1,Math.max(0,t)),al=t=>(1-kn(t/.28))**2;function md(t,e){if(e||t?.rank!==4||!t.burstAge)return null;let n=(t.burstAge-.065)/.53;return n<=0||n>=1?null:{offset:.04+.47*n,drop:.035+.44*n,power:kn(n*11)*(1-n)*al(t.exit)}}function b5(t,e,n){let i=new Float32Array(e*n);for(let s=0;s<n;s++){let r=Kn-(s+.5)/n*(Kn+ds);for(let a=0;a<e;a++){let o=((a+.5)/e-.5)*t,l=Math.abs(o),c=kn((t/2-l)/.22)*Math.exp(-l*1.1),f=r-.051-o*.038,h=Math.exp(-Math.abs(f)/(.009+l*.006)),u=Math.exp(-Math.abs(f)/.046-l*1.4),d=.052+l*(.09+.18*l)+.018*Math.sin(o*8),p=(r-d)/(.015+l*.058),g=Math.exp(-p*p)*(.32+.68*Math.cos(4.2*p+4*o)**4);i[s*e+a]=c*(3.6*h+.48*u+1.8*g)*kn((r+ds)/.034)}}return i}function Kx(t,e,n,i){let s=t-e*(i?.39:.32)-(i?Math.abs(n-1)*.13:0);return s>0?kn(s/.085)*Math.exp(-s*(i&&n===1?8:4.8))*kn((1-t)*8):0}function gd(t,e){let n=!e&&ia(t.rank).burst;return!n||!t.burstAge||t.burstAge>=n.duration?0:Kx(t.burstAge/n.duration,0,1,t.rank===4)}function S5(t,e,n){let i=t.burst?.spread??Tr,s=hs(7193),r=Array.from({length:27},()=>({x:s(),radius:.003+s()**2*.051,transmission:.16+s()**2*1.2})),a=new Float32Array(Us);for(let p=0;p<Us;p++){let g=p/(Us-1),v=.09;for(let m of r)v+=m.transmission*Math.exp(-(((g-m.x)/m.radius)**2));a[p]=v}let o=e*n,l=new Uint16Array(o*us),c=new Float32Array(o*us),f=t.burst?new Float32Array(o*us):null,h=new Float32Array(n),u=Float32Array.from({length:Us},(p,g)=>{let v=g/(Us-1);return kn((v-.016)/.045)*kn((.48-v)/.18)*(.5+.5*Math.cos(113*v+Math.sin(21*v)))**4});for(let p=0;p<n;p++){let g=Kn-(p+.5)/n*(Kn+ds);h[p]=Math.exp(-Math.abs(g)/.019);for(let v=0;v<us;v++){let m=Math.max(0,g),M=1+m*(.58+.42*v),_=m*(v-.85)*.19,x=Math.exp(-m/(t.reach*(.76+v*.2)))*Math.exp(Math.min(0,g)/.009)*kn((Kn-g)/.14);for(let E=0;E<e;E++){let A=((E+.5)/e-.5)*i;if(f){let R=t.burst.angles[v],F=(v-1)*.155,k=.088+m*(v===1?.13:.23),L=(A-F-R*m)/k,B=Math.cos(L*10+v)*.5+.5,Y=kn((i/2-Math.abs(A))/.13);f[(p*e+E)*us+v]=Math.exp(-L*L-m*2.6)*(.6+B**3)*Y*kn((Kn-g)/.16)*Math.exp(Math.min(0,g)/.009)}let b=.5+(A-_)/M;if(b<=0||b>=1)continue;let w=Math.round(b*(Us-1)),y=(p*e+E)*us+v;l[y]=w;let S=kn(Math.min(b,1-b)/.018);c[y]=x*S*(.19+a[w]*(.62-v*.12))}}}let d=t.burst?.spread?b5(i,e,n):null;return{origins:l,energy:c,core:h,plumes:f,flare:d,filaments:u}}function w5(){let t=hs(1231),e=Float32Array.from({length:256},()=>t()),n=new Float32Array(16384);function i(s,r,a){let o=Math.floor(s),l=Math.floor(r),c=s-o,f=r-l,h=c*c*(3-2*c),u=f*f*(3-2*f),d=(p,g)=>e[(p&a)+(g&15)*16];return(d(o,l)*(1-h)+d(o+1,l)*h)*(1-u)+(d(o,l+1)*(1-h)+d(o+1,l+1)*h)*u}for(let s=0;s<128;s++)for(let r=0;r<128;r++)n[s*128+r]=.45+i(r/16,s/8,7)*.62+i(r/4,s/4,15)*.21;return n}function vd(t=!1){let e=t?176:352,n=Math.round(e*(Kn+ds)/Tr),i=Wn(e,n),s=i.getContext("2d"),r=s.createImageData(e,n),a=new Float32Array(Us),o=w5(),l=hs(923),c=Array.from({length:41},()=>({u:l(),phase:l(),speed:.3+l()*.48,size:.45+l()**2*1.1,drift:(l()-.5)*.12,rise:.12+l()*.88})),f=new Float32Array(us),h=new Float32Array(us),u=new Float32Array(e),d,p,g,v,m,M,_,x;function E(A,b,w){let y=ia(A.rank),{progress:S,direction:R,strength:F,exit:k}=A,L=!w&&y.burst&&A.burstAge>0&&A.burstAge<y.burst.duration?A.burstAge/y.burst.duration:0,B=y.burst?.spread??Tr,Y=w?-1:Math.floor(b*30);if(y===d&&Y===g&&S===v&&k===M&&F===m&&R===_&&L===x)return!1;y!==d&&(p=S5(y,e,n)),d=y,g=Y,v=S,M=k,m=F,_=R,x=L;for(let Ce=0;Ce<Us;Ce++){let Fe=Ce/(Us-1),W=S-(R>0?Fe:1-Fe),ae=y.burst&&!w?1+.34*Math.sin(b*5.1-R*Fe*16)+.18*Math.sin(b*3.8+Fe*31):1;a[Ce]=kn(W/.045)*F*ae}let{origins:ee,energy:K,core:fe,plumes:pe,flare:_e,filaments:ke}=p,{colors:Ge}=y,ue=r.data,xe=Math.max(0,Y)/30,Ie=Math.floor(xe*4),me=Math.floor(xe*12),ne=y.power,Pe=w?0:1-kn((A.burstAge??0)/.16);if(_e&&L)for(let Ce=0;Ce<e;Ce++){let Fe=Math.abs((Ce+.5)/e-.5)*2,W=L-.09-Fe*.34;u[Ce]=W>0?28*kn(W/.055)*Math.exp(-5.2*W)*kn((1-L)*7):0}for(let Ce=0,Fe=0;Ce<n;Ce++){let W=fe[Ce],ae=w?ne*W:ne,P=(Ce+me&127)*128,Z=Math.max(0,Kn-(Ce+.5)/n*(Kn+ds)),oe=Pe*kn((Z-.015)/.09);for(let ie=0;ie<us;ie++){let se=.5+.5*Math.cos(xe*4.1-Z*12.5+ie*.85);h[ie]=.58*oe*se*se}if(L)for(let ie=0;ie<us;ie++)f[ie]=24*Kx(L,Z,ie,A.rank===4);for(let ie=0;ie<e;ie++,Fe++){let se=Fe*us,Ue=0,Se=0;for(let st=0;st<us;st++){let et=ee[se+st],Tt=K[se+st]*a[et]*(1+ke[et]*h[st]);Ue+=Tt,Se+=et*Tt}let I=Fe*4,C=L?f[0]*pe[se]:0,Q=L?f[1]*pe[se+1]:0,ge=L?f[2]*pe[se+2]:0,ye=_e&&L?_e[Fe]*u[ie]:0,ce=C+Q+ge+ye;if(Ue+ce<.002||ae<.002){ue[I+3]=0;continue}let je=Se/Math.max(1e-6,Ue)/(Us-1)*(Ge.length-1),ze=Math.min(Ge.length-1,Math.floor(je)),$e=Ge[ze],ut=Ge[Math.min(Ge.length-1,ze+1)],we=je-ze,Je=o[P+(ie+Ie&127)],ht=Ue*ae*(Je+W*.48),pt=ht+ce,ot=kn((ht*.4+W*.74)*Math.min(1,Ue)+W*ce*.19);for(let st=0;st<3;st++){let et=$e[st]+(ut[st]-$e[st])*we;if(ce){let Tt=y.burst.colors,J=ie<e/2?Tt[0]:Tt[2],We=Math.min(.95,ye*.022),Me=J[st]+(255-J[st])*We;et=(et*ht+Tt[0][st]*C+Tt[1][st]*Q+Tt[2][st]*ge+Me*ye)/pt}ue[I+st]=et+(255-et)*ot}ue[I+3]=255*(pt/(1+pt))}}if(s.putImageData(r,0,0),!w){s.fillStyle=y.rim,s.shadowColor=y.rim,s.shadowBlur=2;for(let Ce=0;Ce<y.dust;Ce++){let Fe=c[Ce],W=(Fe.phase+xe*Fe.speed)%1,ae=a[Math.round(Fe.u*(Us-1))];if(!ae)continue;let P=(.5+(Fe.u-.5+Fe.drift*W)/B)*e,Z=W*Fe.rise*y.reach*(1.4+k),oe=(Kn-Z)/(Kn+ds)*n;s.globalAlpha=kn(ae*Math.sin(Math.PI*W)**2*.85),s.beginPath(),s.arc(P,oe,Fe.size,0,2*Math.PI),s.fill()}if(L){let Ce=A.rank===4,Fe=e/B,W=n/(Kn+ds);s.lineCap="round";for(let ae=0;ae<y.dust;ae++){let P=c[ae],Z=L-.2*P.phase;if(Z<=0)continue;let oe=P.u-.5,ie=oe*(Ce?3.6:.56)+P.drift,se=.28+P.rise*(Ce?.86:.72),Ue=e/2+(oe*.83+ie*Z)*Fe,Se=(Kn-Z*se+.16*Z*Z)*W;if(s.strokeStyle=Ce?oe<0?"#64f6ff":"#ff8eff":"#ffcb63",s.globalAlpha=kn(Z*24)*(1-L)*kn(Se/8)*kn(Math.min(Ue,e-Ue)/8),s.lineWidth=P.size,s.beginPath(),s.moveTo(Ue-ie*Fe*.025,Se+se*W*.025),s.lineTo(Ue,Se),s.stroke(),Ce&&ae%3===0){let I=Math.sin(Z*16+P.phase*5)**6;s.save(),s.translate(Ue,Se),s.rotate(P.phase*4+Z*(5+P.speed*9)),s.fillStyle=I>.5?"#fff6ce":s.strokeStyle,s.shadowColor=s.fillStyle,s.shadowBlur=2+I*4,s.beginPath(),s.ellipse(0,0,1+P.size*1.8,.3+I,0,0,2*Math.PI),s.fill(),s.restore()}}}s.globalAlpha=1,s.shadowBlur=0}return!0}return{canvas:i,paint:E}}var T5={saber:"melee",shielder:"melee",ranger:"ranged",caster:"magic",ex:"phase"};function X0(t){return t.type==="reflect"?"reflect":t.cue?t.cue:["heal","relay","skip"].includes(t.type)?t.type:["burn","mine","poison"].includes(t.type)||t.type==="skill"&&t.text?.includes("\u5EF6\u65F6\u96F7\u5F15\u7206")?"dot":t.type==="overheat"||!(t.damage||t.absorbed||t.type==="dodge")?"status":t.actor===t.target?"dot":t.type==="burst"?"magic":T5[t.actorClass]||"melee"}var jx="#eef4ff",Er="#ffb830",nr="#4be8c8",Li="#49d2ff",ps="#ffd24c",ii="#fff6d6",Ar="#bcefff",xd="#eaf8ff",sa=Math.PI*2,Mn=(t,e,n=1)=>[t*Math.cos(e),t*Math.sin(e)*n],ln=(t,e=32,n=0,i=1)=>Array.from({length:e+1},(s,r)=>Mn(t,n+r/e*sa,i)),Bs=(t,e,n=4,i=.31)=>Array.from({length:2*n+1},(s,r)=>Mn(r%2?t*i:t,e+r*Math.PI/n)),ft=(t,e,n,i,s,r=!1)=>t(e,n,i,s,r,!0),li="#e62e8a",ra="#150628";function yd(t,e,n,i,s,r=""){let a=i.role==="secondary",o=r==="ex",l=!a&&(n==="SSR"||n==="UR"||n==="burst"),c=o?Et:i.castStyle==="support"?zt:i.castStyle==="trick"?Bn:s,f=o?li:Bn,{progress:h,lift:u,weight:d,gesture:p}=e,g=u*d,v=1+(a?.18:.46)*(1-h),m=Math.max(0,(h-.84)/.16)**2;for(let _=0;_<(l||o?2:1);_++){let x=_?-p*.23:l||o?.16*(1-h):0,E=v+.13*_,A=([b,w])=>[b*Math.cos(x)-w*Math.sin(x),b*Math.sin(x)+w*Math.cos(x)];for(let b of[-1,1])for(let w of[-1,1]){let y=b*.83*E,S=w*1.15*E,R=[[y-b*.3,S],[y,S],[y,S-w*.28]].map(A);t(R,_?f:c,.065,g*.46),ft(t,R,o&&_?"#f0c6ff":Xt,.018,g*(.48+.39*m))}}let M=.13+.14*(1-h);if(ft(t,[[-M,0],[M,0]],Xt,.013,g*(.19+.57*m)),ft(t,[[0,-M],[0,M]],Xt,.013,g*(.19+.57*m)),o){let _=.92+.26*(1-h),x=h*1.15,E=ln(_,4,x).map(([A,b])=>[A*.86+b*.14,b*1.12]);t(E,ra,.085,g*.58),ft(t,E,Et,.024,g*(.62+.35*m)),ft(t,ln(_*.84,4,-x*.8).map(([A,b])=>[A*.86-b*.12,b*1.08]),li,.018,g*(.54+.38*m)),ft(t,ln(.92+.18*(1-h),36,-h*2.4,.92),Et,.016,g*(.42+.45*m));for(let A=0;A<4;A++){let b=A*sa/4+x*.5,w=_*1.14,y=_*.82;ft(t,[Mn(w,b),Mn(y,b)],A%2?li:"#e3b8ff",.022,g*(.45+.5*m))}}if(l&&!o&&ft(t,ln(.83+.24*(1-h),36,-h*3,.86),c,.018,g*(.27+.5*m)),l||o||i.castStyle==="support"){let _=o?l?12:8:l?10:5;for(let x=0;x<_;x++){let E=(h*(o?2.4:2.1)+x*.38197)%1,A=Math.cos(x*2.4+h)*(.64+E*.38),b=-1.07+E*2.24,w=o?ln(.052+.026*m,4,E*5).map(([y,S])=>[A+y,b+S]):Bs(.043+.032*m,E*7).map(([y,S])=>[A+y,b+S]);ft(t,w,o?x%2?li:"#d29dff":x%2?zt:c,.015,g*Math.sin(E*Math.PI))}}}function _d(t,e,n,i){if(e==="magic"){let s=o=>o.map(([l,c])=>[l*.47,c+l*.15]),r=n*.72,a=Math.max(0,1-Math.abs(1-n)*5);t(s(ln(.71,40)),"#10476b",0,i*.26,!0),ft(t,s(ln(.73,40)),Li,.025,i),ft(t,s(ln(.53,36)),ps,.016,i*.8),ft(t,s(Bs(.5,r,8,.71)),ii,.016,i*.82);for(let o=0;o<24;o++){let l=o*sa/24+r;ft(t,s([Mn(.62,l),Mn(o%3?.66:.7,l)]),o%3?Li:ii,.014,i)}ft(t,s(Bs(.24,-r)),ii,.018,i,!0),ft(t,s(ln(.78+.07*a,40)),ii,.022,i*a)}else if(e==="phase"){let s=(l,c)=>l.map(([f,h])=>[f*c+h*.26,h*.5]),r=Math.min(1,.35+n*.75),a=Math.max(0,1-Math.abs(1-n)*4),o=s(ln(.84*r,4,n*.42),1.24);t(o,ra,0,i*.94,!0),t(s(ln(.94*r,4,n*.42),1.28),"#260a47",.082,i*.65),ft(t,o,Et,.054,i),ft(t,s(ln(.67*r,4,-n*.36),1.08),li,.034,i),ft(t,s(ln(.44*r,4,n*.65),.92),"#f2d8ff",.018,i*(.75+.25*a)),ft(t,s(Bs(.62*r,n*.9,4,.28),1.15),Et,.022,i*.86),ft(t,[[-.44*r,.14],[-.15,-.07],[.08,.06],[.42*r,-.15]],"#f0b8ff",.022,i*.88);for(let l of[-1,0,1]){let c=l*.26*r;ft(t,[[c,-.12],[c*.55,-.42-.16*a],[0,-.58-.18*a]],l===0?"#ffe0ff":li,l===0?.024:.016,i*.84)}a>.01&&ft(t,s(ln(.92+.14*a,4,n*.42),1.28),"#ffe6ff",.026,i*a)}else{let s=[[-.52,.6],[.38,.6],[.62,.34],[.49,-.32],[0,-.71],[-.49,-.32],[-.62,.34],[-.52,.6]];t(s,Et,0,i*.26,!0),ft(t,s,Er,.042,i*.74),ft(t,s.map(([r,a])=>[r*.88,a*.88]),Xt,.022,i),ft(t,[[-.25,0],[0,.23],[.25,0],[0,-.23],[-.25,0]],Xt,.023,i)}}function Md(t,e,n,i,s=1.2){if(e==="ranged"){let r=(a,o)=>{let l=c=>c.map(([f,h])=>[f-a,h]);t(l([[-.79,0],[.1,0]]),"#176b62",.074,.72*o),ft(t,l([[-.76,0],[.07,0]]),nr,.037,o),ft(t,l([[-.14,0],[-.01,.071],[.135,0],[-.01,-.071]]),ii,0,o,!0);for(let c of[-1,1])ft(t,l([[-.82,c*.08],[-.63,c*.064],[-.52,0]]),nr,.02,.82*o)};i&&n>.26&&r(.32,.32),r(0,1);return}if(e==="reflect"){for(let r of[0,.23,.46])ft(t,ln(.21,4).map(([a,o])=>[a-r,o*1.47]),Er,.04,1-r),ft(t,ln(.16,4).map(([a,o])=>[a-r,o*1.47]),Xt,.02,1-r);return}if(e==="phase"){let r=Math.max(.75,n*s);t([[-r,0],[.22,0]],ra,.22,.88),ft(t,[[-r,0],[.26,0]],Et,.105,.86),ft(t,[[-r*.92,0],[.3,0]],"#f6d8ff",.034,.98);let a=[[-.82,.03],[-.38,.22],[-.06,.24],[.36,0],[-.06,-.24],[-.38,-.22],[-.82,.03]];t(a,ra,0,.96,!0),ft(t,a,Et,.046,.95),ft(t,[[-.56,0],[-.2,.11],[.22,0],[-.2,-.11],[-.56,0]],li,.03,.94);for(let o of[.26,.64]){let l=-r*o;ft(t,ln(.26*(1-o*.3),4,o*2+n*4).map(([c,f])=>[l+c*.35,f*1.45]),o<.5?li:Et,.026,.84)}for(let o of[-1,1]){let l=Array.from({length:10},(c,f)=>[-f*r/9,o*(.24-f*.014)+.046*Math.sin(f*4.7+n*24)]);ft(t,l,o<0?li:Et,.028,.86);for(let c=1;c<5;c++){let f=-c*r*.22,h=o*(.26+.06*Math.sin(c*4+n*10));ft(t,[[f,h],[f-.09,h-.04]],"#dcb0ff",.016,1-c*.16)}}return}t([[-.88,0],[-.3,.15],[.16,.095],[.29,0],[.16,-.095],[-.3,-.15]],"#176e9d",0,.78,!0),ft(t,[[-.76,0],[-.28,.081],[.24,0],[-.28,-.081]],Li,0,.82,!0),ft(t,[[-.5,0],[.015,.043],[.28,0],[.015,-.043]],ii,0,.99,!0),ft(t,Bs(.19,n*5),ps,.018,.86);for(let r of[-1,1]){ft(t,[[-.24,r*.14],[-.7,r*.14],[-.94,r*.23]],Li,.018,.77),ft(t,[[-.36,r*.21],[-.59,r*.21]],ps,.013,.63);for(let a=0;a<3;a++){let o=-.43-a*.25,l=r*(.19+a*.045);ft(t,Bs(.043-a*.007,0).map(([c,f])=>[o+c,l+f]),ii,.011,.79-a*.17)}}}var A5=Array.from({length:11},(t,e)=>{let n=(e+.19*Math.sin(e*712))*sa/11,[i,s]=Mn(1,n),r=.96/Math.max(Math.abs(i)/.775,Math.abs(s)/1.085),a=Mn(r,n),o=Mn(r*.43,n+Math.sin(e*9)*.25),l=Mn(r*.71,n-.09);return[[[0,0],o,l,a],[o,Mn(r*.72,n+.23),Mn(r*.89,n+.31)],[l,Mn(r*.88,n-.25)]]}).flat(),zc=[[[-.91,-.43],[1,-.27],[-.27,.84]],[[-.85,-.58],[.53,-.43],[.91,.69],[-.49,.36]],[[-.73,-.35],[.89,-.76],[.26,.88]]],Zx=["#ffffff","#e4f6ff","#b8e8ff"];function bd(t,e){if(t.isFoil||t.rarity==="SSR"||t.rarity==="UR"){if(e%13===0)return"#fff1cc";if(e%11===0)return"#b8eff8"}return Zx[e%Zx.length]}var Vc=t=>Math.abs(Math.cos(t))**6;function Hc(t,e,n){let i=Math.max(0,1-n/.31),s=Math.min(1,.43+e*15);for(let r of A5){let a=r.map(([o,l])=>[o*s,l*s]);t(a,"#28344a",.024,i*.58),ft(t,a,Ar,.02,i*.67),ft(t,a,"#ffffff",.011,i*.89)}for(let r=0;r<5;r++){let a=r*2.4;ft(t,[Mn(.028,a),Mn(.16*s,a+.12),Mn(.09*s,a+.52)],r%2?Ar:"#ffffff",0,i*.63,!0)}}var ol=[[-.6,1.09],[.6,1.09],[.79,.89],[.79,-.89],[.6,-1.09],[-.6,-1.09],[-.79,-.89],[-.79,.89],[-.6,1.09]],Gc=[-1,1].flatMap(t=>[-1,1].map(e=>[[.4*t,1.04*e],[.58*t,1.04*e],[.74*t,.87*e],[.74*t,.72*e]])),Wc=(t,e)=>e?.78:.78+.1*Math.sin(t*1.9);function Sd(t,e){let n=Math.min(1,e*3.8),i=(1-n)**2;ft(t,ol.map(([s,r])=>[s*(1+n*.43),r*(1+n*.3)]),Ar,.026,i*.78);for(let s of Gc)ft(t,s,"#ffffff",.027,i)}function wd(t,e,n){for(let s=0;s<3;s++){let r=(s-1)*.22,a=e*1.45+s*2.1,o=Array.from({length:9},(l,c)=>{let f=c/8;return[(f-.5)*1.62,-.92+.14*Math.sin(f*5+a)+r*.32]});t(o,ra,.135,n*.64),ft(t,o,s===1?li:"#9e62ff",.022,n*.68)}let i=e*.85;ft(t,ln(.74,24,i,.26).map(([s,r])=>[s,r-.88]),Et,.018,n*.74),ft(t,ln(.54,4,-i*1.2,.3).map(([s,r])=>[s,r-.88]),li,.016,n*.68);for(let s=0;s<6;s++){let r=s%2?-1:1,a=(e*.48+s*.167)%1,o=Math.sin(a*Math.PI)*n,l=Array.from({length:9},(h,u)=>{let d=u/8;return[r*(.68+.11*Math.sin(d*4.5+a*4.2+s)+.05*d),-.96+a*1.65+(d-.4)*.54]});t(l,ra,.084,o*.72),ft(t,l,s%3===0?li:"#a66bff",.019,o*.84);let[c,f]=l[6];ft(t,ln(.055,4,a*4+s).map(([h,u])=>[c+h,f+u]),s%2?"#e9b8ff":li,.016,o*.88)}}function Td(t,e,n,i,s,r){let a=[Li,ps,Et][r%3],o=i*(r%2?-1.4:1.4),l=.52+.13*i;ft(t,ln(l,24,o,.79),a,.021,s),ft(t,Bs(l*.86,o,6,.72),ii,.014,.74*s);let c=Math.hypot(e,n)||1,f=(r-1)*.22;ft(t,[[0,0],[e*.62-n/c*f,n*.62+e/c*f],[e,n]],a,.032,.92*s),ft(t,[[e*.65,n*.65],[e,n]],ii,.013,.82*s)}function Ad(t,e,n,i){let{cue:s,dotType:r,tint:a}=e,o=(1-n)**1.5;if((e.critical||e.advantage>1)&&ft(t,Bs(.38+n*.54,i,6,.47),e.edgeTint,.021,o**2),e.type==="burst"){let l=.71+n*2.18;for(let[c,f]of[ps,Li,Et].entries()){let h=l*(1-c*.15);ft(t,Bs(h,n*(c%2?-4:4)+c*.16,8,.74),f,.035,o)}for(let c=0;c<12;c++){let f=c*sa/12+n*.84;ft(t,[Mn(l*.66,f),Mn(l*(1.12+c%3*.14),f+.12)],c%3?Li:ii,.022,o)}return}if(e.shieldBroken){t(ln(.6+n*2.18,6,n*3),Xt,.034,o);for(let l=0;l<9;l++){let c=l*sa/9,[f,h]=Mn(.52+n*(1.7+l%4*.3),c);t(ln(.15,6,c+n*7).map(([u,d])=>[f+u,h+d]),l%3?Xt:Et,.023,o)}}if(s==="dot"&&r==="burn")for(let l=0;l<13;l++){let c=(n*2.2+l*.38197)%1,f=.7*Math.sin(l*11+c*4),h=-.9+c*1.95;t([[f-.04,h-.09],[f,h],[f+.027,h+.11]],l%3?a:"#ffb749",.031,o*Math.sin(c*Math.PI))}else if(s==="dot"&&r==="mine"){let l=.38+n*1.77;t(ln(l,24,0,.74),zt,.075,o);for(let c of[0,Math.PI/2])t([Mn(-.57,c),Mn(.57,c)],"#fff6cd",.044,Math.max(0,1-n*10))}else if(s==="phase"){if(n<.24){let c=1-n/.24;t(ln(.62+n*2.1,4,n*3).map(([f,h])=>[f*1.05,h*1.25]),ra,0,c*.78,!0)}ft(t,ln(.52+n*1.92,4,n*5.2),Et,.048,o),ft(t,ln(.38+n*1.54,4,-n*3.8),li,.032,o);let l=1.05-Math.min(.22,n*.8);for(let c of[-1,1])for(let f of[-1,1]){let h=c*.58*l,u=f*.78*l;ft(t,[[h-c*.26,u],[h,u],[h,u-f*.26]],c===f?Et:li,.028,o*.9)}if(n<.58){let c=(1-n/.58)**.75;ft(t,ln(.42,4,.18).map(([f,h])=>[f*.9+h*.16,h*1.15]),"#f0c8ff",.022,c*.85),ft(t,[[-.32,-.38],[.32,.38]],li,.02,c*.82),ft(t,[[-.32,.38],[.32,-.38]],Et,.02,c*.82)}for(let c=0;c<8;c++){let f=c*sa/8+.2,h=.44+n*1.75,u=[Mn(h,f),Mn(h+.18,f+.13),Mn(h+.22,f-.07),Mn(h+.38,f+.03)];t(u,ra,.052,o*.65),ft(t,u,c%2?li:Et,.022,o)}}else if(s==="magic"&&e.type!=="burst"){ft(t,Bs(.71+n*1.35,n*1.3,8,.8),Li,.028,o),ft(t,ln(.43+n*1.2,32),ii,.023,o);for(let l=0;l<8;l++){let[c,f]=Mn(.53+n*(1.25+l%2*.27),l*sa/8);ft(t,Bs(.095,l+n*4,8,.4).map(([h,u])=>[c+h,f+u]),l%2?ii:ps,.014,o)}}else if(s==="melee"&&e.actorClass==="shielder")for(let l of[.42,.64])ft(t,ln(l+n*1.63,18,0,.33).map(([c,f])=>[c,f-.58]),l<.5?Xt:Er,.035,o);else s==="ranged"&&ft(t,ln(.26+n*.76,20,i,.85),nr,.025,o)}var pn=.36,ci=.17,Xn=t=>Math.max(0,Math.min(1,t)),Ya=t=>{let e=Xn(t);return e*e*(3-2*e)},E5=new Set(["status","heal","relay","skip"]),C5=new Set(["defend","struck","low","lethal"]),Jx=/防反|反击|反震|装死|锁血|掀桌|猜拳|硬币|赌命|不死|绝境|返照|互换|契约|轮盘|左轮|传花|换血|盲盒/,R5={saber:jx,shielder:Xt,ranger:nr,caster:Li,ex:Et},Qx={saber:zt,shielder:Er,ranger:ii,caster:ps,ex:Bn},P5={saber:"#ff724c",caster:Li,shielder:Er,ranger:nr,ex:"#dc62ff"};function ey(t,e){return e?{duration:900/t,launchTime:0,leapTime:0,contactTime:470/t,entrance:1,release:800/t,exit:90/t,prelude:0}:{duration:2200/t,launchTime:250/t,leapTime:1e3/t,contactTime:1720/t,entrance:190/t,release:1310/t,exit:280/t,prelude:-250/t}}function q0(t){return(t.casts||[]).map(e=>{let n=e.gambleWon!==void 0||t.gambleWon!==void 0&&e.actor===t.actor,i=n||C5.has(e.timing)||t.type==="reflect"||e.actor!==t.actor||Jx.test(e.title||"")||!e.timing&&Jx.test(t.text||""),s=!t.damage&&(e.timing==="opening"||t.ward||t.cue==="heal"||t.cue==="status"&&!t.statusEffects?.some(a=>a.kind==="debuff")),r=t.type==="burst"?"offensive":i?"trick":s?"support":"offensive";return{...e,castStyle:r,gamble:n,role:e.actor===t.actor?"primary":"secondary"}})}function ty(t,e=1){let n=t.casts||[];if(t.portraitPresentation&&(n.length||t.type==="assist")){let a=1/(1+Math.max(0,e-1)*.35),o=n.some(c=>c.castStyle!=="support"),l=t.type==="burst"?2400:o?2200:2e3;return{entrance:300*a,release:l*a,exit:190*a}}if(t.compactPresentation&&t.type!=="burst"&&(n.length||t.type==="assist")){let a=1/(1+Math.max(0,e-1)*.6);return{entrance:100*a,release:620*a,exit:120*a}}if(t.type==="assist"&&!n.length)return{entrance:300/e,release:500/e,exit:300/e};let i=1/(1+Math.max(0,e-1)*.72),s=n.some(a=>a.castStyle!=="support"),r=t.type==="burst"?1500:s?1400:790;return{entrance:140*i,release:n.length?r*i:0,exit:175*i}}function Xc(t,e,n){let i=e.x-t.x,s=e.y-t.y,r=Math.hypot(i,s)||1,a=n.type==="dodge"&&/马枪炮/.test(n.text||"");return{x:e.x+(i*.32+s*.48)/r,y:e.y+(s*.32-i*.48)/r-(a?.38:0),z:e.z}}function Ed(t,e,n,i,s,r){if(i==="phase"){let f=Math.max(0,r-s.y),h=Math.min(1.36*s.scale,Math.max(.72*s.scale,f-.46*s.scale));return{x:s.x,y:s.y+h,z:s.z}}let a=e.x-t.x,o=e.y-t.y,l=Math.hypot(a,o)||1,c=n*(i==="magic"?.56:.42);return{x:t.x+a/l*c,y:t.y+o/l*c,z:t.z}}function ny(t){let e=new Map(t.map(({key:s})=>[s,{from:s,to:s}])),n=new Set,i=new Set;return{progress:1,coversHealth:s=>i.has(s),retire(s){if(n.has(s))return!1;n.add(s);let r=t.find(f=>f.key===s).side,a=t.filter(f=>f.side===r),o=a.filter(f=>!n.has(f.key)),l=new Set;for(let f of e.values())f.from=f.to;let c=!1;for(let[f,h]of o.entries()){let u=e.get(h.key);u.to=a[f].key,l.add(u.to),c||=u.from!==u.to}for(let f of a)n.has(f.key)&&l.has(e.get(f.key).to)&&i.add(f.key);return this.progress=c?0:1,c},seats(s){let r=new Map(s.map(l=>[l.f.key,l])),a=this.progress*this.progress*(3-2*this.progress),o=(l,c)=>l+(c-l)*a;return s.map(({f:l})=>{let c=e.get(l.key),f=r.get(c.to);if(a===1||c.from===c.to)return{...f,f:l};let h=r.get(c.from);return{...f,f:l,x:o(h.x,f.x),y:o(h.y,f.y),z:o(h.z,f.z),roll:o(h.roll,f.roll),yaw:o(h.yaw,f.yaw),scale:o(h.scale,f.scale)}})}}}function iy(t,e,n,i,s,r=0){let a={...t,actorClass:t.actorClass??e.classId,targetClass:t.targetClass??n.classId};a.absorbed===void 0&&!a.cue&&["hit","critical","combo","skill","assist","burst","reflect"].includes(a.type)&&(a.absorbed=Math.max(0,r-(a.shield??r)),a.blocked=!a.damage&&a.absorbed>0,a.shieldBroken=a.absorbed>0&&!a.shield),a.cue=X0(a),a.ward??=a.cue==="status"&&(a.type==="assist"||a.actor===a.target&&a.actorShield>0),a.quiet=E5.has(a.cue)||a.type==="skip";let o=a.cue==="status"&&a.actor===a.target&&a.damage>0;a.ko=!!a.dead&&a.type!=="dodge"&&(!a.quiet||o),a.critical=!!a.critical||a.type==="critical",a.heavy=a.critical||a.advantage>1||a.shieldBroken||!a.quiet&&a.type==="skill";let l=a.ko||a.type==="burst";return a.duration=a.ko?2450:l?1200:a.quiet?400:a.heavy?850:620,a.statusEffects?.length&&(a.duration=Math.max(850,a.duration)),a.readTime=l?2100:a.heavy?1650:a.quiet?1400:1250,a.stop=a.quiet||a.type==="dodge"?0:a.ko?480:a.type==="burst"?110:a.cue==="melee"&&a.actorClass==="shielder"?a.heavy?85:56:a.cue==="melee"&&a.actorClass==="saber"?a.heavy?72:26:a.heavy?55:30,a.followIn=a.cue==="ranged"&&a.type==="combo"&&i?.actor===a.actor&&i?.target===a.target&&X0({...i,actorClass:a.actorClass})==="ranged"&&!i.dead,a.followOut=a.cue==="ranged"&&s?.type==="combo"&&s.actor===a.actor&&s.target===a.target,a.dotType??=a.cue==="dot"?/延时雷/.test(a.text||"")?"mine":a.type:void 0,a.tint=a.cue==="dot"?{burn:"#ff543e",mine:"#ffab33"}[a.dotType]||Bn:a.type==="overheat"?"#ef684a":a.cue==="heal"||a.type==="burst"?ps:a.ward||a.cue==="reflect"?Xt:R5[a.actorClass]||Xt,a.edgeTint=a.type==="burst"?ii:a.cue==="reflect"?Er:a.critical?"#ffffff":a.advantage>1?ps:Qx[a.actorClass]||ii,a.casts=t.casts===void 0?void 0:q0(a),a.awakening&&(a.quiet=!(a.damage||a.shieldBroken),a.heavy=!0,a.duration=2200,a.readTime=350,a.stop=105,a.tint=P5[a.actorClass],a.edgeTint=Qx[a.actorClass],a.casts=[{actor:a.actor,castStyle:"offensive",role:"primary",awakening:!0}]),a}function $0(t,e,n,i,s=e*pn){let r=Xn((t-s)/(e-s)),a=t<s?pn*Xn(t/s):pn+(1-pn)*r,o=Xn((t-s-n)/(e-s-n)),l=Xn(a/.24),c=Xn((a-.24)/(pn-.24)),f=a<pn?c**4:(1-o)**3,h=t-s,u=Math.min(n,110),d=h>0&&h<u?Math.sin(h*.25)*.009*(1-h/u):0,p=a<pn?a:pn+o*(1-pn),g=i.release?i.prelude+t:0,v=i.release?Xn(g/i.entrance):0,m=i.release?Xn((g-i.entrance)/(i.release-i.entrance)):0,M=i.release?Xn((g-i.release)/i.exit):1,_=i.release?Xn(g/i.release):0,x=i.leapTime===void 0?0:Xn((t-i.leapTime)/Math.max(1,s-i.leapTime));return{t:a,recovery:o,motionTime:p,tremor:d,castExit:M,castEnter:v,castDrift:m,castProgress:_,awakeningMotion:x,flight:Xn((a-ci)/(pn-ci)),drive:f,brace:(1-(1-l)**2)*(1-c),after:r,recoil:a<pn?0:Math.exp(-7*o)*Math.cos(8*o)*(1-o)}}function Ka(t,e){let n=e.role==="secondary",i=n?.18:0,s=Xn((t.castProgress-i)/(1-i)),r=e.awakening?1.4*Math.sin(Math.PI*t.awakeningMotion):Ya(s/.3)*(1-Ya(t.castExit)),a=Ya((s-.3)/.7),o=Ya(s/.32)*(1-Ya((s-.56)/.38));return{progress:s,lift:r,gesture:a,portraitLift:o,weight:n?.62:1,sweep:t.castExit<1?.82*s+.18*t.castExit:0}}function Cd(t,e,n,i,s){let r=n.t<pn?Math.sin(Math.PI*Xn(n.t/pn))*.88:0,a=t.classId==="ex"&&(i?Math.min(1,Math.max(i.lift*i.weight,r)):e.cue==="phase"?r:0),l=s&&(e.cue==="phase"&&e.type!=="dodge"&&e.target===t.key||e.statusEffects?.some(c=>c.kind==="debuff"&&c.target===t.key))?Math.min(1,.8+n.after*5)*(1-n.after)**1.05:0;return Math.max(a,l)}function sy(t){let e=Xn(t/.25),n=Math.min(1,e/.12)*(1-e)**2;return{opacity:n,width:1.6+2.8*(1-(1-e)**3),kickX:.13*Math.sin(e*16)*n,kickY:.085*Math.sin(e*23+.6)*n}}function Rd(t,e,n,i){let s=(i?.left||0)+t/2;return{left:-s/n,right:((i?.width??t)-s)/n,top:((i?.top||0)+e/2)/n}}var Pd={y:-1.06,pitch:.2,widthScale:.86},Y0={y:-.7,pitch:.7,widthScale:.4};function qc(t,e){return t.y+.145/Math.cos(t.pitch)-e*Math.tan(t.pitch)}function Id(t,e,n,i){return qc(t,e)+i*(1.085*Math.abs(Math.cos(n))+.775*Math.abs(Math.sin(n)))+.06}function $c(t,e,n,i,s,r,a,o=i.casts?.find(l=>l.actor===t.f.key)){let{drive:l,brace:c,recovery:f,recoil:h,t:u}=s,d=t.x,p=t.y,g=t.z,v=t.roll,m=t.scale,M=1,_=0,x=0,A=i.type==="dodge"&&t.f.key===i.actor?Xc(e,n,i):n,b=A.x-e.x,w=A.y-e.y,y=Math.hypot(b,w)||1,S=b/y,R=w/y,F=r?.12:1,k=!r&&o&&Ka(s,o);if(k&&k.lift>0){let{lift:L,gesture:B,weight:Y}=k,ee=o.castStyle==="support",K=o.castStyle==="trick",fe=L*Y,pe=(Math.sign(S)||(t.f.side==="player"?1:-1))*(o.role==="secondary"?-1:1);if(p+=L*(o.role==="secondary"?.5:1)*(ee?.34:K?.26:.29),g+=.2*fe,m*=1+.05*fe,ee)v-=t.roll*fe,_+=pe*.19*Math.sin(Math.PI*B)*fe;else if(K)o.gamble?_+=pe*Math.PI*2*B:(d-=pe*.16*B*fe,_-=pe*.21*B*fe);else{let _e=.105*Math.sin(Math.PI*B)-.14*Ya((B-.46)/.54);x+=_e*fe,g+=.08*Ya((B-.48)/.52)*fe}}if(t.f.key===i.actor){let L=0,B=0,Y=0,ee=0;switch(i.cue){case"melee":{let K=i.actorClass==="shielder",fe=i.ko?.74*Math.abs(S)+1*Math.abs(R):.47,pe=K?.26:.22,_e=Xn((u-pe)/(pn-pe)),ke=(1-(1-Xn(u/pe))**2)*(1-_e),Ge=u<pn?K?_e**2.65:_e**1.8:(1-f)**(K?2:4);L=Math.max(.15,y-(e.scale+n.scale)*fe)*Ge-ke*(K?.055:.19),B=K?0:Ge*(.19+.15*Math.sin(Math.PI*Ge/2)),ee=K?0:.18*ke-.37*Ge,_-=K?0:.26*Ge*F,x-=F*(K?.19:.07)*Ge,p-=K?.16*ke*F:-.22*Ge*F,Y=Ge*(K?.1:.31),m*=1+F*(K?.16*ke+.1*Ge:.04*(Ge+ke));break}case"ranged":{let K=Math.sin(Math.PI*Xn(u/ci)),fe=Xn((s.motionTime-ci)/.28),pe=Math.sin(Math.PI*Math.min(1,fe*3))*(1-fe);L=-.11*pe,ee=(S||1)*(.13*K-.075*pe+(i.followIn||i.followOut?.045*Math.sin(Math.PI*u):0)),m*=1-.035*K*F;break}case"magic":Y=.31*(c+l),p+=F*.24*(c+l),x+=F*(.12*c-.09*l),ee=.06*c-.035*l;break;case"phase":Y=.26*(c+l),p+=F*.19*(c+l),M-=F*.12*c,x-=F*.055*l;break;case"reflect":Y=.13*(c+l),x-=F*.14*l,m*=1+.07*F*(c+l);break;case"status":case"relay":case"heal":case"skip":Y=.12*(c+l),p+=F*Y;break}d+=F*(S*L-R*B),p+=F*(R*L+S*B),g+=F*Y,v+=F*(ee+(i.cue==="phase"?0:s.tremor))}if(t.f.key===i.target&&!i.quiet)if(i.type==="dodge"){let L=Xn((u-.15)/(pn-.15)),B=u<pn?L*L*(3-2*L):(1-f)**2;d-=R*B*.56*F,p+=S*B*.56*F,v+=B*.26*F}else{let L=(i.ko?.22:i.cue==="melee"&&i.actorClass==="shielder"?.29:i.heavy?.22:.12)*(i.ko&&!r&&u>=pn?1:h);if(d+=S*L*F,p+=R*L*F,v+=F*(s.tremor+(S||1)*h*.11),i.ko&&f>0){let B=Math.sign(n.x)||Math.sign(b)||(n.f.side==="player"?-1:1),Y=r?f>=.25?Math.PI:0:Math.PI*f/.46;if(_+=B*Y,!r){x=-Math.PI*f*(3.6-.7*f);let ee=1.65*m,K=Math.min(Y,Math.PI);d+=((B<0?a.left:a.right)+B*ee-d)*f,p+=(a.top+ee-p)*f,g+=m*.5*Math.sin(K),v-=B*.22*f}}}return t.grounded&&(p=Math.max(p,Id(t.grounded,g,v,m))),{x:d,y:p,z:g,roll:v,scale:m,width:M,yaw:_,pitch:x}}var Yc=new H;function ms(t,e,n,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Yc.copy(e),Yc[i]=0,Yc.normalize();let c=.5*a/(a+o),f=1-Yc.angleTo(t)/l;return Math.sign(Yc[n])===1?f*c:o/(a+o)+c+c*(1-f)}var Ld=class extends is{constructor(e=1,n=1,i=1,s=2,r=.1){if(s=s*2+1,r=Math.min(e/2,n/2,i/2,r),super(1,1,1,s,s,s),s===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new H,l=new H,c=new H(e,n,i).divideScalar(2).subScalar(r),f=this.attributes.position.array,h=this.attributes.normal.array,u=this.attributes.uv.array,d=f.length/6,p=new H,g=.5/s;for(let v=0,m=0;v<f.length;v+=3,m+=2)switch(o.fromArray(f,v),l.copy(o),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),f[v+0]=c.x*Math.sign(o.x)+l.x*r,f[v+1]=c.y*Math.sign(o.y)+l.y*r,f[v+2]=c.z*Math.sign(o.z)+l.z*r,h[v+0]=l.x,h[v+1]=l.y,h[v+2]=l.z,Math.floor(v/d)){case 0:p.set(1,0,0),u[m+0]=ms(p,l,"z","y",r,i),u[m+1]=1-ms(p,l,"y","z",r,n);break;case 1:p.set(-1,0,0),u[m+0]=1-ms(p,l,"z","y",r,i),u[m+1]=1-ms(p,l,"y","z",r,n);break;case 2:p.set(0,1,0),u[m+0]=1-ms(p,l,"x","z",r,e),u[m+1]=ms(p,l,"z","x",r,i);break;case 3:p.set(0,-1,0),u[m+0]=1-ms(p,l,"x","z",r,e),u[m+1]=1-ms(p,l,"z","x",r,i);break;case 4:p.set(0,0,1),u[m+0]=1-ms(p,l,"x","y",r,e),u[m+1]=1-ms(p,l,"y","x",r,n);break;case 5:p.set(0,0,-1),u[m+0]=ms(p,l,"x","y",r,e),u[m+1]=1-ms(p,l,"y","x",r,n);break}}};var Za=78,Dd=.225,K0=(t,e)=>[[e,18+e],[18+e,e],[t-e,e],[t-e,Za-20-e],[t-20-e,Za-e],[e,Za-e]],Z0=(t,e,n,i)=>[[t+4,e],[t+n,e],[t+n-4,e+i],[t,e+i]];function kd(t,e){let n=new Map;if(!e)return n;for(let i of["player","enemy"]){let f=function(h,u,d,p){c.push({points:h,color:u,top:d,depth:p})},s=t.find(h=>h.f.side===i);if(!s)continue;let{f:r}=s,a=i==="player";if(a?!Number.isInteger(r.stamina)||!(r.maxStamina>0):!r.mystery)continue;let o=a?438:385,l=a?r.stamina<=1?zt:Xt:"#af96ff",c=[];if(f(K0(o,0),"#9e9caf",0,13),f(K0(o,3),"#393547",2,2),f(K0(o,7),Sn,4,2),f([[11,24],[25,10],[83,10],[63,67],[11,67]],a?l:Et,7,3),a){f([[44,17],[60,17],[48,34],[61,34],[33,60],[40,42],[28,42]],Sn,9,2);let h=127/r.maxStamina;for(let u=0;u<r.maxStamina;u++)f(Z0(91+u*h,52,h-3,9),u<r.stamina?l:"#554d61",6,2);r.stamina<=1&&f(Z0(o-100,17,84,44),l,6,2)}else f([[22,31],[47,37],[66,25],[56,44],[41,53],[33,42]],Qi,9,2),f(Z0(90,59,o-123,3),Et,6,2);n.set(r.key,{w:o,layers:c,card:r,player:a,scale:s.scale*.0036})}return n}function ry(t,{player:e,card:n,w:i}){t.textBaseline="middle",t.textAlign="left",t.fillStyle=Qi;let s='"Microsoft YaHei",Arial,sans-serif';e?(t.font="800 31px "+s,t.fillText("\u7CBE\u529B",91,32),t.font="900 50px Consolas,monospace",t.textAlign="center",t.fillText(n.stamina+"/"+n.maxStamina,n.stamina<=1?265:315,40),n.stamina<=1&&(t.fillStyle=Sn,t.font="900 27px "+s,t.fillText(n.stamina===0?"\u8FC7\u70ED":"\u5FAE\u70ED",i-58,40))):(t.font="italic 900 34px Arial,sans-serif",t.fillText("CHALLENGER",92,37))}function ay(t){let e=new kt,n=new mi({color:"#585467",metalness:.55,roughness:.42});for(let{points:o,color:l,top:c,depth:f}of t.layers){let h=new Ki(o.map(([g,v])=>new Oe(g-t.w/2,Za/2-v))),u=new vr(h,{depth:f,bevelEnabled:!1}),d=new Yt({color:l,toneMapped:!1}),p=new en(u,[d,n]);p.position.z=c-f,e.add(p)}let i=document.createElement("canvas");i.width=t.w*2,i.height=Za*2;let s=i.getContext("2d");s.scale(2,2),ry(s,t);let r=new ti(i);r.colorSpace=An;let a=new en(new Wt(t.w,Za),new Yt({map:r,transparent:!0,depthWrite:!1,toneMapped:!1}));return a.position.z=9.5,e.add(a),e.scale.setScalar(t.scale),e.rotation.x=-.095,e}function oy(t,e,n,i,s){t.save(),t.translate(n,i),t.scale(s*e.scale,s*e.scale),t.translate(-e.w/2,-Za/2);function r(a,o,l){t.fillStyle=o,t.beginPath(),a.forEach(([c,f],h)=>{h===0?t.moveTo(c,f+l):t.lineTo(c,f+l)}),t.closePath(),t.fill()}for(let{points:a,color:o,depth:l,top:c}of e.layers)r(a,"#393545",(l-c)*.48),r(a,o,-c*.48);t.translate(0,-3),ry(t,e),t.restore()}var Ns={width:8.15,depth:3.4,top:.145,thickness:.12,cut:.28};function Fd(t,e=!1){return{...Ns,width:e&&t.length<=2?7.6:Ns.width,preview:e}}function Ud(t,e){let n=e?1:Math.max(0,Math.min(1,t/.3));return n*n*(3-2*n)}function Zc(t,e=!1){return t[0]?.grounded?t[0].grounded.y:Math.min(...t.map(n=>n.y-n.scale*(1.085*Math.abs(Math.cos(n.roll))+.775*Math.abs(Math.sin(n.roll)))+n.z*Math.tan(.2)))-.145/Math.cos(.2)-(e?.48:.16)}function Bd(t,e){return t+.145/Math.cos(.2)-e*Math.tan(.2)}function ll(t,e){return{x:t,z:(e-.145*Math.sin(.2))/Math.cos(.2)}}function Kc(t=0,e=Ns){let n=e.width/2-t,i=e.depth/2-t,s=e.cut;return[[-n+s,-i],[n-s,-i],[n,-i+s],[n,i-s],[n-s,i],[-n+s,i],[-n,i-s],[-n,-i+s]]}function jc(t,e,n,i,s=Ns){let{width:r,depth:a}=s;t.save(),t.scale(e/r,n/a),t.translate(r/2,a/2);let o=l=>{t.beginPath(),l.forEach(([c,f],h)=>h?t.lineTo(c,f):t.moveTo(c,f)),t.closePath()};o(Kc(0,s)),t.clip(),t.fillStyle=ls,t.fillRect(-r/2,-a/2,r,a),o(Kc(.08,s)),t.strokeStyle=Xt,t.globalAlpha=.18,t.lineWidth=.018,t.stroke(),t.setLineDash([.15,.12]),t.beginPath(),t.moveTo(0,-a/2+.3),t.lineTo(0,a/2-.3),t.stroke(),t.setLineDash([]);for(let l of i){let c=ll(l.x,l.z),f=l.scale>=1,h=Math.min(1.13,l.scale*.86),u=f?.62:.3;t.save(),t.translate(Math.max(-r/2+h+.08,Math.min(r/2-h-.08,c.x)),c.z),t.strokeStyle=l.f.side==="player"?zt:Et,t.fillStyle=t.strokeStyle,t.globalAlpha=f?.09:.04,o([[-h+.15,-u],[h,-u],[h-.15,u],[-h,u]]),t.fill(),t.globalAlpha=f?.9:.4,t.lineWidth=f?.035:.024,t.beginPath(),t.moveTo(-h,u*.1),t.lineTo(-h,u),t.lineTo(-h+.38,u),t.moveTo(h,-u*.1),t.lineTo(h,-u),t.lineTo(h-.38,-u),t.stroke(),t.fillRect(-h+.16,u-.025,f?.65:.26,.045),t.restore()}t.globalAlpha=1,t.strokeStyle=Sn,t.lineWidth=.06,o(Kc(.025,s)),t.stroke(),t.restore()}var I5='Consolas,"Courier New",monospace',tf='"Arial Black","Microsoft YaHei",Arial,sans-serif',tn={x:-.08,y:.5,z:-.12,pitch:-.2,yaw:.54,roll:.25,scale:1.4,widthScale:1.14},Os=new H(0,0,1).applyEuler(new $i(tn.pitch,tn.yaw,tn.roll)),ja={width:6.4,y:-2.16},Jc=1.16,fl={yaw:-.31,z:.86},L5=[{x:-4.83,y:-.55,z:-2.22,roll:.2,yaw:.17,scale:.95},{x:-3.15,y:-.01,z:-1.78,roll:.19,yaw:.18,scale:1.03},{mounted:!0,x:tn.x-.07,y:tn.y+.07,z:1,roll:tn.roll,yaw:tn.yaw+fl.yaw,scale:tn.scale*Jc},{x:3.02,y:.89,z:-1.68,roll:.28,yaw:.16,scale:1.06},{x:4.7,y:.91,z:-2.18,roll:.26,yaw:.14,scale:.94}];function Ja(t,e){return L5[2+t-Math.floor(e/2)]}function nf(t){return{width:t>=4?12.2:t>=2?8.9:7.4,height:6.38}}var j0=.7;function Od(t,e=!1){return e&&t===3?{width:3.5,height:3.45}:{width:t===1?1.98:t===2?3.48:4.28,height:2.52}}function sf(t,e={}){let n=t.filter(c=>c.side==="player"),i=t.filter(c=>c.side!=="player"),s=!!(e.preview||!i.length),r=[...t],a=(c,f)=>({id:"sealed-"+c+f,key:"sealed-"+c+f,side:c,mystery:!0,name:c==="player"?"\u5F85\u7F16\u961F":"\u6311\u6218\u8005",seriesId:1,rarity:"N",artIndex:0});if(s&&(n.length||r.push(a("player",0)),!i.length&&!e.homePreview)){let c=e.mode==="royale"?4:ha(e.mode)?3:1;for(let f=0;f<c;f++)r.push(a("enemy",f))}if(e.homePreview)return r.map((c,f)=>{let h=r.length!==3||f===0,u=r.length===2?f*2-1:h?0:f===1?-1:1;return e.portraitPreview&&r.length===3?{f:c,x:u*.93,y:h?-.46:.53,z:h?.38:-.16,scale:h?1.08:.91,roll:u*-.045,yaw:u*-.1}:{f:c,x:u*(h?.86:1.36),y:h?.03:.14,z:h?.38:-.16,scale:r.length===2?.96:h?1.04:.86,roll:u*-.045,yaw:u*-.1}});let o=r.filter(c=>c.side==="player"),l=r.filter(c=>c.side!=="player");return r.map((c,f)=>{let h=c.side==="player"?-1:1,u=h<0?o:l,d=u.indexOf(c);if(e.mode==="royale"&&r.length===5){let p=h<0?0:[-2,-1,1,2][d],g=Math.abs(p),v=1.12-g*.99,m=1.03-g*.05,M=-p*.034;return{f:c,x:p*1.51,y:Id(Pd,v,M,m),z:v,scale:m,roll:M,yaw:-p*.105,grounded:Pd}}if(!s&&r.length>6){let p=f<4,g=f%4;return{f:c,x:(g-1.5)*1.91*(p?1:-1),y:(p?-.2:1.6)+Math.sin(Math.PI*g/3)*(p?-.06:.06),z:.3,scale:.69,roll:(g-1.5)*(p?.034:-.034),yaw:.025*(g-1.5)}}return u.length===1||d===0?{f:c,x:h*(u.length===1?2.05:1.83),y:!s&&u.length>1?.44:.14,z:.53,scale:u.length===1?1.4:1.2,roll:h*.055,yaw:-h*.19}:{f:c,x:h*(d===1?3.03:3.58),y:s?d===1?.54:-.64:d===1?1.64:.02,z:-.54-d*.13,scale:s?.83:.69,roll:h*(d===1?.09:.16),yaw:-h*.29}})}function Nd(t,e,n){return .32+(n?0:.04*Math.sin(t*1.55+e*2.3))}function zd(t,e){return ha(e)?["player","enemy"].map(n=>t.find(i=>i.side===n)).filter(Boolean):t}function Vd(t,e,n=!1){return n&&t===5?e?{width:3.65,height:4.75}:{width:9.3,height:4.05}:n&&t>2?e?{width:3.62,height:6.08}:{width:4.85,height:3.25}:e?{width:t>2?3:1.84,height:n?5.7:4.67}:{width:t>2?4.6:3.46,height:2.43}}function hl(t,e,n,i,s,r){let a=Math.sin(e),o=n*(1.085*Math.cos(e)+.775*Math.abs(a));return{x:s/2+i*(t.x+n*1.085*a),y:r/2+i*(o-t.y)}}var Hd=[[-1,-1],[1,-1],[1,1],[-1,1]];function Gd(t,e){let n=t.map(([s])=>s),i=t.map(([,s])=>s);return{corners:t,depth:e,left:Math.min(...n),right:Math.max(...n),top:Math.min(...i),bottom:Math.max(...i)}}function Wd(t,e,n,i=!1){let s=t.filter(({f:l})=>e.includes(l.key)).sort((l,c)=>l.x-c.x||l.y-c.y),r=i&&t.length===6,a=s.find(l=>l.f.side!=="player"),o=0;return t.map(l=>{let c=s.indexOf(l);if(l.grounded){if(!n)return l;if(i){let m=l.f.side==="player",M=m||l===a,_=M?0:o++%2?1:-1;return{...l,grounded:!1,x:M?0:_*1.18,y:m?-1.16:M?1.16:1.37-Math.floor((o-1)/2)*.2,z:M?.17:-.25,scale:M?.86:.46,yaw:0,roll:M?0:_*.04}}let u=c>=0,d=u?(c-.5)*1.62:(o++-1)*1.08,p=u?1.28:-1.3,g=u?.88:.61,v=-d*.025;return{...l,x:d,z:p,scale:g,roll:v,yaw:-d*.06,grounded:Y0,y:Id(Y0,p,v,g)}}if(c>=0){let u=n&&i?l.f.side==="player"?1:-1:c===0?-1:1;return{...l,x:u*(n?.095:.84),y:n?-u*(i?1.46:1.135)+(i&&u<0?.1:0):0,z:.17,scale:1,yaw:-u*.05,roll:u*.026}}if(r){let u=l.f.side==="player"?1:-1,d=Math.abs(l.x)<3.3?-1:1;return n?{...l,x:d*1.23,y:-u*1.46+.27+(u<0?.1:0),z:-.22,scale:.72,yaw:-d*.07,roll:d*.025}:{...l,x:-u*1.78,y:-d*.59,z:-.22-d*.04,scale:.58,yaw:u*.1,roll:-u*.038}}let f=o%2===0?-1:1,h=Math.floor(o++/2);return{...l,x:f*(n?1.16:1.96),y:(1-h)*(n?.93:.77),z:-.22,scale:n?.35:.3,yaw:0,roll:0}})}function ul(t,e,n=!1){let i=t?.f,s=e?.f;if(!i?.classId||!s?.classId||i.mystery||s.mystery)return{top:"VS",bottom:"\u5BF9\u624B\u5F85\u63ED\u6653",active:!1};let r=n?i.side==="enemy":t.x>e.x||t.x===e.x&&t.y>e.y,a=ki[i.classId],o=ki[s.classId],l=ff(i.classId,s.classId),c=l+(l>1&&i.advantageBonus||0);if(n){let f=i.side!==s.side?i.side!=="player":i.key>s.key,h=f?s:i,u=f?i:s,d=ff(h.classId,u.classId),p=ff(u.classId,h.classId),g=d>1,v=p>1,m=g&&v?"\u2194":g?"\u2192":v?"\u2190":"\u2014",M=d+(g&&h.advantageBonus||0),_=p+(v&&u.advantageBonus||0);return{top:`${ki[h.classId]} ${m} ${ki[u.classId]}`,bottom:g&&v&&M!==_?`\xD7${M.toFixed(2)} / \xD7${_.toFixed(2)}`:`\xD7${(g?M:v?_:1).toFixed(2)}`,active:g||v}}return{top:r?o+(n?" \u2191 ":" \u2190 ")+a:a+(n?" \u2193 ":" \u2192 ")+o,bottom:(c>1?"\u514B\u5236  \xD7":"\u4F24\u5BB3  \xD7")+c.toFixed(2),active:c>1}}function cy(t){let e=new ti(t);return e.colorSpace=An,e}function gs(t,e,n,i,s,r,a,o,l){let c=Vt(t,new Ld(e,n,i,2,s),r,a,o,l);return c.castShadow=!0,c.receiveShadow=!0,c}function Qa(t,e,n){let i=Wn(t,e),s=i.getContext("2d");return n(s,t,e),cy(i)}function D5(t,e,n,i,s,r,a,o=!1){let l=Qa(512,112,(c,f,h)=>{c.fillStyle=o?zt:Qi,c.beginPath(),c.moveTo(17,0),c.lineTo(f,0),c.lineTo(f-18,h),c.lineTo(0,h),c.fill(),c.fillStyle=Sn,c.font="900 54px "+tf,c.textBaseline="middle",c.fillText(a,26,h*.5,f-52)});return Vt(t,new Wt(s,r),new Yt({map:l,transparent:!0,depthWrite:!1,toneMapped:!1}),e,n,i)}function Qc(t){return new Yt({color:t,toneMapped:!1})}function fy(t,e,n,i,s){t.strokeStyle=s,t.lineWidth=Math.max(2,i*.16),t.beginPath(),t.arc(e,n,i,0,Math.PI*2),t.moveTo(e-i,n),t.lineTo(e+i,n),t.moveTo(e,n-i),t.lineTo(e,n+i),t.stroke()}function ef(t,e,n,i,s){let r=Qa(128,128,o=>{let l=o.createRadialGradient(64,64,4,64,64,62);l.addColorStop(0,"rgba(0,0,0,.9)"),l.addColorStop(.59,"rgba(0,0,0,.60)"),l.addColorStop(1,"rgba(0,0,0,0)"),o.fillStyle=l,o.fillRect(0,0,128,128)}),a=Vt(t,new Wt(i,s),new Yt({map:r,transparent:!0,depthWrite:!1}),e,-1.73+n*.11,n);return a.rotation.x=-Math.PI/2+.06,a.renderOrder=1,a}function cl(t,e,n,i,s,r,a,o,l){let c=new Ki;[[-e/2+s,-n/2],[e/2-s,-n/2],[e/2,-n/2+s],[e/2,n/2-s],[e/2-s,n/2],[-e/2+s,n/2],[-e/2,n/2-s],[-e/2,-n/2+s]].forEach(([d,p],g)=>g?c.lineTo(d,p):c.moveTo(d,p)),c.closePath();let h=new vr(c,{depth:i,bevelEnabled:!0,bevelThickness:.018,bevelSize:.018,bevelSegments:2});h.translate(0,0,-i/2);let u=Vt(t,h,r,a,o,l);return u.castShadow=u.receiveShadow=!0,u}function J0(t,e,n,i=2.3,s=rl(ls,.58)){let r=new kt;r.position.y=n,r.rotation.set(.2,-.12,0),t.add(r);let a=new mi({color:Sn,roughness:.66,metalness:.34});return gs(r,e,.22,i,.055,a,0,-.18,0),gs(r,e*.9,.22,i*.88,.038,s,0,.035,-.04),r}function k5(){return Qa(512,768,(t,e,n)=>{t.fillStyle=Sn,t.fillRect(0,0,e,n),t.strokeStyle="#3a2e58",t.lineWidth=5;for(let i=-3;i<11;i++)t.beginPath(),t.moveTo(i*69,0),t.lineTo(i*69-215,n),t.stroke();t.save(),t.translate(83,570),t.rotate(-Math.PI/2),t.fillStyle=Qi,t.font="italic 900 74px "+tf,t.fillText("PRISM",0,0),t.fillStyle=Xt,t.font="700 20px "+I5,t.fillText("COLLECTOR   /   ARCHIVE",3,35),t.restore(),fy(t,56,693,16,zt),t.lineWidth=3,t.strokeStyle=Xt,t.beginPath(),t.moveTo(87,693),t.lineTo(174,693),t.stroke()})}function F5(t){let e=new kt;e.position.set(tn.x,tn.y,tn.z),e.rotation.set(tn.pitch,tn.yaw,tn.roll),e.scale.setScalar(tn.scale),e.scale.x*=tn.widthScale,t.add(e);let n=wx(),i=rl(8293015,.39);i.bumpMap=n,i.bumpScale=.018;let s=rl(11451332,.24),r=rl(ls,.44),a=new mi({color:Sn,roughness:.71,metalness:.22}),o=[Qc(zt),Qc(Et)];cl(e,1.93,2.65,.69,.2,r,0,0,0);for(let f of[-1,1]){cl(e,1.99,2.72,.14,.21,i,0,0,f*.36);for(let h=0;h<6;h++)gs(e,.025,.068,.45,.01,a,f*.976,-.78+h*.23,0)}cl(e,1.67,2.4,.065,.15,s,0,0,.435),cl(e,1.59,2.32,.07,.13,a,0,0,.48),Vt(e,new Wt(1.26,2.02),new Yt({map:k5(),toneMapped:!1}),0,0,.541);for(let f of[-1,1]){for(let h=0;h<5;h++){let u=gs(e,.16,.024,.014,.004,r,f*.84,f*(.42+h*.082),.446);u.rotation.z=-.52}gs(e,.04,.58,.13,.009,i,f*1.004,.53,-.12)}cl(e,2.02,.4,.81,.13,i,0,1.12,0),gs(e,1.81,.038,.05,.01,r,0,.88,.53);for(let f of[-1,1])gs(e,.038,.09,.84,.012,a,f*.994,.89,0),gs(e,.045,.2,.58,.016,r,f*1.005,-.72,0);let l=new gr(.072,.072,.022,16),c=new gr(.031,.031,.013,6);for(let f of[-1,1])for(let h of[-1,1])Vt(e,l,r,f*.853,h*1.166,.445).rotation.x=Math.PI/2,Vt(e,c,a,f*.853,h*1.166,.462).rotation.x=Math.PI/2;for(let f=0;f<3;f++)gs(e,.086,.23,.022,.008,o[f%2],.28+f*.146,-.9,.555).rotation.z=-.45;return e}function rf(t,e){return{x:(t-1.5)*2.04,y:(t-1.5)*.21,z:t===e?.42:-.16}}function hy(t,e,n){let i=new ct(Qi),s=e.map((o,l)=>{let c=rf(l,-1),f=new ct(Wa[o.id-1]||zt),h=rl(ls,.58);h.emissive.copy(f);let u=J0(t,2.11,c.y-1.5,1.65,h);u.position.x=c.x,u.rotation.y=-.18;let d=new Yt({color:Qi,toneMapped:!1}),p=new Wt(1.14,.203);Vt(u,p,d,0,-.16,.84);let g=Qa(360,64,m=>{fy(m,34,32,13,Sn),m.fillStyle=Sn,m.font="900 37px "+tf,m.fillText("0"+o.id+"  /  "+o.price,68,46,262)});Vt(u,p,new Yt({map:g,transparent:!0,depthWrite:!1,toneMapped:!1}),0,-.16,.844);let v=+(o.id===n);return d.color.lerpColors(i,f,v),h.emissiveIntensity=.12*v,{id:o.id,accent:f,stock:d,top:h,amount:v,previous:v}}),r=.24,a=r;return{select(o){if(o!==n){n=o,a=0;for(let l of s)l.previous=l.amount}},update(o,l){if(a===r)return;a=l?r:Math.min(r,a+o);let c=Kt(a/r);for(let f of s)f.amount=Qt(f.previous,+(f.id===n),c),f.stock.color.lerpColors(i,f.accent,f.amount),f.top.emissiveIntensity=.12*f.amount}}}function U5(t,e,n=Ns){if(e){let r=new kt;r.position.y=Zc(e,n.preview),r.rotation.x=.2,t.add(r);let{width:a,depth:o,thickness:l,top:c,cut:f}=n,h=cl(r,a,o,l,f,new mi({color:Sn,roughness:.92,metalness:0}),0,c-l/2,0);h.rotation.x=-Math.PI/2;let u=Qa(1536,608,(p,g,v)=>jc(p,g,v,e,n)),d=Vt(r,new Wt(a,o),new Yt({map:u,transparent:!0,toneMapped:!1}),0,c+.022,0);return d.rotation.x=-Math.PI/2,r.userData.combatGround=!0,r}let i=J0(t,9.8,-1.72,4.4);i.scale.x=.86;let s=[[[-4.36,.16,1.62],[-3.84,.16,1.91],[3.83,.16,1.91],[4.36,.16,1.62]]];ta(i,s,Et).material.toneMapped=!1,gs(i,7.7,.036,.018,.005,Qc(Xt),0,-.075,2.205);for(let r=0;r<5;r++){let a=gs(i,.13,.063,.02,.005,Qc(zt),-.48+.23*r,-.17,2.21);a.rotation.z=-.26}for(let r of[-1,1])gs(i,1.18,.036,.025,.006,Qc(r<0?Et:zt),r*3.04,-.14,2.21);return i}function B5(t){let e=Qa(144,184,i=>{i.shadowColor="rgba(42,54,76,0.46)",i.shadowBlur=9,i.fillStyle="rgba(47,59,76,0.23)",i.fillRect(18,19,108,146)}),n=Vt(t,new Wt(2.07,2.71),new Yt({map:e,transparent:!0,depthWrite:!1}),.034,-.05,-.11);return n.raycast=()=>{},n}function ly(t,e,n,i,s,r=[]){return i.map((a,o)=>{let l=Ja(o,i.length),c=(s-l.z)/s,f={...l,x:l.x*c,y:l.y*c,scale:l.scale*c},h=r[o]??$a(n,a,{printWidth:n.tableWidth,fullBack:!1});return h.userData.card=a,h.userData.index=o,h.userData.slot=f,h.userData.focus=0,l.mounted?(f.scale=Jc,h.scale.set(Jc/tn.widthScale,Jc,Jc),h.position.set(0,0,fl.z),h.rotation.set(0,fl.yaw,0),e.add(h),h):(h.rotation.set(-.026,f.yaw,f.roll),h.scale.setScalar(f.scale),h.position.set(f.x,f.y,f.z),r[o]||B5(h),t.add(h),h)})}function uy(t,e,n){let i=new kt,s=ef(i,0,0,6.7,2.2);s.position.set(.08,ja.y-.31,-.3),s.rotation.x=-1.12,s.material.opacity=.4;let r=J0(i,ja.width,ja.y);r.rotation.y=.12;let a=ef(r,tn.x,.01,3.65,1.5);a.position.y=.152;let o=D5(r,-1.44,-.15,1.16,1.14,.15,"PRISM  /  05");o.rotation.x=-.04;let l=F5(i),c=new kt;return i.add(c),{root:i,cassette:l,base:r,cards:ly(c,l,t,e,n),refill(f,h=[]){let u=new kt;c.add(u);let d=h.map((p,g)=>{let v=this.cards[p];return v&&v.userData.slot.mounted===Ja(g,f.length).mounted?v:null});for(let p of this.cards)d.includes(p)||u.attach(p);return this.cards=ly(c,l,t,f,n,d),u}}}function N5(){let t=Wn(650,350),e=t.getContext("2d"),n=cy(t),i="";function s(r,a){let o=ul(r,a),l=o.top+o.bottom;l!==i&&(i=l,e.clearRect(0,0,650,350),e.textAlign="center",e.fillStyle=Sn,e.beginPath(),e.moveTo(66,39),e.lineTo(641,39),e.lineTo(583,254),e.lineTo(8,254),e.fill(),e.strokeStyle=Et,e.lineWidth=5,e.stroke(),e.fillStyle=o.active?zt:Qi,e.font="italic 900 "+(o.top==="VS"?177:95)+"px "+tf,e.fillText(o.top,326,216,560),e.fillStyle=o.active?zt:Xt,e.fillRect(80,255,485,65),e.fillStyle=Sn,e.font="900 40px "+tf,e.fillText(o.bottom,325,303,460),n.needsUpdate=!0)}return{map:n,update:s}}function dy(t,e,n={}){let i=new kt,s=new kt;i.add(s);let r=sf(e,n),a=new Map,o=n.mode==="royale"&&r.length===5,l=!n.compact&&!n.homePreview,c=Fd(r,n.preview),f=l||o?U5(i,l?r:null,c):null;o&&!l&&(f.position.y=Pd.y);let h=kd(r,n.preview&&!n.homePreview),u=n.compact||n.homePreview?null:N5();if(u){let E=Vt(i,new Wt(1.67,.94),new Yt({map:u.map,transparent:!0,depthWrite:!1,toneMapped:!1}),0,.15,.14);o?(E.position.set(0,1.83,0),E.scale.setScalar(.8)):r.length>6&&(E.scale.setScalar(.67),E.position.set(0,j0,.12))}let d=r.length>2||n.compact||n.homePreview?t.tableWidth:Math.min(1536,t.detailWidth);for(let[E,A]of r.entries()){let{f:b,x:w,y,z:S,roll:R,scale:F,yaw:k}=A,L=$a(t,b,{printWidth:d,backFacing:!!b.mystery,fullBack:!1,flatFront:b.compactArtwork,compactEffects:b.compactArtwork?n.preview?"display":"battle":void 0});s.add(L),L.position.set(w,y,S),L.rotation.set(-.018,k+(b.mystery?Math.PI:0),R),L.scale.setScalar(F),L.userData.index=b.mystery?-1:E;let B=null;if(l&&f){let pe=ll(w,S);B=ef(f,pe.x,pe.z,1.9,.62),B.position.y=Ns.top+.027,B.rotation.x=-Math.PI/2,L.traverse(_e=>{_e.castShadow=!1})}else if((n.preview||o)&&f&&!n.compact){let pe=f.worldToLocal(new H(w,f.position.y,S));B=ef(f,pe.x,pe.z,2.4*F,1.05*F),B.rotation.x=-Math.PI/2,B.position.y=.15,B.material.opacity=.29,L.traverse(_e=>{_e.castShadow=!1})}else f&&!n.compact&&(B=ef(s,w,S,2.1*F,1.16*F));let Y=ta(L,[[[.7,.92,.068],[.51,.71,.068],[.53,.55,.068],[.32,.36,.068],[.38,.12,.068],[.15,-.02,.068]],[[.53,.55,.068],[.3,.61,.068],[.18,.53,.068]],[[-.68,-.41,.068],[-.46,-.26,.068],[-.49,-.13,.068],[-.31,-.01,.068]]],16742523,.4),ee=ta(L,[ol,...Gc].map(pe=>pe.map(([_e,ke])=>[_e,ke,.1])),Xt,.78);ee.visible=!1,Y.visible=!1;let K=null,fe=1.085*F+Dd;h.has(b.key)&&(K=ay(h.get(b.key)),s.add(K),K.position.set(w,y+(l?0:Nd(0,E,!0))-fe,S+.16)),a.set(b.key,{card:L,slot:A,shadow:B,cracks:Y,ward:ee,yaw:k,tag:K,tagOffset:fe,home:L.position.clone(),scale:F,angle:R,hp:b.hp||1,totalHp:b.hp||1})}let p=r.find(E=>E.f.side==="player"),g=r.find(E=>E.f.side==="enemy");u?.update(p,g);function v(E,A){for(let[b,w]of r.entries()){let{card:y,tag:S,tagOffset:R}=a.get(w.f.key);y.position.y=w.y+(n.homePreview?0:l?A?0:.025*Math.sin(E*1.55+b*2.3):Nd(E,b,A)),S&&(S.position.y=y.position.y-R)}}function m(){let E=c.width*f.scale.x,A=c.depth;for(let{card:b,shadow:w}of a.values()){if(!w||!w.visible)continue;let y=b.scale.y,S=ll(b.position.x,b.position.z),R=b.position.y-y*(1.085*Math.abs(Math.cos(b.rotation.z))+.775*Math.abs(Math.sin(b.rotation.z))),F=Math.max(0,R-Bd(f.position.y,b.position.z)),k=1+Math.min(F,2)*.17;w.position.x=S.x/f.scale.x,w.position.z=S.z;let L=Math.max(0,Math.min(1,(E/2-.14-Math.abs(S.x))/(y*k),(A/2-.14-Math.abs(S.z))/(.45*y*k)));w.scale.set(y*k*L/f.scale.x,y*k*L,1),w.material.opacity=b.visible?.48*L/(1+F*.8):0}}let M=null;function _(E){if(!l||!E?.preview||n.preview)return;let A=Vt(f,new Wt(c.width,c.depth),new Yt({map:Qa(1536,608,(b,w,y)=>jc(b,w,y,E.slots,E.layout)),transparent:!0,depthWrite:!1,toneMapped:!1}),0,Ns.top+.024,0);A.rotation.x=-Math.PI/2,A.renderOrder=2,M={previous:E,overlay:A,y:f.position.y},x(0,!1)}function x(E,A){if(!M)return;let b=Ud(E,A),{previous:w,overlay:y,y:S}=M;f.scale.x=Qt(w.layout.width/c.width,1,b),f.position.y=Qt(w.y,S,b),y.material.opacity=1-b;for(let R of a.values()){let F=w.slots.find(k=>k.f.id===R.slot.f.id&&R.slot.f.side==="player");F?(R.card.position.set(Qt(F.x,R.home.x,b),Qt(F.y,R.home.y,b),Qt(F.z,R.home.z,b)),R.card.scale.setScalar(Qt(F.scale,R.scale,b)),R.card.rotation.y=Qt(F.yaw,R.yaw,b),R.card.rotation.z=Qt(F.roll,R.angle,b)):(R.card.scale.setScalar(R.scale*(.88+.12*b)),R.card.visible=b>0)}b===1&&(y.removeFromParent(),y.geometry.dispose(),y.material.map.dispose(),y.material.dispose(),M=null)}return l&&m(),{root:i,board:s,floor:f,entries:a,slots:r,matchup:u?.update,floatPreview:n.preview?v:null,groundState:l?{slots:r,layout:c,y:f.position.y,preview:!!n.preview}:null,beginGroundTransition:_,updateGroundTransition:x,updateGroundShadows:l?m:null}}function py(t){let e=hs(3549),n=184,i=[],s=new Float32Array(n),r=new Float32Array(n),a=new Float32Array(n*3),o=new Float32Array(n*3),l=new Float32Array(n),c=new Float32Array(n),f=new Gt;for(let[W,ae,P]of[["position",a,3],["color",o,3],["scale",l,1],["shape",c,1]])f.setAttribute(W,new Qn(ae,P).setUsage(xr));for(let W=0;W<n;W++)a[W*3+2]=-50,i[W]=Dn();let h=new Dt({vertexShader:["attribute vec3 color; attribute float scale, shape; varying vec3 vColor; varying float vShape;","uniform float px;void main(){vColor=color;vShape=shape;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=max(.01,scale*px);}"].join(`
`),fragmentShader:["varying vec3 vColor;varying float vShape;void main(){vec2 p=abs(gl_PointCoord-.5)*2.;","vec2 q=gl_PointCoord-.5;float angle=vShape*3.14-.65;vec2 u=mat2(cos(angle),-sin(angle),sin(angle),cos(angle))*q;","float blade=1.-smoothstep(.045,.135,abs(u.x+u.y*.19));float cut=1.-smoothstep(.31,.52,abs(u.y));","float dotCore=1.-smoothstep(.12,.48,abs(q.x)+abs(q.y));float a=vShape>.82?dotCore:blade*cut;","a*=1.-smoothstep(.78,1.,length(p));if(a<.0001)discard;gl_FragColor=vec4(vColor*1.85,a);}"].join(`
`),transparent:!0,depthWrite:!1,blending:Ui,uniforms:{px:{value:1}}}),u=new zl(f,h);u.frustumCulled=!1,u.renderOrder=5,t.add(u);let d=0;function p(W,ae=zt,P=44,Z=1,oe=0,ie=null){let se=new ct(ae);for(let Ue=0;Ue<P;Ue++){let Se=d++%n,I=e()*_i,C=(.6+e()*2.9)*Z,Q=i[Se];if(Q.set(Math.cos(I)*C,Math.sin(I)*C+oe,(e()-.12)*2.8),ie){let ye=Math.atan2(ie.y,ie.x)+(e()-.5)*(ie.spread??.92);Q.set(Math.cos(ye)*C,Math.sin(ye)*C,e()*.9)}a.set([W.x,W.y,W.z+.1],Se*3);let ge=e()*.62;o.set([se.r*(1-ge)+ge,se.g*(1-ge)+ge,se.b*(1-ge)+ge],Se*3),l[Se]=3+e()*8,c[Se]=e(),s[Se]=r[Se]=.35+e()*.66}f.attributes.color.needsUpdate=f.attributes.shape.needsUpdate=!0}function g(W,ae,P,Z,oe){p(W,P,Z,oe,0,ae)}let v=new Gt().setFromPoints([Dn(),Dn()]),m=new ss({color:Et,transparent:!0,opacity:0,depthWrite:!1,blending:Ui}),M=new Ma(v,m);M.frustumCulled=!1,t.add(M);let _=0,x=new Dt({uniforms:{tint:{value:new ct},life:{value:0}},vertexShader:"varying vec2 vUv; void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:["varying vec2 vUv;uniform vec3 tint;uniform float life;void main(){","float cross=vUv.y-.5;float r=abs(cross)*2.;float flare=pow(max(0.,1.-r),3.2);float runner=fract(vUv.x*6.-life*2.5);","float stripe=exp(-61.*abs(cross-.14*sin(vUv.x*9.+life*3.)))*(.48+.52*step(.22,runner));","float ribbon=exp(-100.*abs(cross+.30-.08*vUv.x));float taper=pow(max(0.,sin(3.14159*vUv.x)),.22);float a=(flare+stripe*.83+ribbon*.62)*taper*life;","a*=smoothstep(0.,.06,min(vUv.x,1.-vUv.x))*(1.-smoothstep(.82,1.,r));","if(a<.0001)discard;gl_FragColor=vec4(mix(tint,vec3(1.),flare*.8)*2.2,a);}"].join(`
`),transparent:!0,depthWrite:!1,blending:Ui,side:_n}),E=new en(new Wt(1,1),x);E.renderOrder=4,t.add(E);let A=.38;function b(W,ae,P,Z=.3,oe=.38){let ie=M.geometry.attributes.position;ie.setXYZ(0,W.x,W.y,W.z+.12),ie.setXYZ(1,ae.x,ae.y,ae.z+.12),ie.needsUpdate=!0,m.color.set(P).multiplyScalar(2.2),m.opacity=1,_=A=oe,E.position.lerpVectors(W,ae,.5),E.position.z+=.14,E.rotation.z=Math.atan2(ae.y-W.y,ae.x-W.x),E.scale.set(Math.hypot(ae.y-W.y,ae.x-W.x),Z,1),x.uniforms.tint.value.set(P),x.uniforms.life.value=1;let se=Dn();for(let Ue=0;Ue<13;Ue++)p(se.lerpVectors(W,ae,Ue/12),P,2,.21)}let w=[!1,!0].map(W=>{let ae=new Gt,P=new Qn(new Float32Array(12e3*3),3).setUsage(xr),Z=new Qn(new Float32Array(12e3*4),4).setUsage(xr);ae.setAttribute("position",P),ae.setAttribute("ink",Z),ae.setDrawRange(0,0);let oe=new en(ae,new Dt({uniforms:{inkGain:{value:W?2.35:1}},vertexShader:`attribute vec4 ink; varying vec4 vInk;
        void main() { vInk=ink; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec4 vInk; uniform float inkGain;
        void main() { gl_FragColor=vec4(vInk.rgb * inkGain, vInk.a);
        #include <colorspace_fragment>
        }`,blending:W?Ui:ws,transparent:!0,depthTest:!1,depthWrite:!1,side:_n,forceSinglePass:!0}));return oe.frustumCulled=!1,oe.renderOrder=W?9:8,t.add(oe),{geometry:ae,positions:P,colors:Z,count:0}}),y=new ct,S=Dn(),R=Dn();function F(W,ae=1,P=0,Z=null){let oe=Z&&new rn().copy(t.matrixWorld).invert().multiply(Z.matrixWorld),ie=Math.cos(P),se=Math.sin(P);return(Ue,Se,I,C,Q=!1,ge=!1)=>{if(C<.005)return;y.set(Se);let ye=w[Number(ge)];function ce(je,ze){oe?S.set(je,ze,.18).applyMatrix4(oe):S.set(W.x+ae*(je*ie-ze*se),W.y+ae*(je*se+ze*ie),W.z+.31),ye.positions.setXYZ(ye.count,S.x,S.y,S.z),ye.colors.setXYZW(ye.count++,y.r,y.g,y.b,C)}for(let je=1;je<Ue.length&&!(ye.count+6>ye.positions.count);je++){let[ze,$e]=Ue[je-1],[ut,we]=Ue[je];if(Q)je>1&&(ce(...Ue[0]),ce(ze,$e),ce(ut,we));else{let Je=Math.hypot(ut-ze,we-$e)||1,ht=($e-we)*I/(2*Je),pt=(ut-ze)*I/(2*Je);ce(ze+ht,$e+pt),ce(ze-ht,$e-pt),ce(ut+ht,we+pt),ce(ze-ht,$e-pt),ce(ut-ht,we-pt),ce(ut+ht,we+pt)}}}}function k(W,ae,P,Z,oe,ie){if(Z<=0||Z>1)return;R.lerpVectors(W,ae,Z),R.z=Math.max(W.z,ae.z);let se=Math.hypot(ae.x-W.x,ae.y-W.y)/Math.max(.01,ie);Md(F(R,ie,Math.atan2(ae.y-W.y,ae.x-W.x)),P,Z,oe,se)}let L=Array.from({length:2},()=>{let W=new Dt({uniforms:{tint:{value:new ct},life:{value:0}},vertexShader:x.vertexShader,fragmentShader:`varying vec2 vUv;uniform vec3 tint;uniform float life;
        void main(){float x=vUv.x;float taper=max(0.,sin(3.14159*x));
        float d=abs(vUv.y-.19-.62*taper);
        float blade=1.-smoothstep(.009,.055*taper+.011,d);
        float glow=exp(-19.*d)*taper;
        float sweep=smoothstep(x-.18,x,.45+2.6*(1.-life));
        float edge=min(min(x,1.-x),min(vUv.y,1.-vUv.y));
        float a=(blade+glow*.55)*life*sweep*taper*smoothstep(0.,.06,edge);
        if(a<.0001)discard;gl_FragColor=vec4(mix(tint,vec3(1.),blade)*1.8,a);}`,transparent:!0,depthWrite:!1,depthTest:!1,blending:Ui}),ae=new en(E.geometry,W);return ae.renderOrder=7,ae.visible=!1,t.add(ae),ae}),B=0;function Y(W,ae,P,Z){let oe=L[B++%L.length];oe.position.copy(W),oe.position.z+=.28,oe.rotation.z=ae,oe.scale.set(Z*1.9,Z*.65,1),oe.material.uniforms.tint.value.set(P),oe.material.uniforms.life.value=1,oe.visible=!0}let ee=new Dt({uniforms:{tint:{value:new ct},life:{value:0}},vertexShader:"varying vec2 vUv;void main(){vUv=(uv-.5)*1.25;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:["varying vec2 vUv;uniform vec3 tint;uniform float life;uniform float diamond;void main(){float r=mix(length(vUv),abs(vUv.x)+abs(vUv.y),diamond)*2.;","float angle=atan(vUv.y,vUv.x);float arc=step(.27,fract(angle*1.59+life*.15));float outer=exp(-90.*abs(r-.87))*mix(.22,1.,arc);","float flare=exp(-17.*abs(r-.85));float inner=exp(-124.*abs(r-.70))*arc;","float a=life*(outer+.32*flare+inner*.62)*(1.-smoothstep(.95,1.23,r));","if(a<.0001)discard;gl_FragColor=vec4(tint*2.+.45,a);}"].join(`
`),transparent:!0,depthWrite:!1,blending:Ui});ee.uniforms.diamond={value:0};let K=new en(new Wt(1.25,1.25),ee);K.renderOrder=4,t.add(K);let fe=0,pe=1,_e=zc.map(W=>{let ae=new Gt,P=[],Z=(ie,se)=>P.push(W[ie][0]*.105,W[ie][1]*.091,se);for(let ie=1;ie<W.length-1;ie++)Z(0,.01),Z(ie,.01),Z(ie+1,.01),Z(0,-.01),Z(ie+1,-.01),Z(ie,-.01);for(let ie=0;ie<W.length;ie++){let se=(ie+1)%W.length;Z(ie,.01),Z(ie,-.01),Z(se,-.01),Z(ie,.01),Z(se,-.01),Z(se,.01)}ae.setAttribute("position",new At(P,3)),ae.computeVertexNormals();let oe=new As(ae,new Ys({metalness:.36,roughness:.13,clearcoat:.82,clearcoatRoughness:.09,transparent:!0,opacity:.73,side:_n,depthWrite:!1,forceSinglePass:!0}),20);return oe.frustumCulled=!1,oe.visible=!1,t.add(oe),oe}),ke=[],Ge=new En,ue=0;function xe(W,ae){ke.length=0,ue=.88;for(let P of _e){P.visible=!0;for(let Z=0;Z<P.count;Z++){let oe=e()*_i,ie=1.1+e()*4.2,se=new ct(bd(ae,ke.length));P.setColorAt(Z,se),ke.push({mesh:P,i:Z,p:W.clone().add(Dn((e()-.5)*.57,(e()-.5)*.82,.22)),v:Dn(Math.cos(oe)*ie,Math.sin(oe)*ie+.55,e()*1.7),r:e()*7,spin:7+e()*13,color:se,s:[.46+e()*1.4,.42+e()*.82,.52+e()*.88]})}P.instanceColor.needsUpdate=!0}}function Ie(W,ae,P=2.4,Z="ring"){ee.uniforms.diamond.value=+(Z==="diamond"),K.userData.flat=Z==="ground",K.position.copy(W),K.position.z+=.21,pe=P,fe=.53,ee.uniforms.tint.value.set(ae)}let me=[];for(let W of[Et,Bn,zt]){let ae=ta(t,[R0(1.48,2.15,.09,0),R0(1.41,2.08,.08,.005)],W,.66);ae.visible=!1,me.push(ae)}let ne=0;function Pe(W,ae,P,Z=Et,oe=!1){ne=.48,me.forEach((ie,se)=>{ie.visible=!oe||!se,ie.userData.active=ie.visible,ie.material.color.set(se===0?Z:se===1?Xt:Bn),ie.position.copy(W),ie.position.y+=se*.19,ie.position.z+=.16+se*.02,ie.rotation.z=P+se*.078,ie.scale.setScalar(ae)})}function Ce(W,ae){for(let Z of w){if(Z.geometry.setDrawRange(0,Z.count),Z.count)for(let oe of[Z.positions,Z.colors])oe.clearUpdateRanges(),oe.addUpdateRange(0,Z.count*oe.itemSize),oe.needsUpdate=!0;Z.count=0}for(let Z of L){let oe=Z.material.uniforms.life;oe.value=Math.max(0,oe.value-W*3.8),Z.visible=oe.value>0}let P=!1;for(let Z=0;Z<n;Z++){if(s[Z]<=0)continue;P=!0,s[Z]-=W;let oe=i[Z],ie=Z*3;a[ie]+=oe.x*W,a[ie+1]+=oe.y*W,a[ie+2]+=oe.z*W,oe.y-=W*2.6,oe.multiplyScalar(Math.exp(-W*1.4)),l[Z]=s[Z]>0?(3+c[Z]*10)*Pt(s[Z]/r[Z]*2,0,1):0}if(P&&(f.attributes.position.needsUpdate=f.attributes.scale.needsUpdate=!0),_=Math.max(0,_-W),m.opacity=_/A,E.visible=_>0,x.uniforms.life.value=Math.sqrt(_/A),fe=Math.max(0,fe-W),K.visible=fe>0,K.scale.setScalar(pe*(1-(fe/.53)**2)),K.userData.flat&&(K.scale.y*=.35),ee.uniforms.life.value=fe/.53,ne=Math.max(0,ne-W),me.forEach((Z,oe)=>{Z.visible=ne>0&&Z.userData.active,Z.material.opacity=(.36+oe*.12)*ne/.48}),ue>0){ue=Math.max(0,ue-W);for(let Z of _e)Z.visible=ue>0,Z.material.opacity=.73*Math.min(1,ue*4);for(let Z of ke){Z.p.addScaledVector(Z.v,W),Z.v.y-=W*3.2,Ge.position.copy(Z.p);let oe=.88-ue,ie=Z.r+oe*Z.spin;Ge.rotation.set(ie,Z.i+oe*Z.spin*.7,ie*.63),Ge.scale.set(...Z.s),Ge.updateMatrix(),Z.mesh.setMatrixAt(Z.i,Ge.matrix),Z.mesh.setColorAt(Z.i,y.copy(Z.color).multiplyScalar(.6+1.54*Vc(ie)))}for(let Z of _e)Z.instanceMatrix.needsUpdate=!0,Z.instanceColor.needsUpdate=!0}h.uniforms.px.value=ae}function Fe(){for(let W of w)W.count=0,W.geometry.setDrawRange(0,0);for(let W of L)W.material.uniforms.life.value=0;s.fill(0),l.fill(0),f.attributes.scale.needsUpdate=!0,_=fe=ne=ue=0;for(let W of _e)W.visible=!1}return{burst:p,beam:b,shock:Ie,sparks:g,slash:Y,projectile:k,inkAt:F,shatter:xe,afterimage:Pe,reset:Fe,update:Ce}}var Q0=new Map;function Nn(t,e,n,i,s,r,a=0){t.save(),t.translate(e,n),t.rotate(a),t.scale(i,s);let o=t.createRadialGradient(0,0,0,0,0,1);for(let[l,c]of r)o.addColorStop(l,c);t.fillStyle=o,t.fillRect(-1,-1,2,2),t.restore()}function af(t){if(Q0.has(t))return Q0.get(t);let e=document.createElement("canvas");e.width=384,e.height=256;let n=e.getContext("2d");if(n.globalCompositeOperation="lighter",t==="impact"){let i=[[0,"#ffffff"],[.2,"#fffaffd8"],[.54,"#e8ddff64"],[1,"#d7cfff00"]],s=[[0,"#ffffff"],[.28,"#fffffff2"],[.66,"#fff8ff5a"],[1,"#ffffff00"]];Nn(n,192,128,152,120,i),Nn(n,192,128,191,15,s,-.07),Nn(n,192,128,98,7,s,-.92),Nn(n,192,128,48,45,s)}else if(t==="curse"){n.globalCompositeOperation="source-over";let i=[[0,"#180630e0"],[.46,"#391368a8"],[.78,"#551c914d"],[1,"#260a4700"]],s=[[0,"#4c145acc"],[.52,"#7d207c70"],[1,"#310a4400"]];Nn(n,192,242,204,56,i),Nn(n,118,232,134,48,s,-.14),Nn(n,266,232,134,48,s,.14);for(let r of[-1,1]){let a=192+r*168;Nn(n,a,142,54,130,i),Nn(n,a-18*r,206,56,74,s,r*.22),Nn(n,a-10*r,76,40,74,i,-r*.15)}Nn(n,192,10,174,24,[[0,"#300f5988"],[.65,"#3b146e38"],[1,"#20083c00"]])}else if(t==="curseGlow"){let i=[[0,"#9e5eff96"],[.44,"#7030ec4c"],[1,"#4f1db800"]],s=[[0,"#e62e8a7e"],[.48,"#a41c6438"],[1,"#68104000"]];Nn(n,192,238,172,42,i),Nn(n,192,248,128,28,s);for(let r of[-1,1]){let a=192+r*166;Nn(n,a,152,34,106,i,r*.06),Nn(n,a-12*r,196,26,62,s,r*.18),Nn(n,a-6*r,94,22,58,i,-r*.12)}}else{let i=t==="buff",s=i?zt:Bn,r=i?"#ff9a19":"#884bff",a=[[0,s+"c0"],[.43,r+"85"],[1,r+"00"]],o=[[0,i?"#fff5c5":"#ffc4fc"],[.28,s+"cb"],[1,s+"00"]];Nn(n,192,128,186,76,[[0,s+"46"],[.65,s+"24"],[1,s+"00"]]);for(let l of[-1,1]){let c=192+l*143;Nn(n,c,130,44,117,a),Nn(n,c,128,10,109,o,l*.035),Nn(n,c-l*18,142+l*12,5,66,a,l*.08),Nn(n,c+l*6,112,21,33,o)}}return Q0.set(t,e),e}function eg(t){let e=new ti(af(t));return e.colorSpace=An,new Yt({map:e,transparent:!0,depthWrite:!1,blending:t==="curse"?ws:Ui,toneMapped:!1})}var O5=2.04,z5=1.43,Xd=t=>t==="curse"||t==="curseGlow"?[1.62,2.24]:[O5,z5];function my(t,e,n){return{y:(t==="buff"?1:-1)*(n?-.05:-.74+1.52*e),opacity:n?.6:Math.min(1,.32+e*6,(1-e)*4)}}function tg(t,e,n,i,s,r,a,o=0){if(e==="curse"){let[h,u]=Xd("curse"),d=i?.85:.74+.26*Math.sin(o*5.2);t.save(),t.scale(s/1.55,r/2.17),t.globalCompositeOperation="source-over",t.globalAlpha*=a,t.drawImage(af("curse"),-h/2,-u/2,h,u),t.globalCompositeOperation="lighter",t.globalAlpha*=d,t.drawImage(af("curseGlow"),-h/2,-u/2,h,u),t.restore();return}let l=my(e,n,i),[c,f]=Xd(e);t.save(),t.scale(s/1.55,r/2.17),t.globalCompositeOperation="lighter",t.globalAlpha*=l.opacity,t.drawImage(af(e),-c/2,-l.y-f/2,c,f),t.restore()}function ng(t,e,n,i,s,r=0){let a=e==="curse",o=t.userData.statusInk??={};if(a){let f=s>.005;if(!f&&!o.curse&&!o.curseGlow)return;for(let[h,u,d,p]of[["curse",7,.1,1],["curseGlow",10,.13,i?.85:.74+.26*Math.sin(r*5.2)]]){let g=o[h];if(!g){if(!f)continue;g=o[h]=new en(new Wt(...Xd(h)),eg(h)),t.add(g),g.renderOrder=u}g.visible=f,g.position.set(0,0,d),g.material.opacity=s*p}return}let l=o[e];l||(l=o[e]=new en(new Wt(...Xd(e)),eg(e)),t.add(l),l.renderOrder=12);let c=my(e,n,i);l.visible=n<1,l.position.set(0,c.y,.12),l.material.opacity=c.opacity}function gy(t,e,n,i,s){t.save(),t.globalCompositeOperation="lighter",t.globalAlpha*=s,t.drawImage(af("impact"),e-i/2,n-i/3,i,i*2/3),t.restore()}function vy(t,e,n,i,s,r){let a=t.impactLight;!a&&r>0&&(a=t.impactLight=new en(new Wt(1,2/3),eg("impact")),a.material.depthTest=!1,a.renderOrder=18,t.board.add(a)),a&&(a.visible=r>0,a.material.opacity=r,a.position.set(e,n,i),a.scale.setScalar(s))}var qd=240,dl=145,of=.36,lf=1.15,V5=[{start:.2,height:3.1,speed:1,drift:-.72,arc:.29,spin:-.44,restitution:.25,exitDelay:.025},{start:.36,height:3.9,speed:4,drift:.46,arc:-.43,spin:.29,restitution:.16,exitDelay:.066},{start:.245,height:4.35,speed:2,drift:.82,arc:.15,spin:.53,restitution:.22,exitDelay:0},{start:.32,height:2.85,speed:2,drift:-.32,arc:-.31,spin:-.24,restitution:.31,exitDelay:.042},{start:.43,height:4.65,speed:3,drift:-.19,arc:.18,spin:.19,restitution:.17,exitDelay:.012}];function H5(t){let{start:e,height:n,speed:i,drift:s,arc:r,spin:a,restitution:o,exitDelay:l}=t,c=Math.sqrt(i*i+2*dl*n),f=(c-i)/dl,h=e+f,u=[],d=[],p=h,g=c*o;for(let v=0;v<=Math.ceil(lf*qd);v++){let m=v/qd,M=Math.max(0,m-e),_=m-h,x=_>=0,E,A,b=Math.max(0,1-M/f);if(!x)E=n-i*M-.5*dl*M*M,A=a*b;else{for(;g>.35&&m>=p+2*g/dl;)p+=2*g/dl,g*=o;let y=m-p;E=g>.35?Math.max(0,g*y-.5*dl*y*y):0,A=-a/f/31*Math.sin(31*_)*Math.exp(-21*_)}let w=b*b;if(u.push({visible:m>=e,landed:x,distance:E,x:s*w,y:r*w,roll:A,pitch:-.42*A,yaw:.65*A,flash:x?Math.max(0,1-_/.115):0,recoil:x?Math.sin(_*42)*Math.exp(-19*_):0}),v<=Math.ceil(of*qd)){let y=Math.max(0,m-l);d.push({x:-(1.65+s*.6)*y-4*y*y,y:(4.1+r)*y-1.9*y*y,roll:(a*4.2+.36)*y})}}return{arrival:u,departure:d}}var xy=V5.map(H5);function pl(t,e){let n=fs(t.map(r=>r.id).join("|")),i=n%4,s=n&4?1:3;return t.map((r,a)=>{if(a===e)return xy[4];let o=xy[i];return i=(i+s)%4,o})}function yy(t,e){return t[Math.min(t.length-1,Math.max(0,Math.round(e*qd)))]}var $d=(t,e)=>yy(e.departure,t),aa=(t,e)=>yy(e.arrival,t);var vs=(t,e,n)=>Math.max(0,Math.min(1,(t-e)/(n-e))),Cr=t=>t*t*(3-2*t),eo=-1.19;function Yd(t,e){let n=Cr(vs(t,.02,.29)),i=vs(t,.285,.54),s=e?vs(t,.58,.815):0,r=Cr(vs(t,.8,.95)),a=Cr(vs(t,.285,.38))*(1-r),o=i*i*(2.35-1.35*i),l=Math.sin(s*Math.PI);return{charge:n,head:o,second:s,aftershock:l,release:r,strength:a,pilot:Cr(vs(t,.22,.38)),tail:.96*r*r,spread:.57+.43*Cr(vs(t,.32,.54))+.23*l,exposure:Cr(vs(t,.035,.25))*(1-r),lift:-.065*n*(1-Cr(vs(t,.285,.37)))+(.34*Cr(vs(t,.3,.49))+.11*l)*(1-Cr(vs(t,.69,.95)))}}var G5=`varying vec2 inkUV;
void main(){inkUV=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,W5=`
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
}`,X5=`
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
}`,q5=`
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
}`,$5=`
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
}`;function ig(t,e,{smoke:n=!0}={}){let i=Object.fromEntries(["clock","charge","head","tail","pilot","second","exposure","strength","spread","release","overdrive"].map(h=>[h,{value:0}]));i.smokeOpacity={value:Number(n)};function s(h,u=G5){return new Dt({vertexShader:u,fragmentShader:h,uniforms:i,transparent:!0,depthWrite:!1})}let r=t(new Wt(1,1),s(q5)),a=t(new gr(1,1,1,40,22,!0),s(X5,W5)),o=t(new Wt(1,1),s($5));o.position.set(0,eo,.12);let l=Array.from({length:e?3:2},(h,u)=>{let d=t(new Nr(1,.024,6,72),new Yt({color:u===1?16762880:16770967,transparent:!0,depthWrite:!1}));return d.rotation.x=1.32,d});function c(h,u,d,p){i.clock.value=h;for(let _ of["charge","head","tail","pilot","second","exposure","strength","spread","release"])i[_].value=u[_];i.overdrive.value=u.aftershock;let g=(e?1.13:1)*(p?.52:1);i.smokeOpacity.value=Number(n&&!p),a.position.set(0,eo,-.61),a.scale.set(g,d,.38),a.visible=u.head>.001&&u.strength>.001;let v=.68;r.position.set(0,eo+(d-v)/2,-.99),r.scale.set(p?1.52:g*5.7,d+v,1),r.visible=u.exposure>.001;let m=g*(2.85*u.charge+.52*u.strength+.28*u.aftershock),M=p?Math.min(1.52,m):m;o.scale.set(M,M*.235,1),l.forEach((_,x)=>{let E=[.285,.423,.62][x],A=vs(h,E,E+(x===2?.2:.3));if(_.visible=A>0&&A<1,!_.visible)return;let b=g*(.46+.75*Math.sin(A*1.9));_.position.set(0,eo+d*A*A,-.45),_.scale.set(b,b*.73,b),_.material.opacity=Math.min(1,A*8,(1-A)*5)*.86})}function f(){for(let h of[r,a,o,...l])h.visible=!1}return{draw:c,hide:f}}var sg=t=>Math.max(0,Math.min(1,t)),xs=(t,e,n)=>sg((t-e)/(n-e)),to=t=>t*t*(3-2*t),_y=1.5,Y5=1.2,My=.3,rg=.92,Sy=.95,oa=t=>t.isNew??t.gain==="new",ir=t=>!!(t.didFoilUpgrade||oa(t)&&t.drawnIsFoil),ag=t=>!!(t.didLimitBreak&&ir(t));function K5(t){if(ag(t))return[["cutin",rg],["double",1.68]];let e=[];return oa(t)&&e.push(["new",.82]),t.didLimitBreak&&e.push(["ascend",Sy]),ir(t)&&e.push(["foil",1.65]),e}function og(t,e){let n=t.statStages,i=e==="foil";return{fromAtk:i?n.afterBreakAtk:n.beforeAtk,fromHp:i?n.afterBreakHp:n.beforeHp,toAtk:i||e==="double"?n.finalAtk:n.afterBreakAtk,toHp:i||e==="double"?n.finalHp:n.afterBreakHp}}function by(t,e,n,i){let s=t.card,r=e==="double",a=e==="foil"||r,o=e==="ascend"||r,l=e==="new",c=e==="cutin",f=a?xs(n,r?.24:.18,r?.84:.72)**1.75:+!t.hasFoil,h=s.statStages,{fromAtk:u,fromHp:d,toAtk:p,toHp:g}=og(s,e),v=to(xs(n,.3,r?.68:.74)),m=to(xs(n,r?.68:.54,1.2)),M=a?m:o?v:0,_=r?h.afterBreakAtk:u,x=r?h.afterBreakHp:d,E=u+(_-u)*v+(p-_)*M,A=d+(x-d)*v+(g-x)*M,b=o?Yd(n,s.isMaxBreakNow):null,w=l?Math.sin(Math.PI*xs(n,0,.53)):0,y=o?Math.max(0,1-Math.abs(n-.32)/.065):0,S=to(xs(n,.285,.35))*(1-to(xs(n,.4,.95))),R=a?to(xs(n,.18,.66))*(1-to(xs(n,1.2,i))):0,F=a?xs(n,.85,i):0,k=c?to(xs(n,0,.24)):0;return{phase:e,t:n,length:i,sweep:f,pillar:b,impact:y,charge:k,level:s.didLimitBreak&&(!o||n<.49)?s.prevBreakLevel:s.newBreakLevel,showFoil:a?n>=(r?.68:.57):!!(s.isFoil&&!t.hasFoil),atk:Math.round(E),hp:Math.round(A),statRoll:(a||o)&&(p>u||g>d)?{atk:E,hp:A,progress:M}:null,ascend:o?xs(n,.3,.94):0,newPulse:l?xs(n,0,.62):0,lift:(b?.lift??0)+.23*w-.095*k,depth:.42*w+(o?.53*S-.13*b.charge*(1-S)*(1-b.release):0)+.24*R-.16*k,rock:Math.sin(F*Math.PI*2)*.4*Math.sin(Math.PI*F)**.22,push:.065*R+.045*y,shake:.026*y+(l&&["SR","SSR","UR"].includes(s.rarity)?.015*w:0),compact:t.compact,multiCard:t.multiCard}}var Kd=class{constructor({flip:e,frame:n,phase:i,settle:s,done:r}){Object.assign(this,{flip:e,frame:n,phase:i,settle:s,done:r}),this.tracks=[],this.sweeping=!1}get active(){return this.tracks.length>0}setSweeping(e){if(this.sweeping=e,e)return;let n=performance.now();for(let i of this.tracks)i.breakOnly&&!i.current&&(i.start=Math.max(i.start,(n-i.origin)/1e3))}play(e,{compact:n=!1,manual:i=!1,multiCard:s=e.length>1,reduced:r=!1,append:a=!1}={}){a||this.finish();let o=this.active,l=performance.now(),c=0,f=e.map(({card:g,index:v})=>{let m=K5(g),M=m.length===0,_=M||m.length===1&&m[0][0]==="new";return{card:g,index:v,origin:l,sequence:m,compact:n,manual:i,multiCard:s,ordinaryFlip:M,quickCascade:_,hasFoil:ir(g),cutIn:m[0]?.[0]==="cutin",breakOnly:m[0]?.[0]==="ascend",flipAt:n&&_?c++*.055:0,flipped:!1,current:null}}),h=0;for(let g of f){n&&!g.quickCascade&&(g.flipAt=(c?(c-1)*.055+.3:0)+h++*.115),g.rate=n?.6:1;let v=i||g.ordinaryFlip?0:g.hasFoil&&g.card.foilRevealMode==="reversal"?.32:.15;g.start=g.flipAt+v}let u=-1/0,d=-1/0;for(let g of this.tracks)g.finished||(g.cutIn&&(u=Math.max(u,g.origin+(g.start+rg*g.rate)*1e3)),g.current==="ascend"&&(d=Math.max(d,g.origin+(g.start+Sy*g.rate*_y)*1e3)));for(let g of f)g.cutIn&&(g.start=Math.max(g.start,(Math.max(u,d)-g.origin)/1e3),u=g.origin+(g.start+rg*g.rate)*1e3);this.tracks.push(...f);for(let g of this.tracks)g.breakOnly&&!g.current&&(g.start=Math.max(g.start,(u-g.origin)/1e3));if(r){this.finish();return}if(o){for(let g of f)this.advance(g,0);return}let p=g=>{for(let v of this.tracks)v.cutIn&&this.advance(v,(g-v.origin)/1e3);for(let v of this.tracks)v.cutIn||this.advance(v,(g-v.origin)/1e3);this.tracks.every(v=>v.finished)?this.finish(!1):this.raf=requestAnimationFrame(p)};p(l)}advance(e,n){if(e.finished||n<e.flipAt)return;if(e.flipped||(e.flipped=!0,this.flip(e)),!e.sequence.length){this.settle(e),e.finished=!0;return}let i=n-e.start;if(i<0||this.sweeping&&e.breakOnly&&!e.current){this.frame(e,{...by(e,"waiting",0),atk:e.card.statStages.beforeAtk,hp:e.card.statStages.beforeHp,level:e.card.prevBreakLevel});return}for(let[s,r]of e.sequence){let a=s==="ascend"||s==="foil",o=a||s==="double",l=r*e.rate*(a?_y:1),c=l+(o?Y5+My:0);if(i<c){let f=r*sg(i/l);e.current!==s&&(e.current=s,this.phase(e,s,l/r));let h=by(e,s,f,r);o&&(h.statOpacity=sg((c-i)/My)),this.frame(e,h);return}i-=c}this.settle(e),e.finished=!0}finish(e=!0){if(!this.active)return!1;cancelAnimationFrame(this.raf);for(let n of this.tracks)e&&this.flip(n,!0),n.finished||this.settle(n,e);return this.tracks=[],this.done(),!0}};var Hi={width:1.65,height:2.34};function Zd(){let t=0,e=0,n=0,i=.3,s=!1;return{open(r,a){t=r-a*1.45,this.select(r)},select(r){e=t,n=r,i=0,s=!1},drag(r){s=!0,t=n-r},update(r,a){a?t=n:s||(i=Math.min(.3,i+r),t=Qt(e,n,Kt(i/.3)))},slot(r){let a=r-t,o=Math.min(2,Math.abs(a));return{x:a*.67,y:-o*.032,z:-o*.44,yaw:-Pt(a,-1,1)*.15,roll:-Pt(a,-1,1)*.105,scale:1-o*.125}}}}function Rr(t,e,n,i,s=0){let r=Math.cos(s),a=Math.sin(s);return(o,l,c,f,h=!1,u=!1)=>{if(!(f<.005)){t.save(),t.translate(e,n),t.transform(i*r,-i*a,-i*a,-i*r,0,0),t.globalAlpha*=Math.min(1,f),t.beginPath();for(let[d,[p,g]]of o.entries())d?t.lineTo(p,g):t.moveTo(p,g);if(h)t.fillStyle=l,t.fill();else{if(t.strokeStyle=l,u){let d=t.globalAlpha;t.globalAlpha=d*.3,t.lineWidth=c+.033,t.stroke(),t.globalAlpha=d}t.lineWidth=c,t.stroke()}t.restore()}}}function Z5(t,e,n,i,s,r,a,o,l,c,f,h){let{t:u,flight:d,after:p,recovery:g}=l,v=n.x-e.x,m=n.y-e.y,M=Math.atan2(m,v),_=o.cue==="melee"&&o.actorClass==="shielder",x=o.type==="dodge",E=c*(e.scale??1),A=Ed({x:e.x,y:-e.y},{x:n.x,y:-n.y},E,o.cue,{x:i.x,y:-i.y,scale:c*h.scale},a);A.y*=-1;let b=Math.atan2(A.y-n.y,n.x-A.x),w=e;if(!f){let R=r.filter(Boolean);if(R.length&&u>0&&u<.7){w={x:R.reduce((ee,K)=>ee+K.x,0)/R.length,y:R.reduce((ee,K)=>ee+K.y,0)/R.length-c*.28};let Y=Math.sin(Math.PI*Math.min(1,u/.7));r.forEach((ee,K)=>{if(!ee)return;let fe=Math.max(.55,ee.scale)*c;Td(Rr(t,ee.x,ee.y,fe),(w.x-ee.x)/fe,(ee.y-w.y)/fe,u,Y,K)})}let F=c*(h.scale??1),k=_?"shield":o.type!=="burst"&&["magic","phase","reflect"].includes(o.cue)&&o.cue,L=k==="phase"&&o.casts?.some(Y=>Y.actor===o.actor)&&l.castProgress>=.42;if(k&&(u<pn||k==="phase"&&p<.32)){let Y=Math.max(L?Pt((l.castProgress-.42)/.58,0,1)*.72:0,Pt((u-.02)/(ci-.02),0,1)),ee=p>0?Pt(1-p/.32,0,1)*(1-d*.58):1-d*.58,K=k==="phase"?Y*ee:(_?Pt((u-ci)*12,0,1):.38*l.castProgress+.62*l.brace)*(1-d*.58),fe=o.cue==="phase"?Math.max(.62*F,Math.min(F*1.15,(a+A.y)*2.35)):E,pe=o.cue==="magic"?b:_?-.18*Math.sign(v):0;K>.01&&_d(Rr(t,A.x,A.y,fe,pe),k,Math.max(l.castDrift,Math.min(1,u/ci)),K)}if(u<=pn&&d>0&&o.type!=="burst"&&["ranged","magic","phase","reflect"].includes(o.cue)){let Y=A.x+(n.x-A.x)*d,ee=A.y+(n.y-A.y)*d,K=o.cue==="phase"?F:E,fe=Math.hypot(n.x-A.x,n.y-A.y)/Math.max(.01,K);Md(Rr(t,Y,ee,K,b),o.cue,d,o.heavy,fe)}if((o.cue==="ranged"||o.cue==="reflect")&&u>=ci&&u<pn+.035){let Y=Math.min(1,(u-ci)/(.035+pn-ci)),ee=(.2+Y*.52)*E;t.save(),t.globalAlpha=(1-Y)*.86,t.strokeStyle=o.cue==="reflect"?Er:nr,t.lineWidth=c*.023,t.beginPath(),t.ellipse(A.x,A.y,ee,ee*.61,M+Math.PI/2,0,_i),t.stroke(),t.restore()}let B=x?i:e;if((x||o.cue==="phase")&&u>=.18&&u<.59){t.save(),t.translate(B.x,B.y),t.rotate(B.roll??-.08),t.globalAlpha=(x?.66:.36)*(1-(u-.18)/.41),t.strokeStyle=x?"#b29bff":Et,t.lineWidth=c*.036;let Y=c*(B.scale??1);t.strokeRect(-Y*.76,-Y*1.08,Y*1.52,Y*2.16),t.strokeStyle=Xt,t.lineWidth=c*.013,t.strokeRect(-Y*.71,-Y*1.03,Y*1.42,Y*2.06),t.restore()}}let y=o.cue==="status"&&o.statusEffects?.some(R=>R.kind==="debuff");if(u<pn||p>=1||o.cue==="status"&&o.statusEffects?.length&&!y)return;if(!f&&o.ko&&g>0){j5(t,i,s,c,g,h);return}let S=o.quiet&&!(o.type==="assist"&&o.ward)&&!y?e:n;if(!f&&!x&&!y&&Ad(Rr(t,S.x,S.y,c*(h.scale??1)),o,p,-M),t.save(),t.translate(S.x,S.y),t.scale(c,c),t.globalAlpha=(1-p)*(f?.42:y?.86:.94),t.strokeStyle=y?Et:o.tint,t.lineWidth=.033,!x||_&&!f){let R=(x?.14:y?.26:.21)+(x||o.cue==="ranged"?.57:y?.88:.95)*p;if(t.beginPath(),(o.cue==="phase"||o.cue==="reflect")&&!o.quiet||y)for(let F of[R,R*(y?.72:.78)])t.moveTo(F,0),t.lineTo(0,F),t.lineTo(-F,0),t.lineTo(0,-F),t.closePath();else t.ellipse(0,0,R,_?R*.36:R,0,0,_i);if(t.stroke(),y&&!f){let F=.18+.64*p;t.save(),t.rotate(.42+p*.7),t.strokeStyle=Bn,t.lineWidth=.024,t.beginPath(),t.moveTo(F,0),t.lineTo(0,F),t.lineTo(-F,0),t.lineTo(0,-F),t.closePath(),t.stroke(),t.restore()}}if(!f&&o.type==="burst"){let R=n.x-w.x,F=n.y-w.y,k=Math.hypot(R,F)/c;t.save(),t.rotate(Math.atan2(F,R));let L=t.createLinearGradient(-k,0,0,0);L.addColorStop(0,"#a977ff20"),L.addColorStop(.42,Li),L.addColorStop(1,ii),t.globalAlpha*=Math.max(0,1-p*5),t.strokeStyle=L,t.lineWidth=.23,t.beginPath(),t.moveTo(-k,0),t.lineTo(0,0),t.stroke(),t.strokeStyle="#fffad0",t.lineWidth=.055,t.beginPath(),t.moveTo(-k,0),t.lineTo(0,0),t.stroke(),t.restore()}if(!f&&!o.quiet&&o.cue==="melee"&&!_){t.save(),t.rotate(M-.54),t.scale(x?.73:1,x?.73:1);for(let R=0;R<(o.heavy&&!x?2:1);R++)t.rotate(R*1.4),t.beginPath(),t.moveTo(-.94,.17),t.quadraticCurveTo(-.18,-.64,.98,-.14),t.quadraticCurveTo(-.12,-.4,-.94,.17),t.fillStyle=R?o.edgeTint:o.tint,t.fill();t.restore()}if(!f&&(!o.quiet||o.cue==="heal"||y)){let R=y||o.cue==="phase"&&!x&&!o.quiet,F=x?5:y?14:o.shieldBroken||_||o.dotType==="mine"?24:R?20:15;for(let k=0;k<F;k++){let L=R?-Math.PI/2+Math.sin(k*3.7+p*4.2)*.72:o.cue==="heal"||o.dotType==="burn"?-Math.PI/2+Math.sin(k*4)*.48:_||o.cue==="dot"?k*2.4:M+Math.sin(k*4)*(o.cue==="ranged"?.18:.53),B=(R?.16:.13)+p*(x?.45:R?.82+k%5*.28:.76+k%5*.26);t.save(),t.rotate(L),t.translate(B,0),t.fillStyle=R?k%2?Et:Bn:k%3?o.tint:o.edgeTint,t.beginPath(),t.moveTo(-.15,0),t.lineTo(.09,-.02),t.lineTo(.14,.016),t.fill(),t.restore()}}t.restore()}function j5(t,e,n,i,s,r){t.save();let a=Math.max(0,1-s/.72);for(let o=0;o<60;o++){let l=o*2.399963,c=(.31+o%11*.18)*s*2.8,f=e.x+Math.cos(l)*i*c,h=e.y+i*(Math.sin(l)*c+s**2*1.7),u=i*(.028+o%7*.009);t.save(),t.translate(f,h);let d=l+s*(o%2?36:-28),p=Vc(d+o);t.rotate(d),t.scale(1,.13+.87*Math.abs(Math.cos(d+o))),t.beginPath();let g=zc[o%zc.length];t.moveTo(g[0][0]*u,g[0][1]*u);for(let[v,m]of g.slice(1))t.lineTo(v*u,m*u);t.closePath(),t.globalAlpha=a*(.28+.47*p),t.fillStyle=bd(r,o),t.fill(),t.globalAlpha=a*(.51+.43*p),t.strokeStyle=p>.38?"#ffffff":Ar,t.lineWidth=i*.008,t.stroke(),t.restore()}if(s<.7)for(let o=1;o<=12;o++){let l=.012*o,c=Math.max(0,s-l)/s;t.globalAlpha=(1-o/13)*(1-s/.7)*(.52+.48*Vc(s*30+o)),t.fillStyle=o%3?xd:"#ffffff";let f=e.x+(n.x-e.x)*c+Math.sin(o*7)*i*.19,h=e.y+(n.y-e.y)*c+Math.cos(o*9)*i*.15;t.beginPath(),t.moveTo(f-i*.02,h),t.lineTo(f+i*.024,h-i*.01),t.lineTo(f+i*.013,h+i*.013),t.fill()}t.restore()}function J5(t,e,n,i,s,r,a,o,l){let c=o?i*2.08:n+i*.36,f=i*(a?.72:.64)*(o?.48:1);if(t.save(),t.translate(e,n),l&&!o){let d=t.createRadialGradient(0,0,0,0,0,f*2.6);d.addColorStop(0,"#17122bc7"),d.addColorStop(.55,"#17122ba6"),d.addColorStop(1,"#17122b00"),t.save(),t.translate(0,-c*.52),t.scale(1,c/(f*2.6)),t.globalAlpha=r.exposure*(.5+.5*r.strength),t.fillStyle=d,t.fillRect(-f*2.6,-f*2.6,f*5.2,f*5.2),t.restore()}let h=c*r.head,u=c*r.tail;if(t.globalAlpha=r.exposure,t.strokeStyle="#fff4a4",t.lineWidth=Math.max(1,i*.009),t.beginPath(),t.moveTo(0,-u),t.lineTo(0,-c*r.pilot),t.stroke(),h>u&&r.strength>.001){let d=f*r.spread,p=t.createLinearGradient(-d,0,d,0),g=[[0,"#6d38ff00"],[.045,"#8a5cff38"],[.15,"#ffb80068"],[.37,"#ffcf7359"],[.48,"#ffebadcc"],[.52,"#fffdf0dc"],[.64,"#ffde9577"],[.84,"#fbb54044"],[.95,"#6d38ff2e"],[1,"#6d38ff00"]];for(let[v,m]of g)p.addColorStop(v,m);t.save(),t.beginPath(),t.moveTo(-d,-u),t.lineTo(-d,-Math.max(u,h*.84)),t.quadraticCurveTo(-d*.92,-h*.94,0,-h),t.quadraticCurveTo(d*.92,-h*.94,d,-Math.max(u,h*.84)),t.lineTo(d,-u),t.closePath(),t.clip(),t.globalAlpha=r.strength,t.fillStyle=p,t.fillRect(-d,-h,d*2,h-u),t.strokeStyle="#fff6cbb3",t.lineWidth=Math.max(1,i*.025);for(let v of[0,Math.PI]){t.beginPath();for(let m=0;m<=32;m++){let M=u+(h-u)*m/32,_=d*.92*Math.sin(M/c*9-s*14+v);m===0?t.moveTo(_,-M):t.lineTo(_,-M)}t.stroke()}t.strokeStyle="#fff4b5",t.lineWidth=i*.012;for(let v=0;v<9;v++){let m=(v/9+s*2.9)%1,M=d*Math.sin(v*2.4+m*3);t.beginPath(),t.moveTo(M,-h*m),t.lineTo(M+d*.035,-h*m+i*.32),t.stroke()}t.restore()}if(r.aftershock>.001){t.globalAlpha=r.aftershock,t.strokeStyle="#fff4bc",t.lineWidth=Math.max(1,i*.022);for(let d of[-1,1]){t.beginPath(),t.moveTo(d*f*.46,0);for(let p=1;p<=14;p++){let g=r.second*p/14;t.lineTo(d*f*(.46+1.06*Math.pow(g,.73)),-c*g)}t.stroke()}}t.strokeStyle="#ffdc6a",t.lineWidth=Math.max(1,i*.01),t.globalAlpha=r.exposure;for(let d of[.77,1,1.38])t.beginPath(),t.ellipse(0,0,d*f*r.charge,d*f*.205*r.charge,0,0,Math.PI*2),t.stroke();for(let d of a?[.285,.423,.58]:[.285,.423]){let p=Pt((s-d)/(d===.58?.2:.3),0,1);if(p<=0||p>=1)continue;t.globalAlpha=Math.sin(p*Math.PI),t.strokeStyle=d===.423?zt:"#fff4b3";let g=f*(.46+.75*Math.sin(p*1.9));t.beginPath(),t.ellipse(0,-c*p*p,g,g*.19,0,0,Math.PI*2),t.stroke()}for(let[d,p]of["#ffdb68","#8f5cff"].entries()){let g=Pt((s-.285-d*.035)/.43,0,1);if(g===0||g===1)continue;let v=f*Math.sqrt(g)*(o?1.4:1.8+.3*d),m=-i*.68;t.globalAlpha=(1-g)*.86,t.strokeStyle=p,t.beginPath(),t.moveTo(-v,m),t.lineTo(0,m-v),t.lineTo(v,m),t.lineTo(0,m+v),t.closePath(),t.stroke()}t.restore()}function Q5(t,e,n,i,s,{phase:r,t:a,charge:o,multiCard:l}){let c=r==="new",f=r==="cutin",d=Pt((a-(c||f?.035:r==="double"?.32:.48))/(c?.65:f?.885:1.08),0,1);if(d===0||d===1||r==="ascend"||r==="waiting")return;let p=c?["#ffe64d","#ccff00","#8f5cff","#fff9c7"]:["#ffc971","#ff83cc","#b899ff","#f8fbff"];t.save(),t.translate(e,n),l&&t.scale(c?.49:.45,c?.54:.65),t.globalAlpha=Math.sin(d*Math.PI)**.65;let g=i*(.47+.31*Math.sqrt(d)),v=c?20+s*3:f?18:28;for(let m=0;m<v;m++){let M=m*37%101/101,_=m*2.39996+(f?o*2+a*3:0),x=f?i*(.81-.37*d)*(.6+.5*M):g*(.75+.65*M),E=f?i*(.6-M*.77):c?0:(m%2?1:-1)*i*.24*d;as(t,Math.cos(_)*x+E*.35,Math.sin(_)*x*1.26+E,i*(.014+.028*M),p[m%4])}if(t.lineWidth=Math.max(1,i*.012),c){let m=g*1.4,M=g*.15;t.strokeStyle=p[0],t.shadowColor=p[2],t.shadowBlur=i*.06,t.beginPath(),t.moveTo(-g+M,-m),t.lineTo(g-M,-m),t.lineTo(g,-m+M),t.lineTo(g,m-M),t.lineTo(g-M,m),t.lineTo(-g+M,m),t.lineTo(-g,m-M),t.lineTo(-g,-m+M),t.closePath(),t.stroke()}else{let m=t.createLinearGradient(-g,g,g,-g);p.forEach((M,_)=>m.addColorStop(_/3,M)),t.strokeStyle=m,t.beginPath(),t.ellipse(0,f?i*.68:0,g*.91,g*(f?.19:.89),0,0,_i),t.stroke(),f||as(t,0,0,g*.51*(1-d),"#fff7e5")}t.restore()}function lg(t,e,n){let i=t.getContext("2d"),s="",r=null,a=0,o=0,l=0,c=0,f=0,h=[],u=[],d=[],p=0,g=null,v=new Set,m=!1,M=0,_=-1,x=[],E=new Map,A=null,b=null,w=null,y=[],S=[],R=new Map,F=new Map,k,L=[],B=[],Y,ee,K=0,fe,pe,_e=new Path2D("M-.93 -1.3H.66L.87 -1.1V1.12L.62 1.47 -1.12 1.5 -1.31 1.29 -1.32 -.99 -1.08 -1.12Z"),ke=new Map,Ge=new Map,ue=new Map,xe=Zd(),Ie=!1,me=0,ne=0,Pe=0,Ce=0,Fe=!1,W=null,ae=!1,P=!1,Z=!1,oe=null,ie=null,se=null,Ue=null,Se=new Set,I=new Map,C=j=>j?.rock??0,Q=(j=!1)=>{if(w=null,!j&&ee){for(let Ae of ee.sheets)Ae?.dispose();ee=null}E.clear(),Se.clear(),I.clear(),k=null;for(let Ae of L)Ae.sheet.dispose();L=[],m=!1;for(let Ae of u)Ae?.dispose();u=[],pe=null,h=[]};function ge(j,Ae){if(ee?.mode!==j||ee.key!==Ae)return!1;let Be=ee;return ee=null,Q(),u=Be.sheets,!0}function ye(j,Ae,Be,de,Re,it=0){if(de<=0||Be===4)return;i.save(),i.translate(-j/2,-Ae/2),i.scale(j/640,Ae/896),i.save(),vi(i,640,896,de);let D=Be===1?i.createLinearGradient(0,896,640,0):i.createLinearGradient(0,0,640,896);if(Be===3)D.addColorStop(0,"#c2b9dd"),D.addColorStop(.5,"#fff8e8"),D.addColorStop(1,"#a9dce8");else if(Be===1){let Te=Pt(.5-it*.45,.16,.84);D.addColorStop(Te-.12,"#9fbbdc30"),D.addColorStop(Te,"#cad9ee"),D.addColorStop(Te+.12,"#b4a7d630")}else D.addColorStop(0,"#bde9fd"),D.addColorStop(.51,"#fff3cb"),D.addColorStop(1,"#edccff");let V=Be===3?.28:Be===1?.58:.34;i.globalAlpha=Re&&Be!==1?.62+.25*Math.sin(o*3):V,i.strokeStyle=D,i.lineWidth=Be===1?1.6:Re?3.5:Be===3?1.8:2.2;let $=Be===2||Be===3;if($?Yv(i,Be,D):i.strokeRect(9,9,622,878),i.globalAlpha=1,Be===3){let Te=["#d8f4ff","#f3e8ff","#ffeec8","#ffd8f0"];for(let ve=0;ve<18;ve++){let T=72+ve*211%496,N=108+ve*277%680,z=.5+.5*Math.cos(ve*2.7+o*1.3),X=.9+1.6*z;i.globalAlpha=.14+.32*z**3,as(i,T,N,X,Te[ve%Te.length])}}if(Re&&Be!==1)for(let[Te,ve]of[[29,35],[611,35],[29,861],[611,861]])i.globalAlpha=.6+.31*Math.sin(o*3+ve+Te),as(i,Te,ve,13,D);i.restore(),!$&&Be!==1&&qo(i,640,896,de),i.restore()}function ce(j,Ae,Be,de,Re,it=0,D=null,V=null,$=1,Te=0,ve=0,T){if(i.save(),i.translate(Ae,Be),i.rotate(it),i.shadowColor=s==="arena"&&(ae||ie)?"transparent":"#02070fbb",i.shadowBlur=Math.abs(de)*.07,i.shadowOffsetY=Re*.035,j.drawPaper&&D?(i.fillStyle="#15171a",i.fillRect(-de/2,-Re/2,de,Re),i.shadowColor="transparent",i.translate(-de/2,-Re/2),i.scale(de/640,Re/896),T?.multiCard&&(i.beginPath(),i.rect(0,0,640,896),i.clip()),j.drawPaper(i,Te,ve,o,$,T)):i.drawImage(j.canvas,-de/2,-Re/2,de,Re),V&&!V.mystery){i.shadowColor="transparent",T?.multiCard&&(i.beginPath(),i.rect(-de/2,-Re/2,de,Re),i.clip());let z=dn(V);Jm(i,de,Re,z,0,0,o,V.isFoil?$:0),V.isFoil&&ye(de,Re,z,$,ir(V)&&V.foilRevealMode==="direct")}let N=T?.newPulse;if(D&&N>0&&N<1){i.restore(),i.save(),i.translate(Ae,Be),i.rotate(it);let z=i.createLinearGradient(-de/2,Re/2,de/2,-Re/2),X=(U,te)=>z.addColorStop(Pt(N+U,0,1),te);X(-.15,"#fff8bf00"),X(-.045,"#fff19669"),X(0,"#f4faffb2"),X(.12,"#fff8bf00"),i.globalAlpha=Math.sin(N*Math.PI),i.fillStyle=z,i.fillRect(-de/2,-Re/2,de,Re),i.strokeStyle="#ffef9b",i.lineWidth=Math.max(1,de*.012),i.strokeRect(-de/2+i.lineWidth,-Re/2+i.lineWidth,de-2*i.lineWidth,Re-2*i.lineWidth)}i.restore()}function je(j,Ae,Be){i.translate(j,Ae),i.rotate(Be)}function ze(j,Ae,Be,de,Re,it,D,V){let $=Math.round(We*j.height);i.save(),je(Ae,Be,it),i.drawImage(j,0,$,j.width,j.height-$,-de/2,(We-.5)*Re,de,(1-We)*Re),i.save();let Te=D.progress*de,ve=D.direction>0?-de/2:de/2-Te,T=(We-.5)*Re;i.beginPath(),i.rect(ve,T,Te,Re*.12),i.clip(),i.translate(ve+Te*(D.direction>0?.82:.18),T),i.scale(de*.26,de*.065);let N=ia(D.rank).rim,z=i.createRadialGradient(0,0,0,0,0,1);z.addColorStop(0,N),z.addColorStop(.35,N+"70"),z.addColorStop(1,N+"00"),i.globalCompositeOperation="screen",i.globalAlpha*=D.strength*al(D.exit)*Math.min(1,.8+gd(D,V)),i.fillStyle=z,i.fillRect(-1,0,2,1),i.restore();let X=md(D,V);if(X){i.beginPath(),i.rect(-de/2,T,de,(1-We)*Re),i.clip(),i.globalCompositeOperation="screen",i.globalAlpha*=X.power*.92;for(let Le of[-1,1]){i.save(),i.translate(Le*X.offset*de,T+X.drop*de),i.rotate(-Le*.42),i.scale(de*.12,de*.38);let He=Le<0?"#14dcff":"#f32bff",Ne=i.createRadialGradient(0,0,0,0,0,1);Ne.addColorStop(0,"#fffbef"),Ne.addColorStop(.14,He),Ne.addColorStop(.5,He+"80"),Ne.addColorStop(1,He+"00"),i.fillStyle=Ne,i.fillRect(-1,-1,2,2),i.restore()}}i.restore(),i.save();let U=Uc(D.exit,V).strip;i.globalAlpha*=1-U,i.translate(Ae,Be),i.rotate(it),i.translate(D.direction*U*de*.75,-U*de*1.2);let te=Fc*3,he=We*Re,Ee=de/te;for(let Le=0;Le<te;Le++){let He=(Le+.5)/te,{offset:Ne,rise:qe,sin:gt,cos:rt}=ad(He,D);i.save(),i.transform(rt,gt,-gt,rt,(He-.5+Ne)*de,(We-.5)*Re-qe*de);let Mt=-Ee/2,Lt=Ee+.45;i.drawImage(j,Le*j.width/te,0,j.width/te,$,Mt,-he,Lt,he),qe>0&&(i.fillStyle=`rgba(29, 15, 56, ${.38*Math.abs(gt)})`,i.fillRect(Mt,-he,Lt,he),i.fillStyle=Xt,i.fillRect(Mt,0,Lt,.6+Math.abs(gt)*.9)),i.restore()}i.restore()}function $e(j,Ae,Be){i.beginPath(),j.forEach(([de,Re],it)=>it?i.lineTo(de,Re):i.moveTo(de,Re)),i.closePath(),i.fillStyle=Ae,i.fill(),Be&&(i.strokeStyle=Be,i.lineWidth=1.5,i.stroke())}function ut(j,Ae){$e([[j*.08,Ae*.74],[j*.88,Ae*.69],[j*.98,Ae*.87],[j*.16,Ae*.94]],ls,Et),$e([[j*.16,Ae*.94],[j*.98,Ae*.87],[j*.98,Ae*.89],[j*.16,Ae*.96]],Sn),$e([[j*.18,Ae*.9],[j*.71,Ae*.86],[j*.7,Ae*.865],[j*.18,Ae*.906]],zt)}function we(j,Ae,Be,de,Re,it=0){for(let D=0;D<2;D++){let V=Be*(1-D*.1),$=de,Te=Ae-D*$*.68,ve=[[j-V/2,Te],[j+V*.37,Te+$*.14],[j+V/2,Te-$*.56],[j-V*.38,Te-$*.67]];if($e(ve,"#3a3058"),D===1&&it>0){i.save(),i.globalAlpha=it*.19;let T=i.createLinearGradient(j,Te-$*.67,j,Te+$*.14);T.addColorStop(0,"transparent"),T.addColorStop(.82,Re),$e(ve,T),i.restore()}$e([[j-V/2,Te],[j+V*.37,Te+$*.14],[j+V*.37,Te+$*.64],[j-V/2,Te+$*.48]],ls),$e([[j+V*.37,Te+$*.14],[j+V/2,Te-$*.56],[j+V/2,Te-$*.05],[j+V*.37,Te+$*.64]],Sn)}}function Je(j,Ae,Be){i.save(),i.translate(j,Ae),i.scale(Be,Be),i.rotate(-tn.roll),i.scale(Math.cos(tn.yaw)*tn.widthScale,1);let de=i.createLinearGradient(-1,-1,1,1.3);for(let[Re,it]of[[0,Qi],[.31,"#8c84a3"],[.53,"#eeeaf6"],[.81,"#817796"],[1,Xt]])de.addColorStop(Re,it);i.fillStyle=ls,i.fill(_e),k=new Path2D,k.addPath(_e,i.getTransform()),$e([[-.93,-1.3],[.66,-1.3],[.87,-1.1],[.87,1.12],[.66,1.32],[-.9,1.32],[-1.08,1.13],[-1.08,-1.1]],de),i.fillStyle=Sn,i.fillRect(-.91,-1.1,1.58,2.2),i.fillStyle=Xt,i.save(),i.translate(-.62,.6),i.rotate(-Math.PI/2),i.font="900 .26px Arial",i.fillText("PRISM",0,0),i.restore();for(let Re of[-.93,.72])for(let it of[-1.16,1.16])i.fillStyle=ls,i.beginPath(),i.arc(Re,it,.044,0,_i),i.fill();for(let Re=0;Re<3;Re++)i.fillStyle=Re===2?zt:Et,i.fillRect(.02+Re*.15,.78,.07,.2);i.restore()}function ht(j,Ae,Be,de,Re,it,D){i.save(),i.translate(j,Ae),i.rotate(Re),i.globalAlpha=it;let V=1-it;for(let $ of[-1,1])for(let Te of[-1,1]){let ve=$*Be,T=Te*de;i.strokeStyle=$===Te?zt:Et,i.lineWidth=Math.max(1.5,Be*(D?.023:.014)),i.beginPath(),i.moveTo(ve*(.47+.08*V),T*(.46+.06*V)),i.lineTo(ve*(D?.72:.61),T*.59),i.stroke()}i.restore()}function pt(j,Ae,Be){let de=[];if(j){let Re=pl(d,s==="binder"?Math.floor(d.length/2):0);for(let{index:it}of B){let D=h[it];!D||!u[it]||(de.push({card:d[it],sheet:u[it],box:D,track:Re[it],mounted:s==="binder"&&Ja(it,d.length).mounted}),u[it]=null)}}Q(),L=de,m=j&&pl(Ae,Be)}function ot(j,Ae){if(L.length)for(let Be of L){if(!!Be.mounted!==Ae)continue;let de=$d(a,Be.track),[Re,it,D,V,,$]=Be.box;ce(Be.sheet,Re+de.x*j,it-de.y*j,D,V,$-de.roll,Be.card)}}function st(j,Ae=0,Be){ge("binder",Be)||(pt(s==="binder"&&Ae!==M,j,Math.floor(j.length/2)),u=j.map(de=>de?e.sheet("front",de,e.tableWidth):null)),Y=Be,M=Ae,_=-1,a=0,s="binder",d=j,B=j.map((de,Re)=>({index:Re,z:Ja(Re,j.length).z})),B.push({index:-2,z:tn.z}),B.sort((de,Re)=>de.z-Re.z)}function et(j,Ae,Be=0,de){ge("carousel",de)||(pt(s==="carousel"&&Be!==0,j,0),u=j.map(Re=>e.sheet(n.matches?"flat-front":dn(Re)===1||dn(Re)===0&&Re.isFoil?"inspect-front":"front",Re,e.tableWidth))),Y=de,s="carousel",a=0,d=j,xe.open(Ae,0)}let Tt=!1;function J(j,Ae=[],Be=!1){Q(),Tt=Be;let de=Number(j)||1;s="pack",a=0,K=0,u=[de,...Ae].map(Re=>e.sheet("pack",{seriesId:Re},n.matches?512:1024))}let We=1-xi,Me=-.04;function be(j,Ae){let Be=Tt?Math.min(Ae*.86,j*(u.length>1?.95:1.15)):Math.min(Ae*.77,j*(u.length>1?.79:.97));return{pw:Be*2/3,ph:Be}}function tt(j,Ae){let{pitch:Be,yaw:de,roll:Re,bob:it,inspection:D,free:V}=fe,{pw:$,ph:Te}=be(j,Ae),ve=1+D*.14;return{x:j/2,y:Ae/2-it*Te/Qr,pw:$*ve*Math.cos(de),ph:Te*ve*Math.cos(Be),angle:-Re+K*V}}function nt(j,Ae){if(s!=="pack")return null;let{x:Be,y:de,pw:Re,ph:it,angle:D}=tt(j,Ae),V=($,Te)=>[Be+$*Math.cos(D)-Te*Math.sin(D),de+$*Math.sin(D)+Te*Math.cos(D)];return id(V(-Re/2,(We-.5)*it),V(Re/2,(We-.5)*it),V(0,-it/2),V(0,it/2))}function St(j,Ae){Q(),s!=="shop"&&(ke.clear(),ke.set(j,1)),s="shop",p=j,d=Ae,u=Ae.map(({id:Be})=>e.sheet("pack",{seriesId:Be},768))}let nn=null;function Ft(j,Ae){let Be=h[Ae??d.findIndex(Re=>Re.id===j)];if(nn=null,!Be||!["binder","carousel","reveal"].includes(s))return;let de=t.getBoundingClientRect();nn=[de.left+Be[0],de.top+Be[1],Be[2]]}function Nt(j,Ae=1,Be=!1,de=!1,Re){let it=s==="inspect"&&d[0]?.id===j.id,D=null;de&&s==="inspect"&&t.width&&t.height&&(D=document.createElement("canvas"),D.width=t.width,D.height=t.height,D.getContext("2d").drawImage(t,0,0));let V=it&&j.isFoil&&!d[0]?.isFoil&&Ae===0;if((s==="binder"||s==="carousel")&&(ee={mode:s,sheets:u,key:Y},u=[]),Q(!0),w=D,b=nn,nn=null,b){let $=t.getBoundingClientRect();b[0]-=$.left,b[1]-=$.top}s="inspect",Ie=Be,d=[j],y=[Ae],a=0,u=[Re??e.sheet("inspect-front",j,e.detailWidth),e.sheet("back",j,Math.min(e.detailWidth,2048))],!it||de?(l=f=0,de&&(c=0)):V&&(c=0,l=f=Math.round(l/_i)*_i)}function On(j,Ae,Be=[],de=!1,Re=Ae.at(-1)??0){let it=s==="reveal"&&d.length===j.length&&d.every((D,V)=>D.id===j[V]?.id);Q(),s="reveal",d=j,it||(a=0,S=[]);for(let D of Ae)Se.add(D);Fe=de,de&&xe.open(Re,0),y=Be.slice(),u=[...j.map((D,V)=>n.matches&&de&&!Se.has(V)?null:zn(D)),...j.map(D=>e.sheet("back",D,e.tableWidth))]}function zn(j){let Ae=j.isFoil||j.didLimitBreak,Be=n.matches?Ae?"flat-reveal-front":"flat-front":Ae?"inspect-front":"front";return e.sheet(Be,j.didLimitBreak?{...j,revealInk:!0}:j,e.tableWidth)}function fi(j,Ae={}){let Be=s==="arena"&&ae&&ie?{print:ie,layout:se,slots:x,y:Zc(x,!0)}:null;if(Q(),s="arena",ae=!!Ae.preview,P=!!Ae.homePreview,Z=!!Ae.portraitPreview,oe=Ae.relayFormation,a=0,d=j,v=new Set,F.clear(),g=null,x=sf(j,Ae),ie=null,se=Fd(x,ae),Ue=null,!Ae.compact&&!P&&(ie=document.createElement("canvas"),ie.width=1536,ie.height=608,jc(ie.getContext("2d"),1536,608,x,se),ae||(Ue=Be)),E=kd(x,ae&&!P),W=Ae.compact?{pair:["player","enemy"].map(de=>j.find(Re=>Re.side===de)?.key)}:null,R.clear(),!Ae.preview)for(let de of zd(j,Ae.mode))yn(de);A=ul(x.find(de=>de.f.side==="player"),x.find(de=>de.f.side==="enemy")),u=x.map(({f:de})=>e.sheet(de.mystery?"hidden":n.matches?"flat-front":"front",de,e.tableWidth))}function hi(j){F.set(j.actor,{hp:j.actorHp,shield:j.actorShield}),F.set(j.target,{hp:j.hp,shield:j.shield}),j.ko&&v.add(j.target)}function ui(j){W&&!oe&&j.some(Ae=>!W.pair.includes(Ae))&&(W.pair=j,W.seats=null),A=ul(...j.map(Ae=>x.find(Be=>Be.f.key===Ae)))}function qn(j,Ae){let Be=new Map;g={event:j,clock:Ae,backs:Be};let de=x.find(({f:D})=>D.key===j.actor),Re=x.find(({f:D})=>D.key===j.target),it=new Set((j.casts||[]).filter(D=>D.gamble).map(D=>D.actor));j.ko&&it.add(j.target);for(let D of it){let V=x.findIndex(({f:Te})=>Te.key===D);if(V<0)continue;let $=x.length+V;Be.set(D,u[$]??=e.sheet("back",x[V].f,e.tableWidth))}ui(j.matchupPair),j.shieldBefore!==void 0&&F.set(j.target,{...F.get(j.target),shield:j.shieldBefore}),yn(de?.f),yn(Re?.f)}function yn(j){j?.isFoil&&!j.mystery&&!R.has(j.key)&&R.set(j.key,a)}function ys(j,Ae,Be,de,Re=null,it=null){let D=t.width/(r?.width??j),V=j,$=Ae;i.setTransform(D,0,0,D,0,0),i.imageSmoothingQuality="high",i.clearRect(0,0,t.width/D,t.height/D),r&&i.translate(r.left,r.top),a+=Be,o=de?0:a;let Te=de?1:1-Math.exp(-Be*12);if(me+=((de?0:Pe)-me)*Te,ne+=((de?0:Ce)-ne)*Te,h=[],a>=of||de){for(let ve of L)ve.sheet.dispose();L=[]}if((a>=lf||de)&&(m=!1),s==="binder"){let ve=nf(d.length),T=Math.min(V/ve.width,$/ve.height),N=$/2-ja.y*T;we(V/2,N,ja.width*T,.32*T),i.save(),i.translate(V/2+tn.x*T,N-.22*T),i.scale(1.3*T,.12*T);let z=i.createRadialGradient(0,0,0,0,0,1);z.addColorStop(0,"#120e2099"),z.addColorStop(1,"#120e2000"),i.fillStyle=z,i.fillRect(-1,-1,2,2),i.restore(),ot($,!1);let X=Math.floor(d.length/2);for(let Ee of B)Ee.index!==-2&&(Ee.drop=m&&aa(a,m[Ee.index]),Ee.z=Ja(Ee.index,d.length).z+Os.z*(Ee.drop?.distance||0));B.sort((Ee,Le)=>Ee.z-Le.z);let U=m&&m[X]?aa(a,m[X]).recoil*-.19*T:0,te=V/2+tn.x*T+Os.x*U,he=$/2-tn.y*T-Os.y*U;for(let{index:Ee,drop:Le}of B){if(Ee===-2){Je(te,he,T*tn.scale),ot($,!0);continue}let He=Ja(Ee,d.length);if(Le&&!Le.visible)continue;let Ne=He.scale*(!m&&_===Ee&&!He.mounted?1.075:1),qe=(Le?.distance||0)*T+(He.mounted?U:0),gt=V/2+(He.x+(Le?.x||0))*T+Os.x*qe,rt=$/2-(He.y+(Le?.y||0))*T-Os.y*qe,Mt=He.yaw+(Le?.yaw||0),Lt=Le?.pitch||0,It=Ne*T*1.55*Math.cos(Mt),xt=Ne*T*2.17*Math.cos(Lt),Ht=-He.roll-(Le?.roll||0);Le?.flash>0&&ht(gt,rt,It,xt,Ht,Le.flash,He.mounted),ce(u[Ee],gt,rt,It,xt,Ht,d[Ee],null,1,Mt,Lt),h[Ee]=[gt,rt,It,xt,void 0,Ht]}}else if(s==="carousel"){ot($,!1),xe.update(Be,de);let ve=Math.min(V/Hi.width,$/Hi.height);B=d.map((T,N)=>{let z=xe.slot(N),X=m&&aa(a,m[N]);return{...z,index:N,drop:X,z:z.z+Os.z*(X?.distance||0)}}).sort((T,N)=>T.z-N.z);for(let T of B){let{index:N,scale:z,drop:X}=T;if(X&&!X.visible)continue;let U=(X?.distance||0)*ve,te=V/2+(T.x+(X?.x||0))*ve+Os.x*U,he=$/2-(T.y+(X?.y||0))*ve-Os.y*U,Ee=T.yaw+me+(X?.yaw||0),Le=ne+(X?.pitch||0),He=1.55*z*ve*Math.cos(Ee),Ne=2.17*z*ve*Math.cos(Le);if(te+He/2<0||te-He/2>V)continue;let qe=-T.roll+me*.1-(X?.roll||0);X?.flash>0&&ht(te,he,He,Ne,qe,X.flash,N===0),ce(u[N],te,he,He,Ne,qe,d[N],null,1,Ee,Le),h[N]=[te,he,He,Ne,void 0,qe]}}else if(s==="shop"){let ve=Math.min(V/9.26,$/4.7),T=de?1:Be/.24;u.forEach((N,z)=>{let X=rf(z,p-1),U=V/2+X.x*ve,te=$/2-X.y*ve,{id:he,price:Ee}=d[z],Le=he===p,He=Wa[he-1]??zt,Ne=Pt((ke.get(he)??0)+(Le?T:-T),0,1);ke.set(he,Ne),we(U,te+1.48*ve,2.14*ve,.31*ve,He,Ne);let qe=U-.62*ve,gt=te+1.46*ve,rt=qe+.13*ve,Mt=gt+.115*ve,Lt=.052*ve;i.save(),i.fillStyle=Qi,i.fillRect(qe,gt,ve,.23*ve),i.globalAlpha=Ne,i.fillStyle=He,i.fillRect(qe,gt,ve,.23*ve),i.globalAlpha=1,i.strokeStyle=Sn,i.lineWidth=Math.max(.75,.013*ve),i.beginPath(),i.arc(rt,Mt,Lt,0,_i),i.moveTo(rt-Lt,Mt),i.lineTo(rt+Lt,Mt),i.moveTo(rt,Mt-Lt),i.lineTo(rt,Mt+Lt),i.stroke(),i.fillStyle=Sn,i.textAlign="center",i.textBaseline="middle",i.font="900 "+Math.max(7,.145*ve)+"px Consolas",i.fillText("0"+he+" / "+Ee,qe+.6*ve,Mt,.75*ve),i.restore();let It=(z+1===p?2.84:2.55)*ve;ce(N,U,te,It*2/3,It,.085),h[z]=[U,te,It*2/3,It]})}else if(s==="inspect"){l+=(f-l)*(de?1:1-Math.exp(-Be*13));let ve=(l+me)*(it?.flip??1)+(it?.yaw??0)+C(I.get(0)),T=c+ne,N=(Ie?Math.min(V/Hi.width,$/Hi.height)*2.17:Math.min($*.87,V*1.25))*Math.cos(ne),z=N*(1024/1434),X=Math.cos(ve);i.save();let U=b&&!de?Kt(Pt(a/.32,0,1)):1;if(i.translate(b?b[0]+(V*.5-b[0])*U:V*.5,b?b[1]+($*.5-b[1])*U:$*.5),b){let rt=b[2]/z+(1-b[2]/z)*U;i.scale(rt,rt)}if(it){let rt=1-it.travel;i.translate(it.direction*z*.87*rt,0),i.rotate(-it.direction*.065*rt),i.scale(1-.05*rt,1-.05*rt)}let te=y[0]??1,he=!de&&te>0&&te<.32?Math.sin(te*59)*(.32-te)*.075:0;i.rotate(c*.035+me*.1+he);let Ee=Math.max(3,z*Math.abs(X)),{a:Le,b:He,e:Ne,f:qe}=i.getTransform(),gt=Math.hypot(Le,He)/D;if(h[0]=[Ne/D,qe/D,Ee*gt,N*gt,void 0,Math.atan2(He,Le)],X>.01&&u[0].drawPaper)i.save(),i.translate(-Ee/2,-N/2),i.scale(Ee/640,N/896),u[0].drawPaper(i,Math.sin(ve),T,o,te,I.get(0)),i.restore();else{let rt=u[X>=0?0:1];ce(rt,0,0,Ee,N)}if(X<-.01&&(Jm(i,Ee,N,d[0].mystery?0:dn(d[0]),Math.sin(ve),T*.4,o,d[0].isFoil?te:0),!d[0].mystery&&d[0].isFoil&&ye(Ee,N,dn(d[0]),te,!1,Math.sin(ve))),X>.01&&d[0].newBadge&&L0(i,Ee,N,o),i.restore(),w&&it&&it.travel<1){let rt=it.direction*it.travel;i.save(),i.translate(V/2-rt*(V*.55+z*.72),$/2),i.scale(1-.12*it.travel,1-.03*it.travel),i.drawImage(w,-V/2,-$/2,V,$),i.restore()}else w=null}else if(s==="pack"){if(Re?.exit===1)return;let{pw:ve,ph:T}=be(V,$),N=Re?.exit??0,{x:z,y:X,pw:U,ph:te,angle:he}=tt(V,$),Ee=Uc(N,de);if(i.save(),i.translate(z,X+Ee.y*te),i.scale(Ee.scale,Ee.scale),i.translate(-z,-X),i.globalAlpha=Ee.opacity,u.length>1){let{pitch:He,yaw:Ne}=fe;i.save(),i.globalAlpha=Ee.pileOpacity,i.translate(z,X),i.rotate(he),i.scale(Math.cos(Ne),Math.cos(He));for(let qe=u.length-1;qe>0;qe--){let gt=qe%2===1?-1:1,rt=Math.floor((qe-1)/2);ce(u[qe],gt*ve*(.32+rt*.12),T*(-.025-rt*.04),ve,T,gt*(.21+rt*.12)+Me)}i.restore()}let Le=al(N);if(Re?.progress&&Re.strength&&Le){pe??=vd(n.matches),pe.paint(Re,a,de);let He=(We-.5)*te,Ne=U*(ia(Re.rank).burst?.spread??Tr);i.save(),je(z,X,he),i.globalAlpha*=Le,i.drawImage(pe.canvas,-Ne/2,He-Kn*U,Ne,(Kn+ds)*U),i.restore()}Re?.progress>0&&Re.strength>0?ze(u[0].canvas,z,X,U,te,he,Re,de):ce(u[0],z,X,U,te,he),i.restore()}else if(s==="reveal"){let ve=V/$<1.1,T=Math.min(d.length,ve?3:5),N=Math.min(V/Hi.width,$/Hi.height),z=Math.min(V/(T+.6),$/(ve&&d.length>T?3.6:1.98)),X=z*1.5,U=de?1:Kt(Pt(a/.56,0,1));Fe&&xe.update(Be,de),B=d.map((te,he)=>({index:he,...Fe?xe.slot(he):{}})),Fe&&B.sort((te,he)=>te.z-he.z);for(let te of B){let he=te.index,Ee=d[he],Le=ve&&he>2?1:0,He=Le?d.length-3:Math.min(T,d.length),Ne=Fe?N*1.55*te.scale:z,qe=Fe?N*2.17*te.scale:X,gt=Fe?0:(he%T-(He-1)/2)*z*1.1,rt=V/2+(Fe?te.x*N:gt*U),Mt=$/2+(Fe?-te.y*N:(ve&&d.length>T?(Le-.5)*X*1.1*U:0)+X*.1*(1-U));if(rt+Ne/2<0||rt-Ne/2>V)continue;let Lt=a-(S[he]??-1),It=de||Lt>=.3?1:Kt(Pt(Lt/.3,0,1)),xt=Se.has(he),Ht=xt&&It>=.5,Ct=I.get(he),vn=1+(Ct?.depth??0)*(Fe||d.length>1?.094:.16)+(Ct?.push??0)*.48,Di=xt?Math.max(2,Ne*vn*Math.abs(Math.cos(It*Math.PI))*Math.cos(C(Ct))):Ne,Cn=y[he]??1,bi=!de&&Cn>0&&Cn<.32?Math.sin(Cn*59)*(.32-Cn)*.072:0,Ze=(Ct?.lift??0)*qe/2.17,dt=(Ct?.shake??0)*Math.sin(a*103)*Ne*.36;Ct?.pillar&&J5(i,rt,Mt+qe*.55,Ne,Ct.t,Ct.pillar,Ee.isMaxBreakNow,Ct.compact||Ct.multiCard,Ct.phase==="ascend");let O=(Fe?-te.roll:ve?0:(he-2)*.032)+bi;ce(u[Ht?he:he+d.length],rt+dt,Mt-Ze,Di,qe*vn,O,Ht?Ee:null,Ht?null:Ee,Cn,C(Ct),0,Ct),Ct&&Q5(i,rt+dt,Mt-Ze,Ne,dn(Ee),Ct),Ht&&oa(Ee)&&(i.save(),i.translate(rt+dt,Mt-Ze),i.rotate(O),L0(i,Di,qe*vn,o),i.restore());let q={x:V/2+gt,bottom:Fe?$/2+N*1.085:Mt+X/2,width:Fe?N*1.55:z};h[he]=[rt+dt,Mt-Ze,Ne*vn,qe*vn,q,O]}}else if(s==="arena"){let Di=function(Ze,dt,O,q){return Gd(Hd.map(([re,le])=>{let G=re*dt/2,De=le*O/2;return[(Ze.a*G+Ze.c*De+Ze.e)/D-(r?.left??0),(Ze.b*G+Ze.d*De+Ze.f)/D-(r?.top??0)]}),q)};Ge.clear(),ue.clear();let ve=W&&!ae?matchMedia("(orientation: portrait)").matches:V/$<.86;W&&(!W.seats||W.portrait!==ve)&&(W.portrait=ve,W.seats=Wd(x,W.pair,ve,!ae));let T=W?.seats||x,N=Ud(a,de);N===1&&(Ue=null);let z=(oe?.seats(T)??T).map(Ze=>{if(!Ue)return Ze;let dt=Ue.slots.find(O=>O.f.id===Ze.f.id&&Ze.f.side==="player");return dt?{...Ze,...Object.fromEntries(["x","y","z","scale","yaw","roll"].map(O=>[O,dt[O]+(Ze[O]-dt[O])*N]))}:{...Ze,scale:Ze.scale*(.88+.12*N)}}),X=P?Od(z.length,Z):W?Vd(z.length,ve,!ae):{width:9.3,height:5.32},U=Math.min(V/X.width,$/X.height),te=g?.clock.frame,he=g?.event,Ee=te?.t??1,Le=Rd(V,$,U,r),He=z.find(Ze=>Ze.f.key===he?.actor),Ne=z.find(Ze=>Ze.f.key===he?.target),qe=g?.clock.impacted&&!he.quiet&&he.type!=="dodge",gt={},rt={},Mt={},Lt=[],It=Ze=>({x:V/2+Ze.x*U,y:$/2-Ze.y*U,scale:Ze.scale,roll:-Ze.roll}),xt=Ne&&It(Ne),Ht=z[0]?.grounded;if(i.save(),qe&&!de){let Ze=Ne.x-He.x,dt=Ne.y-He.y,O=Math.hypot(Ze,dt)||1,q=U*te.recoil*(he.heavy||he.ko?.085:.025);if(i.translate(Ze/O*q,-dt/O*q),te.burst&&i.translate(U*te.burst.kickX,-U*te.burst.kickY),he.heavy||he.ko||he.type==="burst"){let re=.035*(1-te.recovery);i.translate(-V*re/2,-$*re/2),i.scale(1+re,1+re)}}if(ie){let Ze=Zc(x,ae),dt=Ue?Ue.y+(Ze-Ue.y)*N:Ze,O=Ue?{...se,width:Ue.layout.width+(se.width-Ue.layout.width)*N}:se,q=$/2-(dt+Ns.top*Math.cos(.2))*U,re=([Ye,Ve])=>[V/2+Ye*U,q+Ve*Math.sin(.2)*U],le=Kc(0,O).map(re),G=Ns.thickness*U;$e([...le.slice(3,7),...le.slice(3,7).reverse().map(([Ye,Ve])=>[Ye,Ve+G])],Sn);let De=Ye=>i.drawImage(Ye,V/2-O.width*U/2,q-O.depth*Math.sin(.2)*U/2,O.width*U,O.depth*Math.sin(.2)*U);De(ie),Ue&&(i.save(),i.globalAlpha=1-N,De(Ue.print),i.restore()),i.save(),i.beginPath(),le.forEach(([Ye,Ve],Qe)=>Qe?i.lineTo(Ye,Ve):i.moveTo(Ye,Ve)),i.closePath(),i.clip();for(let Ye of z){if(v.has(Ye.f.key)||Ye===Ne&&he?.ko&&te.recovery>0)continue;let Ve=he?.casts?.find(_t=>_t.actor===Ye.f.key),Qe=he?$c(Ye,He,Ne,he,te,de,Le,Ve):Ye,Xe=ll(Qe.x,Qe.z),at=Math.max(0,Qe.y-Qe.scale*(1.085*Math.abs(Math.cos(Qe.roll))+.775*Math.abs(Math.sin(Qe.roll)))-Bd(dt,Qe.z)),yt=Qe.scale*(1+Math.min(at,2)*.17),[Zt,vt]=re([Xe.x,Xe.z]);i.save(),i.translate(Zt,vt),i.scale(.95*yt*U,.31*yt*Math.sin(.2)*U);let Rt=i.createRadialGradient(0,0,0,0,0,1);Rt.addColorStop(0,"rgba(0,0,0,.9)"),Rt.addColorStop(.59,"rgba(0,0,0,.6)"),Rt.addColorStop(1,"transparent"),i.globalAlpha=.48/(1+at*.8),i.fillStyle=Rt,i.fillRect(-1,-1,2,2),i.restore()}i.restore()}else if(Ht){let Ze=4.9*Ht.widthScale*U,dt=$/2-qc(Ht,-1.8)*U,O=$/2-qc(Ht,1.8)*U,q=V/2-Ze,re=V/2+Ze;$e([[q+Ze*.1,dt],[re-Ze*.1,dt],[re,O],[q,O]],ls,Et),$e([[q,O],[re,O],[re,O+.18*U],[q,O+.18*U]],Sn)}else!W&&!P&&ut(V,$);if(ae&&!W&&!P&&!ie)for(let Ze of z){i.save();let dt=Ht?$/2-qc(Ht,Ze.z)*U:$*(.81-.025*Ze.x/4);i.translate(V/2+Ze.x*U,dt),i.scale(U*Ze.scale*1.12,U*Ze.scale*.11);let O=i.createRadialGradient(0,0,0,0,0,1);O.addColorStop(0,"rgba(0,0,0,.25)"),O.addColorStop(.55,"rgba(0,0,0,.11)"),O.addColorStop(1,"transparent"),i.fillStyle=O,i.fillRect(-1,-1,2,2),i.restore()}let Ct=!ae&&(z.length>2||W&&ve),vn=Ct&&i.getTransform(),Cn=Ht||oe||P||ie?[...z.entries()].sort((Ze,dt)=>Ze[1].z-dt[1].z):z.entries(),bi=0;for(let[Ze,dt]of Cn){bi++;let{f:O}=dt,q=he?.casts?.find(cn=>cn.actor===O.key),re=he?$c(dt,He,Ne,he,te,de,Le,q):dt,le=ae&&!P?ie?de?0:.025*Math.sin(a*1.55+Ze*2.3):Nd(a,Ze,de):0,G=!de&&q&&Ka(te,q),De=dt===Ne&&he?.ko&&te.recovery>0,Ye=De?0:(re.z-dt.z)*.12,Ve=re.scale*(1+Ye*.38),Qe=V/2+U*re.x,Xe=$/2-U*(re.y+le+Ye),at=U*Ve*1.55*(re.width??1),yt=U*Ve*2.17,Zt=he?.type==="burst"?(he.members||[]).indexOf(O.key):-1,vt=Zt>=0&&g.clock.elapsed>=0&&Ee<1&&!de;if(vt){let cn=Math.sin(Math.PI*te.motionTime),Ln=he.type==="burst"?Zt-1:dt.x<0?-1:1;Qe+=(V/2+Ln*U*(ve?.83:1.55)-Qe)*cn,Xe+=($/2-U*.4-Xe)*cn,at+=(U*(ve?.8:1.32)-at)*cn,yt=at*1.4,Lt[Zt]={x:Qe,y:Xe,scale:at/(1.55*U)}}if(dt===He&&Object.assign(gt,{x:Qe,y:Xe,scale:re.scale}),Ct)if(De||vt&&he.compactPresentation||!vt&&v.has(O.key))ue.set(O.key,{...hl(dt,dt.roll,dt.scale,U,V,$),width:dt.scale*1.55*U,depth:bi});else{let cn=Math.abs(Math.cos(re.roll)),Ln=Math.abs(Math.sin(re.roll)),jn=Xe+(yt*cn+at*Ln)/2;ue.set(O.key,{x:(vn.a*Qe+vn.e)/D-(r?.left??0),y:(vn.d*jn+vn.f)/D-(r?.top??0),width:(at*cn+yt*Ln)*vn.a/D,depth:bi})}if(dt===Ne&&(Object.assign(rt,De?xt:{x:Qe,y:Xe}),De&&Object.assign(Mt,{x:Qe,y:Xe})),!vt&&v.has(O.key))continue;if(ae||Ge.set(O.key,hl(dt,dt.roll,dt.scale,U,V,$)),i.save(),De){let cn=Math.cos(re.yaw),Ln=Math.cos(re.pitch),jn=cn*Ln<0;i.translate(Qe,Xe),i.transform(cn,-Math.sin(re.pitch)*Math.sin(re.yaw),0,Ln,0,0),i.rotate(-re.roll),jn&&i.scale(-1,1),Ct&&(ue.get(O.key).silhouette=Di(i.getTransform(),at,yt,bi)),ce(jn?g.backs.get(O.key):u[Ze],0,0,at,yt,0,jn?null:O,jn?O:null),!de&&!jn&&te.recovery<.31&&Hc(Rr(i,0,0,U*Ve),te.after,te.recovery),i.restore();continue}let Rt=Math.cos(re.yaw||0),_t=q?.gamble&&Rt<0;if(at*=Math.max(.016,Math.abs(Rt)),yt*=Math.cos(re.pitch||0),Ct){let cn=vn.translate(Qe,Xe).rotate(-re.roll*180/Math.PI);ue.get(O.key).silhouette=Di(cn,at,yt,bi)}ce(_t?g.backs.get(O.key):u[Ze],Qe,Xe,at,yt,-re.roll,_t?null:O,_t?O:null,1,re.yaw,re.pitch),ae&&h.push([Qe,Xe,at,yt,O.mystery?-1:Ze,-re.roll]);let bt=F.get(O.key),$t=g?.clock.impacted&&dt===Ne,Tn=$t?he.shield:g?.clock.impacted&&dt===He?he.actorShield:bt?.shield,Wi=$t?he.hp:bt?.hp;i.save(),i.translate(Qe,Xe),i.rotate(-re.roll);let Zn=$t&&he.absorbed>0&&!he.shieldBroken;if(Tn>0||!de&&$t&&he.shieldBroken&&te.after<.11){let cn=Tn>0?Math.max(Wc(a,de),Zn?1-te.after*3:0):Math.max(0,1-te.after/.11);i.save(),i.scale(at/1.55,yt/2.17);let Ln=Rr(i,0,0,1);Ln(ol,"#4c6576",.04,cn*.64),Ln(ol,Xt,.02,cn);for(let jn of Gc)Ln(jn,Ar,.032,cn);!de&&Zn&&te.after<.27&&Sd(Ln,te.after),i.restore()}qe&&dt===Ne&&(i.fillStyle="#fff",i.globalAlpha=he.ko?(de?.07:.3)*Math.max(0,1-te.after*12)**2:(de?.09:.52)*(1-te.after)**4,i.fillRect(-at/2,-yt/2,at,yt),i.globalAlpha=1,!de&&he.ko&&Hc(Rr(i,0,0,U*Ve),te.after,0)),Wi>0&&Wi<O.hp*.32&&(i.globalAlpha=.4+($t?.6*(1-te.after)**3:0),i.strokeStyle="#ff989e",i.lineWidth=Math.max(1,U*.022),i.beginPath(),i.moveTo(at*.47,-yt*.45),i.lineTo(at*.27,-yt*.31),i.lineTo(at*.3,-yt*.23),i.lineTo(at*.13,-yt*.1),i.stroke()),i.restore();let Fn=a-(R.get(O.key)??-1),Un=G&&G.lift>0;!_t&&(Un||vt||!de&&Fn<.46)&&(i.save(),i.translate(Qe,Xe),i.rotate(-re.roll),i.translate(-at/2,-yt/2),i.beginPath(),i.rect(0,0,at,yt),i.clip(),i.globalAlpha*=Un?(.6+.32*G.progress)*G.weight:.43,qo(i,at,yt,Un?G.sweep:vt?Ee:Fn/.46),i.restore()),Un&&yd(Rr(i,Qe,Xe,U*Ve,re.roll),G,he.type==="burst"?"burst":O.rarity,q,he.tint,O.classId);let zs=E.get(O.key);if(he&&!_t){let cn=Cd(O,he,te,G,g.clock.impacted),Ln=g.clock.impacted&&te.after<1&&he.statusEffects?.some(jn=>jn.target===O.key&&jn.kind==="buff");i.save(),i.translate(Qe,Xe),i.rotate(-re.roll),cn>0&&(tg(i,"curse",te.after,de,at,yt,cn*(de?.52:1),a),de||(i.save(),i.scale(at/1.55,yt/2.17),wd(Rr(i,0,0,1),a,cn),i.restore())),Ln&&tg(i,"buff",te.after,de,at,yt),i.restore()}zs&&oy(i,zs,Qe,Xe+yt/2+U*Dd,U),i.restore()}if(!W&&!P){let Ze=$/2-(Ht?1.83:z.length>6?j0:0)*U,dt=A.top,O=U*(Ht?.8:z.length>6?.67:1);i.textAlign="center",i.fillStyle=Sn,i.fillRect(V/2-O*.8,Ze-O*.38,O*1.6,O*.7),i.fillStyle=Et,i.fillRect(V/2-O*.8,Ze-O*.38,O*1.6,O*.035),i.fillStyle=A.active?zt:Qi,i.font="italic 900 "+O*(dt==="VS"?.55:.28)+"px Arial,sans-serif",i.fillText(dt,V/2,Ze+.02*O,O*1.5),i.fillStyle=zt,i.font="700 "+Math.max(9,O*.15)+"px Arial,sans-serif",i.fillText(A.bottom,V/2,Ze+O*.22,O*1.5)}if(g){let Ze=he.type==="dodge"?It(Xc(He,Ne,he)):rt;Z5(i,gt,Ze,xt,Mt,Lt,r?.top||0,he,te,U,de,{...Ne.f,scale:Ne.scale}),te.burst?.opacity>0&&gy(i,V/2+U*(He.x+Ne.x)/2,$/2-U*(He.y+Ne.y)/2,U*te.burst.width,te.burst.opacity),Ee>=1&&(hi(he),g=null)}i.restore()}}return{clear(){Q(),s="",d=[],i.setTransform(1,0,0,1,0,0),i.clearRect(0,0,t.width,t.height)},showBinder:st,cardFoot:j=>Ge.get(j),healthAnchor:j=>oe?.coversHealth(j)?null:ue.get(j),plinthPosition(j,Ae){let Be=nf(d.length),de=Math.min(j/Be.width,Ae/Be.height);return[j/2+1.45*de,Ae/2-(ja.y+.12)*de]},showCarousel:et,selectCarousel:j=>xe.select(j),dragCarousel:j=>xe.drag(j),setTilt(j,Ae){Pe=j,Ce=Ae},captureInspectionOrigin:Ft,showInspect:Nt,showPack:J,packSeal:nt,posePack(j){fe=j},showShop:St,revealPack:On,showArena:fi,attack:qn,applySnapshot:hi,showMatchup:ui,draw:ys,turnSlot(j,Ae){u[j]??=zn(d[j]),S[j]=Ae?a-.31:a,Se.add(j),Fe&&xe.select(j)},location(j){let Ae=h[j];if(!Ae)return null;let[Be,de,Re,it,D,V]=Ae;return{x:Be,y:de,width:Re,roll:V,statAnchor:D??{x:Be,bottom:de+it/2,width:Re}}},revealFrame(j,Ae){y[j]=Ae?.sweep??1,Ae?I.set(j,Ae):I.delete(j)},setFoilSweep(j,Ae){y[j]=Ae},flip(){return f=Math.round(f/Math.PI)*Math.PI+Math.PI,Math.cos(f)<0},drag(j,Ae){if(s==="pack"){K=Pt(K+j*.0012+Ae*7e-4,-.22,.22);return}f+=j*.014,c=Pt(c+Ae*.012,-1,1)},pick(j,Ae){let Be=Re=>Re&&Math.abs(j-Re[0])<Re[2]/2&&Math.abs(Ae-Re[1])<Re[3]/2,de=Re=>{if(!Re)return!1;let[it,D,V,$,,Te]=Re,ve=j-it,T=Ae-D,N=ve*Math.cos(Te)+T*Math.sin(Te),z=T*Math.cos(Te)-ve*Math.sin(Te);return Math.abs(N)<=V/2&&Math.abs(z)<=$/2};if(s==="arena")return h.findLast(de)?.[4]??-1;if(s==="binder"){for(let Re=B.length-1;Re>=0;Re--){let{index:it}=B[Re];if(it===-2){if(!k)continue;let D=i.getTransform().a;i.save(),i.resetTransform();let V=i.isPointInPath(k,j*D,Ae*D);if(i.restore(),V)return-2;continue}if(de(h[it]))return it}return-1}if(s==="carousel"||s==="reveal"&&Fe){for(let Re=B.length-1;Re>=0;Re--){let{index:it}=B[Re];if(Be(h[it]))return it}return-1}return h.findIndex(s==="inspect"?de:Be)},hover(j,Ae){return _=this.pick(j,Ae),_},dispose:Q,resize(j,Ae,Be,de,Re=null){r=Re,t.width=Math.max(1,(Re?.width??j)*Be),t.height=Math.max(1,(Re?.height??Ae)*Be)}}}function no(t,e){return new Dt({defines:{[t]:1},uniforms:{alpha:{value:1},phase:e},transparent:!0,depthWrite:!1,side:_n,forceSinglePass:!0,toneMapped:!1,vertexShader:`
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
        ${Yo}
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
      }`})}var e4=t=>Kt(Pt(t,0,1));function wy(t,e){let s=Nc/7,r=Oc/9,a=new is(s*.966,r*.967,.02),o=[];for(let m=0;m<9;m++)for(let M=0;M<7;M++)o.push(M,m);a.setAttribute("cellIndex",new _a(new Float32Array(o),2));let l={value:0},c={value:1},f={value:new ct},h=document.createElement("canvas");h.width=h.height=96;let u=new ti(h),d=new rc,p;u.addEventListener("dispose",()=>{p=null});let g=new Dt({uniforms:{portrait:e.portrait,classStamp:{value:u},progress:l,direction:c,portraitTint:f,alpha:{value:1}},transparent:!0,depthWrite:!1,toneMapped:!1,vertexShader:`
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
        vec2 badgeUv=(filmUv-vec2(.045,.055))/vec2(.20,${.2*Nc/Oc});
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
      }`}),v=new As(a,g,63);return v.frustumCulled=!1,t.add(v),(m,M,_,x)=>{if(!x?.userData.surface?.accent)return;let E=x.userData.card,A=Object.hasOwn(ki,E?.classId)?E.classId:"ex";if(p!==A){p=A;let y=h.getContext("2d");y.clearRect(0,0,96,96),y.fillStyle="white",y.font="bold 30px sans-serif",y.textAlign="center",y.fillText(ki[A],48,58),u.needsUpdate=!0,d.load("./assets/street/"+A+".png",S=>{if(p!==A)return;let R=96/Math.max(S.width,S.height),F=S.width*R,k=S.height*R;y.clearRect(0,0,96,96),y.drawImage(S,(96-F)/2,(96-k)/2,F,k),u.needsUpdate=!0})}_&&(c.value=_.direction),l.value=m,f.value.copy(x.userData.surface.accent.value);let b=e4((m-.36)/.64),w=_?.flip??1;v.position.set(.045*b,x.position.y,.17+.66*(1-w)),v.rotation.set(x.rotation.x,(x.rotation.y-(_?.yaw??0))*c.value,x.rotation.z*c.value)}}var Ty=t=>Pt(t,0,1),t4="varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}";function Ay(t,e,n,i,s){return Vt(t,new Wt(e,n),new Dt({uniforms:{phase:i,alpha:{value:1}},vertexShader:t4,fragmentShader:`varying vec2 vUv;uniform float phase,alpha;void main(){${s}
      #include <colorspace_fragment>
    }`,transparent:!0,depthWrite:!1,side:_n,toneMapped:!1}))}function n4(){let t=[[0,.61,0],[.24,.15,0],[.15,-.4,0],[-.16,-.3,0],[-.23,.17,0]],e=[.035,.09,.16],n=[-.025,.04,-.11],i=[];for(let r=0;r<t.length;r++){let a=t[r],o=t[(r+1)%t.length];i.push(...a,...o,...e,...o,...a,...n)}let s=new Gt;return s.setAttribute("position",new At(i,3)),s.computeVertexNormals(),s}function Ey(t){let e={value:0},n=new Dt({uniforms:{phase:e,alpha:{value:1}},vertexShader:`varying vec3 nEye,eye,point;void main(){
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
    }`,transparent:!0,depthWrite:!1,side:_n,toneMapped:!1}),i=n4(),s=new Gl(i,12),r=new ss({color:12119551,opacity:.65,transparent:!0,depthWrite:!1,toneMapped:!1}),a=[];for(let c=0;c<4;c++){let f=c%2?1:-1,h=c<2?1:-1,u=new kt;t.add(u),Vt(u,i,n),u.add(new ba(s,r)),a.push({group:u,sx:f,sy:h,index:c})}let o=Ay(t,5.8,1.8,e,`
    vec2 p=(vUv-.5)*2.;float r=length(p);
    float t=max(phase,0.);
    float radius=.08+.84*(1.-pow(1.-clamp(t/.76,0.,1.),2.));
    float ring=exp(-pow((r-radius)/.023,2.));
    float haze=exp(-pow((r-radius)/.075,2.));
    float gate=step(0.,phase)*(1.-smoothstep(.42,.82,t));
    float side=.28+.72*abs(p.x)/max(r,.001);
    gl_FragColor=vec4(mix(vec3(.14,.36,.98),vec3(.76,.94,1.),ring),
      alpha*gate*side*(ring*.72+haze*.19));
  `);o.position.z=-.12;let l=[];for(let c=0;c<4;c++){let f=Ay(t,1.05,.23,e,`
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
    `);l.push(f)}return c=>{e.value=c;let f=Kt(Ty((c+.195)/.195)),h=1-(1-Ty(c))**3;for(let{group:u,sx:d,sy:p,index:g}of a){let v=c<0?.19*(1-f):h;u.position.set(d*(.31+v*.99),p*(.43+v*.81),.2+h*(.48+g*.035)),u.rotation.set(p*(.11+h*.98),d*(.15+h*1.24),-d*p*(.62+h*(.64+g*.09)));let m=l[g];m.position.set(d*(.24+h*.49),p*(.29+h*.43),.3),m.rotation.z=Math.atan2(p*.81,d*.99),m.scale.x=.54+h*.56}}}var Ry=.2,i4=.05,cg=.36,la=.16,ml=.035,Cy=Ry+i4,Mi=t=>Pt(t,0,1),ug=t=>t>=-1e-6;function Py(t,e,n){let i=t.elapsed,s=i===null?0:i+Math.min(e,.08),r=Cy+la;i<r&&s>=r+ml&&(s=r),t.elapsed=s;let a=n?1:Kt(Mi(s/Ry)),o=n?cg:Math.max(0,s-Cy),l=s-r,c=Kt(Mi((o-la-ml)/(cg-la-ml))),f;return o<=.085?f=Math.PI+.15*Kt(o/.085):o<la?f=Qt(Math.PI+.15,Math.PI/2,Kt((o-.085)/(la-.085))):o<=la+ml?f=Math.PI/2:o<.305?f=Qt(Math.PI/2,-.12,1-(1-Mi((o-la-ml)/(.305-la-ml)))**2):f=Qt(-.12,0,Kt(Mi((o-.305)/(cg-.305)))),{direction:t.direction,travel:a,flip:c,edgeAge:l,yaw:t.direction*(f+.23*(1-a)),light:n?0:(1-c)*Mi(s/.07)}}function fg(t,e,n,i=0){let s=[],r=[],a=n.map(l=>new ct(l));t.forEach((l,c)=>{let f=t[(c+1)%t.length];s.push(...l,0,...f,0,...e);for(let h=0;h<3;h++)r.push(...a[c%a.length].toArray());if(i){s.push(...f,0,...l,0,...l,-i,...l,-i,...f,-i,...f,0);for(let h=0;h<6;h++)r.push(...a[c%a.length].toArray())}});let o=new Gt;return o.setAttribute("position",new At(s,3)),o.setAttribute("color",new At(r,3)),o.computeVertexNormals(),o}var s4="varying vec2 vUv; void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}";function jd(t,e,n,i,s,r){let a=new Dt({vertexShader:s4,fragmentShader:`varying vec2 vUv;uniform vec3 dye;uniform float alpha;uniform float phase;
      void main(){${i}
      #include <colorspace_fragment>
      }`,uniforms:{dye:{value:new ct(s)},alpha:{value:1},phase:r??{value:0}},transparent:!0,depthWrite:!1,side:_n,toneMapped:!1});return Vt(t,new Wt(e,n),a)}function r4(t){let e=`
    vec2 p=abs(vUv-.5)*vec2(1.,1.4);
    float edge=max(max(p.x-.485,p.y-.684),(p.x+p.y-1.13)*.707);
    float line=1.-smoothstep(.005,.013,min(abs(edge),abs(edge+.030)));
    float dotDist=length(fract(vUv*vec2(41.,57.))-.5);
    float dots=(1.-smoothstep(.15,.26,dotDist))*(1.-smoothstep(.0,.16,-edge));
    gl_FragColor=vec4(dye,alpha*max(line,dots*.85)*(1.-smoothstep(0.,.014,edge)));`,n=jd(t,1.55,2.17,e,1644830),i=jd(t,1.55,2.17,e,16382194);return s=>{let r=.39*(1-Kt(Mi(s/.76)));n.position.set(-r,r*.2,-.1),i.position.set(r,-r*.2,-.06),n.rotation.z=r*.1,i.rotation.z=-n.rotation.z}}function a4(t,e){let n=jd(t,3.6,3.6,`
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
    gl_FragColor=vec4(pigment,alpha*min(.94,marks+.38*band+.19*haze+.28*glow));`,16308139,e);return n.material.userData.afterglow=!0,n.position.z=-.51,n}function o4(t,e){let i=new As(new $s(1),no("CHAMPAGNE",e),24),s=new En;return i.instanceMatrix.setUsage(xr),i.frustumCulled=!1,i.position.z=.32,t.add(i),r=>{for(let a=0;a<24;a++){let o=a%2?1:-1,l=(a*47+11)%101/101,c=(a*31+7)%97/97,f=Mi((r-l*.15)/(.72+c*.22)),h=1-(1-f)**2,u=.001+(.024+.037*l)*Math.sin(Math.PI*f)**.65;s.position.set(o*(.11+l*.29+h*(.57+l*1.2)),(c-.5)*(1.25+h*1.62)-.2*f*f,-.21+h*(.4+c*.75)),s.rotation.set(l*5+f*3,c*8-f*4,-o*(.62+l+f)),s.scale.set(u*.48,u*(1.1+l),u*.3),s.updateMatrix(),i.setMatrixAt(a,s.matrix)}i.instanceMatrix.needsUpdate=!0}}function l4(t){let e=[[[0,.94],[.59,.83],[.75,.52],[.14,.34],[-.06,.48]],[[-.06,.48],[.14,.34],[.75,.52],[.67,-.1],[.09,-.16]],[[.09,-.16],[.67,-.1],[.48,-.58],[-.045,-.42]],[[-.045,-.42],[.48,-.58],[0,-1.01],[.055,-.71]]],n={value:0},i=a4(t,n),s=o4(t,n),r=[],a=no("AMETHYST",n),o=no("CHAMPAGNE",n),l=no("ENGRAVED_LINER",n),c=new ss({color:16768931,transparent:!0,opacity:.42,depthWrite:!1});for(let f of[-1,1]){let h=new kt,u=new kt;t.add(u,h);for(let[v,m]of e.entries()){let M=m.map(([w,y])=>[w>.2?f*w:w,y]),_=[f*(v===3?.14:.29),[.67,.14,-.36,-.72][v],.14],E=fg(M,_,[3479364,8603015,5056606,12159910,2693174],.085);Vt(h,E,a),Vt(u,E,l);let A=M.map(([w,y])=>new H(w,y,.012)),b=new Ol(new Gt().setFromPoints(A),c);h.add(b)}let d=[[0,.94],[.59,.83],[.75,.52],[.67,-.1],[.48,-.58],[0,-1.01]];for(let v=1;v<d.length;v++){let[m,M]=[d[v-1],d[v]].map(([x,E])=>[f*x,E]),_=([x,E])=>[x*.92,E*.94];Vt(h,fg([m,M,_(M),_(m)],[(m[0]+M[0])*.482,(m[1]+M[1])*.485,.045],[16773067,12294503,16771270,14859659]),o,0,0,.075)}let p=[[0,.94],[-.06,.48],[.14,.34],[.09,-.16],[-.045,-.42],[.055,-.71],[0,-1.01]],g=new Ki(p.map(([v,m])=>new Oe(v,m)));for(let[v,m]of p.slice().reverse())g.lineTo(v+f*.028,m);Vt(h,new ec(g),o,0,0,.115),r.push({wing:h,liner:u,side:f})}return(f,h)=>{n.value=f+.2*h,i.scale.setScalar(.91+.29*Kt(f)),i.rotation.z=f*.24+h*.08,s(f);let u=1-(1-f)**3;for(let{wing:d,liner:p,side:g}of r){d.position.set(g*(.075+1.5*u),.1*u,-.18+.5*u),d.rotation.set(.08*u,g*(.08+.99*u),-g*.18*u),d.scale.setScalar(1.08+.2*u);let v=Kt(Mi((f-.05)/.82));p.position.set(g*(.07+1.32*v),-.06*v,-.35-.24*v),p.rotation.set(-.13*v,g*(.08+.73*v),g*.12*v),p.scale.setScalar(1.02+.18*v)}}}function c4(t,e){let n=new kt,i=[];t.add(n);let s={value:0},r=no("OPAL",s);e.jewel=n,r.uniforms.backdrop=e.backdrop;let a=[[0,1.08],[.82,0],[0,-1.08],[-.82,0]],o=[16754136,8975610,16770212,12297215];a.forEach((l,c)=>{let f=a[(c+1)%4],h=([u,d])=>[u*.82,d*.82];Vt(n,fg([l,f,h(f),h(l)],[(l[0]+f[0])*.455,(l[1]+f[1])*.455,.13],[o[c],16776433,o[(c+1)%4],15329275],.065),r)});for(let l=0;l<2;l++){let c=new kt;t.add(c);let f=.88-l*.12,[h,u,d]=["STAR_ORBIT","ORBIT_HALO","ORBIT_STAR"].map(g=>{let v=no(g,s);return v.uniforms.nearRing={value:l},v.userData.afterglow=!0,v.side=Ss,v});Vt(c,new Nr(f,.015,12,80),h),Vt(c,new Nr(f,.034,12,80),u);let p=new $s(.062);for(let g=0;g<8;g++){let v=_i*g/8,m=Vt(c,p,d,Math.cos(v)*f,Math.sin(v)*f);m.scale.set(.68,1.65,.6),m.rotation.z=v-Math.PI/2}i.push(c)}return(l,c)=>{s.value=l+.2*c;let f=1-(1-l)**2;n.position.z=.26+9.6*f,n.scale.setScalar(.87+.39*f),n.rotation.set(.16*(1-f),-.26*(1-f),.1*f),i[0].position.set(-.075*f,.04*f,-.44-.88*f),i[1].position.set(.095*f,-.035*f,.12+1.58*f),i[0].rotation.set(.17+.54*l,.19+.5*l,1.7*l+.24*c),i[1].rotation.set(-.45-.4*l,1.12-.63*l,-1.85*l-.3*c);for(let h of i)h.scale.setScalar(1.05+.53*f)}}var f4=[r4,Ey,wy,l4,c4],hg=1.2,h4=[.17,.36,.44/hg,.395,.4];function Iy(t){let e=new Map,n={jewel:null,backdrop:{value:null},portrait:{value:null}},i=new Oe,s=null,r=null,a=null,o=0,l=0;function c(h){r&&(r.root.visible=!1),n.portrait.value=null,r=h,r&&r.root.position.set(0,0,0),a=null,o=0,l=-1/0}let f=()=>c(null);return{select(h){if(!e.has(h)){let d=new kt,p=new kt;d.add(p);let g=f4[h](p,n),v=new Map;p.traverse(S=>{S.material&&v.set(S.material,S.material.opacity)});let m=jd(d,.24,2.52,`
          vec2 d=abs(vUv-.5)*2.;
          float glow=exp(-d.x*5.)*(1.-smoothstep(.60,1.,d.y));
          gl_FragColor=vec4(mix(dye,vec3(1.),exp(-d.x*17.)),alpha*glow);`,[16250348,10214911,13817850,16768938,12057343][h]);m.material.opacity=h===1?.86:1,d.visible=!1,t.add(d);let M=h4[h],_=h>=3,x=h===4,E=h===2,A=h===1,b=A?.07:E?.065/hg:0,w=x?.16:E?.1/hg:b?.1:0,y=x?.78:h===3?.42:A?.3:M/2;e.set(h,{root:d,burst:p,blade:m,pose:g,materials:v,motionTime:M,fadeTime:y,highTier:_,opal:x,flipScreen:E,thunder:A,leadTime:b,handoffTime:w})}let u=e.get(h);r?.handoffTime&&r.root.visible&&r.burst.visible?a=u:c(u)},draw(h,u,d,p,g){if(!r)return;if(d){f();return}let v=1;a&&(o+=Math.min(u,.05),o>=r.handoffTime||!h||h.edgeAge>=-.075?c(a):(v=1-Kt(o/r.handoffTime),r.leadTime&&p&&r.root.position.copy(p.position),h=null));let{root:m,burst:M,blade:_,pose:x,materials:E,motionTime:A,fadeTime:b,highTier:w,opal:y,flipScreen:S,thunder:R,leadTime:F}=r;l=h?h.edgeAge:l+(w||R?Math.min(u,.05):u);let k=Mi((l-A/2)/b);if(k===1||!h&&l<0){c(a);return}if(m.visible=l>=-.075,!m.visible)return;h&&(m.scale.x=h.direction);let L=(y||R)&&k>0?1-.5*(1-k)**(2*b/A):Mi(l/A);if(M.visible=ug(l+F),M.visible){S&&(a?p?.userData.surface?.subject?.value!==n.portrait.value&&(n.portrait.value=null):n.portrait.value=g?.userData.surface?.subject?.value??null,M.visible=!!n.portrait.value),(!a||y)&&x(l<0?l/A:L,Kt(k),h,g);let Y=1-Kt(k),ee=y?1-Kt(Mi((l-.08)/.38)):w?1-Kt(Mi(k/.8)):Y;n.jewel?.parent===M&&(n.jewel.visible=ee>0);let K=F&&l<0?Kt(Mi(1+l/F)):1;for(let[fe,pe]of E){let _e=K*v*(fe.userData.afterglow?Y:ee);fe.isShaderMaterial?fe.uniforms.alpha.value=_e:fe.opacity=pe*_e}}let B=h?h.yaw*h.direction:0;return _.position.set(l<0?-.76*Math.cos(B):0,0,.85),_.scale.set(.22+.96*(1-Mi(Math.abs(l)/.075)),1,1),_.material.uniforms.alpha.value=_.material.opacity*v*(l<0?Mi(1+l/.075):1-Mi(l/.083)),_.visible=_.material.uniforms.alpha.value>0,!0},captureRefraction(h,u,d){if(!r?.root.visible||!r.burst.visible||!n.jewel?.visible||n.jewel.parent!==r.burst)return;h.getDrawingBufferSize(i);let p=Math.min(.5,1024/Math.max(i.x,i.y)),g=Math.max(1,Math.round(i.x*p)),v=Math.max(1,Math.round(i.y*p));s?s.setSize(g,v):(s=new Hn(g,v,{colorSpace:dr}),n.backdrop.value=s.texture);let m=h.getRenderTarget(),M=h.shadowMap.autoUpdate;n.jewel.visible=!1;try{h.shadowMap.autoUpdate=!1,h.setRenderTarget(s),h.render(u,d)}finally{h.setRenderTarget(m),h.shadowMap.autoUpdate=M,n.jewel.visible=!0}},dispose(){f(),n.backdrop.value=null,s?.dispose();for(let{root:h}of e.values())h.removeFromParent(),na(h);e.clear()},stop:f}}var Dy=`varying vec2 vUv;
void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,ca=t=>Math.min(1,Math.max(0,t)),dg=[16730298,12827903,16767849,11497983,16514303],ky=[zt,16774607,16768666,16777202,12888063],In=new En,Ly=[16770637,13434624,16054015,9395455];function u4(t,e){let n=20+e*3,i=t(new $s(1),new Yt({transparent:!0,depthWrite:!1}),n);for(let r=0;r<n;r++)i.setColorAt(r,new ct(Ly[r%Ly.length]));let s=t(new Wt(1.72,2.4),new Dt({vertexShader:Dy,uniforms:{progress:{value:0}},transparent:!0,depthWrite:!1,fragmentShader:`varying vec2 vUv;uniform float progress;
    void main(){
      vec2 p=abs(vUv-.5);
      float chamfer=max(max(p.x,p.y),.57*(p.x+p.y));
      float ink=1.-smoothstep(.003,.013,abs(chamfer-.443));
      float violet=1.-smoothstep(.003,.011,abs(chamfer-.474));
      float screen=1.-smoothstep(.11,.25,length(fract(vUv*vec2(41.,57.))-.5));
      float halo=screen*(1.-smoothstep(.38,.69,length(p)))*.40;
      gl_FragColor=vec4(mix(vec3(1.,.9,.23),vec3(.56,.36,1.),violet),
        (ink+violet*.82+halo)*(1.-progress));
    }`}));return s.position.z=-.1,(r,a,o,l)=>{let c=ca((r-.05)/.5);s.visible=c>0&&c<1,s.scale.setScalar(l?.87+.08*Math.sqrt(c):.96+.61*Math.sqrt(c)),s.material.uniforms.progress.value=c;let f=ca((r-.035)/.65);i.visible=f>0&&f<1,i.material.opacity=Math.sin(f*Math.PI)**.65;for(let h=0;i.visible&&h<n;h++){let u=h*2.39996,d=h*37%101/101,p=.64+Math.sqrt(f)*(.43+d*.72),g=l?.39+.37*Math.sqrt(f)*(.65+.35*d):p;In.position.set(Math.cos(u)*g,Math.sin(u)*g*1.3,.1+d*.52*f);let v=.028+d*.042;In.scale.set(v,v*(h%3===0?2.8:1.2),v),In.rotation.set(u,u+f*4,u+f*3),In.updateMatrix(),i.setMatrixAt(h,In.matrix)}i.instanceMatrix.needsUpdate=i.visible}}function d4(t,e){let n=ig(t,e,{smoke:!1}),i=24,s=t(new $s(.055),new Yt({transparent:!0,depthWrite:!1}),i);for(let r=0;r<i;r++)s.setColorAt(r,new ct((r%2?dg:ky)[r%5]));return(r,a,o,l)=>{let c=.28*ca(r/.92);n.draw(c,Yd(c,e),o,l),s.material.opacity=ca(r/.19)*ca((.92-r)/.14);for(let f=0;f<i;f++){let h=f/i,u=h*Math.PI*6+r*8,d=(.62+h*.65)*(1-.46*r);In.position.set(d*Math.cos(u)*(l?.55:1),eo+h*(1.7+r),d*Math.sin(u)),In.rotation.set(u,h,u),In.scale.setScalar(.6+h),In.updateMatrix(),s.setMatrixAt(f,In.matrix)}s.instanceMatrix.needsUpdate=!0}}var p4=`varying vec2 vUv;uniform float burst;
void main(){
  vec2 p=vUv-.5; float r=length(p),a=atan(p.y,p.x);
  float wave=exp(-abs(r-mix(.04,.48,burst))*73.);
  float fresnel=pow(abs(cos(a*2.+burst*3.)),4.);
  float cross=pow(abs(cos(2.*(a-.12))),26.)*exp(-r*6.);
  float pin=exp(-r*26.);
  vec3 ink=.64+.36*cos(vec3(0.,2.1,4.2)+a*1.55+r*14.+burst*3.);
  float aOut=(wave*(.48+.52*fresnel)+.84*cross+.5*pin)*sin(3.14159*burst);
  gl_FragColor=vec4(mix(ink,vec3(1.,.98,1.),clamp(cross+pin,0.,1.))*1.32,aOut);
}`;function Jd(t,e,n,{smoke:i=!0}={}){if(t==="double"){let m=new kt,M=Jd("ascend",e,n,{smoke:!1}),_=Jd("foil",!1,n);return m.add(M.root,_.root),{root:m,draw(x,E,A,b){M.draw(x,E,A,b),_.draw(x+.15,E,A,b)},dispose(){M.dispose(),_.dispose(),m.removeFromParent()}}}let s=new kt,r=[];function a(m,M,_){let x=_?new As(m,M,_):new en(m,M);return x.frustumCulled=!1,s.add(x),r.push(()=>{_&&x.dispose(),m.dispose(),M.dispose()}),x}let o=m=>({root:s,draw:m,dispose(){s.removeFromParent();for(let M of r)M();s.clear()}});if(t==="new")return o(u4(a,n));if(t==="cutin")return o(d4(a,e));let l=t==="foil",c=l?32:e?30:26,f=l?dg:ky,h=a(l?new $s(1):new Hl(1,2,3),new mi({metalness:l?.78:.24,roughness:.21,emissive:l?4469317:6837777,transparent:!0,depthWrite:!1}),c);for(let m=0;m<c;m++)h.setColorAt(m,new ct(f[m%f.length]).multiplyScalar(1.45));let u=l?[]:[16767570,9395455].map(m=>a(new Ql(.959,1,4),new Yt({color:m,transparent:!0,depthWrite:!1,side:_n}))),d,p,g;if(l){g=a(new Wt(3.42,3.42),new Dt({vertexShader:Dy,fragmentShader:p4,uniforms:{burst:{value:0}},transparent:!0,depthWrite:!1})),g.position.z=.28;let m=new Io([new H(-.5,-.46,0),new H(-.22,-.08,.14),new H(.24,.14,.03),new H(.59,.53,-.04)]);p=a(new tc(m,14,.014,3,!1),new Yt({transparent:!0,depthWrite:!1}),6);for(let M=0;M<6;M++)p.setColorAt(M,new ct(dg[M%5]).multiplyScalar(1.8))}else d=ig(a,e,{smoke:i});function v(m,M,_,x){let E=ca(l?(m-.22)/1.34:(m-.31)/.64);h.visible=E>0&&E<1,h.material.opacity=Math.min(1,E*12,(1-E)*5);for(let A=0;h.visible&&A<c;A++){let b=A*2.39996,w=A*37%101/101,y=A%2?1:-1;if(l){let R=y*(.24+w*.84)*E;In.position.set(Math.cos(b)*(.34+E*(.34+w*.28))+R,Math.sin(b)*(.49+E*(.4+w*.3))+R,.16+E*(.21+.43*w))}else{let R=(w+E*(1.46+.57*w))%1,F=(x?.54:1)*(.74+.38*w+.13*R);In.position.set(y*F+.045*Math.sin(b+E*10),eo+R*_*M.head,-.16+.2*Math.cos(b))}x&&l&&(In.position.x*=.36,In.position.y*=.6);let S=(.035+w*.054)*(x?.72:1);In.scale.set(S*(l?1:.52),S*(l?1.7:2.3+3.2*w),S*.58),In.rotation.set(l?b+E*4:0,b+E*6,l?b+E*2:0),In.updateMatrix(),h.setMatrixAt(A,In.matrix)}if(h.instanceMatrix.needsUpdate=h.visible,l){let A=ca((m-.48)/.52);g.visible=A>0&&A<1,g.scale.setScalar(x?.45:1),g.material.uniforms.burst.value=A,p.visible=h.visible,p.scale.set(x?.42:1,x?.65:1,1),p.material.opacity=.82*Math.sin(E*Math.PI);for(let b=0;b<6;b++){let w=b*1.047;In.position.set(Math.cos(w)*(.6+E*.56),Math.sin(w)*(.86+E*.63),.22),In.rotation.set(0,w*.5,-.27+w*.16),In.scale.setScalar(.18+.83*E),In.updateMatrix(),p.setMatrixAt(b,In.matrix)}p.instanceMatrix.needsUpdate=!0}else u.forEach((A,b)=>{let w=ca((m-.285-b*.035)/.43);A.visible=w>0&&w<1,A.position.z=.21-b*.04,A.scale.set((1.54+b*.22)*Math.sqrt(w)+.06,(1.83+b*.25)*Math.sqrt(w)+.08,1),x&&A.scale.multiplyScalar(.42),A.material.opacity=(1-w)*.94}),d.draw(m,M,_,x)}return o(v)}var Fy=t=>Math.min(1,Math.max(0,t)),m4=t=>1-(1-Fy(t))**3,Uy=["#fff6ab","#ffcd43","#b56d17","#fffbea"],By=["#fff1ff","#c3bcff","#9957ec","#ff83cc"];function fa(t,e,n){t.beginPath(),t.moveTo(n[0],n[1]);for(let i=2;i<n.length;i+=2)t.lineTo(n[i],n[i+1]);t.closePath(),t.fillStyle=e,t.fill()}function g4(t,e){let n=t.createLinearGradient(0,-.72,.56,.69);n.addColorStop(0,e[3]),n.addColorStop(.26,e[1]),n.addColorStop(.5,e[2]),n.addColorStop(.83,e[0]),n.addColorStop(1,e[2]),fa(t,n,[0,-1,.83,-.12,0,1]);let i=t.createLinearGradient(0,-1,.83,-.12);i.addColorStop(0,e[2]),i.addColorStop(.54,e[0]),i.addColorStop(1,e[1]),fa(t,i,[0,-1,.83,-.12,.24,.05]),fa(t,e[3],[0,-1,.24,.05,0,-.12]),fa(t,e[0],[0,-.12,.24,.05,0,1]),fa(t,e[1],[.24,.05,.83,-.12,.44,.23]),fa(t,e[3],[.24,.05,.83,-.12,.31,.065]),fa(t,e[2],[0,1,.24,.05,.13,.53])}function v4(t,e,n,i,s){t.save(),t.globalAlpha=i;for(let r=0;r<s;r++){t.save(),t.rotate(r*2.39996);let a=e*(.32+n*(.78+r%5*.14)),o=e*(.12+r%4*.1),l=e*(r%3===0?.024:.008);fa(t,(r%2?Uy:By)[r%4],[a,0,a+o,-l,a+o*1.24,0]),t.restore()}t.restore()}function Ny(t,e){let n=e.compact||e.multiCard,i=document.createElement("div");i.className="double-reveal"+(n?" batch":""),i.setAttribute("aria-hidden","true");let s=document.createElement("canvas");i.append(s),t.append(i);let r=s.width=n?320:720,a=s.height=n?448:r,o=s.getContext("2d");function l(c,f){let h=Fy((c-.32)/1.03),u=f?Math.min(f.x,t.clientWidth-f.x,r/a*f.y,r/a*(t.clientHeight-f.y)):0,d=f?Math.min(e.multiCard?f.statAnchor.width:f.width*(n?1.55:2.75),2*(u-3)):0;if(i.hidden=d<=0||h===0||h===1,i.hidden)return;i.style.left=f.x+"px",i.style.top=f.y+"px",i.style.width=d+"px",i.style.opacity=String(Math.sin(h*Math.PI)),o.clearRect(0,0,r,a),o.save(),o.translate(r*.5,a*.5);let p=Math.min(r,a)*.225,g=m4(Math.min(1,h*2.2));v4(o,p,g,1-h,n?16:36);for(let v of[-1,1]){o.save(),o.scale(v,1),o.translate(p*(.32+.38*g),p*.05);for(let m=0;m<4;m++)o.save(),o.rotate(.34+g*.44+m*.26),o.translate(p*(.08+m*.085)*g,-p*(.04+m*.085)*g),o.scale(p*(.29-m*.049),p*(.87-m*.16)),g4(o,v<0?Uy:By),o.restore();o.restore()}o.restore()}return{paint:l,remove:()=>i.remove()}}var Oy=t=>Math.max(0,Math.min(1,t)),Gi=(t,e,n)=>Oy((t-e)/(n-e)),sr=new Path2D;sr.moveTo(0,134);sr.arcTo(-94,134,-94,127,7);sr.arcTo(-94,-134,-87,-134,7);sr.arcTo(94,-134,94,-127,7);sr.arcTo(94,134,87,134,7);sr.closePath();var Qd=2*456-56+2*Math.PI*7,gl=new Path2D("M0 -1 L.16 -.19 L1 0 L.16 .19 L0 1 L-.16 .19 L-1 0 L-.16 -.19 Z"),x4=new Path2D("M-91 -97 Q-90 -121 -69 -127 L-53 -130 M-86 -130 Q-76 -127 -81 -118 Q-90 -114 -90 -104 M-88 -125 L-82 -128 L-84 -121 L-90 -119 Z M-78 -123 Q-69 -124 -63 -128"),y4=new Path2D("M-41 -132 Q-21 -133 -10 -127 L0 -134 L10 -127 Q21 -133 41 -132 M-22 -128 L-10 -125 L0 -119 L10 -125 L22 -128 M0 -132 L5 -127 L0 -122 L-5 -127 Z"),zy=.04,mg=zy+.26/(1.25*1.25),so=.3,gg=.06,Vy=mg+so+gg,Hy=.045,vg=[-52,-26,0,26,52],ep=Vy+Hy*(vg.length-1)+.06,Gy=ep+.14,pg=new Path2D("M0 -6 L5 0 L0 6 L-5 0 Z");function Wy(t){let e=(t-Vy)/Hy,n=Gi(t,ep,Gy);return{charge:e,lit:Math.min(vg.length,Math.max(0,1+Math.floor(e))),burst:n,flash:Math.sin(Math.PI*n),released:t>=ep}}var io;function _4(){if(io)return io;io=document.createElement("canvas"),io.width=448,io.height=616;let t=io.getContext("2d");t.setTransform(2,0,0,2,224,308);let e=t.createLinearGradient(-80,-134,67,134);e.addColorStop(0,"#ffcc5921"),e.addColorStop(.47,"#ffdc8010"),e.addColorStop(1,"#ffc3441c"),t.fillStyle=e,t.fill(sr),t.strokeStyle="#ffb93491",t.shadowColor="#ffae25",t.shadowBlur=17,t.lineWidth=3.4,t.stroke(sr);let n=t.createLinearGradient(-94,-134,94,134);n.addColorStop(0,"#fffad8"),n.addColorStop(.32,"#ffe491bb"),n.addColorStop(.62,"#fffbe6"),n.addColorStop(1,"#ffe996"),t.strokeStyle=n,t.shadowColor="#ffdf76",t.shadowBlur=6,t.lineWidth=1.45,t.stroke(sr),t.lineCap="round",t.lineJoin="round";for(let i of[-1,1]){t.save(),t.scale(1,i),t.strokeStyle="#ffe596df",t.lineWidth=1.1,t.stroke(y4);for(let s of[-1,1])t.save(),t.scale(s,1),t.strokeStyle="#fff2b3",t.lineWidth=1.45,t.stroke(x4),t.translate(-83,-123),t.scale(3,5.5),t.fillStyle="#fffbe7",t.fill(gl),t.restore();t.restore()}return io}function Xy(t){let e=document.createElement("canvas");e.className="break-drop-frame",e.setAttribute("aria-hidden","true"),e.width=448,e.height=960;let n=e.getContext("2d");n.scale(2,2);function i(c,f){n.strokeStyle=c,n.lineWidth=f,n.stroke(sr)}function s(c,f,h){let u=h*(1-Gi(f,0,.09)),d=18+108*c*c;n.save();for(let p of[.48,.22])n.save(),n.translate(0,-p*d),n.globalAlpha=u*(p>.3?.2:.4),i(p>.3?"#dbb5ff":"#ffe09a",p>.3?1.3:2.3),n.restore();n.globalAlpha=u;for(let p of[-119,123]){let g=n.createLinearGradient(0,p-d,0,p);g.addColorStop(0,"#edb5ff00"),g.addColorStop(.3,"#ffbf6530"),g.addColorStop(.78,"#ffc75bcb"),g.addColorStop(1,"#fff9cb"),n.fillStyle=g;for(let v of[-1,1])n.save(),n.scale(v,1),n.beginPath(),n.moveTo(90,p),n.quadraticCurveTo(96,p-d*.62,91,p-d),n.quadraticCurveTo(91,p-d*.43,85,p),n.fill(),n.fillRect(82,p-d*.71,1.4,d*.71),n.fillRect(96,p-d*.91,1,d*.91),n.restore()}n.restore()}function r(c,f){if(c>so+gg)return;let u=Qd*Gi(c,0,so),d=1-Gi(c,so,so+gg);n.save(),n.lineCap="round",n.globalAlpha=f*(1-Gi(c,0,.065))*.6,i("#fff4b8",3.8),n.globalAlpha=f*d;for(let[v,m,M]of[[154,7,"#ffb73966"],[92,4.4,"#ffcf66"],[37,2.8,"#fff6bc"],[12,2,"#ffffff"]]){let _=Math.min(u,v*d);_<=0||(n.setLineDash([_,Qd-_]),n.lineDashOffset=_-u,i(M,m))}let p=Math.PI*7/2,g=87+p/2;for(let[v,m,M]of[[-91,131,254],[-91,-131,174],[91,-131,254],[91,131,174]]){let _=Math.sin(Math.PI*Gi(c,so*g/Qd,so*g/Qd+.07));_>.001&&(n.save(),n.translate(v,m),n.scale(9*_,14*_),n.fillStyle="#fffbe5",n.fill(gl),n.restore()),g+=M+p}n.restore()}function a(c){let f=Gi(c,0,.31),h=Math.sin(Math.PI*f)**.65;if(h<=.001)return;let u=127-263*(1-(1-f)**1.7),d=134-203*f**2,p=(u+d)*.5,g=n.createLinearGradient(0,u,0,d);g.addColorStop(0,"#ffffff"),g.addColorStop(.16,"#fff3a3"),g.addColorStop(.42,"#ffd451"),g.addColorStop(.76,"#e9842bc9"),g.addColorStop(1,"#bb642300");for(let v of[-1,1])n.save(),n.scale(v,1),n.globalAlpha=h,n.fillStyle=g,n.beginPath(),n.moveTo(89,d),n.bezierCurveTo(57,p+31,86,p+4,82,u),n.bezierCurveTo(100,p-2,76,p+17,91,d),n.fill(),n.strokeStyle="#fff4ba",n.lineWidth=1.7,n.beginPath(),n.moveTo(91,d),n.bezierCurveTo(64,p+24,93,p,82,u),n.stroke(),n.translate(82,u),n.scale(7+7*h,21*h),n.fillStyle="#fffbda",n.fill(gl),n.restore()}function o(c){vg.forEach((f,h)=>{n.save(),n.translate(f,134);let u=h<c.lit,d=Math.sin(Math.PI*Oy(c.charge-h));n.strokeStyle=u?"#fff2af":"#ce9bff",n.fillStyle=u?"#ffc04d":"#553579",n.lineWidth=1.35,n.fill(pg),n.stroke(pg),n.beginPath(),n.moveTo(0,-4.7),n.lineTo(3.9,0),n.lineTo(0,3.8),n.fillStyle=u?"#fffadc":"#ad82cf",n.fill(),c.flash>.001&&(n.save(),n.globalAlpha*=c.flash,n.scale(1+2.6*c.burst,1+1.65*c.burst),n.lineWidth=1.2,n.strokeStyle="#cf8cff",n.shadowColor="#a944ff",n.shadowBlur=6,n.stroke(pg),n.restore());let p=Math.max(d,c.flash);p>.001&&(n.scale(3+11*p,4+12*p),n.fillStyle="#fff8c9",n.shadowColor="#ffbe31",n.shadowBlur=7*p,n.fill(gl)),n.restore()})}function l(c,f=0,h){let u=Gi(c,zy,mg),d=c-mg,p=Gi(d,0,.22),g=h?1-Gi(c,ep+.055,Gy):1-Gi(d,.22,.46);if(e.hidden=c<=0||g<=0,e.hidden)return;n.clearRect(0,0,224,480),n.save();let v=-145*(1-u**2.6);n.translate(112,322+v-4*Math.sin(Math.PI*p)),n.rotate(f);let m=Gi(c,0,.075)*g;if(u>0&&d<.09&&s(u,d,m),n.globalAlpha=m,n.drawImage(_4(),-112,-154,224,308),h&&o(h),d>=0){a(d),r(d,g);for(let M of[-1,1]){let _=t?15:10;for(let E=0;E<_;E++){let A=(E*37+11)%97/97,b=Gi(d,A*.045,.21+A*.22);b===0||b===1||(n.save(),n.globalAlpha=g*Math.sin(Math.PI*b)**.55,n.translate(M*(88-(9+A*22)*Math.sin(b*Math.PI)),121-(35+A*115)*b*(2-b)+18*b*b),n.rotate(M*(A*3+b*5)),n.scale(2+2.4*A,4+6*A),n.fillStyle=E%4===0?"#c293ff":E%2?"#fff6c1":"#ffb330",n.fill(gl),n.restore())}let x=Math.sin(Math.PI*Gi(d,0,.17));n.save(),n.globalAlpha=x,n.translate(M*81,126),n.scale(17*x,34*x),n.fillStyle="#fffbe3",n.fill(gl),n.restore()}}n.restore()}return{canvas:e,paint:l}}var si=t=>Math.min(1,Math.max(0,t)),qt=(t,e)=>{let n=document.createElement("div");return n.className=t,e&&(n.textContent=e),n};function qy(t,e,n,i){let s=qt("stat-counter"),r=qt("stat-caption",e);i>n&&r.append(qt("stat-gain","+"+(i-n)));let a=qt("stat-wheels"),o=String(i).length,l=Array.from({length:o},(c,f)=>{let h=qt("stat-digit"),u=qt("stat-strip");return h.append(u),a.append(h),{place:10**(o-1-f),strip:u,current:null}});return s.append(r,a),t.append(s),c=>{for(let f of l){let{current:h,next:u,offset:d}=ed(c,f.place);f.current!==h&&(f.strip.textContent=(h||"\xA0")+`
`+u,f.current=h),f.strip.style.transform="translateY("+-d+"em)"}}}function b4(t,e){let n=t.isMaxBreakNow,i=qt("double-cutin"),s=["upper","lower"].map(a=>{let o=qt("double-cutin-half "+a),l=qt("double-cutin-panel"),c=qt("double-cutin-portrait"),f=document.createElement("img"),h="./assets/series-"+t.seriesId+".webp";f.alt="",f.src=e?.(t)||h,f.addEventListener("error",()=>{f.src=h},{once:!0}),c.append(f);let u=qt("double-cutin-copy");return u.append(qt("double-cutin-tag",n?"JACKPOT // MAX BREAK \xD7 KIRA":"JACKPOT // DOUBLE TRIGGER"),qt("double-cutin-title","LIMIT BREAK \xD7 KIRA FOIL"),qt("double-cutin-subtitle",n?"\u6EE1\u7834\u8FBE\u6210 \xD7 \u9540\u5F69\u95EA\u5361":"\u754C\u9650\u7A81\u7834 \xD7 \u9540\u5F69\u95EA\u5361"),qt("double-cutin-card",t.name),qt("double-cutin-level","\u25C6 "+t.prevBreakLevel+" \u2192 "+t.newBreakLevel+" \u25C6")),l.append(c,u),o.append(l),i.append(o),o});function r(a,o){let c=1-(1-si(a/.19))**3,f=si((a-o+.3)/.3),h=1+.045*si(a/o);i.style.opacity=String(1-f**2),i.style.setProperty("--entry-x",-120*(1-c)+"%"),i.style.setProperty("--push",String(h)),s.forEach((u,d)=>{let p=d===0?-1:1;u.style.transform="translate("+p*105*f+"%, "+p*35*f+"%)"})}return{root:i,paint:r}}function $y(t,e){let n=new Map;function i(){let o;for(let l of n.values())l.spot?.opacity>(o?.opacity??0)&&(o=l.spot);t.classList.toggle("is-lit",!!o),o&&(t.style.setProperty("--spot-x",o.box.x+"px"),t.style.setProperty("--spot-y",o.box.y+"px"),t.style.setProperty("--spot-size",o.box.width*.82+"px"),t.style.setProperty("--spot-opacity",String(o.opacity)),t.style.setProperty("--spot-ink",o.foil?"#57478c":"#675131"))}function s(o){let l=n.get(o);l?.root?.remove(),l?.statAnchor?.remove(),l?.doubleEffect?.remove(),n.delete(o),i()}function r(o,l){let c=o.card,f=l==="double";if(s(o.index),l==="cutin"){let B=b4(c,e);o.multiCard&&B.root.classList.add("slot-cutin"),B.root.dataset.slot=o.index,t.append(B.root),n.set(o.index,B);return}if(l==="new"){let B=qt("new-reveal"+(o.multiCard||o.compact?" batch":""));B.dataset.slot=o.index,B.hidden=!0;let Y=qt("new-seal"),ee=qt("new-impact"),K=qt("new-register");for(let pe=0;pe<16;pe++){let _e=qt("new-ray");_e.style.setProperty("--angle",pe*22.5+9+"deg"),ee.append(_e)}for(let pe=0;pe<4;pe++)K.append(qt("new-corner"));let fe=qt("new-caption","// \u9996\u6B21\u6536\u5F55");fe.append(qt("new-rank",c.rarity)),Y.append(qt("new-word","NEW!"),fe),B.append(ee,K,Y),t.append(B),n.set(o.index,{root:B,seal:Y,rays:ee,frame:K});return}let h=l==="foil"||f,u=l==="ascend"||f,d=f?Ny(t,o):null,p=l+(o.compact||o.multiCard?" batch":""),g=qt("reveal-card-fx "+p),v=qt("reveal-stat-anchor "+p);g.dataset.slot=v.dataset.slot=o.index,g.hidden=!0;let m=qt("reveal-slug"),M=qt("reveal-title",f?"LIMIT BREAK \xD7 KIRA":h?c.didFoilUpgrade?"\u2726 FOIL UPGRADE":"\u2726 KIRA FOIL":"LIMIT BREAK"),_=qt("reveal-subtitle",f?c.isMaxBreakNow?"\u6EE1\u7834\u8FBE\u6210 \xD7 \u9540\u5F69\u95EA\u5361":"\u754C\u9650\u7A81\u7834 \xD7 \u9540\u5F69\u95EA\u5361":h?c.didFoilUpgrade?"\u95EA\u5361\u5347\u683C":"\u9540\u5F69\u95EA\u5361":"\u754C\u9650\u7A81\u7834");m.append(M,_);let x=qt("reveal-stat-jump"),E=qt("reveal-register"),A=[],b=qt("max-break-seal","\u2605 MAX LIMIT BREAK \u2605");b.hidden=!0,x.append(qt("jump-mult",f?"\u7A81\u7834 "+c.prevBreakLevel+"\u2192"+c.newBreakLevel+" \xB7 \u95EA\u5361 \xD71.1":h?"\xD71.1":"\u5F53\u524D\u500D\u7387 \xD7"+(1+.05*c.newBreakLevel).toFixed(2)));let{fromAtk:w,fromHp:y,toAtk:S,toHp:R}=og(c,l),F={};if(S>w||R>y){x.classList.add("has-gains");let B=qt("stat-pair");F.atk=qy(B,"ATK",w,S),F.hp=qy(B,"HP",y,R),x.append(B)}let k=u?Xy(c.isMaxBreakNow):null;if(u){E.append(qt("break-counter",c.prevBreakLevel+" \u2192 "+c.newBreakLevel));for(let B=1;B<=5;B++){let Y=qt("break-gem");E.append(Y),A.push(Y)}m.append(b,E),g.append(k.canvas,qt("ascend-trails"))}g.append(m),t.append(g),v.append(x),t.append(v);let L=t.getBoundingClientRect();n.set(o.index,{layerWidth:L.width,root:g,heading:m,stats:x,statAnchor:v,crown:b,chain:A,counters:F,doubleEffect:d,dropFrame:k})}function a(o,l,c){let f=n.get(o.index);if(!f)return;let{phase:h,t:u,length:d}=l,p=h==="double",g=h==="foil"||p,v=h==="ascend"||p;if(h==="cutin"){if(o.multiCard){if(f.root.hidden=!c,!c)return;f.root.style.left=c.x+"px",f.root.style.top=c.y+"px",f.root.style.width=Math.min(c.width,c.statAnchor.width)+"px"}f.paint(u,d);return}if(!f.root||!c)return;f.root.hidden=u>=d,f.doubleEffect?.paint(u,c);let{root:m,seal:M,rays:_,heading:x,stats:E,crown:A,chain:b,counters:w,statAnchor:y}=f,S=c.width,R=S*1.4;m.style.left=c.x+"px",m.style.top=c.y+"px",m.style.width=S+"px";let F=si((d-u)/(g?.24:.17)),k=h==="new"&&["SR","SSR","UR"].includes(o.card.rarity);if(o.multiCard||(f.spot=!p&&(g||v)||k?{box:c,foil:g,opacity:si(u/.14)*F*(k?.49:o.compact?.72:.93)}:null,i()),M){let K=si(u/.16),fe=si((u-.16)/.16),pe=si((u-.54)/.28)**2,_e=1+.58*(1-K)**2+.09*Math.sin(fe*Math.PI)-.76*pe;M.style.left=50+(100*.11-50)*pe+"%",M.style.top=56+(100*-.005-56)*pe+"%",M.style.transform="translate(-50%,-50%) rotate("+(-16+9*K+-10*pe)+"deg) scale("+_e+")",M.style.setProperty("--register-offset",(1-K)*.09+.018*Math.sin(fe*Math.PI)+"em"),M.style.setProperty("--new-glint",150-200*si((u-.16)/.38)+"%"),f.frame.style.transform="rotate("+(-7+7*K)+"deg) scale("+(1.19-.19*K+.035*Math.sin(fe*Math.PI))+")",m.style.opacity=String(si(u/.035)*F);let ke=si((u-.1)/.53);_.style.transform="scale("+(.54+.75*(1-(1-ke)**3))+")",_.style.opacity=String(si(u/.1)*(1-ke*ke));return}m.style.setProperty("--head-inset",Math.max(10,115+R/2-c.y)+"px");let L=v&&o.card.isMaxBreakNow?Wy(u):null;m.style.opacity=String(L?si((d-u)/.085):F);let B=si((u-(p?.15:g?.49:.2))/.105);if(x.style.opacity=String(B),x.style.transform="translateX(-50%) skewX(-10deg) rotate(-3deg) translateX("+(1-B)*-22+"px)",v){if(f.dropFrame.paint(u,c.roll,L),!p&&!o.multiCard&&!o.compact&&S>185&&f.layerWidth>560){let fe=c.x+S*.72+100<f.layerWidth?1:-1,pe=Math.max(110,Math.min(f.layerWidth-110,c.x+fe*S*.67));x.style.left=S/2+pe-c.x+"px"}m.style.setProperty("--rise",-R*.48*l.pillar.head+"px"),m.style.setProperty("--rise-alpha",String(Math.sin(Math.PI*si((u-.3)/.65)))),b.forEach((fe,pe)=>{let _e=!L&&pe===o.card.newBreakLevel-1&&l.level<o.card.newBreakLevel,ke=L?Math.max(L.flash,Math.sin(Math.PI*si(L.charge-pe))):pe===l.level-1?Math.sin(Math.PI*si((u-.49)/.19)):0;fe.classList.toggle("lit",pe<(L?L.lit:l.level)),fe.classList.toggle("pending",_e),fe.style.setProperty("--pending",String(.42+.58*Math.abs(Math.sin(u*17)))),fe.style.setProperty("--burst",String(ke))});let K=!!L?.released;A.hidden=!K,m.classList.toggle("maxed",K),K&&A.style.setProperty("--slam",String(1+.16*L.flash))}let Y=c.statAnchor;y.style.left=Y.x+"px",y.style.width=Y.width+"px",y.style.setProperty("--slot-bottom",Y.bottom+"px"),l.statRoll&&w.atk&&(w.atk(l.statRoll.atk),w.hp(l.statRoll.hp),E.classList.toggle("landed",l.statRoll.progress===1));let ee=si((u-(g&&!p?.37:.13))/.13);y.style.opacity=String(ee*l.statOpacity)}return{mount:r,paint:a,clear:s}}var xg=class extends Xo{setSize(e,n){super.setSize(Math.max(1,Math.round(e/2)),Math.max(1,Math.round(n/2)))}};function S4(t,e,n,i,s){let r=new _u({canvas:t,context:n,alpha:!0,antialias:!0,powerPreference:"high-performance"});r.setClearColor(0,0),r.toneMapping=Cs;let a=r.capabilities.getMaxAnisotropy();e.touchStage=s,e.anisotropy=Math.min(16,a);let o=Wx(e,a);e.cardBacks=o,r.shadowMap.enabled=!i,r.shadowMap.type=vh;let l=new ya,c=new ri(26,1,.1,60);c.position.set(0,0,14),c.lookAt(0,0,0);let f=Ax(r);l.environment=f.texture,l.environmentIntensity=1.05;let h=new Aa(16054527,2.12);h.position.set(-3.8,5,7),h.castShadow=!i,h.shadow.mapSize.set(2048,2048),Object.assign(h.shadow.camera,{left:-6,right:6,top:5,bottom:-5}),h.shadow.bias=-7e-4,h.shadow.normalBias=.008,l.add(h);let u=new Aa(14478591,1);u.position.set(4,-1,4),l.add(u);let d=new Aa(16777215,1.4);d.position.set(2.5,4,-3),l.add(d),l.add(new ac(15528954,5069156,.77));let p=new kt,g=new kt,v=new kt;l.add(p),p.add(g,v);let m=py(v),M=Iy(p),_,x,E,A,w=!i&&r.extensions.has("EXT_color_buffer_float")?[...n.getInternalformatParameter(n.RENDERBUFFER,n.RGBA16F,n.SAMPLES)].filter(O=>O>=2&&O<=8):[];if(w.length){let O=new Hn(1,1,{type:Bi});_=new wu(r,O),A=new Tu(l,c),_.addPass(A),x=new xg(new Oe(1,1),.21,.2,1.03),Object.assign(x.blendMaterial,{blending:xh,blendSrc:Fo,blendDst:Fo,blendEquation:Ts,blendSrcAlpha:yh,blendDstAlpha:Fo,blendEquationAlpha:Ts}),_.addPass(x),E=new Au,E.uniforms.packOutput={value:!1},E.material.fragmentShader=E.material.fragmentShader.replace("uniform sampler2D tDiffuse;",`uniform sampler2D tDiffuse;
uniform bool packOutput;`).replace("gl_FragColor = sRGBTransferOETF( gl_FragColor );",`
        float coverage = packOutput ? gl_FragColor.a : 1.0;
        gl_FragColor.rgb = coverage * sRGBTransferOETF(vec4(gl_FragColor.rgb / max(coverage, 1e-5), 1.0)).rgb;
      `),E.needsSwap=!1,_.addPass(E)}let y=1,S=1,R=1,F=!0,k=null,L=1,B="",Y=0,ee=0,K=5,fe=4,pe=0,_e=0,ke=0,Ge=0,ue=0,xe=0,Ie=null,me=null,ne=null,Pe=null,Ce=null,Fe=[],W=null,ae=null,P=0,Z=0,oe=-1,ie=9,se=null,Ue=null,Se=null,I=null,C=null,Q=null,ge=0,ye=[],ce=null,je=null,ze=0,$e=0,ut=!1,we=[],Je=0,ht=new Oe,pt=new lc,ot=new Oe,st=Dn(),et=Dn(),Tt=Zd(),J=Dn(),We=Dn(),Me=!1,be=null,tt=0,nt=0,St=0,nn=0;function Ft(O){O&&(O.removeFromParent(),na(O))}function Nt(){On(),se&&Ft(se.outgoing);let O=new kt;O.add(...g.children),C={mode:B,root:O,book:Ie,picks:we,key:I}}function On(){Ft(C?.root),C=null}function zn(O,q){if(C?.mode!==O||O==="carousel"&&C.key!==q)return null;let re=C;return C=null,qn(O),g.add(...re.root.children),Ie=re.book,we=re.picks,re}let fi=new Map,hi=new Set;function ui(){for(let O of fi.values())O.dispose();fi.clear()}function qn(O,q=!1){q||(M.stop(),t.classList.remove("inspection-strike")),(B==="binder"&&O!=="binder"&&O!=="carousel"||B==="carousel"&&O==="inspect")&&Nt(),(O==="binder"||O==="carousel"||O!=="inspect"&&C?.mode==="carousel")&&On(),ne?.root.removeFromParent(),ui(),hi.clear(),na(g),Ce=null,m.reset(),t.style.cursor="";let De=O==="pack"||O==="shop";h.intensity=De?1.26:2.12,l.environmentIntensity=De?.82:1.05,c.position.set(0,0,14),c.zoom=1,c.lookAt(0,0,0),B=O,E&&(E.uniforms.packOutput.value=O==="pack"),ee=0,Je=0,Ie=me=ne=Pe=W=ae=se=Ue=null,Fe=[],we=[],We.set(0,0,0),ze=$e=0,oe=-1,P=Z=ke=Ge=0,O!=="inspect"&&(ce=null)}function yn(O,q){K=O,fe=q,ys()}function ys(){c.aspect=y/S;let O=j()*(S/R);if(c.fov=2*Math.atan(O/28)*180/Math.PI,k){let{left:q,top:re,width:le,height:G}=k;c.setViewOffset(y,R,-q,-re,le,G)}else c.clearViewOffset()}function j(){return Math.max(fe,K*R/y)}function Ae(O,q,re,le=0,G=null,De=!0){if(y=O,R=q,S=q+2*le,k=G,F=De,L=re,r.setDrawingBufferSize(G?.width??y,G?.height??S,L),_&&De){r.getDrawingBufferSize(ot);let{x:Ye,y:Ve}=ot,Qe=Ye*Ve<=175e4?8:4,Xe=Math.max(Math.min(...w),...w.filter(yt=>yt<=Qe)),at=_.readBuffer;at.samples!==Xe&&(at.dispose(),at.samples=Xe),_.setSize(Ye,Ve)}B==="reveal"?N():B==="arena"&&be&&be.portrait!==He()?Ne():ys()}function Be(O,q,re){let le=O.children.map(Ye=>Ye.userData.card),G=pl(le,re?0:Math.floor(le.length/2)),De=O.children.map((Ye,Ve)=>({model:Ye,position:Ye.position.clone(),roll:Ye.rotation.z,track:G[Ve]}));return{outgoing:O,departing:De,elapsed:0,tracks:pl(q,re?0:Math.floor(q.length/2))}}function de(O,q=0,re){let le=B==="binder",G=le?Math.sign(q-ge):0,De=le?I:zn("binder",re)?.key;if(!Ie)qn("binder"),Ie=uy(e,O.slice(0,5),c.position.z),g.add(Ie.root);else if(G||De!==re){se&&Ft(se.outgoing);let Ve=!G&&De?.width===re.width?re.slots.map(Xe=>De.slots.indexOf(Xe)):[],Qe=Ie.refill(O.slice(0,5),Ve);G?se=Be(Qe,O,!1):(Ft(Qe),se=null)}I=re,ge=q,oe=-1,Ie.cassette.userData.index=-2,we=[...Ie.cards,...Ie.cassette.children.filter(Ve=>!Ve.userData.slot)];let Ye=nf(Ie.cards.length);yn(Ye.width,Ye.height)}function Re(O,q,re=0,le){if(!zn("carousel",le)){if(re&&B==="carousel"){se&&Ft(se.outgoing);let G=new kt;g.add(G),G.add(...we),se=Be(G,O,!0)}else qn("carousel");we=O.map((G,De)=>{let Ye=s.matches,Ve=$a(e,G,{printWidth:e.tableWidth,fullBack:!1,flatFront:Ye,deferFront:Ye,compactEffects:Ye?"display":void 0});return Ve.userData.index=De,g.add(Ve),Ve})}I=le,Tt.open(q,0),yn(Hi.width,Hi.height)}function it(O=1,q=[],re=!1){qn("pack"),pe=_e=0;let le=new kt,G=new kt,De=pd(e,O,s.matches);for(let[vt,Rt]of q.entries()){let _t=pd(e,Rt,s.matches),bt=vt%2?1:-1,$t=Math.floor(vt/2);_t.pack.rotation.set(-.1,bt*-.23,bt*(-.21-$t*.12)),_t.pack.position.set(bt*(.69+$t*.29),$t*.13,-.35-vt*.08),G.add(_t.pack)}le.position.z=.24,G.position.z=-le.position.z;let Ye=[],Ve=new Set;for(let[vt,Rt]of[[De.lower,"body"],[De.strip,"strip"],[G,"pile"]])vt.traverse(_t=>{_t.material&&(Ve.add(_t.material),_t.material=_t.material.clone(),Ye.push({material:_t.material,opacity:_t.material.opacity,part:Rt}))});for(let vt of Ve)vt.dispose();let Qe=vd(s.matches),Xe=new ti(Qe.canvas);Xe.colorSpace=An,Xe.generateMipmaps=!1,Xe.minFilter=ei;let at=new en(new Wt(yi*Tr,yi*(Kn+ds)),new Yt({map:Xe,transparent:!0,depthWrite:!1,toneMapped:!1}));at.visible=!1;let yt=new ko(16777215,0,1.25),Zt=new ko(15936511,0,1.25);at.position.set(0,nd+yi*(Kn-ds)/2,-.09),De.lower.add(at,yt,Zt),le.add(G,De.pack),me={group:le,background:G,...De,fades:Ye,radiance:Qe,mist:at,bounce:yt,prismBounce:Zt,deformSeal:$x(De.strip)},g.add(le),yn(re?q.length?3.8:2.9:q.length?4.42:3.96,re?4:4.22)}function D({pitch:O,yaw:q,roll:re,bob:le,inspection:G,free:De}){me.group.rotation.set(O+_e*De,q+pe*De,re,"YXZ"),me.group.position.y=le,me.pack.scale.setScalar(1+G*.14)}function V(O,q){let re=JSON.stringify(q.map(({id:G,price:De})=>[G,De]));if(ne?.key!==re){if(qn("shop"),Q?.key!==re){Ft(Q?.root);let G=new kt,De=hy(G,q,O),Ye=q.map(({id:Ve},Qe)=>{let{pack:Xe}=pd(e,Ve);return Xe.rotation.set(-.03,-.22,-.09),Xe.userData.index=Qe,G.add(Xe),Xe});Q={key:re,root:G,items:Ye,...De}}ne=Q,we=ne.items,g.add(ne.root),yn(9.26,4.7)}ne.select(O);let le=q.findIndex(G=>G.id===O);for(let[G,De]of q.entries()){let Ye=we[G],Ve=rf(G,le);Ye.position.set(Ve.x,Ve.y,Ve.z),Ye.scale.setScalar(De.id===O?.92:.81)}}function $(){if(B!=="pack"||!me)return null;let O=qx.map(q=>(st.fromArray(q),Te(me.pack,st)));return id(...O,O[1][2]/O[0][2])}function Te(O,q){O.localToWorld(q).applyMatrix4(c.matrixWorldInverse);let re=-q.z;return q.applyMatrix4(c.projectionMatrix),[(1+q.x)*y/2,(1-q.y)*S/2,re]}function ve(O,q){let re=q===void 0?we.find(Ye=>Ye.userData.card?.id===O):Fe[q];if(Se=null,!re||!["binder","carousel","reveal"].includes(B))return;let le=t.getBoundingClientRect(),G=re.getWorldPosition(Dn()).project(c),De=re.localToWorld(Dn(.775,0,0)).project(c);Se={x:le.left+(G.x+1)*le.width/2,y:le.top+(1-G.y)*le.height/2,width:Math.abs(De.x-G.x)*le.width}}function T(O,q=1,re=!1,le=!1,G){let De=B==="inspect"&&O.id===ce,Ye=De&&je==="pending",Ve=De&&O.isFoil&&!ye[0]?.isFoil&&q===0,Qe=Se;Se=null;let Xe=le&&B==="inspect"?Pe:null;if(Xe?.removeFromParent(),qn("inspect",le||De&&q!==0),le&&M.select(O.mystery?0:dn(O)),Xe&&(Ce={model:Xe,position:Xe.position.clone(),yaw:Xe.rotation.y,light:Xe.userData.inspectionLight??0},g.add(Xe),Je=1),!De||le){Ge=ke=0;let at=O.mystery||dn(O)===2;pe=at?-.12:0,_e=at?-.06:0,xe=le?pe:-.39,ue=le?_e:-.12}if(Ve&&(pe=xe=Math.round(xe/_i)*_i,_e=ue=0),ce=O.id,je=O.artStatus,ye=[O],Pe=$a(e,O,{sweep:q,frontSheet:G}),Pe.userData.index=0,g.add(Pe),we=[Pe],re?yn(Hi.width,Hi.height):yn(2.12,2.79),Qe){let at=t.parentElement.getBoundingClientRect(),yt=j()/R;Ue={source:Dn((Qe.x-at.left-at.width/2)*yt,(at.top+at.height/2-Qe.y)*yt,0),scale:Qe.width*yt/1.55}}if(Ye&&O.artStatus==="ready"){let at=Dn(0,.08,.25),yt=td[dn(O)];m.shock(at,yt,2.8),m.burst(at,yt,88,1.35)}}function N(){Me?yn(Hi.width,Hi.height):Fe.length>3&&y/R<1.12?yn(5.85,5.47):yn(Math.max(3.9,Fe.length*1.83),3.58)}function z(O){let q=y/R<1.12,re=q?3:5,le=Math.floor(O/re),G=Math.min(re,Fe.length-le*re),De=O%re-(G-1)/2;return{x:De*(q?1.63:1.64),y:q&&Fe.length>re?(.5-le)*2.38:Math.cos(De*.68)*.21,z:.06+O*.014,roll:De*-.052}}function X(O,q,re=[],le=!1,G=q.at(-1)??0){let De=B==="reveal"&&O.length===ye.length&&O.every((Ve,Qe)=>Ve.id===ye[Qe]?.id),Ye=De?Fe.map(Ve=>Ve.rotation.y):null;qn("reveal"),ye=O;for(let Ve of q)hi.add(Ve);Me=le,le&&Tt.open(G,0),De&&(ee=1.1),Fe=O.map((Ve,Qe)=>{let Xe=$a(e,Ve.didLimitBreak?{...Ve,revealInk:!0}:Ve,{printWidth:e.tableWidth,backFacing:!0,sweep:re[Qe]??1,deferFront:s.matches&&le&&!hi.has(Qe),fullBack:!s.matches,flatFront:s.matches,compactEffects:s.matches?"reveal":void 0,foilCue:ir(Ve)&&Ve.foilRevealMode==="direct",newBadge:oa(Ve)});return Xe.userData.index=Qe,Xe.rotation.y=Ye?.[Qe]??(hi.has(Qe)?0:Math.PI),Xe.userData.flipAngle=Xe.rotation.y,g.add(Xe),Xe}),we=Fe,N()}function U(O,q,re){let le=Fe[O];if(le?.userData.mountFront?.(),le&&delete le.userData.mountFront,!q&&re&&!ut&&!hi.has(O)){let G=dn(ye[O]),De=Fe[O].position;G>1&&m.shock(De,td[G],2.29),m.burst(De,td[G],G>1?47:18,G>1?.8:.56)}hi.add(O),q&&Fe[O]&&(Fe[O].userData.flipAngle=0),Me&&Tt.select(O)}function te(O,q){let re=B==="inspect"?Pe:Fe[O];if(!re)return;let le=re.userData,G=le.surface,De=q?.phase==="waiting"?null:q?.phase;if(!G)return;if((le.reveal?.phase!==q?.phase||!q)&&(fi.get(O)?.dispose(),fi.delete(O),De)){let at=Jd(De,le.card.isMaxBreakNow,dn(le.card));v.add(at.root),fi.set(O,at)}le.reveal=q;let Ye=(q?.impact??0)*(q?.multiCard?.52:1);G.flash.value=Ye,G.uFusionFlash.value=Ye**2;let Ve=q?.phase==="foil"||q?.phase==="double",Qe=q?.statRoll?.progress??0;G.uStatPulse.value=Math.sin(Math.PI*Qe)*(Ve?-1:1),G.uAscendProgress.value=q?.ascend??0,G.uNewPulse.value=q?.newPulse??0,G.uFoilSweep.value=q?.sweep??1,le.paintFoil?.(G.uFoilSweep.value,q)}function he(O){let q=B==="inspect"?Pe:Fe[O];if(!q)return null;let re=q.getWorldPosition(st).project(c),le=q.localToWorld(et.set(.775,0,0)).project(c),G=B==="reveal"&&!Me?z(O):{x:0,y:0,z:0},De=R/j()*c.position.z/(c.position.z-G.z),Ye=k?.width??y,Ve=k?.height??S;return{x:(1+re.x)*Ye/2-(k?.left??0),y:(1-re.y)*Ve/2-(k?.top??(S-R)/2),width:Math.max(1.1*R/j(),Math.abs(le.x-re.x)*Ye),roll:-q.rotation.z,statAnchor:{x:y/2+G.x*De,bottom:R/2+(1.085-G.y)*De,width:1.55*De}}}function Ee(O,q){let re=B==="inspect"?Pe:Fe[O],le=re?.userData.surface;le?.uIsFoil.value&&(!ut&&le.uFoilSweep.value===0&&q>0&&q<1&&(B==="inspect"&&($e=Math.max($e,.022)),m.burst(re.position,Xt,19,.62,.46)),W0(re,q))}function Le(O,q={}){let re=W?.groundState;if(qn("arena"),W=dy(e,O,q),W.relay=q.relayFormation,W.seats=W.slots,g.add(W.root),be=q.compact?{battle:!q.preview,pair:["player","enemy"].map(le=>O.find(G=>G.side===le)?.key),portrait:null}:null,be)Ne();else if(q.homePreview){let le=Od(W.slots.length,q.portraitPreview);yn(le.width,le.height)}else yn(9.3,5.32),W.relay&&qe();if(we=[...W.entries.values()].map(le=>le.card),!q.preview)for(let le of zd(O,q.mode))gt(W.entries.get(le.key));W.beginGroundTransition(re)}function He(){return be.battle?matchMedia("(orientation: portrait)").matches:y/R<.86}function Ne(){be.portrait=He();let O=Vd(W.slots.length,be.portrait,be.battle);yn(O.width,O.height),W.seats=Wd(W.slots,be.pair,be.portrait,be.battle);let q=W.seats[0]?.grounded;W.floor&&(W.floor.visible=!!q),q&&(W.floor.scale.x=q.widthScale,W.floor.rotation.x=q.pitch,W.floor.position.y=q.y),qe()}function qe(){let O=W.relay?.seats(W.seats)??W.seats;W.relayProgress=W.relay?.progress;for(let{f:q,x:re,y:le,z:G,roll:De,scale:Ye,yaw:Ve,grounded:Qe}of O){let Xe=W.entries.get(q.key);Xe.grounded=Qe,Xe.home.set(re,le,G),Xe.scale=Ye,Xe.angle=De,Xe.yaw=Ve,Xe.card.position.copy(Xe.home),Xe.card.scale.setScalar(Ye),Xe.card.rotation.set(-.018,Ve+(q.mystery?Math.PI:0),De),W.relay&&Xe.shadow&&!W.updateGroundShadows&&(Xe.shadow.position.set(re,-1.73+G*.11,G),Xe.shadow.scale.setScalar(Ye/Xe.slot.scale))}}function gt({card:O,slot:q}){q.f.mystery||!q.f.isFoil||O.userData.foilEntered||(O.userData.foilArrival=ee,O.userData.foilEntered=!0)}function rt(O){for(let[q,re,le]of[[O.actor,O.actorHp,O.actorShield],[O.target,O.hp,O.shield]]){let G=W.entries.get(q);G&&(G.hp=re??G.hp,G.ward.visible=le>0,G.cracks.visible=G.hp>0&&G.hp/G.totalHp<.32)}if(O.ko){let q=W.entries.get(O.target);q.card.visible=!1,q.shadow&&(q.shadow.visible=!1)}}function Mt(O){be&&!W.relay&&O.some(q=>!be.pair.includes(q))&&(be.pair=O,Ne()),W.matchup?.(...O.map(q=>W.entries.get(q).slot))}function Lt(O,q){let re=W.entries.get(O.actor),le=W.entries.get(O.target);Mt(O.matchupPair),O.shieldBefore!==void 0&&(le.ward.visible=O.shieldBefore>0),gt(re),gt(le);let G=(O.type==="burst"?O.members||[]:[]).map(Ve=>W.entries.get(Ve)).filter(Boolean).map(Ve=>({entry:Ve,visible:Ve.card.visible})),De=new Map;for(let Ve of O.casts||[]){let Qe=W.entries.get(Ve.actor);Qe&&!De.has(Qe)&&De.set(Qe,Ve)}let Ye=new Set([re,le,...De.keys()]);for(let Ve of O.statusEffects||[]){let Qe=W.entries.get(Ve.target);Qe&&Ye.add(Qe)}ae={a:re,b:le,e:O,clock:q,burstMembers:G,casters:De,afflicted:Ye,moving:new Set([re,le,...De.keys()])}}function It(O,q){if(!ae)return;let{a:re,b:le,e:G,clock:De,burstMembers:Ye,casters:Ve,afflicted:Qe,moving:Xe}=ae,at=De.frame,{t:yt,after:Zt,recoil:vt,recovery:Rt,flight:_t}=at,bt=wt=>({...wt.home,f:wt.slot.f,roll:wt.angle,scale:wt.scale,grounded:wt.grounded??wt.slot.grounded}),$t=bt(re),Tn=bt(le),Wi=Rd(y,R,R/j(),k);for(let wt of Xe){let fn=Ve.get(wt),Rn=$c(wt===re?$t:wt===le?Tn:bt(wt),$t,Tn,G,at,q,Wi,fn);if(fn){let hn=Ka(at,fn),mn=wt.card.userData.surface;mn.uSkillSweep.value=q?0:hn.sweep,mn.uSkillWeight.value=hn.weight,mn.uUrCharge&&(mn.uUrCharge.value=!q&&mn.uSeparateSubject.value?hn.portraitLift:0)}wt.card.position.set(Rn.x,Rn.y,Rn.z),wt.card.rotation.z=Rn.roll,wt.card.rotation.y=wt.yaw+Rn.yaw,wt.card.rotation.x=-.018+Rn.pitch,wt===le&&G.ko&&wt.shadow&&Rt>0&&!q&&(wt.shadow.visible=!1),wt.card.scale.set(Rn.scale*Rn.width,Rn.scale,Rn.scale)}if(Ye.length&&De.elapsed>=0){let wt=q?0:Math.sin(Math.PI*at.motionTime);Ye.forEach(({entry:fn,visible:Rn},hn)=>{let mn=fn.card;mn.visible=!q&&yt<1||Rn;let xl=be?.portrait?.83:1.55,Ky=(hn-1)*xl;Xe.has(fn)||(mn.position.copy(fn.home),mn.scale.setScalar(fn.scale),mn.rotation.z=fn.angle),mn.position.set(Qt(mn.position.x,Ky,wt),Qt(mn.position.y,.4,wt),mn.position.z+wt*1.1),mn.scale.setScalar(Qt(mn.scale.y,be?.portrait?.52:.85,wt)),mn.rotation.z*=1-wt,W0(mn,q?1:yt)})}W.board.updateWorldMatrix(!0,!0),v.worldToLocal(re.card.getWorldPosition(st)),v.worldToLocal(le.card.getWorldPosition(et));let Zn=Dn(Tn.x-$t.x,Tn.y-$t.y,0).normalize(),Fn=G.type==="dodge",Un=G.cue==="melee"&&G.actorClass==="shielder",zs=wt=>v.worldToLocal(W.board.localToWorld(Dn(wt.x,wt.y,wt.z))),cn=Fn&&zs(Xc($t,Tn,G)),Ln=cn||et,jn=zs(Tn);jn.scale=le.scale;let yg=Wi.top*(c.position.z-jn.z-.4)/c.position.z-.06,rr=Ed(st,Ln,re.scale,G.cue,jn,yg),_g=Math.atan2(Ln.y-rr.y,Ln.x-rr.x),vl=st;if(!q){for(let[fn,Rn]of Ve){let hn=Ka(at,Rn);hn.lift>0&&yd(m.inkAt(null,1,0,fn.card),hn,G.type==="burst"?"burst":fn.slot.f.rarity,Rn,G.tint,fn.slot.f.classId)}if(!ae.curseCharged&&re.slot.f.classId==="ex"&&Ve.has(re)&&at.castProgress>=.68&&(ae.curseCharged=!0,m.shock(st,Et,1.65*re.scale,"diamond"),m.burst(st,Et,20,.95,1.05),m.burst(st,Bn,14,.82,.85)),Ye.length&&De.elapsed>=0&&yt<.7){let fn=Ye.map(({entry:hn})=>v.worldToLocal(hn.card.getWorldPosition(Dn())));vl=fn.reduce((hn,mn)=>hn.add(mn),Dn()).multiplyScalar(1/fn.length),vl.y+=.28;let Rn=Math.sin(Math.PI*Math.min(1,yt/.7));fn.forEach((hn,mn)=>{let xl=Math.max(.55,Ye[mn].entry.card.scale.y);Td(m.inkAt(hn,xl),(vl.x-hn.x)/xl,(vl.y-hn.y)/xl,yt,Rn,mn)})}let wt=Un?"shield":G.type!=="burst"&&["magic","phase","reflect"].includes(G.cue)&&G.cue;if(wt&&(yt<pn||wt==="phase"&&Zt<.32)){let fn=0;if(wt==="phase"){let mn=Ve.has(re)&&at.castProgress>=.42?Math.sin(Math.PI/2*Math.min(1,(at.castProgress-.42)/.58))*.72:0;fn=yt<pn?Math.max(mn,Pt((yt-.02)/(ci-.02),0,1))*(1-_t*.32):(1-Zt/.32)*.68}else fn=(Un?Pt((yt-ci)*12,0,1):.38*at.castProgress+.62*at.brace)*(1-_t*.58);let Rn=G.cue==="phase"?Math.max(.62*le.scale,Math.min(le.scale*1.15,(yg-rr.y)*2.35)):re.scale,hn=Un?-.18*Zn.x:G.cue==="magic"?_g:0;fn>.01&&_d(m.inkAt(rr,Rn,hn),wt,Math.max(at.castDrift,Math.min(1,yt/ci)),fn)}G.type!=="burst"&&["ranged","magic","phase","reflect"].includes(G.cue)&&yt<=pn&&m.projectile(rr,Ln,G.cue,_t,G.heavy,G.cue==="phase"?le.scale:re.scale),!ae.launched&&yt>=ci&&(ae.launched=!0,G.cue==="ranged"&&m.shock(rr,nr,.75),G.cue==="phase"&&(m.afterimage(st,re.scale,re.angle,Et,!0),m.shock(rr,Bn,1.35*le.scale,"diamond"),m.burst(rr,Et,16,.88,-.95)),G.cue==="reflect"&&m.shock(rr,zt,1.15,"diamond")),Fn&&!ae.evaded&&yt>=.18&&(ae.evaded=!0,m.afterimage(zs(Tn),le.scale,le.angle,"#d4beff",!0))}if(De.contact){let wt=q?.9:G.ko?3.1:G.heavy?2.55:1.8,fn=G.quiet&&!(G.type==="assist"&&G.ward)?st:et,Rn=G.cue==="status"&&G.statusEffects?.some(hn=>hn.kind==="debuff");if(G.awakening)m.shock(st,G.tint,q?1.55:4.6),q||(m.shock(st,G.edgeTint,3.2),m.burst(st,G.tint,40,1.45,1.25),G.shieldBroken&&m.shock(et,Ar,2.1,"diamond"));else if(G.quiet)Rn?(m.shock(et,Et,1.65*le.scale,"diamond"),q||(m.burst(et,Bn,18,.92,1.25),m.burst(et,Et,18,1.05,1.45))):(G.cue!=="status"||!G.statusEffects?.length)&&m.shock(fn,G.tint,wt*.78),G.cue==="heal"&&m.burst(st,zt,q?5:20,.29,1.65);else if(Fn)!q&&G.cue==="melee"&&(Un?m.shock(cn,Xt,.93,"ground"):m.slash(cn,Math.atan2(Zn.y,Zn.x)+.54,Xt,.72)),m.sparks(cn,Zn,Xt,q?3:9,.62);else if(!q&&G.cue==="melee"&&!Un&&(m.slash(et,Math.atan2(Zn.y,Zn.x)+.54,G.tint,G.heavy?1.34:1),G.heavy&&m.slash(et,Math.atan2(Zn.y,Zn.x)-.65,G.edgeTint,1.12)),!q&&G.type==="burst"&&(m.beam(vl,et,ps,.69,.27),m.burst(et,Li,36,1.6,.73)),m.shock(et,G.tint,wt*(G.cue==="ranged"||G.cue==="melee"&&!Un?.74:1),Un?"ground":G.cue==="phase"||G.cue==="reflect"?"diamond":"ring"),G.cue==="phase")m.burst(et,Et,q?5:22,1.05,1.25),m.burst(et,Bn,q?4:18,.95,1.55);else if(G.cue==="dot"||Un||G.cue==="magic"){let hn=G.dotType==="burn";m.burst(et,G.tint,q?5:Un||G.dotType==="mine"?42:27,Un?1.35:.86,hn?2.9:.55)}else{let hn=Math.atan2(Zn.y,Zn.x)+(G.cue==="melee"?.48:0),mn={x:Math.cos(hn),y:Math.sin(hn),spread:G.cue==="ranged"?.3:.75};m.sparks(et,mn,G.tint,q?5:G.heavy?29:24,G.cue==="ranged"||G.heavy?1.7:1.2),!q&&G.heavy&&m.sparks(et,mn,G.edgeTint,11,1.82)}}if(De.impacted){for(let wt of G.statusEffects||[]){let fn=W.entries.get(wt.target);fn&&wt.kind==="buff"&&ng(fn.card,"buff",Zt,q)}re.ward.visible=G.actorShield>0,le.ward.visible=G.shield>0||!q&&G.shieldBroken&&Zt<.11,le.ward.material.opacity=G.shieldBroken&&!G.shield?.96*Math.max(0,1-Zt/.11):Math.max(Wc(ee,q),G.absorbed>0&&!G.shieldBroken?1-Zt*3:0),le.cracks.visible=G.hp>0&&G.hp/le.totalHp<.32}for(let wt of Qe){let fn=Ve.get(wt),Rn=!q&&fn&&Ka(at,fn),hn=G.ko&&wt===le&&De.koReleased?0:Cd(wt.slot.f,G,at,Rn,De.impacted);(hn>0||wt.card.userData.statusInk?.curse)&&(ng(wt.card,"curse",Zt,q,hn*(q?.52:1),ee),!q&&hn>0&&wd(m.inkAt(null,1,0,wt.card),ee,hn))}let cf=De.impacted&&!G.quiet&&G.type!=="dodge",Mg=cf?(1-Zt)**4:0;le.card.userData.surface.flash.value=G.ko?(q?.08:.45)*Math.max(0,1-Zt*12)**2*Number(cf):Mg*(q?.1:G.blocked?.28:.7),le.cracks.material.opacity=.4+.59*Mg,!q&&cf&&Zt<1&&((!G.ko||!De.koReleased)&&Ad(m.inkAt(et,le.scale),G,Zt,_g),G.absorbed>0&&!G.shieldBroken&&Zt<.27&&Sd(m.inkAt(null,1,0,le.card),Zt),G.ko&&Rt<.31&&Hc(m.inkAt(null,1,0,le.card),Zt,Rt),G.ko&&De.koReleased&&!ae.shattered&&(ae.shattered=!0,m.shatter(et,le.slot.f),m.shock(et,Ar,1.42)),G.ko&&Rt>0&&Rt<.7&&(ae.trail=(ae.trail??.05)+O,ae.trail>=.042&&(ae.trail%=.042,m.burst(et,xd,4,.54,-.28))));let bg=!q&&(cf||G.awakening&&De.impacted),Yy=bg?vt*(Un||G.awakening?.13:G.heavy||G.ko?.085:.025):0;if(We.set(Tn.x-$t.x,Tn.y-$t.y,0).normalize().multiplyScalar(Yy),G.ko){let wt=at.burst;vy(W,($t.x+Tn.x)/2,($t.y+Tn.y)/2,Math.max($t.z,Tn.z)+.4,wt?.width||0,wt?.opacity||0),wt&&(We.x+=wt.kickX,We.y+=wt.kickY)}ze=bg&&(G.heavy||G.ko||G.type==="burst")?.035*(1-Rt):0,yt>=1&&(rt(G),ae=null)}function xt(O,q){if(!se)return;if(se.elapsed+=O,q||se.elapsed>=lf){Ft(se.outgoing),se=null;return}let{outgoing:re,elapsed:le}=se;if(re.visible=le<of,!re.visible)return;let G=j();for(let{model:De,position:Ye,roll:Ve,track:Qe}of se.departing){let Xe=$d(le,Qe);De.position.set(Ye.x+Xe.x*G,Ye.y+Xe.y*G,Ye.z),De.rotation.z=Ve+Xe.roll}}function Ht(O,q){ie+=O;let re=1-Math.exp(-O*6);c.position.x=Qt(c.position.x,q?0:P*.21,re),c.position.y=Qt(c.position.y,q?0:-Z*.1,re),c.lookAt(0,0,0);let le=se;Ie.cassette.rotation.z=tn.roll,Ie.cassette.rotation.y=tn.yaw+(q?0:P*.065),Ie.cassette.rotation.x=tn.pitch+(q?0:Z*.04),J.set(0,0,1).applyQuaternion(Ie.cassette.quaternion);let G=Math.floor(Ie.cards.length/2),De=le&&le.tracks[G]?aa(le.elapsed,le.tracks[G]).recoil:0;Ie.cassette.position.set(tn.x,tn.y+(q?0:Math.sin(Y*.81)*.028),tn.z).addScaledVector(J,-.19*De);for(let Ye of Ie.cards){let Ve=Ye.userData,Qe=Ve.slot,Xe=le&&aa(le.elapsed,le.tracks[Ve.index]),at=Xe?.distance||0;Ye.visible=Xe?.visible??!0;let yt=Ve.index===oe&&!le?1:0;Ve.focus=Qt(Ve.focus,yt,q?1:1-Math.exp(-O*13));let Zt=Ve.focus;if(Ve.surface.flash.value=Zt*(q?.15:.21+.25*Math.exp(-Math.pow(ie/.24,2))),Xe&&(Ve.surface.flash.value=Math.max(Ve.surface.flash.value,Xe.flash*(Qe.mounted?.52:.23))),Qe.mounted){let Rt=Ie.cassette.scale;Ye.position.set((Xe?.x||0)/Rt.x,(Xe?.y||0)/Rt.y,fl.z+at/Rt.z),Ye.rotation.set(Xe?.pitch||0,fl.yaw+(Xe?.yaw||0),Xe?.roll||0),Xe?.landed&&!le.flashed&&(le.flashed=!0,Ye.getWorldPosition(et),m.shock(et,Et,1.85),$e=Math.max($e,.065));continue}let vt=q?0:Math.sin(Y*.85+Ve.index*.77)*.026;Ye.position.set(Qe.x+(Xe?.x||0),Qe.y+(Xe?.y||0)+vt+Zt*.17,Qe.z+Zt*.46).addScaledVector(J,at),Ye.rotation.set(-.026+Zt*ke+(Xe?.pitch||0),Qe.yaw+Zt*Ge+(Xe?.yaw||0),Qe.roll*(1-Zt*.35)+(Xe?.roll||0)),Ye.scale.setScalar(Qe.scale*(1+Zt*.075))}}function Ct(O,q,re,le,G=null,De=null){Y+=re,ee+=re,ut=le;let Ye=le?1:1-Math.exp(-re*12);if(tt=Qt(tt,le?0:St,Ye),nt=Qt(nt,le?0:nn,Ye),Je=Pt(Je+re/.3,0,1),B==="pack"&&me){me.group.visible=G?.exit!==1;let vt=Uc(G?.exit,le);me.group.position.y-=vt.y*Qr,me.group.scale.setScalar(vt.scale);for(let _t of me.fades){let bt=_t.part==="pile"?vt.pileOpacity:vt.opacity*(_t.part==="strip"?1-vt.strip:1);bt<1&&!_t.material.transparent&&(_t.material.transparent=!0,_t.material.needsUpdate=!0),_t.material.opacity=_t.opacity*bt}let Rt=G?al(G.exit):0;if(me.mist.visible=!!(G?.strength&&G.progress&&Rt),me.bounce.intensity=0,me.prismBounce.intensity=0,me.mist.visible){me.radiance.paint(G,Y,le)&&(me.mist.material.map.needsUpdate=!0),me.mist.material.opacity=Rt;let _t=ia(G.rank);me.mist.scale.x=(_t.burst?.spread??Tr)/Tr;let bt=G.direction*(G.progress-.5);me.bounce.position.set((bt-G.direction*Math.min(.1,G.progress/2))*yi,nd+.05,.29),me.bounce.color.set(_t.rim),me.bounce.intensity=(.42+1.7*gd(G,le))*_t.power*G.strength*Math.min(1,G.progress*8)*Rt;let $t=md(G,le);if($t){let Tn=$t.offset*yi,Wi=nd-$t.drop*yi;me.bounce.color.set(1367295),me.bounce.position.set(-Tn,Wi,.38),me.prismBounce.position.set(Tn,Wi,.38),me.bounce.intensity=me.prismBounce.intensity=$t.power*3.2}}G?(me.deformSeal(G),me.strip.position.set(G.direction*vt.strip*yi*.75,vt.strip*yi*1.2,vt.strip*yi*.45),me.strip.rotation.z=0,me.lower.position.y=0,me.lower.rotation.z=0,me.background.position.y=0):(me.deformSeal({progress:0,direction:0,strength:0}),me.strip.position.set(0,0,0),me.strip.rotation.z=0,me.lower.position.set(0,0,0),me.lower.rotation.z=0,me.background.position.y=0)}if(B==="inspect"&&Pe){let vt=le?1:1-Math.exp(-re*15),Rt=!ye[0]?.mystery&&dn(ye[0])>=3,_t=Rt&&!le?1:0;ue=Qt(ue,_e+ke+nt+_t*.021*Math.sin(Y*.54),vt),xe=Qt(xe,pe+Ge+tt+_t*.038*Math.sin(Y*.43),vt);let bt=De?.flip??1,$t=xe*bt+(De?.yaw??0);Pe.rotation.set(ue*bt,$t,Rt||dn(ye[0])<2||Math.cos($t)<0?0:.015*bt),Ue||Pe.scale.setScalar(1);let Tn=Ue&&!le?Kt(Pt(ee/.32,0,1)):1,Wi=dn(ye[0])===0||dn(ye[0])===1&&!ye[0]?.isFoil,Zn=le||Wi||ye[0]?.rarity==="SSR"||Math.cos($t)<0?0:Math.sin(Y*.8)*.013;if(Ue?(Pe.position.copy(Ue.source).multiplyScalar(1-Tn),Pe.position.y+=Zn,Pe.scale.setScalar(Qt(Ue.scale,1,Tn)),Tn===1&&(Ue=null)):Pe.position.set(0,Zn*bt,0),Pe.userData.inspectionLight=De?.light??0,De){let Fn=1-De.travel;Pe.position.x=De.direction*1.35*Fn,Pe.position.z=-.72*Fn,Pe.rotation.z+=De.direction*.065*Fn}if(Ce){let{model:Fn,position:Un,yaw:zs,light:cn}=Ce;if(De&&De.travel<1){let Ln=De.direction*De.travel,jn=j()*y/R*.55+1.1;Fn.position.copy(Un),Fn.position.x-=Ln*jn,Fn.position.z-=De.travel*.35,Fn.rotation.y=zs+Ln*.4,Fn.userData.inspectionLight=cn*(1-De.travel)}else Ft(Fn),Ce=null}t.classList.toggle("inspection-strike",!!M.draw(De,re,le,Ce?.model,Pe))}if(xt(re,le),B==="binder"&&Ie&&Ht(re,le),ne?.update(re,le),B==="carousel"&&(Tt.update(re,le),we.forEach((vt,Rt)=>{let _t=Tt.slot(Rt),bt=se&&aa(se.elapsed,se.tracks[Rt]);vt.position.set(_t.x+(bt?.x||0),_t.y+(bt?.y||0),_t.z).addScaledVector(Os,bt?.distance||0),vt.visible=(bt?.visible??!0)&&(!!se||Math.abs(_t.x)<j()*y/R/2+.79),vt.visible&&vt.userData.mountFront&&(vt.userData.mountFront(),delete vt.userData.mountFront),vt.rotation.set(nt+(bt?.pitch||0),_t.yaw+tt+(bt?.yaw||0),_t.roll+(bt?.roll||0)),vt.userData.surface&&(vt.userData.surface.flash.value=(bt?.flash||0)*(Rt===0?.48:.2)),Rt===0&&bt?.landed&&!se.flashed&&(se.flashed=!0,$e=Math.max($e,.037)),vt.scale.setScalar(_t.scale)})),B==="reveal"&&(Me&&Tt.update(re,le),Fe.forEach((vt,Rt)=>{if(Me){let bt=Tt.slot(Rt);vt.visible=Math.abs(bt.x)<j()*y/R/2+.79,vt.position.set(bt.x,bt.y,bt.z),vt.rotation.z=bt.roll,vt.scale.setScalar(bt.scale)}else{let bt=z(Rt),$t=le?1:Kt(Pt((ee-Rt*.045)/.6,0,1));vt.position.set(bt.x*$t,Qt(-.26,bt.y,$t),bt.z+.4*Math.sin($t*Math.PI)),vt.rotation.z=Qt(-.18,bt.roll,$t)}let _t=hi.has(Rt)?0:Math.PI;vt.userData.flipAngle=Qt(vt.userData.flipAngle,_t,le?1:1-Math.exp(-re*13)),vt.rotation.y=vt.userData.flipAngle,vt.rotation.x=0,Me||vt.scale.setScalar(1)})),B==="arena"){W.relay&&W.relayProgress!==W.relay.progress&&qe(),W.floatPreview?.(ee,le);for(let{card:vt,ward:Rt}of W.entries.values()){Rt.visible&&(Rt.material.opacity=Wc(ee,le));let _t=vt.userData.foilArrival;if(_t==null)continue;let bt=le?1:Pt((ee-_t)/.46,0,1);vt.userData.surface.uKiraArrival.value=bt,bt===1&&delete vt.userData.foilArrival}It(re,le),W.updateGroundTransition(ee,le),W.updateGroundShadows?.()}ze*=Math.exp(-re*5),$e*=Math.exp(-re*9);let Ve=0,Qe=0,Xe=0,at=0;for(let[vt,Rt]of fi){let _t=B==="inspect"?Pe:Fe[vt],bt=_t.userData.reveal,{phase:$t,t:Tn,compact:Wi,pillar:Zn}=bt,Fn=B==="inspect"?1:Wi||Fe.length>1?.58:.8;Rt.root.position.copy(_t.position);let Un=bt.multiCard?0:bt.push*Fn;Un>Ve&&(Ve=Un,Qe=_t.position.x,Xe=_t.position.y),bt.multiCard||(at=Math.max(at,bt.shake*Fn)),_t.position.y+=bt.lift*_t.scale.y,_t.position.z+=bt.depth*Fn,_t.rotation.y+=bt.rock,_t.rotation.x-=.08*bt.charge+.12*bt.rock,($t==="foil"||$t==="new")&&Rt.root.position.copy(_t.position),Rt.root.scale.copy(_t.scale);let zs=j()*S/R*.56,cn=Math.max(3.8,1.32+(zs-Rt.root.position.y)/_t.scale.y);Rt.draw(Tn,Zn,bt.multiCard?3.22:cn,Wi||bt.multiCard)}(B==="inspect"||B==="reveal")&&(c.position.x=Qe*Ve/(1+Ve),c.position.y=Ve?Xe*Ve/(1+Ve):Xe),c.zoom=1+ze+Ve,c.updateProjectionMatrix(),p.position.x=B==="arena"?We.x:Math.sin(Y*74)*($e+at),p.position.y=B==="arena"?We.y:Math.cos(Y*69)*($e+at)*.52,g.scale.setScalar(le?1:.979+.021*Kt(Je)),o.time.value=le?0:Y,Xx(g,o.time.value,c);let Zt=!le&&ae?.e.ko&&ae.clock.impacted?.35+.65*Math.min(1,ae.clock.frame.recovery*2):1;m.update(re*Zt,L),M.captureRefraction(r,l,c),r.shadowMap.enabled=!i&&F,_&&F?_.render():r.render(l,c)}function vn(O,q){if(k){let{left:G,top:De,width:Ye,height:Ve}=k;ht.set((O+G)/Ye*2-1,1-(q+De)/Ve*2)}else ht.set(O/y*2-1,1-q/S*2);pt.setFromCamera(ht,c);let le=pt.intersectObjects(we.filter(G=>G.visible),!0)[0]?.object;for(;le&&le.userData.index==null;)le=le.parent;return le?.userData.index??-1}function Di(O,q){let re=ye[0];if(O===void 0||!re||re.mystery||!re.isFoil&&dn(re)===2&&Math.cos(xe)>=0){Ge=ke=0;return}let le=R/j(),G=(O-y/2)/le,De=(q-S/2)/le,Ye=G/(G<0?1.6:1.8),Ve=De/(De<0?1.87:1.55),Qe=Math.abs(Ye)<=1&&Math.abs(Ve)<=1;Ge=Qe?Ye*.28:0,ke=Qe?Ve*.2:0}function Cn(O,q){if(B!=="binder")return;P=O<0?0:O/y*2-1,Z=q<0?0:q/S*2-1;let re=O<0||q<0?-1:vn(O,q);if(re>=0){let le=Ie.cards[re].getWorldPosition(st).project(c);Ge=Pt((P-le.x)*1.7,-.18,.18),ke=Pt((Z+le.y)*.55,-.11,.11)}return t.style.cursor=re>=0||re===-2?"pointer":"",re!==oe&&(oe=re,ie=0),re}function bi(O,q){B==="inspect"&&(Ge=ke=0,pe+=O*.015,_e=Pt(_e+q*.011,-1.16,1.16)),B==="pack"&&(pe=Pt(pe+O*.007,-.37,.37),_e=Pt(_e+q*.004,-.2,.2))}function Ze(){M.dispose(),ui(),On(),Ft(Q?.root),na(g),o.dispose(),na(v),h.shadow.map?.dispose(),x?.dispose(),E?.dispose(),A?.dispose(),_?.dispose(),l.environment=null,f.dispose(),l.clear();let O=n.isContextLost();r.dispose(),O||r.forceContextLoss()}function dt(O){return(...q)=>{O(...q),Tx(g,e.anisotropy)}}return{showPack:dt(it),showShop:dt(V),packSeal:$,posePack:D,clear(){qn(""),r.clear()},showBinder:dt(de),cardFoot(O){let q=W.entries.get(O);if(!q?.card.visible)return null;let re=c.position.z,le=R/j()*re/(re-q.home.z);return hl(q.home,q.angle,q.scale,le,y,R)},healthAnchor(O){if(W.relay?.coversHealth(O))return null;let q=W.entries.get(O),re=q.card,le=k,G=re.matrixWorld,De=re.visible?Gd(Hd.map(([yt,Zt])=>{let vt=G.elements[10]<0?-.05:.05,Rt=st.set(yt*.775,Zt*1.085,vt).applyMatrix4(G).project(c);return[(1+Rt.x)*(le?.width??y)/2-(le?.left??0),(1-Rt.y)*(le?.height??R)/2-(le?.top??0)]}),G.elements[14]):null,Ye=ae?.e.compactPresentation&&ae.burstMembers.some(yt=>yt.entry===q);if(Ye||!re.visible||ae?.e.ko&&ae.b===q&&ae.clock.frame.recovery>0){let yt=R/j()*14/(14-q.home.z);return{...hl(q.home,q.angle,q.scale,yt,y,R),width:1.55*yt*q.scale,depth:q.home.z,silhouette:Ye?null:De}}let{left:Ve,right:Qe,bottom:Xe,depth:at}=De;return{x:(Ve+Qe)/2,y:Xe,width:Qe-Ve,depth:at,silhouette:De}},plinthPosition(){let O=Ie.base.localToWorld(st.set(1.5,.16,.44)).project(c);return[(1+O.x)*y/2,(1-O.y)*S/2]},showCarousel:dt(Re),selectCarousel:O=>Tt.select(O),dragCarousel:O=>Tt.drag(O),setTilt(O,q){St=O,nn=q},captureInspectionOrigin:ve,showInspect:dt(T),revealPack:dt(X),turnSlot:U,revealFrame:te,location:he,setFoilSweep:Ee,showArena:dt(Le),attack:Lt,applySnapshot:rt,showMatchup:Mt,resize:Ae,draw:Ct,pick:vn,hover:Cn,hoverInspect:Di,drag:bi,dispose:Ze,flip(){return pe=Math.round(pe/Math.PI)*Math.PI+Math.PI,_e=-.04,Math.cos(pe)<0}}}function w4(t,{onCard:e,onTear:n,canTear:i,onTearStart:s,onTearMotion:r,onFlip:a,onCase:o,onHoverCard:l,onPlinthPosition:c,onArenaFrame:f,onSwipe:h,onRevealSwipe:u,onRevealSlot:d,onRevealSweep:p,touchStage:g=matchMedia("(pointer: coarse), (max-width: 700px)")}={}){let v=bx(),m=new AbortController,M=matchMedia("(prefers-reduced-motion: reduce)"),_=new Map,x=-1,E=new IntersectionObserver(D=>{for(let V of D){let $=_.get(V.target);$&&($.visible=V.isIntersecting,V.isIntersecting&&M.matches&&$.paint(0))}St()}),A,b,w=null,y=0,S=!1,R=0,F=0,k=0,L="",B=[],Y=0,ee=0,K=!1,fe=null,pe=!1,_e=0,ke=1,Ge=[],ue=!1,xe={},Ie=!1,me=!0,ne=!document.hidden,Pe=0,Ce=0,Fe=0,W=1,ae=1,P=0,Z=null,oe=null,ie=!0,se=!1,Ue=!1,Se=null,I=null,C=!1,Q=1/0,ge=2048,ye=[],ce=null,je=null,ze=[],$e=-1;function ut(){let D=document.createElement("canvas");D.style.cssText="touch-action:none;outline-offset:-3px;",D.setAttribute("role","img"),D.setAttribute("aria-label","\u95EA\u5361\u6536\u85CF\u9986\u4E09\u7EF4\u821E\u53F0"),A?.replaceWith(D),D.isConnected||t.append(D),A=D}ut();try{let D=A.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"high-performance"});if(D){let V=D.getExtension("WEBGL_debug_renderer_info"),$=V?D.getParameter(V.UNMASKED_RENDERER_WEBGL):"",Te=D.getParameter(D.MAX_TEXTURE_SIZE),ve=/swiftshader|llvmpipe|software|microsoft basic render/i.test($)||Te<8192;b=S4(A,v,D,ve,g),Q=Math.min(Te,D.getParameter(D.MAX_RENDERBUFFER_SIZE)),ge=Math.min(ve?2048:3072,Math.floor(Te/1.4)),C=!0}}catch(D){console.warn("[\u95EA\u5361\u5BF9\u51B3] \u4E09\u7EF4\u821E\u53F0\u4F7F\u7528\u5370\u5237\u6A21\u5F0F",D.message)}b||(ut(),b=lg(A,v,g));let we=new Set,Je=new Map,ht=["id","name","characterName","formPrefix","rarity","seriesId","number","classId","skillName","skillEffect","atk","hp","breaks","isFoil","artLayout","artStatus","artProgress","artUrl","cutoutUrl","sceneSubjectUrl","fallbackPortrait","previewUrl","mystery","revealInk"];function pt(){let D=B.map(V=>{let $=ht.map(Te=>V[Te]);return Se?.slots.find(Te=>$.every((ve,T)=>ve===Te[T]))??$});return(Se?.width!==v.tableWidth||D.length!==Se.slots.length||D.some((V,$)=>V!==Se.slots[$]))&&(Se={width:v.tableWidth,slots:D}),Se}function ot(D,V=0,$){let Te=D==="showShop"?[ke,B]:D==="showPack"?[ke,Ge,ue]:D==="showArena"?[B,xe]:D==="showInspect"?[B[0],ze[0],K,!!(V&&fe),$]:D==="showCarousel"?[B,ee,V,pt()]:D==="showBinder"?[B,Y,pt()]:D==="revealPack"?[B,[...we],ze,pe,ee]:[B];b[D](...Te),ie=!0,St()}function st(){if(L){ot(L),L==="showPack"&&tt(0);for(let[D,V]of Je)b.revealFrame(D,V);if(L==="showArena"){for(let D of ye)b.applySnapshot(D);ce?b.attack(ce.e,ce):ye.length&&b.showMatchup(ye.at(-1).matchupPair)}}}function et(D=!1){fe?.release(),fe?.strike(D),fe=null}function Tt(){w?.released&&(w.done=!0,w.resolve?.(),w.resolve=null)}function J(){Tt(),w=null}function We(){w?.released?Tt():L==="showPack"&&(yn(),J())}function Me(){return g.matches||!M.matches&&(fe!==null||A.classList.contains("inspection-strike"))}function be(D=!0){let V=t.getBoundingClientRect();if(W=V.width,ae=V.height,W<=0||ae<=0){We();return}let $=C&&(L==="showPack"||L==="revealPack"&&!pe),Te=L==="showInspect"&&t.closest("#game")?.dataset.view==="inspect",ve=C&&Te&&Me(),T=L==="showArena"&&!xe.preview;if(ve||T){let Mt=(t.closest("#game")||document.documentElement).getBoundingClientRect();Z={left:V.left-Mt.left,top:V.top-Mt.top,width:Mt.width,height:Mt.height}}else Z=null;A.classList.toggle("battle-viewport",T),A.classList.toggle("inspection-viewport",ve);for(let Mt of["left","top","width","height"])if(Z){let Lt=Z[Mt]*(Mt==="left"||Mt==="top"?-1:1);A.style.setProperty(Mt,Lt+"px")}else A.style.removeProperty(Mt);P=$?Math.round(Pt(ae*.14,56,104)):0,A.style.setProperty("--stage-light-outset",`${P}px`);let N=Z?.width??W,z=Z?.height??ae+2*P,X=!g.matches||Te,U=L==="showCarousel"||L==="showArena"&&xe.preview,te=Math.min(Math.max(1.6,(devicePixelRatio||1)*1.2),X?3.5:U||T?2.25:1.5,Math.max(1,Math.sqrt(5e6/(N*z))),Q/Math.max(N,z)),he=Math.min(W*.9,ae*.66)*te,Ee=K?he:Math.min(W*.8,ae*.65)*te,Le=L==="showCarousel"||L==="revealPack"&&pe,He=Le?he:Math.min(W*.34,ae*.42)*te,Ne=X?Pt(Math.ceil(Ee*1.8/256)*256,1024,ge):512,qe=X?Pt(Math.ceil(He*1.5/128)*128,768,Math.min(1024,ge)):U?L==="showCarousel"?1280:1024:T?1024:Le?512:384,gt=L==="showInspect"?Ne>v.detailWidth:qe>v.tableWidth;v.detailWidth=Ne,v.tableWidth=qe;let rt=[W,ae,te,P,Z?.left,Z?.top,Z?.width,Z?.height,X];(!oe||rt.some((Mt,Lt)=>Mt!==oe[Lt]))&&(oe=rt,b.resize(W,ae,te,P,Z,X),ie=!0,St()),D&&gt&&L&&L!=="showPack"&&st()}function tt(D){k+=D*.75;let V=+!!(w&&w.returningAt===void 0),$=(N,z)=>M.matches?z:Pt(N+(z?1:-1)*D/.3,0,1);F=$(F,V),w||(R=$(R,Number(S)));let Te=1-Kt(F),ve=Kt(R),T=M.matches?0:.5*Te*(1-ve);b.posePack({yaw:Math.sin(k*.85)*.56*T,pitch:(Math.cos(k*.6)*.09-.03)*T,roll:(.055+Math.sin(k*.69)*.035)*T,bob:Math.sin(k*.81)*.045*T,inspection:ve,free:Te})}function nt(){return se&&!ie&&!w&&L!=="revealPack"&&(L!=="showArena"||xe.preview)}function St(){Ie||Pe||!ne||!(!M.matches&&!Ue&&[..._.values()].some(V=>V.visible))&&(!me||W<1||ae<1||!L||nt())||(Pe=requestAnimationFrame(nn))}function nn(D){if(Pe=0,Ie)return;if(St(),ne&&!Ue&&_.size){let z=M.matches?0:D/1e3;if(z<x||z-x>=1/24){for(let X of _.values())X.visible&&X.paint(z);x=z}}if(!ne||!me||W<1||ae<1||!L||nt()){Fe=0;return}if(g.matches){if(Fe&&D+1<Ce)return;Ce=Fe?Math.max(Ce+1e3/60,D):D+1e3/60}let V=Fe?Math.min(.2,(D-Fe)/1e3):.016;Fe=D;let $=w,Te=$?.released&&!$.done?Math.min(V,.055):V;L==="showPack"&&(tt(V),I&&$?.pose.direction&&($.pose=m0($.pose,$.origin,I.lastX,I.lastY,b.packSeal(W,ae))));let ve=$?.pose??null;if($?.released){let z=M.matches||!$.unzipMs?1:Pt((D-$.releasedAt)/$.unzipMs,0,1),X=!M.matches&&ia($.rank??y).burst;z===1&&($.burstAge=($.burstAge??0)+Te),z===1&&$.confirmedAt!==void 0&&(!X||$.burstAge>=X.hold)&&($.exitAge=($.exitAge??0)+Te);let te=$.done?1:Pt(($.exitAge??0)/(M.matches?.15:p0),0,1);ve={...$.pose,progress:Qt($.pose.progress,1,Kt(z)),strength:Qt($.pose.strength,1,Kt(z)),burstAge:$.burstAge,exit:te}}else if($?.returningAt!==void 0){let X=(1-(M.matches?1:Pt((D-$.returningAt)/300,0,1)))**3;ve={...$.pose,progress:$.pose.progress*X,strength:$.pose.strength*X}}else $?.sounding&&D-$.lastMotion>70&&(r?.(0,$.pose.progress),$.sounding=!1);let T=ce;if(je){let z=xe.relayFormation;z.progress=M.matches?1:Math.min(1,z.progress+Te/.3)}if(T){let z=T.contactTime,X=Math.min(T.duration,T.elapsed+Te*1e3);if(T.contact=!T.impacted&&X>=z,T.elapsed=T.contact?z:X,T.frame=$0(T.elapsed,T.duration,M.matches?0:T.stop,T.timing,z),T.e.awakening&&T.elapsed>=T.timing.leapTime&&xe.relayFormation){let U=xe.relayFormation;T.entered||(T.entered=!0,T.e.entryFrom&&U.retire(T.e.entryFrom)),U.progress=M.matches?1:T.frame.awakeningMotion}T.e.ko&&!M.matches&&(T.frame.burst=sy(T.frame.recovery)),!T.launched&&T.elapsed>=T.launchTime&&(T.launched=!0,T.onLaunch?.()),T.contact&&(T.impacted=!0,T.onImpact()),T.e.ko&&!T.koReleased&&T.frame.recovery>0&&(T.koReleased=!0,T.onKnockoutRelease?.())}L==="showInspect"&&Z&&!Me()&&be(!1);let N=null;if(fe&&(N=Py(fe,V,M.matches)),ve&&(ve={...ve,rank:$.rank??y}),b.draw(W,ae,Te,M.matches,ve,N),N?.travel===1&&fe.release(),N&&ug(N.edgeAge)&&fe.strike(!0),N?.flip===1&&et(!0),ie=!1,L==="showArena"&&!xe.preview&&f?.(b.cardFoot,b.healthAnchor,W,ae),je&&xe.relayFormation.progress===1){let z=je;je=null,z()}if(T&&T===ce&&((T.e.awakening||T.prelude&&!T.stripDone)&&(T.onCastFrame?.(T.frame,b.cardFoot),T.stripDone=T.frame.castExit===1),T.contact=!1,T.frame.t===1&&(ye.push(T.e),ce=null,T.e.ko&&!T.e.awakeningEntry&&xe.relayFormation?.retire(T.e.target)?(je=T.onComplete,T.onRelay?.()):T.onComplete())),L==="showBinder"&&c){let[z,X]=b.plinthPosition(W,ae);c(Math.round(z),Math.round(X))}ve?.exit===1&&!$.done?Tt():$?.returningAt!==void 0&&!ve.strength&&J(),L==="revealPack"&&(B.length===1||pe)&&!we.size&&d&&(_e+=Math.min(V,.055),(M.matches||_e>=.3)&&d(0))}let Ft=m.signal;function Nt(D){let V=(L==="showInspect"&&Z?t:A).getBoundingClientRect();return[D.clientX-V.left,D.clientY-V.top]}function On(D,V){if(L==="showPack"){let Te=!w&&D>=0&&V>=0?b.packSeal(W,ae):null;zn()&&rd(Te,D,V)?A.style.cursor="grab":A.style.cursor=sd(Te,D,V)?"pointer":"";return}if(L==="revealPack"||L==="showArena"&&xe.preview){A.style.cursor=D>=0&&V>=0&&b.pick(D,V)>=0?"pointer":"";return}let $=b.hover?.(D,V)??-1;$!==$e&&($e=$,(L==="showBinder"||L==="showCarousel")&&$>=0&&l?.($))}function zn(){return n&&(i?.()??!0)}function fi(D,V){if(!w&&!zn())return;let $=b.packSeal(W,ae);if(!w){let X=rd($,D,V,I.lastX,I.lastY);if(!X)return;w={origin:X,pose:{progress:0,direction:0,strength:0,exit:0},lastMotion:performance.now()},A.style.cursor="grabbing",s?.()}let Te=w.pose;w.pose=m0(w.pose,w.origin,D,V,$);let{progress:ve}=w.pose,T=Te.direction&&w.pose.strength?ve-Te.progress:0,N=performance.now(),z=T*260/Math.max(8,N-w.lastMotion);r?.(z,ve),w.sounding=z>.02,w.lastMotion=N}async function hi(D){r?.(0,1),D.released=!0,D.releasedAt=performance.now(),D.unzipMs=340*(1-D.pose.progress),D.pose.direction||=1,A.style.cursor="",(!me||!ne)&&Tt();try{await n()}finally{if(w===D)if(!D.done&&!D.confirmedAt){let V=M.matches||!D.unzipMs?1:Kt(Pt((performance.now()-D.releasedAt)/D.unzipMs,0,1));D.pose.progress=Qt(D.pose.progress,1,V),D.pose.strength=Qt(D.pose.strength,1,V),D.released=!1,qn()}else J()}}function ui(D,V){let{id:$,max:Te}=I,{origin:ve,pose:T}=w,N=Te<=8&&!T.direction&&rd(ve.seal,D,V);I=null,A.hasPointerCapture($)&&A.releasePointerCapture($),zn()&&(N||T.strength>0&&T.progress===1)?hi(w):qn()}function qn(){r?.(0,0),A.style.cursor="",!w?.pose.strength||M.matches||!me||!ne?J():w.returningAt=performance.now()}function yn(){let D=I;D&&(I=null,A.hasPointerCapture(D.id)&&A.releasePointerCapture(D.id),D.sweeping&&p?.(!1),L==="showCarousel"&&b.selectCarousel(ee),L==="showPack"&&w&&!w.released&&qn())}function ys(D,V,$){let Te=V-D.lastX,ve=$-D.lastY,T=Math.max(1,Math.ceil(Math.hypot(Te,ve)/Math.max(12,W/30)));for(let N=1;N<=T;N++){let z=D.lastX+Te*N/T,X=D.lastY+ve*N/T;if(z<0||z>=W||X<P||X>=ae+P)continue;let U=b.pick(z,X);U>=0&&!we.has(U)&&d?.(U)&&(D.flipped=!0)}}function j(D){if(D.button!==0||I||w||fe)return;let[V,$]=Nt(D);$<P||$>=P+ae||(I={id:D.pointerId,x:V,y:$,lastX:V,lastY:$,max:0},L==="showInspect"&&(I.onInspectCard=b.pick(V,$)===0),A.setPointerCapture(D.pointerId),I.sweeping=L==="revealPack"&&!pe&&D.pointerType==="mouse",I.sweeping&&(p?.(!0),ys(I,V,$)),L==="showPack"&&(fi(V,$),I.packBody=!w&&sd(b.packSeal(W,ae),V,$)))}t.addEventListener("pointerdown",D=>{D.target===t&&A.classList.contains("inspection-viewport")&&j(D)},{signal:Ft});function Ae(){A.addEventListener("pointerdown",j,{signal:Ft}),A.addEventListener("pointermove",V=>{if(!I&&L==="showInspect")return;let[$,Te]=Nt(V);if(!I){On($,Te);return}if(I.id===V.pointerId){if(I.max=Math.max(I.max,Math.hypot($-I.x,Te-I.y)),I.sweeping)ys(I,$,Te);else if(L==="showPack")($!==I.lastX||Te!==I.lastY)&&fi($,Te),!w&&I.packBody&&I.max>6&&b.drag($-I.lastX,Te-I.lastY);else if(L==="showCarousel"){let ve=$-I.x;if(!M.matches&&Math.abs(ve)>Math.abs(Te-I.y)){let T=ve>0?ee===0:ee===B.length-1;b.dragCarousel(Pt(ve/(W*.42),-1,1)*(T?.45:1))}}else L==="revealPack"&&pe||b.drag($-I.lastX,Te-I.lastY);I.lastX=$,I.lastY=Te}},{signal:Ft}),A.addEventListener("pointerup",V=>{if(!I||V.pointerId!==I.id)return;let[$,Te]=Nt(V),ve=I;if(L==="showPack"&&($!==ve.lastX||Te!==ve.lastY)&&fi($,Te),L==="showPack"&&w){ve.max=Math.max(ve.max,Math.hypot($-ve.x,Te-ve.y)),ui($,Te);return}if(ve.sweeping&&(ys(ve,$,Te),p?.(!1)),I=null,A.hasPointerCapture(V.pointerId)&&A.releasePointerCapture(V.pointerId),L==="showPack"){ve.packBody&&Math.max(ve.max,Math.hypot($-ve.x,Te-ve.y))<=8&&sd(b.packSeal(W,ae),$,Te)&&(S=!S);return}if(ve.flipped)return;let T=Math.abs($-ve.x),N=Math.abs(Te-ve.y),z=T>=Math.max(30,W*.08)&&T>N*1.25;if(L==="showCarousel"){if(b.selectCarousel(ee),z){h?.($<ve.x?1:-1);return}}else if(L==="revealPack"&&pe&&z){u?.($<ve.x?1:-1);return}if(Math.max(ve.max,Math.hypot(T,N))<=10){if(L==="showInspect"){!fe&&!Je.size&&ve.onInspectCard&&b.pick($,Te)===0&&a?.(b.flip());return}let X=b.pick($,Te);X>=0?e?.(X):X===-2&&L==="showBinder"&&o?.()}},{signal:Ft}),A.addEventListener("pointerleave",()=>{w||On(-1,-1)},{signal:Ft});let D=V=>{I?.id===V.pointerId&&yn()};A.addEventListener("lostpointercapture",D,{signal:Ft}),A.addEventListener("pointercancel",D,{signal:Ft}),A.addEventListener("webglcontextlost",V=>{Ie||!C||(V.preventDefault(),yn(),Tt(),C=!1,Q=1/0,ge=2048,b.dispose(),ut(),b=lg(A,v,g),oe=null,be(),st(),Ae())},{signal:Ft})}Ae();let Be=t.closest("#game")??t;Be.addEventListener("pointermove",D=>{L!=="showInspect"||!b.hoverInspect||I||D.pointerType==="touch"||(D.buttons||D.target.closest("dialog[open]")?b.hoverInspect():b.hoverInspect(...Nt(D)))},{signal:Ft,passive:!0}),Be.addEventListener("pointerleave",()=>{L==="showInspect"&&b.hoverInspect?.()},{signal:Ft}),window.addEventListener("pointerup",D=>{if(D.target===A||I?.id!==D.pointerId||!w)return;let[V,$]=Nt(D);(V!==I.lastX||$!==I.lastY)&&fi(V,$),I.max=Math.max(I.max,Math.hypot(V-I.x,$-I.y)),ui(V,$)},{signal:Ft,capture:!0});let de=new ResizeObserver(()=>be());de.observe(t);let Re=new IntersectionObserver(D=>{me=D.some(V=>V.isIntersecting),me||We(),Fe=0,St()});Re.observe(t),M.addEventListener("change",()=>{if(x=-1,M.matches)for(let D of _.values())D.visible&&D.paint(0);St()},{signal:Ft}),document.addEventListener("visibilitychange",()=>{ne=!document.hidden,Fe=0,ne||We(),ne?St():(cancelAnimationFrame(Pe),Pe=0)},{signal:Ft}),be(),St();function it(D,V,$,Te=0,ve){if(Ie)return;if((L!==D||B!==V)&&(_e=0),(D!==L||L==="showPack"||D==="showInspect"&&Te)&&yn(),J(),S=!1,R=F=k=0,we.clear(),Je.clear(),D!==L&&(Fe=0),(D!=="showInspect"||D!==L||Te||B[0]?.id!==V[0]?.id||$===0)&&et(),D==="showInspect"){if(ze=[M.matches?1:$],Te&&!M.matches){let N,z,X=new Promise(te=>{N=te}),U=new Promise(te=>{z=te});fe={direction:Te,elapsed:null,centered:X,release:N,impact:U,strike:z}}}else if(D==="revealPack"){let N=D===L&&B.length===V.length&&B.every((z,X)=>z.id===V[X]?.id);for(let z of $)we.add(z);N||(ze=V.map((z,X)=>!M.matches&&!we.has(X)&&ir(z)&&z.foilRevealMode==="reversal"?0:1))}else ze=[];D!==L&&($e=-1),L=D;let T=D==="showCarousel"||D==="showArena";B=g.matches&&["showArena","showCarousel","revealPack"].includes(D)?V.map(N=>({...N,compactArtwork:T?"display":!0,previewUrl:void 0})):V,(D==="showPack"||D==="showShop")&&(ke=$),D==="showBinder"&&(Y=$),D==="showCarousel"&&(ee=$),ce=je=null,D==="showArena"&&(ye=[]),be(!1),ot(D,Te,ve),D==="showPack"&&tt(0),!C&&W>0&&ae>0&&!fe&&b.draw(W,ae,0,M.matches)}return{get renderer(){return C?"webgl":"canvas"},ready:()=>v.ready(),setCatalogOverlay(D,V=!1){se=D,Ue=V,Fe=0,St()},thumbnail(D,V,$){let Te=dn(D);if(D.mystery||Te===0||Te<3&&!D.isFoil)return v.sheet("front",D,V,void 0,$);let ve=fs(D.id),T=!1,N=v.sheet("front",D,V,()=>U(M.matches?0:performance.now()/1e3,!0),$),z=Wn(N.canvas.width,N.canvas.height),X=z.getContext("2d",{alpha:!1});X.scale(z.width/640,z.height/896);function U(he,Ee=!1){let Le=Te>=3||Eu(he,ve)>=0;!Le&&!T&&!Ee||(N.drawPaper(X,0,0,he),T=Le)}function te(){E.unobserve(z),_.delete(z),N.dispose()}return U(M.matches?0:performance.now()/1e3,!0),_.set(z,{visible:!1,paint:U,release:te}),E.observe(z),{canvas:z,snapshot:N.snapshot,dispose:te}},captureInspectionOrigin(D,V){b.captureInspectionOrigin(D,V)},showBinder:(D=[],V=0)=>it("showBinder",D,V),showCarousel:(D,V,$)=>it("showCarousel",D,V,$),selectCarousel(D){L==="showCarousel"&&(ee=D,b.selectCarousel(D))},prepareInspect(D){let V=C?"webgl":"canvas",$=C?dn(D)>=2?"layers":"webgl-front":"inspect-front",Te=v.sheet($,D,v.detailWidth);return{renderer:V,sheet:Te,ready:Te.ready?.()}},inspectionCentered(){return fe?.centered},inspectionImpact(){return fe?.impact},showInspect(D,V=1,$=!1,Te=0,ve){K=$,it("showInspect",[D],V,Te,ve)},setTilt(D,V){b.setTilt(D,V)},showPack(D=1,V=1,$=0,Te=!1){y=$,ue=Te,Ge=Array.isArray(V)?V.map(Number).filter(ve=>Number.isInteger(ve)&&ve>=1&&ve<=4).slice(0,4):Array(Pt(Math.trunc(Number(V)||1),1,5)-1).fill(D),it("showPack",[],D)},showShop:(D,V)=>it("showShop",V,D),openSeal(){if(!(L!=="showPack"||I||w||!zn()))return w={pose:{progress:0,direction:1,strength:0,exit:0}},hi(w)},tearPack(D){let V=w;return!V?.released||V.done?Promise.resolve():(V.rank=Math.max(0,...D.map(dn)),V.confirmedAt=performance.now(),new Promise($=>{V.resolve=$}))},clear(){et(),!Ie&&(yn(),J(),we.clear(),Je.clear(),L="",B=[],ye=[],ce=null,ze=[],$e=-1,(P||Z)&&be(!1),b.clear())},revealPack(D,V=[],$=!1,Te=V.at(-1)??0){pe=$,ee=Te??0,it("revealPack",D,V)},selectReveal(D){L!=="revealPack"||!pe||!we.has(D)||(ee=D,b.selectCarousel(D))},turnSlot(D,V=!1,$=!1){we.add(D),pe&&(ee=D),b.turnSlot(D,V,$)},location(D){return b.location(D)},revealFrame(D,V){V?Je.set(D,V):Je.delete(D),ze[D]=V?.sweep??1,b.revealFrame(D,V)},setFoilSweep(D,V){if(Ie||L!=="showInspect"&&L!=="revealPack"||!B[D]?.isFoil)return;let $=M.matches?1:Pt(V,0,1);ze[D]=$,b.setFoilSweep(D,$)},flip(){if(!fe){let D=b.flip();a?.(D)}},showArena(D,V={}){xe=!V.preview&&ha(V.mode)?{...V,relayFormation:ny(D)}:V,it("showArena",D)},setArenaCompact(D){L!=="showArena"||xe.compact===D||(xe={...xe,compact:D},be(!1),st())},attack(D,{duration:V,speed:$=1,onCastFrame:Te,onLaunch:ve,onImpact:T,onKnockoutRelease:N,onRelay:z,onComplete:X}){if(xe.compact){let Ne=t.getBoundingClientRect();(W!==Ne.width||ae!==Ne.height)&&be(!1)}let U=D.stop/$,te=D.awakening&&ey($,M.matches);V=te?.duration??V;let he=te?.contactTime??(D.ko?310/$:V*pn),Ee=te?.launchTime??he*ci/pn,Le=te||ty(D,$),He=te?0:Math.max(0,Le.release-Ee);te||(Le.prelude=He),ce={e:D,duration:V,stop:U,contactTime:he,launchTime:Ee,prelude:He,timing:Le,elapsed:-He,frame:$0(-He,V,U,Le,he),onCastFrame:Te,onLaunch:ve,impacted:!1,contact:!1,koReleased:!1,onImpact:T,onKnockoutRelease:N,onRelay:z,onComplete:X},b.attack(D,ce)},dispose(){if(et(),!Ie){Ie=!0,yn(),J(),m.abort(),cancelAnimationFrame(Pe),de.disconnect(),Re.disconnect();for(let D of _.values())D.release();E.disconnect(),b.dispose(),v.dispose(),A.remove()}}}}return t_(T4);})();

HoloStage.catalogPrintRevision="38e9d871eb5e1ee4cd81a98f4c7863e8b6d269d5f562f02210df536fb2d1ee3d";

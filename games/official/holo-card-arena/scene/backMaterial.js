import * as T from 'three'

import { ceramicOptics } from './urBackFinish.js'
import { opalOptics, UR_FRAME_FLOW_RATE } from './opalPearl.js'

const platinumEdge = `
${opalOptics}
float perimeterGlint(vec2 centered, float t) {
  float turns = atan(centered.y,centered.x+.000001)/6.2831853;
  return pow(abs(cos(6.2831853*(turns-t*.135))),19.);
}
`

const vertexShader = `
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
`

const fragmentShader = `
uniform sampler2D baseMap, backMaskMap;
uniform float uTime, uRarityLevel;
varying vec2 printUV, uTilt;
const float TAU = 6.28318530718;
#if BACK_LEVEL == 4
${platinumEdge}
#endif
const vec3 cyan = vec3(.008,.90,1.);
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
#if BACK_LEVEL == 4
${ceramicOptics}
#endif
#if BACK_LEVEL >= 3 && BACK_DETAIL == 1
float orbit(vec2 p, float radius, float ticks, float turn) {
  vec2 v = rot2D(turn)*p;
  float r = length(v), a = atan(v.y,v.x)/TAU;
  #if BACK_LEVEL == 4
  float teeth = band(a*ticks,.115);
#else
  float teeth = band(a*ticks,.17);
#endif
  float longTicks = band(a*ticks*.25,.073);
  float tick = teeth*lineAt(r-radius,.007 + .006*longTicks);
  float dashed = smoothstep(.22,.32,cos(a*TAU*12.))*lineAt(r-radius+.022,.0018);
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
  vec3 halfEye=normalize(normalize(vec3(uTilt,1.))+normalize(vec3(-.28,.38,1.)));
  vec3 color=ink;
#if BACK_LEVEL == 0
  color=ink*(.83+.14*halfEye.z)+silver*relief*.025;
#elif BACK_LEVEL == 1
  float sweep=exp(-abs(rake+.06)*29.);
  color=screenLight(ink,silver*(.045*metal+.38*sweep*(.15*brush+metal)+.12*relief));
#elif BACK_DETAIL == 0
#if BACK_LEVEL == 4
  float refGate=opalGate(uv,uTilt,uTime);
  vec3 dye=mix(silver,opalSpectrum(rake+.06*uTime),refGate);
  vec3 surface=mix(ceramicFinish(ink,uv,uTime),ink,max(m.a,smoothstep(.05,.24,metal)));
  color=mix(surface,dye*(.48+.52*ink),refGate*smoothstep(.14,.70,metal)*.88);
  color+=silver*m.g*traceLight(uv,uTime)*.22;
#else
  vec3 dye=uRarityLevel<2.5 ? cyan : gold;
  color=screenLight(ink,dye*(.03+.22*metal)*(.45+.55*cos(rake*12.+uTime*.5)));
#endif
#else
  float pulse=pow(1.-fract((.88-r)*2.15-uTime*.65),6.);
  float coreKeep=1.-logo;
#if BACK_LEVEL == 2
  // Track radius decreases monotonically from the four terminal banks to the core.
  color=screenLight(ink,cyan*m.g*(.12+1.45*pulse));
  color+=m.g*pulse*pulse*vec3(.64,1.25,1.36);
  float a=atan(q.x,q.y)/TAU;
  float sector=floor(a*6.+.5);
  float ignition=.5+.5*cos(TAU*(sector/6.-uTime*.32));
  float armour=metal*coreKeep*smoothstep(.21,.25,r)*(1.-smoothstep(.34,.38,r));
  color+=cyan*armour*(.12+.96*pow(ignition,4.))*(.27+relief);
  float hex=max(abs(q.x),dot(abs(q),vec2(.5,.866)));
  color+=cyan*(.73*lineAt(hex-.163,.0018)+.29*lineAt(hex-.178,.001));
  float scan=1.-fract(uTime/3.);
  float laser=exp(-abs(uv.y-scan)*111.);
  color+=cyan*(.018+.13*exp(-abs(rake)*11.))*brush + laser*(.24+.73*brush)*vec3(.36,.88,1.);
#elif BACK_LEVEL == 3
  vec2 space=q-uTilt*.045*vec2(1.,1.4);
  float lattice=max(lineAt(fract((space.x+space.y)*14.+.5)-.5,.024),lineAt(fract((space.x-space.y)*14.+.5)-.5,.024));
  float t=uTime, wave=fract(t/2.4);
  float ripple=exp(-abs(r-wave*.88)*95.)*smoothstep(0.,.12,wave)*(1.-smoothstep(.85,1.,wave));
  vec3 inset=vec3(.018,.006,.041)+violet*(.046*lattice+.26*exp(-length(space)*9.));
  inset+=vec3(.75,.61,1.)*stars(space,24.,37.,halfEye)*.86;
  vec2 dial=q-uTilt*.014;
  inset+=gold*orbit(dial,.213,64.,t*.24)+violet*.50*orbit(dial,.263,36.,-t*.10);
  color=mix(ink,inset,m.a*coreKeep*(1.-smoothstep(.10,.60,metal)));
  vec3 ice=facets(q,9.,5.,halfEye)+.47*facets(q,21.,46.,halfEye);
  color=screenLight(color,ice*m.b*coreKeep*(1.-.88*m.a));
  color+=gold*(.64*relief+.18*metal*exp(-abs(rake)*11.));
  color+=coreKeep*((violet+.11*gold)*ripple*(.18+1.23*metal+1.24*m.g)
                      + gold*stars(q,12.,9.,halfEye)*m.b*1.7);
  color+=m.g*(.12+.22*pulse)*vec3(.85,.24,.61);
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
  vec3 surface=mix(ceramicFinish(ink,uv,t),ink*(.99+.015*brush),smoothstep(.05,.24,metal));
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
  float chase=perimeterGlint(uv-.5,t);
  float border=lineAt(edge-.012,.0021);
  vec3 runner=opalSpectrum(bearing/TAU+.23*t+dot(uTilt,vec2(.6,-.4)));
  color=mix(color,mix(vec3(.95,.96,.98),runner,chase),border);
  color+=platinum*((.03+.11*refGate)*lineAt(edge-.020,.00065)+.048*relief);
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
  gl_FragColor=vec4(max(color,vec3(0.)),1.);
  #include <colorspace_fragment>
}
`

export function createBackMaskTexture(mask, anisotropy) {
  const texture = new T.DataTexture(mask.data, mask.width, mask.height, T.RGBAFormat)
  texture.flipY = true
  texture.minFilter = T.LinearMipmapLinearFilter
  texture.magFilter = T.LinearFilter
  texture.generateMipmaps = true
  texture.anisotropy = anisotropy
  texture.needsUpdate = true
  return texture
}

export function createBackMaterial(baseMap, mask, rank, time, fullDetail) {
  return new T.ShaderMaterial({
    name: 'CardBackHoloShader',
    defines: { BACK_LEVEL: rank, BACK_DETAIL: Number(fullDetail) },
    uniforms: { baseMap, backMaskMap:{value:mask}, uRarityLevel:{value:rank}, uTime:time },
    vertexShader, fragmentShader, toneMapped:false,
  })
}

// Both rolled lips use the registered face coordinates; the traveling back reflections continue onto the bevel.
export function addOpalToBevel(stock, time, width, height) {
  stock.onBeforeCompile = shader => {
    shader.uniforms.uBackTime=time
    shader.uniforms.uBackSize={value:new T.Vector2(width,height)}
    shader.vertexShader='varying vec2 vBackCoord; varying vec3 vBackView; uniform vec2 uBackSize;\n'+shader.vertexShader
    shader.vertexShader=shader.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
      vBackCoord=vec2(-position.x,position.y)/uBackSize;
      vec3 e=normalize(-modelViewMatrix[3].xyz);
      vBackView=vec3(-dot(e,normalize(modelViewMatrix[0].xyz)),dot(e,normalize(modelViewMatrix[1].xyz)),-dot(e,normalize(modelViewMatrix[2].xyz)));`)
    shader.fragmentShader=shader.fragmentShader.replace('#include <common>', `#include <common>
      varying vec2 vBackCoord; varying vec3 vBackView; uniform float uBackTime;
      ${platinumEdge}`)
    shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>', `
      float back=smoothstep(-.04,.30,vBackView.z);
      float edgeTime=uBackTime*mix(${UR_FRAME_FLOW_RATE},1.,back);
      vec2 breath=mix(vec2(.026*sin(edgeTime*.56),.018*sin(edgeTime*.41)),.025*vec2(sin(edgeTime*.58),sin(edgeTime*.43)),back);
      vec2 panel=mix(vBackCoord*vec2(-1.,1.),vBackCoord,back);
      vec2 tilt=mix(vBackView.xy*vec2(-1.,1.),vBackView.xy,back)+breath;
      float gate=mix(frontOpalGate(panel+.5,tilt,edgeTime),opalGate(panel+.5,tilt,edgeTime),back);
      vec3 hue=opalSpectrum(dot(panel+.5,vec2(1.79,1.16))+dot(tilt,vec2(1.21,-.78))+.12*sin(edgeTime*.57));
      float studio=dot(outgoingLight,vec3(.2126,.7152,.0722));
      vec3 silver=mix(vec3(.86,.88,.92),hue,gate*.94);
      outgoingLight=silver*(.72+.33*studio/(.84+studio))+
                    vec3(.12)*back*perimeterGlint(vBackCoord,uBackTime);
      #include <opaque_fragment>`)
  }
  stock.customProgramCacheKey=()=> 'ur-prism-bevel-v2'
}

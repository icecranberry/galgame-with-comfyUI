import * as T from 'three'

import { ceramicOptics, machiningOptics } from './urBackFinish.js'
import { opalOptics, UR_FRAME_FLOW_RATE } from './opalPearl.js'
import { kiraOptics } from './kiraFoil.js'
import { archiveFoilOptics } from './archiveFoil.js'
import { srBackOptics } from './srBackFinish.js'
import { editionMachiningOptics } from './editionBackFinish.js'

const platinumEdge = `
${opalOptics}
float perimeterGlint(vec2 centered, float t) {
  float turns = atan(centered.y,centered.x+.000001)/6.2831853;
  return pow(abs(cos(6.2831853*(turns-t*.135))),19.);
}
`

const titaniumFoilOptics = `
vec3 titaniumFoilHue(float angle) {
  vec3 spectral=.5+.5*cos(6.2831853*(angle+vec3(.0,.33,.67)));
  return mix(vec3(.72,.80,.94),spectral,.68);
}
`

const vertexShader = `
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
`

const fragmentShader = `
uniform sampler2D baseMap, backMaskMap;
uniform float uFoilCue;
#if BACK_DETAIL == 1
varying float vInspectionStrip;
uniform float uInspectionLight;
#endif
uniform float uTime, uRarityLevel;
varying vec2 printUV, uTilt;
${kiraOptics}
#if BACK_LEVEL == 1
${titaniumFoilOptics}
#endif
#if BACK_LEVEL == 0
${archiveFoilOptics}
#endif
const float TAU = 6.28318530718;
#if BACK_LEVEL == 4
${platinumEdge}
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
${srBackOptics}
#endif
#if BACK_LEVEL == 2 || BACK_LEVEL == 3
${editionMachiningOptics}
#endif
#if BACK_LEVEL == 4
${ceramicOptics}
${machiningOptics}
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

export function createBackMaterial(baseMap, mask, rank, time, fullDetail, machining) {
  return new T.ShaderMaterial({
    name: 'CardBackHoloShader',
    defines: { BACK_LEVEL: rank, BACK_DETAIL: Number(fullDetail) },
    uniforms: {
      baseMap, backMaskMap: { value: mask },
      ...(machining && { machiningMap: { value: machining } }),
      uRarityLevel: { value: rank }, uTime: time,
      uIsFoil: { value: 0 }, uFoilSweep: { value: 1 }, uFoilCue: { value: 0 },
      uInspectionLight: { value: 0 },
    },
    vertexShader, fragmentShader, toneMapped:false,
  })
}

// Both rolled lips use the registered face coordinates; the traveling back reflections continue onto the bevel.
export function finishBevel(stock, surface, rank, width, height) {
  stock.onBeforeCompile = shader => {
    shader.uniforms.uBackTime=surface.uTime
    shader.uniforms.uIsFoil=surface.uIsFoil
    shader.uniforms.uFoilSweep=surface.uFoilSweep
    shader.uniforms.uBackSize={value:new T.Vector2(width,height)}
    shader.vertexShader='varying vec2 vBackCoord; varying vec3 vBackView; uniform vec2 uBackSize;\n'+shader.vertexShader
    shader.vertexShader=shader.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
      vBackCoord=vec2(-position.x,position.y)/uBackSize;
      vec3 e=normalize(-modelViewMatrix[3].xyz);
      vBackView=vec3(-dot(e,normalize(modelViewMatrix[0].xyz)),dot(e,normalize(modelViewMatrix[1].xyz)),-dot(e,normalize(modelViewMatrix[2].xyz)));`)
    shader.fragmentShader=shader.fragmentShader.replace('#include <common>', `#include <common>
      varying vec2 vBackCoord; varying vec3 vBackView; uniform float uBackTime;
      #define KIRA_CLOCK uBackTime
      #define KIRA_UR ${Number(rank === 4)}
      ${kiraOptics}
      ${rank === 1 ? titaniumFoilOptics : ''}
      ${rank === 4 ? platinumEdge : ''}`)
    shader.fragmentShader=shader.fragmentShader.replace('#include <metalnessmap_fragment>', `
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
    `)
    shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>', `
      float back=smoothstep(-.04,.30,vBackView.z);
      float studio=dot(outgoingLight,vec3(.2126,.7152,.0722));
      #if KIRA_UR == 1
      float edgeTime=uBackTime*mix(${UR_FRAME_FLOW_RATE},1.,back);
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
      ${rank === 2 ? `
      vec2 rimUV=vBackCoord*vec2(1.,1.4);
      float cut=dot(rimUV,vec2(.83,.54))-dot(vBackView.xy,vec2(.72,-.34));
      float stripe=exp(-abs(cut)*14.);
      float tooling=cut*1450.;
      float brush=.5+.5*cos(tooling)*(1.-smoothstep(1.,3.14,fwidth(tooling)));
      outgoingLight=vec3(.93,.95,.98)*(.048+.26*studio/(.68+studio)+stripe*(.40+.14*brush));` : ''}
      vec2 panelUV=vec2(vBackCoord.x*mix(-1.,1.,back),vBackCoord.y)+.5;
      float phase=dot(panelUV,vec2(1.25,.78))+dot(vBackView.xy,vec2(1.2,-.74))+.08*sin(uBackTime*.83);
      float beam=pow(.5+.5*cos(phase*6.2831853),9.);
      vec3 mirror=mix(vec3(.77,.81,.90),kiraSpectrum(phase+.4),beam*.87)*(.56+.66*studio/(.39+studio));
      ${rank === 1 ? `
      vec3 titanium=mix(vec3(.71,.76,.83),titaniumFoilHue(vBackView.x),beam*.24);
      mirror=mix(mirror,titanium*(.70+.24*studio/(.39+studio)),back);
      rimSlash*=1.-back;` : ''}
      ${rank === 2 || rank === 3 ? 'rimSlash*=1.-back;' : ''}
      outgoingLight=mix(outgoingLight,mirror,rimCoat*.89)+kiraSlash(panelUV,rimSlash);
      ${rank === 2 || rank === 3 ? `
      float backLip=smoothstep(0.,.40,vBackView.z);
      float value=dot(outgoingLight,vec3(.2126,.7152,.0722));
      ${rank===2
        ? 'outgoingLight=mix(outgoingLight,vec3(value),backLip*(1.-rimCoat));'
        : `vec3 backSteel=mix(vec3(.012,.010,.018),vec3(.49,.45,.38),smoothstep(.10,1.2,value));
           outgoingLight=mix(outgoingLight,backSteel,backLip*(1.-rimCoat));
           // A long bevel can reflect the studio light along its entire length at grazing angles.
           // Keep that reflection on the metal, below the stage bloom threshold.
           outgoingLight/=max(1.,max3(outgoingLight));`}` : ''}
      #include <opaque_fragment>`)
  }
  stock.customProgramCacheKey=()=> 'card-kira-bevel-' + rank
}

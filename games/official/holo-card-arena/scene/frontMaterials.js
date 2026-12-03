import { diffractionFoil } from './diffractionFoil.js'
import { srBackground } from './srPressFoil.js'
import { ssrReliefFoil } from './ssrReliefFoil.js'
import { UR_SCENE_CROP, UR_SCENE_TRAVEL, UR_SUBJECT_BLEED, UR_SUBJECT_DEPTH, UR_SUBJECT_PARALLAX, UR_SUBJECT_TRAVEL } from './urRegistration.js'
import { UR_FRAME_FLOW_RATE } from './opalPearl.js'

// The view direction is projected onto the card's own axes, including parent transforms.
// A rotated card in the case consequently reflects light like the same card in inspection.
export const cardVertex = `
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
  breathTime *= ${UR_FRAME_FLOW_RATE};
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
  subjectProjection=uvPerDepth*${UR_SUBJECT_DEPTH};
  gl_Position=projectionMatrix*vec4(hit,1.);
#else
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
#endif
}
`

const helpers = `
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
`

export const standardFragment = helpers + `
uniform sampler2D face;
void main() {
  vec2 uv = printUV;
  vec3 color = texture2D(face, uv).rgb;
#if CARD_RANK == 1
  float diagonal = dot(uv, vec2(1.13, 0.64)) + dot(uTilt, vec2(0.68, -0.42));
  float band = stripe(diagonal * 0.93 - uTime * 0.076, 0.13);
  float edge = lineFalloff(0.006, 0.016, borderDistance(uv));
  color += vec3(0.48, 0.59, 0.69) * step(1.0, uRarityLevel) * edge * (0.17 + band * (0.23 + coating * 0.02));
#endif
  color += lipFlash(uv) * 0.16 * vec3(0.7, 0.8, 1.0);
  gl_FragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
  #include <colorspace_fragment>
}
`

export const fullArtFragment = helpers + `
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
${srBackground}
vec3 srInk(vec2 p) {
  vec3 background = screenprint(p);
  vec4 actor = decodeInk(texture2D(subject, p));
  vec2 light = lightDirection();
  float nearAlpha = texture2D(subject, clamp(p + light * vec2(0.005, 0.0036), 0.0, 1.0)).a;
  float softAlpha = texture2D(subject, clamp(p + light * vec2(0.014, 0.010), 0.0, 1.0)).a;
  float rim = actor.a * (1.0 - mix(nearAlpha, softAlpha, 0.32));
  actor.rgb += (1.0 - actor.rgb) * mix(vec3(1.0), accent, 0.55) * rim
             * (0.36 + 0.63 * length(uTilt)) * (1.0 + coating * 0.08);
  float edge = lineFalloff(0.001, 0.006, borderDistance(p));
  float sweep = stripe(dot(p, vec2(0.91,0.63)) - dot(uTilt,vec2(0.59,0.31)),0.16);
  vec3 metal = background + vec3(0.51,0.67,0.70) * edge * sweep * step(2.0, uRarityLevel);
  return mix(metal, actor.rgb, actor.a);
}
#endif

#if CARD_RANK == 3
${ssrReliefFoil}
#elif CARD_RANK == 4
${diffractionFoil}
#endif

#if CARD_RANK == 4
vec2 subjectUV() {
  // Every pass samples the same moving silhouette, including shadow and outer glints.
  vec2 shift=clamp(subjectProjection*${UR_SUBJECT_PARALLAX.toFixed(1)}+uTilt*${UR_SUBJECT_TRAVEL},-${UR_SUBJECT_BLEED},${UR_SUBJECT_BLEED});
  return (trimUV+shift+${UR_SUBJECT_BLEED})/(1.+2.*${UR_SUBJECT_BLEED});
}
vec4 urLayer(vec2 p) {
#if UR_LAYER == 0
  // Limit travel, not the sampled UV: an edge-on view never repeats the outer texel row.
  const float crop=${UR_SCENE_CROP}, bleed=(1.-crop)*.5;
  vec2 travel=clamp((p-trimUV)*crop-uTilt*${UR_SCENE_TRAVEL},-bleed,bleed);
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
#else
#if CARD_RANK == 2
  vec3 color = srInk(p);
#else
  vec3 color = ssrFace(p);
#endif
  color += lipFlash(p) * 0.38;
  vec4 labels = decodeInk(texture2D(hud, p));
  color = mix(color, labels.rgb, labels.a);
  gl_FragColor = vec4(max(color, vec3(0.0)), 1.0);
#endif
  #include <colorspace_fragment>
}
`

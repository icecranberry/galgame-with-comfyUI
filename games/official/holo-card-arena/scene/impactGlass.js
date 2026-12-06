import * as T from 'three'
import { opalOptics } from './opalPearl.js'

export function cutGlassMaterial(finish, phase) {
  return new T.ShaderMaterial({
    defines: { [finish]: 1 },
    uniforms: { alpha: { value: 1 }, phase },
    transparent: true, depthWrite: false, side: T.DoubleSide, forceSinglePass: true, toneMapped: false,
    vertexShader: `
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
      }`,
    fragmentShader: `
      varying vec3 cut, eye, facet;
      uniform float alpha, phase;
      #ifdef OPAL
        ${opalOptics}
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
      }`,
  })
}

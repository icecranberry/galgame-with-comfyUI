import * as T from 'three'
import { clamp, ease, mesh } from './materials.js'
import { classNames } from '../classes.mjs'
import { cardWidth, cardHeight } from './cardStockGeometry.js'

const ramp = t => ease(clamp(t, 0, 1))

// SR prints keep the portrait separate from the HUD. Borrow that live layer so
// a newly loaded character appears across the tiles on the same frame as the card.
export function silverFlipScreen(root, optics) {
  const cols = 7, rows = 9
  const pitchX = cardWidth/cols, pitchY = cardHeight/rows
  const cell = new T.BoxGeometry(pitchX*.966, pitchY*.967, .020)
  const coords = []
  for (let y=0; y<rows; y++) for (let x=0; x<cols; x++) coords.push(x,y)
  cell.setAttribute('cellIndex', new T.InstancedBufferAttribute(new Float32Array(coords),2))
  const progress = {value:0}, direction = {value:1}, portraitTint = {value:new T.Color()}
  const stamp = document.createElement('canvas')
  stamp.width = stamp.height = 96
  const mark = new T.CanvasTexture(stamp)
  const badgeLoader = new T.ImageLoader()
  let stampedClass
  mark.addEventListener('dispose', () => { stampedClass = null })
  const metal = new T.ShaderMaterial({
    uniforms: { portrait:optics.portrait, classStamp:{value:mark}, progress, direction, portraitTint, alpha:{value:1} },
    transparent:true, depthWrite:false, toneMapped:false,
    vertexShader: `
      attribute vec2 cellIndex;
      uniform float progress,direction;
      varying vec2 cellUv,filmUv;
      varying float face,light,amount;
      void main(){
        const vec2 counts=vec2(${cols}.,${rows}.);
        vec2 grid=cellIndex-.5*(counts-1.);
        vec2 timing=grid/(counts-1.)*vec2(8.,6.);
        float delay=abs(timing.x)*.024+abs(timing.y)*.008+max(-timing.x,0.)*.018;
        float unfold=smoothstep(-.23+delay,.17+delay,progress);
        float fold=smoothstep(.36+(timing.x+4.)*.044,.63+(timing.x+4.)*.044,progress);
        float angle=(1.-unfold)*2.25-fold*1.64;
        float co=cos(angle), si=sin(angle);
        vec3 local=position;
        local.yz=mat2(co,si,-si,co)*local.yz;
        local.xy+=grid*vec2(${pitchX},${pitchY});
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
      }`,
    fragmentShader: `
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
        vec2 badgeUv=(filmUv-vec2(.045,.055))/vec2(.20,${.20*cardWidth/cardHeight});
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
      }`,
  })
  const screen = new T.InstancedMesh(cell,metal,cols*rows)
  screen.frustumCulled = false
  root.add(screen)
  return (p, fade, turn, model) => {
    if (!model?.userData.surface?.accent) return
    const card = model.userData.card
    const classId = Object.hasOwn(classNames,card?.classId) ? card.classId : 'ex'
    if (stampedClass !== classId) {
      stampedClass = classId
      const ctx = stamp.getContext('2d')
      ctx.clearRect(0,0,96,96)
      ctx.fillStyle = 'white'
      ctx.font = 'bold 30px sans-serif'
      ctx.textAlign = 'center'
      ctx.fillText(classNames[classId],48,58)
      mark.needsUpdate = true
      badgeLoader.load('./assets/street/'+classId+'.png', image => {
        if (stampedClass !== classId) return
        const scale = 96/Math.max(image.width,image.height)
        const w=image.width*scale, h=image.height*scale
        ctx.clearRect(0,0,96,96)
        ctx.drawImage(image,(96-w)/2,(96-h)/2,w,h)
        mark.needsUpdate = true
      })
    }
    if (turn) direction.value=turn.direction
    progress.value=p
    portraitTint.value.copy(model.userData.surface.accent.value)
    const close=ramp((p-.36)/.64)
    // The print faces the viewer at the strike, then registers with the actual
    // card tilt as it settles. Keep just enough clearance for the hinged cells.
    const settle=turn?.flip ?? 1
    screen.position.set(.045*close,model.position.y,.17+.66*(1-settle))
    screen.rotation.set(model.rotation.x,(model.rotation.y-(turn?.yaw ?? 0))*direction.value,
                        model.rotation.z*direction.value)
  }
}

export function pearlPage(root) {
  const phase = {value:0}, cornerLight = {value:0}
  // Curl the free upper corner around a diagonal cylinder. The straight part
  // beyond the bend continues along its tangent, keeping the paper unstretched.
  const paper = mesh(root, new T.PlaneGeometry(1.53,2.15,44,52), new T.ShaderMaterial({
    uniforms:{phase,cornerLight,alpha:{value:1}}, transparent:true, depthWrite:false,
    side:T.DoubleSide, forceSinglePass:true, toneMapped:false,
    vertexShader:`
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
      }`,
    fragmentShader:`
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
      }`,
  }))
  let direction=1
  return (p, fade, turn, model) => {
    if (turn) direction=turn.direction
    if (model) {
      const {x,y,z}=model.rotation
      paper.rotation.set(x,y*direction,z*direction)
    }
    phase.value=p
    cornerLight.value=1-ramp(Math.abs(p)/.27)
  }
}

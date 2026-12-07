import * as T from 'three'
import { clamp, ease, mesh } from './materials.js'

const unit = value => clamp(value, 0, 1)
const vertex = `varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`

function lightSheet(root, width, height, phase, fragment) {
  return mesh(root, new T.PlaneGeometry(width, height), new T.ShaderMaterial({
    uniforms: { phase, alpha: { value: 1 } }, vertexShader: vertex,
    fragmentShader: `varying vec2 vUv;uniform float phase,alpha;void main(){${fragment}
      #include <colorspace_fragment>
    }`,
    transparent: true, depthWrite: false, side: T.DoubleSide, toneMapped: false,
  }))
}

// A closed, thick crystal with an offset crown: each triangle catches a different light.
function crystalGeometry() {
  const rim = [[0,.61,0],[.24,.15,0],[.15,-.40,0],[-.16,-.30,0],[-.23,.17,0]]
  const crown = [.035,.09,.16], back = [-.025,.04,-.11], vertices = []
  for (let i=0; i<rim.length; i++) {
    const a=rim[i], b=rim[(i+1)%rim.length]
    vertices.push(...a,...b,...crown,...b,...a,...back)
  }
  const geometry = new T.BufferGeometry()
  geometry.setAttribute('position', new T.Float32BufferAttribute(vertices,3))
  geometry.computeVertexNormals()
  return geometry
}

export function thunderSeal(root) {
  const phase = { value: 0 }
  const crystal = new T.ShaderMaterial({
    uniforms: { phase, alpha: { value: 1 } },
    vertexShader: `varying vec3 nEye,eye,point;void main(){
      vec4 p=modelViewMatrix*vec4(position,1.);
      nEye=normalMatrix*normal;eye=-p.xyz;point=position;
      gl_Position=projectionMatrix*p;
    }`,
    fragmentShader: `uniform float phase,alpha;varying vec3 nEye,eye,point;void main(){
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
    }`,
    transparent: true, depthWrite: false, side: T.DoubleSide, toneMapped: false,
  })
  const geometry=crystalGeometry(), edges=new T.EdgesGeometry(geometry,12)
  const edgeInk=new T.LineBasicMaterial({color:0xb8edff,opacity:.65,transparent:true,depthWrite:false,toneMapped:false})
  const pieces=[]
  for (let i=0; i<4; i++) {
    const sx=i%2 ? 1 : -1, sy=i<2 ? 1 : -1
    const group=new T.Group()
    root.add(group)
    mesh(group,geometry,crystal)
    group.add(new T.LineSegments(edges,edgeInk))
    pieces.push({group,sx,sy,index:i})
  }

  // A low, wide shock front leaves the portrait unobscured above and below it.
  const wave=lightSheet(root,5.8,1.8,phase,`
    vec2 p=(vUv-.5)*2.;float r=length(p);
    float t=max(phase,0.);
    float radius=.08+.84*(1.-pow(1.-clamp(t/.76,0.,1.),2.));
    float ring=exp(-pow((r-radius)/.023,2.));
    float haze=exp(-pow((r-radius)/.075,2.));
    float gate=step(0.,phase)*(1.-smoothstep(.42,.82,t));
    float side=.28+.72*abs(p.x)/max(r,.001);
    gl_FragColor=vec4(mix(vec3(.14,.36,.98),vec3(.76,.94,1.),ring),
      alpha*gate*side*(ring*.72+haze*.19));
  `)
  wave.position.z=-.12

  const arcs=[]
  for (let i=0; i<4; i++) {
    const arc=lightSheet(root,1.05,.23,phase,`
      float t=max(phase,0.);float x=vUv.x;
      float knot=floor(x*7.);float f=fract(x*7.);
      float a=sin(knot*9.7+${i+1}.0*4.1),b=sin((knot+1.)*9.7+${i+1}.0*4.1);
      float zig=mix(a,b,f)*.20*sin(x*3.14159);
      float d=abs(vUv.y-.5-zig);
      float aa=max(fwidth(d),.003);
      float core=1.-smoothstep(.012,.012+aa,d);
      float glow=exp(-d*28.);
      float gate=step(0.,phase)*(1.-smoothstep(.36,.66,t));
      float pulse=.55+.45*pow(sin(t*39.+${i+1}.0),2.);
      gl_FragColor=vec4(mix(vec3(.20,.42,1.),vec3(.88,.97,1.),core),
        alpha*gate*pulse*sin(x*3.14159)*(core*.9+glow*.30));
    `)
    arcs.push(arc)
  }
  return p => {
    phase.value=p
    const charge=ease(unit((p+.195)/.195))
    const launch=1-(1-unit(p))**3
    for (const {group,sx,sy,index} of pieces) {
      const spread=p<0 ? .19*(1-charge) : launch
      group.position.set(sx*(.31+spread*.99),sy*(.43+spread*.81),.20+launch*(.48+index*.035))
      group.rotation.set(sy*(.11+launch*.98),sx*(.15+launch*1.24),
        -sx*sy*(.62+launch*(.64+index*.09)))
      const arc=arcs[index]
      arc.position.set(sx*(.24+launch*.49),sy*(.29+launch*.43),.30)
      arc.rotation.z=Math.atan2(sy*.81,sx*.99)
      arc.scale.x=.54+launch*.56
    }
  }
}

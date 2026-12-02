import { Body, Box, ContactMaterial, Material, Quaternion, Vec3, World } from 'cannon-es';

// Face numbering matches RoundedBoxGeometry's +X,-X,+Y,-Y,+Z,-Z material groups.
import { faceValues } from './dieFaces.js';
const normals = [[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]].map(v=>new Vec3(...v));
function top(q) {
  let up=-Infinity,index=0;
  normals.forEach((n,i)=>{const dot=q.vmult(n).y;if(dot>up){up=dot;index=i;}});
  return {value:faceValues[index],up};
}
const pack = n=>Math.round(n*10000);

export function simulateDice({targets,charge=0}) {
  const world=new World({gravity:new Vec3(0,-22,0),allowSleep:true});
  const wood=new Material('waxed ash');
  world.addContactMaterial(new ContactMaterial(wood,wood,{friction:.45,restitution:.32}));
  function box(size,position,mass=0) {
    const body=new Body({mass,shape:new Box(new Vec3(...size)),position:new Vec3(...position),material:wood,
      angularDamping:.24,linearDamping:.12,sleepSpeedLimit:.11,sleepTimeLimit:.25});
    world.addBody(body);return body;
  }
  box([4.2,.25,2.7],[0,1.75,0]);
  for(const side of [-1,1]){
    box([.2,4,2.9],[side*4.35,4,0]);box([4.55,4,.2],[0,4,side*2.85]);
  }
  const bodies=Array.from({length:targets?.length || 1},(_,i)=>{
    const b=box([.5,.5,.5],[-2.3+1.55*i,4.9+.55*i,.45-i*.85],1);
    // Uniform initial orientation on the unit quaternion sphere.
    const u=Math.random(),a=Math.random()*2*Math.PI,v=Math.random()*2*Math.PI;
    b.quaternion.set(Math.sqrt(1-u)*Math.sin(a),Math.sqrt(1-u)*Math.cos(a),Math.sqrt(u)*Math.sin(v),Math.sqrt(u)*Math.cos(v));
    b.velocity.set(2+Math.random()*2+charge*2,.5+charge,Math.random()*2-1);
    b.angularVelocity.set(4+Math.random()*9,3+Math.random()*8,6+Math.random()*8);return b;
  });
  const frames=[];
  const capture=()=>bodies.flatMap(b=>[b.position.x,b.position.y,b.position.z,b.quaternion.x,b.quaternion.y,b.quaternion.z,b.quaternion.w]);
  let settled=false;
  try {
    for(let tick=0;tick<1440;tick++) {
      if(tick%4===0)frames.push(capture()); // simulate at 120 Hz, retain 30 Hz for playback
      if(bodies.every(b=>b.sleepState===Body.SLEEPING)) {
        const cocked=bodies.filter(b=>top(b.quaternion).up<.96);
        if(!cocked.length){settled=true;break;}
        for(const b of cocked){b.wakeUp();b.velocity.y=2;b.angularVelocity.set(3,1,-2);}
      }
      world.step(1/120);
    }
    if(!settled)throw Object.assign(Error('木骰靠在围栏上了，请再摇一次'),{status:409});
    frames.push(capture());
    const values=bodies.map(b=>top(b.quaternion).value);
    for(const [i,target] of (targets || []).entries()) {
      // A cube symmetry fixes the chosen face in the starting frame and preserves
      // every contact and moment of inertia throughout the simulated trajectory.
      const rotation=new Quaternion().setFromVectors(normals[faceValues.indexOf(target)],normals[faceValues.indexOf(values[i])]);
      const q=new Quaternion();
      const j=i*7+3;
      for(const f of frames){q.set(f[j],f[j+1],f[j+2],f[j+3]);q.mult(rotation,q);f[j]=q.x;f[j+1]=q.y;f[j+2]=q.z;f[j+3]=q.w;}
      values[i]=top(q).value;
    }
    return {values,frames:frames.map(frame=>frame.map(pack))};
  } finally { for(const body of [...world.bodies])world.removeBody(body); }
}

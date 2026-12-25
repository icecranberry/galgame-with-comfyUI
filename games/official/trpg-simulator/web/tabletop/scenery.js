// Authored in illustration space. These effects sit below tabletop vision and
// never create rules-level light sources, wall openings or discoveries.
const tau = 2*Math.PI;
const wrap = (v,n) => ((v%n)+n)%n;
const noise = n => wrap(Math.sin(n*78.233)*43271.7,1);

export function paintSet(c, art, width, height, seconds, map = false) {
  const t = seconds ?? 0;
  const cover = Math.max(width/384,height/240);
  c.save();
  c.translate(width/2,height/2);
  c.scale(map ? width/384 : cover, map ? height/240 : cover);
  c.translate(-192,-120);
  c.globalCompositeOperation = 'screen';
  const flame = .66+.09*Math.sin(t*7)+.07*Math.sin(t*13.4);
  const pulse = .5+.5*Math.sin(t*2.6);
  function halo(x,y,r,color,a,aspect=1) {
    c.save();
    c.translate(x,y);
    c.scale(1,aspect);
    c.globalAlpha = a;
    const g = c.createRadialGradient(0,0,0,0,0,r);
    g.addColorStop(0,color);
    g.addColorStop(.38,color+'83');
    g.addColorStop(1,color+'00');
    c.fillStyle = g;
    c.fillRect(-r,-r,2*r,2*r);
    c.restore();
  }
  function haze(y,color,amount) {
    for (let i=0;i<10;i++) {
      halo(wrap(i*136.7+t*(6+noise(i)*10),640)-128,y+24*Math.sin(i*4+t*.3),125,color,amount,.36);
    }
  }
  function drift(x,y,w,h,color,velocity=8) {
    for (let i=1;i<=40;i++) {
      const z = noise(i);
      const p = wrap(noise(i*3)+t*velocity*(.4+z)/h,1);
      c.globalAlpha = Math.sin(p*Math.PI)*(.35+.6*z);
      c.fillStyle = color;
      c.beginPath();
      c.arc(x+w*noise(i+49)+5*Math.sin(t+i),y+h*(1-p),.3+z*.66,0,tau);
      c.fill();
    }
    c.globalAlpha = 1;
  }
  function crt(x,y,w,h) {
    c.save();
    c.beginPath(); c.rect(x,y,w,h); c.clip();
    c.fillStyle = '#71ffef';
    for(let i=0;i<h;i+=1.6) {
      c.globalAlpha = .09+noise(i+Math.floor(t*10))*.18;
      c.fillRect(x,y+i,w,.5);
    }
    c.globalAlpha = .4;
    c.fillRect(x,y+wrap(t*12,h+4)-3,w,2);
    c.restore();
    halo(x+w/2,y+h/2,w*1.2,'#66faff',.18+.08*pulse);
  }
  function solid(draw) {
    c.save();
    c.globalCompositeOperation = 'source-over';
    draw();
    c.restore();
  }
  function box(x,y,w,h,color,r=1) {
    c.fillStyle = color;
    c.beginPath();
    c.roundRect(x,y,w,h,r);
    c.fill();
  }
  function ring(x,y,rx,ry,color,stroke=1) {
    c.strokeStyle = color;
    c.lineWidth = stroke;
    c.beginPath();
    c.ellipse(x,y,rx,ry,0,0,tau);
    c.stroke();
  }
  switch (art) {
    case 's1_dining_hall':
      halo(125,77,86,'#ffb135',flame);
      halo(304,82,39,'#ff9424',flame);
      drift(75,80,95,91,'#ffdf87');
      for (let i=0;i<8;i++) {
        const p = wrap(t*.41+i/8,1);
        halo(279+5*Math.sin(p*5+i),133-p*46,5+10*p,'#fff5d8',.17*(1-p),1.6);
      }
      break;
    case 's2_attic_corridor':
      halo(192,136,59,'#ff8526',flame);
      halo(192,178,20,'#ff7626',.24+.14*pulse,2.4);
      drift(155,80,77,113,'#ffd084');
      break;
    case 's3_backyard_shrine':
      haze(161,'#a4e1df',.22);
      for (const x of [158,224]) halo(x,188,25,'#ffc254',flame);
      halo(192,166,34,'#ff6530',.3+.35*pulse);
      break;
    case 's1_studio_room':
      solid(() => {
        for (let i=0;i<4;i++) {
          c.save();
          c.translate(147+i*43,151+3*i);
          c.scale(.76+.07*i,.76+.07*i);
          box(-9,-2,18,4,'#08141d',2);
          box(-1,-18,2,17,'#183139');
          box(-5,-33,10,19,'#091619',5);
          for (let j=0;j<5;j++) box(-4,-29+j*2,8,.7,'#477278');
          box(-3,-17,6,1,'#ff5436');
          c.restore();
        }
      });
      crt(190,84,77,29); crt(302,133,29,22);
      halo(83,178,77,'#b5ffaf',.15+.05*pulse);
      break;
    case 's2_control_room':
      solid(() => {
        box(55,120,58,37,'#172d39');
        for(const x of [71,97]) {
          ring(x,136,11,11,'#62868f',1.5);
          ring(x,136,6,6,'#06121b',7);
          c.save(); c.translate(x,136); c.rotate(t*1.3);
          for (let i=0;i<3;i++) { c.rotate(tau/3); box(-1,0,2,10,'#547584'); }
          c.restore();
        }
        box(75,150,18,5,'#b7cac1');
        c.font = '4px monospace'; c.fillStyle = '#213040'; c.fillText('404',80,154);
        box(235,152,43,3,'#05181a');
        box(239,154,35,17,'#a3b9b3');
        for(let i=0;i<6;i++) box(242,156+2*i,12+noise(i)*15,.7,'#4a696f');
      });
      crt(233,122,46,29);
      for(let i=0;i<10;i++) {
        c.fillStyle='#63efde';
        c.fillRect(149+i*7,155,3,-2-9*noise(i+Math.floor(t*8)));
      }
      break;
    case 's3_rooftop_tower':
      solid(() => {
        box(145,126,26,25,'#071a26');
        box(145,126,24,23,'#244453');
        box(145,126,24,1,'#60828a');
        for(let j=0;j<4;j++) box(148,129+2*j,10,.7,'#0a1922');
        box(164,131,2,2,'#ff404a');
      });
      haze(120,'#438a9d',.19);
      halo(124,99,78,'#ff1748',.17+.75*pulse**4);
      halo(123,21,18,'#ff193b',pulse**4);
      break;
    case 's1_store_front':
      solid(() => {
        box(158,37,65,16,'#030c0c',2);
        c.fillStyle='#8dffcd';
        c.font='bold 11px monospace';
        c.fillText('19:45:00',164,49);
      });
      halo(192,20,127,'#62ffbf',.32+.08*pulse,.3);
      c.save();
      c.beginPath(); c.rect(97,80,187,77); c.clip();
      haze(137,'#dde8f5',.23);
      c.restore();
      break;
    case 's2_back_storage':
      crt(316,101,68,74);
      solid(() => {
        box(348,101,2,74,'#091827');
        box(316,137,68,2,'#091827');
        box(350,139,34,36,'#100e26');
        for (let i=0;i<40;i++) {
          const a = t*.22+i*.8, r = Math.sqrt(i)*2.6;
          box(367+r*Math.cos(a),157+r*Math.sin(a),.85,.85,'#eae0ff');
        }
      });
      halo(245,74,68,'#bcf6da',.18+.05*Math.sin(t*9));
      break;
    case 's3_phone_booth':
      haze(181,'#b6edef',.25);
      halo(185,19,43,'#ffe69e',flame);
      solid(() => {
        c.translate(184,92); c.rotate(Math.sin(t*2)*.15);
        box(-.6,0,1.2,42,'#151821');
        c.translate(0,42); c.rotate(.9);
        box(-12,-2,24,4,'#13232b');
        for (const x of [-12,7]) box(x,-3,5,8,'#101f27');
        box(-9,-2,17,.6,'#abbac0');
      });
      break;
    case 's1_living_room':
      crt(297,118,27,21);
      for (let i=0;i<13;i++) {
        const p = wrap(t*.17+i/13,1);
        halo(157+Math.sin(i+t)*p*70,174-p*72,24+p*21,'#ab53ff',.31*(1-p));
      }
      break;
    case 's2_basement_chaos':
      halo(193,204,139,'#aa40fd',.3+.3*pulse,.25);
      for (let i=0;i<2;i++) {
        const p = wrap(t*.42+i*.5,1);
        ring(195,205,74+p*56,11+p*11,'#ffd1ff',1-p);
      }
      drift(80,72,211,132,'#fcd5ff',23);
      break;
    case 's1_banquet_hall':
      for (const [x,y,r] of [[175,18,75],[276,35,52],[342,54,33]]) {
        halo(x,y,r,'#ffbd63',.22+.09*Math.sin(t*2+x));
      }
      for (const [i,x,y] of [[0,109,155],[1,207,145],[2,46,135],[3,298,129],[4,361,187]]) {
        const glint = (.5+.5*Math.sin(t*1.1+i*1.7))**8;
        halo(x,y,15,'#ffefbb',glint,.13);
        halo(x,y,2,'#ffffff',glint,4);
      }
      break;
    case 's2_ship_kitchen':
      halo(193,128,53,'#ad36ff',.2+.5*pulse);
      drift(173,69,38,75,'#ef98ff',12);
      break;
    case 's1_control_bridge':
      halo(192,40,91,'#ff1809',.14+.79*pulse**3);
      solid(() => {
        box(156,149,69,50,'#002314dd');
        c.translate(190,174);
        for (let i=1;i<=3;i++) ring(0,0,i*7,i*7,'#4eef8170',.5);
        const a = wrap(t*1.6,tau);
        for (let i=0;i<32;i++) {
          c.globalAlpha = (32-i)/80;
          c.beginPath(); c.moveTo(0,0); c.arc(0,0,21,a-i*.035-.04,a-i*.035);
          c.fillStyle='#34ff84'; c.fill();
        }
        c.globalAlpha = 1;
        for (const bearing of [1.6,3.9,5.7]) {
          const r = 13+4*Math.cos(t*.5+bearing);
          halo(Math.cos(bearing)*r,Math.sin(bearing)*r,4,'#84ff96',.4+.6*Math.exp(-wrap(a-bearing,tau)));
        }
      });
      break;
    case 's2_engine_flood':
      halo(217,127,72,'#009dff',.18+.15*pulse);
      for (let i=0;i<27;i++) {
        const p = wrap(i/27+t*.14,1);
        halo(204+Math.sin(t*4+i)*17,145+p*p*96,29+p*26,'#43bbff',.48*(1-p),.035);
      }
      break;
    case 's3_escape_pod':
      halo(202,106,98,'#ff720c',.29+.3*pulse);
      for (let i=0;i<75;i++) {
        const p = wrap(noise(i)+t*(.65+noise(i+42)),1);
        const x = 203-p*104+(noise(i+27)-.5)*(13+p*40);
        const y = 157+82*p*p-13*Math.sin(p*Math.PI);
        c.globalAlpha = Math.sin(p*Math.PI);
        box(x,y,1,1+p*3,'#ccfbff');
      }
      break;
  }
  c.restore();
}

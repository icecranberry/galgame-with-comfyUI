// Public scenery only. No collision, detection, clues or scenario actions.
const tau = Math.PI * 2;
function plate(c, color, x, y, w, h, r = 0) {
  c.fillStyle = color;
  if (!r) return c.fillRect(x, y, w, h);
  c.beginPath();
  c.roundRect(x, y, w, h, r);
  c.fill();
}
function ramp(c, y, h, ...colors) {
  const g = c.createLinearGradient(0, y, 0, y + h);
  colors.forEach((color, i) => g.addColorStop(i / (colors.length - 1), color));
  return g;
}
function bloom(c, x, y, w, h, color) {
  c.save();
  c.translate(x,y);
  c.scale(w,h);
  const g = c.createRadialGradient(0,0,0,0,0,1);
  g.addColorStop(0, color);
  g.addColorStop(1, color.slice(0,7) + '00');
  plate(c, g, -1,-1,2,2);
  c.restore();
}
function glass(c,x,y,w,h,tint) {
  plate(c,'#869c9970',x-12,y-11,w+24,h+28,30);
  plate(c,'#10161e',x-9,y-9,w+18,h+20,27);
  plate(c,ramp(c,y,h,'#030b15', tint,'#051322'),x,y,w,h,20);
  plate(c,'#8fc4d329',x+18,y+14,w-36,5,3);
  c.fillStyle = '#d6ebff0b';
  c.beginPath();
  for (const [u,v] of [[.05,.94],[.34,.06],[.58,.06],[.29,.94]]) c.lineTo(x+w*u, y+h*v);
  c.fill();
}
function carriage(c) {
  plate(c,ramp(c,0,1000,'#182d39','#536566','#3c4e51','#1f303c','#070e1c'),0,0,1600,1000);
  for (const x of [60,580,1100]) {
    glass(c,x,103,440,192,'#122338');
    plate(c,'#20323a',x-15,42,470,24,5);
    plate(c,'#cefaff',x+4,48,432,9,4);
    bloom(c,x+220,58,296,115,'#95eeff88');
    for (let i = 0; i < 4; i++) {
      const u = x + i * 112;
      plate(c,'#0e1924',u-3,323,116,160,14);
      plate(c,ramp(c,328,95,'#99514b','#6a3137','#41202e'),u,326,109,103,12);
      plate(c,ramp(c,430,44,'#9f594b','#51222b'),u,430,109,42,8);
      for(let j = 0;j<4;j++) plate(c,'#42202a7d',u+22+21*j,340,3,78);
      plate(c,'#ffcf9f57',u+8,329,93,2);
    }
    plate(c,'#0c1824',x-4,473,454,22,4);
    bloom(c,x+220,502,232,50,'#0b1426e6');
    for (const u of [x+46,x+338]) {
      plate(c,'#151f2b',u,60,7,68);
      c.strokeStyle='#bd9d76';
      c.lineWidth=8;
      c.beginPath();
      c.arc(u+3,144,19,0,tau);
      c.stroke();
    }
    for (let i = 0; i < 4; i++) {
      const u=x+112*i;
      plate(c,'#0b1521',u-1,791,112,196,11);
      plate(c,ramp(c,794,188,'#693239','#301a2c','#0c1521'),u+2,794,105,188,9);
      plate(c,'#a66457',u+7,801,95,5,2);
    }
  }
  for (let i=0;i<13;i++) plate(c,'#0a172857',i*128,495,3,288);
  for (const y of [517,753]) plate(c,'#e8bf754c',0,y,1600,3);
  for (const x of [19,540,1060,1580]) {
    plate(c,'#152331',x-9,0,21,493);
    plate(c,'#9aaca7',x-6,0,6,485);
  }
  // A cup, a ticket and the long reflection of the carriage lamp.
  bloom(c,886,421,155,160,'#ffbb6563');
  plate(c,'#dfba84',831,439,58,21,3);
  plate(c,'#8a5540',837,447,43,3);
  plate(c,'#dab890',902,407,33,47,6);
  plate(c,'#8f3d2f',902,425,33,14);
  plate(c,'#fff3d3',898,402,41,8,3);
  bloom(c,795,626,636,145,'#aac4af31');
}
function cab(c) {
  plate(c,ramp(c,0,1000,'#040e19','#35484b','#172932','#050d1a'),0,0,1600,1000);
  for (let i=0;i<23;i++) {
    const x = 10+i*72;
    plate(c,'#07111f77',x,0,18,1000);
    plate(c,'#9bc2c442',x+18,0,3,1000);
  }
  for (const x of [360,1175]) {
    plate(c,'#132632',x,0,66,780);
    plate(c,'#eacc98',x+25,110,8,466);
    bloom(c,x+29,350,90,430,'#ffba5e69');
  }
  plate(c,'#0b1721',502,22,596,757,36);
  plate(c,ramp(c,34,718,'#445957','#243d43','#13222f'),522,38,556,725,24);
  glass(c,581,142,438,282,'#357e65');
  bloom(c,790,360,254,112,'#81ffc683');
  plate(c,'#10212a',670,70,260,40,4);
  c.font='bold 24px serif';
  c.fillStyle='#ffd28d';
  c.fillText('驾 驶 室   /   禁 入',703,99,194);
  plate(c,'#050d15',993,479,43,137,8);
  plate(c,'#a2bdb6',1004,492,16,109,7);
  plate(c,'#14212b',1111,266,91,186,12);
  for(let i=0;i<8;i++) plate(c,'#030c14',1124,289+i*10,65,5);
  plate(c,'#476054',1125,383,63,28);
  plate(c,'#92ffd2',1131,391,14,9);
  for(let i=0;i<13;i++) plate(c,'#8db9b43b',534+i*43,745,22,6);
}
function platform(c) {
  plate(c,ramp(c,0,1000,'#050e1b','#273e4c','#5f5849','#29383d','#0a1622'),0,0,1600,1000);
  for(let i=0;i<23;i++) plate(c,'#0a1d3260',i*74,75,3,770);
  for(let y=76;y<808;y+=54) plate(c,'#0a1d3254',0,y,1600,3);
  for(const x of [200,800,1400]) {
    plate(c,'#102128',x-179,64,358,34,6);
    plate(c,'#ffedbc',x-161,74,322,11,5);
    bloom(c,x,105,340,190,'#ffda8f81');
    bloom(c,x,561,94,263,'#efc89239');
  }
  for(const x of [470,1130]) {
    plate(c,'#0a1824',x-58,0,116,400);
    plate(c,'#30454c',x-49,0,45,387);
    plate(c,'#142332',x-69,348,138,63);
  }
  plate(c,'#0e1721',578,183,444,132,8);
  plate(c,'#dfc698',585,190,430,118,5);
  c.font='bold 50px serif';
  c.fillStyle='#21323b';
  c.fillText('终 点  站',753,263,228);
  for(let i=0;i<16;i++) plate(c,'#111c22e6',596+(i*13)%41,208+5*i,163+(i*47)%78,9,4);
  plate(c,'#be9047',0,746,1600,15);
  plate(c,'#09121e',0,811,1600,189);
  for(const y of [846,963]) plate(c,'#61727a',0,y,1600,9);
}
const sets = { carriage, cab, platform };
let cached;
export function midnightSet(scene) {
  if (scene?.setting !== 'midnight') return;
  const setsById = { s1_carriage:'carriage', s2_driver_cab:'cab', s3_phantom_platform:'platform' };
  return Object.hasOwn(setsById, scene.id) ? setsById[scene.id] : undefined;
}
export function paintMidnight(c, set, width, height, seconds, map = false) {
  if (!Object.hasOwn(sets, set)) return;
  if (cached?.set !== set) {
    const image = document.createElement('canvas');
    image.width = 1600;
    image.height = 1000;
    sets[set](image.getContext('2d'));
    cached = { set, image };
  }
  c.save();
  const scale = Math.max(width / 1600,height / 1000);
  if (map) c.scale(width / 1600,height / 1000);
  else {
    c.translate((width - 1600*scale)/2,(height - 1000*scale)/2);
    c.scale(scale,scale);
  }
  c.drawImage(cached.image,0,0);
  if (set === 'carriage') {
    const x = seconds == null ? 795 : 1620 - ((seconds + 1.45) % 30) * 360;
    if (x > -150) {
      c.beginPath();
      for (const u of [60,580,1100]) c.roundRect(u,103,440,192,20);
      c.clip();
      bloom(c,x,220,251,188,'#ee252c85');
      bloom(c,x,220,122,11,'#fe6155c9');
      plate(c,'#ffd7a4',x-13,213,26,14,7);
    }
  } else if (set === 'cab') {
    bloom(c,1139,396,64,64,seconds == null || Math.sin(seconds*4)>0 ? '#6fffc47a' : '#6fffc428');
  } else {
    bloom(c,800,83,484,402,seconds == null || Math.sin(seconds*1.7)<.9 ? '#ffdd884f' : '#ffdd8819');
  }
  c.restore();
}

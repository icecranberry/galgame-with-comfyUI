// The painted skyline and train car are cached locally. Only water, lights,
// passing carriages and the far stars need to move on the last platform.
const tau = Math.PI * 2;
const noise = i => Math.sin(i * 41.19) * 8271.7 - Math.floor(Math.sin(i * 41.19) * 8271.7);
function layer(w, h, draw) {
  const image = document.createElement('canvas');
  image.width = w;
  image.height = h;
  draw(image.getContext('2d'));
  return image;
}
function rect(c, color, ...box) {
  c.fillStyle = color;
  c.fillRect(...box);
}
function gradient(c, y, h, colors) {
  const g = c.createLinearGradient(0, y, 0, y + h);
  colors.forEach((color, i) => g.addColorStop(i / (colors.length - 1), color));
  return g;
}
function haze(c, x, y, radius, color) {
  const g = c.createRadialGradient(x, y, 0, x, y, radius);
  g.addColorStop(0, color);
  g.addColorStop(1, color.slice(0, 7) + '00');
  rect(c, g, x-radius, y-radius, radius*2, radius*2);
}
function disc(c, color, x, y, r) {
  c.fillStyle = color;
  c.beginPath();
  c.arc(x, y, r, 0, tau);
  c.fill();
}
function line(c, color, w, ...points) {
  c.strokeStyle = color;
  c.lineWidth = w;
  c.beginPath();
  for (let i = 0; i < points.length; i += 2) c.lineTo(points[i], points[i+1]);
  c.stroke();
}
function vista(c, night) {
  rect(c, gradient(c, 0, 410, night ? ['#091333','#213867','#266282','#65bec5','#ffcb98'] :
    ['#454b89','#ad85a2','#f69786','#ffbe83','#fff0b4']), 0, 0, 1600, 410);
  const y = night ? 170 : 286;
  haze(c, 1060, y, 355, night ? '#79edff61' : '#ffcf7ffc');
  disc(c, night ? '#edffff' : '#fffbd7', 1060, y, night ? 58 : 82);
  for (let i = 0; i < 53; i++) {
    const x = noise(i+91) * 1800 - 160, cy = 63 + noise(i) * 255;
    c.save();
    c.translate(x, cy);
    c.scale(1, .035 + noise(i+7) * .045);
    haze(c, 0, 0, 60 + noise(i+19) * 340, night ? '#94d2ff38' : '#fff0ce78');
    c.restore();
  }
  for (let j = 0; j < 3; j++) {
    c.beginPath();
    c.moveTo(0, 410);
    for (let x = 0; x <= 1600; x += 8) {
      const ridge = Math.sin(x/117 + j) * 26 + Math.cos(x/34) * 9 + 10 * noise(x+j);
      c.lineTo(x, 348 + 26*j - Math.abs(x-1060) * .14 / (1+j) + ridge);
    }
    c.lineTo(1600, 410);
    c.fillStyle = (night ? ['#345b788a','#274861','#15304a'] : ['#b0738999','#825470','#453d61'])[j];
    c.fill();
  }
  for (let i = 0; i < 125; i++) {
    const x = i * 13, h = 7 + noise(i) * 50 * Math.abs(x - 1050) / 1050;
    rect(c, night ? '#152e49' : '#393751', x, 411-h, 16, h);
    if (i % 3) rect(c, '#ffde9c', x+2, 415-h, 5, 2);
  }
  rect(c, gradient(c, 410, 155, night ? ['#477991','#1d435e','#102539'] : ['#ef9a80','#8e647e','#343851']), 0,410,1600,155);
  for (let i = 0; i < 850; i++) rect(c, i%2 ? '#ffeacf2e' : '#090e2429', noise(i+39)*1600, 411+noise(i)*152, 5+noise(i+80)*48, 1.6);
  rect(c, '#0b1c2a', 0,565,1600,79);
  for (let x = 0; x < 1600; x += 36) rect(c, '#344553', x,570,12,74);
  for (const top of [576,618]) {
    rect(c, '#09131f', 0,top,1600,12);
    rect(c, '#a29686', 0,top,1600,3);
  }
  rect(c, gradient(c, 638, 262, ['#4a5362','#2d3849','#0e1a2a']), 0,638,1600,262);
  for (let x = 0; x <= 1600; x += 100) rect(c, '#10162770', x,638,2,262);
  for (let v = 640; v < 900; v += 65) rect(c, '#10162770', 0,v,1600,2);
  rect(c, '#ffdb86', 0,638,1600,6);
  for (let x = 0; x < 1600; x += 26) rect(c, '#ebb869ab', x,660,21,13);
}
function carriage(c) {
  rect(c, gradient(c, 0, 170, ['#73909c','#224656','#102d40','#315667']), 0,0,450,170);
  rect(c, '#ffcf89', 0,113,450,5);
  rect(c, '#101623', 0,149,450,15);
  rect(c, '#091629', 439,0,11,170);
  for (let i = 0; i < 5; i++) {
    const x = 15+i*86;
    rect(c, '#0d1e2a', x,23,70,76);
    rect(c, gradient(c, 28, 66, ['#fff9d0','#ffd384','#d08669']), x+5,28,60,66);
    rect(c, '#7c6352', x+5,42,60,3);
    if (i % 2) {
      disc(c, '#414155', x+32,71,11);
      rect(c, '#414155', x+18,82,31,12);
    }
    haze(c, x+34,54,81,'#ffd47650');
  }
}
function foreground(c) {
  const iron = '#0a1a29';
  for (const x of [146,1454]) {
    rect(c, iron, x-13,0,26,795);
    rect(c, '#506170', x+9,0,4,795);
    rect(c, iron, x-23,735,46,62);
    for (const d of [-1,1]) line(c, iron,10,x,227,x+d*130,34);
    line(c, iron,8,x,254,x+78,254,x+78,286);
    rect(c, iron,x+52,276,52,84);
    rect(c, '#fff4b3',x+58,285,40,65);
    haze(c,x+78,318,155,'#ffc45a9b');
  }
  rect(c, iron,0,0,1600,44);
  for (let x=0; x<1600; x+=60) rect(c,'#162838',x,0,44,37);
  for (const x of [336,576]) rect(c, iron, x,44,7,63);
  rect(c, iron,289,99,337,94);
  rect(c, '#d6b382',294,104,327,84);
  rect(c, '#193448',297,107,321,78);
  c.fillStyle = '#ffebbd';
  c.font = 'bold 34px serif';
  c.textAlign = 'center';
  c.fillText('回 声 站  /  13',457,158,277);
  rect(c,iron,1314,40,8,86);
  disc(c, iron,1318,156,67);
  disc(c, '#f4e4bd',1318,156,59);
  for (let i=0;i<12;i++) disc(c,iron,1318+Math.sin(i*tau/12)*50,156+Math.cos(i*tau/12)*50,2);
  line(c,iron,5,1322,123,1318,156,1361,147);
  for (const x of [290,1180]) {
    for (const leg of [x+18,x+173]) rect(c, iron,leg,771,10,68);
    for (let i=0;i<4;i++) rect(c, i===3?'#c48b57':'#795442',x,741+i*17,198,13);
  }
}
let cached, arrival;
Hooks.on('canvasTearDown', () => { cached = arrival = undefined; });
export function paintCoast(c, night, seconds) {
  if (cached?.night !== night) cached = { night, sky: layer(1600,900,ctx=>vista(ctx,night)),
    car: layer(450,170,carriage), front: layer(1600,900,foreground) };
  if (seconds != null) arrival ??= seconds;
  const t = seconds == null ? 0 : seconds - arrival;
  c.drawImage(cached.sky,0,0);
  if (night) for (let i=0;i<122;i++) {
    c.globalAlpha = .55 + .38*Math.sin(i+t*1.6);
    disc(c,'#defaff',noise(i+98)*1600,noise(i)*275,noise(i+3)*1.8);
  }
  c.globalAlpha = 1;
  for (let i=0;i<72;i++) {
    const y = i*2;
    const x = 1050 + (noise(i+410)-.5)*(40+y*.94) + Math.sin(i*19+t*1.6)*12;
    rect(c,night?'#a5ebff90':'#fff2bbbe',x,413+y,12+noise(i+3)*68,1.9);
  }
  if (seconds != null) {
    const x = (t % 17)*395 - 1070;
    if (x > -120 && x < 4100) {
      for (let i=1;i<=5;i++) c.drawImage(cached.car,x-i*450,423);
      haze(c,x-24,535,245,'#ffdf9de8');
      rect(c,'#fffbd5',x-37,529,25,13);
    }
  }
  c.drawImage(cached.front,0,0);
}

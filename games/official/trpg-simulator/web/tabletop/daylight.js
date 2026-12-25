// World time is the only clock. Reversing time restores the same weather.
export function daylight(scene) {
  if (!scene?.flags?.linshe?.daylight) return null;
  const seconds=game.time.worldTime;
  const hour=((seconds%86400)+86400)%86400/3600;
  const daylight=Math.max(0,Math.min(1,.5+Math.sin((hour-6)*Math.PI/12)*1.35));
  const darkness=.78*(1-daylight*daylight*(3-2*daylight));
  const phase=hour<5?'深夜':hour<8?'黎明':hour<16?'白昼':hour<19?'黄昏':'夜晚';
  let weather=scene.weather || '';
  if (scene.flags.linshe.forecast) {
    const day=Math.floor(seconds/86400);
    const season=((day%4)+4)%4;
    weather=hour<5?'embers':hour<8?'mist':hour<14?'':hour<18?['rain','mist','','snow'][season]:hour<20?'mist':'embers';
  }
  return {darkness,phase,weather};
}

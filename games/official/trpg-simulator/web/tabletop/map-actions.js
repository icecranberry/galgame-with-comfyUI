import { Hooks } from './core.js';
import { doorCenter } from './vision.js';

// Use the same CSS-pixel rectangles for drawing and picking, at every zoom.
// Only public, currently visible actions are registered for the next tap.
const icons = {
  inspect: new Path2D('M4 10a6 6 0 1 0 12 0a6 6 0 1 0 -12 0 M14.5 14.5L20 20'),
  done: new Path2D('M4 12L10 18L20 6'),
  door: new Path2D('M3 21H21 M6 20V3H18V20 M13 12H14'),
  open: new Path2D('M3 21H9 M15 21H21 M6 20V3H18V20 M6 3L14 6V22L6 20 M11 13H12'),
  locked: new Path2D('M5 10H19V21H5Z M8 10V7a4 4 0 0 1 8 0V10 M12 14V17'),
};
const ink = '#15212a', gold = '#ffbd68', paper = '#fff8e8';
const noteFont = 'bold 14px system-ui';

function plaque(c, target, hot, down) {
  const { width:w, text, icon } = target;
  const color = icon==='done' || icon==='open' ? '#89e1c5' : gold;
  c.save();
  c.translate(-w/2,down ? 1 : hot ? -1 : 0);
  c.lineJoin=c.lineCap='round';
  c.fillStyle='#07111bc4';
  c.beginPath();
  c.roundRect(-1,-16,w+2,35,7);
  c.fill();
  c.fillStyle = hot ? down ? '#ed963f' : color : '#11212bf5';
  c.strokeStyle = hot ? paper : color;
  c.lineWidth = hot ? 2 : 1.3;
  c.beginPath();
  c.roundRect(0,-16,w,32,6);
  c.fill();
  c.stroke();
  c.fillStyle=hot ? ink : color;
  c.beginPath();
  c.roundRect(4,-12,24,24,4);
  c.fill();
  c.save();
  c.translate(6,-10);
  c.scale(.84,.84);
  c.strokeStyle=hot ? color : ink;
  c.lineWidth=2.4;
  c.stroke(icons[icon]);
  c.restore();
  c.textAlign='left';
  c.font=noteFont;
  c.fillStyle=hot ? ink : paper;
  c.fillText(text,35,5,w-45);
  c.restore();
}

function showObject(c, area, scale) {
  const w=area.width/2, h=area.height/2;
  const r=Math.min(12/scale,w/2,h/2);
  c.save();
  c.translate(area.x,area.y);
  c.strokeStyle=gold;
  c.fillStyle='#ffbd681a';
  c.fillRect(-w,-h,2*w,2*h);
  c.lineWidth=2/scale;
  c.beginPath();
  for (const x of [-1,1]) for (const y of [-1,1]) {
    c.moveTo((w-r)*x,h*y);
    c.lineTo(w*x,h*y);
    c.lineTo(w*x,(h-r)*y);
  }
  c.stroke();
  c.restore();
}

export class MapActions {
  targets = [];
  notes = new Map();
  constructor(view) { this.view=view; }
  sync(scene) {
    this.notes.clear();
    Hooks.callAll('getMapNoteActions',scene,this.notes);
  }
  feedback(key, pressed=false) {
    if (key===this.hot && pressed===this.pressed) return;
    this.hot=key;
    this.pressed=pressed;
    this.view.classList.toggle('over-action',!!key);
    canvas.requestPaint();
  }
  pick(point,scale) {
    // Prefer visible ink over the extra finger margin and artwork underneath.
    let margin,object;
    for (let i=this.targets.length-1;i>=0;i--) {
      const target=this.targets[i];
      const dx=Math.abs(target.x-point.x)*scale, dy=Math.abs(target.y-point.y)*scale;
      if (dx<=target.width/2 && dy<=target.height/2) return target;
      if (dx<=target.width/2+4 && dy<=22 && !target.actor) margin ??= target;
      const a=target.area;
      if (a && Math.abs(a.x-point.x)<=a.width/2 && Math.abs(a.y-point.y)<=a.height/2 &&
          canvas.visibility.testVisibility(point)) object ??= target;
    }
    return margin || object;
  }
  draw(c,scene,scale,label) {
    this.targets.length=0;
    const {visibility,tokens}=canvas;
    const selecting=canvas.tool==='select' && !canvas.spells.aim && !canvas.investigation.placing;
    if (!selecting && this.hot) this.feedback(null);
    const add = target => {
      if (!selecting) return label(target.text,target.x,target.y);
      c.save();
      c.font=noteFont;
      target.width=45+Math.min(130,Math.ceil(c.measureText(target.text).width));
      target.height=34;
      const hot=this.hot===target.key;
      if (hot && target.area) showObject(c,target.area,scale);
      const origin=target.y;
      // A character standing on a marker must still be selectable.
      for (const token of tokens.placeables) {
        if (!token.visible) continue;
        const center=token.displayCenter;
        const r=Math.min(token.w,token.h)*.43;
        if (Math.abs(center.x-target.x) < r+(target.width/2+4)/scale &&
            Math.abs(center.y-target.y) < r+24/scale) target.y=center.y-r-35/scale;
      }
      c.translate(target.x,target.y);
      c.scale(1/scale,1/scale);
      if (origin!==target.y) {
        c.strokeStyle=gold;
        c.lineWidth=1.5;
        c.beginPath(); c.moveTo(0,16); c.lineTo(0,(origin-target.y)*scale); c.stroke();
      }
      plaque(c,target,hot,hot && this.pressed);
      this.targets.push(target);
      c.restore();
    };
    for (const door of scene.walls) {
      if (!door.door || door.door===2 && (!game.user.isGM || visibility.preview)) continue;
      const center=doorCenter(door);
      if (!visibility.testVisibility(center)) continue;
      add({key:'door:'+door.id,door,...center,icon:['door','open','locked'][door.ds] || 'door',
        text:['开门','关门','已锁'][door.ds] || '开门'});
    }
    for (const note of scene.notes) {
      const entry=game.journal.get(note.entryId);
      if (note.entryId && !entry?.visible || note.hidden && (!game.user.isGM || visibility.preview) ||
          !visibility.testVisibility(note)) continue;
      const text=note.text || entry?.name || '查看';
      const extra=this.notes.get(note.id);
      if (!entry && !extra?.open) { label(text,note.x,note.y); continue; }
      const area=extra?.area;
      add({key:'note:'+note.id,note,x:note.x,y:note.y,text,icon:extra?.done ? 'done' : 'inspect',
        area:area && visibility.testVisibility(area) ? area : null});
    }
  }
  activate(target,button) {
    const {door,note,actor}=target;
    if (door) {
      if (button===2) {
        if (game.linshe.creating || game.user.isGM && door.ds===2) return door.update({ds:door.ds===2 ? 0 : 2});
        return;
      }
      if (door.ds===2) return ui.notifications.warn('门已上锁');
      return door.update({ds:door.ds===1 ? 0 : 1});
    }
    if (actor) return actor.sheet.render(true);
    const entry=game.journal.get(note.entryId);
    if (note.entryId && !entry?.visible) return;
    const open=this.notes.get(note.id)?.open;
    if (open) open();
    if (entry) return entry.sheet.render({pageId:note.pageId});
  }
}

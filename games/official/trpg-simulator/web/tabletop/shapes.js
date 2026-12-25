import { regionGeometry } from './region-geometry.js';
import {route} from './quests.js';

export const drawingTools = { box: '绘制矩形', oval: '绘制椭圆', pencil: '自由画笔', tile: '图片图块', region: '触发区域' };

function bounds(a, b) {
  return { x: Math.min(a.x, b.x), y: Math.min(a.y, b.y), width: Math.abs(b.x - a.x), height: Math.abs(b.y - a.y) };
}

function drawingData(tool, start, end, path) {
  const { x, y, width, height } = bounds(start, end);
  const free = tool === 'pencil';
  return {
    author: game.userId, x: free ? start.x : x, y: free ? start.y : y,
    shape: { type: free ? 'f' : tool === 'oval' ? 'e' : 'r', width, height, points: free ? path : [] },
    strokeColor: tool === 'region' ? '#89ebcb' : '#ffd98f', strokeWidth: 4,
    fillType: free ? 0 : 1, fillColor: '#eabb68', fillAlpha: .18,
  };
}

export function drawShape(context, doc) {
  const { type, width, height, points } = doc.shape || {};
  if (doc.hidden && !game.user.isGM) return;
  context.save();
  context.translate(doc.x, doc.y);
  context.translate(width / 2, height / 2);
  context.rotate((doc.rotation || 0) * Math.PI / 180);
  context.translate(-width / 2, -height / 2);
  context.beginPath();
  if (['r', 'rectangle'].includes(type)) context.rect(0, 0, width, height);
  else if (['e', 'ellipse'].includes(type)) context.ellipse(width / 2, height / 2, Math.abs(width / 2), Math.abs(height / 2), 0, 0, Math.PI * 2);
  else if (points?.length) {
    context.moveTo(points[0], points[1]);
    for (let j = 2; j < points.length; j += 2) context.lineTo(points[j], points[j + 1]);
    if (['p','polygon'].includes(type)) context.closePath();
  }
  if (doc.fillType) {
    context.fillStyle = doc.fillColor || '#ffd98f';
    context.globalAlpha = doc.fillAlpha ?? .35;
    context.fill();
  }
  context.lineWidth = doc.strokeWidth || 2;
  context.strokeStyle = doc.strokeColor || '#ffe7b7';
  context.lineJoin = context.lineCap = 'round';
  context.globalAlpha = doc.strokeAlpha ?? 1;
  context.stroke();
  if (doc.text) {
    context.fillStyle = doc.textColor || '#fff';
    context.font = (doc.fontSize || 22) + 'px system-ui';
    context.textAlign = 'center';
    context.fillText(doc.text, width / 2, height / 2);
  }
  context.restore();
}

export function previewShape(context, drag) {
  drawShape(context, drawingData(drag.tool, drag.start, drag.end, drag.points));
}

export function commitShape(scene, { tool, start, points }, end) {
  const area = bounds(start, end);
  if (tool === 'pencil' ? points.length < 4 : area.width < 2 || area.height < 2) return;
  if (tool === 'tile') {
    return new FilePicker({ type: 'image', callback: src => scene.createEmbeddedDocuments('Tile', [{ ...area, texture: { src } }]) }).browse();
  }
  if (tool === 'region') {
    return game.addRegion(area);
  }
  return scene.createEmbeddedDocuments('Drawing', [drawingData(tool, start, end, points)]);
}

export function drawRegions(context, scene, scale) {
  if (!game.linshe.creating || canvas.visibility.preview) return;
  context.save();
  context.strokeStyle = '#8fd5c0';
  context.lineWidth = 2 / scale;
  context.setLineDash([8, 5]);
  const targets=route() && canvas.tool!=='region' ? new Set(route().stages.map(s=>s.region)) : null;
  for (const region of scene.regions) {
    if (targets?.has(region.id)) continue;
    if (canvas.tool !== 'region' && canvas.sceneEffects.sceneryRegions?.has(region.id)) continue;
    context.stroke(regionGeometry(region).path());
  }
  context.restore();
}

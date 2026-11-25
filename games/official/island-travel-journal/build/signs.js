import * as THREE from 'three';
import TinySDF from '@mapbox/tiny-sdf';
import { GlyphsGeometry, createTextDerivedMaterial } from 'troika-three-text';

// The game iframe has no network or workers. Rasterize locally installed CJK glyphs
// to signed distances and feed Troika's instanced SDF geometry/material directly.
export function makeSignWriter() {
  const cell = 64, fontSize = 42, padding = 5;
  const raster = new TinySDF({ fontSize, buffer: padding, radius: cell*2, cutoff: .5,
    fontFamily: '"Noto Serif CJK SC","Songti SC","SimSun",serif', fontWeight: 'bold' });
  const capacity = 128, atlasWidth = 8 * cell, atlasHeight = 4 * cell;
  const data = new Uint8Array(atlasWidth * atlasHeight * 4);
  const atlas = new THREE.DataTexture(data, atlasWidth, atlasHeight);
  atlas.minFilter = atlas.magFilter = THREE.LinearFilter;
  const letters = new Map(), bases = new Set();
  function glyph(char) {
    if (letters.has(char)) return letters.get(char);
    const rendered = raster.draw(char), index = letters.size;
    if (index >= capacity) return letters.get(' ');
    const square = Math.floor(index / 4), channel = index % 4;
    const x = square % 8 * cell, y = Math.floor(square / 8) * cell;
    for (let j=0;j<Math.min(cell,rendered.height);j++) for (let i=0;i<Math.min(cell,rendered.width);i++) {
      data[((y+cell-1-j)*atlasWidth+x+i)*4+channel] = rendered.data[j*rendered.width+i];
    }
    const metrics = { index, advance: rendered.glyphAdvance, top: rendered.glyphTop + padding };
    letters.set(char,metrics); atlas.needsUpdate = true; return metrics;
  }
  glyph(' ');
  function add(parent, text, { x=0,y=0,z=0,size=.22,color='#413526' }={}) {
    const chars = [...text].map(glyph), scale = size / fontSize;
    const width = chars.reduce((t,c) => t+c.advance*scale,0);
    let pen = -width/2; const bounds = [], indices=[];
    for (const char of chars) {
      const left=pen-padding*scale, top=char.top*scale-size*.34;
      bounds.push(left,top-cell*scale,left+cell*scale,top); indices.push(char.index);
      pen+=char.advance*scale;
    }
    const box = [-width/2-size*.45,-size*1.45,width/2+size*.45,size*1.45];
    const geometry = new GlyphsGeometry();
    geometry.updateGlyphs(new Float32Array(bounds), new Float32Array(indices), box);
    const base = new THREE.MeshBasicMaterial({color, depthWrite:false, side:THREE.DoubleSide}); bases.add(base);
    const mat = createTextDerivedMaterial(base), u=mat.uniforms;
    u.uTroikaSDFTexture.value=atlas; u.uTroikaSDFTextureSize.value.set(atlasWidth,atlasHeight);
    u.uTroikaSDFGlyphSize.value=cell; u.uTroikaSDFExponent.value=1; u.uTroikaUseGlyphColors.value=false;
    u.uTroikaTotalBounds.value.fromArray(box); u.uTroikaClipRect.value.fromArray(box);
    const mesh=new THREE.Mesh(geometry,mat); mesh.position.set(x,y,z); parent.add(mesh);return mesh;
  }
  return { add, dispose() { atlas.dispose(); bases.forEach(m=>m.dispose()); } };
}

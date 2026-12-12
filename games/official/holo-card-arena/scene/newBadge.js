// Pack the 4x artwork into a 1152 × 1792 atlas, within a 2048px texture.
const scale = 4, tileW = 96*scale, tileH = 64*scale
export const badgeCols = 3, badgeRows = 7
const badgeFrames = badgeCols*badgeRows
// Centre of the tilted sticker, measured from the top left of the card.
export const badgeX = .11, badgeY = -.005, badgeWidth = .32
export const badgeAngle = -17
let atlas

export function badgeFrame(time) {
  const progress = (time % 2.6 - .48)/1.02
  return progress > 0 && progress < 1 ? Math.floor(progress*(badgeFrames-1))+1 : 0
}

export function newBadgeAtlas() {
  if (atlas) return atlas
  atlas = document.createElement('canvas')
  atlas.width = tileW*badgeCols
  atlas.height = tileH*badgeRows
  const c = atlas.getContext('2d')
  // The same pixel lettering as the collection bag. Only the letters take the foil.
  const letters = new Path2D('M0 0h1v5H0zM4 0h1v5H4zM1 1h1v1H1zM2 2h1v1H2zM3 3h1v1H3zM6 0h5v1H7v1h3v1H7v1h4v1H6zM12 0h1v4h1V3h1V2h1v1h1v1h1V0h1v5h-3V4h-1v1h-3zM20 0h1.5v3.25H20zM20 4h1.5v1H20z')
  const plate = new Path2D('M-44 -8 L-37 -9 L-39 -16 L-17 -13 L-12 -17 L14 -13 L34 -16 L32 -11 L44 -12 L40 1 L44 2 L36 12 L14 12 L9 16 L-14 13 L-36 16 L-35 10 L-44 11 L-40 1 Z')
  for (let i=0;i<badgeFrames;i++) {
    c.save()
    c.translate((i%badgeCols+.5)*tileW,(Math.floor(i/badgeCols)+.5)*tileH)
    c.scale(scale,scale)
    c.rotate(badgeAngle*Math.PI/180)
    c.translate(1,2)
    c.fillStyle = '#7e50dd'
    c.fill(plate)
    c.translate(-1,-2)
    c.fillStyle = '#171125'
    c.fill(plate)
    c.strokeStyle = '#fff09a'
    c.lineWidth = 1.4
    c.stroke(plate)
    c.translate(-33.325,-8)
    c.scale(3.1,3.2)
    c.fillStyle = '#fff000'
    if (i) {
      const x = -10+i*33/(badgeFrames-1)
      const foil = c.createLinearGradient(x,1,x+8,4)
      for (const [pos,ink] of [[0,'#fff000'],[.2,'#ff86e9'],[.38,'#b899ff'],[.52,'#fff'],[.65,'#85f6ff'],[.81,'#a7ff9d'],[1,'#fff000']]) foil.addColorStop(pos,ink)
      c.fillStyle = foil
    }
    c.fill(letters)
    c.restore()
  }
  return atlas
}

// Origin at the centre of the front face, with its rotation already applied.
export function drawNewBadge(c,width,height,time) {
  const w = width*badgeWidth, h = height/1.4*badgeWidth/badgeAspect
  const frame = badgeFrame(time)
  c.save()
  c.imageSmoothingQuality = 'medium'
  c.drawImage(newBadgeAtlas(),frame%badgeCols*tileW,Math.floor(frame/badgeCols)*tileH,tileW,tileH,
    width*(badgeX-.5)-w/2,height*(badgeY-.5)-h/2,w,h)
  c.restore()
}

export const badgeAspect = tileW/tileH

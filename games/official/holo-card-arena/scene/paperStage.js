import { paperRuneBands, inspectRuneProgress } from './runeSeal.js'
import { fountainFrame, fountainTime, paintFountain } from './runeFountain.js'
import { arenaFlightBounds, battlePose, castPose, curseExposure, dodgePoint, impactAt, launchAt,
  podiumSurface, projectileOrigin } from './battleMotion.js'
import { ARCANE_CYAN, ARCANE_WHITE, ARROW_JADE, GLASS_DUST, GLASS_ICE, SHIELD_AMBER, burstResonance,
  castFocus, chargeInk, curseWisps, glassGlint, glassShapes, glassTint, impactInk, knockoutCracks,
  projectileInk, shieldBreakInk, shieldPulse, wardCorners, wardOpacity, wardOutline } from './battleInk.js'
import { paintStatusInk, paintKnockoutFlash } from './statusInk.js'
import { rarity } from './print.js'
import { drawBackReflection } from './backPrint.js'
import { drawEditionFoilEdge } from './editionBackDie.js'
import { clipKiraSweep, drawKiraSlash, drawKiraStar } from './kiraFoil.js'
import { clamp, ease, TAU } from './materials.js'
import { arenaSlots, arenaCardCorners, arenaCardSilhouette, arenaSlotFoot, previewCardLift, restingLidNormal, compactArenaFrame, compactArenaSlots, homePreviewFrame, matchup, openingArenaLineup, royalePlaqueY, shelfSlot } from './table.js'
import { arenaPlaques, drawPaperPlaque, plaqueClearance } from './arenaPlaques.js'
import { arenaGroundSize, arenaGroundLayout, arenaGroundBlend, arenaGroundHeight, arenaGroundSurface, arenaGroundPoint, arenaGroundOutline, paintArenaGround } from './arenaGround.js'
import { dropIn, flightEnd, exchangeEnd, exhibitTracks, flyOut } from './exhibitMotion.js'
import { isFoilReveal, isNewReveal } from './PackRevealChoreographer.js'
import { drawNewBadge } from './newBadge.js'
import { deskSlot, deskFrame, deskShuffle, deskDeparture, deskArrival, deskHoverPose, deskExitEnd, deskExchangeEnd } from './deskSpread.js'
import { paintDeskShadow, paintDeskEdge } from './deskLighting.js'
import { carouselFrame, createCardCarousel } from './cardCarousel.js'
import { createShelfSelection, shelfRow, shelfSelectionPose, shelfSlope } from './shelfTray.js'
import { packCut, packHeight, packTearTeeth, packExitFrame, sealBend, sealFrame } from './packTear.js'
import { createPackRadiance, fieldAbove, fieldBelow, fieldWidth, mouthLightOpacity, packFlashReflection, packLightTier, prismReflection } from './packLight.js'
import { CHROME_YELLOW, ELECTRIC_VIOLET, FOIL_SILVER, INK, MAGENTA, METAL_INK, PAPER, SERIES_ACCENTS } from './palette.js'

function paperInk(c, x, y, scale, angle = 0) {
  const cos = Math.cos(angle), sin = Math.sin(angle)
  return (path, color, width, alpha, fill = false, glow = false) => {
    if (alpha < .005) return
    c.save()
    c.translate(x,y)
    c.transform(scale*cos,-scale*sin,-scale*sin,-scale*cos,0,0)
    c.globalAlpha *= Math.min(1, alpha)
    c.beginPath()
    for (const [i, [u,v]] of path.entries()) {
      if (i) c.lineTo(u,v)
      else c.moveTo(u,v)
    }
    if (fill) {
      c.fillStyle = color
      c.fill()
    } else {
      c.strokeStyle = color
      if (glow) {
        const opacity = c.globalAlpha
        c.globalAlpha = opacity * .30
        c.lineWidth = width + .033
        c.stroke()
        c.globalAlpha = opacity
      }
      c.lineWidth = width
      c.stroke()
    }
    c.restore()
  }
}

function drawBattleInk(c, from, to, targetHome, departing, burstPoints, top, e, frame, unit, reduced, fighter) {
  const { t, flight, after, recovery } = frame
  const dx = to.x - from.x, dy = to.y - from.y, angle = Math.atan2(dy, dx)
  const shieldRush = e.cue === 'melee' && e.actorClass === 'shielder'
  const dodge = e.type === 'dodge'
  const scale = unit * (from.scale ?? 1)
  const front = projectileOrigin({ x:from.x, y:-from.y }, { x:to.x, y:-to.y }, scale, e.cue,
    { x:targetHome.x, y:-targetHome.y, scale:unit * fighter.scale }, top)
  front.y *= -1
  const actionAngle = Math.atan2(front.y-to.y,to.x-front.x)
  let burstFocus = from
  if (!reduced) {
    const members = burstPoints.filter(Boolean)
    if (members.length && t > 0 && t < .70) {
      burstFocus = { x:members.reduce((x, point) => x+point.x,0)/members.length,
        y:members.reduce((y, point) => y+point.y,0)/members.length - unit*.28 }
      const glow = Math.sin(Math.PI * Math.min(1,t/.70))
      burstPoints.forEach((point,i) => {
        if (!point) return
        const size = Math.max(.55,point.scale) * unit
        burstResonance(paperInk(c,point.x,point.y,size), (burstFocus.x-point.x)/size,
          (point.y-burstFocus.y)/size, t, glow, i)
      })
    }
    const targetSize = unit * (fighter.scale ?? 1)
      const charging = shieldRush ? 'shield' : e.type !== 'burst' && ['magic','phase','reflect'].includes(e.cue) && e.cue
    const phaseOpen = charging === 'phase' && e.casts?.some(cast => cast.actor === e.actor) && frame.castProgress >= .42
    if (!e.quietDamage && charging && (t < impactAt || charging === 'phase' && after < .32)) {
      const phaseCharge = Math.max(phaseOpen ? clamp((frame.castProgress - .42) / .58, 0, 1) * .72 : 0, clamp((t - .02) / (launchAt - .02), 0, 1))
      const phaseFade = after > 0 ? clamp(1 - after / .32, 0, 1) * (1 - flight * .58) : 1 - flight * .58
      const alpha = charging === 'phase'
        ? phaseCharge * phaseFade
        : (shieldRush ? clamp((t - launchAt) * 12,0,1) : .38 * frame.castProgress + .62 * frame.brace) * (1 - flight * .58)
      const size = e.cue === 'phase' ? Math.max(.62 * targetSize, Math.min(targetSize * 1.15, (top + front.y) * 2.35)) : scale
      const roll = e.cue === 'magic' ? actionAngle : shieldRush ? -.18 * Math.sign(dx) : 0
      if (alpha > .01) chargeInk(paperInk(c, front.x, front.y, size, roll), charging,
        Math.max(frame.castDrift, Math.min(1,t / launchAt)), alpha)
    }
    if (t <= impactAt && flight > 0 && e.type !== 'burst' && ['ranged','magic','phase','reflect'].includes(e.cue)) {
      const x = front.x + (to.x - front.x) * flight, y = front.y + (to.y - front.y) * flight
      const projSize = e.cue === 'phase' ? targetSize : scale
      const span = Math.hypot(to.x - front.x, to.y - front.y) / Math.max(.01, projSize)
      projectileInk(paperInk(c, x, y, projSize, actionAngle), e.cue, flight, e.heavy, span)
    }
    if (!e.quietDamage && (e.cue === 'ranged' || e.cue === 'reflect') && t >= launchAt && t < impactAt + .035) {
      const spread = Math.min(1, (t - launchAt) / (.035 + impactAt - launchAt))
      const r = (.20 + spread * .52) * scale
      c.save()
      c.globalAlpha = (1-spread) * .86
      c.strokeStyle = e.cue === 'reflect' ? SHIELD_AMBER : ARROW_JADE
      c.lineWidth = unit * .023
      c.beginPath(); c.ellipse(front.x,front.y,r,r*.61,angle + Math.PI/2,0,TAU); c.stroke()
      c.restore()
    }
    const ghost = dodge ? targetHome : from
    if ((dodge || e.cue === 'phase') && t >= .18 && t < .59) {
      c.save()
      c.translate(ghost.x,ghost.y)
      c.rotate(ghost.roll ?? -.08)
      c.globalAlpha = (dodge ? .66 : .36) * (1 - (t - .18) / .41)
      c.strokeStyle = dodge ? '#b29bff' : ELECTRIC_VIOLET; c.lineWidth = unit * .036
      const size = unit * (ghost.scale ?? 1)
      c.strokeRect(-size*.76,-size*1.08,size*1.52,size*2.16)
      c.strokeStyle = FOIL_SILVER; c.lineWidth = unit * .013
      c.strokeRect(-size*.71,-size*1.03,size*1.42,size*2.06)
      c.restore()
    }
  }
  const debuffHit = e.cue === 'status' && e.statusEffects?.some(eff => eff.kind === 'debuff')
  if (e.quietDamage && !(e.ko && (e.dotType || e.echoSegment)) || t < impactAt || after >= 1 || e.cue === 'status' && e.statusEffects?.length && !debuffHit) return
  if (!reduced && e.ko && recovery > 0) {
    drawPaperShards(c, targetHome, departing, unit, recovery, fighter)
    return
  }
  const origin = e.quiet && !e.quietDamage && !(e.type === 'assist' && e.ward) && !debuffHit ? from : to
  if (!reduced && !dodge && !debuffHit) impactInk(paperInk(c,origin.x,origin.y,unit * (fighter.scale ?? 1)), e, after, -angle)
  c.save()
  c.translate(origin.x,origin.y)
  c.scale(unit,unit)
  c.globalAlpha = (1 - after) * (reduced ? .42 : debuffHit ? .86 : .94)
  c.strokeStyle = debuffHit ? ELECTRIC_VIOLET : e.tint; c.lineWidth = .033
  if (!dodge || shieldRush && !reduced) {
    const r = (dodge ? .14 : debuffHit ? .26 : .21) + (dodge || e.cue === 'ranged' ? .57 : debuffHit ? .88 : .95) * after
    c.beginPath()
    if (((e.cue === 'phase' || e.cue === 'reflect') && !e.quiet) || debuffHit) {
      for (const k of [r, r * (debuffHit ? .72 : .78)]) {
        c.moveTo(k,0); c.lineTo(0,k); c.lineTo(-k,0); c.lineTo(0,-k); c.closePath()
      }
    } else c.ellipse(0,0,r,shieldRush ? r*.36 : r,0,0,TAU)
    c.stroke()
    if (debuffHit && !reduced) {
      const r2 = .18 + .64 * after
      c.save()
      c.rotate(.42 + after * .7)
      c.strokeStyle = MAGENTA
      c.lineWidth = .024
      c.beginPath()
      c.moveTo(r2, 0); c.lineTo(0, r2); c.lineTo(-r2, 0); c.lineTo(0, -r2); c.closePath()
      c.stroke()
      c.restore()
    }
  }
  if (!reduced && e.type === 'burst') {
    const beamX = to.x-burstFocus.x, beamY = to.y-burstFocus.y
    const length = Math.hypot(beamX,beamY)/unit
    c.save(); c.rotate(Math.atan2(beamY,beamX))
    const ribbon = c.createLinearGradient(-length,0,0,0)
    ribbon.addColorStop(0, '#a977ff20'); ribbon.addColorStop(.42, ARCANE_CYAN); ribbon.addColorStop(1, ARCANE_WHITE)
    c.globalAlpha *= Math.max(0, 1 - after * 5)
    c.strokeStyle = ribbon; c.lineWidth = .23
    c.beginPath(); c.moveTo(-length,0); c.lineTo(0,0); c.stroke()
    c.strokeStyle = '#fffad0'; c.lineWidth = .055
    c.beginPath(); c.moveTo(-length,0); c.lineTo(0,0); c.stroke()
    c.restore()
  }
  if (!reduced && !e.quiet && e.cue === 'melee' && !shieldRush) {
    c.save(); c.rotate(angle-.54); c.scale(dodge ? .73 : 1,dodge ? .73 : 1)
    for (let i=0; i<(e.heavy && !dodge ? 2 : 1); i++) {
      c.rotate(i*1.4); c.beginPath(); c.moveTo(-.94,.17)
      c.quadraticCurveTo(-.18,-.64,.98,-.14); c.quadraticCurveTo(-.12,-.40,-.94,.17)
      c.fillStyle = i ? e.edgeTint : e.tint; c.fill()
    }
    c.restore()
  }
  if (!reduced && (!e.quiet || e.cue === 'heal' || debuffHit)) {
    const curseEmbers = debuffHit || (e.cue === 'phase' && !dodge && !e.quiet)
    const count = dodge ? 5 : debuffHit ? 14 : e.shieldBroken || shieldRush || e.dotType === 'mine' ? 24 : curseEmbers ? 20 : 15
    for (let i=0; i<count; i++) {
      const a = curseEmbers ? -Math.PI / 2 + Math.sin(i * 3.7 + after * 4.2) * .72
        : e.cue === 'heal' || e.dotType === 'burn' ? -Math.PI/2 + Math.sin(i*4)*.48 :
          shieldRush || e.cue === 'dot' ? i*2.4 : angle + Math.sin(i*4)*(e.cue === 'ranged' ? .18 : .53)
      const d = (curseEmbers ? .16 : .13) + after * (dodge ? .45 : curseEmbers ? .82 + (i % 5) * .28 : .76 + (i%5)*.26)
      c.save(); c.rotate(a); c.translate(d,0)
      c.fillStyle = curseEmbers ? (i % 2 ? ELECTRIC_VIOLET : MAGENTA) : (i%3 ? e.tint : e.edgeTint)
      c.beginPath(); c.moveTo(-.15,0); c.lineTo(.09,-.02); c.lineTo(.14,.016); c.fill()
      c.restore()
    }
  }
  c.restore()
}

function drawPaperShards(c, home, moving, unit, recovery, fighter) {
  c.save()
  const opacity = Math.max(0, 1 - recovery / .72)
  for (let i = 0; i < 60; i++) {
    const a = i * 2.399963, reach = (.31 + i % 11 * .18) * recovery * 2.8
    const x = home.x + Math.cos(a) * unit * reach
    const y = home.y + unit * (Math.sin(a) * reach + recovery ** 2 * 1.7)
    const size = unit * (.028 + i % 7 * .009)
    c.save()
    c.translate(x,y)
    const roll = a + recovery * (i % 2 ? 36 : -28)
    const glint = glassGlint(roll + i)
    c.rotate(roll)
    c.scale(1,.13 + .87 * Math.abs(Math.cos(roll+i)))
    c.beginPath()
    const shape = glassShapes[i%glassShapes.length]
    c.moveTo(shape[0][0]*size,shape[0][1]*size)
    for (const [u,v] of shape.slice(1)) c.lineTo(u*size,v*size)
    c.closePath()
    c.globalAlpha = opacity * (.28 + .47*glint)
    c.fillStyle = glassTint(fighter,i); c.fill()
    c.globalAlpha = opacity * (.51 + .43*glint)
    c.strokeStyle = glint > .38 ? '#ffffff' : GLASS_ICE
    c.lineWidth = unit*.008; c.stroke()
    c.restore()
  }
  if (recovery < .70) {
    for (let i = 1; i <= 12; i++) {
      const lag = .012 * i
      const p = Math.max(0,recovery-lag) / recovery
      c.globalAlpha = (1 - i/13) * (1 - recovery/.70) * (.52 + .48*glassGlint(recovery*30+i))
      c.fillStyle = i%3 ? GLASS_DUST : '#ffffff'
      const x = home.x+(moving.x-home.x)*p+Math.sin(i*7)*unit*.19
      const y = home.y+(moving.y-home.y)*p+Math.cos(i*9)*unit*.15
      c.beginPath(); c.moveTo(x-unit*.020,y); c.lineTo(x+unit*.024,y-unit*.010)
      c.lineTo(x+unit*.013,y+unit*.013); c.fill()
    }
  }
  c.restore()
}


// Canvas uses the same launch front and retreating tail as the cylindrical WebGL shell.
function drawPaperAscension(c, x, foot, width, t, motion, maxed, compact, smoke) {
  const reach = compact ? width*2.08 : foot + width*.36
  const radius = width*(maxed ? .72 : .64)*(compact ? .48 : 1)
  c.save()
  c.translate(x,foot)
  if (smoke && !compact) {
    const shadow = c.createRadialGradient(0,0,0,0,0,radius*2.6)
    shadow.addColorStop(0,'#17122bc7'); shadow.addColorStop(.55,'#17122ba6'); shadow.addColorStop(1,'#17122b00')
    c.save()
    c.translate(0,-reach*.52)
    c.scale(1,reach/(radius*2.6))
    c.globalAlpha = motion.exposure*(.50+.50*motion.strength)
    c.fillStyle = shadow
    c.fillRect(-radius*2.6,-radius*2.6,radius*5.2,radius*5.2)
    c.restore()
  }
  const head = reach*motion.head, tail = reach*motion.tail
  c.globalAlpha = motion.exposure
  c.strokeStyle = '#fff4a4'; c.lineWidth = Math.max(1,width*.009)
  c.beginPath(); c.moveTo(0,-tail); c.lineTo(0,-reach*motion.pilot); c.stroke()
  if(head>tail && motion.strength>.001) {
    const span = radius*motion.spread
    const dye = c.createLinearGradient(-span,0,span,0)
    const stops = [
      [0,'#6d38ff00'], [.045,'#8a5cff38'], [.15,'#ffb80068'], [.37,'#ffcf7359'],
      [.48,'#ffebadcc'], [.52,'#fffdf0dc'], [.64,'#ffde9577'], [.84,'#fbb54044'],
      [.95,'#6d38ff2e'], [1,'#6d38ff00'],
    ]
    for (const [stop,color] of stops) dye.addColorStop(stop,color)
    c.save()
    c.beginPath(); c.moveTo(-span,-tail); c.lineTo(-span,-Math.max(tail,head*.84))
    c.quadraticCurveTo(-span*.92,-head*.94,0,-head)
    c.quadraticCurveTo(span*.92,-head*.94,span,-Math.max(tail,head*.84))
    c.lineTo(span,-tail); c.closePath(); c.clip()
    c.globalAlpha = motion.strength
    c.fillStyle = dye; c.fillRect(-span,-head,span*2,head-tail)
    // Two thin highlights curl up opposite faces of the transparent column.
    c.strokeStyle='#fff6cbb3'; c.lineWidth=Math.max(1,width*.025)
    for(const phase of [0,Math.PI]) {
      c.beginPath()
      for(let i=0;i<=32;i++) {
        const h=tail+(head-tail)*i/32
        const axis=span*.92*Math.sin(h/reach*9-t*14+phase)
        if(i===0) c.moveTo(axis,-h)
        else c.lineTo(axis,-h)
      }
      c.stroke()
    }
    c.strokeStyle='#fff4b5'; c.lineWidth=width*.012
    for(let i=0;i<9;i++){
      const fraction=(i/9+t*2.9)%1
      const axis=span*Math.sin(i*2.4+fraction*3)
      c.beginPath(); c.moveTo(axis,-head*fraction); c.lineTo(axis+span*.035,-head*fraction+width*.32); c.stroke()
    }
    c.restore()
  }
  if(motion.aftershock>.001) {
    c.globalAlpha=motion.aftershock
    c.strokeStyle='#fff4bc'; c.lineWidth=Math.max(1,width*.022)
    for(const side of [-1,1]) {
      c.beginPath(); c.moveTo(side*radius*.46,0)
      for(let i=1;i<=14;i++) {
        const h=motion.second*i/14
        c.lineTo(side*radius*(.46+1.06*Math.pow(h,.73)),-reach*h)
      }
      c.stroke()
    }
  }
  c.strokeStyle='#ffdc6a'; c.lineWidth=Math.max(1,width*.010)
  c.globalAlpha=motion.exposure
  for(const scale of [.77,1,1.38]) {
    c.beginPath(); c.ellipse(0,0,scale*radius*motion.charge,scale*radius*.205*motion.charge,0,0,Math.PI*2); c.stroke()
  }
  for(const start of maxed ? [.285,.423,.58] : [.285,.423]){
    const rise=clamp((t-start)/(start===.58 ? .20 : .30),0,1)
    if(rise<=0 || rise>=1) continue
    c.globalAlpha=Math.sin(rise*Math.PI)
    c.strokeStyle=start===.423 ? CHROME_YELLOW : '#fff4b3'
    const size=radius*(.46+.75*Math.sin(rise*1.9))
    c.beginPath(); c.ellipse(0,-reach*rise*rise,size,size*.19,0,0,Math.PI*2); c.stroke()
  }
  for (const [i,ink] of ['#ffdb68','#8f5cff'].entries()) {
    const p=clamp((t-.285-i*.035)/.43,0,1)
    if (p===0 || p===1) continue
    const r=radius*Math.sqrt(p)*(compact ? 1.4 : 1.8+.3*i), y=-width*.68
    c.globalAlpha=(1-p)*.86; c.strokeStyle=ink
    c.beginPath();c.moveTo(-r,y);c.lineTo(0,y-r);c.lineTo(r,y);c.lineTo(0,y+r);c.closePath();c.stroke()
  }
  c.restore()
}

function drawPaperReveal(c,x,y,width,rank,{phase,t,charge,multiCard}) {
  const first=phase==='new', winding=phase==='cutin', combined=phase==='double'
  const start= first || winding ? .035 : combined ? .32 : .48
  const p=clamp((t-start)/(first ? .65 : winding ? .885 : 1.08),0,1)
  if (p===0 || p===1 || phase==='ascend' || phase==='waiting') return
  const colors=first ? ['#ffe64d','#ccff00','#8f5cff','#fff9c7'] : ['#ffc971','#ff83cc','#b899ff','#f8fbff']
  c.save()
  c.translate(x,y)
  if (multiCard) c.scale(first ? .49 : .45,first ? .54 : .65)
  c.globalAlpha=Math.sin(p*Math.PI)**.65
  const outer=width*(.47+.31*Math.sqrt(p))
  const count=first ? 20+rank*3 : winding ? 18 : 28
  for(let i=0;i<count;i++) {
    const seed=(i*37%101)/101, a=i*2.39996+(winding ? charge*2+t*3 : 0)
    const r=winding ? width*(.81-.37*p)*(.6+.5*seed) : outer*(.75+.65*seed)
    const offset=winding ? width*(.60-seed*.77) : first ? 0 : (i%2 ? 1 : -1)*width*.24*p
    drawKiraStar(c,Math.cos(a)*r+offset*.35,Math.sin(a)*r*1.26+offset,width*(.014+.028*seed),colors[i%4])
  }
  c.lineWidth=Math.max(1,width*.012)
  if (first) {
    const h=outer*1.4, edge=outer*.15
    c.strokeStyle=colors[0];c.shadowColor=colors[2];c.shadowBlur=width*.06
    c.beginPath();c.moveTo(-outer+edge,-h);c.lineTo(outer-edge,-h);c.lineTo(outer,-h+edge)
    c.lineTo(outer,h-edge);c.lineTo(outer-edge,h);c.lineTo(-outer+edge,h)
    c.lineTo(-outer,h-edge);c.lineTo(-outer,-h+edge);c.closePath();c.stroke()
  } else {
    const gradient=c.createLinearGradient(-outer,outer,outer,-outer)
    colors.forEach((color,i)=>gradient.addColorStop(i/3,color))
    c.strokeStyle=gradient
    c.beginPath()
    c.ellipse(0,winding ? width*.68 : 0,outer*.91,outer*(winding ? .19 : .89),0,0,TAU)
    c.stroke()
    if (!winding) drawKiraStar(c,0,0,outer*.51*(1-p),'#fff7e5')
  }
  c.restore()
}

export function paperStage(canvas, prints, touchStage) {
  const c = canvas.getContext('2d')
  let mode = '',
    battleViewport = null,
    age = 0,
    foilTime = 0,
    rotation = 0,
    twist = 0,
    target = 0,
    picking = [],
    sheets = [],
    cards = [],
    count = 0
  let strike = null,
    dead = new Set(),
    entrance = false,
    binderPage = 0,
    hovered = -1,
    arenaSeat = [], plates = new Map(),
    versus = null,
    inspectEntry = null,
    departingInspect = null,
    foilSweep = [],
    flips = [],
    arenaFoilArrival = new Map(), arenaVitals = new Map()
  let outgoing = [], drawOrder = []
  let exhibitKey, parkedExhibit
  let packAngleOffset = 0, packPose, packRadiance
  let shopSelection, shopLayout, shopCenter = 0
  const cardFeet = new Map()
  const healthAnchors = new Map()
  const carousel = createCardCarousel()
  let compactInspect = false, tiltX = 0, tiltY = 0, tiltTargetX = 0, tiltTargetY = 0
  let revealCompact = false, arenaFocus = null, arenaPreview = false, homePreview = false, portraitPreview = false, arenaRelay = null
  let combatGroundPrint = null, groundLayout = null, groundTransition = null
  const turned = new Set(), frames = new Map()
  const rock = f => f?.rock ?? 0
  const clear = (keepExhibit = false) => {
    departingInspect = null
    if (!keepExhibit && parkedExhibit) {
      for (const sheet of parkedExhibit.sheets) sheet?.dispose()
      parkedExhibit = null
    }
    plates.clear()
    turned.clear(); frames.clear()
    for (const item of outgoing) item.sheet.dispose()
    outgoing = []
    entrance = false
    for (const s of sheets) s?.dispose()
    sheets = []
    packRadiance = null
    picking = []
  }
  function resumeExhibit(next, key) {
    if (parkedExhibit?.mode !== next || parkedExhibit.key !== key) return false
    const parked = parkedExhibit
    parkedExhibit = null
    clear()
    sheets = parked.sheets
    return true
  }
  function kiraBack(w, h, rank, sweep, cue, tilt = 0) {
    if (sweep <= 0 || rank === 4) return
    c.save()
    c.translate(-w / 2, -h / 2)
    c.scale(w / 640, h / 896)
    c.save()
    clipKiraSweep(c, 640, 896, sweep)
    const edge = rank === 1 ? c.createLinearGradient(0, 896, 640, 0) : c.createLinearGradient(0, 0, 640, 896)
    if (rank === 3) {
      edge.addColorStop(0, '#c2b9dd')
      edge.addColorStop(.5, '#fff8e8')
      edge.addColorStop(1, '#a9dce8')
    } else if (rank === 1) {
      const glint = clamp(.5 - tilt * .45, .16, .84)
      edge.addColorStop(glint - .12, '#9fbbdc30')
      edge.addColorStop(glint, '#cad9ee')
      edge.addColorStop(glint + .12, '#b4a7d630')
    } else {
      edge.addColorStop(0, '#bde9fd')
      edge.addColorStop(.51, '#fff3cb')
      edge.addColorStop(1, '#edccff')
    }
    const baseAlpha = rank === 3 ? .28 : rank === 1 ? .58 : .34
    c.globalAlpha = cue && rank !== 1 ? .62 + .25 * Math.sin(foilTime * 3) : baseAlpha
    c.strokeStyle = edge
    c.lineWidth = rank === 1 ? 1.6 : cue ? 3.5 : rank === 3 ? 1.8 : 2.2
    const edition=rank===2 || rank===3
    if(edition) drawEditionFoilEdge(c,rank,edge)
    else c.strokeRect(9, 9, 622, 878)
    c.globalAlpha = 1
    if(rank===3) {
      const starColors = ['#d8f4ff', '#f3e8ff', '#ffeec8', '#ffd8f0']
      for(let i=0;i<18;i++) {
        const x=72+(i*211%496), y=108+(i*277%680)
        const twinkle=.5+.5*Math.cos(i*2.7+foilTime*1.3)
        const r = .9 + 1.6 * twinkle
        c.globalAlpha = .14 + .32 * twinkle ** 3
        drawKiraStar(c, x, y, r, starColors[i % starColors.length])
      }
    }
    if (cue && rank !== 1) {
      for (const [x, y] of [[29, 35], [611, 35], [29, 861], [611, 861]]) {
        c.globalAlpha = .60 + .31 * Math.sin(foilTime * 3 + y + x)
        drawKiraStar(c, x, y, 13, edge)
      }
    }
    c.restore()
    if (!edition && rank !== 1) drawKiraSlash(c, 640, 896, sweep)
    c.restore()
  }
  function scaled(sheet, x, y, w, h, angle = 0, front = null, back = null, sweep = 1, yaw = 0, pitch = 0, frame) {
    if (mode === 'binder') paintDeskShadow(c, x, y, w, h, angle)
    c.save()
    c.translate(x, y)
    c.rotate(angle)
    c.shadowColor = mode === 'binder' || mode === 'arena' && (arenaPreview || combatGroundPrint) ? 'transparent' : '#02070fbb'
    c.shadowBlur = Math.abs(w) * (mode === 'binder' ? .035 : .07)
    c.shadowOffsetY = h * (mode === 'binder' ? .012 : .035)
    if (sheet.drawPaper && front) {
      c.fillStyle = '#15171a'
      c.fillRect(-w / 2, -h / 2, w, h)
      c.shadowColor = 'transparent'
      c.translate(-w / 2, -h / 2)
      c.scale(w / 640, h / 896)
      if (frame?.multiCard) {
        c.beginPath()
        c.rect(0,0,640,896)
        c.clip()
      }
      sheet.drawPaper(c, yaw, pitch, foilTime, sweep, frame)
    } else c.drawImage(sheet.canvas, -w / 2, -h / 2, w, h)
    if (back && !back.mystery) {
      c.shadowColor = 'transparent'
      if (frame?.multiCard) {
        c.beginPath()
        c.rect(-w/2,-h/2,w,h)
        c.clip()
      }
      const rank = rarity(back)
      drawBackReflection(c, w, h, rank, 0, 0, foilTime, back.isFoil ? sweep : 0)
      if (back.isFoil) kiraBack(w, h, rank, sweep, isFoilReveal(back) && back.foilRevealMode === 'direct')
    }
    const arrival=frame?.newPulse
    if (front && arrival>0 && arrival<1) {
      c.restore()
      c.save()
      c.translate(x,y);c.rotate(angle)
      const gradient=c.createLinearGradient(-w/2,h/2,w/2,-h/2)
      const band=(offset,ink)=>gradient.addColorStop(clamp(arrival+offset,0,1),ink)
      band(-.15,'#fff8bf00');band(-.045,'#fff19669');band(0,'#f4faffb2');band(.12,'#fff8bf00')
      c.globalAlpha=Math.sin(arrival*Math.PI)
      c.fillStyle=gradient;c.fillRect(-w/2,-h/2,w,h)
      c.strokeStyle='#ffef9b';c.lineWidth=Math.max(1,w*.012)
      c.strokeRect(-w/2+c.lineWidth,-h/2+c.lineWidth,w-2*c.lineWidth,h-2*c.lineWidth)
    }
    c.restore()
    if (mode === 'binder') paintDeskEdge(c, x, y, w, h, angle, front?.rarity !== 'N')
  }
  function positionPackBody(x, y, angle) {
    c.translate(x, y)
    c.rotate(angle)
  }
  function drawTornPack(canvas, x, y, w, h, angle, tear, reduced) {
    const cut = Math.round(seal * canvas.height)
    c.save()
    positionPackBody(x, y, angle)
    c.drawImage(canvas, 0, cut, canvas.width, canvas.height - cut, -w / 2, (seal - 0.5) * h, w, (1 - seal) * h)
    c.save()
    const openWidth = tear.progress * w
    const openLeft = tear.direction > 0 ? -w / 2 : w / 2 - openWidth
    const mouthY = (seal - 0.5) * h
    c.beginPath()
    c.rect(openLeft, mouthY, openWidth, h * 0.12)
    c.clip()
    c.translate(openLeft + openWidth * (tear.direction > 0 ? 0.82 : 0.18), mouthY)
    c.scale(w * 0.26, w * 0.065)
    const rim = packLightTier(tear.rank).rim
    const reflection = c.createRadialGradient(0, 0, 0, 0, 0, 1)
    reflection.addColorStop(0, rim)
    reflection.addColorStop(0.35, rim + '70')
    reflection.addColorStop(1, rim + '00')
    c.globalCompositeOperation = 'screen'
    c.globalAlpha *= tear.strength * mouthLightOpacity(tear.exit) * Math.min(1, 0.8 + packFlashReflection(tear, reduced))
    c.fillStyle = reflection
    c.fillRect(-1, 0, 2, 1)
    c.restore()
    const prism = prismReflection(tear, reduced)
    if (prism) {
      c.beginPath()
      c.rect(-w / 2, mouthY, w, (1 - seal) * h)
      c.clip()
      c.globalCompositeOperation = 'screen'
      c.globalAlpha *= prism.power * 0.92
      for (const side of [-1, 1]) {
        c.save()
        c.translate(side * prism.offset * w, mouthY + prism.drop * w)
        c.rotate(-side * 0.42)
        c.scale(w * 0.12, w * 0.38)
        const tint = side < 0 ? '#14dcff' : '#f32bff'
        const sheen = c.createRadialGradient(0, 0, 0, 0, 0, 1)
        sheen.addColorStop(0, '#fffbef')
        sheen.addColorStop(0.14, tint)
        sheen.addColorStop(0.5, tint + '80')
        sheen.addColorStop(1, tint + '00')
        c.fillStyle = sheen
        c.fillRect(-1, -1, 2, 2)
        c.restore()
      }
    }
    c.restore()

    c.save()
    const flight = packExitFrame(tear.exit, reduced).strip
    c.globalAlpha *= 1 - flight
    c.translate(x, y)
    c.rotate(angle)
    c.translate(tear.direction * flight * w * 0.75, -flight * w * 1.2)
    const columns = packTearTeeth * 3
    const stripHeight = seal * h, columnWidth = w / columns
    for (let i = 0; i < columns; i++) {
      const u = (i + 0.5) / columns
      const { offset, rise, sin, cos } = sealBend(u, tear)
      c.save()
      c.transform(cos, sin, -sin, cos, (u - 0.5 + offset) * w, (seal - 0.5) * h - rise * w)
      const left = -columnWidth / 2, width = columnWidth + 0.45
      c.drawImage(canvas, i * canvas.width / columns, 0, canvas.width / columns, cut, left, -stripHeight, width, stripHeight)
      if (rise > 0) {
        c.fillStyle = `rgba(29, 15, 56, ${0.38 * Math.abs(sin)})`
        c.fillRect(left, -stripHeight, width, stripHeight)
        c.fillStyle = FOIL_SILVER
        c.fillRect(left, 0, width, 0.6 + Math.abs(sin) * 0.9)
      }
      c.restore()
    }
    c.restore()
  }
  function polygon(points, fill, stroke) {
    c.beginPath()
    points.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)))
    c.closePath()
    c.fillStyle = fill
    c.fill()
    if (stroke) {
      c.strokeStyle = stroke
      c.lineWidth = 1.5
      c.stroke()
    }
  }
  function deckFloor(w, h) {
    polygon(
      [
        [w * 0.08, h * 0.74],
        [w * 0.88, h * 0.69],
        [w * 0.98, h * 0.87],
        [w * 0.16, h * 0.94],
      ],
      METAL_INK,
      ELECTRIC_VIOLET,
    )
    polygon(
      [
        [w * 0.16, h * 0.94],
        [w * 0.98, h * 0.87],
        [w * 0.98, h * 0.89],
        [w * 0.16, h * 0.96],
      ],
      INK,
    )
    polygon(
      [
        [w * 0.18, h * 0.9],
        [w * 0.71, h * 0.86],
        [w * 0.7, h * 0.865],
        [w * 0.18, h * 0.906],
      ],
      CHROME_YELLOW,
    )
  }
  function impactMarks(x, y, width, height, angle, flash, featured) {
    c.save()
    c.translate(x, y)
    c.rotate(angle)
    c.globalAlpha = flash
    const spread = 1 - flash
    for (const side of [-1, 1]) {
      for (const end of [-1, 1]) {
        const dx = side * width, dy = end * height
        c.strokeStyle = side === end ? CHROME_YELLOW : ELECTRIC_VIOLET
        c.lineWidth = Math.max(1.5, width * (featured ? .023 : .014))
        c.beginPath()
        c.moveTo(dx * (.47 + .08 * spread), dy * (.46 + .06 * spread))
        c.lineTo(dx * (featured ? .72 : .61), dy * .59)
        c.stroke()
      }
    }
    c.restore()
  }
  function beginExchange(changing, nextCards, hero) {
    // Preserve the actual pose on screen, including a half-finished swipe or previous drop.
    const departing = []
    if (changing) {
      const exitTracks = exhibitTracks(cards, mode === 'binder' ? Math.floor(cards.length / 2) : 0)
      for (const { index } of drawOrder) {
        const box = picking[index]
        if (!box || !sheets[index]) continue
        departing.push({ card: cards[index], sheet: sheets[index], box, track: exitTracks[index],
          mounted: false, index })
        sheets[index] = null
      }
    }
    clear()
    outgoing = departing
    entrance = changing && exhibitTracks(nextCards, hero)
  }
  function drawDeparting(height, mounted) {
    if (!outgoing.length) return
    for (const item of outgoing) {
      if (Boolean(item.mounted) !== mounted) continue
      const flight = flyOut(age, item.track)
      const [x, y, width, cardHeight, , angle] = item.box
      scaled(item.sheet, x + flight.x * height, y - flight.y * height,
        width, cardHeight, angle - flight.roll, item.card)
    }
  }
  function showBinder(list, page = 0, key) {
    if (!resumeExhibit('binder', key)) {
      beginExchange(mode === 'binder' && page !== binderPage, list, Math.floor(list.length / 2))
      sheets = list.map(card => (card ? prints.sheet('front', card, prints.tableWidth) : null))
    }
    exhibitKey = key
    binderPage = page
    hovered = -1
    age = 0
    mode = 'binder'
    cards = list
    drawOrder = list.map((_, index) => ({ index, z: deskSlot(index, list.length).z }))
    drawOrder.sort((a, b) => a.z - b.z)
  }
  function showCarousel(list, index, direction = 0, key) {
    if (!resumeExhibit('carousel', key)) {
      beginExchange(mode === 'carousel' && direction !== 0, list, 0)
      sheets = list.map(card => prints.sheet(touchStage.matches ? 'flat-front'
        : rarity(card) === 1 || (rarity(card) === 0 && card.isFoil) ? 'inspect-front' : 'front', card, prints.tableWidth))
    }
    exhibitKey = key
    mode = 'carousel'
    age = 0
    cards = list
    carousel.open(index, 0)
  }
  let largePack = false
  function showPack(value, rearSeries = [], large = false) {
    clear()
    largePack = large
    const series = Number(value) || 1
    mode = 'pack'
    age = 0
    packAngleOffset = 0
    sheets = [series, ...rearSeries].map(seriesId => prints.sheet('pack', { seriesId }, touchStage.matches ? 512 : 1024))
  }
  const seal = 1 - packCut, packAngle = -0.04
  function packSize(w, h) {
    const height = largePack ? Math.min(h * .86, w * (sheets.length > 1 ? .95 : 1.15))
      : Math.min(h * 0.77, w * (sheets.length > 1 ? 0.79 : 0.97))
    return { pw: height * 2 / 3, ph: height }
  }
  function packFront(w, h) {
    const { pitch, yaw, roll, bob, inspection, free } = packPose
    const { pw, ph } = packSize(w, h)
    const scale = 1 + inspection * 0.14
    return {
      x: w / 2,
      y: h / 2 - bob * ph / packHeight,
      pw: pw * scale * Math.cos(yaw),
      ph: ph * scale * Math.cos(pitch),
      angle: -roll + packAngleOffset * free,
    }
  }
  function packSeal(w, h) {
    if (mode !== 'pack') return null
    const { x, y, pw, ph, angle } = packFront(w, h)
    const point = (dx, dy) => [
      x + dx * Math.cos(angle) - dy * Math.sin(angle),
      y + dx * Math.sin(angle) + dy * Math.cos(angle),
    ]
    return sealFrame(point(-pw / 2, (seal - 0.5) * ph), point(pw / 2, (seal - 0.5) * ph), point(0, -ph / 2), point(0, ph / 2))
  }
  function showShop(selected, editions, layout) {
    const same = mode === 'shop' && cards.length === editions.length && cards.every((card, i) =>
      card.id === editions[i].id && card.coverRevision === editions[i].coverRevision)
    if (!same) {
      clear()
      shopSelection = createShelfSelection(editions, selected)
      sheets = editions.map(({ id }) => prints.sheet('pack', { seriesId: id }, 768))
    }
    shopSelection.select(selected)
    mode = 'shop'
    shopLayout = layout
    cards = editions
  }
  let inspectionOrigin = null
  function captureInspectionOrigin(id, slot) {
    const source = picking[slot ?? cards.findIndex(c => c.id === id)]
    inspectionOrigin = null
    if (!source || !['binder', 'carousel', 'reveal'].includes(mode)) return
    const rect = canvas.getBoundingClientRect()
    inspectionOrigin = [rect.left + source[0], rect.top + source[1], source[2]]
  }
  function showInspect(card, sweep = 1, compact = false, turning = false, frontSheet) {
    const same = mode === 'inspect' && cards[0]?.id === card.id
    let previous = null
    if (turning && mode === 'inspect' && canvas.width && canvas.height) {
      // The departing snapshot slides with the card. Keep its stationary floor out of the snapshot.
      if (cards[0]?.sealed || cards[0]?.sealBrokenAt != null)
        draw(canvas.clientWidth,canvas.clientHeight,0,false,null,null,true)
      previous = document.createElement('canvas')
      previous.width = canvas.width
      previous.height = canvas.height
      previous.getContext('2d').drawImage(canvas, 0, 0)
    }
    const startsFoil = same && card.isFoil && !cards[0]?.isFoil && sweep === 0
    if (mode === 'binder' || mode === 'carousel') {
      parkedExhibit = { mode, sheets, key: exhibitKey }
      sheets = []
    }
    clear(true)
    departingInspect = previous
    inspectEntry = inspectionOrigin
    inspectionOrigin = null
    if (inspectEntry) {
      const rect = canvas.getBoundingClientRect()
      inspectEntry[0] -= rect.left
      inspectEntry[1] -= rect.top
    }
    mode = 'inspect'
    compactInspect = compact
    cards = [card]
    foilSweep = [sweep]
    age = 0
    sheets = [
      frontSheet ?? prints.sheet('inspect-front', card, prints.detailWidth),
      prints.sheet('back', card, Math.min(prints.detailWidth, 2048)),
    ]
    if (!same || turning) {
      rotation = target = 0
      if (turning) twist = 0
    } else if (startsFoil) {
      twist = 0
      rotation = target = Math.round(rotation / TAU) * TAU
    }
  }
  function revealPack(list, slots, sweeps = [], compact = false, index = slots.at(-1) ?? 0) {
    const same = mode === 'reveal' && cards.length === list.length && cards.every((card, i) => card.id === list[i]?.id)
    clear()
    mode = 'reveal'
    cards = list
    if (!same) {
      age = 0
      flips = []
    }
    for (const index of slots) turned.add(index)
    revealCompact = compact
    if (compact) carousel.open(index, 0)
    foilSweep = sweeps.slice()
    sheets = [
      ...list.map((card, i) => touchStage.matches && compact && !turned.has(i) ? null : revealFront(card)),
      ...list.map((card) => prints.sheet('back', card, prints.tableWidth)),
    ]
  }
  function revealFront(card) {
    const animatedInk = card.isFoil || card.didLimitBreak
    const kind = touchStage.matches ? animatedInk ? 'flat-reveal-front' : 'flat-front' : animatedInk ? 'inspect-front' : 'front'
    return prints.sheet(kind,
      card.didLimitBreak ? { ...card, revealInk: true } : card, prints.tableWidth)
  }
  function showArena(fighters, options = {}) {
    const previousGround = mode === 'arena' && arenaPreview && combatGroundPrint
      ? { print: combatGroundPrint, layout: groundLayout, slots: arenaSeat, y: arenaGroundHeight(arenaSeat, groundLayout) } : null
    clear()
    mode = 'arena'
    arenaPreview = Boolean(options.preview)
    homePreview = Boolean(options.homePreview)
    portraitPreview = Boolean(options.portraitPreview)
    arenaRelay = options.relayFormation
    age = 0
    cards = fighters
    dead = new Set()
    arenaVitals.clear()
    strike = null
    arenaSeat = arenaSlots(fighters, options)
    combatGroundPrint = null
    groundLayout = arenaGroundLayout(arenaSeat, options)
    groundTransition = null
    if (!options.compact && !homePreview) {
      combatGroundPrint = document.createElement('canvas')
      combatGroundPrint.width = 1536
      combatGroundPrint.height = 608
      paintArenaGround(combatGroundPrint.getContext('2d'), 1536, 608, arenaSeat, groundLayout)
      if (!arenaPreview) groundTransition = previousGround
    }
    plates = arenaPlaques(arenaSeat, arenaPreview && !homePreview)
    arenaFocus = options.compact ? { pair: ['player', 'enemy'].map(side => fighters.find(f => f.side === side)?.key) } : null
    arenaFoilArrival.clear()
    if (!options.preview) {
      for (const fighter of openingArenaLineup(fighters, options.mode)) markFoilArrival(fighter)
    }
    versus = matchup(
      arenaSeat.find((slot) => slot.f.side === 'player'),
      arenaSeat.find((slot) => slot.f.side === 'enemy'),
    )
    sheets = arenaSeat.map(({ f }) => prints.sheet(f.mystery ? 'hidden'
      : touchStage.matches && rarity(f) !== 4 ? 'flat-front' : rarity(f) === 4 ? 'inspect-front' : 'front', f, prints.tableWidth))
  }
  function applySnapshot(e) {
    arenaVitals.set(e.actor, { hp: e.actorHp, shield: e.actorShield })
    arenaVitals.set(e.target, { hp: e.hp, shield: e.shield })
    for (const key of e.shieldBreaks?.keys() ?? []) arenaVitals.set(key, { ...arenaVitals.get(key), shield: 0 })
    if (e.ko) dead.add(e.target)
  }
  function showMatchup(pair) {
    if (arenaFocus && !arenaRelay && pair.some(key => !arenaFocus.pair.includes(key))) {
      arenaFocus.pair = pair
      arenaFocus.seats = null
    }
    versus = matchup(...pair.map(key => arenaSeat.find(slot => slot.f.key === key)))
  }
  function attack(e, clock) {
    const backs = new Map()
    strike = { event: e, clock, backs }
    const actor = arenaSeat.find(({ f }) => f.key === e.actor)
    const target = arenaSeat.find(({ f }) => f.key === e.target)
    const turning = new Set((e.casts || []).filter(cast => cast.gamble).map(cast => cast.actor))
    if (e.ko) turning.add(e.target)
    for (const key of turning) {
      const i = arenaSeat.findIndex(({f}) => f.key === key)
      if (i < 0) continue
      const backIndex = arenaSeat.length + i
      backs.set(key, sheets[backIndex] ??= prints.sheet('back', arenaSeat[i].f, prints.tableWidth))
    }
    showMatchup(e.matchupPair)
    if (e.shieldBefore !== undefined) arenaVitals.set(e.target, { ...arenaVitals.get(e.target), shield: e.shieldBefore })
    for (const [key, shield] of e.shieldBreaks ?? []) arenaVitals.set(key, { ...arenaVitals.get(key), shield })
    markFoilArrival(actor?.f)
    markFoilArrival(target?.f)
  }
  function markFoilArrival(fighter) {
    if (fighter?.isFoil && !fighter.mystery && !arenaFoilArrival.has(fighter.key)) {
      arenaFoilArrival.set(fighter.key, age)
    }
  }
  function draw(width, height, dt, reduced, tear = null, turn = null, omitFountain = false) {
    if (mode === 'arena' && strike) reduced = false
    const ratio = canvas.width / (battleViewport?.width ?? width),
      w = width,
      h = height
    c.setTransform(ratio, 0, 0, ratio, 0, 0)
    c.imageSmoothingQuality = 'high'
    c.clearRect(0, 0, canvas.width / ratio, canvas.height / ratio)
    if (battleViewport) c.translate(battleViewport.left, battleViewport.top)
    age += dt
    foilTime = reduced ? 0 : age
    const tiltBlend = reduced ? 1 : 1 - Math.exp(-dt * 12)
    tiltX += ((reduced ? 0 : tiltTargetX) - tiltX) * tiltBlend
    tiltY += ((reduced ? 0 : tiltTargetY) - tiltY) * tiltBlend
    picking = []
    if (age >= (mode === 'binder' ? deskExitEnd : flightEnd) || reduced) {
      for (const item of outgoing) item.sheet.dispose()
      outgoing = []
    }
    if (age >= (mode === 'binder' ? deskExchangeEnd : exchangeEnd) || reduced) entrance = false
    if (mode === 'binder') {
      const bounds = deskFrame(cards.length)
      const unit = Math.min(w / bounds.width, h / bounds.height)
      for (const item of outgoing) {
        const [x, y, width, cardHeight, , angle] = item.box
        const pose = deskDeparture(age, { x: (x - w / 2) / unit, y: (h / 2 - y) / unit, roll: -angle }, item.index)
        scaled(item.sheet, w / 2 + pose.x * unit, h / 2 - pose.y * unit, width, cardHeight, -pose.roll, item.card)
      }
      for (const { index } of drawOrder) {
        const slot = deskSlot(index, cards.length)
        const pose = entrance ? deskArrival(age, slot, index, cards.length) : slot
        if (pose.visible === false) continue
        const focus = !entrance && hovered === index && !reduced ? 1 : 0
        const hoveredPose = deskHoverPose({ ...slot, ...pose }, focus)
        const scale = hoveredPose.scale
        const x = w / 2 + hoveredPose.x * unit, y = h / 2 - hoveredPose.y * unit
        const cw = scale * unit * 1.55 * Math.cos(slot.yaw)
        const ch = scale * unit * 2.17 * Math.cos(slot.pitch)
        const angle = -hoveredPose.roll
        scaled(sheets[index], x, y, cw, ch, angle, cards[index], null, 1, slot.yaw, slot.pitch)
        picking[index] = [x, y, cw, ch, undefined, angle]
      }
    } else if (mode === 'carousel') {
      drawDeparting(h, false)
      carousel.update(dt, reduced)
      const unit = Math.min(w / carouselFrame.width, h / carouselFrame.height)
      drawOrder = cards.map((_, index) => {
        const slot = carousel.slot(index)
        const drop = entrance && dropIn(age, entrance[index])
        return { ...slot, index, drop, z: slot.z + restingLidNormal.z * (drop?.distance || 0) }
      }).sort((a, b) => a.z - b.z)
      for (const slot of drawOrder) {
        const { index, scale, drop } = slot
        if (drop && !drop.visible) continue
        const depth = (drop?.distance || 0) * unit
        const x = w / 2 + (slot.x + (drop?.x || 0)) * unit + restingLidNormal.x * depth
        const y = h / 2 - (slot.y + (drop?.y || 0)) * unit - restingLidNormal.y * depth
        const yaw = slot.yaw + tiltX + (drop?.yaw || 0), pitch = tiltY + (drop?.pitch || 0)
        const cw = 1.55 * scale * unit * Math.cos(yaw)
        const ch = 2.17 * scale * unit * Math.cos(pitch)
        if (x + cw / 2 < 0 || x - cw / 2 > w) continue
        const angle = -slot.roll + tiltX * .1 - (drop?.roll || 0)
        if (drop?.flash > 0) impactMarks(x, y, cw, ch, angle, drop.flash, index === 0)
        scaled(sheets[index], x, y, cw, ch, angle, cards[index], null, 1, yaw, pitch)
        picking[index] = [x, y, cw, ch, undefined, angle]
      }
    } else if (mode === 'shop') {
      const { columns, pitch } = shopLayout
      const u = Math.min(w / shopLayout.width, h / shopLayout.height)
      shopSelection.update(dt, reduced)
      for (let row = 0; row < shopLayout.rows; row++) {
        const tray = shelfRow(row, cards.length, columns, pitch), tw = tray.width * u
        const y = h / 2 - (tray.y - shopCenter) * u
        if (y < -u || y > h + u) continue
        c.save(); c.translate(w / 2, y); c.rotate(-Math.atan(shelfSlope))
        polygon([[-tw/2+.14*u,-.22*u],[tw/2-.14*u,-.22*u],[tw/2,.12*u],[tw/2-.14*u,.25*u],[-tw/2+.14*u,.25*u],[-tw/2,.12*u]], '#302441')
        for (let j=0;j<tray.size;j++) {
          const x=(j-(tray.size-1)/2)*2.04*u
          c.save(); c.translate(x+.07*u,0); c.scale(.96*u,.18*u)
          const shadow=c.createRadialGradient(0,0,.05,0,0,1)
          shadow.addColorStop(0,'#100c1eb0'); shadow.addColorStop(.4,'#100c1e60'); shadow.addColorStop(1,'#100c1e00')
          c.fillStyle=shadow; c.fillRect(-1,-1,2,2); c.restore()
        }
        polygon([[-tw/2+.14*u,.25*u],[tw/2-.14*u,.25*u],[tw/2-.14*u,.37*u],[-tw/2+.14*u,.37*u]], ELECTRIC_VIOLET)
        c.fillStyle='#fff000'; c.fillRect(-tw/2+.14*u,.25*u,tw-.28*u,.018*u)
        for(let j=0;j<tray.size;j++) {
          const { amount, pulse } = shopSelection.entries[row * columns + j]
          const half = .61 * (1 + .24 * pulse)
          c.globalAlpha = Math.max(amount, pulse)
          c.fillRect(((j - (tray.size - 1) / 2) * 2.04 - half) * u, .265 * u, 2 * half * u, .09 * u)
        }
        c.restore()
      }
      sheets.forEach((sheet, i) => {
        const slot = shelfSlot(i, -1, cards.length, columns, pitch)
        const highlight = shopSelection.entries[i]
        const { lift, scale, rimScale, rimOpacity } = shelfSelectionPose(shopLayout, highlight)
        const x = w / 2 + slot.x * u, y = h / 2 - (slot.y + lift - shopCenter) * u
        const ph = (2.55 * scale / .81) * u
        if (y < -ph / 2 || y > h + ph / 2) return
        const pw = ph * 2 / 3, angle = .085
        if (rimOpacity > 0) {
          const edge = Math.max(2, .06 * u), rw = (pw + .23 * u) * rimScale, rh = (ph + .23 * u) * rimScale
          c.save()
          positionPackBody(x, y, angle)
          c.globalAlpha = rimOpacity
          c.fillStyle = '#fff000'
          c.fillRect(-rw / 2, -rh / 2, rw, rh)
          c.globalAlpha = highlight.amount
          c.fillStyle = ELECTRIC_VIOLET
          c.fillRect(-pw / 2 - edge, -ph / 2 - edge, pw + 2 * edge, ph + 2 * edge)
          c.restore()
        }
        scaled(sheet, x, y, pw, ph, angle)
        picking[i] = [x, y, pw, ph, undefined, angle]
      })
    } else if (mode === 'inspect') {
      rotation += (target - rotation) * (reduced ? 1 : 1 - Math.exp(-dt * 13))
      const inspectionFrame = cards[0].sealed || cards[0].sealBrokenAt != null ? fountainFrame : compactInspect ? carouselFrame : null
      const yaw = (rotation + tiltX) * (turn?.flip ?? 1) + (turn?.yaw ?? 0) + rock(frames.get(0)),
        pitch = twist + tiltY,
        cardH = (inspectionFrame
          ? Math.min(w / inspectionFrame.width, h / inspectionFrame.height) * 2.17
          : Math.min(h * 0.87, w * 1.25)) * Math.cos(tiltY),
        cardW = cardH * (1024 / 1434),
        cos = Math.cos(yaw)
      const seal = inspectRuneProgress(cards[0], reduced)
      const floorClock = fountainTime(cards[0], reduced)
      if (seal < 1 && !omitFountain) paintFountain(c,w,h,yaw,floorClock,seal,false)
      c.save()
      const travel = inspectEntry && !reduced ? ease(clamp(age / 0.32, 0, 1)) : 1
      c.translate(
        inspectEntry ? inspectEntry[0] + (w * 0.5 - inspectEntry[0]) * travel : w * 0.5,
        inspectEntry ? inspectEntry[1] + (h * 0.5 - inspectEntry[1]) * travel : h * 0.5,
      )
      if (inspectEntry) {
        const scale = inspectEntry[2] / cardW + (1 - inspectEntry[2] / cardW) * travel
        c.scale(scale, scale)
      }
      if (turn) {
        const approach = 1 - turn.travel
        c.translate(turn.direction * cardW * .87 * approach, 0)
        c.rotate(-turn.direction * .065 * approach)
        c.scale(1 - .05 * approach, 1 - .05 * approach)
      }
      const sweep = foilSweep[0] ?? 1
      const shiver = !reduced && sweep > 0 && sweep < .32 ? Math.sin(sweep * 59) * (.32 - sweep) * .075 : 0
      c.rotate(twist * 0.035 + tiltX * 0.1 + shiver)
      const faceWidth = Math.max(3, cardW * Math.abs(cos))
      const { a, b, e, f } = c.getTransform()
      const scale = Math.hypot(a, b) / ratio
      picking[0] = [e / ratio, f / ratio, faceWidth * scale, cardH * scale, undefined, Math.atan2(b, a)]
      if (seal < 1) paperRuneBands(c,cardW,yaw,seal,foilTime,false)
      if (cos > 0.01 && sheets[0].drawPaper) {
        c.save()
        c.translate(-faceWidth / 2, -cardH / 2)
        c.scale(faceWidth / 640, cardH / 896)
        sheets[0].drawPaper(c, Math.sin(yaw), pitch, foilTime, sweep, frames.get(0))
        c.restore()
      } else {
        const sheet = sheets[cos >= 0 ? 0 : 1]
        scaled(sheet, 0, 0, faceWidth, cardH)
      }
      if (cos < -0.01) {
        drawBackReflection(c, faceWidth, cardH, cards[0].mystery ? 0 : rarity(cards[0]), Math.sin(yaw), pitch * 0.4, foilTime, cards[0].isFoil ? sweep : 0)
        if (!cards[0].mystery && cards[0].isFoil) kiraBack(faceWidth, cardH, rarity(cards[0]), sweep, false, Math.sin(yaw))
      }
      if (seal < 1) paperRuneBands(c,cardW,yaw,seal,foilTime,true)
      if (cos > .01 && cards[0].newBadge) drawNewBadge(c,faceWidth,cardH,foilTime)
      c.restore()
      if (seal < 1 && !omitFountain) paintFountain(c,w,h,yaw,floorClock,seal,true)
      if (departingInspect && turn && turn.travel < 1) {
        const exit = turn.direction * turn.travel
        c.save()
        c.translate(w/2 - exit*(w*.55 + cardW*.72), h/2)
        c.scale(1 - .12*turn.travel, 1 - .03*turn.travel)
        c.drawImage(departingInspect, -w/2, -h/2, w, h)
        c.restore()
      } else departingInspect = null
    } else if (mode === 'pack') {
      if (tear?.exit === 1) return
      const { pw, ph } = packSize(w, h)
      const exit = tear?.exit ?? 0
      const { x, y, pw: fw, ph: fh, angle } = packFront(w, h)
      const departure = packExitFrame(exit, reduced)
      c.save()
      c.translate(x, y + departure.y * fh)
      c.scale(departure.scale, departure.scale)
      c.translate(-x, -y)
      c.globalAlpha = departure.opacity
      if (sheets.length > 1) {
        const { pitch, yaw } = packPose
        c.save()
        c.globalAlpha = departure.pileOpacity
        c.translate(x, y)
        c.rotate(angle)
        c.scale(Math.cos(yaw), Math.cos(pitch))
        for (let i = sheets.length - 1; i > 0; i--) {
          const side = i % 2 === 1 ? -1 : 1, layer = Math.floor((i - 1) / 2)
          scaled(sheets[i], side * pw * (0.32 + layer * 0.12), ph * (-0.025 - layer * 0.04),
            pw, ph, side * (0.21 + layer * 0.12) + packAngle)
        }
        c.restore()
      }
      const opacity = mouthLightOpacity(exit)
      if (tear?.progress && tear.strength && opacity) {
        packRadiance ??= createPackRadiance(touchStage.matches)
        packRadiance.paint(tear, age, reduced)
        const mouth = (seal - 0.5) * fh
        const lightWidth = fw * (packLightTier(tear.rank).burst?.spread ?? fieldWidth)
        c.save()
        positionPackBody(x, y, angle)
        c.globalAlpha *= opacity
        c.drawImage(packRadiance.canvas, -lightWidth / 2, mouth - fieldAbove * fw,
          lightWidth, (fieldAbove + fieldBelow) * fw)
        c.restore()
      }
      if (tear?.progress > 0 && tear.strength > 0) {
        drawTornPack(sheets[0].canvas, x, y, fw, fh, angle, tear, reduced)
      } else scaled(sheets[0], x, y, fw, fh, angle)
      c.restore()
    } else if (mode === 'reveal') {
      const narrow = w / h < 1.1,
        cols = Math.min(cards.length, narrow ? 3 : 5),
        unit = Math.min(w / carouselFrame.width, h / carouselFrame.height),
        cw = Math.min(w / (cols + 0.6), h / (narrow && cards.length > cols ? 3.6 : 1.98)),
        ch = cw * 1.5
      const p = reduced ? 1 : ease(clamp(age / 0.56, 0, 1))
      if (revealCompact) carousel.update(dt, reduced)
      drawOrder = cards.map((_, index) => ({ index, ...(revealCompact ? carousel.slot(index) : {}) }))
      if (revealCompact) drawOrder.sort((a, b) => a.z - b.z)
      for (const slot of drawOrder) {
        const i = slot.index, card = cards[i]
        const row = narrow && i > 2 ? 1 : 0,
          items = row ? cards.length - 3 : Math.min(cols, cards.length),
          cardW = revealCompact ? unit * 1.55 * slot.scale : cw,
          cardH = revealCompact ? unit * 2.17 * slot.scale : ch
        const columnX = revealCompact ? 0 : ((i % cols) - (items - 1) / 2) * cw * 1.1
        const x = w / 2 + (revealCompact ? slot.x * unit : columnX * p),
          y = h / 2 + (revealCompact ? -slot.y * unit : (narrow && cards.length > cols ? (row - 0.5) * ch * 1.1 * p : 0) + ch * 0.1 * (1 - p))
        if (x + cardW / 2 < 0 || x - cardW / 2 > w) continue
        const elapsed = age - (flips[i] ?? -1)
        const turn = reduced || elapsed >= .30 ? 1 : ease(clamp(elapsed / .30, 0, 1))
        const open = turned.has(i)
        const revealed = open && turn >= .5
        const beat=frames.get(i)
        const zoom=1+(beat?.depth ?? 0)*(revealCompact || cards.length>1 ? .094 : .16)+(beat?.push ?? 0)*.48
        const width = open ? Math.max(2, cardW * zoom * Math.abs(Math.cos(turn * Math.PI))*Math.cos(rock(beat))) : cardW
        const sweep = foilSweep[i] ?? 1
        const shiver = !reduced && sweep > 0 && sweep < .32 ? Math.sin(sweep * 59) * (.32 - sweep) * .072 : 0
        const lift = (beat?.lift ?? 0)*cardH/2.17
        const jitter = (beat?.shake ?? 0)*Math.sin(age*103)*cardW*.36
        if (beat?.pillar) drawPaperAscension(c,x,y+cardH*.55,cardW,beat.t,beat.pillar,card.isMaxBreakNow,beat.compact || beat.multiCard,beat.phase==='ascend')
        const roll = (revealCompact ? -slot.roll : narrow ? 0 : (i - 2) * 0.032) + shiver
        scaled(sheets[revealed ? i : i + cards.length], x+jitter, y-lift, width, cardH*zoom, roll,
          revealed ? card : null, revealed ? null : card, sweep, rock(beat), 0, beat)
        if (beat) drawPaperReveal(c,x+jitter,y-lift,cardW,rarity(card),beat)
        if (revealed && isNewReveal(card)) {
          c.save()
          c.translate(x+jitter,y-lift)
          c.rotate(roll)
          drawNewBadge(c,width,cardH*zoom,foilTime)
          c.restore()
        }
        const statAnchor = {x:w/2+columnX, bottom:revealCompact ? h/2+unit*1.085 : y+ch/2,
          width:revealCompact ? unit*1.55 : cw}
        picking[i] = [x+jitter, y-lift, cardW*zoom, cardH*zoom, statAnchor, roll]
      }
    } else if (mode === 'arena') {
      cardFeet.clear()
      healthAnchors.clear()
      const portrait = arenaFocus && !arenaPreview ? matchMedia('(orientation: portrait)').matches : w / h < 0.86
      if (arenaFocus && (!arenaFocus.seats || arenaFocus.portrait !== portrait)) {
        arenaFocus.portrait = portrait
        arenaFocus.seats = compactArenaSlots(arenaSeat, arenaFocus.pair, portrait, !arenaPreview)
      }
      const base = arenaFocus?.seats || arenaSeat
      const groundProgress = arenaGroundBlend(age, reduced)
      if (groundProgress === 1) groundTransition = null
      const seats = (arenaRelay?.seats(base) ?? base).map(slot => {
        if (!groundTransition) return slot
        const from = groundTransition.slots.find(s => s.f.id === slot.f.id && slot.f.side === 'player')
        if (!from) return { ...slot, scale: slot.scale * (.88 + .12 * groundProgress) }
        return { ...slot, ...Object.fromEntries(['x', 'y', 'z', 'scale', 'yaw', 'roll']
          .map(key => [key, from[key] + (slot[key] - from[key]) * groundProgress])) }
      })
      const bounds = homePreview ? homePreviewFrame(seats.length, portraitPreview)
        : arenaFocus ? compactArenaFrame(seats.length, portrait, !arenaPreview) : { width: 9.3, height: 5.32 }
      const unit = Math.min(w / bounds.width, h / bounds.height)
      const frame = strike?.clock.frame, e = strike?.event, progress = frame?.t ?? 1
      const flightBounds = arenaFlightBounds(w, h, unit, battleViewport)
      const actor = seats.find(s => s.f.key === e?.actor), target = seats.find(s => s.f.key === e?.target)
      const landed = strike?.clock.impacted && !e.quiet && !e.quietDamage && e.type !== 'dodge'
      const sourcePoint = {}, targetPoint = {}, departingPoint = {}, burstPoints = []
      const screenPoint = slot => ({ x: w/2 + slot.x*unit, y: h/2 - slot.y*unit, scale: slot.scale, roll: -slot.roll })
      const targetHome = target && screenPoint(target)
      const ground = seats[0]?.grounded
      c.save()
      if (landed && !reduced) {
        const dx = target.x - actor.x, dy = target.y - actor.y, len = Math.hypot(dx, dy) || 1
        const kick = unit * frame.recoil * (e.heavy || e.ko ? .085 : .025)
        c.translate(dx / len * kick, -dy / len * kick)
        if (frame.burst) c.translate(unit * frame.burst.kickX, -unit * frame.burst.kickY)
        if (e.heavy || e.ko || e.type === 'burst') {
          const zoom = .035 * (1 - frame.recovery)
          c.translate(-w * zoom / 2, -h * zoom / 2)
          c.scale(1 + zoom, 1 + zoom)
        }
      }
      if (combatGroundPrint) {
        const targetY = arenaGroundHeight(arenaSeat, groundLayout)
        const groundY = groundTransition ? groundTransition.y + (targetY - groundTransition.y) * groundProgress : targetY
        const layout = groundTransition ? { ...groundLayout,
          width: groundTransition.layout.width + (groundLayout.width - groundTransition.layout.width) * groundProgress } : groundLayout
        const surfaceY = h / 2 - (groundY + arenaGroundSize.top * Math.cos(.2)) * unit
        const project = ([x, z]) => [w / 2 + x * unit, surfaceY + z * Math.sin(.2) * unit]
        const outline = arenaGroundOutline(0, layout).map(project)
        const lip = arenaGroundSize.thickness * unit
        polygon([...outline.slice(3, 7), ...outline.slice(3, 7).reverse().map(([x, y]) => [x, y + lip])], INK)
        const drawGround = image => c.drawImage(image, w / 2 - layout.width * unit / 2,
          surfaceY - layout.depth * Math.sin(.2) * unit / 2, layout.width * unit, layout.depth * Math.sin(.2) * unit)
        drawGround(combatGroundPrint)
        if (groundTransition) {
          c.save(); c.globalAlpha = 1 - groundProgress
          drawGround(groundTransition.print); c.restore()
        }
        c.save()
        c.beginPath()
        outline.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y))
        c.closePath(); c.clip()
        for (const slot of seats) {
          if (dead.has(slot.f.key) || slot === target && e?.ko && frame.recovery > 0) continue
          const cast = e?.casts?.find(item => item.actor === slot.f.key)
          const pose = e ? battlePose(slot, actor, target, e, frame, strike ? false : reduced, flightBounds, cast) : slot
          const foot = arenaGroundPoint(pose.x, pose.z)
          const height = Math.max(0, pose.y - pose.scale * (1.085 * Math.abs(Math.cos(pose.roll))
            + .775 * Math.abs(Math.sin(pose.roll))) - arenaGroundSurface(groundY, pose.z))
          const spread = pose.scale * (1 + Math.min(height, 2) * .17)
          const [sx, sy] = project([foot.x, foot.z])
          c.save(); c.translate(sx, sy); c.scale(.95 * spread * unit, .31 * spread * Math.sin(.2) * unit)
          const shade = c.createRadialGradient(0, 0, 0, 0, 0, 1)
          shade.addColorStop(0, 'rgba(0,0,0,.9)')
          shade.addColorStop(.59, 'rgba(0,0,0,.6)')
          shade.addColorStop(1, 'transparent')
          c.globalAlpha = .48 / (1 + height * .8)
          c.fillStyle = shade; c.fillRect(-1, -1, 2, 2); c.restore()
        }
        c.restore()
      } else if (ground) {
        const half = 4.9 * ground.widthScale * unit
        const back = h / 2 - podiumSurface(ground, -1.8) * unit
        const front = h / 2 - podiumSurface(ground, 1.8) * unit
        const left = w / 2 - half, right = w / 2 + half
        polygon([[left + half * .1, back], [right - half * .1, back], [right, front], [left, front]], METAL_INK, ELECTRIC_VIOLET)
        polygon([[left, front], [right, front], [right, front + .18 * unit], [left, front + .18 * unit]], INK)
      } else if (!arenaFocus && !homePreview) deckFloor(w, h)
      if (arenaPreview && !arenaFocus && !homePreview && !combatGroundPrint) {
        for (const slot of seats) {
          c.save()
          const footY = ground ? h / 2 - podiumSurface(ground, slot.z) * unit : h * (.81 - .025 * slot.x / 4)
          c.translate(w / 2 + slot.x * unit, footY)
          c.scale(unit * slot.scale * 1.12, unit * slot.scale * .11)
          const shade = c.createRadialGradient(0, 0, 0, 0, 0, 1)
          shade.addColorStop(0, 'rgba(0,0,0,.25)')
          shade.addColorStop(.55, 'rgba(0,0,0,.11)')
          shade.addColorStop(1, 'transparent')
          c.fillStyle = shade
          c.fillRect(-1,-1,2,2)
          c.restore()
        }
      }
      const anchored = !arenaPreview && (seats.length > 2 || (arenaFocus && portrait))
      const cameraTransform = anchored && c.getTransform()
      function cardSilhouette(matrix, cw, ch, depth) {
        return arenaCardSilhouette(arenaCardCorners.map(([sx, sy]) => {
          const x = sx * cw / 2, y = sy * ch / 2
          return [(matrix.a * x + matrix.c * y + matrix.e) / ratio - (battleViewport?.left ?? 0),
            (matrix.b * x + matrix.d * y + matrix.f) / ratio - (battleViewport?.top ?? 0)]
        }), depth)
      }
      const order = ground || arenaRelay || homePreview || combatGroundPrint ? [...seats.entries()].sort((a, b) => a[1].z - b[1].z) : seats.entries()
      // PvP motion communicates attack direction and contact; keep it full size
      // even when the device asks other screens to reduce decorative motion.
      const battleReduced = Boolean(strike) ? false : reduced
      let depth = 0
      for (const [i, slot] of order) {
        depth++
        const { f } = slot
        const cast = e?.casts?.find(item => item.actor === f.key)
        const pose = e ? battlePose(slot, actor, target, e, frame, battleReduced, flightBounds, cast) : slot
        const lift = arenaPreview && !homePreview ? combatGroundPrint
          ? reduced ? 0 : .025 * Math.sin(age * 1.55 + i * 2.3) : previewCardLift(age, i, reduced) : 0
        const performance = !battleReduced && cast && castPose(frame, cast)
        const departing = slot === target && e?.ko && frame.recovery > 0
        const perspective = departing ? 0 : (pose.z - slot.z) * .12
        const faceScale = pose.scale * (1 + perspective * .38)
        let x = w / 2 + unit * pose.x, y = h / 2 - unit * (pose.y + lift + perspective)
        let cw = unit * faceScale * 1.55 * (pose.width ?? 1), ch = unit * faceScale * 2.17
        const castIndex = e?.type === 'burst' ? (e.members || []).indexOf(f.key) : -1
        const casting = castIndex >= 0 && strike.clock.elapsed >= 0 && progress < 1 && !battleReduced
        if (casting) {
          const wave = Math.sin(Math.PI * frame.motionTime)
          const offset = e.type === 'burst' ? castIndex - 1 : slot.x < 0 ? -1 : 1
          x += (w / 2 + offset * unit * (portrait ? .83 : 1.55) - x) * wave
          y += (h / 2 - unit * .4 - y) * wave
          cw += (unit * (portrait ? .8 : 1.32) - cw) * wave
          ch = cw * 1.4
          burstPoints[castIndex] = { x, y, scale: cw / (1.55*unit) }
        }
        if (slot === actor) Object.assign(sourcePoint, { x, y, scale: pose.scale })
        if (anchored) {
          if (departing || (casting && e.compactPresentation) || (!casting && dead.has(f.key))) {
            healthAnchors.set(f.key, { ...arenaSlotFoot(slot, slot.roll, slot.scale, unit, w, h), width: slot.scale * 1.55 * unit, depth })
          } else {
            const cos = Math.abs(Math.cos(pose.roll)), sin = Math.abs(Math.sin(pose.roll))
            const footY = y + (ch * cos + cw * sin) / 2
            healthAnchors.set(f.key, {
              x: (cameraTransform.a * x + cameraTransform.e) / ratio - (battleViewport?.left ?? 0),
              y: (cameraTransform.d * footY + cameraTransform.f) / ratio - (battleViewport?.top ?? 0),
              width: (cw * cos + ch * sin) * cameraTransform.a / ratio,
              depth,
            })
          }
        }
        if (slot === target) {
          Object.assign(targetPoint, departing ? targetHome : { x, y })
          if (departing) Object.assign(departingPoint, { x, y })
        }
        if (!casting && dead.has(f.key)) continue
        if (!arenaPreview) {
          cardFeet.set(f.key, arenaSlotFoot(slot, slot.roll, slot.scale, unit, w, h))
        }
        c.save()
        if (departing) {
          const faceX = Math.cos(pose.yaw), faceY = Math.cos(pose.pitch)
          const back = faceX * faceY < 0
          // Project the WebGL card's XYZ rotation onto the canvas, whose Y axis points down.
          c.translate(x, y)
          c.transform(faceX, -Math.sin(pose.pitch) * Math.sin(pose.yaw), 0, faceY, 0, 0)
          c.rotate(-pose.roll)
          if (back) c.scale(-1, 1)
          if (anchored) healthAnchors.get(f.key).silhouette = cardSilhouette(c.getTransform(), cw, ch, depth)
          scaled(back ? strike.backs.get(f.key) : sheets[i], 0, 0, cw, ch, 0, back ? null : f, back ? f : null)
          if (!reduced && !back && frame.recovery < .31) knockoutCracks(paperInk(c,0,0,unit * faceScale), frame.after, frame.recovery)
          c.restore()
          continue
        }
        const faceX = Math.cos(pose.yaw || 0)
        const back = cast?.gamble && faceX < 0
        const portraitLayer = !back && rarity(f) === 4 && performance?.lift > 0 && sheets[i]?.layers?.hasSubject
          ? { image: sheets[i].layers.subject, pose: performance.portraitLift } : null
        cw *= Math.max(.016, Math.abs(faceX))
        ch *= Math.cos(pose.pitch || 0)
        if (anchored) {
          const transform = cameraTransform.translate(x, y).rotate(-pose.roll * 180 / Math.PI)
          healthAnchors.get(f.key).silhouette = cardSilhouette(transform, cw, ch, depth)
        }
        scaled(back ? strike.backs.get(f.key) : sheets[i], x, y, cw, ch, -pose.roll, back ? null : f,
          back ? f : null, 1, pose.yaw, pose.pitch)
        // Canvas fallback mirrors the WebGL UR layer: redraw only the cutout
        // above the printed bezel so the character visibly crosses the frame.
        if (portraitLayer) {
          const charge = portraitLayer.pose
          c.save()
          c.translate(x, y - ch * (.04 + .10 * charge))
          c.rotate(-pose.roll)
          c.globalAlpha *= Math.min(1, .48 + .52 * charge)
          c.shadowColor = '#b8f4ff'
          c.shadowBlur = unit * (.025 + .035 * charge)
          c.drawImage(portraitLayer.image, -cw * (.5 + .06 * charge), -ch * (.5 + .06 * charge),
            cw * (1 + .12 * charge), ch * (1 + .12 * charge))
          c.restore()
        }
        if (arenaPreview) picking.push([x, y, cw, ch, f.mystery ? -1 : i, -pose.roll])
        const vitals = arenaVitals.get(f.key)
        const impacted = strike?.clock.impacted
        const receiving = impacted && slot === target
        const groupBreak = impacted && e.shieldBreaks?.has(f.key)
        const shield = groupBreak ? 0 : receiving ? e.shield : impacted && slot === actor ? e.actorShield : vitals?.shield
        const hp = receiving ? e.hp : vitals?.hp
        c.save()
        c.translate(x, y)
        c.rotate(-pose.roll)
        const absorbed = receiving && e.absorbed > 0 && !e.shieldBroken
        if (shield > 0 || !reduced && (groupBreak || receiving && e.shieldBroken) && frame.after < .11) {
          const opacity = shield > 0 ? Math.max(wardOpacity(age,reduced), absorbed ? 1 - frame.after*3 : 0)
            : Math.max(0, 1 - frame.after / .11)
          c.save()
          c.scale(cw/1.55,ch/2.17)
          const ink = paperInk(c,0,0,1)
          ink(wardOutline, '#4c6576', .040, opacity*.64)
          ink(wardOutline, FOIL_SILVER, .020, opacity)
          for (const corner of wardCorners) ink(corner, GLASS_ICE, .032, opacity)
          if (!reduced && absorbed && frame.after < .27) shieldPulse(ink,frame.after)
          c.restore()
        }
        if (!reduced && groupBreak && frame.after < 1) shieldBreakInk(paperInk(c, 0, 0, unit * faceScale * .8), frame.after)
        if (landed && slot === target) {
          c.fillStyle = '#fff'
          c.globalAlpha = e.ko ? (reduced ? .07 : .30) * Math.max(0, 1 - frame.after * 12) ** 2 :
            (reduced ? .09 : .52) * (1-frame.after) ** 4
          c.fillRect(-cw/2,-ch/2,cw,ch)
          c.globalAlpha = 1
          if (!reduced && e.ko) knockoutCracks(paperInk(c,0,0,unit * faceScale), frame.after, 0)
        }
        if (hp > 0 && hp < f.hp * .32) {
          c.globalAlpha = .4 + (receiving ? .6 * (1-frame.after) ** 3 : 0)
          c.strokeStyle = '#ff989e'; c.lineWidth = Math.max(1, unit * .022)
          c.beginPath(); c.moveTo(cw*.47,-ch*.45); c.lineTo(cw*.27,-ch*.31)
          c.lineTo(cw*.30,-ch*.23); c.lineTo(cw*.13,-ch*.1); c.stroke()
        }
        c.restore()
        const arrival = age - (arenaFoilArrival.get(f.key) ?? -1)
        const sweeping = performance && performance.lift > 0
        if (!back && (sweeping || casting || !reduced && arrival < .46)) {
          c.save()
          c.translate(x, y)
          c.rotate(-pose.roll)
          c.translate(-cw / 2, -ch / 2)
          c.beginPath()
          c.rect(0, 0, cw, ch)
          c.clip()
          c.globalAlpha *= sweeping ? (.60 + .32 * performance.progress) * performance.weight : .43
          drawKiraSlash(c, cw, ch, sweeping ? performance.sweep : casting ? progress : arrival / .46)
          c.restore()
        }
        if (sweeping) castFocus(paperInk(c,x,y,unit * faceScale,pose.roll), performance,
          e.type === 'burst' ? 'burst' : f.rarity, cast, e.tint, f.classId)
        const plate = plates.get(f.key)
        if (e && !back) {
          const exposure = curseExposure(f, e, frame, performance, strike.clock.impacted)
          const buff = strike.clock.impacted && frame.after < 1 && e.statusEffects?.some(effect => effect.target === f.key && effect.kind === 'buff')
          c.save()
          c.translate(x, y)
          c.rotate(-pose.roll)
          if (exposure > 0) {
            paintStatusInk(c, 'curse', frame.after, reduced, cw, ch, exposure * (reduced ? .52 : 1), age)
            if (!reduced) {
              c.save()
              c.scale(cw/1.55,ch/2.17)
              curseWisps(paperInk(c,0,0,1), age, exposure)
              c.restore()
            }
          }
          if (buff) paintStatusInk(c, 'buff', frame.after, reduced, cw, ch)
          c.restore()
        }
        if (plate) drawPaperPlaque(c, plate, x, y + ch / 2 + unit * plaqueClearance, unit)
        c.restore()
      }
      if (!arenaFocus && !homePreview) {
        const y = h / 2 - (ground ? 1.83 : seats.length > 6 ? royalePlaqueY : 0) * unit, tag = versus.top
        const badgeUnit = unit * (ground ? .8 : seats.length > 6 ? .67 : 1)
        c.textAlign = 'center'
        c.fillStyle = INK
        c.fillRect(w / 2 - badgeUnit * 0.8, y - badgeUnit * 0.38, badgeUnit * 1.6, badgeUnit * 0.7)
        c.fillStyle = ELECTRIC_VIOLET
        c.fillRect(w / 2 - badgeUnit * 0.8, y - badgeUnit * 0.38, badgeUnit * 1.6, badgeUnit * 0.035)
        c.fillStyle = versus.active ? CHROME_YELLOW : PAPER
        c.font = 'italic 900 ' + badgeUnit * (tag === 'VS' ? 0.55 : 0.28) + 'px Arial,sans-serif'
        c.fillText(tag, w / 2, y + 0.02 * badgeUnit, badgeUnit * 1.5)
        c.fillStyle = CHROME_YELLOW
        c.font = '700 ' + Math.max(9, badgeUnit * 0.15) + 'px Arial,sans-serif'
        c.fillText(versus.bottom, w / 2, y + badgeUnit * 0.22, badgeUnit * 1.5)
      }
      if (strike) {
        const aim = e.type === 'dodge' ? screenPoint(dodgePoint(actor, target, e)) : targetPoint
        drawBattleInk(c, sourcePoint, aim, targetHome, departingPoint, burstPoints, battleViewport?.top || 0,
          e, frame, unit, false, { ...target.f, scale: target.scale })
        if (frame.burst?.opacity > 0) {
          paintKnockoutFlash(c, w / 2 + unit * (actor.x + target.x) / 2, h / 2 - unit * (actor.y + target.y) / 2,
            unit * frame.burst.width, frame.burst.opacity)
        }
        if (progress >= 1) { applySnapshot(e); strike = null }
      }
      c.restore()
    }
  }
  return {
    clear() {
      clear()
      mode = ''
      cards = []
      c.setTransform(1, 0, 0, 1, 0, 0)
      c.clearRect(0, 0, canvas.width, canvas.height)
    },
    positionShelf(center) { shopCenter = center },
    showBinder,
    cardFoot: key => cardFeet.get(key),
    healthAnchor: key => arenaRelay?.coversHealth(key) ? null : healthAnchors.get(key),
    plinthPosition(w, h) {
      const bounds = deskFrame(cards.length)
      const unit = Math.min(w / bounds.width, h / bounds.height)
      return [w / 2 + deskShuffle.x * unit, h / 2 - deskShuffle.y * unit]
    },
    showCarousel,
    selectCarousel: index => carousel.select(index),
    dragCarousel: offset => carousel.drag(offset),
    setTilt(x, y) { tiltTargetX = x; tiltTargetY = y },
    captureInspectionOrigin,
    showInspect,
    showPack, packSeal,
    posePack(pose) { packPose = pose },
    showShop,
    revealPack,
    showArena,
    needsContinuousDraw(isReduced) {
      if (mode === 'shop') return Boolean(entrance || shopSelection?.isAnimating())
      return Boolean(mode)
    },
    attack, applySnapshot, showMatchup,
    draw,
    turnSlot(index, snap) {
      sheets[index] ??= revealFront(cards[index])
      flips[index] = snap ? age-.31 : age
      turned.add(index)
      if (revealCompact) carousel.select(index)
    },
    location(index) {
      const box=picking[index]
      if (!box) return null
      const [x,y,width,height,statAnchor,roll] = box
      return {x,y,width,roll,statAnchor:statAnchor ?? {x,bottom:y+height/2,width}}
    },
    revealFrame(index, f) {
      foilSweep[index] = f?.sweep ?? 1
      if (f) frames.set(index,f)
      else frames.delete(index)
    },
    setFoilSweep(index, progress) {
      foilSweep[index] = progress
    },
    flip() {
      target = Math.round(target / Math.PI) * Math.PI + Math.PI
      return Math.cos(target) < 0
    },
    drag(dx, dy) {
      if (mode === 'pack') {
        packAngleOffset = clamp(packAngleOffset + dx * 0.0012 + dy * 0.0007, -0.22, 0.22)
        return
      }
      target += dx * 0.014
      twist = clamp(twist + dy * 0.012, -1, 1)
    },
    pick(x, y) {
      const inside = box => box && Math.abs(x - box[0]) < box[2] / 2 && Math.abs(y - box[1]) < box[3] / 2
      const insideTilted = box => {
        if (!box) return false
        const [cx, cy, width, height, , angle] = box
        const dx = x - cx, dy = y - cy
        const localX = dx * Math.cos(angle) + dy * Math.sin(angle)
        const localY = dy * Math.cos(angle) - dx * Math.sin(angle)
        return Math.abs(localX) <= width / 2 && Math.abs(localY) <= height / 2
      }
      if (mode === 'arena') return picking.findLast(insideTilted)?.[4] ?? -1
      if (mode === 'binder') {
        for (let i = drawOrder.length - 1; i >= 0; i--) {
          const { index } = drawOrder[i]
          if (insideTilted(picking[index])) return index
        }
        return -1
      }
      if (mode === 'carousel' || mode === 'reveal' && revealCompact) {
        for (let i = drawOrder.length - 1; i >= 0; i--) {
          const { index } = drawOrder[i]
          if (inside(picking[index])) return index
        }
        return -1
      }
      return picking.findIndex(mode === 'inspect' ? insideTilted : inside)
    },
    hover(x, y) {
      hovered = this.pick(x, y)
      return hovered
    },
    dispose: clear,
    resize(w, h, d, lightOutset, viewport = null) {
      battleViewport = viewport
      canvas.width = Math.max(1, (viewport?.width ?? w) * d)
      canvas.height = Math.max(1, (viewport?.height ?? h) * d)
    },
  }
}

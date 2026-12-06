import { reelDigit } from './statReel.js'
import { revealStatRange } from './PackRevealChoreographer.js'
import { createDoubleReveal } from './doubleReveal.js'
import { badgeAngle, badgeX, badgeY } from './newBadge.js'
import { createBreakDropFrame, maxBreakFinish } from './breakDropFrame.js'

const limit = n => Math.min(1,Math.max(0,n))
const el = (name, text) => {
  const node = document.createElement('div')
  node.className = name
  if (text) node.textContent = text
  return node
}

function statCounter(parent, label, from, to) {
  const counter = el('stat-counter'), caption = el('stat-caption', label)
  if (to > from) caption.append(el('stat-gain', '+' + (to-from)))
  const number = el('stat-wheels')
  const digits = String(to).length
  const wheels = Array.from({length:digits}, (_, i) => {
    const slot = el('stat-digit'), strip = el('stat-strip')
    slot.append(strip)
    number.append(slot)
    return { place: 10 ** (digits-1-i), strip, current: null }
  })
  counter.append(caption,number)
  parent.append(counter)
  return value => {
    for (const wheel of wheels) {
      const {current,next,offset} = reelDigit(value,wheel.place)
      if (wheel.current !== current) {
        wheel.strip.textContent = (current || '\u00a0') + '\n' + next
        wheel.current = current
      }
      wheel.strip.style.transform = 'translateY(' + (-offset) + 'em)'
    }
  }
}

function createCutIn(card, artwork) {
  const maxed = card.isMaxBreakNow
  const root = el('double-cutin')
  const halves = ['upper','lower'].map(side => {
    const half = el('double-cutin-half '+side)
    const panel = el('double-cutin-panel')
    const portrait = el('double-cutin-portrait')
    const img = document.createElement('img')
    const fallback = './assets/series-'+card.seriesId+'.webp'
    img.alt = ''
    img.src = artwork?.(card) || fallback
    img.addEventListener('error',()=>{ img.src=fallback },{once:true})
    portrait.append(img)
    const copy = el('double-cutin-copy')
    copy.append(
      el('double-cutin-tag',maxed ? 'JACKPOT // MAX BREAK × KIRA' : 'JACKPOT // DOUBLE TRIGGER'),
      el('double-cutin-title','LIMIT BREAK × KIRA FOIL'),
      el('double-cutin-subtitle',maxed ? '满破达成 × 镀彩闪卡' : '界限突破 × 镀彩闪卡'),
      el('double-cutin-card',card.name),
      el('double-cutin-level','◆ '+card.prevBreakLevel+' → '+card.newBreakLevel+' ◆'),
    )
    panel.append(portrait,copy)
    half.append(panel)
    root.append(half)
    return half
  })
  function paint(t, length) {
    const arrival = limit(t/.19)
    const slide = 1-(1-arrival)**3
    const split = limit((t-length+.30)/.30)
    const push = 1+.045*limit(t/length)
    root.style.opacity = String(1-split**2)
    root.style.setProperty('--entry-x',(-120*(1-slide))+'%')
    root.style.setProperty('--push',String(push))
    halves.forEach((half,i)=>{
      const dir=i===0 ? -1 : 1
      half.style.transform='translate('+dir*105*split+'%, '+dir*35*split+'%)'
    })
  }
  return {root,paint}
}

export function createRevealOverlay(layer, artwork) {
  const slots = new Map()
  function lightStage() {
    let spot
    for (const nodes of slots.values()) {
      if (nodes.spot?.opacity > (spot?.opacity ?? 0)) spot=nodes.spot
    }
    layer.classList.toggle('is-lit',Boolean(spot))
    if (!spot) return
    layer.style.setProperty('--spot-x',spot.box.x+'px')
    layer.style.setProperty('--spot-y',spot.box.y+'px')
    layer.style.setProperty('--spot-size',spot.box.width*.82+'px')
    layer.style.setProperty('--spot-opacity',String(spot.opacity))
    layer.style.setProperty('--spot-ink',spot.foil ? '#57478c' : '#675131')
  }
  function clear(index) {
    const nodes=slots.get(index)
    nodes?.root?.remove()
    nodes?.statAnchor?.remove()
    nodes?.doubleEffect?.remove()
    slots.delete(index)
    lightStage()
  }
  function mount(tr, phase) {
    const c=tr.card
    const combined=phase==='double'
    clear(tr.index)
    if (phase==='cutin') {
      const clip=createCutIn(c,artwork)
      if (tr.multiCard) clip.root.classList.add('slot-cutin')
      clip.root.dataset.slot=tr.index
      layer.append(clip.root)
      slots.set(tr.index,clip)
      return
    }
    if (phase==='new') {
      const root=el('new-reveal'+(tr.multiCard || tr.compact ? ' batch' : ''))
      root.dataset.slot=tr.index
      root.hidden=true
      const seal=el('new-seal'), rays=el('new-impact'), frame=el('new-register')
      for (let i=0;i<16;i++) {
        const ray=el('new-ray')
        ray.style.setProperty('--angle',(i*22.5+9)+'deg')
        rays.append(ray)
      }
      for (let i=0;i<4;i++) frame.append(el('new-corner'))
      const caption=el('new-caption','// 首次收录')
      caption.append(el('new-rank',c.rarity))
      seal.append(el('new-word','NEW!'),caption)
      root.append(rays,frame,seal)
      layer.append(root)
      slots.set(tr.index,{root,seal,rays,frame})
      return
    }
    const foil=phase==='foil' || combined
    const ascend=phase==='ascend' || combined
    const doubleEffect=combined ? createDoubleReveal(layer,tr) : null
    const classes=phase+(tr.compact || tr.multiCard ? ' batch' : '')
    const root=el('reveal-card-fx '+classes), statAnchor=el('reveal-stat-anchor '+classes)
    root.dataset.slot=statAnchor.dataset.slot=tr.index
    root.hidden=true
    const heading=el('reveal-slug')
    const title=el('reveal-title',combined ? 'LIMIT BREAK × KIRA' :
      foil ? (c.didFoilUpgrade ? '✦ FOIL UPGRADE' : '✦ KIRA FOIL') : 'LIMIT BREAK')
    const subtitle=el('reveal-subtitle',combined ? (c.isMaxBreakNow ? '满破达成 × 镀彩闪卡' : '界限突破 × 镀彩闪卡') :
      foil ? (c.didFoilUpgrade ? '闪卡升格' : '镀彩闪卡') : '界限突破')
    heading.append(title,subtitle)
    const stats=el('reveal-stat-jump')
    const panel=el('reveal-register'), chain=[], crown=el('max-break-seal','★ MAX LIMIT BREAK ★')
    crown.hidden=true
    stats.append(el('jump-mult',combined ? '突破 '+c.prevBreakLevel+'→'+c.newBreakLevel+' · 闪卡 ×1.1' :
      foil ? '×1.1' : '当前倍率 ×'+(1+.05*c.newBreakLevel).toFixed(2)))
    const {fromAtk,fromHp,toAtk,toHp}=revealStatRange(c,phase)
    const counters={}
    if (toAtk>fromAtk || toHp>fromHp) {
      stats.classList.add('has-gains')
      const values=el('stat-pair')
      counters.atk=statCounter(values,'ATK',fromAtk,toAtk)
      counters.hp=statCounter(values,'HP',fromHp,toHp)
      stats.append(values)
    }
    const dropFrame = ascend ? createBreakDropFrame(c.isMaxBreakNow) : null
    if (ascend) {
      panel.append(el('break-counter',c.prevBreakLevel+' → '+c.newBreakLevel))
      for (let i=1;i<=5;i++) {
        const gem=el('break-gem')
        panel.append(gem); chain.push(gem)
      }
      heading.append(crown,panel)
      root.append(dropFrame.canvas,el('ascend-trails'))
    }
    root.append(heading)
    layer.append(root)
    statAnchor.append(stats)
    layer.append(statAnchor)
    const rect=layer.getBoundingClientRect()
    slots.set(tr.index,{layerWidth:rect.width,root,heading,stats,statAnchor,crown,chain,counters,doubleEffect,dropFrame})
  }
  function paint(tr,f,box) {
    const nodes=slots.get(tr.index)
    if (!nodes) return
    const {phase,t,length}=f
    const combined=phase==='double'
    const foil=phase==='foil' || combined
    const ascend=phase==='ascend' || combined
    if (phase==='cutin') {
      if (tr.multiCard) {
        nodes.root.hidden = !box
        if (!box) return
        nodes.root.style.left = box.x+'px'
        nodes.root.style.top = box.y+'px'
        nodes.root.style.width = Math.min(box.width,box.statAnchor.width)+'px'
      }
      nodes.paint(t,length)
      return
    }
    if (!nodes.root || !box) return
    nodes.root.hidden=t>=length
    nodes.doubleEffect?.paint(t,box)
    const {root,seal,rays,heading,stats,crown,chain,counters,statAnchor}=nodes
    const width=box.width, height=width*1.4
    root.style.left=box.x+'px';root.style.top=box.y+'px';root.style.width=width+'px'
    const fade=limit((length-t)/(foil ? .24 : .17))
    const highNew=phase==='new' && ['SR','SSR','UR'].includes(tr.card.rarity)
    if (!tr.multiCard) {
      nodes.spot=(!combined && (foil || ascend) || highNew) ? {box,foil,opacity:limit(t/.14)*fade*(highNew ? .49 : tr.compact ? .72 : .93)} : null
      lightStage()
    }
    if (seal) {
      const hit=limit(t/.16), rebound=limit((t-.16)/.16), dock=limit((t-.54)/.28)**2
      const scale=1+.58*(1-hit)**2+.09*Math.sin(rebound*Math.PI)-.76*dock
      seal.style.left=(50+(100*badgeX-50)*dock)+'%'
      seal.style.top=(56+(100*badgeY-56)*dock)+'%'
      seal.style.transform='translate(-50%,-50%) rotate('+(-16+9*hit+(badgeAngle+7)*dock)+'deg) scale('+scale+')'
      seal.style.setProperty('--register-offset',((1-hit)*.09+.018*Math.sin(rebound*Math.PI))+'em')
      seal.style.setProperty('--new-glint',(150-200*limit((t-.16)/.38))+'%')
      nodes.frame.style.transform='rotate('+(-7+7*hit)+'deg) scale('+(1.19-.19*hit+.035*Math.sin(rebound*Math.PI))+')'
      root.style.opacity=String(limit(t/.035)*fade)
      const spread=limit((t-.10)/.53)
      rays.style.transform='scale('+(.54+.75*(1-(1-spread)**3))+')'
      rays.style.opacity=String(limit(t/.10)*(1-spread*spread))
      return
    }
    root.style.setProperty('--head-inset',Math.max(10,115+height/2-box.y)+'px')
    const finish=ascend && tr.card.isMaxBreakNow ? maxBreakFinish(t) : null
    root.style.opacity=String(finish ? limit((length-t)/.085) : fade)
    const arrival=limit((t-(combined ? .15 : foil ? .49 : .20))/.105)
    heading.style.opacity=String(arrival)
    heading.style.transform='translateX(-50%) skewX(-10deg) rotate(-3deg) translateX('+((1-arrival)*-22)+'px)'
    if (ascend) {
      nodes.dropFrame.paint(t,box.roll,finish)
      if (!combined && !tr.multiCard && !tr.compact && width>185 && nodes.layerWidth>560) {
        const side=box.x+width*.72+100<nodes.layerWidth ? 1 : -1
        const shoulder=Math.max(110,Math.min(nodes.layerWidth-110,box.x+side*width*.67))
        heading.style.left=(width/2+shoulder-box.x)+'px'
      }
      root.style.setProperty('--rise',(-height*.48*f.pillar.head)+'px')
      root.style.setProperty('--rise-alpha',String(Math.sin(Math.PI*limit((t-.30)/.65))))
      chain.forEach((gem,i)=>{
        const pending=!finish && i===tr.card.newBreakLevel-1 && f.level<tr.card.newBreakLevel
        const flare=finish ? Math.max(finish.flash,Math.sin(Math.PI*limit(finish.charge-i))) :
          i===f.level-1 ? Math.sin(Math.PI*limit((t-.49)/.19)) : 0
        gem.classList.toggle('lit',i<(finish ? finish.lit : f.level))
        gem.classList.toggle('pending',pending)
        gem.style.setProperty('--pending',String(.42+.58*Math.abs(Math.sin(t*17))))
        gem.style.setProperty('--burst',String(flare))
      })
      const max=Boolean(finish?.released)
      crown.hidden=!max
      root.classList.toggle('maxed',max)
      if (max) {
        crown.style.setProperty('--slam',String(1+.16*finish.flash))
      }
    }
    const anchor=box.statAnchor
    statAnchor.style.left=anchor.x+'px'
    statAnchor.style.width=anchor.width+'px'
    statAnchor.style.setProperty('--slot-bottom',anchor.bottom+'px')
    if (f.statRoll && counters.atk) {
      counters.atk(f.statRoll.atk)
      counters.hp(f.statRoll.hp)
      stats.classList.toggle('landed',f.statRoll.progress===1)
    }
    const jump=limit((t-(foil && !combined ? .37 : .13))/.13)
    statAnchor.style.opacity=String(jump*f.statOpacity)
  }
  return {mount,paint,clear}
}

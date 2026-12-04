import { reelDigit } from './statReel.js'
import { isDoubleReveal } from './PackRevealChoreographer.js'
import { createDoubleReveal } from './doubleReveal.js'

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

export function createRevealOverlay(layer) {
  const slots = new Map()
  function clear(index) {
    const nodes=slots.get(index)
    nodes?.root?.remove()
    nodes?.statAnchor?.remove()
    nodes?.doubleEffect?.remove()
    slots.delete(index)
    if (!slots.size) layer.classList.remove('is-lit')
  }
  function mount(tr, phase) {
    clear(tr.index)
    if (phase === 'pause') return
    if (phase === 'double') {
      slots.set(tr.index,{doubleEffect:createDoubleReveal(layer,tr,true)})
      return
    }
    if (phase === 'new') {
      const root = el('new-reveal'+(tr.compact ? ' batch' : ''))
      root.dataset.slot = tr.index
      root.setAttribute('aria-hidden','true')
      const seal = el('new-seal'), rays = el('new-impact')
      for (let i=0; i<10; i++) {
        const ray = el('new-ray')
        ray.style.setProperty('--angle',(i*36+9)+'deg')
        rays.append(ray)
      }
      seal.append(el('new-word','NEW'),el('new-caption','首次收录'))
      root.append(rays,seal)
      layer.append(root)
      slots.set(tr.index,{root,seal,rays})
      return
    }
    const c = tr.card, foil = phase === 'foil', dust = phase === 'dust'
    const doubleEffect=foil && isDoubleReveal(c) ? createDoubleReveal(layer,tr,false) : null
    const root = el('reveal-card-fx '+phase+(tr.compact ? ' batch' : ''))
    root.dataset.slot = tr.index
    const statAnchor = dust ? null : el('reveal-stat-anchor '+phase+(tr.compact ? ' batch' : ''))
    const heading = el('reveal-slug')
    const title = el('reveal-title',foil ? (c.didFoilUpgrade ? '✦ FOIL UPGRADE' : '✦ KIRA FOIL') : dust ? '满破转化' : 'LIMIT BREAK')
    const subtitle = el('reveal-subtitle',foil ? (c.didFoilUpgrade ? '闪卡升格' : '镀彩闪卡') : dust ? '+'+c.overflowDust+' 虹彩闪粉' : '界限突破')
    heading.append(title,subtitle)
    const stamp = el('kira-die','✦ 闪 / KIRA'), stats = el('reveal-stat-jump')
    const panel = el('reveal-register'), chain = [], crown = el('max-break-seal','★ MAX LIMIT BREAK // 满破达成 ×1.25 ★')
    const s = c.statStages
    let atkCounter, hpCounter
    if (!dust) {
      stats.append(el('jump-mult',foil ? '×1.1' : '当前倍率 ×'+(1+.05*c.newBreakLevel).toFixed(2)))
      const fromAtk = foil ? s.afterBreakAtk : s.beforeAtk, fromHp = foil ? s.afterBreakHp : s.beforeHp
      const toAtk = foil ? s.finalAtk : s.afterBreakAtk, toHp = foil ? s.finalHp : s.afterBreakHp
      if (toAtk>fromAtk || toHp>fromHp) {
        stats.classList.add('has-gains')
        const values = el('stat-pair')
        atkCounter = statCounter(values,'ATK',fromAtk,toAtk)
        hpCounter = statCounter(values,'HP',fromHp,toHp)
        stats.append(values)
      }
    } else if(c.dustMultiplier>1) heading.append(el('dust-mult','×'+c.dustMultiplier))
    if(phase==='ascend') {
      panel.append(el('break-counter',c.prevBreakLevel+' → '+c.newBreakLevel))
      for(let i=1;i<=5;i++) {
        const gem = el('break-gem')
        panel.append(gem); chain.push(gem)
      }
      heading.append(panel)
      root.append(crown,el('ascend-trails'))
    }
    const dustMotes=[]
    if(dust) for(let i=0;i<8;i++){const mote=el('dust-mote');root.append(mote);dustMotes.push(mote)}
    root.append(heading)
    if(foil) root.append(stamp)
    layer.append(root)
    if(statAnchor) {
      statAnchor.dataset.slot=tr.index
      statAnchor.append(stats)
      layer.append(statAnchor)
    }
    const rect=layer.getBoundingClientRect(), target=document.querySelector('.wallet [title="虹彩闪粉"]')?.getBoundingClientRect()
    slots.set(tr.index,{layerWidth:rect.width,root,heading,stamp,stats,statAnchor,crown,chain,dustMotes,atkCounter,hpCounter,doubleEffect,
      dustX:target ? target.x+target.width/2-rect.x : rect.width,
      dustY:target ? target.y+target.height/2-rect.y : 0})
  }
  function paint(tr,f,box) {
    const nodes=slots.get(tr.index)
    nodes?.doubleEffect?.paint(f.t,box)
    if (nodes?.seal) {
      const {root,seal,rays} = nodes, anchor = box?.statAnchor
      root.hidden = !anchor && tr.compact
      if (anchor) {
        root.style.left = anchor.x+'px'
        root.style.top = (anchor.bottom-anchor.width*.64)+'px'
        root.style.width = anchor.width+'px'
      }
      const hit = limit(f.t/.16), release = limit((f.t-.54)/.28)
      const scale = 1+.24*(1-hit)**2-.07*Math.sin(Math.PI*hit)-.34*release*release
      seal.style.transform = 'translate(-50%,-50%) translateY('+(-63*release)+'%) rotate('+(-9+3*hit)+'deg) scale('+scale+')'
      root.style.opacity = String(1-release**3)
      const spread = limit((f.t-.06)/.38)
      rays.style.transform = 'scale('+(.60+.63*(1-(1-spread)**3))+')'
      rays.style.opacity = String(1-spread*spread)
      return
    }
    if(!nodes?.root || !box) return
    const {root,heading,stamp,stats,crown,chain,dustMotes}=nodes
    const {phase,t} = f, foil=phase==='foil', dust=phase==='dust'
    const width=box.width, height=width*1.4
    root.style.left=box.x+'px';root.style.top=box.y+'px';root.style.width=width+'px'
    root.style.setProperty('--head-inset',Math.max(10,115+height/2-box.y)+'px')
    const opacity=limit(((foil ? 1.65 : dust ? .67 : .95)-t)/(foil ? .18 : .09))
    root.style.opacity=String(opacity)
    const arrival=limit((t-(foil ? .49 : dust ? 0 : .20))/.105)
    heading.style.opacity=String(arrival)
    heading.style.transform='translateX(-50%) skewX(-10deg) rotate(-3deg) translateX('+((1-arrival)*-22)+'px)'
    if(foil) {
      if(!tr.compact) {
        layer.classList.add('is-lit')
        layer.style.setProperty('--spot-x',box.x+'px');layer.style.setProperty('--spot-y',box.y+'px')
        layer.style.setProperty('--spot-size',width*.92+'px')
        layer.style.setProperty('--spot-opacity',String(limit(t/.08)*limit((1.65-t)/.25)))
      }
      const hit=limit((t-.55)/.22)
      stamp.style.opacity=String(limit(hit*5)*limit((.89-t)/.11))
      stamp.style.transform='rotate(8deg) scale('+(1+1.2*(1-hit)**3-.13*Math.sin(hit*Math.PI*2))+')'
    } else if(!dust) {
      if (!tr.compact) {
        // Put the counter at the shoulder so the tip can pass above the card in full view.
        const side = box.x+width*.72+100 < nodes.layerWidth ? 1 : -1
        const margin = Math.min(110,nodes.layerWidth/2)
        const shoulder = Math.max(margin,Math.min(nodes.layerWidth-margin,box.x+side*width*.67))
        heading.style.left = (width/2+shoulder-box.x)+'px'
      }
      root.style.setProperty('--rise',(-height*.48*f.pillar.head)+'px')
      root.style.setProperty('--rise-alpha',String(Math.sin(Math.PI*limit((t-.30)/.65))))
      chain.forEach((gem,i)=>{
        gem.classList.toggle('lit',i<f.level)
        const pulse=limit((t-(tr.card.isMaxBreakNow ? .52+i*.064 : .49))/.20)
        const flare=(tr.card.isMaxBreakNow || i===f.level-1) ? Math.sin(pulse*Math.PI) : 0
        gem.style.setProperty('--burst',String(flare))
      })
      const max=tr.card.isMaxBreakNow && t>=.70
      crown.hidden=!max
      root.classList.toggle('maxed',max)
    } else {
      dustMotes.forEach((m,i)=>{
        const p=limit((t-i*.017)/.49)
        const x=(1-p)*Math.cos(i*2.4)*width*.51+(nodes.dustX-box.x)*p*p
        const y=(1-p)*Math.sin(i*2.4)*height*.46+(nodes.dustY-box.y)*p*p-height*.4*Math.sin(p*Math.PI)
        m.style.transform='translate('+x+'px,'+y+'px) rotate(45deg) scale('+(1-p)+')'
        m.style.opacity=String(Math.sin(Math.PI*p))
      })
    }
    if (dust) return
    const anchor=box.statAnchor
    nodes.statAnchor.style.left=anchor.x+'px'
    nodes.statAnchor.style.width=anchor.width+'px'
    nodes.statAnchor.style.setProperty('--slot-bottom',anchor.bottom+'px')
    if (f.statRoll && nodes.atkCounter) {
      nodes.atkCounter(f.statRoll.atk)
      nodes.hpCounter(f.statRoll.hp)
      stats.classList.toggle('landed',f.statRoll.progress===1)
    }
    const jump=limit((t-(foil ? .37 : .13))/.13)
    nodes.statAnchor.style.opacity=String(jump*opacity)
  }
  return {mount,paint,clear}
}

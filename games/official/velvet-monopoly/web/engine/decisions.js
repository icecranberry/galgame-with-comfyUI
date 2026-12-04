import { CARD_IDS, CARDS, TERMS, TILE_COUNT } from './catalog.js'
import { assessOffer } from './appraisal.js'
import {
  accessory,
  ask,
  clamp,
  drawCard,
  endAction,
  firstUnownedProperty,
  holdings,
  loanLimit,
  money,
  note,
  pay,
  pressure,
  rentCollar,
  requestRent,
  rollUnit,
  sample,
  upgradeCost,
} from './ledger.js'

const opt = (id, label, detail = '', disabled = false) => ({ id, label, detail, disabled })
const pctBalance = (amount, discount) => Math.round((amount * (100 - discount)) / 100)
const rentDiscount = (base, tenant) => Math.min(100, base + (tenant.shame >= 70 ? 10 : 0))
const canCover = (player, amount) => player.cash >= amount
const WARP_TILE = 21

export function legalChoices(state) {
  const d = state.decision
  if (state.phase !== 'choice' || !d) return []
  const p = state.players[d.player],
    t = state.tiles[d.tile]
  const hasVeil = p.hand.includes('veil')
  switch (d.kind) {
    case 'purchase':
      return [
        opt('buy', '签下私邸地契', money(t.price) + ' · 一级私密雅间', !canCover(p, t.price)),
        opt(
          'suite',
          '连同暧昧精装买下',
          money(t.price + upgradeCost(t)) + ' · 直接升至二级套房',
          !canCover(p, t.price + upgradeCost(t)),
        ),
        opt('pass', '过门不入', '保留手头筹码'),
      ]
    case 'upgrade':
      return [
        opt(
          'upgrade',
          '加盖私密套房',
          money(upgradeCost(t)) + ' · 升至 ' + (t.level + 1) + ' 级，大幅拔高过路费',
          !canCover(p, upgradeCost(t)),
        ),
        opt('pass', '维持现状'),
      ]
    case 'rent': {
      const collar = rentCollar(state, d.player, d.owner)
      const landlordMode = d.owner === 0 && d.player !== 0
      const list = [
        opt(
          'cash',
          canCover(p, d.amount) ? (landlordMode ? '照价收租' : '照价付现') : '折卖房产清偿',
          canCover(p, d.amount) ? money(d.amount) : '现金不足时按五折强制收地',
        ),
        opt(
          'negotiate',
          collar ? '履行项圈约定' : landlordMode ? '与租客协商减免' : '关起门，慢慢谈',
          d.turns >= 3 ? '三轮议价已结束'
            : collar === 'tenant' ? '租客佩戴房主的项圈，须配合房主提出的条件'
              : collar === 'owner' ? '房主佩戴租客的项圈，须接受租客提出的条件'
                : '褪去衣物、羞耻姿势留影、贴身亲密侍奉或戴上从属项圈',
          d.turns >= 3,
        ),
        opt(
          'loan',
          landlordMode ? '以租客授信补缴' : '签高利贷卖身契',
          landlordMode && canCover(p, d.amount) ? '租客现金充足，可直接收租' : '过起点利滚利 25%',
          (landlordMode && canCover(p, d.amount)) || p.debt + d.amount > loanLimit(state, d.player),
        ),
      ]
      if (hasVeil && collar !== 'tenant') {
        list.unshift(
          opt('veil_free', '亮出「免单披肩」全免', '消耗 1 张免单披肩，全免本次账单并补回 1 层防线'),
        )
      }
      if (d.opening) list.unshift(opt('accept_opening', '应下房主的条件', d.opening.text + ' · 减租 ' + d.opening.discount + '%'))
      return list
    }
    case 'negotiation': {
      const landlordMode = d.owner === 0 && d.player !== 0
      return [
        ...Object.entries(TERMS).map(([id, term]) =>
          opt(
            id,
            term.label,
            (landlordMode ? `${p.name} 履行 · ` : '') + term.hint + ' · 减租 ' + rentDiscount(term.discount, p) + '%',
            d.turns >= 3 || (id === 'accessory' && !p.attireLevel),
          ),
        ),
        opt(
          'custom',
          '按自由输入条件抵租',
          landlordMode ? `向 ${p.name} 提出你的具体大尺度要求` : '输入你想提出的大尺度条件与具体玩法',
          d.turns >= 3,
        ),
        opt('back', '回到结账', '保留付现与高利贷卖身契选项'),
      ]
    }
    case 'offer': {
      const collaredTarget = rentCollar(state, d.player, d.owner)
      return [
        opt(
          'accept',
          collaredTarget && d.lastOffer.acceptable !== false ? '顺从落印' : '双方落印',
          d.lastOffer.acceptable === false
            ? '对方婉拒了这份提议'
            : '减免 ' + d.lastOffer.discount + '% · 实付 ' + money(pctBalance(d.amount, d.lastOffer.discount)),
          d.lastOffer.acceptable === false,
        ),
        opt('counter', '再谈一轮', '还有 ' + Math.max(0, 3 - d.turns) + ' 轮', d.turns >= 3),
        opt('back', '回到结账', '改以付现或签高利贷卖身契结清'),
      ]
    }
    case 'moment':
      return [opt('continue', '收下这一幕，继续')]
    case 'jail':
      return [
        opt('wait', '留下等候', '继续停留，剩余 ' + p.jailTurns + ' 轮（每轮羞耻 +10%）'),
        opt('bail', '缴纳保释金', money(2500) + ' · 立即离开', p.cash < 2500),
        opt('accessory', '脱 1 层衣物抵押脱身', '扣减 1 层衣着防线 · 羞耻 +16%，立即开锁', !p.attireLevel),
        opt('favor', '递交私笺，提前离场', '写下求情正文 · 羞耻 +24%，本轮结束，下轮正常行动'),
      ]
    case 'tax': {
      const list = [
        opt('cash', '缴纳保守税', money(d.amount || 0)),
        opt(
          'strip_tax',
          '当众扯掉 1 层免税倒赚钱',
          '防线 -1 · 羞耻 +20%，免交全部税金反得 ¥500 胆量奖',
          p.attireLevel < 2,
        ),
      ]
      if (hasVeil) list.unshift(opt('veil_free', '使用「免单披肩」豁免', '消耗 1 张免单披肩免税并恢复防线'))
      return list
    }
    case 'ticket': {
      const list = [
        opt('cash', '体面缴罚单', money(1800), p.cash < 1800),
        opt('bribe', '塞 1 张道具私了', '交出手中 1 张道具卡 + 羞耻 +12% 当场放行', !p.hand.length),
        opt(
          'retreat',
          '褪衣狼狈逃票退 3 步',
          '防线 -1（或羞耻 +18%）并退回 3 格站立',
          !p.attireLevel && p.cash < 0,
        ),
      ]
      if (hasVeil) list.unshift(opt('veil_free', '使用「免单披肩」通行', '消耗 1 张免单披肩豁免并补防线'))
      return list
    }
    case 'shop': {
      const offers = d.offers || []
      const choices = []
      const fullHand = p.hand.length >= 4
      offers.forEach((cardId, idx) => {
        const card = CARDS[cardId]
        if (!card) return
        choices.push(
          opt(
            'buy_' + idx,
            '现金购「' + card.name + '」',
            money(card.price) + ' · ' + card.description,
            fullHand || p.cash < card.price,
          ),
        )
        choices.push(
          opt(
            'strip_' + idx,
            '褪衣换「' + card.name + '」',
            '防线 -1（羞耻 +18%）免现金拿走（需防线≥1）',
            fullHand || p.attireLevel < 1,
          ),
        )
      })
      choices.push(opt('pass', fullHand ? '手牌已满，空手离开' : '逛完不买'))
      return choices
    }
    case 'bonus':
      return [
        opt('cash', '独吞金库筹码', '直接入账 ¥1,800 现金'),
        opt('bundle', '筹码 + 黑市摸牌', '入账 ¥900 且抽 1 张道具牌（满牌折现 ¥700）'),
      ]
    case 'heal':
      return [
        opt('mend', '整理礼服喘息', '补回 1 层衣着防线（上限4层）且羞耻 -18%'),
        opt('tempt', '留一张花瓣半褪艳照', '羞耻 +16% · 当场赚取 ¥1,100 小费，支持直接生图'),
      ]
    case 'dare':
      return state.players
        .map((rival, seat) =>
          seat === d.player
            ? null
            : opt(
                'rival_' + seat,
                '点名挑衅 ' + rival.name,
                rival.name + '（防线 ' + rival.attireLevel + '/4 · 现金 ' + money(rival.cash) + '）必选脱衣或赔你 ¥1,600',
              ),
        )
        .filter(Boolean)
    case 'dare_reply': {
      const challenger = state.players[d.owner]
      return [
        opt(
          'strip_dare',
          '当众褪下 1 层衣物认怂',
          '防线 -1 · 羞耻 +20%，保住手中现金',
          p.attireLevel === 0,
        ),
        opt('pay_dare', '掏钱破财消灾', '向 ' + challenger.name + ' 赔偿 ¥1,600 保住体面', p.cash < 1600),
        opt(
          'pose_dare',
          '反客为主：羞耻姿势现场摆拍',
          '羞耻暴涨 +26%，省下赔款并令对方尴尬退场',
        ),
      ]
    }
    case 'snapshot':
      return [
        opt('pose', '迎向镜头放开摆拍', '羞耻 +16% · 赚取 ¥1,200 艳照买断金，可拍 CG'),
        opt('hush', '花钱买断底片', '支付 ¥600 销毁底片，体面离开', p.cash < 600),
      ]
    case 'warp': {
      const choices = []
      for (let dest = 0; dest < TILE_COUNT; dest++) {
        if (dest === WARP_TILE) continue
        const tileName = state.tiles[dest].name
        choices.push(opt('warp_self_' + dest, '飞往 ' + tileName, '把自己直接送到 ' + dest + ' 号格'))
        state.players.forEach((other, seat) => {
          if (seat !== d.player && !other.jailTurns) {
            choices.push(
              opt('warp_' + seat + '_' + dest, '踹 ' + other.name + ' 去' + tileName, '强行转移对手到 ' + dest + ' 号格'),
            )
          }
        })
      }
      return choices
    }
    case 'chaos': {
      const list = state.players
        .map((other, seat) =>
          seat === d.player
            ? null
            : opt(
                'swap_' + seat,
                '与 ' + other.name + ' 换位 + 摸牌',
                other.name + ' 当前停在「' + state.tiles[other.position].name + '」，互换并抽 1 张卡',
              ),
        )
        .filter(Boolean)
      list.push(opt('draw_chaos', '不换位 · 摸卡搅局', '抽 1 张牌（满手折现 ¥650），其余玩家羞耻 +8%'))
      return list
    }
    case 'auction': {
      const min = d.amount || 1200
      return [
        opt('bid_pass', '放弃竞拍', '退出本轮暗标争夺'),
        opt('bid_low', '按底价出标 ' + money(min), '稳健跟底价竞拍', p.cash < min),
        opt('bid_mid', '加码抢拍 ' + money(min + 600), '高概率压过 AI 对手', p.cash < min + 600),
        opt('bid_high', '豪掷必得 ' + money(min + 1200), '几乎锁定压轴拍品', p.cash < min + 1200),
        opt(
          'bid_strip',
          '褪 1 层衣物冲抵 ¥1,000 出标',
          '以防线 -1（羞耻 +18%）抵 ¥1,000 现金，实付 ' +
            money(Math.max(0, min - 200)) +
            ' 按高价 ' +
            money(min + 800) +
            ' 竞标',
          p.attireLevel < 1 || p.cash < Math.max(0, min - 200),
        ),
      ]
    }
    case 'news':
      return [opt('headline', '展开桃色头版报道', '立即在全桌生效')]
    case 'robin':
      return [opt('collect', '当场抽走首富分红', '抽取全桌现金最肥者 18%（保底 ¥1,200）')]
    case 'photo':
      return [
        opt('accept', '配合拍下私密照', '摄影方收取 ' + money(1800) + ' 票房，羞耻 +14%'),
        opt('decline', '婉拒镜头', '镜头移开，账本不变'),
      ]
    case 'fate':
      return [opt('reveal', '揭开桃色信封', '立即揭晓专属于你的突发奇遇')]
    case 'wheel':
      return [opt('spin', '转动艳遇大转盘', '转动屋顶彩灯转盘立即开奖')]
    default:
      return []
  }
}

export function resolveSquare(state, seat, to, fromWarp = false) {
  const p = state.players[seat],
    tile = state.tiles[to]
  p.position = to
  if (tile.type === 'property') {
    if (tile.owner == null) {
      ask(
        state,
        'purchase',
        seat,
        tile.name + ' · 签下地契',
        '「' + tile.name + '」标价 ' + money(tile.price) + '，是否签下地契？',
        { tile: to, amount: tile.price },
      )
    } else if (tile.owner !== seat) {
      requestRent(state, tile, seat)
    } else if (tile.level < 3) {
      ask(
        state,
        'upgrade',
        seat,
        tile.name + ' · 扩建套房',
        tile.name + ' 目前为 ' + tile.level + ' 级，投资 ' + money(upgradeCost(tile)) + ' 即可继续推高租金。',
        { tile: to, amount: upgradeCost(tile) },
      )
    } else {
      note(state, seat, 'visit', p.name + ' 回到早已满级的「' + tile.name + '」巡视一圈。')
      endAction(state)
    }
    return
  }

  switch (tile.type) {
    case 'start':
      p.cash += 1500
      note(
        state,
        seat,
        'salary',
        p.name + ' 踏上「' + tile.name + '」，领取落点贺金 ' + money(1500) + '！',
      )
      endAction(state)
      break
    case 'shop': {
      const pool = [...CARD_IDS]
      const offers = []
      while (offers.length < 3 && pool.length) {
        const pick = Math.floor(rollUnit(state) * pool.length)
        offers.push(pool.splice(pick, 1)[0])
      }
      ask(
        state,
        'shop',
        seat,
        tile.name,
        '柜台亮着三样压箱底好货。可按标价购买，也可褪下一层衣物换一张道具。',
        { tile: to, offers },
      )
      break
    }
    case 'news':
      ask(state, 'news', seat, tile.name, '加印的午夜小报正飘向桌面，全桌四人都逃不过这桩突发事件！', {
        tile: to,
      })
      break
    case 'bonus':
      ask(state, 'bonus', seat, tile.name, '金丝匣门悄然弹开，里面的筹码与暗袋道具任你取一件。', { tile: to })
      break
    case 'jail':
      p.jailTurns = 2
      pressure(state, seat, 12)
      note(state, seat, 'jail', p.name + ' 被请进「' + tile.name + '」接受围观审视（停留两轮）。')
      endAction(state)
      break
    case 'tax': {
      const taxAmount = p.attireLevel * 450
      if (p.attireLevel <= 1) {
        p.cash += 800
        pressure(state, seat, 8)
        note(
          state,
          seat,
          'salary',
          p.name + ' 仅剩 ' + p.attireLevel + ' 层衣物，走过「' + tile.name + '」时免税并收获 ¥800 胆量赏！',
        )
        endAction(state)
      } else {
        ask(
          state,
          'tax',
          seat,
          tile.name + ' · 反差征税',
          '身上包裹越严实罚得越重！按你现存 ' +
            p.attireLevel +
            ' 层衣着课税 ' +
            money(taxAmount) +
            '——或者当场扯下一层免税倒拿 ¥500 奖金。',
          { tile: to, amount: taxAmount },
        )
      }
      break
    }
    case 'heal':
      ask(
        state,
        'heal',
        seat,
        tile.name,
        '蒸腾的玫瑰水雾后有两面镜子：你可以喘口气穿回一身衣裙，也可以放开摆一张微湿花瓣艳照赚外快。',
        { tile: to },
      )
      break
    case 'dare':
      ask(
        state,
        'dare',
        seat,
        tile.name,
        '聚光灯对准你选中的名字——被点名的对手必须二选一：当众卸下 1 层防线，还是掏出 ¥1,600 买体面！',
        { tile: to },
      )
      break
    case 'wheel':
      ask(state, 'wheel', seat, tile.name, '彩色霓虹大转盘正呼呼飞转，停在谁头上都有意想不到的收获或惩罚。', {
        tile: to,
      })
      break
    case 'fate':
      ask(state, 'fate', seat, tile.name, '烫金桃色信封刚递到指尖，揭开看这一轮落进哪段香艳意外。', { tile: to })
      break
    case 'robin':
      ask(
        state,
        'robin',
        seat,
        tile.name,
        '今晚全桌最阔绰的那位口袋正鼓鼓囊囊——准备直接从她账上切走 18% 分红（保底 ¥1,200）！',
        { tile: to },
      )
      break
    case 'snapshot':
      ask(
        state,
        'snapshot',
        seat,
        tile.name,
        '暗角摄影师举起长焦镜头开价 ¥1,200 收你的大胆街拍，不愿露脸就花 ¥600 买断底片。',
        { tile: to },
      )
      break
    case 'warp':
      if (fromWarp) {
        note(state, seat, 'visit', p.name + ' 在「' + tile.name + '」稍作停留。')
        endAction(state)
      } else {
        ask(
          state,
          'warp',
          seat,
          tile.name,
          '金边电梯大门敞开！你可以选全盘任意格子把自己送过去，或者挑个倒霉蛋把她踹上高价套房。',
          { tile: to },
        )
      }
      break
    case 'ticket':
      ask(
        state,
        'ticket',
        seat,
        tile.name,
        '红色警戒灯在头顶闪个不停：掏出 ¥1,800 缴罚单、塞 1 张道具私了，或褪掉 1 层衣物倒退 3 步溜走。',
        { tile: to, amount: 1800 },
      )
      break
    case 'auction': {
      const lot = firstUnownedProperty(state)
      const minBid = lot ? Math.round((lot.price * 0.55) / 50) * 50 : 1200
      ask(
        state,
        'auction',
        0,
        tile.name,
        lot
          ? '压轴拍品亮灯！「' +
            lot.name +
            '」（原价 ' +
            money(lot.price) +
            '）以 ' +
            money(minBid) +
            ' 暗标开拍！全桌出价高者得，亦可褪衣充抵额度。'
          : '全盘地契早已瓜分完毕，压轴推出「双黑市道具 + 2轮从属项圈支配券」（底价 ' +
            money(minBid) +
            '）暗标竞拍！',
        { host: seat, tile: to, amount: minBid, lot: lot ? lot.id : null },
      )
      break
    }
    case 'chaos':
      ask(
        state,
        'chaos',
        seat,
        tile.name,
        '选一位对手当场互换位置并摸牌（满手不补），或惊扰全桌摸牌（满手折现 ¥650）。',
        { tile: to },
      )
      break
    default:
      endAction(state)
      break
  }
}

function bought(state, tile, d, decorated) {
  const price = tile.price + (decorated ? upgradeCost(tile) : 0)
  state.players[d.player].cash -= price
  tile.owner = d.player
  tile.level = decorated ? 2 : 1
  note(
    state,
    d.player,
    'purchase',
    state.players[d.player].name +
      ' 以 ' +
      money(price) +
      ' 签下「' +
      tile.name +
      '」' +
      (decorated ? '，二楼暖灯应声亮起。' : '。'),
  )
}

function beginTerms(state, d) {
  const owner = state.players[d.owner]
  const tenant = state.players[d.player]
  const collar = rentCollar(state, d.player, d.owner)
  const favorite = d.opening?.id || (
    owner.profile.stubbornness > 0.65 && tenant.attireLevel > 0
      ? 'accessory'
      : owner.profile.stubbornness > 0.4
        ? 'portrait'
        : 'performance')
  const invitation =
    collar === 'owner' ? `${owner.name} 颈间系着 ${tenant.name} 的项圈。租客开出的抵租条件将按约落印。`
      : collar === 'tenant' ? `${tenant.name} 颈间系着 ${owner.name} 的项圈。租客将履行房主开出的抵租条件。`
        : d.player === 0
          ? `${owner.name} 挑起眉梢打量你的衣着防线：“想省下这笔账，不如「${TERMS[favorite].label}」，我给你抹去 ${rentDiscount(TERMS[favorite].discount, tenant)}%。你也可以自己写更大胆的条件。”`
          : `${tenant.name} 在门后红着脸盘算着怎么抵债，由你亲自挑一张筹码，或写下你要她/他履行的具体姿势与玩法。`
  ask(state, 'negotiation', d.player, '关起门，慢慢谈', invitation, {
    ...contract(d),
    collared: Boolean(collar),
    turns: d.turns,
    history: d.history,
    lastOffer: d.lastOffer,
  })
}

function contract(d) {
  return {
    owner: d.owner,
    tile: d.tile,
    amount: d.amount,
    dealId: d.dealId,
    human: d.human,
    resume: d.resume,
    collared: Boolean(d.collared),
    ...(d.opening ? { opening: d.opening } : {}),
    ...(seatIdCheck(d.caller) ? { caller: d.caller } : {}),
  }
}
const seatIdCheck = (n) => Number.isSafeInteger(n) && n >= 0 && n <= 3

function writeReply(d, reply) {
  if (d?.kind !== 'offer' || !reply || typeof reply.dialogue !== 'string' || !reply.dialogue.trim()) return
  const entry = d.history.at(-1)
  if (!entry) return
  entry.text = reply.dialogue.trim().slice(0, 240)
  entry.narration = typeof reply.narration === 'string' ? reply.narration.trim().slice(0, 500) : ''
  entry.emotion = typeof reply.emotion === 'string' ? reply.emotion.slice(0, 64) : ''
  entry.suggestedReplies = Array.isArray(reply.suggestedReplies)
    ? reply.suggestedReplies.filter((line) => typeof line === 'string' && line.trim()).slice(0, 3).map((line) => line.slice(0, 120)) : []
  entry.generated = true
}

export function recordOfferReply(state, reply) {
  const next = structuredClone(state)
  writeReply(next.decision, reply)
  return next
}

function propose(state, d, id, options) {
  const text = typeof options?.text === 'string' ? [...options.text.trim()].slice(0, 240).join('') : ''
  if ((id === 'custom' || id === 'counter') && !text)
    throw new Error('请先输入你的具体抵租要求，或直接点击立体筹码卡片。')
  const prev = d.lastOffer
  const choice = id === 'counter' ? 'custom' : id
  const otherSeat = d.owner === 0 ? d.player : d.owner
  const person = state.players[otherSeat]
  const count = d.turns + 1
  const tenant = state.players[d.player]
  const appraisal = choice === 'custom' ? assessOffer(text, options.appraisal, tenant, person, d.amount) : null
  const discount = appraisal ? appraisal.discount : rentDiscount(TERMS[choice].discount, tenant)
  const line = choice === 'custom' ? text : TERMS[choice].label
  const speaker = d.human ? 0 : d.player
  const history = [...d.history, { speaker, text: line }]

  const collared = d.collared || rentCollar(state, d.player, d.owner)
  const exposure = choice === 'portrait' || choice === 'patron' ? 0.14 : 0.05
  const reluctance = appraisal?.reluctance ?? clamp(
    person.profile.stubbornness * 0.22 + exposure - person.shame / 420 - count * 0.05, 0.02, 0.48,
  )
  const acceptable = appraisal?.meaningful !== false && (Boolean(collared) || rollUnit(state) >= reluctance)
  const reply = appraisal?.meaningful === false
    ? '这份条件还落不到实处。写下能当场履行的动作，或者按账单结清吧。'
    : collared
      ? '项圈约定依然有效，双方依约确认了这次抵租条件。'
      : acceptable
        ? '好。把这一条写在签名上面，我会记得你刚才的口气。'
        : '我还不想在这份契纸上落印。换个条件吧。'
  history.push({ speaker: otherSeat, text: reply, ...(appraisal?.reaction ? { narration: appraisal.reaction } : {}) })
  const lastOffer = { id: choice, text: line, discount, acceptable, previousDiscount: prev?.discount ?? null,
    ...(appraisal ? { appraisal } : {}) }
  ask(
    state,
    'offer',
    d.player,
    '关起门，慢慢谈 · 第 ' + count + ' 轮',
    person.name + (acceptable ? ' 压低嗓音应下：' : ' 略显倔强地推回契纸：') + '“' + reply + '”',
    { ...contract(d), turns: count, history, lastOffer },
  )
}

function showMoment(state, d, source, title, description, dialogue) {
  if (!d.human) return endAction(state, d.resume)
  const details = {
    source, dialogue, tile: d.tile ?? state.players[d.player].position, resume: d.resume || 'endTurn',
    ...(seatIdCheck(d.owner) ? { owner: d.owner } : {}),
    ...(seatIdCheck(d.caller) ? { caller: d.caller } : {}),
  }
  if (source === 'contract') Object.assign(details, {
    dealId: d.dealId, lastOffer: d.lastOffer, amount: d.amount, turns: d.turns, history: d.history,
  })
  ask(state, 'moment', d.player, title, description, { ...details, human: true })
}

function acceptTerms(state, d) {
  const player = state.players[d.player],
    offer = d.lastOffer,
    term = TERMS[offer.id]
  const owner = state.players[d.owner]
  let action
  let collar = offer.id === 'patron'
  if (offer.id === 'accessory') {
    accessory(state, d.player)
    pressure(state, d.player, 6)
    action = '把刚褪下的一层衣物叠好，压在盖了印的账单上。'
  } else if (offer.id === 'portrait') {
    if (player.attireLevel > 0) {
      accessory(state, d.player)
      pressure(state, d.player, 12)
    } else {
      pressure(state, d.player, 22)
    }
    action = '依约靠在丝绒帘边，侧过肩膀，等镜头对上自己的眼睛。'
  } else if (offer.id === 'custom') {
    // Older saves have no appraisal. Keep their signed price and classify the action once.
    const effects = offer.appraisal || assessOffer(offer.text, null, player, owner, d.amount)
    const removed = effects.attire === 1 && accessory(state, d.player)
    pressure(state, d.player, clamp(Number.isInteger(effects.shame) ? effects.shame : 0, 0, 25) - (removed ? 10 : 0))
    collar = effects.collar === true
    action = '当着' + owner.name + '的面履行了写在签名旁的约定：「' + offer.text + '」。'
  } else {
    pressure(state, d.player, term?.shame ?? 20)
    action = collar ? '抬起下巴，让' + owner.name + '系好颈侧的丝绒带。锁舌轻响，两人的手才从铭牌上分开。'
      : '把手搭进' + owner.name + '的掌心，依约贴近一步，跟着音乐走完了整支舞。'
  }
  if (collar) player.patron = { owner: d.owner, through: player.turns + 3 }

  const amount = pctBalance(d.amount, offer.discount)
  const paid = pay(state, d.player, d.owner, amount)
  note(
    state,
    d.player,
    collar ? 'collar' : offer.id === 'portrait' ? 'portrait' : 'contract',
    player.name +
      ' 与 ' +
      state.players[d.owner].name +
      ' 达成「' +
      offer.text +
      '」，减租 ' +
      offer.discount +
      '%，实付 ' +
      money(paid) +
      '（防线 ' +
      player.attireLevel +
      '/4 · 羞耻 ' +
      player.shame +
      '%）。',
  )
  const line = player.profile.stubbornness >= 0.6 ? '账清了。这次轮到你把眼睛移开。' : '……印泥还没干呢，再陪我站一会儿。'
  showMoment(state, d, 'contract', '落印 · 当场履约', player.name + action, line)
}

function fireNewsHeadline(state, seat) {
  const outcome = Math.floor(rollUnit(state) * 4)
  if (outcome === 0) {
    state.players.forEach((gp, idx) => {
      if (!accessory(state, idx)) pressure(state, idx, 22)
    })
    return '【午夜骤然停电】黑暗里不知谁的手摸遍全场——全员随机失守 1 层衣物，羞耻齐刷刷飙升！'
  }
  if (outcome === 1) {
    const barest = state.players
      .map((gp, i) => ({ gp, i }))
      .sort((a, b) => a.gp.attireLevel - b.gp.attireLevel || b.gp.shame - a.gp.shame)[0]
    let totalTip = 0
    state.players.forEach((_, idx) => {
      if (idx !== barest.i) totalTip += pay(state, idx, barest.i, 600)
    })
    pressure(state, barest.i, 12)
    return (
      '【狗仔封面狂赏】全场防线最清凉的 ' +
      barest.gp.name +
      ' 霸占今晚热搜，其余三家各打赏 ¥600，共进账 ' +
      money(totalTip) +
      '！'
    )
  }
  if (outcome === 2) {
    const richest = state.players
      .map((gp, i) => ({ gp, i }))
      .sort((a, b) => b.cash - a.cash)[0]
    let given = 0
    state.players.forEach((_, idx) => {
      if (idx !== richest.i) given += pay(state, richest.i, idx, 700)
    })
    return (
      '【豪客包场分红】今夜现金最阔的 ' +
      richest.gp.name +
      ' 被迫自掏腰包请客，给其余三家分派总计 ' +
      money(given) +
      ' 香槟赏！'
    )
  }
  state.players.forEach((gp, idx) => {
    if (!drawCard(state, idx, false)) gp.cash += 700
  })
  return '【后台派送盲盒】侍应生给全桌四人各递上一张黑市道具卡（手牌已满者改发 ¥700 折现）。'
}

function runWheelEvent(state, seat) {
  const p = state.players[seat]
  const others = [0, 1, 2, 3].filter((i) => i !== seat)
  const richRival = others.sort((a, b) => state.players[b].cash - state.players[a].cash)[0]
  const outcome = Math.floor(rollUnit(state) * 4)
  if (outcome === 0) {
    const opp = state.players[richRival]
    if (opp.hand.length && p.hand.length < 4) {
      const stolen = opp.hand.pop()
      p.hand.push(stolen)
      return '转盘金针停在「顺手牵羊」！' + p.name + ' 从 ' + opp.name + ' 掌心摸走了「' + CARDS[stolen].name + '」。'
    }
    const won = pay(state, richRival, seat, 1200)
    return '转盘掠过金袋！' + p.name + ' 直接从首富 ' + opp.name + ' 兜里划走 ' + money(won) + '。'
  }
  if (outcome === 1) {
    const upgradable = holdings(state, seat).filter((t) => t.level < 3)
    if (upgradable.length) {
      const pick = sample(state, upgradable)
      ++pick.level
      return '艳遇大奖亮起！「' + pick.name + '」免单白嫖升至 ' + pick.level + ' 级套房！'
    }
    p.cash += 1400
    return '屋顶彩灯全亮！名下暂无可升地产，转盘直发 ' + money(1400) + ' 现金红包。'
  }
  if (outcome === 2) {
    const dressedRival = others
      .sort((a, b) => state.players[b].attireLevel - state.players[a].attireLevel)[0]
    const target = state.players[dressedRival]
    accessory(state, dressedRival)
    pressure(state, dressedRival, 10)
    p.cash += 900
    return (
      '轮盘惩罚落向 ' +
      target.name +
      '：当场被扯掉 1 层衣物（羞耻 +18%），' +
      p.name +
      ' 看完好戏笑纳 ¥900 彩头！'
    )
  }
  accessory(state, seat)
  pressure(state, seat, 6)
  drawCard(state, seat, false)
  drawCard(state, seat, false)
  return '转中「真话大冒险」恶作剧！' + p.name + ' 自褪 1 层衣物（羞耻 +16%），换得连抽两张暗柜道具的补偿！'
}

function runFateEnvelope(state, seat) {
  const p = state.players[seat]
  const outcome = Math.floor(rollUnit(state) * 4)
  if (outcome === 0) {
    p.cash += 1600
    return '暗恋金主在卡座下留了一封匿名礼金，入账 ' + money(1600) + '。'
  }
  if (outcome === 1) {
    const got = drawCard(state, seat, false)
    pressure(state, seat, 10)
    return got
      ? '绸袋里滑出一张暗器道具卡（羞耻 +10%）。'
      : '手牌已满，匿名贵宾干脆改送 ¥900 红包与一枚暧昧飞吻（羞耻 +10%）。'
  }
  if (outcome === 2) {
    pressure(state, seat, 18)
    p.cash += 1200
    return '电梯反光镜前衣服滑落半寸被拍个正着！羞耻 +18%，但转手卖出 ¥1,200 版权费。'
  }
  if (p.debt > 0) {
    const cut = Math.ceil(p.debt * 0.5)
    p.debt -= cut
    return '贵宾帮你垫付了一半高利贷欠条（减债 ' + money(cut) + '），欠款压力陡松！'
  }
  p.cash += 1100
  return '无债一身轻！金主顺手添了一笔 ' + money(1100) + ' 夜宵犒劳。'
}

function runAuction(state, d, bidType) {
  const min = d.amount || 1200
  let humanBid = -1
  let stripUsed = false
  if (bidType === 'bid_low') humanBid = min
  else if (bidType === 'bid_mid') humanBid = min + 600
  else if (bidType === 'bid_high') humanBid = min + 1200
  else if (bidType === 'bid_strip') {
    humanBid = min + 800
    stripUsed = true
  }

  const bids = []
  if (humanBid >= 0) {
    const cashNeed = stripUsed ? Math.max(0, humanBid - 1000) : humanBid
    bids.push({ seat: d.player, bid: humanBid, cashNeed, strip: stripUsed })
  }
  state.players.forEach((rival, seat) => {
    if (seat === 0) return
    const roll = rollUnit(state)
    const maxWilling = Math.min(
      rival.cash,
      Math.round((min + rival.profile.buyAggression * 1400) / 50) * 50,
    )
    if (rival.cash >= min && roll > 0.25) {
      const offerBid = Math.max(min, Math.min(maxWilling, min + (roll > 0.72 ? 900 : roll > 0.45 ? 450 : 0)))
      bids.push({ seat, bid: offerBid, cashNeed: offerBid, strip: false })
    }
  })

  if (!bids.length) {
    note(state, d.host, 'auction', state.tiles[d.tile].name + ' 无人应标，压轴拍品暂且流拍收柜。')
    return
  }
  bids.sort((a, b) => b.bid - a.bid || Number(b.seat === d.host) - Number(a.seat === d.host) || a.seat - b.seat)
  const win = bids[0]
  const winner = state.players[win.seat]
  if (win.strip) {
    accessory(state, win.seat)
    pressure(state, win.seat, 8)
  }
  winner.cash = Math.max(0, winner.cash - win.cashNeed)
  if (d.lot != null && state.tiles[d.lot]?.owner == null) {
    const wonTile = state.tiles[d.lot]
    wonTile.owner = win.seat
    wonTile.level = 1
    note(
      state,
      win.seat,
      'purchase',
      winner.name +
        ' 以最高暗标 ' +
        money(win.bid) +
        (win.strip ? '（含褪衣抵价 ¥1,000）' : '') +
        ' 竞得「' +
        wonTile.name +
        '」！',
    )
  } else {
    drawCard(state, win.seat, false)
    drawCard(state, win.seat, false)
    const victimSeat = [0, 1, 2, 3]
      .filter((s) => s !== win.seat)
      .sort((a, b) => state.players[b].shame - state.players[a].shame)[0]
    state.players[victimSeat].patron = {
      owner: win.seat,
      through: state.players[victimSeat].turns + 2,
    }
    note(
      state,
      win.seat,
      'contract',
      winner.name +
        ' 以 ' +
        money(win.bid) +
        (win.strip ? '（含褪衣抵价）' : '') +
        ' 拍下双道具礼包，并当场给 ' +
        state.players[victimSeat].name +
        ' 扣上 2 轮从属项圈！',
    )
  }
}

export function choose(state, id, options = {}) {
  const available = legalChoices(state).find((choice) => choice.id === id)
  if (!available || available.disabled) throw new Error('这项选择当前不可用。')
  const next = structuredClone(state)
  const d = next.decision,
    p = next.players[d.player],
    tile = next.tiles[d.tile]
  writeReply(d, options.reply)

  if (id === 'veil_free') {
    const idx = p.hand.indexOf('veil')
    if (idx !== -1) p.hand.splice(idx, 1)
    p.attireLevel = Math.min(4, p.attireLevel + 1)
    pressure(next, d.player, -16)
    note(
      next,
      d.player,
      'silk',
      p.name + ' 甩出「免单披肩」，直接全免本轮费用并拉回 1 层防线（羞耻 -16%）。',
    )
    endAction(next, d.resume)
    return next
  }

  switch (d.kind) {
    case 'purchase':
      if (id !== 'pass') bought(next, tile, d, id === 'suite')
      break
    case 'upgrade':
      if (id === 'upgrade') {
        p.cash -= upgradeCost(tile)
        ++tile.level
        note(next, d.player, 'upgrade', tile.name + ' 扩建升至 ' + tile.level + ' 级私密套房！')
      }
      break
    case 'rent':
      if (id === 'accept_opening') {
        d.lastOffer = { id: d.opening.id, text: d.opening.text, discount: d.opening.discount, acceptable: true, byOwner: true }
        d.history = [...d.history, { speaker: d.owner, text: d.opening.dialogue }, { speaker: d.player, text: '按你开的条件，落印。' }]
        acceptTerms(next, d)
        return next
      }
      if (id === 'negotiate') {
        beginTerms(next, d)
        return next
      }
      if (id === 'loan') {
        p.debt += d.amount
        next.players[d.owner].cash += d.amount
        note(
          next,
          d.player,
          'loan',
          p.name + ' 咬牙签下 ' + money(d.amount) + ' 的高利贷卖身契，以残余衣物与终局身体支配权作押！',
        )
      } else {
        const paid = pay(next, d.player, d.owner, d.amount)
        note(
          next,
          d.player,
          'rent',
          p.name + ' 向' + next.players[d.owner].name + ' 结清 ' + money(paid) + '。',
        )
      }
      break
    case 'negotiation':
    case 'offer':
      if (id === 'back') {
        ask(next, 'rent', d.player, '回到桌面结账', '租金仍为 ' + money(d.amount) + '。', {
          ...contract(d),
          turns: d.turns,
          history: d.history,
          lastOffer: d.lastOffer,
        })
      } else if (id === 'accept') acceptTerms(next, d)
      else propose(next, d, id, options)
      return next
    case 'moment':
      endAction(next, d.resume)
      return next
    case 'jail':
      if (id === 'wait') {
        --p.jailTurns
        pressure(next, d.player, 10)
        note(
          next,
          d.player,
          'jail',
          p.name +
            (p.jailTurns
              ? ' 在「' + tile.name + '」继续等候一轮，羞耻 +10%。'
              : ' 等候期满，下轮可推门而出。'),
        )
        break
      }
      p.jailTurns = 0
      if (id === 'bail') p.cash -= 2500
      if (id === 'accessory') {
        accessory(next, d.player)
        pressure(next, d.player, 6)
      }
      if (id === 'favor') {
        const line = typeof options.text === 'string' ? options.text.trim().slice(0, 120) : ''
        if (d.human && !line) throw new Error('请先写下私笺正文。')
        pressure(next, d.player, 24)
        note(next, d.player, 'invitation', p.name + ' 在「' + tile.name + '」递交私笺：“' +
          (line || '请让我提前离场，我下轮再来。') + '” 羞耻 +24%，下轮恢复行动。')
        break
      }
      note(next, d.player, 'jail', p.name + ' 取回门匙走出「' + tile.name + '」。')
      endAction(next, 'ready')
      return next
    case 'tax':
      if (id === 'cash') {
        const paid = pay(next, d.player, null, d.amount || 0)
        note(next, d.player, 'cash', p.name + ' 老实交出 ' + money(paid) + ' 保守税通过安检。')
      } else {
        accessory(next, d.player)
        pressure(next, d.player, 10)
        p.cash += 500
        note(
          next,
          d.player,
          'brooch',
          p.name + ' 在「' + tile.name + '」扯下一层衣物免税过关，反领 ¥500 胆量赏！',
        )
      }
      break
    case 'ticket':
      if (id === 'cash') {
        const paid = pay(next, d.player, null, 1800)
        note(next, d.player, 'cash', p.name + ' 支付 ' + money(paid) + ' 红灯罚单，体面放行。')
      } else if (id === 'bribe') {
        const cardId = p.hand.pop()
        pressure(next, d.player, 12)
        note(
          next,
          d.player,
          'card',
          p.name + ' 暗中塞出道具「' + (CARDS[cardId]?.name || '') + '」打点查票员（羞耻 +12%），免罚过关！',
        )
      } else {
        if (!accessory(next, d.player)) pressure(next, d.player, 18)
        else pressure(next, d.player, 8)
        p.position = (tile.id + TILE_COUNT - 3) % TILE_COUNT
        note(
          next,
          d.player,
          'brooch',
          p.name + ' 匆匆逃票，羞耻 +18%，退回「' + next.tiles[p.position].name + '」。',
        )
      }
      break
    case 'shop': {
      if (id === 'pass') {
        note(next, d.player, 'visit', p.name + ' 在「' + tile.name + '」扫了一眼货架，空手离开。')
        break
      }
      const [mode, idxStr] = id.split('_')
      const cardId = d.offers?.[Number(idxStr)]
      const card = CARDS[cardId]
      if (!card) break
      if (mode === 'buy') {
        p.cash -= card.price
        p.hand.push(cardId)
        note(next, d.player, 'card', p.name + ' 花 ' + money(card.price) + ' 买下黑市道具「' + card.name + '」。')
      } else {
        accessory(next, d.player)
        pressure(next, d.player, 8)
        p.hand.push(cardId)
        note(
          next,
          d.player,
          'brooch',
          p.name + ' 干脆褪下一层衣物抵账，红着脸拿走黑市道具「' + card.name + '」！',
        )
      }
      break
    }
    case 'bonus':
      if (id === 'cash') {
        p.cash += 1800
        note(next, d.player, 'salary', p.name + ' 在「' + tile.name + '」独吞 ¥1,800 筹码！')
      } else {
        p.cash += 900
        const drawn = drawCard(next, d.player, false)
        if (!drawn) p.cash += 700
        note(
          next,
          d.player,
          'draw',
          p.name + ' 拿走 ¥900 筹码，顺带摸走' + (drawn ? '一张黑市道具牌' : ' ¥700 满手折现') + '。',
        )
      }
      break
    case 'heal':
      if (id === 'mend') {
        p.attireLevel = Math.min(4, p.attireLevel + 1)
        pressure(next, d.player, -18)
        note(
          next,
          d.player,
          'silk',
          p.name + ' 在「' + tile.name + '」重新扣好礼服防线（回升至 ' + p.attireLevel + '/4 · 羞耻 -18%）。',
        )
      } else {
        pressure(next, d.player, 16)
        p.cash += 1100
        note(
          next,
          d.player,
          'portrait',
          p.name + ' 故意拉散浴巾拍了一张半湿花瓣艳照（羞耻 +16%），小费进账 ¥1,100！',
        )
        showMoment(next, d, 'heal', '花瓣浴 · 镜前留影', p.name + ' 拈起一片沾水的玫瑰，镜面水雾间露出微红的脸。', '趁花瓣还在，快拍。')
        return next
      }
      break
    case 'dare': {
      const targetSeat = Number(id.split('_')[1])
      const rival = next.players[targetSeat]
      const taunt = p.profile.stubbornness >= 0.6
        ? '聚光灯给你了。让我看看，你会怎么下这一级台阶？'
        : '今晚只留一张底片，你敢迎着我的视线吗？'
      note(next, d.player, 'invitation', p.name + ' 朝' + rival.name + '伸出手：“' + taunt + '”')
      if (targetSeat === 0) {
        ask(
          next,
          'dare_reply',
          0,
          tile.name + ' · 点名对决',
          p.name +
            ' 在「' + tile.name + '」向你发起挑战。可以脱去一层衣物、赔偿 ¥1,600，或用现场摆拍化解！',
          {
            owner: d.player,
            dialogue: taunt,
            tile: d.tile,
            amount: 1600,
            resume: d.resume || 'endTurn',
            ...(seatIdCheck(d.caller) ? { caller: d.caller } : {}),
          },
        )
        return next
      }
      const chooseStrip =
        rival.attireLevel > 1 && (rival.cash < 2600 || rival.profile.stubbornness < 0.55)
      if (chooseStrip) {
        accessory(next, targetSeat)
        pressure(next, targetSeat, 10)
        note(
          next,
          targetSeat,
          'brooch',
          p.name +
            ' 点名向 ' +
            rival.name +
            ' 挑衅，' +
            rival.name +
            ' 咬牙选择当众褪下 1 层衣物（羞耻 +20%）：“' + rival.profile.stripReactions[0] + '”',
        )
      } else {
        const paid = pay(next, targetSeat, d.player, 1600)
        note(
          next,
          targetSeat,
          'rent',
          p.name + ' 点名压迫 ' + rival.name + '，对方硬着头皮付了 ' + money(paid) + '：“' +
            (rival.profile.stubbornness >= 0.6 ? '赔你这笔，下一轮我来点名。' : '灯给你，我在台下替你鼓掌。') + '”',
        )
      }
      break
    }
    case 'dare_reply':
      if (id === 'strip_dare') {
        accessory(next, d.player)
        pressure(next, d.player, 10)
        note(next, d.player, 'brooch', p.name + ' 在「' + tile.name + '」红着脸褪下一层衣物（羞耻 +20%）。')
      } else if (id === 'pay_dare') {
        const paid = pay(next, d.player, d.owner, 1600)
        note(next, d.player, 'rent', p.name + ' 甩给 ' + next.players[d.owner].name + ' ' + money(paid) + ' 拒演。')
      } else {
        pressure(next, d.player, 26)
        note(next, d.player, 'portrait', p.name + ' 反手按住对方视线，大幅度摆出挑衅羞耻姿势（羞耻 +26%），省下全额赔款！')
        showMoment(next, d, 'dare_reply', '对决 · 反客为主', p.name + ' 抢占聚光灯中心，朝' + next.players[d.owner].name + '勾了勾手指。', '镜头举稳了，先移开目光的算输。')
        return next
      }
      break
    case 'snapshot':
      if (id === 'pose') {
        pressure(next, d.player, 16)
        p.cash += 1200
        note(
          next,
          d.player,
          'portrait',
          p.name + ' 配合镁光灯甩开外襟留影（羞耻 +16%），收到摄影师 ¥1,200 艳照买断金。',
        )
        showMoment(next, d, 'snapshot', '街角 · 快门余光', p.name + ' 迎着镜头回眸，外襟还在风里轻轻扬起。', '就用这个角度。')
        return next
      } else {
        const paid = pay(next, d.player, null, 600)
        note(next, d.player, 'cash', p.name + ' 掏出 ' + money(paid) + ' 买断了街拍底片。')
      }
      break
    case 'warp': {
      const parts = id.split('_')
      const who = parts[1] === 'self' ? d.player : Number(parts[1])
      const dest = Number(parts[2])
      const targetPlayer = next.players[who]
      note(
        next,
        d.player,
        'invitation',
        who === d.player
          ? p.name + ' 从「' + tile.name + '」出发，现身「' + next.tiles[dest].name + '」！'
          : p.name + ' 在「' + tile.name + '」把 ' + targetPlayer.name + ' 一脚踹去「' + next.tiles[dest].name + '」！',
      )
      resolveSquare(next, who, dest, true)
      if (next.phase === 'choice' && next.decision && who !== d.player) {
        next.decision.caller = d.player
      }
      return next
    }
    case 'chaos':
      if (id === 'draw_chaos') {
        const ok = drawCard(next, d.player, false)
        if (!ok) p.cash += 650
        next.players.forEach((_, idx) => {
          if (idx !== d.player) pressure(next, idx, 8)
        })
        note(
          next,
          d.player,
          'draw',
          p.name + ' 在「' + tile.name + '」' + (ok ? '摸走一张牌' : '领取 ¥650 满手折现') + '，其余玩家羞耻 +8%！',
        )
      } else {
        const rivalSeat = Number(id.split('_')[1])
        const rival = next.players[rivalSeat]
        const myPos = p.position
        p.position = rival.position
        rival.position = myPos
        const drawn = drawCard(next, d.player, false)
        note(
          next,
          d.player,
          'invitation',
          p.name + ' 在「' + tile.name + '」点名与 ' + rival.name + ' 当场对调站位' + (drawn ? '，顺带摸了 1 张卡！' : '（手牌已满）。'),
        )
      }
      break
    case 'news':
      note(next, d.player, 'fate', tile.name + ' · ' + fireNewsHeadline(next, d.player))
      break
    case 'robin': {
      const richestSeat = [0, 1, 2, 3].sort((a, b) => next.players[b].cash - next.players[a].cash)[0]
      if (richestSeat === d.player) {
        let sum = 0
        next.players.forEach((_, idx) => {
          if (idx !== d.player) sum += pay(next, idx, d.player, 500)
        })
        note(
          next,
          d.player,
          'cash',
          '首富正是 ' + p.name + ' 自己！全场其余三家被迫各献上 ¥500 巴结费，共计 ' + money(sum) + '。',
        )
      } else {
        const richest = next.players[richestSeat]
        const cut = Math.min(richest.cash, Math.max(1200, Math.round((richest.cash * 0.18) / 10) * 10))
        const paid = pay(next, richestSeat, d.player, cut)
        note(
          next,
          d.player,
          'cash',
          p.name + ' 从全桌最肥的 ' + richest.name + ' 手中直接分走 ' + money(paid) + ' 大红包！',
        )
      }
      break
    }
    case 'auction':
      runAuction(next, d, id)
      break
    case 'photo':
      if (id === 'accept') {
        next.players[d.owner].cash += 1800
        pressure(next, d.player, 14)
        note(next, d.player, 'portrait', p.name + ' 配合拍下私密纪念照，摄影方收到 ¥1,800 票房。')
        showMoment(next, d, 'photo', '聚光灯 · 私密纪念照', p.name + ' 靠近镜头，朝摄影方递去一个心照不宣的眼神。', '这张底片由我们一起收好。')
        return next
      } else note(next, d.player, 'photo', p.name + ' 偏头避开，镜头随即移开。')
      break
    case 'fate':
      note(next, d.player, 'fate', tile.name + ' · ' + runFateEnvelope(next, d.player))
      break
    case 'wheel':
      note(next, d.player, 'wheel', tile.name + ' · ' + runWheelEvent(next, d.player))
      break
  }
  endAction(next, d.resume)
  return next
}

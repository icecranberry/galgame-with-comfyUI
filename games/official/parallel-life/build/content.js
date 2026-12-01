// 平行人生 v4 内容表：事件按主题拆成多个 JSON，在这里合并成引擎使用的单张表。
// 新增事件文件后在下面的 import 与 eventFiles 中登记；id 重复时保留先出现的一条。
import life1 from '../data/events/life-1.json' with { type: 'json' }
import life2 from '../data/events/life-2.json' with { type: 'json' }
import life3 from '../data/events/life-3.json' with { type: 'json' }
import life4 from '../data/events/life-4.json' with { type: 'json' }
import life5 from '../data/events/life-5.json' with { type: 'json' }
import life6 from '../data/events/life-6.json' with { type: 'json' }
import life7 from '../data/events/life-7.json' with { type: 'json' }
import life8 from '../data/events/life-8.json' with { type: 'json' }
import life9 from '../data/events/life-9.json' with { type: 'json' }
import life10 from '../data/events/life-10.json' with { type: 'json' }
import life11 from '../data/events/life-11.json' with { type: 'json' }
import life12 from '../data/events/life-12.json' with { type: 'json' }
import life13 from '../data/events/life-13.json' with { type: 'json' }
import life14 from '../data/events/life-14.json' with { type: 'json' }
import crossroads from '../data/events/crossroads.json' with { type: 'json' }
import academia from '../data/events/tracks-academia.json' with { type: 'json' }
import showbiz from '../data/events/tracks-showbiz.json' with { type: 'json' }
import sport from '../data/events/tracks-sport.json' with { type: 'json' }
import startup from '../data/events/tracks-startup.json' with { type: 'json' }
import office from '../data/events/tracks-office.json' with { type: 'json' }
import civil from '../data/events/tracks-civil.json' with { type: 'json' }
import slacker from '../data/events/tracks-slacker.json' with { type: 'json' }
import cuisine from '../data/events/tracks-cuisine.json' with { type: 'json' }
import mystic from '../data/events/tracks-mystic.json' with { type: 'json' }
import maker from '../data/events/tracks-maker.json' with { type: 'json' }
import love1 from '../data/events/love-1.json' with { type: 'json' }
import love2 from '../data/events/love-2.json' with { type: 'json' }
import xian from '../data/events/hidden-xian.json' with { type: 'json' }
import system from '../data/events/hidden-system.json' with { type: 'json' }
import magical from '../data/events/hidden-magical.json' with { type: 'json' }
import cthulhu from '../data/events/hidden-cthulhu.json' with { type: 'json' }
import isekai from '../data/events/hidden-isekai.json' with { type: 'json' }
import rebirth from '../data/events/hidden-rebirth.json' with { type: 'json' }
import parallel from '../data/events/hidden-parallel.json' with { type: 'json' }
import meta from '../data/events/hidden-meta.json' with { type: 'json' }
import talents1 from '../data/talents-1.json' with { type: 'json' }
import talents2 from '../data/talents-2.json' with { type: 'json' }
import talents3 from '../data/talents-3.json' with { type: 'json' }
import talents4 from '../data/talents-4.json' with { type: 'json' }
import achievements1 from '../data/achievements-1.json' with { type: 'json' }
import achievements2 from '../data/achievements-2.json' with { type: 'json' }
import quietYearsTable from '../data/quietYears.json' with { type: 'json' }
import summaryTable from '../data/summary.json' with { type: 'json' }

const eventFiles = [
  life1, life2, life3, life4, life5, life6, life7, life8, life9, life10, life11, life12, life13, life14, crossroads,
  academia, showbiz, sport, startup, office, civil, slacker, cuisine, mystic, maker,
  love1, love2, xian, system, magical, cthulhu, isekai, rebirth, parallel, meta
]

function unique(lists) {
  const seen = new Set()
  return lists.flat().filter(item => item?.id && !seen.has(item.id) && seen.add(item.id))
}

export const events = unique(eventFiles).filter(event => Array.isArray(event.age) && event.text)
export const standardTalents = unique([talents1, talents2, talents3, talents4])
export const achievements = unique([achievements1, achievements2])
export const quietYears = quietYearsTable
export const summary = summaryTable

import { INVITATIONS } from './townInvitationRules.js';
import { PATH_SKILLS } from './townLifePathRules.js';

// 居民只谈确实发生的事。两种回应在同一去处见面，选项只冻结帮法，不冻结收益。
export function invitationScene(rt, candidate, place) {
  const { kind, host, peer, job, shop, home, fact, recall } = candidate;
  const { invitations, chapters, lifePaths, industry } = rt.behavior;
  const rule = invitations[kind], meta = rt.meta.get(host.agent.agentKey);
  const family = chapters.family;
  const custom = lifePaths.household;
  const site = place.name;
  const face = host.name;
  const options = [];
  const offer = (effect, label) => options.push({ effect, label });
  let scene, line;
  if (kind === 'reunion') {
    scene = face + '捎来口信，想当面和你讲讲后来的事。';
    const ask = { formal: '可否到' + site + '一叙？我想当面向你致意。', quiet: '在' + site + '等你，有空就来坐坐。',
      warm: '来' + site + '吧，我想当面讲给你听！' }[rt.behavior.playerMemory.voice];
    line = '「' + fact.line + fact.outcome + ask + '」';
    offer('celebrate', '和' + face + '一起庆贺，让彼此都高兴一回');
    offer('listen', '找个安静的角落，听' + face + '说说心里话');
  } else if (kind === 'moving') {
    scene = face + '和' + peer.name + '搬进了' + home.name + '。照着「' + custom.name + '」的习惯，他们约好' + custom.label + '。';
    line = '「我们想给新家添个' + family.project + '。能来' + site + '一起想想怎么布置吗？见到你就很高兴了。」';
    offer('settle', '一起备好工具，帮他们省一道工序');
    offer('welcome', '送上暖房祝福，让接下来几天的相聚更温馨');
  } else if (kind === 'opening') {
    const reason = shop.opening === 'return' ? '重新开张' : shop.opening === 'succession' ? '迎来了新主理人' : '过完了第一个营业日';
    const item = job.kind === 'supplier' ? industry.material : industry.product;
    scene = '按「' + chapters.town.charter + '」的规矩，' + job.name + reason + '。' + face + '捎来一份邀请。';
    line = '「这回想把' + item + '介绍给更多人。来' + site + '一起庆祝吧，也帮我看看哪里还能做得更好。」';
    offer('publicize', '帮' + job.name + '招呼街坊，让更多人来问货');
    offer('practice', '陪' + face + '练习' + PATH_SKILLS[job.skill] + '，替开张添把力');
  } else if (kind === 'family') {
    scene = home.name + '最近不太平。' + face + '和' + peer.name + '因为家务分工又拌了嘴。';
    line = '「' + family.duty + '、' + family.other + '，这阵子总觉得忙不过来。能去' + site + '听我说几句吗？」';
    offer('mediate', '一起重排分工，帮他们把话说开');
    offer('relief', '替' + face + '分担一回，让今天的辛苦少些');
  } else if (kind === 'apprentice') {
    const title = peer.state.rank === 2 ? job.master : job.skilled;
    scene = face + '想跟' + job.name + '的' + title + peer.name + '学' + PATH_SKILLS[job.skill] + '。';
    line = '「我想去请教' + peer.name + '，又担心准备得不够。你能来' + site + '帮我壮壮胆吗？」';
    offer('introduce', '写一封引荐信，等两人见面再请教');
    offer('rehearse', '先陪' + face + '练一遍' + PATH_SKILLS[job.skill]);
  } else {
    scene = job.name + '已经歇业。' + (shop.reason ? shop.reason + '。' : '') + face + '想和你道个别。';
    line = '「没想到这么快就要收起招牌。能陪我在' + site + '站一会儿吗？我还没想好，往后这条路该怎么走。」';
    offer('parting', '好好道别，陪' + face + '想想今后的出路');
    offer('rally', '替' + job.name + '联络老客，帮忙筹备复业');
  }
  if (recall && recall.bonus > 0) {
    const past = recall.heard ? recall.text : recall.text + (rt.behavior.playerMemory.voice === 'formal' ? '这份情我一直记着。' : '');
    line = '「' + past + line.slice(1);
  }
  if (options[1].effect === rule.prefer) options.reverse();
  return { title: rule.name, host: face, scene, line, options, mapName: rt.map?.name || '',
    avatar: meta?.standingUrl || meta?.avatarPath || null, npcId: meta?.npcId || null, characterId: meta?.characterId || null,
    place: { target: place.key, assetKey: place.assetKey, action: place.action, label: place.label, name: site },
    promise: '你约好和' + face + '在' + site + '碰面。对方会在接下来 12 小时里找空档前往。' };
}

// 地图只留一句回应。具体帮了什么、何时见效，仍在「奇遇」的原结局里。
export function invitationReply(behavior, action) {
  if (behavior.playerMemory?.voice === 'formal') return '你特意赶来，感激不尽。'
  if (behavior.playerMemory?.voice === 'quiet') return '谢谢你能来。'
  return ({
    celebrate: '就想和你一起庆祝！', listen: '谢谢你听我说完。', settle: '工具都备好啦！',
    welcome: '常来家里坐坐呀！', publicize: '多亏你帮忙招呼！', practice: '这一招我记住了！',
    rehearse: '谢谢你陪我练习！', mediate: '我会试试新分工。', relief: '有你搭手真好。',
    introduce: '我会亲手把信送到。', rally: '又有盼头了！', parting: '谢谢你陪我道别。',
  })[action] || '你来啦，真好！'
}

export function invitationHeadline(row) {
  const story = JSON.parse(row.story_json);
  return { eventId: 'life:' + row.id, actorId: row.actor_id, name: story.host, title: story.title, label: INVITATIONS[row.kind].label,
    scene: story.scene, line: story.line, avatar: story.avatar, place: story.place.name, until: row.expires_at };
}

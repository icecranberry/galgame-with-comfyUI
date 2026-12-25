function node(tag, className, text) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text != null) el.textContent = text;
  if (tag === 'button') el.type = 'button';
  return el;
}

function afterMotion(el) {
  return Promise.allSettled(el.getAnimations().map(animation => animation.finished));
}

// 两幅票面版画只用站点区分，不依赖角色图或地图状态。
function plate(radio) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 160 100');
  svg.setAttribute('aria-hidden', 'true');
  function ink(d, fill = 'none', stroke = 'currentColor') {
    const path = document.createElementNS(svg.namespaceURI, 'path');
    path.setAttribute('d', d);
    path.setAttribute('fill', fill);
    path.setAttribute('stroke', stroke);
    svg.append(path);
  }
  ink('M8 86l88-4 57 5-74 6z', '#423d2d', 'none');
  if (radio) {
    ink('M29 57H16l-3-7-3 18-4-27-3 15H0M130 51h13l3-7 3 17 4-28 3 17h4M53 35 20 6M63 34V20l47-4v14');
    ink('M23 36l103-10 9 6 5 47-104 10-8-7Z', '#a75b30');
    ink('M31 41l104-10 5 48-104 10Z', '#ffefc7');
    ink('M37 45l93-9 1 13-93 9Z', 'currentColor');
    ink('M39 51l90-9m-82 8v4m8-5v4m8-5v4m8-5v4m8-5v4m8-5v4m8-5v4m8-5v4m8-5v4m8-5v4', 'none', '#ffe0a1');
    ink('M40 64l52-5m-51 10 52-5m-52 10 52-5m-51 10 52-5M103 65a13 13 0 1 0 26 0 13 13 0 1 0-26 0M116 65l8-7');
    ink('M99 39v11m24-36q6 2 8 9m-5-15q9 3 12 13m-8-19q12 4 16 17', 'none', '#b14618');
  } else {
    ink('M38 22l51-14 48 32-9 50-99-17Z', '#f4deae');
    ink('M38 22l43 45 56-27M30 73l39-19m28 4 31 32M99 23l45 6-7 52-45-6Z', '#fff7d9');
    ink('M103 30l35 5-5 34-35-5Z', '#b3a07e');
    ink('M102 64q2-6 10-8c-9-20 20-19 12 1l6 10Z', 'currentColor');
    ink('M11 42l83-22 4 16q-7 5 2 9l4 17-83 22-4-17q7-6-2-9Z', '#fff5d5');
    ink('M20 46l68-18 7 29-68 18ZM71 33l7 29M26 51l35-9m-34 14 20-5m-17 17 32-8');
    ink('M32 63q10-10 12-6t9 0 11-4M73 60a12 12 0 1 0 24 0 12 12 0 1 0-24 0M76 60l16-5m-14 10 16-5', 'none', '#ad421a');
  }
  return svg;
}

function row(person, skill, point) {
  const result = person.check ?? person;
  const line = node('div', 'st-row');
  const who = node('strong', '', person.actor);
  who.append(node('small', '', skill + ' ' + result.target));
  const track = node('div', 'st-track');
  track.setAttribute('aria-hidden', 'true');
  track.style.setProperty('--limit', result.target + '%');
  track.append(node('i', 'st-cap'), node('i', 'st-punch', point));
  const scale = node('div', 'st-scale');
  for (const mark of ['01', '25', '50', '75', '100']) scale.append(node('span', '', mark));
  track.append(scale);
  const verdict = node('strong', result.success ? 'st-hit' : 'st-miss', person.grade);
  verdict.append(node('small', '', (person.check ? '实掷' : '试算') + ' · ' + person.cost));
  line.append(who, track, verdict);
  return line;
}

function comparison(receipt) {
  const { actor, skill, check, partner, cost, grade } = receipt;
  const section = node('div', 'st-compare');
  const toggle = node('button', 'station-compare', '换人看同一骰');
  const fold = node('div', 'st-fold');
  fold.id = 'station-ticket-comparison';
  fold.inert = true;
  toggle.setAttribute('aria-controls', fold.id);
  toggle.setAttribute('aria-expanded', 'false');
  const panel = node('div', 'st-panel');
  // 只标出两条目标线之间的区间，判级与耗时沿用票据中的结果。
  const low = Math.min(check.target, partner.target);
  const high = Math.max(check.target, partner.target);
  panel.style.setProperty('--point', (check.total - .5) + '%');
  panel.style.setProperty('--low', low + '%');
  panel.style.setProperty('--high', high + '%');
  const finding = node('p', 'st-finding');
  if (low === high) finding.textContent = '两人的' + skill + '值相同，换人不影响耗时。';
  else {
    const better = check.target > partner.target ? actor : partner.actor;
    const range = low + 1 === high ? String(high) : (low + 1) + '–' + high;
    finding.textContent = '只有掷出 ';
    finding.append(node('b', '', range + ' 点'), node('span', '', '，' + better + '才会省下 1 分钟。'));
  }
  const change = check.success !== partner.success
    ? '换' + partner.actor + (partner.success ? '能省 1 分钟' : '要多花 1 分钟')
    : (grade === partner.grade ? '两人同为' + grade : '两人等级不同') + '，都' + cost;
  panel.append(row(receipt, skill, check.total), row(partner, skill, check.total),
    finding, node('p', 'st-summary', '这一骰，' + change + '，线索不变。'));
  section.append(toggle, node('small', '', '只读试算，不重掷、不改存档。'), fold);
  toggle.onclick = async () => {
    const open = fold.inert;
    if (open && !panel.parentNode) fold.append(panel);
    fold.inert = !open;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.textContent = open ? '收起对照' : '换人看同一骰';
    await afterMotion(fold);
    if (!section.isConnected || fold.inert === open) return;
    if (open) section.scrollIntoView({ block: 'nearest' });
    else panel.remove();
  };
  return section;
}

export function showTicket(site, receipt) {
  if (document.querySelector('dialog.station-ticket[open]')) return;
  const origin = document.activeElement;
  const dialog = node('dialog', 'station-ticket');
  dialog.setAttribute('aria-label', site.label + (receipt ? '调查票' : '线索'));
  const exit = node('button', 'st-close', '×');
  exit.setAttribute('aria-label', '关闭');
  const scroll = node('div', 'st-scroll');
  const ticket = node('article', 'st-print');
  const front = node('div', 'st-front');
  const radio = site.key === 'radio';
  const title = node('h2', '', site.label);
  front.append(plate(radio), title, node('p', 'st-clue', site.clue));
  ticket.append(front);
  if (receipt) {
    const { check, note, actor, grade, test, cost } = receipt;
    const serial = node('div', 'st-serial');
    serial.append(node('b', '', '调查票'), node('span', '', radio ? 'ES 0013' : 'ES 0007'));
    title.before(serial);
    if (note) {
      const line = node('p', 'st-note', note);
      line.append(node('span', '', '—— ' + actor));
      front.append(line);
    }
    const stub = node('div', 'st-stub');
    const head = node('div', 'st-original', '原票');
    head.append(node('b', '', check.dice?.toUpperCase()));
    stub.append(head, node('p', 'st-test', test), node('strong', 'st-total', check.total),
      node('b', 'st-stamp', grade), node('p', 'st-cost', cost), node('div', 'st-barcode'));
    ticket.append(stub);
    if (receipt.partner) ticket.append(comparison(receipt));
  } else dialog.classList.add('st-clue-only');

  let outside = false;
  async function close() {
    if (dialog.classList.contains('leaving')) return;
    dialog.classList.add('leaving');
    await afterMotion(dialog);
    dialog.close();
    dialog.remove();
    if (origin?.isConnected) origin.focus({ preventScroll: true });
  }
  exit.onclick = close;
  dialog.oncancel = event => { event.preventDefault(); close(); };
  dialog.onkeydown = event => {
    event.stopPropagation();
    if (event.key === 'Escape' || dialog.classList.contains('leaving')) event.preventDefault();
    if (event.key === 'Escape') close();
  };
  dialog.onpointerdown = event => {
    event.stopPropagation();
    outside = event.target === dialog;
    if (outside) event.preventDefault();
  };
  dialog.onclick = event => { if (outside && event.target === dialog) close(); };
  scroll.append(ticket);
  dialog.append(exit, scroll);
  document.body.append(dialog);
  dialog.showModal();
}

import { packageDescription, packageName } from './tabletop/package-zh.js';

export function setupWorldPackages(dialog, { packages, community, systemId, esc, work, post, refreshBusy }) {
  const select = dialog.querySelector('#world-system');
  const create = dialog.querySelector('[data-action="world-create"]');
  const installRule = dialog.querySelector('#world-install-rule');
  const panel = dialog.querySelector('.community-packages');
  const systems = community.filter(pkg => pkg.kind === 'system');
  for (const pkg of packages) {
    if (pkg.kind === 'system' && pkg.id !== 'linshe' && !pkg.error && !systems.some(rule => rule.id === pkg.id)) systems.push(pkg);
  }
  const installed = release => packages.find(pkg => pkg.kind === release.kind && pkg.id === release.id);
  const missing = () => community.filter(pkg => !installed(pkg));
  const status = pkg => {
    const current = installed(pkg);
    if (current?.error) return '清单异常';
    return current ? `已安装 ${current.version || ''}` : `待安装 ${pkg.version}`;
  };

  function explain() {
    const rule = systems.find(pkg => pkg.id === select.value);
    const current = rule && installed(rule);
    const details = [packageDescription(current || rule || 'linshe')];
    if (current?.error) details.push(`请检查已安装的规则文件。${current.error}`);
    else if (rule && !current) details.push(`来源为 GitHub 上的 ${rule.source}。`, rule.license);
    dialog.querySelector('#world-system-help').textContent = details.filter(Boolean).join(' ');
    create.hidden = Boolean(rule && (!current || current.error));
    installRule.hidden = !rule || Boolean(current);
  }

  function render(selectedId) {
    select.replaceChildren(new Option(packageName('linshe'), 'linshe'));
    for (const pkg of systems) select.add(new Option(`${packageName(pkg)} · ${status(pkg)}`, pkg.id));
    select.value = systems.some(pkg => pkg.id === selectedId) ? selectedId : 'linshe';
    explain();
    if (!community.length) return;
    const pending = missing();
    panel.hidden = false;
    panel.innerHTML = `<strong>社区规则与插件</strong>
      ${community.filter(pkg => pkg.kind === 'module').map(pkg => `<div class="community-package">
        <div><strong>${esc(packageName(pkg))}</strong><small>${esc(packageDescription(pkg))}</small></div>
        ${installed(pkg) ? `<small>${esc(installed(pkg).error || status(pkg))}</small>` :
          `<button type="button" class="quiet-action" data-install="${esc(pkg.id)}" data-network>安装 ${esc(pkg.version)}</button>`}
      </div>`).join('')}
      ${pending.length ? `<details><summary>查看下载来源与授权</summary>
        ${pending.map(pkg => `<p>${esc(packageName(pkg))} ${esc(pkg.version)} · github.com/${esc(pkg.source)} ${esc(pkg.license || '')}</p>`).join('')}
      </details><p>从 GitHub 下载到本机，请确认各包授权适用于你的用途。插件可在世界的「扩展」中启用。</p>
      <button type="button" class="quiet-action" data-install="all" data-network>安装全部缺失项（${pending.length}）</button>` : ''}
      <small role="status" aria-live="polite"></small>`;
    refreshBusy();
  }

  function install(id) {
    work(async () => {
      const queue = missing().filter(pkg => id === 'all' || pkg.id === id);
      const errors = [];
      const progress = panel.querySelector('[role="status"]');
      for (const [index, pkg] of queue.entries()) {
        if (!dialog.open || dialog.classList.contains('closing') || !panel.isConnected) return;
        const message = `正在安装${packageName(pkg)}（${index + 1}/${queue.length}）`;
        progress.textContent = message;
        if (id === select.value) installRule.textContent = message;
        try {
          packages.push(await post('/tabletop/install-curated', { id: pkg.id }));
        } catch (error) {
          errors.push(`${packageName(pkg)} · ${error.message}`);
        }
      }
      if (!panel.isConnected) return;
      installRule.textContent = '下载并安装选中规则';
      render(select.value);
      panel.querySelector('[role="status"]').textContent = `本次安装成功 ${queue.length - errors.length} 项。${errors.join('。')}`;
      if (errors.length) panel.querySelector('[role="status"]').scrollIntoView({ block: 'nearest' });
    }, 'install-packages');
  }

  select.addEventListener('change', explain);
  installRule.onclick = () => install(select.value);
  panel.onclick = event => {
    const button = event.target.closest('button[data-install]');
    if (button) install(button.dataset.install);
  };
  render(systemId);
}

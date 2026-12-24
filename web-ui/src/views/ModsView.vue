<template>
  <main class="mods-page" @dragover.prevent @drop.prevent="dropPackages">
    <div class="mods-wrap">
      <header class="mods-title">
        <settings-back-button v-if="!sandbox" />
        <h2>Mod 管理</h2>
        <a class="guide" href="/api/mods/guide" target="_blank" rel="noopener noreferrer" aria-label="Mod 开发指南" title="在新标签页查看 Mod 开发指南">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14"/></svg>
          <span>Mod 开发指南</span>
          <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12l8-8M4 4h8v8"/></svg>
        </a>
        <mod-transfer ref="transfer" :state="state" :disabled="locked" @legacy="selectPackage" @imported="afterImport" />
        <linshe-button
          variant="icon" tone="surface" size="lg" title="更多操作" aria-label="更多操作" aria-haspopup="menu"
          :disabled="!state || busy || !!state.startupError" @click="showMore"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/></svg>
        </linshe-button>
      </header>
      <linshe-context-menu v-if="sandbox" />
      <mod-publish-guide v-model="publishOpen" :project="publishProject" />
      <div v-if="error && !open && !toolsOpen" class="notice" role="alert">
        <span>{{ error }}</span>
        <linshe-button size="sm" :disabled="busy" @click="load">刷新清单</linshe-button>
      </div>
      <div v-if="state?.safeMode" class="notice" role="status">安全模式已暂停所有 Mod。退出安全模式并重启后可管理。</div>
      <div v-if="state?.startupError" class="notice" role="alert">
        {{ state.startupError }}
        <linshe-button v-if="state.canUndo" :disabled="busy || state.safeMode" size="sm" @click="review({ action: 'undo' })">恢复上次配置</linshe-button>
        <linshe-button :disabled="busy || state.safeMode" size="sm" @click="review({ action: 'reset' })">重置清单</linshe-button>
      </div>
      <div v-if="state && !state.startupError" class="mods-panel">
        <div class="mods-toolbar">
          <linshe-tabs v-model="tab" :options="tabs" class="mods-tabs" aria-label="Mod 管理页签">
            <template #option="{ option }">
              <span class="tab-label">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path v-if="option.value === 'list'" d="m3 7 9-5 9 5v10l-9 5-9-5Zm0 0 9 5 9-5m-9 5v10M7.5 4.5l9 5" />
                  <path v-else d="m2 10 3-7h14l3 7Q21 15 17 11Q14 15 12 11Q9 15 7 11Q3 15 2 10Zm2 3v8h16v-8M9 21v-5h6v5M8 3l-1 7m9-7 1 7" />
                </svg>
                {{ option.label }}
                <span v-if="option.count" class="count">{{ option.count }}</span>
              </span>
            </template>
          </linshe-tabs>
          <Transition name="mods-swap" mode="out-in">
            <div :key="tab" class="mods-filters" :class="{ 'list-filters': tab === 'list' }">
              <div class="mods-search">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
                  <circle cx="10.5" cy="10.5" r="6.5" /><path d="m15.5 15.5 5 5" />
                </svg>
                <linshe-input v-if="tab === 'list'" v-model="search" type="search" aria-label="搜索已安装的 Mod" placeholder="搜索名称、简介或作者" />
                <linshe-input v-else v-model="marketSearch" type="search" aria-label="搜索本页 Mod" placeholder="搜索本页 Mod、仓库或 ID" />
              </div>
              <linshe-button
                v-if="tab === 'list' && (development.entries.length || development.issues.length || installedRows.some(row => row.localSource))"
                variant="link" tone="muted" touch-target :disabled="busy" title="刷新本地 Mod" aria-label="刷新本地 Mod" @click="load"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M20 10a8 8 0 0 0-14-3L3 10m0-6v6h6m-5 4a8 8 0 0 0 14 3l3-3m0 6v-6h-6" />
                </svg>
                <span class="refresh-label">刷新本地 Mod</span>
              </linshe-button>
              <div v-if="tab === 'workshop'" class="market-actions">
                <linshe-switch v-model="showNsfw" size="sm" on-text="显示 NSFW" off-text="显示 NSFW" aria-label="显示 NSFW" />
                <linshe-button variant="link" tone="muted" :loading="workshop?.loading" :disabled="!workshop" @click="workshop.refresh()">
                  <svg v-if="!workshop?.loading" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M20 10a8 8 0 0 0-14-3L3 10m0-6v6h6m-5 4a8 8 0 0 0 14 3l3-3m0 6v-6h-6" />
                  </svg>
                  {{ workshop?.error ? '重试' : '刷新' }}
                </linshe-button>
              </div>
            </div>
          </Transition>
        </div>
        <Transition name="mods-swap" mode="out-in">
          <mod-workshop
            v-if="tab === 'workshop'" ref="workshop" v-model:search="marketSearch"
            :state="state" :locked="locked" :show-nsfw="showNsfw" :development="development.entries"
            @inspect="(item, catalog) => transfer?.acceptGithub(item, catalog)" @import-github="transfer?.openGithubImport()"
          />
          <section v-else class="installed" aria-label="已安装的 Mod">
            <details v-if="development.issues.length" class="list-issues paused">
              <summary>本地刷新遇到 {{ development.issues.length }} 个问题</summary>
              <div v-for="issue in development.issues" :key="issue">{{ issue }}</div>
            </details>
            <div v-if="unresolved.length || codeState.refused.length" class="list-tools">
              <linshe-button v-if="unresolved.length" size="sm" variant="link" @click="showConflicts()">
                查看 {{ unresolved.length }} 处冲突
              </linshe-button>
              <span v-if="codeState.refused.length" role="alert" class="paused">第 {{ codeState.refused.join('、') }} 项未通过校验，请核对启动日志。</span>
            </div>
            <mod-empty-state v-if="!rows.length" title="还没有安装 Mod">
              <linshe-button @click="tab = 'workshop'">
                浏览市场
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12h16m-6-6 6 6-6 6"/></svg>
              </linshe-button>
            </mod-empty-state>
            <mod-empty-state v-else-if="!matched.length" title="没有匹配的 Mod" filtered>
              <linshe-button variant="link" @click="search = ''">清除搜索</linshe-button>
            </mod-empty-state>
            <div v-else class="mod-grid">
              <mod-card
                v-for="mod in matched" :key="mod.type + ':' + mod.id" :mod="mod" :code="mod.type === 'code'"
                interactive :disabled="busy" :fallback="summaryOf(mod)" @inspect="details(mod)"
              >
                <template #status>
                  <span v-if="mod.local" class="local" :title="'mods/local/' + mod.local.source">本地开发</span>
                  <span v-else-if="mod.origin || state.origins?.[mod.type + ':' + mod.id]">GitHub</span>
                  <span v-if="mod.published" :title="mod.published.repo">{{ mod.published.sha256 === mod.sha256 ? '已发布' : '未发布改动' }}</span>
                  <span v-if="mod.type === 'code' && !mod.approved && !mod.localOnly" class="paused">待授权</span>
                  <span v-else-if="state.safeMode || !mod.enabled">已停用</span>
                  <span v-else-if="mod.blocked" class="paused">已暂停</span>
                  <span v-else-if="mod.type === 'code' && (codeErrors[mod.id] || mod.errors)" class="paused">运行异常</span>
                  <span v-else-if="mod.type === 'content' && hasConflict(mod, unresolved)" class="paused">有冲突</span>
                </template>
                <template #toggle>
                  <linshe-switch
                    v-if="mod.type === 'content' || mod.approved || mod.localOnly"
                    :key="switches" :model-value="mod.enabled" :aria-label="'启用' + mod.name"
                    :disabled="locked" @change="toggleMod(mod, $event)"
                  />
                  <linshe-button v-if="mod.candidate" variant="link" size="sm" :disabled="locked" @click="transfer?.acceptLocal(mod.candidate.local)">使用本地版</linshe-button>
                  <linshe-button
                    variant="link" size="sm" :aria-label="'导出 ' + mod.name + ' ZIP'" :title="'导出 ' + mod.id + '.zip · v' + mod.version"
                    :disabled="locked" @click="transfer?.share(mod)"
                  >
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5"/></svg>
                    导出
                  </linshe-button>
                </template>
              </mod-card>
            </div>
          </section>
        </Transition>
      </div>
      <p v-else-if="!error && busy" role="status" class="intro">正在读取清单…</p>
    </div>

    <linshe-modal v-model="toolsOpen" :title="panelTitles[panel]" wide :close-disabled="busy" @after-leave="afterPanelLeave">
      <template v-if="state">
        <mod-code-panel
          v-if="panel === 'extension'" :selected-id="selectedCode" :project="localProject('code', selectedCode)"
          @publish="showPublish" @removed="toolsOpen = false"
          :sandbox="sandbox" :locked="locked" @share="shareInstalled('code', $event)" @repository="transfer?.acceptGithub($event)" @navigate="openExtension"
        />
        <div v-else-if="sandbox && panel === 'probe'" class="mod-body">
          <div class="ops">
            <code-profile-picker :disabled="locked" />
          </div>
          <mod-playground v-if="state.mods.length" :state="state" />
          <details v-if="codeState.order.length" :open="!state.mods.length" @toggle="simulate = $event.target.open">
            <summary>模拟对话和配图</summary>
            <code-stage v-if="simulate" :key="codeState.revision" />
          </details>
        </div>
        <mod-tool-panel v-else-if="panel === 'tools' && state.hasTools" :revision="state.revision" :locked="locked" @preview="reviewInstall" />
        <div v-else-if="panel === 'order'" class="mod-body">
          <p>前置包优先加载，序号表示实际加载顺序。</p>
          <div v-for="(mod, index) in state.mods" :key="mod.id" class="order-row">
            <span class="rank">{{ mod.active && !state.safeMode ? String(state.order.indexOf(mod.id) + 1).padStart(2, '0') : '—' }}</span>
            <strong>{{ mod.name }}</strong>
            <linshe-button
              v-for="step in [-1, 1]" :key="step" variant="icon" size="sm" touch-target
              :aria-label="(step === -1 ? '上移' : '下移') + mod.name" :disabled="locked || !state.mods[index + step]"
              @click="commit({ action: 'move', id: mod.id, to: index + step })"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path :d="step === -1 ? 'M5 15l7-7 7 7' : 'M5 9l7 7 7-7'" /></svg>
            </linshe-button>
          </div>
        </div>
        <div v-else-if="panel === 'conflicts'" class="mod-body">
          <p>默认采用最后加载的值，也可以指定生效的 Mod。</p>
          <article v-for="edit in selectedConflicts" :key="edit.target + '/' + edit.field" class="conflict">
            <h3 :title="edit.target + ' / ' + edit.field">{{ fieldTitle(edit) }}</h3>
            <div class="write"><span>原版</span><span>{{ edit.original ?? '跟随主题' }}</span></div>
            <div v-for="write in edit.writes" :key="write.id" class="write" :class="{ winner: write.id === edit.winner }">
              <span>{{ nameOf(write.id) }}</span>
              <span><i v-if="themes[edit.target]" class="swatch" :style="{ backgroundColor: write.value }" /> {{ write.value }} <strong v-if="write.id === edit.winner">· 生效</strong></span>
              <linshe-button size="sm" variant="link" :disabled="locked" @click="prefer(edit, write.id === edit.pinned ? null : write.id)">{{ write.id === edit.pinned ? '取消指定' : '指定此项' }}</linshe-button>
            </div>
            <p v-if="edit.pinned && edit.winner !== edit.pinned" class="intro">指定的「{{ nameOf(edit.pinned) }}」已暂停。</p>
          </article>
        </div>
        <p v-if="error" role="alert" class="intro paused">{{ error }}</p>
      </template>
    </linshe-modal>
    <linshe-modal v-model="open" :title="dialogTitle" :close-disabled="busy" wide>
      <div v-if="pending" class="mod-body">
        <template v-if="pending.manifest">
          <h3>{{ pending.manifest.name }} · v{{ pending.manifest.version }}</h3>
          <div class="byline">{{ pending.manifest.author || '未署名' }} · {{ pending.manifest.id }}</div>
          <p v-if="pending.manifest.description">{{ pending.manifest.description }}</p>
          <p v-if="requires">需要前置 {{ requires }}</p>
          <mod-github-source :source="currentProject?.published" publication />
          <template v-if="pending.action === 'development'">
            <div class="byline">mods/local/{{ pending.mod.local.source }}</div>
            <template v-if="pending.mod.type === 'code'">
              <p><strong>功能</strong> {{ extensionParts(pending.mod) }}</p>
              <p><strong>权限</strong> {{ extensionPermissions([pending.mod]) }}</p>
            </template>
            <details v-for="file in pending.sources" :key="file.name" class="content-section">
              <summary>{{ file.name }}</summary>
              <pre tabindex="0" dir="ltr">{{ file.text }}</pre>
            </details>
          </template>
          <template v-if="pending.action === 'details'">
            <p v-if="currentMod?.blocked" class="paused">已暂停，{{ currentMod.blocked }}</p>
            <mod-github-source :source="currentOrigin" />
            <div class="ops">
              <linshe-button variant="link" size="sm" :disabled="locked" @click="shareInstalled('content', pending.manifest.id)">导出 ZIP</linshe-button>
              <linshe-button v-if="currentProject" variant="link" size="sm" :disabled="scopeChanged" @click="showPublish(currentProject)">{{ currentProject.published ? '发布更新' : '发布 Mod' }}</linshe-button>
              <linshe-button v-if="currentOrigin" variant="link" size="sm" :disabled="locked || scopeChanged" @click="inspectInstalled(pending.manifest.id)">检查更新</linshe-button>
              <linshe-button v-if="currentMod && hasConflict(currentMod)" variant="link" size="sm" :disabled="scopeChanged" @click="showConflicts(currentMod.id)">查看冲突</linshe-button>
            </div>
          </template>
          <details v-if="pending.manifest.licenseText"><summary>来源和许可</summary><pre>{{ pending.manifest.licenseText }}</pre></details>
          <p v-if="pending.replace" class="paused">将替换已安装的 v{{ installed(pending.manifest.id)?.version }}，保留启用状态和顺序。请核对作者和版本。</p>
          <details v-for="section in sections" :key="section.key" class="content-section" :open="section.items.length <= 3">
            <summary>{{ section.label }} · {{ section.items.length }}</summary>
            <div v-for="(item, i) in section.items" :key="i" class="content-item">
              <strong v-if="item.title">{{ item.title }}</strong>
              <p v-if="item.text">
                <span v-if="item.color" class="swatch" :style="{ backgroundColor: item.color }"></span>
                {{ item.text }}
              </p>
            </div>
          </details>
          <div v-if="pending.action === 'details' && pending.manifest.contributes?.['lorebook.entries']">
            <label class="scope">世界书生效范围
              <linshe-select :model-value="scope" :options="worldOptions" :disabled="locked" aria-label="世界书生效范围" @update:model-value="scope = $event" />
            </label>
            <p>其他内容对整台主机生效。世界书设为关闭或世界观被隐藏时，不加入相关词条。</p>
            <details class="entry-settings">
              <summary>选择词条 · 已启用 {{ pending.manifest.contributes['lorebook.entries'].length - muted.length }} / {{ pending.manifest.contributes['lorebook.entries'].length }}</summary>
              <div v-for="item in pending.manifest.contributes['lorebook.entries']" :key="item.id" class="entry-choice">
                <div>
                  <strong>{{ item.comment || item.id }}</strong>
                  <p class="entry-keys">{{ item.key.join('、') }}</p>
                  <p>{{ item.content }}</p>
                </div>
                <linshe-switch
                  :model-value="!muted.includes(item.id)" :aria-label="'启用词条' + (item.comment || item.id)"
                  :disabled="locked" @change="enabled => setEntry(item.id, enabled)"
                />
              </div>
            </details>
          </div>
          <p v-if="pending.manifest.contributes?.['chat.prompts']" class="model-note">命中的对话提示会随本轮对话发送给所用模型。</p>
          <details v-if="!pending.sources" class="content-section">
            <summary>查看完整内容</summary>
            <div v-if="pending.action === 'details'" class="ops">
              <linshe-button v-if="state.mods.length > 1" variant="link" size="sm" :disabled="scopeChanged" @click="showPanel('order')">加载顺序</linshe-button>
              <linshe-button variant="link" size="sm" @click="api.downloadJson(pending.manifest.id + '.json', pending.manifest)">导出 JSON</linshe-button>
            </div>
            <pre>{{ JSON.stringify(pending.manifest, null, 2) }}</pre>
          </details>
        </template>
        <template v-if="pending.action === 'installMany'">
          <p>以下内容一起导入，只保存一次。已有包会保留开关，新包按当前顺序追加。展开每项核对正文与作者。</p>
          <details v-for="item in pending.packages" :key="item.manifest.id" class="package-review">
            <summary>{{ item.manifest.name }} · v{{ item.manifest.version }} · {{ item.unchanged ? '保留已有内容' : item.replace ? '替换 v' + installed(item.manifest.id)?.version : '新增' }}</summary>
            <pre>{{ JSON.stringify(item.manifest, null, 2) }}</pre>
          </details>
        </template>
        <p v-if="isInstall">只从可信来源安装。故事、服装、拍摄背景和世界书文本可能随生成请求发送给你配置的模型。</p>
        <p v-if="pending.action === 'remove'">卸载「{{ nameOf(pending.id) }}」并停止加载其中的内容。已有聊天和图片会保留。</p>
        <p v-if="pending.action === 'undo'">恢复上一次修改前的整套 Mod 和排序。聊天记录与已经发生的交易不受影响。</p>
        <p v-if="pending.action === 'disableAll'">恢复原版内容，保留所有已安装的包和顺序。{{ state.hasTools ? '开发工具将停止，需手动重新启用。' : '' }}</p>
        <p v-if="pending.action === 'reset'" class="paused">重置后会清空当前内容包清单，请先备份数据库。</p>
        <template v-if="preview">
          <p>生效顺序 {{ preview.order.map(id => nameOf(id, preview)).join(' → ') || '原版' }}</p>
          <details v-if="fieldDiff.length" class="field-review" :open="fieldDiff.length <= 3">
            <summary>生效值变化 · {{ fieldDiff.length }} 个字段</summary>
            <div v-for="row in fieldDiff.slice(0, 12)" :key="row.path">
              <code>{{ row.path }}</code>
              <p><span>{{ row.before }}</span> → <strong>{{ row.after }}</strong></p>
            </div>
            <p v-if="fieldDiff.length > 12">此处显示前 12 项，请一并核对包内的补丁。</p>
          </details>
          <p v-for="mod in preview.mods.filter(m => m.blocked)" :key="mod.id" class="paused">{{ mod.name }} 将暂停，{{ mod.blocked }}</p>
          <p v-for="edit in preview.conflicts" :key="conflictKey(edit)" class="paused">{{ fieldTitle(edit) }} 有冲突，将采用「{{ nameOf(edit.winner, preview) }}」的值。</p>
        </template>
        <p v-if="error" role="alert" class="paused">{{ error }}</p>
      </div>
      <template #footer>
        <div v-if="pending?.action === 'development'" class="ops">
          <linshe-button variant="link" @click="showPublish(pending.mod)">{{ pending.mod.published ? '发布更新' : '发布 Mod' }}</linshe-button>
          <linshe-button :disabled="locked" @click="transfer?.share(pending.mod)">导出 ZIP</linshe-button>
          <linshe-button variant="primary" :disabled="locked" @click="toggleMod(pending.mod, true)">启用</linshe-button>
        </div>
        <div v-else-if="pending?.action === 'details'" class="ops">
          <linshe-button variant="danger" :disabled="locked" @click="review({ action: 'remove', id: pending.manifest.id })">卸载</linshe-button>
          <linshe-button v-if="scopeChanged" variant="primary" :disabled="locked" @click="saveScope">保存设置</linshe-button>
          <linshe-button v-else @click="open = false">关闭</linshe-button>
        </div>
        <div v-else class="ops">
          <linshe-button :disabled="busy" @click="open = false">取消</linshe-button>
          <linshe-button v-if="isInstall && !pending.replace && pending.enabled !== false" :disabled="!preview || busy" @click="commit({ ...pending, enabled: false })">仅安装</linshe-button>
          <linshe-button :variant="pending?.action === 'remove' ? 'danger' : 'primary'" :loading="busy" :disabled="!preview || busy" @click="commit(pending)">{{ actionLabel }}</linshe-button>
        </div>
      </template>
    </linshe-modal>
  </main>
</template>

<script setup>
import { computed, inject, onBeforeUnmount, onMounted, ref, shallowRef, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import SettingsBackButton from '../components/SettingsBackButton.vue'
import LinsheButton from '../components/ui/LinsheButton.vue'
import LinsheInput from '../components/ui/LinsheInput.vue'
import LinsheContextMenu from '../components/ui/LinsheContextMenu.vue'
import { openContextMenu } from '../composables/useContextMenu.js'
import ModCard from '../components/mods/ModCard.vue'
import { extensionParts, extensionPermissions } from '../components/mods/extensionInfo.js'
import ModEmptyState from '../components/mods/ModEmptyState.vue'
import { useModSearch } from '../components/mods/modSearch.js'
import LinsheModal from '../components/ui/LinsheModal.vue'
import LinsheSelect from '../components/ui/LinsheSelect.vue'
import LinsheSwitch from '../components/ui/LinsheSwitch.vue'
import LinsheTabs from '../components/ui/LinsheTabs.vue'
import ModCodePanel from '../components/mods/ModCodePanel.vue'
import ModTransfer from '../components/mods/ModTransfer.vue'
import ModPublishGuide from '../components/mods/ModPublishGuide.vue'
import ModWorkshop from '../components/mods/ModWorkshop.vue'
import ModGithubSource from '../components/mods/ModGithubSource.vue'
import ModPlayground from '../components/mods/ModPlayground.vue'
import CodeStage from '../components/mods/CodeStage.vue'
import CodeProfilePicker from '../components/mods/CodeProfilePicker.vue'
import ModToolPanel from '../components/mods/ModToolPanel.vue'
import * as api from '../api/mods.js'
import { codeState, codeErrors } from '../stores/modCode.js'
import { refreshMods } from '../stores/mods.js'
import { onEvent } from '../stores/unifiedStream.js'
import { suspendModPalette } from '../theme.js'

const props = defineProps({ sandbox: Boolean })
const transfer = ref(null)
const publishOpen = ref(false)
const publishProject = shallowRef(null)
function showPublish(project = null) {
  publishProject.value = project
  open.value = false
  toolsOpen.value = false
  publishOpen.value = true
}
function dropPackages(event) {
  if (!open.value && !toolsOpen.value && !publishOpen.value) transfer.value?.acceptFiles(event.dataTransfer?.files)
}
const router = useRouter()
const route = useRoute()
const original = computed(() => route.query.original === '1')
const hasPalette = computed(() => state.value?.changes.some(edit => edit.target.startsWith('theme.')))
function togglePalette() {
  router.replace({ query: { ...route.query, original: original.value ? undefined : '1' } })
}
watch(original, suspendModPalette, { immediate: true })
onBeforeUnmount(() => suspendModPalette(false))
const toast = inject('toast')
const state = shallowRef(null), pending = shallowRef(null), preview = shallowRef(null)
const busy = ref(false), error = ref(''), tab = ref(route.query.tab === 'workshop' ? 'workshop' : 'list'), switches = ref(0)
const open = ref(false), toolsOpen = ref(false), scope = ref('all')
const muted = ref([])
const locked = computed(() => busy.value || !state.value || state.value.safeMode || !!state.value.startupError)
const development = shallowRef({ entries: [], issues: [] })
const installedRows = computed(() => [
  ...(state.value?.mods ?? []).map(mod => ({ ...mod, type: 'content' })),
  ...codeState.value.entries.map(mod => ({ ...mod, type: 'code' })),
])
const rows = computed(() => {
  const result = new Map(installedRows.value.map(row => [row.type + ':' + row.id, row]))
  for (const mod of development.value.entries) {
    const key = mod.type + ':' + mod.id
    const installed = result.get(key)
    if (!installed) result.set(key, { ...mod, localOnly: true })
    else if (installed.localSource === mod.local.source) {
      result.set(key, { ...installed, local: mod.local, published: mod.published })
    } else if (mod.type !== 'code' || installed.library) {
      // Identical names and even identical bytes do not establish ownership.
      result.set(key, { ...installed, candidate: mod })
    }
  }
  return [...result.values()]
})
const localProject = (type, id) => rows.value.find(row => row.type === type && row.id === id && row.local)
const currentProject = computed(() => pending.value?.mod ?? (pending.value?.action === 'details'
  ? localProject('content', pending.value.manifest.id) : null))
function shareInstalled(type, id) {
  transfer.value?.share(rows.value.find(row => row.type === type && row.id === id && !row.localOnly))
}
const { search, matched } = useModSearch(rows)
const workshop = ref(null)
const marketSearch = ref('')
const nsfwKey = 'linshe:mods:show-nsfw'
const showNsfw = ref(false)
try { showNsfw.value = localStorage.getItem(nsfwKey) === '1' } catch { /* 无存储权限时默认隐藏 */ }
watch(showNsfw, value => {
  try { localStorage.setItem(nsfwKey, value ? '1' : '0') } catch { /* 本页仍可切换 */ }
})
watch(tab, value => {
  if (value === 'workshop') marketSearch.value = ''
})
const tabs = computed(() => [
  { value: 'list', label: '已安装', count: rows.value.length },
  { value: 'workshop', label: '市场' },
])
const panel = ref(''), selectedCode = ref(''), simulate = ref(false)
const panelTitles = {
  order: '加载顺序', conflicts: '处理冲突', probe: '试运行', extension: 'Mod 详情', tools: '开发工具',
}
function showPanel(name) {
  open.value = false
  panel.value = name
  toolsOpen.value = true
}
let nextPage
function openExtension(path) {
  nextPage = path
  toolsOpen.value = false
}
function afterPanelLeave() {
  simulate.value = false
  if (nextPage) router.push(nextPage)
  nextPage = null
}
function showMore(event) {
  const trigger = event.currentTarget
  const rect = trigger.getBoundingClientRect()
  const data = state.value
  openContextMenu({
    x: rect.right - 168, y: rect.bottom + 6, trigger,
    menu: [
      { label: '撤销上一步', when: data.canUndo, enabled: !locked.value, run: () => review({ action: 'undo' }) },
      { label: original.value ? '恢复 Mod 配色' : '暂用原色', when: original.value || hasPalette.value, run: togglePalette },
      { divider: true },
      { label: '导出与备份', when: installedRows.value.length, enabled: !locked.value, run: () => transfer.value?.exportMods() },
      { label: '发布 Mod', run: () => showPublish() },
      { divider: true },
      { label: '试运行', when: props.sandbox, run: () => showPanel('probe') },
      { label: '开发工具', when: data.hasTools, run: () => showPanel('tools') },
      { divider: true },
      { label: '停用所有内容包', danger: true, when: data.mods.some(m => m.enabled), enabled: !locked.value,
        run: () => review({ action: 'disableAll' }) },
    ],
  })
}
const installed = id => state.value?.mods.find(row => row.id === id)
const unresolved = computed(() => state.value?.conflicts.filter(edit => edit.pinned !== edit.winner) ?? [])
const involves = (edit, id) => edit.writes.some(write => write.id === id)
const hasConflict = (mod, edits = state.value.conflicts) => edits.some(edit => involves(edit, mod.id))
const conflictKeys = shallowRef(new Set())
const conflictKey = edit => edit.target + '/' + edit.field
const selectedConflicts = computed(() => state.value.conflicts.filter(edit => conflictKeys.value.has(conflictKey(edit))))
function showConflicts(id) {
  // Keep the same fields visible after a choice so it can be undone in place.
  const edits = id ? state.value.conflicts.filter(edit => involves(edit, id)) : unresolved.value
  conflictKeys.value = new Set(edits.map(conflictKey))
  showPanel('conflicts')
}
const nameOf = (id, data = state.value) => data?.mods.find(row => row.id === id)?.name ?? id
const fieldDiff = computed(() => {
  if (!preview.value || !state.value) return []
  const index = changes => new Map(changes.map(edit => [edit.target + ' / ' + edit.field, edit]))
  const before = index(state.value.changes), after = index(preview.value.changes)
  const winner = edit => edit?.writes.find(item => item.id === edit.winner)?.value
  const rows = []
  for (const path of new Set([...before.keys(), ...after.keys()])) {
    const left = before.get(path), right = after.get(path)
    const from = winner(left) ?? right?.original ?? '无覆盖'
    const to = winner(right) ?? left?.original ?? '无覆盖'
    if (JSON.stringify(from) !== JSON.stringify(to)) {
      const label = value => Array.isArray(value) ? value.join('、') || '空列表' : value
      rows.push({ path, before: label(from), after: label(to) })
    }
  }
  return rows
})
const worldOptions = computed(() => [{ value: 'all', label: '全部世界观' },
  ...(state.value?.worlds ?? []).map(row => ({ value: String(row.id), label: row.name + (row.active ? '（当前）' : '') }))])
const scopeChanged = computed(() => {
  const current = installed(pending.value?.manifest?.id)
  return scope.value !== String(current?.worldId ?? 'all') || muted.value.join() !== (current?.muted ?? []).join()
})
function setEntry(id, enabled) {
  muted.value = enabled ? muted.value.filter(key => key !== id) : [...muted.value, id].sort()
}
const requires = computed(() => Object.entries(pending.value?.manifest?.dependencies ?? {}).map(([id, version]) => nameOf(id) + ' ' + version).join('、'))
const currentMod = computed(() => installed(pending.value?.manifest?.id))
const currentOrigin = computed(() => state.value?.origins?.['content:' + currentMod.value?.id])
const labels = { 'chat.prompts': '对话提示', 'lorebook.entries': '世界书',
  'studio.backgrounds': '照相馆背景', 'clothing.entries': '服装', 'clothing.categories': '服装分类' }
function summaryOf(mod) {
  if (mod.type === 'code') {
    const platform = mod.server ? (mod.client ? '前后端' : '后端') : '前端'
    return [mod.author, platform + '代码扩展', 'v' + mod.version].filter(Boolean).join(' · ')
  }
  const parts = Object.entries(mod.counts ?? {}).map(([key, count]) => (labels[key] ?? key) + ' × ' + count)
  if (mod.patches) parts.push('字段修改 × ' + mod.patches)
  return parts.join(' · ') || '内容包 · v' + mod.version
}
function describeItem(key, item) {
  if (key === 'chat.prompts') {
    const channel = { private: '私聊', group: '群聊', both: '私聊和群聊' }[item.channel]
    const hours = item.hours?.map(hour => hour + ' 点').join('、')
    return { title: [channel, item.keys?.join('、'), hours].filter(Boolean).join(' · '), text: item.text }
  }
  if (key === 'lorebook.entries') return { title: item.comment || item.key.join('、'), text: item.content }
  return { title: item.label, text: item.description }
}
const themes = { 'theme.warm': '暖色', 'theme.dark': '暗夜' }
const fieldLabels = {
  '--accent': '主题色', '--accent-hover': '主题悬停色', '--accent-light': '浅主题色',
  '--accent-2': '辅助色 2', '--accent-2-hover': '辅助悬停色 2', '--accent-2-light': '浅辅助色 2',
  '--accent-3': '辅助色 3', '--accent-3-light': '浅辅助色 3', '--accent-4': '辅助色 4', '--accent-4-light': '浅辅助色 4',
  '--on-accent': '主题色上的文字', '--accent-text': '强调文字', '--text-primary': '正文', '--text-secondary': '次要文字', '--text-bright': '标题',
  '--bg-primary': '页面背景', '--bg-secondary': '面板背景', '--bg-tertiary': '内层背景', '--bg-hover': '悬停背景', '--bg-sunken': '凹陷背景',
  '--border': '边框', '--border-strong': '强调边框', '--cel-outline': '轮廓线',
  '--button-paper-bg': '纸面按钮背景', '--button-paper-ink': '纸面按钮文字', '--button-paper-hover': '纸面按钮悬停色',
  '--dialogue-ink': '对话文字', '--dialogue-speech-ink': '对白文字', '--dialogue-menu-accent': '对话菜单强调色', '--chat-narration-mark': '旁白标记',
  '--media-paper': '媒体底色', '--media-light': '媒体亮色', '--media-rule': '媒体分隔线', '--media-ink': '媒体文字',
  '--btn-primary-bg': '主按钮背景', '--btn-primary-bg-hover': '主按钮悬停色', '--btn-primary-fg': '主按钮文字',
  label: '名称', description: '描述', prompt: '提示词', order: '排列顺序', aliases: '别名', categories: '分类', subcategories: '子分类',
}
function fieldTitle({ target, field }) {
  const name = themes[target] ?? (target === 'catalog.clothing' ? '服装分类' : target.replace(/^clothing\./, '服装 ').replace(/^background\./, '背景 '))
  return name + ' · ' + (fieldLabels[field] ?? field)
}
const sections = computed(() => {
  const { manifest, action } = pending.value
  const result = Object.entries(manifest.contributes ?? {})
    .filter(([key]) => key !== 'lorebook.entries' || action !== 'details')
    .map(([key, entries]) => ({ key, label: labels[key] ?? key, items: entries.map(item => describeItem(key, item)) }))
  if (manifest.patches?.length) {
    const items = manifest.patches.map(({ target, field, value }) => ({
      title: fieldTitle({ target, field }),
      text: Array.isArray(value) ? value.join('、') || '空列表' : value,
      color: themes[target] ? value : null,
    }))
    result.push({ key: 'patches', label: '字段修改', items })
  }
  return result
})
const dialogTitle = computed(() => ({
  development: 'Mod 详情',
  installMany: '批量导入 · ' + (pending.value?.packages?.length ?? 0) + ' 个 Mod',
  install: pending.value?.replace ? '替换 Mod' : '安装预览', details: 'Mod 详情', undo: '撤销上一步',
  remove: '卸载 Mod', reset: '重置清单', disableAll: '停用所有内容包',
})[pending.value?.action] ?? '')
const isInstall = computed(() => ['install', 'installMany'].includes(pending.value?.action))
const actionLabel = computed(() => isInstall.value && pending.value.enabled === false ? '仅安装' : ({
  installMany: pending.value?.replace ? '确认导入并替换' : '一起安装并启用',
  install: pending.value?.replace ? '确认替换' : '安装并启用', undo: '确认恢复', remove: '确认卸载',
  disableAll: '停用所有内容包', reset: '确认重置',
})[pending.value?.action] ?? '确认')

let revisionSeen = -1
async function perform(task) {
  if (busy.value) return
  busy.value = true
  error.value = ''
  try { await task() }
  catch (err) {
    error.value = err.message || '操作未完成'
    switches.value++
    if (err.status === 409) {
      revisionSeen = Infinity
      preview.value = null
    }
  } finally {
    busy.value = false
    if (!open.value && !toolsOpen.value && state.value && revisionSeen > state.value.revision) load()
  }
}
function load() {
  return perform(async () => {
    revisionSeen = -1
    const result = await api.refreshLocal()
    if (result.changed || result.codeRevision !== codeState.value.revision) await refreshMods()
    state.value = result
    development.value = state.value.development ?? { entries: [], issues: [] }
  })
}
async function showReview(input) {
  pending.value = { ...input, revision: state.value.revision }
  preview.value = null
  toolsOpen.value = false
  open.value = true
  try {
    preview.value = await api.preview(pending.value)
  } catch (err) {
    if (err.status !== 400 || !isInstall.value || pending.value.replace) throw err
    // A hard conflict can still be stored for a different local set. Do not
    // offer even that option unless the entire disabled batch passes review.
    const disabled = { ...pending.value, enabled: false }
    try { preview.value = await api.preview(disabled) } catch { throw err }
    pending.value = disabled
    error.value = err.message + '。可先安装并保持停用。'
  }
}
function review(input) { return perform(() => showReview(input)) }
function installCommand(manifest) {
  return { action: 'install', manifest, replace: !!installed(manifest.id) }
}
function reviewInstall(manifest) { return review(installCommand(manifest)) }
function inspectInstalled(id) {
  const target = 'content:' + id
  const origin = state.value?.origins?.[target]
  if (origin) transfer.value?.acceptGithub({ ...origin, target })
}
function afterImport(result) {
  state.value = result.content
  toolsOpen.value = false
  open.value = false
  search.value = ''
  tab.value = 'list'
}
function selectPackage() {
  api.chooseFile('.json,.zip', files => perform(async () => {
    if (files.length > 80) throw new Error('一次最多导入 80 个 Mod')
    const packages = []
    const seen = new Set()
    let bytes = 0
    for (const file of files) {
      let checked
      try { checked = await api.inspectFile(file) }
      catch (err) { throw new Error(file.name + ' · ' + err.message, { cause: err }) }
      const { manifest, sha256 } = checked
      if (seen.has(manifest.id)) throw new Error('一次只能选择一个 ' + manifest.id + ' 版本')
      seen.add(manifest.id)
      bytes += new TextEncoder().encode(JSON.stringify(manifest)).length
      if (bytes > 4 * 1024 * 1024) throw new Error('整组 Mod 不能超过 4 MiB')
      const old = installed(manifest.id)
      packages.push({ manifest, replace: !!old, unchanged: old?.sha256 === sha256 })
    }
    if (packages.length === 1) return showReview(installCommand(packages[0].manifest))
    await showReview({ action: 'installMany', packages, replace: packages.some(p => p.replace && !p.unchanged) })
  }), true)
}
function toggleMod(mod, enabled) {
  const command = { action: 'enable', id: mod.id, enabled }
  if (locked.value) return
  if (mod.localOnly) {
    switches.value++
    if (mod.type === 'code') {
      open.value = false
      return transfer.value?.acceptLocal(mod.local)
    }
    return perform(async () => {
      const input = { local: mod.local, revision: state.value.revision, codeRevision: codeState.value.revision }
      const plan = await api.previewTransfer(input)
      if (plan.rows.length !== 1 || plan.rows[0].type !== 'content' || plan.rows[0].change !== 'add') {
        throw Error('清单已变化，请刷新后重试')
      }
      const result = await api.importTransfer({ ...input, expect: plan.expect })
      await refreshMods()
      afterImport(result)
    })
  }
  if (mod.type === 'content') return commit(command)
  if (!mod.approved) return
  return perform(async () => {
    try { await api.editCode({ ...command, revision: codeState.value.revision }) }
    finally { await refreshMods() }
  })
}
function details(mod) {
  if (busy.value) return
  if (mod.localOnly) {
    return perform(async () => {
      const data = await api.inspectLocal(mod.local)
      pending.value = { action: 'development', mod, ...data }
      preview.value = null
      open.value = true
    })
  }
  if (mod.type === 'code') {
    selectedCode.value = mod.id
    return showPanel('extension')
  }
  perform(async () => {
    const manifest = await api.manifest(mod.id)
    scope.value = String(mod.worldId ?? 'all')
    muted.value = [...(mod.muted ?? [])]
    pending.value = { action: 'details', manifest, revision: state.value.revision }
    preview.value = null
    open.value = true
  })
}
function saveScope() {
  commit({ action: 'scope', id: pending.value.manifest.id, muted: muted.value, worldId: scope.value === 'all' ? null : Number(scope.value) })
}
function prefer({ target, field }, id) {
  commit({ action: 'prefer', target, field, id })
}
function commit(input) {
  return perform(() => applyCommand(input))
}
async function applyCommand(input) {
  const before = state.value
  state.value = await api.apply({ revision: before.revision, ...input })
  const affected = state.value.mods.find(mod => mod.blocked && before.order.includes(mod.id))
  if (input.action === 'move' && before.order.join() === state.value.order.join()) {
    toast?.('偏好顺序已保存，实际加载仍遵循前置关系', 'info')
  } else if (affected) toast?.(affected.name + ' 已暂停，' + affected.blocked, 'info')
  else if (input.action !== 'move' && input.action !== 'enable') {
    toast?.(input.action === 'undo' ? '已恢复上一步配置' : 'Mod 清单已更新', 'success')
  }
  open.value = false
  if (!['move', 'prefer'].includes(input.action)) toolsOpen.value = false
  if (input.action !== 'enable') search.value = ''
  tab.value = 'list'
  await refreshMods()
}
watch([open, toolsOpen], ([a, b]) => {
  if (!a && !b && !busy.value && revisionSeen > state.value?.revision) load()
})
const stop = onEvent('mods_changed', data => {
  if (state.value?.revision >= data.revision) return
  revisionSeen = Math.max(revisionSeen, data.revision)
  if (!busy.value && !open.value && !toolsOpen.value) load()
})
onBeforeUnmount(stop)
onMounted(load)
</script>

<style scoped>
.mods-page { flex: 1; min-width: 0; min-height: 0; width: 100%; height: 100%; overflow: auto; padding: 32px; color: var(--text-primary); }
.mods-wrap { max-width: 1080px; margin: 0 auto; container-type: inline-size; }
.mods-title, .mods-toolbar, .mods-filters, .market-actions, .ops, .notice, .list-tools {
  display: flex; align-items: center; gap: 10px; flex-wrap: wrap;
}
.mods-title { gap: 15px; margin-bottom: 24px; }
.mods-title h2 { margin: 0 auto 0 0; font-size: 24px; color: var(--text-bright); white-space: nowrap; }
.guide {
  display: inline-flex; align-items: center; justify-content: center; gap: 6px; min-height: 38px;
  color: color-mix(in srgb, var(--text-primary) 28%, var(--text-secondary));
  font-size: var(--fs-base); font-weight: 500; text-decoration: none;
}
.guide:hover, .guide:focus-visible { color: var(--accent-hover); }
.mods-panel {
  --mods-inset: 20px;
  --mods-gap: 16px;
  --mods-empty-height: 324px;
  --mods-columns: repeat(auto-fill, minmax(min(100%, 380px), 1fr));
  overflow: hidden;
  background: color-mix(in srgb, var(--bg-secondary) 92%, var(--bg-primary));
  border: 1px solid var(--border);
  border-radius: var(--radius-xl);
  box-shadow: var(--shadow-hard-sm), var(--shadow-sm);
}
.mods-toolbar {
  gap: 22px; min-height: 78px; padding: 18px 24px;
  border-bottom: 1px solid var(--border); background: var(--bg-secondary);
}
.mods-tabs { min-width: 196px; }
.tab-label { display: inline-flex; align-items: center; gap: 7px; font-size: var(--fs-md); font-weight: 700; }
.count { font-size: var(--fs-base); font-variant-numeric: tabular-nums; }
.mods-filters { flex: 1; min-width: 0; gap: 22px; }
.mods-search { position: relative; flex: 1 1 210px; min-width: 0; max-width: 370px; margin-left: auto; }
.mods-search svg {
  position: absolute; top: 50%; left: 12px; transform: translateY(-50%);
  pointer-events: none; color: var(--text-secondary);
}
.mods-search > .ls-input { padding-inline-start: 38px; }
.market-actions { gap: 22px; }
.mod-body { display: grid; gap: 14px; min-width: 0; }
.list-tools { padding: var(--mods-inset) var(--mods-inset) 0; font-size: var(--fs-base); }
.local { color: var(--accent-hover); font-weight: 600; }
.list-issues { margin: var(--mods-inset) var(--mods-inset) 0; font-size: var(--fs-base); line-height: 1.7; }
.list-issues summary { cursor: pointer; }
.mod-grid { display: grid; grid-template-columns: var(--mods-columns); gap: var(--mods-gap); padding: var(--mods-inset); }
.intro, .mod-body p { font-size: var(--fs-md); line-height: 1.65; margin: 0; }
.intro { margin: 18px 0 14px; }
.mod-body h3 { color: var(--text-bright); font-size: var(--fs-lg); margin: 0; overflow-wrap: anywhere; }
.byline, .mod-body .model-note { font-size: var(--fs-base); color: var(--text-secondary); }
.byline { margin-top: -8px; }
.mod-body .ops:empty { display: none; }
.content-section { border-top: 1px solid var(--border); padding-top: 12px; }
.content-section summary { font-weight: 600; }
.content-item { margin-top: 10px; font-size: var(--fs-base); line-height: 1.6; }
.content-item strong { color: var(--text-secondary); font-weight: 500; }
.swatch { display: inline-block; width: 1em; height: 1em; vertical-align: middle; border-radius: 50%; border: 1px solid var(--border); }
.order-row { display: grid; grid-template-columns: 32px minmax(0, 1fr) auto auto; align-items: center; gap: 6px; font-size: var(--fs-md); }
.rank { font-weight: 800; color: var(--accent-hover); font-variant-numeric: tabular-nums; }
.notice, .paused { color: color-mix(in srgb, var(--danger) 70%, var(--text-bright)); overflow-wrap: anywhere; }
.notice { margin: 16px 0; padding: 14px 16px; border-radius: var(--radius-md); background: color-mix(in srgb, var(--danger) 9%, var(--bg-secondary)); }
.conflict { border-top: 1px solid var(--border); padding-top: 16px; }
.write { display: grid; align-items: center; grid-template-columns: minmax(70px, 24%) minmax(0, 1fr) auto; gap: 12px; font-size: var(--fs-md); padding-top: 12px; overflow-wrap: anywhere; }
.write.winner { color: color-mix(in srgb, var(--accent-hover) 68%, var(--text-bright)); font-weight: 700; }
.mod-body { overflow-wrap: anywhere; }
.mod-body code { font-size: var(--fs-base); }
.mod-body summary { cursor: pointer; font-size: var(--fs-md); color: var(--text-bright); }
.package-review { border-top: 1px solid var(--border); padding-top: 12px; }
.field-review > div { border-inline-start: 3px solid var(--border-strong); margin-top: 12px; padding-inline-start: 12px; }
.field-review span, .field-review code { color: var(--text-secondary); }
.mod-body pre { margin: 10px 0 0; white-space: pre-wrap; padding: 12px; font-size: var(--fs-sm); background: var(--bg-sunken); border-radius: var(--radius-md); }
.scope { display: grid; gap: 8px; margin: 0 0 8px; font-size: var(--fs-md); font-weight: 600; }
.entry-settings { margin-top: 12px; }
.entry-choice { display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: start; gap: 14px;
  border-top: 1px solid var(--border); padding-top: 12px; margin-top: 12px; }
.entry-choice .entry-keys { color: var(--text-secondary); margin: 4px 0; font-size: var(--fs-base); }
.mods-swap-enter-active, .mods-swap-leave-active { transition: opacity var(--dur-interaction) var(--ease-out), transform var(--dur-interaction) var(--ease-out); }
.mods-swap-enter-from, .mods-swap-leave-to { opacity: 0; transform: translateY(4px); }
@media (max-width: 767px) {
  .mods-page { padding: 18px 14px calc(100px + env(safe-area-inset-bottom)); }
}
@container (max-width: 740px) {
  .mods-title { margin-bottom: 16px; gap: 10px; }
  .mods-title h2 { font-size: var(--fs-2xl); }
  .mods-panel { --mods-inset: 12px; --mods-gap: 12px; --mods-empty-height: 286px; }
  .mods-toolbar { gap: 12px; padding: 12px; }
  .mods-tabs { width: 100%; min-width: 0; }
  .mods-filters { flex-basis: 100%; gap: 12px; }
  .mods-search { max-width: none; }
  .market-actions { gap: 14px; }
}
@container (max-width: 480px) {
  .mods-title { gap: 6px; }
  .guide { min-width: 34px; }
  .guide span, .guide svg:last-child { display: none; }
  .mods-search { flex-basis: 100%; }
  .list-filters { flex-wrap: nowrap; gap: 6px; }
  .refresh-label { display: none; }
  .market-actions { width: 100%; justify-content: space-between; min-height: 32px; }
}
@container (max-width: 332px) {
  .mods-title h2 { font-size: var(--fs-xl); }
  .mods-title { gap: 4px; }
  .guide { min-width: 26px; }
}
</style>

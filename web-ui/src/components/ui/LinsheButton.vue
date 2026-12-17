<template>
  <button
    class="ls-btn"
    :class="[
      `ls-btn--${variant}`,
      `ls-btn--${size}`,
      {
        'ls-btn--block': block,
        'ls-btn--touch': touchTarget,
        'ls-btn--active': active,
        'ls-btn--tone-danger': tone === 'danger',
        'ls-btn--tone-paper': tone === 'paper',
        'ls-btn--tone-surface': tone === 'surface',
        'ls-btn--tone-muted': tone === 'muted',
        'ls-btn--tone-ink': tone === 'ink',
        'ls-btn--tone-candy': tone === 'candy',
        'ls-btn--tone-back': tone === 'back',
        'ls-btn--jelly-enter': jellyPhase === 'enter',
        'ls-btn--jelly-leave': jellyPhase === 'leave',
        'ls-btn--loading': loading,
      },
    ]"
    :type="type"
    :disabled="disabled || loading"
    :aria-busy="loading || undefined"
    @mouseenter="startJelly('enter')"
    @mouseleave="startJelly('leave')"
    @animationend="endJelly"
  >
    <span v-if="loading || running" class="ls-btn__spinner" aria-hidden="true"></span>
    <slot></slot>
  </button>
</template>

<script setup>
import { ref } from 'vue'

const props = defineProps({
  /** primary 主操作 / secondary 次要 / danger 危险 / ghost 幽灵 / icon 圆形图标钮 / chip 胶囊选择 / link 链接 */
  variant: { type: String, default: 'secondary' },
  /** sm / md / lg */
  size: { type: String, default: 'md' },
  /** Keep the existing skin while reserving an accessible touch target. */
  touchTarget: { type: Boolean, default: false },
  /** 是否启用鼠标移入、移出时的果冻形变 */
  hoverMotion: { type: Boolean, default: true },
  type: { type: String, default: 'button' },
  disabled: { type: Boolean, default: false },
  loading: { type: Boolean, default: false },
  /** 持续执行提示，保留点击能力（如暂停自动执行） */
  running: { type: Boolean, default: false },
  /** 宽度撑满父容器 */
  block: { type: Boolean, default: false },
  /** chip 变体的选中态 */
  active: { type: Boolean, default: false },
  /** 色调覆盖：danger 转红色；paper 为白底图标按钮；surface 跟随主题表面；muted 为弱操作的中性墨色；ink 为高对比图标操作；candy 为立体糖果图标钮；back 为返回圆键 */
  tone: { type: String, default: 'default' },
})

const jellyPhase = ref('')

const startJelly = (phase) => {
  jellyPhase.value = props.hoverMotion ? phase : ''
}

const endJelly = (event) => {
  if (event.target === event.currentTarget) {
    jellyPhase.value = ''
  }
}
</script>

<style scoped>
/* ── 软糖立体按钮 ──
   结构：亮面填充 + 同色系深色厚底(硬投影) + 顶部高光
   按压：整体下沉、厚底压扁                          */
@property --ls-jelly-x {
  syntax: '<number>';
  inherits: false;
  initial-value: 1;
}

@property --ls-jelly-y {
  syntax: '<number>';
  inherits: false;
  initial-value: 1;
}

.ls-btn {
  --depth: 3px;
  --ls-jelly-x: 1;
  --ls-jelly-y: 1;
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  border: none;
  margin: 0;
  cursor: pointer;
  font-family: inherit;
  font-weight: 600;
  letter-spacing: 0.02em;
  line-height: 1.2;
  white-space: nowrap;
  user-select: none;
  transform: scale(var(--ls-jelly-x), var(--ls-jelly-y));
  -webkit-tap-highlight-color: transparent;
  border-radius: 10px;
  transition:
    transform 0.1s ease,
    box-shadow 0.1s ease,
    filter 0.15s ease,
    background-color 0.15s ease,
    color 0.15s ease,
    border-color 0.15s ease,
    opacity 0.15s ease;
}

/* 移入/移出各触发一次完整果冻弹动 */
.ls-btn--jelly-enter { animation: ls-btn-jelly-enter 0.3s cubic-bezier(0.3, 1.15, 0.4, 1) both; }
.ls-btn--jelly-leave { animation: ls-btn-jelly-leave 0.3s cubic-bezier(0.3, 1.15, 0.4, 1) both; }

@keyframes ls-btn-jelly-enter {
  0% { --ls-jelly-x: 1; --ls-jelly-y: 1; }
  45% { --ls-jelly-x: 1.04; --ls-jelly-y: 0.96; }
  72% { --ls-jelly-x: 0.992; --ls-jelly-y: 1.008; }
  100% { --ls-jelly-x: 1; --ls-jelly-y: 1; }
}

@keyframes ls-btn-jelly-leave {
  0% { --ls-jelly-x: 1; --ls-jelly-y: 1; }
  45% { --ls-jelly-x: 1.04; --ls-jelly-y: 0.96; }
  72% { --ls-jelly-x: 0.992; --ls-jelly-y: 1.008; }
  100% { --ls-jelly-x: 1; --ls-jelly-y: 1; }
}

/* 常规按钮按内容定宽，保留 block 和业务布局显式指定的宽度或等分规则。 */
:where(.ls-btn--primary, .ls-btn--secondary, .ls-btn--danger, .ls-btn--ghost):not(.ls-btn--block) {
  width: fit-content;
  flex: none;
}

/* ── 尺寸 ── */
.ls-btn--sm { --depth: 2px; min-height: 30px; padding: 4px 10px; font-size: 12px; border-radius: 8px; gap: 4px; }
.ls-btn--md { --depth: 3px; min-height: 32px; padding: 7px 14px; font-size: 13px; }
.ls-btn--lg { --depth: 4px; min-height: 42px; padding: 11px 20px; font-size: 14px; border-radius: 12px; }

/* ── 主操作：珊瑚糖 ── */
.ls-btn--primary {
  background: var(--btn-primary-bg, var(--accent));
  color: var(--btn-primary-fg, #fff);
  box-shadow: 0 var(--depth) 0 var(--btn-primary-bg-hover, var(--accent-hover)), inset 0 1px 0 rgba(255, 255, 255, 0.35);
}
.ls-btn--primary:hover:not(:disabled) { background: var(--btn-primary-bg-hover, var(--btn-primary-bg, var(--accent))); filter: brightness(1.05) saturate(1.05); }

/* ── 次要操作：白面珊瑚糖（深珊瑚文字 + 清晰描边与厚底） ── */
.ls-btn--secondary {
  background: var(--bg-secondary);
  color: color-mix(in srgb, var(--accent-hover) 70%, var(--text-primary));
  border: 1.5px solid color-mix(in srgb, var(--accent-hover) 70%, var(--border));
  box-shadow:
    0 var(--depth) 0 color-mix(in srgb, var(--accent-hover) 70%, var(--border-strong)),
    inset 0 1px 0 var(--glass-border);
}
.ls-btn--secondary:hover:not(:disabled) {
  background: color-mix(in srgb, var(--bg-secondary) 95%, var(--accent));
  border-color: var(--accent-hover);
}

/* ── 危险操作：红辣椒糖 ── */
.ls-btn--danger {
  background: var(--danger);
  color: #fff;
  box-shadow: 0 var(--depth) 0 #c74949, inset 0 1px 0 rgba(255, 255, 255, 0.3);
}
.ls-btn--danger:hover:not(:disabled) { filter: brightness(1.05); }

/* ── 幽灵：白面糖纸（中性墨色，悬停只强调文字与描边） ── */
.ls-btn--ghost {
  background: var(--bg-secondary);
  color: color-mix(in srgb, var(--text-primary) 70%, var(--text-secondary));
  border: 1.5px solid color-mix(in srgb, var(--border-strong) 85%, var(--text-secondary));
  box-shadow: 0 var(--depth) 0 var(--border-strong), inset 0 1px 0 var(--glass-border);
}
.ls-btn--ghost:hover:not(:disabled) {
  background: var(--bg-secondary);
  border-color: color-mix(in srgb, var(--border-strong) 65%, var(--accent-hover));
  color: color-mix(in srgb, var(--accent-hover) 65%, var(--text-primary));
}
.ls-btn--ghost:active:not(:disabled) { transform: translateY(1px); }

/* ── 图标：小圆糖（中性糖面，悬停转主题色） ── */
.ls-btn--icon {
  padding: 0;
  border-radius: 50%;
  background: var(--bg-tertiary);
  color: var(--text-secondary);
}
.ls-btn--icon:hover:not(:disabled) {
  background: rgba(var(--accent-rgb), 0.12);
  color: var(--accent);
}
.ls-btn--icon.ls-btn--tone-paper,
.ls-btn--icon.ls-btn--tone-paper:hover:not(:disabled) {
  background: var(--button-paper-bg);
  color: var(--button-paper-ink);
}
.ls-btn--icon.ls-btn--tone-paper:hover:not(:disabled) { color: var(--button-paper-hover); }
.ls-btn--icon.ls-btn--tone-surface {
  background: var(--bg-secondary);
  color: color-mix(in srgb, var(--text-secondary) 65%, var(--text-primary));
}
.ls-btn--icon.ls-btn--tone-ink {
  background: var(--text-primary);
  color: var(--bg-secondary);
}
.ls-btn--icon.ls-btn--tone-ink:hover:not(:disabled) {
  background: var(--text-bright);
  color: var(--bg-secondary);
}
/* 尺寸档位统一为正方形：重置 lg/md 的 min-height，避免被拉成椭圆 */
.ls-btn--icon.ls-btn--sm { width: 24px; height: 24px; min-height: 0; }
.ls-btn--icon.ls-btn--md { width: 30px; height: 30px; min-height: 0; }
.ls-btn--icon.ls-btn--lg { width: 38px; height: 38px; min-height: 0; }

/* 弹窗关闭按需启用，与主操作按钮共用实心糖面和同色厚底。 */
.ls-btn--icon.ls-btn--tone-candy,
.ls-btn--icon.ls-btn--tone-candy:hover:not(:disabled) {
  flex-shrink: 0;
  color: var(--on-accent);
  border: none;
  border-radius: 12px;
  background: var(--accent);
  box-shadow: 0 var(--depth) 0 var(--accent-hover),
    inset 0 1px 0 color-mix(in srgb, var(--on-accent) 35%, transparent);
  transition: transform var(--dur-interaction) var(--ease-spring),
    box-shadow var(--dur-interaction) var(--ease-standard),
    filter var(--dur-interaction) var(--ease-standard);
}
.ls-btn--icon.ls-btn--tone-candy:hover:not(:disabled) {
  filter: brightness(1.05) saturate(1.05);
}
.ls-btn--icon.ls-btn--tone-candy:active:not(:disabled) {
  transform: translateY(var(--depth)) scale(var(--ls-jelly-x), var(--ls-jelly-y));
  box-shadow: inset 0 1px 0 color-mix(in srgb, var(--on-accent) 25%, transparent);
}
.ls-btn--icon.ls-btn--tone-candy:disabled { box-shadow: none; }

/* 返回圆键保留图标尺寸，向外扩展点击范围，不挤占标题栏。 */
.ls-btn--icon.ls-btn--tone-back,
.ls-btn--icon.ls-btn--tone-back:hover:not(:disabled) {
  flex-shrink: 0;
  color: var(--on-accent);
  background: color-mix(in srgb, var(--accent) 90%, var(--cel-outline));
  box-shadow:
    0 2px 0 color-mix(in srgb, var(--accent-hover) 65%, var(--btn-lip)),
    inset 0 1px 0 color-mix(in srgb, var(--on-accent) 35%, transparent);
}
.ls-btn--icon.ls-btn--tone-back::after {
  content: '';
  position: absolute;
  inset: calc(50% - 22px);
}
.ls-btn--tone-back :slotted(svg) {
  transition: transform var(--dur-interaction) var(--ease-spring);
}
@media (hover: hover) and (pointer: fine) {
  .ls-btn--icon.ls-btn--tone-back:hover:not(:disabled) { background: var(--accent-hover); }
  .ls-btn--tone-back:hover:not(:disabled) :slotted(svg) { transform: translateX(-2px); }
}
.ls-btn--icon.ls-btn--tone-back:active:not(:disabled) {
  transform: translateY(2px);
  box-shadow: none;
}
.ls-btn--icon.ls-btn--tone-back:disabled { box-shadow: none; }

/* ── chips：胶囊糖 ── */
.ls-btn--chip {
  background: transparent;
  color: var(--text-secondary);
  border: 1.5px solid var(--border);
  border-radius: 999px;
  box-shadow: none;
  font-weight: 500;
}
.ls-btn--chip.ls-btn--sm { min-height: 24px; padding: 2px 10px; }
.ls-btn--chip.ls-btn--md { min-height: 28px; padding: 4px 12px; }
.ls-btn--chip.ls-btn--lg { min-height: 34px; padding: 6px 16px; }
.ls-btn--chip:hover:not(:disabled) { border-color: var(--accent-light); color: var(--text-bright); }
.ls-btn--chip.ls-btn--active {
  background: rgba(var(--accent-rgb), 0.1);
  border-color: var(--accent-light);
  color: var(--accent-hover);
  font-weight: 600;
  box-shadow: 0 2px 0 rgba(var(--accent-rgb), 0.28);
}

/* ── 链接 ── */
.ls-btn--link {
  background: transparent;
  color: var(--accent-text, var(--accent));
  border: none;
  box-shadow: none;
  min-height: 0;
  padding: 0 2px;
  border-radius: 6px;
  font-weight: 500;
}
.ls-btn--link:hover:not(:disabled) { color: var(--accent-hover); text-decoration: underline; }
.ls-btn--link:active:not(:disabled) { transform: translateY(1px); }

/* 色调覆盖：危险色 */
.ls-btn--tone-danger { color: var(--danger); }
.ls-btn--tone-danger:hover:not(:disabled) { color: #c74949; }

/* 可选中性墨色：用于折叠说明与辅助入口，沿用原变体结构和反馈。 */
.ls-btn--link.ls-btn--tone-muted,
.ls-btn--ghost.ls-btn--tone-muted,
.ls-btn--icon.ls-btn--tone-muted {
  color: color-mix(in srgb, var(--text-primary) 28%, var(--text-secondary));
}
.ls-btn--link.ls-btn--tone-muted:hover:not(:disabled),
.ls-btn--ghost.ls-btn--tone-muted:hover:not(:disabled),
.ls-btn--icon.ls-btn--tone-muted:hover:not(:disabled) { color: var(--text-primary); }

/* ── 按压：下沉、厚底压扁 ── */
.ls-btn--primary:active:not(:disabled),
.ls-btn--secondary:active:not(:disabled),
.ls-btn--danger:active:not(:disabled) {
  transform: translateY(var(--depth));
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.25);
}
.ls-btn--chip:active:not(:disabled) { transform: translateY(1px); }

/* ── 禁用：厚底压平、降透明 ── */
.ls-btn:disabled {
  cursor: not-allowed;
  opacity: 0.55;
  transform: none;
  box-shadow: none;
  filter: none;
}

/* ── 撑满 ── */
.ls-btn--block { display: flex; width: 100%; }

/* ── 加载中 ── */
.ls-btn__spinner {
  width: 13px;
  height: 13px;
  flex-shrink: 0;
  border-radius: 50%;
  border: 2px solid currentColor;
  border-top-color: transparent;
  animation: ls-spin 0.7s linear infinite;
}
@keyframes ls-spin { to { transform: rotate(360deg); } }

/* ── 键盘焦点 ── */
.ls-btn:focus-visible { outline: 3px solid rgba(var(--accent-rgb), 0.3); outline-offset: 2px; }
.ls-btn:focus:not(:focus-visible) { outline: none; }

.ls-btn.ls-btn--touch { min-width:44px; min-height:44px; }

/* ── 减弱动效 ── */
@media (prefers-reduced-motion: reduce) {
  .ls-btn,
  .ls-btn--icon.ls-btn--tone-candy,
  .ls-btn--icon.ls-btn--tone-candy:hover:not(:disabled) { transition: none; }
  .ls-btn--jelly-enter,
  .ls-btn--jelly-leave { animation: none; }
  .ls-btn__spinner { animation-duration: 1.5s; }
}
</style>

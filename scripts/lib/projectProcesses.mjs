/**
 * projectProcesses.mjs — 本项目开发进程的识别与清理
 *
 * 被 dev.mjs / restart-core.mjs / stop.mjs 共用，避免三份口径漂移。
 *
 * 背景（血泪史）：
 *   1. 判定 node 进程**不能**用 `ProcessName !== 'node.exe'`。PowerShell 的
 *      `(Get-Process).ProcessName` 返回的是 `node`（不带扩展名），只有 CIM 的
 *      `Win32_Process.Name` 才带 `.exe`。历史实现两处混用，导致 `isProjectProcess()`
 *      恒为 false、`killPort()` 静默失效。
 *   2. 只按端口清理是不够的：绑不上端口的「幽灵」agent-core（EADDRINUSE 被 app.js
 *      的全局 uncaughtException 吞掉，进程照活）不占端口，扫不到；遗留的 nodemon
 *      监督进程也不占端口，但它会在下次保存源码时再拉起一份新实例。
 *      → 必须按「进程名 + 命令行关键字」全量清扫，且**先杀监督进程再杀服务进程**。
 *   3. 清扫**绝不能杀掉自己或自己的祖先**。`npm run dev` 的树是
 *      `node npm-cli.js run dev` → `cmd.exe` → `node scripts/dev.mjs`，`process.ppid`
 *      只能拿到中间的 cmd.exe，于是 npm-cli.js 漏网；而 taskkill /T 杀整棵树，
 *      结果 dev.mjs 把自己和启动它的 npm 一起干掉（表现为清完直接退回提示符）。
 *      → 见 getAncestorPids()：读全量进程表建立 pid→ppid 映射，往上走整条链。
 *
 * 为什么这些幽灵要命：所有 scheduler（含 momentScheduler）都在 app.listen 之前启动，
 * 幽灵照样跑全套定时任务；多个实例共享同一个 SQLite 库时，朋友圈会重复发帖
 * （「选候选 + 改 next_moment_at」不是原子操作，跨进程会重复认领同一角色）。
 */

import { execSync, execFileSync } from 'child_process';
import os from 'os';
import { normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

export const isWindows = os.platform() === 'win32';

// 启动脚本使用绝对入口。仅凭 app.js、vite、uvicorn 或监听端口不能证明属于本项目。
const projectPath = relative => fileURLToPath(new URL('../../' + relative, import.meta.url));
export const AGENT_CORE_KEYWORDS = ['agent-core/dev-nodemon.mjs', 'agent-core/app.js'].map(projectPath);
export const ALL_KEYWORDS = [
  ...AGENT_CORE_KEYWORDS,
  projectPath('web-ui/node_modules/vite/bin/vite.js'),
  projectPath('web-ui/node_modules/.bin/vite'),
  projectPath('vector-service'),
];

function exec(cmd) {
  return execSync(cmd, {
    encoding: 'utf8',
    windowsHide: true,
    stdio: ['pipe', 'pipe', 'pipe'],
    timeout: 30000,
    maxBuffer: 8 * 1024 * 1024,
  });
}

/**
 * 当前进程的**整条祖先链**（含中间的 shell），清扫时全部排除 —— 绝不自杀。
 *
 * 为什么不能用 process.ppid：
 *   `npm run dev` 的进程树是
 *     node npm-cli.js run dev  →  cmd.exe /d /s /c  →  node scripts/dev.mjs
 *   中间的 cmd.exe 不是 node/python，`process.ppid` 只拿到它，于是 npm-cli.js
 *   这个「真正该保留的父进程」不在排除名单里；而 `taskkill /T` 是杀整棵树，
 *   结果 dev.mjs 把自己连同启动它的 npm 一起干掉，表现为「清完直接退回提示符」。
 *
 * 所以这里读**全量**进程表（不按名字过滤，才能穿过 cmd.exe 这类中间层）建立
 * pid → ppid 映射，再从自己往上走，收集所有祖先 PID。
 */
let _ancestorPids = null;
export function getAncestorPids() {
  if (_ancestorPids) return _ancestorPids;
  const set = new Set([process.pid]);

  if (isWindows) {
    try {
      const ps = '[Console]::OutputEncoding=[Text.Encoding]::UTF8; '
        + '@(Get-CimInstance Win32_Process '
        + '| Select-Object ProcessId,ParentProcessId '
        + '| ConvertTo-Json -Compress -Depth 2)';
      const raw = exec(`powershell -NoProfile -Command "${ps}"`).trim();
      let parsed = JSON.parse(raw || '[]');
      if (!Array.isArray(parsed)) parsed = [parsed]; // 单条结果会退化成对象
      const parentOf = new Map();
      for (const p of parsed) {
        if (p && p.ProcessId != null) parentOf.set(Number(p.ProcessId), Number(p.ParentProcessId));
      }
      let cur = Number(process.pid);
      for (let i = 0; i < 64; i++) {
        const par = parentOf.get(cur);
        if (!par || par === 0 || set.has(par)) break;
        set.add(par);
        cur = par;
      }
    } catch { /* 读不到就只保护自身与直接父进程 */ }
  }

  // 非 Windows 或上面的读取失败：至少把直接父进程补进来
  if (process.ppid && !set.has(Number(process.ppid))) set.add(Number(process.ppid));

  _ancestorPids = set;
  return set;
}

/** 该 PID 是否属于「自己或自己的祖先」——命中即必须跳过 */
export function isSelfOrAncestor(pid) {
  return getAncestorPids().has(Number(pid));
}

export function toLc(v) {
  return String(v || '').toLowerCase();
}

/** node / python 判定：PowerShell 的 ProcessName 不带 .exe，CIM 的 Name 带，两边都要吃 */
export function isNodeOrPython(name) {
  const n = toLc(name).replace(/\.exe$/, '');
  return n === 'node' || n === 'python';
}

/** 「监督进程」（npm / nodemon 包装层）——必须先杀，否则杀了子进程它又会拉起来 */
export function isSupervisor(cmd) {
  const c = toLc(cmd);
  return c.includes('nodemon') || c.includes('npm-cli.js') || c.includes('npx-cli.js')
    || c.includes('run dev') || c.includes('restart-core');
}

export function label(pid, cmd) {
  return `PID ${pid}  ${String(cmd || '').replace(/\s+/g, ' ').trim().slice(0, 110)}`;
}

export function killPid(pid, tree = true) {
  try {
    if (!isWindows) { process.kill(Number(pid), 'SIGTERM'); return true; }
    exec(`taskkill /PID ${pid}${tree ? ' /T' : ''} /F`);
    return true;
  } catch {
    return false;
  }
}

/** 某端口全部 LISTENING 的 PID（同一个端口可能有多个监听者，不能只取第一行） */
export function listeningPids(port, { strict = false } = {}) {
  if (!isWindows) {
    try {
      return exec(`lsof -nP -iTCP:${port} -sTCP:LISTEN -t`).trim().split('\n').filter(Boolean);
    } catch (err) {
      // lsof 用退出码 1 表示没有匹配项；命令缺失或权限错误不能当成端口空闲。
      if (strict && !(err.status === 1 && !String(err.stdout || '').trim() && !String(err.stderr || '').trim())) throw err;
      return [];
    }
  }
  try {
    const out = exec('netstat -ano');
    const pids = new Set();
    for (const line of out.split('\n')) {
      if (!line.includes('LISTENING')) continue;
      const parts = line.trim().split(/\s+/);
      if (!parts[1]?.endsWith(`:${port}`)) continue;
      const pid = parts[parts.length - 1];
      if (/^\d+$/.test(pid) && pid !== '0') pids.add(pid);
    }
    return [...pids];
  } catch (err) {
    if (strict) throw err;
    return [];
  }
}

/** 项目进程判定：进程名必须是 node / python，且命令行命中任一关键字 */
function matches(proc, keywords, excludePatterns) {
  if (!isNodeOrPython(proc && proc.Name)) return false;
  const cmd = toLc(proc && proc.CommandLine);
  if (!cmd) return false;
  if (isSelfOrAncestor(proc.ProcessId)) return false; // 自己 + 整条祖先链，绝不自杀
  if (excludePatterns.some((p) => cmd.includes(toLc(p)))) return false;
  const args = (cmd.match(/"[^"]*"|[^\s]+/g) || []).map(arg => normalize(arg.replace(/^"|"$/g, '')));
  if (proc.LegacyCore) return keywords.includes(proc.LegacyCore);
  if (args.includes('uvicorn') && args.includes('server:app')) {
    const vector = toLc(projectPath('vector-service'));
    return keywords.includes(projectPath('vector-service')) &&
      (args.includes(vector) || args[0]?.startsWith(vector + (isWindows ? '\\' : '/')));
  }
  // 非 Windows 的 ps 输出不保留参数引号，项目路径可能带空格。
  return keywords.some(k => isWindows ? args[1] === toLc(k) : cmd.includes(k.toLowerCase()));
}

// 旧版开发脚本用相对路径启动 nodemon。仅在能确认其工作目录时接管它和子进程。
// 新版使用绝对路径，不依赖系统 Python 安装 psutil。
function resolveLegacyCore(list) {
  const legacy = list.filter(p => /\s"?dev-nodemon\.mjs"?$/i.test(p.CommandLine));
  if (!legacy.length) return;
  try {
    const out = execFileSync('python', ['-c',
      `import os, sys, psutil
for p in psutil.process_iter(["cwd"]):
    if str(p.pid) in sys.argv[1:] and os.path.normcase(p.info["cwd"] or "") == os.path.normcase(os.getcwd()):
        print(p.pid)`,
      ...legacy.map(p => String(p.ProcessId))],
    { cwd: projectPath('agent-core'), windowsHide: true, encoding: 'utf8', timeout: 3000 });
    const parents = new Set(out.trim().split(/\s+/).map(Number).filter(pid => pid > 0));
    for (const proc of list) {
      if (parents.has(proc.ProcessId)) proc.LegacyCore = AGENT_CORE_KEYWORDS[0];
      if (parents.has(proc.ParentProcessId) && /\s"?app\.js"?$/i.test(proc.CommandLine)) {
        proc.LegacyCore = AGENT_CORE_KEYWORDS[1];
      }
    }
  } catch { /* 工作目录未知时保留进程，避免误杀其他项目。 */ }
}

/**
 * 列出本项目进程。Windows 走 PowerShell CIM（wmic 已被微软弃用，长命令行还会折行）。
 * @returns {Array|null} null 表示进程表读不到，调用方不得凭端口结束进程
 */
export function listProjectProcesses({ keywords = ALL_KEYWORDS, excludePatterns = [] } = {}) {
  if (!isWindows) {
    try {
      const out = exec('ps -eo pid=,comm=,args=');
      return out.split('\n').map((line) => line.trim()).filter(Boolean).map((line) => {
        const m = line.match(/^(\d+)\s+(\S+)\s+(.*)$/);
        if (!m) return null;
        return { ProcessId: Number(m[1]), Name: m[2], CommandLine: m[3] };
      }).filter((p) => p && matches(p, keywords, excludePatterns));
    } catch {
      return null;
    }
  }

  const ps = "$ErrorActionPreference='Stop'; [Console]::OutputEncoding=[Text.Encoding]::UTF8; "
    + '@(Get-CimInstance Win32_Process '
    + "| Where-Object { $_.Name -eq 'node.exe' -or $_.Name -eq 'python.exe' } "
    + '| Select-Object ProcessId,ParentProcessId,Name,CommandLine '
    + '| ConvertTo-Json -Compress -Depth 3)';

  let parsed;
  try {
    const raw = exec(`powershell -NoProfile -Command "${ps}"`).trim();
    parsed = JSON.parse(raw || '[]');
  } catch {
    return null;
  }
  // 只有一条结果时 ConvertTo-Json 会退化成对象而不是数组
  const list = Array.isArray(parsed) ? parsed : [parsed];
  resolveLegacyCore(list);
  return list.filter((p) => p && p.ProcessId && matches(p, keywords, excludePatterns));
}

/**
 * 全量清扫本项目残留进程。
 *
 * @param {object}  [opts]
 * @param {string[]} [opts.keywords]        识别关键字，默认全量
 * @param {string[]} [opts.excludePatterns] 命令行额外排除（各脚本排自己）
 * @param {boolean}  [opts.dryRun]          只打印不执行
 * @param {string}   [opts.prefix]          输出行前缀
 * @param {Function} [opts.log]
 * @returns {{scanned:number, killed:number, leftover:Array|null, tableReadable:boolean}}
 */
export function cleanupProjectProcesses(opts = {}) {
  const {
    keywords = ALL_KEYWORDS,
    excludePatterns = [],
    dryRun = false,
    prefix = '  ',
    log = console.log,
  } = opts;

  const result = { scanned: 0, killed: 0, leftover: [], tableReadable: true };
  const procs = listProjectProcesses({ keywords, excludePatterns });

  if (procs === null) {
    result.tableReadable = false;
    log(`${prefix}无法读取进程表，跳过全量清扫`);
  } else {
    result.scanned = procs.length;
    if (procs.length === 0) {
      log(`${prefix}未发现运行中的本项目进程`);
    } else {
      log(`${prefix}发现 ${procs.length} 个本项目进程：`);
      for (const p of procs) log(`${prefix}  ${label(p.ProcessId, p.CommandLine)}`);

      // 监督进程优先，防止杀了子进程后它又把服务拉起来
      const ordered = [...procs].sort((a, b) => (isSupervisor(b.CommandLine) ? 1 : 0) - (isSupervisor(a.CommandLine) ? 1 : 0));
      if (dryRun) {
        log(`${prefix}(dry-run：以下为清理顺序，未执行)`);
        for (const p of ordered) {
          log(`${prefix}  [${isSupervisor(p.CommandLine) ? '监督' : '服务'}] ${label(p.ProcessId, p.CommandLine)}`);
        }
      } else {
        log(`${prefix}开始清理…`);
        for (const p of ordered) {
          const kind = isSupervisor(p.CommandLine) ? '监督进程' : '服务进程';
          if (killPid(p.ProcessId, true)) {
            result.killed++;
            log(`${prefix}已杀${kind} ${label(p.ProcessId, p.CommandLine)}`);
          } else {
            log(`${prefix}跳过${kind} ${label(p.ProcessId, p.CommandLine)}（已退出或无权限）`);
          }
        }
      }
    }
  }

  if (!dryRun) {
    result.leftover = listProjectProcesses({ keywords, excludePatterns });
  }
  return result;
}

// 只有当前项目的主控在监听时才能发送关闭请求，避免误关占用默认端口的其他应用。
export async function shutdownProjectCore(port) {
  const owned = listProjectProcesses({ keywords: AGENT_CORE_KEYWORDS });
  if (!owned?.length) return false;
  const listeners = listeningPids(port);
  if (!listeners.length || !listeners.every(pid => owned.some(p => p.ProcessId === Number(pid)))) return false;
  try {
    const res = await fetch(`http://127.0.0.1:${port}/api/shutdown`, {
      method: 'POST', redirect: 'error', signal: AbortSignal.timeout(3000),
    });
    return res.ok;
  } catch { return false; }
}

/** 旧实例必须退出。其他应用占用的端口由启动器在绑定探测时避开。 */
export function assertCleanupSucceeded(result) {
  if (!result.tableReadable || !Array.isArray(result.leftover)) {
    throw new Error('无法确认旧进程已退出：进程表读取失败，已取消启动。请检查进程访问权限后重试。');
  }
  if (result.leftover.length > 0) {
    const details = result.leftover.map(p => label(p.ProcessId, p.CommandLine)).join('\n');
    throw new Error(`旧进程清理失败，已取消启动：\n${details}\n请停止这些进程后重试。`);
  }
}

/** 清理只执行一次；给进程退出留出短暂窗口，重查而不是沿用旧快照。 */
export async function cleanupBeforeStartup({ waitTimeoutMs = 3000, ...opts } = {}) {
  let result = cleanupProjectProcesses(opts);
  const deadline = Date.now() + waitTimeoutMs;
  while (true) {
    try {
      assertCleanupSucceeded(result);
      return result;
    } catch (error) {
      if (Date.now() >= deadline) throw error;
      await new Promise(resolve => setTimeout(resolve, 100));
      const leftover = listProjectProcesses(opts);
      result = { ...result, tableReadable: leftover !== null, leftover };
    }
  }
}

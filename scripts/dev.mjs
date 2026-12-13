/**
 * dev.mjs — 一键启动全部开发服务
 *
 *   $ npm run dev   (在项目根目录)
 *
 * 启动流程:
 *   0. 清理残留进程（全部本项目 node/python：老服务 + 不占端口的幽灵 + 遗留的 nodemon 监督进程）
 *   1. 检查 Node.js / Python 环境
 *   2. vector-service  (:8765) — Python uvicorn
 *   3. agent-core       (:3099) — Express (nodemon)
 *   4. web-ui           (:5173) — Vite HMR
 *
 * Ctrl+C 一键停止全部子进程。
 *
 * 注意：残留进程清理走 scripts/lib/projectProcesses.mjs。不要退回「只清端口」的写法——
 * 不占端口的幽灵 agent-core 会继续跑 scheduler（朋友圈重复发帖），遗留在外的 nodemon
 * 监督进程还会在新会话里再拉起一份实例，形成同相位的双调度器。
 */

import { spawn, execSync } from "node:child_process";
import { existsSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { createInterface } from "node:readline";
import { selectDevPorts, saveDevPorts, coreEnv } from "./lib/devPorts.mjs";
import { cleanupBeforeStartup, shutdownProjectCore } from "./lib/projectProcesses.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, "..");

// ── 终端颜色 ──
const C = {
  reset: "\x1b[0m",
  dim:   "\x1b[2m",
  green: "\x1b[32m",
  yellow:"\x1b[33m",
  cyan:  "\x1b[36m",
  red:   "\x1b[31m",
  bold:  "\x1b[1m",
};

function tag(name) {
  return `${C.dim}[${C.cyan}${name}${C.dim}]${C.reset}`;
}

function forwardOutput(child, prefix) {
  child.stdout.setEncoding("utf8").on("data", text => process.stdout.write(prefix + text));
  child.stderr.setEncoding("utf8").on("data", text => process.stderr.write(prefix + text));
}

// ── 嵌入模型检测 & 自动下载 ──
const pythonEnv = { ...process.env, PYTHONIOENCODING: "utf-8" };
const MODEL_ONNX = resolve(ROOT, "vector-service", "models", "jina-embeddings-v2-base-zh", "onnx", "model_int8.onnx");

function checkModel() {
  return existsSync(MODEL_ONNX);
}

function downloadModelBg() {
  return new Promise((resolvePromise) => {
    const venvPy = resolve(ROOT, "vector-service", "venv", "Scripts", "python.exe");
    const python = existsSync(venvPy) ? venvPy : "python";
    const script = resolve(ROOT, "vector-service", "download_model.py");

    console.log(`        ${C.yellow}模型缺失，后台自动下载 (~155MB, hf-mirror.com)...${C.reset}`);

    const child = spawn(python, [script], {
      cwd: resolve(ROOT, "vector-service"),
      env: pythonEnv,
      stdio: "pipe",
      windowsHide: true,
      shell: process.platform === "win32",
    });

    // 把下载进度输出到控制台
    forwardOutput(child, "        ");

    child.on("exit", (code) => {
      const ok = code === 0 && checkModel();
      if (ok) {
        console.log(`        ${C.green}媒介已归位，模型下载完成${C.reset}`);
      } else {
        console.log(`        ${C.red}模型下载失败（退出码 ${code}），将跳过向量服务${C.reset}`);
      }
      resolvePromise(ok);
    });
  });
}

// ── HTTP 健康检查 ──
async function waitFor(url, child, timeoutSec = 30) {
  const deadline = Date.now() + timeoutSec * 1000;
  while (Date.now() < deadline) {
    // 子进程已退出 → 不再等待
    if (child && child.exitCode !== null) return false;
    try {
      const resp = await fetch(url, { signal: AbortSignal.timeout(2000) });
      if (resp.ok) return true;
    } catch { /* not ready */ }
    await new Promise(r => setTimeout(r, 1000));
  }
  return false;
}

// ── 启动单个服务（返回是否就绪）──
async function startService(svc) {
  const child = spawn(svc.getCmd(), svc.args, {
    cwd: svc.cwd,
    env: svc.env,
    stdio: "pipe",
    windowsHide: true,
  });

  children.add(child);

  forwardOutput(child, `${tag(svc.name)} `);

  child.on("exit", (code) => {
    children.delete(child);
    if (code !== null && code !== 0 && code !== 143 && code !== 1) {
      console.log(`${tag(svc.name)} ${C.red}进程已退出（退出码 ${code}）${C.reset}`);
    }
  });

  return waitFor(svc.url, child);
}

// ── 子进程管理 ──
const children = new Set();
let ports;

async function shutdown() {
  if (shutdown._called) return;
  shutdown._called = true;
  console.log(`\n${C.yellow}长夜，收回你的街巷吧！百灯归寂，由吾亲手封门。（正在关闭开发服务）${C.reset}`);

  // ── Windows: 先请求 agent-core 优雅退出（防止 SQLite WAL 损坏）──
  if (process.platform === "win32") {
    if (ports) await shutdownProjectCore(ports.agent);
    // 给 agent-core 时间关 HTTP 服务 → closeDb → exit
    await new Promise((r) => setTimeout(r, 5000));
  }

  // ── 强制清理残留进程 ──
  for (const c of children) {
    try {
      if (process.platform === "win32") {
        execSync(`taskkill /F /T /PID ${c.pid}`, { windowsHide: true, stdio: "ignore" });
      } else {
        c.kill("SIGTERM");
      }
    } catch {}
  }
  setTimeout(() => process.exit(0), 1000);
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);

// Windows 终端 Ctrl+C → SIGINT 转发
if (process.platform === "win32") {
  const rl = createInterface({ input: process.stdin, output: process.stdout });
  rl.on("SIGINT", () => process.emit("SIGINT", "SIGINT"));
}

// ── 主流程 ──
async function main() {
  console.clear();
  console.log();
  console.log(`  ${C.bold}邻舍.EXE // 第零敕令「长夜开城」${C.reset}`);
  console.log(`  ${C.dim}嘘……界门彼侧，有人正用熄灭的街灯向我问好。${C.reset}`);
  console.log(`  ${C.bold}以归人之名宣告——长夜，交出你的钥匙！百灯听敕，开城！${C.reset}`);
  console.log();

  // [0/4] 清理残留进程
  // 不只清端口占用者：不占端口的「幽灵」agent-core 与遗留在外的 nodemon 监督进程
  // 同样要清掉 —— 它们会继续跑 scheduler（朋友圈重复发帖），并在下次保存源码时
  // 再拉起一份新实例，与新会话形成同相位的双调度器。
  console.log(`  ${C.dim}[清场] 别装睡，上一夜的影子。吾已看见你了。（正在扫描残留进程）${C.reset}`);
  await cleanupBeforeStartup({ excludePatterns: ["dev.mjs"], prefix: "        " });

  // [1/4] 环境检查
  let nodeVer, pyVer;
  try {
    nodeVer = execSync("node -v", { encoding: "utf8", windowsHide: true }).trim();
  } catch {
    console.error(`  ${C.red}启动失败，未找到 Node.js${C.reset}`);
    process.exit(1);
  }
  try {
    pyVer = execSync("python --version", { encoding: "utf8", windowsHide: true }).trim();
  } catch {
    console.error(`  ${C.red}启动失败，未找到 Python${C.reset}`);
    process.exit(1);
  }

  console.log(`  ${C.dim}[验契] 媒介无误，术式准予发动（运行环境已确认） · Node.js ${nodeVer} · ${pyVer}${C.reset}`);

  // ── 服务定义 ──
  ports = await selectDevPorts();
  saveDevPorts(ports);
  const { agent, vector, web } = ports;
  const services = [
    {
      name: "vector-service",
      port: vector,
      url: `http://localhost:${vector}/health`,
      cwd: resolve(ROOT, "vector-service"),
      env: pythonEnv,
      getCmd() {
        // 优先使用 venv 里的 python
        const venvPy = resolve(this.cwd, "venv", "Scripts", "python.exe");
        if (existsSync(venvPy)) return venvPy;
        return "python";
      },
      args: ["-m", "uvicorn", "server:app", "--host", "0.0.0.0", "--port", String(vector), "--app-dir", resolve(ROOT, "vector-service")],
    },
    {
      name: "agent-core",
      port: agent,
      url: `http://localhost:${agent}/api/health`,
      cwd: resolve(ROOT, "agent-core"),
      getCmd() { return "node"; },
      args: [resolve(ROOT, "agent-core/dev-nodemon.mjs")],
      env: coreEnv(ports),
    },
    {
      name: "web-ui",
      port: web,
      url: `http://localhost:${web}`,
      cwd: resolve(ROOT, "web-ui"),
      getCmd() { return process.execPath; },
      args: [resolve(ROOT, "web-ui/node_modules/vite/bin/vite.js"), "--configLoader", "native", "--host", "--port", String(web), "--strictPort"],
      env: { ...process.env, LINSHE_AGENT_PORT: String(agent) },
    },
  ];

  // [2/4] 模型检测（后台下载，不阻塞）
  const modelReady = checkModel()
    ? Promise.resolve(true)
    : downloadModelBg();

  // [3/4], [4/4] 并行启动 agent-core + web-ui
  const coreSvcs = services.slice(1); // agent-core, web-ui
  const corePromises = coreSvcs.map((svc) => {
    const description = svc.name === "agent-core"
      ? `主控 API · 端口 ${svc.port}，处理网页的聊天、日程等请求（健康检查 ${svc.url}）`
      : `街区网页 · 端口 ${svc.port}，在浏览器打开 ${svc.url}`;
    console.log(`${tag(svc.name)} ${description}`);
    return startService(svc).then(ok => {
      console.log(`${tag(svc.name)} ${ok ? C.green + "呵……暗号无误。契约，成立！（服务就绪）" : C.yellow + "界门彼侧没有回应。（就绪检查超时）"}${C.reset}`);
      return ok;
    });
  });

  // vector-service: 等模型就绪后再启动
  const vectorSvc = services[0];
  modelReady.then(async (ok) => {
    if (!ok) {
      console.log(`${tag(vectorSvc.name)} ${C.yellow}媒介尚缺，记忆之门只能暂封。（缺少嵌入模型，已跳过）${C.reset}`);
      return;
    }
    console.log(`${tag(vectorSvc.name)} 向量服务 · 端口 ${vectorSvc.port}，为主控生成文本向量和检索相关记忆（健康检查 ${vectorSvc.url}）`);
    const started = await startService(vectorSvc);
    console.log(`${tag(vectorSvc.name)} ${started ? C.green + "呵……暗号无误。契约，成立！（服务就绪）" : C.yellow + "界门彼侧没有回应。（就绪检查超时）"}${C.reset}`);
  });

  // 等 agent-core + web-ui 就绪
  const [agentReady, webReady] = await Promise.all(corePromises);
  if (agentReady && agent !== 3099) {
    console.log(`${C.yellow}端口 3099 不可用，本次主控地址为 http://localhost:${agent}${C.reset}`);
  }
  if (!webReady || !agentReady) return;
  // 等 vector-service 就绪（如果模型需要下载，这里会等下载完成 + 启动）
  await modelReady;

  console.log();
  console.log(`  ${C.bold}${"=".repeat(40)}${C.reset}`);
  console.log(`  ${C.bold}界门坐标 // 持契者由此入城${C.reset}`);
  console.log();
  console.log(`    街区网页  ${C.cyan}http://localhost:${web}${C.reset}  (Vite HMR)`);
  console.log(`    主控接口  ${C.cyan}http://localhost:${agent}${C.reset}   (Express)`);
  console.log(`    向量服务  ${C.cyan}http://localhost:${vector}${C.reset}   (FastAPI)`);
  console.log();
  console.log(`  ${C.dim}若想亲手封门，按下 Ctrl+C${C.reset}`);
  console.log();

  // 3 秒后自动打开浏览器
  setTimeout(() => {
    const url = services[2].url;
    try {
      if (process.platform === "win32") {
        execSync(`start "" "${url}"`, { windowsHide: true, stdio: "ignore" });
      } else if (process.platform === "darwin") {
        execSync(`open "${url}"`, { stdio: "ignore" });
      } else {
        execSync(`xdg-open "${url}"`, { stdio: "ignore" });
      }
    } catch {}
  }, 3000);
}

main().catch((err) => {
  console.error(`${C.red}启动器遇到致命错误｜${err.message}${C.reset}`);
  // 尚未启动子进程时直接失败退出，不能通过 shutdown 请求关闭旧实例。
  if (children.size === 0) process.exit(1);
  shutdown();
});

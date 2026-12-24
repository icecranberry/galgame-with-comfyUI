/**
 * build-release.mjs — 一键打包完整 Release
 *
 *   $ node scripts/build-release.mjs
 *
 * 流程:
 *   1. 下载便携 Node.js / Python / MinGit
 *   2. 预装 npm 依赖 + vite build
 *   3. 预装 pip 依赖 + 下载嵌入模型
 *   4. PyInstaller 打包启动器
 *   5. 构建安卓 APK 壳（android-shell/，工具链自动下载到 build_cache，失败不阻塞）
 *   6. shallow clone 保留 .git → 覆盖预构建产物 → 压缩 zip
 */

import { spawn, execSync } from "node:child_process";
import { downloadGithubFile, isGithubDownload } from "./lib/github-download.mjs";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, rmSync, createReadStream, createWriteStream } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import https from "node:https";
import http from "node:http";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, "..");

// ── 配置 ──
const NODE_VERSION = "22.18.0";
const PYTHON_VERSION = "3.12.10";
const GIT_TAG = "2.56.1.windows.2";
const MINGIT_ARCHIVE = "MinGit-2.56.1.2-64-bit.zip";
// Git for Windows 发布页给出的标准 x64 版校验值（非 BusyBox 版）。
const MINGIT_SHA256 = "e9a9cad9be796c049d2bf709aadb728d85615011675b8e0c67548bda66f30d28";

// 从 git tag 自动获取版本号
let VERSION = "dev";
try {
  const tag = execSync("git describe --tags --abbrev=0", {
    cwd: ROOT, encoding: "utf8", windowsHide: true, stdio: ["pipe","pipe","pipe"]
  }).trim();
  // 去掉可能的 v 前缀
  VERSION = tag.replace(/^v/, "");
} catch {
  // 没有 tag 则用 dev
  console.log(`  ${C.yellow}[WARN] 未找到 git tag，使用版本号: dev${C.reset}`);
}
const PROJECT_NAME = "邻舍.EXE";
const RELEASE_NAME = `${PROJECT_NAME}-v${VERSION}`;

const CACHE_DIR = resolve(ROOT, "launcher", "build_cache");
const RUNTIME_DIR = resolve(ROOT, "runtime");
const RELEASE_DIR = resolve(ROOT, "release", RELEASE_NAME);

const NODE_DIR = resolve(RUNTIME_DIR, "nodejs");
const PY_DIR = resolve(RUNTIME_DIR, "python");
const GIT_DIR = resolve(RUNTIME_DIR, "git");

const AGENT_CORE = resolve(ROOT, "agent-core");
const WEB_UI = resolve(ROOT, "web-ui");
const VECTOR_SVC = resolve(ROOT, "vector-service");

// 用真实装裱 worker 验证 JS 包、平台原生绑定、滤镜与 Path2D 绘制均可用。
// 两个阶段都使用对应目录及捆绑 Node.js，不启动服务、不写入照片或数据库。
const STUDIO_FINISH_CHECK = `
import assert from 'node:assert/strict';
import sharp from 'sharp';
import { renderAutomaticStudioFinish } from './src/services/photoStudioFinishRender.js';
import { defaultFinishRecipe } from './src/shared/photoStudioFinishRenderer.js';
const original = await sharp({ create: { width: 128, height: 160, channels: 3, background: '#cda48a' } }).png().toBuffer();
const png = await renderAutomaticStudioFinish(original, { ...defaultFinishRecipe(), frame: 'polaroid', filter: 'clear', caption: 'Studio' });
const result = await sharp(png).metadata();
assert.equal(result.format, 'png');
assert.ok(result.width > 128 && result.height > 160, '装裱成品尺寸异常');
`;

// 镜像源
const MIRRORS = {
  node: `https://npmmirror.com/mirrors/node/v${NODE_VERSION}/node-v${NODE_VERSION}-win-x64.zip`,
  nodeOfficial: `https://nodejs.org/dist/v${NODE_VERSION}/node-v${NODE_VERSION}-win-x64.zip`,
  python: `https://npmmirror.com/mirrors/python/${PYTHON_VERSION}/python-${PYTHON_VERSION}-embed-amd64.zip`,
  pythonOfficial: `https://www.python.org/ftp/python/${PYTHON_VERSION}/python-${PYTHON_VERSION}-embed-amd64.zip`,
  git: `https://npmmirror.com/mirrors/git-for-windows/v${GIT_TAG}/${MINGIT_ARCHIVE}`,
  gitOfficial: `https://github.com/git-for-windows/git/releases/download/v${GIT_TAG}/${MINGIT_ARCHIVE}`,
  pipBootstrap: "https://bootstrap.pypa.io/get-pip.py",
};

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

const LOG_PREFIX = `  `;

// ── 辅助函数 ──

function log(msg) {
  console.log(`${LOG_PREFIX}${msg}`);
}

function ok(msg) {
  console.log(`${LOG_PREFIX}${C.green}✓ ${msg}${C.reset}`);
}

function warn(msg) {
  console.log(`${LOG_PREFIX}${C.yellow}[WARN] ${msg}${C.reset}`);
}

function fail(msg) {
  console.error(`${LOG_PREFIX}${C.red}[ERROR] ${msg}${C.reset}`);
}

function ensureDir(dir) {
  if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
}

/**
 * 下载文件，失败返回 false
 */
function downloadFile(url, dest, timeoutSec = 300) {
  if (isGithubDownload(url)) return downloadGithubFile(url, dest, timeoutSec);
  return new Promise((resolvePromise) => {
    const proto = url.startsWith("https") ? https : http;
    const req = proto.get(url, { timeout: timeoutSec * 1000 }, (res) => {
      // 跟随重定向
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        return resolvePromise(downloadFile(res.headers.location, dest, timeoutSec));
      }
      if (res.statusCode !== 200) {
        req.destroy();
        return resolvePromise(false);
      }
      const file = createWriteStream(dest);
      res.pipe(file);
      file.on("finish", () => { file.close(); resolvePromise(true); });
      file.on("error", () => resolvePromise(false));
    });
    req.on("error", () => resolvePromise(false));
    req.on("timeout", () => { req.destroy(); resolvePromise(false); });
  });
}

/**
 * 执行命令并等待完成，返回 { ok, stdout, stderr, code }
 */
function exec(cmd, args, opts = {}) {
  return new Promise((resolvePromise) => {
    const child = spawn(cmd, args, {
      cwd: opts.cwd || ROOT,
      stdio: ["ignore", "pipe", "pipe"],
      windowsHide: true,
      shell: process.platform === "win32",
      ...opts,
      // 确保打包的 Node.js 在 PATH 最前面，否则 npm postinstall 脚本
      // （esbuild 的 node install.js 等）会因为 cmd.exe 找不到 node 而失败
      env: {
        ...process.env,
        PATH: existsSync(NODE_DIR) ? `${NODE_DIR};${process.env.PATH}` : process.env.PATH,
        PYTHONUNBUFFERED: "1",
        FORCE_COLOR: "0",
        ...(opts.env || {}),
      },
    });

    let stdout = "";
    let stderr = "";

    // timeout
    let timeoutId = null;
    if (opts.timeout) {
      timeoutId = setTimeout(() => {
        child.kill();
        resolvePromise({ ok: false, stdout, stderr, code: -1, killed: true });
      }, opts.timeout);
    }

    child.stdout.on("data", (d) => {
      const text = d.toString();
      stdout += text;
      if (opts.print) process.stdout.write(text);
    });
    child.stderr.on("data", (d) => {
      const text = d.toString();
      stderr += text;
      if (opts.print) process.stderr.write(text);
    });

    child.on("exit", (code) => {
      if (timeoutId) clearTimeout(timeoutId);
      resolvePromise({ ok: code === 0, stdout, stderr, code });
    });

    child.on("error", (err) => {
      if (timeoutId) clearTimeout(timeoutId);
      resolvePromise({ ok: false, stdout, stderr: err.message, code: -1 });
    });
  });
}

/**
 * 解压 zip 文件到目标目录
 */
function extractZip(zipPath, destDir) {
  // 使用 PowerShell 解压（Windows 内置）
  return exec("powershell", [
    "-NoProfile", "-Command",
    `Expand-Archive -Path '${zipPath}' -DestinationPath '${destDir}' -Force`
  ]);
}

async function resolvePortableNode(projectDir) {
  const result = await exec("powershell.exe", [
    "-NoProfile", "-ExecutionPolicy", "Bypass", "-File",
    resolve(ROOT, "scripts", "repair-portable-node.ps1"),
    "-ProjectRoot", projectDir, "-NodeOnly",
  ], { shell: false, timeout: 120000 });
  const executable = resolve(result.stdout.trim(), "node.exe");
  if (!result.ok || !existsSync(executable)) {
    throw new Error(`便携 Node.js 无法启动 npm 或主控后端：${result.stderr.trim()}`);
  }
  return executable;
}

/**
 * robocopy 复制目录
 */
async function robocopy(src, dest, excludeDirs = [], excludeFiles = []) {
  const args = [src, dest, "/E", "/NFL", "/NDL", "/NJH", "/NJS"];
  for (const d of excludeDirs) {
    args.push("/XD", d);
  }
  for (const f of excludeFiles) {
    args.push("/XF", f);
  }
  const result = await exec("robocopy", args, { shell: false });
  return result.code >= 0 && result.code < 8;
}

async function sha256(file) {
  const digest = createHash("sha256");
  for await (const chunk of createReadStream(file)) digest.update(chunk);
  return digest.digest("hex");
}

async function prepareMinGit() {
  const archive = resolve(CACHE_DIR, MINGIT_ARCHIVE);
  if (existsSync(archive) && await sha256(archive) === MINGIT_SHA256) return archive;
  for (const url of [MIRRORS.git, MIRRORS.gitOfficial]) {
    log(`从 ${new URL(url).hostname} 下载 ${MINGIT_ARCHIVE}...`);
    if (await downloadFile(url, archive) && await sha256(archive) === MINGIT_SHA256) return archive;
    warn("MinGit 下载或 SHA-256 校验失败");
    rmSync(archive, { force: true });
  }
  throw new Error(`无法获取有效的 ${MINGIT_ARCHIVE}，请将官方压缩包放到 ${CACHE_DIR} 后重试`);
}

async function copyRuntime(releaseDir, minGitZip) {
  const runtime = resolve(releaseDir, "runtime");
  // 开发环境可能仍装有完整 PortableGit。只复制其余运行时，保留 Python 自带的标准库 ZIP。
  const copied = await robocopy(RUNTIME_DIR, runtime, [GIT_DIR, "__pycache__"], ["*.pyc", "*.pyo"]);
  if (!copied) throw new Error("runtime 复制失败");

  const gitDir = resolve(runtime, "git");
  ensureDir(gitDir);
  const unpack = await exec("tar.exe", ["-xf", minGitZip, "-C", gitDir], { shell: false });
  if (!unpack.ok) throw new Error(`MinGit 解压失败：${unpack.stderr}`);
  const git = resolve(gitDir, "cmd", "git.exe");
  const version = await exec(git, ["--version"], { shell: false });
  if (!version.ok || version.stdout.trim() !== `git version ${GIT_TAG}`) {
    throw new Error(`发布目录中的 MinGit 版本验证失败：${version.stderr || version.stdout}`);
  }
  ok(`runtime (Node.js + Python + MinGit ${GIT_TAG})`);
}

// ── 主流程 ──

async function main() {
  console.clear();
  console.log();
  console.log(`  ${C.bold}邻舍.EXE — 完整 Release 打包${C.reset}`);
  console.log(`  ${C.dim}${"=".repeat(50)}${C.reset}`);
  console.log();

  // 创建目录
  ensureDir(CACHE_DIR);
  if (existsSync(RELEASE_DIR)) {
    log("清理旧的 release 目录...");
    rmSync(RELEASE_DIR, { recursive: true, force: true });
  }
  ensureDir(RUNTIME_DIR);

  // ═══════════════════════════════════════════
  // [1/8] 便携 Node.js
  // ═══════════════════════════════════════════
  console.log(`  ${C.bold}[1/9]${C.reset} 准备便携 Node.js v${NODE_VERSION}...`);

  const nodeZip = resolve(CACHE_DIR, `node-v${NODE_VERSION}-win-x64.zip`);

  if (!existsSync(resolve(NODE_DIR, "node.exe"))) {
    if (!existsSync(nodeZip)) {
      log("下载 Node.js (~30MB)...");
      let dlOk = await downloadFile(MIRRORS.node, nodeZip);
      if (!dlOk) {
        warn("npmmirror 下载失败，尝试官方源...");
        dlOk = await downloadFile(MIRRORS.nodeOfficial, nodeZip);
        if (!dlOk) { fail("Node.js 下载失败!"); process.exit(1); }
      }
    }

    log("解压 Node.js...");
    if (existsSync(NODE_DIR)) rmSync(NODE_DIR, { recursive: true, force: true });
    await extractZip(nodeZip, RUNTIME_DIR);
    // 重命名 node-v* → nodejs
    const { readdirSync, renameSync } = await import("node:fs");
    const entries = readdirSync(RUNTIME_DIR);
    const nodeDirEntry = entries.find(e => e.startsWith("node-v"));
    if (nodeDirEntry) {
      renameSync(resolve(RUNTIME_DIR, nodeDirEntry), NODE_DIR);
    }
    ok("Node.js 就绪");
  } else {
    ok("已有捆绑 Node.js，跳过");
  }
  const bundledNode = await resolvePortableNode(ROOT);
  const workingNodeDir = dirname(bundledNode);
  const npmCli = resolve(workingNodeDir, "node_modules", "npm", "bin", "npm-cli.js");
  const runNpm = (args, cwd) => exec(bundledNode, [npmCli, ...args], {
    cwd, shell: false, print: true,
    env: { PATH: `${workingNodeDir};${process.env.PATH}` },
  });

  // ═══════════════════════════════════════════
  // [2/8] 便携 Python
  // ═══════════════════════════════════════════
  console.log(`  ${C.bold}[2/9]${C.reset} 准备便携 Python ${PYTHON_VERSION}...`);

  const pyZip = resolve(CACHE_DIR, `python-${PYTHON_VERSION}-embed-amd64.zip`);
  const getPip = resolve(CACHE_DIR, "get-pip.py");

  if (!existsSync(resolve(PY_DIR, "python.exe"))) {
    if (!existsSync(pyZip)) {
      log("下载 Python embeddable (~11MB)...");
      let dlOk = await downloadFile(MIRRORS.python, pyZip, 120);
      if (!dlOk) {
        warn("npmmirror 下载失败，尝试官方源...");
        dlOk = await downloadFile(MIRRORS.pythonOfficial, pyZip, 120);
        if (!dlOk) { fail("Python 下载失败!"); process.exit(1); }
      }
    }

    log("解压 Python...");
    if (existsSync(PY_DIR)) rmSync(PY_DIR, { recursive: true, force: true });
    ensureDir(PY_DIR);
    await extractZip(pyZip, PY_DIR);

    // 修改 python3XX._pth 启用 site-packages + pip
    const { readdirSync, writeFileSync } = await import("node:fs");
    const pthFiles = readdirSync(PY_DIR).filter(f => f.startsWith("python") && f.endsWith("._pth"));
    if (pthFiles.length > 0) {
      const pthFile = resolve(PY_DIR, pthFiles[0]);
      log(`配置 ${pthFiles[0]}...`);
      writeFileSync(pthFile, "python312.zip\n.\nLib\\site-packages\nimport site\n", "ascii");
    }

    const sitePkgs = resolve(PY_DIR, "Lib", "site-packages");
    ensureDir(sitePkgs);

    if (!existsSync(getPip)) {
      log("下载 get-pip.py...");
      await downloadFile(MIRRORS.pipBootstrap, getPip, 60);
    }

    log("安装 pip...");
    const pipResult = await exec(resolve(PY_DIR, "python.exe"), [getPip, "--no-warn-script-location"]);
    if (!pipResult.ok) { fail("pip 安装失败!"); process.exit(1); }
    ok("Python 就绪");
  } else {
    ok("已有捆绑 Python，跳过");
  }

  // ═══════════════════════════════════════════
  // [3/9] MinGit
  // ═══════════════════════════════════════════
  console.log(`  ${C.bold}[3/9]${C.reset} 准备 MinGit v${GIT_TAG}...`);
  const minGitZip = await prepareMinGit();

  // ═══════════════════════════════════════════
  // [4/8] 预装 Node.js 依赖
  // ═══════════════════════════════════════════
  console.log(`  ${C.bold}[4/9]${C.reset} 预装 Node.js 依赖...`);

  // agent-core — 始终安装，确保依赖与 package.json 一致。
  // 不要预先删除或无条件重建原生模块：开发服务运行时 Windows 会锁住 .node 文件。
  log("agent-core npm install (~3-8min)...");
  {
    // canvas 的平台绑定属于 optionalDependencies，不能受本机 omit=optional 配置影响。
    const r = await runNpm(["install", "--include=optional", "--no-audit", "--no-fund"], AGENT_CORE);
    if (!r.ok) { fail("agent-core npm install 失败!"); process.exit(1); }

    // 先验证现有绑定。大多数情况下 npm install 已经准备好依赖，且正在运行的
    // agent-core 可能持有这个文件；验证通过就不要碰它。
    const sqliteTestArgs = [
      "-e",
      "const Database=require('better-sqlite3');const db=new Database(':memory:');db.prepare('SELECT 1').get();db.close();",
    ];
    let sqliteSmokeTest = await exec(bundledNode, sqliteTestArgs, { cwd: AGENT_CORE, shell: false });

    // 只有缺失或 ABI 不兼容时才重建。
    if (!sqliteSmokeTest.ok) {
      log("  现有 better-sqlite3 绑定不可用，尝试重建...");
      const rebuild = await runNpm(["rebuild", "better-sqlite3"], AGENT_CORE);
      if (!rebuild.ok) {
        fail("better-sqlite3 原生绑定重建失败；请先关闭正在运行的 agent-core 后重试。");
        process.exit(1);
      }
      sqliteSmokeTest = await exec(bundledNode, sqliteTestArgs, { cwd: AGENT_CORE, shell: false });
    }

    if (!sqliteSmokeTest.ok) {
      fail("better-sqlite3 发布环境验证失败!");
      if (sqliteSmokeTest.stderr) log(`  ${sqliteSmokeTest.stderr.slice(-1000)}`);
      process.exit(1);
    }
    const studioSmokeTest = await exec(bundledNode, ["--input-type=module", "-e", STUDIO_FINISH_CHECK], {
      cwd: AGENT_CORE, shell: false, timeout: 30000,
    });
    if (!studioSmokeTest.ok) {
      fail("照相馆装裱验证失败（含 @napi-rs/canvas 平台原生绑定），终止打包!");
      if (studioSmokeTest.stderr) log(`  ${studioSmokeTest.stderr.slice(-1000)}`);
      process.exit(1);
    }
    ok("agent-core 完成（SQLite 与照相馆装裱已通过捆绑 Node.js 验证）");
  }

  // web-ui — 同样始终安装，确保依赖与 package.json 一致
  log("web-ui npm install (~2-5min)...");
  if (existsSync(resolve(WEB_UI, "node_modules"))) {
    const { rmSync } = await import("node:fs");
    try { rmSync(resolve(WEB_UI, "node_modules", ".cache"), { recursive: true, force: true }); } catch {}
  }
  {
    const r = await runNpm(["install", "--no-audit", "--no-fund"], WEB_UI);
    if (!r.ok) { fail("web-ui npm install 失败!"); process.exit(1); }
    ok("web-ui 完成");
  }

  // vite build —— 始终重新构建，确保 public/ 与源码一致
  log("vite build (~1min)...");
  const buildResult = await runNpm(["run", "build"], WEB_UI);
  if (!buildResult.ok) {
    fail("vite build 失败!");
    process.exit(1);
  }
  ok("vite build 完成");

  // ═══════════════════════════════════════════
  // [5/8] 预装 Python 依赖
  // ═══════════════════════════════════════════
  console.log(`  ${C.bold}[5/9]${C.reset} 预装 Python 依赖...`);

  const pyExe = resolve(PY_DIR, "python.exe");
  // pip 通用环境变量：跳过版本检查 + 信任镜像源（embeddable Python 可能缺 SSL 证书）
  const pipEnv = {
    PIP_DISABLE_PIP_VERSION_CHECK: "1",
    PIP_NO_CACHE_DIR: "1",
  };
  const pipMirror = "https://pypi.tuna.tsinghua.edu.cn/simple";
  const pipTrusted = ["--trusted-host", "pypi.tuna.tsinghua.edu.cn"];

  {
    const check = await exec(pyExe, [
      "-c", "import fastapi, uvicorn, chromadb, onnxruntime, numpy"
    ]);
    if (check.ok) {
      ok("Python 依赖已预装，跳过");
    } else {
      log("pip install (~1-3min)...");

      // 先确保 pip 本身是最新的
      log("  升级 pip...");
      await exec(pyExe, ["-m", "pip", "install", "--upgrade", "pip", ...pipTrusted],
        { print: true, env: pipEnv });

      // 逐个安装关键包以便定位失败点
      const pkgs = [
        "numpy",
        "fastapi",
        "uvicorn[standard]",
        "pydantic",
        "httpx",
        "requests",
        "onnxruntime",
        "huggingface-hub",
        "transformers",
        "chromadb",
        "cloudscraper",
        "beautifulsoup4",
        "lxml",
      ];

      let allOk = true;
      for (const pkg of pkgs) {
        log(`  pip install ${pkg}...`);
        // 先试清华源 + trusted-host
        let r = await exec(pyExe, [
          "-m", "pip", "install", pkg,
          "-i", pipMirror,
          ...pipTrusted,
        ], { print: true, env: pipEnv, timeout: 120000 });
        // 清华源失败则用默认源
        if (!r.ok) {
          r = await exec(pyExe, [
            "-m", "pip", "install", pkg,
          ], { print: true, env: pipEnv, timeout: 120000 });
        }
        if (!r.ok) {
          fail(`${pkg} 安装失败 (exit: ${r.code})`);
          log(`  stderr: ${r.stderr.slice(-500)}`);
          allOk = false;
          break;
        }
      }

      if (!allOk) {
        fail("Python 依赖安装失败!");
        log(`  请检查网络连接或手动执行:`);
        log(`  cd ${VECTOR_SVC}`);
        log(`  ${pyExe} -m pip install -r requirements.txt`);
        process.exit(1);
      }
      ok("Python 依赖完成");
    }
  }

  // ═══════════════════════════════════════════
  // [6/8] 预下载嵌入模型
  // ═══════════════════════════════════════════
  console.log(`  ${C.bold}[6/9]${C.reset} 预下载嵌入模型...`);

  const modelFile = resolve(VECTOR_SVC, "models", "jina-embeddings-v2-base-zh", "onnx", "model_int8.onnx");

  if (existsSync(modelFile)) {
    ok("模型已存在，跳过");
  } else {
    log("下载嵌入模型 (~155MB)...");
    const r = await exec(pyExe, ["download_model.py"], { cwd: VECTOR_SVC, print: true });
    if (!r.ok) {
      warn("模型下载失败，用户首次启动时会自动下载");
    } else {
      ok("模型下载完成");
    }
  }

  // 预下载并校验动画立绘抠图模型；运行时从只读包内 resources 使用，无需用户另行安装。
  const CUTOUT_MODEL = resolve(CACHE_DIR, "anime-seg", "models", "isnetis.onnx");
  const LOCAL_CUTOUT_MODEL = resolve(process.env.LOCALAPPDATA || process.env.XDG_CACHE_HOME || process.env.USERPROFILE || ROOT, "anime-segmentation", "models", "isnetis.onnx");
  const CUTOUT_MODEL_BYTES = 176069933;
  const CUTOUT_MODEL_SHA256 = "f15622d853e8260172812b657053460e20806f04b9e05147d49af7bed31a6e99";
  const CUTOUT_MODEL_DOWNLOAD = resolve(CACHE_DIR, "isnetis.onnx.download");
  log("准备动画素材抠图模型 IS-Net (~168 MiB)...");
  const { copyFileSync, renameSync, statSync: statFileSync } = await import("node:fs");
  const { pipeline } = await import("node:stream/promises");
  async function validCutoutModel(file) {
    try {
      if (statFileSync(file).size !== CUTOUT_MODEL_BYTES) return false;
      return await sha256(file) === CUTOUT_MODEL_SHA256;
    } catch { return false; }
  }
  if (!(await validCutoutModel(CUTOUT_MODEL))) {
    ensureDir(dirname(CUTOUT_MODEL));
    if (await validCutoutModel(LOCAL_CUTOUT_MODEL)) {
      copyFileSync(LOCAL_CUTOUT_MODEL, CUTOUT_MODEL);
      ok("复用本机已安装的 IS-Net 模型");
    }
    if (!(await validCutoutModel(CUTOUT_MODEL)) && !(await validCutoutModel(CUTOUT_MODEL_DOWNLOAD))) {
      rmSync(CUTOUT_MODEL_DOWNLOAD, { force: true });
      let downloaded = false;
      for (const host of ["hf-mirror.com", "huggingface.co"]) {
        try {
          const response = await fetch(`https://${host}/skytnt/anime-seg/resolve/493cb60893f47441b26ec4fb9a306bce9e342982/isnetis.onnx`, { signal: AbortSignal.timeout(240000) });
          if (!response.ok || !response.body) throw new Error(`HTTP ${response.status}`);
          let size = 0;
          const digest = createHash("sha256");
          const { Transform } = await import("node:stream");
          const verify = new Transform({ transform(chunk, _, callback) {
            size += chunk.length;
            if (size > CUTOUT_MODEL_BYTES) return callback(new Error("模型文件超出预期大小"));
            digest.update(chunk);
            callback(null, chunk);
          }});
          await pipeline(response.body, verify, createWriteStream(CUTOUT_MODEL_DOWNLOAD, { flags: "wx" }));
          if (size !== CUTOUT_MODEL_BYTES || digest.digest("hex") !== CUTOUT_MODEL_SHA256) throw new Error("模型校验失败");
          downloaded = true;
          break;
        } catch (error) {
          warn(`抠图模型镜像 ${host} 下载失败: ${error.message}`);
          rmSync(CUTOUT_MODEL_DOWNLOAD, { force: true });
        }
      }
      if (!downloaded) {
        warn("抠图模型预下载失败，发布包将不预装；运行时首次抠图会自动后台下载并先使用原算法。");
      }
    }
    if (await validCutoutModel(CUTOUT_MODEL_DOWNLOAD)) {
      rmSync(CUTOUT_MODEL, { force: true });
      renameSync(CUTOUT_MODEL_DOWNLOAD, CUTOUT_MODEL);
    }
  }
  if (await validCutoutModel(CUTOUT_MODEL)) ok("IS-Net 抠图模型已校验，将随发布包附带");
  else warn("没有有效的 IS-Net 模型文件，将使用首次运行自动安装机制");

  // ═══════════════════════════════════════════
  // [7/8] PyInstaller 打包启动器
  // ═══════════════════════════════════════════
  console.log(`  ${C.bold}[7/9]${C.reset} PyInstaller 打包启动器...`);

  const launcherDir = resolve(ROOT, "launcher");

  // 只写入项目版本兜底值，保留启动器自身的 __version__。
  let _initPyOrig = null;
  if (VERSION !== "dev") {
    const { readFileSync, writeFileSync } = await import("node:fs");
    const initPy = resolve(launcherDir, "launcher", "__init__.py");
    _initPyOrig = readFileSync(initPy, "utf-8");
    let modified = _initPyOrig.replace(
      /^PROJECT_VERSION\s*=\s*"[^"]*"/m,
      () => `PROJECT_VERSION = ${JSON.stringify(VERSION)}`
    );
    writeFileSync(initPy, modified, "utf-8");
    log(`已写入随包项目版本 ${VERSION}`);
  }

  try {
    const BUILD_VENV = resolve(launcherDir, "build_cache", "pyinstaller-venv");
    const BUILD_VENV_PY = resolve(BUILD_VENV, "Scripts", "python.exe");
    if (!existsSync(BUILD_VENV_PY)) {
      log("创建 PyInstaller 构建 venv（不污染 runtime）...");
      const venvOk = await exec("python", ["-m", "venv", BUILD_VENV], { print: true });
      if (!venvOk.ok) {
        warn("系统 python 创建 venv 失败，尝试 py -3...");
        const venvOk2 = await exec("py", ["-3", "-m", "venv", BUILD_VENV], { print: true });
        if (!venvOk2.ok) { fail("无法创建 PyInstaller 构建 venv!"); process.exit(1); }
      }
    }

    const buildDepsCheck = await exec(BUILD_VENV_PY, ["-c",
      "import psutil, PySide6, PyInstaller; from packaging.version import Version; assert Version(PyInstaller.__version__) >= Version('6.1')",
    ], { shell: false });
    if (!buildDepsCheck.ok) {
      log("安装 PyInstaller 依赖到构建 venv...");
      const r = await exec(BUILD_VENV_PY, ["-m", "pip", "install", "PySide6", "psutil", "pyinstaller>=6.1",
        "-i", "https://pypi.tuna.tsinghua.edu.cn/simple",
        "--trusted-host", "pypi.tuna.tsinghua.edu.cn"], { print: true, timeout: 300000, shell: false });
      if (!r.ok) {
        warn("构建 venv 安装失败，尝试系统 pip...");
        const r2 = await exec("pip", ["install", "PySide6", "psutil", "pyinstaller>=6.1"], {
          print: true, shell: false,
        });
        if (!r2.ok) { fail("PyInstaller 依赖安装失败!"); process.exit(1); }
      }
    }

    // 优先使用构建 venv 运行 PyInstaller，失败则回退系统 pyinstaller
    const buildOptions = { cwd: launcherDir, print: true, timeout: 300000, shell: false };
    let r = await exec(BUILD_VENV_PY, ["build_launcher.py"], buildOptions);
    if (!r.ok) {
      warn("捆绑 Python PyInstaller 失败，尝试系统 pyinstaller...");
      r = await exec("python", ["build_launcher.py"], buildOptions);
    }
    if (!r.ok) throw new Error("PyInstaller 打包失败");
    ok("PyInstaller 打包完成");
  } finally {
    // 恢复 __init__.py（避免本地工作区被污染）
    if (_initPyOrig !== null) {
      const { writeFileSync } = await import("node:fs");
      const initPy = resolve(launcherDir, "launcher", "__init__.py");
      writeFileSync(initPy, _initPyOrig, "utf-8");
      log("__init__.py 已恢复");
    }
  }

  // ═══════════════════════════════════════════
  // [8/9] 构建安卓 APK 壳
  // ═══════════════════════════════════════════
  console.log(`  ${C.bold}[8/9]${C.reset} 构建安卓 APK 壳...`);

  // 构建逻辑在 build-apk.mjs 中，可通过 npm run apk 单独执行
  let apkBuilt = null;   // 构建成功后的 APK 绝对路径
  let apkVersionName = null; // 独立于桌面端 VERSION，来源于 Android versionName
  try {
    const { buildApk, getAndroidVersionName } = await import("./build-apk.mjs");
    apkVersionName = getAndroidVersionName();
    apkBuilt = await buildApk();
  } catch (e) {
    warn(`APK 构建异常: ${e.message}`);
  }
  if (!apkBuilt) warn("release 将不包含 APK");

  // ═══════════════════════════════════════════
  // [9/9] 组装 Release 包
  // ═══════════════════════════════════════════
  console.log(`  ${C.bold}[9/9]${C.reset} 组装 Release 包...`);

  // shallow clone 保留 .git/
  log("创建 shallow clone (保留 .git 用于版本更新)...");
  const GITHUB_REPO_URL = "https://github.com/icecranberry/galgame-with-comfyUI.git";
  // depth=50 覆盖足够历史，确保用户端 git describe / checkout tag 不出问题
  const cloneResult = await exec("git", ["clone", "--no-local", "--depth", "50", ROOT, RELEASE_DIR], { shell: false });
  let hasGit = cloneResult.ok;

  if (!hasGit) {
    warn("git clone 失败，回退到文件复制（版本更新功能不可用）");
    warn(`  错误: ${cloneResult.stderr.slice(0, 200)}`);
    ensureDir(RELEASE_DIR);

    // robocopy 排除目录
    const robocopyExclude = [".git", "node_modules", "release", "__pycache__", ".cache", "_linshe_launcher", RUNTIME_DIR, CACHE_DIR];
    // 回退复制不读取 .gitignore。排除本机配置和运行时快照，保留 .env.example。
    const robocopyExcludeFiles = [".env", "*.tmp.json", "github-proxy*.json", "github-proxy*.json.*.tmp"];
    const rcOk = await robocopy(ROOT, RELEASE_DIR, robocopyExclude, robocopyExcludeFiles);
    if (!rcOk) { fail("文件复制失败!"); process.exit(1); }
  } else {
    // 修正 remote URL：clone 会把 origin 设为本机路径，客户电脑上不存在
    const remoteResult = await exec("git", ["remote", "set-url", "origin", GITHUB_REPO_URL], { cwd: RELEASE_DIR });
    if (remoteResult.ok) {
      ok("shallow clone 完成，remote 已指向 GitHub");
    } else {
      warn(`修正 remote URL 失败: ${remoteResult.stderr.slice(0, 200)}，版本更新可能不可用`);
    }
  }

  // ── 覆盖预构建产物 ──

  // runtime
  log("复制 runtime...");
  await copyRuntime(RELEASE_DIR, minGitZip);

  // agent-core/node_modules
  log("复制 agent-core\\node_modules...");
  ensureDir(resolve(RELEASE_DIR, "agent-core"));
  {
    // 便携 Node 固定为 Windows x64。只排除 ONNX 包内的其他平台，保留完整的 x64 DirectML 依赖。
    const modules = resolve(AGENT_CORE, "node_modules");
    const ortBin = resolve(modules, "onnxruntime-node", "bin", "napi-v6");
    const rcOk = await robocopy(
      modules,
      resolve(RELEASE_DIR, "agent-core", "node_modules"),
      [".cache", resolve(ortBin, "darwin"), resolve(ortBin, "linux"), resolve(ortBin, "win32", "arm64")]
    );
    if (!rcOk) { fail("node_modules 复制失败!"); process.exit(1); }

    // 对最终复制结果再验证一次，防止复制规则或文件锁导致原生绑定遗漏。
    const releaseNode = await resolvePortableNode(RELEASE_DIR);
    const releaseCore = resolve(RELEASE_DIR, "agent-core");
    const releaseOrtTest = await exec(releaseNode, ["-e", "require('onnxruntime-node').listSupportedBackends()"], {
      cwd: releaseCore, shell: false, timeout: 30000,
    });
    if (!releaseOrtTest.ok) {
      throw new Error(`发布目录中的 ONNX Runtime 加载失败：${releaseOrtTest.stderr.slice(-1000)}`);
    }
    const releaseSqliteTest = await exec(releaseNode, [
      "-e",
      "const Database=require('better-sqlite3');const db=new Database(':memory:');db.prepare('SELECT 1').get();db.close();",
    ], { cwd: releaseCore, shell: false });
    if (!releaseSqliteTest.ok) {
      fail("release 中的 better-sqlite3 验证失败，终止打包!");
      if (releaseSqliteTest.stderr) log(`  ${releaseSqliteTest.stderr.slice(-1000)}`);
      process.exit(1);
    }
    const releaseStudioTest = await exec(releaseNode, ["--input-type=module", "-e", STUDIO_FINISH_CHECK], {
      cwd: releaseCore, shell: false, timeout: 30000,
    });
    if (!releaseStudioTest.ok) {
      fail("release 中的照相馆装裱验证失败，终止打包!");
      if (releaseStudioTest.stderr) log(`  ${releaseStudioTest.stderr.slice(-1000)}`);
      process.exit(1);
    }
    ok("agent-core\\node_modules（发布目录验证通过）");
  }

  // agent-core/public
  log("复制 agent-core\\public...");
  if (existsSync(resolve(AGENT_CORE, "public"))) {
    await robocopy(
      resolve(AGENT_CORE, "public"),
      resolve(RELEASE_DIR, "agent-core", "public")
    );
  }
  ok("agent-core\\public");

  // The model is too large for Git. Put the verified artifact in the release payload and keep it out of the repo/cache history.
  if (await validCutoutModel(CUTOUT_MODEL)) {
    const packagedModel = resolve(RELEASE_DIR, "agent-core", "resources", "anime-seg", "models", "isnetis.onnx");
    ensureDir(dirname(packagedModel));
    copyFileSync(CUTOUT_MODEL, packagedModel);
    ok("agent-core\\resources\\anime-seg\\models\\isnetis.onnx");
  }

  // vector-service/models
  if (existsSync(modelFile)) {
    log("复制嵌入模型...");
    const modelDst = resolve(RELEASE_DIR, "vector-service", "models");
    ensureDir(modelDst);
    await robocopy(
      resolve(VECTOR_SVC, "models"),
      modelDst
    );
    ok("vector-service\\models");
  }

  const launcherInstall = await exec("python", [
    "build_launcher.py", "--install-to", RELEASE_DIR,
  ], { cwd: launcherDir, print: true, shell: false });
  if (!launcherInstall.ok) throw new Error("启动器或依赖复制失败");
  ok("邻舍.EXE.exe 和启动器依赖已复制到发布目录");

  // 安卓 APK 壳
  const APK_NAME = apkVersionName
    ? `【非刚需，但体验明显提高】邻舍-v${apkVersionName}.apk`
    : "【非刚需，但体验明显提高】邻舍.apk";
  if (apkBuilt) {
    const { copyFileSync } = await import("node:fs");
    copyFileSync(apkBuilt, resolve(RELEASE_DIR, APK_NAME));
    ok(APK_NAME);
  } else {
    warn("无 APK 产物，release 包中不含安卓壳");
  }

  // 使用说明
  const { writeFileSync } = await import("node:fs");
  writeFileSync(resolve(RELEASE_DIR, "使用说明.txt"), [
    "邻舍.EXE",
    "",
    "【首次使用，非常重要】",
    "！！！<<<ComfyUI内核版本需要更新到v0.23.0以上，否则不支持Anima>>>！！！",
    "默认工作流优先使用 Anima Base 1.0 Bedovyy INT8 和 Turbo 1.1，已有 Base BF16 和 Turbo 1.0 仍可用。",
    "请确认当前 ComfyUI 能识别所选模型（diffusion_models）、anima_baseV10_txt（text_encoders）和 qwen_image_vae（vae）。",
    "",
    "【使用步骤】",
    "1. 双击运行 邻舍.EXE.exe",
    "   请完整解压发布包，保留 EXE 同级的 _linshe_launcher 依赖目录。",
    "   若启动仍提示 EPERM / lstat 盘符根目录，请退出启动器，在安装目录用 PowerShell 运行：",
    "   powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\\scripts\\repair-portable-node.ps1",
    "2. 在「设置」中配置 ComfyUI 启动器路径",
    "3. 返回「首页」点击「启动」",
    "4. 本机默认访问 http://localhost:3099，端口不可用时自动切换。手机访问地址见启动日志。",
    "5. 自动抠白优先使用内置 IS-Net 模型；没有预装时会在首次抠图后台下载，期间继续使用原算法",
    "",
    "【手机端（安卓）】",
    `压缩包内附带 ${APK_NAME}，安装后输入电脑端显示的局域网地址即可使用`,
    "（相比手机浏览器：按返回键会返回上一页，而不是退出到桌面）",
    "",
    "【版本更新】",
    "切换到「版本」页签 → 点击「检查更新」",
    "如有新版本，选择后点击「切换到此版本」，会自动构建",
    "",
    "【常见问题】",
    "- 确保 ComfyUI 已正确安装并能正常运行",
    "- 本程序自带运行环境（Node.js/Python/Git），无需额外安装",
  ].join("\n"), "utf-8");
  ok("使用说明.txt");

  // VERSION 文件（供启动器运行时读取版本号）
  writeFileSync(resolve(RELEASE_DIR, "VERSION"), VERSION + "\n", "utf-8");
  ok("VERSION");

  // ═══════════════════════════════════════════
  // 打包 zip
  // ═══════════════════════════════════════════
  console.log();
  log("创建 release zip...");

  const zipFile = resolve(ROOT, "release", `${RELEASE_NAME}.zip`);
  if (existsSync(zipFile)) {
    const { unlinkSync } = await import("node:fs");
    unlinkSync(zipFile);
  }

  // Windows tar 会保留 .git 等隐藏目录，供解压后的启动器切换版本。
  const zipResult = await exec("tar.exe", ["-a", "-cf", zipFile, "-C", RELEASE_DIR, "."], {
    shell: false, print: true,
  });
  if (!zipResult.ok) { fail("zip 创建失败!"); process.exit(1); }

  const { statSync } = await import("node:fs");
  const zipSizeMB = Math.round(statSync(zipFile).size / (1024 * 1024));

  console.log();
  console.log(`  ${C.bold}${"=".repeat(50)}${C.reset}`);
  console.log(`  ${C.bold}✨ Release 打包完成!${C.reset}`);
  console.log(`  ${C.dim}${"=".repeat(50)}${C.reset}`);
  console.log();
  console.log(`  版本: v${VERSION}`);
  console.log(`  输出: release\\${RELEASE_NAME}.zip`);
  console.log(`  体积: ~${zipSizeMB} MB`);
  console.log();
  console.log(`  包含内容:`);
  console.log(`  - Node.js v${NODE_VERSION} 便携版`);
  console.log(`  - Python ${PYTHON_VERSION} + 全部依赖`);
  console.log(`  - MinGit v${GIT_TAG} (版本更新)`);
  console.log(`  - .git/ (shallow, 约 5-10MB)`);
  console.log(`  - agent-core (预装依赖)`);
  console.log(`  - vector-service (含嵌入模型)`);
  console.log(`  - 邻舍.EXE 启动器`);
  if (apkBuilt) console.log(`  - 邻舍-安卓 APK 壳`);
  console.log();
  console.log(`  用户解压后:`);
  console.log(`  - 零构建，解压即用`);
  console.log(`  - 版本管理功能完整可用`);
  console.log();

  // 提示清理
  log(`${C.dim}提示: runtime/ 和 launcher/build_cache/ 为缓存，可保留用于下次打包加速${C.reset}`);
}

main().catch((err) => {
  console.error(`${C.red}Fatal: ${err.message}${C.reset}`);
  console.error(err.stack);
  process.exit(1);
});

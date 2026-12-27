import { execFileSync } from "node:child_process";
import { constants, copyFileSync, existsSync, mkdirSync, mkdtempSync, realpathSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { isAbsolute, relative, resolve, sep } from "node:path";
import { randomUUID } from "node:crypto";

const ORIGIN = "https://github.com/icecranberry/galgame-with-comfyUI.git";

function run(cwd, command, ...args) {
  return execFileSync(command, args, {
    cwd, windowsHide: true, encoding: "utf8", maxBuffer: 32 * 1024 * 1024,
    stdio: ["ignore", "pipe", "pipe"],
  }).trim();
}

export function releaseSource(project, tag) {
  if (tag && !/^v?\d+(?:\.\d+)+(?:[-+][\w.-]+)?$/.test(tag)) {
    throw new Error("请指定版本标签，例如 npm run release -- v5.1.0");
  }
  const commit = run(project, "git", "rev-parse", "--verify", (tag ? "refs/tags/" + tag : "HEAD") + "^{commit}");
  const version = tag || run(project, "git", "describe", "--tags", "--abbrev=0", commit);
  if (!/^v?\d+(?:\.\d+)+(?:[-+][\w.-]+)?$/.test(version)) throw new Error("无效的版本标签");
  return { commit, version: version.replace(/^v/, "") };
}

export function createWorkspace(project) {
  const base = resolve(process.env.LINSHE_RELEASE_TEMP || tmpdir());
  mkdirSync(base, { recursive: true });
  const outside = relative(realpathSync(project), realpathSync(base));
  if (!isAbsolute(outside) && outside !== ".." && !outside.startsWith(".." + sep)) {
    throw new Error("请将 LINSHE_RELEASE_TEMP 指向项目外的普通临时目录");
  }
  return mkdtempSync(resolve(base, "linshe-release-"));
}

// 构建和交付读取同一提交。不要将原仓库 .git、工作树里的配置或旧的 public 带入快照。
export function prepareSources(project, work, commit) {
  const root = resolve(work, "src");
  mkdirSync(root);
  const archive = resolve(work, "source.tar");
  run(project, "git", "archive", "--output=" + archive, commit, "--", ".",
    ":(exclude,icase)android-shell", ":(exclude)agent-core/public",
    ":(exclude,icase)*.keystore", ":(exclude,icase)*.jks", ":(exclude,icase)*.p12",
    ":(exclude,icase)*.pfx", ":(exclude,icase)*signing.properties", ":(exclude,icase)*keystore.properties");
  run(root, "tar.exe", "-xf", archive);
  // 历史版本也使用本次打包工具和相应的启动器版本识别逻辑。
  for (const file of tools) copyFileSync(resolve(project, file), resolve(root, file));
  const android = resolve(work, "android.tar");
  run(project, "git", "archive", "--output=" + android, commit, "--", "android-shell",
    ":(exclude)android-shell/release.keystore");
  run(root, "tar.exe", "-xf", android);
  const key = resolve(project, "android-shell/release.keystore");
  if (existsSync(key)) copyFileSync(key, resolve(root, "android-shell/release.keystore"));
}

const tools = [
  "scripts/build-release.mjs", "scripts/build-apk.mjs", "scripts/lib/release-workspace.mjs",
  "launcher/build_launcher.py", "launcher/launcher/repository.py",
];

export function exportRelease(work, dest) {
  mkdirSync(dest);
  run(dest, "tar.exe", "-xf", resolve(work, "source.tar"));
  for (const file of tools) copyFileSync(resolve(work, "src", file), resolve(dest, file));
}

// 仅对干净源码、VERSION 和重建后的前端建库。先从原仓库 clone 再删除文件，
// 仍会在对象库和 reflog 中留下签名材料。快照不占用远端 tag 的名字。
export function initReleaseRepository(dest, version) {
  const git = (...args) => run(dest, "git", ...args);
  writeFileSync(resolve(dest, "VERSION"), version + "\n");
  git("init", "-q", "--template=", "--initial-branch=main");
  git("config", "core.autocrlf", "false");
  git("remote", "add", "origin", ORIGIN);
  git("add", "-f", "--", ".");
  git("-c", "user.name=Linshe Release", "-c", "user.email=release@localhost",
    "-c", "core.hooksPath=.git/hooks", "commit", "-q", "--no-gpg-sign", "-m", "发布快照 v" + version);
  git("config", "linshe.snapshot", git("rev-parse", "HEAD"));
  git("config", "linshe.version", "v" + version);
}

export function publishRelease(project, zip, name) {
  // 再检查实际 ZIP 目录，避免后续增加的复制步骤把签名材料带回来。
  const entries = run(project, "tar.exe", "-tf", zip).replaceAll("\\", "/").split(/\r?\n/);
  const forbidden = /(^|\/)(android-shell|[^/]+\.(keystore|jks|p12|pfx)|(?:key|sign)ing\.properties|keystore\.properties|build\.gradle(?:\.kts)?)(\/|$)/i;
  const leak = entries.find(file => forbidden.test(file));
  if (leak) throw new Error("发布包中检测到安卓工程或签名文件：" + leak);
  const output = resolve(project, "release");
  mkdirSync(output, { recursive: true });
  const incoming = resolve(output, "." + randomUUID() + ".partial");
  try {
    copyFileSync(zip, incoming, constants.COPYFILE_EXCL);
    renameSync(incoming, resolve(output, name + ".zip"));
  } finally {
    rmSync(incoming, { force: true });
  }
}

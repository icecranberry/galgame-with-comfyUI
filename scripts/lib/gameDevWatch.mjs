import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { COMMUNITY_DIR, OFFICIAL_DIR, inside, regularFile, validId } from '../../agent-core/src/games/gamePaths.js';

const roots = [[OFFICIAL_DIR, true], [COMMUNITY_DIR, false]];
const installScratch = /^(?:staging|backup)-[\da-f]{8}(?:-[\da-f]{4}){3}-[\da-f]{12}$/i;

function digest(bytes) {
  return createHash('sha256').update(bytes).digest('hex');
}

function readPackage(root, gameId, previous) {
  try {
    validId(gameId);
    const dir = inside(root, gameId);
    const file = regularFile(dir, 'game.json');
    if (fs.statSync(file).size > 128 * 1024) return null;
    const bytes = fs.readFileSync(file);
    const manifest = JSON.parse(bytes.toString('utf8'));
    if (manifest.id !== gameId) return null;
    const entry = inside(dir, manifest.entry);
    const serverEntry = manifest.serverEntry ? inside(dir, manifest.serverEntry) : null;
    // Discover new packages once their web entry arrives. Rebuilding the web
    // entry of an already known game must not change its backend identity.
    if (entry !== previous?.entry && !fs.statSync(entry, { throwIfNoEntry: false })?.isFile()) return null;
    const pluginHash = serverEntry ? digest(fs.readFileSync(regularFile(dir, manifest.serverEntry))) : null;
    return { entry, web: path.dirname(entry), serverEntry, manifestHash: digest(bytes), pluginHash };
  } catch { return null; }
}

function isWebFile(web, file) {
  const relative = path.relative(web, file);
  return relative !== '..' && !relative.startsWith(`..${path.sep}`) && !path.isAbsolute(relative)
    && !relative.split(path.sep).some(part => part.startsWith('.') || /^(?:server|scenarios|node_modules)$/i.test(part));
}

// Keep these paths off Vite's module watcher: HTML changes there can trigger a page reload.
export function watchGameFiles(onChanges) {
  fs.mkdirSync(COMMUNITY_DIR, { recursive: true });
  const packages = new Map();
  const pending = new Map();
  let timer;

  function flush() {
    const changes = [];
    for (const [dir, { root, gameId, official, files }] of pending) {
      const previous = packages.get(dir);
      const manifestFile = path.join(dir, 'game.json');
      const paths = [...files];
      const backendEvent = paths.some(file => file === dir || file === manifestFile
        || file === previous?.serverEntry || previous?.serverEntry?.startsWith(file + path.sep));
      if (!previous || previous.incomplete || backendEvent) {
        // A Windows read can produce the same notification as a save. Compare
        // bytes with the last published version before notifying either host.
        const next = readPackage(root, gameId, previous);
        if (!next) {
          if (previous && (!fs.existsSync(manifestFile) || (previous.serverEntry && !fs.existsSync(previous.serverEntry)))) {
            packages.delete(dir);
            changes.push({ gameId, official, backend: true });
          } else if (previous) {
            // A manifest can point to an entry that is still being copied.
            // Retry on its arrival while keeping the last usable snapshot.
            previous.incomplete = true;
          }
          continue;
        }
        packages.set(dir, next);
        if (next.manifestHash !== previous?.manifestHash || next.pluginHash !== previous?.pluginHash) {
          changes.push({ gameId, official, backend: true });
          continue;
        }
      }
      if (previous && paths.some(file => file !== dir && file !== manifestFile && file !== previous.serverEntry
        && isWebFile(previous.web, file))) {
        changes.push({ gameId, official, backend: false });
      }
    }
    pending.clear();
    if (changes.length) onChanges(changes);
  }

  const watchers = [];
  for (const [root, official] of roots) {
    if (!fs.existsSync(root)) continue;
    const watcher = fs.watch(root, { recursive: true, persistent: false }, (_event, name) => {
      if (!name) return;
      const [gameId] = name.split(path.sep);
      if (!/^[a-z\d][a-z\d_-]{0,79}$/i.test(gameId) || installScratch.test(gameId)) return;
      const dir = path.join(root, gameId);
      if (!pending.has(dir)) pending.set(dir, { root, gameId, official, files: new Set() });
      pending.get(dir).files.add(path.resolve(root, name));
      clearTimeout(timer);
      timer = setTimeout(flush, 250);
    });
    watcher.on('error', error => console.warn(`[game-dev] ${root}: ${error.message}`));
    watchers.push(watcher);
    for (const dir of fs.readdirSync(root, { withFileTypes: true })) {
      if (dir.isDirectory() && !installScratch.test(dir.name)) {
        const game = readPackage(root, dir.name);
        if (game) packages.set(path.join(root, dir.name), game);
      }
    }
  }

  return () => {
    clearTimeout(timer);
    for (const watcher of watchers) watcher.close();
  };
}

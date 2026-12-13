import { Collection, Hooks, getProperty, setProperty, deepClone, isNewerVersion, mergeObject, randomID } from './core.js';
import { WorldCollection } from './documents.js';
import { installWrappers } from './wrappers.js';
import { packageName } from './package-zh.js';
import { localizeSettings } from './settings-zh.js';
import { systemLabels } from './sheet-zh.js';

function supports(version, { minimum, maximum } = {}, generation = false) {
  const clean = value => String(value).replace(/^v/i, '');
  if (minimum && isNewerVersion(clean(minimum), clean(version))) return false;
  if (!maximum) return true;
  // A core maximum like "14" includes every build of that generation.
  return generation && !clean(maximum).includes('.')
    ? parseInt(clean(version)) <= parseInt(clean(maximum))
    : !isNewerVersion(clean(version), clean(maximum));
}

const packageId = entry => entry?.id || entry?.name || entry;
const requirements = pkg => pkg.relationships?.requires ?? pkg.dependencies ?? [];

function checkManifest(pkg, system) {
  if (pkg.error) return pkg.error;
  if (!supports(game.version, pkg.compatibility ?? { minimum: pkg.minimumCoreVersion }, true)) return `不支持当前桌面版本 ${game.version}`;
  const systems = pkg.relationships?.systems ?? pkg.systems ?? pkg.system;
  if (systems && pkg.kind === 'module') {
    const list = Array.isArray(systems) ? systems : [systems];
    const match = list.find(entry => packageId(entry) === system.id);
    if (list.length && !match) {
      const names = list.map(entry => packageName(game.systems.get(packageId(entry)) || { kind: 'system', id: packageId(entry) }));
      return '仅适用于「' + names.join('」「') + '」';
    }
    if (match && !supports(system.version, match.compatibility)) return `不支持${packageName(system)}的当前版本`;
  }
  if (!Array.isArray(requirements(pkg)) || !Array.isArray(pkg.relationships?.conflicts ?? [])) return '依赖清单格式错误';
}

// Resolve before executing any scripts. A rejected branch must not activate
// its partially visited dependencies or prevent unrelated packages starting.
export function packagePlan(selected) {
  const order = new Map(), errors = new Map();
  function visit(pkg, branch, path = []) {
    if (order.has(pkg.path) || branch.has(pkg.path)) return;
    if (pkg.error) throw new Error(packageName(pkg) + ' · ' + pkg.error);
    if (path.includes(pkg)) throw new Error('循环依赖 ' + [...path, pkg].map(packageName).join(' → '));
    for (const dep of requirements(pkg)) {
      const id = packageId(dep);
      const dependency = dep?.type === 'system' ? (game.system.id === id && game.system) : game.modules.get(id);
      if (!dependency) throw new Error(`启用「${packageName(pkg)}」还需要「${packageName(id)}」`);
      if (!supports(dependency.version, dep.compatibility)) throw new Error(`「${packageName(pkg)}」需要其他版本的「${packageName(dependency)}」`);
      visit(dependency, branch, [...path, pkg]);
    }
    const conflicts = (a, b) => (a.relationships?.conflicts || []).some(entry =>
      (entry?.type || 'module') === b.kind && packageId(entry) === b.id && supports(b.version, entry.compatibility));
    for (const other of [...order.values(), ...branch.values()]) {
      if (conflicts(pkg, other) || conflicts(other, pkg)) throw new Error(`「${packageName(pkg)}」与「${packageName(other)}」无法同时启用`);
    }
    branch.set(pkg.path, pkg);
  }
  visit(game.system, order);
  for (const id of selected) {
    try {
      const pkg = game.modules.get(id);
      if (!pkg) throw new Error(`请安装「${packageName(id)}」或取消勾选`);
      const branch = new Map();
      visit(pkg, branch);
      for (const [key, value] of branch) order.set(key, value);
    } catch (error) { errors.set(id, error.message); }
  }
  const packages = [...order.values()];
  return { packages, modules: packages.filter(pkg => pkg.kind === 'module').map(pkg => pkg.id), errors };
}

function resourcePath(pkg, name) {
  if (typeof name !== 'string' || /[:\\?#%]/.test(name) || name.split('/').includes('..')) throw new Error('扩展清单包含无效资源路径');
  return `${pkg.path}/${name.replace(/^\.?\//, '')}`;
}

export function loadScript(src) {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.onload = resolve;
    script.onerror = () => reject(new Error(`脚本载入失败 ${src}`));
    script.src = src;
    document.head.append(script);
  });
}

class CompendiumCollection extends WorldCollection {
  constructor(pkg, pack) {
    super(pack.type || pack.entity);
    this.collection = `${pkg.id}.${pack.name}`;
    this.metadata = { flags:{}, ...pack, id:this.collection, packageName:pkg.id, packageType:pkg.kind };
    this.title = pack.label;
    this.index = new Collection();
    this.indexFields = new Set();
    this.packagePath = pkg.path;
  }
  testUserPermission(user, level) {
    if (user?.isGM) return true;
    const role = Object.keys(CONST.USER_ROLES).find(key => CONST.USER_ROLES[key] === user?.role);
    const ownership = this.metadata.ownership;
    const rank = ownership?.[role] ?? ownership?.PLAYER ?? (this.metadata.private ? 'NONE' : 'OBSERVER');
    const levels = CONST.DOCUMENT_OWNERSHIP_LEVELS;
    return (levels[rank] ?? rank) >= (levels[level] ?? level);
  }
  get visible() { return this.testUserPermission(game.user, 'LIMITED'); }
  async loadIndex() {
    if (!this.visible) throw new Error('当前席位不能访问此资料库');
    const data = await game.loadPack(this.packagePath, this.metadata.name);
    // Index source data independently. A model failure must not hide the rest of a pack.
    const sources = new Map();
    for (const source of data) {
      if (!source || typeof source !== 'object') throw new Error('资料库条目无效');
      const id = source._id || randomID();
      if (sources.has(id)) throw new Error('资料库编号重复');
      sources.set(id, { ...source, _id:id });
    }
    this.sources = sources;
    this.clear();
    this.index.clear();
    for (const [id, doc] of sources) {
      const uuid = `Compendium.${this.collection}.${this.documentName}.${id}`;
      this.index.set(id, { _id:id, uuid, name:doc.name, type:doc.type, img:doc.img, visible:true });
    }
    this.indexFields.clear();
    return this.index;
  }
  get indexed() {
    return Boolean(this.loaded && (CONFIG[this.documentName]?.compendiumIndexFields || []).every(k => this.indexFields.has(k)));
  }
  async getIndex({ fields = [] } = {}) {
    this.loading ??= this.loadIndex().catch(error => {
      this.loading = null;
      throw error;
    });
    await this.loading;
    const needed = new Set([...(CONFIG[this.documentName]?.compendiumIndexFields || []), ...fields]);
    for (const path of needed) {
      if (this.indexFields.has(path)) continue;
      for (const [id, doc] of this.sources) {
        const value = getProperty(doc, path);
        if (value !== undefined) setProperty(this.index.get(id), path, deepClone(value));
      }
      this.indexFields.add(path);
    }
    this.loaded = true;
    return this.index;
  }
  get(id, options) {
    if (!this.visible) return undefined;
    if (!this.has(id) && this.sources?.has(id)) {
      this.set(id, new this.documentClass(deepClone(this.sources.get(id)), { pack:this.collection }));
    }
    return super.get(id, options);
  }
  async getDocument(id) { await this.getIndex(); return this.get(id); }
  async getDocuments(query = {}) {
    await this.getIndex();
    const entries = Object.entries(query);
    return [...this.sources.values()].filter(doc => entries.every(([key,value]) => key.endsWith('__in')
      ? value.includes(getProperty(doc,key.slice(0,-4))) : getProperty(doc,key) === value)).map(doc => this.get(doc._id));
  }
}

export function configurePackages(packages, systemId, request) {
  game.resource = async path => (await request('resource', path)).text;
  game.loadPack = (packagePath, name) => request('pack', { package: packagePath, name });
  game.packs = new Collection();
  game.modules = new Collection();
  game.systems = new Collection();
  foundry.documents.collections.CompendiumCollection = CompendiumCollection;
  game.i18n = {
    getListFormatter(options) { return new Intl.ListFormat(this.lang === 'cn' ? 'zh-CN' : this.lang, options); },
    getNumberFormatter(options) { return new Intl.NumberFormat(this.lang === 'cn' ? 'zh-CN' : this.lang, options); },
    _fallback: {},
    lang: 'cn', translations: { SETTINGS: { Save: '保存', Reset: '重置' },
      TABLE: { ACTIONS: { ResetResults: '重置结果', DrawResult: '抽取结果' } },
      OWNERSHIP: { NONE: '无', LIMITED: '受限', OBSERVER: '观察者', OWNER: '拥有者', INHERIT: '继承' },
      DOCUMENT: { New: '新建{type}', ActiveEffect: '效果', Item: '物品', Actor: '角色' } },
    localize(key) {
      if (typeof key !== 'string') return key;
      return getProperty(this.translations, key) ?? getProperty(this._fallback, key) ?? key;
    },
    has(key) { return this.localize(key) !== key; },
    format(key, data = {}) { return String(this.localize(key)).replace(/\{([^{}]+)\}/g, (match, field) => data[field] ?? match); },
  };
  for (const pkg of packages) {
    pkg.flags ??= {};
    pkg.active = false;
    const collection = pkg.kind === 'system' ? game.systems : game.modules;
    collection.set(pkg.id, pkg);
  }
  game.system = game.systems.get(systemId, { strict: true });
  document.body.classList.add('theme-light', 'system-' + systemId);
  for (const pkg of packages) pkg.error = checkManifest(pkg, game.system);
  game.documentTypes = {};
  for (const [type, types] of Object.entries(game.system.documentTypes || {})) {
    game.documentTypes[type] = Array.isArray(types) ? types : Object.keys(types);
  }
}

async function startPackage(pkg) {
  const before = Hooks.sequence;
  const styles = [];
  try {
    for (const dep of requirements(pkg)) {
      const dependency = dep.type === 'system' ? game.system : game.modules.get(packageId(dep));
      if (!dependency?.active) throw new Error('所需扩展加载失败 · ' + packageName(dependency || packageId(dep)));
    }
    const languages = pkg.languages || [];
    if (pkg.kind === 'system' && !pkg.documentTypes) {
      const template = await game.resource(`${pkg.path}/template.json`).catch(() => null);
      if (template) {
        pkg.model = JSON.parse(template);
        for (const [name, schema] of Object.entries(pkg.model)) game.documentTypes[name] = schema.types || [];
      }
    }
    const english = languages.find(entry => entry.lang === 'en');
    const language = languages.find(entry => /^(cn|zh(?:[-_](?:cn|hans)(?:[-_]cn)?)?)$/i.test(entry.lang)) || english;
    if (english && english !== language) {
      const fallback = await game.resource(resourcePath(pkg, english.path)).catch(() => null);
      if (fallback) mergeObject(game.i18n._fallback, JSON.parse(fallback));
    }
    if (language) mergeObject(game.i18n.translations, JSON.parse(await game.resource(resourcePath(pkg, language.path))));
    localizeSettings(pkg, game.i18n.translations);
    if (pkg.kind === 'system') {
      if (Object.hasOwn(systemLabels, pkg.id)) mergeObject(game.i18n.translations, systemLabels[pkg.id]);
      for (const [name, types] of Object.entries(game.documentTypes)) {
        const labels = CONFIG[name]?.typeLabels;
        if (!labels) continue;
        for (const type of types) {
          const key = `TYPES.${name}.${type}`;
          labels[type] ??= game.i18n.has(key) ? key : type;
        }
      }
    }
    for (const pack of pkg.packs || []) {
      const collection = new CompendiumCollection(pkg, pack);
      game.packs.set(collection.collection, collection);
    }
    for (const style of pkg.styles || []) {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = resourcePath(pkg, typeof style === 'string' ? style : style?.src);
      document.head.append(link);
      styles.push(link);
    }
    pkg.active = true;
    for (const script of pkg.scripts || []) await loadScript(resourcePath(pkg, script));
    for (const module of pkg.esmodules || []) await import(`./${resourcePath(pkg, module)}`);
  } catch (error) {
    for (const [name, listeners] of Object.entries(Hooks.events)) {
      for (const listener of listeners) if (listener.id > before) Hooks.off(name, listener.id);
    }
    if (pkg.id === 'lib-wrapper' && error instanceof EvalError && !window.libWrapper) {
      installWrappers(pkg);
      pkg.active = true;
      return;
    }
    for (const link of styles) link.remove();
    for (const pack of game.packs) if (pack.packagePath === pkg.path) game.packs.delete(pack.collection);
    pkg.active = false;
    pkg.error = error.message || String(error);
    throw error;
  }
}

export async function startPackages() {
  const plan = packagePlan(game.linshe.safeMode ? [] : game.enabled);
  for (const [id, reason] of plan.errors) Hooks.onError(id, new Error(reason));
  for (const pkg of plan.packages) {
    try { await startPackage(pkg); }
    catch (error) {
      if (pkg === game.system) throw error;
      Hooks.onError(pkg.id, error);
    }
  }
}

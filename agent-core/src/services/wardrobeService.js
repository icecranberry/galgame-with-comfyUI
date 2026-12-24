import { namedUserAppearance } from './userSearch.js';
import { userSubject } from './userSubject.js';
import { createHash } from 'node:crypto';
import sharp from 'sharp';
import { getDb } from '../db/index.js';
import { config } from '../config.js';
import { buildCharacterImageAppearance, replaceAppearanceSection } from './characterPersona.js';
import { collectCharacterLoras } from './groupImageLoraMatcher.js';
import { charArtistOverride } from './characterImageOpts.js';
import { generateImage } from './imageSkill.js';
import { saveBase64Image, deleteImageFileByUrl } from './imagePaths.js';
import { invalidateGalleryCache } from './galleryCache.js';

export const CLOTHING_PREVIEW_SIZE = Object.freeze({ width: 512, height: 768 });
const scenes = new Set(['work', 'casual', 'home', 'sleep']);
const bad = (message, status = 400) => Object.assign(new Error(message), { status });
const publicRow = row => row && ({ ...row, request_hash: undefined, prompt: undefined });

export function createWardrobeService({ db = getDb, render = generateImage,
  save = saveBase64Image, remove = deleteImageFileByUrl,
  provider = () => config.comfyui.imageProvider || 'comfyui', invalidate = invalidateGalleryCache } = {}) {
  const row = id => db().prepare('SELECT * FROM wardrobe_candidates WHERE id=?').get(id);
  function character(key, nickname) {
    if (key === 'user') return userSubject(db(), nickname);
    if (key === 'god:angel') {
      const angel = db().prepare('SELECT * FROM god_angel WHERE id=1').get();
      if (!angel) throw bad('天使尚未创建', 404);
      return { ...angel, id: key, base_prompt: angel.persona, angel: true };
    }
    if (!/^\d+$/.test(key) || !Number.isSafeInteger(Number(key)) || Number(key) < 1 || String(Number(key)) !== key) throw bad('角色 ID 无效');
    const result = db().prepare('SELECT * FROM characters WHERE id=?').get(Number(key));
    if (!result) throw bad('角色不存在', 404);
    return result;
  }
  function list(key) {
    character(key);
    return db().prepare('SELECT * FROM wardrobe_candidates WHERE character_key=? ORDER BY created_at DESC, rowid DESC LIMIT 60').all(key).map(publicRow);
  }
  async function submit(key, input) {
    const actor = character(key, input.nickname);
    const { id, scene } = input;
    if (typeof id !== 'string' || !/^[a-zA-Z0-9_-]{8,100}$/.test(id)) throw bad('预览请求编号无效');
    if (!scenes.has(scene)) throw bad('请选择有效的服装场景');
    if (typeof input.appearance !== 'string' || input.appearance.trim().length < 10 || input.appearance.length > 2400) throw bad('请填写 10–2400 字符的完整外观描述');
    if (typeof input.basePrompt !== 'string' || !input.basePrompt.trim() || input.basePrompt.length > 100000) throw bad('缺少角色默认外观');
    if (input.sourceId || input.mask) throw bad('衣服库预览使用完整服装提示词，请重新生成');
    const appearance = input.appearance.trim();
    const hash = createHash('sha256').update(JSON.stringify({ scene, appearance,
      ...(actor.isUser && { nickname: actor.display_name }),
      basePrompt: input.basePrompt, ...CLOTHING_PREVIEW_SIZE })).digest('hex');
    const previous = row(id);
    if (previous) {
      if (previous.character_key !== key || previous.request_hash !== hash) throw bad('请求编号已用于另一套搭配', 409);
      return publicRow(previous);
    }
    if (provider() !== 'comfyui') throw bad('上身预览需要 ComfyUI，请先在设置中切换图片服务', 409);
    const look = actor.isUser ? namedUserAppearance(appearance, actor.display_name) : buildCharacterImageAppearance({ ...actor, base_prompt: replaceAppearanceSection(input.basePrompt, appearance) });
    const prompt = `Solo, one person, full body character illustration, entire head and feet visible, centered front view, natural relaxed standing pose, arms resting slightly away from torso so the clothing is clearly visible, simple white background, even lighting, no text, no collage.\n\n${look}`;
    const loras = actor.isUser || actor.angel ? [] : collectCharacterLoras([actor]);
    const inserted = db().transaction(() => {
      const existing = row(id);
      if (existing) {
        if (existing.character_key !== key || existing.request_hash !== hash) throw bad('请求编号已用于另一套搭配', 409);
        return false;
      }
      if (db().prepare("SELECT id FROM wardrobe_candidates WHERE character_key=? AND status='running'").get(key)) throw bad('上一张上身预览仍在生成，请稍候', 409);
      db().prepare(`INSERT INTO wardrobe_candidates
        (id,character_key,scene,name,appearance,prompt,seed,width,height,source_id,request_hash)
        VALUES (?,?,?,'服装上身预览',?,?,0,?,?,NULL,?)`).run(id, key, scene, appearance, prompt, CLOTHING_PREVIEW_SIZE.width, CLOTHING_PREVIEW_SIZE.height, hash);
      return true;
    })();
    if (inserted) void run(row(id), { actor, loras });
    return publicRow(row(id));
  }
  async function run(job, { actor, loras }) {
    let storedUrl;
    try {
      const result = await render(job.prompt, {
        alreadyPrepared: true, promptScene: 'standalone', scene: 'portrait', imageProvider: 'comfyui',
        width: job.width, height: job.height, artist: charArtistOverride(actor), loras,
        customWorkflow: actor.custom_workflow || undefined, submitRetries: 0,
        onProgress: progress => {
          const value = typeof progress?.progress === 'number' ? progress.progress : null;
          db().prepare("UPDATE wardrobe_candidates SET stage=?,progress=? WHERE id=? AND status='running'").run(value === null ? 'queued' : 'sampling', value, job.id);
        },
      });
      if (!result.success || !result.images?.[0]?.base64) throw new Error(result.error || '上身预览未返回图片');
      const output = Buffer.from(result.images[0].base64.replace(/^data:image\/[^;]+;base64,/, ''), 'base64');
      const dimensions = await sharp(output).metadata();
      if (dimensions.width !== job.width || dimensions.height !== job.height) throw new Error('工作流未按预览尺寸生成，请使用支持 512×768 的制图工作流');
      character(job.character_key);
      storedUrl = save('wardrobe', `${job.id}.png`, `data:image/png;base64,${output.toString('base64')}`);
      db().prepare("UPDATE wardrobe_candidates SET status='done',stage='done',progress=1,image_url=?,finished_at=datetime('now') WHERE id=?").run(storedUrl, job.id);
      invalidate();
    } catch (error) {
      if (storedUrl) { try { remove(storedUrl); } catch {} }
      db().prepare("UPDATE wardrobe_candidates SET status='failed',stage='failed',error=?,finished_at=datetime('now') WHERE id=?").run(error.message || '上身预览失败', job.id);
    }
  }
  function discard(key, id) {
    character(key);
    const candidate = row(id);
    if (!candidate || candidate.character_key !== key) throw bad('预览记录不存在', 404);
    if (candidate.status === 'running') throw bad('预览正在进行，请完成后再移除', 409);
    if (candidate.image_url) remove(candidate.image_url);
    db().prepare('DELETE FROM wardrobe_candidates WHERE id=? AND character_key=?').run(id, key);
    invalidate();
  }
  return { list, submit, discard };
}

let service;
export const getWardrobeService = () => service ||= createWardrobeService();

import { getDb } from '../db/index.js';
import { getActiveWorldTier, normalizeWorldTier } from '../db/worldRepository.js';
import { retrieveImagePromptKnowledge, resolveKnowledgeAccess } from './imagePromptKnowledge.js';
import { containsFutanariContent } from '../db/imagePromptKnowledgePolicy.js';

const DEFAULT_CATEGORY_LIMIT = 2;
const CATEGORY_LIMITS = new Map([
  ['character_vocabulary', 2],
  ['clothing_vocabulary', 3],
  ['expression_pose_vocabulary', 3],
  ['environment_vocabulary', 4],
  ['scene_vocabulary', 3],
  ['object_vocabulary', 2],
  ['camera_vocabulary', 2],
  ['visual_style_vocabulary', 2],
  ['adult_pose_vocabulary', 2],
  ['adult_expression_pose_vocabulary', 3],
  ['adult_futanari_vocabulary', 2],
]);

// ipk.lib.*（YAML 词库菜单）10 分属语素级擦边命中（「白色」蹭出 infirmary），不注入；
// 14+（bigram 过半/别名/短语命中）才算概念确实被提到。框架条目是策展规则词，保持非零即入选。
const LIB_TAG_MIN_SCORE = 14;

const ENGLISH_NEGATION_PREFIX_RE = /\b(?:without|not|no|never|neither|nor|dont|doesn t|didn t|don t|isn t|aren t|wasn t|weren t|cannot|can t|won t|(?:took|taken|take|pulled|pulling|slipped|removed|removing) off)(?:\s+(?:longer|wearing|wear|wears|holding|holds|hold|having|have|has|any|a|an|the|her|his|their|with))*\s*$/;
const HAN_NEGATION_PREFIX_RE = /(?:没有|没(?:有|穿|戴|拿|带|打|撑|用|涂|化|画)?|不是|并非|不要|不用|无需|别(?:再)?|不(?:穿|戴|拿|带|撑|打|用|要|含|带|涂|化|画)|摘[下掉]|脱[下掉去]|取下|拿掉)(?:穿|戴|着|过|拿|带|打|撑|用|涂|化|画|任何|多余的?){0,2}$/;
const HAN_CLAUSE_BREAK_RE = /(?:但(?:是)?|却|不过|而是|反而|只是|[\s\n])/;

const TAG_ALIASES = new Map([
  ['closed_eyes', ['eyes closed']],
  ['looking_at_viewer', ['looking at the viewer', 'direct eye contact', 'eye contact']],
  ['facing_away', ['back view', 'back facing']],
  ['from_behind', ['back view']],
  ['full_body', ['whole body']],
  ['close-up', ['closeup', 'headshot']],
  ['rain', ['rainy']],
  ['spiky_speech_bubble', ['尖刺气泡', '激动气泡', '爆发气泡']],
  ['jagged_speech_bubble', ['锯齿气泡', '炸裂气泡', '漫画爆发气泡']],
  ['heart_in_speech_bubble', ['爱心气泡', '桃心气泡', '冒爱心气泡']],
  ['floating_hearts', ['漂浮爱心', '飘浮爱心', '冒小爱心']],
  ['blush_stickers', ['斜线腮红', '漫画腮红', '斜线红晕']],
  ['star_shaped_pupils', ['星星眼', '眼冒星星']],
  ['onomatopoeia', ['拟声词', '漫画音效字']],
  ['action_lines', ['爆发线', '冲击动作线']],
  ['shock_lines', ['震惊线', '尖刺白线', '惊愕白线']],
  ['jagged_speech_bubble_heart_in_speech_bubble_multiple_hearts', ['发情爱心气泡', '高潮爱心气泡', '尖刺爱心气泡']],
  ['spiky_speech_bubble_impact_lines_flying_sweatdrops', ['高潮爆发白线', '高潮冲击白线', '尖刺冲击白线']],
  ['x_ray_cross_section_glowing_semen', ['透视断面', '内视透视图']],
]);

const STANDALONE_COUNT_TAGS = new Set([
  'solo', '1girl', '1boy', '2girls', '2boys', '3girls', '3boys', 'multiple_girls', 'multiple_boys',
]);

const CONFLICT_GROUPS = [
  ['close-up', 'close_up', 'extreme_close-up', 'extreme_close_up', 'full_body', 'full_shot', 'wide_shot', 'extreme_wide_shot', 'cowboy_shot', 'upper_body', 'lower_body', 'medium_shot', 'mid_shot'],
  ['from_front', 'from_behind', 'back_view', 'from_back'],
  ['from_above', 'from_below'],
  ['looking_at_viewer', 'facing_away', 'looking_away'],
  ['standing', 'sitting', 'lying', 'on_back', 'on_stomach', 'on_side', 'kneeling', 'squatting', 'crouching', 'all_fours', 'reclining', 'seiza', 'lotus_position', 'cross-legged', 'cross_legged'],
  ['open_mouth', 'closed_mouth'],
  ['spread_fingers', 'clenched_fist'],
  ['spread_legs', 'legs_together', 'crossed_legs', 'm_legs', 'v_legs'],
];

const PROMPT_CONFLICT_PATTERNS = [
  ['standing', /\b(?:stands?|standing)\b/],
  ['sitting', /\b(?:sits?|sitting|seated)\b/],
  ['lying', /\b(?:lies|lain|on\s+(?:her|his|their)?\s*(?:back|stomach|side))\b|\b(?:she|he|they|girl|boy|figure)\s+(?:is\s+)?lying\b|\blying\s+(?:down|on\s+(?:a|the)?\s*(?:bed|floor|sofa|couch|grass|ground|table|mat))\b/],
  ['kneeling', /\b(?:kneels?|kneeling|on\s+(?:her|his|their)?\s*knees)\b/],
  ['squatting', /\b(?:squats?|squatting)\b/],
  ['crouching', /\b(?:crouches?|crouching)\b/],
  ['reclining', /\b(?:reclines?|reclining|lounges?|lounging)\b/],
  ['all_fours', /\b(?:all fours|on hands and knees)\b/],
  ['crossed_legs', /\b(?:legs crossed|crossed legs)\b/],
  ['spread_legs', /\b(?:spread legs|legs spread|legs apart|wide spread legs)\b/],
  ['legs_together', /\b(?:legs together|knees pressed)\b/],
  ['from_behind', /\b(?:from behind|back view|over the shoulder|over the shoulder view)\b/],
  ['from_above', /\b(?:from above|high angle|bird s eye|overhead view)\b/],
  ['from_below', /\b(?:from below|low angle|worm s eye|upskirt)\b/],
  ['close-up', /\b(?:close up|closeup|headshot|face focus)\b/],
  ['medium_shot', /\b(?:medium shot|mid shot)\b/],
  ['full_body', /\b(?:full body|full shot|whole body)\b/],
  ['open_mouth', /\b(?:open mouth|mouth open|mouth half open|lips parted|parted lips)\b/],
  ['closed_mouth', /\b(?:closed mouth|mouth closed|lips closed)\b/],
];

const HAND_ACTION_TAG_SET = new Set([
  'skirt_hold', 'skirt_tug', 'dress_tug', 'holding_skirt', 'clutched_skirt', 'adjusting_skirt', 'skirt_lift', 'skirt_flip',
  'shirt_tug', 'clothes_tug', 'bra_lift', 'shirt_lift', 'shirt_pull', 'clothes_pull', 'pantyhose_pull', 'panty_pull', 'pantyhose_pulling',
  'adjusting_legwear', 'putting_on_legwear', 'adjusting_bra', 'unzipping', 'untying',
  'nipple_tweak', 'nipple_pull', 'fingering', 'handjob', 'double_handjob', 'spanking', 'slapping', 'groping',
  'covering_mouth', 'hand_over_mouth', 'finger_to_mouth', 'hand_on_cheek', 'hand_on_chin',
  'wiping_tears', 'wiping_tears_with_hand', 'rubbing_eyes', 'covering_face', 'facepalm', 'steepled_fingers', 'hair_tuck_behind_ear',
  'holding_shoes', 'holding_pillow', 'holding_phone', 'holding_umbrella', 'arm_hug', 'kabedon',
]);

const OCCUPIED_HANDS_PATTERN = /\b(?:one hand\b[\s\S]{0,80}\bother hand|both hands|two hands|hands behind|hands on|hands gripping|hands resting|hands clasped|bound wrists|handcuffs|holding|gripping|grips|grasping|clenching|cups\b|scrolling|propped on|carrying|pouring|wiping|typing|writing|pinching|lifting\b[\s\S]{0,30}\bhand)\b/;

function extractPromptConflictKeys(promptText) {
  const keys = new Set();
  for (const [key, pattern] of PROMPT_CONFLICT_PATTERNS) {
    if (pattern.test(promptText)) keys.add(normalizeTagKey(key));
  }
  return keys;
}

function isHandActionTag(tagKey) {
  return HAND_ACTION_TAG_SET.has(tagKey) || /^(?:holding|adjusting|wiping|covering)_/.test(tagKey);
}

function normalizeForMatch(value) {
  return String(value || '')
    .toLowerCase()
    .replace(/_/g, ' ')
    .replace(/[^a-z0-9\u3400-\u9fff]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function normalizeTagKey(value) {
  return normalizeForMatch(value).replace(/\s+/g, '_');
}

function hasNegatedEnglishPrefix(paddedText, matchStart) {
  const prefix = paddedText.slice(Math.max(0, matchStart - 48), matchStart + 1);
  return ENGLISH_NEGATION_PREFIX_RE.test(prefix);
}

function hasNegatedHanPrefix(text, matchIndex) {
  const rawPrefix = text.slice(Math.max(0, matchIndex - 14), matchIndex);
  const parts = rawPrefix.split(HAN_CLAUSE_BREAK_RE);
  const clauseTail = parts[parts.length - 1] || '';
  return HAN_NEGATION_PREFIX_RE.test(clauseTail);
}

function phraseInPrompt(promptText, phrase) {
  const normalized = normalizeForMatch(phrase);
  if (!normalized) return false;
  if (/[\p{Script=Han}]/u.test(normalized)) {
    let searchFrom = 0;
    while (searchFrom <= promptText.length - normalized.length) {
      const idx = promptText.indexOf(normalized, searchFrom);
      if (idx < 0) return false;
      if (!hasNegatedHanPrefix(promptText, idx)) return true;
      searchFrom = idx + 1;
    }
    return false;
  }
  const padded = ` ${promptText} `;
  const needle = ` ${normalized} `;
  let searchFrom = 0;
  while (searchFrom <= padded.length - needle.length) {
    const idx = padded.indexOf(needle, searchFrom);
    if (idx < 0) return false;
    if (!hasNegatedEnglishPrefix(padded, idx)) return true;
    searchFrom = idx + 1;
  }
  return false;
}

function chineseHanBigrams(text) {
  const words = String(text || '').match(/[\u3400-\u9fff]+/g) || [];
  const grams = new Set();
  for (const word of words) {
    if (word.length === 1) grams.add(word);
    for (let index = 0; index < word.length - 1; index += 1) {
      grams.add(word.slice(index, index + 2));
    }
  }
  return [...grams];
}

function hasPositiveHanGram(gram, labelText, matchText) {
  let searchFrom = 0;
  while (searchFrom <= matchText.length - gram.length) {
    const idx = matchText.indexOf(gram, searchFrom);
    if (idx < 0) return false;
    let negated = hasNegatedHanPrefix(matchText, idx);
    if (!negated && labelText) {
      const labelPos = labelText.indexOf(gram);
      if (labelPos > 0 && idx >= labelPos) {
        const expectedLead = labelText.slice(0, labelPos);
        if (matchText.slice(idx - labelPos, idx) === expectedLead) {
          negated = hasNegatedHanPrefix(matchText, idx - labelPos);
        }
      }
    }
    if (!negated) return true;
    searchFrom = idx + 1;
  }
  return false;
}

// 中文不像英文可以用空格分词；用保守的 Han bigram 重叠容忍“地雷女/地雷系”这类近义措辞。
// 短 query 往往只与 label 共享一个 2 字词（如「初音未来口交」×「蹲姿口交」只共享「口交」），
// 单 gram 命中给中间分而不是一票否决，否则带注解/修饰的 label 永远无法被选为可执行 tag。
function scoreChineseLabelOverlap(labelText, matchText) {
  if (!/[\p{Script=Han}]/u.test(labelText || '') || !/[\p{Script=Han}]/u.test(matchText || '')) return 0;
  const labelGrams = chineseHanBigrams(labelText);
  if (labelGrams.length === 0) return 0;
  const normalizedHanLabel = String(labelText || '').replace(/[^\u3400-\u9fff]+/g, '');
  const matched = labelGrams.filter(gram => hasPositiveHanGram(gram, normalizedHanLabel, matchText)).length;
  if (matched === 0) return 0;
  if (matched === labelGrams.length) return 16;
  if (matched / labelGrams.length >= 0.5) return 14;
  return 10;
}

function scoreExecutableTag(promptText, entry) {
  const tag = String(entry?.tag || '').trim();
  if (!tag) return 0;
  const normalizedTag = normalizeForMatch(tag);
  if (!normalizedTag) return 0;

  let score = 0;
  if (phraseInPrompt(promptText, normalizedTag)) score = 20;
  const label = normalizeForMatch(entry?.label);
  if (label && phraseInPrompt(promptText, label)) score = Math.max(score, 20);

  const key = normalizeTagKey(tag);
  for (const alias of TAG_ALIASES.get(key) || []) {
    if (phraseInPrompt(promptText, alias)) score = Math.max(score, 16);
  }

  if (score === 0) {
    score = scoreChineseLabelOverlap(label, promptText);
  }

  return score;
}

function exactPromptSegments(prompt) {
  return new Set(String(prompt || '')
    .split(/[,;\n]+/)
    .map(normalizeTagKey)
    .filter(Boolean));
}

function isTagAlreadyInPrompt(promptText, existingSegments, candidate) {
  if (existingSegments.has(candidate.key)) return true;
  if (phraseInPrompt(promptText, candidate.tag)) return true;
  for (const alias of TAG_ALIASES.get(candidate.key) || []) {
    if (!/[\p{Script=Han}]/u.test(alias) && phraseInPrompt(promptText, alias)) return true;
  }
  return false;
}

function selectExecutableTags(prompt, items, ragQuery = '') {
  const promptText = normalizeForMatch(prompt);
  const ragQueryText = normalizeForMatch(ragQuery);
  const matchText = [promptText, ragQueryText].filter(Boolean).join('\n');
  const existingSegments = exactPromptSegments(prompt);
  const promptConflicts = extractPromptConflictKeys(promptText);
  const handsOccupied = OCCUPIED_HANDS_PATTERN.test(promptText);
  const conflictGroupHits = CONFLICT_GROUPS
    .map(group => group.map(normalizeTagKey))
    .filter(keys => keys.some(key => promptConflicts.has(key)))
    .flat();
  const blockedKeys = new Set(conflictGroupHits);
  const candidates = [];

  for (const item of items) {
    for (const entry of item.executableTags || []) {
      const tag = String(entry?.tag || '').trim();
      const key = normalizeTagKey(tag);
      if (STANDALONE_COUNT_TAGS.has(key)) continue;
      if (String(item.id || '').startsWith('ipk.lib.')) {
        if (blockedKeys.has(key)) continue;
        if (handsOccupied && isHandActionTag(key) && !phraseInPrompt(promptText, tag)) continue;
      }
      const score = scoreExecutableTag(matchText, entry);
      if (score === 0) continue;
      if (String(item.id || '').startsWith('ipk.lib.') && score < LIB_TAG_MIN_SCORE) continue;
      candidates.push({
        tag,
        key,
        category: item.category,
        knowledgeId: item.id,
        score,
        priority: Number(item.priority || 0),
        reason: entry?.label ? `matched:${entry.label}` : 'matched:tag',
      });
    }
  }

  candidates.sort((a, b) => b.score - a.score || b.priority - a.priority || a.tag.length - b.tag.length);
  const selected = [];
  const seen = new Set();
  const categoryCounts = new Map();
  for (const candidate of candidates) {
    if (!candidate.key || seen.has(candidate.key) || isTagAlreadyInPrompt(promptText, existingSegments, candidate)) continue;
    const count = categoryCounts.get(candidate.category) || 0;
    const limit = CATEGORY_LIMITS.get(candidate.category) || DEFAULT_CATEGORY_LIMIT;
    if (count >= limit) continue;
    selected.push(candidate);
    seen.add(candidate.key);
    categoryCounts.set(candidate.category, count + 1);
  }
  return selected;
}

function addRuleTag(selected, tag, knowledgeId, category, reason, promptText) {
  if (phraseInPrompt(promptText, tag)) return;
  const key = normalizeTagKey(tag);
  const existing = selected.find(item => item.key === key);
  if (existing) {
    existing.score = Math.max(existing.score, 100);
    existing.reason = reason;
    existing.knowledgeId = knowledgeId;
    return;
  }
  selected.push({ tag, key, category, knowledgeId, score: 100, priority: 100, reason });
}

function removeSelectedTags(selected, keys, knowledgeId, reason, removedTags) {
  const removeKeys = new Set(keys.map(normalizeTagKey));
  for (let index = selected.length - 1; index >= 0; index--) {
    if (!removeKeys.has(selected[index].key)) continue;
    removedTags.push({ tag: selected[index].tag, knowledgeId, reason });
    selected.splice(index, 1);
  }
}

function applyKnowledgeRules(prompt, items, selected, ragQuery = '') {
  const promptText = normalizeForMatch(prompt);
  const ragQueryText = normalizeForMatch(ragQuery);
  const matchText = [promptText, ragQueryText].filter(Boolean).join('\n');
  const knowledgeIds = new Set(items.map(item => item.id));
  const removedTags = [];
  const removedPhrases = [];
  const appliedRules = [];

  if (knowledgeIds.has('ipk.gaze.sleep') && /\b(sleep|sleeping|asleep|unconscious|nap|napping)\b/.test(matchText)) {
    addRuleTag(selected, 'closed_eyes', 'ipk.gaze.sleep', 'gaze', 'sleep requires closed eyes', promptText);
    removeSelectedTags(selected, ['looking_at_viewer', 'direct_eye_contact', 'open_eyes'], 'ipk.gaze.sleep', 'conflicts with sleeping', removedTags);
    removedPhrases.push(/\blooking at (?:the )?viewer\b/gi, /\bdirect eye contact\b/gi, /\beye contact\b/gi);
    appliedRules.push('ipk.gaze.sleep');
  }

  if (knowledgeIds.has('ipk.camera.closeup') && /\b(close up|closeup|headshot|face focus)\b/.test(matchText)) {
    addRuleTag(selected, 'close-up', 'ipk.camera.closeup', 'camera', 'explicit close-up framing', promptText);
    removeSelectedTags(selected, ['full_body', 'wide_shot'], 'ipk.camera.closeup', 'conflicts with close-up', removedTags);
    removedPhrases.push(/\bfull body\b/gi, /\bwide shot\b/gi);
    appliedRules.push('ipk.camera.closeup');
  } else if (knowledgeIds.has('ipk.camera.fullbody') && /\b(full body|whole body)\b/.test(matchText)) {
    addRuleTag(selected, 'full_body', 'ipk.camera.fullbody', 'camera', 'explicit full-body framing', promptText);
    removeSelectedTags(selected, ['close-up', 'close_up', 'headshot'], 'ipk.camera.fullbody', 'conflicts with full body', removedTags);
    removedPhrases.push(/\bclose[ -]?up\b/gi, /\bheadshot\b/gi);
    appliedRules.push('ipk.camera.fullbody');
  }

  if (knowledgeIds.has('ipk.gaze.away') && /\b(from behind|back view|facing away)\b/.test(matchText) && !/\bover shoulder\b/.test(matchText)) {
    removeSelectedTags(selected, ['looking_at_viewer'], 'ipk.gaze.away', 'conflicts with facing away', removedTags);
    removedPhrases.push(/\blooking at (?:the )?viewer\b/gi, /\bdirect eye contact\b/gi);
    appliedRules.push('ipk.gaze.away');
  }

  if (knowledgeIds.has('ipk.environment.night') && /\b(night|nighttime|evening)\b/.test(matchText)) {
    addRuleTag(selected, 'night', 'ipk.environment.night', 'environment', 'explicit night scene', promptText);
    removeSelectedTags(selected, ['bright_sunlight', 'daytime'], 'ipk.environment.night', 'conflicts with night', removedTags);
    appliedRules.push('ipk.environment.night');
  }

  if (knowledgeIds.has('ipk.environment.day') && /\b(day|daytime|morning|afternoon)\b/.test(matchText)) {
    removeSelectedTags(selected, ['night', 'moonlight'], 'ipk.environment.day', 'conflicts with daytime', removedTags);
    appliedRules.push('ipk.environment.day');
  }

  return { removedTags, removedPhrases, appliedRules };
}

function resolveSelectedConflicts(selected, removedTags) {
  for (const group of CONFLICT_GROUPS) {
    const keys = new Set(group.map(normalizeTagKey));
    const matches = selected.filter(item => keys.has(item.key)).sort((a, b) => b.score - a.score || b.priority - a.priority);
    if (matches.length <= 1) continue;
    const keep = matches[0];
    for (const item of matches.slice(1)) {
      const index = selected.indexOf(item);
      if (index >= 0) selected.splice(index, 1);
      removedTags.push({ tag: item.tag, knowledgeId: item.knowledgeId, reason: `conflicts with ${keep.tag}` });
    }
  }
}

function cleanOriginalPrompt(prompt, removedPhrases) {
  let cleaned = String(prompt || '').trim();
  for (const pattern of removedPhrases) cleaned = cleaned.replace(pattern, '');
  return cleaned
    .replace(/\s+,/g, ',')
    .replace(/,{2,}/g, ',')
    .replace(/,\s*,/g, ',')
    .replace(/\s{2,}/g, ' ')
    .replace(/^\s*,\s*|\s*,\s*$/g, '')
    .trim();
}

const EXPLICIT_FEMALE_PENIS_RE = /\b(?:futanari|futa|her penis|her erect penis|her flaccid penis|her cock|her dick|her shaft)\b/i;
const PENIS_ANATOMY_RE = /\b(?:penis|penises|erection|cock|dick)\b/i;
const VULVA_ANATOMY_RE = /\b(?:vulva|vagina|vaginal|pussy|clitoris|labia)\b/i;
const FEMALE_SUBJECT_RE = /\b(?:1girl|girl|woman|female|she|her)\b/i;
const MALE_PARTNER_RE = /\b(?:1boy|2boys|3boys|multiple boys|his penis|his erect penis|his cock|his dick|a man|the man|male partner)\b/i;

function filterItemsByAccess(items, access) {
  return (items || []).filter(item => {
    const category = String(item?.category || '');
    if (category === 'adult_futanari_vocabulary') return access.allowAdult && access.allowFutanari;
    if (category.startsWith('adult_')) return access.allowAdult;
    return true;
  });
}

function applyWorldTierFutanariRules(prompt, selected, { worldTier } = {}) {
  if (worldTier !== 3) return;
  const promptText = normalizeForMatch(prompt);
  if (!promptText) return;
  const hasExplicitFemalePenis = EXPLICIT_FEMALE_PENIS_RE.test(promptText);
  const hasPenis = PENIS_ANATOMY_RE.test(promptText);
  const hasVulva = VULVA_ANATOMY_RE.test(promptText);
  const hasFemaleSubject = FEMALE_SUBJECT_RE.test(promptText);
  const hasMalePartner = MALE_PARTNER_RE.test(promptText);
  const needsFutanariAnchor = hasExplicitFemalePenis || (hasPenis && hasFemaleSubject && !hasMalePartner);
  if (!needsFutanariAnchor) return;

  const hasFutanari = phraseInPrompt(promptText, 'futanari');
  const selectedHasFutanari = selected.some(item => /\bfutanari\b/i.test(item.tag));
  if (hasPenis && hasVulva) {
    if (!phraseInPrompt(promptText, 'futanari penis pussy')) {
      addRuleTag(
        selected,
        'futanari, penis, pussy',
        'world.tier3.futanari_dual',
        'adult_futanari_vocabulary',
        'tier 3 world: dual futanari anatomy anchor',
        promptText,
      );
    }
    return;
  }
  if (!hasFutanari && !selectedHasFutanari) {
    addRuleTag(
      selected,
      'futanari',
      'world.tier3.futanari',
      'adult_futanari_vocabulary',
      'tier 3 world: female penis requires explicit futanari tag',
      promptText,
    );
  }
}

export function composeImagePrompt(prompt, items = [], { ragQuery = '', worldTier } = {}) {
  const normalizedTier = worldTier !== undefined ? normalizeWorldTier(worldTier) : null;
  const scopedItems = normalizedTier
    ? filterItemsByAccess(items, resolveKnowledgeAccess(`${prompt || ''}\n${ragQuery || ''}`, { worldTier: normalizedTier }))
    : items;
  const selected = selectExecutableTags(prompt, scopedItems, ragQuery);
  const ruleResult = applyKnowledgeRules(prompt, scopedItems, selected, ragQuery);
  applyWorldTierFutanariRules(prompt, selected, { worldTier: normalizedTier });
  resolveSelectedConflicts(selected, ruleResult.removedTags);
  selected.sort((a, b) => b.score - a.score || b.priority - a.priority);

  const cleanedOriginal = cleanOriginalPrompt(prompt, ruleResult.removedPhrases);
  const selectedTags = selected.map(item => item.tag);
  const promptRefined = [cleanedOriginal, ...selectedTags].filter(Boolean).join(', ');
  return {
    promptRefined: promptRefined || String(prompt || '').trim(),
    selectedTags: selected.map(({ tag, category, knowledgeId, score, reason }) => ({ tag, category, knowledgeId, score, reason })),
    removedTags: ruleResult.removedTags,
    appliedRules: ruleResult.appliedRules,
  };
}

function emptySelection() {
  return { selectedTags: [], removedTags: [], appliedRules: [] };
}

function emptyRetrieval() {
  return { mode: 'none', items: [], knowledgeIds: [], knowledgeVersion: '' };
}

/**
 * 业务侧传入的中文描述优先作为 RAG query；没有中文时回退英文 prompt。
 */
export function resolveImageRagQuery(prompt, ragQuery) {
  const original = String(prompt || '').trim();
  const provided = String(ragQuery || '').trim();
  return /[\p{Script=Han}]/u.test(provided) ? provided : original;
}

export async function prepareImagePrompt(prompt, {
  scene = 'chat',
  ragQuery = '',
  disableRAG = false,
  alreadyPrepared = false,
  skipOptimization = false,
  // 不再落库：检索快照只是诊断留档，全项目无读者（曾占库 68%），需要时从返回值里看即可
  db = null,
  ragTimeoutMs = undefined,
  worldTier = undefined,
} = {}) {
  const sceneAliases = { event: 'events', peek: 'schedule', gifts: 'gift', avatargen: 'avatar', town: 'town' };
  scene = sceneAliases[scene] || scene;
  const original = String(prompt || '').trim();
  if (!original) {
    return { promptOriginal: original, promptRefined: original, ragQuery: original, status: 'empty', scene, retrieval: emptyRetrieval(), selection: emptySelection() };
  }
  if (disableRAG) {
    return { promptOriginal: original, promptRefined: original, ragQuery: original, status: 'rag_disabled', scene, retrieval: { mode: 'rag_disabled', items: [], knowledgeIds: [], knowledgeVersion: '' }, selection: emptySelection() };
  }
  if (alreadyPrepared || skipOptimization) {
    return { promptOriginal: original, promptRefined: original, ragQuery: original, status: 'skipped', scene, retrieval: emptyRetrieval(), selection: emptySelection() };
  }

  const retrievalQuery = resolveImageRagQuery(original, ragQuery);
  const database = db || getDb();
  const effectiveTier = worldTier !== undefined ? normalizeWorldTier(worldTier) : getActiveWorldTier(database);
  const allowFutanari = effectiveTier != null
    ? effectiveTier === 3
    : containsFutanariContent(`${original}\n${ragQuery || ''}`);
  const retrieval = await retrieveImagePromptKnowledge(retrievalQuery, {
    scene,
    db: database,
    timeoutMs: ragTimeoutMs,
    worldTier: effectiveTier,
    allowFutanari,
  });
  const selection = composeImagePrompt(original, retrieval.items, { ragQuery: retrievalQuery, worldTier: effectiveTier });
  const foundTags = selection.selectedTags.map(item => item.tag);
  console.log(`[imagePromptKnowledge] query=${JSON.stringify(retrievalQuery.slice(0, 160))} mode=${retrieval.mode} duration=${retrieval.durationMs}ms tags=${JSON.stringify(foundTags)}`);
  const status = selection.promptRefined === original ? 'fallback' : 'deterministic';
  const result = { promptOriginal: original, ragQuery: retrievalQuery, promptRefined: selection.promptRefined, status, scene, retrieval, selection };
  // 结果只在内存中返回（promptRefined / retrieval 等），不写数据库
  return result;
}

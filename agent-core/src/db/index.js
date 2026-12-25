import Database from 'better-sqlite3';
import { createHash, randomUUID } from 'node:crypto';
import { migrateGameSchema } from './gameSchema.js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { config } from '../config.js';
import { canRestoreStoredLlmProfile, parseStoredLlmProfiles } from '../llm/storedProfiles.js';
import { initSettingsHandle, loadSystemSettings, migrateComfyResolutions } from './settings.js';
import { initWorldRepository, migrateWorldLanguageStyle, migrateWorldContentTier } from './worldRepository.js';
import { migrateLorebooks } from './lorebookRepository.js';
import { migratePresets } from './presetRepository.js';
import { seedAll } from './seedData.js';
import { DEFAULT_EVENT_TYPES } from './seedEventTypes.js';
import { DEFAULT_MOMENT_TOPICS } from './seedTopics.js';
import { DEFAULT_MEDIA_OUTLETS } from './seedMedia.js';
import { IMAGE_PROMPT_KNOWLEDGE, IMAGE_PROMPT_KNOWLEDGE_VERSION } from './imagePromptKnowledgeData.js';
import { migrateTownSchema } from './townSchema.js';
import { createTownActorRegistry } from '../services/town/townActorRegistry.js';
import { migrateTownActionSchema } from './townActionSchema.js';
import { ensureTownDialogueSchema } from './townDialogueSchema.js';
import { migrateTownEconomySchema } from './townEconomySchema.js';
import { migrateTownNpcFunctionsSchema } from './townNpcFunctionsSchema.js';
import { migrateTownNpcEventSchema } from './townNpcEventSchema.js';
import { migrateTownResponsibilitySchema } from './townResponsibilitySchema.js';
import { migrateTownCharacterCapabilitiesSchema } from './townCharacterCapabilitiesSchema.js';
import { migrateTownCharacterProfileSchema } from './townCharacterProfileSchema.js';
import { migrateTownExperienceSchema } from './townExperienceSchema.js';
import { migrateTownServiceOfferSchema } from './townServiceOfferSchema.js';
import { cleanupTownDialogueRequests } from '../services/town/townDialogueRequests.js';
import { migrateTownItemSchema } from './townItemSchema.js';
import { migrateTownItemTemplateSchema } from './townItemTemplateSchema.js';
import { cleanupInterruptedChestItems } from '../services/itemLifecycle.js';
import { migrateWeatherHourlySchema } from './weatherHourlySchema.js';
import { migrateTownBuildingFeatureSchema } from './townBuildingFeatureSchema.js';

import { migrateExpressionStandings, recoverExpressionStandingJobs } from './expressionStandingSchema.js';
import { migrateStandingInteractions } from './standingInteractionSchema.js';
import { migrateCharacterReactionPacksSchema } from './characterReactionPackSchema.js';
import { migrateCharacterDiarySchema, recoverInterruptedDiaries } from './diarySchema.js';
import { migrateMediaAvatarLibrary } from './mediaAvatarSchema.js';
import { migrateMediaFavorites } from './mediaFavorites.js';
import { migrateTtsSchema, recoverSpeechJobs } from './ttsSchema.js';
import { migrateGodSaysSchema } from './godSaysSchema.js';
import { migrateUserParticipation } from './userParticipation.js';
import { migrateCohabitationSchema } from './cohabitationRepository.js';
import { migratePhotoStudioSchema, recoverPhotoStudioFinishes } from './photoStudioSchema.js';
import { migrateGallerySchema } from './gallerySchema.js';
import { migrateWardrobeSchema } from './wardrobeSchema.js';
import { migrateKeepsakeSchema } from './keepsakeSchema.js';
import { migrateBorrowedCameraSchema } from './borrowedCameraSchema.js';
import { migrateLifeTrajectorySchema } from './lifeTrajectorySchema.js';
import { migrateMeetupSchema } from './meetupSchema.js';

export const DEFAULT_EMOJI_KEYS = [
  '开心', '难过', '哭', '生气', '哈哈大笑', '卖萌', '晕倒',
  '害羞', '惊讶', '委屈', '得意', '比心',
  '无语', '嫌弃', '心虚',
];

let db;
const __dirname = path.dirname(fileURLToPath(import.meta.url));

export function getDb() {
  if (!db) {
    const dbDir = path.dirname(config.dbPath);
    if (!fs.existsSync(dbDir)) {
      fs.mkdirSync(dbDir, { recursive: true });
    }

    db = new Database(config.dbPath);
    db.pragma('journal_mode = WAL');
    db.pragma('foreign_keys = ON');
    try {
      initSchema(db);
      cleanupOrphanedInFlight(db);
    } catch (error) {
      db.close();
      db = undefined;
      throw error;
    }
  }
  return db;
}

// ── 启动清理：进程中断后，"生成中/处理中" 状态永远不会被完成，统一回收 ──
// moment_posts、mailbox_letters 自带启动自愈逻辑，不在此重复处理
function cleanupOrphanedInFlight(database) {
  database.prepare("UPDATE wardrobe_candidates SET status='failed', stage='failed', error='服务重启，上身预览已中断，请重新预览', finished_at=datetime('now') WHERE status='running'").run();
  recoverPhotoStudioFinishes(database);
  database.prepare("UPDATE photo_studio_jobs SET status = 'failed', stage = 'failed', error = '服务重启导致拍摄中断，请重新拍摄', finished_at = datetime('now') WHERE status = 'running'").run();
  recoverInterruptedDiaries(database);
  recoverSpeechJobs(database);
  recoverExpressionStandingJobs(database);
  cleanupTownDialogueRequests(database);
  const tasks = [
    // 表名, 中断状态, 回收为（interrupted 后可重新生成的状态）
    ['character_emojis', `status = 'generating'`, `status = 'failed', error_message = '服务重启导致生成中断，请重新生成'`],
    ['image_tasks', `status IN ('pending','running')`, `status = 'failed', error_message = '服务重启导致任务中断', finished_at = datetime('now')`],
    ['reply_queue', `status = 'processing'`, `status = 'waiting'`],
    ['character_dreams', `status = 'generating'`, `status = 'failed'`],
    ['town_npc_service_sessions', `status = 'generating'`, `status = 'failed'`],
  ];
  for (const [table, where, set] of tasks) {
    try {
      const result = database.prepare(`UPDATE ${table} SET ${set} WHERE ${where}`).run();
      if (result.changes > 0) {
        console.log(`[db] 启动清理: ${table} ${result.changes} 条中断状态已回收`);
      }
    } catch (err) {
      console.warn(`[db] 启动清理 ${table} 失败:`, err.message);
    }
  }

  // 中断的宝箱生成任务由后台重备，已就绪的库存与已开启的宝箱继续保留。
  try {
    const interruptedItems = cleanupInterruptedChestItems(database);
    if (interruptedItems > 0) {
      console.log(`[db] 启动清理: backpack_items ${interruptedItems} 条中断生成任务已清理`);
    }
  } catch (err) {
    console.warn(`[db] 启动清理 backpack_items 失败:`, err.message);
  }
}

function initSchema(db) {
  migrateGallerySchema(db);
  db.exec(`
    -- 原始完整消息表（LLM 上下文用，不拆分）
    CREATE TABLE IF NOT EXISTS raw_messages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      conversation_id TEXT NOT NULL,
      role TEXT NOT NULL CHECK(role IN ('user','assistant','system')),
      content TEXT NOT NULL,
      prompt TEXT,
      client_msg_id TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    -- 分句展示消息表（前端用，每个气泡一条）
    CREATE TABLE IF NOT EXISTS messages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      conversation_id TEXT NOT NULL,
      raw_id INTEGER REFERENCES raw_messages(id),
      role TEXT NOT NULL CHECK(role IN ('user','assistant','system')),
      content TEXT NOT NULL,
      images TEXT,
      seq INTEGER DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );


    -- MaiBot 桥接：最新一份记忆整理（覆盖式，供 MaiBot 主聊天流注入）
    CREATE TABLE IF NOT EXISTS maibot_latest_memory (
      session_id TEXT PRIMARY KEY,
      content TEXT NOT NULL,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    -- 记忆碎片表（事实/偏好/情绪）
    CREATE TABLE IF NOT EXISTS memory_fragments (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      conversation_id TEXT,
      source_msg_id INTEGER REFERENCES messages(id),
      source_raw_start_id INTEGER,
      source_raw_end_id INTEGER,
      fragment_type TEXT NOT NULL CHECK(fragment_type IN ('fact','preference','emotion')),
      content TEXT NOT NULL,
      entities TEXT DEFAULT '[]',
      chroma_id TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    -- 滚动摘要表
    CREATE TABLE IF NOT EXISTS rolling_summaries (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      conversation_id TEXT NOT NULL,
      start_msg_id INTEGER NOT NULL,
      end_msg_id INTEGER NOT NULL,
      summary TEXT NOT NULL,
      checkpoint_version INTEGER NOT NULL DEFAULT 1,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );


    -- 情绪快照表（每 conversation 仅保留最新一条）
    CREATE TABLE IF NOT EXISTS emotion_snapshots (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      conversation_id TEXT NOT NULL UNIQUE,
      after_msg_id INTEGER REFERENCES messages(id),
      valence REAL NOT NULL DEFAULT 0.5,
      arousal REAL NOT NULL DEFAULT 0.5,
      dominance REAL NOT NULL DEFAULT 0.5,
      mood_valence REAL DEFAULT 0.5,
      mood_arousal REAL DEFAULT 0.5,
      mood_dominance REAL DEFAULT 0.5,
      dominant_emotion TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    -- 生图任务表
    CREATE TABLE IF NOT EXISTS private_chat_image_turns (
      user_raw_id INTEGER PRIMARY KEY, conversation_id TEXT NOT NULL, scene TEXT NOT NULL,
      task_id INTEGER NOT NULL, raw_id INTEGER NOT NULL, message_id INTEGER NOT NULL, snapshot_json TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS proactive_image_turns (
      raw_id INTEGER PRIMARY KEY, conversation_id TEXT NOT NULL, scene TEXT NOT NULL,
      task_id INTEGER NOT NULL UNIQUE, message_id INTEGER NOT NULL, snapshot_json TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_proactive_image_conversation ON proactive_image_turns(conversation_id, raw_id);
    CREATE INDEX IF NOT EXISTS idx_private_image_task ON private_chat_image_turns(task_id);
    CREATE INDEX IF NOT EXISTS idx_private_image_conversation ON private_chat_image_turns(conversation_id, user_raw_id);
    CREATE VIEW IF NOT EXISTS private_image_bindings AS
      SELECT conversation_id, raw_id, message_id, task_id, scene, snapshot_json, user_raw_id FROM private_chat_image_turns
      UNION ALL
      SELECT conversation_id, raw_id, message_id, task_id, scene, snapshot_json, NULL FROM proactive_image_turns;
    CREATE TABLE IF NOT EXISTS private_chat_replies (
      user_raw_id INTEGER PRIMARY KEY REFERENCES raw_messages(id) ON DELETE CASCADE,
      raw_id INTEGER NOT NULL REFERENCES raw_messages(id) ON DELETE CASCADE,
      image_policy TEXT
    );
    CREATE TABLE IF NOT EXISTS private_chat_unread (
      character_id INTEGER PRIMARY KEY REFERENCES characters(id) ON DELETE CASCADE,
      raw_id INTEGER NOT NULL REFERENCES raw_messages(id) ON DELETE CASCADE
    );
    CREATE TABLE IF NOT EXISTS private_chat_guesses (
      character_id INTEGER PRIMARY KEY REFERENCES characters(id) ON DELETE CASCADE,
      source_raw_id INTEGER NOT NULL REFERENCES raw_messages(id) ON DELETE CASCADE,
      local_date TEXT NOT NULL,
      a TEXT NOT NULL,
      b TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS private_chat_tool_calls (
      id INTEGER PRIMARY KEY AUTOINCREMENT, user_raw_id INTEGER NOT NULL, call_id TEXT NOT NULL,
      assistant_json TEXT NOT NULL, arguments_json TEXT NOT NULL, result_json TEXT NOT NULL, task_id INTEGER,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
    CREATE TABLE IF NOT EXISTS image_tasks (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      conversation_id TEXT,
      source_msg_id INTEGER REFERENCES messages(id),
      prompt_original TEXT NOT NULL,
      prompt_refined TEXT,
      style TEXT,
      resolution TEXT DEFAULT '1024x1024',
      workflow_template TEXT,
      comfyui_prompt_id TEXT,
      status TEXT DEFAULT 'pending' CHECK(status IN ('pending','running','done','failed')),
      output_paths TEXT DEFAULT '[]',
      error_message TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      finished_at DATETIME
    );


    -- 生图提示词知识库（独立于聊天记忆，仅供生图 prompt 生产链检索）
    CREATE TABLE IF NOT EXISTS image_prompt_knowledge (
      knowledge_id TEXT PRIMARY KEY,
      category TEXT NOT NULL,
      title TEXT NOT NULL,
      search_terms TEXT NOT NULL DEFAULT '',
      content TEXT NOT NULL,
      executable_tags TEXT NOT NULL DEFAULT '[]',
      scenes TEXT NOT NULL DEFAULT '[]',
      is_default INTEGER NOT NULL DEFAULT 0,
      priority INTEGER NOT NULL DEFAULT 0,
      version TEXT NOT NULL,
      is_active INTEGER NOT NULL DEFAULT 1,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    -- 全局规则表（追加到每个角色的 system prompt 末尾）
    CREATE TABLE IF NOT EXISTS global_rules (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      rule_key TEXT NOT NULL UNIQUE,
      rule_content TEXT NOT NULL,
      is_active INTEGER DEFAULT 1,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    -- 系统设置表（画师串/分辨率/功能开关，替代 .env 中的对应字段）
    CREATE TABLE IF NOT EXISTS system_settings (
      setting_key TEXT PRIMARY KEY,
      setting_value TEXT NOT NULL,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    -- 朋友圈帖子表
    CREATE TABLE IF NOT EXISTS moment_posts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      character_id INTEGER REFERENCES characters(id) ON DELETE CASCADE,  -- 入住角色作者；镇民作者时为 NULL（二选一，见下方 CHECK）
      npc_id INTEGER REFERENCES town_npcs(id) ON DELETE CASCADE,         -- 镇民作者；角色作者时为 NULL
      content TEXT NOT NULL,
      images TEXT DEFAULT '[]',
      prompt TEXT,
      style TEXT,
      resolution TEXT DEFAULT '1536x1152',
      status TEXT DEFAULT 'pending' CHECK(status IN ('pending','generating','done','failed')),
      error_message TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      -- 作者三选一：角色 / 镇民 / 用户（用户发帖时两者均为 NULL，见 migrateMomentPostUserAuthors）
      CHECK (character_id IS NULL OR npc_id IS NULL)
    );

    -- 朋友圈评论表
    CREATE TABLE IF NOT EXISTS moment_comments (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      post_id INTEGER NOT NULL REFERENCES moment_posts(id) ON DELETE CASCADE,
      author_type TEXT NOT NULL CHECK(author_type IN ('user','character')),
      author_id INTEGER,
      content TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    -- 朋友圈点赞表（单用户：每个帖子最多一个赞，UNIQUE 约束 + toggle）
    CREATE TABLE IF NOT EXISTS moment_likes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      post_id INTEGER NOT NULL REFERENCES moment_posts(id) ON DELETE CASCADE,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      UNIQUE(post_id)
    );

    -- 朋友圈未读计数已迁移为时序方案（last_moments_seen_at）
    -- moment_unread 表如有残留，由下方 migrateMomentUnreadToTimestamp() 清理

    -- 用户关系表（用户 → 角色，用户为单例无 user_id，每个角色唯一一条）
    CREATE TABLE IF NOT EXISTS user_relationships (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      character_id INTEGER NOT NULL REFERENCES characters(id) ON DELETE CASCADE,
      relationship_text TEXT NOT NULL DEFAULT '',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      UNIQUE(character_id)
    );

    -- 用户画像表（角色视角下的用户特征，AI 自动从对话中提取）
    -- trait_type: appearance(外貌) / personality(性格) / preference(偏好)
    CREATE TABLE IF NOT EXISTS user_portraits (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      character_id INTEGER NOT NULL REFERENCES characters(id) ON DELETE CASCADE,
      trait_type TEXT NOT NULL CHECK(trait_type IN ('appearance','personality','preference')),
      content TEXT NOT NULL,
      confidence REAL DEFAULT 0.5,
      source_msg_id INTEGER REFERENCES messages(id),
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      UNIQUE(character_id, trait_type, content)
    );

    -- 世界观收藏表（多套设定，可切换激活）
    CREATE TABLE IF NOT EXISTS world_settings (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      content TEXT NOT NULL DEFAULT '',
      is_active INTEGER DEFAULT 0,
      sort_order INTEGER DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    -- 角色关系表（有向：from → to，关系文本存储在 relationship_text 中）
    CREATE TABLE IF NOT EXISTS character_relationships (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      from_character_id INTEGER NOT NULL REFERENCES characters(id) ON DELETE CASCADE,
      to_character_id INTEGER NOT NULL REFERENCES characters(id) ON DELETE CASCADE,
      relationship_text TEXT NOT NULL DEFAULT '',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      UNIQUE(from_character_id, to_character_id)
    );

    -- 角色配置表
    CREATE TABLE IF NOT EXISTS characters (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL UNIQUE,
      display_name TEXT NOT NULL,
      translated_names TEXT NOT NULL DEFAULT '{}',
      base_prompt TEXT NOT NULL,
      avatar_path TEXT,
      standing_url TEXT,
      emotion_baseline TEXT NOT NULL DEFAULT '{"valence":0.5,"arousal":0.5,"dominance":0.5}',
      moments_disabled INTEGER DEFAULT 0,
      short_prompt TEXT,
      artist_override TEXT,
      handwriting_font TEXT DEFAULT '',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

      -- 表情包配置单（一个角色可建多张，聊天只使用启用中的那张；启用互斥由服务层在事务里保证。
      -- 删除配置单仅删数据库行，不清理磁盘图片文件，历史消息贴图不受影响）
      CREATE TABLE IF NOT EXISTS emoji_sets (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        character_id INTEGER NOT NULL REFERENCES characters(id) ON DELETE CASCADE,
        name TEXT NOT NULL,
        is_active INTEGER NOT NULL DEFAULT 0,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      );
      CREATE INDEX IF NOT EXISTS idx_emoji_sets_char ON emoji_sets(character_id);

      -- 角色表情包表（每张配置单每种表情一条，prompt 生成与图片生成分离）
      CREATE TABLE IF NOT EXISTS character_emojis (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        character_id INTEGER NOT NULL REFERENCES characters(id) ON DELETE CASCADE,
        set_id INTEGER NOT NULL REFERENCES emoji_sets(id) ON DELETE CASCADE,
        emoji_key TEXT NOT NULL,
        prompt TEXT NOT NULL DEFAULT '',
        image_path TEXT,
        style TEXT,
        status TEXT NOT NULL DEFAULT 'pending'
          CHECK(status IN ('pending','prompt_ready','generating','done','failed')),
        error_message TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        UNIQUE(set_id, emoji_key)
      );

      -- 表情类别表（可编辑的 15 个默认类别，按 sort_order 排序）
      CREATE TABLE IF NOT EXISTS emoji_categories (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        emoji_key TEXT NOT NULL UNIQUE,
        sort_order INTEGER NOT NULL DEFAULT 0,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      );

    -- 角色专属外观/形态/装甲/衣服（每个角色可定义多套，同时只启用一套，启用互斥由服务层保证）。
    -- expires_at：道具变身卡写入的临时形态到期时间（空 = 永久），由 getActiveOutfits 惰性过滤
    CREATE TABLE IF NOT EXISTS character_outfits (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      character_id INTEGER NOT NULL REFERENCES characters(id) ON DELETE CASCADE,
      name TEXT NOT NULL,
      description TEXT NOT NULL,
      enabled INTEGER NOT NULL DEFAULT 0,
      expires_at DATETIME,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
    CREATE INDEX IF NOT EXISTS idx_character_outfits_char ON character_outfits(character_id);

    -- 场景立绘（工装/私服/居家/睡衣四套形象，供角色详情页左右切换查看）。
    -- 与 character_outfits 的「场景服装」是两回事：服装是**文字描述**（驱动生图），立绘是**已画好的图**。
    -- 刻意分表 —— 角色可以还没配服装就先有立绘，也可以配了服装但某套还没出图，两者解耦。
    -- scene 取值同 services/outfitScene.js 的 OUTFIT_SCENES。
    -- 注意：characters.standing_url 仍是「角色默认形象」，被聊天/朋友圈/群聊等各处引用，本表不动它；
    -- work 槽在读取时以 standing_url 兜底（见 services/characterStanding.js），
    -- 这样「已有的那张立绘」天然就是工装形象，用户不会觉得立绘凭空消失。
    CREATE TABLE IF NOT EXISTS character_standings (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      character_id INTEGER NOT NULL REFERENCES characters(id) ON DELETE CASCADE,
      scene TEXT NOT NULL,
      image_url TEXT,
      prompt_text TEXT,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      UNIQUE(character_id, scene)
    );
    CREATE INDEX IF NOT EXISTS idx_character_standings_char ON character_standings(character_id);

    -- ── 传媒 / 数字媒体（媒体内容页）──────────────────────────────
    -- 一个「媒体」= 一个内容源（论坛 / 报纸 / 匿名职场社区 / 暗网 …），自带一份生成提示词。
    -- 用户可自行增删改；默认种入二相乐园的 5 个媒体。
    -- prompt 存的是该媒体的「角色设定 + 规则 + 写作要求」，生成帖子时原样作为 system 注入。
    CREATE TABLE IF NOT EXISTS media_outlets (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL UNIQUE,
      tagline TEXT NOT NULL DEFAULT '',
      prompt TEXT NOT NULL DEFAULT '',
      icon TEXT NOT NULL DEFAULT '',
      sort_order INTEGER NOT NULL DEFAULT 0,
      enabled INTEGER NOT NULL DEFAULT 1,
      -- 形态：feed=帖子流 / weekly=周刊版式 / poster=海报版式（决定前端用哪套渲染）
      layout TEXT NOT NULL DEFAULT 'feed',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    -- 板块（媒体下的分区，如「攻略 / 八卦 / 招募」）。每个媒体可自定义自己的板块。
    CREATE TABLE IF NOT EXISTS media_boards (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      outlet_id INTEGER NOT NULL REFERENCES media_outlets(id) ON DELETE CASCADE,
      name TEXT NOT NULL,
      desc TEXT NOT NULL DEFAULT '',
      sort_order INTEGER NOT NULL DEFAULT 0,
      UNIQUE(outlet_id, name)
    );
    CREATE INDEX IF NOT EXISTS idx_media_boards_outlet ON media_boards(outlet_id);

    -- 帖子。作者可能是**活跃角色**（author_type='character'，带角色 id 与头像）或匿名 NPC。
    -- 配图沿用《邻舍日报》的做法：文字先落库，image_status='pending' 由后台逐张补。
    CREATE TABLE IF NOT EXISTS media_posts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      outlet_id INTEGER NOT NULL REFERENCES media_outlets(id) ON DELETE CASCADE,
      board_id INTEGER REFERENCES media_boards(id) ON DELETE SET NULL,
      batch_id TEXT,
      title TEXT NOT NULL,
      content TEXT NOT NULL,
      tags_json TEXT,
      author_type TEXT NOT NULL DEFAULT 'anonymous',
      character_id INTEGER,
      author_name TEXT NOT NULL DEFAULT '',
      author_avatar TEXT,
      likes INTEGER NOT NULL DEFAULT 0,
      views INTEGER NOT NULL DEFAULT 0,
      comments_json TEXT,
      image_prompt TEXT,
      image TEXT,
      image_status TEXT NOT NULL DEFAULT 'pending',
      image_error TEXT,
      -- 周刊/海报的结构化正文（feed 形态不用，正文仍在 content）
      payload_json TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
    CREATE INDEX IF NOT EXISTS idx_media_posts_outlet ON media_posts(outlet_id, id DESC);
    CREATE INDEX IF NOT EXISTS idx_media_posts_board ON media_posts(board_id);
    CREATE INDEX IF NOT EXISTS idx_media_posts_img ON media_posts(image_status);

    CREATE TABLE IF NOT EXISTS media_avatars (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      image TEXT NOT NULL,
      enabled INTEGER NOT NULL DEFAULT 1
    );
    CREATE TABLE IF NOT EXISTS media_npc_avatars (
      outlet_id INTEGER NOT NULL REFERENCES media_outlets(id) ON DELETE CASCADE,
      author_name TEXT NOT NULL,
      avatar_id INTEGER NOT NULL REFERENCES media_avatars(id),
      PRIMARY KEY (outlet_id, author_name)
    );

    -- 通用限时服饰（如一套女仆装的 tag 组合）。character_id 为空 = 全员可见的全局服饰；
    -- 指定角色 = 道具系统写入的该角色专属限时服饰。expires_at 为过期时间（空 = 永久生效），
    -- 两者均由 outfitService.getActiveOutfits 惰性过滤。condition_json 预留未来更复杂的注入条件，当前不解析
    CREATE TABLE IF NOT EXISTS global_outfits (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      description TEXT NOT NULL,
      enabled INTEGER NOT NULL DEFAULT 0,
      character_id INTEGER REFERENCES characters(id) ON DELETE CASCADE,
      expires_at DATETIME,
      condition_json TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    -- 背包道具（宝箱开出的道具；status: generating → ready → used；
    -- collected_at 为空 = 待收下，未收下的道具不进背包列表、不可使用）
    CREATE TABLE IF NOT EXISTS backpack_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      effect_key TEXT NOT NULL,
      name TEXT NOT NULL,
      description TEXT NOT NULL,
      rarity TEXT NOT NULL DEFAULT 'common',
      image_url TEXT,
      status TEXT NOT NULL DEFAULT 'generating',
      payload_json TEXT,
      collected_at DATETIME,
      acquired_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      used_at DATETIME
    );
    CREATE INDEX IF NOT EXISTS idx_backpack_items_status ON backpack_items(status);

    -- 每次恢复记录原消费道具和本张卡的补充时间；补充时间不受重启影响。
    CREATE TABLE IF NOT EXISTS item_recoveries (
      source_item_id INTEGER PRIMARY KEY,
      recharge_at INTEGER NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_item_recoveries_recharge_at ON item_recoveries(recharge_at);

    -- 道具生效中的效果（buff 到期失效；变身卡靠 payload 恢复原专属形态）
    CREATE TABLE IF NOT EXISTS item_effects (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      item_id INTEGER NOT NULL REFERENCES backpack_items(id) ON DELETE CASCADE,
      character_id INTEGER REFERENCES characters(id) ON DELETE CASCADE,
      effect_key TEXT NOT NULL,
      payload_json TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      expires_at DATETIME
    );
    CREATE INDEX IF NOT EXISTS idx_item_effects_char ON item_effects(character_id);

    -- 画师串收藏夹
    CREATE TABLE IF NOT EXISTS artist_favorites (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      label TEXT NOT NULL,
      artist TEXT NOT NULL,
      sort_order INTEGER NOT NULL DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    -- 奇遇事件表（每角色同时最多一个活跃事件）
    CREATE TABLE IF NOT EXISTS character_events (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      character_id INTEGER NOT NULL REFERENCES characters(id) ON DELETE CASCADE,
      event_type_key TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'pending'
        CHECK(status IN ('pending','open','engaged','completed','expired','cancelled')),
      title TEXT NOT NULL DEFAULT '',
      description TEXT NOT NULL DEFAULT '',
      image TEXT,
      prompt TEXT,
      style TEXT,
      resolution TEXT DEFAULT '1600x1200',
      choice_a TEXT NOT NULL DEFAULT '',
      choice_b TEXT NOT NULL DEFAULT '',
      choice_c_label TEXT NOT NULL DEFAULT '自由行动',
      current_branch INTEGER DEFAULT 0,
      max_branches INTEGER DEFAULT 3,
      choice_history TEXT DEFAULT '[]',
      summary TEXT DEFAULT '',
      engaged INTEGER DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      expires_at DATETIME NOT NULL,
      last_interaction_at DATETIME,
      half_time_notified INTEGER DEFAULT 0,
      error_message TEXT
    );

    -- 日程模板表（每个角色一条，LLM 生成后缓存）
    CREATE TABLE IF NOT EXISTS schedule_templates (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      character_id INTEGER NOT NULL UNIQUE REFERENCES characters(id) ON DELETE CASCADE,
      schedule_json TEXT NOT NULL DEFAULT '[]',
      generated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      version INTEGER DEFAULT 1
    );

    -- 每日日程实例表（从 template 快照，独立于模板可微调）
    CREATE TABLE IF NOT EXISTS daily_schedules (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      character_id INTEGER NOT NULL REFERENCES characters(id) ON DELETE CASCADE,
      schedule_date TEXT NOT NULL,
      schedule_json TEXT NOT NULL DEFAULT '[]',
      generated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      UNIQUE(character_id, schedule_date)
    );

    -- 待应用日程变更队列（聊天约定的是未来某天时先入队，到那天再合并进当日日程）
    CREATE TABLE IF NOT EXISTS pending_schedule_changes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      character_id INTEGER NOT NULL REFERENCES characters(id) ON DELETE CASCADE,
      target_date TEXT NOT NULL,
      activity_json TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'pending',
      source TEXT NOT NULL DEFAULT 'chat',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    -- 消息回复队列表（延迟回复 + 睡眠合并）
    CREATE TABLE IF NOT EXISTS reply_queue (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      character_id INTEGER NOT NULL REFERENCES characters(id) ON DELETE CASCADE,
      conversation_id TEXT NOT NULL,
      user_raw_msg_id INTEGER NOT NULL,
      user_msg_id INTEGER NOT NULL,
      user_content TEXT NOT NULL,
      client_msg_id TEXT,
      scheduled_reply_at DATETIME NOT NULL,
      status TEXT DEFAULT 'waiting' CHECK(status IN ('waiting','processing','done','cancelled')),
      reply_raw_msg_id INTEGER,
      reply_msg_ids TEXT DEFAULT '[]',
      current_activity TEXT,
      delay_minutes INTEGER NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      processed_at DATETIME
    );

    -- 奇遇事件历史表
    CREATE TABLE IF NOT EXISTS event_history (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      character_id INTEGER NOT NULL REFERENCES characters(id) ON DELETE CASCADE,
      event_type_key TEXT,
      title TEXT NOT NULL DEFAULT '',
      description TEXT NOT NULL DEFAULT '',
      final_image TEXT,
      summary TEXT NOT NULL DEFAULT '',
      conclusion TEXT,
      choice_history TEXT DEFAULT '[]',
      total_branches INTEGER DEFAULT 0,
      engaged INTEGER DEFAULT 0,
      outcome TEXT DEFAULT 'expired' CHECK(outcome IN ('completed','expired','cancelled')),
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      ended_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    -- 梦境表（睡眠会话内共享；talk_schedule 为本次睡眠已排定的梦话时刻 ISO 数组）
    CREATE TABLE IF NOT EXISTS character_dreams (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      character_id INTEGER NOT NULL REFERENCES characters(id) ON DELETE CASCADE,
      dream_type TEXT,
      content TEXT NOT NULL,
      image_prompt TEXT,
      image_path TEXT,
      dream_talks TEXT DEFAULT '[]',
      talk_schedule TEXT DEFAULT '[]',
      talks_emitted INTEGER DEFAULT 0,
      status TEXT DEFAULT 'generating' CHECK(status IN ('generating','ready','failed')),
      sleep_until DATETIME,
      shared_at DATETIME,
      shared_via TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
    CREATE INDEX IF NOT EXISTS idx_dreams_char_created ON character_dreams(character_id, created_at DESC);

    -- 信箱信件表
    CREATE TABLE IF NOT EXISTS mailbox_letters (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      character_id INTEGER NOT NULL REFERENCES characters(id) ON DELETE CASCADE,
      direction TEXT NOT NULL CHECK(direction IN ('user_to_char','char_to_user')),
      title TEXT NOT NULL DEFAULT '',
      content TEXT NOT NULL DEFAULT '',
      reply_content TEXT DEFAULT '',
      content_short TEXT DEFAULT '',
      status TEXT NOT NULL DEFAULT 'pending' CHECK(status IN ('pending','processing','completed','failed')),
      retry_count INTEGER NOT NULL DEFAULT 0,
      reply_at DATETIME,
      paper_path TEXT DEFAULT '',
      portrait_path TEXT DEFAULT '',
      illustration_path TEXT DEFAULT '',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      replied_at DATETIME,
      is_read INTEGER NOT NULL DEFAULT 0,
      auto_read INTEGER NOT NULL DEFAULT 0,
      speech_job_id TEXT DEFAULT ''
    );

    -- 逐小时天气缓存表（仅保留 24 条，weather_time 为 HH:00）
    CREATE TABLE IF NOT EXISTS weather_hourly (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      weather_time TEXT NOT NULL UNIQUE,
      weather_text TEXT NOT NULL,
      temperature TEXT NOT NULL,
      wind_speed TEXT DEFAULT '',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    -- 群聊表（conversation_id = 'group_' || id，消息复用 raw_messages/messages 双表）
    CREATE TABLE IF NOT EXISTS group_chats (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      topic TEXT DEFAULT '',
      avatar_path TEXT,
      created_by TEXT NOT NULL DEFAULT 'user' CHECK(created_by IN ('user','character')),
      creator_character_id INTEGER REFERENCES characters(id) ON DELETE SET NULL,
      idle_enabled INTEGER DEFAULT 1,
      next_idle_at DATETIME,
      idle_budget INTEGER DEFAULT 2,
      idle_budget_date TEXT,
      idle_budget_used INTEGER DEFAULT 0,
      last_message_at DATETIME,
      last_seen_at DATETIME,
      last_seen_message_id INTEGER NOT NULL DEFAULT 0,
      rag_last_extracted_raw_id INTEGER DEFAULT 0,
      rag_user_rounds_pending INTEGER DEFAULT 0,
      -- 《邻舍日报》群聊注入记账：newspaper_paper_id 是已计数的报纸 id（换期即重置），
      -- newspaper_rounds_used 是该群对本期报纸已注入的轮数（限额见 newspaperService.GROUP_INJECT_ROUNDS）
      newspaper_paper_id INTEGER,
      newspaper_rounds_used INTEGER DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    -- 群成员表
    CREATE TABLE IF NOT EXISTS group_members (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      group_id INTEGER NOT NULL REFERENCES group_chats(id) ON DELETE CASCADE,
      character_id INTEGER NOT NULL REFERENCES characters(id) ON DELETE CASCADE,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      UNIQUE(group_id, character_id)
    );

    -- 奇遇事件类型库（系统 default + 用户自定义 custom）
    CREATE TABLE IF NOT EXISTS event_types (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      key TEXT NOT NULL UNIQUE,
      name TEXT NOT NULL,
      duration_min INTEGER NOT NULL DEFAULT 20,
      urgency INTEGER NOT NULL DEFAULT 1,
      fun_from TEXT NOT NULL DEFAULT '[]',
      desc TEXT NOT NULL DEFAULT '',
      source TEXT NOT NULL DEFAULT 'default' CHECK(source IN ('default','custom')),
      is_active INTEGER NOT NULL DEFAULT 1,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    -- 朋友圈话题库（系统 default + 用户自定义 custom）
    CREATE TABLE IF NOT EXISTS moment_topics (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL UNIQUE,
      desc TEXT NOT NULL DEFAULT '',
      source TEXT NOT NULL DEFAULT 'default' CHECK(source IN ('default','custom')),
      is_active INTEGER NOT NULL DEFAULT 1,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    -- ── AI 小镇（世界页 v2）：瓦片地图 / 素材库 / 轻量 NPC / POI / 相遇对话 ──
    CREATE TABLE IF NOT EXISTS town_maps (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      image_path TEXT,                   -- v1 遗留：整图插画（v2 弃用，保留列兼容旧库）
      grid_cols INTEGER NOT NULL,
      grid_rows INTEGER NOT NULL,
      walk_grid TEXT NOT NULL DEFAULT '[]',  -- v1 遗留：已废弃，可走性由 layers_json 运行时计算
      layers_json TEXT,                  -- v2：{ground,road,objects,blockOverride} 图层数据
      tile_size INTEGER DEFAULT 32,      -- 世界像素/格（1x 缩放下）
      world_setting_id INTEGER,          -- 初始化用的世界观
      version INTEGER DEFAULT 1,         -- 编辑保存版本号（SSE 通知其他端重载）
      status TEXT NOT NULL DEFAULT 'ready',  -- ready | archived（多地图：出行目录只列 ready）
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    -- 像素素材库（ComfyUI 生成 → 抠白/像素化 → data/town/assets/）
    CREATE TABLE IF NOT EXISTS town_assets (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      kind TEXT NOT NULL,          -- ground | road | building | prop | npc | player
      key TEXT,                    -- grass_01 / residential / npc_3_down / char_12_right / player_down
      name TEXT NOT NULL,          -- 显示名（青草地 / 普通居民楼）
      image_path TEXT NOT NULL,    -- /town-assets/xxx.png
      meta_json TEXT DEFAULT '{}', -- footprint{w,h}/blocking/doorOffset/cellW,cellH/direction/reusable/maxInstances/styleTags/pixelSize
      source_prompt TEXT DEFAULT '',
      world_setting_id INTEGER,
      status TEXT DEFAULT 'pending',  -- pending | ready | failed
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
    CREATE INDEX IF NOT EXISTS idx_town_assets_kind ON town_assets(kind, status);

    -- 生活配置只引用本图的地点、道具和居民。移动/重绘素材不重建生活进度。
    CREATE TABLE IF NOT EXISTS town_behavior_plans (
      map_id INTEGER PRIMARY KEY REFERENCES town_maps(id) ON DELETE CASCADE,
      revision INTEGER NOT NULL,
      source_hash TEXT NOT NULL,
      plan_json TEXT NOT NULL,
      updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    -- 地图级的生活扩展。旧档保留原需求、关系与复式账本，在启用新版规则后才补充状态。
    CREATE TABLE IF NOT EXISTS town_world_needs (
      world_id TEXT NOT NULL, world_epoch INTEGER NOT NULL, map_id INTEGER NOT NULL REFERENCES town_maps(id) ON DELETE CASCADE,
      actor_id TEXT NOT NULL, group_key TEXT NOT NULL, value REAL NOT NULL CHECK(value BETWEEN 0 AND 100),
      settled_at INTEGER, PRIMARY KEY(world_id,world_epoch,map_id,actor_id,group_key)
    );
    CREATE TABLE IF NOT EXISTS town_social_ties (
      world_id TEXT NOT NULL, world_epoch INTEGER NOT NULL, map_id INTEGER NOT NULL REFERENCES town_maps(id) ON DELETE CASCADE,
      actor_id TEXT NOT NULL, peer_id TEXT NOT NULL, rivalry INTEGER NOT NULL DEFAULT 0 CHECK(rivalry BETWEEN 0 AND 100),
      jealousy INTEGER NOT NULL DEFAULT 0 CHECK(jealousy BETWEEN 0 AND 100),
      last_met INTEGER NOT NULL, last_decay INTEGER NOT NULL, note TEXT NOT NULL,
      PRIMARY KEY(world_id,world_epoch,map_id,actor_id,peer_id), CHECK(actor_id<>peer_id)
    );
    -- 职业／同住／收支习惯是每个居民在这一张地图上的经历，独立于角色卡和岗位权限。
    CREATE TABLE IF NOT EXISTS town_life_paths (
      world_id TEXT NOT NULL, world_epoch INTEGER NOT NULL, map_id INTEGER NOT NULL REFERENCES town_maps(id) ON DELETE CASCADE,
      actor_id TEXT NOT NULL, progress_json TEXT NOT NULL,
      PRIMARY KEY(world_id,world_epoch,map_id,actor_id)
    );
    -- 店铺沿用原地点和经营账户，只记本镇居民生意的兴衰与主理人。
    CREATE TABLE IF NOT EXISTS town_trade_paths (
      world_id TEXT NOT NULL, world_epoch INTEGER NOT NULL, map_id INTEGER NOT NULL REFERENCES town_maps(id) ON DELETE CASCADE,
      venue_key TEXT NOT NULL, progress_json TEXT NOT NULL,
      PRIMARY KEY(world_id,world_epoch,map_id,venue_key)
    );
    -- 个人经历保留在本图。过往档案仅供回忆，当前模拟才可转述和报喜。
    CREATE TABLE IF NOT EXISTS town_player_memories (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      world_id TEXT NOT NULL, world_epoch INTEGER NOT NULL, map_id INTEGER NOT NULL REFERENCES town_maps(id) ON DELETE CASCADE,
      player_id TEXT NOT NULL, actor_id TEXT NOT NULL, source TEXT NOT NULL,
      topic TEXT NOT NULL, action TEXT NOT NULL, line TEXT NOT NULL, occurred_at INTEGER NOT NULL,
      peer_id TEXT, venue_key TEXT, place_key TEXT, heard_from TEXT, shared_with TEXT, historical INTEGER NOT NULL DEFAULT 0,
      audience TEXT NOT NULL DEFAULT 'private',
      outcome TEXT, outcome_at INTEGER, outcome_key TEXT,
      UNIQUE(world_id,world_epoch,map_id,player_id,actor_id,source),
      UNIQUE(world_id,world_epoch,map_id,player_id,outcome_key)
    );
    CREATE INDEX IF NOT EXISTS town_player_memory_actor ON town_player_memories
      (world_id,world_epoch,map_id,player_id,actor_id,occurred_at DESC);
    CREATE INDEX IF NOT EXISTS town_player_memory_topic ON town_player_memories
      (world_id,world_epoch,map_id,player_id,actor_id,topic,occurred_at DESC) WHERE heard_from IS NULL;
    CREATE INDEX IF NOT EXISTS town_player_memory_outcome ON town_player_memories
      (world_id,world_epoch,map_id,player_id,actor_id,outcome_at DESC) WHERE outcome_at IS NOT NULL;
    -- 居民来邀使用原奇遇页，按 actor_id 同时支持 NPC 和没有托管档案的入住角色。
    CREATE TABLE IF NOT EXISTS town_life_invitations (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      world_id TEXT NOT NULL, world_epoch INTEGER NOT NULL, map_id INTEGER NOT NULL REFERENCES town_maps(id) ON DELETE CASCADE,
      source TEXT NOT NULL, kind TEXT NOT NULL, actor_id TEXT NOT NULL, peer_id TEXT,
      status TEXT NOT NULL CHECK(status IN ('open','agreed','completed','cancelled','expired','missed')),
      story_json TEXT NOT NULL, created_at INTEGER NOT NULL, expires_at INTEGER NOT NULL,
      answered_at INTEGER, ended_at INTEGER, choice TEXT, conclusion TEXT, hidden INTEGER NOT NULL DEFAULT 0,
      UNIQUE(world_id,world_epoch,map_id,source)
    );
    CREATE UNIQUE INDEX IF NOT EXISTS town_life_one_invite ON town_life_invitations(world_id,world_epoch,actor_id)
      WHERE status IN ('open','agreed');
    CREATE INDEX IF NOT EXISTS town_life_invite_time ON town_life_invitations(world_id,world_epoch,map_id,created_at DESC);
    CREATE TABLE IF NOT EXISTS town_life_records (
      world_id TEXT NOT NULL, world_epoch INTEGER NOT NULL, map_id INTEGER NOT NULL REFERENCES town_maps(id) ON DELETE CASCADE,
      source TEXT NOT NULL, kind TEXT NOT NULL, actor_id TEXT, peer_id TEXT, venue_key TEXT, text TEXT NOT NULL,
      occurred_at INTEGER NOT NULL, PRIMARY KEY(world_id,world_epoch,map_id,source)
    );
    CREATE INDEX IF NOT EXISTS town_life_recent ON town_life_records(world_id,world_epoch,map_id,occurred_at DESC);
    CREATE INDEX IF NOT EXISTS town_life_interval ON town_life_records(world_id,world_epoch,map_id,actor_id,kind,occurred_at DESC);

    CREATE TABLE IF NOT EXISTS town_map_assets (
      map_id INTEGER NOT NULL REFERENCES town_maps(id) ON DELETE CASCADE,
      asset_id INTEGER NOT NULL REFERENCES town_assets(id) ON DELETE CASCADE,
      PRIMARY KEY (map_id, asset_id)
    );

    CREATE TABLE IF NOT EXISTS town_locations (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      map_id INTEGER NOT NULL REFERENCES town_maps(id) ON DELETE CASCADE,
      key TEXT NOT NULL,                 -- 'cafe'（图内唯一，两张镇可以各有自己的咖啡馆）
      name TEXT NOT NULL,                -- '兽人咖啡厅'
      aliases_json TEXT NOT NULL DEFAULT '[]',
      kind TEXT NOT NULL DEFAULT 'place' CHECK(kind IN ('home','place','outdoor')),
      grid_x INTEGER NOT NULL,
      grid_y INTEGER NOT NULL,
      radius INTEGER NOT NULL DEFAULT 2, -- 锚点周围可站立半径
      ambient TEXT DEFAULT '',           -- 环境氛围描述（注入对话 prompt）
      object_id INTEGER,                 -- v2：绑定的地图对象 id（建筑 POI）
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      UNIQUE(map_id, key)
    );

    -- 轻量小镇居民（世界观生成，不进 characters 表）
    CREATE TABLE IF NOT EXISTS town_npcs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      map_id INTEGER NOT NULL,
      display_name TEXT NOT NULL,
      persona TEXT DEFAULT '',           -- 完整人格卡（建档时按 brief 生成）
      brief TEXT DEFAULT '',             -- 一句话人设（名单生成/用户手填，人格卡生成种子）
      appearance_desc TEXT DEFAULT '',   -- spirit生成用外观描述
      job TEXT DEFAULT '', home_location_id INTEGER,
      routine_json TEXT DEFAULT '[]',    -- [{start:"08:00",end:"12:00",activity,locationKey}]
      traits_json TEXT DEFAULT '{}',     -- {social, outdoor, nightOwl, 作息偏移}
      sprite_ready INTEGER DEFAULT 0,    -- 4 方向素材齐备标记
      town_enabled INTEGER DEFAULT 1,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    -- 玩家与 NPC 就地对话历史（注入后续对话）
    CREATE TABLE IF NOT EXISTS town_npc_chat_messages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      npc_id INTEGER NOT NULL REFERENCES town_npcs(id) ON DELETE CASCADE,
      role TEXT NOT NULL,                -- user | npc
      content TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
    CREATE INDEX IF NOT EXISTS idx_town_npc_chat ON town_npc_chat_messages(npc_id, id DESC);

    CREATE TABLE IF NOT EXISTS town_characters (
      character_id INTEGER PRIMARY KEY REFERENCES characters(id) ON DELETE CASCADE,
      map_id INTEGER,                    -- 入住镇（多地图）；NULL = 尚未指定，按住宅推断
      home_location_id INTEGER REFERENCES town_locations(id),
      town_enabled INTEGER NOT NULL DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    -- 运行时状态快照（v2：agent_key = 'npc:3' / 'char:12' / 'me'，进程重启后由作息/日程重建）
    CREATE TABLE IF NOT EXISTS town_agent_state (
      agent_key TEXT NOT NULL,
      map_id INTEGER NOT NULL,           -- 运行时快照按图保存：玩家每图一份最近坐标
      grid_x INTEGER,
      grid_y INTEGER,
      path_json TEXT DEFAULT '[]',
      current_location_id INTEGER,
      activity_text TEXT DEFAULT '',
      updated_at DATETIME,
      PRIMARY KEY (agent_key, map_id)
    );

    CREATE TABLE IF NOT EXISTS town_encounters (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      map_id INTEGER NOT NULL,
      char_a INTEGER NOT NULL,
      char_b INTEGER NOT NULL,
      location_id INTEGER,
      status TEXT NOT NULL DEFAULT 'chatting' CHECK(status IN ('chatting','done','cancelled')),
      summary TEXT DEFAULT '',              -- 规则结算的模板摘要（M0：唯一权威事实文本）
      outcome_json TEXT,                    -- 规则结算的结构化结果 {interactionType,resultCode,ruleVersion,settledAtUtcMs}
      polished_summary TEXT DEFAULT '',     -- LLM 润色摘要（仅附加表现，不参与结算校验）
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      ended_at DATETIME
    );

    CREATE TABLE IF NOT EXISTS town_chat_messages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      encounter_id INTEGER NOT NULL REFERENCES town_encounters(id) ON DELETE CASCADE,
      speaker_char_id INTEGER NOT NULL,
      content TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS town_players (
      id TEXT PRIMARY KEY,               -- 'me'（单用户）
      display_name TEXT NOT NULL,
      map_id INTEGER,                    -- 玩家当前所在地图（聚焦口径的权威来源）
      grid_x INTEGER,
      grid_y INTEGER,
      sprite_asset_id INTEGER,           -- v2：玩家spirit素材（player_down 等 4 方向共用一套 meta）
      appearance_desc TEXT DEFAULT '',   -- v2：spirit生成用外观描述（用户配置外观）
      updated_at DATETIME
    );

    -- 小镇预告报纸《邻舍日报》：每日一份，每天零点后由 replyQueueScheduler 补当天份
    -- items_json：普通新闻 [{category,title,content,image}]；character_event_json：绑定角色的特稿
    -- {title,content,image,note,character_name,character_avatar}；world_state_json：15% 概率出现的当日全员状态
    -- {name,description,news,image,effect_prompt}（注入口与道具 buff 同位，见 chat.js 稳定块[1]）
    -- moment_done/complaint_after：绑定角色当日吐槽朋友圈的排期与完成标记（momentScheduler 消费）
    -- world_dismissed：读者在日报里手动「消除影响」的标记；置 1 后当天世界状态不再注入任何提示词
    -- character_id 不设外键：报纸是"已印出的历史"，角色之后被删除也不得抹掉主角链接
    -- （旧库带 ON DELETE SET NULL 的版本由 migrateNewspaperDropForeignKey 重建）
    CREATE TABLE IF NOT EXISTS town_newspapers (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      publish_date TEXT NOT NULL UNIQUE,             -- 本地日期 YYYY-MM-DD（getLocalDateKey 口径）
      name TEXT NOT NULL DEFAULT '',                 -- 报头名
      edition INTEGER NOT NULL DEFAULT 1,            -- 期号（历史最大期号 + 1）
      items_json TEXT NOT NULL DEFAULT '[]',
      character_id INTEGER,
      character_event_json TEXT,
      world_state_json TEXT,
      world_dismissed INTEGER NOT NULL DEFAULT 0,
      is_favorite INTEGER NOT NULL DEFAULT 0,
      moment_done INTEGER NOT NULL DEFAULT 0,
      complaint_after DATETIME,                      -- UTC（与 datetime('now') 同口径比较）
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
    CREATE INDEX IF NOT EXISTS idx_town_newspapers_date ON town_newspapers(publish_date);

    -- 一期报纸只有一个私聊主角。同一条用户消息重试时复用记录，清空聊天也保留已用次数。
    CREATE TABLE IF NOT EXISTS town_newspaper_private_turns (
      paper_id INTEGER NOT NULL REFERENCES town_newspapers(id) ON DELETE CASCADE,
      user_raw_msg_id INTEGER NOT NULL,
      PRIMARY KEY (paper_id, user_raw_msg_id)
    );
  `);

  // 只补齐历史 NULL；保留用户显式关闭后台闲聊的 idle_enabled=0。
  db.prepare(`UPDATE group_chats SET idle_enabled = 1 WHERE idle_enabled IS NULL`).run();

  // FTS5 external content table — drop & recreate to handle schema changes
  db.exec(`
    CREATE VIRTUAL TABLE IF NOT EXISTS messages_fts USING fts5(
      content,
      content='messages',
      content_rowid='id'
    );
  `);

  // Triggers to keep FTS5 index in sync
  db.exec(`
    CREATE TRIGGER IF NOT EXISTS messages_ai AFTER INSERT ON messages BEGIN
      INSERT INTO messages_fts(rowid, content) VALUES (new.id, new.content);
    END;
  `);

  db.exec(`
    CREATE TRIGGER IF NOT EXISTS messages_ad AFTER DELETE ON messages BEGIN
      INSERT INTO messages_fts(messages_fts, rowid, content) VALUES ('delete', old.id, old.content);
    END;
  `);

  db.exec(`
    CREATE TRIGGER IF NOT EXISTS messages_au AFTER UPDATE ON messages BEGIN
      INSERT INTO messages_fts(messages_fts, rowid, content) VALUES ('delete', old.id, old.content);
      INSERT INTO messages_fts(rowid, content) VALUES (new.id, new.content);
    END;
  `);

  // Indexes
  db.exec(`
    CREATE INDEX IF NOT EXISTS idx_messages_conv ON messages(conversation_id, created_at);
    CREATE INDEX IF NOT EXISTS idx_messages_unread ON messages(conversation_id, id) WHERE role = 'assistant';
    CREATE INDEX IF NOT EXISTS idx_messages_raw ON messages(raw_id);
    CREATE INDEX IF NOT EXISTS idx_raw_messages_conv ON raw_messages(conversation_id, created_at);
    CREATE INDEX IF NOT EXISTS idx_raw_messages_conv_id ON raw_messages(conversation_id, id);
    CREATE INDEX IF NOT EXISTS idx_private_chat_tool_calls_user ON private_chat_tool_calls(user_raw_id, id);
    CREATE INDEX IF NOT EXISTS idx_fragments_conv ON memory_fragments(conversation_id);
    CREATE INDEX IF NOT EXISTS idx_fragments_type ON memory_fragments(fragment_type);
    CREATE INDEX IF NOT EXISTS idx_summaries_conv ON rolling_summaries(conversation_id);
    CREATE INDEX IF NOT EXISTS idx_summaries_checkpoint ON rolling_summaries(conversation_id, end_msg_id);

    CREATE INDEX IF NOT EXISTS idx_image_tasks_conv ON image_tasks(conversation_id);
    CREATE INDEX IF NOT EXISTS idx_image_tasks_status ON image_tasks(status);
    CREATE INDEX IF NOT EXISTS idx_image_prompt_knowledge_category ON image_prompt_knowledge(category, is_active);
    CREATE INDEX IF NOT EXISTS idx_image_prompt_knowledge_priority ON image_prompt_knowledge(priority DESC);
    CREATE INDEX IF NOT EXISTS idx_moment_posts_character ON moment_posts(character_id, created_at DESC);
    CREATE INDEX IF NOT EXISTS idx_moment_posts_created ON moment_posts(created_at DESC);
    CREATE INDEX IF NOT EXISTS idx_moment_posts_filter ON moment_posts(status);
    CREATE INDEX IF NOT EXISTS idx_moment_comments_post ON moment_comments(post_id, created_at ASC);
    CREATE INDEX IF NOT EXISTS idx_user_rels_char ON user_relationships(character_id);
    CREATE INDEX IF NOT EXISTS idx_portraits_char ON user_portraits(character_id);
    CREATE INDEX IF NOT EXISTS idx_portraits_type ON user_portraits(trait_type);
    CREATE INDEX IF NOT EXISTS idx_char_rels_from ON character_relationships(from_character_id);
    CREATE INDEX IF NOT EXISTS idx_char_rels_to ON character_relationships(to_character_id);
      CREATE INDEX IF NOT EXISTS idx_character_emojis_character ON character_emojis(character_id, status);
      CREATE INDEX IF NOT EXISTS idx_emoji_categories_sort ON emoji_categories(sort_order, id);
    CREATE INDEX IF NOT EXISTS idx_ce_char_status ON character_events(character_id, status);
    CREATE INDEX IF NOT EXISTS idx_ce_expires ON character_events(expires_at);
    CREATE INDEX IF NOT EXISTS idx_eh_char ON event_history(character_id, created_at DESC);
    CREATE INDEX IF NOT EXISTS idx_ds_char_date ON daily_schedules(character_id, schedule_date);
    CREATE INDEX IF NOT EXISTS idx_psc_status_date ON pending_schedule_changes(status, target_date);
    CREATE INDEX IF NOT EXISTS idx_rq_scheduled ON reply_queue(scheduled_reply_at, status);
    CREATE INDEX IF NOT EXISTS idx_rq_character ON reply_queue(character_id, status);
    CREATE INDEX IF NOT EXISTS idx_weather_lookup ON weather_hourly(weather_time);
    CREATE INDEX IF NOT EXISTS idx_group_members_group ON group_members(group_id);
    CREATE INDEX IF NOT EXISTS idx_group_members_char ON group_members(character_id);
    CREATE INDEX IF NOT EXISTS idx_group_chats_idle ON group_chats(next_idle_at, idle_enabled);
    CREATE INDEX IF NOT EXISTS idx_town_locations_map ON town_locations(map_id);
    CREATE INDEX IF NOT EXISTS idx_town_encounters_status ON town_encounters(status, created_at DESC);
    CREATE INDEX IF NOT EXISTS idx_town_chat_enc ON town_chat_messages(encounter_id, created_at);
  `);

  if (!db.pragma('table_info(private_chat_replies)').some(column => column.name === 'image_policy')) {
    db.exec('ALTER TABLE private_chat_replies ADD COLUMN image_policy TEXT');
  }

  // Partial unique index for raw_messages client_msg_id (SQLite 3.8+)
  try {
    db.exec(`CREATE UNIQUE INDEX IF NOT EXISTS idx_raw_client_msg ON raw_messages(client_msg_id) WHERE client_msg_id IS NOT NULL`);
  } catch (err) {
    console.log('[db] idx_raw_client_msg skipped:', err.message);
  }

  // Partial unique index: 每角色最多一个活跃事件
  try {
    db.exec(`CREATE UNIQUE INDEX IF NOT EXISTS idx_one_active_event ON character_events(character_id) WHERE status IN ('pending','open','engaged')`);
  } catch (err) {
    console.log('[db] idx_one_active_event skipped:', err.message);
  }

  // 保留完整预报时间；历史天气缓存不推断日期或回填。
  migrateWeatherHourlySchema(db);
  migrateExpressionStandings(db);
  migrateStandingInteractions(db);

  migrateCharacterPersonaSchema(db);
  // 迁移: characters 表新增 next_moment_at 列
  migrateMomentsSchema(db);

  // 迁移: town_newspapers 去掉 character_id 外键（报纸主角链接不随角色删除被置空）
  migrateNewspaperDropForeignKey(db);

  // 迁移: town_newspapers 加 world_dismissed 列（日报手动消除世界影响）；
  // 必须在外键重建之后执行——重建出的表不带该列
  migrateNewspaperWorldDismissed(db);
  // 旧库的报纸表可能在上方重建，收藏列要在重建后补齐。
  if (!db.pragma('table_info(town_newspapers)').some(c => c.name === 'is_favorite')) {
    db.exec('ALTER TABLE town_newspapers ADD COLUMN is_favorite INTEGER NOT NULL DEFAULT 0');
  }

  // 迁移: town_encounters 加 outcome_json / polished_summary（M0 相遇规则结算）
  migrateTownEncounterOutcome(db);

  // 迁移: 删除 image_prompt_preparations（生图提示词诊断留档，全项目无读者，
  // 曾是全库最大表：113MB/1.7 万行；写入路径已一并移除）
  dropImagePromptPreparations(db);

  // 迁移: moment_unread 计数 → 时序方案 (last_moments_seen_at)
  migrateMomentUnreadToTimestamp(db);

  // 迁移: 好感度系统 — user_relationships 和 emotion_snapshots 新增 affinity 列
  migrateAffinitySchema(db);

  // 迁移: characters 表新增 next_proactive_at 和 proactive_disabled 列（主动聊天）
  migrateProactiveSchema(db);

  // 迁移: emotion_snapshots 改为每 conversation 仅保留最新一条（UNIQUE 约束 + 清理历史）
  migrateEmotionSnapshotsUnique(db);

  // 迁移: 好感度回归系统 — user_relationships 加 last_interaction_at + gift_history 表
  migrateTownItemSchema(db);
  migrateTownItemTemplateSchema(db);
  migrateAffinityRegressionSchema(db);

  // 迁移: artist_favorites.artist 加 UNIQUE 约束（防止重复收藏）
  migrateArtistFavoritesUnique(db);

  // 迁移: characters 表新增 events_disabled 列（奇遇系统）
  migrateEventsSchema(db);

  // 迁移: 防打扰模式 — characters 表新增 dnd_original_state 列
  migrateDisturbSchema(db);

  // 迁移: 日程系统 — characters 表新增 schedule 相关列
  migrateScheduleSchema(db);
  migrateCohabitationSchema(db);
  migrateUserParticipation(db);
  migratePhotoStudioSchema(db);
  migrateWardrobeSchema(db);
  migrateKeepsakeSchema(db);
  migrateBorrowedCameraSchema(db);
  migrateLifeTrajectorySchema(db);
  migrateMeetupSchema(db);
  migrateGameSchema(db);

  // 迁移: moment_comments 新增 auto_trigger + thread_root_id（朋友圈关系网互动）
  migrateMomentAutoTrigger(db);

  // 系统设置迁移: 清理历史遗留键（idempotent，需在种子注入前执行）
  migrateSystemSettings(db);
  migrateComfyResolutions(db);
  migrateTownGenerationSettings(db);

  // 迁移: 绘图知识词库保留可直接注入的结构化 tag。
  migrateImagePromptKnowledgeSchema(db);

  // 迁移: PAI 风格聊天记忆单元、全文索引、提取 checkpoint 与索引任务
  migrateChatMemoryV2Schema(db);

  // 迁移: 记忆 v3 —— 多重表示 + 双时态演化 + 实体/三元组索引层（见 docs/memory-upgrade-plan.md）
  migrateChatMemoryV3Schema(db);

  // 迁移: 灵魂系统 —— soul_states 表 + memory_fragments.soul_snapshot 列（见 services/soulEngine.js）
  migrateSoulSchema(db);

  // 迁移: 记忆整理记账表（防同一批候选被反复送进 LLM）+ 整理/审计表维护索引
  migrateMemoryConsolidationMarks(db);

  // 迁移: 把整理 daemon 的显式配置写进既有 memory_settings 行（缺失才补，不覆盖用户值）
  migrateMemoryConsolidationSettings(db);

  // 迁移: 把 v3 / activeSearch / contextBudget 等阶段开关也显式化，让库里能读出实际生效值
  migrateMemorySettingsExplicitBlocks(db);

  // 迁移: 叫醒系统 — characters 表新增 wake 相关列
  migrateWakeSchema(db);

  // 迁移: characters 表新增 lora 列
  migrateLoraSchema(db);

  // characters 表新增 loras JSON 列
  migrateLorasArraySchema(db);

  // characters 表新增角色单独画师串列
  migrateArtistOverrideSchema(db);

  // 迁移: 将 global_rules.world_setting 移至 world_settings 表（多套世界观）
  migrateWorldSettings(db);
  migrateWorldLanguageStyle(db);
  migrateWorldContentTier(db);

  // 空表补默认激活世界观：前端世界观弹窗的保存依赖选中项，空表时写入无法落库
  seedDefaultWorldSetting(db);

  // 迁移: LLM 多配置切换（需在 seed 之后，确保 DB 已初始化）
  migrateLlmProfiles(db);

  // 迁移: 信箱系统
  migrateMailboxSchema(db);

  // 迁移: 手写字体 — characters 表新增 handwriting_font 列
  migrateHandwritingFont(db);

  // 迁移: 角色聊天背景 — characters 表新增 chat_bg_path 列
  migrateChatBgSchema(db);

  // 迁移: 群头像 — group_chats 表新增 avatar_path 列
  migrateGroupAvatarSchema(db);

  // 旧群沿用时间戳能确定的最后一条已读消息。此后只按消息 ID 推进，同秒消息也可区分。
  if (!db.prepare('PRAGMA table_info(group_chats)').all().some(col => col.name === 'last_seen_message_id')) {
    db.transaction(() => {
      db.exec(`
        ALTER TABLE group_chats ADD COLUMN last_seen_message_id INTEGER NOT NULL DEFAULT 0;
        UPDATE group_chats SET last_seen_message_id = COALESCE((
          SELECT MAX(m.id) FROM messages m
          WHERE m.conversation_id = 'group_' || group_chats.id AND m.created_at <= group_chats.last_seen_at
        ), 0) WHERE last_seen_at IS NOT NULL;
      `);
    })();
  }

  // 迁移: 角色置顶 — characters 表新增 pinned 列
  migratePinSchema(db);

  // 迁移: 奇遇强调降格 — character_events 表新增 emphasis_delivered 列
  migrateEventEmphasisSchema(db);

  // 迁移: 摘要 checkpoint 版本标记；旧摘要边界不可信，不能直接用于历史截断
  migrateRollingSummaryCheckpointSchema(db);

  // 迁移: 誓约系统 — user_relationships 表新增 is_oath 列
  migrateOathSchema(db);

  // 迁移: 交叉角色引用 — character_events 表新增 referenced_character_ids 列
  migrateEventCrossRef(db);

  // 迁移: 群聊系统 — raw_messages/messages 新增 speaker_character_id 列
  migrateGroupChatSchema(db);

  // 迁移: 深度思考 — raw_messages 新增 thinking 列（存 planner 思考+计划原文，历史回看用）
  migrateDeepThinkSchema(db);

  // 迁移: 角色立绘 — characters 表新增 standing_url 列
  migrateStandingSchema(db);

  // 迁移: 角色文件夹 — character_folders 表 + characters.folder_id 列
  migrateCharacterFolderSchema(db);



  // 迁移: 朋友圈话题可勾选 — moment_topics 加 checked 列
  migrateMomentTopicCheckedSchema(db);

  // 迁移: 允许系统/自定义话题同名共存 — 唯一约束改为 (source, name)
  migrateMomentTopicAllowDuplicateName(db);

  // 迁移: AI 小镇 v2 — town_maps/locations/players 加列（新表由上方 CREATE IF NOT EXISTS 覆盖）
  migrateTownV2Schema(db);
  migrateTownSchema(db);
  migrateTownActionSchema(db);
  ensureTownDialogueSchema(db);
  migrateTownEconomySchema(db);
  migrateTownNpcFunctionsSchema(db);
  migrateTownNpcEventSchema(db);
  migrateTownResponsibilitySchema(db);
  migrateTownCharacterCapabilitiesSchema(db);
  migrateTownCharacterProfileSchema(db);
  migrateTownExperienceSchema(db);
  migrateTownServiceOfferSchema(db);
  migrateTownMultiMapSchema(db);
  // 迁移: 小镇特殊建筑功能（配置/操作/配额/模板事件 + 地点用途描述列）；依赖 town_locations
  migrateTownBuildingFeatureSchema(db);

  // 迁移: 建筑地点不再携带 trade 能力位（一次性，幂等）。店内买卖全部走功能模板货架
  // （店铺舞台），地点上的 trade 只会喂出打不开东西的「交易」入口与旧层货架数据。
  try {
    const rows = db.prepare("SELECT id, capabilities_json FROM town_locations WHERE capabilities_json LIKE '%trade%'").all();
    let cleaned = 0;
    for (const row of rows) {
      try {
        const caps = JSON.parse(row.capabilities_json);
        if (!Array.isArray(caps) || !caps.includes('trade')) continue;
        db.prepare('UPDATE town_locations SET capabilities_json = ? WHERE id = ?')
          .run(JSON.stringify(caps.filter(c => c !== 'trade')), row.id);
        cleaned += 1;
      } catch { /* 单行坏数据跳过，不影响其余清理 */ }
    }
    if (cleaned > 0) console.log(`[db] migration: removed trade capability from ${cleaned} town location(s)`);
  } catch (err) {
    console.log('[db] trade capability cleanup skipped:', err.message);
  }

  // 迁移: 移除 user_portraits 的 appearance 维度（用户外观由 config.user.appearance 自述，
  // 不再需要角色视角提取；幂等清理，每次启动执行。表的 CHECK 枚举保留 'appearance' 不重建表，无害）
  try {
    const r = db.prepare(`DELETE FROM user_portraits WHERE trait_type = 'appearance'`).run();
    if (r.changes > 0) console.log(`[db] migration: removed ${r.changes} appearance portrait row(s)`);
  } catch (err) {
    console.log('[db] appearance portrait cleanup skipped:', err.message);
  }

  // 迁移: 梦境系统已改为常驻逻辑（无开关），清理残留的 flag 设置行
  try {
    db.prepare(`DELETE FROM system_settings WHERE setting_key = 'feature_dreams'`).run();
  } catch (err) {
    console.log('[db] feature_dreams cleanup skipped:', err.message);
  }

  // 种子: 注入全部初始数据（仅首次运行生效）
  seedAll(db);
  // 迁移: 默认助手头像改由前端静态资源提供，旧存档里指向 data/avatars 的路径一并改过来
  db.prepare(`UPDATE characters SET avatar_path = '/default_assistant_header.png' WHERE avatar_path = '/avatars/default_assistant_header.png'`).run();
  // 新存档 seed 会创建默认角色；首启就完成 actor 回填，避免第二次启动才补身份。
  createTownActorRegistry(db).synchronize();
  // 种子: 表情类别（仅首次运行插入默认 15 类）
  seedEmojiCategories(db);
  migrateEmojiCategoriesV2(db);
  // 迁移: 表情包多配置单（emoji_sets + character_emojis.set_id，旧数据回填默认配置单）
  migrateEmojiSetsSchema(db);
  // 迁移: 角色操作反馈短句包（每角色一份，保存完整 JSON 与人格指纹）
  migrateCharacterReactionPacksSchema(db);
  // 迁移: 角色日记（每角色每日一篇，同日覆盖、历史保留）
  migrateCharacterDiarySchema(db);
  migrateTtsSchema(db);
  migrateGodSaysSchema(db);

  // 迁移: 角色服装的场景标记（工装/外出/居家/睡眠，由日程决定穿哪套）
  migrateCharacterOutfitScene(db);

  // 迁移 + 种子: 媒体内容页（传媒 / 板块 / 帖子）
  migrateMediaSchema(db);

  // 种子: 奇遇事件类型库 + 朋友圈话题库（INSERT OR IGNORE，仅插入缺失的系统条目，不覆盖用户编辑）
  seedEventLibraries(db);

  // 图片提示词知识使用独立版本化种子；版本升级时只覆盖内置同 ID 条目，保留用户自建条目。
  seedImagePromptKnowledge(db);

  // 系统设置: 注入句柄并从 DB 加载覆盖 config 内存（DB 优先于代码默认值）
  initSettingsHandle(db);
  loadSystemSettings(db);
  initWorldRepository(db);
  migrateLorebooks(db);
  migratePresets(db);

  // 重建 FTS5 索引
  rebuildFtsIndex(db);

  // 启动时 FTS 写入测试：部分损坏场景下 SELECT 能过但 INSERT 会炸，提前修复
  try {
    db.prepare(`INSERT INTO messages_fts(messages_fts, rowid, content) VALUES ('delete', -1, 'fts_write_test')`).run();
  } catch (writeErr) {
    if (writeErr.code === 'SQLITE_CORRUPT_VTAB') {
      console.log('[db] FTS5 write-test failed at startup, force rebuilding...');
      // 用导出的 repairFtsIndex 不行（circular），直接内联重建
      db.exec(`DROP TRIGGER IF EXISTS messages_ai`);
      db.exec(`DROP TRIGGER IF EXISTS messages_ad`);
      db.exec(`DROP TRIGGER IF EXISTS messages_au`);
      db.exec(`DROP TABLE IF EXISTS messages_fts`);
      db.exec(`CREATE VIRTUAL TABLE messages_fts USING fts5(content, content='messages', content_rowid='id')`);
      db.exec(`CREATE TRIGGER messages_ai AFTER INSERT ON messages BEGIN INSERT INTO messages_fts(rowid, content) VALUES (new.id, new.content); END;`);
      db.exec(`CREATE TRIGGER messages_ad AFTER DELETE ON messages BEGIN INSERT INTO messages_fts(messages_fts, rowid, content) VALUES ('delete', old.id, old.content); END;`);
      db.exec(`CREATE TRIGGER messages_au AFTER UPDATE ON messages BEGIN INSERT INTO messages_fts(messages_fts, rowid, content) VALUES ('delete', old.id, old.content); INSERT INTO messages_fts(rowid, content) VALUES (new.id, new.content); END;`);
      // 全量重建索引
      const msgs = db.prepare(`SELECT id, content FROM messages`).all();
      const insert = db.prepare(`INSERT INTO messages_fts(rowid, content) VALUES (?, ?)`);
      for (const m of msgs) insert.run(m.id, m.content);
      console.log(`[db] FTS5 startup force-rebuild: ${msgs.length} messages indexed`);
    } else {
      throw writeErr;
    }
  }
}

/**
 * 种子：奇遇事件类型库 + 朋友圈话题库
 * 仅插入缺失的系统条目（INSERT OR IGNORE），不覆盖用户对已有条目的编辑；
 * 软删除（is_active=0）的条目行仍存在，因此不会在下次启动时复活。
 */
/** 种子：默认表情类别（仅当 emoji_categories 为空时插入） */
function seedEmojiCategories(db) {
  const row = db.prepare('SELECT COUNT(*) AS c FROM emoji_categories').get();
  if (row?.c > 0) return;
  const insert = db.prepare('INSERT INTO emoji_categories (emoji_key, sort_order) VALUES (?, ?)');
  db.transaction(() => DEFAULT_EMOJI_KEYS.forEach((key, i) => insert.run(key, i + 1)))();
}

/** 迁移：给旧默认 12 类追加新增的 3 个默认类别，不打扰已自定义的列表 */
function migrateEmojiCategoriesV2(db) {
  try {
    const existing = new Set(db.prepare('SELECT emoji_key FROM emoji_categories').all().map(r => r.emoji_key));
    if (existing.size >= DEFAULT_EMOJI_KEYS.length) return;
    const legacyDefaults = DEFAULT_EMOJI_KEYS.slice(0, 12);
    if (!legacyDefaults.every(key => existing.has(key) || (key === '哭' && existing.has('悲伤')))) return;
    const newKeys = DEFAULT_EMOJI_KEYS.slice(12).filter(key => !existing.has(key));
    if (existing.size + newKeys.length !== DEFAULT_EMOJI_KEYS.length) return;
    const maxOrder = db.prepare('SELECT COALESCE(MAX(sort_order), 0) AS m FROM emoji_categories').get().m;
    const insert = db.prepare('INSERT INTO emoji_categories (emoji_key, sort_order) VALUES (?, ?)');
    db.transaction(() => newKeys.forEach((key, i) => insert.run(key, maxOrder + i + 1)))();
    console.log(`[db] migrateEmojiCategoriesV2: appended ${newKeys.join('、')}`);
  } catch (err) {
    console.log('[db] migrateEmojiCategoriesV2 error:', err.message);
  }
}
/** 迁移：表情包多配置单 — character_emojis 加 set_id 列（唯一约束从 character_id+emoji_key
 * 换成 set_id+emoji_key，SQLite 改约束需整表重建），并为已有表情的角色各回填一张启用中的
 * 「默认表情包」配置单；从没生成过表情的角色不建单，首次生成时由服务层自动补建 */
function migrateEmojiSetsSchema(db) {
  try {
    const tableExists = db.prepare(`SELECT name FROM sqlite_master WHERE type = 'table' AND name = 'character_emojis'`).get();
    if (!tableExists) return; // 全新库：initSchema 已按新结构建表，只需确保索引
    const cols = db.prepare('PRAGMA table_info(character_emojis)').all();
    if (cols.some(c => c.name === 'set_id')) {
      db.exec(`CREATE INDEX IF NOT EXISTS idx_character_emojis_set ON character_emojis(set_id, status)`);
      return;
    }

    // 1) 为已有表情的角色各回填一张启用中的默认配置单。
    //    先清掉孤儿表情行（角色已删但行残留）：否则回填默认组会因 FK 校验失败中断整个迁移，
    //    新代码就会对着旧表结构跑（查 set_id 直接报错）
    const orphanRemoved = db.prepare(`
      DELETE FROM character_emojis WHERE character_id NOT IN (SELECT id FROM characters)
    `).run();
    if (orphanRemoved.changes > 0) {
      console.log(`[db] migrateEmojiSetsSchema: removed ${orphanRemoved.changes} orphaned character_emojis row(s)`);
    }
    const charIds = db.prepare('SELECT DISTINCT character_id FROM character_emojis ORDER BY character_id').all().map(r => r.character_id);
    const insertSet = db.prepare(`INSERT INTO emoji_sets (character_id, name, is_active) VALUES (?, '默认表情包', 1)`);
    db.transaction(() => { for (const cid of charIds) insertSet.run(cid); })();

    // 2) 重建 character_emojis，把存量行挂到各自角色的默认配置单上
    db.exec(`DROP TABLE IF EXISTS character_emojis_new`);
    db.exec(`
      CREATE TABLE character_emojis_new (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        character_id INTEGER NOT NULL REFERENCES characters(id) ON DELETE CASCADE,
        set_id INTEGER NOT NULL REFERENCES emoji_sets(id) ON DELETE CASCADE,
        emoji_key TEXT NOT NULL,
        prompt TEXT NOT NULL DEFAULT '',
        image_path TEXT,
        style TEXT,
        status TEXT NOT NULL DEFAULT 'pending'
          CHECK(status IN ('pending','prompt_ready','generating','done','failed')),
        error_message TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        UNIQUE(set_id, emoji_key)
      );
      INSERT INTO character_emojis_new (id, character_id, set_id, emoji_key, prompt, image_path, style, status, error_message, created_at, updated_at)
        SELECT ce.id, ce.character_id, es.id, ce.emoji_key, ce.prompt, ce.image_path, ce.style, ce.status, ce.error_message, ce.created_at, ce.updated_at
        FROM character_emojis ce
        JOIN emoji_sets es ON es.character_id = ce.character_id AND es.is_active = 1;
      DROP TABLE character_emojis;
      ALTER TABLE character_emojis_new RENAME TO character_emojis;
      CREATE INDEX IF NOT EXISTS idx_character_emojis_character ON character_emojis(character_id, status);
      CREATE INDEX IF NOT EXISTS idx_character_emojis_set ON character_emojis(set_id, status);
    `);
    console.log(`[db] migrateEmojiSetsSchema: character_emojis rebuilt with set_id, ${charIds.length} default emoji set(s) backfilled`);
  } catch (err) {
    console.log('[db] migrateEmojiSetsSchema error:', err.message);
  }
}

function seedEventLibraries(db) {
  // 事件类型库
  const seedEventType = db.prepare(`
    INSERT OR IGNORE INTO event_types (key, name, duration_min, urgency, fun_from, desc, source, is_active)
    VALUES (?, ?, ?, ?, ?, ?, 'default', 1)
  `);
  let eventCount = 0;
  for (const e of DEFAULT_EVENT_TYPES) {
    const result = seedEventType.run(
      e.key, e.name, e.durationMin ?? 20, e.urgency ?? 1,
      JSON.stringify(e.funFrom ?? []), e.desc ?? ''
    );
    if (result.changes > 0) eventCount++;
  }
  if (eventCount > 0) console.log(`[seed] event_types: ${eventCount} seeded`);

  // 朋友圈话题库
  const seedTopic = db.prepare(`
    INSERT OR IGNORE INTO moment_topics (name, desc, source, is_active)
    VALUES (?, ?, 'default', 1)
  `);
  let topicCount = 0;
  for (const t of DEFAULT_MOMENT_TOPICS) {
    const result = seedTopic.run(t.name, t.desc ?? '');
    if (result.changes > 0) topicCount++;
  }
  if (topicCount > 0) console.log(`[seed] moment_topics: ${topicCount} seeded`);
}

export function seedImagePromptKnowledge(db) {
  const currentVersion = db.prepare(
    `SELECT setting_value FROM system_settings WHERE setting_key = 'image_prompt_knowledge_version'`
  ).pluck().get();
  if (currentVersion === IMAGE_PROMPT_KNOWLEDGE_VERSION) return;

  const upsert = db.prepare(`
    INSERT INTO image_prompt_knowledge (
      knowledge_id, category, title, search_terms, content, executable_tags, scenes,
      is_default, priority, version, is_active, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, CURRENT_TIMESTAMP)
    ON CONFLICT(knowledge_id) DO UPDATE SET
      category = excluded.category,
      title = excluded.title,
      search_terms = excluded.search_terms,
      content = excluded.content,
      executable_tags = excluded.executable_tags,
      scenes = excluded.scenes,
      is_default = excluded.is_default,
      priority = excluded.priority,
      version = excluded.version,
      is_active = 1,
      updated_at = CURRENT_TIMESTAMP
  `);
  const seed = db.transaction(() => {
    for (const item of IMAGE_PROMPT_KNOWLEDGE) {
      upsert.run(
        item.knowledgeId,
        item.category,
        item.title,
        item.searchTerms,
        item.content,
        JSON.stringify(item.executableTags || []),
        JSON.stringify(item.scenes),
        item.isDefault ? 1 : 0,
        item.priority,
        IMAGE_PROMPT_KNOWLEDGE_VERSION,
      );
    }
    db.prepare(`
      UPDATE image_prompt_knowledge
      SET is_active = 0, updated_at = CURRENT_TIMESTAMP
      WHERE version <> ?
    `).run(IMAGE_PROMPT_KNOWLEDGE_VERSION);
    db.prepare(`
      INSERT INTO system_settings (setting_key, setting_value, updated_at)
      VALUES ('image_prompt_knowledge_version', ?, CURRENT_TIMESTAMP)
      ON CONFLICT(setting_key) DO UPDATE SET
        setting_value = excluded.setting_value,
        updated_at = CURRENT_TIMESTAMP
    `).run(IMAGE_PROMPT_KNOWLEDGE_VERSION);
  });
  seed();
  console.log(`[db] image prompt knowledge seeded: ${IMAGE_PROMPT_KNOWLEDGE.length} items, version=${IMAGE_PROMPT_KNOWLEDGE_VERSION}`);
}

/**
 * 迁移: emotion_snapshots 改为每 conversation 仅保留最新一条
 * - 清理历史数据（只保留每个 conversation_id 的 max(id)）
 * - 将 conversation_id 改为 UNIQUE 约束（如果尚未）
 */
function migrateEmotionSnapshotsUnique(db) {
  try {
    const tableInfo = db.prepare(`SELECT sql FROM sqlite_master WHERE type = 'table' AND name = 'emotion_snapshots'`).get();
    if (!tableInfo) return; // 表不存在，CREATE TABLE 会建新的

    // 删除历史数据：每个 conversation_id 只保留最新一条
    const deleted = db.prepare(`
      DELETE FROM emotion_snapshots
      WHERE id NOT IN (SELECT MAX(id) FROM emotion_snapshots GROUP BY conversation_id)
    `).run();
    if (deleted.changes > 0) {
      console.log(`[db] emotion_snapshots cleaned: ${deleted.changes} old snapshots removed`);
    }

    // 如果 conversation_id 还没有 UNIQUE 约束，重建表
    if (!/UNIQUE/.test(tableInfo.sql)) {
      db.exec(`
        CREATE TABLE emotion_snapshots_new (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          conversation_id TEXT NOT NULL UNIQUE,
          after_msg_id INTEGER REFERENCES messages(id),
          valence REAL NOT NULL DEFAULT 0.5,
          arousal REAL NOT NULL DEFAULT 0.5,
          dominance REAL NOT NULL DEFAULT 0.5,
          mood_valence REAL DEFAULT 0.5,
          mood_arousal REAL DEFAULT 0.5,
          mood_dominance REAL DEFAULT 0.5,
          dominant_emotion TEXT,
          affinity REAL,
          affinity_delta REAL,
          reason TEXT,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        );
        INSERT INTO emotion_snapshots_new SELECT * FROM emotion_snapshots;
        DROP TABLE emotion_snapshots;
        ALTER TABLE emotion_snapshots_new RENAME TO emotion_snapshots;
      `);
      console.log('[db] emotion_snapshots rebuilt with UNIQUE constraint');
    }
  } catch (err) {
    console.log('[db] migrateEmotionSnapshotsUnique error:', err.message);
  }
}

function migrateImagePromptKnowledgeSchema(db) {
  try {
    const cols = db.prepare(`PRAGMA table_info(image_prompt_knowledge)`).all();
    if (!cols.some(column => column.name === 'executable_tags')) {
      db.exec(`ALTER TABLE image_prompt_knowledge ADD COLUMN executable_tags TEXT NOT NULL DEFAULT '[]'`);
      console.log('[db] Added image_prompt_knowledge.executable_tags column');
    }
  } catch (err) {
    console.log('[db] migrateImagePromptKnowledgeSchema error:', err.message);
  }
}

function migrateRollingSummaryCheckpointSchema(db) {
  try {
    const cols = db.prepare(`PRAGMA table_info(rolling_summaries)`).all();
    if (!cols.some(c => c.name === 'checkpoint_version')) {
      // 旧算法的 end_msg_id 可能超过实际摘要范围；新增列时将历史记录标为 0。
      db.exec(`ALTER TABLE rolling_summaries ADD COLUMN checkpoint_version INTEGER NOT NULL DEFAULT 0`);
    }
  } catch (err) {
    console.log('[db] migrateRollingSummaryCheckpointSchema error:', err.message);
  }
}

/** 镇民朋友圈：moment_posts 作者扩展为「角色或镇民二选一」。
 * 老库的 character_id 带 NOT NULL，只能整体重建才能挂 npc_id；
 * FK 子表（评论/点赞）按表名解析，重建后自动指向新表。 */
export function migrateMomentPostNpcAuthors(db) {
  const cols = db.prepare('PRAGMA table_info(moment_posts)').all();
  const charCol = cols.find(c => c.name === 'character_id');
  if (!charCol) return;
  if (!charCol.notnull) {
    if (!cols.find(c => c.name === 'npc_id')) {
      db.exec(`ALTER TABLE moment_posts ADD COLUMN npc_id INTEGER REFERENCES town_npcs(id) ON DELETE CASCADE`);
      console.log('[db] Added moment_posts.npc_id column');
    }
    return;
  }
  const rebuild = () => {
    db.exec(`
      CREATE TABLE moment_posts_new (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        character_id INTEGER REFERENCES characters(id) ON DELETE CASCADE,
        npc_id INTEGER REFERENCES town_npcs(id) ON DELETE CASCADE,
        content TEXT NOT NULL,
        images TEXT DEFAULT '[]',
        prompt TEXT,
        style TEXT,
        resolution TEXT DEFAULT '1536x1152',
        status TEXT DEFAULT 'pending' CHECK(status IN ('pending','generating','done','failed')),
        error_message TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        CHECK ((character_id IS NULL) != (npc_id IS NULL))
      );
      INSERT INTO moment_posts_new (id, character_id, npc_id, content, images, prompt, style, resolution, status, error_message, created_at)
        SELECT id, character_id, NULL, content, images, prompt, style, resolution, status, error_message, created_at FROM moment_posts;
      DROP TABLE moment_posts;
      ALTER TABLE moment_posts_new RENAME TO moment_posts;
      CREATE INDEX IF NOT EXISTS idx_moment_posts_character ON moment_posts(character_id, created_at DESC);
      CREATE INDEX IF NOT EXISTS idx_moment_posts_created ON moment_posts(created_at DESC);
      CREATE INDEX IF NOT EXISTS idx_moment_posts_filter ON moment_posts(status);
      CREATE INDEX IF NOT EXISTS idx_moment_posts_npc ON moment_posts(npc_id, created_at DESC);
    `);
  };
  const fkWasOn = db.pragma('foreign_keys', { simple: true });
  if (fkWasOn) db.pragma('foreign_keys = OFF');
  try {
    db.transaction(rebuild)();
    console.log('[db] Rebuilt moment_posts to support town npc authors');
  } finally {
    if (fkWasOn) db.pragma('foreign_keys = ON');
  }
}

/** 用户朋友圈：moment_posts 允许「用户作者」（character_id 与 npc_id 同时为 NULL）。
 * 老库/上一版建表带严格 CHECK（恰一作者），需整体重建为「至多一作者」。 */
export function migrateMomentPostUserAuthors(db) {
  const row = db.prepare(
    `SELECT sql FROM sqlite_master WHERE type = 'table' AND name = 'moment_posts'`
  ).get();
  if (!row?.sql) return;
  if (!row.sql.includes('(character_id IS NULL) != (npc_id IS NULL)')) return;

  const rebuild = () => {
    db.exec(`
      CREATE TABLE moment_posts_new (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        character_id INTEGER REFERENCES characters(id) ON DELETE CASCADE,
        npc_id INTEGER REFERENCES town_npcs(id) ON DELETE CASCADE,
        content TEXT NOT NULL,
        images TEXT DEFAULT '[]',
        prompt TEXT,
        style TEXT,
        resolution TEXT DEFAULT '1536x1152',
        status TEXT DEFAULT 'pending' CHECK(status IN ('pending','generating','done','failed')),
        error_message TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        CHECK (character_id IS NULL OR npc_id IS NULL)
      );
      INSERT INTO moment_posts_new (id, character_id, npc_id, content, images, prompt, style, resolution, status, error_message, created_at)
        SELECT id, character_id, npc_id, content, images, prompt, style, resolution, status, error_message, created_at FROM moment_posts;
      DROP TABLE moment_posts;
      ALTER TABLE moment_posts_new RENAME TO moment_posts;
      CREATE INDEX IF NOT EXISTS idx_moment_posts_character ON moment_posts(character_id, created_at DESC);
      CREATE INDEX IF NOT EXISTS idx_moment_posts_created ON moment_posts(created_at DESC);
      CREATE INDEX IF NOT EXISTS idx_moment_posts_filter ON moment_posts(status);
      CREATE INDEX IF NOT EXISTS idx_moment_posts_npc ON moment_posts(npc_id, created_at DESC);
    `);
  };
  const fkWasOn = db.pragma('foreign_keys', { simple: true });
  if (fkWasOn) db.pragma('foreign_keys = OFF');
  try {
    db.transaction(rebuild)();
    console.log('[db] Rebuilt moment_posts to support user authors');
  } finally {
    if (fkWasOn) db.pragma('foreign_keys = ON');
  }
}

export function migrateCharacterPersonaSchema(db) {
  db.transaction(() => {
    const columns = db.pragma('table_info(character_persona_backups)');
    if (!columns.length) return;
    if (columns.some(column => column.name === 'ip')) {
      if (db.prepare('SELECT 1 FROM character_persona_backups WHERE ip IS NOT NULL LIMIT 1').get()) return;
      if (db.pragma('table_info(characters)').some(column => column.name === 'ip')) {
        if (db.prepare('SELECT 1 FROM characters WHERE ip IS NOT NULL LIMIT 1').get()) return;
        db.exec('ALTER TABLE characters DROP COLUMN ip');
      }
      db.exec('ALTER TABLE character_persona_backups DROP COLUMN ip');
    }
    // 新库不建备份表。旧记录只在对应角色确认替换时清理。
    if (!db.prepare('SELECT 1 FROM character_persona_backups LIMIT 1').get()) {
      db.exec('DROP TABLE character_persona_backups');
    }
  }).immediate();
}

function migrateMomentsSchema(db) {
  try {
    const cols = db.prepare(`PRAGMA table_info(characters)`).all();
    if (!cols.some(c => c.name === 'translated_names')) {
      db.exec("ALTER TABLE characters ADD COLUMN translated_names TEXT NOT NULL DEFAULT '{}'");
    }
    if (!cols.find(c => c.name === 'next_moment_at')) {
      db.exec(`ALTER TABLE characters ADD COLUMN next_moment_at DATETIME`);
      console.log('[db] Added characters.next_moment_at column');
    }
    if (!cols.find(c => c.name === 'moments_disabled')) {
      db.exec(`ALTER TABLE characters ADD COLUMN moments_disabled INTEGER DEFAULT 0`);
      console.log('[db] Added characters.moments_disabled column (default 0)');
    }
    migrateMomentPostNpcAuthors(db);
    migrateMomentPostUserAuthors(db);
    // 在旧表重建后建立覆盖索引，按时间读朋友圈目录时无需遍历配图提示词等大字段。
    db.exec(`CREATE INDEX IF NOT EXISTS idx_moment_feed
      ON moment_posts(status, created_at DESC, id DESC, character_id, npc_id)`);
  } catch (err) {
    console.log('[db] migrateMomentsSchema error:', err.message);
  }
}

/**
 * 迁移: town_newspapers 重建为无外键版本。
 * 初版把 character_id 设了 REFERENCES characters(id) ON DELETE SET NULL，角色被删除时
 * 报纸的主角链接会被置空——报纸是"已印出的历史"，不应随角色删除失联。
 */
export function migrateNewspaperDropForeignKey(db) {
  try {
    const fks = db.pragma('foreign_key_list(town_newspapers)');
    if (!Array.isArray(fks) || fks.length === 0) return; // 新库或已迁移
    const fkWasOn = db.pragma('foreign_keys', { simple: true });
    if (fkWasOn) db.pragma('foreign_keys = OFF');
    db.exec(`
      CREATE TABLE town_newspapers_new (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        publish_date TEXT NOT NULL UNIQUE,
        name TEXT NOT NULL DEFAULT '',
        edition INTEGER NOT NULL DEFAULT 1,
        items_json TEXT NOT NULL DEFAULT '[]',
        character_id INTEGER,
        character_event_json TEXT,
        world_state_json TEXT,
        moment_done INTEGER NOT NULL DEFAULT 0,
        complaint_after DATETIME,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      );
      INSERT INTO town_newspapers_new (id, publish_date, name, edition, items_json, character_id, character_event_json, world_state_json, moment_done, complaint_after, created_at)
        SELECT id, publish_date, name, edition, items_json, character_id, character_event_json, world_state_json, moment_done, complaint_after, created_at FROM town_newspapers;
      DROP TABLE town_newspapers;
      ALTER TABLE town_newspapers_new RENAME TO town_newspapers;
    `);
    db.exec(`CREATE INDEX IF NOT EXISTS idx_town_newspapers_date ON town_newspapers(publish_date)`);
    if (fkWasOn) db.pragma('foreign_keys = ON');
    console.log('[db] town_newspapers: dropped character_id foreign key (paper survives character deletion)');
  } catch (err) {
    console.log('[db] migrateNewspaperDropForeignKey error:', err.message);
  }
}

/**
 * 迁移: town_newspapers 加 world_dismissed 列（默认 0）。
 * 读者可在日报里手动「消除影响」当天世界状态；旧库缺列时补齐。
 */
export function migrateNewspaperWorldDismissed(db) {
  try {
    const cols = db.prepare(`PRAGMA table_info(town_newspapers)`).all();
    if (!cols.length) return; // 表还没建（新库走 CREATE TABLE 分支）
    if (!cols.find(c => c.name === 'world_dismissed')) {
      db.exec(`ALTER TABLE town_newspapers ADD COLUMN world_dismissed INTEGER NOT NULL DEFAULT 0`);
      console.log('[db] Added town_newspapers.world_dismissed column (default 0)');
    }
  } catch (err) {
    console.log('[db] migrateNewspaperWorldDismissed error:', err.message);
  }
}

/**
 * M0 相遇结算：town_encounters 加 outcome_json（规则结算的结构化结果）与
 * polished_summary（LLM 润色，仅表现）。可重复执行；旧库旧行两列为空即走兼容路径。
 */
export function dropImagePromptPreparations(db) {
  try {
    const exists = db.prepare("SELECT 1 FROM sqlite_master WHERE type='table' AND name='image_prompt_preparations'").get();
    if (!exists) return;
    const before = db.prepare('SELECT count(*) n FROM image_prompt_preparations').get().n;
    db.exec('DROP TABLE image_prompt_preparations');
    console.log(`[db] 已删除 image_prompt_preparations（${before} 行诊断留档，无读者）`);
  } catch (err) {
    console.log('[db] dropImagePromptPreparations skipped:', err.message);
  }
}

export function migrateTownEncounterOutcome(db) {
  try {
    const cols = db.prepare(`PRAGMA table_info(town_encounters)`).all();
    if (!cols.length) return; // 表还没建（新库走 CREATE TABLE 分支）
    if (!cols.find(c => c.name === 'outcome_json')) {
      db.exec(`ALTER TABLE town_encounters ADD COLUMN outcome_json TEXT DEFAULT NULL`);
      console.log('[db] Added town_encounters.outcome_json column (default NULL)');
    }
    if (!cols.find(c => c.name === 'polished_summary')) {
      db.exec(`ALTER TABLE town_encounters ADD COLUMN polished_summary TEXT DEFAULT ''`);
      console.log('[db] Added town_encounters.polished_summary column (default \'\')');
    }
  } catch (err) {
    console.log('[db] migrateTownEncounterOutcome error:', err.message);
  }
}

function migrateEventsSchema(db) {
  try {
    const cols = db.prepare(`PRAGMA table_info(characters)`).all();
    if (!cols.find(c => c.name === 'events_disabled')) {
      db.exec(`ALTER TABLE characters ADD COLUMN events_disabled INTEGER DEFAULT 0`);
      console.log('[db] Added characters.events_disabled column (default 0)');
    }

    // character_events 加 processing 列：标记分支生成进行中，防止切页后重复提交
    const ceCols = db.prepare(`PRAGMA table_info(character_events)`).all();
    if (!ceCols.find(c => c.name === 'processing')) {
      db.exec(`ALTER TABLE character_events ADD COLUMN processing INTEGER DEFAULT 0`);
      console.log('[db] Added character_events.processing column (default 0)');
    }
  } catch (err) {
    console.log('[db] migrateEventsSchema error:', err.message);
  }
}

/**
 * 迁移: 奇遇强调降格 — character_events 表新增 emphasis_delivered 列
 * 0 = 首轮强调尚未触发，1 = 已触发过首轮强调（后续降格为日程同级）
 */
function migrateEventEmphasisSchema(db) {
  try {
    const cols = db.prepare(`PRAGMA table_info(character_events)`).all();
    if (!cols.find(c => c.name === 'emphasis_delivered')) {
      db.exec(`ALTER TABLE character_events ADD COLUMN emphasis_delivered INTEGER DEFAULT 0`);
      console.log('[db] Added character_events.emphasis_delivered column (default 0)');
    }
  } catch (err) {
    console.log('[db] migrateEventEmphasisSchema error:', err.message);
  }
}

/**
 * 迁移: 防打扰模式 — characters 表新增 dnd_original_state 列
 * 存储被 DND 覆盖前的原始状态 JSON: {"moments_disabled":0,"proactive_disabled":0,"events_disabled":0}
 * NULL 表示该角色当前未被 DND 覆盖
 */
function migrateDisturbSchema(db) {
  try {
    const cols = db.prepare(`PRAGMA table_info(characters)`).all();
    if (!cols.find(c => c.name === 'dnd_original_state')) {
      db.exec(`ALTER TABLE characters ADD COLUMN dnd_original_state TEXT`);
      console.log('[db] Added characters.dnd_original_state column');
    }
  } catch (err) {
    console.log('[db] migrateDisturbSchema error:', err.message);
  }
}

/**
 * 迁移: 允许「系统话题」与「自定义话题」同名共存
 *
 * 上游把 moment_topics.name 设成全局 UNIQUE，于是「自定义一条与系统同名的话题」根本插不进去。
 * 但同名共存是合理需求：用户想用自己的文案，同时保留系统那份，靠 checked 决定抽谁。
 * 所以把约束从 UNIQUE(name) 放宽成 UNIQUE(source, name)（同一来源内仍然不允许重名）。
 *
 * SQLite 不支持直接删除列约束，只能重建表；重建前后字段与数据原样保留。
 */
function migrateMomentTopicAllowDuplicateName(db) {
  try {
    const row = db.prepare(
      "SELECT sql FROM sqlite_master WHERE type='table' AND name='moment_topics'"
    ).get();
    if (!row?.sql) return;
    if (!/name\s+TEXT\s+NOT\s+NULL\s+UNIQUE/i.test(row.sql)) return;   // 已经是新结构，跳过

    db.exec('BEGIN');
    db.exec(`
      CREATE TABLE moment_topics__migrate (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        desc TEXT NOT NULL DEFAULT '',
        source TEXT NOT NULL DEFAULT 'default' CHECK(source IN ('default','custom')),
        is_active INTEGER NOT NULL DEFAULT 1,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        checked INTEGER DEFAULT 1,
        UNIQUE(source, name)
      )
    `);
    db.exec(`
      INSERT INTO moment_topics__migrate (id, name, desc, source, is_active, created_at, updated_at, checked)
      SELECT id, name, desc, source, is_active, created_at, updated_at, checked FROM moment_topics
    `);
    db.exec('DROP TABLE moment_topics');
    db.exec('ALTER TABLE moment_topics__migrate RENAME TO moment_topics');
    db.exec('COMMIT');
    console.log('[db] moment_topics: name 唯一约束放宽为 UNIQUE(source, name)，允许系统/自定义同名共存');
  } catch (err) {
    try { db.exec('ROLLBACK'); } catch { /* 事务可能已提交 */ }
    console.log('[db] migrateMomentTopicAllowDuplicateName error:', err.message);
  }
}

/**
 * 迁移: 朋友圈话题可勾选 — moment_topics 加 checked 列
 *
 * 不能复用 is_active：那张表里 is_active 是「软删除」标记（DELETE 接口把它置 0，
 * 列表就不再返回），拿它当「临时停用」用的话，用户一取消勾选就再也找不回来了。
 * 所以另起 checked：只有 is_active = 1 且 checked = 1 才参与抽题。
 * 默认 1，保证老库升级后行为与现在完全一致。
 */
function migrateMomentTopicCheckedSchema(db) {
  try {
    const cols = db.prepare('PRAGMA table_info(moment_topics)').all();
    if (!cols.find(c => c.name === 'checked')) {
      db.exec('ALTER TABLE moment_topics ADD COLUMN checked INTEGER DEFAULT 1');
      console.log('[db] Added moment_topics.checked column (default 1)');
    }
  } catch (err) {
    console.log('[db] migrateMomentTopicCheckedSchema error:', err.message);
  }
}

/**
 * 迁移: 日程系统 — characters 表新增 schedule 相关列
 */
function migrateScheduleSchema(db) {
  try {
    const cols = db.prepare(`PRAGMA table_info(characters)`).all();
    if (!cols.find(c => c.name === 'schedule_enabled')) {
      db.exec(`ALTER TABLE characters ADD COLUMN schedule_enabled INTEGER DEFAULT 1`);
      console.log('[db] Added characters.schedule_enabled column (default 1)');
    }
    if (!cols.find(c => c.name === 'is_sleeping')) {
      db.exec(`ALTER TABLE characters ADD COLUMN is_sleeping INTEGER DEFAULT 0`);
      console.log('[db] Added characters.is_sleeping column (default 0)');
    }
    if (!cols.find(c => c.name === 'sleep_until')) {
      db.exec(`ALTER TABLE characters ADD COLUMN sleep_until DATETIME`);
      console.log('[db] Added characters.sleep_until column');
    }
    if (!cols.find(c => c.name === 'next_schedule_refresh_at')) {
      db.exec(`ALTER TABLE characters ADD COLUMN next_schedule_refresh_at DATETIME`);
      console.log('[db] Added characters.next_schedule_refresh_at column');
    }
  } catch (err) {
    console.log('[db] migrateScheduleSchema error:', err.message);
  }
}

/**
 * 迁移: 叫醒系统 — characters 表新增 wake 相关列
 */
function migrateWakeSchema(db) {
  try {
    const cols = db.prepare(`PRAGMA table_info(characters)`).all();
    if (!cols.find(c => c.name === 'wake_attempts')) {
      db.exec(`ALTER TABLE characters ADD COLUMN wake_attempts INTEGER DEFAULT 0`);
      console.log('[db] Added characters.wake_attempts column (default 0)');
    }
    if (!cols.find(c => c.name === 'was_door_woken')) {
      db.exec(`ALTER TABLE characters ADD COLUMN was_door_woken INTEGER DEFAULT 0`);
      console.log('[db] Added characters.was_door_woken column (default 0)');
    }
    if (!cols.find(c => c.name === 'temporary_wake_until')) {
      db.exec(`ALTER TABLE characters ADD COLUMN temporary_wake_until DATETIME`);
      console.log('[db] Added characters.temporary_wake_until column');
    }
    if (!cols.find(c => c.name === 'wake_mode')) {
      db.exec(`ALTER TABLE characters ADD COLUMN wake_mode TEXT`);
      console.log('[db] Added characters.wake_mode column');
    }
  } catch (err) {
    console.log('[db] migrateWakeSchema error:', err.message);
  }
}

/**
 * 迁移: moment_comments 新增 auto_trigger + thread_root_id + reply_to_comment_id
 * （朋友圈关系网互动 / 用户楼中楼回复与 @ 点名）
 */
function migrateMomentAutoTrigger(db) {
  try {
    const cols = db.prepare(`PRAGMA table_info(moment_comments)`).all();
    if (!cols.find(c => c.name === 'auto_trigger')) {
      db.exec(`ALTER TABLE moment_comments ADD COLUMN auto_trigger INTEGER DEFAULT 0`);
      console.log('[db] Added moment_comments.auto_trigger column (default 0)');
    }
    if (!cols.find(c => c.name === 'thread_root_id')) {
      db.exec(`ALTER TABLE moment_comments ADD COLUMN thread_root_id INTEGER DEFAULT NULL`);
      console.log('[db] Added moment_comments.thread_root_id column (nullable)');
    }
    if (!cols.find(c => c.name === 'reply_to_comment_id')) {
      db.exec(`ALTER TABLE moment_comments ADD COLUMN reply_to_comment_id INTEGER DEFAULT NULL`);
      console.log('[db] Added moment_comments.reply_to_comment_id column (nullable)');
    }
  } catch (err) {
    console.log('[db] migrateMomentAutoTrigger error:', err.message);
  }
}

/**
 * 迁移: 好感度系统 — user_relationships 和 emotion_snapshots 新增 affinity 列
 */
function migrateAffinitySchema(db) {
  try {
    // user_relationships 表
    const urCols = db.prepare(`PRAGMA table_info(user_relationships)`).all();
    if (!urCols.find(c => c.name === 'affinity')) {
      db.exec(`ALTER TABLE user_relationships ADD COLUMN affinity REAL DEFAULT 50`);
      console.log('[db] Added user_relationships.affinity column (default 50)');
      // 已有关系的行设置为默认值 50
      db.prepare(`UPDATE user_relationships SET affinity = 50 WHERE affinity IS NULL`).run();
    }

    // emotion_snapshots 表
    const esCols = db.prepare(`PRAGMA table_info(emotion_snapshots)`).all();
    if (!esCols.find(c => c.name === 'affinity')) {
      db.exec(`ALTER TABLE emotion_snapshots ADD COLUMN affinity REAL`);
      console.log('[db] Added emotion_snapshots.affinity column');
    }
    if (!esCols.find(c => c.name === 'affinity_delta')) {
      db.exec(`ALTER TABLE emotion_snapshots ADD COLUMN affinity_delta REAL`);
      console.log('[db] Added emotion_snapshots.affinity_delta column');
    }
    if (!esCols.find(c => c.name === 'reason')) {
      db.exec(`ALTER TABLE emotion_snapshots ADD COLUMN reason TEXT`);
      console.log('[db] Added emotion_snapshots.reason column');
    }
  } catch (err) {
    console.log('[db] migrateAffinitySchema error:', err.message);
  }
}

/**
 * 迁移: characters 表新增 proactive 相关列
 * - next_proactive_at: 下次主动聊天时间
 * - proactive_disabled: 是否禁用主动聊天
 * - proactive_last_read_at: 用户最后一次查看该角色主动消息的时间（用于未读红点判断）
 */
function migrateProactiveSchema(db) {
  try {
    const cols = db.prepare(`PRAGMA table_info(characters)`).all();
    if (!cols.find(c => c.name === 'next_proactive_at')) {
      db.exec(`ALTER TABLE characters ADD COLUMN next_proactive_at DATETIME`);
      console.log('[db] Added characters.next_proactive_at column');
    }
    if (!cols.find(c => c.name === 'proactive_disabled')) {
      db.exec(`ALTER TABLE characters ADD COLUMN proactive_disabled INTEGER DEFAULT 0`);
      console.log('[db] Added characters.proactive_disabled column (default 0)');
    }
    if (!cols.find(c => c.name === 'proactive_last_read_at')) {
      db.exec(`ALTER TABLE characters ADD COLUMN proactive_last_read_at DATETIME`);
      console.log('[db] Added characters.proactive_last_read_at column');
    }
    if (!cols.some(c => c.name === 'proactive_last_read_raw_id')) {
      db.transaction(() => {
        db.exec('ALTER TABLE characters ADD COLUMN proactive_last_read_raw_id INTEGER');
        db.exec(`UPDATE characters AS c SET proactive_last_read_raw_id = (
          SELECT COALESCE(MAX(id), 0) FROM raw_messages
          WHERE conversation_id='char_' || c.id AND created_at<=c.proactive_last_read_at
        ) WHERE c.proactive_last_read_at IS NOT NULL`);
      })();
    }
    if (!cols.find(c => c.name === 'proactive_streak')) {
      db.exec(`ALTER TABLE characters ADD COLUMN proactive_streak INTEGER DEFAULT 0`);
      console.log('[db] Added characters.proactive_streak column (default 0)');
    }
    if (!cols.some(c => c.name === 'last_proactive_motives')) {
      db.exec("ALTER TABLE characters ADD COLUMN last_proactive_motives TEXT NOT NULL DEFAULT '[]'");
    }
    if (!cols.some(c => c.name === 'proactive_retry_after')) {
      db.exec('ALTER TABLE characters ADD COLUMN proactive_retry_after DATETIME');
    }

    // messages 表：is_proactive 标记主动聊天消息
    const msgCols = db.prepare(`PRAGMA table_info(messages)`).all();
    if (!msgCols.some(c => c.name === 'speaker')) db.exec('ALTER TABLE messages ADD COLUMN speaker TEXT');
    if (!msgCols.find(c => c.name === 'is_proactive')) {
      db.exec(`ALTER TABLE messages ADD COLUMN is_proactive INTEGER DEFAULT 0`);
      console.log('[db] Added messages.is_proactive column (default 0)');
    }
    // messages 表：event_id 关联奇遇事件（仅分句展示表，不污染 raw_messages）
    if (!msgCols.find(c => c.name === 'event_id')) {
      db.exec(`ALTER TABLE messages ADD COLUMN event_id INTEGER DEFAULT NULL`);
      console.log('[db] Added messages.event_id column (nullable, no FK)');
    }
    // messages 表：gift_type 标记送礼提示行（raw_id 为空，不进模型上下文）
    if (!msgCols.find(c => c.name === 'gift_type')) {
      db.exec(`ALTER TABLE messages ADD COLUMN gift_type TEXT DEFAULT NULL`);
      console.log('[db] Added messages.gift_type column (nullable)');
    }
  } catch (err) {
    console.log('[db] migrateProactiveSchema error:', err.message);
  }
}

/**
 * 迁移: 深度思考 — raw_messages 新增 thinking 列（nullable）
 * 存 planner 的思考+计划原文 JSON（{think, plan}），GET messages 带出供前端历史回看折叠块
 */
function migrateDeepThinkSchema(db) {
  try {
    const rawCols = db.prepare(`PRAGMA table_info(raw_messages)`).all();
    if (!rawCols.find(c => c.name === 'thinking')) {
      db.exec(`ALTER TABLE raw_messages ADD COLUMN thinking TEXT DEFAULT NULL`);
      console.log('[db] Added raw_messages.thinking column');
    }
  } catch (err) {
    console.log('[db] migrateDeepThinkSchema error:', err.message);
  }
}

/**
 * 迁移: 角色立绘 — characters 表新增 standing_url 列
 * 存放角色立绘图片 URL（/images/standing/...），NULL 表示尚未生成
 */
function migrateStandingSchema(db) {
  try {
    const cols = db.prepare(`PRAGMA table_info(characters)`).all();
    if (!cols.find(c => c.name === 'standing_url')) {
      db.exec(`ALTER TABLE characters ADD COLUMN standing_url TEXT`);
      console.log('[db] Added characters.standing_url column');
    }
  } catch (err) {
    console.log('[db] migrateStandingSchema error:', err.message);
  }
}

/**
 * 迁移: 角色文件夹 — 新建 character_folders 表，characters 表新增 folder_id 列
 * 单层分类：一个角色只属于一个文件夹，folder_id 为 NULL 表示「未分类」。
 * 删除文件夹只把成员置回未分类（folder_id = NULL），不动角色本体。
 */
function migrateCharacterFolderSchema(db) {
  try {
    db.exec(`
      CREATE TABLE IF NOT EXISTS character_folders (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL UNIQUE,
        sort_order INTEGER NOT NULL DEFAULT 0,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      );
    `);
    const cols = db.prepare(`PRAGMA table_info(characters)`).all();
    if (!cols.find(c => c.name === 'folder_id')) {
      db.exec(`ALTER TABLE characters ADD COLUMN folder_id INTEGER DEFAULT NULL`);
      console.log('[db] Added characters.folder_id column');
    }
  } catch (err) {
    console.log('[db] migrateCharacterFolderSchema error:', err.message);
  }
}

/**
 * 迁移: AI 小镇 v2（瓦片地图 + 素材库 + 轻量 NPC）
 * - town_maps 加 layers_json / tile_size / world_setting_id / version
 * - town_locations 加 object_id
 * - town_players 加 sprite_asset_id / appearance_desc
 * 新表（town_assets / town_npcs / town_npc_chat_messages）由 CREATE TABLE IF NOT EXISTS 建出
 */
function migrateTownV2Schema(db) {
  try {
    const mapCols = db.prepare(`PRAGMA table_info(town_maps)`).all();
    if (mapCols.length > 0 && !mapCols.find(c => c.name === 'layers_json')) {
      db.exec(`ALTER TABLE town_maps ADD COLUMN layers_json TEXT`);
      db.exec(`ALTER TABLE town_maps ADD COLUMN tile_size INTEGER DEFAULT 32`);
      db.exec(`ALTER TABLE town_maps ADD COLUMN world_setting_id INTEGER`);
      db.exec(`ALTER TABLE town_maps ADD COLUMN version INTEGER DEFAULT 1`);
      console.log('[db] Added town_maps v2 columns (layers_json/tile_size/world_setting_id/version)');
    }
    // v1→v2 行为切换（once 标记）：v1 默认全员进镇；v2 角色默认不进镇（管理面板里手动入住）
    const marker = db.prepare(`SELECT setting_value FROM system_settings WHERE setting_key = 'town_v2_optin_reset'`).get();
    if (!marker && db.prepare(`SELECT name FROM sqlite_master WHERE type='table' AND name='town_characters'`).get()) {
      try {
        db.exec(`UPDATE town_characters SET town_enabled = 0`);
        db.prepare(`INSERT INTO system_settings (setting_key, setting_value) VALUES ('town_v2_optin_reset', '1')`).run();
        console.log('[db] town_characters reset to opt-in (v2 behavior, one-time)');
      } catch { /* 表可能不存在 */ }
    }
    const locCols = db.prepare(`PRAGMA table_info(town_locations)`).all();
    if (locCols.length > 0 && !locCols.find(c => c.name === 'object_id')) {
      db.exec(`ALTER TABLE town_locations ADD COLUMN object_id INTEGER`);
      console.log('[db] Added town_locations.object_id column');
    }
    // 居民成为聊天角色后记录对应的 characters.id，未邀请时为 NULL。
    const npcCols = db.prepare(`PRAGMA table_info(town_npcs)`).all();
    if (npcCols.length > 0 && !npcCols.find(c => c.name === 'character_id')) {
      db.exec(`ALTER TABLE town_npcs ADD COLUMN character_id INTEGER`);
      console.log('[db] Added town_npcs.character_id column');
    }
    // 向导「一句话人设」：人格卡生成种子，重掷人格卡时复用（旧库无此列）
    if (npcCols.length > 0 && !npcCols.find(c => c.name === 'brief')) {
      db.exec(`ALTER TABLE town_npcs ADD COLUMN brief TEXT DEFAULT ''`);
      console.log('[db] Added town_npcs.brief column');
    }
    // 向导提前建档：map_id 需可空（建档时地图尚未生成）
    const mapIdCol = npcCols.find(c => c.name === 'map_id');
    if (mapIdCol && mapIdCol.notnull) {
      const chatExists = db.prepare(`SELECT name FROM sqlite_master WHERE type='table' AND name='town_npc_chat_messages'`).get();
      if (chatExists) db.exec('DELETE FROM town_npc_chat_messages');
      db.exec(`
        CREATE TABLE town_npcs_new (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          map_id INTEGER,
          display_name TEXT NOT NULL,
          persona TEXT DEFAULT '',
          brief TEXT DEFAULT '',
          appearance_desc TEXT DEFAULT '',
          job TEXT DEFAULT '', home_location_id INTEGER,
          routine_json TEXT DEFAULT '[]',
          traits_json TEXT DEFAULT '{}',
          sprite_ready INTEGER DEFAULT 0,
          town_enabled INTEGER DEFAULT 1,
          character_id INTEGER,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        );
        INSERT INTO town_npcs_new (id, map_id, display_name, persona, brief, appearance_desc, job, home_location_id, routine_json, traits_json, sprite_ready, town_enabled, character_id, created_at)
          SELECT id, map_id, display_name, persona, brief, appearance_desc, job, home_location_id, routine_json, traits_json, sprite_ready, town_enabled, character_id, created_at FROM town_npcs;
        DROP TABLE town_npcs;
        ALTER TABLE town_npcs_new RENAME TO town_npcs;
      `);
      console.log('[db] town_npcs.map_id made nullable (wizard early-create)');
    }
    const playerCols = db.prepare(`PRAGMA table_info(town_players)`).all();
    if (playerCols.length > 0 && !playerCols.find(c => c.name === 'sprite_asset_id')) {
      db.exec(`ALTER TABLE town_players ADD COLUMN sprite_asset_id INTEGER`);
      db.exec(`ALTER TABLE town_players ADD COLUMN appearance_desc TEXT DEFAULT ''`);
      console.log('[db] Added town_players v2 columns (sprite_asset_id/appearance_desc)');
    }
    // town_agent_state：v1 主键是 character_id（带 characters 外键），NPC 无法落库 → 整表重建
    // （v1 快照绑定已作废的种子地图，无保留价值）
    const agentCols = db.prepare(`PRAGMA table_info(town_agent_state)`).all();
    if (agentCols.length > 0 && agentCols.find(c => c.name === 'character_id')) {
      db.exec(`DROP TABLE town_agent_state`);
      db.exec(`
        CREATE TABLE town_agent_state (
          agent_key TEXT PRIMARY KEY,
          grid_x INTEGER,
          grid_y INTEGER,
          path_json TEXT DEFAULT '[]',
          current_location_id INTEGER,
          activity_text TEXT DEFAULT '',
          updated_at DATETIME
        )
      `);
      console.log('[db] town_agent_state rebuilt with agent_key primary key (v2)');
    }
  } catch (err) {
    console.log('[db] migrateTownV2Schema error:', err.message);
  }
}

/**
 * 迁移: AI 小镇多地图
 * - town_maps 加 status（出行目录只列 ready）
 * - town_players 加 map_id（玩家所在地图 = 聚焦口径的权威来源）
 * - town_characters 加 map_id（入住镇），旧数据按住宅所在图回填，缺住宅落到默认图
 * - town_npcs.map_id 为空的历史行（向导提前建档）落到默认图
 * - town_locations 的 key 唯一约束从「全库唯一」改为「图内唯一」（重建表，行 id 原样保留）
 * - town_agent_state 主键从 agent_key 改为 (agent_key, map_id)（重建表，旧快照归入默认图）
 * 幂等：已迁移的库不会重复重建。
 */
export function migrateTownMultiMapSchema(db) {
  try {
    const tableSql = name => db.prepare(`SELECT sql FROM sqlite_master WHERE type='table' AND name=?`).get(name)?.sql || '';
    const columns = name => db.prepare(`PRAGMA table_info(${name})`).all().map(c => c.name);
    const defaultMapId = db.prepare('SELECT id FROM town_maps ORDER BY id LIMIT 1').get()?.id ?? null;

    const mapCols = columns('town_maps');
    if (mapCols.length > 0 && !mapCols.includes('status')) {
      db.exec(`ALTER TABLE town_maps ADD COLUMN status TEXT NOT NULL DEFAULT 'ready'`);
      console.log('[db] Added town_maps.status column (multi-map)');
    }

    const playerCols = columns('town_players');
    if (playerCols.length > 0 && !playerCols.includes('map_id')) {
      db.exec('ALTER TABLE town_players ADD COLUMN map_id INTEGER');
      console.log('[db] Added town_players.map_id column (multi-map)');
    }

    const charCols = columns('town_characters');
    if (charCols.length > 0 && !charCols.includes('map_id')) {
      db.exec('ALTER TABLE town_characters ADD COLUMN map_id INTEGER');
      console.log('[db] Added town_characters.map_id column (multi-map)');
    }

    // 旧库单图：地点归属天然就是默认图；居民、角色、玩家与快照按默认图补齐
    if (defaultMapId != null) {
      db.prepare('UPDATE town_npcs SET map_id = ? WHERE map_id IS NULL').run(defaultMapId);
      db.prepare(`UPDATE town_characters SET map_id = (SELECT map_id FROM town_locations WHERE id = town_characters.home_location_id)
        WHERE home_location_id IS NOT NULL AND map_id IS NULL`).run();
      db.prepare('UPDATE town_characters SET map_id = ? WHERE map_id IS NULL').run(defaultMapId);
      db.prepare('UPDATE town_players SET map_id = ? WHERE map_id IS NULL').run(defaultMapId);
    }

    const fkWasOn = db.pragma('foreign_keys', { simple: true });
    // 重建表：先建新表并逐列搬运（保留行 id），再换名。外键约束临时关闭。
    const rebuild = (name, { create, columns: nextColumns, select }) => {
      if (fkWasOn) db.pragma('foreign_keys = OFF');
      try {
        db.transaction(() => {
          db.exec(`DROP TABLE IF EXISTS ${name}_multimap_mig`);
          db.exec(create);
          db.exec(`INSERT INTO ${name}_multimap_mig (${nextColumns.join(', ')}) SELECT ${select} FROM ${name}`);
          db.exec(`DROP TABLE ${name}`);
          db.exec(`ALTER TABLE ${name}_multimap_mig RENAME TO ${name}`);
        })();
      } finally {
        if (fkWasOn) db.pragma('foreign_keys = ON');
      }
    };

    const locSql = tableSql('town_locations');
    if (locSql && !locSql.includes('UNIQUE(map_id, key)')) {
      const cols = columns('town_locations');
      rebuild('town_locations', {
        create: `CREATE TABLE town_locations_multimap_mig (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          map_id INTEGER NOT NULL REFERENCES town_maps(id) ON DELETE CASCADE,
          key TEXT NOT NULL,
          name TEXT NOT NULL,
          aliases_json TEXT NOT NULL DEFAULT '[]',
          kind TEXT NOT NULL DEFAULT 'place' CHECK(kind IN ('home','place','outdoor')),
          grid_x INTEGER NOT NULL,
          grid_y INTEGER NOT NULL,
          radius INTEGER NOT NULL DEFAULT 2,
          ambient TEXT DEFAULT '',
          object_id INTEGER,
          business_kind TEXT,
          capabilities_json TEXT,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          UNIQUE(map_id, key)
        )`,
        columns: cols,
        select: cols.join(', '),
      });
      db.exec('CREATE INDEX IF NOT EXISTS idx_town_locations_map ON town_locations(map_id)');
      console.log('[db] Rebuilt town_locations with UNIQUE(map_id, key) (multi-map)');
    }

    const agentSql = tableSql('town_agent_state');
    if (agentSql && !agentSql.includes('PRIMARY KEY (agent_key, map_id)')) {
      const cols = columns('town_agent_state');
      if (defaultMapId == null) {
        // 没有地图可归属的库（升级后还没开镇）：旧快照本就无意义，清空后照样重建表结构，
        // 否则后续 persistAgent 的 ON CONFLICT(agent_key, map_id) 会因为旧主键直接报错。
        db.exec('DELETE FROM town_agent_state');
      }
      const carried = cols.filter(c => c !== 'agent_key');
      rebuild('town_agent_state', {
        create: `CREATE TABLE town_agent_state_multimap_mig (
          agent_key TEXT NOT NULL,
          map_id INTEGER NOT NULL,
          grid_x INTEGER,
          grid_y INTEGER,
          path_json TEXT DEFAULT '[]',
          current_location_id INTEGER,
          activity_text TEXT DEFAULT '',
          updated_at DATETIME,
          PRIMARY KEY (agent_key, map_id)
        )`,
        columns: ['agent_key', 'map_id', ...carried],
        // 表已清空时这里没有行，取值只为满足 NOT NULL 的列定义
        select: `agent_key, ${defaultMapId ?? 0}, ${carried.join(', ')}`,
      });
      console.log('[db] Rebuilt town_agent_state keyed by (agent_key, map_id) (multi-map)');
    }
  } catch (err) {
    console.log('[db] migrateTownMultiMapSchema error:', err.message);
  }
}

/**
 * 迁移: 好感度回归系统
 * - user_relationships 表新增 last_interaction_at（记录最近一次互动时间）
 * - 新建 gift_history 表（全局冷却记录，含送礼与宝箱开箱的冷却检查）
 */
function migrateAffinityRegressionSchema(db) {
  try {
    // user_relationships 表
    const urCols = db.prepare(`PRAGMA table_info(user_relationships)`).all();
    if (!urCols.find(c => c.name === 'last_interaction_at')) {
      db.exec(`ALTER TABLE user_relationships ADD COLUMN last_interaction_at DATETIME`);
      console.log('[db] Added user_relationships.last_interaction_at column');
    }

    // gift_history 表：全局冷却（跟系统不跟角色），仅需 gift_type + created_at。
    // chest = 每日宝箱开箱冷却（与送礼同构的惰性冷却记录，见 itemService.getChestState）
    const ghCols = db.prepare(`PRAGMA table_info(gift_history)`).all();
    const hasCharId = ghCols.some(c => c.name === 'character_id');
    if (ghCols.length === 0) {
      db.exec(`
        CREATE TABLE IF NOT EXISTS gift_history (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          gift_type TEXT NOT NULL CHECK(gift_type IN ('small','large','chest')),
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        );
      `);
      console.log('[db] Created gift_history table (global cooldown)');
    } else if (hasCharId) {
      // 迁移：去掉 character_id，改为全局冷却，每种礼物只保留最新一条
      db.exec(`DROP TABLE IF EXISTS gift_history_new`);
      db.exec(`CREATE TABLE gift_history_new (id INTEGER PRIMARY KEY AUTOINCREMENT, gift_type TEXT NOT NULL CHECK(gift_type IN ('small','large','chest')), created_at DATETIME DEFAULT CURRENT_TIMESTAMP)`);
      db.exec(`INSERT INTO gift_history_new (gift_type, created_at) SELECT gift_type, MAX(created_at) FROM gift_history GROUP BY gift_type`);
      db.exec(`DROP TABLE gift_history`);
      db.exec(`ALTER TABLE gift_history_new RENAME TO gift_history`);
      console.log('[db] gift_history migrated to global cooldown (removed character_id, deduplicated)');
    } else {
      // 兜底：v3.2.0 前建的全局表 CHECK 不含 chest 且无 character_id，走不到上面两个分支——
      // 开箱冷却 INSERT 会 CHECK 失败并被 recordChestOpen 静默吞掉 → 可无限开箱，按建表 SQL 检测后重建
      const tableSql = db.prepare(`SELECT sql FROM sqlite_master WHERE type = 'table' AND name = 'gift_history'`).get()?.sql || '';
      if (!tableSql.includes(`'chest'`)) {
        db.exec(`DROP TABLE IF EXISTS gift_history_new`);
        db.exec(`CREATE TABLE gift_history_new (id INTEGER PRIMARY KEY AUTOINCREMENT, gift_type TEXT NOT NULL CHECK(gift_type IN ('small','large','chest')), created_at DATETIME DEFAULT CURRENT_TIMESTAMP)`);
        db.exec(`INSERT INTO gift_history_new (gift_type, created_at) SELECT gift_type, MAX(created_at) FROM gift_history WHERE gift_type IN ('small','large','chest') GROUP BY gift_type`);
        db.exec(`DROP TABLE gift_history`);
        db.exec(`ALTER TABLE gift_history_new RENAME TO gift_history`);
        // backpack_items 只由开箱写入，用最近一次开箱时间回填冷却（无开箱记录则不回填）
        const lastItem = db.prepare(`SELECT MAX(acquired_at) AS acquired_at FROM backpack_items
          WHERE owner_key = 'me' AND source_type IN ('legacy_chest', 'chest')`).get();
        if (lastItem?.acquired_at) {
          db.prepare(`INSERT INTO gift_history (gift_type, created_at) VALUES ('chest', ?)`).run(lastItem.acquired_at);
        }
        console.log(`[db] gift_history CHECK 缺 chest，已重建补齐${lastItem?.acquired_at ? `（开箱冷却回填至 ${lastItem.acquired_at}）` : ''}`);
      }
    }

    // 启动时去重：每种类型只保留最新一条（冷却只看最近一次）
    for (const type of ['small', 'large', 'chest']) {
      const rows = db.prepare(`SELECT id FROM gift_history WHERE gift_type = ? ORDER BY id DESC`).all(type);
      if (rows.length > 1) {
        const keepId = rows[0].id;
        db.prepare(`DELETE FROM gift_history WHERE gift_type = ? AND id != ?`).run(type, keepId);
        console.log(`[db] gift_history pruned ${rows.length - 1} old ${type} row(s), kept #${keepId}`);
      }
    }

    // chest_opens 已并入本表（gift_type='chest'）：搬最后一次开箱时间（保住进行中的冷却）后删表
    const hasChestOpens = db.prepare(`SELECT name FROM sqlite_master WHERE type='table' AND name='chest_opens'`).get();
    if (hasChestOpens) {
      const lastOpen = db.prepare(`SELECT opened_at FROM chest_opens ORDER BY id DESC LIMIT 1`).get();
      const lastChest = db.prepare(`SELECT created_at FROM gift_history WHERE gift_type = 'chest' ORDER BY id DESC LIMIT 1`).get();
      if (lastOpen && (!lastChest || String(lastOpen.opened_at) > String(lastChest.created_at))) {
        db.prepare(`DELETE FROM gift_history WHERE gift_type = 'chest'`).run();
        db.prepare(`INSERT INTO gift_history (gift_type, created_at) VALUES ('chest', ?)`).run(lastOpen.opened_at);
      }
      db.exec(`DROP TABLE chest_opens`);
      console.log('[db] chest_opens merged into gift_history (gift_type=chest) and dropped');
    }
  } catch (err) {
    console.log('[db] migrateAffinityRegressionSchema error:', err.message);
  }
}

/**
 * 迁移: artist_favorites.artist 加 UNIQUE 约束（防止重复收藏）
 */
function migrateArtistFavoritesUnique(db) {
  try {
    db.exec(`CREATE UNIQUE INDEX idx_artist_fav_artist ON artist_favorites(artist)`);
    console.log('[db] Added UNIQUE index on artist_favorites.artist');
  } catch (err) {
    // 索引已存在则忽略
    if (!err.message.includes('already exists')) {
      console.log('[db] migrateArtistFavoritesUnique error:', err.message);
    }
  }
}

/**
 * 迁移: moment_unread 计数 → 时序方案 (last_moments_seen_at)
 *
 * 旧方案：moment_unread 表中维护一个 count 整数，broadcastNewPost +1，markRead 清零。
 * 新方案：system_settings 中存 last_moments_seen_at 时间戳，
 *         未读数 = COUNT(*) FROM moment_posts WHERE created_at > last_moments_seen_at。
 *
 * 迁移时尽可能保留旧计数的语义：如果旧 count = N，则 last_moments_seen_at
 * 设为第 N 篇最旧未读帖子的 created_at（即从该帖之后开始算未读）。
 */
function migrateMomentUnreadToTimestamp(db) {
  try {
    // 检查旧表是否存在
    const tableExists = db.prepare(
      `SELECT name FROM sqlite_master WHERE type = 'table' AND name = 'moment_unread'`
    ).get();

    if (!tableExists) {
      // 全新安装：直接种子默认值（epoch，所有帖子都视为已读）
      seedLastMomentsSeenAt(db, new Date(0).toISOString());
      return;
    }

    // 读旧计数
    const oldRow = db.prepare(`SELECT count FROM moment_unread WHERE id = 1`).get();
    const oldCount = oldRow ? oldRow.count : 0;

    let lastSeenAt;
    if (oldCount > 0) {
      // 第 N 篇最旧未读帖子 = 按时间升序的第 oldCount 篇（跳过已读的）
      // OFFSET oldCount - 1：第 1 篇未读是最旧的未读帖
      const boundary = db.prepare(
        `SELECT created_at FROM moment_posts WHERE status = 'done' ORDER BY created_at DESC LIMIT 1 OFFSET ?`
      ).get(oldCount);

      if (boundary && boundary.created_at) {
        // last_moments_seen_at = 边界帖的 created_at（created_at > last_seen 会包含该帖及更新的）
        // 为了让 COUNT(*) WHERE created_at > last_seen 刚好 = oldCount，
        // 设 last_seen = 边界帖 created_at 的前一秒
        const boundaryDate = new Date(boundary.created_at.replace(' ', 'T') + 'Z');
        boundaryDate.setSeconds(boundaryDate.getSeconds() - 1);
        lastSeenAt = boundaryDate.toISOString();
      } else {
        // 没有帖子，置为当前时间
        lastSeenAt = new Date().toISOString();
      }
    } else {
      // count = 0：全部已读，设为当前时间
      lastSeenAt = new Date().toISOString();
    }

    seedLastMomentsSeenAt(db, lastSeenAt);
    console.log(`[db] migrateMomentUnreadToTimestamp: old count=${oldCount} → last_seen=${lastSeenAt}`);

    // 删除旧表
    db.exec(`DROP TABLE IF EXISTS moment_unread`);
    console.log('[db] Dropped legacy moment_unread table');
  } catch (err) {
    console.log('[db] migrateMomentUnreadToTimestamp error:', err.message);
  }
}

/** 种子 last_moments_seen_at（如已存在则保留现有值） */
function seedLastMomentsSeenAt(db, defaultValue) {
  db.prepare(
    `INSERT OR IGNORE INTO system_settings (setting_key, setting_value) VALUES (?, ?)`
  ).run('last_moments_seen_at', defaultValue);
}

function rebuildFtsIndex(db) {
  // ── 轻量完整性检查：不每次清空重建，只在确实损坏或计数不一致时才处理 ──
  let ftsOk = false;
  let ftsCount = 0;
  try {
    ftsCount = db.prepare(`SELECT count(*) AS c FROM messages_fts`).get().c;
    ftsOk = true;
  } catch (err) {
    if (err.code === 'SQLITE_CORRUPT_VTAB') {
      console.log('[db] FTS5 table corrupted, recreating...');
      // 先删触发器（它们依赖 messages_fts）
      db.exec(`DROP TRIGGER IF EXISTS messages_ai`);
      db.exec(`DROP TRIGGER IF EXISTS messages_ad`);
      db.exec(`DROP TRIGGER IF EXISTS messages_au`);
      // 删掉损坏的虚拟表
      db.exec(`DROP TABLE IF EXISTS messages_fts`);
      // 重建
      db.exec(`
        CREATE VIRTUAL TABLE messages_fts USING fts5(
          content,
          content='messages',
          content_rowid='id'
        );
      `);
      // 重建触发器
      db.exec(`
        CREATE TRIGGER messages_ai AFTER INSERT ON messages BEGIN
          INSERT INTO messages_fts(rowid, content) VALUES (new.id, new.content);
        END;
      `);
      db.exec(`
        CREATE TRIGGER messages_ad AFTER DELETE ON messages BEGIN
          INSERT INTO messages_fts(messages_fts, rowid, content) VALUES ('delete', old.id, old.content);
        END;
      `);
      db.exec(`
        CREATE TRIGGER messages_au AFTER UPDATE ON messages BEGIN
          INSERT INTO messages_fts(messages_fts, rowid, content) VALUES ('delete', old.id, old.content);
          INSERT INTO messages_fts(rowid, content) VALUES (new.id, new.content);
        END;
      `);
    } else {
      throw err;
    }
  }

  // 只在 FTS 损坏或计数不一致时才全量重建
  const msgCount = db.prepare(`SELECT count(*) AS c FROM messages`).get().c;
  if (!ftsOk || ftsCount !== msgCount) {
    if (ftsOk) {
      // 表完好但计数不一致 — 清空后重建
      try {
        db.exec(`DELETE FROM messages_fts`);
      } catch (delErr) {
        console.log('[db] DELETE FROM messages_fts failed, dropping and recreating...');
        db.exec(`DROP TABLE IF EXISTS messages_fts`);
        db.exec(`CREATE VIRTUAL TABLE messages_fts USING fts5(content, content='messages', content_rowid='id')`);
      }
    }
    const msgs = db.prepare(`SELECT id, content FROM messages`).all();
    if (msgs.length > 0) {
      const insert = db.prepare(`INSERT INTO messages_fts(rowid, content) VALUES (?, ?)`);
      for (const m of msgs) {
        insert.run(m.id, m.content);
      }
      console.log(`[db] FTS5 index rebuilt: ${msgs.length} messages indexed`);
    }
  }
}

export function closeDb() {
  if (db) {
    db.close();
    db = null;
  }
}

/**
 * 强制重建 FTS5 索引。当写入操作（DELETE/INSERT/UPDATE on messages）
 * 因 FTS 虚拟表损坏（SQLITE_CORRUPT_VTAB）而失败时，路由层可调用此函数
 * 完全重建 FTS 表结构和索引，之后重试原操作即可成功。
 */
export function repairFtsIndex() {
  const database = getDb();
  console.log('[db] repairFtsIndex: full FTS rebuild...');

  // 1. 删触发器（它们依赖 messages_fts）
  database.exec(`DROP TRIGGER IF EXISTS messages_ai`);
  database.exec(`DROP TRIGGER IF EXISTS messages_ad`);
  database.exec(`DROP TRIGGER IF EXISTS messages_au`);

  // 2. 删损坏的虚拟表
  database.exec(`DROP TABLE IF EXISTS messages_fts`);

  // 3. 重建 FTS 表结构
  database.exec(`
    CREATE VIRTUAL TABLE messages_fts USING fts5(
      content,
      content='messages',
      content_rowid='id'
    );
  `);

  // 4. 重建触发器
  database.exec(`
    CREATE TRIGGER messages_ai AFTER INSERT ON messages BEGIN
      INSERT INTO messages_fts(rowid, content) VALUES (new.id, new.content);
    END;
  `);
  database.exec(`
    CREATE TRIGGER messages_ad AFTER DELETE ON messages BEGIN
      INSERT INTO messages_fts(messages_fts, rowid, content) VALUES ('delete', old.id, old.content);
    END;
  `);
  database.exec(`
    CREATE TRIGGER messages_au AFTER UPDATE ON messages BEGIN
      INSERT INTO messages_fts(messages_fts, rowid, content) VALUES ('delete', old.id, old.content);
      INSERT INTO messages_fts(rowid, content) VALUES (new.id, new.content);
    END;
  `);

  // 5. 全量重建索引
  const msgs = database.prepare(`SELECT id, content FROM messages`).all();
  if (msgs.length > 0) {
    const insert = database.prepare(`INSERT INTO messages_fts(rowid, content) VALUES (?, ?)`);
    for (const m of msgs) {
      insert.run(m.id, m.content);
    }
    console.log(`[db] repairFtsIndex: ${msgs.length} messages re-indexed`);
  }
  console.log('[db] repairFtsIndex: done');
}

// ── 世界观 / 全局规则仓储已下沉到 db/worldRepository.js（缩小本模块体积）──
// 函数由 worldRepository 提供，此处兼容再导出；db 句柄在 getDb() 打开时注入。
export {
  getActiveGlobalRules,
  getWorldSetting,
  getSystemRulesWithWorld,
  getGlobalRule,
  getSystemRules,
  listWorldSettings,
  getActiveWorldSetting,
  getActiveWorldTier,
  normalizeWorldTier,
  getWorldSettingById,
  createWorldSetting,
  updateWorldSetting,
  deleteWorldSetting,
  activateWorldSetting,
} from './worldRepository.js';

// ── 系统设置已下沉到 db/settings.js（打破 config↔db 循环依赖）──
// getSetting/setSetting/SETTING_TO_CONFIG/loadSystemSettings 均由 settings.js 提供，
// 此处仅做兼容再导出，既有 import 路径不受影响。
export { getSetting, setSetting, SETTING_TO_CONFIG } from './settings.js';


// 迁移: 世界生成配置改为 system_settings 存储；首次启动写入与前端一致的默认值。
function migrateTownGenerationSettings(db) {
  try {
    const existing = db.prepare("SELECT setting_value FROM system_settings WHERE setting_key = 'town_generation_settings'").get();
    if (existing) return;

    // Upgrade compatibility: carry over a style preference that is still in the wizard state file.
    let styleTags = '';
    try {
      const statePath = path.resolve(__dirname, '..', '..', 'data', 'town', 'init-state.json');
      if (fs.existsSync(statePath)) {
        const state = JSON.parse(fs.readFileSync(statePath, 'utf8'));
        styleTags = String(state?.blueprint?.styleTags || '').slice(0, 200);
      }
    } catch { /* init state is optional */ }
    db.prepare("INSERT INTO system_settings (setting_key, setting_value) VALUES ('town_generation_settings', ?)").run(JSON.stringify({
      styleTags,
      steps: {
        tiles: { prefix: 'pixel art, game sprite, white background', artist: '@ebora', loras: [] },
        buildings: { prefix: 'pixel art, game sprite, white background', artist: '@ebora', loras: [] },
        npcs: { prefix: 'pixel art, game sprite, mini human sized, full body', artist: '@ebora', loras: [], portraitLoras: false },
        player: { prefix: 'pixel art, game sprite, mini human sized, full body', artist: '@ebora', loras: [], portraitLoras: false },
      },
    }));
    console.log('[db] system_settings: seeded town_generation_settings');
  } catch (err) {
    console.log('[db] migrateTownGenerationSettings error:', err.message);
  }
}

/**
 * 迁移: characters 表新增 lora 列（仅保留 custom_workflow 和 loras）
 */
function migrateLoraSchema(db) {
  try {
    const cols = db.prepare(`PRAGMA table_info(characters)`).all();
    if (!cols.find(c => c.name === 'custom_workflow')) {
      db.exec(`ALTER TABLE characters ADD COLUMN custom_workflow TEXT`);
      console.log('[db] Added characters.custom_workflow column');
    }
  } catch (err) {
    console.log('[db] migrateLoraSchema error:', err.message);
  }
}

/**
 * characters 表 loras JSON 列
 * 格式: [{"path":"xxx.safetensors","weight":1,"triggerWord":"xxx"}]
 */
function migrateLorasArraySchema(db) {
  try {
    const cols = db.prepare(`PRAGMA table_info(characters)`).all();
    if (!cols.find(c => c.name === 'loras')) {
      db.exec(`ALTER TABLE characters ADD COLUMN loras TEXT DEFAULT '[]'`);
      console.log('[db] Added characters.loras column (JSON array, default [])');
    }
  } catch (err) {
    console.log('[db] migrateLorasArraySchema error:', err.message);
  }
}

/**
 * characters 表 artist_override 列（角色单独画师串，非空时覆盖系统画师串）
 */
function migrateArtistOverrideSchema(db) {
  try {
    const cols = db.prepare(`PRAGMA table_info(characters)`).all();
    if (!cols.find(c => c.name === 'artist_override')) {
      db.exec(`ALTER TABLE characters ADD COLUMN artist_override TEXT`);
      console.log('[db] Added characters.artist_override column');
    }
  } catch (err) {
    console.log('[db] migrateArtistOverrideSchema error:', err.message);
  }
}

// Retain readable profiles and keep the original value in this same database before repairing it.
function migrateLlmProfiles(db) {
  db.transaction(() => {
    const read = db.prepare('SELECT setting_value FROM system_settings WHERE setting_key = ?').pluck();
    const write = db.prepare('INSERT OR REPLACE INTO system_settings (setting_key, setting_value, updated_at) VALUES (?, ?, CURRENT_TIMESTAMP)');
    const raw = read.get('llm_profiles');
    const { profiles, damaged } = parseStoredLlmProfiles(raw);
    const activeId = read.get('active_llm_profile_id');
    const storedDefault = profiles.find(profile => profile.id === activeId);
    let selected = canRestoreStoredLlmProfile(storedDefault) ? storedDefault : profiles.find(canRestoreStoredLlmProfile);
    let created = false;
    if (!selected) {
      // Connection fields predate profiles. Read older DB-only settings before normal settings hydration.
      const { llm, features } = config;
      const savedBool = (key, fallback) => ['true', '1'].includes(read.get(key) ?? String(fallback));
      const fallback = {
        id: 'p_' + randomUUID(), name: '默认配置', createdAt: new Date().toISOString(),
        connectionType: read.get('llm_connection_type') || llm._connectionType,
        vertexRegion: read.get('llm_vertex_region') || llm.vertexRegion,
        vertexServiceAccount: read.get('llm_vertex_service_account') ?? llm.vertexServiceAccount,
        apiKey: llm._apiKey || '', baseURL: llm._baseURL, model: llm._model,
        thinkingMode: llm._thinkingMode, maxTokens: llm._maxTokens,
        headers: llm._headers, extraBody: llm._extraBody,
        serializeBackgroundLLM: savedBool('feature_serializeBackgroundLLM', features.serializeBackgroundLLM),
        mergeMessages: savedBool('feature_mergeMessages', features.mergeMessages),
        backgroundConcurrency: Number(read.get('feature_backgroundLLMMaxConcurrency')) || features.backgroundLLMMaxConcurrency,
      };
      if (!profiles.length || canRestoreStoredLlmProfile(fallback)) {
        profiles.push(fallback);
        created = true;
        selected = fallback;
      } else {
        // All available sources need user input. Preserve the selected entry for editing on restart.
        selected = storedDefault || profiles[0];
      }
    }
    if (damaged || (created && profiles.length > 1) || (storedDefault && selected !== storedDefault)) {
      db.prepare("INSERT OR IGNORE INTO system_settings (setting_key, setting_value) VALUES ('llm_profiles_recovery_backup', ?)").run(raw);
      console.warn('[db] LLM 配置记录异常，已在本地数据库保留原文并恢复可读取的配置');
    }
    if (damaged || created) write.run('llm_profiles', JSON.stringify(profiles));
    if (selected.id !== activeId) {
      write.run('active_llm_profile_id', selected.id);
      if (activeId) console.warn('[db] 已恢复默认 LLM 配置');
    }
  }).immediate();
}

// 迁移: 将 global_rules.world_setting 移至 world_settings 表（idempotent）
function migrateWorldSettings(db) {
  try {
    const existing = db.prepare(`SELECT rule_content FROM global_rules WHERE rule_key = 'world_setting'`).get();
    if (!existing) return;

    const raw = existing.rule_content || '';
    const match = raw.match(/^<world_setting>\s*([\s\S]*?)\s*<\/world_setting>$/);
    const content = match ? match[1] : raw;

    const already = db.prepare(`SELECT id FROM world_settings`).get();
    if (content.trim() && !already) {
      db.prepare(
        `INSERT INTO world_settings (name, content, is_active, sort_order) VALUES (?, ?, 1, 0)`
      ).run('默认世界观', content);
      console.log('[db] migrateWorldSettings: moved existing world_setting to world_settings table');
    }

    // 迁移后删除旧行：残留会导致 getWorldSetting 回退时读到过期世界观
    db.prepare(`DELETE FROM global_rules WHERE rule_key = 'world_setting'`).run();
    console.log('[db] migrateWorldSettings: removed legacy global_rules.world_setting row');
  } catch (err) {
    console.log('[db] migrateWorldSettings error:', err.message);
  }
}

// 空表补一套默认激活世界观（idempotent：仅在 world_settings 无任何行时插入）
export function seedDefaultWorldSetting(db) {
  try {
    const already = db.prepare(`SELECT id FROM world_settings LIMIT 1`).get();
    if (already) return;
    db.prepare(
      `INSERT INTO world_settings (name, content, is_active, sort_order) VALUES (?, '', 1, 0)`
    ).run('默认世界观');
    console.log('[db] seedDefaultWorldSetting: created default active world setting');
  } catch (err) {
    console.log('[db] seedDefaultWorldSetting error:', err.message);
  }
}

// 迁移: 信箱系统 — mailbox_letters 表（由 CREATE TABLE IF NOT EXISTS 保证，仅新增索引）
function migrateMailboxSchema(db) {
  try {
    db.exec(`CREATE INDEX IF NOT EXISTS idx_mailbox_character_id ON mailbox_letters(character_id)`);
    db.exec(`CREATE INDEX IF NOT EXISTS idx_mailbox_status ON mailbox_letters(status)`);
    db.exec(`CREATE INDEX IF NOT EXISTS idx_mailbox_reply_at ON mailbox_letters(reply_at)`);
    const cols = db.prepare(`PRAGMA table_info(mailbox_letters)`).all();
    if (!cols.find(c => c.name === 'auto_read')) {
      db.exec(`ALTER TABLE mailbox_letters ADD COLUMN auto_read INTEGER NOT NULL DEFAULT 0`);
      console.log('[db] Added mailbox_letters.auto_read column');
    }
    if (!cols.find(c => c.name === 'speech_job_id')) {
      db.exec(`ALTER TABLE mailbox_letters ADD COLUMN speech_job_id TEXT DEFAULT ''`);
      console.log('[db] Added mailbox_letters.speech_job_id column');
    }
  } catch (err) {
    console.log('[db] migrateMailboxSchema error:', err.message);
  }
}

/**
 * 迁移: 手写字体 — characters 表新增 handwriting_font 列
 */
function migrateHandwritingFont(db) {
  try {
    const cols = db.prepare(`PRAGMA table_info(characters)`).all();
    if (!cols.find(c => c.name === 'handwriting_font')) {
      db.exec(`ALTER TABLE characters ADD COLUMN handwriting_font TEXT DEFAULT ''`);
      console.log('[db] Added characters.handwriting_font column');
    }
  } catch (err) {
    console.log('[db] migrateHandwritingFont error:', err.message);
  }
}

/**
 * 迁移: 角色聊天背景 — characters 表新增 chat_bg_path 列
 */
export function migrateChatBgSchema(db) {
  try {
    const cols = db.prepare(`PRAGMA table_info(characters)`).all();
    if (!cols.find(c => c.name === 'chat_bg_path')) {
      db.exec(`ALTER TABLE characters ADD COLUMN chat_bg_path TEXT`);
      console.log('[db] Added characters.chat_bg_path column');
    }
    if (!cols.find(c => c.name === 'galgame_bg_path')) {
      db.exec('ALTER TABLE characters ADD COLUMN galgame_bg_path TEXT');
      console.log('[db] Added characters.galgame_bg_path column');
    }
  } catch (err) {
    console.log('[db] migrateChatBgSchema error:', err.message);
  }
}

const LEGACY_MEDIA_PROMPT_HASHES = {
  狸狸通讯社: 'a8e4ca651223622a2646ea3dcc1afdbd3bed35e920a58b267cb8fe8286235a84',
  狸狸八卦: 'bedf86249e481b50d52091c3c8e91a4d6c25872a0c8a8209022354adaa35b63f',
  网络热门: '74014f2d0b02725bb9f30154fab3e85c2349262bc9403b3358f995f4cf88a450',
  世界尽头酒馆: '1042d87546255bcec6f88505be08be652ddefcc161aae29398fef7ce01e74267',
  公司脉脉: '18dbaacc9a082bc8964f4c3efa3046738243a92f90ccf95aa3ddb28e71f0b779',
  幻月暗所: '848a0a57e4de80a0704d4005c5ea0806ef0600e17385a64f4776815f497285d0',
};

/** 仅刷新未被用户改动过的默认媒体提示词，避免覆盖自定义编辑。 */
export function migrateMediaDefaultPrompts(db) {
  const migrated = db.prepare(`SELECT 1 FROM system_settings WHERE setting_key = 'media_prompts_natural_v2_migrated'`).get();
  if (migrated) return;
  const selectRow = db.prepare(`SELECT id, prompt FROM media_outlets WHERE name = ?`);
  const updateRow = db.prepare(`UPDATE media_outlets SET prompt = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?`);
  db.transaction(() => {
    for (const outlet of DEFAULT_MEDIA_OUTLETS) {
      const legacyHash = LEGACY_MEDIA_PROMPT_HASHES[outlet.name];
      if (!legacyHash) continue;
      const row = selectRow.get(outlet.name);
      if (!row?.prompt) continue;
      const norm = String(row.prompt).replace(/\r\n/g, '\n').trim();
      const hash = createHash('sha256').update(norm, 'utf8').digest('hex');
      if (hash === legacyHash) updateRow.run(outlet.prompt, row.id);
    }
    db.prepare(`INSERT OR REPLACE INTO system_settings (setting_key, setting_value) VALUES ('media_prompts_natural_v2_migrated', '1')`).run();
  })();
}

/** 一次性升级旧报刊；后续启动尊重用户选择的媒体类型。 */
export function migrateMediaOutletLayouts(db) {
  const migrated = db.prepare(`SELECT 1 FROM system_settings WHERE setting_key = 'media_layout_editable_migrated'`).get();
  if (migrated) return;
  db.transaction(() => {
    db.prepare(`UPDATE media_outlets SET layout = 'portal' WHERE name IN ('狸狸通讯社','狸狸八卦') AND layout != 'portal'`).run();
    db.prepare(`INSERT INTO system_settings (setting_key, setting_value) VALUES ('media_layout_editable_migrated', '1')`).run();
  })();
}

/**
 * 迁移: 媒体内容页 —— media_outlets / media_boards / media_posts 建表 + 默认媒体种子
 *
 * 表本身在启动建表块里 CREATE IF NOT EXISTS；这里只负责**种入默认媒体与板块**。
 * 用 INSERT OR IGNORE：用户改过的媒体/板块不会被后续启动覆盖；
 * 用户删掉的默认媒体也不会被"复活"（因为按 name 判重，用户删了就再插一次？——
 * 会复活。所以额外记一个 system_settings 标记，播过一次就不再播）。
 */
function migrateMediaSchema(db) {
  try {
    migrateMediaAvatarLibrary(db);
    // ── 结构升级（独立于种子开关，老库也要加上）──
    // layout：媒体形态，决定前端用哪套版式渲染
    //   'feed'   = 帖子瀑布流（网络热门 / 公司脉脉 / 幻月暗所…）
    //   'portal' = 门户（数字报刊·两层生成）：横版卡片网格 + 点开板块才生成正文。
    //              出刊只跑一次短 LLM（立刻可读），配图与正文都按需补。
    //   'weekly' = 周刊版式（**旧形态**：狸狸通讯社原样，已被 portal 取代，保留以渲染老帖）
    //   'poster' = 海报版式（**旧形态**：狸狸八卦原样，同上）
    const oCols = db.prepare(`PRAGMA table_info(media_outlets)`).all();
    if (!oCols.find(c => c.name === 'layout')) {
      db.exec(`ALTER TABLE media_outlets ADD COLUMN layout TEXT NOT NULL DEFAULT 'feed'`);
      console.log('[db] Added media_outlets.layout column');
    }
    // payload_json：周刊/海报的结构化正文（feed 形态不用，内容仍在 content）
    const pCols = db.prepare(`PRAGMA table_info(media_posts)`).all();
    migrateMediaFavorites(db);
    if (!pCols.find(c => c.name === 'published_seq')) {
      // 0 保留旧帖可见性及原 id 已读游标；新生成的草稿显式写 NULL，图齐后再发布。
      db.exec(`ALTER TABLE media_posts ADD COLUMN published_seq INTEGER DEFAULT 0`);
    }
    db.exec(`CREATE INDEX IF NOT EXISTS idx_media_posts_publication
      ON media_posts(COALESCE(NULLIF(published_seq, 0), id) DESC)
      WHERE published_seq IS NOT NULL`);
    if (!pCols.find(c => c.name === 'payload_json')) {
      db.exec(`ALTER TABLE media_posts ADD COLUMN payload_json TEXT`);
      console.log('[db] Added media_posts.payload_json column');
    }

    // ── 一次性形态回填（后续保留用户选择）──
    try {
      // 两个报刊升级为「门户」：原来的 weekly/poster 是「一次长 LLM + N 张图」全量产出，
      // 在电脑宽屏上还只是 880px 居中单列、两侧各空 520px。门户把它拆成两层
      //（出刊只出骨架 → 立即可读；图后台串行补；正文点开才生成）。
      // 老帖仍按 payload 形态渲染（MediaWeekly / MediaPoster 保留），不会白丢内容。
      migrateMediaOutletLayouts(db);
      migrateMediaDefaultPrompts(db);
    } catch { /* ignore */ }

    const seeded = db.prepare(
      `SELECT setting_value FROM system_settings WHERE setting_key = 'media_outlets_seeded'`
    ).get();
    if (seeded?.setting_value === '1') {
      // 种子已播过，但可能还没有「狸狸八卦」（本次新增）—— 单独补种
      try {
        const has = db.prepare(`SELECT id FROM media_outlets WHERE name = '狸狸八卦'`).get();
        if (!has) {
          const ins = db.prepare(`INSERT INTO media_outlets (name, tagline, prompt, icon, sort_order, enabled, layout)
            VALUES (?, ?, ?, ?, ?, 1, ?)`);
          const ghost = DEFAULT_MEDIA_OUTLETS.find(o => o.name === '狸狸八卦');
          if (ghost) {
            const maxOrder = db.prepare('SELECT COALESCE(MAX(sort_order), -1) AS m FROM media_outlets').get().m;
            ins.run(ghost.name, ghost.tagline || '', ghost.prompt || '', ghost.icon || '', maxOrder + 1, 'poster');
            console.log('[db] media seed: 补种「狸狸八卦」');
          }
        }
      } catch { /* ignore */ }
      return;
    }

    const insOutlet = db.prepare(`
      INSERT OR IGNORE INTO media_outlets (name, tagline, prompt, icon, sort_order, enabled, layout)
      VALUES (?, ?, ?, ?, ?, 1, ?)
    `);
    const insBoard = db.prepare(`
      INSERT OR IGNORE INTO media_boards (outlet_id, name, desc, sort_order) VALUES (?, ?, '', ?)
    `);
    let outlets = 0, boards = 0;
    const tx = db.transaction(() => {
      DEFAULT_MEDIA_OUTLETS.forEach((o, i) => {
        const r = insOutlet.run(o.name, o.tagline || '', o.prompt || '', o.icon || '', i, o.layout || 'feed');
        if (r.changes > 0) outlets++;
        const row = db.prepare('SELECT id FROM media_outlets WHERE name = ?').get(o.name);
        if (!row) return;
        (o.boards || []).forEach((b, bi) => {
          if (insBoard.run(row.id, b, bi).changes > 0) boards++;
        });
      });
    });
    tx();

    db.prepare(`INSERT OR REPLACE INTO system_settings (setting_key, setting_value)
      VALUES ('media_outlets_seeded', '1')`).run();
    if (outlets || boards) console.log(`[db] media seed: ${outlets} outlets / ${boards} boards`);
  } catch (err) {
    console.log('[db] migrateMediaSchema error:', err.message);
  }
}

/**
 * 迁移: 角色服装的场景标记 — character_outfits 加 scene 列
 *
 * 用途：角色可同时拥有多套「场景服装」（工装 work / 外出 casual / 居家 home / 睡眠 sleep），
 * 由日程决定当前穿哪套。取值见 services/outfitScene.js 的 OUTFIT_SCENES。
 *
 * **刻意不复用 `enabled`**：现有的 `enabled` 承载「同时只启用一套」的互斥语义
 * （道具变身/临时形态靠它，见 getActiveOutfits 的 LIMIT 1）。场景服装改用
 * `scene IS NOT NULL` 标记，两条通道互不干扰。
 */
function migrateCharacterOutfitScene(db) {
  try {
    const cols = db.prepare(`PRAGMA table_info(character_outfits)`).all();
    if (!cols.find(c => c.name === 'scene')) {
      db.exec(`ALTER TABLE character_outfits ADD COLUMN scene TEXT`);
      console.log('[db] Added character_outfits.scene column');
    }
  } catch (err) {
    console.log('[db] migrateCharacterOutfitScene error:', err.message);
  }
}

/**
 * 迁移: 群头像 — group_chats 表新增 avatar_path 列
 */
function migrateGroupAvatarSchema(db) {
  try {
    const cols = db.prepare(`PRAGMA table_info(group_chats)`).all();
    if (!cols.find(c => c.name === 'avatar_path')) {
      db.exec(`ALTER TABLE group_chats ADD COLUMN avatar_path TEXT`);
      console.log('[db] Added group_chats.avatar_path column');
    }
  } catch (err) {
    console.log('[db] migrateGroupAvatarSchema error:', err.message);
  }
}


function migrateOathSchema(db) {
  try {
    const cols = db.prepare(`PRAGMA table_info(user_relationships)`).all();
    if (!cols.find(c => c.name === 'is_oath')) {
      db.exec(`ALTER TABLE user_relationships ADD COLUMN is_oath INTEGER DEFAULT 0`);
      console.log('[db] Added user_relationships.is_oath column (default 0)');
    }
  } catch (err) {
    console.log('[db] migrateOathSchema error:', err.message);
  }
}

/**
 * 迁移: 角色置顶 — characters 表新增 pinned 列（默认 0，未置顶）
 */
export function migratePinSchema(db) {
  try {
    const cols = db.prepare(`PRAGMA table_info(characters)`).all();
    if (!cols.find(c => c.name === 'pinned')) {
      db.exec(`ALTER TABLE characters ADD COLUMN pinned INTEGER DEFAULT 0`);
      console.log('[db] Added characters.pinned column');
    }
  } catch (err) {
    console.log('[db] migratePinSchema error:', err.message);
  }
}

/**
 * 迁移: 群聊系统 — raw_messages/messages 新增 speaker_character_id 列
 * NULL = 用户消息或 1 对 1 旧数据；群聊中角色消息填角色 id
 */
function migrateGroupChatSchema(db) {
  try {
    const rawCols = db.prepare(`PRAGMA table_info(raw_messages)`).all();
    if (!rawCols.find(c => c.name === 'speaker_character_id')) {
      db.exec(`ALTER TABLE raw_messages ADD COLUMN speaker_character_id INTEGER DEFAULT NULL`);
      console.log('[db] Added raw_messages.speaker_character_id column');
    }
    const msgCols = db.prepare(`PRAGMA table_info(messages)`).all();
    if (!msgCols.find(c => c.name === 'speaker_character_id')) {
      db.exec(`ALTER TABLE messages ADD COLUMN speaker_character_id INTEGER DEFAULT NULL`);
      console.log('[db] Added messages.speaker_character_id column');
    }

    const fragmentCols = db.prepare(`PRAGMA table_info(memory_fragments)`).all();
    if (!fragmentCols.find(c => c.name === 'source_raw_start_id')) {
      db.exec(`ALTER TABLE memory_fragments ADD COLUMN source_raw_start_id INTEGER DEFAULT NULL`);
      console.log('[db] Added memory_fragments.source_raw_start_id column');
    }
    if (!fragmentCols.find(c => c.name === 'source_raw_end_id')) {
      db.exec(`ALTER TABLE memory_fragments ADD COLUMN source_raw_end_id INTEGER DEFAULT NULL`);
      console.log('[db] Added memory_fragments.source_raw_end_id column');
    }

    const imageTaskCols = db.prepare(`PRAGMA table_info(image_tasks)`).all();
    if (!imageTaskCols.find(c => c.name === 'source_msg_id')) {
      db.exec(`ALTER TABLE image_tasks ADD COLUMN source_msg_id INTEGER DEFAULT NULL`);
      console.log('[db] Added image_tasks.source_msg_id column');
    }
    db.exec(`CREATE INDEX IF NOT EXISTS idx_image_tasks_source_msg ON image_tasks(source_msg_id)`);

    const groupCols = db.prepare(`PRAGMA table_info(group_chats)`).all();
    if (!groupCols.find(c => c.name === 'rag_last_extracted_raw_id')) {
      db.exec(`ALTER TABLE group_chats ADD COLUMN rag_last_extracted_raw_id INTEGER DEFAULT 0`);
      console.log('[db] Added group_chats.rag_last_extracted_raw_id column');
    }
    if (!groupCols.find(c => c.name === 'rag_user_rounds_pending')) {
      db.exec(`ALTER TABLE group_chats ADD COLUMN rag_user_rounds_pending INTEGER DEFAULT 0`);
      console.log('[db] Added group_chats.rag_user_rounds_pending column');
    }
    // 每群每日后台闲聊预算（默认 2），独立计数；用户发言或跨天重置
    if (!groupCols.find(c => c.name === 'idle_budget')) {
      db.exec(`ALTER TABLE group_chats ADD COLUMN idle_budget INTEGER DEFAULT 2`);
      console.log('[db] Added group_chats.idle_budget column (default 2)');
    }
    db.exec(`UPDATE group_chats SET idle_budget = 2 WHERE idle_budget IS NULL OR idle_budget <= 0`);

    // 《邻舍日报》群聊注入轮数记账，限额见 newspaperService.GROUP_INJECT_ROUNDS。
    if (!groupCols.find(c => c.name === 'newspaper_paper_id')) {
      db.exec(`ALTER TABLE group_chats ADD COLUMN newspaper_paper_id INTEGER`);
      console.log('[db] Added group_chats.newspaper_paper_id column');
    }
    if (!groupCols.find(c => c.name === 'newspaper_rounds_used')) {
      db.exec(`ALTER TABLE group_chats ADD COLUMN newspaper_rounds_used INTEGER DEFAULT 0`);
      console.log('[db] Added group_chats.newspaper_rounds_used column');
    }

    // main v2.4 beta 曾将群聊提取边界保存在 group_chats；升级后只回填到 v2 checkpoint。
    // 同时兼容更早仅通过 source_msg_id 关联 raw 的记忆，且绝不回退已有 checkpoint。
    db.exec(`
      INSERT INTO memory_extraction_checkpoints(conversation_id, last_raw_msg_id, status, last_error, updated_at)
      SELECT
        'group_' || gc.id,
        MAX(
          COALESCE(gc.rag_last_extracted_raw_id, 0),
          COALESCE((
            SELECT MAX(COALESCE(mf.source_raw_end_id, msg.raw_id, 0))
            FROM memory_fragments mf
            LEFT JOIN messages msg ON msg.id = mf.source_msg_id
            WHERE mf.conversation_id = 'group_' || gc.id
          ), 0)
        ),
        'idle',
        NULL,
        CURRENT_TIMESTAMP
      FROM group_chats gc
      WHERE 1 = 1
      ON CONFLICT(conversation_id) DO UPDATE SET
        last_raw_msg_id = MAX(memory_extraction_checkpoints.last_raw_msg_id, excluded.last_raw_msg_id),
        updated_at = CASE
          WHEN excluded.last_raw_msg_id > memory_extraction_checkpoints.last_raw_msg_id THEN CURRENT_TIMESTAMP
          ELSE memory_extraction_checkpoints.updated_at
        END
    `);
  } catch (err) {
    console.log('[db] migrateGroupChatSchema error:', err.message);
  }
}

function migrateEventCrossRef(db) {
  try {
    let ceCols = db.prepare(`PRAGMA table_info(character_events)`).all();
    if (!ceCols.find(c => c.name === 'referenced_character_ids')) {
      db.exec(`ALTER TABLE character_events ADD COLUMN referenced_character_ids TEXT DEFAULT '[]'`);
      console.log('[db] Added character_events.referenced_character_ids column');
    }
    let ehCols = db.prepare(`PRAGMA table_info(event_history)`).all();
    if (!ehCols.find(c => c.name === 'referenced_character_ids')) {
      db.exec(`ALTER TABLE event_history ADD COLUMN referenced_character_ids TEXT DEFAULT '[]'`);
      console.log('[db] Added event_history.referenced_character_ids column');
    }
    if (!ehCols.find(c => c.name === 'conclusion')) {
      db.exec(`ALTER TABLE event_history ADD COLUMN conclusion TEXT`);
      console.log('[db] Added event_history.conclusion column');
    }
  } catch (err) {
    console.log('[db] migrateEventCrossRef error:', err.message);
  }
}

// ── 世界观收藏 CRUD 已下沉到 db/worldRepository.js ──

// 迁移: PAI 风格聊天记忆 v2。保留旧字段供现有管理界面兼容，新增字段作为权威语义。
// 导出供迁移回归测试使用（test/memoryIndexRetry.test.js 断言存量库的 attempts 补列行为）。
export function migrateChatMemoryV2Schema(db) {
  try {
    const columns = new Set(db.prepare(`PRAGMA table_info(memory_fragments)`).all().map(c => c.name));
    const additions = [
      ['memory_id', 'TEXT'],
      ['memory_type', "TEXT NOT NULL DEFAULT 'knowledge'"],
      ['subject', "TEXT NOT NULL DEFAULT 'user'"],
      ['judgment', "TEXT NOT NULL DEFAULT ''"],
      ['reasoning', "TEXT NOT NULL DEFAULT ''"],
      ['tags', "TEXT NOT NULL DEFAULT '[]'"],
      ['content_hash', 'TEXT'],
      ['status', "TEXT NOT NULL DEFAULT 'active'"],
      ['source_raw_start_id', 'INTEGER'],
      ['source_raw_end_id', 'INTEGER'],
      ['source_event_id', 'INTEGER'],
      ['embedding_profile', 'TEXT'],
      ['embedding_state', "TEXT NOT NULL DEFAULT 'disabled'"],
      ['embedding_error', 'TEXT'],
      ['updated_at', 'DATETIME'],
    ];
    for (const [name, definition] of additions) {
      if (!columns.has(name)) db.exec(`ALTER TABLE memory_fragments ADD COLUMN ${name} ${definition}`);
    }

    db.exec(`
      UPDATE memory_fragments
      SET memory_id = COALESCE(memory_id, 'legacy_' || id),
          memory_type = CASE fragment_type WHEN 'emotion' THEN 'emotion' ELSE 'knowledge' END,
          judgment = CASE WHEN judgment = '' THEN content ELSE judgment END,
          tags = CASE WHEN tags = '[]' THEN COALESCE(entities, '[]') ELSE tags END,
          status = COALESCE(status, 'active'),
          updated_at = COALESCE(updated_at, created_at, CURRENT_TIMESTAMP)
      WHERE memory_id IS NULL OR judgment = '' OR updated_at IS NULL;

      CREATE UNIQUE INDEX IF NOT EXISTS idx_memory_fragments_memory_id ON memory_fragments(memory_id);
      CREATE INDEX IF NOT EXISTS idx_memory_fragments_active_conv ON memory_fragments(conversation_id, status, updated_at DESC);
      CREATE INDEX IF NOT EXISTS idx_memory_fragments_source_raw ON memory_fragments(conversation_id, source_raw_start_id, source_raw_end_id);

      CREATE TABLE IF NOT EXISTS memory_extraction_checkpoints (
        conversation_id TEXT PRIMARY KEY,
        last_raw_msg_id INTEGER NOT NULL DEFAULT 0,
        status TEXT NOT NULL DEFAULT 'idle',
        last_error TEXT,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
      );

      CREATE TABLE IF NOT EXISTS memory_relations (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        from_memory_id TEXT NOT NULL,
        to_memory_id TEXT NOT NULL,
        action TEXT NOT NULL CHECK(action IN ('update','merge','rollback')),
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      );

      CREATE TABLE IF NOT EXISTS memory_index_jobs (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        job_type TEXT NOT NULL,
        memory_id TEXT,
        profile TEXT,
        priority INTEGER NOT NULL DEFAULT 10,
        status TEXT NOT NULL DEFAULT 'pending',
        attempts INTEGER NOT NULL DEFAULT 0,
        error TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
      );

      CREATE TABLE IF NOT EXISTS memory_retrieval_audits (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        conversation_id TEXT,
        query TEXT NOT NULL,
        mode TEXT NOT NULL,
        candidate_sources TEXT NOT NULL DEFAULT '{}',
        memory_ids TEXT NOT NULL DEFAULT '[]',
        fallback_reason TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      );

      CREATE VIRTUAL TABLE IF NOT EXISTS memory_fragments_fts USING fts5(
        judgment, reasoning, tags,
        content='memory_fragments', content_rowid='id'
      );
      CREATE TRIGGER IF NOT EXISTS memory_fragments_fts_ai AFTER INSERT ON memory_fragments BEGIN
        INSERT INTO memory_fragments_fts(rowid, judgment, reasoning, tags)
        VALUES (new.id, new.judgment, new.reasoning, new.tags);
      END;
      CREATE TRIGGER IF NOT EXISTS memory_fragments_fts_ad AFTER DELETE ON memory_fragments BEGIN
        INSERT INTO memory_fragments_fts(memory_fragments_fts, rowid, judgment, reasoning, tags)
        VALUES ('delete', old.id, old.judgment, old.reasoning, old.tags);
      END;
      CREATE TRIGGER IF NOT EXISTS memory_fragments_fts_au AFTER UPDATE OF judgment, reasoning, tags ON memory_fragments BEGIN
        INSERT INTO memory_fragments_fts(memory_fragments_fts, rowid, judgment, reasoning, tags)
        VALUES ('delete', old.id, old.judgment, old.reasoning, old.tags);
        INSERT INTO memory_fragments_fts(rowid, judgment, reasoning, tags)
        VALUES (new.id, new.judgment, new.reasoning, new.tags);
      END;
    `);
    const indexJobColumns = new Set(db.prepare(`PRAGMA table_info(memory_index_jobs)`).all().map(c => c.name));
    if (!indexJobColumns.has('priority')) {
      db.exec(`ALTER TABLE memory_index_jobs ADD COLUMN priority INTEGER NOT NULL DEFAULT 10`);
    }
    // 失败自动重试的计数列（上限见 memoryRepository.MAX_INDEX_ATTEMPTS）：
    // 此前索引任务没有 attempts，一次失败就永久停在 failed，只能人工点「重试失败任务」。
    if (!indexJobColumns.has('attempts')) {
      db.exec(`ALTER TABLE memory_index_jobs ADD COLUMN attempts INTEGER NOT NULL DEFAULT 0`);
    }
    db.exec(`CREATE INDEX IF NOT EXISTS idx_memory_index_jobs_queue ON memory_index_jobs(status, priority, id)`);
    const ftsCount = db.prepare(`SELECT COUNT(*) AS count FROM memory_fragments_fts`).get().count;
    const memoryCount = db.prepare(`SELECT COUNT(*) AS count FROM memory_fragments`).get().count;
    if (ftsCount !== memoryCount) {
      db.prepare(`INSERT INTO memory_fragments_fts(memory_fragments_fts) VALUES ('rebuild')`).run();
    }
    db.prepare(`
      INSERT OR IGNORE INTO system_settings(setting_key, setting_value, updated_at)
      VALUES ('memory_settings', ?, CURRENT_TIMESTAMP)
    `).run(JSON.stringify({
      enabled: true,
      topK: 7,
      textCandidates: 24,
      vectorCandidates: 24,
      embedding: { enabled: false, provider: 'custom', baseURL: '', apiKey: '', model: '', dimensions: null, headers: {}, timeoutMs: 8000 },
      reranker: { enabled: false, provider: 'custom', baseURL: '', apiKey: '', model: '', topN: 7, headers: {}, timeoutMs: 8000 },
    }));
  } catch (err) {
    console.error('[db] migrateChatMemoryV2Schema error:', err.message);
    throw err;
  }
}

// 迁移: 记忆 v3 —— MMS 多重表示（keywords/perspectives/episodic_note 为检索单元，semantic_note
// 为注入单元）、双时态演化列（valid_from/valid_to，替换改为"置失效+保留历史"）、实体与三元组
// 索引层（平行表，不上图数据库）。设计依据 docs/memory-upgrade-plan.md。
// 导出供迁移回归测试使用（test/memoryV3Migration.test.js）。
export function migrateChatMemoryV3Schema(db) {
  try {
    const columns = new Set(db.prepare(`PRAGMA table_info(memory_fragments)`).all().map(c => c.name));
    const additions = [
      // 检索单元字段（进 FTS / 向量 / LIKE 通道）
      ['keywords', "TEXT NOT NULL DEFAULT '[]'"],
      ['perspectives', "TEXT NOT NULL DEFAULT '[]'"],
      ['episodic_note', "TEXT NOT NULL DEFAULT ''"],
      // 注入单元字段（只进 <rag_memories>，刻意不进任何检索通道）
      ['semantic_note', "TEXT NOT NULL DEFAULT ''"],
      // 双时态演化
      ['event_time', 'DATETIME'],
      ['valid_from', 'DATETIME'],
      ['valid_to', 'DATETIME'],
      // 强度模型（遗忘曲线，阶段三整理 daemon 消费）
      ['importance', 'INTEGER NOT NULL DEFAULT 3'],
      ['strength', 'REAL NOT NULL DEFAULT 1.0'],
      ['last_reinforced_at', 'DATETIME'],
      ['retrieval_count', 'INTEGER NOT NULL DEFAULT 0'],
    ];
    for (const [name, definition] of additions) {
      if (!columns.has(name)) db.prepare(`ALTER TABLE memory_fragments ADD COLUMN ${name} ${definition}`).run();
    }

    const relationColumns = new Set(db.prepare(`PRAGMA table_info(memory_relations)`).all().map(c => c.name));
    if (!relationColumns.has('relation_meta')) {
      db.prepare(`ALTER TABLE memory_relations ADD COLUMN relation_meta TEXT`).run();
    }

    const ddlStatements = [
      // 存量记忆回填 valid_from（双时态起点）
      `UPDATE memory_fragments SET valid_from = COALESCE(valid_from, updated_at, created_at, CURRENT_TIMESTAMP) WHERE valid_from IS NULL`,

      // 实体索引层（Mem0 平行实体集合思路：不上图数据库，检索时 boost）
      `CREATE TABLE IF NOT EXISTS memory_entities (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL UNIQUE,
        aliases TEXT NOT NULL DEFAULT '[]',
        mention_count INTEGER NOT NULL DEFAULT 0,
        embedding_state TEXT NOT NULL DEFAULT 'disabled',
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )`,
      `CREATE INDEX IF NOT EXISTS idx_memory_entities_name ON memory_entities(name)`,

      `CREATE TABLE IF NOT EXISTS memory_entity_links (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        memory_id TEXT NOT NULL,
        entity_id INTEGER NOT NULL,
        role TEXT NOT NULL DEFAULT 'mention',
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        UNIQUE(memory_id, entity_id, role)
      )`,
      `CREATE INDEX IF NOT EXISTS idx_memory_entity_links_entity ON memory_entity_links(entity_id, memory_id)`,

      // 三元组索引层（阶段二主动回想 query-to-triple 匹配用）
      `CREATE TABLE IF NOT EXISTS memory_triples (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        memory_id TEXT NOT NULL,
        subject_entity_id INTEGER,
        subject_text TEXT NOT NULL,
        predicate TEXT NOT NULL,
        object_entity_id INTEGER,
        object_text TEXT NOT NULL,
        event_time DATETIME,
        valid_from DATETIME,
        valid_to DATETIME,
        embedding_profile TEXT,
        embedding_state TEXT NOT NULL DEFAULT 'disabled',
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )`,
      `CREATE INDEX IF NOT EXISTS idx_memory_triples_memory ON memory_triples(memory_id)`,

      // 整理任务队列（阶段三 daemon 用；先建表占位，调度器后续接入）
      `CREATE TABLE IF NOT EXISTS memory_consolidation_jobs (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        job_type TEXT NOT NULL,
        payload TEXT NOT NULL DEFAULT '{}',
        status TEXT NOT NULL DEFAULT 'pending',
        attempts INTEGER NOT NULL DEFAULT 0,
        error TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )`,

      // 画像升华建议（阶段三 T4 半自动通道）
      `CREATE TABLE IF NOT EXISTS portrait_suggestions (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        character_id INTEGER,
        field TEXT NOT NULL,
        current_value TEXT,
        suggestion TEXT NOT NULL,
        source_memory_ids TEXT NOT NULL DEFAULT '[]',
        status TEXT NOT NULL DEFAULT 'pending',
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )`,
    ];
    for (const sql of ddlStatements) db.prepare(sql).run();

    // 三元组语料随嵌入 profile 分流（方案 A）的列：存量库补列，旧行 embedding_profile 为空，
    // 由 memoryRepository 启动时的补嵌任务重新入队（旧向量躺在共享语料 memory_triples_v1 里）。
    const tripleColumns = new Set(db.prepare(`PRAGMA table_info(memory_triples)`).all().map(c => c.name));
    if (!tripleColumns.has('embedding_profile')) {
      db.prepare(`ALTER TABLE memory_triples ADD COLUMN embedding_profile TEXT`).run();
    }

    upgradeMemoryFtsToV3(db);
  } catch (err) {
    console.error('[db] migrateChatMemoryV3Schema error:', err.message);
    throw err;
  }
}

// 迁移: 灵魂系统（角色的自我认知状态层，见 services/soulEngine.js）。
//   - soul_states：四维能量槽按 character_id 键控落库，跨会话/跨重启延续
//   - memory_fragments.soul_snapshot：记忆落库那一刻的四维 energy 快照，供召回时反向共鸣
// 默认开启（config.features.soul）；移除设置页开关后，一次性将旧安装的关闭值迁移为开启。
// 设计依据 .pai/plan/memory/20261010_灵魂系统最小迁移到邻舍.md。
export function migrateSoulSchema(db) {
  try {
    db.transaction(() => {
      const migrated = db.prepare("SELECT 1 FROM system_settings WHERE setting_key = 'soul_default_enabled_migrated'").get();
      if (migrated) return;
      db.prepare("INSERT OR REPLACE INTO system_settings (setting_key, setting_value, updated_at) VALUES ('feature_soul', 'true', CURRENT_TIMESTAMP)").run();
      db.prepare("INSERT INTO system_settings (setting_key, setting_value) VALUES ('soul_default_enabled_migrated', '1')").run();
    })();

    db.prepare(`
      CREATE TABLE IF NOT EXISTS soul_states (
        character_id TEXT PRIMARY KEY,
        recall_depth REAL NOT NULL DEFAULT 0,
        impression_depth REAL NOT NULL DEFAULT 0,
        expression_desire REAL NOT NULL DEFAULT 0,
        creativity REAL NOT NULL DEFAULT 0,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `).run();

    const columns = new Set(db.prepare(`PRAGMA table_info(memory_fragments)`).all().map(c => c.name));
    if (!columns.has('soul_snapshot')) {
      db.prepare(`ALTER TABLE memory_fragments ADD COLUMN soul_snapshot TEXT NOT NULL DEFAULT ''`).run();
    }
  } catch (err) {
    console.error('[db] migrateSoulSchema error:', err.message);
    throw err;
  }
}

// 迁移: 记忆整理"已处理"记账表 + 维护索引。
//
// 背景：T1/T2/T4/T5 的候选发现只按时间窗/状态筛选，模型判定"无关 / 归纳不出结论 / 补不出字段"
// 时不产生任何内容写入，候选就不会消失——daemon 每轮扫描（默认 5 分钟、空闲时全程为真）
// 会把同一批候选重复送进 LLM。本表按 (job_type, mark_key) 记账并带 TTL
// （TTL 常量见 services/memory/memoryConsolidation.js），过期行由 T3 维护清理删除。
//
// 键约定：conflict=memory_id、generalize=会话|实体|主体、portrait_suggest=会话、backfill=memory_id。
// 导出供迁移回归测试使用（test/memoryConsolidationMarks.test.js）。
export function migrateMemoryConsolidationMarks(db) {
  try {
    db.exec(`
      CREATE TABLE IF NOT EXISTS memory_consolidation_marks (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        job_type TEXT NOT NULL,
        mark_key TEXT NOT NULL,
        marked_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
        UNIQUE(job_type, mark_key)
      );
      CREATE INDEX IF NOT EXISTS idx_memory_consolidation_jobs_type
        ON memory_consolidation_jobs(job_type, status, updated_at);
      CREATE INDEX IF NOT EXISTS idx_memory_retrieval_audits_created
        ON memory_retrieval_audits(created_at);
    `);
  } catch (err) {
    console.error('[db] migrateMemoryConsolidationMarks error:', err.message);
    throw err;
  }
}

// 迁移: 把整理 daemon 的显式配置写进既有 memory_settings 行。
//
// 背景：memory_settings 只在首次运行时 INSERT OR IGNORE，老库里根本没有 consolidation 块，
// 一直靠 normalizeMemorySettings 的默认值兜底——库里看不出实际生效的节奏，旧键
// dailyMaxLlmCalls（语义本就是"每日总量"）也一直残留。这里做一次幂等的显式化：
//   - 只动 consolidation 一个键，其余配置逐字保留；
//   - dailyMaxLlmCalls → dailyLlmCalls（语义归位，避免被读成"每轮预算"）；
//   - 已有值不覆盖（用户手改过就以用户为准），只补缺失键。
// 全新库由 migrateChatMemoryV2Schema 的种子行覆盖，本函数直接跳过。
// 注意：这里的数值不在这里做钳制，读取侧 memoryConfig.normalizeMemorySettings 统一钳制。
// 导出供迁移回归测试使用（test/consolidation.test.js）。
export function migrateMemoryConsolidationSettings(db) {
  try {
    const row = db.prepare(`SELECT setting_value FROM system_settings WHERE setting_key = 'memory_settings'`).get();
    if (!row) return { skipped: 'no-settings' };

    let stored = {};
    try { stored = JSON.parse(row.setting_value) || {}; } catch { stored = {}; }
    const current = stored.consolidation && typeof stored.consolidation === 'object' && !Array.isArray(stored.consolidation)
      ? stored.consolidation
      : {};

    const fields = ['enabled', 'idleDelayMinutes', 'minIntervalMinutes', 'llmCallsPerRun', 'dailyLlmCalls', 'portraitSuggest'];
    const missing = fields.some(field => current[field] === undefined);
    const hasLegacyKey = current.dailyMaxLlmCalls !== undefined;
    if (!missing && !hasLegacyKey) return { skipped: 'up-to-date' };

    const next = {
      enabled: current.enabled === undefined ? true : Boolean(current.enabled),
      idleDelayMinutes: current.idleDelayMinutes === undefined ? 30 : current.idleDelayMinutes,
      minIntervalMinutes: current.minIntervalMinutes === undefined ? 60 : current.minIntervalMinutes,
      llmCallsPerRun: current.llmCallsPerRun === undefined ? 3 : current.llmCallsPerRun,
      dailyLlmCalls: current.dailyLlmCalls ?? current.dailyMaxLlmCalls ?? 60,
      // 用户显式开启过 T4 就必须保留：白名单漏掉这个键会把「开」悄悄改回「关」
      portraitSuggest: current.portraitSuggest === undefined ? false : Boolean(current.portraitSuggest),
    };
    stored.consolidation = next;
    db.prepare(`
      UPDATE system_settings SET setting_value = ?, updated_at = CURRENT_TIMESTAMP WHERE setting_key = 'memory_settings'
    `).run(JSON.stringify(stored));
    console.log(`[db] migrateMemoryConsolidationSettings: consolidation 已显式化 ${JSON.stringify(next)}`);
    return { updated: true, consolidation: next };
  } catch (err) {
    // 配置显式化失败不应阻止启动：读取侧仍有默认值兜底
    console.warn('[db] migrateMemoryConsolidationSettings skipped:', err.message);
    return { error: err.message };
  }
}

// 迁移: 把 v3 / activeSearch / contextBudget 三个阶段开关块与 useBuiltin / recordUnengagedEvents
// 显式写进既有 memory_settings 行。
//
// 背景：memory_settings 只在首次运行时 INSERT OR IGNORE，老库里这些键根本不存在，一直靠
// normalizeMemorySettings 的默认值兜底——从库里读不出实际生效值，将来修改代码默认值时老库还会
// 静默跟随新默认（排障时"为什么行为和文档不一样"往往就出在这里）。这里做一次幂等显式化：
//   - 只补缺失键，已有值一律不覆盖（用户手改过就以用户为准）；
//   - 不做范围钳制，钳制统一在读取侧 normalizeMemorySettings（与 migrateMemoryConsolidationSettings 同口径）；
//   - 数值与 memoryConfig.DEFAULT_MEMORY_SETTINGS 保持同步（本文件不能 import 它，会形成循环依赖）。
export function migrateMemorySettingsExplicitBlocks(db) {
  try {
    const row = db.prepare(`SELECT setting_value FROM system_settings WHERE setting_key = 'memory_settings'`).get();
    if (!row) return { skipped: 'no-settings' };

    let stored = {};
    try { stored = JSON.parse(row.setting_value) || {}; } catch { stored = {}; }

    const blockDefaults = {
      v3: { enabled: true },
      activeSearch: { enabled: false, timeoutMs: 4000 },
      contextBudget: { enabled: false, dynamicTokens: 8000 },
    };
    let changed = false;
    for (const [key, defaults] of Object.entries(blockDefaults)) {
      const current = stored[key];
      if (current && typeof current === 'object' && !Array.isArray(current)) {
        for (const [field, fallback] of Object.entries(defaults)) {
          if (current[field] === undefined) { current[field] = fallback; changed = true; }
        }
      } else {
        stored[key] = { ...defaults };
        changed = true;
      }
    }
    if (stored.recordUnengagedEvents === undefined) { stored.recordUnengagedEvents = true; changed = true; }
    for (const key of ['embedding', 'reranker']) {
      const provider = stored[key];
      if (provider && typeof provider === 'object' && !Array.isArray(provider) && provider.useBuiltin === undefined) {
        provider.useBuiltin = true;
        changed = true;
      }
    }
    if (!changed) return { skipped: 'up-to-date' };

    db.prepare(`UPDATE system_settings SET setting_value = ?, updated_at = CURRENT_TIMESTAMP WHERE setting_key = 'memory_settings'`)
      .run(JSON.stringify(stored));
    console.log('[db] migrateMemorySettingsExplicitBlocks: v3/activeSearch/contextBudget 等开关已显式化');
    return { updated: true, keys: [...Object.keys(blockDefaults), 'recordUnengagedEvents', 'useBuiltin'] };
  } catch (err) {
    // 配置显式化失败不应阻止启动：读取侧仍有默认值兜底
    console.warn('[db] migrateMemorySettingsExplicitBlocks skipped:', err.message);
    return { error: err.message };
  }
}

// FTS 扩列 3 → 6 列：外部内容表无法 ALTER，需删表重建 + 全量 rebuild。
// semantic_note 刻意不进 FTS（高层语义提炼与提问语言形态脱节，混入降低召回，见方案 §2）。
function upgradeMemoryFtsToV3(db) {
  const ftsSql = db.prepare(`SELECT sql FROM sqlite_master WHERE type = 'table' AND name = 'memory_fragments_fts'`).get();
  if (!ftsSql || /keywords/i.test(ftsSql.sql || '')) return;
  const ddlStatements = [
    `DROP TRIGGER IF EXISTS memory_fragments_fts_ai`,
    `DROP TRIGGER IF EXISTS memory_fragments_fts_ad`,
    `DROP TRIGGER IF EXISTS memory_fragments_fts_au`,
    `DROP TABLE IF EXISTS memory_fragments_fts`,
    `CREATE VIRTUAL TABLE memory_fragments_fts USING fts5(
      judgment, reasoning, tags, keywords, perspectives, episodic_note,
      content='memory_fragments', content_rowid='id'
    )`,
    `CREATE TRIGGER memory_fragments_fts_ai AFTER INSERT ON memory_fragments BEGIN
      INSERT INTO memory_fragments_fts(rowid, judgment, reasoning, tags, keywords, perspectives, episodic_note)
      VALUES (new.id, new.judgment, new.reasoning, new.tags, new.keywords, new.perspectives, new.episodic_note);
    END`,
    `CREATE TRIGGER memory_fragments_fts_ad AFTER DELETE ON memory_fragments BEGIN
      INSERT INTO memory_fragments_fts(memory_fragments_fts, rowid, judgment, reasoning, tags, keywords, perspectives, episodic_note)
      VALUES ('delete', old.id, old.judgment, old.reasoning, old.tags, old.keywords, old.perspectives, old.episodic_note);
    END`,
    `CREATE TRIGGER memory_fragments_fts_au AFTER UPDATE OF judgment, reasoning, tags, keywords, perspectives, episodic_note ON memory_fragments BEGIN
      INSERT INTO memory_fragments_fts(memory_fragments_fts, rowid, judgment, reasoning, tags, keywords, perspectives, episodic_note)
      VALUES ('delete', old.id, old.judgment, old.reasoning, old.tags, old.keywords, old.perspectives, old.episodic_note);
      INSERT INTO memory_fragments_fts(rowid, judgment, reasoning, tags, keywords, perspectives, episodic_note)
      VALUES (new.id, new.judgment, new.reasoning, new.tags, new.keywords, new.perspectives, new.episodic_note);
    END`,
    `INSERT INTO memory_fragments_fts(memory_fragments_fts) VALUES ('rebuild')`,
  ];
  for (const sql of ddlStatements) db.prepare(sql).run();
  console.log('[db] memory_fragments_fts upgraded to v3 (6-column) and rebuilt');
}

// 清理历史遗留的 system_settings 键（idempotent）
function migrateSystemSettings(db) {
  // 保留旧总开关的实际停用状态；删除旧键后，后续启动只读取用户保存的频率。
  db.transaction(() => {
    db.prepare(`
      INSERT OR REPLACE INTO system_settings (setting_key, setting_value)
      SELECT 'feature_proactiveChatFreq', '0' FROM system_settings
      WHERE setting_key = 'feature_proactiveChat' AND setting_value NOT IN ('true', '1')
    `).run();
    db.prepare("DELETE FROM system_settings WHERE setting_key = 'feature_proactiveChat'").run();
  })();

  // 合并 feature_memoryExtract → feature_memory（v2 迁移）
  const oldExtract = db.prepare(
    `SELECT setting_value FROM system_settings WHERE setting_key = 'feature_memoryExtract'`
  ).get();
  if (oldExtract) {
    if (oldExtract.setting_value === 'true') {
      db.prepare(
        `INSERT OR REPLACE INTO system_settings (setting_key, setting_value, updated_at) VALUES ('feature_memory', 'true', CURRENT_TIMESTAMP)`
      ).run();
      console.log('[db] migration: merged feature_memoryExtract=true → feature_memory=true');
    }
    db.prepare(`DELETE FROM system_settings WHERE setting_key = 'feature_memoryExtract'`).run();
    console.log('[db] migration: removed orphaned feature_memoryExtract row');
  }

  // 清理旧的 snake_case 键（v1 迁移）
  const OLD_SNAKE_CASE_KEYS = [
    'feature_memory_extract', 'feature_auto_image_judge', 'feature_prompt_optimize',
    'feature_reply_guesses', 'feature_force_image_gen',
  ];
  const cleaned = db.prepare(
    `DELETE FROM system_settings WHERE setting_key IN (${OLD_SNAKE_CASE_KEYS.map(() => '?').join(',')})`
  ).run(...OLD_SNAKE_CASE_KEYS);
  if (cleaned.changes > 0) {
    console.log(`[db] system_settings: cleaned ${cleaned.changes} legacy snake_case key(s)`);
  }
}

// loadSystemSettings 已移至 db/settings.js（config 作为参数传入，避免反向依赖 config 之外的耦合）


/** API 1. Full-trust Node and Vue extensions. These declarations describe the
 * shared contract, not a security boundary. See docs/mod-extensions.md. */
export type Json = null | boolean | number | string | Json[] | { [key: string]: Json }
export type Cleanup = () => void | Promise<void>
export interface ExtensionManifest {
  type: 'extension'
  apiVersion: 1
  id: string
  version: string
  name: string
  description: string
  author?: string
  dependencies?: Record<string, string>
  loadAfter?: string[]
  conflicts?: string[]
  /** Explicit opt-in. These store keys may travel in private backups. */
  backupKeys?: string[]
  /** Subset of backupKeys whose values are maps of independent records. */
  backupMaps?: string[]
}
export type Chat = { channel: 'private', characterId: number, turnId?: number }
  | { channel: 'group', groupId: number, memberIds: number[], turnId?: string | number }
export interface Activity {
  activity: string
  location: string
  replyDelay: number
  tags: string[]
  [key: string]: unknown
}
export interface Outfit { id?: string | number, name: string, description: string }
export interface StandingScene { key: string, label: string, description: string }
export interface CharacterLora { path: string, weight?: number | null, triggerWord?: string | null }
export interface SplitPolicy { softLimit: number, shortPauses: boolean, beforePair: boolean }
export interface RecallPolicy { source: 'default' | 'self' | 'off', textOnly: boolean, limit: number, chars: number }
export interface HistoryContext { channel: 'private' | 'group', conversationId: string, characterId?: number, groupId?: number }
export interface ImageContext {
  provider: string
  scene: string
  characterIds: number[]
  solo: boolean
  outfitLocked?: true
  hour: number
}
export interface RoleScope {
  characterId?: number
  memberIds?: number[]
  groupId?: number
  channel?: 'private' | 'group'
  turnId?: string | number
  conversationId?: string
}
export interface ModelContext extends RoleScope {
  requestId: string
  featureId: string
  label: string
  mode: 'sync' | 'stream' | 'agent'
}
export interface ModelInput {
  messages: Array<{ role: string, [key: string]: unknown }>
  temperature?: number
}
export interface ComfyGraph { nodes: unknown[], links: unknown[], [key: string]: unknown }

/** [input and optional replacement, context]. A filter must be synchronous. */
export interface FilterMap {
  'chat.prompt': [string[], Chat & { conversationId: string, text: string, hour: number }]
  'chat.split': [SplitPolicy, { channel: 'private' | 'group' }]
  'chat.omit': [Array<[number, number]>, HistoryContext]
  'moments.recall': [RecallPolicy, { characterId: number }]
  'standing.scenes': [StandingScene[], { characterId: number }]
  'standing.expression': [string | null, { characterId: number, text: string, keys: string[] }]
  'scene.time': [number, { real: number }]
  'schedule.activity': [Activity | null, { characterId: number, time: number, hour: number }]
  'outfit.active': [{ limited: Outfit[], exclusive: Outfit | null }, { characterId: number, hour: number }]
  'image.prompt': [{ prompt: string, negative: string }, ImageContext]
  'image.workflow': [ComfyGraph, ImageContext]
  'image.loras': [CharacterLora[], ImageContext]
  'llm.sampling': [{ frequency_penalty?: number, presence_penalty?: number }, { featureId: 'private.reply' | 'group.reply' }]
  'llm.json': [string, { featureId: string }]
  'llm.recovery': [{ retry: boolean, maxTokens?: number }, {
    featureId: string, reason: 'reasoning' | 'format', isJson: boolean, maxTokens?: number, reasoningTokens: number | null
  }]
  'llm.request': [ModelInput, ModelContext]
  'llm.reply': [string, ModelContext]
  'llm.delta': [string, ModelContext]
}
export type ReplyStage = Chat & {
  featureId: string, conversationId: string, turnId: string | number, text: string, partial?: boolean
}
export interface EventMap {
  'stream': { eventType: string, data: unknown }
  'chat.draft': ReplyStage
  'chat.final': ReplyStage & { rawId: number, speakerLines?: Array<{ characterId: number, text: string }> }
  'chat.saved': { conversationId: string, rawId: number, text: string, turnId?: number | string, userMessage?: string, modBlock: string } & (
    { channel: 'private', characterId: number, userRawId: number }
    | { channel: 'group', groupId: number, partial: boolean, trigger: string, memberIds: number[],
        speakerLines: Array<{ characterId: number, text: string }> })
  'standing.saved': { characterId: number, slot: string | null, action: string, previousUrl?: string | null }
  'image.prepared': ImageContext & {
    promptOriginal?: string, promptRefined: string, negativePrompt: string, artist?: string,
    width?: number, height?: number, customWorkflow?: boolean, qualityPrompt?: string, characterLoras?: CharacterLora[]
  }
  'image.done': ImageContext & {
    success: boolean, reason?: string, promptRefined?: string, imageCount: number, workflowMode?: string, durationMs: number
  }
  'llm.usage': {
    requestId?: string
    featureId: string, mode: string, status: string, promptChars: number,
    promptTokens: number | null, completionTokens: number | null, reasoningTokens: number | null
  }
  'extension': { source: string, name: string, detail: unknown }
  'llm.done': ModelContext & { durationMs: number }
  'llm.error': ModelContext & { durationMs: number, reason: string, status?: number }
}
export interface CommonApi {
  id: string
  apiVersion: 1
  signal: AbortSignal
  dispose(cleanup: Cleanup): void
  /** Host-local synchronous reads. Frontend and backend registries are separate. */
  provide(name: string, fn: (params: unknown) => Json | undefined): void
  query<T = Json>(id: string, name: string, params?: Json): T | undefined
  /** A publisher owns its hook. Each accepted result feeds the next extension. */
  hook<T = Json, C = Json>(name: string, accepts: (value: unknown) => boolean): (initial: T, context?: C) => T
  extend<T = Json, C = Json>(owner: string, name: string, fn: (value: T, context: C | undefined) => T | undefined): void
}
export interface Store {
  get(key: string): Json
  get<T extends Json>(key: string, fallback: T): Json | T
  set(key: string, value: Json): void
  delete(key: string): void
}
/** Only the common SQLite subset is shown. The main app and demo use
 * different drivers. Prefer Store for ordinary extension state. */
export interface Database {
  exec(sql: string): unknown
  prepare(sql: string): {
    get(...args: unknown[]): Record<string, unknown> | undefined
    all(...args: unknown[]): Record<string, unknown>[]
    run(...args: unknown[]): unknown
  }
}
export type GenerationInput = {
  /** Local name. Events use mod.<extension id>.<featureId>. */
  featureId: string
  signal?: AbortSignal
  timeout?: number
  maxTokens?: number
  temperature?: number
} & ({ prompt: string, messages?: never } | {
  messages: Array<{ role: 'system' | 'user' | 'assistant', content: string }>, prompt?: never
})
export interface ModLlm {
  quota(): { day: string, used: number, dailyLimit: number }
  generate(input: GenerationInput): Promise<{
    content: string, finishReason: string | null, featureId: string
    usage: { promptTokens: number | null, completionTokens: number | null, reasoningTokens: number | null }
  }>
}
export interface ContextLayers {
  /** One synchronous provider per kind, registered during activate. */
  register(options: { kind: 'persona' | 'memory' | 'emotion', features?: string[], budget?: number },
    provide: (context: ModelContext) => string | null | undefined): void
}
export interface Page { before?: number, limit?: number }
export type Conversation = { characterId: number, groupId?: never } | { groupId: number, characterId?: never }
export interface CharacterSummary {
  id: number, name: string, displayName: string, avatar: string | null, standing: string | null
}
export interface CharacterCard extends CharacterSummary {
  version: string, basePrompt: string, shortPrompt: string | null, proactive: boolean, moments: boolean, events: boolean, schedule: boolean
}
export interface SavedMemory {
  id: number, memoryId: string, type: string, subject: string, text: string, tags: string[], importance: number
  status: 'active', version: string, createdAt: string
}
export interface FeatureState {
  memory: boolean, emotion: boolean, schedule: boolean, events: boolean, groupChat: boolean, disturbMode: boolean
  proactiveChatMode: 'smart' | 'interval' | 'off', proactiveChatFreq: number, eventFreq: number, momentFreq: number
  imageGenMode: string
  [key: string]: boolean | number | string | undefined
}
/** Detached snapshots. Lists are newest first, before is an exclusive numeric id. */
export interface ModReader {
  characters(page?: Page): CharacterSummary[]
  character(characterId: number): CharacterCard | null
  standings(characterId: number): {
    main: string | null, scenes: Array<{ key: string, url: string }>, expressions: Array<{ key: string, url: string }>
  } | null
  player(): { nickname: string, gender: string, appearance: string, persona: string, avatar: string | null, joinMomentsAndMedia: boolean }
  features(): FeatureState
  history(options: Page & Conversation): Array<{ id: number, role: 'user' | 'assistant' | 'system', content: string, createdAt: string }>
  memories(options: Page & Conversation): SavedMemory[]
  moments(options?: Page & { characterId?: number }): Array<{
    id: number, characterId: number | null, npcId: number | null, content: string, images: string[], createdAt: string
  }>
  comments(options: Page & { postId: number }): Array<{
    id: number, authorType: string, authorId: number | null, content: string, createdAt: string
  }>
  emotion(characterId: number): {
    valence: number, arousal: number, dominance: number, moodValence: number, moodArousal: number, moodDominance: number
    dominantEmotion: string | null, createdAt: string
  } | null
}
export type ChangeProposal = { characterId: number, reason: string, text: string } & (
  { kind: 'persona', version: string }
  | ({ kind: 'memory', type?: 'knowledge' | 'skill' | 'emotion' | 'event',
    subject?: 'user' | 'character' | 'relationship' | 'assistant', importance?: number } & (
    { memoryId?: never, version?: never, tags: string[] } | { memoryId: string, version: string, tags?: string[] }
  ))
)
export interface ModActions {
  /** Only the host review screen can apply or undo a proposal. */
  propose(change: ChangeProposal): string
  status(ticket: string): 'pending' | 'closed' | 'applied' | 'reverted'
  requestProactive(characterId: number): Promise<boolean>
}
export interface ServerApi<Db = Database> extends CommonApi {
  db: Db
  store: Store
  context: ContextLayers
  /** Production host only. Absent in the offline sandbox and older hosts. */
  llm?: ModLlm
  read?: ModReader
  actions?: ModActions
  host: {
    sandbox: boolean
    getActivity(characterId: number, real?: Date): Activity | null
    getSceneActivity?(characterId: number, scene: Date): Activity | null
    sceneTime(real?: Date): Date
    featureEnabled?(key: 'memory' | 'schedule'): boolean
    worldHidden?(): boolean
    worldText?(): string
    service?(name: string): Promise<Record<string, unknown>>
  }
  filter<K extends keyof FilterMap>(name: K,
    fn: (value: FilterMap[K][0], context: FilterMap[K][1]) => FilterMap[K][0] | undefined): void
  on<K extends keyof EventMap>(name: K, fn: (detail: EventMap[K]) => unknown): void
  emit(name: string, detail?: Json): void
  rpc(name: string, fn: (params: unknown) => Json | void | Promise<Json | void>): void
  interval(fn: () => unknown, ms: number): void
}

export interface Mounts {
  app: { path: string }
  settings: Record<string, never>
  workspace: { sandbox: boolean }
  character: { characterId: number, character: unknown }
  'chat.private': { characterId: number, character?: unknown, draft: string, appendDraft(text: string): boolean }
  'chat.group': { groupId: number, group?: unknown, draft: string, appendDraft(text: string): boolean }
  studio: {
    characterId: number, secondCharacterId: number | null, duo: boolean,
    slot: 'first' | 'second', actorId: number, hasCustomOutfit: boolean,
    frame?: StudioFrame
    applyFrame(next: StudioFrame): boolean
    applyOutfit(outfit: { customPrompt: string } | null): boolean
  }
  moments: Record<string, never>
}
export type Shortcut = Exclude<keyof Mounts, 'app' | 'workspace'>
export interface StudioFrame {
  width: number
  height: number
  aspectRatio: '1:1' | '3:2' | '2:3' | '4:3' | '3:4' | '16:9' | '9:16' | 'custom'
}
export type PageContext<K extends Shortcut = never> =
  { query: Record<string, string | null | (string | null)[]> } | Mounts[K]
export type NativeNavKey = 'chat' | 'moments' | 'events' | 'media' | 'town' | 'schedule' | 'gallery' | 'tavern' | 'games' | 'settings'
export type NavKey = `${string}/${string}`
export type NavIcon = 'grid' | 'compass' | 'book' | 'note' | 'palette' | 'camera' | 'star'
  | 'layers' | 'music' | 'coffee' | 'chart' | 'box' | { path: string }
export type NavPlacement<Key> = { before?: Key, after?: never } | { after?: Key, before?: never }
export type NavItem<Component> = {
  id: string, title: string, component: Component, icon?: NavIcon, shortcuts?: (Shortcut | 'sidebar')[]
}
export interface NavbarApi<Component> {
  /** Returns the stable, fully qualified key owner.id/slug. */
  add(options: NavItem<Component> & NavPlacement<NativeNavKey | NavKey> & {
    homeTitle?: string, allowSections?: boolean, wide?: boolean
  }): NavKey
  addSection(parent: NavKey, options: NavItem<Component> & NavPlacement<NavKey>): NavKey
}
export interface ClientApi<Vue = unknown, Router = unknown, Component = object | Function> extends CommonApi {
  vue: Vue
  router: Router
  ui: Record<'Button' | 'Input' | 'Select' | 'Switch' | 'Tabs' | 'Modal', Component>
  mount(name: keyof Mounts, component: Component): void
  /** Render as a component, passing a :context object. The default slot is the empty state. */
  outlet(name: string, version?: number): Component
  contribute(owner: string, name: string, component: Component, options?: { version?: number, id?: string }): void
  navbar: NavbarApi<Component>
  page(slug: string, title: string, component: Component, shortcuts?: (Shortcut | 'sidebar' | 'navbar')[]): void
  useDialog(name: 'residence' | 'expressions' | 'emoji'): Component | null
  filter(name: 'chat.timeOffset', fn: (offset: number, context: {
    surface: 'private' | 'group' | 'sidebar', timestamp: number, now: number
  }) => number | undefined): void
  filter(name: 'studio.frame', fn: (initial: StudioFrame, saved: Partial<StudioFrame> & {
    frameVersion?: number
  }) => StudioFrame | undefined): void
  filter(name: 'chat.restoreDraft', fn: (value: string | null, context: {
    characterId: number, mode: 'dialogue', current: string
  }) => string | null | undefined): void
  onEvent(name: string, fn: (data: unknown) => void): void
  rpc<T = Json>(method: string, params?: Json): Promise<T>
  request(path: string, options?: {
    method?: string, body?: unknown, headers?: Record<string, string>, signal?: AbortSignal, cache?: RequestCache
  }): Promise<unknown>
}
export type Activate<Api> = (api: Api) => void | Cleanup | Promise<void | Cleanup>
export type ActivateServer = Activate<ServerApi>
export type ActivateClient = (api: ClientApi) => void | NavKey | Cleanup | Promise<void | NavKey | Cleanup>

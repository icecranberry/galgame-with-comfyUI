/** 邻舍.EXE 开发工具 API 1. TS authors can compile with --module none --target ES2020. */
export type Json = null | boolean | number | string | Json[] | { [key: string]: Json }
export type Storage = { [key: string]: Json }
export interface ToolContext {
  apiVersion: 1
  toolId: string
  /** Present only with the storage permission. Replaced on successful return. */
  storage?: Storage
}
export type Command = ToolContext & { kind: 'command', command: string, text: string }
export type LoadoutEvent = ToolContext & { kind: 'loadout.changed', activeCount: number, conflictCount: number }
export type ContentDraft = {
  apiVersion: 1
  type: 'content'
  id: string
  name: string
  version: string
  author?: string
  description?: string
  /** Plain text kept with the manifest across exports and repacks. */
  licenseText?: string
  patches?: Array<{ target: string, field: string, op: 'replace', value: string | string[] | number }>
  contributes?: Partial<Record<'chat.prompts' | 'clothing.categories' | 'clothing.entries' | 'studio.backgrounds' | 'lorebook.entries', Storage[]>>
  dependencies?: Record<string, string>
  loadAfter?: string[]
  conflicts?: string[]
}
export interface ToolResult {
  storage?: Storage
  /** Only commands may return text or request a content preview. */
  message?: string
  draft?: ContentDraft
}
export type ToolHandler = (context: Command | LoadoutEvent) => ToolResult

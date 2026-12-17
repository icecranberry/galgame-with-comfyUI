import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import Ajv from 'ajv';
import semver from 'semver';
import { modError, modSchema, validateMod } from './schema.js';

const { id, name, version, apiVersion } = modSchema.properties;
const command = {
  type: 'object', additionalProperties: false, required: ['id', 'label'],
  properties: {
    id: { type: 'string', pattern: '^[a-z][a-z0-9_-]{0,31}$' },
    label: { type: 'string', pattern: '\\S', maxLength: 28 },
    prompt: { type: 'string', pattern: '\\S', maxLength: 64 },
  },
};
export const toolSchema = {
  type: 'object', additionalProperties: false, required: ['id', 'name', 'version', 'apiVersion', 'type', 'permissions', 'commands'],
  properties: {
    id, name, version, apiVersion, type: { const: 'tool' },
    permissions: { type: 'array', uniqueItems: true, maxItems: 3,
      items: { enum: ['storage', 'loadout.changed', 'draft'] } },
    commands: { type: 'array', items: command, minItems: 1, maxItems: 5 },
  },
};
const valid = new Ajv({ ownProperties: true }).compile(toolSchema);

function regular(dir, name, limit) {
  const file = path.join(dir, name);
  const stat = fs.lstatSync(file);
  if (!stat.isFile() || !stat.size || stat.size > limit || fs.realpathSync(file) !== file) {
    throw Error(name + ' 必须是指定目录中的小型普通文件');
  }
  return fs.readFileSync(file);
}

// The operator approves both files together. Keep the verified bytes in
// memory for the session so a later edit cannot silently change the program.
export function inspectTool(directory) {
  if (!directory || !fs.lstatSync(directory).isDirectory()) throw Error('请选择本机开发工具目录');
  const dir = fs.realpathSync(directory);
  const spec = regular(dir, 'tool.json', 8192);
  const bytes = regular(dir, 'index.js', 65536);
  const decoder = new TextDecoder('utf-8', { fatal: true });
  const manifest = JSON.parse(decoder.decode(spec));
  if (!valid(manifest)) throw Error('工具清单无效 ' + (valid.errors[0].instancePath || '/') + ' ' + valid.errors[0].message);
  if (!semver.valid(manifest.version) || new Set(manifest.commands.map(cmd => cmd.id)).size !== manifest.commands.length) {
    throw Error('工具版本无效或命令标识重复');
  }
  const sha256 = createHash('sha256').update('linshe-tool/1:' + spec.length + ':').update(spec).update(bytes).digest('hex');
  return { manifest, sha256, source: decoder.decode(bytes) };
}

const object = value => value && typeof value === 'object' && !Array.isArray(value);
export function checkToolResult(manifest, context, result) {
  const denied = () => modError('工具返回了无效或未授权的结果');
  if (!object(result) || Object.keys(result).some(key => !['message', 'storage', 'draft'].includes(key))) throw denied();
  const { message, storage, draft } = result;
  if (message !== undefined && (typeof message !== 'string' || message.length > 400)) throw denied();
  if (storage !== undefined && (!manifest.permissions.includes('storage') || !object(storage) ||
      Buffer.byteLength(JSON.stringify(storage)) > 8192)) throw denied();
  if (draft !== undefined) {
    if (context.kind !== 'command' || !manifest.permissions.includes('draft') || draft?.id !== manifest.id) throw denied();
    validateMod(draft);
  }
  if (context.kind === 'loadout.changed' && message !== undefined) throw denied();
  return { message, storage, draft };
}

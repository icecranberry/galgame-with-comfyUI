import { ZipReader, Uint8ArrayReader } from '@zip.js/zip.js';
import { MOD_LIMIT, modError, validateMod } from './schema.js';

// Only data enters the registry. Nothing from a ZIP is extracted into a served directory.
export async function readModPackage(buffer) {
  if (!Buffer.isBuffer(buffer) || !buffer.length || buffer.length > MOD_LIMIT + 4096) throw modError('请选择 256 KiB 以内的 Mod 文件');
  let bytes = buffer;
  if (buffer[0] === 0x50 && buffer[1] === 0x4b) {
    const reader = new ZipReader(new Uint8ArrayReader(buffer), { useWebWorkers: false });
    try {
      let manifest, folder, count = 0;
      for await (const entry of reader.getEntriesGenerator()) {
        const parts = entry.filename.split('/');
        if (['extension.json', 'client.mjs', 'server.mjs', 'style.css'].includes(parts.at(-1))) {
          throw modError('代码扩展请在「导入 Mod」中选择 ZIP 并核对权限');
        }
        if (++count > 2 || parts.length > 2 || entry.encrypted || entry.unixExternalFileAttributes?.type === 'symlink'
            || ((entry.externalFileAttributes >>> 16) & 0xf000) === 0xa000
            || (parts.length === 2 && (!parts[0] || /[\\:\x00]/.test(parts[0]) || /^\.{1,2}$/.test(parts[0])))) {
          throw modError('ZIP 只能包含一份 mod.json，可保留一层外部文件夹');
        }
        const prefix = parts.length === 2 ? parts[0] : '';
        if (folder != null && folder !== prefix) throw modError('ZIP 包含多个目录');
        folder = prefix;
        if (entry.directory && prefix && !parts.at(-1) && !entry.uncompressedSize) continue;
        if (entry.directory || manifest || parts.at(-1) !== 'mod.json') throw modError('ZIP 中只能有 mod.json，不能包含其他文件');
        if (entry.uncompressedSize > MOD_LIMIT) throw modError('解压后的 mod.json 超过 256 KiB');
        manifest = entry;
      }
      if (!manifest) throw modError('ZIP 内找不到 mod.json');
      const chunks = [];
      let size = 0;
      await manifest.getData(new WritableStream({ write(chunk) {
        size += chunk.byteLength;
        if (size > MOD_LIMIT) throw modError('解压后的 mod.json 超过 256 KiB');
        chunks.push(Buffer.from(chunk));
      } }), { checkSignature: true, useWebWorkers: false });
      if (size !== manifest.uncompressedSize) throw modError('ZIP 长度校验失败');
      bytes = Buffer.concat(chunks);
    } catch (err) {
      if (err.status === 400) throw err;
      throw modError('ZIP 无法读取，请检查压缩包是否完整且未加密');
    } finally { await reader.close(); }
  }
  if (bytes.byteLength > MOD_LIMIT) throw modError('mod.json 超过 256 KiB');
  let value;
  try { value = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(bytes)); }
  catch { throw modError('mod.json 必须是 UTF-8 编码的合法 JSON'); }
  if (value?.format === 'linshe-source/1') throw modError('源码 Mod 请先在本机使用 source compose 复核与组装');
  if (value?.type === 'extension' || /^linshe-(?:portable|local)-code\//.test(value?.format)) {
    throw modError('代码扩展请用「导入 Mod」选择 ZIP，启动清单请按开发指南使用命令行加载');
  }
  return validateMod(value);
}

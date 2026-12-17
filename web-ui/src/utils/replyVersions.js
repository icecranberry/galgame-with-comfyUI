// info: { versions: [revisionId | null], index }，null 是当前选中的版本；当前回复缺失时 index 为 -1
function position(info) {
  return info.index < 0 ? info.versions.length : info.index
}

export function replyVersionAt(info, step) {
  return info?.versions[position(info) + step] ?? null
}

export function replyVersionLabel(info) {
  return info.index < 0 ? `${info.versions.length}` : `${info.index + 1} / ${info.versions.length}`
}

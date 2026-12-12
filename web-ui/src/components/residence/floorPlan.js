// Display addresses are derived from the current ordered rooms. Only room IDs
// cross the component boundary or go to the server. A scene holds at most 12 rooms.
export const PAGE_SIZE = 12
export function floorAddress(index, split) {
  const capacity = split ? 6 : PAGE_SIZE
  return { block: Math.floor(index / capacity) + 1, level: (index % capacity) + 2 }
}
export function roomAddress(index, total, split) {
  if (index < 0) return ''
  const { block, level } = floorAddress(index, split)
  return (total > (split ? 6 : PAGE_SIZE) ? block + ' 栋 · ' : '') + level + 'F'
}

export function floorPlan(rooms, selected, split, lives) {
  const page = Math.floor(
    Math.max(
      0,
      rooms.findIndex((r) => r.id === selected),
    ) / PAGE_SIZE,
  )
  const visible = rooms.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE).map((room) => ({
    id: room.id,
    life: lives.get(room.id),
  }))
  return {
    page,
    total: rooms.length,
    mode: split ? 'split' : 'single',
    selected,
    groups: split && visible.length > 6 ? [visible.slice(0, 6), visible.slice(6)] : [visible],
  }
}

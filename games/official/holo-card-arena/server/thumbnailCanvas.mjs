// The server bundle supplies these bindings to the shared browser print modules.
// Those modules initialize lazily, after the host provides its native canvas API.
let runtime
export function useThumbnailCanvas(canvas) { runtime = canvas }
export const document = { createElement: () => runtime.createCanvas(300, 150) }
export function Path2D(...args) { return new runtime.Path2D(...args) }
export function DOMMatrix(...args) { return new runtime.DOMMatrix(...args) }

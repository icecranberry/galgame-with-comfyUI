import { request } from './index.js'

const base = '/borrowed-camera'

export const getCameraFilms = before => request(before ? `${base}?before=${before}` : base, { cache: 'no-store' })
export const borrowCamera = (characterId, theme) => request(base, { method: 'POST', body: { characterId, theme } })
export const cameraAction = (filmId, action, shotId) => request(`${base}/${filmId}/${action}`, {
  method: 'POST', body: shotId ? { shotId } : undefined,
})

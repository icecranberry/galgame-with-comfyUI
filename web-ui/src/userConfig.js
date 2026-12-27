import { ref } from 'vue'
import * as api from './api/index.js'

export const userAvatar = ref(null)
export const userNickname = ref('')
export const userGender = ref('')
export const userAppearance = ref('')
export const userPersona = ref('')
export const userJoinMomentsAndMedia = ref(false)

export async function loadUserConfig() {
  try {
    const data = await api.getUserConfig()
    userNickname.value = data.nickname || ''
    userGender.value = data.gender || ''
    userAppearance.value = data.appearance || ''
    userPersona.value = data.persona || ''
    userJoinMomentsAndMedia.value = data.joinMomentsAndMedia === true
  } catch {}
}

export async function saveUserConfig({ nickname, gender, appearance, persona, joinMomentsAndMedia }) {
  await api.updateUserConfig({ nickname, gender, appearance, persona, joinMomentsAndMedia })
  if (nickname !== undefined) userNickname.value = nickname
  if (gender !== undefined) userGender.value = gender
  if (appearance !== undefined) userAppearance.value = appearance
  if (persona !== undefined) userPersona.value = persona
  if (joinMomentsAndMedia !== undefined) userJoinMomentsAndMedia.value = joinMomentsAndMedia
}

export async function loadUserAvatar() {
  try {
    const data = await api.getUserAvatar()
    userAvatar.value = data.avatar_path || null
  } catch {}
}

export async function uploadUserAvatar(base64, expected) {
  const result = await api.uploadUserAvatar(base64, expected)
  userAvatar.value = result.avatar_path || null
  return result
}

export function loraPathKey(path) {
  return path.trim().replaceAll('\\', '/');
}

export function loraModelFields(item) {
  return {
    path: typeof item?.path === 'string' ? item.path.trim() : '',
    weight: Number.isFinite(item?.weight) ? item.weight : 0.6,
    triggerWord: typeof item?.triggerWord === 'string' ? item.triggerWord : '',
  };
}

export function loraLibraryFields(item) {
  return {
    ...loraModelFields(item),
    note: typeof item?.note === 'string' ? item.note : '',
    enabled: item?.enabled !== false,
  };
}

export function configuredGlobalLoras(loras) {
  return Array.isArray(loras)
    ? loras.filter(item => typeof item?.path === 'string' && item.path.trim())
    : [];
}

export function enabledGlobalLoras(loras) {
  return configuredGlobalLoras(loras).filter(item => item.enabled !== false);
}

export function matchesGlobalLoraScene(lora, scene) {
  return !scene || !Array.isArray(lora.scenes) || lora.scenes.includes(scene);
}

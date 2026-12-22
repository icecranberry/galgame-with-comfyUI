// 只列出已确认与默认采样参数兼容的 UNET，按优先级排列。
// Base INT8 特指 Bedovyy ConvRot，不能用文件名包含 int8 或版本号最大来推断。
const templateModels = {
  base: 'anima_baseV10.safetensors',
  turbo: 'anima_turboV10.safetensors',
};
const models = {
  base: ['anima-base-v1.0-int8convrot.safetensors', templateModels.base],
  turbo: ['anima_turboV11.safetensors', templateModels.turbo],
};

function modelKey(name) {
  return name.split(/[\\/]/).pop().toLowerCase()
    .replace(/[-_ ]/g, '').replace(/(base|turbo)v?1\.?([01])/, '$1v1$2');
}

// 仅默认模板原值参与自动选择，保留用户指定的其他权重和路径。
export function usesDefaultAnimaModel(mode, name) {
  return Object.hasOwn(templateModels, mode) && name === templateModels[mode];
}

export function selectAnimaModel(mode, files) {
  if (!Array.isArray(files) || !Object.hasOwn(models, mode)) return;
  for (const candidate of models[mode]) {
    if (files.includes(candidate)) return candidate;
    const key = modelKey(candidate);
    const match = files.find(file => typeof file === 'string' && modelKey(file) === key);
    if (match) return match; // 使用 ComfyUI 返回的完整相对路径，保留大小写与分隔符
  }
}

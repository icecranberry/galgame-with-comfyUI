export const ANIMA_REMAP = 'AnimaLoRARemapTagLoader';

// 只有显式标记的模板空槽归邻舍管理。手工写入的标签和用户节点不替换。
export function remapSlot(wf) {
  return wf?.nodes?.find(n => n.type === ANIMA_REMAP && n.properties?.linsheRemapSlot === true
    && n.widgets_values?.[0] === '' && n.inputs?.some(i => i.name === 'text' && i.link == null));
}

// 每项单独缓存。只传文件路径和模型权重，触发词、画面描述、CLIP 仍走原图的文本链。
export function remapInputs(lora) {
  const name = lora?.path?.trim().replaceAll('\\', '/');
  const weight = Number(lora?.weight ?? 0.6);
  if (lora && (!name || /[<>:\r\n]/.test(name) || !Number.isFinite(weight))) {
    throw new Error('Anima 自动映射需要有效的 LoRA 相对路径和权重');
  }
  // 标签解析器只接受十进制数字。末尾的 0 禁止为文本编码器额外打补丁。
  const strength = weight.toLocaleString('en-US', { useGrouping: false, maximumSignificantDigits: 17 });
  return {
    text: lora ? `<lora:${name}:${strength}:0>` : '',
    default_weight: 1, weight_multiplier: 1, auto_remap: true,
    save_remapped: false, extend_to_new_layers: false, extend_strength: 0.5,
    manifest: 'Auto (Recommended)',
  };
}

export function animaLoaderNode(id, lora, inputLink, outputLink, index = 0) {
  const values = remapInputs(lora);
  const widgets = Object.entries(values).map(([name, value]) => ({
    name, type: name === 'manifest' ? 'COMBO' : name === 'text' ? 'STRING'
      : typeof value === 'boolean' ? 'BOOLEAN' : 'FLOAT',
    widget: { name }, link: null,
  }));
  return {
    id, type: ANIMA_REMAP, title: 'Anima LoRA 自动映射',
    pos: [-2140, -1070 + index * 440], size: [460, 390],
    flags: {}, mode: 0, order: 14 + index,
    inputs: [
      { name: 'model', type: 'MODEL', link: inputLink },
      ...widgets,
      { name: 'clip', type: 'CLIP', link: null },
    ],
    outputs: [
      { name: 'model', type: 'MODEL', links: [outputLink] },
      { name: 'clip', type: 'CLIP', links: [] },
      { name: 'text', type: 'STRING', links: [] },
      { name: 'remap_info', type: 'STRING', links: [] },
    ],
    properties: { 'Node name for S&R': ANIMA_REMAP, cnr_id: 'anima-remap', linsheRemapSlot: !lora },
    widgets_values: Object.values(values),
  };
}

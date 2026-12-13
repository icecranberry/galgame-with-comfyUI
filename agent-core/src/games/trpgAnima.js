// Server-owned graph. The sandbox supplies text only, never node types or model paths.
export function animaScene(prompt, background) {
  const node = (class_type, inputs) => ({ class_type, inputs });
  const encode = text => node('CLIPTextEncode', { clip: ['2', 0], text });
  const style = background ? 'scenery, wide establishing shot, no humans' : 'cinematic character illustration';
  const graph = {
    1: node('UNETLoader', { unet_name: 'anima-base-v1.0.safetensors', weight_dtype: 'default' }),
    2: node('CLIPLoader', { clip_name: 'qwen_3_06b_base.safetensors', type: 'qwen_image', device: 'default' }),
    3: node('VAELoader', { vae_name: 'qwen_image_vae.safetensors' }),
    4: encode('masterpiece, best quality, anime visual novel, ' + style + ', ' + prompt),
    5: encode('worst quality, blurry, text, watermark, logo, signature, border, comic panels'),
    6: node('EmptySD3LatentImage', { width: 1024, height: 640, batch_size: 1 }),
    7: node('KSampler', { model: ['1', 0], positive: ['4', 0], negative: ['5', 0],
      latent_image: ['6', 0], seed: 0, steps: 24, cfg: 4, sampler_name: 'euler', scheduler: 'simple', denoise: 1 }),
    8: node('VAEDecode', { samples: ['7', 0], vae: ['3', 0] }),
    9: node('PreviewImage', { images: ['8', 0] }),
  };
  // imageSkill randomizes sampler seeds on each submission and saves the result in game media.
  return { sourceWorkflow: { prompt: graph }, imageProvider: 'comfyui', submitRetries: 0 };
}

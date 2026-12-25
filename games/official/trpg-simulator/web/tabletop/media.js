import { ApplicationV2, action, element } from './applications.js';
import { Hooks } from './core.js';

const formats = {
  image: ['png', 'webp', 'jpg', 'jpeg', 'gif', 'avif'],
  audio: ['mp3', 'ogg', 'wav', 'flac', 'webm'],
  video: ['webm', 'mp4'],
};

class FilePicker extends ApplicationV2 {
  constructor(options = {}) {
    super({ window: { title: '世界素材' }, ...options });
    this.type = options.type || 'any';
    this.callback = options.callback;
  }
  static async browse(source = 'data', target = '', { extensions } = {}) {
    const result = await game.assets();
    const allowed = extensions?.map(ext => ext.replace(/^\./, '').toLowerCase());
    return { ...result, source, files: result.files.filter(path => !allowed || allowed.includes(path.split('.').pop())) };
  }
  static upload(source, path, file) { return game.assets(file); }
  browse() { return this.render(true); }
  async select(path) {
    await this.callback?.(path, this);
    await this.close();
  }
  async _renderHTML() {
    const extensions = formats[this.type] || [...new Set(Object.values(formats).flat())];
    const { files } = await FilePicker.browse('data', '', { extensions });
    const body = element('div', undefined, 'asset-picker');
    const upload = element('input');
    upload.type = 'file';
    upload.accept = extensions.map(extension => '.' + extension).join(',');
    upload.onchange = async () => {
      if (!upload.files.length) return;
      upload.disabled = true;
      try {
        const result = await FilePicker.upload('data', '', upload.files[0]);
        await this.select(result.path);
      } finally { upload.disabled = false; }
    };
    body.append(upload);
    for (const path of files) {
      const name = decodeURIComponent(path.split('/').pop()).slice(37);
      const button = action(name, () => this.select(path));
      if (formats.image.includes(path.split('.').pop())) {
        const image = element('img');
        image.src = path;
        image.loading = 'lazy';
        image.alt = '';
        button.prepend(image);
      }
      body.append(button);
    }
    return body;
  }
}

class Sound {
  constructor(source) {
    this.src = typeof source === 'string' ? source : source.src;
    this.audio = new Audio();
    if (source.spatial) this.audio.crossOrigin = 'anonymous';
    this.audio.src = this.src;
  }
  get playing() { return !this.audio.paused; }
  get volume() { return this.audio.volume; }
  set volume(value) { this.audio.volume = Math.min(1, Math.max(0, value)); }
  get currentTime() { return this.audio.currentTime; }
  get duration() { return this.audio.duration; }
  on(event, listener) { this.audio.addEventListener(event, listener); }
  off(event, listener) { this.audio.removeEventListener(event, listener); }
  async play({ volume = 1, loop = false, offset } = {}) {
    this.volume = volume;
    this.audio.loop = loop;
    if (offset !== undefined) this.audio.currentTime = offset;
    await this.audio.play();
    return this;
  }
  pause() { this.audio.pause(); }
  stop() { this.audio.pause(); this.audio.currentTime = 0; }
}

const playing = new Map();
function syncAudio() {
  const active = new Set();
  for (const playlist of game.playlists) {
    for (const track of playlist.sounds) {
      if (!track.playing || !track.path) continue;
      active.add(track.uuid);
      const previous = playing.get(track.uuid);
      if (previous?.src === track.path) {
        previous.volume = track.volume ?? .6;
        previous.audio.loop = Boolean(track.repeat);
        continue;
      }
      previous?.stop();
      const sound = new Sound(track.path);
      playing.set(track.uuid, sound);
      sound.on('ended', () => {
        if (game.user.isGM && track.playing) playlist.stopSound(track);
      });
      sound.play({ volume: track.volume ?? .6, loop: Boolean(track.repeat) }).catch(error => {
        if (playing.get(track.uuid) !== sound) return;
        playing.delete(track.uuid);
        ui.notifications.warn('播放失败，请点击播放重试。' + error.message);
      });
    }
  }
  for (const [id, sound] of playing) {
    if (active.has(id)) continue;
    sound.stop();
    playing.delete(id);
  }
}

export function registerMedia(request) {
  game.assets = file => request('assets', file);
  const AudioHelper = {
    play: options => new Sound(options.src).play(options),
    create: options => new Sound(options),
  };
  game.audio = AudioHelper;
  foundry.audio = { AudioHelper, Sound };
  foundry.applications.apps.FilePicker = FilePicker;
  Object.assign(window, { FilePicker, AudioHelper });
  for (const hook of ['ready', 'createPlaylist', 'updatePlaylist', 'deletePlaylist', 'createPlaylistSound', 'updatePlaylistSound', 'deletePlaylistSound']) {
    Hooks.on(hook, syncAudio);
  }
}

export function playlists(panel) {
  const label = element('label', '环境音量');
  const ambient = element('input');
  ambient.type = 'range';
  ambient.max = 1;
  ambient.step = .01;
  ambient.value = game.settings.get('core', 'globalAmbientVolume');
  ambient.onchange = () => game.settings.set('core', 'globalAmbientVolume', ambient.valueAsNumber);
  label.append(ambient);
  panel.append(label);
  if (game.linshe.creating) {
    const preview = element('label', '用鼠标试听地图环境音', 'check');
    const check = element('input');
    check.type = 'checkbox';
    check.checked = canvas.sounds.livePreview;
    check.onchange = () => {
      canvas.sounds.livePreview = check.checked;
      canvas.sounds.previewSound(null);
    };
    preview.prepend(check);
    panel.append(preview);
  }
  if (game.linshe.creating) panel.append(action('添加音乐', () => new FilePicker({
    type: 'audio',
    callback: async path => {
      let playlist = game.playlists.contents[0];
      if (!playlist) playlist = await Playlist.create({ name: '场景音乐', sounds: [] });
      const name = decodeURIComponent(path.split('/').pop()).slice(37);
      await playlist.createEmbeddedDocuments('PlaylistSound', [{ name, path, volume: .6, repeat: true, playing: false }]);
    },
  }).browse(), 'primary'));
  for (const playlist of game.playlists) {
    panel.append(element('h3', playlist.name));
    for (const track of playlist.sounds) {
      const line = element('div', undefined, 'row');
      line.append(element('span', track.name));
      if (game.user.isGM) {
        line.append(action(track.playing ? '停止' : '播放', () => track.playing ? playlist.stopSound(track) : playlist.playSound(track)));
      }
      panel.append(line);
      const volume = element('input');
      volume.type = 'range';
      volume.max = 1;
      volume.step = .01;
      volume.value = track.volume ?? .6;
      volume.setAttribute('aria-label', track.name + ' 音量');
      volume.disabled = !game.user.isGM;
      volume.onchange = () => track.update({ volume: volume.valueAsNumber });
      panel.append(volume);
    }
  }
}

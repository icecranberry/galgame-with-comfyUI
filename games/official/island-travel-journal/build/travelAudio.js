// Short, locally synthesized foley. The AudioContext starts on a player gesture.
export function createTravelAudio() {
  let ctx, master, noise, muted = false, closed = false;
  const voices = new Set();
  try { muted = localStorage.getItem('island-journal-muted') === '1'; } catch { /* Opaque game iframe. */ }

  function unlock() {
    if (closed || muted) return;
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio) return;
    try {
      if (!ctx) {
        ctx = new Audio();
        master = ctx.createGain();master.gain.value = .28;master.connect(ctx.destination);
        noise = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * .5), ctx.sampleRate);
        const samples = noise.getChannelData(0);
        let seed = 18712;
        for (let i=0;i<samples.length;i++) {
          seed = (Math.imul(seed,1664525) + 1013904223) >>> 0;
          samples[i] = (seed / 4294967296) * 2 - 1;
        }
      }
      if (ctx.state === 'suspended') void ctx.resume().catch(()=>{});
    } catch { /* Audio is optional on browsers without output devices. */ }
  }

  function envelope(source, filter, delay, duration, amplitude, attack = .003) {
    const gain = ctx.createGain(), start = ctx.currentTime + delay;
    gain.gain.setValueAtTime(.0001,start);
    gain.gain.exponentialRampToValueAtTime(amplitude,start+attack);
    gain.gain.exponentialRampToValueAtTime(.0001,start+duration);
    source.connect(filter || gain);
    if (filter) filter.connect(gain);
    gain.connect(master);
    const voice = { source, filter, gain };
    voices.add(voice);
    source.onended = () => {
      source.disconnect();filter?.disconnect();gain.disconnect();voices.delete(voice);
    };
    source.start(start);source.stop(start+duration+.009);
  }

  function knock(hz, strength, span, delay = 0, type = 'sine', drop = .66) {
    const osc = ctx.createOscillator();
    osc.type = type;
    osc.frequency.setValueAtTime(hz, ctx.currentTime + delay);
    osc.frequency.exponentialRampToValueAtTime(hz * drop, ctx.currentTime + delay + span);
    envelope(osc,null,delay,span,strength);
  }
  function brush(hz, strength, span, delay = 0, q = .75) {
    const source = ctx.createBufferSource(), filter = ctx.createBiquadFilter();
    source.buffer = noise;filter.type='bandpass';filter.Q.value=q;
    filter.frequency.setValueAtTime(hz,ctx.currentTime+delay);
    filter.frequency.exponentialRampToValueAtTime(hz*.46,ctx.currentTime+delay+span);
    envelope(source,filter,delay,span,strength,.009);
  }
  function play(cue, force = 1) {
    if (muted || closed || ctx?.state !== 'running' || document.hidden || voices.size>36) return;
    switch(cue) {
      case 'page':
        // Canvas first slides on the lining, then the enamel tab touches down.
        brush(1920,.24,.145,0,.91);brush(3110,.10,.071,.046,.58);
        knock(1080,.048,.049,.104,'sine',.98);break;
      case 'press':
        knock(315,.19,.048,0,'triangle');knock(1630,.055,.093,.005,'sine',.985);
        brush(2300,.073,.034);break;
      case 'wood':
        knock(675,.42*force,.078);knock(238,.33*force,.105);brush(1850,.15*force,.045);break;
      case 'step':
        knock(336,.15*force,.055);brush(970,.095*force,.04);break;
      case 'stamp':
        knock(172,.65,.13);brush(1540,.44,.10);knock(640,.12,.06,.105);break;
      case 'coin':
        knock(1680,.24,.21,0,'sine',.96);knock(2300,.13,.14,.032,'sine',.98);break;
      case 'shutter':
        brush(3900,.32,.045);knock(798,.20,.042);brush(2380,.26,.069,.085);break;
      case 'bind':
        brush(1440,.35,.22);knock(275,.39,.12,.09);knock(840,.14,.17,.18,'sine',.98);break;
      case 'select':
        // Two short inharmonic glass overtones over the softer cork stop.
        knock(385,.12,.038);knock(1260,.072,.078,.003,'sine',.99);
        knock(2125,.027,.102,.006,'sine',.98);break;
    }
  }
  function setMuted(value) {
    muted = value;
    if (master) master.gain.setTargetAtTime(value ? 0 : .28,ctx.currentTime,.012);
    try { localStorage.setItem('island-journal-muted', value ? '1' : '0'); } catch { /* Space remains local to the tab. */ }
    if (!muted) { unlock();play('select'); }
  }
  function uiClick(event) {
    const button=event.target.closest?.('button,label');
    if (!button || button.matches(':disabled,.ij-sound-toggle,.ij-roll')) return;
    if (button.closest('.ij-bookmarks,.ij-page-head,.ij-inserts') || button.matches('.ij-shop-link,.ij-album-print,.ij-icon-button')) play('page');
    else if (!button.closest('.ij-inventory') && !button.matches('.ij-binding')) play('select');
  }
  function dispose() {
    closed=true;
    for (const { source } of voices) { try { source.stop(); } catch { /* Already ended. */ } }
    master?.disconnect();if(ctx && ctx.state!=='closed')void ctx.close().catch(()=>{});
  }
  return { play, unlock, uiClick, setMuted, dispose, get muted(){return muted;} };
}

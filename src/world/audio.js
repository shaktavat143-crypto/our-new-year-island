// Original procedural Web Audio synthesizer — zero external MP3 dependencies!
// Automatically plays public/audio/music.mp3 if the user places one there.
class SoundEngine {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.delaySend = null;
    this.muted = false;
    this.started = false;
    this.musicTimer = null;
    this.stepIdx = 0;
    this.oceanNode = null;
    this.bgAudio = null;
    this.usingCustomMusic = false;
  }

  unlock() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = this.muted ? 0 : 0.48;
      this.master.connect(this.ctx.destination);

      // Gentle dreamy echo/shimmer send bus
      const delay = this.ctx.createDelay(1.0);
      delay.delayTime.value = 0.42;
      const fb = this.ctx.createGain();
      fb.gain.value = 0.34;
      const damp = this.ctx.createBiquadFilter();
      damp.type = 'lowpass';
      damp.frequency.value = 1850;
      this.delaySend = this.ctx.createGain();
      this.delaySend.gain.value = 0.36;
      this.delaySend.connect(delay);
      delay.connect(damp);
      damp.connect(fb);
      fb.connect(delay);
      damp.connect(this.master);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    if (!this.started) {
      this.started = true;
      this.startOcean();
      this.tryCustomMusic();
    }
  }

  tryCustomMusic() {
    const audio = new Audio('./audio/music.mp3');
    audio.loop = true;
    audio.volume = this.muted ? 0 : 0.52;
    audio.play().then(() => {
      this.bgAudio = audio;
      this.usingCustomMusic = true;
    }).catch(() => {
      this.startMusicBox();
    });
  }

  toggleMute() {
    this.muted = !this.muted;
    if (this.master && this.ctx) {
      this.master.gain.setTargetAtTime(this.muted ? 0 : 0.48, this.ctx.currentTime, 0.08);
    }
    if (this.bgAudio) {
      this.bgAudio.volume = this.muted ? 0 : 0.52;
    }
    return this.muted;
  }

  // Organic breathing ocean surf with slow LFO wave swell
  startOcean() {
    if (!this.ctx || !this.master) return;
    const len = this.ctx.sampleRate * 4;
    const buffer = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) {
      const white = Math.random() * 2 - 1;
      last = (last + 0.018 * white) / 1.018;
      data[i] = last * 1.45;
    }
    const src = this.ctx.createBufferSource();
    src.buffer = buffer;
    src.loop = true;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 340;

    const gain = this.ctx.createGain();
    gain.gain.value = 0.085;

    // Slow ocean swell LFO (~0.09 Hz = ~11s wave period)
    const lfo = this.ctx.createOscillator();
    lfo.frequency.value = 0.09;
    const lfoFilterGain = this.ctx.createGain();
    lfoFilterGain.gain.value = 175;
    const lfoAmpGain = this.ctx.createGain();
    lfoAmpGain.gain.value = 0.038;
    lfo.connect(lfoFilterGain);
    lfoFilterGain.connect(filter.frequency);
    lfo.connect(lfoAmpGain);
    lfoAmpGain.connect(gain.gain);
    lfo.start();

    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.master);
    src.start();
    this.oceanNode = src;
  }

  playPadChord(freqs, dur = 3.2) {
    if (!this.ctx || !this.master || this.muted) return;
    const now = this.ctx.currentTime;
    const lp = this.ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 620;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.042, now + 0.65);
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    lp.connect(g);
    g.connect(this.master);
    if (this.delaySend) g.connect(this.delaySend);

    freqs.slice(0, 3).forEach((f, idx) => {
      const osc = this.ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(f * 0.5, now);
      osc.detune.setValueAtTime((idx - 1) * 6, now);
      osc.connect(lp);
      osc.start(now);
      osc.stop(now + dur + 0.08);
    });
  }

  startMusicBox() {
    // Original warm romantic twilight music-box + pad progression
    const chords = [
      [261.63, 329.63, 392.00, 493.88], // Cmaj7
      [220.00, 261.63, 329.63, 392.00], // Am7
      [174.61, 220.00, 261.63, 329.63], // Fmaj7
      [196.00, 246.94, 293.66, 392.00], // G6
    ];
    this.musicTimer = setInterval(() => {
      if (!this.ctx || this.muted || this.ctx.state !== 'running') return;
      const chordIdx = Math.floor(this.stepIdx / 4) % chords.length;
      const c = chords[chordIdx];
      const f = c[this.stepIdx % 4] * (this.stepIdx % 8 === 7 ? 2 : 1);
      // Celesta shimmer tone (fundamental + faint octave bell)
      this.tone(f, 'sine', 1.85, 0.052, 0, true);
      this.tone(f * 2, 'sine', 0.72, 0.015, 0.005, true);
      if (this.stepIdx % 4 === 0) {
        this.playPadChord(c, 3.1);
      }
      this.stepIdx++;
    }, 720);
  }

  tone(freq, type = 'sine', dur = 0.4, vol = 0.12, delay = 0, useVerb = false) {
    if (!this.ctx || !this.master || this.muted) return;
    const now = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(vol, now + 0.018);
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    osc.connect(g);
    g.connect(this.master);
    if (useVerb && this.delaySend) g.connect(this.delaySend);
    osc.start(now);
    osc.stop(now + dur + 0.05);
  }

  sparkle() {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
      this.tone(f, 'sine', 0.6, 0.085, i * 0.06, true);
    });
  }

  sparkleTick() {
    if (!this.ctx || !this.master || this.muted) return;
    const now = this.ctx.currentTime;
    const len = Math.floor(this.ctx.sampleRate * 0.045);
    const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const s = this.ctx.createBufferSource();
    s.buffer = buf;
    const hp = this.ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = 3400;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.042, now);
    s.connect(hp);
    hp.connect(g);
    g.connect(this.master);
    s.start(now);
  }

  pickupStar() {
    [587.33, 739.99, 880.0, 1174.66].forEach((f, i) => {
      this.tone(f, 'triangle', 0.72, 0.12, i * 0.075, true);
    });
  }

  pop() {
    if (!this.ctx || !this.master || this.muted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.frequency.setValueAtTime(420, now);
    osc.frequency.exponentialRampToValueAtTime(90, now + 0.09);
    g.gain.setValueAtTime(0.22, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
    osc.connect(g);
    g.connect(this.master);
    osc.start(now);
    osc.stop(now + 0.12);
  }

  clink() {
    this.tone(1760, 'sine', 0.35, 0.09, 0, true);
    this.tone(2217, 'sine', 0.28, 0.07, 0.05, true);
  }

  shutter() {
    if (!this.ctx || !this.master || this.muted) return;
    const now = this.ctx.currentTime;
    const len = this.ctx.sampleRate * 0.08;
    const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const s = this.ctx.createBufferSource();
    s.buffer = buf;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.26, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
    s.connect(g);
    g.connect(this.master);
    s.start(now);
  }

  firework() {
    if (!this.ctx || !this.master || this.muted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(140, now);
    osc.frequency.exponentialRampToValueAtTime(38, now + 0.42);
    g.gain.setValueAtTime(0.22, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
    osc.connect(g);
    g.connect(this.master);
    osc.start(now);
    osc.stop(now + 0.48);

    const len = this.ctx.sampleRate * 0.65;
    const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.2);
    }
    const noise = this.ctx.createBufferSource();
    noise.buffer = buf;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.value = 1800;
    const ng = this.ctx.createGain();
    ng.gain.setValueAtTime(0.1, now);
    noise.connect(filter);
    filter.connect(ng);
    ng.connect(this.master);
    noise.start(now);
  }

  chimeTick() {
    this.tone(880, 'triangle', 0.25, 0.14, 0, true);
  }

  step() {
    if (!this.ctx || !this.master || this.muted) return;
    this.tone(95 + Math.random() * 28, 'sine', 0.05, 0.026);
  }

  fanfare() {
    [392.0, 523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
      this.tone(f, 'triangle', 1.25, 0.13, i * 0.11, true);
    });
  }
}

export const sfx = new SoundEngine();

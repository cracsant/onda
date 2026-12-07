/* ==========================================================================
   ONDA OS // 2003 — Real-Time Web Audio API DSP Engine & UI SFX Synth
   Supports: live AnalyserNode (FFT + waveform), real Convolution Reverb
   (glacial hall IR), analog pitch-shift Slowed/Nightcore, Nokia 3310 bandpass,
   Cachalot underwater lowpass, and crisp Aero/OS synthesized UI sound effects.
   ========================================================================== */

import { TRACKS, TRACK_MAP, Track } from '../data/ondaData';

export type FilterMode = 'clean' | 'nokia' | 'deep';
export type SpeedMode = 'normal' | 'slowed' | 'speedup';
export type SfxKind = 'click' | 'open' | 'close' | 'boot' | 'egg' | 'error' | 'cd';

export interface AudioStateSnapshot {
  currentSlug: string;
  track: Track;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  speedMode: SpeedMode;
  reverbOn: boolean;
  filterMode: FilterMode;
  sfxMuted: boolean;
}

type Listener = (snap: AudioStateSnapshot) => void;

class OndaAudioEngine {
  private audio: HTMLAudioElement;
  private ctx: AudioContext | null = null;
  private source: MediaElementAudioSourceNode | null = null;
  private filterNode: BiquadFilterNode | null = null;
  private dryGain: GainNode | null = null;
  private wetGain: GainNode | null = null;
  private convolver: ConvolverNode | null = null;
  private masterGain: GainNode | null = null;
  private analyser: AnalyserNode | null = null;

  private currentSlug = 'cachalot';
  private isPlaying = false;
  private volume = 0.82;
  private speedMode: SpeedMode = 'normal';
  private reverbOn = false;
  private filterMode: FilterMode = 'clean';
  private sfxMuted = false;

  private listeners = new Set<Listener>();
  private freqBuf = new Uint8Array(128);
  private timeBuf = new Uint8Array(256);

  constructor() {
    this.audio = new Audio();
    this.audio.crossOrigin = 'anonymous';
    this.audio.preload = 'metadata';
    this.audio.src = TRACK_MAP[this.currentSlug].audio;

    this.audio.addEventListener('play', () => {
      this.isPlaying = true;
      this.emit();
    });
    this.audio.addEventListener('pause', () => {
      this.isPlaying = false;
      this.emit();
    });
    this.audio.addEventListener('ended', () => {
      this.next();
    });
    this.audio.addEventListener('timeupdate', () => this.emit());
    this.audio.addEventListener('loadedmetadata', () => this.emit());
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AC) return null;
      this.ctx = new AC();

      this.source = this.ctx.createMediaElementSource(this.audio);
      this.filterNode = this.ctx.createBiquadFilter();
      this.filterNode.type = 'lowpass';
      this.filterNode.frequency.value = 20000;

      this.dryGain = this.ctx.createGain();
      this.dryGain.gain.value = 1.0;

      this.wetGain = this.ctx.createGain();
      this.wetGain.gain.value = 0.0;

      this.convolver = this.ctx.createConvolver();
      this.convolver.buffer = this.createGlacialReverbIR(this.ctx, 2.7, 2.6);

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.volume;
      // Avoid double attenuation when volume was changed before AudioContext init
      this.audio.volume = 1.0;

      this.analyser = this.ctx.createAnalyser();
      this.analyser.fftSize = 256;
      this.analyser.smoothingTimeConstant = 0.78;
      this.freqBuf = new Uint8Array(this.analyser.frequencyBinCount);
      this.timeBuf = new Uint8Array(this.analyser.fftSize);

      // Routing: source -> filter -> (dryGain + convolver -> wetGain) -> masterGain -> analyser -> out
      this.source.connect(this.filterNode);
      this.filterNode.connect(this.dryGain);
      this.filterNode.connect(this.convolver);
      this.convolver.connect(this.wetGain);
      this.dryGain.connect(this.masterGain);
      this.wetGain.connect(this.masterGain);
      this.masterGain.connect(this.analyser);
      this.analyser.connect(this.ctx.destination);

      this.applyFilter();
      this.applyReverb();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  /** Procedurally synthesize lush stereo glacial hall impulse response */
  private createGlacialReverbIR(ctx: AudioContext, seconds: number, decay: number): AudioBuffer {
    const rate = ctx.sampleRate;
    const len = Math.floor(rate * seconds);
    const buf = ctx.createBuffer(2, len, rate);
    for (let ch = 0; ch < 2; ch++) {
      const data = buf.getChannelData(ch);
      let lp = 0;
      for (let i = 0; i < len; i++) {
        const t = i / len;
        const env = Math.pow(1 - t, decay);
        const white = Math.random() * 2 - 1;
        // Soft icy high-cut damping as tail fades
        lp = lp * 0.62 + white * 0.38;
        data[i] = lp * env * 0.75;
      }
    }
    return buf;
  }

  private applySpeed() {
    const rate = this.speedMode === 'slowed' ? 0.82 : this.speedMode === 'speedup' ? 1.18 : 1.0;
    const preserve = this.speedMode === 'normal';
    this.audio.playbackRate = rate;
    const a = this.audio as HTMLAudioElement & {
      preservesPitch?: boolean;
      mozPreservesPitch?: boolean;
      webkitPreservesPitch?: boolean;
    };
    try {
      a.preservesPitch = preserve;
      a.mozPreservesPitch = preserve;
      a.webkitPreservesPitch = preserve;
    } catch {
      // ignore
    }
  }

  private applyReverb() {
    if (!this.ctx || !this.dryGain || !this.wetGain) return;
    const now = this.ctx.currentTime;
    this.dryGain.gain.setTargetAtTime(this.reverbOn ? 0.68 : 1.0, now, 0.04);
    this.wetGain.gain.setTargetAtTime(this.reverbOn ? 0.62 : 0.0, now, 0.04);
  }

  private applyFilter() {
    if (!this.ctx || !this.filterNode) return;
    const now = this.ctx.currentTime;
    if (this.filterMode === 'clean') {
      this.filterNode.type = 'lowpass';
      this.filterNode.frequency.setTargetAtTime(20000, now, 0.04);
      this.filterNode.Q.setTargetAtTime(0.7, now, 0.04);
    } else if (this.filterMode === 'nokia') {
      this.filterNode.type = 'bandpass';
      this.filterNode.frequency.setTargetAtTime(1450, now, 0.04);
      this.filterNode.Q.setTargetAtTime(1.5, now, 0.04);
    } else if (this.filterMode === 'deep') {
      this.filterNode.type = 'lowpass';
      this.filterNode.frequency.setTargetAtTime(420, now, 0.05);
      this.filterNode.Q.setTargetAtTime(2.6, now, 0.05);
    }
  }

  public getSnapshot(): AudioStateSnapshot {
    return {
      currentSlug: this.currentSlug,
      track: TRACK_MAP[this.currentSlug] || TRACKS[0],
      isPlaying: this.isPlaying,
      currentTime: this.audio.currentTime || 0,
      duration: isFinite(this.audio.duration) ? this.audio.duration : 30,
      volume: this.volume,
      speedMode: this.speedMode,
      reverbOn: this.reverbOn,
      filterMode: this.filterMode,
      sfxMuted: this.sfxMuted
    };
  }

  public subscribe(fn: Listener): () => void {
    this.listeners.add(fn);
    fn(this.getSnapshot());
    return () => this.listeners.delete(fn);
  }

  private emit() {
    const snap = this.getSnapshot();
    this.listeners.forEach((fn) => fn(snap));
  }

  public loadAndPlay(slug: string, play = true) {
    const tr = TRACK_MAP[slug] || TRACKS[0];
    const isSame = this.currentSlug === tr.slug && Boolean(this.audio.src);
    this.currentSlug = tr.slug;

    if (!isSame) {
      this.audio.src = tr.audio;
      this.audio.load();
      this.applySpeed();
    }
    this.emit();

    if (play) {
      this.ensureContext();
      this.applySpeed();
      this.audio.play().catch(() => {});
    }
  }

  public togglePlay(slug?: string) {
    if (slug && slug !== this.currentSlug) {
      this.loadAndPlay(slug, true);
      return;
    }
    this.ensureContext();
    if (this.audio.paused) {
      this.applySpeed();
      this.audio.play().catch(() => {});
    } else {
      this.audio.pause();
    }
  }

  public stop() {
    this.audio.pause();
    this.audio.currentTime = 0;
    this.emit();
  }

  public seek(sec: number) {
    const dur = isFinite(this.audio.duration) ? this.audio.duration : 30;
    this.audio.currentTime = Math.max(0, Math.min(dur, sec));
    this.emit();
  }

  public next() {
    const idx = TRACKS.findIndex((t) => t.slug === this.currentSlug);
    const nextTrack = TRACKS[(idx + 1 + TRACKS.length) % TRACKS.length];
    this.loadAndPlay(nextTrack.slug, true);
  }

  public prev() {
    const idx = TRACKS.findIndex((t) => t.slug === this.currentSlug);
    const prevTrack = TRACKS[(idx - 1 + TRACKS.length) % TRACKS.length];
    this.loadAndPlay(prevTrack.slug, true);
  }

  public setVolume(v: number) {
    this.volume = Math.max(0, Math.min(1, v));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.02);
    } else {
      this.audio.volume = this.volume;
    }
    this.emit();
  }

  public setSpeedMode(mode: SpeedMode) {
    this.speedMode = mode;
    this.applySpeed();
    this.emit();
  }

  public setReverb(on: boolean) {
    this.reverbOn = on;
    this.ensureContext();
    this.applyReverb();
    this.emit();
  }

  public setFilterMode(mode: FilterMode) {
    this.filterMode = mode;
    this.ensureContext();
    this.applyFilter();
    this.emit();
  }

  public setSfxMuted(m: boolean) {
    this.sfxMuted = m;
    this.emit();
  }

  public getFrequencyData(): Uint8Array {
    if (this.analyser && this.isPlaying) {
      this.analyser.getByteFrequencyData(this.freqBuf);
    } else {
      for (let i = 0; i < this.freqBuf.length; i++) {
        this.freqBuf[i] = Math.floor(this.freqBuf[i] * 0.85);
      }
    }
    return this.freqBuf;
  }

  public getWaveformData(): Uint8Array {
    if (this.analyser && this.isPlaying) {
      this.analyser.getByteTimeDomainData(this.timeBuf);
    } else {
      this.timeBuf.fill(128);
    }
    return this.timeBuf;
  }

  public getBassEnergy(): number {
    const f = this.getFrequencyData();
    if (!this.isPlaying) return 0;
    let sum = 0;
    for (let i = 0; i < 8; i++) sum += f[i];
    return sum / (8 * 255);
  }

  /** Crisp Vista / Symbian UI Sound Effects */
  public playSfx(kind: SfxKind) {
    if (this.sfxMuted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    const tone = (freq: number, dur: number, type: OscillatorType, vol: number, delay = 0, slideTo?: number) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now + delay);
      if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, now + delay + dur);
      g.gain.setValueAtTime(0.0001, now + delay);
      g.gain.exponentialRampToValueAtTime(vol, now + delay + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, now + delay + dur);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.onended = () => {
        osc.disconnect();
        g.disconnect();
      };
      osc.start(now + delay);
      osc.stop(now + delay + dur + 0.02);
    };

    if (kind === 'click') {
      tone(1100, 0.045, 'triangle', 0.05, 0, 620);
    } else if (kind === 'open') {
      tone(440, 0.14, 'sine', 0.055, 0, 660);
      tone(880, 0.16, 'sine', 0.04, 0.04, 1175);
    } else if (kind === 'close') {
      tone(580, 0.11, 'sine', 0.045, 0, 310);
    } else if (kind === 'cd') {
      tone(220, 0.35, 'sawtooth', 0.022, 0, 520);
      tone(740, 0.12, 'sine', 0.03, 0.08);
    } else if (kind === 'error') {
      tone(260, 0.15, 'square', 0.04, 0, 210);
      tone(190, 0.22, 'square', 0.04, 0.11);
    } else if (kind === 'egg') {
      // Glacial Aero chord (C5 - E5 - G5 - B5 - D6)
      [523.25, 659.25, 783.99, 987.77, 1174.66].forEach((f, i) => {
        tone(f, 0.45, 'sine', 0.045, i * 0.065);
      });
    } else if (kind === 'boot') {
      // Iconic Vista-inspired chilly crystalline startup chord
      [261.63, 392.0, 493.88, 587.33, 783.99].forEach((f, i) => {
        tone(f, 0.9, 'sine', 0.04, i * 0.11);
      });
    }
  }
}

export const audioEngine = new OndaAudioEngine();

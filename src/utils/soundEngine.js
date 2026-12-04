/**
 * Sintetizador de Audio Procedural Web Audio API para PAITITI GO
 * 100% libre de archivos externos, ultra ligero y activado únicamente tras interacción del usuario.
 */

class PaititiSoundEngine {
  constructor() {
    this.ctx = null;
    this.enabled = true;
  }

  init() {
    if (!this.enabled) return null;
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  setEnabled(val) {
    this.enabled = val;
  }

  playPortalOpen() {
    const ctx = this.init();
    if (!ctx) return;
    const now = ctx.currentTime;

    // Sub-grave monolítico + acorde místico incaico (Re menor pentatónico / Quinta abierta)
    const freqs = [73.42, 146.83, 220.0, 293.66, 440.0, 587.33];
    freqs.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = idx < 2 ? 'sawtooth' : 'triangle';
      osc.frequency.setValueAtTime(f * 0.92, now);
      osc.frequency.exponentialRampToValueAtTime(f, now + 0.45);

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(180, now);
      filter.frequency.exponentialRampToValueAtTime(2400, now + 0.8);
      filter.frequency.exponentialRampToValueAtTime(220, now + 2.6);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(idx === 0 ? 0.12 : 0.045, now + 0.18 + idx * 0.05);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.7);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 2.75);
    });
  }

  playRelicChime(isGrandTreasure = false) {
    const ctx = this.init();
    if (!ctx) return;
    const now = ctx.currentTime;

    const notes = isGrandTreasure
      ? [587.33, 739.99, 880, 1174.66, 1479.98, 1760]
      : [587.33, 880, 1174.66];

    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      const t = now + i * (isGrandTreasure ? 0.09 : 0.06);
      osc.frequency.setValueAtTime(freq, t);

      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(isGrandTreasure ? 0.08 : 0.05, t + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + (isGrandTreasure ? 1.6 : 0.75));

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + (isGrandTreasure ? 1.65 : 0.8));
    });
  }

  playTick(pitch = 660) {
    const ctx = this.init();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(pitch, now);
    osc.frequency.exponentialRampToValueAtTime(pitch * 1.25, now + 0.045);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.025, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.06);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.065);
  }
}

export const soundEngine = new PaititiSoundEngine();

/**
 * Lightweight Web Audio API piezo buzzer synthesizer.
 * Produces an authentic piezo square/triangle harmonic timbre with soft envelope
 * to avoid harsh audio clicks while faithfully matching microcontroller buzzer playback.
 */
class PiezoBuzzerAudio {
  private ctx: AudioContext | null = null;
  private activeOsc: OscillatorNode | null = null;
  private activeGain: GainNode | null = null;
  private muted = false;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public setMuted(muted: boolean): void {
    this.muted = muted;
    if (muted) {
      this.stop();
    }
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public playTone(frequencyHz: number, durationMs: number): void {
    this.stop();
    if (this.muted || frequencyHz <= 0) return;

    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const durationSec = Math.max(0.04, durationMs / 1000);

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    // Square wave softened via lowpass gives a faithful, pleasant piezo buzzer tone
    osc.type = 'square';
    osc.frequency.setValueAtTime(frequencyHz, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(Math.min(3600, frequencyHz * 3.5), now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.085, now + 0.012);
    gain.gain.setValueAtTime(0.075, Math.max(now + 0.015, now + durationSec - 0.025));
    gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + durationSec + 0.01);

    this.activeOsc = osc;
    this.activeGain = gain;
  }

  public playClickSound(): void {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(920, now);
    osc.frequency.exponentialRampToValueAtTime(420, now + 0.03);
    gain.gain.setValueAtTime(0.05, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.035);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.04);
  }

  public stop(): void {
    if (this.activeOsc) {
      try {
        this.activeOsc.stop();
        this.activeOsc.disconnect();
      } catch {
        // Ignore already stopped oscillator
      }
      this.activeOsc = null;
    }
    if (this.activeGain) {
      try {
        this.activeGain.disconnect();
      } catch {
        // Ignore
      }
      this.activeGain = null;
    }
  }
}

export const buzzerAudio = new PiezoBuzzerAudio();

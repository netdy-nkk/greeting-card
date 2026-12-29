import type { MusicTrackId } from "@/types/card";

interface MelodyConfig {
  notes: number[];
  tempoMs: number;
  waveform: OscillatorType;
  gain: number;
}

const MELODIES: Record<Exclude<MusicTrackId, "none">, MelodyConfig> = {
  "music-box": {
    notes: [523.25, 659.25, 783.99, 1046.5, 783.99, 659.25, 587.33, 698.46, 880, 698.46, 659.25, 523.25],
    tempoMs: 460,
    waveform: "sine",
    gain: 0.08,
  },
  "warm-chimes": {
    notes: [392.0, 493.88, 587.33, 783.99, 659.25, 587.33, 493.88, 523.25, 659.25, 783.99],
    tempoMs: 560,
    waveform: "triangle",
    gain: 0.075,
  },
  "celebration-bells": {
    notes: [523.25, 587.33, 659.25, 783.99, 880.0, 783.99, 1046.5, 880.0, 783.99, 659.25],
    tempoMs: 360,
    waveform: "sine",
    gain: 0.085,
  },
  "starlight-lullaby": {
    notes: [329.63, 392.0, 493.88, 659.25, 587.33, 493.88, 440.0, 523.25, 659.25, 493.88],
    tempoMs: 620,
    waveform: "sine",
    gain: 0.07,
  },
};

export class AmbientMusicPlayer {
  private ctx: AudioContext | null = null;
  private timer: ReturnType<typeof setInterval> | null = null;
  private step = 0;
  private isPlaying = false;

  start(trackId: MusicTrackId | string) {
    this.stop();
    if (!trackId || trackId === "none") return;
    if (typeof window === "undefined") return;

    const melody =
      MELODIES[trackId as Exclude<MusicTrackId, "none">] ?? MELODIES["music-box"];

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;

    this.ctx = new AudioCtx();
    this.step = 0;
    this.isPlaying = true;

    const playNote = () => {
      if (!this.ctx || !this.isPlaying) return;
      if (this.ctx.state === "suspended") {
        void this.ctx.resume();
      }

      const freq = melody.notes[this.step % melody.notes.length];
      this.step += 1;

      const osc = this.ctx.createOscillator();
      const gainNode = this.ctx.createGain();

      osc.type = melody.waveform;
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

      const now = this.ctx.currentTime;
      gainNode.gain.setValueAtTime(0.0001, now);
      gainNode.gain.exponentialRampToValueAtTime(melody.gain, now + 0.04);
      gainNode.gain.exponentialRampToValueAtTime(
        0.0001,
        now + melody.tempoMs / 1000 + 0.35
      );

      osc.connect(gainNode);
      gainNode.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + melody.tempoMs / 1000 + 0.4);
    };

    playNote();
    this.timer = setInterval(playNote, melody.tempoMs);
  }

  stop() {
    this.isPlaying = false;
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
    }
  }
}

export type CarolId =
  | 'sleigh-indian-remix'
  | 'burrito-sabanero-remix'
  | 'noche-de-paz'
  | 'jingle-bells'
  | 'feliz-navidad';

export interface CarolTrack {
  id: CarolId;
  title: string;
  kind: 'audio' | 'synth';
  audioUrl?: string;
  tempoBpm: number;
  notes: NoteEvent[];
}

interface NoteEvent {
  melody: string | null;
  harmony?: string[];
  beats: number;
}

const NOTE_FREQS: Record<string, number> = {
  C3: 130.81,
  D3: 146.83,
  E3: 164.81,
  F3: 174.61,
  'F#3': 185.0,
  G3: 196.0,
  A3: 220.0,
  Bb3: 233.08,
  B3: 246.94,
  C4: 261.63,
  D4: 293.66,
  E4: 329.63,
  F4: 349.23,
  'F#4': 369.99,
  G4: 392.0,
  A4: 440.0,
  Bb4: 466.16,
  B4: 493.88,
  C5: 523.25,
  D5: 587.33,
  E5: 659.25,
  F5: 698.46,
  'F#5': 739.99,
  G5: 783.99,
  A5: 880.0,
};

export const UPLOADED_SONG_URL =
  '/assets/aistudio/OpenDown.com_YouTube_Media_qrm8w-pV120_Sleigh-Ride-Indian-Christmas-Remix_007_128k_2569bbc1.m4a';

export const BURRITO_REMIX_URL =
  '/assets/aistudio/Mi_Burrito_sabanero_-_Reggaeton_Remix_-_Letra_5dba402c.mp3';

export const CAROL_TRACKS: CarolTrack[] = [
  {
    id: 'sleigh-indian-remix',
    title: 'Sleigh Ride (Remix Especial)',
    kind: 'audio',
    audioUrl: UPLOADED_SONG_URL,
    tempoBpm: 120,
    notes: [],
  },
  {
    id: 'burrito-sabanero-remix',
    title: 'Mi Burrito Sabanero (Remix)',
    kind: 'audio',
    audioUrl: BURRITO_REMIX_URL,
    tempoBpm: 105,
    notes: [],
  },
  {
    id: 'noche-de-paz',
    title: 'Noche de Paz',
    kind: 'synth',
    tempoBpm: 92,
    notes: [
      { melody: 'G4', harmony: ['C3', 'E4'], beats: 1.5 },
      { melody: 'A4', beats: 0.5 },
      { melody: 'G4', beats: 1 },
      { melody: 'E4', harmony: ['C3', 'G3'], beats: 3 },
      { melody: 'G4', harmony: ['C3', 'E4'], beats: 1.5 },
      { melody: 'A4', beats: 0.5 },
      { melody: 'G4', beats: 1 },
      { melody: 'E4', harmony: ['C3', 'G3'], beats: 3 },
      { melody: 'D5', harmony: ['G3', 'B3'], beats: 2 },
      { melody: 'D5', beats: 1 },
      { melody: 'B4', harmony: ['G3', 'D4'], beats: 3 },
      { melody: 'C5', harmony: ['C3', 'E4'], beats: 2 },
      { melody: 'C5', beats: 1 },
      { melody: 'G4', harmony: ['C3', 'E4'], beats: 3 },
      { melody: 'A4', harmony: ['F3', 'C4'], beats: 2 },
      { melody: 'A4', beats: 1 },
      { melody: 'C5', harmony: ['F3', 'A3'], beats: 1.5 },
      { melody: 'B4', beats: 0.5 },
      { melody: 'A4', beats: 1 },
      { melody: 'G4', harmony: ['C3', 'E4'], beats: 1.5 },
      { melody: 'A4', beats: 0.5 },
      { melody: 'G4', beats: 1 },
      { melody: 'E4', harmony: ['C3', 'G3'], beats: 3 },
      { melody: 'A4', harmony: ['F3', 'C4'], beats: 2 },
      { melody: 'A4', beats: 1 },
      { melody: 'C5', harmony: ['F3', 'A3'], beats: 1.5 },
      { melody: 'B4', beats: 0.5 },
      { melody: 'A4', beats: 1 },
      { melody: 'G4', harmony: ['C3', 'E4'], beats: 1.5 },
      { melody: 'A4', beats: 0.5 },
      { melody: 'G4', beats: 1 },
      { melody: 'E4', harmony: ['C3', 'G3'], beats: 3 },
      { melody: 'D5', harmony: ['G3', 'B3'], beats: 2 },
      { melody: 'D5', beats: 1 },
      { melody: 'F5', harmony: ['G3', 'D4'], beats: 1.5 },
      { melody: 'D5', beats: 0.5 },
      { melody: 'B4', beats: 1 },
      { melody: 'C5', harmony: ['C3', 'E4'], beats: 3 },
      { melody: 'E5', harmony: ['C3', 'G3'], beats: 3 },
      { melody: 'C5', harmony: ['C3', 'E4'], beats: 1.5 },
      { melody: 'G4', beats: 0.5 },
      { melody: 'E4', beats: 1 },
      { melody: 'G4', harmony: ['G3', 'D4'], beats: 1.5 },
      { melody: 'F4', beats: 0.5 },
      { melody: 'D4', beats: 1 },
      { melody: 'C4', harmony: ['C3', 'E3', 'G3'], beats: 4 },
      { melody: null, beats: 1 },
    ],
  },
  {
    id: 'jingle-bells',
    title: 'Dulce Navidad',
    kind: 'synth',
    tempoBpm: 132,
    notes: [
      { melody: 'E4', harmony: ['C3', 'G3'], beats: 1 },
      { melody: 'E4', beats: 1 },
      { melody: 'E4', harmony: ['C3', 'G3'], beats: 2 },
      { melody: 'E4', harmony: ['C3', 'G3'], beats: 1 },
      { melody: 'E4', beats: 1 },
      { melody: 'E4', harmony: ['C3', 'G3'], beats: 2 },
      { melody: 'E4', harmony: ['C3', 'G3'], beats: 1 },
      { melody: 'G4', beats: 1 },
      { melody: 'C4', harmony: ['C3', 'E3'], beats: 1.5 },
      { melody: 'D4', beats: 0.5 },
      { melody: 'E4', harmony: ['C3', 'G3'], beats: 4 },
      { melody: 'F4', harmony: ['F3', 'A3'], beats: 1 },
      { melody: 'F4', beats: 1 },
      { melody: 'F4', harmony: ['F3', 'A3'], beats: 1.5 },
      { melody: 'F4', beats: 0.5 },
      { melody: 'F4', harmony: ['C3', 'G3'], beats: 1 },
      { melody: 'E4', beats: 1 },
      { melody: 'E4', harmony: ['C3', 'G3'], beats: 1 },
      { melody: 'E4', beats: 0.5 },
      { melody: 'E4', beats: 0.5 },
      { melody: 'E4', harmony: ['G3', 'B3'], beats: 1 },
      { melody: 'D4', beats: 1 },
      { melody: 'D4', harmony: ['D3', 'A3'], beats: 1 },
      { melody: 'E4', beats: 1 },
      { melody: 'D4', harmony: ['G3', 'B3'], beats: 2 },
      { melody: 'G4', harmony: ['G3', 'D4'], beats: 2 },
      { melody: null, beats: 1 },
    ],
  },
  {
    id: 'feliz-navidad',
    title: 'Te Deseamos Feliz Navidad',
    kind: 'synth',
    tempoBpm: 126,
    notes: [
      { melody: 'D4', harmony: ['G3'], beats: 1 },
      { melody: 'G4', harmony: ['G3', 'B3'], beats: 1 },
      { melody: 'G4', beats: 0.5 },
      { melody: 'A4', beats: 0.5 },
      { melody: 'G4', beats: 0.5 },
      { melody: 'F#4', beats: 0.5 },
      { melody: 'E4', harmony: ['C3', 'E3'], beats: 1 },
      { melody: 'E4', beats: 1 },
      { melody: 'E4', beats: 1 },
      { melody: 'A4', harmony: ['A3', 'C4'], beats: 1 },
      { melody: 'A4', beats: 0.5 },
      { melody: 'B4', beats: 0.5 },
      { melody: 'A4', beats: 0.5 },
      { melody: 'G4', beats: 0.5 },
      { melody: 'F#4', harmony: ['D3', 'A3'], beats: 1 },
      { melody: 'D4', beats: 1 },
      { melody: 'D4', beats: 1 },
      { melody: 'B4', harmony: ['G3', 'D4'], beats: 1 },
      { melody: 'B4', beats: 0.5 },
      { melody: 'C5', beats: 0.5 },
      { melody: 'B4', beats: 0.5 },
      { melody: 'A4', beats: 0.5 },
      { melody: 'G4', harmony: ['E3', 'B3'], beats: 1 },
      { melody: 'E4', beats: 1 },
      { melody: 'D4', beats: 0.5 },
      { melody: 'D4', beats: 0.5 },
      { melody: 'E4', harmony: ['C3', 'G3'], beats: 1 },
      { melody: 'A4', harmony: ['D3', 'F#3'], beats: 1 },
      { melody: 'F#4', beats: 1 },
      { melody: 'G4', harmony: ['G3', 'B3', 'D4'], beats: 3 },
      { melody: null, beats: 1 },
    ],
  },
];

class ChristmasMusicEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private reverbSend: GainNode | null = null;
  private audioElement: HTMLAudioElement | null = null;
  private isPlaying = false;
  private currentTrackIndex = 0;
  private currentNoteIndex = 0;
  private nextNoteTime = 0;
  private schedulerTimer: number | null = null;
  private volume = 0.72;

  private ensureContext(): AudioContext {
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(this.volume, this.ctx.currentTime);

      const delay = this.ctx.createDelay(1.0);
      delay.delayTime.setValueAtTime(0.28, this.ctx.currentTime);

      const feedback = this.ctx.createGain();
      feedback.gain.setValueAtTime(0.26, this.ctx.currentTime);

      const delayFilter = this.ctx.createBiquadFilter();
      delayFilter.type = 'lowpass';
      delayFilter.frequency.setValueAtTime(1800, this.ctx.currentTime);

      this.reverbSend = this.ctx.createGain();
      this.reverbSend.gain.setValueAtTime(0.32, this.ctx.currentTime);

      this.reverbSend.connect(delay);
      delay.connect(delayFilter);
      delayFilter.connect(feedback);
      feedback.connect(delay);
      delayFilter.connect(this.masterGain);

      this.masterGain.connect(this.ctx.destination);
    }

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }

    return this.ctx;
  }

  private ensureAudioElement(url: string): HTMLAudioElement {
    if (!this.audioElement) {
      this.audioElement = new Audio(url);
      this.audioElement.loop = true;
      this.audioElement.preload = 'auto';
    } else if (!this.audioElement.src.endsWith(url)) {
      this.audioElement.src = url;
      this.audioElement.currentTime = 0;
      this.audioElement.load();
    }
    this.audioElement.volume = this.volume;
    return this.audioElement;
  }

  private playBellNote(freq: number, startTime: number, duration: number, level = 0.22) {
    const ctx = this.ensureContext();
    if (!this.masterGain || !this.reverbSend) return;

    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const noteGain = ctx.createGain();

    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(freq, startTime);

    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(freq * 2, startTime);

    const osc2Gain = ctx.createGain();
    osc2Gain.gain.setValueAtTime(0.14, startTime);

    noteGain.gain.setValueAtTime(0.0001, startTime);
    noteGain.gain.exponentialRampToValueAtTime(level, startTime + 0.018);
    noteGain.gain.exponentialRampToValueAtTime(
      level * 0.45,
      startTime + Math.min(duration * 0.55, 0.35)
    );
    noteGain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration + 0.22);

    osc1.connect(noteGain);
    osc2.connect(osc2Gain);
    osc2Gain.connect(noteGain);

    noteGain.connect(this.masterGain);
    noteGain.connect(this.reverbSend);

    osc1.start(startTime);
    osc2.start(startTime);
    osc1.stop(startTime + duration + 0.28);
    osc2.stop(startTime + duration + 0.28);
  }

  private playWarmPadNote(freq: number, startTime: number, duration: number, level = 0.06) {
    const ctx = this.ensureContext();
    if (!this.masterGain || !this.reverbSend) return;

    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const padGain = ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, startTime);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(620, startTime);

    padGain.gain.setValueAtTime(0.0001, startTime);
    padGain.gain.exponentialRampToValueAtTime(level, startTime + 0.14);
    padGain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration + 0.35);

    osc.connect(filter);
    filter.connect(padGain);
    padGain.connect(this.masterGain);
    padGain.connect(this.reverbSend);

    osc.start(startTime);
    osc.stop(startTime + duration + 0.4);
  }

  private scheduleNote(event: NoteEvent, startTime: number, secondsPerBeat: number) {
    const duration = event.beats * secondsPerBeat;
    if (event.melody && NOTE_FREQS[event.melody]) {
      this.playBellNote(NOTE_FREQS[event.melody], startTime, duration, 0.24);
    }
    if (event.harmony) {
      event.harmony.forEach((n) => {
        if (NOTE_FREQS[n]) {
          this.playWarmPadNote(
            NOTE_FREQS[n],
            startTime,
            Math.max(duration, secondsPerBeat * 1.5),
            0.055
          );
        }
      });
    }
  }

  private scheduler = () => {
    if (!this.isPlaying || !this.ctx) return;

    const track = CAROL_TRACKS[this.currentTrackIndex];
    if (track.kind !== 'synth') return;

    const secondsPerBeat = 60.0 / track.tempoBpm;
    const lookaheadSec = 0.18;

    while (this.nextNoteTime < this.ctx.currentTime + lookaheadSec) {
      const note = track.notes[this.currentNoteIndex];
      this.scheduleNote(note, this.nextNoteTime, secondsPerBeat);
      this.nextNoteTime += note.beats * secondsPerBeat;
      this.currentNoteIndex = (this.currentNoteIndex + 1) % track.notes.length;
    }
  };

  private stopSynth() {
    if (this.schedulerTimer !== null) {
      window.clearInterval(this.schedulerTimer);
      this.schedulerTimer = null;
    }
  }

  private stopAudioElement() {
    if (this.audioElement) {
      this.audioElement.pause();
    }
  }

  public start(): void {
    const track = CAROL_TRACKS[this.currentTrackIndex];
    if (this.isPlaying) return;
    this.isPlaying = true;

    if (track.kind === 'audio' && track.audioUrl) {
      this.stopSynth();
      const el = this.ensureAudioElement(track.audioUrl);
      void el.play().catch(() => {
        // Browser blocked autoplay before gesture
      });
      return;
    }

    this.stopAudioElement();
    const ctx = this.ensureContext();
    this.nextNoteTime = ctx.currentTime + 0.06;
    this.scheduler();
    this.schedulerTimer = window.setInterval(this.scheduler, 50);
  }

  public pause(): void {
    this.isPlaying = false;
    this.stopSynth();
    this.stopAudioElement();
  }

  public setTrack(trackId: CarolId): void {
    const idx = CAROL_TRACKS.findIndex((t) => t.id === trackId);
    if (idx === -1) return;
    const wasPlaying = this.isPlaying;
    this.pause();
    this.currentTrackIndex = idx;
    this.currentNoteIndex = 0;
    if (wasPlaying) {
      this.start();
    }
  }

  public setVolume(value: number): void {
    this.volume = Math.max(0, Math.min(1, value));
    if (this.audioElement) {
      this.audioElement.volume = this.volume;
    }
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.04);
    }
  }

  public playSealOpenChime(): void {
    const ctx = this.ensureContext();
    const now = ctx.currentTime;
    const arpeggio = ['C5', 'E5', 'G5', 'A5'];
    arpeggio.forEach((n, i) => {
      this.playBellNote(NOTE_FREQS[n], now + i * 0.085, 0.85, 0.16);
    });
  }

  public playWishChime(): void {
    const ctx = this.ensureContext();
    const now = ctx.currentTime;
    const sparkle = ['G4', 'B4', 'D5', 'G5'];
    sparkle.forEach((n, i) => {
      this.playBellNote(NOTE_FREQS[n], now + i * 0.07, 0.9, 0.15);
    });
  }
}

export const musicEngine = new ChristmasMusicEngine();

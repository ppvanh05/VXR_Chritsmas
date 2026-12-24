// Cozy vintage music-box & soft warm pad synthesizer playing public-domain Christmas carols
// Continues seamlessly across screens without restarting once started.

const NOTE_FREQ = {
  C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, Fs4: 369.99, G4: 392.0, A4: 440.0, Bb4: 466.16, B4: 493.88,
  C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, Fs5: 739.99, G5: 783.99, A5: 880.0,
  F3: 174.61, G3: 196.0, A3: 220.0, Bb3: 233.08, C3: 130.81, D3: 146.83, E3: 164.81,
};

// Public domain medley: "We Wish You a Merry Christmas" + "Silent Night" (music-box tempo)
// Each entry: [melodyNote | null, beats, bassNote | null]
const BEAT_SEC = 0.44;
const MELODY_SEQUENCE = [
  // We Wish You a Merry Christmas (warm, cheerful, gentle)
  ['D4', 1, 'G3'], ['G4', 1, null], ['G4', 0.5, null], ['A4', 0.5, null], ['G4', 0.5, null], ['Fs4', 0.5, null],
  ['E4', 1, 'C4'], ['E4', 1, null], ['E4', 1, null],
  ['A4', 1, 'D4'], ['A4', 0.5, null], ['B4', 0.5, null], ['A4', 0.5, null], ['G4', 0.5, null],
  ['Fs4', 1, 'D3'], ['D4', 1, null], ['D4', 1, null],
  ['B4', 1, 'G3'], ['B4', 0.5, null], ['C5', 0.5, null], ['B4', 0.5, null], ['A4', 0.5, null],
  ['G4', 1, 'E3'], ['E4', 1, null], ['D4', 0.5, null], ['D4', 0.5, null],
  ['E4', 1, 'C4'], ['A4', 1, 'D4'], ['Fs4', 1, null],
  ['G4', 2.5, 'G3'], [null, 0.5, null],

  // Good tidings we bring...
  ['D4', 1, 'G3'], ['G4', 1, null], ['G4', 1, null], ['G4', 1, null],
  ['Fs4', 2, 'D4'], ['Fs4', 1, null],
  ['G4', 1, 'E3'], ['Fs4', 1, null], ['E4', 1, null],
  ['D4', 2, 'D3'], ['A4', 1, null],
  ['B4', 1, 'G3'], ['A4', 1, null], ['G4', 1, null],
  ['D5', 1, 'D4'], ['D4', 1, null], ['D4', 0.5, null], ['D4', 0.5, null],
  ['E4', 1, 'C4'], ['A4', 1, 'D4'], ['Fs4', 1, null],
  ['G4', 2.5, 'G3'], [null, 1, null],

  // Silent Night (tender, dreamy interlude)
  ['G4', 1.5, 'C4'], ['A4', 0.5, null], ['G4', 1, null],
  ['E4', 3, 'C3'],
  ['G4', 1.5, 'C4'], ['A4', 0.5, null], ['G4', 1, null],
  ['E4', 3, 'C3'],
  ['D5', 2, 'G3'], ['D5', 1, null],
  ['B4', 3, 'G3'],
  ['C5', 2, 'C4'], ['C5', 1, null],
  ['G4', 3, 'C3'],
  ['A4', 2, 'F3'], ['A4', 1, null],
  ['C5', 1.5, 'F3'], ['B4', 0.5, null], ['A4', 1, null],
  ['G4', 1.5, 'C4'], ['A4', 0.5, null], ['G4', 1, null],
  ['E4', 3, 'C3'],
  ['D5', 2, 'G3'], ['D5', 1, null],
  ['F5', 1.5, 'G3'], ['D5', 0.5, null], ['B4', 1, null],
  ['C5', 3, 'C4'],
  ['G4', 1.5, 'G3'], ['E4', 0.5, null], ['D4', 1, null],
  ['C4', 3.5, 'C3'], [null, 1, null],
];

class ChristmasAudioEngine {
  constructor() {
    this.ctx = null;
    this.musicGain = null;
    this.sfxGain = null;
    this.isPlaying = false;
    this.sfxEnabled = true;
    this.stepIndex = 0;
    this.nextNoteTime = 0;
    this.schedulerTimer = null;
    this.listeners = new Set();
  }

  subscribe(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  notify() {
    const state = {
      isPlaying: this.isPlaying,
      sfxEnabled: this.sfxEnabled,
    };
    for (const fn of this.listeners) {
      fn(state);
    }
  }

  ensureContext() {
    if (this.ctx) return this.ctx;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;

    this.ctx = new AudioCtx();
    this.musicGain = this.ctx.createGain();
    this.musicGain.gain.value = 0.24;

    this.sfxGain = this.ctx.createGain();
    this.sfxGain.gain.value = 0.3;

    // Gentle warm lowpass + echo delay for cozy music-box atmosphere
    const warmthFilter = this.ctx.createBiquadFilter();
    warmthFilter.type = 'lowpass';
    warmthFilter.frequency.value = 2600;

    const delay = this.ctx.createDelay();
    delay.delayTime.value = 0.28;
    const delayGain = this.ctx.createGain();
    delayGain.gain.value = 0.2;

    this.musicGain.connect(warmthFilter);
    warmthFilter.connect(this.ctx.destination);
    warmthFilter.connect(delay);
    delay.connect(delayGain);
    delayGain.connect(this.ctx.destination);

    this.sfxGain.connect(this.ctx.destination);
    return this.ctx;
  }

  playMusicBoxNote(freq, startTime, durationSec, isBass = false) {
    if (!this.ctx || !this.musicGain) return;

    const osc = this.ctx.createOscillator();
    const harmonic = this.ctx.createOscillator();
    const env = this.ctx.createGain();

    osc.type = isBass ? 'sine' : 'triangle';
    osc.frequency.setValueAtTime(freq, startTime);

    harmonic.type = 'sine';
    harmonic.frequency.setValueAtTime(freq * 2, startTime);

    const harmGain = this.ctx.createGain();
    harmGain.gain.setValueAtTime(isBass ? 0.08 : 0.22, startTime);

    const peak = isBass ? 0.14 : 0.24;
    const decayTime = Math.max(0.4, durationSec * (isBass ? 1.45 : 1.25));

    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(peak, startTime + 0.018);
    env.gain.exponentialRampToValueAtTime(0.0008, startTime + decayTime);

    osc.connect(env);
    harmonic.connect(harmGain);
    harmGain.connect(env);
    env.connect(this.musicGain);

    osc.start(startTime);
    harmonic.start(startTime);
    osc.stop(startTime + decayTime + 0.05);
    harmonic.stop(startTime + decayTime + 0.05);
  }

  scheduleAhead = () => {
    if (!this.isPlaying || !this.ctx) return;
    while (this.nextNoteTime < this.ctx.currentTime + 0.35) {
      const [melody, beats, bass] = MELODY_SEQUENCE[this.stepIndex];
      const dur = beats * BEAT_SEC;

      if (melody && NOTE_FREQ[melody]) {
        this.playMusicBoxNote(NOTE_FREQ[melody], this.nextNoteTime, dur, false);
      }
      if (bass && NOTE_FREQ[bass]) {
        this.playMusicBoxNote(NOTE_FREQ[bass], this.nextNoteTime, dur * 1.6, true);
      }

      this.nextNoteTime += dur;
      this.stepIndex = (this.stepIndex + 1) % MELODY_SEQUENCE.length;
    }
  };

  async startMusic() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    if (ctx.state === 'suspended') {
      await ctx.resume();
    }
    if (this.isPlaying) return;

    this.isPlaying = true;
    this.nextNoteTime = ctx.currentTime + 0.08;
    this.scheduleAhead();
    this.schedulerTimer = window.setInterval(this.scheduleAhead, 110);
    this.notify();
  }

  pauseMusic() {
    this.isPlaying = false;
    if (this.schedulerTimer) {
      window.clearInterval(this.schedulerTimer);
      this.schedulerTimer = null;
    }
    this.notify();
  }

  toggleMusic() {
    if (this.isPlaying) {
      this.pauseMusic();
    } else {
      this.startMusic();
    }
  }

  toggleSfx() {
    this.sfxEnabled = !this.sfxEnabled;
    this.notify();
  }

  playOpenEnvelopeSfx() {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    if (ctx.state === 'suspended') ctx.resume();

    const now = ctx.currentTime;
    // Soft wax-pop + warm ascending harp/bell notes
    [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.075);
      gain.gain.setValueAtTime(0.0001, now + idx * 0.075);
      gain.gain.linearRampToValueAtTime(0.16, now + idx * 0.075 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.075 + 0.45);
      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(now + idx * 0.075);
      osc.stop(now + idx * 0.075 + 0.5);
    });
  }

  playWishOpenSfx() {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    if (ctx.state === 'suspended') ctx.resume();

    const now = ctx.currentTime;
    [659.25, 783.99].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now + idx * 0.06);
      gain.gain.setValueAtTime(0.0001, now + idx * 0.06);
      gain.gain.linearRampToValueAtTime(0.14, now + idx * 0.06 + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.06 + 0.35);
      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(now + idx * 0.06);
      osc.stop(now + idx * 0.06 + 0.4);
    });
  }

  playWishHungSfx() {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    if (ctx.state === 'suspended') ctx.resume();

    const now = ctx.currentTime;
    [523.25, 659.25, 783.99, 987.77, 1046.5].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.065);
      gain.gain.setValueAtTime(0.0001, now + idx * 0.065);
      gain.gain.linearRampToValueAtTime(0.16, now + idx * 0.065 + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.065 + 0.55);
      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(now + idx * 0.065);
      osc.stop(now + idx * 0.065 + 0.6);
    });
  }
}

export const christmasAudio = new ChristmasAudioEngine();

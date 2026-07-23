import { getAudioContext } from './audioContext';

export class AudioScheduler {
  private audioContext: AudioContext;
  private scheduleAheadTime: number = 0.1; // 100ms lookahead buffer
  private lookAheadTime: number = 25; // Check every 25ms
  private nextNoteTime: number = 0;
  private currentBeat: number = 0;
  private isRunning: boolean = false;
  private scheduleTimer: number | null = null;
  private timeSignature: number = 4;

  private onBeat: (beatNumber: number, time: number, isAccent: boolean) => void;

  constructor(onBeat: (beatNumber: number, time: number, isAccent: boolean) => void) {
    this.audioContext = getAudioContext();
    this.onBeat = onBeat;
  }

  start(bpm: number, timeSignature: number = 4): void {
    if (this.isRunning) return;
    
    this.isRunning = true;
    this.timeSignature = timeSignature;
    this.nextNoteTime = this.audioContext.currentTime;
    this.currentBeat = 0;

    // Schedule initial beats
    this.scheduleBeats(bpm);

    // Keep scheduling in the lookahead buffer
    this.scheduleTimer = window.setInterval(() => {
      this.scheduleBeats(bpm);
    }, this.lookAheadTime);
  }

  private scheduleBeats(bpm: number): void {
    const beatLength = 60.0 / bpm; // seconds per beat

    // Schedule all beats that fall within the lookahead window
    while (this.nextNoteTime < this.audioContext.currentTime + this.scheduleAheadTime) {
      const isAccent = this.currentBeat % this.timeSignature === 0;
      
      this.onBeat(this.currentBeat, this.nextNoteTime, isAccent);

      this.nextNoteTime += beatLength;
      this.currentBeat++;
    }
  }

  stop(): void {
    this.isRunning = false;
    if (this.scheduleTimer !== null) {
      clearInterval(this.scheduleTimer);
      this.scheduleTimer = null;
    }
  }

  getCurrentBeat(): number {
    return this.currentBeat;
  }

  isActive(): boolean {
    return this.isRunning;
  }
}
import { getAudioContext } from './audioContext';

export class AudioEngine {
  private audioContext: AudioContext;
  private masterVolume: GainNode;

  constructor(masterVolumeLevel = 0.3) {
    this.audioContext = getAudioContext();
    this.masterVolume = this.audioContext.createGain();
    this.masterVolume.gain.value = masterVolumeLevel;
    this.masterVolume.connect(this.audioContext.destination);
  }

  playTick(
    time: number,
    frequency: number = 1000,
    duration: number = 0.05,
    isAccent: boolean = false
  ) {
    const osc = this.audioContext.createOscillator();
    const env = this.audioContext.createGain();

    osc.frequency.value = frequency;
    osc.type = 'sine';

    // Envelope: quick attack, exponential decay
    const startVolume = isAccent ? 0.5 : 0.3;
    env.gain.setValueAtTime(startVolume, time);
    env.gain.exponentialRampToValueAtTime(0.01, time + duration);

    osc.connect(env);
    env.connect(this.masterVolume);

    osc.start(time);
    osc.stop(time + duration);
  }

  setMasterVolume(level: number) {
    const clampedLevel = Math.max(0, Math.min(1, level));
    this.masterVolume.gain.value = clampedLevel;
  }

  getMasterVolume(): number {
    return this.masterVolume.gain.value;
  }
}
export interface MetronomeState {
    bpm: number;
    isPlaying: boolean;
    volume: number;
    timeSignature: [number, number];
    beatCount: number;
    currentBeat: number;
  }
  
  export interface ScheduledEvent {
    time: number;
    beatNumber: number;
    isAccent: boolean;
  }
  
  export interface AudioConfig {
    sampleRate: number;
    tickFrequency: number;
    accentFrequency: number;
  }
import { useState, useEffect, useRef } from 'react';
import { AudioScheduler } from '../audio/scheduler';
import { AudioEngine } from '../audio/audioEngine';
import { getAudioContext } from '../audio/audioContext';

export function useMetronome() {
  const [bpm, setBpm] = useState(120);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [beatCount, setBeatCount] = useState(0);

  const audioEngineRef = useRef<AudioEngine | null>(null);
  const schedulerRef = useRef<AudioScheduler | null>(null);

  // Initialize audio engine ONLY when needed
  const initAudioEngine = () => {
    if (!audioEngineRef.current) {
      audioEngineRef.current = new AudioEngine(volume);
    }
  };

  const handleBeat = (beatNumber: number, time: number, isAccent: boolean) => {
    setBeatCount(beatNumber);
    const frequency = isAccent ? 1200 : 1000;
    const duration = isAccent ? 0.08 : 0.05;
    audioEngineRef.current?.playTick(time, frequency, duration, isAccent);
  };

  const start = () => {
    // Initialize audio on first user interaction
    initAudioEngine();
    
    // Resume AudioContext (browser requires user gesture)
    getAudioContext().resume();

    if (!schedulerRef.current) {
      schedulerRef.current = new AudioScheduler(handleBeat);
    }
    schedulerRef.current.start(bpm, 4);
    setIsPlaying(true);
  };

  const stop = () => {
    schedulerRef.current?.stop();
    setIsPlaying(false);
    setBeatCount(0);
  };

  const handleVolumeChange = (value: number) => {
    setVolume(value);
    audioEngineRef.current?.setMasterVolume(value);
  };

  const handleBpmChange = (newBpm: number) => {
    const clampedBpm = Math.max(30, Math.min(300, newBpm));
    setBpm(clampedBpm);

    if (isPlaying) {
      stop();
      setTimeout(() => {
        if (!schedulerRef.current) {
          schedulerRef.current = new AudioScheduler(handleBeat);
        }
        schedulerRef.current.start(clampedBpm, 4);
        setIsPlaying(true);
      }, 50);
    }
  };

  return {
    bpm,
    setBpm: handleBpmChange,
    isPlaying,
    start,
    stop,
    volume,
    setVolume: handleVolumeChange,
    beatCount,
  };
}
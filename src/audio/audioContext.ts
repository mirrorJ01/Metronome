import { audio } from "framer-motion/client";

let audioContextInstance : AudioContext | null = null;

export function getAudioContext() : AudioContext{
    if(!audioContextInstance){
        audioContextInstance = new (window.AudioContext || (window as any).webkitAudioContext)();
    }

    //Resume if suspended
    if(audioContextInstance.state == 'suspended'){
        audioContextInstance.resume().catch(err => console.log('AudioContext resume error:', err));
    }
    return audioContextInstance;
}

export function getAudioContextCurrentTime(): number{
    return getAudioContext().currentTime;
}

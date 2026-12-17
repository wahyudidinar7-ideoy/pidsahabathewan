import { AnimalId } from '../types/game';

let audioCtx: AudioContext | null = null;
let isMuted = false;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function setSoundMuted(muted: boolean): void {
  isMuted = muted;
  if (muted && typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

export function getSoundMuted(): boolean {
  return isMuted;
}

export function speakText(text: string, rate = 0.92, pitch = 1.08): void {
  if (isMuted || typeof window === 'undefined') return;
  if (!('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'id-ID';
    utterance.rate = rate;
    utterance.pitch = pitch;

    const voices = window.speechSynthesis.getVoices();
    const idVoice = voices.find((v) =>
      v.lang.toLowerCase().startsWith('id')
    );
    if (idVoice) {
      utterance.voice = idVoice;
    }
    window.speechSynthesis.speak(utterance);
  } catch {
    // Ignore speech synthesis errors on restricted environments
  }
}

function playTone(
  freqStart: number,
  freqEnd: number,
  duration: number,
  type: OscillatorType = 'sine',
  delay = 0,
  volume = 0.2
): void {
  if (isMuted) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  try {
    const startTime = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freqStart, startTime);
    osc.frequency.exponentialRampToValueAtTime(
      Math.max(40, freqEnd),
      startTime + duration
    );

    gain.gain.setValueAtTime(0.001, startTime);
    gain.gain.linearRampToValueAtTime(volume, startTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(startTime);
    osc.stop(startTime + duration + 0.02);
  } catch {
    // Ignore audio errors
  }
}

export function playPop(): void {
  playTone(440, 660, 0.09, 'sine', 0, 0.14);
}

export function playSuccessChime(): void {
  playTone(523.25, 523.25, 0.12, 'triangle', 0, 0.2);
  playTone(659.25, 659.25, 0.12, 'triangle', 0.1, 0.2);
  playTone(783.99, 783.99, 0.18, 'triangle', 0.2, 0.22);
  playTone(1046.5, 1046.5, 0.28, 'triangle', 0.32, 0.22);
}

export function playApplause(): void {
  playSuccessChime();
  if (isMuted) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  try {
    for (let i = 0; i < 6; i++) {
      const bufferSize = ctx.sampleRate * 0.07;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let j = 0; j < bufferSize; j++) {
        data[j] = (Math.random() * 2 - 1) * Math.exp(-j / (bufferSize * 0.3));
      }
      const noise = ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = 1100 + i * 120;

      const gain = ctx.createGain();
      gain.gain.value = 0.16;

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      noise.start(ctx.currentTime + 0.15 + i * 0.08);
    }
  } catch {
    // Ignore applause noise errors
  }
}

export function playGentleTryAgain(): void {
  playTone(360, 290, 0.18, 'sine', 0, 0.14);
  playTone(310, 270, 0.2, 'sine', 0.15, 0.12);
}

export function playFootstep(): void {
  playTone(140, 65, 0.22, 'triangle', 0, 0.25);
}

export function playAnimalSound(animalId: AnimalId): void {
  if (isMuted) return;

  switch (animalId) {
    case 'kucing':
      playTone(620, 880, 0.22, 'sine', 0, 0.18);
      playTone(880, 490, 0.35, 'sine', 0.22, 0.18);
      speakText('Meong! Meong!', 0.95, 1.3);
      break;
    case 'ayam':
      playTone(540, 760, 0.12, 'triangle', 0, 0.18);
      playTone(760, 640, 0.12, 'triangle', 0.13, 0.18);
      playTone(820, 580, 0.32, 'triangle', 0.26, 0.18);
      speakText('Kukuruyuk! Petok petok!', 1.0, 1.25);
      break;
    case 'bebek':
      playTone(340, 270, 0.12, 'sawtooth', 0, 0.1);
      playTone(350, 280, 0.12, 'sawtooth', 0.16, 0.1);
      playTone(340, 260, 0.14, 'sawtooth', 0.32, 0.1);
      speakText('Kwek! Kwek! Kwek!', 1.05, 1.25);
      break;
    case 'kambing':
      playTone(300, 320, 0.12, 'triangle', 0, 0.18);
      playTone(330, 290, 0.12, 'triangle', 0.13, 0.18);
      playTone(310, 260, 0.24, 'triangle', 0.26, 0.18);
      speakText('Mbeee! Mbeee!', 0.9, 1.15);
      break;
    case 'sapi':
      playTone(175, 130, 0.55, 'sawtooth', 0, 0.1);
      speakText('Moooo! Moooo!', 0.78, 0.75);
      break;
    case 'kelinci':
      playTone(560, 860, 0.1, 'sine', 0, 0.15);
      playTone(580, 920, 0.1, 'sine', 0.16, 0.15);
      speakText('Cit cit! Hop, hop!', 1.05, 1.35);
      break;
    case 'gajah':
      playTone(230, 560, 0.28, 'sawtooth', 0, 0.12);
      playTone(560, 390, 0.3, 'sawtooth', 0.28, 0.12);
      speakText('Preeeet!', 0.85, 0.85);
      break;
    case 'domba':
      playTone(340, 360, 0.14, 'sine', 0, 0.18);
      playTone(360, 310, 0.26, 'sine', 0.15, 0.18);
      speakText('Mbeee! Mbeee!', 0.92, 1.2);
      break;
  }
}

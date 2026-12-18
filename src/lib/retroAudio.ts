import type { ThemeMode } from "../data/resumeData";

let sharedCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const AudioCtx =
    window.AudioContext ||
    (window as Window & { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!AudioCtx) return null;
  if (!sharedCtx) {
    sharedCtx = new AudioCtx();
  }
  if (sharedCtx.state === "suspended") {
    void sharedCtx.resume();
  }
  return sharedCtx;
}

function playTone(
  freq: number,
  duration: number,
  type: OscillatorType,
  gainPeak: number,
  delay = 0
): void {
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

/**
 * Sintetizador chiptune 8-Bits puro via Web Audio API (0 KB de MP3).
 * Sempre respeita o opt-in explicito do usuario (mutado por padrao).
 */
export function playStageSfx(mode: ThemeMode, enabled: boolean): void {
  if (!enabled) return;
  if (mode === "mario") {
    // Classic 8-bit coin ding (B5 -> E6)
    playTone(987.77, 0.08, "square", 0.055, 0);
    playTone(1318.51, 0.22, "square", 0.055, 0.075);
  } else if (mode === "zelda") {
    // Classic 16-bit rupee / chime arpeggio (G5 -> B5 -> D6)
    playTone(783.99, 0.08, "triangle", 0.08, 0);
    playTone(987.77, 0.08, "triangle", 0.08, 0.065);
    playTone(1174.66, 0.16, "triangle", 0.08, 0.13);
  } else {
    // Clean modern dark-arcade blip
    playTone(587.33, 0.06, "square", 0.038, 0);
    playTone(880.0, 0.1, "triangle", 0.05, 0.05);
  }
}

export function playJumpSfx(enabled: boolean): void {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "square";
  osc.frequency.setValueAtTime(240, now);
  osc.frequency.exponentialRampToValueAtTime(680, now + 0.14);
  gain.gain.setValueAtTime(0.05, now);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.18);
}

export function playCoinSfx(enabled: boolean): void {
  if (!enabled) return;
  playTone(987.77, 0.07, "square", 0.055, 0);
  playTone(1318.51, 0.24, "square", 0.055, 0.07);
}

export type StardewSoundKind = 'select' | 'tab' | 'open' | 'close' | 'bundle' | 'fish';

const STORAGE_SOUND_KEY = 'stardew-almanac-165-sound';

let audioCtx: AudioContext | null = null;
let soundEnabledCache: boolean | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctor =
    window.AudioContext ??
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;

  if (!audioCtx) {
    try {
      audioCtx = new Ctor();
    } catch {
      return null;
    }
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function isSoundEnabled(): boolean {
  if (soundEnabledCache !== null) return soundEnabledCache;
  if (typeof window === 'undefined') return true;
  try {
    const saved = localStorage.getItem(STORAGE_SOUND_KEY);
    soundEnabledCache = saved !== '0';
  } catch {
    soundEnabledCache = true;
  }
  return soundEnabledCache;
}

export function setSoundEnabled(enabled: boolean): void {
  soundEnabledCache = enabled;
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_SOUND_KEY, enabled ? '1' : '0');
  } catch {
    // ignore storage quota errors
  }
}

let noiseBuffer: AudioBuffer | null = null;
let noiseBufferCtx: AudioContext | null = null;

function getNoiseBuffer(ctx: AudioContext): AudioBuffer | null {
  if (noiseBuffer && noiseBufferCtx === ctx) return noiseBuffer;
  try {
    const length = Math.max(1, Math.floor(ctx.sampleRate * 0.12));
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const channel = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      // Slightly smoothed white noise for warm wooden/parchment texture
      const prev = i > 0 ? channel[i - 1] : 0;
      const white = Math.random() * 2 - 1;
      channel[i] = prev * 0.35 + white * 0.65;
    }
    noiseBuffer = buffer;
    noiseBufferCtx = ctx;
    return buffer;
  } catch {
    return null;
  }
}

function playFilteredNoise(
  ctx: AudioContext,
  startOffset: number,
  duration: number,
  filterType: BiquadFilterType,
  startFreq: number,
  endFreq: number,
  q: number,
  gainPeak: number,
  attackTime = 0.0015,
): void {
  const buffer = getNoiseBuffer(ctx);
  if (!buffer) return;

  const now = ctx.currentTime + startOffset;
  const source = ctx.createBufferSource();
  source.buffer = buffer;

  const filter = ctx.createBiquadFilter();
  filter.type = filterType;
  filter.Q.setValueAtTime(q, now);
  filter.frequency.setValueAtTime(startFreq, now);
  if (endFreq !== startFreq) {
    filter.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + duration);
  }

  const gain = ctx.createGain();
  const safeAttack = Math.min(attackTime, duration * 0.4);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(gainPeak, now + safeAttack);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  source.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);

  source.start(now);
  source.stop(now + duration + 0.01);
}

function playWoodBody(
  ctx: AudioContext,
  startOffset: number,
  startFreq: number,
  endFreq: number,
  duration: number,
  type: OscillatorType,
  gainPeak: number,
  lowpassFreq: number,
): void {
  const now = ctx.currentTime + startOffset;
  const osc = ctx.createOscillator();
  const filter = ctx.createBiquadFilter();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(startFreq, now);
  if (endFreq !== startFreq) {
    osc.frequency.exponentialRampToValueAtTime(Math.max(30, endFreq), now + duration);
  }

  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(lowpassFreq, now);
  filter.Q.setValueAtTime(0.8, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(gainPeak, now + Math.min(0.0025, duration * 0.2));
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.01);
}

function playSmallSelect(ctx: AudioContext): void {
  // Crisp, dry wooden peg click (Stardew Valley smallSelect style)
  playFilteredNoise(ctx, 0, 0.011, 'bandpass', 1850, 1300, 2.2, 0.22);
  playWoodBody(ctx, 0, 740, 440, 0.026, 'triangle', 0.17, 2100);
  playWoodBody(ctx, 0, 1380, 960, 0.014, 'sine', 0.065, 2800);
}

function playBigSelect(ctx: AudioContext): void {
  // Chunky hollow oak menu tab click (Stardew Valley bigSelect style)
  playFilteredNoise(ctx, 0, 0.014, 'bandpass', 1420, 980, 1.9, 0.24);
  playWoodBody(ctx, 0, 520, 320, 0.042, 'triangle', 0.21, 1850);
  playWoodBody(ctx, 0, 250, 160, 0.044, 'sine', 0.12, 900);
  playWoodBody(ctx, 0.008, 920, 660, 0.018, 'sine', 0.06, 2200);
}

/**
 * Plays Stardew Valley inspired wooden UI & menu SFX using Web Audio API.
 */
export function playStardewSound(kind: StardewSoundKind = 'select'): void {
  if (!isSoundEnabled()) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    switch (kind) {
      case 'select': {
        playSmallSelect(ctx);
        break;
      }
      case 'tab': {
        playBigSelect(ctx);
        break;
      }
      case 'open': {
        // Wood click + subtle parchment page brush
        playBigSelect(ctx);
        playFilteredNoise(ctx, 0.008, 0.052, 'bandpass', 1150, 2250, 1.0, 0.075, 0.01);
        playWoodBody(ctx, 0.016, 587.33, 575, 0.055, 'sine', 0.06, 1800);
        break;
      }
      case 'close': {
        // Stardew bigDeSelect: lower warm descending wood thock
        playFilteredNoise(ctx, 0, 0.013, 'bandpass', 960, 620, 1.8, 0.19);
        playWoodBody(ctx, 0, 350, 185, 0.05, 'triangle', 0.2, 1400);
        playWoodBody(ctx, 0, 200, 120, 0.048, 'sine', 0.12, 700);
        break;
      }
      case 'bundle': {
        // Crisp wood tick + clean B5 -> E6 Stardew collection chime
        playFilteredNoise(ctx, 0, 0.009, 'bandpass', 1900, 1400, 2.0, 0.14);
        playWoodBody(ctx, 0.004, 987.77, 987.77, 0.062, 'triangle', 0.095, 3400);
        playWoodBody(ctx, 0.056, 1318.51, 1318.51, 0.16, 'triangle', 0.125, 3800);
        playWoodBody(ctx, 0.056, 659.25, 659.25, 0.14, 'sine', 0.055, 2200);
        break;
      }
      case 'fish': {
        // Crisp wood click + subtle water-droplet plink
        playBigSelect(ctx);
        playFilteredNoise(ctx, 0.008, 0.036, 'bandpass', 1500, 2400, 1.3, 0.055, 0.008);
        playWoodBody(ctx, 0.012, 560, 880, 0.038, 'sine', 0.055, 1900);
        break;
      }
    }
  } catch {
    // ignore Web Audio edge errors
  }
}

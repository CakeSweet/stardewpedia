import assert from 'node:assert/strict';
import test from 'node:test';
import {
  isSoundEnabled,
  playStardewSound,
  setSoundEnabled,
  type StardewSoundKind,
} from './stardewSound';

test('playStardewSound safely no-ops when window is undefined', () => {
  setSoundEnabled(true);
  assert.equal(isSoundEnabled(), true);
  assert.doesNotThrow(() => {
    playStardewSound('select');
    playStardewSound('tab');
    playStardewSound('open');
    playStardewSound('close');
    playStardewSound('bundle');
    playStardewSound('fish');
  });
});

test('setSoundEnabled toggles sound state and suppresses AudioContext calls when muted', () => {
  let oscCount = 0;
  let noiseSourceCount = 0;
  let filterCount = 0;

  const mockParam = () => ({
    setValueAtTime: () => {},
    linearRampToValueAtTime: () => {},
    exponentialRampToValueAtTime: () => {},
  });

  const mockNode = () => ({
    connect: () => {},
  });

  const mockAudioContext = class {
    currentTime = 0;
    sampleRate = 44100;
    state = 'running';
    destination = {};
    resume = async () => {};
    createBuffer = (_channels: number, length: number) => ({
      getChannelData: () => new Float32Array(length),
    });
    createBufferSource = () => {
      noiseSourceCount += 1;
      return {
        ...mockNode(),
        buffer: null,
        start: () => {},
        stop: () => {},
      };
    };
    createBiquadFilter = () => {
      filterCount += 1;
      return {
        ...mockNode(),
        type: 'lowpass',
        frequency: mockParam(),
        Q: mockParam(),
      };
    };
    createOscillator = () => {
      oscCount += 1;
      return {
        ...mockNode(),
        type: 'triangle',
        frequency: mockParam(),
        start: () => {},
        stop: () => {},
      };
    };
    createGain = () => ({
      ...mockNode(),
      gain: mockParam(),
    });
  };

  const prevWindow = (globalThis as { window?: unknown }).window;
  (globalThis as { window?: unknown }).window = { AudioContext: mockAudioContext };

  try {
    setSoundEnabled(false);
    assert.equal(isSoundEnabled(), false);
    playStardewSound('tab');
    assert.equal(oscCount, 0);
    assert.equal(noiseSourceCount, 0);

    setSoundEnabled(true);
    assert.equal(isSoundEnabled(), true);
    const kinds: StardewSoundKind[] = ['select', 'tab', 'open', 'close', 'bundle', 'fish'];
    for (const kind of kinds) {
      playStardewSound(kind);
    }
    assert.ok(oscCount > 0, 'expected wood resonance oscillators to run');
    assert.ok(noiseSourceCount >= kinds.length, 'expected filtered wood/parchment noise transients');
    assert.ok(filterCount > 0, 'expected BiquadFilter shaping for wooden sound character');
  } finally {
    if (prevWindow === undefined) {
      delete (globalThis as { window?: unknown }).window;
    } else {
      (globalThis as { window?: unknown }).window = prevWindow;
    }
  }
});

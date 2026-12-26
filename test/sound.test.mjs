// Sound is synthesized in js/sound.js. It must load and stay quiet where
// there is no AudioContext (tests, old browsers), and remember its toggles.
import test from 'node:test'; import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs'; import vm from 'node:vm';
const code = readFileSync(new URL('../public/js/sound.js', import.meta.url), 'utf8');
const load = sandbox => vm.runInNewContext(code + '\n;SND', sandbox);

test('loads headless with no AudioContext, document or storage', () => {
  const snd = load({});
  assert.equal(snd.fxOn(), true);
  assert.equal(snd.musicOn(), true);
  for (const name of ['tap', 'week', 'deal', 'ribbon', 'goal', 'no', 'coin', 'page', 'nope']) snd.play(name);
  snd.unlock(); snd.setMusic(false); snd.setMusic(true); snd.setFx(false); snd.setFx(true);
});

test('toggles persist outside the save keys and default on', () => {
  const data = {}, localStorage = {
    getItem: k => (k in data ? data[k] : null),
    setItem: (k, v) => { data[k] = String(v); }
  };
  const snd = load({ localStorage });
  snd.setFx(false); snd.setMusic(false);
  assert.deepEqual(data, { 'rtg-sound-fx': 'off', 'rtg-sound-music': 'off' });
  const again = load({ localStorage });
  assert.equal(again.fxOn(), false);
  assert.equal(again.musicOn(), false);
});

test('effects and the music loop schedule oscillators when audio exists', () => {
  let oscs = 0, tick = null;
  class FakeGain {
    constructor() { this.gain = { value: 0, setValueAtTime() { }, linearRampToValueAtTime() { }, exponentialRampToValueAtTime() { } }; }
    connect() { return this; }
  }
  class FakeAudioContext {
    constructor() { this.currentTime = 0; this.sampleRate = 44100; this.state = 'running'; this.destination = {}; }
    createGain() { return new FakeGain(); }
    createOscillator() {
      oscs++;
      return { type: '', frequency: { setValueAtTime() { }, exponentialRampToValueAtTime() { } }, connect() { return this; }, start() { }, stop() { } };
    }
    createBuffer(ch, len) { return { getChannelData: () => new Float32Array(len) }; }
    createBufferSource() { return { buffer: null, connect() { return this; }, start() { } }; }
    createBiquadFilter() { return { type: '', frequency: { value: 0 }, Q: { value: 0 }, connect() { return this; } }; }
    resume() { }
  }
  const document = { hidden: false, addEventListener() { } };
  const snd = load({
    AudioContext: FakeAudioContext, document,
    setInterval: fn => { tick = fn; return 1; }, clearInterval: () => { tick = null; }
  });
  snd.play('deal');
  assert.ok(oscs >= 6, 'gavel taps plus swell');
  assert.ok(tick, 'music scheduler started after first play');
  const before = oscs;
  tick(); // one scheduler pass lays down the first Warm piano bar
  assert.ok(oscs > before, 'chord, bass and melody scheduled');
  snd.setMusic(false);
  assert.equal(tick, null, 'music stops when toggled off');
});

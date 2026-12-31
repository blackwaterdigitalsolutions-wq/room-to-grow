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

test('two volumes are kept outside the save, and the music follows the season, the city and the money (#795)', () => {
  const data = {}, localStorage = { getItem: k => (k in data ? data[k] : null), setItem: (k, v) => { data[k] = String(v); } }, snd = load({ localStorage });
  assert.equal(snd.volume('music'), 70); assert.equal(snd.volume('fx'), 70);
  for (const [v, is] of [[35, 35], [-5, 0], [400, 100], ['x', 0], ['55', 55]]) { snd.setVolume('music', v); assert.equal(snd.volume('music'), is, String(v)); }
  snd.setVolume('fx', 20); const again = load({ localStorage }); assert.equal(again.volume('music'), 55); assert.equal(again.volume('fx'), 20);
  assert.match(code, /const PIECES = \[/); snd.mood({ season: 3, city: 9, tense: true }); snd.mood({ season: 0, city: 0, tense: false }); assert.equal(snd.now().piece, 0);
});

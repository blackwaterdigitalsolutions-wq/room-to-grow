// Room to Grow: synthesized sound. No audio files; every sound is made with Web Audio.
// The set was chosen by Trevor in the Sound Lab prototype (issue #165): Warm piano
// ambient music and eight effects. UI triggers only; the rules never touch this.
const SND = (() => {
  const store = {
    get(k) { try { return typeof localStorage !== 'undefined' ? localStorage.getItem(k) : null; } catch (e) { return null; } },
    set(k, v) { try { if (typeof localStorage !== 'undefined') localStorage.setItem(k, v); } catch (e) { } }
  };
  let fxOn = store.get('rtg-sound-fx') !== 'off';
  let musicOn = store.get('rtg-sound-music') !== 'off';
  let ac = null, fxGain = null, musicGain = null, unlocked = false;
  let timer = 0, step = 0, nextAt = 0;
  const lastPlay = {};
  // how loud, 0 to 100, one for music and one for sounds. 70 is how the game always was (#795)
  const VOL0 = 70, vol = Object.fromEntries(['music', 'fx'].map(k => { const v = store.get('rtg-vol-' + k); return [k, v !== null && v !== '' && +v >= 0 && +v <= 100 ? +v : VOL0]; }));
  const loud = k => (k === 'fx' ? .75 : .5) * (vol[k] / VOL0) ** 1.5;

  // Leaving the app stops the audio, and an iPhone may hand it back dead: it will not start, or it says it runs while its clock stands still. So after coming back,
  // and after every touch, look whether the clock moves. If it does not, start over with a new one, or do that on the next touch if the phone wants one first (#779)
  let dead = false, watchT = 0;
  const away = () => typeof document !== 'undefined' && document.hidden;
  function scrap() { dead = false; stopMusic(); const old = ac; ac = fxGain = musicGain = null; try { const p = old.close(); if (p && p.catch) p.catch(() => { }); } catch (e) { } }
  function watch(back) {
    if (!ac || away() || typeof setTimeout === 'undefined') return; clearTimeout(watchT); const c = ac, t = c.currentTime;
    watchT = setTimeout(() => { if (c !== ac || away() || c.currentTime !== t) return; dead = true; if (back) { ensure(); startMusic(); watch(); } }, 700);
  }

  function ensure() {
    if (dead) scrap();
    if (ac) { if (ac.state !== 'running' && ac.state !== 'closed') { const p = ac.resume(); if (p && p.catch) p.catch(() => { }); } return ac; }
    const AC = typeof AudioContext !== 'undefined' ? AudioContext
      : typeof webkitAudioContext !== 'undefined' ? webkitAudioContext : null;
    if (!AC) return null;
    try { ac = new AC(); } catch (e) { return null; }
    fxGain = ac.createGain(); fxGain.gain.value = loud('fx'); fxGain.connect(ac.destination);
    musicGain = ac.createGain(); musicGain.gain.value = loud('music'); musicGain.connect(ac.destination);
    const c = ac; c.onstatechange = () => { if (c === ac && !away() && unlocked && c.state !== 'running' && c.state !== 'closed') { ensure(); watch(true); } }; // a call or Siri
    return ac;
  }

  // Every effect is brought to about the same loudness, so none is lost or jumps out at the volume that suits the rest (#795)
  const LEVEL = { week: .95, up: 1.1, deal: .58, ribbon: 1.2, goal: .9, no: 2.2, coin: 1.25, page: 4 }; let level = 1;
  // One oscillator with a soft attack and an exponential tail. at is seconds from now.
  function tone(freq, at, dur, type, vol, dest, slideTo, attack) {
    const t = ac.currentTime + at, o = ac.createOscillator(), g = ac.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, t);
    if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
    if (!dest) vol *= level;
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(vol, t + (attack || .012));
    g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    o.connect(g); g.connect(dest || fxGain); o.start(t); o.stop(t + dur + .05);
  }

  // Filtered noise burst, for thocks, paper, scissors and crowd swell.
  function noise(at, dur, vol, freq, type, dest, attack) {
    const t = ac.currentTime + at, len = Math.max(1, Math.floor(ac.sampleRate * dur));
    const buf = ac.createBuffer(1, len, ac.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const src = ac.createBufferSource(); src.buffer = buf;
    const f = ac.createBiquadFilter(); f.type = type || 'bandpass'; f.frequency.value = freq || 1400; f.Q.value = .8;
    const g = ac.createGain();
    if (!dest) vol *= level;
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(vol, t + (attack || .01));
    g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    src.connect(f); f.connect(g); g.connect(dest || fxGain); src.start(t);
  }

  const FX = {
    // Tap B: felt key thock. Heard constantly, so it stays short and low.
    tap() { noise(0, .035, .07, 700, 'lowpass'); tone(180, 0, .07, 'sine', .2, null, 110); },
    // Next week: gentle two-note chime.
    week() { tone(659.25, 0, .35, 'sine', .2); tone(880, .14, .5, 'sine', .18); },
    // Hired, trained, upgraded: two quick wooden knocks and a step up, nothing like the week chime.
    up() { noise(0, .03, .1, 1800, 'bandpass'); tone(392, 0, .12, 'triangle', .16); noise(.09, .03, .08, 2200, 'bandpass'); tone(587.33, .09, .24, 'triangle', .16); },
    // Deal closed, "Sold": two auction-gavel taps into a warm major swell.
    deal() {
      [0, .28].forEach((at, i) => {
        noise(at, .07, i ? .24 : .34, 500, 'lowpass');
        tone(130, at, .18, 'sine', i ? .3 : .42, null, 70);
      });
      [261.63, 329.63, 392, 523.25].forEach(f => tone(f, .45, 1.1, 'triangle', .09, null, null, .25));
    },
    // Ribbon cutting A: scissors snip, soft crowd swell, confetti sparkle.
    ribbon() {
      noise(0, .04, .18, 6000, 'highpass'); noise(.12, .04, .15, 6500, 'highpass');
      noise(.1, 1.1, .1, 900, 'bandpass', null, .35);
      [2637, 3136, 3520].forEach((f, i) => tone(f, .35 + i * .12, .3, 'sine', .06));
    },
    // Goal complete: warm sine arpeggio.
    goal() { [392, 523.25, 659.25, 783.99].forEach((f, i) => tone(f, i * .12, .7, 'sine', .18)); },
    // Can't do that: low descending buzz.
    no() { tone(160, 0, .22, 'square', .07, null, 120); tone(150, .16, .26, 'square', .07, null, 105); },
    // Money in: single coin ping.
    coin() { tone(1976, 0, .18, 'sine', .15); tone(2637, .06, .3, 'sine', .11); },
    // Page turn A: slow, soft paper swish.
    page() { noise(0, .45, .11, 900, 'bandpass', null, .14); }
  };

  function play(name) {
    if (!fxOn || !FX[name]) return;
    const now = Date.now(), gap = name === 'tap' ? 45 : name === 'week' || name === 'coin' ? 300 : 120;
    if (lastPlay[name] && now - lastPlay[name] < gap) return;
    lastPlay[name] = now;
    if (!ensure()) return;
    unlocked = true;
    level = LEVEL[name] || 1; try { FX[name](); } finally { level = 1; }
    if (musicOn) startMusic();
  }

  // Warm piano. One piece for each season and one for hard times. Each has two parts of eight bars, played A A B A, so a round is two to three minutes.
  // The city sets the key, and the small tune in each part is a new one every round (#795). Chords are half steps from the key note
  const M = [0, 4, 7, 11], m = [0, 3, 7, 10], S6 = [0, 4, 7, 9], D = [0, 4, 7, 10], on = (n, c) => [n, c];
  const PIECES = [
    { bpm: 60, a: [on(0, M), on(-3, m), on(5, M), on(7, S6), on(0, M), on(4, m), on(5, M), on(7, D)], b: [on(5, M), on(4, m), on(2, m), on(7, D), on(5, M), on(4, m), on(2, m), on(7, S6)], chance: .6 }, // spring
    { bpm: 66, a: [on(0, S6), on(5, M), on(0, S6), on(7, D), on(-3, m), on(5, M), on(2, m), on(7, D)], b: [on(-3, m), on(4, m), on(5, M), on(0, M), on(-3, m), on(4, m), on(2, m), on(7, D)], chance: .7 }, // summer
    { bpm: 54, a: [on(-3, m), on(2, m), on(7, D), on(0, M), on(5, M), on(2, m), on(4, D), on(-3, m)], b: [on(5, M), on(7, S6), on(4, m), on(-3, m), on(2, m), on(7, D), on(0, M), on(4, D)], chance: .5 }, // fall
    { bpm: 50, a: [on(0, M), on(5, M), on(-3, m), on(5, M), on(0, M), on(4, m), on(5, M), on(5, S6)], b: [on(-3, m), on(5, M), on(0, M), on(7, S6), on(-3, m), on(5, M), on(2, m), on(7, D)], chance: .4 }, // winter
    { bpm: 48, a: [on(-3, m), on(5, M), on(-3, m), on(4, m), on(-3, m), on(2, m), on(4, m), on(-3, m)], b: [on(2, m), on(-3, m), on(5, M), on(4, D), on(2, m), on(-3, m), on(4, D), on(-3, m)], chance: .3 } // short of cash
  ], FORM = ['a', 'a', 'b', 'a'], KEYS = [0, 2, -3, 4, -1, 3, -2, 1], PHRASE = 32;
  let mood_ = { season: 0, city: 0, tense: false }, piece = PIECES[0], key = 0, tune = {};
  const hz = n => 130.81 * 2 ** (n / 12), beatLen = () => 60 / piece.bpm;
  const newTune = () => Object.fromEntries(['a', 'b'].map(k => [k, Array.from({ length: PHRASE }, (_, i) => i % 4 && Math.random() < (i % 2 ? piece.chance : piece.chance * .35) ? Math.floor(Math.random() * 4) : -1)]));
  // the piece changes only between two parts, never in the middle of one
  function pickPiece() { const next = PIECES[mood_.tense ? 4 : mood_.season] || PIECES[0], k = KEYS[mood_.city % KEYS.length]; if (next !== piece || k !== key || step >= PHRASE * FORM.length) { piece = next; key = k; step = 0; tune = newTune(); } }

  function scheduleStep(at) {
    if (step % PHRASE === 0) pickPiece(); if (!tune.a) tune = newTune();
    const part = FORM[Math.floor(step / PHRASE) % FORM.length], i = step % PHRASE, beat = i % 4, [root, kind] = piece[part][i / 4 | 0], chord = kind.map(n => hz(key + root + n)), SPB = beatLen(), delay = at - ac.currentTime, soft = i < 4 ? .85 : 1;
    if (beat === 0) {
      chord.forEach(f => tone(f * 2, delay, SPB * 3.6, 'sine', .055 * soft, musicGain, null, .08));
      tone(chord[0], delay, SPB * 1.8, 'sine', .16 * soft, musicGain, null, .03);
    }
    if (beat === 2) tone(chord[2] / 2 < 90 ? chord[2] : chord[2] / 2, delay, SPB * 1.4, 'sine', .1, musicGain, null, .03);
    if (tune[part][i] >= 0) tone(chord[tune[part][i]] * 4, delay, SPB * 1.6, 'sine', .05, musicGain, null, .02);
  }

  function startMusic() {
    if (!musicOn || !unlocked || timer || !ensure()) return;
    if (typeof document !== 'undefined' && document.hidden) return;
    nextAt = ac.currentTime + .06;
    timer = setInterval(() => {
      if (nextAt < ac.currentTime) nextAt = ac.currentTime + .06; // after a pause, go on from now instead of playing everything missed at once
      while (nextAt < ac.currentTime + .35) {
        scheduleStep(nextAt); nextAt += beatLen(); step++;
      }
    }, 90);
  }
  function stopMusic() { if (timer) { clearInterval(timer); timer = 0; } }

  // Silent until the first tap or key press, as browsers require a gesture anyway.
  function unlock() {
    if (!ensure()) return;
    unlocked = true;
    if (musicOn) startMusic();
    watch();
  }
  if (typeof document !== 'undefined' && document.addEventListener) {
    // an iPhone only counts the end of a touch, not its start, so the first tap needs these too
    for (const e of ['pointerdown', 'pointerup', 'touchend', 'click', 'keydown']) document.addEventListener(e, unlock, true);
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) { stopMusic(); clearTimeout(watchT); if (ac && ac.suspend) { const p = ac.suspend(); if (p && p.catch) p.catch(() => { }); } }
      else if (unlocked && ensure()) { startMusic(); watch(true); }
    });
  }

  return {
    play, unlock,
    fxOn: () => fxOn,
    musicOn: () => musicOn,
    mood(x) { mood_ = x; }, // season 0 to 3, city, tense: short of cash
    now: () => ({ piece: PIECES.indexOf(piece), key, step }),
    volume: k => vol[k],
    setVolume(k, v) { vol[k] = Math.max(0, Math.min(100, Math.round(+v) || 0)); store.set('rtg-vol-' + k, String(vol[k])); const g = k === 'fx' ? fxGain : musicGain; if (g) g.gain.value = loud(k); },
    setFx(on) { fxOn = !!on; store.set('rtg-sound-fx', fxOn ? 'on' : 'off'); if (fxOn) play('tap'); },
    setMusic(on) {
      musicOn = !!on; store.set('rtg-sound-music', musicOn ? 'on' : 'off');
      if (musicOn) { unlocked = true; startMusic(); } else stopMusic();
    }
  };
})();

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
    fxGain = ac.createGain(); fxGain.gain.value = .75; fxGain.connect(ac.destination);
    musicGain = ac.createGain(); musicGain.gain.value = .5; musicGain.connect(ac.destination);
    const c = ac; c.onstatechange = () => { if (c === ac && !away() && unlocked && c.state !== 'running' && c.state !== 'closed') { ensure(); watch(true); } }; // a call or Siri
    return ac;
  }

  // One oscillator with a soft attack and an exponential tail. at is seconds from now.
  function tone(freq, at, dur, type, vol, dest, slideTo, attack) {
    const t = ac.currentTime + at, o = ac.createOscillator(), g = ac.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, t);
    if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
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
    FX[name]();
    if (musicOn) startMusic();
  }

  // Warm piano: 56 BPM generative loop, sine chords, sparse melody from chord tones.
  const CHORDS = [
    [130.81, 164.81, 196, 246.94], // Cmaj7
    [110, 130.81, 164.81, 196],    // Am7
    [87.31, 110, 130.81, 174.61],  // Fmaj7
    [98, 123.47, 146.83, 196]      // G6
  ], BASS = [65.41, 55, 43.65, 49], SPB = 60 / 56;

  function scheduleStep(at, bar, beat) {
    const chord = CHORDS[bar % CHORDS.length], bass = BASS[bar % BASS.length];
    const delay = at - ac.currentTime;
    if (beat === 0) {
      chord.forEach(f => tone(f * 2, delay, SPB * 3.6, 'sine', .055, musicGain, null, .08));
      tone(bass * 2, delay, SPB * 1.8, 'sine', .16, musicGain, null, .03);
    }
    if (beat === 2) tone(bass * 3, delay, SPB * 1.4, 'sine', .1, musicGain, null, .03);
    if ((beat === 1 || beat === 3) && Math.random() < .55) {
      const f = chord[Math.floor(Math.random() * chord.length)] * 4;
      tone(f, delay, SPB * 1.6, 'sine', .05, musicGain, null, .02);
    }
  }

  function startMusic() {
    if (!musicOn || !unlocked || timer || !ensure()) return;
    if (typeof document !== 'undefined' && document.hidden) return;
    step = 0; nextAt = ac.currentTime + .06;
    timer = setInterval(() => {
      if (nextAt < ac.currentTime) nextAt = ac.currentTime + .06; // after a pause, go on from now instead of playing everything missed at once
      while (nextAt < ac.currentTime + .35) {
        scheduleStep(nextAt, Math.floor(step / 4), step % 4);
        nextAt += SPB; step++;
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
    setFx(on) { fxOn = !!on; store.set('rtg-sound-fx', fxOn ? 'on' : 'off'); if (fxOn) play('tap'); },
    setMusic(on) {
      musicOn = !!on; store.set('rtg-sound-music', musicOn ? 'on' : 'off');
      if (musicOn) { unlocked = true; startMusic(); } else stopMusic();
    }
  };
})();

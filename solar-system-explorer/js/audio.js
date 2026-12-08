// Web Audio API Space Music, SFX & Kid-Friendly Voice Narration (Web Speech API)
window.SpaceAudio = (function () {
  let ctx = null, masterGain = null, engineOsc = null, engineGain = null;
  let musicTimer = null, padTimer = null;
  let muted = false, volume = 0.6, started = false;

  const chords = [
    [130.81, 196.00, 261.63, 329.63],
    [110.00, 164.81, 220.00, 261.63],
    [87.31,  130.81, 174.61, 220.00],
    [98.00,  146.83, 196.00, 246.94]
  ];
  const melody = [
    523.25, 659.25, 783.99, 659.25, 880.00, 783.99, 659.25, 587.33,
    523.25, 587.33, 659.25, 783.99, 659.25, 523.25, 392.00, 440.00
  ];
  let chordIdx = 0, melodyIdx = 0;

  function init() {
    if (started) { if (ctx && ctx.state === "suspended") ctx.resume(); return; }
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    ctx = new AudioCtx();
    masterGain = ctx.createGain();
    masterGain.gain.value = muted ? 0 : volume;
    masterGain.connect(ctx.destination);

    engineOsc = ctx.createOscillator();
    engineOsc.type = "sawtooth"; engineOsc.frequency.value = 52;
    const engineFilter = ctx.createBiquadFilter();
    engineFilter.type = "lowpass"; engineFilter.frequency.value = 175;
    engineGain = ctx.createGain(); engineGain.gain.value = 0.0;
    engineOsc.connect(engineFilter); engineFilter.connect(engineGain); engineGain.connect(masterGain);
    engineOsc.start();

    playPadChord();
    padTimer = setInterval(playPadChord, 3200);
    musicTimer = setInterval(playMelodyNote, 400);
    started = true;
  }

  function playPadChord() {
    if (!ctx || muted || ctx.state !== "running") return;
    const now = ctx.currentTime;
    chords[chordIdx++ % chords.length].forEach((freq) => {
      const osc = ctx.createOscillator(), gain = ctx.createGain();
      osc.type = "triangle"; osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.025, now + 0.8);
      gain.gain.linearRampToValueAtTime(0.02, now + 2.4);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 3.25);
      osc.connect(gain); gain.connect(masterGain); osc.start(now); osc.stop(now + 3.3);
    });
  }

  function playMelodyNote() {
    if (!ctx || muted || ctx.state !== "running") return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator(), gain = ctx.createGain();
    osc.type = "sine"; osc.frequency.setValueAtTime(melody[melodyIdx++ % melody.length], now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.048, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.52);
    osc.connect(gain); gain.connect(masterGain); osc.start(now); osc.stop(now + 0.55);
  }

  function updateEngine(speedRatio, isBoosting) {
    if (!started || !ctx || !engineGain) return;
    const now = ctx.currentTime;
    engineGain.gain.setTargetAtTime(Math.min(0.12, speedRatio * 0.07 + (isBoosting ? 0.05 : 0)), now, 0.08);
    engineOsc.frequency.setTargetAtTime(48 + speedRatio * 88 + (isBoosting ? 55 : 0), now, 0.08);
  }

  function playWarp() {
    if (!started || !ctx || muted) return;
    const now = ctx.currentTime, osc = ctx.createOscillator(), gain = ctx.createGain();
    osc.type = "triangle"; osc.frequency.setValueAtTime(220, now); osc.frequency.exponentialRampToValueAtTime(880, now + 0.38);
    gain.gain.setValueAtTime(0.001, now); gain.gain.exponentialRampToValueAtTime(0.13, now + 0.06); gain.gain.exponentialRampToValueAtTime(0.001, now + 0.42);
    osc.connect(gain); gain.connect(masterGain); osc.start(now); osc.stop(now + 0.45);
  }

  function playDiscovery() {
    if (!started || !ctx || muted) return;
    const now = ctx.currentTime;
    [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
      const osc = ctx.createOscillator(), gain = ctx.createGain();
      osc.type = "sine"; osc.frequency.setValueAtTime(freq, now + idx * 0.08);
      gain.gain.setValueAtTime(0.001, now + idx * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.09, now + idx * 0.08 + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.42);
      osc.connect(gain); gain.connect(masterGain); osc.start(now + idx * 0.08); osc.stop(now + idx * 0.08 + 0.46);
    });
  }

  function playClick() {
    if (!started || !ctx || muted) return;
    const now = ctx.currentTime, osc = ctx.createOscillator(), gain = ctx.createGain();
    osc.type = "sine"; osc.frequency.setValueAtTime(640, now); osc.frequency.exponentialRampToValueAtTime(420, now + 0.06);
    gain.gain.setValueAtTime(0.08, now); gain.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
    osc.connect(gain); gain.connect(masterGain); osc.start(now); osc.stop(now + 0.08);
  }

  function setMuted(isMuted) {
    muted = isMuted;
    if (masterGain && ctx) masterGain.gain.setTargetAtTime(muted ? 0 : volume, ctx.currentTime, 0.05);
  }
  function setVolume(v) {
    volume = v;
    if (masterGain && ctx && !muted) masterGain.gain.setTargetAtTime(volume, ctx.currentTime, 0.05);
  }

  // --- Kid-Friendly Voice Narration (Web Speech API) ---
  const synth = window.speechSynthesis || null;
  function speak(text, onEnd) {
    if (!synth) return;
    synth.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.rate = 0.94;
    utter.pitch = 1.08;
    const voices = synth.getVoices();
    const friendly = voices.find((v) => /en/i.test(v.lang) && /natural|google|samantha|aria|zira/i.test(v.name)) || voices.find((v) => /en/i.test(v.lang));
    if (friendly) utter.voice = friendly;
    if (onEnd) utter.onend = onEnd;
    synth.speak(utter);
  }
  function pauseOrResume() {
    if (!synth) return false;
    if (synth.paused) { synth.resume(); return false; }
    if (synth.speaking) { synth.pause(); return true; }
    return false;
  }
  function stopSpeech() {
    if (synth) synth.cancel();
  }

  return { init, updateEngine, playWarp, playDiscovery, playClick, setMuted, setVolume, speak, pauseOrResume, stopSpeech };
})();

// Tiny procedural arcade soundtrack. No downloaded music files are required.
const THEMES = {
  menu:     [76, 79, 83, 79, 74, 79, 83, 86, 83, 79, 76, 79, 83, 79, 74, 71],
  level1:   [76, 76, 83, 79, 74, 74, 81, 78, 76, 76, 83, 79, 86, 83, 79, 74],
  level2:   [69, 73, 76, 73, 67, 71, 74, 71, 69, 73, 76, 81, 79, 76, 73, 69],
  level3:   [64, 67, 71, 74, 76, 74, 71, 67, 64, 67, 72, 76, 79, 76, 72, 67],
  gameover: [64, 0, 67, 0, 71, 0, 67, 0, 62, 0, 66, 0, 69, 0, 66, 0],
  victory:  [76, 79, 83, 88, 86, 83, 79, 83, 81, 84, 88, 91, 88, 84, 81, 79]
};
const hz = note => 440 * Math.pow(2, (note - 69) / 12);

export function startArcadeMusic(scene, theme = 'menu') {
  const context = scene.sound && scene.sound.context;
  if (!context || typeof context.createOscillator !== 'function') return { stop() {} };

  const pattern = THEMES[theme] || THEMES.menu;
  const master = context.createGain();
  master.gain.value = 0.22;
  master.connect(context.destination);
  let step = 0;
  let stopped = false;

  const tone = (frequency, duration, type, volume) => {
    if (stopped || context.state === 'closed') return;
    const oscillator = context.createOscillator();
    const envelope = context.createGain();
    const now = context.currentTime;
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, now);
    envelope.gain.setValueAtTime(0.0001, now);
    envelope.gain.exponentialRampToValueAtTime(volume, now + 0.012);
    envelope.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    oscillator.connect(envelope);
    envelope.connect(master);
    oscillator.start(now);
    oscillator.stop(now + duration + 0.02);
    oscillator.onended = () => {
      oscillator.disconnect();
      envelope.disconnect();
    };
  };

  const tick = () => {
    if (context.state !== 'running') return;
    const note = pattern[step % pattern.length];
    if (note > 0) {
      tone(hz(note), 0.145, 'square', 0.11);
      if (step % 4 === 0) tone(hz(note - 24), 0.18, 'triangle', 0.07);
    }
    step++;
  };

  tick();
  const timer = setInterval(tick, 175);
  const stop = () => {
    if (stopped) return;
    stopped = true;
    clearInterval(timer);
    try {
      master.gain.setTargetAtTime(0.0001, context.currentTime, 0.04);
      setTimeout(() => master.disconnect(), 250);
    } catch (_) {
      master.disconnect();
    }
  };
  scene.events.once('shutdown', stop);
  scene.events.once('destroy', stop);
  return { stop };
}

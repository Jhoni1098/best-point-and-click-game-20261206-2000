// Sound, synthesized live with WebAudio — no audio files, no network.
// A soft chime for picking things up, a warm swell for the lantern, and a
// little arpeggio when the beam goes out over the sea.

let ctx = null;

function audio() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') void ctx.resume();
  return ctx;
}

function tone(freq, at, dur, type, gain) {
  const ac = audio();
  if (!ac) return;
  const osc = ac.createOscillator();
  const g = ac.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  g.gain.setValueAtTime(0, ac.currentTime + at);
  g.gain.linearRampToValueAtTime(gain, ac.currentTime + at + 0.02);
  g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + at + dur);
  osc.connect(g);
  g.connect(ac.destination);
  osc.start(ac.currentTime + at);
  osc.stop(ac.currentTime + at + dur + 0.05);
}

/** Play one named effect. Unknown names are silent, never an error. */
export function playEffect(name) {
  try {
    if (name === 'pickup') {
      tone(660, 0, 0.18, 'sine', 0.12);
      tone(990, 0.09, 0.24, 'sine', 0.1);
    } else if (name === 'light') {
      tone(220, 0, 0.5, 'triangle', 0.1);
      tone(330, 0.12, 0.6, 'triangle', 0.1);
      tone(440, 0.24, 0.8, 'sine', 0.12);
    } else if (name === 'unlock') {
      tone(180, 0, 0.15, 'square', 0.06);
      tone(140, 0.12, 0.25, 'square', 0.06);
    } else if (name === 'pet') {
      tone(520, 0, 0.12, 'sine', 0.08);
      tone(620, 0.08, 0.16, 'sine', 0.08);
    } else if (name === 'win') {
      [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.14, 0.5, 'sine', 0.12));
    } else if (name === 'click') {
      tone(880, 0, 0.06, 'sine', 0.05);
    }
  } catch {
    // Audio is decoration; a blocked context must never break the game.
  }
}

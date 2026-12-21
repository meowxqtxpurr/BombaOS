// BombaOS v5.0 — Zero-Dependency Web Audio API Soundboard & Wheel Clicks

let ctx = null;

function getCtx() {
  if (!ctx) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    ctx = new AudioCtx();
  }
  if (ctx.state === "suspended") {
    ctx.resume().catch(() => {});
  }
  return ctx;
}

export function playTick(pitch = 720) {
  const ac = getCtx();
  if (!ac) return;
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  osc.type = "triangle";
  osc.frequency.setValueAtTime(pitch, ac.currentTime);
  osc.frequency.exponentialRampToValueAtTime(220, ac.currentTime + 0.035);
  gain.gain.setValueAtTime(0.16, ac.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + 0.04);
  osc.connect(gain);
  gain.connect(ac.destination);
  osc.start();
  osc.stop(ac.currentTime + 0.045);
}

export function playCorrect() {
  const ac = getCtx();
  if (!ac) return;
  const now = ac.currentTime;
  [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now + i * 0.075);
    gain.gain.setValueAtTime(0.18, now + i * 0.075);
    gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.075 + 0.28);
    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start(now + i * 0.075);
    osc.stop(now + i * 0.075 + 0.3);
  });
}

export function playWrong() {
  const ac = getCtx();
  if (!ac) return;
  const now = ac.currentTime;
  [185, 138].forEach((freq, i) => {
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(freq, now + i * 0.16);
    gain.gain.setValueAtTime(0.16, now + i * 0.16);
    gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.16 + 0.24);
    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start(now + i * 0.16);
    osc.stop(now + i * 0.16 + 0.26);
  });
}

export function playDrumroll() {
  const ac = getCtx();
  if (!ac) return;
  const now = ac.currentTime;
  for (let i = 0; i < 18; i++) {
    const t = now + i * 0.065;
    const bufferSize = ac.sampleRate * 0.04;
    const buffer = ac.createBuffer(1, bufferSize, ac.sampleRate);
    const data = buffer.getChannelData(0);
    for (let j = 0; j < bufferSize; j++) {
      data[j] = (Math.random() * 2 - 1) * Math.exp(-j / (bufferSize * 0.35));
    }
    const noise = ac.createBufferSource();
    noise.buffer = buffer;
    const filter = ac.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.value = 900 + i * 40;
    const gain = ac.createGain();
    gain.gain.setValueAtTime(0.09 + (i / 18) * 0.14, t);
    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ac.destination);
    noise.start(t);
  }
}

export function playAirhorn() {
  const ac = getCtx();
  if (!ac) return;
  const now = ac.currentTime;
  const freqs = [392, 493.88, 587.33];
  freqs.forEach(f => {
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(f * 0.96, now);
    osc.frequency.exponentialRampToValueAtTime(f, now + 0.06);
    gain.gain.setValueAtTime(0.11, now);
    gain.gain.setValueAtTime(0.11, now + 0.55);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.78);
    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start(now);
    osc.stop(now + 0.8);
  });
}

export function playFanfare() {
  const ac = getCtx();
  if (!ac) return;
  const now = ac.currentTime;
  const notes = [
    [523.25, 0, 0.13],
    [659.25, 0.13, 0.13],
    [783.99, 0.26, 0.13],
    [1046.5, 0.39, 0.48]
  ];
  for (const [f, start, dur] of notes) {
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(f, now + start);
    gain.gain.setValueAtTime(0.22, now + start);
    gain.gain.exponentialRampToValueAtTime(0.001, now + start + dur);
    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start(now + start);
    osc.stop(now + start + dur + 0.04);
  }
}

export function playBeep(high = false) {
  const ac = getCtx();
  if (!ac) return;
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  osc.type = "sine";
  osc.frequency.setValueAtTime(high ? 880 : 440, ac.currentTime);
  gain.gain.setValueAtTime(0.16, ac.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + 0.12);
  osc.connect(gain);
  gain.connect(ac.destination);
  osc.start();
  osc.stop(ac.currentTime + 0.14);
}

// Every sound in TOW, made from oscillators and noise and sent to the kit's
// output: the station's hum, a music bed (pad chords, bass, an arpeggio that
// fills in as the storm builds, a tick and a heartbeat kick under danger), the
// storm's hiss, the tug's thrusters, the tether's creak under strain, and each effect.
import type { Kit } from '../platform/kit/types';

export type SoundName = 'fire' | 'latch' | 'miss' | 'release' | 'sling' | 'burn' | 'impact' | 'bump' | 'snap' | 'alarm' | 'front' | 'boost' | 'vent' | 'refuel' | 'empty' | 'win' | 'lose' | 'zap' | 'blast' | 'whip' | 'flare' | 'charged' | 'surge' | 'mine';

export interface SoundState {
  /** 0 to 1: thruster push. */
  thrust: number;
  boost: boolean;
  /** 0 to 1 and above: tether tension against its limit. 0 when nothing is held. */
  tension: number;
  /** 0 to 1: how heavy the storm is. */
  storm: number;
  /** 0 to 1: how close the nearest inbound piece is to the station. */
  danger: number;
  /** 0 to 1: how close the tug is to the furnace. */
  furnace: number;
}

export interface Sound {
  update(dt: number, state: SoundState): void;
  play(name: SoundName): void;
}

const A = 110;
const note = (n: number): number => A * Math.pow(2, n / 12);
// Slow open chords: suspended, spacey, never settling.
const CHORDS: number[][] = [[0, 7, 14, 19], [-4, 3, 10, 15], [-2, 5, 12, 17], [-5, 2, 9, 14]];
/** Which chord voice each arpeggio step plays. */
const ARP = [0, 1, 2, 3, 2, 1, 3, 2];
/** One step of the music bed: an eighth note at 84 beats a minute. */
const STEP = 60 / 84 / 2;

export function createSound(kit: Kit): Sound {
  const { ctx, out } = kit.audio;
  const dry = ctx.createGain();
  dry.connect(out);

  const seconds = 3;
  const impulse = ctx.createBuffer(2, Math.floor(ctx.sampleRate * seconds), ctx.sampleRate);
  for (let c = 0; c < 2; c += 1) {
    const data = impulse.getChannelData(c);
    for (let i = 0; i < data.length; i += 1) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / data.length, 3);
  }
  const reverb = ctx.createConvolver();
  reverb.buffer = impulse;
  const wet = ctx.createGain();
  wet.gain.value = 0.35;
  reverb.connect(wet).connect(out);
  const send = ctx.createGain();
  send.connect(reverb);

  const noiseBuffer = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
  const nd = noiseBuffer.getChannelData(0);
  for (let i = 0; i < nd.length; i += 1) nd[i] = Math.random() * 2 - 1;
  const noiseLoop = (): AudioBufferSourceNode => {
    const n = ctx.createBufferSource();
    n.buffer = noiseBuffer;
    n.loop = true;
    n.start();
    return n;
  };

  // Station hum: two low detuned saws under a lowpass.
  const humFilter = ctx.createBiquadFilter();
  humFilter.type = 'lowpass';
  humFilter.frequency.value = 180;
  const humGain = ctx.createGain();
  humGain.gain.value = 0.05;
  for (const f of [55, 55.4, 82.5]) {
    const o = ctx.createOscillator();
    o.type = 'sawtooth';
    o.frequency.value = f;
    o.connect(humFilter);
    o.start();
  }
  humFilter.connect(humGain).connect(dry);

  // Danger throb: the hum swells and pulses as debris closes on the station.
  const throbGain = ctx.createGain();
  throbGain.gain.value = 0;
  const throbOsc = ctx.createOscillator();
  throbOsc.type = 'sine';
  throbOsc.frequency.value = 46;
  const throbLfo = ctx.createOscillator();
  throbLfo.frequency.value = 2.2;
  const throbDepth = ctx.createGain();
  throbDepth.gain.value = 0;
  throbLfo.connect(throbDepth).connect(throbGain.gain);
  throbOsc.connect(throbGain).connect(dry);
  throbOsc.start();
  throbLfo.start();

  // Storm hiss.
  const stormFilter = ctx.createBiquadFilter();
  stormFilter.type = 'bandpass';
  stormFilter.frequency.value = 900;
  stormFilter.Q.value = 0.5;
  const stormGain = ctx.createGain();
  stormGain.gain.value = 0.02;
  noiseLoop().connect(stormFilter).connect(stormGain).connect(dry);
  stormGain.connect(send);

  // Furnace roar near the furnace.
  const roarFilter = ctx.createBiquadFilter();
  roarFilter.type = 'lowpass';
  roarFilter.frequency.value = 240;
  const roarGain = ctx.createGain();
  roarGain.gain.value = 0;
  noiseLoop().connect(roarFilter).connect(roarGain).connect(dry);

  // Thrusters.
  const thrustFilter = ctx.createBiquadFilter();
  thrustFilter.type = 'lowpass';
  thrustFilter.frequency.value = 500;
  const thrustGain = ctx.createGain();
  thrustGain.gain.value = 0;
  noiseLoop().connect(thrustFilter).connect(thrustGain).connect(dry);

  // Tether creak: a buzzing tone that rises with strain.
  const creakOsc = ctx.createOscillator();
  creakOsc.type = 'square';
  creakOsc.frequency.value = 70;
  const creakFilter = ctx.createBiquadFilter();
  creakFilter.type = 'bandpass';
  creakFilter.frequency.value = 600;
  creakFilter.Q.value = 6;
  const creakGain = ctx.createGain();
  creakGain.gain.value = 0;
  creakOsc.connect(creakFilter).connect(creakGain).connect(dry);
  creakOsc.start();

  // The pad: four soft voices that walk through the chords.
  const padGain = ctx.createGain();
  padGain.gain.value = 0.045;
  const padFilter = ctx.createBiquadFilter();
  padFilter.type = 'lowpass';
  padFilter.frequency.value = 900;
  padFilter.connect(padGain);
  padGain.connect(dry);
  padGain.connect(send);
  const voices: OscillatorNode[] = [];
  for (let i = 0; i < 4; i += 1) {
    const o = ctx.createOscillator();
    o.type = i % 2 === 0 ? 'triangle' : 'sine';
    o.frequency.value = note(CHORDS[0][i]);
    o.detune.value = (i - 1.5) * 4;
    o.connect(padFilter);
    o.start();
    voices.push(o);
  }
  let chord = CHORDS.length - 1;
  let step = 0;
  let nextStep = 0;

  const env = (node: GainNode, peak: number, attack: number, decay: number, at = ctx.currentTime): void => {
    node.gain.setValueAtTime(0.0001, at);
    node.gain.exponentialRampToValueAtTime(peak, at + attack);
    node.gain.exponentialRampToValueAtTime(0.0001, at + attack + decay);
  };
  const tone = (type: OscillatorType, from: number, to: number, peak: number, attack: number, decay: number, at = ctx.currentTime, wetToo = true): void => {
    const o = ctx.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(from, at);
    o.frequency.exponentialRampToValueAtTime(Math.max(20, to), at + attack + decay);
    const g = ctx.createGain();
    env(g, peak, attack, decay, at);
    o.connect(g).connect(dry);
    if (wetToo) g.connect(send);
    o.start(at);
    o.stop(at + attack + decay + 0.05);
  };
  const noise = (type: BiquadFilterType, from: number, to: number, peak: number, attack: number, decay: number, q = 1, at = ctx.currentTime): void => {
    const n = ctx.createBufferSource();
    n.buffer = noiseBuffer;
    const f = ctx.createBiquadFilter();
    f.type = type;
    f.Q.value = q;
    f.frequency.setValueAtTime(from, at);
    f.frequency.exponentialRampToValueAtTime(Math.max(20, to), at + attack + decay);
    const g = ctx.createGain();
    env(g, peak, attack, decay, at);
    n.connect(f).connect(g).connect(dry);
    g.connect(send);
    n.start(at, Math.random());
    n.stop(at + attack + decay + 0.05);
  };

  let alarmCool = 0;
  return {
    play(name) {
      const t = ctx.currentTime;
      switch (name) {
        case 'fire': tone('sawtooth', 1400, 260, 0.08, 0.005, 0.18); noise('highpass', 3000, 1500, 0.05, 0.005, 0.12); break;
        case 'latch': noise('bandpass', 1800, 900, 0.3, 0.003, 0.12, 4); tone('triangle', 420, 380, 0.15, 0.003, 0.3); tone('sine', 630, 600, 0.08, 0.003, 0.4); break;
        case 'miss': tone('square', 300, 200, 0.04, 0.005, 0.12, t, false); break;
        case 'release': tone('triangle', 500, 700, 0.08, 0.005, 0.12); break;
        case 'sling': noise('bandpass', 400, 2400, 0.3, 0.05, 0.4, 1.5); tone('sawtooth', 120, 260, 0.06, 0.03, 0.35); break;
        case 'burn':
          noise('lowpass', 1600, 120, 0.5, 0.02, 1.4);
          tone('sine', 120, 40, 0.35, 0.01, 1.0);
          tone('triangle', note(19), note(19), 0.06, 0.02, 1.2, t + 0.15);
          tone('triangle', note(26), note(26), 0.05, 0.02, 1.2, t + 0.28);
          break;
        case 'impact': noise('lowpass', 2000, 60, 0.9, 0.005, 1.8); tone('sine', 90, 28, 0.6, 0.005, 1.4); tone('square', 220, 60, 0.08, 0.005, 0.6); break;
        case 'bump': noise('bandpass', 700, 300, 0.25, 0.003, 0.25, 2); tone('sine', 160, 90, 0.18, 0.003, 0.25); break;
        case 'snap': noise('highpass', 5000, 2000, 0.4, 0.001, 0.08); tone('sawtooth', 900, 60, 0.12, 0.002, 0.5); break;
        case 'alarm':
          if (alarmCool > 0) break;
          alarmCool = 1.2;
          tone('square', 880, 880, 0.05, 0.01, 0.15, t, false);
          tone('square', 660, 660, 0.05, 0.01, 0.15, t + 0.2, false);
          break;
        case 'front': tone('sawtooth', 110, 104, 0.12, 0.3, 1.6); tone('sawtooth', 165, 156, 0.08, 0.3, 1.6); noise('bandpass', 300, 1200, 0.2, 0.6, 1.2, 1); break;
        case 'boost': noise('lowpass', 3000, 300, 0.35, 0.01, 0.7); tone('sine', 80, 160, 0.2, 0.02, 0.5); break;
        case 'vent': noise('highpass', 2500, 5000, 0.12, 0.02, 0.6); break;
        case 'refuel': tone('sine', note(24), note(24), 0.05, 0.01, 0.3, t, true); tone('sine', note(31), note(31), 0.04, 0.01, 0.3, t + 0.08); break;
        case 'zap': tone('square', 2400, 180, 0.07, 0.002, 0.35, t, false); noise('highpass', 6000, 3000, 0.25, 0.002, 0.3, 3); tone('sawtooth', 60, 50, 0.1, 0.01, 0.4); break;
        case 'blast': noise('lowpass', 4000, 80, 0.9, 0.004, 1.6); tone('sine', 140, 30, 0.55, 0.004, 1.1); tone('sawtooth', 1800, 90, 0.08, 0.004, 0.7); break;
        case 'whip': noise('bandpass', 900, 5200, 0.45, 0.02, 0.3, 3); tone('sawtooth', 220, 880, 0.09, 0.02, 0.3); tone('triangle', note(31), note(31), 0.06, 0.01, 0.5, t + 0.12); break;
        case 'flare':
          noise('bandpass', 300, 3000, 0.5, 0.05, 0.9, 1.2);
          tone('sawtooth', 70, 420, 0.16, 0.05, 0.8);
          tone('sine', note(24), note(36), 0.1, 0.02, 0.9);
          break;
        case 'charged': [0, 4, 7, 12].forEach((n, i) => tone('triangle', note(n + 24), note(n + 24), 0.06, 0.01, 0.4, t + i * 0.07)); break;
        case 'surge': tone('sawtooth', 55, 52, 0.18, 0.6, 2.6); tone('sawtooth', 82.5, 78, 0.12, 0.6, 2.6); tone('square', 110, 98, 0.05, 0.8, 2.2); noise('bandpass', 200, 2400, 0.3, 1.0, 1.8, 1); break;
        case 'mine': tone('sine', 1320, 1320, 0.05, 0.005, 0.1, t, false); tone('sine', 1320, 1320, 0.05, 0.005, 0.1, t + 0.16, false); tone('sine', 1760, 1760, 0.05, 0.005, 0.18, t + 0.32, false); break;
        case 'empty': tone('square', 150, 120, 0.05, 0.01, 0.2, t, false); break;
        case 'win': [0, 7, 12, 16, 19, 24].forEach((n, i) => tone('triangle', note(n + 12), note(n + 12), 0.12, 0.02, 1.4, t + i * 0.14)); break;
        case 'lose': [12, 8, 5, 0, -5].forEach((n, i) => tone('sawtooth', note(n), note(n) * 0.98, 0.07, 0.04, 1.0, t + i * 0.22)); noise('lowpass', 800, 60, 0.6, 0.01, 2.5); break;
      }
    },
    update(dt, s) {
      const now = ctx.currentTime;
      const glide = (param: AudioParam, value: number, rate = 0.08): void => { param.setTargetAtTime(value, now, rate); };
      alarmCool = Math.max(0, alarmCool - dt);
      glide(thrustGain.gain, s.thrust * (s.boost ? 0.32 : 0.14));
      glide(thrustFilter.frequency, 300 + s.thrust * (s.boost ? 2200 : 900));
      const strain = Math.max(0, s.tension - 0.35);
      glide(creakGain.gain, Math.min(0.09, strain * 0.12), 0.05);
      glide(creakOsc.frequency, 55 + s.tension * 90 + Math.random() * 12, 0.03);
      glide(creakFilter.frequency, 400 + s.tension * 1200, 0.05);
      glide(stormGain.gain, 0.015 + s.storm * 0.06, 0.5);
      glide(stormFilter.frequency, 600 + s.storm * 1400, 0.5);
      glide(roarGain.gain, s.furnace * 0.12, 0.2);
      glide(throbGain.gain, s.danger * 0.12, 0.2);
      glide(throbDepth.gain, s.danger * 0.1, 0.2);
      glide(humGain.gain, 0.045 + s.danger * 0.03, 0.4);
      glide(padFilter.frequency, 700 + s.storm * 900, 1);
      // The music bed, scheduled a little ahead of the audio clock. A bar is 16 steps;
      // the chord moves at each bar. Calm: bass and a sparse arpeggio. As the storm
      // builds the arpeggio fills in and a ticking pulse joins; debris closing on the
      // station adds a heartbeat kick.
      if (nextStep < now - 0.1) nextStep = now + 0.05;
      while (nextStep < now + 0.2) {
        const at = nextStep;
        const k = step % 16;
        if (k === 0) {
          chord = (chord + 1) % CHORDS.length;
          voices.forEach((v, i) => v.frequency.setTargetAtTime(note(CHORDS[chord][i]), at, 1.2));
        }
        const c = CHORDS[chord];
        if (k === 0 || k === 6 || k === 10) tone('triangle', note(c[0] - 12), note(c[0] - 12), 0.09 + s.storm * 0.05, 0.02, k === 0 ? 1.4 : 0.6, at, false);
        const dense = s.storm > 0.35;
        if (dense || k % 2 === 0) {
          const n = c[ARP[k % ARP.length]] + (k >= 8 ? 12 : 0) + 12;
          tone('triangle', note(n), note(n), 0.014 + s.storm * 0.03, 0.005, 0.32, at, true);
        }
        if (s.storm > 0.55 && k % 2 === 1) noise('highpass', 7000, 5000, 0.015 + s.storm * 0.02, 0.002, 0.05, 1, at);
        if (s.danger > 0.25 && k % 4 === 0) tone('sine', 130, 38, 0.1 + s.danger * 0.25, 0.004, 0.28, at, false);
        step += 1;
        nextStep += STEP;
      }
    },
  };
}

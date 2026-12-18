// How the debris storm builds over a run.
//
// Calm before: until the storm is armed (the player's first burn, or a time
// limit) nothing comes in, so the opening can teach with a single piece.
// Build: a trickle of light scrap; torn panels join, then heavy hulks, then
// venting tanks, and every so often a storm front throws a cluster in at once.
// Ion mines arrive on their own clock and seek the tug.
// Surge: when three quarters of the lane is clear the heart of the storm
// breaks: fronts come twice as often, each with mines and a hulk, and pieces
// arrive faster. That is the peak; the run ends when the quota is burned.
import * as THREE from 'three';
import type { Debris, Kind } from './debris';
import { STORM_Z } from './world';

export interface StormRules {
  /** Speed and spawn rate multiplier. */
  pace: number;
  /** Seconds of armed storm before the first ion mine. */
  mineAt: number;
  /** Seconds between mines at the start; it shrinks as the storm builds. */
  mineGap: number;
  /** Most pieces in flight at once before the surge. */
  cap: number;
}

export type StormEvent = 'front' | 'surge' | 'mine' | null;

export interface Storm {
  reset(rules: StormRules): void;
  /** Start the storm proper. Safe to call more than once. */
  arm(): void;
  readonly armed: boolean;
  /** progress is 0 to 1, the share of the quota burned. Returns what broke this step, if anything. */
  update(dt: number, progress: number): StormEvent;
  /** 0 to 1. */
  readonly level: number;
  /** 1 and up, for the read-out. */
  readonly stage: number;
  readonly surging: boolean;
  /** Seconds since the storm was armed. */
  readonly time: number;
}

const FRONT_FIRST = 55;
const FRONT_GAP = 55;
const SURGE_GAP = 26;
const SURGE_AT = 0.75;

export function createStorm(debris: Debris): Storm {
  let rules: StormRules = { pace: 1, mineAt: 80, mineGap: 38, cap: 18 };
  let armed = false;
  let time = 0;
  let spawnIn = 0;
  let frontIn = FRONT_FIRST;
  let mineIn = 0;
  let level = 0;
  let fronts = 0;
  let surging = false;
  const pos = new THREE.Vector3();
  const vel = new THREE.Vector3();

  const pick = (): Kind => {
    const r = Math.random();
    if (time > 85 && r < 0.16) return 'tank';
    if (time > 45 && r < 0.34) return 'hulk';
    if (time > 15 && r < 0.6) return 'panel';
    return 'scrap';
  };

  const launch = (kind: Kind, spread: number, centre = 0): void => {
    pos.set(centre + (Math.random() - 0.5) * spread * 2, (Math.random() - 0.5) * 40, STORM_Z + Math.random() * 20);
    // Aimed at the station, a little off centre.
    vel.set((Math.random() - 0.5) * 6, (Math.random() - 0.5) * 4, (Math.random() - 0.5) * 6).sub(pos).normalize();
    const speed = kind === 'hulk' ? 2.0 : kind === 'panel' ? 3.0 : kind === 'tank' ? 2.8 : kind === 'mine' ? 2.4 : 3.6;
    vel.multiplyScalar(speed * (0.9 + Math.random() * 0.2) * rules.pace * (1 + level * 0.3));
    debris.spawn(kind, pos, vel);
  };

  const front = (count: number, mines: number): void => {
    const centre = (Math.random() - 0.5) * 60;
    for (let i = 0; i < count; i += 1) launch(i === 0 && fronts > 1 ? 'hulk' : pick(), 14, centre);
    for (let i = 0; i < mines; i += 1) launch('mine', 18, centre);
  };

  return {
    get level() { return level; },
    get stage() { return 1 + fronts; },
    get surging() { return surging; },
    get armed() { return armed; },
    get time() { return time; },
    reset(r) {
      rules = r;
      armed = false;
      time = 0;
      spawnIn = 0;
      frontIn = FRONT_FIRST;
      mineIn = r.mineAt;
      level = 0;
      fronts = 0;
      surging = false;
    },
    arm() { armed = true; },
    update(dt, progress) {
      if (!armed) return null;
      time += dt;
      level = surging ? 1 : Math.min(0.85, Math.max(time / 280, progress * 0.9));
      let event: StormEvent = null;

      spawnIn -= dt;
      if (spawnIn <= 0) {
        const gap = surging ? 2.2 : Math.max(2.8, 6.5 - time * 0.016);
        spawnIn = gap / rules.pace;
        if (debris.alive < (surging ? rules.cap + 6 : rules.cap)) launch(pick(), 70);
      }

      mineIn -= dt;
      if (mineIn <= 0) {
        mineIn = Math.max(12, rules.mineGap - time * 0.06) * (surging ? 0.6 : 1);
        launch('mine', 60);
        event = 'mine';
      }

      if (!surging && progress >= SURGE_AT) {
        surging = true;
        fronts += 1;
        frontIn = SURGE_GAP;
        front(5, 2);
        return 'surge';
      }

      frontIn -= dt;
      if (frontIn <= 0) {
        frontIn = surging ? SURGE_GAP : FRONT_GAP;
        fronts += 1;
        front(Math.min(6, 2 + fronts), surging ? 2 : fronts >= 3 ? 1 : 0);
        return 'front';
      }
      return event;
    },
  };
}

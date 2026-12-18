// How the debris storm builds. Pieces leave the storm front far out along +z
// and drift at the station. Early on it is a trickle of light scrap; torn
// panels join, then heavy hulks, then venting tanks, and every so often a
// storm front throws a cluster in at once. Left alone, the first pieces reach
// the station in about half a minute, so a tug that does nothing loses the
// station well inside two minutes.
import * as THREE from 'three';
import type { Debris, Kind } from './debris';
import { STORM_Z } from './world';

export interface Storm {
  reset(pace: number): void;
  /** Returns true on the step a storm front breaks. */
  update(dt: number, time: number): boolean;
  /** 0 to 1. */
  readonly level: number;
  /** 1 and up, for the read-out. */
  readonly stage: number;
}

const FRONT_FIRST = 70;
const FRONT_GAP = 60;

export function createStorm(debris: Debris): Storm {
  let pace = 1;
  let spawnIn = 0;
  let frontIn = FRONT_FIRST;
  let level = 0;
  let fronts = 0;
  const pos = new THREE.Vector3();
  const vel = new THREE.Vector3();

  const pick = (time: number): Kind => {
    const r = Math.random();
    if (time > 95 && r < 0.18) return 'tank';
    if (time > 50 && r < 0.36) return 'hulk';
    if (time > 20 && r < 0.6) return 'panel';
    return 'scrap';
  };

  const launch = (kind: Kind, spread: number, centre = 0): void => {
    pos.set(centre + (Math.random() - 0.5) * spread * 2, (Math.random() - 0.5) * 40, STORM_Z + Math.random() * 20);
    // Aimed at the station, a little off centre.
    vel.set((Math.random() - 0.5) * 6, (Math.random() - 0.5) * 4, (Math.random() - 0.5) * 6).sub(pos).normalize();
    const speed = kind === 'hulk' ? 2.0 : kind === 'panel' ? 3.0 : kind === 'tank' ? 2.8 : 3.6;
    vel.multiplyScalar(speed * (0.9 + Math.random() * 0.2) * pace * (1 + level * 0.25));
    debris.spawn(kind, pos, vel);
  };

  return {
    get level() { return level; },
    get stage() { return 1 + fronts; },
    reset(p) {
      pace = p;
      spawnIn = 1;
      frontIn = FRONT_FIRST;
      level = 0;
      fronts = 0;
    },
    update(dt, time) {
      level = Math.min(1, time / 300);
      spawnIn -= dt;
      if (spawnIn <= 0) {
        spawnIn = Math.max(2.6, 7 - time * 0.018) / pace;
        if (debris.alive < 18) launch(pick(time), 70);
      }
      frontIn -= dt;
      if (frontIn <= 0) {
        frontIn = FRONT_GAP;
        fronts += 1;
        const count = Math.min(6, 2 + fronts);
        const centre = (Math.random() - 0.5) * 60;
        for (let i = 0; i < count; i += 1) {
          launch(i === 0 && fronts > 1 ? 'hulk' : pick(time), 14, centre);
        }
        return true;
      }
      return false;
    },
  };
}

// The debris storm. Four kinds of junk tumble in from the storm front toward
// the station, each moving its own way:
//   scrap  - small, quick and light, flies straight.
//   panel  - a torn solar wing, spins fast, medium weight.
//   hulk   - a dead booster, slow and very heavy: hard on the tether.
//   tank   - a leaking fuel tank that vents and lurches off course.
// The furnace's well pulls in anything that drifts close and burns it.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import type { Particles } from './particles';
import { glowTexture, scrapTexture, seeded, solarTexture } from './textures';
import { ARENA, FURNACE, FURNACE_CAPTURE, FURNACE_WELL, STATION_RADIUS } from './world';

export type Kind = 'scrap' | 'panel' | 'hulk' | 'tank';

export interface Piece {
  kind: Kind;
  mesh: THREE.Group;
  heat: THREE.Sprite;
  heatMaterial: THREE.SpriteMaterial;
  pos: THREE.Vector3;
  vel: THREE.Vector3;
  axis: THREE.Vector3;
  spin: number;
  mass: number;
  radius: number;
  alive: boolean;
  held: boolean;
  /** The tug has touched it: grabbed, slung or bumped. */
  handled: boolean;
  /** Seconds since it was slung, while still in flight (for the long-throw bonus). Below 0 when not slung. */
  slung: number;
  /** Where it was slung from, as a distance to the furnace. */
  slungFrom: number;
  ventIn: number;
  warned: boolean;
}

export interface DebrisEvents {
  stationHit(p: Piece): void;
  burned(p: Piece): void;
  flungClear(p: Piece): void;
  vented(p: Piece): void;
  bump(p: Piece, strength: number): void;
}

export interface TugBody { pos: THREE.Vector3; vel: THREE.Vector3; radius: number; mass: number }

export interface Debris {
  pieces: Piece[];
  spawn(kind: Kind, pos: THREE.Vector3, vel: THREE.Vector3): void;
  /** The best piece to grab along a line of sight, or null. */
  target(origin: THREE.Vector3, dir: THREE.Vector3, range: number): Piece | null;
  update(dt: number, tug: TugBody, events: DebrisEvents): void;
  /** Spin and drift only, for the title screen. */
  drift(dt: number): void;
  clear(): void;
  readonly alive: number;
}

export const MASS: Record<Kind, number> = { scrap: 1, panel: 1.6, hulk: 4.2, tank: 1.3 };
export const RADIUS: Record<Kind, number> = { scrap: 1.1, panel: 1.9, hulk: 2.8, tank: 1.4 };

function deformed(rand: () => number, radius: number, detail: number): THREE.BufferGeometry {
  const g = new THREE.IcosahedronGeometry(radius, detail);
  const pos = g.attributes.position;
  const seen = new Map<string, number>();
  for (let i = 0; i < pos.count; i += 1) {
    const key = `${pos.getX(i).toFixed(3)},${pos.getY(i).toFixed(3)},${pos.getZ(i).toFixed(3)}`;
    let k = seen.get(key);
    if (k === undefined) { k = 0.65 + rand() * 0.55; seen.set(key, k); }
    pos.setXYZ(i, pos.getX(i) * k, pos.getY(i) * k * 0.8, pos.getZ(i) * k);
  }
  g.computeVertexNormals();
  return g;
}

export function createDebris(kit: Kit, scene: THREE.Scene, particles: Particles): Debris {
  const rand = seeded(42);
  const glow = glowTexture(kit);
  const rustA = new THREE.MeshStandardMaterial({ map: scrapTexture(kit, 5), metalness: 0.6, roughness: 0.6, flatShading: true });
  const rustB = new THREE.MeshStandardMaterial({ map: scrapTexture(kit, 8), color: 0xb0a89c, metalness: 0.7, roughness: 0.5, flatShading: true });
  const cells = new THREE.MeshStandardMaterial({ map: solarTexture(kit), metalness: 0.4, roughness: 0.35, side: THREE.DoubleSide });
  const tankPaint = new THREE.MeshStandardMaterial({ color: 0xe8e4da, metalness: 0.3, roughness: 0.5 });
  const warnPaint = new THREE.MeshStandardMaterial({ color: 0xff5a1f, emissive: new THREE.Color(0xff3a10), emissiveIntensity: 0.6, metalness: 0.3, roughness: 0.5 });

  const variants = new Map<Kind, THREE.Group[]>();
  const make = (kind: Kind): THREE.Group => {
    const g = new THREE.Group();
    const part = (geometry: THREE.BufferGeometry, material: THREE.Material, x: number, y: number, z: number, rx = 0, ry = 0, rz = 0): void => {
      const m = new THREE.Mesh(geometry, material);
      m.position.set(x, y, z);
      m.rotation.set(rx, ry, rz);
      m.castShadow = true;
      m.receiveShadow = true;
      g.add(m);
    };
    if (kind === 'scrap') {
      part(deformed(rand, 0.9, 1), rand() < 0.5 ? rustA : rustB, 0, 0, 0);
      part(new THREE.BoxGeometry(0.2, 0.2, 1.6 + rand()), rustB, 0.4, 0.3, 0, 0.4, rand(), 0.2);
    } else if (kind === 'panel') {
      part(new THREE.BoxGeometry(3.2, 0.08, 1.6), cells, 0, 0, 0, 0, 0, 0.15);
      part(new THREE.BoxGeometry(1.8, 0.08, 1.6), cells, -2.2, 0.35, 0.1, 0, 0.2, -0.5);
      part(new THREE.BoxGeometry(4.4, 0.18, 0.18), rustB, -0.5, -0.1, -0.85);
    } else if (kind === 'hulk') {
      part(new THREE.CylinderGeometry(1.5, 1.6, 4.6, 14, 1, true), rustA, 0, 0, 0, 0, 0, Math.PI / 2);
      part(new THREE.CylinderGeometry(1.0, 1.5, 1.4, 14, 1, true), rustB, 2.9, 0, 0, 0, 0, Math.PI / 2);
      part(deformed(rand, 1.4, 1), rustB, -2.3, 0.2, 0);
      part(new THREE.TorusGeometry(1.6, 0.18, 6, 18), rustB, -0.8, 0, 0, 0, Math.PI / 2, 0);
      part(new THREE.BoxGeometry(1.2, 0.1, 2.4), cells, 0.6, 1.6, 0, 0.3, 0, 0.2);
    } else {
      part(new THREE.CapsuleGeometry(0.9, 1.4, 6, 14), tankPaint, 0, 0, 0, 0, 0, Math.PI / 2);
      part(new THREE.CylinderGeometry(0.92, 0.92, 0.4, 14), warnPaint, 0, 0, 0, 0, 0, Math.PI / 2);
      part(new THREE.CylinderGeometry(0.2, 0.3, 0.5, 8), rustB, 1.6, 0, 0, 0, 0, Math.PI / 2);
    }
    return g;
  };
  const kinds: Kind[] = ['scrap', 'panel', 'hulk', 'tank'];
  for (const kind of kinds) variants.set(kind, [make(kind), make(kind), make(kind)]);

  const pieces: Piece[] = [];
  const scratch = new THREE.Vector3();
  const toward = new THREE.Vector3();
  const quat = new THREE.Quaternion();

  const remove = (p: Piece): void => {
    p.alive = false;
    scene.remove(p.mesh);
  };

  const debris: Debris = {
    pieces,
    get alive() { return pieces.length; },
    spawn(kind, pos, vel) {
      const list = variants.get(kind);
      if (!list) return;
      const mesh = list[Math.floor(rand() * list.length)].clone();
      const heatMaterial = new THREE.SpriteMaterial({ map: glow, color: 0xff7a2a, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0 });
      const heat = new THREE.Sprite(heatMaterial);
      heat.scale.setScalar(RADIUS[kind] * 3.2);
      mesh.add(heat);
      mesh.position.copy(pos);
      mesh.rotation.set(rand() * 6, rand() * 6, rand() * 6);
      scene.add(mesh);
      pieces.push({
        kind, mesh, heat, heatMaterial,
        pos: pos.clone(), vel: vel.clone(),
        axis: new THREE.Vector3(rand() - 0.5, rand() - 0.5, rand() - 0.5).normalize(),
        spin: kind === 'panel' ? 1.4 + rand() : kind === 'hulk' ? 0.25 + rand() * 0.2 : 0.5 + rand() * 1.2,
        mass: MASS[kind], radius: RADIUS[kind],
        alive: true, held: false, handled: false, slung: -1, slungFrom: 0,
        ventIn: 2 + rand() * 3, warned: false,
      });
    },
    target(origin, dir, range) {
      let best: Piece | null = null;
      let bestScore = Infinity;
      for (const p of pieces) {
        scratch.copy(p.pos).sub(origin);
        const along = scratch.dot(dir);
        if (along < 2 || along > range + p.radius) continue;
        const off = Math.sqrt(Math.max(0, scratch.lengthSq() - along * along));
        // A cone that widens with distance, plus the piece's own size.
        const allow = p.radius + 1.2 + along * 0.2;
        if (off > allow) continue;
        const score = off / allow + along / range * 0.5;
        if (score < bestScore) { bestScore = score; best = p; }
      }
      return best;
    },
    update(dt, tug, events) {
      for (const p of pieces) {
        if (!p.alive) continue;
        // Tanks vent and lurch.
        if (p.kind === 'tank') {
          p.ventIn -= dt;
          if (p.ventIn <= 0) {
            p.ventIn = 2.2 + Math.random() * 2.5;
            toward.set(Math.random() - 0.5, (Math.random() - 0.5) * 0.5, Math.random() - 0.5).normalize();
            p.vel.addScaledVector(toward, p.held ? 3 : 2.4);
            for (let i = 0; i < 26; i += 1) {
              particles.emit({
                x: p.pos.x, y: p.pos.y, z: p.pos.z,
                vx: -toward.x * (6 + Math.random() * 6) + (Math.random() - 0.5) * 2, vy: -toward.y * (6 + Math.random() * 6) + (Math.random() - 0.5) * 2, vz: -toward.z * (6 + Math.random() * 6) + (Math.random() - 0.5) * 2,
                life: 0.6 + Math.random() * 0.5, size: 0.9, r: 0.9, g: 0.95, b: 1.0, drag: 1.5,
              });
            }
            events.vented(p);
          }
        }
        // The furnace's well.
        toward.copy(FURNACE).sub(p.pos);
        const d = toward.length();
        if (d < FURNACE_WELL) {
          const pull = 9 * (1 - d / FURNACE_WELL) + 1.5;
          p.vel.addScaledVector(toward.multiplyScalar(1 / Math.max(d, 0.001)), pull * dt);
          p.heatMaterial.opacity = Math.min(1, (1 - d / FURNACE_WELL) * 1.5);
          if (Math.random() < dt * 20 * (1 - d / FURNACE_WELL)) {
            particles.emit({ x: p.pos.x, y: p.pos.y, z: p.pos.z, vx: (Math.random() - 0.5) * 2, vy: (Math.random() - 0.5) * 2, vz: (Math.random() - 0.5) * 2, life: 0.8, size: 0.6, r: 2.2, g: 0.8, b: 0.2, drag: 0.5 });
          }
        } else {
          p.heatMaterial.opacity = 0;
        }
        if (d < FURNACE_CAPTURE + p.radius * 0.3) {
          events.burned(p);
          remove(p);
          continue;
        }
        p.pos.addScaledVector(p.vel, dt);
        if (p.slung >= 0) p.slung += dt;
        quat.setFromAxisAngle(p.axis, p.spin * dt);
        p.mesh.quaternion.premultiply(quat);
        p.mesh.position.copy(p.pos);
        // The station.
        const ds = p.pos.length();
        if (ds < STATION_RADIUS + p.radius * 0.6) {
          events.stationHit(p);
          remove(p);
          continue;
        }
        // The tug: pieces it is not holding knock it about.
        if (!p.held) {
          scratch.copy(p.pos).sub(tug.pos);
          const dt2 = scratch.length();
          const reach = p.radius + tug.radius;
          if (dt2 < reach && dt2 > 0.001) {
            scratch.multiplyScalar(1 / dt2);
            const closing = toward.copy(tug.vel).sub(p.vel).dot(scratch);
            if (closing > 0) {
              const total = p.mass + tug.mass;
              const j = (1.6 * closing) / total;
              p.vel.addScaledVector(scratch, j * tug.mass);
              tug.vel.addScaledVector(scratch, -j * p.mass);
              p.handled = true;
              events.bump(p, closing);
            }
            p.pos.addScaledVector(scratch, reach - dt2);
          }
        }
        // Out of the working space: gone.
        if (ds > ARENA + 50 || p.pos.z < -90) {
          if (p.handled) events.flungClear(p);
          remove(p);
        }
      }
      // Pieces knock into each other a little.
      for (let i = 0; i < pieces.length; i += 1) {
        const a = pieces[i];
        if (!a.alive) continue;
        for (let k = i + 1; k < pieces.length; k += 1) {
          const b = pieces[k];
          if (!b.alive) continue;
          scratch.copy(b.pos).sub(a.pos);
          const dd = scratch.length();
          const reach = a.radius + b.radius;
          if (dd >= reach || dd < 0.001) continue;
          scratch.multiplyScalar(1 / dd);
          const closing = toward.copy(a.vel).sub(b.vel).dot(scratch);
          if (closing > 0) {
            const j = (1.5 * closing) / (a.mass + b.mass);
            a.vel.addScaledVector(scratch, -j * b.mass);
            b.vel.addScaledVector(scratch, j * a.mass);
          }
          a.pos.addScaledVector(scratch, -(reach - dd) * 0.5);
          b.pos.addScaledVector(scratch, (reach - dd) * 0.5);
        }
      }
      let w = 0;
      for (let i = 0; i < pieces.length; i += 1) if (pieces[i].alive) pieces[w++] = pieces[i];
      pieces.length = w;
    },
    drift(dt) {
      for (const p of pieces) {
        quat.setFromAxisAngle(p.axis, p.spin * dt);
        p.mesh.quaternion.premultiply(quat);
      }
    },
    clear() {
      for (const p of pieces) scene.remove(p.mesh);
      pieces.length = 0;
    },
  };
  return debris;
}

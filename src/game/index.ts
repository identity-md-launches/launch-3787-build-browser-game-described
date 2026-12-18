// TOW: pilot a tug in low orbit, grapple tumbling debris and sling it into
// the furnace satellite before it hits the station. Burn enough to clear the
// supply lane and the supply ship comes in. Three hits and the station is lost.
//
// Three systems feed each other. Burning debris refuels the tug and charges
// the furnace flare. A whip sling (throwing while the tether is near its limit)
// flies faster and scores more, but risks a snap. Ion mines cannot be towed:
// they are cleared by throwing debris into them, by the flare, or by luring
// them into the furnace, and their blasts scatter everything nearby.
// The run: a single piece teaches the grapple, the storm builds in fronts,
// the heart of the storm breaks at three quarters, then the supply ship docks.
//
// This file is the rules of the run. The place is in world.ts, the tug in
// tug.ts, the junk in debris.ts, how the storm builds in storm.ts, sound in
// audio.ts, textures in textures.ts and the HUD drawing in overlay.ts.
//
// The game has no items: items.json is an empty list and every player has
// everything the game offers.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import type { Game, GameDefinition, InputState, Kit, RunOptions } from '../platform/kit/types';
import { createSound } from './audio';
import { BLAST_RADIUS, createDebris, type DebrisEvents, type Piece, type TugBody } from './debris';
import { clearOverlay, drawOverlay, type Marker } from './overlay';
import { createParticles } from './particles';
import { createStorm, type StormRules } from './storm';
import { buildTug } from './tug';
import { ARENA, buildWorld, FURNACE, STATION_RADIUS } from './world';

const THRUST = 15;
const BOOST_THRUST = 26;
const BOOST_TIME = 0.9;
const BOOST_COST = 0.07;
const DRAG = 0.45;
const MAX_SPEED = 34;
const TUG_MASS = 2;
const GRAB_RANGE = 40;
const TETHER_K = 14;
const TETHER_DAMP = 4;
const TETHER_LIMIT = 32;
const SLING_SPEED = 22;
const SLING_COST = 0.04;
const MAX_HITS = 3;
const DOCK_RANGE = 16;
const START = new THREE.Vector3(0, 4, 30);
const WHIP_TENSION = 0.72;
const WHIP_BOOST = 1.55;
const FLARE_TARGETS = 3;
const FLARE_REACH = 80;
const LESSON_LIMIT = 16;

type LevelId = 'standard' | 'calm' | 'severe';
interface Level {
  name: string;
  pace: number;
  quota: number;
  /** Flare charge per unit of mass burned. */
  charge: number;
  storm: StormRules;
}
const LEVELS: Record<LevelId, Level> = {
  calm: { name: 'Calm', pace: 0.8, quota: 20, charge: 0.2, storm: { pace: 0.8, mineAt: 110, mineGap: 50, cap: 14 } },
  standard: { name: 'Rough', pace: 1, quota: 24, charge: 0.15, storm: { pace: 1, mineAt: 75, mineGap: 38, cap: 18 } },
  severe: { name: 'Wild', pace: 1.25, quota: 30, charge: 0.13, storm: { pace: 1.25, mineAt: 45, mineGap: 26, cap: 22 } },
};
const levelOf = (id: string | undefined): LevelId => (id === 'calm' ? 'calm' : id === 'severe' || id === 'hard' ? 'severe' : 'standard');

const UP = new THREE.Vector3(0, 1, 0);
/** Where the station's wounds open, one per hit: the habitat ring, a solar wing root, the dish mast. */
const DAMAGE_AT = [new THREE.Vector3(4.6, 4.8, 1), new THREE.Vector3(-8.5, 0.3, -3), new THREE.Vector3(0.4, 6, -5)];

type Phase = 'play' | 'outro' | 'over';
type Lesson = 'grab' | 'deliver' | 'done';
interface Beam { mesh: THREE.Mesh; material: THREE.MeshBasicMaterial; life: number }

function setup(kit: Kit): Game {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(62, 16 / 9, 0.1, 5000);
  kit.renderer.toneMappingExposure = 1.0;
  kit.renderer.shadowMap.enabled = kit.quality !== 'low';

  const world = buildWorld(kit, scene);
  const particles = createParticles(kit.quality === 'low' ? 900 : 2400);
  /** How much ambient particle work the quality setting allows. */
  const detail = kit.quality === 'low' ? 0.4 : kit.quality === 'medium' ? 0.75 : 1;
  scene.add(particles.points);
  const debris = createDebris(kit, scene, particles);
  const storm = createStorm(debris);
  const sound = createSound(kit);
  const tug = buildTug(kit);
  scene.add(tug.group);

  // The tether: a glowing cable from the claw to whatever it holds.
  const cableMaterial = new THREE.MeshBasicMaterial({ color: 0x8fe3ff });
  const cable = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 1, 6, 1).translate(0, 0.5, 0), cableMaterial);
  cable.visible = false;
  scene.add(cable);

  // One moving light for blasts, flares and whip throws, so the scene itself lights up on each.
  const burstLight = new THREE.PointLight(0xffa060, 0, 70, 1.6);
  scene.add(burstLight);
  let burstPower = 0;
  const lightUp = (at: THREE.Vector3, color: number, power: number): void => {
    burstLight.position.copy(at);
    burstLight.color.setHex(color);
    burstPower = Math.max(burstPower * 0.5, power);
  };

  // Flare beams: white-hot lances from the furnace to whatever it burns.
  const beamGeometry = new THREE.CylinderGeometry(0.45, 0.45, 1, 8, 1, true).translate(0, 0.5, 0);
  const beams: Beam[] = [];
  for (let i = 0; i < FLARE_TARGETS; i += 1) {
    const material = new THREE.MeshBasicMaterial({ color: new THREE.Color(3, 1.5, 0.5), transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false });
    const mesh = new THREE.Mesh(beamGeometry, material);
    mesh.visible = false;
    scene.add(mesh);
    beams.push({ mesh, material, life: 0 });
  }

  // ---- the run -------------------------------------------------------------
  const body: TugBody = { pos: START.clone(), vel: new THREE.Vector3(), radius: 1.6, mass: TUG_MASS };
  const forward = new THREE.Vector3();
  const right = new THREE.Vector3();
  const aim = new THREE.Vector3();
  const clawAt = new THREE.Vector3();
  const scratch = new THREE.Vector3();
  const along = new THREE.Vector3();
  const camAt = new THREE.Vector3();
  const lookAt = new THREE.Vector3();
  const viewSize = new THREE.Vector2();
  const cableQuat = new THREE.Quaternion();

  let yaw = 0;
  let pitch = -0.08;
  let tugYaw = 0;
  let tugPitch = 0;
  let roll = 0;
  let shake = 0;

  let phase: Phase = 'over';
  let started = false;
  let pace = 1;
  let quota = 25;
  let level: Level = LEVELS.standard;
  let levelId: LevelId = 'standard';
  let time = 0;
  let clock = 0;
  let score = 0;
  let progress = 0;
  let hits = 0;
  let hitFlash = 0;
  let fuel = 1;
  let boostTime = 0;
  let held: Piece | null = null;
  let rest = 10;
  let tension = 0;
  let strain = 0;
  let grabCool = 0;
  let cableOut = 0;
  let missTime = 0;
  let burned = 0;
  let longThrows = 0;
  let snaps = 0;
  let outro = 0;
  let thrustNow = 0;
  let dockSaid = false;
  let emptySaid = false;
  let alarmSaidAt = -10;
  let touchedOnce = false;
  let candidate: Piece | null = null;
  let lesson: Lesson = 'grab';
  let lessonPiece: Piece | null = null;
  let lessonTime = 0;
  let charge = 0;
  let flash = 0;
  let surge = 0;
  let whips = 0;
  let minesCleared = 0;
  let flares = 0;
  let zapSaid = false;
  let mineSaid = false;
  let whipSaid = false;
  let flareSaidAt = -10;
  let grabs = 0;
  let lastDevice: InputState['device'] = 'keyboard';

  const hint = (input: InputState, action: 'grab' | 'sling' | 'reel' | 'boost'): string => {
    if (input.device === 'touch') return action === 'grab' ? 'tap Grapple' : action === 'sling' ? 'tap Sling' : action === 'reel' ? 'hold Reel' : 'tap Boost';
    if (input.device === 'gamepad') return action === 'grab' ? 'pull the right trigger' : action === 'sling' ? 'pull the left trigger' : action === 'reel' ? 'hold A' : 'press B';
    return action === 'grab' ? 'click or press F' : action === 'sling' ? 'right-click or press G' : action === 'reel' ? 'hold Space' : 'press Shift';
  };
  const flareHint = (): string => (lastDevice === 'touch' ? 'tap Flare' : lastDevice === 'gamepad' ? 'press X' : 'press E');
  const bestKey = (): string => (levelId === 'standard' ? 'best' : levelId === 'severe' ? 'bestHard' : 'bestCalm');
  const clock2 = (s: number): string => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

  const release = (): void => {
    if (!held) return;
    held.held = false;
    held.slung = 0;
    held.slungFrom = held.pos.distanceTo(FURNACE);
    held = null;
    strain = 0;
    tension = 0;
  };

  /** The lesson's piece: one slow scrap right in front of the tug. */
  const spawnLesson = (): void => {
    forward.set(-Math.sin(yaw), 0, -Math.cos(yaw));
    scratch.copy(body.pos).addScaledVector(forward, 20).add(new THREE.Vector3(0, 1, 0));
    along.set(Math.cos(yaw), 0, -Math.sin(yaw)).multiplyScalar(0.35);
    debris.spawn('scrap', scratch, along);
    lessonPiece = debris.pieces[debris.pieces.length - 1] ?? null;
  };

  const addCharge = (amount: number): void => {
    if (charge >= 1) return;
    charge = Math.min(1, charge + amount);
    if (charge >= 1) {
      sound.play('charged');
      world.furnaceFlare();
      if (flares === 0) kit.hud.say(`Furnace flare ready. ${flareHint()} to burn up to three threats near the station.`, 5);
      else kit.hud.say(`Flare ready: ${flareHint()}.`, 2.5);
    }
  };

  /** The flare: the furnace lances the threats closest to the station, mines near the tug included. */
  const fireFlare = (): void => {
    if (charge < 1) {
      sound.play('empty');
      if (time - flareSaidAt > 6) { flareSaidAt = time; kit.hud.say(`Flare ${Math.round(charge * 100)}% charged. Burn debris to fill it.`, 2.5); }
      return;
    }
    const picks: Array<{ p: Piece; d: number }> = [];
    for (const p of debris.pieces) {
      if (p.held || !p.alive) continue;
      const toStation = p.pos.length();
      const toTug = p.pos.distanceTo(body.pos);
      const inbound = p.vel.dot(p.pos) < 0;
      if (toStation < FLARE_REACH && (inbound || p.kind === 'mine')) picks.push({ p, d: toStation });
      else if (p.kind === 'mine' && toTug < 40) picks.push({ p, d: toTug + 20 });
    }
    if (picks.length === 0) {
      sound.play('miss');
      kit.hud.say('Nothing near the station to flare. The charge is kept.', 2.5);
      return;
    }
    picks.sort((a, b) => a.d - b.d);
    charge = 0;
    flares += 1;
    flash = 1;
    shakeBy(0.35);
    sound.play('flare');
    world.furnaceFlare();
    lightUp(FURNACE, 0xffa050, 900);
    particles.burst(FURNACE.x, FURNACE.y, FURNACE.z, 120, 18, 1.2, 1.8, 3, 1.4, 0.5);
    let n = 0;
    for (const { p } of picks) {
      if (n >= FLARE_TARGETS) break;
      const beam = beams[n];
      along.copy(p.pos).sub(FURNACE);
      const len = along.length();
      beam.mesh.position.copy(FURNACE);
      beam.mesh.quaternion.setFromUnitVectors(UP, along.normalize());
      beam.mesh.scale.set(1, len, 1);
      beam.life = 1;
      beam.mesh.visible = true;
      particles.burst(p.pos.x, p.pos.y, p.pos.z, 70, 12, 0.9, 1.3, 3, 1.3, 0.4);
      if (p.kind === 'mine') minesCleared += 1;
      score += Math.round(40 * level.pace);
      debris.destroy(p);
      n += 1;
    }
    kit.hud.say(n === 1 ? 'Flare! One threat vaporised.' : `Flare! ${n} threats vaporised.`, 2.2);
  };

  const shakeBy = (amount: number): void => { if (!kit.reducedMotion) shake = Math.max(shake, amount); };

  const events: DebrisEvents = {
    stationHit(p) {
      if (held === p) { held = null; tension = 0; strain = 0; }
      particles.burst(p.pos.x, p.pos.y, p.pos.z, 120, 16, 1.6, 1.4, 2.6, 1.2, 0.4);
      particles.burst(p.pos.x, p.pos.y, p.pos.z, 40, 6, 3, 2.4, 0.4, 0.4, 0.45);
      sound.play('impact');
      if (phase !== 'play') return;
      if (p === lessonPiece) lessonPiece = null;
      hits += 1;
      hitFlash = 1;
      world.stationHit(hits);
      shakeBy(0.9);
      const left = MAX_HITS - hits;
      if (left > 0) kit.hud.say(`${p.kind === 'mine' ? 'A mine reached the station.' : 'The station is hit.'} ${left === 1 ? 'One more and it is lost.' : `It can take ${left} more.`}`, 4);
    },
    burned(p) {
      if (held === p) { held = null; tension = 0; strain = 0; }
      world.furnaceFlare();
      particles.burst(FURNACE.x, FURNACE.y, FURNACE.z, 90, 14, 1.4, 1.6, 2.8, 1.1, 0.3);
      sound.play('burn');
      if (phase !== 'play') return;
      burned += 1;
      const gain = Math.min(1 - fuel, 0.1 * p.mass + 0.04);
      fuel += gain;
      let points = Math.round(100 * p.mass * pace);
      let note = '';
      if (p.slung >= 0 && p.slungFrom > 20) {
        points += Math.round(80 * pace);
        longThrows += 1;
        note = 'Long throw! ';
      }
      if (p.whip) {
        points = Math.round(points * 1.6);
        note = `Whip ${note === '' ? 'throw' : 'long throw'}! `;
      }
      score += points;
      addCharge(level.charge * p.mass * (p.whip ? 1.5 : 1));
      if (lesson !== 'done') {
        lesson = 'done';
        lessonPiece = null;
        storm.arm();
        kit.hud.say(`Burned, and the tug took on fuel. The storm is here: keep its debris off the station.`, 5);
        return;
      }
      const left = quota - burned;
      if (left <= 0) {
        phase = 'outro';
        outro = 0;
        progress = 1;
        sound.play('win');
        kit.hud.say('The lane is clear. The supply ship is coming in.', 5);
      } else {
        kit.hud.say(`${note}Burned. ${left} to go.`, 2.2);
      }
    },
    flungClear(p) {
      if (phase !== 'play') return;
      score += Math.round(15 * p.mass * pace);
    },
    vented(p) {
      if (p.pos.distanceTo(body.pos) < 45) sound.play('vent');
    },
    mineBlast(p, cause) {
      sound.play('blast');
      lightUp(p.pos, 0xff50d8, 1200);
      if (p.pos.distanceTo(camera.position) < 90) flash = Math.max(flash, 0.8);
      shakeBy(Math.max(0.15, 0.9 - p.pos.distanceTo(body.pos) / 60));
      const near = p.pos.distanceTo(body.pos);
      if (near < BLAST_RADIUS + 2 || cause === 'tug') {
        // The blast throws the tug and its ion pulse drains fuel and shorts the tether.
        scratch.copy(body.pos).sub(p.pos);
        if (scratch.lengthSq() < 0.01) scratch.set(0, 1, 0);
        body.vel.addScaledVector(scratch.normalize(), 16);
        fuel = Math.max(0, fuel - (cause === 'tug' ? 0.2 : 0.08));
        if (held) { release(); sound.play('snap'); }
        grabCool = Math.max(grabCool, 1);
        hitFlash = Math.max(hitFlash, 0.5);
      }
      if (phase !== 'play') return;
      if (cause === 'tug') {
        kit.hud.say('Ion blast! It drained fuel. Throw debris into mines instead of touching them.', 4);
      } else {
        minesCleared += 1;
        score += Math.round(150 * pace);
        kit.hud.say(cause === 'chain' ? 'Chain blast! Another mine went up.' : cause === 'furnace' ? 'The furnace swallowed a mine.' : 'Mine cleared!', 2.2);
      }
    },
    bump(p, strength) {
      sound.play('bump');
      shakeBy(Math.min(0.5, strength * 0.05));
      fuel = Math.max(0, fuel - Math.min(0.04, strength * 0.004 * p.mass));
      particles.burst((p.pos.x + body.pos.x) / 2, (p.pos.y + body.pos.y) / 2, (p.pos.z + body.pos.z) / 2, 18, 6, 0.5, 0.4, 2.4, 1.8, 1.0);
    },
  };

  // ---- the camera: behind and above the tug, looking where the player aims ----
  const placeCamera = (dt: number, snap: boolean): void => {
    forward.set(-Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), -Math.cos(yaw) * Math.cos(pitch));
    camAt.copy(body.pos).addScaledVector(forward, -11).addScaledVector(UP, 3.4);
    // Keep the camera out of the station.
    const d = camAt.length();
    if (d < STATION_RADIUS + 3) camAt.multiplyScalar((STATION_RADIUS + 3) / Math.max(d, 0.001));
    if (snap) camera.position.copy(camAt);
    else camera.position.lerp(camAt, 1 - Math.exp(-dt * 9));
    lookAt.copy(body.pos).addScaledVector(forward, 14).addScaledVector(UP, 1.2);
    if (shake > 0.001) {
      camera.position.x += (Math.random() - 0.5) * shake;
      camera.position.y += (Math.random() - 0.5) * shake;
      shake *= Math.max(0, 1 - dt * 6);
    }
    camera.lookAt(lookAt);
  };

  /** Everything that moves whether or not a run is being played. */
  const animate = (dt: number, boosting: boolean): void => {
    clock += dt;
    // The tug turns toward where the player aims, and leans into turns.
    let dy = yaw - tugYaw;
    while (dy > Math.PI) dy -= Math.PI * 2;
    while (dy < -Math.PI) dy += Math.PI * 2;
    tugYaw += dy * Math.min(1, dt * 7);
    tugPitch += (pitch - tugPitch) * Math.min(1, dt * 7);
    roll += (-dy * 1.2 - roll) * Math.min(1, dt * 5);
    tug.group.position.copy(body.pos);
    tug.group.rotation.set(tugPitch, tugYaw, roll, 'YXZ');
    tug.update(dt, clock, thrustNow, boosting, held !== null, fuel <= 0);
    tug.group.updateMatrixWorld(true);
    tug.claw.getWorldPosition(clawAt);
    // Exhaust.
    if (thrustNow > 0.05 && fuel > 0) {
      scratch.set(0, 0, 2.6).applyQuaternion(tug.group.quaternion).add(body.pos);
      along.set(0, 0, 1).applyQuaternion(tug.group.quaternion);
      const n = boosting ? 4 : 1 + Math.floor(thrustNow * 2);
      for (let i = 0; i < n; i += 1) {
        particles.emit({
          x: scratch.x, y: scratch.y, z: scratch.z,
          vx: along.x * 14 + body.vel.x + (Math.random() - 0.5) * 2, vy: along.y * 14 + body.vel.y + (Math.random() - 0.5) * 2, vz: along.z * 14 + body.vel.z + (Math.random() - 0.5) * 2,
          life: 0.35 + Math.random() * 0.2, size: boosting ? 0.45 : 0.25, r: boosting ? 1.4 : 0.35, g: boosting ? 0.9 : 0.7, b: boosting ? 0.4 : 1.3, drag: 2,
        });
      }
    }
    // The cable.
    cableOut = Math.min(1, cableOut + dt * 9);
    let cableEnd: THREE.Vector3 | null = null;
    if (held) cableEnd = held.pos;
    else if (missTime > 0) {
      missTime -= dt;
      scratch.copy(clawAt).addScaledVector(aim, GRAB_RANGE * Math.sin(Math.min(1, missTime / 0.35) * Math.PI));
      cableEnd = scratch;
    }
    if (cableEnd) {
      along.copy(cableEnd).sub(clawAt);
      const len = along.length() * (held ? cableOut : 1);
      cable.visible = len > 0.1;
      cable.position.copy(clawAt);
      cableQuat.setFromUnitVectors(UP, along.normalize());
      cable.quaternion.copy(cableQuat);
      cable.scale.set(1 + tension * 0.6, len, 1 + tension * 0.6);
      const t = Math.min(1, tension);
      cableMaterial.color.setRGB(0.55 + t * 1.6, 0.9 - t * 0.5, 1.0 - t * 0.8);
    } else {
      cable.visible = false;
    }
    // Each hit the station has taken bleeds sparks and vapour; the furnace sheds embers.
    for (let h = 0; h < Math.min(hits, DAMAGE_AT.length); h += 1) {
      const at = DAMAGE_AT[h];
      if (Math.random() < dt * 16 * detail) {
        particles.emit({
          x: at.x, y: at.y, z: at.z,
          vx: at.x * 0.4 + (Math.random() - 0.5) * 3, vy: at.y * 0.4 + (Math.random() - 0.5) * 3, vz: at.z * 0.4 + (Math.random() - 0.5) * 3,
          life: 0.4 + Math.random() * 0.5, size: 0.22, r: 2.6, g: 1.4, b: 0.4, drag: 0.5,
        });
      }
      if (Math.random() < dt * 8 * detail) {
        particles.emit({
          x: at.x, y: at.y, z: at.z,
          vx: at.x * 0.25 + (Math.random() - 0.5), vy: at.y * 0.25 + (Math.random() - 0.5), vz: at.z * 0.25 + (Math.random() - 0.5),
          life: 1.6 + Math.random(), size: 1.3, r: 0.22, g: 0.24, b: 0.28, drag: 0.6,
        });
      }
    }
    if (Math.random() < dt * 22 * detail) {
      scratch.set(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).normalize();
      particles.emit({
        x: FURNACE.x + scratch.x * 3.4, y: FURNACE.y + scratch.y * 3.4, z: FURNACE.z + scratch.z * 3.4,
        vx: scratch.x * 2.5, vy: scratch.y * 2.5 + 0.8, vz: scratch.z * 2.5,
        life: 1.2 + Math.random() * 1.4, size: 0.3, r: 2.4, g: 0.9, b: 0.2, drag: 0.3,
      });
    }
    hitFlash = Math.max(0, hitFlash - dt * 1.5);
    burstPower *= Math.exp(-dt * 5);
    burstLight.intensity = burstPower < 1 ? 0 : burstPower;
    world.update(dt, clock, body.pos);
    kit.renderer.getDrawingBufferSize(viewSize);
    particles.update(dt, viewSize.y, camera.fov);
  };

  // ---- drawing, with bloom on everything bright ------------------------------
  let composer: EffectComposer | null = null;
  const sized = new THREE.Vector2();
  let composedAt = '';
  const render = (renderer: THREE.WebGLRenderer): void => {
    if (kit.quality === 'low') { renderer.render(scene, camera); return; }
    renderer.getDrawingBufferSize(sized);
    if (!composer) {
      const target = new THREE.WebGLRenderTarget(sized.x, sized.y, { type: THREE.HalfFloatType, samples: kit.quality === 'high' ? 4 : 0 });
      composer = new EffectComposer(renderer, target);
      composer.addPass(new RenderPass(scene, camera));
      composer.addPass(new UnrealBloomPass(new THREE.Vector2(sized.x / 2, sized.y / 2), 0.6, 0.6, 0.85));
      composer.addPass(new OutputPass());
    }
    const key = `${sized.x}x${sized.y}`;
    if (key !== composedAt) { composedAt = key; composer.setSize(sized.x, sized.y); }
    composer.render();
  };

  const finish = (won: boolean): void => {
    phase = 'over';
    release();
    kit.hud.crosshair(false);
    const best = Number(kit.store.get(bestKey())) || 0;
    kit.store.set(bestKey(), Math.max(best, Math.floor(score)));
    const results = [
      { label: 'Time', value: clock2(time) },
      { label: 'Debris burned', value: `${burned} of ${quota}` },
      { label: 'Station hits', value: `${hits} of ${MAX_HITS}` },
      { label: 'Whip throws', value: String(whips) },
      { label: 'Mines cleared', value: String(minesCleared) },
      { label: 'Flares fired', value: String(flares) },
    ];
    if (won) {
      kit.end({ won: true, title: 'Lane clear', reason: 'The furnace ate the storm and the supply ship docked safely.', results });
    } else {
      kit.end({ won: false, title: 'Station lost', reason: `Three hits broke the station with ${quota - burned} pieces still between it and the supply ship (${level.name} storm).`, results });
    }
  };

  const game: Game = {
    scene,
    camera,
    render,
    start(options: RunOptions) {
      levelId = levelOf(options.difficulty);
      level = LEVELS[levelId];
      pace = level.pace;
      quota = level.quota;
      body.pos.copy(START);
      body.vel.set(0, 0, 0);
      // Facing the storm, with the station at your back.
      yaw = Math.PI; pitch = -0.08; tugYaw = Math.PI; tugPitch = 0; roll = 0; shake = 0;
      time = 0; score = 0; progress = 0; hits = 0; hitFlash = 0; fuel = 1; boostTime = 0;
      held = null; rest = 10; tension = 0; strain = 0; grabCool = 0; cableOut = 0; missTime = 0;
      burned = 0; longThrows = 0; snaps = 0; outro = 0; thrustNow = 0;
      dockSaid = false; emptySaid = false; alarmSaidAt = -10; touchedOnce = false; candidate = null;
      lesson = 'grab'; lessonTime = 0; charge = 0; flash = 0; surge = 0; whips = 0; minesCleared = 0; flares = 0;
      zapSaid = false; mineSaid = false; whipSaid = false; flareSaidAt = -10; grabs = 0;
      for (const b of beams) { b.life = 0; b.mesh.visible = false; }
      burstPower = 0;
      phase = 'play';
      started = true;
      debris.clear();
      particles.clear();
      world.reset();
      storm.reset(level.storm);
      kit.hud.crosshair(true);
      placeCamera(0, true);
      spawnLesson();
      const best = Number(kit.store.get(bestKey())) || 0;
      kit.hud.say(`A piece of scrap is drifting in ahead. Put the crosshair on it.${best > 0 ? ` Best on ${level.name}: ${best}.` : ''}`, 6);
    },
    update(dt: number, input: InputState) {
      time += dt;
      grabCool = Math.max(0, grabCool - dt);
      lastDevice = input.device;
      flash = Math.max(0, flash - dt * 2.2);

      // The opening lesson: one piece, no storm, until it burns or time runs out.
      if (lesson !== 'done') {
        lessonTime += dt;
        if (lessonPiece && !lessonPiece.alive) lessonPiece = null;
        if (!lessonPiece && held === null) { spawnLesson(); lesson = 'grab'; }
        if (lessonTime > LESSON_LIMIT && !storm.armed) {
          storm.arm();
          kit.hud.say('The storm will not wait. Debris is coming in.', 3);
        }
      }
      // Look.
      yaw -= input.look.x;
      pitch = Math.max(-1.2, Math.min(1.2, pitch + input.look.y));
      forward.set(-Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), -Math.cos(yaw) * Math.cos(pitch));
      right.set(Math.cos(yaw), 0, -Math.sin(yaw));

      // Thrust, with fuel.
      const mx = input.move.x;
      const my = input.move.y;
      const push = Math.min(1, Math.hypot(mx, my));
      const loaded = held ? held.mass : 0;
      thrustNow = push;
      let power = THRUST;
      if (fuel <= 0) {
        power *= 0.2;
        if (!emptySaid && push > 0.2) { emptySaid = true; sound.play('empty'); kit.hud.say('Out of fuel. Burn debris or drift back to the station to refuel.', 4); }
      } else {
        fuel = Math.max(0, fuel - push * 0.0085 * (1 + loaded * 0.12) * dt);
      }
      if (fuel > 0.1) emptySaid = false;
      scratch.set(0, 0, 0).addScaledVector(forward, my).addScaledVector(right, mx);
      if (scratch.lengthSq() > 1) scratch.normalize();
      body.vel.addScaledVector(scratch, power * dt);

      // Boost.
      if (input.pressed('dash')) {
        if (fuel >= BOOST_COST && boostTime <= 0) {
          fuel -= BOOST_COST;
          boostTime = BOOST_TIME;
          body.vel.addScaledVector(forward, 8);
          sound.play('boost');
          shakeBy(0.25);
        } else {
          sound.play('empty');
        }
      }
      const boosting = boostTime > 0;
      if (boosting) {
        boostTime -= dt;
        body.vel.addScaledVector(forward, BOOST_THRUST * dt);
        thrustNow = 1;
      }
      body.vel.multiplyScalar(Math.exp(-DRAG * dt));
      if (body.vel.length() > MAX_SPEED) body.vel.setLength(MAX_SPEED);

      // Refuel by the station.
      const fromStation = body.pos.length();
      if (fromStation < DOCK_RANGE && phase === 'play') {
        if (fuel < 1) {
          fuel = Math.min(1, fuel + 0.05 * dt);
          if (!dockSaid) { dockSaid = true; sound.play('refuel'); kit.hud.say('Topping up fuel at the station.', 2.5); }
        }
      } else if (fromStation > DOCK_RANGE + 6) dockSaid = false;

      // The tether.
      camera.getWorldDirection(aim);
      candidate = held ? null : debris.target(camera.position, aim, GRAB_RANGE + 12);
      if (candidate && candidate.pos.distanceTo(body.pos) > GRAB_RANGE) candidate = null;
      if (input.pressed('primary')) {
        if (held) {
          release();
          sound.play('release');
        } else if (grabCool > 0) {
          sound.play('miss');
        } else if (candidate && candidate.kind === 'mine') {
          // Ion mines short the tether: a jolt, a fuel drain and a pause before the claw works again.
          const m = candidate;
          sound.play('fire');
          sound.play('zap');
          missTime = 0.35;
          grabCool = 1.2;
          fuel = Math.max(0, fuel - 0.06);
          shakeBy(0.3);
          hitFlash = Math.max(hitFlash, 0.3);
          particles.burst(m.pos.x, m.pos.y, m.pos.z, 40, 10, 0.4, 0.5, 2.4, 0.5, 2.2);
          particles.burst(clawAt.x, clawAt.y, clawAt.z, 20, 6, 0.3, 0.4, 2.4, 0.5, 2.2);
          if (!zapSaid) { zapSaid = true; kit.hud.say('The mine shorted the tether. Clear mines by slinging debris into them.', 4.5); }
        } else if (candidate) {
          held = candidate;
          grabs += 1;
          if (lesson === 'grab' && held === lessonPiece) lesson = 'deliver';
          held.held = true;
          held.handled = true;
          held.slung = -1;
          rest = Math.max(5, Math.min(16, held.pos.distanceTo(clawAt)));
          cableOut = 0;
          strain = 0;
          sound.play('fire');
          sound.play('latch');
          particles.burst(held.pos.x, held.pos.y, held.pos.z, 20, 5, 0.4, 0.4, 0.8, 1.8, 2.4);
          if (!touchedOnce) {
            touchedOnce = true;
            kit.hud.say(`Latched. Tow it to the orange furnace marker, or aim at the furnace and ${hint(input, 'sling')} to throw it.`, 6);
          } else if (!whipSaid && grabs >= 3) {
            whipSaid = true;
            kit.hud.say(`Sling while the tension ring is yellow for a whip throw: faster and worth more, but push it red and the tether snaps.`, 6);
          }
        } else {
          sound.play('fire');
          missTime = 0.35;
        }
      }
      if (held && input.pressed('secondary')) {
        // Sling: throw the piece where the player aims, bent a little toward the furnace when close to it.
        const p = held;
        along.copy(FURNACE).sub(p.pos).normalize();
        if (along.dot(aim) > 0.96) aim.lerp(along, 0.6).normalize();
        const weak = fuel < SLING_COST;
        const whip = !weak && tension >= WHIP_TENSION;
        fuel = Math.max(0, fuel - SLING_COST);
        const speed = (SLING_SPEED / Math.sqrt(p.mass)) * (weak ? 0.4 : 1) * (whip ? WHIP_BOOST : 1);
        p.vel.multiplyScalar(0.3).addScaledVector(aim, speed).addScaledVector(body.vel, 0.3);
        body.vel.addScaledVector(aim, -2.5 * Math.sqrt(p.mass) * (whip ? 1.6 : 1));
        p.whip = whip;
        release();
        if (whip) {
          whips += 1;
          sound.play('whip');
          lightUp(clawAt, 0xffd080, 500);
          shakeBy(0.45);
          flash = Math.max(flash, 0.35);
          particles.burst(clawAt.x, clawAt.y, clawAt.z, 60, 16, 0.5, 0.8, 2.6, 2.0, 0.6);
          particles.burst(p.pos.x, p.pos.y, p.pos.z, 30, 10, 0.5, 0.7, 2.6, 2.0, 0.6);
          kit.hud.say('Whip throw!', 1.4);
        } else {
          sound.play('sling');
          shakeBy(0.2);
          particles.burst(clawAt.x, clawAt.y, clawAt.z, 24, 8, 0.35, 0.5, 0.8, 1.8, 2.4);
        }
      } else if (!held && input.pressed('secondary')) {
        sound.play('miss');
      }
      if (held) {
        if (input.held('jump')) rest = Math.max(4, rest - 8 * dt);
        along.copy(held.pos).sub(clawAt);
        const d = along.length();
        let force = 0;
        if (d > rest && d > 0.001) {
          along.multiplyScalar(1 / d);
          scratch.copy(held.vel).sub(body.vel);
          const closing = scratch.dot(along);
          force = Math.max(0, TETHER_K * (d - rest) + TETHER_DAMP * closing);
          held.vel.addScaledVector(along, (-force / held.mass) * dt);
          body.vel.addScaledVector(along, (force / TUG_MASS) * dt);
        }
        tension += (force / TETHER_LIMIT - tension) * Math.min(1, dt * 12);
        if (tension > 1) strain += ((tension - 1) * 2.2 + 0.5) * dt;
        else if (tension < 0.85) strain = Math.max(0, strain - 0.4 * dt);
        if (strain >= 1) {
          const p = held;
          release();
          snaps += 1;
          grabCool = 1.5;
          sound.play('snap');
          shakeBy(0.4);
          particles.burst(p.pos.x, p.pos.y, p.pos.z, 30, 9, 0.5, 0.4, 2.4, 1.2, 0.5);
          kit.hud.say(p.kind === 'hulk' ? 'The tether snapped. Hulks are heavy: pull gently and do not boost.' : 'The tether snapped. Ease off the thrust when the ring turns red.', 4);
        }
      } else {
        tension = 0;
      }

      // Move, and keep out of the station, the furnace and deep space.
      body.pos.addScaledVector(body.vel, dt);
      const ds = body.pos.length();
      if (ds < STATION_RADIUS + body.radius) {
        scratch.copy(body.pos).normalize();
        body.pos.copy(scratch).multiplyScalar(STATION_RADIUS + body.radius);
        const into = body.vel.dot(scratch);
        if (into < 0) { body.vel.addScaledVector(scratch, -into * 1.5); if (into < -4) { sound.play('bump'); shakeBy(0.3); } }
      }
      scratch.copy(body.pos).sub(FURNACE);
      const df = scratch.length();
      if (df < 7) {
        scratch.normalize();
        body.pos.copy(FURNACE).addScaledVector(scratch, 7);
        const into = body.vel.dot(scratch);
        if (into < 0) body.vel.addScaledVector(scratch, -into * 1.5);
      }
      if (ds > ARENA) body.vel.addScaledVector(body.pos, (-(ds - ARENA) * 0.6 * dt) / ds);

      // Flare.
      if (input.pressed('use')) fireFlare();

      // The storm and the junk.
      const event = phase === 'play' ? storm.update(dt, progress) : null;
      if (event === 'front') {
        sound.play('front');
        kit.hud.say('Storm front! A cluster of debris is coming in.', 4);
      } else if (event === 'surge') {
        sound.play('surge');
        sound.play('front');
        shakeBy(0.5);
        flash = Math.max(flash, 0.5);
        kit.hud.say(`The heart of the storm! Mines and hulks inbound. Hold the line: ${quota - burned} to go.`, 5);
      } else if (event === 'mine') {
        sound.play('mine');
        if (!mineSaid) {
          mineSaid = true;
          kit.hud.say(`Ion mine inbound (pink ring). Do not grapple it: sling debris into it, lure it into the furnace or ${flareHint()} to flare it.`, 7);
        }
      }
      surge += ((storm.surging && phase === 'play' ? 1 : 0) - surge) * Math.min(1, dt * 1.5);
      world.setStorm(Math.max(storm.level, surge));
      debris.update(dt, body, events);

      // Warnings for debris about to reach the station.
      let danger = 0;
      const markers: Marker[] = [];
      for (const p of debris.pieces) {
        if (p.held) continue;
        const d = p.pos.length();
        const inbound = p.vel.dot(p.pos) < 0;
        if (p.kind === 'mine') {
          if (p !== candidate && (p.pos.distanceTo(body.pos) < 90 || (inbound && d < 60))) markers.push({ pos: p.pos, kind: 'mine', label: '', size: p.radius });
          if (!p.warned && inbound && d < 48) { p.warned = true; sound.play('alarm'); }
          if (inbound && d < 48) danger = Math.max(danger, 1 - d / 48);
          continue;
        }
        if (!(inbound && d < 48) && p !== candidate && p.pos.distanceTo(body.pos) < 150) markers.push({ pos: p.pos, kind: 'debris', label: '', size: p.radius });
        if (inbound && d < 48) {
          danger = Math.max(danger, 1 - d / 48);
          markers.push({ pos: p.pos, kind: 'threat', label: '', size: p.radius });
          if (!p.warned) {
            p.warned = true;
            sound.play('alarm');
            if (time - alarmSaidAt > 8 && phase === 'play') { alarmSaidAt = time; kit.hud.say('Debris closing on the station!', 2.5); }
          }
        }
      }
      markers.push({ pos: FURNACE, kind: 'furnace', label: `Furnace ${Math.round(body.pos.distanceTo(FURNACE))} m`, size: 4 });
      if (fromStation > 30) markers.push({ pos: world.station.position, kind: 'station', label: 'Station', size: 8 });
      if (candidate && candidate.kind === 'mine') markers.push({ pos: candidate.pos, kind: 'zap', label: 'Mine: shorts tether', size: candidate.radius });
      else if (candidate) markers.push({ pos: candidate.pos, kind: 'target', label: 'Grapple', size: candidate.radius });
      if (lessonPiece && lesson !== 'done' && !held && candidate !== lessonPiece) markers.push({ pos: lessonPiece.pos, kind: 'held', label: 'Grapple this', size: lessonPiece.radius });
      if (held) markers.push({ pos: held.pos, kind: 'held', label: '', size: held.radius });

      // Progress never goes down.
      progress = Math.max(progress, Math.min(1, burned / quota));
      world.setSupply(phase === 'outro' ? 0.6 + Math.min(1, outro / 5) * 0.4 : progress * 0.6);

      placeCamera(dt, false);
      animate(dt, boosting);

      sound.update(dt, {
        thrust: thrustNow * (fuel > 0 ? 1 : 0.2), boost: boosting, tension: held ? tension : 0,
        storm: storm.level, danger, furnace: Math.max(0, 1 - body.pos.distanceTo(FURNACE) / 40),
      });

      // Beams fade.
      for (const b of beams) {
        if (b.life <= 0) continue;
        b.life = Math.max(0, b.life - dt * 1.8);
        b.material.opacity = b.life;
        b.mesh.scale.x = b.mesh.scale.z = 0.4 + b.life * 1.6;
        if (b.life <= 0) b.mesh.visible = false;
      }

      const hud = kit.hud;
      if (phase === 'outro') hud.objective('The supply ship is docking');
      else if (lesson === 'grab') hud.objective(`Aim at the marked scrap and ${hint(input, 'grab')}`);
      else if (lesson === 'deliver') hud.objective(held ? `Tow it into the furnace glow, or aim at the furnace and ${hint(input, 'sling')}` : `Grapple the scrap again and take it to the furnace`);
      else if (storm.surging) hud.objective(`Heart of the storm: burn ${quota - burned} more to clear the lane`);
      else hud.objective(`Burn debris in the furnace to clear the lane: ${burned} of ${quota}`);
      hud.meter('hull', 'Station hull', 1 - hits / MAX_HITS);
      hud.meter('fuel', fuel <= 0 ? 'Fuel empty' : 'Fuel', fuel);
      hud.meter('flare', charge >= 1 ? 'Flare ready' : 'Flare charge', charge);
      hud.meter('tether', held ? (tension >= WHIP_TENSION && tension < 1 ? 'Tether: whip' : tension >= 1 ? 'Tether: snapping' : 'Tether') : 'Tether', held ? Math.min(1, tension) : null);
      hud.counter('burned', 'Burned', `${burned} / ${quota}`);
      hud.counter('storm', 'Storm', !storm.armed ? 'Gathering' : storm.surging ? 'Heart' : `Front ${storm.stage}`);
      hud.counter('score', 'Score', String(Math.floor(score)));
      drawOverlay(hud.canvas, hud.layout(), {
        camera, markers, tension: held ? tension : -1, strain, hit: hitFlash, hull: 1 - hits / MAX_HITS,
        charge, flash, surge,
        reducedMotion: kit.reducedMotion, time: clock,
      });

      // How the run ends. A third hit always loses, even on the same frame the last piece burns.
      if (phase !== 'over' && hits >= MAX_HITS) {
        sound.play('lose');
        particles.burst(0, 0, 0, 200, 22, 2.5, 2, 2.6, 1.0, 0.3);
        finish(false);
      } else if (phase === 'outro') {
        outro += dt;
        if (outro >= 5) {
          score += Math.round((500 * (1 - hits / MAX_HITS) + 300 + Math.max(0, 480 - time) * 2) * pace);
          finish(true);
        }
      }
    },
    idle(dt: number) {
      // Title and end screens: the station keeps turning and the camera drifts around the tug.
      if (!started) yaw += dt * 0.06;
      else yaw += dt * 0.03;
      thrustNow = 0;
      body.vel.multiplyScalar(Math.exp(-2 * dt));
      body.pos.addScaledVector(body.vel, dt);
      placeCamera(dt, false);
      debris.drift(dt);
      animate(dt, false);
      sound.update(dt, { thrust: 0, boost: false, tension: 0, storm: storm.level * 0.5, danger: 0, furnace: 0 });
      clearOverlay(kit.hud.canvas);
    },
    snapshot() {
      return {
        score: Math.max(0, Math.floor(score)),
        progress,
        health: Math.max(0, 1 - hits / MAX_HITS),
        stats: {
          fuel: Math.round(fuel * 100) / 100,
          tugSpeed: Math.round(body.vel.length() * 10) / 10,
          maxThrust: THRUST,
          grappleRange: GRAB_RANGE,
          tetherLimit: TETHER_LIMIT,
          towedMass: held ? held.mass : 0,
          stationHitsLeft: MAX_HITS - hits,
          debrisQuota: quota,
          flareCharge: Math.round(charge * 100) / 100,
          minesCleared,
          whipThrows: whips,
          stormLevel: Math.round(storm.level * 100) / 100,
        },
      };
    },
  };
  yaw = 0.6;
  pitch = -0.12;
  body.pos.set(4, 4, 20);
  placeCamera(0, true);
  return game;
}

export const gameDefinition: GameDefinition = {
  title: 'TOW',
  tagline: 'Grapple the junk. Feed the furnace. Save the station.',
  briefing: 'A debris storm is drifting into the station\'s orbit. Fly the tug, grapple the tumbling junk and sling it into the furnace satellite; every burn refuels you and charges the furnace flare. Burn enough to clear the lane for the supply ship; three hits and the station is lost.',
  theme: { accent: '#ff9a3c', ink: '#eef3fa', surface: '#070b16' },
  actions: { primary: 'Grapple', secondary: 'Sling', jump: 'Reel in', dash: 'Boost', use: 'Flare' },
  options: [
    { id: 'difficulty', label: 'Storm', choices: [{ id: 'standard', label: 'Rough' }, { id: 'calm', label: 'Calm' }, { id: 'severe', label: 'Wild' }] },
  ],
  setup,
};

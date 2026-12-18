// The place: low orbit over a blue planet. The station sits at the centre,
// the furnace satellite burns off to one side, the supply lane runs out
// behind the station to where the supply ship waits, and the debris storm
// glitters in the distance ahead.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { glowTexture, hazardTexture, nebulaTexture, planetTextures, plateTexture, puffTexture, seeded, solarTexture } from './textures';

export const STATION_RADIUS = 7.5;
export const FURNACE = new THREE.Vector3(48, 6, 18);
export const FURNACE_CAPTURE = 5.2;
export const FURNACE_WELL = 26;
/** Where the debris storm comes from: far out along +z. */
export const STORM_Z = 120;
/** The soft edge of the working space around the station. */
export const ARENA = 135;

export interface World {
  station: THREE.Group;
  sun: THREE.DirectionalLight;
  /** The supply ship's approach, 0 waiting far down the lane, 1 docked. */
  setSupply(t: number): void;
  /** The station was hit: shield flash and damage lights. */
  stationHit(hits: number): void;
  /** A piece went into the furnace. */
  furnaceFlare(): void;
  /** 0 to 1: how thick the storm haze is. */
  setStorm(level: number): void;
  reset(): void;
  update(dt: number, time: number, focus: THREE.Vector3): void;
}

const FRESNEL_VERTEX = `
varying vec3 vNormal;
varying vec3 vView;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vNormal = normalize(normalMatrix * normal);
  vView = normalize(-mv.xyz);
  gl_Position = projectionMatrix * mv;
}`;

const FRESNEL_FRAGMENT = `
uniform vec3 uColor;
uniform float uPower;
uniform float uStrength;
varying vec3 vNormal;
varying vec3 vView;
void main() {
  float f = pow(1.0 - abs(dot(vNormal, vView)), uPower);
  gl_FragColor = vec4(uColor * f * uStrength, f * uStrength);
}`;

function fresnelMaterial(color: number, power: number, strength: number, side: THREE.Side): { material: THREE.ShaderMaterial; strength: { value: number } } {
  const s = { value: strength };
  const material = new THREE.ShaderMaterial({
    vertexShader: FRESNEL_VERTEX,
    fragmentShader: FRESNEL_FRAGMENT,
    uniforms: { uColor: { value: new THREE.Color(color) }, uPower: { value: power }, uStrength: s },
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side,
  });
  return { material, strength: s };
}

export function buildWorld(kit: Kit, scene: THREE.Scene): World {
  const rand = seeded(7);
  const glow = glowTexture(kit);
  scene.background = new THREE.Color(0x02030a);

  // ---- light ---------------------------------------------------------------
  const sun = new THREE.DirectionalLight(0xfff2dc, 3.2);
  sun.position.set(-60, 70, 40);
  sun.castShadow = kit.quality !== 'low';
  const shadowSize = kit.quality === 'high' ? 2048 : 1024;
  sun.shadow.mapSize.set(shadowSize, shadowSize);
  const cam = sun.shadow.camera;
  cam.left = -45; cam.right = 45; cam.top = 45; cam.bottom = -45; cam.near = 1; cam.far = 260;
  sun.shadow.bias = -0.0004;
  sun.shadow.normalBias = 0.05;
  scene.add(sun);
  scene.add(sun.target);
  // Earthshine from below, deep space above.
  scene.add(new THREE.HemisphereLight(0x2a3458, 0x3f78b8, 1.6));
  scene.add(new THREE.AmbientLight(0x505868, 0.6));
  // A soft fill from the planet's bright limb, so the shadowed side of things still reads.
  const fill = new THREE.DirectionalLight(0x9cc4ff, 0.9);
  fill.position.set(40, -30, -60);
  scene.add(fill);

  // ---- the sky -------------------------------------------------------------
  const starCount = kit.quality === 'low' ? 1500 : 3500;
  const starPositions = new Float32Array(starCount * 3);
  const starColors = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount; i += 1) {
    const u = rand() * 2 - 1;
    const a = rand() * Math.PI * 2;
    const r = Math.sqrt(1 - u * u);
    starPositions[i * 3] = Math.cos(a) * r * 2400;
    starPositions[i * 3 + 1] = u * 2400;
    starPositions[i * 3 + 2] = Math.sin(a) * r * 2400;
    const warm = rand();
    const bright = 0.4 + rand() * 0.6;
    starColors[i * 3] = bright * (0.8 + warm * 0.2);
    starColors[i * 3 + 1] = bright * 0.85;
    starColors[i * 3 + 2] = bright * (1 - warm * 0.25);
  }
  const starGeometry = new THREE.BufferGeometry();
  starGeometry.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
  starGeometry.setAttribute('color', new THREE.BufferAttribute(starColors, 3));
  const stars = new THREE.Points(starGeometry, new THREE.PointsMaterial({ size: 1.6, sizeAttenuation: false, vertexColors: true, depthWrite: false }));
  stars.renderOrder = -1;
  scene.add(stars);
  // The nebula behind the stars: one inside-out sphere, drawn first and never in front of anything.
  const nebula = new THREE.Mesh(
    new THREE.SphereGeometry(2800, 48, 24),
    new THREE.MeshBasicMaterial({ map: nebulaTexture(kit), side: THREE.BackSide, depthWrite: false, fog: false }),
  );
  nebula.renderOrder = -2;
  nebula.rotation.set(0.35, 0.8, 0.1);
  scene.add(nebula);

  const sunSprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow, color: 0xfff0d0, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }));
  sunSprite.position.copy(sun.position).normalize().multiplyScalar(2000);
  sunSprite.scale.setScalar(420);
  scene.add(sunSprite);

  // ---- the planet ----------------------------------------------------------
  const tex = planetTextures(kit);
  const planet = new THREE.Group();
  planet.position.set(0, -1385, -200);
  const planetRadius = 1300;
  const segments = kit.quality === 'low' ? 64 : 128;
  const ground = new THREE.Mesh(
    new THREE.SphereGeometry(planetRadius, segments, segments / 2),
    new THREE.MeshStandardMaterial({ map: tex.surface, roughness: 0.85, metalness: 0, emissiveMap: tex.night, emissive: new THREE.Color(0xffc080), emissiveIntensity: 0.6 }),
  );
  planet.add(ground);
  const cloudShell = new THREE.Mesh(
    new THREE.SphereGeometry(planetRadius * 1.006, segments, segments / 2),
    new THREE.MeshStandardMaterial({ map: tex.clouds, transparent: true, depthWrite: false, roughness: 1 }),
  );
  planet.add(cloudShell);
  const air = fresnelMaterial(0x4f9dff, 2.6, 1.4, THREE.BackSide);
  const atmosphere = new THREE.Mesh(new THREE.SphereGeometry(planetRadius * 1.05, segments, segments / 2), air.material);
  planet.add(atmosphere);
  const rim = fresnelMaterial(0x6fb4ff, 3.5, 0.9, THREE.FrontSide);
  planet.add(new THREE.Mesh(new THREE.SphereGeometry(planetRadius * 1.008, segments, segments / 2), rim.material));
  planet.rotation.z = 0.25;
  scene.add(planet);

  // ---- the station ---------------------------------------------------------
  const plate = plateTexture(kit, 3);
  plate.repeat.set(2, 1);
  const hull = new THREE.MeshStandardMaterial({ map: plate, color: 0xe6e8ee, metalness: 0.55, roughness: 0.45 });
  const darkHull = new THREE.MeshStandardMaterial({ map: plate, color: 0x6d7380, metalness: 0.7, roughness: 0.5 });
  const solar = new THREE.MeshStandardMaterial({ map: solarTexture(kit), metalness: 0.4, roughness: 0.3, emissive: new THREE.Color(0x0a1830), emissiveIntensity: 0.4 });
  const gold = new THREE.MeshStandardMaterial({ color: 0xd8a640, metalness: 0.9, roughness: 0.35 });
  const station = new THREE.Group();
  const shadowy = (mesh: THREE.Mesh): THREE.Mesh => { mesh.castShadow = true; mesh.receiveShadow = true; return mesh; };
  const core = shadowy(new THREE.Mesh(new THREE.CylinderGeometry(2.2, 2.2, 12, 24, 1), hull));
  core.rotation.x = Math.PI / 2;
  station.add(core);
  for (const z of [-6.6, 6.6]) {
    const cap = shadowy(new THREE.Mesh(new THREE.SphereGeometry(2.2, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), darkHull));
    cap.rotation.x = z > 0 ? Math.PI / 2 : -Math.PI / 2;
    cap.position.z = z > 0 ? 6 : -6;
    station.add(cap);
  }
  const habitat = new THREE.Group();
  const ring = shadowy(new THREE.Mesh(new THREE.TorusGeometry(7, 0.9, 14, 64), hull));
  habitat.add(ring);
  for (let i = 0; i < 6; i += 1) {
    const spoke = shadowy(new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 6, 8), darkHull));
    const a = (i / 6) * Math.PI * 2;
    spoke.position.set(Math.cos(a) * 3.8, Math.sin(a) * 3.8, 0);
    spoke.rotation.z = a - Math.PI / 2;
    habitat.add(spoke);
  }
  const windowMaterial = new THREE.MeshBasicMaterial({ color: 0xffd9a0 });
  for (let i = 0; i < 24; i += 1) {
    const a = (i / 24) * Math.PI * 2;
    const win = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.25, 0.1), windowMaterial);
    win.position.set(Math.cos(a) * 7, Math.sin(a) * 7, 0.92);
    win.rotation.z = a + Math.PI / 2;
    habitat.add(win);
  }
  station.add(habitat);
  // Solar wings on a truss across the core.
  const truss = shadowy(new THREE.Mesh(new THREE.BoxGeometry(34, 0.5, 0.5), darkHull));
  truss.position.z = -3;
  station.add(truss);
  const wings: THREE.Mesh[] = [];
  for (const side of [-1, 1]) {
    for (const off of [9, 14]) {
      const wing = shadowy(new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.08, 9), solar));
      wing.position.set(side * off, 0, -3);
      wings.push(wing);
      station.add(wing);
    }
  }
  // Radiators and an antenna mast.
  const mast = shadowy(new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 8, 6), gold));
  mast.position.set(0, 5.5, -5);
  station.add(mast);
  const dish = shadowy(new THREE.Mesh(new THREE.SphereGeometry(1.4, 16, 8, 0, Math.PI * 2, 0, Math.PI / 3), hull));
  dish.position.set(0, 9.4, -5);
  dish.rotation.x = Math.PI;
  station.add(dish);
  // Running lights: green while whole, red as hits land.
  const beaconMaterial = new THREE.SpriteMaterial({ map: glow, color: 0x66ff9a, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true });
  const beacons: THREE.Sprite[] = [];
  for (const p of [[17, 0, -3], [-17, 0, -3], [0, 0, 7.4], [0, 10, -5]]) {
    const b = new THREE.Sprite(beaconMaterial);
    b.position.set(p[0], p[1], p[2]);
    b.scale.setScalar(1.6);
    beacons.push(b);
    station.add(b);
  }
  const shield = fresnelMaterial(0x7fd4ff, 2.2, 0, THREE.FrontSide);
  const shieldMesh = new THREE.Mesh(new THREE.SphereGeometry(STATION_RADIUS + 1.5, 40, 24), shield.material);
  station.add(shieldMesh);
  const damageLight = new THREE.PointLight(0xff3a20, 0, 30, 1.6);
  damageLight.position.set(0, 3, 4);
  station.add(damageLight);
  scene.add(station);

  // ---- the furnace satellite -------------------------------------------------
  const furnace = new THREE.Group();
  furnace.position.copy(FURNACE);
  const coreUniform = { value: 0 };
  const coreMaterial = new THREE.ShaderMaterial({
    uniforms: { uTime: coreUniform },
    vertexShader: `varying vec3 vPos; varying vec3 vNormal; varying vec3 vView;
      void main(){ vPos = position; vec4 mv = modelViewMatrix * vec4(position,1.0); vNormal = normalize(normalMatrix*normal); vView = normalize(-mv.xyz); gl_Position = projectionMatrix*mv; }`,
    fragmentShader: `uniform float uTime; varying vec3 vPos; varying vec3 vNormal; varying vec3 vView;
      float h(vec3 p){ return fract(sin(dot(p, vec3(12.9898,78.233,37.719)))*43758.5453); }
      float n(vec3 p){ vec3 i=floor(p); vec3 f=fract(p); f=f*f*(3.0-2.0*f);
        return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),
                   mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z); }
      void main(){ vec3 p = vPos*0.9 + vec3(0.0, uTime*0.6, uTime*0.3);
        float v = n(p)*0.55 + n(p*2.1)*0.3 + n(p*4.3)*0.15;
        float edge = pow(1.0-abs(dot(vNormal,vView)), 2.0);
        vec3 c = mix(vec3(1.6,0.35,0.05), vec3(3.2,2.0,0.7), v) + edge*vec3(2.0,0.6,0.1);
        gl_FragColor = vec4(c,1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  const furnaceCore = new THREE.Mesh(new THREE.IcosahedronGeometry(3.2, 4), coreMaterial);
  furnace.add(furnaceCore);
  const cage = new THREE.Group();
  const hazard = hazardTexture(kit);
  hazard.repeat.set(8, 1);
  const cageMaterial = new THREE.MeshStandardMaterial({ map: hazard, metalness: 0.5, roughness: 0.5 });
  const cageRings: THREE.Mesh[] = [];
  for (let i = 0; i < 3; i += 1) {
    const r = shadowy(new THREE.Mesh(new THREE.TorusGeometry(5.2 + i * 0.4, 0.28, 8, 48), i === 0 ? cageMaterial : darkHull));
    r.rotation.set(i * 1.1, i * 0.7, 0);
    cageRings.push(r);
    cage.add(r);
  }
  furnace.add(cage);
  // Radiator fins.
  for (let i = 0; i < 4; i += 1) {
    const fin = shadowy(new THREE.Mesh(new THREE.BoxGeometry(0.15, 6, 2.5), darkHull));
    const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
    fin.position.set(Math.cos(a) * 7.4, 0, Math.sin(a) * 7.4);
    fin.rotation.y = -a;
    furnace.add(fin);
  }
  const furnaceLight = new THREE.PointLight(0xff7a2a, 160, 90, 1.5);
  furnace.add(furnaceLight);
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow, color: 0xff8a3a, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0.8 }));
  halo.scale.setScalar(22);
  furnace.add(halo);
  const well = fresnelMaterial(0xff6a20, 3, 0.25, THREE.BackSide);
  furnace.add(new THREE.Mesh(new THREE.SphereGeometry(FURNACE_WELL, 40, 24), well.material));
  scene.add(furnace);

  // ---- the supply lane and the supply ship -----------------------------------
  const laneMaterial = new THREE.SpriteMaterial({ map: glow, color: 0x7dff9a, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true });
  const laneLights: THREE.Sprite[] = [];
  for (let i = 0; i < 16; i += 1) {
    for (const side of [-1, 1]) {
      const l = new THREE.Sprite(laneMaterial);
      l.position.set(side * 6, -2, -20 - i * 22);
      l.scale.setScalar(1.8);
      laneLights.push(l);
      scene.add(l);
    }
  }
  const supply = new THREE.Group();
  const body = shadowy(new THREE.Mesh(new THREE.CylinderGeometry(2.4, 3, 14, 16), hull));
  body.rotation.x = Math.PI / 2;
  supply.add(body);
  const nose = shadowy(new THREE.Mesh(new THREE.ConeGeometry(2.4, 4, 16), darkHull));
  nose.rotation.x = Math.PI / 2;
  nose.position.z = 9;
  supply.add(nose);
  for (const side of [-1, 1]) {
    const pod = shadowy(new THREE.Mesh(new THREE.BoxGeometry(3, 2.2, 8), darkHull));
    pod.position.set(side * 3.8, 0, -1);
    supply.add(pod);
  }
  const engine = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow, color: 0x8ac8ff, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }));
  engine.position.z = -8;
  engine.scale.setScalar(7);
  supply.add(engine);
  scene.add(supply);
  let supplyT = 0;

  // ---- the storm haze: far glittering grit that thickens as the storm builds ---
  const hazeCount = kit.quality === 'low' ? 500 : 1400;
  const hazePositions = new Float32Array(hazeCount * 3);
  const hazeSeeds = new Float32Array(hazeCount);
  for (let i = 0; i < hazeCount; i += 1) {
    hazePositions[i * 3] = (rand() - 0.5) * 420;
    hazePositions[i * 3 + 1] = (rand() - 0.5) * 140;
    hazePositions[i * 3 + 2] = STORM_Z + 30 + rand() * 300;
    hazeSeeds[i] = rand();
  }
  const hazeGeometry = new THREE.BufferGeometry();
  const hazeAttr = new THREE.BufferAttribute(hazePositions, 3).setUsage(THREE.DynamicDrawUsage);
  hazeGeometry.setAttribute('position', hazeAttr);
  const hazeMaterial = new THREE.PointsMaterial({ size: 1.3, color: 0xc8b49a, transparent: true, opacity: 0.35, depthWrite: false, map: glow, blending: THREE.AdditiveBlending });
  const haze = new THREE.Points(hazeGeometry, hazeMaterial);
  haze.frustumCulled = false;
  scene.add(haze);
  let storm = 0;

  // ---- the storm wall: towering clouds of grit out where the debris comes from.
  // They thicken and creep closer as the storm builds, and ion lightning flickers
  // inside them (held still for reduced motion).
  const puffs = [puffTexture(kit, 71), puffTexture(kit, 81), puffTexture(kit, 91)];
  interface Cloud { sprite: THREE.Sprite; material: THREE.SpriteMaterial; base: THREE.Vector3; spin: number; size: number; tint: THREE.Color }
  const clouds: Cloud[] = [];
  const cloudCount = kit.quality === 'low' ? 10 : 18;
  for (let i = 0; i < cloudCount; i += 1) {
    // Dusty rust and ion violet.
    const tint = new THREE.Color().setHSL(rand() < 0.6 ? 0.06 + rand() * 0.04 : 0.74 + rand() * 0.06, 0.3 + rand() * 0.2, 0.3 + rand() * 0.12);
    const material = new THREE.SpriteMaterial({ map: puffs[i % puffs.length], color: tint, transparent: true, depthWrite: false, opacity: 0, rotation: rand() * Math.PI * 2 });
    const sprite = new THREE.Sprite(material);
    const base = new THREE.Vector3((rand() - 0.5) * 520, (rand() - 0.5) * 120 + 10, STORM_Z + 140 + rand() * 220);
    const size = 120 + rand() * 160;
    sprite.position.copy(base);
    sprite.scale.setScalar(size);
    scene.add(sprite);
    clouds.push({ sprite, material, base, spin: (rand() - 0.5) * 0.02, size, tint });
  }
  let bolt = 0;
  let boltIn = 3;
  let boltCloud = 0;

  // ---- grit around the tug: tiny motes that slide past and show how fast you move ----
  const moteCount = kit.quality === 'low' ? 300 : kit.quality === 'medium' ? 700 : 1100;
  const moteBox = 70;
  const motePositions = new Float32Array(moteCount * 3);
  for (let i = 0; i < moteCount * 3; i += 1) motePositions[i] = (rand() - 0.5) * moteBox;
  const moteGeometry = new THREE.BufferGeometry();
  const moteAttr = new THREE.BufferAttribute(motePositions, 3).setUsage(THREE.DynamicDrawUsage);
  moteGeometry.setAttribute('position', moteAttr);
  const moteMaterial = new THREE.PointsMaterial({ size: 0.22, color: 0xd8c8b0, map: glow, transparent: true, opacity: 0.5, depthWrite: false, blending: THREE.AdditiveBlending });
  const motes = new THREE.Points(moteGeometry, moteMaterial);
  motes.frustumCulled = false;
  scene.add(motes);
  const wrap = (v: number, centre: number): number => {
    const half = moteBox / 2;
    let d = v - centre;
    if (d > half) d -= moteBox;
    else if (d < -half) d += moteBox;
    return centre + d;
  };

  let hitFlash = 0;
  let hitsTaken = 0;
  let flare = 0;

  const world: World = {
    station,
    sun,
    setSupply(t) { supplyT = t; },
    stationHit(hits) { hitFlash = 1; hitsTaken = hits; },
    furnaceFlare() { flare = 1; },
    setStorm(level) { storm = level; },
    reset() { hitFlash = 0; hitsTaken = 0; flare = 0; supplyT = 0; storm = 0; },
    update(dt, time, focus) {
      // Sun shadows follow the action, so the tug's shadow falls on whatever it is near.
      sun.target.position.copy(focus);
      sun.position.copy(focus).add(new THREE.Vector3(-60, 70, 40));
      planet.rotation.y += dt * 0.004;
      cloudShell.rotation.y += dt * 0.0015;
      habitat.rotation.z += dt * 0.12;
      for (const w of wings) w.rotation.x = Math.sin(time * 0.1) * 0.15;
      const blink = Math.sin(time * 3) > 0.6 ? 1 : 0.3;
      beaconMaterial.color.setHex(hitsTaken === 0 ? 0x66ff9a : hitsTaken === 1 ? 0xffc040 : 0xff4030);
      for (const b of beacons) b.scale.setScalar(1.2 + blink * (hitsTaken > 1 ? 1.6 : 0.8));
      hitFlash = Math.max(0, hitFlash - dt * 1.2);
      shield.strength.value = hitFlash * (kit.reducedMotion ? 0.8 : 2.4) + 0.06;
      damageLight.intensity = hitsTaken * (8 + Math.sin(time * 9) * 4) + hitFlash * 80;
      // Furnace.
      coreUniform.value = time;
      cageRings[0].rotation.y += dt * 0.6;
      cageRings[1].rotation.x += dt * 0.45;
      cageRings[2].rotation.z += dt * 0.3;
      flare = Math.max(0, flare - dt * 1.5);
      furnaceLight.intensity = 140 + Math.sin(time * 7) * 15 + flare * 500;
      halo.scale.setScalar(20 + flare * 14 + Math.sin(time * 2) * 1.2);
      furnaceCore.scale.setScalar(1 + flare * 0.18);
      well.strength.value = 0.18 + Math.sin(time * 1.4) * 0.05 + flare * 0.4;
      // Lane lights chase toward the station.
      for (let i = 0; i < laneLights.length; i += 1) {
        const k = Math.floor(i / 2);
        const on = ((time * 6 - (15 - k)) % 16 + 16) % 16 < 2;
        laneLights[i].scale.setScalar(on ? 3.2 : 1.2);
      }
      const eased = supplyT * supplyT * (3 - 2 * supplyT);
      supply.position.set(0, 4 + Math.sin(time * 0.4) * 0.4, -380 + eased * 345);
      engine.scale.setScalar(6 + Math.sin(time * 20) * 0.6 + supplyT * 4);
      // Haze drifts toward the station, thicker with the storm.
      for (let i = 0; i < hazeCount; i += 1) {
        hazePositions[i * 3 + 2] -= dt * (4 + hazeSeeds[i] * 6) * (0.6 + storm);
        if (hazePositions[i * 3 + 2] < STORM_Z) hazePositions[i * 3 + 2] += 300;
      }
      hazeAttr.needsUpdate = true;
      hazeMaterial.opacity = 0.25 + storm * 0.5;
      // The storm wall: closer and thicker as the storm builds; lightning in its belly.
      boltIn -= dt;
      if (boltIn <= 0) {
        boltIn = (kit.reducedMotion ? 6 : 1.2) + Math.random() * (5 - storm * 3.5);
        boltCloud = Math.floor(Math.random() * clouds.length);
        bolt = kit.reducedMotion ? 0.35 : 1;
      }
      bolt = Math.max(0, bolt - dt * (kit.reducedMotion ? 1.5 : 5));
      const flicker = kit.reducedMotion ? bolt : bolt * (0.6 + Math.random() * 0.4);
      for (let i = 0; i < clouds.length; i += 1) {
        const c = clouds[i];
        c.material.rotation += c.spin * dt;
        c.sprite.position.set(c.base.x + Math.sin(time * 0.05 + i) * 8, c.base.y + Math.cos(time * 0.04 + i * 2) * 5, c.base.z - storm * 90);
        c.sprite.scale.setScalar(c.size * (0.85 + storm * 0.35));
        c.material.opacity = 0.22 + storm * 0.5;
        const lit = i === boltCloud ? flicker : 0;
        c.material.color.copy(c.tint).multiplyScalar(1 + lit * 3.5);
      }
      // Grit around the tug, blown toward the station by the storm.
      const wind = (1 + storm * 5) * dt;
      for (let i = 0; i < moteCount; i += 1) {
        const k = i * 3;
        motePositions[k] = wrap(motePositions[k] + Math.sin(i) * 0.3 * dt, focus.x);
        motePositions[k + 1] = wrap(motePositions[k + 1] + Math.cos(i * 1.7) * 0.2 * dt, focus.y);
        motePositions[k + 2] = wrap(motePositions[k + 2] - wind * (0.6 + (i % 5) * 0.15), focus.z);
      }
      moteAttr.needsUpdate = true;
      moteMaterial.opacity = 0.35 + storm * 0.4;
      sunSprite.material.opacity = 0.9;
    },
  };
  return world;
}

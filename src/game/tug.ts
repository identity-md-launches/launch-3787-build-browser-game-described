// The tug: a stubby orbital workhorse with a cockpit, four thruster pods, a
// grapple claw at the nose and a big main engine. Thruster plumes grow with
// the push the player is giving, and the claw opens while it is free.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { glowTexture, hazardTexture, plateTexture } from './textures';

export interface Tug {
  group: THREE.Group;
  /** The tip of the claw, where the tether starts. */
  claw: THREE.Object3D;
  /** thrust: 0 to 1 of the main push; boost: true while burning hard; latched: the claw is holding. */
  update(dt: number, time: number, thrust: number, boost: boolean, latched: boolean, empty: boolean): void;
}

export function buildTug(kit: Kit): Tug {
  const group = new THREE.Group();
  const glow = glowTexture(kit);
  const plate = plateTexture(kit, 9);
  const body = new THREE.MeshStandardMaterial({ map: plate, color: 0xf0f2f5, metalness: 0.5, roughness: 0.4 });
  const trim = new THREE.MeshStandardMaterial({ map: hazardTexture(kit), metalness: 0.4, roughness: 0.5 });
  const dark = new THREE.MeshStandardMaterial({ map: plateTexture(kit, 4), color: 0x3c414b, metalness: 0.8, roughness: 0.35 });
  const glass = new THREE.MeshStandardMaterial({ color: 0x9fe6ff, emissive: new THREE.Color(0x2a8cc8), emissiveIntensity: 0.9, metalness: 0.2, roughness: 0.1 });
  const add = (geometry: THREE.BufferGeometry, material: THREE.Material, x: number, y: number, z: number): THREE.Mesh => {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    group.add(mesh);
    return mesh;
  };
  // The tug faces -z in its own frame, like the camera.
  add(new THREE.BoxGeometry(1.8, 1.2, 2.6), body, 0, 0, 0);
  add(new THREE.BoxGeometry(1.9, 0.25, 2.7), trim, 0, -0.7, 0);
  const canopy = add(new THREE.SphereGeometry(0.62, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), glass, 0, 0.6, -0.5);
  canopy.scale.set(1, 0.8, 1.2);
  const engineBell = add(new THREE.CylinderGeometry(0.45, 0.7, 0.9, 16, 1, true), dark, 0, 0, 1.7);
  engineBell.rotation.x = Math.PI / 2;
  const pods: THREE.Vector3[] = [new THREE.Vector3(-1.2, 0.5, 0.6), new THREE.Vector3(1.2, 0.5, 0.6), new THREE.Vector3(-1.2, -0.5, 0.6), new THREE.Vector3(1.2, -0.5, 0.6)];
  for (const p of pods) {
    add(new THREE.BoxGeometry(0.5, 0.4, 1.0), dark, p.x, p.y, p.z);
    add(new THREE.CylinderGeometry(0.06, 0.06, 0.9, 6), body, p.x * 0.75, p.y, p.z);
  }
  // Grapple claw at the nose.
  add(new THREE.CylinderGeometry(0.28, 0.35, 0.6, 12), dark, 0, -0.1, -1.55).rotation.x = Math.PI / 2;
  const claw = new THREE.Object3D();
  claw.position.set(0, -0.1, -2.1);
  group.add(claw);
  const arms: THREE.Object3D[] = [];
  for (let i = 0; i < 3; i += 1) {
    const finger = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.12, 0.7), trim);
    const pivot = new THREE.Object3D();
    pivot.position.set(0, -0.1, -1.8);
    pivot.rotation.z = (i / 3) * Math.PI * 2;
    const arm = new THREE.Object3D();
    arm.position.y = 0.25;
    finger.position.z = -0.3;
    arm.add(finger);
    pivot.add(arm);
    group.add(pivot);
    arms.push(arm);
  }
  // Plumes: main engine and four small jets.
  const plumeMaterial = new THREE.SpriteMaterial({ map: glow, color: 0x7fc8ff, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0.7 });
  const main = new THREE.Sprite(plumeMaterial);
  main.position.set(0, 0, 2.4);
  group.add(main);
  const tail = new THREE.Sprite(plumeMaterial);
  tail.position.set(0, 0, 3.4);
  group.add(tail);
  const jets: THREE.Sprite[] = [];
  for (const p of pods) {
    const jet = new THREE.Sprite(plumeMaterial);
    jet.position.set(p.x, p.y, p.z + 0.75);
    group.add(jet);
    jets.push(jet);
  }
  const navMaterial = new THREE.SpriteMaterial({ map: glow, color: 0xff4040, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true });
  const navRight = new THREE.SpriteMaterial({ map: glow, color: 0x40ff70, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true });
  const navL = new THREE.Sprite(navMaterial);
  navL.position.set(-1, 0.65, -1.2);
  group.add(navL);
  const navR = new THREE.Sprite(navRight);
  navR.position.set(1, 0.65, -1.2);
  group.add(navR);
  // A work lamp so the tug reads against black space.
  const lamp = new THREE.PointLight(0x9fd8ff, 6, 14, 1.5);
  lamp.position.set(0, 1.4, 0);
  group.add(lamp);

  let open = 1;
  let plume = 0;
  return {
    group,
    claw,
    update(dt, time, thrust, boost, latched, empty) {
      open += ((latched ? 0 : 1) - open) * Math.min(1, dt * 10);
      for (const arm of arms) arm.rotation.x = -0.2 - open * 0.55;
      const target = empty ? thrust * 0.15 : thrust;
      plume += (target - plume) * Math.min(1, dt * 12);
      const flicker = 0.85 + Math.sin(time * 47) * 0.1 + Math.sin(time * 31) * 0.05;
      plumeMaterial.color.setHex(boost ? 0xffd27a : 0x7fc8ff);
      main.scale.setScalar((0.35 + plume * (boost ? 1.5 : 0.8)) * flicker);
      tail.scale.setScalar((0.15 + plume * (boost ? 1.1 : 0.5)) * flicker);
      tail.position.z = 2.8 + plume * (boost ? 1.4 : 0.6);
      for (const j of jets) j.scale.setScalar((0.1 + plume * 0.3) * flicker);
      const blink = Math.sin(time * 4) > 0.7 ? 1.1 : 0.35;
      navL.scale.setScalar(blink);
      navR.scale.setScalar(blink);
    },
  };
}

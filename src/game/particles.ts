// One pool of glowing points for everything small that moves: thruster
// exhaust, sparks, furnace embers, vent jets and explosions. One draw call.
import * as THREE from 'three';

const VERTEX = `
attribute float aSize;
attribute vec4 aColor;
uniform float uScale;
varying vec4 vColor;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vColor = aColor;
  gl_PointSize = min(aSize * uScale / max(0.1, -mv.z), uScale * 0.022);
  gl_Position = projectionMatrix * mv;
}`;

const FRAGMENT = `
varying vec4 vColor;
void main() {
  vec2 p = gl_PointCoord - 0.5;
  float d = length(p) * 2.0;
  float a = smoothstep(1.0, 0.0, d);
  gl_FragColor = vec4(vColor.rgb * a * a * vColor.a, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

export interface Spark {
  x: number; y: number; z: number;
  vx: number; vy: number; vz: number;
  life: number;
  size: number;
  r: number; g: number; b: number;
  /** Fraction of speed lost per second. */
  drag?: number;
}

export interface Particles {
  readonly points: THREE.Points;
  emit(s: Spark): void;
  burst(x: number, y: number, z: number, amount: number, speed: number, life: number, size: number, r: number, g: number, b: number): void;
  clear(): void;
  update(dt: number, viewHeight: number, fovDegrees: number): void;
}

const STRIDE = 13; // x y z vx vy vz life maxLife size r g b drag

export function createParticles(capacity: number): Particles {
  let count = 0;
  const data = new Float32Array(capacity * STRIDE);
  const positions = new Float32Array(capacity * 3);
  const colors = new Float32Array(capacity * 4);
  const sizes = new Float32Array(capacity);
  const geometry = new THREE.BufferGeometry();
  const position = new THREE.BufferAttribute(positions, 3).setUsage(THREE.DynamicDrawUsage);
  const color = new THREE.BufferAttribute(colors, 4).setUsage(THREE.DynamicDrawUsage);
  const size = new THREE.BufferAttribute(sizes, 1).setUsage(THREE.DynamicDrawUsage);
  geometry.setAttribute('position', position);
  geometry.setAttribute('aColor', color);
  geometry.setAttribute('aSize', size);
  const scale = { value: 600 };
  const material = new THREE.ShaderMaterial({
    vertexShader: VERTEX,
    fragmentShader: FRAGMENT,
    uniforms: { uScale: scale },
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    transparent: true,
  });
  const points = new THREE.Points(geometry, material);
  points.frustumCulled = false;
  points.renderOrder = 5;
  geometry.setDrawRange(0, 0);

  const emit = (s: Spark): void => {
    if (count >= capacity) return;
    const o = count * STRIDE;
    data[o] = s.x; data[o + 1] = s.y; data[o + 2] = s.z;
    data[o + 3] = s.vx; data[o + 4] = s.vy; data[o + 5] = s.vz;
    data[o + 6] = s.life; data[o + 7] = s.life;
    data[o + 8] = s.size;
    data[o + 9] = s.r; data[o + 10] = s.g; data[o + 11] = s.b;
    data[o + 12] = s.drag ?? 0;
    count += 1;
  };

  return {
    points,
    emit,
    burst(x, y, z, amount, speed, life, sz, r, g, b) {
      for (let i = 0; i < amount; i += 1) {
        const a = Math.random() * Math.PI * 2;
        const up = Math.random() * 2 - 1;
        const flat = Math.sqrt(1 - up * up);
        const v = speed * (0.3 + Math.random() * 0.7);
        emit({
          x, y, z, vx: Math.cos(a) * flat * v, vy: up * v, vz: Math.sin(a) * flat * v,
          life: life * (0.5 + Math.random() * 0.5), size: sz * (0.6 + Math.random() * 0.8), r, g, b, drag: 1.2,
        });
      }
    },
    clear() {
      count = 0;
      geometry.setDrawRange(0, 0);
    },
    update(dt, viewHeight, fovDegrees) {
      let i = 0;
      while (i < count) {
        const o = i * STRIDE;
        data[o + 6] -= dt;
        if (data[o + 6] <= 0) {
          count -= 1;
          const last = count * STRIDE;
          if (last !== o) for (let k = 0; k < STRIDE; k += 1) data[o + k] = data[last + k];
          continue;
        }
        const drag = Math.max(0, 1 - data[o + 12] * dt);
        data[o + 3] *= drag; data[o + 4] *= drag; data[o + 5] *= drag;
        data[o] += data[o + 3] * dt;
        data[o + 1] += data[o + 4] * dt;
        data[o + 2] += data[o + 5] * dt;
        const t = data[o + 6] / data[o + 7];
        const fade = Math.min(1, t * 2.5) * Math.min(1, (1 - t) * 10);
        positions[i * 3] = data[o]; positions[i * 3 + 1] = data[o + 1]; positions[i * 3 + 2] = data[o + 2];
        colors[i * 4] = data[o + 9]; colors[i * 4 + 1] = data[o + 10]; colors[i * 4 + 2] = data[o + 11]; colors[i * 4 + 3] = fade;
        sizes[i] = data[o + 8] * (0.5 + 0.5 * t);
        i += 1;
      }
      geometry.setDrawRange(0, count);
      position.needsUpdate = true;
      color.needsUpdate = true;
      size.needsUpdate = true;
      scale.value = viewHeight / (2 * Math.tan((fovDegrees * Math.PI) / 360));
    },
  };
}

// Every texture in TOW is drawn here, on canvases the kit hands out:
// the planet below, its clouds, hull plating, solar cells, scorched scrap,
// hazard stripes and the soft glow used by lights and the sun.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';

/** A small seeded random source, so every run draws the same planet. */
export function seeded(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Tileable value noise on a grid of `cells`, sampled at u, v in 0..1. */
function makeNoise(seed: number, cells: number): (u: number, v: number) => number {
  const rand = seeded(seed);
  const grid = new Float32Array(cells * cells);
  for (let i = 0; i < grid.length; i += 1) grid[i] = rand();
  const at = (x: number, y: number): number => grid[(((y % cells) + cells) % cells) * cells + (((x % cells) + cells) % cells)];
  return (u: number, v: number) => {
    const x = u * cells;
    const y = v * cells;
    const x0 = Math.floor(x);
    const y0 = Math.floor(y);
    const fx = x - x0;
    const fy = y - y0;
    const sx = fx * fx * (3 - 2 * fx);
    const sy = fy * fy * (3 - 2 * fy);
    const a = at(x0, y0) + (at(x0 + 1, y0) - at(x0, y0)) * sx;
    const b = at(x0, y0 + 1) + (at(x0 + 1, y0 + 1) - at(x0, y0 + 1)) * sx;
    return a + (b - a) * sy;
  };
}

function fbm(layers: Array<(u: number, v: number) => number>, u: number, v: number): number {
  let sum = 0;
  let amp = 0.5;
  let norm = 0;
  for (const layer of layers) {
    sum += layer(u, v) * amp;
    norm += amp;
    amp *= 0.5;
  }
  return sum / norm;
}

function finish(canvas: HTMLCanvasElement, srgb = true, repeat = false): THREE.CanvasTexture {
  const texture = new THREE.CanvasTexture(canvas);
  if (srgb) texture.colorSpace = THREE.SRGBColorSpace;
  if (repeat) texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  return texture;
}

/** The planet: oceans, continents, ice caps and desert, wrapped around a sphere. */
export function planetTextures(kit: Kit): { surface: THREE.CanvasTexture; clouds: THREE.CanvasTexture; night: THREE.CanvasTexture } {
  const w = kit.quality === 'low' ? 512 : 1024;
  const h = w / 2;
  const land = [makeNoise(11, 6), makeNoise(12, 12), makeNoise(13, 24), makeNoise(14, 48), makeNoise(15, 96)];
  const cloud = [makeNoise(21, 8), makeNoise(22, 16), makeNoise(23, 32), makeNoise(24, 64)];
  const surface = kit.canvas2d(w, h);
  const clouds = kit.canvas2d(w, h);
  const night = kit.canvas2d(w, h);
  const sctx = surface.getContext('2d');
  const cctx = clouds.getContext('2d');
  const nctx = night.getContext('2d');
  if (!sctx || !cctx || !nctx) return { surface: finish(surface), clouds: finish(clouds), night: finish(night) };
  const simg = sctx.createImageData(w, h);
  const cimg = cctx.createImageData(w, h);
  const nimg = nctx.createImageData(w, h);
  const lights = makeNoise(31, 128);
  for (let y = 0; y < h; y += 1) {
    const v = y / h;
    const lat = Math.abs(v - 0.5) * 2;
    for (let x = 0; x < w; x += 1) {
      const u = x / w;
      const o = (y * w + x) * 4;
      const e = fbm(land, u, v) - 0.08 * lat;
      let r: number;
      let g: number;
      let b: number;
      if (e < 0.5) {
        const deep = Math.max(0, Math.min(1, (0.5 - e) * 5));
        r = 10 + (1 - deep) * 30; g = 42 + (1 - deep) * 70; b = 96 + (1 - deep) * 70;
      } else {
        const hgt = Math.min(1, (e - 0.5) * 4);
        const dry = Math.max(0, 1 - lat * 2.2) * fbm(land, u + 0.37, v);
        r = 52 + hgt * 70 + dry * 120; g = 92 + hgt * 40 + dry * 60; b = 44 + hgt * 30 + dry * 20;
        nimg.data[o] = 255; nimg.data[o + 1] = 190; nimg.data[o + 2] = 110;
        const city = lights(u, v);
        nimg.data[o + 3] = city > 0.62 && lat < 0.75 ? Math.min(255, (city - 0.62) * 900) : 0;
      }
      if (lat > 0.82) { const ice = Math.min(1, (lat - 0.82) * 9); r += (235 - r) * ice; g += (242 - g) * ice; b += (250 - b) * ice; }
      simg.data[o] = r; simg.data[o + 1] = g; simg.data[o + 2] = b; simg.data[o + 3] = 255;
      const c = fbm(cloud, u, v * 1.0 + 0.0);
      const swirl = Math.max(0, Math.min(1, (c - 0.47) * 3.2));
      cimg.data[o] = 255; cimg.data[o + 1] = 255; cimg.data[o + 2] = 255; cimg.data[o + 3] = swirl * 235;
    }
  }
  sctx.putImageData(simg, 0, 0);
  cctx.putImageData(cimg, 0, 0);
  nctx.putImageData(nimg, 0, 0);
  return { surface: finish(surface), clouds: finish(clouds), night: finish(night) };
}

/** Hull plating: panels, seams, rivets and wear. Grey, tinted by the material. */
export function plateTexture(kit: Kit, seed: number): THREE.CanvasTexture {
  const size = 256;
  const canvas = kit.canvas2d(size, size);
  const ctx = canvas.getContext('2d');
  if (!ctx) return finish(canvas);
  const rand = seeded(seed);
  ctx.fillStyle = '#b9bcc2';
  ctx.fillRect(0, 0, size, size);
  const rows = 4;
  for (let row = 0; row < rows; row += 1) {
    let x = 0;
    while (x < size) {
      const pw = 40 + Math.floor(rand() * 60);
      const shade = 170 + Math.floor(rand() * 50);
      ctx.fillStyle = `rgb(${shade}, ${shade + 2}, ${shade + 6})`;
      ctx.fillRect(x + 1, row * 64 + 1, pw - 2, 62);
      ctx.fillStyle = 'rgba(40, 44, 52, 0.55)';
      for (let k = 6; k < pw - 4; k += 10) {
        ctx.fillRect(x + k, row * 64 + 4, 2, 2);
        ctx.fillRect(x + k, row * 64 + 58, 2, 2);
      }
      x += pw;
    }
  }
  for (let i = 0; i < 900; i += 1) {
    ctx.fillStyle = `rgba(${rand() < 0.5 ? '30, 32, 36' : '255, 255, 255'}, ${(rand() * 0.06).toFixed(3)})`;
    ctx.fillRect(rand() * size, rand() * size, 1 + rand() * 6, 1 + rand() * 2);
  }
  return finish(canvas, true, true);
}

/** Blue solar cells in a silver frame. */
export function solarTexture(kit: Kit): THREE.CanvasTexture {
  const w = 256;
  const h = 128;
  const canvas = kit.canvas2d(w, h);
  const ctx = canvas.getContext('2d');
  if (!ctx) return finish(canvas);
  ctx.fillStyle = '#c9ccd2';
  ctx.fillRect(0, 0, w, h);
  for (let y = 0; y < 4; y += 1) {
    for (let x = 0; x < 8; x += 1) {
      const grad = ctx.createLinearGradient(x * 32, y * 32, x * 32 + 32, y * 32 + 32);
      grad.addColorStop(0, '#16305e');
      grad.addColorStop(1, '#0b1a3a');
      ctx.fillStyle = grad;
      ctx.fillRect(x * 32 + 2, y * 32 + 2, 28, 28);
      ctx.fillStyle = 'rgba(140, 180, 255, 0.18)';
      ctx.fillRect(x * 32 + 2, y * 32 + 15, 28, 1);
      ctx.fillRect(x * 32 + 15, y * 32 + 2, 1, 28);
    }
  }
  return finish(canvas, true, true);
}

/** Scorched, torn scrap metal for the debris. */
export function scrapTexture(kit: Kit, seed: number): THREE.CanvasTexture {
  const size = 128;
  const canvas = kit.canvas2d(size, size);
  const ctx = canvas.getContext('2d');
  if (!ctx) return finish(canvas);
  const rand = seeded(seed);
  ctx.fillStyle = '#8d8a86';
  ctx.fillRect(0, 0, size, size);
  for (let i = 0; i < 70; i += 1) {
    const burnt = rand() < 0.5;
    ctx.fillStyle = burnt ? `rgba(30, 22, 18, ${(0.15 + rand() * 0.35).toFixed(2)})` : `rgba(${150 + rand() * 60}, ${90 + rand() * 40}, 50, ${(0.1 + rand() * 0.25).toFixed(2)})`;
    ctx.beginPath();
    ctx.ellipse(rand() * size, rand() * size, 3 + rand() * 18, 2 + rand() * 10, rand() * Math.PI, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.strokeStyle = 'rgba(20, 20, 24, 0.5)';
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 6; i += 1) {
    ctx.beginPath();
    ctx.moveTo(0, rand() * size);
    ctx.lineTo(size, rand() * size);
    ctx.stroke();
  }
  return finish(canvas, true, true);
}

/** Yellow and black hazard stripes for the tug and the furnace intake. */
export function hazardTexture(kit: Kit): THREE.CanvasTexture {
  const size = 128;
  const canvas = kit.canvas2d(size, size);
  const ctx = canvas.getContext('2d');
  if (!ctx) return finish(canvas);
  ctx.fillStyle = '#16161a';
  ctx.fillRect(0, 0, size, size);
  ctx.fillStyle = '#f2b51c';
  for (let i = -size; i < size * 2; i += 32) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i + 16, 0);
    ctx.lineTo(i + 16 + size, size);
    ctx.lineTo(i + size, size);
    ctx.closePath();
    ctx.fill();
  }
  return finish(canvas, true, true);
}

/** A soft round glow, white, for sprites. */
export function glowTexture(kit: Kit): THREE.CanvasTexture {
  const size = 128;
  const canvas = kit.canvas2d(size, size);
  const ctx = canvas.getContext('2d');
  if (!ctx) return finish(canvas);
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, 'rgba(255, 255, 255, 1)');
  g.addColorStop(0.25, 'rgba(255, 255, 255, 0.55)');
  g.addColorStop(0.6, 'rgba(255, 255, 255, 0.12)');
  g.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  return finish(canvas);
}

/** The deep sky: a faint violet and teal nebula band with a dusty lane, wrapped around everything. */
export function nebulaTexture(kit: Kit): THREE.CanvasTexture {
  const w = kit.quality === 'low' ? 512 : 1024;
  const h = w / 2;
  const canvas = kit.canvas2d(w, h);
  const ctx = canvas.getContext('2d');
  if (!ctx) return finish(canvas);
  const gas = [makeNoise(41, 4), makeNoise(42, 8), makeNoise(43, 16), makeNoise(44, 32), makeNoise(45, 64)];
  const tint = [makeNoise(51, 3), makeNoise(52, 6)];
  const img = ctx.createImageData(w, h);
  for (let y = 0; y < h; y += 1) {
    const v = y / h;
    for (let x = 0; x < w; x += 1) {
      const u = x / w;
      const o = (y * w + x) * 4;
      // The band wanders across the sky like a galaxy's plane.
      const bandCentre = 0.42 + Math.sin(u * Math.PI * 2) * 0.12;
      const band = Math.exp(-Math.pow((v - bandCentre) / 0.16, 2));
      const g = fbm(gas, u, v);
      const cloud = Math.max(0, g - 0.38) * 2.4 * (0.25 + band);
      const mix = fbm(tint, u, v);
      const dust = Math.max(0, fbm(gas, u + 0.5, v) - 0.55) * 3 * band;
      const k = Math.max(0, cloud - dust * 0.8);
      img.data[o] = Math.min(255, 5 + k * (70 + mix * 80));
      img.data[o + 1] = Math.min(255, 5 + k * (30 + (1 - mix) * 70));
      img.data[o + 2] = Math.min(255, 12 + k * (110 + (1 - mix) * 40));
      img.data[o + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return finish(canvas);
}

/** A ragged, soft puff of grit for the storm's clouds. White, tinted by the material. */
export function puffTexture(kit: Kit, seed: number): THREE.CanvasTexture {
  const size = 128;
  const canvas = kit.canvas2d(size, size);
  const ctx = canvas.getContext('2d');
  if (!ctx) return finish(canvas);
  const layers = [makeNoise(seed, 4), makeNoise(seed + 1, 8), makeNoise(seed + 2, 16)];
  const img = ctx.createImageData(size, size);
  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      const dx = x / size - 0.5;
      const dy = y / size - 0.5;
      const r = Math.sqrt(dx * dx + dy * dy) * 2;
      const n = fbm(layers, x / size, y / size);
      // Fades to nothing well inside the square, so no sprite edge ever shows.
      const fall = Math.max(0, 1 - r / 0.95);
      const a = fall * fall * Math.max(0, n * 2 - 0.45) * 1.4;
      const o = (y * size + x) * 4;
      img.data[o] = 255; img.data[o + 1] = 255; img.data[o + 2] = 255;
      img.data[o + 3] = Math.min(255, a * 255);
    }
  }
  ctx.putImageData(img, 0, 0);
  return finish(canvas);
}

/** A propellant tank's paint: off-white with a stencil band, hazard tags and scorching. */
export function tankTexture(kit: Kit): THREE.CanvasTexture {
  const w = 256;
  const h = 128;
  const canvas = kit.canvas2d(w, h);
  const ctx = canvas.getContext('2d');
  if (!ctx) return finish(canvas);
  const rand = seeded(61);
  ctx.fillStyle = '#e6e1d6';
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = '#2c3b66';
  ctx.fillRect(0, 50, w, 22);
  ctx.fillStyle = '#e6e1d6';
  for (let i = 0; i < 8; i += 1) ctx.fillRect(14 + i * 30, 56, 14 + (i % 3) * 4, 10);
  ctx.fillStyle = '#ff6a1f';
  for (let i = 0; i < 4; i += 1) {
    const cx = 32 + i * 64;
    ctx.beginPath();
    ctx.moveTo(cx, 16);
    ctx.lineTo(cx + 12, 38);
    ctx.lineTo(cx - 12, 38);
    ctx.closePath();
    ctx.fill();
  }
  for (let i = 0; i < 60; i += 1) {
    ctx.fillStyle = `rgba(40, 30, 24, ${(0.05 + rand() * 0.2).toFixed(2)})`;
    ctx.beginPath();
    ctx.ellipse(rand() * w, rand() * h, 2 + rand() * 14, 1 + rand() * 6, rand() * Math.PI, 0, Math.PI * 2);
    ctx.fill();
  }
  return finish(canvas, true, true);
}

// What TOW draws over the view on the kit's HUD canvas: brackets on the
// piece the claw would grab, markers for the furnace and the station, red
// warnings on debris closing on the station, a tension ring around the aim
// point, and a red edge when the station is hit.
//
// Everything is placed inside the room the kit's own display leaves
// (hudroom.ts), worked out again from kit.hud.layout() every frame, so it
// holds on a wide view, an upright phone and a phone on its side.
import * as THREE from 'three';
import type { HudLayout } from '../platform/kit/types';
import { hudRoom, keepClear } from './hudroom';

export type MarkerKind = 'furnace' | 'station' | 'threat' | 'target' | 'held' | 'debris' | 'mine' | 'zap';

export interface Marker { pos: THREE.Vector3; kind: MarkerKind; label: string; size: number }

export interface OverlayState {
  camera: THREE.PerspectiveCamera;
  markers: Marker[];
  /** Tether tension against its limit, or -1 when nothing is held. */
  tension: number;
  /** 0 to 1: how close the tether is to snapping. */
  strain: number;
  /** 1 right after the station is hit, falling to 0. */
  hit: number;
  /** 0 to 1: station hull left. */
  hull: number;
  /** 0 to 1: how full the furnace flare is. 1 is ready. */
  charge: number;
  /** 1 right after a flare or a mine blast, falling to 0: a bright wash over the view. */
  flash: number;
  /** 0 to 1: the heart of the storm, a purple edge on the view. */
  surge: number;
  reducedMotion: boolean;
  time: number;
}

const COLORS: Record<MarkerKind, string> = {
  furnace: 'rgba(255, 150, 70, 0.95)',
  station: 'rgba(130, 230, 170, 0.9)',
  threat: 'rgba(255, 80, 60, 0.95)',
  target: 'rgba(120, 225, 255, 0.95)',
  held: 'rgba(255, 220, 120, 0.95)',
  debris: 'rgba(225, 232, 245, 0.45)',
  mine: 'rgba(255, 90, 220, 0.95)',
  zap: 'rgba(255, 90, 220, 0.95)',
};
const FONT = '600 13px system-ui, -apple-system, Segoe UI, sans-serif';
const v = new THREE.Vector3();

export function clearOverlay(canvas: HTMLCanvasElement): void {
  const ctx = canvas.getContext('2d');
  if (ctx) ctx.clearRect(0, 0, canvas.width, canvas.height);
}

export function drawOverlay(canvas: HTMLCanvasElement, layout: HudLayout, s: OverlayState): void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const w = canvas.width;
  const h = canvas.height;
  ctx.clearRect(0, 0, w, h);

  // Edges: a soft dark vignette, and red when the station is hit or failing.
  const corner = ctx.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.4, w / 2, h / 2, Math.hypot(w, h) * 0.58);
  corner.addColorStop(0, 'rgba(0, 0, 0, 0)');
  corner.addColorStop(1, 'rgba(0, 0, 0, 0.45)');
  ctx.fillStyle = corner;
  ctx.fillRect(0, 0, w, h);
  const failing = s.hull < 0.5 ? (s.reducedMotion ? 0.12 : 0.1 + 0.08 * Math.sin(s.time * 4)) : 0;
  const red = Math.min(0.7, failing + (s.reducedMotion ? 0 : s.hit * 0.55));
  if (red > 0.01) {
    const edge = ctx.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.3, w / 2, h / 2, Math.hypot(w, h) * 0.56);
    edge.addColorStop(0, 'rgba(200, 30, 20, 0)');
    edge.addColorStop(1, `rgba(200, 30, 20, ${red.toFixed(3)})`);
    ctx.fillStyle = edge;
    ctx.fillRect(0, 0, w, h);
  }

  if (!s.reducedMotion && s.flash > 0.01) {
    ctx.fillStyle = `rgba(255, 200, 150, ${(s.flash * 0.22).toFixed(3)})`;
    ctx.fillRect(0, 0, w, h);
  }
  if (s.surge > 0.01) {
    const edge = ctx.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.35, w / 2, h / 2, Math.hypot(w, h) * 0.6);
    edge.addColorStop(0, 'rgba(150, 40, 200, 0)');
    edge.addColorStop(1, `rgba(150, 40, 200, ${(s.surge * (s.reducedMotion ? 0.2 : 0.16 + 0.06 * Math.sin(s.time * 2))).toFixed(3)})`);
    ctx.fillStyle = edge;
    ctx.fillRect(0, 0, w, h);
  }

  const room = hudRoom(layout);
  const box = room.clear;
  ctx.save();
  keepClear(ctx, layout);
  ctx.font = FONT;
  ctx.textBaseline = 'middle';
  ctx.lineWidth = 2;

  // Tension ring around the aim point.
  const cx = w / 2;
  const cy = h / 2;
  if (s.tension >= 0) {
    const r = 34;
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.18)';
    ctx.beginPath();
    ctx.arc(cx, cy, r, Math.PI * 0.75, Math.PI * 2.25);
    ctx.stroke();
    const t = Math.min(1.25, s.tension);
    const col = t < 0.7 ? 'rgba(120, 225, 255, 0.95)' : t < 1 ? 'rgba(255, 210, 90, 0.95)' : 'rgba(255, 80, 60, 0.95)';
    ctx.strokeStyle = col;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(cx, cy, r, Math.PI * 0.75, Math.PI * 0.75 + Math.PI * 1.5 * Math.min(1, t));
    ctx.stroke();
    if (s.strain > 0.02) {
      ctx.strokeStyle = 'rgba(255, 80, 60, 0.9)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(cx, cy, r + 7, Math.PI * 0.75, Math.PI * 0.75 + Math.PI * 1.5 * Math.min(1, s.strain));
      ctx.stroke();
    }
    ctx.lineWidth = 2;
  }

  // Flare ready: a small orange diamond under the aim point.
  if (s.charge >= 1) {
    const by = cy + 52;
    const glow = s.reducedMotion ? 1 : 0.7 + 0.3 * Math.sin(s.time * 6);
    ctx.globalAlpha = glow;
    ctx.fillStyle = 'rgba(255, 150, 70, 0.95)';
    ctx.beginPath();
    ctx.moveTo(cx, by - 6); ctx.lineTo(cx + 6, by); ctx.lineTo(cx, by + 6); ctx.lineTo(cx - 6, by); ctx.closePath();
    ctx.fill();
    ctx.globalAlpha = 1;
  }

  // Markers.
  const pad = 22;
  for (const m of s.markers) {
    v.copy(m.pos).project(s.camera);
    const behind = v.z > 1;
    let x = (v.x * 0.5 + 0.5) * w;
    let y = (-v.y * 0.5 + 0.5) * h;
    if (behind) { x = w - x; y = h - y; }
    const inside = !behind && x > box.l + pad && x < box.r - pad && y > box.t + pad && y < box.b - pad;
    const color = COLORS[m.kind];
    const urgent = m.kind === 'threat' || m.kind === 'mine' || m.kind === 'zap';
    const pulse = urgent && !s.reducedMotion ? 0.75 + 0.25 * Math.sin(s.time * 10) : 1;
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.globalAlpha = pulse;
    if (inside) {
      // Projected size from the piece's radius.
      v.copy(m.pos);
      const dist = v.distanceTo(s.camera.position);
      const px = Math.max(m.kind === 'debris' ? 7 : 12, Math.min(90, (m.size / Math.max(dist, 1)) * (h / (2 * Math.tan((s.camera.fov * Math.PI) / 360)))));
      if (m.kind === 'furnace' || m.kind === 'station') {
        ctx.beginPath();
        ctx.moveTo(x, y - 9); ctx.lineTo(x + 7, y); ctx.lineTo(x, y + 9); ctx.lineTo(x - 7, y); ctx.closePath();
        ctx.stroke();
      } else if (m.kind === 'mine' || m.kind === 'zap') {
        // Mines: a ring with a cross, so they never read as something to grab.
        ctx.beginPath();
        ctx.arc(x, y, px, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(x - px * 0.6, y - px * 0.6); ctx.lineTo(x + px * 0.6, y + px * 0.6);
        ctx.moveTo(x + px * 0.6, y - px * 0.6); ctx.lineTo(x - px * 0.6, y + px * 0.6);
        ctx.stroke();
      } else {
        const k = px * 0.35;
        const corners: Array<[number, number]> = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
        for (const [sx, sy] of corners) {
          ctx.beginPath();
          ctx.moveTo(x + sx * px, y + sy * px - sy * k);
          ctx.lineTo(x + sx * px, y + sy * px);
          ctx.lineTo(x + sx * px - sx * k, y + sy * px);
          ctx.stroke();
        }
      }
      if (m.label) {
        ctx.textAlign = 'center';
        const below = y + px + 14;
        // Keep a grapple prompt off the kit's crosshair dot at the centre of the view.
        const ly = m.kind === 'furnace' || m.kind === 'station' ? y + 22 : m.kind !== 'debris' && Math.abs(below - h / 2) < 14 && Math.abs(x - w / 2) < 60 ? y - px - 14 : below;
        ctx.fillStyle = 'rgba(4, 8, 16, 0.55)';
        const tw = ctx.measureText(m.label).width + 10;
        ctx.fillRect(x - tw / 2, ly - 9, tw, 18);
        ctx.fillStyle = color;
        ctx.fillText(m.label, x, ly);
      }
    } else if (m.kind !== 'target' && m.kind !== 'held' && m.kind !== 'debris' && m.kind !== 'zap') {
      // Off screen: an arrow on the edge of the room, pointing the way.
      const dx = x - cx;
      const dy = y - cy;
      const len = Math.hypot(dx, dy) || 1;
      const ux = dx / len;
      const uy = dy / len;
      const hx = ux > 0 ? (box.r - pad - cx) / ux : ux < 0 ? (box.l + pad - cx) / ux : Infinity;
      const hy = uy > 0 ? (box.b - pad - cy) / uy : uy < 0 ? (box.t + pad - cy) / uy : Infinity;
      const reach = Math.max(0, Math.min(hx, hy));
      const ax = cx + ux * reach;
      const ay = cy + uy * reach;
      ctx.save();
      ctx.translate(ax, ay);
      ctx.rotate(Math.atan2(uy, ux));
      ctx.beginPath();
      ctx.moveTo(10, 0); ctx.lineTo(-6, -8); ctx.lineTo(-2, 0); ctx.lineTo(-6, 8); ctx.closePath();
      ctx.fill();
      ctx.restore();
      if (m.kind !== 'threat' && m.kind !== 'mine' && m.label) {
        ctx.textAlign = ux > 0.3 ? 'right' : ux < -0.3 ? 'left' : 'center';
        const tx = ax - ux * 18;
        const ty = ay - uy * 18 + (Math.abs(uy) < 0.5 ? 0 : 0);
        ctx.fillText(m.label, tx, ty);
      }
    }
    ctx.globalAlpha = 1;
  }
  ctx.restore();
}

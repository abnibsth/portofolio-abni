import type { Solid } from "./voxelize";

/**
 * Bentuk kuda catur dari kubus, menghadap ke kiri (ke arah nama).
 *
 * Tidak memakai file model 3D: siluetnya didefinisikan sebagai poligon lalu
 * diberi ketebalan. Ini menghemat satu unduhan, dan bentuknya bisa disetel
 * langsung dari angka-angka di bawah.
 */
type Point = readonly [x: number, y: number];

const BASE_TOP = 8.6;

const headOutline: Point[] = [
  [-5.2, 8],
  [-6.2, 11],
  [-5, 14.6],
  [-1.6, 18.2],
  [-3.4, 19.4],
  [-6.2, 18.2],
  [-9.4, 14.8],
  [-11.4, 14],
  [-13.4, 15.8],
  [-13.4, 18.2],
  [-10.8, 21.8],
  [-7.8, 26],
  [-6, 29],
  [-4.8, 30.4],
  [-3.6, 37],
  [-0.2, 31.6],
  [3.4, 30.2],
  [6.8, 26.6],
  [8.8, 21],
  [9.2, 14.6],
  [7.6, 8],
];

/** Profil alas: [tinggi maksimum, radius], dari bawah ke atas. */
const baseProfile: Point[] = [
  [2.2, 11],
  [3, 10.2],
  [4, 9],
  [5.2, 9.8],
  [6.2, 8.4],
  [7.2, 7.6],
  [BASE_TOP, 8.6],
];

function insideOutline(x: number, y: number): boolean {
  let inside = false;
  for (let i = 0, j = headOutline.length - 1; i < headOutline.length; j = i++) {
    const [xi, yi] = headOutline[i];
    const [xj, yj] = headOutline[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi)
      inside = !inside;
  }
  return inside;
}

function distanceToOutline(x: number, y: number): number {
  let best = Infinity;
  for (let i = 0, j = headOutline.length - 1; i < headOutline.length; j = i++) {
    const [ax, ay] = headOutline[j];
    const [bx, by] = headOutline[i];
    const dx = bx - ax;
    const dy = by - ay;
    const t = Math.min(
      1,
      Math.max(0, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy)),
    );
    best = Math.min(best, Math.hypot(x - ax - dx * t, y - ay - dy * t));
  }
  return best;
}

function isFilled(x: number, y: number, z: number): boolean {
  if (y < 0) return false;
  if (y < BASE_TOP) {
    const layer = baseProfile.find(([top]) => y < top);
    return layer !== undefined && Math.hypot(x, z) <= layer[1];
  }
  if (!insideOutline(x, y)) return false;

  const depth = Math.abs(z);
  const edge = distanceToOutline(x, y);

  // Dua telinga terpisah, bukan satu puncak di tengah.
  if (y > 30.8) return depth >= 0.9 && depth <= 2.9;

  // Leher tebal di bawah, kepala ramping, pipi menonjol, moncong mengecil.
  const muzzle = Math.min(1, Math.max(0, (-x - 5) / 6));
  const cheek = Math.max(0, 1 - Math.hypot(x + 2.6, y - 23) / 4.6);
  const full = 5.2 - (y - BASE_TOP) * 0.075 - muzzle * 1.1 + cheek * 1.3;
  const half = full * Math.sqrt(Math.min(1, (edge + 0.5) / 2.8));
  if (depth > half) return false;

  const nearSurface = depth > half - 1.6;
  const isEye = Math.hypot(x + 6, y - 25.2) < 1.4;
  const isNostril = Math.hypot(x + 11.9, y - 17.4) < 0.8;
  const isMouth = x < -8.6 && Math.abs(y - (15.9 - (x + 8.6) * 0.06)) < 0.4;
  if (nearSurface && (isEye || isNostril || isMouth)) return false;

  // Surai: alur miring di sepanjang tengkuk.
  const isMane = x > 1.5 && y > 11 && edge < 2.4;
  return !(isMane && (y + x * 0.5) % 3.4 < 0.9);
}

export const knight: Solid = { height: 37, isFilled };

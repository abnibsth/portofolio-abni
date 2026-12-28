import { knight } from "./knight-shape";
import { VOXEL_SIZE, voxelize, type Solid } from "./voxelize";

/**
 * Satu bidak per section. Selain kuda, semuanya simetris putar, jadi cukup
 * ditulis sebagai profil [tinggi, radius] ditambah detail mahkotanya.
 */
type Profile = ReadonlyArray<readonly [y: number, radius: number]>;

/** Alas yang sama untuk semua bidak supaya terlihat sebagai satu set. */
const base: Profile = [
  [0, 11],
  [2.2, 11],
  [2.2, 10.2],
  [3, 10.2],
  [3, 9],
  [4, 9],
  [4, 9.8],
  [5.2, 9.8],
  [5.2, 8.4],
  [7, 7.6],
];

/** Radius pada ketinggian y. Dua titik dengan y sama membentuk undakan. */
function radiusAt(profile: Profile, y: number): number {
  for (let i = 1; i < profile.length; i++) {
    const [y0, r0] = profile[i - 1];
    const [y1, r1] = profile[i];
    if (y >= y0 && y < y1) return r0 + ((r1 - r0) * (y - y0)) / (y1 - y0);
  }
  return 0;
}

function turned(height: number, upper: Profile, isDetail: Solid["isFilled"]): Solid {
  const profile = [...base, ...upper];
  return {
    height,
    isFilled: (x, y, z) =>
      y >= 0 && (Math.hypot(x, z) < radiusAt(profile, y) || isDetail(x, y, z)),
  };
}

const inBall = (
  x: number,
  y: number,
  z: number,
  centerY: number,
  radius: number,
  stretch = 1,
) => Math.hypot(x, (y - centerY) / stretch, z) < radius;

const pawn = turned(
  28,
  [
    [8, 6.6],
    [12, 4.4],
    [17, 3.6],
    [17, 6],
    [18.4, 6],
    [18.4, 4],
  ],
  (x, y, z) => inBall(x, y, z, 22.4, 5.3),
);

const bishop = turned(
  36,
  [
    [8, 6.4],
    [13, 4.2],
    [20, 3.5],
    [20, 5.8],
    [21.4, 5.8],
    [21.4, 4.4],
    [22.4, 4],
  ],
  (x, y, z) => {
    if (inBall(x, y, z, 34.2, 1.6)) return true;
    // Celah miring khas topi uskup.
    const isSlit = x > -1 && Math.abs(y - 27.6 - x * 0.9) < 0.75;
    return y > 21 && !isSlit && inBall(x, y, z, 27.2, 5, 1.32);
  },
);

const rook = turned(
  30,
  [
    [8, 7],
    [13, 5.6],
    [20, 5.2],
    [20, 6.6],
    [21.4, 7.6],
    [24, 7.6],
  ],
  (x, y, z) => {
    const radius = Math.hypot(x, z);
    if (y < 24 || y > 28.6 || radius > 7.6 || radius < 4.8) return false;
    // Enam gerigi benteng di atas dinding yang berongga.
    return y < 25.4 || Math.cos(Math.atan2(z, x) * 6) > -0.25;
  },
);

const queen = turned(
  38,
  [
    [8, 6.6],
    [14, 4.2],
    [24, 3.5],
    [24, 6],
    [25.4, 6],
    [25.4, 4.4],
    [26.4, 4],
    [31, 6.4],
  ],
  (x, y, z) => {
    const radius = Math.hypot(x, z);
    if (inBall(x, y, z, 36, 1.7) || (y > 30 && inBall(x, y, z, 31, 4.6))) return true;
    // Delapan ujung mahkota yang melebar ke atas.
    return (
      y >= 31 &&
      y < 34 &&
      radius > 4.8 &&
      radius < 6.4 + (y - 31) * 0.3 &&
      Math.cos(Math.atan2(z, x) * 8) > (y - 31) * 0.3 - 0.4
    );
  },
);

const king = turned(
  41,
  [
    [8, 6.8],
    [14, 4.5],
    [25, 3.8],
    [25, 6.2],
    [26.4, 6.2],
    [26.4, 4.6],
    [27.4, 4.2],
    [32.6, 6.4],
    [33.4, 6],
    [35.2, 2],
  ],
  (x, y, z) => {
    if (y < 34 || y > 41) return false;
    // Salib dua arah, supaya terbaca dari sudut putar mana pun.
    const near = Math.min(Math.abs(x), Math.abs(z));
    const far = Math.max(Math.abs(x), Math.abs(z));
    return near < 1.2 && (far < 1.2 || (Math.abs(y - 38.2) < 1.2 && far < 3.2));
  },
);

export const chessPieces = { pawn, knight, bishop, rook, queen, king };

export type ChessPiece = keyof typeof chessPieces;

/** Kubus siap tampil beserta ukuran yang dibutuhkan kamera dan bayangan. */
export type Model = {
  cubes: Float32Array;
  cubeSize: number;
  width: number;
  height: number;
  /** Jarak antar bidak pada barisan; tidak ada untuk bidak tunggal. */
  spacing?: number;
};

const LINEUP_SPACING = 27;
/** Kubus barisan lebih besar, supaya enam bidak tetap ringan dihitung. */
const LINEUP_CUBE = 1.15;

/** Satu bidak, atau "lineup": keenamnya berjajar dari terendah ke tertinggi. */
export function buildModel(name: ChessPiece | "lineup"): Model {
  if (name !== "lineup") {
    const solid = chessPieces[name];
    return { cubes: voxelize(solid), cubeSize: VOXEL_SIZE, width: 29, height: solid.height };
  }

  const solids = Object.values(chessPieces);
  const height = Math.max(...solids.map((solid) => solid.height));
  const parts = solids.map((solid, index) => {
    const cubes = voxelize(solid, LINEUP_CUBE);
    const shiftX = (index - (solids.length - 1) / 2) * LINEUP_SPACING;
    // Semua bidak berdiri di lantai yang sama, bukan berpusat di tengah.
    const shiftY = (solid.height - height) / 2;
    return cubes.map((value, i) => value + (i % 3 === 0 ? shiftX : i % 3 === 1 ? shiftY : 0));
  });

  const cubes = new Float32Array(parts.reduce((sum, part) => sum + part.length, 0));
  let offset = 0;
  for (const part of parts) {
    cubes.set(part, offset);
    offset += part.length;
  }
  return {
    cubes,
    cubeSize: LINEUP_CUBE,
    width: solids.length * LINEUP_SPACING,
    height,
    spacing: LINEUP_SPACING,
  };
}

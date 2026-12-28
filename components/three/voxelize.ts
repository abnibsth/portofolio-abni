/** Bentuk padat yang bisa diubah menjadi kubus-kubus kecil. */
export type Solid = {
  /** Tinggi total, dipakai untuk memusatkan bentuk dan membingkai kamera. */
  height: number;
  isFilled: (x: number, y: number, z: number) => boolean;
};

/** Jarak antar kubus. Makin kecil makin detail, tapi jumlah kubusnya naik. */
export const VOXEL_SIZE = 0.74;

/** Separuh lebar kisi yang diperiksa; semua bidak muat di dalamnya. */
const REACH = 20;

/**
 * Posisi semua kubus permukaan sebagai [x, y, z, x, y, z, …], berpusat di 0.
 * Kubus yang tertutup di enam sisinya dibuang karena tidak pernah terlihat.
 */
export function voxelize({ height, isFilled }: Solid, s = VOXEL_SIZE): Float32Array {
  const out: number[] = [];
  for (let y = 0; y < height; y += s) {
    for (let i = -REACH; i <= REACH; i++) {
      for (let j = -REACH; j <= REACH; j++) {
        const x = i * s;
        const z = j * s;
        if (!isFilled(x, y, z)) continue;
        const hidden =
          isFilled(x + s, y, z) &&
          isFilled(x - s, y, z) &&
          isFilled(x, y + s, z) &&
          isFilled(x, y - s, z) &&
          isFilled(x, y, z + s) &&
          isFilled(x, y, z - s);
        if (!hidden) out.push(x, y - height / 2, z);
      }
    }
  }
  return new Float32Array(out);
}

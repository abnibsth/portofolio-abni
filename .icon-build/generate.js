/**
 * One-off generator: bikin ikon situs yang benar-benar valid dari foto profil.
 *
 * Latar belakang: app/favicon.ico, app/icon.png, dan public/favicon.ico
 * sebelumnya adalah berkas JPEG 222 KB yang hanya diganti ekstensinya oleh
 * copy-icon-workspace.js / replace-favicon-workspace.js. Browser menolak .ico
 * yang isinya JPEG, dan .png yang isinya JPEG disajikan dengan Content-Type
 * yang salah.
 *
 * Skrip ini dijalankan sekali; keluarannya berkas statis yang ikut di-commit.
 * Jalankan ulang hanya kalau foto sumbernya diganti:
 *   node .icon-build/generate.js
 */
const fs = require("fs");
const path = require("path");
const sharp = require("sharp");

const root = path.join(__dirname, "..");
const source = path.join(root, "public/images/abni-photo.jpg");

/** Potongan lingkaran, meniru tampilan app/icon.tsx sebelumnya. */
async function circle(size) {
  const mask = Buffer.from(
    `<svg width="${size}" height="${size}"><circle cx="${size / 2}" cy="${size / 2}" r="${size / 2}" fill="#fff"/></svg>`,
  );

  return sharp(source)
    .resize(size, size, { fit: "cover", position: "centre" })
    .composite([{ input: mask, blend: "dest-in" }])
    // Kuantisasi palet memangkas ukuran drastis tanpa perbedaan kasatmata
    // pada kotak sekecil ini.
    .png({ compressionLevel: 9, palette: true, quality: 90, effort: 10 })
    .toBuffer();
}

/** Bungkus beberapa PNG jadi satu container .ico multi-ukuran. */
function buildIco(images) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // 1 = icon
  header.writeUInt16LE(images.length, 4);

  let offset = 6 + images.length * 16;
  const entries = [];

  for (const { size, data } of images) {
    const entry = Buffer.alloc(16);
    entry.writeUInt8(size >= 256 ? 0 : size, 0); // 0 berarti 256
    entry.writeUInt8(size >= 256 ? 0 : size, 1);
    entry.writeUInt8(0, 2); // palet
    entry.writeUInt8(0, 3); // reserved
    entry.writeUInt16LE(1, 4); // color planes
    entry.writeUInt16LE(32, 6); // bit per pixel
    entry.writeUInt32LE(data.length, 8);
    entry.writeUInt32LE(offset, 12);
    entries.push(entry);
    offset += data.length;
  }

  return Buffer.concat([header, ...entries, ...images.map((i) => i.data)]);
}

(async () => {
  if (!fs.existsSync(source)) {
    console.error("Foto sumber tidak ditemukan:", source);
    process.exit(1);
  }

  const [i16, i32, i48, i192, i180] = await Promise.all(
    [16, 32, 48, 192, 180].map(circle),
  );

  const targets = [
    ["app/favicon.ico", buildIco([
      { size: 16, data: i16 },
      { size: 32, data: i32 },
      { size: 48, data: i48 },
    ])],
    ["app/icon.png", i192],
    ["app/apple-icon.png", i180],
  ];

  for (const [relative, data] of targets) {
    const target = path.join(root, relative);
    fs.writeFileSync(target, data);
    console.log(`${relative.padEnd(22)} ${(data.length / 1024).toFixed(1)} KB`);
  }
})();

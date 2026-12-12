// Importa las fotos de /colecciones (Startup, Vibecoders, Hackathon, rumores, etc.).
//
// Uso:  node scripts/navidad/import-colecciones.mjs <carpeta-con-fotos> [--force]
//
// Toma los archivos cat-NNN-nombre.png (NNN desde 178), los reduce a 1200 px, los guarda en WebP
// en public/images-products/t-shirt/colecciones/polo-NNN.webp y anota la ruta en
// lib/local-data/colecciones-fotos.json. Un diseño aparece en /colecciones en cuanto tiene foto.
// Si un número tiene varias versiones (cat-NNN-vK), gana la más alta.

import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const IMAGE_DIR = path.join(ROOT, "public/images-products/t-shirt/colecciones");
const MANIFEST = path.join(ROOT, "lib/local-data/colecciones-fotos.json");

const args = process.argv.slice(2);
const force = args.includes("--force");
const source = args.find((a) => !a.startsWith("--"));
if (!source) {
  console.error('Falta la carpeta. Ej.: node scripts/navidad/import-colecciones.mjs "C:/ruta/fotos"');
  process.exit(1);
}

mkdirSync(IMAGE_DIR, { recursive: true });
const manifest = existsSync(MANIFEST) ? JSON.parse(readFileSync(MANIFEST, "utf8")) : {};

const NAME = /^cat-0*(\d{3})(?:-v(\d+))?\b.*\.(png|jpe?g|webp)$/i;
const best = new Map();
const ignored = [];
for (const file of readdirSync(source)) {
  const m = file.match(NAME);
  if (!m) {
    if (/\.(png|jpe?g|webp)$/i.test(file)) ignored.push(file);
    continue;
  }
  const n = Number(m[1]);
  const v = Number(m[2] ?? 0);
  if (!best.has(n) || v > best.get(n).v) best.set(n, { file, v });
}

let imported = 0;
let skipped = 0;
for (const [n, { file }] of [...best].sort((a, b) => a[0] - b[0])) {
  const name = `polo-${n}.webp`;
  const out = path.join(IMAGE_DIR, name);
  if (existsSync(out) && manifest[n] && !force) {
    skipped++;
    continue;
  }
  await sharp(path.join(source, file))
    .resize(1200, 1500, { fit: "inside", withoutEnlargement: true })
    .webp({ quality: 82 })
    .toFile(out);
  manifest[n] = `/images-products/t-shirt/colecciones/${name}`;
  imported++;
  console.log(`  #${n} ← ${file}`);
}

const sorted = Object.fromEntries(
  Object.entries(manifest).sort((a, b) => Number(a[0]) - Number(b[0])),
);
writeFileSync(MANIFEST, JSON.stringify(sorted, null, 2) + "\n");
console.log(`${imported} importadas · ${skipped} ya existían (usa --force para reemplazarlas)`);
if (ignored.length) console.log(`Sin número cat-NNN, no se importaron: ${ignored.join(", ")}`);

// Importa las fotos de Gemini a la web y actualiza el catálogo de Navidad.
//
// Uso:  node scripts/navidad/import-images.mjs <carpeta-con-fotos> [--force]
//
// Toma los archivos cuyo nombre empieza con polo-negro-NN (p. ej. polo-negro-07-depuracion.png,
// como pide el documento de prompts), los reduce a 1200 px, los guarda en WebP como
// public/images-products/t-shirt/navidad/polo-negro-NNN.webp y regenera navidad-2026.json.
// Un diseño aparece en /navidad en cuanto tiene su foto. Con --force reemplaza fotos ya importadas.

import { existsSync, mkdirSync, readdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { build, DEFAULT_DOC, imageFileName } from "./build-catalog.mjs";

const ROOT = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../..",
);
const IMAGE_DIR = path.join(ROOT, "public/images-products/t-shirt/navidad");

const args = process.argv.slice(2);
const force = args.includes("--force");
const source = args.find((a) => !a.startsWith("--"));
if (!source) {
  console.error(
    'Falta la carpeta. Ej.: node scripts/navidad/import-images.mjs "C:/ruta/fotos-gemini"',
  );
  process.exit(1);
}

mkdirSync(IMAGE_DIR, { recursive: true });

// polo-negro-07.png, polo-negro-07-depuracion.png o polo-negro-07-v3.png (de descargar-gemini.js)
const NAME = /^polo-negro-0*(\d{1,3})(?:-v(\d+))?\b.*\.(png|jpe?g|webp)$/i;
let imported = 0;
let skipped = 0;
const ignored = [];

// Si un número tiene varias versiones, gana la más alta (la última que generó Gemini)
const best = new Map();
const versions = new Map();
for (const file of readdirSync(source)) {
  const m = file.match(NAME);
  if (!m) {
    if (/\.(png|jpe?g|webp)$/i.test(file)) ignored.push(file);
    continue;
  }
  const n = Number(m[1]);
  if (n < 1 || n > 999) {
    ignored.push(file);
    continue;
  }
  const v = Number(m[2] ?? 0);
  versions.set(n, (versions.get(n) ?? 0) + 1);
  if (!best.has(n) || v > best.get(n).v) best.set(n, { file, v });
}

for (const [n, { file }] of [...best].sort((a, b) => a[0] - b[0])) {
  const out = path.join(IMAGE_DIR, imageFileName(n));
  if (existsSync(out) && !force) {
    skipped++;
    continue;
  }
  await sharp(path.join(source, file))
    .resize(1200, 1500, { fit: "inside", withoutEnlargement: true })
    .webp({ quality: 82 })
    .toFile(out);
  imported++;
  const count = versions.get(n);
  console.log(`  #${n} ← ${file}${count > 1 ? ` (había ${count} versiones)` : ""}`);
}

console.log(
  `${imported} importadas · ${skipped} ya existían (usa --force para reemplazarlas)`,
);
if (ignored.length) {
  console.log(
    `Sin número, no se importaron (renómbralas a polo-negro-NN-nombre): ${ignored.join(", ")}`,
  );
}
build(DEFAULT_DOC);

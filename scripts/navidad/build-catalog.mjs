// Genera lib/local-data/navidad-2026.json a partir del documento de prompts de Gemini.
//
// Uso:  node scripts/navidad/build-catalog.mjs [ruta/al/lote-gemini-nano-banana.md]
//
// Cada "### Prompt N: título" del documento es un diseño. Un diseño se publica en la web
// solo cuando existe su foto en public/images-products/t-shirt/navidad/polo-negro-NNN.webp
// (la deja ahí scripts/navidad/import-images.mjs). Sin foto, queda en el JSON pero oculto.

import { existsSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../..",
);
const DEFAULT_DOC = path.resolve(
  ROOT,
  "../../../../selling/navidad/lote-gemini-nano-banana.md",
);
const IMAGE_DIR = path.join(ROOT, "public/images-products/t-shirt/navidad");
const OUT = path.join(ROOT, "lib/local-data/navidad-2026.json");

// Series que ve el cliente, en el orden en que aparecen en /navidad.
export const SERIES = [
  {
    slug: "cuota-y-tokens",
    name: "Cuota y tokens",
    description: "Para quien vive pendiente de la barra de uso.",
  },
  {
    slug: "frases-ia",
    name: "Frases de IA",
    description: "Lo que todos pensamos al programar con IA.",
  },
  {
    slug: "terminal-y-github",
    name: "Terminal y GitHub",
    description: "Commits, deploys y código de una línea.",
  },
  {
    slug: "seguridad",
    name: "Seguridad",
    description: "Cifrado, contraseñas y zero trust.",
  },
  {
    slug: "duos-y-familia",
    name: "Dúos y familia",
    description: "Para regalar en pareja, en equipo o a la familia.",
  },
  {
    slug: "ano-nuevo-2027",
    name: "Año nuevo 2027",
    description: "Deseos de dev para el próximo año.",
  },
];

// Qué prompt va en qué serie. Rangos inclusivos.
const SERIES_BY_PROMPT = {
  "cuota-y-tokens": [
    [2, 6],
    [9, 9],
    [11, 38],
    [79, 88],
  ],
  "frases-ia": [
    [39, 43],
    [51, 52],
    [57, 59],
    [62, 62],
    [71, 78],
  ],
  "terminal-y-github": [
    [1, 1],
    [7, 7],
    [10, 10],
    [44, 50],
    [53, 56],
    [60, 61],
    [63, 70],
  ],
  "duos-y-familia": [[89, 98]],
  seguridad: [
    [99, 103],
    [107, 113],
  ],
  "ano-nuevo-2027": [
    [8, 8],
    [104, 106],
  ],
};

// Lotes 1 a 3 del documento ("las 10 más importantes") más los que abren cada capítulo
// de /navidad (lib/navidad-relato.ts). Salen en los rieles de la home y sirven para anuncios.
const FEATURED = new Set([
  1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 43, 53, 65, 77, 95, 106, 111,
]);

// Títulos para la tienda cuando el encabezado del documento es un nombre interno.
// Se usa la frase que va impresa en el polo.
const TITLE_OVERRIDES = {
  1: "diciembre: 0 commits. 1 panetón.",
  2: "ya no reviso bugs. reviso mi uso.",
  3: "mi mayor temor ya no es el deploy del viernes.",
  4: "nivel de alerta: uso al 95%.",
  5: "claudio, hazme un sistema operativo.",
  6: "claudio descansa hasta las 9:10 pm.",
  7: "depuración: antes y ahora.",
  8: "deploy 2027: sin bugs, dijo la ia.",
  9: "tokens: límite de uso alcanzado.",
  10: "antes y ahora con ia.",
  36: "lunes: uso al 10%.",
  37: "jueves: uso al 95%.",
  44: "git log --2026: colgado desde enero.",
  45: "los cuadros vacíos eran de panetón.",
  46: "monkya: feliz navidad.",
  47: "commits por hora: el pico fue a las 11 pm del 24.",
  48: "uptime: 364 días. diciembre no cuenta.",
  49: "racha: 1 día. el panetón ganó.",
  52: "fiel a mi ia hasta que se acaba la cuota.",
  56: "aprobé 40 cambios sin leer para ir a cenar.",
  63: "// feliz navidad (árbol de código)",
  64: "frágil: contiene bugs.",
  65: "recibo 2026: un año de chamba.",
  95: "en este equipo...",
  96: "...nadie sabe...",
  97: "...por qué compila...",
  98: "...pero funciona.",
  107: "fin del cifrado: mi contraseña es 123456.",
  108: "mi contraseña es 123456. la ia ni se va a esforzar.",
  109: "cambia tu cifrado, no a tu pareja. (versión chaqueta)",
  110: "cambia tu cifrado, no a tu pareja. (versión celular)",
};

function seriesFor(n) {
  for (const [slug, ranges] of Object.entries(SERIES_BY_PROMPT)) {
    if (ranges.some(([a, b]) => n >= a && n <= b)) return slug;
  }
  return null;
}

function slugify(text) {
  return text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60)
    .replace(/-+$/g, "");
}

export const imageFileName = (n) =>
  `polo-negro-${String(n).padStart(3, "0")}.webp`;

function build(docPath) {
  const doc = readFileSync(docPath, "utf8");
  const designs = [];
  for (const m of doc.matchAll(/^### Prompt (\d+):\s*(.+)$/gm)) {
    const n = Number(m[1]);
    // Quita comillas envolventes: "tienes toda la razón." → tienes toda la razón.
    const title = TITLE_OVERRIDES[n] ?? m[2].trim().replace(/^"(.*)"$/, "$1");
    const series = seriesFor(n);
    if (!series)
      throw new Error(
        `El prompt ${n} no tiene serie asignada en SERIES_BY_PROMPT`,
      );

    const file = imageFileName(n);
    designs.push({
      n,
      title,
      series,
      featured: FEATURED.has(n),
      handle: `polo-navidad-${String(n).padStart(3, "0")}-${slugify(title)}`,
      image: existsSync(path.join(IMAGE_DIR, file))
        ? `/images-products/t-shirt/navidad/${file}`
        : null,
    });
  }

  const numbers = designs.map((d) => d.n);
  const dupes = numbers.filter((n, i) => numbers.indexOf(n) !== i);
  if (dupes.length)
    throw new Error(`Prompts repetidos en el documento: ${dupes.join(", ")}`);

  writeFileSync(
    OUT,
    `${JSON.stringify({ series: SERIES, designs }, null, 2)}\n`,
    "utf8",
  );

  const published = designs.filter((d) => d.image).length;
  console.log(
    `${designs.length} diseños leídos · ${published} con foto (publicados) · ${designs.length - published} esperando foto`,
  );
  for (const s of SERIES) {
    const inSeries = designs.filter((d) => d.series === s.slug);
    console.log(
      `  ${s.name.padEnd(20)} ${inSeries.filter((d) => d.image).length}/${inSeries.length}`,
    );
  }
  console.log(`→ ${path.relative(ROOT, OUT)}`);
}

if (
  process.argv[1] &&
  fileURLToPath(import.meta.url) === path.resolve(process.argv[1])
) {
  build(path.resolve(process.argv[2] ?? DEFAULT_DOC));
}

export { build, DEFAULT_DOC };

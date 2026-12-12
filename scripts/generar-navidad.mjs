// Genera las imágenes de la temporada navideña con Gemini (Nano Banana 3).
// Corre solo en local: la clave se lee de .env y nunca llega al navegador.
//
// Uso:
//   node scripts/generar-navidad.mjs              -> genera todas
//   node scripts/generar-navidad.mjs regalo taller -> solo esas
// Variables opcionales: GEMINI_KEY_VAR (por defecto GEMINI_API_KEY de .env.local), GEMINI_IMAGE_MODEL.
//
// Las salidas crudas quedan en scripts/navidad-raw/ (ignorada por git).
// Las ilustraciones con fondo magenta se recortan después a PNG/WebP transparente.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = join(ROOT, "scripts", "navidad-raw");
const BRANDING = join(ROOT, "..", "..", "..", "..", "selling", "navidad");
const MODEL = process.env.GEMINI_IMAGE_MODEL || "gemini-nano-banana-3";
const KEY_VAR = process.env.GEMINI_KEY_VAR || "GEMINI_API_KEY";

const env = [".env.local", ".env"]
  .map((f) => {
    try {
      return readFileSync(join(ROOT, f), "utf8");
    } catch {
      return "";
    }
  })
  .join("\n");
const KEY = env.match(new RegExp(`^${KEY_VAR}=["']?([^"'\\r\\n]+)`, "m"))?.[1];
if (!KEY) throw new Error(`No encontré ${KEY_VAR} en .env.local ni en .env`);

const ref = (path) => ({
  inlineData: {
    mimeType: path.endsWith(".png") ? "image/png" : "image/jpeg",
    data: readFileSync(path).toString("base64"),
  },
});

const LOGO = join(ROOT, "public", "brand", "logo.png");
const ETIQUETA = join(ROOT, "public", "brand", "etiqueta-origen.jpg");
const ARBOL = join(BRANDING, "diseno-1-github-navidad.png");
const TOKENS = join(BRANDING, "diseno-2-tokens-navidad.png");

const MONO =
  "The character is the Monkya monkey mascot from the reference logo: golden-yellow fur, X-shaped eyes, tongue sticking out, round ears. Keep the character identical to the references.";
const ESTILO =
  "Illustration style: bold flat vector cartoon, thick uniform black outlines, flat colors with minimal shading, exactly like the reference artwork. Palette limited to golden yellow #F2CD4E, Santa red #D92B2B, white, black and commit greens (#0E4429, #26A641, #39D353). No gradients, no glitter, no bokeh, no 3D render, no extra text unless asked.";
const FONDO =
  "Background: a perfectly flat, uniform solid magenta #FF00FF filling the whole canvas, with no shadows, no floor and no texture, so it can be cut out cleanly. Do not use magenta anywhere on the subject.";
const FOTO =
  "Photorealistic e-commerce product photo, ghost mannequin front view of a black crew-neck cotton t-shirt, centered, soft even studio light, plain light warm gray background #E9E7E1, no person, no props, no watermark. The print is sharp, flat, screen-printed look, placed on the chest, sized like a real t-shirt print.";

// Foto del hero de la historia: la etiqueta tejida del cuello, en alta resolución.
const ETIQUETA_FOTO = (polo) =>
  `Photorealistic macro product photograph, vertical 4:5. Close-up of the inside back neck of a ${polo} heavyweight Peruvian pima cotton crew-neck t-shirt, lying flat and slightly folded, seen from above at a gentle angle. Sewn just below the neck seam is a small rectangular woven label, black, with a golden-yellow #F2CD4E box containing the word "MONKYA" in black bold geometric capitals, and next to it the round Monkya monkey head emblem (X-shaped eyes, tongue out) woven in golden yellow outline. Copy the label design exactly from the first reference photo and the emblem from the logo reference; the only text in the whole image is "MONKYA". The label is woven damask: visible fine thread texture, crisp stitched edges with small corner stitches. The cotton shows a soft, fine jersey knit and a clean double-needle rib collar. Soft natural window light from the upper left, shallow depth of field with the label in razor-sharp focus, plain light warm gray background #E8E6E0 at the top. No hands, no props, no watermark, no extra text. Ultra sharp, high detail, premium apparel brand look.`;

const JOBS = {
  "etiqueta-negro": {
    aspect: "4:5",
    refs: [ETIQUETA, LOGO],
    prompt: ETIQUETA_FOTO("black (#111111)"),
  },
  "etiqueta-beige": {
    aspect: "4:5",
    refs: [ETIQUETA, LOGO],
    prompt: ETIQUETA_FOTO("warm sand beige (#D9C3A5)"),
  },
  "mono-arbol": {
    aspect: "4:5",
    refs: [ARBOL, LOGO],
    prompt: `Reproduce the first reference illustration as faithfully as possible (monkey in Santa hat and red jacket placing a yellow star on top of a Christmas tree made of GitHub contribution squares with yellow string lights). Keep composition, proportions and colors. ${MONO} ${ESTILO} ${FONDO}`,
  },
  "mono-gorro": {
    aspect: "1:1",
    refs: [LOGO],
    prompt: `Recreate this exact monkey head logo, same shapes and colors, and add a red Santa hat with white fur trim and pom-pom, slightly tilted, sitting naturally on the head. Only the head with the hat, centered, with generous margin. ${ESTILO} ${FONDO}`,
  },
  "mono-paneton": {
    aspect: "4:5",
    refs: [LOGO, TOKENS],
    prompt: `${MONO} The monkey wears a Santa hat and a red Santa jacket and sits relaxed, holding a steaming mug of hot chocolate in one hand and a slice of Peruvian panetón (tall dome-shaped panettone with raisins and candied fruit) on a small plate in the other. A closed laptop with a small Monkya monkey sticker rests beside him. Happy, satisfied mood: work is done for the year. Full body, centered. ${ESTILO} ${FONDO}`,
  },
  taller: {
    aspect: "16:9",
    refs: [LOGO, ARBOL],
    prompt: `"Santa's workshop" for software agents. ${MONO} The big monkey dressed as Santa stands on the left holding a mug of hot chocolate and supervising. To his right, four smaller monkey elves in green elf hats work in a row, each one at a small task, each with a clearly readable rectangular name tag on the chest, from left to right: "CODE" (typing on a laptop), "REVIEW" (stamping papers without reading, holding a big rubber stamp), "TOKEN-0" (asleep over an empty battery icon), "DEPLOY" (pushing a red button while sparks fly). The four tags must be spelled exactly CODE, REVIEW, TOKEN-0, DEPLOY and nothing else is written. Wide horizontal composition, characters on one baseline. ${ESTILO} ${FONDO}`,
  },
  regalo: {
    aspect: "1:1",
    refs: [ETIQUETA, LOGO],
    prompt: `An open red gift box with a golden-yellow ribbon and bow, seen from a three-quarter top angle. Inside, a neatly folded black cotton t-shirt shows its collar with a small woven label: black label with the yellow MONKYA wordmark and monkey head, like in the photo reference. A small kraft paper tag hangs from the ribbon with a little yellow monkey head drawn on it. ${ESTILO} ${FONDO}`,
  },
  "polo-arbol": {
    aspect: "1:1",
    refs: [ARBOL],
    prompt: `${FOTO} The chest print is exactly the reference artwork (monkey in Santa hat placing a star on a tree made of green contribution squares), reproduced faithfully, without its square black background so it blends with the black fabric.`,
  },
  "polo-tokens": {
    aspect: "1:1",
    refs: [TOKENS],
    prompt: `${FOTO} The chest print is exactly the reference two-panel comic (monkey in Santa hat with full green battery, then empty red battery), reproduced faithfully as a vertical rectangle with its cream border.`,
  },
  "polo-merry-merge": {
    aspect: "1:1",
    refs: [LOGO],
    prompt: `${FOTO} The chest print: a Christmas tree drawn as a git branch graph (colored commit dots connected by lines that branch and merge, forming a triangle tree shape, dots in greens and the top dot replaced by a yellow star), and under it the text "Merry Merge" in a bold rounded sans-serif in golden yellow #F2CD4E. A small monkey head with a Santa hat (from the reference logo) peeks from behind the tree trunk. The text must read exactly "Merry Merge".`,
  },
  "polo-commit": {
    aspect: "1:1",
    refs: [LOGO],
    prompt: `${FOTO} The chest print: a simple terminal window (black window with thin white outline and three small dots in the title bar) with a red Santa hat hanging on its top-left corner. Inside, in a monospace font, two lines: "$ git commit -m \\"Feliz Navidad\\"" in white, and below "[main 2412] 1 file changed, 0 bugs" in green #39D353. Text must be spelled exactly like that.`,
  },
};

async function generar(id) {
  const job = JOBS[id];
  if (!job) throw new Error(`No existe el trabajo ${id}`);
  const body = {
    contents: [{ parts: [{ text: job.prompt }, ...job.refs.map(ref)] }],
    generationConfig: {
      responseModalities: ["IMAGE"],
      imageConfig: { aspectRatio: job.aspect, ...(process.env.IMAGE_SIZE && { imageSize: process.env.IMAGE_SIZE }) },
    },
  };
  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`,
    {
      method: "POST",
      headers: { "content-type": "application/json", "x-goog-api-key": KEY },
      body: JSON.stringify(body),
    },
  );
  const json = await res.json();
  if (!res.ok)
    throw new Error(
      `${id}: ${res.status} ${JSON.stringify(json.error ?? json).slice(0, 300)}`,
    );
  const part = json.candidates?.[0]?.content?.parts?.find((p) => p.inlineData);
  if (!part)
    throw new Error(
      `${id}: sin imagen (${json.candidates?.[0]?.finishReason ?? "sin candidato"})`,
    );
  const ext = part.inlineData.mimeType.includes("jpeg") ? "jpg" : "png";
  const file = join(OUT, `${id}-${Date.now()}.${ext}`);
  writeFileSync(file, Buffer.from(part.inlineData.data, "base64"));
  return file;
}

mkdirSync(OUT, { recursive: true });
const ids = process.argv.slice(2).length
  ? process.argv.slice(2)
  : Object.keys(JOBS);
console.log(`Modelo: ${MODEL} · trabajos: ${ids.join(", ")}`);
const results = await Promise.allSettled(ids.map(generar));
results.forEach((r, i) =>
  console.log(
    r.status === "fulfilled"
      ? `ok    ${ids[i]} -> ${r.value}`
      : `error ${r.reason.message}`,
  ),
);

// Llamadas a Gemini SOLO desde el servidor. La clave vive en GEMINI_API_KEY (.env.local),
// sin prefijo NEXT_PUBLIC_, así que Next nunca la incluye en el JavaScript del navegador.
import { GoogleGenAI } from "@google/genai";

if (typeof window !== "undefined") {
  throw new Error("lib/gemini/server solo puede importarse en el servidor");
}

const GENERATE_MODEL = "gemini-2.5-flash-image";
const EDIT_MODEL = "gemini-2.5-flash-image-preview";

// Límites para que la ruta no se use como proxy gratuito de Gemini con cargas enormes
export const LIMITS = {
  promptChars: 4000,
  referenceImages: 4,
  imageBase64Chars: 8_000_000, // unos 6 MB por imagen
};

let client: GoogleGenAI | null = null;

function getClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) throw new GeminiConfigError();
  client ??= new GoogleGenAI({ apiKey });
  return client;
}

export class GeminiConfigError extends Error {
  constructor() {
    super("GEMINI_API_KEY no está configurada en .env.local");
  }
}

export class GeminiInputError extends Error {}

type ImagePart = { inlineData: { mimeType: string; data: string } };

const png = (data: string): ImagePart => ({
  inlineData: { mimeType: "image/png", data },
});

function checkText(value: unknown, field: string): string {
  if (typeof value !== "string" || !value.trim()) {
    throw new GeminiInputError(`Falta ${field}`);
  }
  if (value.length > LIMITS.promptChars) {
    throw new GeminiInputError(`${field} es demasiado largo`);
  }
  return value;
}

function checkImage(value: unknown, field: string): string {
  if (typeof value !== "string" || !value) {
    throw new GeminiInputError(`Falta ${field}`);
  }
  if (value.length > LIMITS.imageBase64Chars) {
    throw new GeminiInputError(`${field} es demasiado pesada`);
  }
  if (!/^[A-Za-z0-9+/=]+$/.test(value.slice(0, 200))) {
    throw new GeminiInputError(`${field} no es base64 válido`);
  }
  return value;
}

function checkReferences(value: unknown): string[] {
  if (value == null) return [];
  if (!Array.isArray(value))
    throw new GeminiInputError("referenceImages inválido");
  if (value.length > LIMITS.referenceImages) {
    throw new GeminiInputError(
      `Máximo ${LIMITS.referenceImages} imágenes de referencia`,
    );
  }
  return value.map((img, i) => checkImage(img, `referenceImages[${i}]`));
}

function extractImages(
  response: Awaited<ReturnType<GoogleGenAI["models"]["generateContent"]>>,
): string[] {
  const parts = response.candidates?.[0]?.content?.parts ?? [];
  return parts.flatMap((p) => (p.inlineData?.data ? [p.inlineData.data] : []));
}

export async function generateImage(body: Record<string, unknown>) {
  const prompt = checkText(body.prompt, "prompt");
  const references = checkReferences(body.referenceImages);

  const response = await getClient().models.generateContent({
    model: GENERATE_MODEL,
    contents: [{ text: prompt }, ...references.map(png)],
  });
  return extractImages(response);
}

export async function editImage(body: Record<string, unknown>) {
  const instruction = checkText(body.instruction, "instruction");
  const original = checkImage(body.originalImage, "originalImage");
  const references = checkReferences(body.referenceImages);
  const mask =
    body.maskImage == null
      ? undefined
      : checkImage(body.maskImage, "maskImage");

  const maskInstruction = mask
    ? "\n\nIMPORTANT: Apply changes ONLY where the mask image shows white pixels (value 255). Leave all other areas completely unchanged. Respect the mask boundaries precisely and maintain seamless blending at the edges."
    : "";
  const prompt = `Edit this image according to the following instruction: ${instruction}

Maintain the original image's lighting, perspective, and overall composition. Make the changes look natural and seamlessly integrated.${maskInstruction}

Preserve image quality and ensure the edit looks professional and realistic.`;

  const response = await getClient().models.generateContent({
    model: EDIT_MODEL,
    contents: [
      { text: prompt },
      png(original),
      ...references.map(png),
      ...(mask ? [png(mask)] : []),
    ],
  });
  return extractImages(response);
}

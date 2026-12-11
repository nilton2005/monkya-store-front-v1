// Cliente del diseñador IA. No usa la clave de Gemini: llama a las rutas
// /api/ai/generate y /api/ai/edit, que hablan con Gemini desde el servidor.

export interface GenerationRequest {
  prompt: string;
  referenceImages?: string[]; // base64 array
  temperature?: number;
  seed?: number;
}

export interface EditRequest {
  instruction: string;
  originalImage: string; // base64
  referenceImages?: string[]; // base64 array
  maskImage?: string; // base64
  temperature?: number;
  seed?: number;
}

async function postImages(url: string, body: object): Promise<string[]> {
  const response = await fetch(url, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = (await response.json().catch(() => ({}))) as {
    images?: string[];
    error?: string;
  };
  if (!response.ok) {
    throw new Error(
      data.error ?? "No se pudo generar la imagen. Intenta de nuevo.",
    );
  }
  return data.images ?? [];
}

export class GeminiService {
  generateImage(request: GenerationRequest): Promise<string[]> {
    return postImages("/api/ai/generate", request);
  }

  editImage(request: EditRequest): Promise<string[]> {
    return postImages("/api/ai/edit", request);
  }
}

export const geminiService = new GeminiService();

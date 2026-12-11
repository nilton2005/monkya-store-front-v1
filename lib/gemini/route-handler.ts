import { NextRequest, NextResponse } from "next/server";
import { GeminiConfigError, GeminiInputError } from "./server";

/** Envuelve una operación de Gemini en una respuesta JSON con errores claros. */
export function geminiRoute(
  run: (body: Record<string, unknown>) => Promise<string[]>,
) {
  return async function POST(request: NextRequest) {
    let body: Record<string, unknown>;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json({ error: "JSON inválido" }, { status: 400 });
    }

    try {
      const images = await run(body);
      return NextResponse.json({ images });
    } catch (error) {
      if (error instanceof GeminiInputError) {
        return NextResponse.json({ error: error.message }, { status: 400 });
      }
      if (error instanceof GeminiConfigError) {
        console.error(error.message);
        return NextResponse.json(
          { error: "El diseñador no está configurado" },
          { status: 503 },
        );
      }
      console.error("Error de Gemini:", error);
      return NextResponse.json(
        { error: "No se pudo generar la imagen. Intenta de nuevo." },
        { status: 502 },
      );
    }
  };
}

import { NextResponse } from "next/server";

/** Respuesta de /api/ai/* mientras el diseñador está bloqueado (lib/ai-designer.ts). */
export async function lockedRoute() {
  return NextResponse.json(
    { error: "El diseñador con IA está bloqueado por ahora." },
    { status: 403 },
  );
}

"use client";

import { getSeason, NAVIDAD, navidadPedidosAbiertos } from "lib/season";
import { ArrowRight } from "lucide-react";

/** Franja superior de temporada: fecha límite de pedidos o saludo cuando ya cerraron. */
export function SeasonBanner() {
  if (getSeason() !== "navidad") return null;

  if (!navidadPedidosAbiertos()) {
    return (
      <div className="bg-monkya-yellow px-4 py-2 text-center text-xs font-semibold text-monkya-dark sm:text-sm">
        Feliz Navidad de parte de todo Monkya.
      </div>
    );
  }

  return (
    <a
      href={NAVIDAD.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      className="group block bg-monkya-yellow px-4 py-2 text-center text-xs font-semibold text-monkya-dark sm:text-sm"
    >
      Colección Navidad a S/ {NAVIDAD.precioPolo}: pedidos hasta el{" "}
      {NAVIDAD.pedidosHastaTexto}, entrega antes del 24.
      <span className="ml-2 inline-flex items-center gap-1 underline underline-offset-2">
        Pedir por WhatsApp
        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
      </span>
    </a>
  );
}

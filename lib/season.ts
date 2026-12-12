// Temporadas de la tienda. La Navidad se activa sola del 1 de diciembre al 6 de enero
// (hora de Lima) y se apaga sola después de Reyes.
// Para probar: NEXT_PUBLIC_SEASON=navidad la fuerza y NEXT_PUBLIC_SEASON=off la apaga.

export type Season = "navidad" | null;

const TIME_ZONE = "America/Lima";

export const NAVIDAD = {
  /** Último día para pedir y recibir antes del 24 (fecha de Lima, AAAA-MM-DD). */
  pedidosHasta: "2026-12-16",
  pedidosHastaTexto: "miércoles 16 de diciembre",
  precioPolo: 35,
  whatsapp:
    "https://wa.me/51930913160?text=Hola%20Monkya%2C%20quiero%20un%20polo%20de%20la%20colecci%C3%B3n%20Navidad",
} as const;

/** Fecha de Lima en formato AAAA-MM-DD. */
export function limaDate(date: Date = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}

export function getSeason(date: Date = new Date()): Season {
  const forced = process.env.NEXT_PUBLIC_SEASON;
  if (forced === "off") return null;
  if (forced === "navidad") return "navidad";

  const [, month, day] = limaDate(date).split("-").map(Number);
  if (month === 12 || (month === 1 && day! <= 6)) return "navidad";
  return null;
}

/** Si todavía se aceptan pedidos navideños con entrega antes del 24. */
export function navidadPedidosAbiertos(date: Date = new Date()): boolean {
  return limaDate(date) <= NAVIDAD.pedidosHasta;
}

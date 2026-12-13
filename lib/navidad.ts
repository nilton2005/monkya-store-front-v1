import type { Product } from "lib/shopify/types";

// Reglas de la colección Navidad 2026 (113 diseños de scripts/navidad/build-catalog.mjs).

export const isNavidadProduct = (p: Product) => p.tags.includes("navidad");

export const navidadSeriesOf = (p: Product) =>
  p.tags.find((t) => t.startsWith("serie-"))?.slice("serie-".length) ?? null;

/**
 * Destacados: los marcados en el documento (lote 1 a 3) y los polos de Navidad
 * cargados a mano en catalog.json, que no tienen serie.
 */
export const isNavidadFeatured = (p: Product) =>
  isNavidadProduct(p) &&
  (p.tags.includes("destacado-navidad") || navidadSeriesOf(p) === null);

/**
 * Qué entra en los rieles 3D de la home y de /store: todo lo que no es de una serie
 * de Navidad, más los destacados. La colección completa vive en /navidad.
 */
/**
 * Polos navideños antiguos de catalog.json (sin serie) que ya no van en el riel: sus diseños
 * viven numerados en /navidad. Siguen existiendo por si hay enlaces compartidos.
 */
const FUERA_DEL_RIEL = new Set([
  "polo-rbol-de-commits-camiseta",
  "polo-sin-tokens-en-nochebuena-camiseta",
]);

export const showInRail = (p: Product) =>
  !FUERA_DEL_RIEL.has(p.handle) &&
  (navidadSeriesOf(p) === null || p.tags.includes("destacado-navidad"));

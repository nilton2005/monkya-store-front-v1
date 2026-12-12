import {
  COLECCIONES,
  COLECCION_NUMEROS,
  esNavideno,
  NUEVOS_DISENOS,
} from "lib/colecciones";
import { EMPRESA_DESIGN_NUMBERS } from "lib/empresas";
import { NAVIDAD_DESIGNS } from "lib/local-data/simple-products";
import { CHAPTERS, NAVIDAD_NUMEROS, type Chapter } from "lib/navidad-relato";
import type { Product } from "lib/shopify/types";

// Arma los capítulos de /navidad y /colecciones con los diseños que ya tienen foto.

export type Design = {
  n: number;
  title: string;
  series: string;
  handle: string;
  image: string | null;
};

export const ALL_DESIGNS: Design[] = [...NAVIDAD_DESIGNS, ...NUEVOS_DISENOS];

/** `product` es null mientras el diseño no tiene foto (solo se muestra fuera de producción). */
export type Item = { design: Design; product: Product | null };

export type ResolvedChapter = Omit<Chapter, "groups"> & {
  heroItem: Item;
  rest: Item[];
  groups: { items: Item[]; note: string }[];
};

/** Lugar fijo en algún relato o en /empresas. */
const FIXED = new Set<number>([
  ...NAVIDAD_NUMEROS,
  ...COLECCION_NUMEROS,
  ...EMPRESA_DESIGN_NUMBERS,
]);

/** A qué página va un diseño: los que hablan de diciembre, a /navidad. */
export const vaEnNavidad = (d: Design) =>
  NAVIDAD_NUMEROS.has(d.n) || (!COLECCION_NUMEROS.has(d.n) && esNavideno(d.title));

export function resolveChapters(
  page: "navidad" | "colecciones",
  products: Product[],
  { includePending = false } = {},
): ResolvedChapter[] {
  const chapters = page === "navidad" ? CHAPTERS : COLECCIONES;
  const byHandle = new Map(products.map((p) => [p.handle, p]));
  const items = new Map<number, Item>();
  for (const design of ALL_DESIGNS) {
    const product = design.image ? byHandle.get(design.handle) : undefined;
    if (product) items.set(design.n, { design, product });
    else if (includePending) items.set(design.n, { design, product: null });
  }
  const ready = [...items.values()].filter((i) => i.product);
  const placed = new Set(FIXED);

  const pick = (ns: number[]) =>
    ns.map((n) => items.get(n)).filter((i): i is Item => Boolean(i));

  return chapters.flatMap((c) => {
    // Diseños nuevos de la serie que todavía no tienen lugar fijo
    const extra = ready.filter(
      (i) =>
        !placed.has(i.design.n) &&
        c.fallbackSeries?.includes(i.design.series) &&
        vaEnNavidad(i.design) === (page === "navidad"),
    );
    extra.forEach((i) => placed.add(i.design.n));

    const groups = (c.groups ?? [])
      .map((g) => ({ items: pick(g.designs), note: g.note }))
      .filter((g) => g.items.length > 0);
    const list = [...pick([c.hero, ...c.designs]), ...extra];

    if (c.groups) {
      const first = groups[0]?.items[0] ?? list[0];
      if (!first) return [];
      return [{ ...c, heroItem: first, rest: extra, groups }];
    }
    const [heroItem, ...rest] = list;
    if (!heroItem) return [];
    return [{ ...c, heroItem, rest, groups: [] }];
  });
}

/** Capítulo donde vive un diseño, en /navidad o en /colecciones. */
export function chapterOf(
  design: Design,
): { chapter: Chapter; page: "navidad" | "colecciones" } | undefined {
  const fixedIn = (list: Chapter[]) =>
    list.find(
      (c) =>
        c.hero === design.n ||
        c.designs.includes(design.n) ||
        c.groups?.some((g) => g.designs.includes(design.n)),
    );
  const fixed = fixedIn(CHAPTERS) ?? fixedIn(COLECCIONES);
  if (fixed) {
    return {
      chapter: fixed,
      page: CHAPTERS.includes(fixed) ? "navidad" : "colecciones",
    };
  }
  const page = vaEnNavidad(design) ? "navidad" : "colecciones";
  const chapter = (page === "navidad" ? CHAPTERS : COLECCIONES).find((c) =>
    c.fallbackSeries?.includes(design.series),
  );
  return chapter && { chapter, page };
}

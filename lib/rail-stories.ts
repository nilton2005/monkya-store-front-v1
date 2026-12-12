import { ALL_DESIGNS, chapterOf } from "lib/capitulos";
import { EMPRESA_TEAM_GROUPS } from "lib/empresas";
import type { Product } from "lib/shopify/types";

// La historia que cuenta el pop-up del riel. Se arma en el servidor para que el
// componente del riel no cargue el catálogo ni el relato completo.

export type RailStory = {
  /** Línea corta sobre el título: capítulo y su momento (o su línea de terminal). */
  kicker: string;
  text: string;
};

export function getRailStories(products: Product[]): Record<string, RailStory> {
  const designByHandle = new Map(ALL_DESIGNS.map((d) => [d.handle, d]));
  const stories: Record<string, RailStory> = {};

  for (const product of products) {
    const design = designByHandle.get(product.handle);
    const team =
      design && EMPRESA_TEAM_GROUPS.find((g) => g.designs.includes(design.n));
    if (team) {
      stories[product.handle] = {
        kicker: "Para equipos",
        text: team.note,
      };
      continue;
    }
    const chapter = design ? chapterOf(design)?.chapter : undefined;

    if (design && chapter) {
      stories[product.handle] = {
        kicker: `${chapter.title} · ${chapter.time.replace(/^>\s*/, "")}`,
        // El protagonista cuenta su escena; los demás, el capítulo donde viven
        text: chapter.hero === design.n ? chapter.scene : chapter.intro,
      };
    } else if (product.description) {
      stories[product.handle] = { kicker: "", text: product.description };
    }
  }

  return stories;
}

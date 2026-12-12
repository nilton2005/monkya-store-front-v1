// Relato de /navidad: diciembre de un dev contado en seis escenas. Solo diseños que hablan
// de diciembre; los de vibecoders, la barra de uso y seguridad viven en /colecciones
// (lib/colecciones.ts).
// Cada capítulo abre con un polo protagonista (`hero`) y sigue con los demás en el orden
// de `designs`. Los números son los del documento de prompts (lote-gemini-nano-banana.md).
// Un diseño sin foto no se muestra; cuando llegue su foto, entra al capítulo de su serie
// (ver `fallbackSeries`) si habla de diciembre (`esNavideno`), sin tocar este archivo.

export type Pair = {
  designs: number[];
  note: string;
};

export type Chapter = {
  slug: string;
  /** Momento de diciembre, en voz de terminal. */
  time: string;
  title: string;
  intro: string;
  hero: number;
  /** Qué escena cuenta el polo protagonista. */
  scene: string;
  designs: number[];
  /** Grupos que se piden juntos (capítulo de equipo y familia). */
  groups?: Pair[];
  /** Series del catálogo cuyos diseños nuevos caen en este capítulo. */
  fallbackSeries?: string[];
};

export const CHAPTERS: Chapter[] = [
  {
    slug: "querido-papa-noel",
    time: "1 de diciembre · la carta",
    title: "Querido papá noel",
    intro:
      "La carta de este año no pide juguetes ni ropa. Pide cuota, y que llegue antes de las 12.",
    hero: 86,
    scene: "Lo único en la lista. Lo demás puede esperar.",
    designs: [51, 87, 57, 88],
    fallbackSeries: ["cuota-y-tokens", "frases-ia"],
  },
  {
    slug: "el-mes-del-paneton",
    time: "diciembre · racha: 1 día",
    title: "El mes del panetón",
    intro:
      "El gráfico de contribuciones se apaga en diciembre. No es flojera: es panetón, y viene en caja.",
    hero: 45,
    scene: "Los cuadros vacíos tienen explicación.",
    designs: [49, 50, 58, 60, 62, 59, 61],
  },
  {
    slug: "24-de-diciembre",
    time: "24 de diciembre · 11:00 pm",
    title: "Deploy antes de la cena",
    intro:
      "Falta una hora para la cena. La terminal pregunta si estás seguro. Siempre lo estás.",
    hero: 53,
    scene: "El cursor parpadea después de la s. Ya no hay vuelta atrás.",
    designs: [54, 56, 47, 66, 68, 69, 63, 46],
    fallbackSeries: ["terminal-y-github"],
  },
  {
    slug: "el-ano-en-commits",
    time: "31 de diciembre · git log",
    title: "El año en commits",
    intro:
      "Cierre de año. Cafés, bugs resueltos, deploys en viernes y cero vacaciones. El gráfico de contribuciones se apaga en diciembre, y está bien.",
    hero: 65,
    scene:
      "El recibo del año, impreso como ticket de bodega. Total: un año de chamba.",
    designs: [44, 48, 67],
  },
  {
    slug: "familia",
    time: "cena del 24",
    title: "Para la familia",
    intro:
      "En la cena siempre hay alguien que pregunta a qué te dedicas exactamente. Este año la respuesta viene impresa.",
    hero: 93,
    scene:
      "Para que tus papás lo digan con orgullo, aunque no sepan explicarlo. Hay versión hijo y versión hija.",
    designs: [94],
    // Los polos de equipo (89 a 92 y 95 a 98) viven en /empresas: ver lib/empresas.ts
    fallbackSeries: ["duos-y-familia"],
  },
  {
    slug: "2027",
    time: "1 de enero · 00:01",
    title: "Deseos para 2027",
    intro: "La lista de deseos para el año nuevo. Ninguno depende de ti.",
    hero: 106,
    scene: "El único deseo de la lista que de verdad importa.",
    designs: [104, 105],
    fallbackSeries: ["ano-nuevo-2027"],
  },
];

/** Números con lugar fijo en el relato de Navidad. */
export const NAVIDAD_NUMEROS = new Set(
  CHAPTERS.flatMap((c) => [
    c.hero,
    ...c.designs,
    ...(c.groups ?? []).flatMap((g) => g.designs),
  ]),
);

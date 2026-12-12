import fotos from "lib/local-data/colecciones-fotos.json";
import type { Chapter } from "lib/navidad-relato";

// /colecciones: los polos que no son de Navidad, agrupados por público. Misma estructura
// que /navidad: cada colección abre con un polo protagonista (`hero`) y sigue con `designs`.
// Del 2 al 113 son diseños de navidad-2026.json que no hablan de diciembre; del 178 al 209,
// los de selling/navidad/prompt-categorias.md, y del 210 al 221 los de humor de dev y ofertas
// de trabajo. Entran cuando tienen foto: node scripts/navidad/import-colecciones.mjs <carpeta>.

export type NuevoDiseno = {
  n: number;
  title: string;
  series: "startup" | "vibecoders" | "hackathon" | "rumores" | "devs" | "reclutamiento";
  handle: string;
  /** Foto importada (colecciones-fotos.json); null mientras Gemini no la genere. */
  image: string | null;
};

const d = (
  n: number,
  series: NuevoDiseno["series"],
  slug: string,
  title: string,
): NuevoDiseno => ({
  n,
  series,
  title,
  handle: `polo-${n}-${slug}`,
  image: (fotos as Record<string, string>)[n] ?? null,
});

export const NUEVOS_DISENOS: NuevoDiseno[] = [
  d(178, "startup", "runway", "runway: 3 meses. ánimo: infinito."),
  d(179, "startup", "pivot", "pivot #4: esta vez sí es el producto."),
  d(180, "startup", "mvp", "mvp: funciona si no lo tocas."),
  d(181, "startup", "traccion", "tracción: mi mamá y 3 amigos."),
  d(182, "startup", "default-alive", "estado: default alive. por ahora."),
  d(183, "startup", "no-escalan", "hacemos cosas que no escalan. como dormir."),
  d(184, "startup", "hockey-stick", "crecimiento: proyectado. real: pendiente."),
  d(185, "startup", "uber-de", "somos como uber, pero para algo."),
  d(186, "vibecoders", "no-lei", "no leí el código. funciona."),
  d(187, "vibecoders", "arreglalo", "arréglalo. arréglalo bien. por favor."),
  d(188, "vibecoders", "claudio-dijo", "claudio dijo que sí funcionaba."),
  d(189, "vibecoders", "apruebo", "yo no programo. yo apruebo cambios."),
  d(190, "vibecoders", "accept-all", "accept all. y que sea lo que tenga que ser."),
  d(191, "vibecoders", "tokens", "tokens del mes: 100%. se acabó el día 9."),
  d(192, "vibecoders", "en-mi-prompt", "funciona en mi prompt."),
  d(193, "vibecoders", "nuevo-chat", "nuevo chat: le explico el proyecto por vez número 14."),
  d(194, "hackathon", "recibo-hackathon", "hackathon: 48 horas, 19 cafés, 0 de sueño."),
  d(195, "hackathon", "hora-41", "día 2, hora 41. todo bajo control."),
  d(196, "hackathon", "nadie-toca", "el demo funciona si nadie toca nada."),
  d(197, "hackathon", "git-log", "git log: fix, fix 2, ahora sí, ahora sí sí."),
  d(198, "hackathon", "pizza", "vinimos por la pizza, nos quedamos por el código."),
  d(199, "hackathon", "no-ganamos", "no ganamos. pero aprendimos a no dormir."),
  d(200, "hackathon", "pitch-3-min", "pitch: 3 minutos. demo: 40 segundos. excusas: el resto."),
  d(201, "hackathon", "48-cuadros", "48 h despierto. 1 commit que valió la pena."),
  d(202, "rumores", "ia-de-la-semana", "modelo nuevo: el mejor del mundo. vigencia: 6 días."),
  d(203, "rumores", "benchmarks", "según mis benchmarks, soy el mejor. (los hice yo.)"),
  d(204, "rumores", "mas-gpus", "más gpus. ¿para qué? más gpus."),
  d(205, "rumores", "chip-extras", "rumor: el chip trae extras. fuente: confía."),
  d(206, "rumores", "contrasena", "mi contraseña: segura. hasta el martes."),
  d(207, "rumores", "agi", "agi: el próximo año. dijeron el año pasado."),
  d(208, "rumores", "demo-vs-prod", "demo y producción."),
  d(209, "rumores", "me-iba-a-reemplazar", "la ia me iba a reemplazar. ahora la superviso 12 h al día."),
  d(210, "devs", "arquitectura", "no me hables de arquitectura. estoy sobreviviendo."),
  d(211, "devs", "commit-por-favor", "git commit -m \"por favor.\""),
  d(212, "devs", "dios-en-produccion", "el código está en producción y dios en todas partes."),
  d(213, "devs", "cero-errores", "0 errores. 0 warnings. 42 todos."),
  d(214, "reclutamiento", "busco-seniority", "busco seniority. encontré cafeína."),
  d(215, "reclutamiento", "full-stack", "full stack en realidad. full vibecoding."),
  d(216, "reclutamiento", "senior-2-anos", "se busca senior con 2 años de experiencia. buena suerte."),
  d(217, "reclutamiento", "revise-tu-cv", "revisé tu cv. no programamos en excel."),
  d(218, "reclutamiento", "cultura-agil", "cultura ágil: correr sin rumbo."),
  d(219, "reclutamiento", "se-busca-heroe", "se busca héroe. ofrecemos pizza."),
  d(220, "reclutamiento", "cinco-etapas", "el proceso dura 5 etapas. y una prueba técnica gratis."),
  d(221, "reclutamiento", "ninja", "buscamos ninja. con sueldo de aprendiz."),
];

const range = (from: number, to: number) =>
  Array.from({ length: to - from + 1 }, (_, i) => from + i);

export const COLECCIONES: Chapter[] = [
  {
    slug: "rumores",
    time: "> esta semana",
    title: "Rumores de la semana",
    intro:
      "Cada semana sale una IA mejor que todas, según sus propios benchmarks. Aquí los rumores de tech e IA se vuelven polo, contados por el mono y sin nombres.",
    hero: 202,
    scene: "El mejor modelo del mundo. Hasta el lunes.",
    designs: range(203, 209),
  },
  {
    slug: "vibecoders",
    time: "> claudio escribe, tú apruebas",
    title: "Vibecoders",
    intro:
      "Claudio escribe el código, los tests y los mensajes de commit. Tu parte es leer, asentir y presionar enter. A veces sin leer.",
    hero: 43,
    scene: "Para quien ya aceptó cuál es su rol en el equipo.",
    designs: [75, 74, 71, 70, 73, 72, 55, 76, 64, ...range(186, 193)],
    fallbackSeries: ["frases-ia", "terminal-y-github"],
  },
  {
    slug: "la-barra-de-uso",
    time: "> sesión al 10%, semana al 57%",
    title: "La barra de uso",
    intro:
      "Antes el miedo era el deploy del viernes. Ahora es una barra: sesión de 5 horas, semana de 7 días. Cuando llega al 100%, el día termina aunque el código no.",
    hero: 2,
    scene:
      "El panel que abres más que el correo, con sus dos barras. Todavía hay margen.",
    designs: [6, 32, 33, 81, 78, 82, 84, 77, 79, 80, 83, 85, 52],
    fallbackSeries: ["cuota-y-tokens"],
  },
  {
    slug: "startup",
    time: "> runway: 3 meses",
    title: "Startup",
    intro:
      "Para founders que cuentan el runway en meses y el ánimo en cafés. Pivots, MVPs y decks que prometen la curva perfecta.",
    hero: 178,
    scene: "El dato que todo founder revisa antes que el correo.",
    designs: range(179, 185),
  },
  {
    slug: "hackathon",
    time: "> día 2, hora 41",
    title: "Hackathon",
    intro:
      "48 horas, una idea y un demo que no se puede caer. Para el equipo que vino por la pizza y se quedó por el código.",
    hero: 194,
    scene: "Las cifras reales de un fin de semana de hackathon.",
    designs: range(195, 201),
  },
  {
    slug: "codigo-en-produccion",
    time: "> 0 errores, 42 todos",
    title: "Código en producción",
    intro:
      "El día a día de quien mantiene el sistema: arquitectura que se defiende sola, commits con súplica y una lista de pendientes que nadie borra.",
    hero: 211,
    scene: "El mensaje de commit más honesto del equipo.",
    designs: [210, 212, 213],
  },
  {
    slug: "ofertas-de-trabajo",
    time: "> se busca héroe",
    title: "Ofertas de trabajo",
    intro:
      "Lo que dice el aviso y lo que significa de verdad. Para quien ya leyó cinco ofertas hoy y todavía no encuentra una que pague lo que pide.",
    hero: 216,
    scene: "Dos años de experiencia en una tecnología que tiene uno.",
    designs: [214, 215, 217, 218, 219, 220, 221],
  },
  {
    slug: "seguridad",
    time: "> contraseña: 123456",
    title: "Zero trust, también en el amor",
    intro:
      "Cifrado de extremo a extremo, accesos denegados y contraseñas que la IA aprueba sin pestañear. Para quien hace auditorías hasta en sus relaciones.",
    hero: 111,
    scene: "La barra de fortaleza al máximo. Según la IA, claro.",
    designs: [99, 100, 101, 102, 103, 107, 108, 109, 110, 112, 113],
    fallbackSeries: ["seguridad"],
  },
];

/** Números con lugar fijo en alguna colección. */
export const COLECCION_NUMEROS = new Set(
  COLECCIONES.flatMap((c) => [c.hero, ...c.designs]),
);

/**
 * Un diseño nuevo de navidad-2026.json sin lugar fijo cae en /navidad si habla de
 * diciembre, y en /colecciones si no.
 */
export const esNavideno = (title: string) =>
  /navidad|navideñ|panet[oó]n|pap[aá] noel|diciembre|nochebuena|duende|cena|merry|\b24\b|2027/i.test(
    title,
  );

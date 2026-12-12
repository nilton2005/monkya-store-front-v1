// Sección /empresas. Los conceptos salen de selling/navidad/lote-gemini-grupos-y-empresas.md
// (prompts 162 a 173): logo de la empresa adelante y un mensaje atrás. Todavía no tienen
// foto; la página muestra el texto de la espalda tal como se imprimiría.

/** Polos de Navidad ya publicados que se piden en equipo: viven en /empresas, no en /navidad. */
export const EMPRESA_TEAM_GROUPS: { designs: number[]; note: string }[] = [
  {
    designs: [95, 96, 97, 98],
    note: "Cuatro polos, una frase. Solo se lee si el equipo se para en orden.",
  },
  { designs: [89, 90], note: "El que rompe y el que arregla." },
  { designs: [91, 92], note: "Front y back, en la misma foto." },
];

export const EMPRESA_DESIGN_NUMBERS = new Set(
  EMPRESA_TEAM_GROUPS.flatMap((g) => g.designs),
);

export const EMPRESAS_WHATSAPP =
  "https://wa.me/51930913160?text=Hola%20Monkya%2C%20quiero%20cotizar%20polos%20para%20mi%20empresa";

export type BackLine = {
  text: string;
  /** Gris claro en vez de blanco. */
  muted?: boolean;
  /** Primera línea, más grande. */
  lead?: boolean;
  /** Parte de la línea que va en amarillo. */
  accent?: string;
};

export type EmpresaConcept = {
  n: number;
  title: string;
  /** Para qué sirve, en una línea. */
  use: string;
  /** Una espalda por polo (en los de varias áreas o premios, una por polo). */
  backs: BackLine[][];
  /** El logo va adelante en el pecho. */
  logoFront: boolean;
  /** El mensaje también va adelante, bajo el logo (no hay espalda). */
  frontOnly?: boolean;
  mono: boolean;
};

export const EMPRESA_CONCEPTS: EmpresaConcept[] = [
  {
    n: 162,
    title: "El año del equipo",
    use: "Un recibo con las cifras de tu equipo en 2026.",
    logoFront: true,
    mono: true,
    backs: [
      [
        { text: "> equipo 2026", lead: true },
        { text: "cafés .............. 1204", muted: true },
        { text: "bugs resueltos ...... 348", muted: true },
        { text: "deploys en viernes ..... 7", muted: true },
        { text: "vacaciones ............. 0", muted: true },
        { text: "total: un año de chamba.", accent: "chamba." },
      ],
    ],
  },
  {
    n: 163,
    title: "Feliz navidad, equipo",
    use: "Para la canasta navideña: todo va adelante, junto al logo.",
    logoFront: true,
    frontOnly: true,
    mono: true,
    backs: [
      [
        { text: "feliz navidad, equipo.", muted: true },
        { text: "> gracias por 2026." },
      ],
    ],
  },
  {
    n: 164,
    title: "Nombre y rol",
    use: "Cada persona con su nombre y su rol en la espalda.",
    logoFront: true,
    mono: true,
    backs: [
      [
        { text: "> maría", lead: true },
        { text: "backend", muted: true },
      ],
    ],
  },
  {
    n: 165,
    title: "Premios dev 2026",
    use: "Tres premios que todo equipo ya sabe a quién darle.",
    logoFront: false,
    mono: false,
    backs: [
      [
        { text: "premio dev 2026", muted: true },
        { text: "quien rompió producción." },
      ],
      [
        { text: "premio dev 2026", muted: true },
        { text: "quien nunca documenta." },
      ],
      [
        { text: "premio dev 2026", muted: true },
        { text: "quien aprueba sin leer.", accent: "sin leer." },
      ],
    ],
  },
  {
    n: 166,
    title: "Cierre de año",
    use: "Para la reunión de fin de año.",
    logoFront: true,
    mono: true,
    backs: [
      [
        { text: "> cierre 2026", lead: true },
        { text: "estado: completado.", muted: true },
        { text: "vacaciones: pendiente.", accent: "pendiente." },
      ],
    ],
  },
  {
    n: 167,
    title: "Bienvenida al equipo",
    use: "El primer día de quien recién entra.",
    logoFront: true,
    mono: true,
    backs: [
      [
        { text: "> git clone equipo", lead: true },
        { text: "bienvenido." },
        { text: "tu primer bug ya te espera.", muted: true },
      ],
    ],
  },
  {
    n: 168,
    title: "Amigo secreto",
    use: "Para el intercambio de regalos de la oficina.",
    logoFront: true,
    mono: false,
    backs: [
      [
        { text: "mi amigo secreto" },
        { text: "es el que no hace" },
        { text: "code review.", accent: "review." },
      ],
    ],
  },
  {
    n: 169,
    title: "Somos 12",
    use: "Las cifras de tu equipo, contadas con humor.",
    logoFront: true,
    mono: false,
    backs: [
      [
        { text: "somos 12." },
        { text: "tenemos 3 monitores." },
        { text: "y un claudio.", muted: true },
      ],
    ],
  },
  {
    n: 170,
    title: "Hackathon interno",
    use: "Para el equipo que no durmió esa semana.",
    logoFront: true,
    mono: true,
    backs: [
      [
        { text: "> hackathon interno 2026", lead: true },
        { text: "equipo: los que no durmieron.", muted: true },
        { text: "demo: funciona (casi).", accent: "casi" },
      ],
    ],
  },
  {
    n: 171,
    title: "Gracias por confiar",
    use: "Un regalo para tus clientes, no para tu equipo.",
    logoFront: true,
    mono: true,
    backs: [
      [
        { text: "> 2026 con ustedes", lead: true },
        { text: "proyectos entregados: 24", muted: true },
        { text: "gracias.", accent: "." },
      ],
    ],
  },
  {
    n: 172,
    title: "Tres áreas, tres polos",
    use: "Soporte, ventas y desarrollo, cada uno con su frase.",
    logoFront: false,
    mono: true,
    backs: [
      [
        { text: "> soporte" },
        { text: "¿probaste apagarlo y prenderlo?", muted: true },
      ],
      [{ text: "> ventas" }, { text: "sí, eso se puede hacer.", muted: true }],
      [
        { text: "> desarrollo" },
        { text: "en mi máquina funciona.", muted: true, accent: "funciona." },
      ],
    ],
  },
  {
    n: 173,
    title: "Meta 2027",
    use: "Para empezar el año con una meta honesta.",
    logoFront: true,
    mono: true,
    backs: [
      [
        { text: "> 2027", lead: true, accent: "2027" },
        { text: "meta: 0 bugs en producción.", muted: true },
        { text: "estado: soñando." },
      ],
    ],
  },
];

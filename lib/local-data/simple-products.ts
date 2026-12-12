import catalogData from "./catalog.json";
import navidadData from "./navidad-2026.json";
import {
  COLECCION_NUMEROS,
  esNavideno,
  NUEVOS_DISENOS,
  type NuevoDiseno,
} from "lib/colecciones";
import { NAVIDAD_NUMEROS } from "lib/navidad-relato";

export type DesignCategory = "dev" | "medic" | "lawyer" | "deport";

export const DESIGN_SUBCATEGORY_CONFIG: Record<DesignCategory, string[]> = {
  dev: [
    "front",
    "back",
    "3d",
    "ia",
    "quantum computing",
    "security / hacking",
    "3d hacking",
    "comunity",
  ],
  medic: ["por definir"],
  lawyer: ["por definir"],
  deport: ["por definir"],
};

export interface SimpleProduct {
  title: string; // "Camiseta Básica"
  handle?: string; // URL fija; si falta, se genera desde el título
  description: string; // "Camiseta de algodón..."
  basePrice: number; // 20 (precio base en PEN)
  originalPrice?: number; // Precio visual tachado (opcional)

  category: "camiseta" | "hoodie" | "pantalon" | "zapatos" | "accesorios";

  // Taxonomía de diseño por dominio (independiente a category de producto)
  designCategory?: DesignCategory;
  designSubcategory?: string;

  colors: {
    name: string; // "Blanco", "Negro", "Azul"
    code: string; // "#FFFFFF" (OBLIGATORIO)
    images?: {
      front: string; // "/images/producto/color-front.png"
      back?: string; // "/images/producto/color-back.png"
      detail?: string; // "/images/producto/color-detail.png"
      lifestyle?: string; // "/images/producto/color-lifestyle.png"
    };
  }[];

  // 📏 CONFIGURACIÓN OPCIONAL
  sizes?: string[]; // ['XS', 'S', 'M', 'L', 'XL'] - por defecto: ['S', 'M', 'L']
  tags?: string[]; // ['básico', 'algodón'] - se agregan automáticamente según categoría
  sizeUpcharge?: number; // 2 - costo extra por talla L+ (por defecto: 2)
  colorUpcharge?: Record<string, number>; // { "Premium": 5 } - costo extra por color especial
  available?: boolean; // true (por defecto: true)

  // 🖼️ IMÁGENES GENERALES (opcional)
  generalImages?: {
    hero?: string; // Imagen principal del producto
    gallery?: string[]; // Galería adicional
    sizeGuide?: string; // Guía de tallas
  };
}

// 🎯 CATÁLOGO DE PRODUCTOS
// ========================
// El portal local administra este catálogo y guarda cambios en catalog.json.
// Colección Navidad 2026: generada por scripts/navidad/build-catalog.mjs desde el documento
// de prompts de Gemini. Solo se publican los diseños que ya tienen foto.
export type NavidadSeries = { slug: string; name: string; description: string };
export type NavidadDesign = {
  n: number;
  title: string;
  series: string;
  featured: boolean;
  handle: string;
  image: string | null;
};
export const NAVIDAD_SERIES: NavidadSeries[] = navidadData.series;
export const NAVIDAD_DESIGNS: NavidadDesign[] = navidadData.designs;

const navidadProducts: SimpleProduct[] = NAVIDAD_DESIGNS.filter(
  (d): d is NavidadDesign & { image: string } => Boolean(d.image),
).map((d) => {
  const series = NAVIDAD_SERIES.find((s) => s.slug === d.series);
  return {
    title: d.title,
    handle: d.handle,
    // Los que no hablan de diciembre viven en /colecciones (mismo criterio que lib/capitulos)
    description:
      NAVIDAD_NUMEROS.has(d.n) ||
      (!COLECCION_NUMEROS.has(d.n) && esNavideno(d.title))
        ? `Polo negro de la serie «${series?.name ?? d.series}». Edición Navidad 2026. Algodón 100 %, hilo 20/1.`
        : `Polo negro de la serie «${series?.name ?? d.series}». Algodón 100 %, hilo 20/1.`,
    // Mismo precio que anuncia la temporada (lib/season), sin precio tachado
    basePrice: 35,
    category: "camiseta",
    designCategory: "dev",
    colors: [{ name: "Negro", code: "#000000", images: { front: d.image } }],
    sizes: ["S", "M", "L", "XL"],
    tags: [
      "navidad",
      "edicion-navidad-2026",
      `serie-${d.series}`,
      ...(d.featured ? ["destacado-navidad"] : []),
    ],
  };
});

// Diseños de /colecciones (lib/colecciones.ts): entran a la tienda cuando tienen foto
const COLECCION_NOMBRE: Record<NuevoDiseno["series"], string> = {
  startup: "Startup",
  vibecoders: "Vibecoders",
  hackathon: "Hackathon",
  rumores: "Rumores de la semana",
  devs: "Código en producción",
  reclutamiento: "Ofertas de trabajo",
};
const coleccionProducts: SimpleProduct[] = NUEVOS_DISENOS.filter(
  (d): d is NuevoDiseno & { image: string } => Boolean(d.image),
).map((d) => ({
  title: d.title,
  handle: d.handle,
  description: `Polo negro de la colección «${COLECCION_NOMBRE[d.series]}». Algodón 100 %, hilo 20/1.`,
  basePrice: 35,
  category: "camiseta",
  designCategory: "dev",
  colors: [{ name: "Negro", code: "#000000", images: { front: d.image } }],
  sizes: ["S", "M", "L", "XL"],
  tags: ["coleccion", `coleccion-${d.series}`],
}));

export const PRODUCTOS: SimpleProduct[] = [
  ...(catalogData.products as SimpleProduct[]),
  ...navidadProducts,
  ...coleccionProducts,
];

// 🏷️ CONFIGURACIÓN DE CATEGORÍAS
// ==============================
export const CATEGORY_CONFIG: Record<
  string,
  {
    displayName: string;
    description: string;
    defaultTags: string[];
    icon: string;
  }
> = {
  camiseta: {
    displayName: "Camisetas",
    description: "Camisetas cómodas y versátiles para cualquier ocasión",
    defaultTags: ["camiseta", "algodón"],
    icon: "",
  },
  hoodie: {
    displayName: "Hoodies",
    description: "Sudaderas con capucha perfectas para clima frío",
    defaultTags: ["hoodie", "sudadera", "capucha"],
    icon: "",
  },
  pantalon: {
    displayName: "Pantalones",
    description: "Pantalones cómodos",
    defaultTags: ["pantalon"],
    icon: "",
  },
  zapatos: {
    displayName: "Zapatos",
    description: "Zapatos cómodos",
    defaultTags: ["zapatos"],
    icon: "",
  },
  accesorios: {
    displayName: "Accesorios",
    description: "Accesorios varios",
    defaultTags: ["accesorios"],
    icon: "",
  },
};

// 📐 CONFIGURACIÓN GLOBAL
// =======================
export const STORE_CONFIG = {
  defaultSizes: ["S", "M", "L"],
  defaultSizeUpcharge: 0, // $2 extra por tallas L+
  currency: "PEN",

  // Precios por tallas (se suma al precio base)
  sizePricing: {
    XS: 0,
    S: 0,
    M: 0,
    L: 0,
    XL: 0,
    XXL: 0,
  },
};

import * as Dialog from "@radix-ui/react-dialog";
import { ChevronRight, X } from "lucide-react";
import React, { useState } from "react";
import { getSeason } from "lib/season";
import { useAppStore } from "storeIA/useAppStore";
import { cn } from "../../utils/cn";
import { Button } from "./ui/Button";

export interface DesignStyle {
  id: string;
  name: string;
  description: string;
  category:
    | "basico"
    | "artistico"
    | "tematico"
    | "moderno"
    | "profesional"
    | "deportivo"
    | "cultural";
  promptKeywords: string;
}

export const DESIGN_STYLES: DesignStyle[] = [
  // Temporada: aparece entre los visibles en diciembre (ver visibleStyles)
  {
    id: "navidad-dev",
    name: "Navidad dev",
    description: "Gorro de Papá Noel, luces, panetón y humor de programador",
    category: "tematico",
    promptKeywords:
      "Christmas developer theme, Santa hat, string lights, Peruvian panettone, snowflakes, bold flat cartoon with thick black outlines, golden yellow, Santa red and GitHub greens",
  },
  // Opción para diseño personalizado/subido
  {
    id: "custom",
    name: "Sin estilo / Personalizado",
    description: "Usa tu diseño subido tal cual",
    category: "basico",
    promptKeywords: "",
  },
  // Básicos
  {
    id: "minimalista",
    name: "Minimalista",
    description: "Diseño limpio y simple",
    category: "basico",
    promptKeywords: "minimalist, clean lines, simple, elegant",
  },
  {
    id: "geometrico",
    name: "Geométrico",
    description: "Formas y patrones geométricos",
    category: "basico",
    promptKeywords: "geometric shapes, patterns, angular, symmetric",
  },
  {
    id: "tipografico",
    name: "Tipográfico",
    description: "Enfocado en letras y texto",
    category: "basico",
    promptKeywords: "typography, lettering, text-based, fonts",
  },
  {
    id: "lineal",
    name: "Lineal",
    description: "Arte de líneas finas",
    category: "basico",
    promptKeywords: "line art, thin lines, sketch style, outline",
  },
  {
    id: "silueta",
    name: "Silueta",
    description: "Formas sólidas sin detalles",
    category: "basico",
    promptKeywords: "silhouette, solid shape, shadow, bold",
  },

  // Artísticos
  {
    id: "acuarela",
    name: "Acuarela",
    description: "Efecto de pintura acuarela",
    category: "artistico",
    promptKeywords: "watercolor, paint splash, artistic, flowing colors",
  },
  {
    id: "graffiti",
    name: "Graffiti",
    description: "Estilo urbano y callejero",
    category: "artistico",
    promptKeywords: "graffiti, street art, spray paint, urban",
  },
  {
    id: "ilustracion",
    name: "Ilustración",
    description: "Dibujo artístico detallado",
    category: "artistico",
    promptKeywords: "illustration, detailed drawing, artistic, hand-drawn",
  },
  {
    id: "pop-art",
    name: "Pop Art",
    description: "Colores vibrantes estilo Warhol",
    category: "artistico",
    promptKeywords: "pop art, bold colors, halftone, comic style",
  },
  {
    id: "abstracto",
    name: "Abstracto",
    description: "Arte abstracto y expresivo",
    category: "artistico",
    promptKeywords: "abstract, expressive, non-representational, artistic",
  },
  {
    id: "mandala",
    name: "Mandala",
    description: "Patrones circulares intrincados",
    category: "artistico",
    promptKeywords: "mandala, intricate patterns, circular, zen",
  },

  // Temáticos
  {
    id: "anime",
    name: "Anime/Manga",
    description: "Estilo japonés animado",
    category: "tematico",
    promptKeywords: "anime style, manga, japanese animation, kawaii",
  },
  {
    id: "vintage",
    name: "Vintage/Retro",
    description: "Estética de décadas pasadas",
    category: "tematico",
    promptKeywords: "vintage, retro, old school, classic, worn texture",
  },
  {
    id: "tribal",
    name: "Tribal",
    description: "Patrones tribales y étnicos",
    category: "tematico",
    promptKeywords: "tribal, ethnic patterns, indigenous, tattoo style",
  },
  {
    id: "japones",
    name: "Japonés",
    description: "Arte tradicional japonés",
    category: "tematico",
    promptKeywords: "japanese traditional, ukiyo-e, zen, kanji",
  },
  {
    id: "naturaleza",
    name: "Naturaleza",
    description: "Flora, fauna y paisajes",
    category: "tematico",
    promptKeywords: "nature, botanical, wildlife, natural elements",
  },
  {
    id: "space",
    name: "Espacial",
    description: "Galaxias, planetas y cosmos",
    category: "tematico",
    promptKeywords: "space, galaxy, cosmic, astronaut, planets",
  },

  // Modernos
  {
    id: "streetwear",
    name: "Streetwear",
    description: "Moda urbana contemporánea",
    category: "moderno",
    promptKeywords: "streetwear, urban fashion, hypebeast, trendy",
  },
  {
    id: "y2k",
    name: "Y2K",
    description: "Estética año 2000",
    category: "moderno",
    promptKeywords: "y2k aesthetic, 2000s, chrome, futuristic retro",
  },
  {
    id: "cyberpunk",
    name: "Cyberpunk",
    description: "Futurista y tecnológico",
    category: "moderno",
    promptKeywords: "cyberpunk, neon, futuristic, tech, dystopian",
  },
  {
    id: "vaporwave",
    name: "Vaporwave",
    description: "Estética digital nostálgica",
    category: "moderno",
    promptKeywords: "vaporwave, synthwave, 80s aesthetic, pastel neon",
  },
  {
    id: "neon",
    name: "Neón/Glow",
    description: "Brillos y luces neón",
    category: "moderno",
    promptKeywords: "neon glow, bright lights, glowing, luminous",
  },
  {
    id: "glitch",
    name: "Glitch Art",
    description: "Efecto de error digital",
    category: "moderno",
    promptKeywords: "glitch art, digital error, corrupted, pixel",
  },

  // Profesionales
  {
    id: "corporativo",
    name: "Corporativo",
    description: "Elegante y profesional",
    category: "profesional",
    promptKeywords: "corporate, professional, elegant, business",
  },
  {
    id: "medico",
    name: "Médico/Salud",
    description: "Símbolos de salud",
    category: "profesional",
    promptKeywords: "medical, healthcare, hospital, doctor symbols",
  },
  {
    id: "tech",
    name: "Tecnología",
    description: "Código y circuitos",
    category: "profesional",
    promptKeywords: "technology, code, circuit, programming, developer",
  },
  {
    id: "musica",
    name: "Música",
    description: "Notas e instrumentos",
    category: "profesional",
    promptKeywords: "music, musical notes, instruments, sound waves",
  },
  {
    id: "gastronomia",
    name: "Gastronomía",
    description: "Chef y cocina",
    category: "profesional",
    promptKeywords: "culinary, chef, cooking, gastronomy, food art",
  },
  {
    id: "educacion",
    name: "Educación",
    description: "Académico y educativo",
    category: "profesional",
    promptKeywords: "education, academic, school, learning, books",
  },
  {
    id: "ingenieria",
    name: "Ingeniería",
    description: "Planos y herramientas",
    category: "profesional",
    promptKeywords: "engineering, blueprints, technical, mechanical",
  },
  {
    id: "arquitectura",
    name: "Arquitectura",
    description: "Edificios y estructuras",
    category: "profesional",
    promptKeywords: "architecture, buildings, structures, design",
  },

  // Deportivos
  {
    id: "fitness",
    name: "Fitness",
    description: "Gym y ejercicio",
    category: "deportivo",
    promptKeywords: "fitness, gym, workout, exercise, muscle",
  },
  {
    id: "futbol",
    name: "Fútbol",
    description: "Pasión por el fútbol",
    category: "deportivo",
    promptKeywords: "soccer, football, sports, ball, stadium",
  },
  {
    id: "extreme",
    name: "Deportes Extremos",
    description: "Adrenalina y acción",
    category: "deportivo",
    promptKeywords: "extreme sports, action, adrenaline, adventure",
  },
  {
    id: "running",
    name: "Running",
    description: "Correr y maratón",
    category: "deportivo",
    promptKeywords: "running, marathon, jogging, athletic",
  },

  // Cultural
  {
    id: "peruano",
    name: "Peruano",
    description: "Arte y cultura peruana",
    category: "cultural",
    promptKeywords: "peruvian, inca, andean, machu picchu, alpaca",
  },
  {
    id: "latinoamericano",
    name: "Latinoamericano",
    description: "Colores y cultura latina",
    category: "cultural",
    promptKeywords: "latin american, colorful, vibrant, cultural",
  },
  {
    id: "mexicano",
    name: "Mexicano",
    description: "Día de muertos y tradición",
    category: "cultural",
    promptKeywords: "mexican, dia de muertos, sugar skull, aztec",
  },
  {
    id: "africano",
    name: "Africano",
    description: "Patrones africanos",
    category: "cultural",
    promptKeywords: "african patterns, tribal, ethnic, kente",
  },
];

const CATEGORY_LABELS: Record<string, string> = {
  basico: "Básicos",
  artistico: "Artísticos",
  tematico: "Temáticos",
  moderno: "Modernos",
  profesional: "Profesionales",
  deportivo: "Deportivos",
  cultural: "Culturales",
};

const VISIBLE_STYLES_COUNT = 4;

export const StyleSelector: React.FC = () => {
  const { designConfig, setDesignConfig } = useAppStore();
  const [showAllStyles, setShowAllStyles] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const navidadStyle = DESIGN_STYLES.find((s) => s.id === "navidad-dev")!;
  const baseStyles = DESIGN_STYLES.filter((s) => s.id !== "navidad-dev");
  const visibleStyles =
    getSeason() === "navidad"
      ? [
          baseStyles[0]!,
          navidadStyle,
          ...baseStyles.slice(1, VISIBLE_STYLES_COUNT - 1),
        ]
      : baseStyles.slice(0, VISIBLE_STYLES_COUNT);
  const selectedStyle = DESIGN_STYLES.find((s) => s.id === designConfig.style);

  const filteredStyles = selectedCategory
    ? DESIGN_STYLES.filter((s) => s.category === selectedCategory)
    : DESIGN_STYLES;

  const categories = [...new Set(DESIGN_STYLES.map((s) => s.category))];

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <label className="text-sm font-medium text-monkya-cream/80">
          Estilo de Diseño
        </label>
        {selectedStyle && (
          <span className="text-xs text-monkya-yellow">
            {selectedStyle.name}
          </span>
        )}
      </div>

      {/* Grid de estilos visibles */}
      <div className="grid grid-cols-2 gap-2 mb-2">
        {visibleStyles.map((style) => (
          <button
            key={style.id}
            onClick={() => setDesignConfig({ style: style.id })}
            className={cn(
              "flex items-center px-3 py-2.5 rounded-lg border transition-all duration-200 text-left",
              designConfig.style === style.id
                ? "bg-monkya-yellow/10 border-monkya-yellow/50"
                : "bg-monkya-canvas border-monkya-cream/12 hover:bg-monkya-surface",
            )}
          >
            <div className="min-w-0">
              <span
                className={cn(
                  "text-xs font-medium block truncate",
                  designConfig.style === style.id
                    ? "text-monkya-yellow"
                    : "text-monkya-cream/80",
                )}
              >
                {style.name}
              </span>
            </div>
          </button>
        ))}
      </div>

      {/* Botón Ver más estilos */}
      <Button
        variant="outline"
        size="sm"
        onClick={() => setShowAllStyles(true)}
        className="w-full text-xs"
      >
        Ver más estilos
        <ChevronRight className="h-3 w-3 ml-1" />
      </Button>

      {/* Dialog con todos los estilos */}
      <Dialog.Root open={showAllStyles} onOpenChange={setShowAllStyles}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 bg-black/75 z-50" />
          <Dialog.Content className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[95vw] max-w-3xl max-h-[85vh] bg-monkya-canvas rounded-lg border border-monkya-cream/12 overflow-hidden flex flex-col z-50">
            <div className="flex items-center justify-between p-4 border-b border-monkya-cream/10">
              <div>
                <Dialog.Title className="font-display text-lg font-bold text-monkya-cream">
                  Estilos de Diseño
                </Dialog.Title>
                <Dialog.Description className="text-xs text-monkya-cream/60 mt-1">
                  Selecciona el estilo artístico para tu diseño
                </Dialog.Description>
              </div>
              <Dialog.Close asChild>
                <button className="rounded-lg p-2 text-monkya-cream/60 transition-colors hover:bg-monkya-surface hover:text-monkya-cream">
                  <X className="h-5 w-5" />
                </button>
              </Dialog.Close>
            </div>

            {/* Filtro por categoría */}
            <div className="p-4 border-b border-monkya-cream/10">
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setSelectedCategory(null)}
                  className={cn(
                    "px-3 py-1 rounded-full text-xs font-medium transition-all",
                    !selectedCategory
                      ? "bg-monkya-yellow text-monkya-dark"
                      : "bg-monkya-surface text-monkya-cream/60 hover:bg-monkya-dark",
                  )}
                >
                  Todos
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={cn(
                      "px-3 py-1 rounded-full text-xs font-medium transition-all",
                      selectedCategory === cat
                        ? "bg-monkya-yellow text-monkya-dark"
                        : "bg-monkya-surface text-monkya-cream/60 hover:bg-monkya-dark",
                    )}
                  >
                    {CATEGORY_LABELS[cat]}
                  </button>
                ))}
              </div>
            </div>

            {/* Grid de estilos */}
            <div className="flex-1 overflow-y-auto p-4">
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                {filteredStyles.map((style) => (
                  <button
                    key={style.id}
                    onClick={() => {
                      setDesignConfig({ style: style.id });
                      setShowAllStyles(false);
                    }}
                    className={cn(
                      "flex flex-col items-start p-3 rounded-lg border transition-all duration-200 text-left",
                      designConfig.style === style.id
                        ? "bg-monkya-yellow/10 border-monkya-yellow/50 "
                        : "bg-monkya-surface border-monkya-cream/12 hover:bg-monkya-dark hover:border-monkya-cream/20",
                    )}
                  >
                    <span
                      className={cn(
                        "text-sm font-medium",
                        designConfig.style === style.id
                          ? "text-monkya-yellow"
                          : "text-monkya-cream/90",
                      )}
                    >
                      {style.name}
                    </span>
                    <span className="text-xs text-monkya-cream/45 mt-1">
                      {style.description}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="p-4 border-t border-monkya-cream/10">
              <Button
                onClick={() => setShowAllStyles(false)}
                className="w-full"
              >
                Confirmar Selección
              </Button>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
};

import { GarmentRail3D } from "components/store/garment-rail-3d";
import { defaultSort, sorting } from "lib/constants";
import { getProducts } from "lib/local-shopify";
import { Metadata } from "next";
import Link from "next/link";
import { cn } from "utils/cn";

export const metadata: Metadata = {
  title: "Showroom 3D",
  description:
    "Explora las prendas de Monkya en nuestro riel espacial 3D interactivo o diseña la tuya con IA.",
  alternates: {
    canonical: "/store",
  },
  openGraph: {
    type: "website",
    title: "Showroom 3D | Monkya",
    description:
      "Polos y poleras flotando en un riel 3D interactivo para desarrolladores y equipos tech.",
  },
};

const FILTERS = [
  { label: "ALL", slug: "all" },
  { label: "POLOS", slug: "camiseta" },
  { label: "POLERAS", slug: "hoodie" },
];

export default async function StorePage({
  searchParams,
}: {
  searchParams?: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await searchParams;
  const { sort, q, category } = (params || {}) as {
    [key: string]: string;
  };
  const activeCategory = category || "all";

  const { sortKey, reverse } =
    sorting.find((item) => item.slug === sort) || defaultSort;

  const allProducts = await getProducts({ sortKey, reverse, query: q });
  const aiTemplate = allProducts.find((p) => p.tags.includes("generated"));

  let products = allProducts.filter((p) => !p.tags.includes("generated"));

  if (activeCategory !== "all") {
    products = products.filter((p) =>
      p.tags.some((t) =>
        t.toLowerCase().includes(activeCategory.toLowerCase()),
      ),
    );
  }

  return (
    <section className="pb-16 pt-6 md:pb-24 md:pt-8">
      {/* Cabecera espacial minimalista */}
      <div className="mx-auto mb-4 flex max-w-7xl flex-col justify-between gap-4 px-4 sm:flex-row sm:items-end sm:px-6 lg:px-8">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-monkya-cream sm:text-3xl">
            Showroom
          </h1>
          <p className="mt-1 text-xs text-monkya-cream/55 sm:text-sm">
            Desplaza el cursor a izquierda o derecha para mover la fila de
            prendas.
          </p>
        </div>

        {/* Filtros minimalistas sin sidebars pesados */}
        <nav
          aria-label="Filtrar prendas por tipo"
          className="flex flex-wrap items-center gap-1.5 font-mono text-xs"
        >
          {FILTERS.map((filter) => {
            const isActive = activeCategory === filter.slug;
            const href =
              filter.slug === "all"
                ? "/store"
                : `/store?category=${filter.slug}`;
            return (
              <Link
                key={filter.slug}
                href={href}
                className={cn(
                  "rounded-xl px-3.5 py-1.5 transition-colors",
                  isActive
                    ? "bg-monkya-cream font-bold text-monkya-dark"
                    : "border border-monkya-cream/15 text-monkya-cream/65 hover:border-monkya-yellow/50 hover:text-monkya-cream",
                )}
              >
                {filter.label}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Riel 3D sin cuadrículas */}
      <GarmentRail3D
        products={products}
        includeAISlot={true}
        aiStartingPrice={aiTemplate?.priceRange.minVariantPrice}
      />
    </section>
  );
}

import { GarmentRail } from "components/store/garment-rail";
import { getRailStories } from "lib/rail-stories";
import { defaultSort, sorting } from "lib/constants";
import { getProducts } from "lib/local-shopify";
import { showInRail } from "lib/navidad";
import { Metadata } from "next";
import Link from "next/link";
import { cn } from "utils/cn";

export const metadata: Metadata = {
  title: "Showroom",
  description:
    "Explora las prendas de Monkya en el riel o diseña la tuya con IA.",
  alternates: {
    canonical: "/store",
  },
  openGraph: {
    type: "website",
    title: "Showroom | Monkya",
    description:
      "Polos y poleras para desarrolladores y equipos tech, listos para elegir talla.",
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

  // Las 113 de Navidad no caben en el riel: aquí solo van las destacadas (ver /navidad)
  let products = allProducts
    .filter((p) => !p.tags.includes("generated"))
    .filter(showInRail);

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

      {/* Riel de colgadores */}
      <GarmentRail
        products={products}
        includeAISlot={true}
        stories={getRailStories(products)}
      />
    </section>
  );
}

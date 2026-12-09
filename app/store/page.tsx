import Grid from "components/grid";
import Search from "components/layout/navbar/search";
import ProductGridItems from "components/layout/product-grid-items";
import { defaultSort, sorting } from "lib/constants";
import { getProducts } from "lib/local-shopify";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tienda",
  description:
    "Explora el catálogo de polos y poleras Monkya o crea tu propio diseño con IA.",
  alternates: {
    canonical: "/store",
  },
  openGraph: {
    type: "website",
    title: "Tienda | Monkya",
    description:
      "Polos y poleras para desarrolladores, creadores y equipos tech.",
  },
};

export default async function StorePage({
  searchParams,
}: {
  searchParams?: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await searchParams;
  const { sort, q, category, world, sub } = (params || {}) as {
    [key: string]: string;
  };
  const { sortKey, reverse } =
    sorting.find((item) => item.slug === sort) || defaultSort;

  let products = (await getProducts({ sortKey, reverse, query: q })).filter(
    (p) => !p.tags.includes("generated"),
  );

  if (category && category !== "all") {
    products = products.filter((p) =>
      p.tags.some((t) => t.toLowerCase().includes(category.toLowerCase())),
    );
  }

  if (world && world !== "all") {
    products = products.filter((p) =>
      p.tags.some((t) => t.toLowerCase().includes(world.toLowerCase())),
    );
  }

  if (sub && sub !== "all") {
    products = products.filter((p) =>
      p.tags.some((t) => t.toLowerCase().includes(sub.toLowerCase())),
    );
  }

  const resultsText = products.length === 1 ? "prenda" : "prendas";

  return (
    <>
      <div className="mb-8 border-b border-monkya-cream/10 pb-6">
        <div className="mb-5">
          <h1 className="text-3xl font-bold tracking-tight text-monkya-cream md:text-4xl">
            Catálogo de polos y poleras
          </h1>
          <p className="mt-1.5 text-sm text-monkya-cream/65">
            Modelos listos para pedir hoy o inspírate antes de usar el diseñador
            con IA.
          </p>
        </div>

        <div className="max-w-md">
          <Search />
        </div>

        <p className="mt-5 text-xs uppercase tracking-[0.16em] text-monkya-cream/55">
          Mostrando{" "}
          <span className="font-bold text-monkya-yellow">{products.length}</span>{" "}
          {resultsText}
        </p>
      </div>

      {products.length > 0 ? (
        <Grid className="grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          <ProductGridItems products={products} />
        </Grid>
      ) : (
        <div className="rounded-2xl border border-monkya-cream/10 bg-monkya-surface p-10 text-center">
          <p className="text-sm text-monkya-cream/70">
            No encontramos prendas con esos filtros. Prueba otra categoría o
            crea tu propio modelo en el diseñador IA.
          </p>
        </div>
      )}
    </>
  );
}

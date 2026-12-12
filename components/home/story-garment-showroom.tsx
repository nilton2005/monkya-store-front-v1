import { GarmentRail } from "components/store/garment-rail";
import { getRailStories } from "lib/rail-stories";
import type { Product } from "lib/shopify/types";
import { getSeason, NAVIDAD } from "lib/season";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

interface StoryGarmentShowroomProps {
  products: Product[];
}

export function StoryGarmentShowroom({ products }: StoryGarmentShowroomProps) {
  if (!products.length) return null;

  return (
    <section
      id="showroom"
      className="scroll-mt-16 bg-monkya-canvas pb-16 pt-8 md:pb-24"
    >
      <div className="mx-auto mb-6 flex max-w-7xl flex-col justify-between gap-4 px-4 sm:flex-row sm:items-end sm:px-6 lg:px-8">
        <div className="max-w-xl">
          {getSeason() === "navidad" && (
            <p className="mb-3 text-sm font-semibold text-[#e04545]">
              Colección Navidad · S/ {NAVIDAD.precioPolo} cada polo
            </p>
          )}
          <h2 className="text-3xl font-bold tracking-tight text-monkya-cream sm:text-4xl">
            Explora el riel en vivo
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-monkya-cream/65 sm:text-base">
            Polos y poleras de la colección. Arrastra el riel y toca un polo
            para leer su historia y elegir tu talla.
          </p>
        </div>

        <Link
          href="/store"
          className="group inline-flex items-center gap-2 text-sm font-semibold text-monkya-yellow underline-offset-4 hover:underline"
        >
          Abrir showroom completo
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>

      <GarmentRail
        products={products}
        includeAISlot={true}
        stories={getRailStories(products)}
        moreHref={getSeason() === "navidad" ? "/navidad" : "/store"}
      />
    </section>
  );
}

import { GarmentRail3D } from "components/store/garment-rail-3d";
import type { Money, Product } from "lib/shopify/types";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

interface StoryGarmentShowroomProps {
  products: Product[];
  aiStartingPrice?: Money;
}

export function StoryGarmentShowroom({
  products,
  aiStartingPrice,
}: StoryGarmentShowroomProps) {
  if (!products.length) return null;

  return (
    <section className="border-t border-monkya-cream/10 bg-monkya-canvas py-16 md:py-24">
      <div className="mx-auto mb-6 flex max-w-7xl flex-col justify-between gap-4 px-4 sm:flex-row sm:items-end sm:px-6 lg:px-8">
        <div className="max-w-xl">
          <h2 className="text-3xl font-bold tracking-tight text-monkya-cream sm:text-4xl">
            Explora el riel en vivo
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-monkya-cream/65 sm:text-base">
            Sin cuadrículas de tienda tradicional: pasa el mouse de izquierda a
            derecha para recorrer las prendas en 3D y elige tu talla al vuelo.
          </p>
        </div>

        <Link
          href="/store"
          className="group inline-flex items-center gap-2 font-mono text-xs font-semibold text-monkya-yellow hover:underline"
        >
          Abrir showroom completo
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>

      <GarmentRail3D
        products={products}
        includeAISlot={true}
        aiStartingPrice={aiStartingPrice}
        compact={true}
      />
    </section>
  );
}

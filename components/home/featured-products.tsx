import Reveal from "components/animations/reveal";
import Price from "components/price";
import ProductImageFallback from "components/product-image-fallback";
import type { Product } from "lib/shopify/types";
import Link from "next/link";
import { SectionHeading } from "./section-heading";

export function FeaturedProducts({ products }: { products: Product[] }) {
  if (!products.length) return null;

  return (
    <section className="mx-auto max-w-(--breakpoint-2xl) px-4 pb-16 pt-8 sm:px-6 md:pb-24 md:pt-12 lg:px-8">
      <Reveal>
        <SectionHeading
          eyebrow="Tienda"
          title="Diseños listos para usar"
          description="Elige uno de nuestros modelos o tómalo como inspiración para crear el tuyo."
          action={{ label: "Ver toda la tienda", href: "/store" }}
        />
      </Reveal>

      <ul className="grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4 lg:gap-6">
        {products.map((product, index) => (
          <li key={product.handle}>
            <Reveal delay={index * 0.08}>
              <Link
                href={`/product/${product.handle}`}
                prefetch={true}
                className="group block"
              >
                <div className="relative aspect-square overflow-hidden rounded-2xl bg-neutral-100 ring-1 ring-neutral-200 transition-shadow duration-300 group-hover:ring-2 group-hover:ring-monkya-yellow dark:bg-neutral-800 dark:ring-neutral-800">
                  <ProductImageFallback
                    src={product.featuredImage.url}
                    alt={product.title}
                    fill
                    sizes="(min-width: 1024px) 25vw, 50vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>
                <div className="mt-3 flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-3">
                  <h3 className="text-sm font-semibold text-neutral-900 sm:text-base dark:text-white">
                    {product.title}
                  </h3>
                  <Price
                    className="shrink-0 text-sm font-semibold text-amber-700 sm:text-base dark:text-monkya-yellow"
                    amount={product.priceRange.maxVariantPrice.amount}
                    currencyCode={
                      product.priceRange.maxVariantPrice.currencyCode
                    }
                    currencyCodeClassName="hidden"
                  />
                </div>
              </Link>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}

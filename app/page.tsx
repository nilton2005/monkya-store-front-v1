import { FAQ } from "components/faq";
import { CommunityShowcase } from "components/home/community-showcase";
import { FeaturedProducts } from "components/home/featured-products";
import { Hero } from "components/home/hero";
import { HowItWorks } from "components/home/how-it-works";
import { faqData } from "lib/faq-data";
import { localProducts } from "lib/local-data/exports";
import type { Product } from "lib/shopify/types";
import { baseUrl } from "lib/utils";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Inicio",
  description:
    "Tienda de diseños personalizados con IA. Crea tu propio diseño o elige entre los favoritos de nuestra comunidad.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: baseUrl,
    title: "Monkya | Camisetas personalizadas con IA",
    description:
      "Crea diseños con IA, explora estilos de la comunidad y compra camisetas personalizadas online.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Monkya | Camisetas personalizadas con IA",
    description:
      "Crea diseños con IA, explora estilos de la comunidad y compra camisetas personalizadas online.",
  },
};

export default function HomePage() {
  // "IA Generated" es la plantilla del diseñador IA, no un modelo del catálogo:
  // se usa solo para mostrar el precio "desde" del diseño con IA.
  const aiTemplate = localProducts.find((p) => p.tags.includes("generated"));
  const catalog = localProducts.filter((p) => p !== aiTemplate);

  // Un hoodie y un polo para el collage del hero
  const showcase = [
    catalog.find((p) => p.tags.includes("hoodie")),
    catalog.find((p) => p.tags.includes("camiseta")),
  ].filter((p): p is Product => Boolean(p));

  return (
    <>
      <Hero showcase={showcase} />
      <FeaturedProducts products={catalog.slice(0, 4)} />
      <HowItWorks startingPrice={aiTemplate?.priceRange.minVariantPrice} />
      <CommunityShowcase />
      <FAQ data={faqData} />
    </>
  );
}

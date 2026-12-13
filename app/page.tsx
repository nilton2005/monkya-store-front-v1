import { FAQ } from "components/faq";
import { StoryClosing } from "components/home/story-closing";
import { StoryDesignCapability } from "components/home/story-design-capability";
import { StoryEcosystem } from "components/home/story-ecosystem";
import { StoryGarmentShowroom } from "components/home/story-garment-showroom";
import { StoryHero } from "components/home/story-hero";
import { StoryMaterial } from "components/home/story-material";
import { StoryProblemTurn } from "components/home/story-problem-turn";
import { StoryProcess } from "components/home/story-process";
import { StoryTwoPaths } from "components/home/story-two-paths";
import { Garland } from "components/navidad/garland";
import { faqData } from "lib/faq-data";
import { localProducts } from "lib/local-data/exports";
import type { Money, Product } from "lib/shopify/types";
import { showInRail } from "lib/navidad";
import { getSeason } from "lib/season";
import { baseUrl } from "lib/utils";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Merch premium para startups, con diseño asistido por IA",
  description:
    "Diseño asistido por IA y producción en algodón 100 % hilo 20/1: merch que se ve tan cuidado como tu producto. Para tu equipo, tu evento o para ti.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: baseUrl,
    title: "Monkya | Merch premium para startups que ya dejaron de improvisar",
    description:
      "Diseño asistido por IA y algodón 100 % en hilo 20/1. Explora nuestro showroom de polos, poleras y packs para startups.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Monkya | Merch premium para startups que ya dejaron de improvisar",
    description:
      "Diseño asistido por IA y algodón 100 % en hilo 20/1. Explora nuestro showroom de polos, poleras y packs para startups.",
  },
};

function getLowestPrice(products: Product[]): Money | undefined {
  if (!products.length) return undefined;
  return products.reduce<Money | undefined>((lowest, product) => {
    const candidate = product.priceRange.minVariantPrice;
    if (!lowest) return candidate;
    return Number(candidate.amount) < Number(lowest.amount)
      ? candidate
      : lowest;
  }, undefined);
}

const THIRD_PARTY_MARKS = ["anthropic", "wakanda", "marvel"];

function isThirdPartyProduct(product: Product): boolean {
  return (
    product.tags.some((t) => THIRD_PARTY_MARKS.includes(t.toLowerCase())) ||
    THIRD_PARTY_MARKS.some((m) => product.title.toLowerCase().includes(m))
  );
}

function isNavidadProduct(product: Product): boolean {
  return product.tags.includes("navidad");
}

export default function HomePage() {
  const navidad = getSeason() === "navidad";
  const aiTemplate = localProducts.find((p) => p.tags.includes("generated"));
  const catalog = localProducts
    .filter((p) => p !== aiTemplate)
    // De las 113 de Navidad, el riel solo lleva los destacados; el resto vive en /navidad
    .filter(showInRail)
    .sort(
      (a, b) => Number(isThirdPartyProduct(a)) - Number(isThirdPartyProduct(b)),
    )
    // En temporada, la colección Navidad abre el riel; fuera de temporada no se muestra aquí
    .filter((p) => navidad || !isNavidadProduct(p))
    .sort((a, b) =>
      navidad ? Number(isNavidadProduct(b)) - Number(isNavidadProduct(a)) : 0,
    );

  const polos = catalog.filter((p) => p.tags.includes("camiseta"));
  const poleras = catalog.filter((p) => p.tags.includes("hoodie"));

  return (
    <>
      <StoryHero />
      <StoryGarmentShowroom products={catalog} />
      {navidad && <Garland className="opacity-80" />}
      <StoryProblemTurn />
      <StoryMaterial />
      <StoryProcess />
      {navidad && <Garland className="opacity-80" />}
      <StoryEcosystem />
      <StoryDesignCapability />
      {navidad && <Garland className="opacity-80" />}
      <StoryTwoPaths
        aiStartingPrice={aiTemplate?.priceRange.minVariantPrice}
        poloStartingPrice={getLowestPrice(polos)}
        poleraStartingPrice={getLowestPrice(poleras)}
      />
      <StoryClosing />
      <FAQ data={faqData} />
    </>
  );
}

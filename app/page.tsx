import { FAQ } from "components/faq";
import { StoryClosing } from "components/home/story-closing";
import { StoryDesignCapability } from "components/home/story-design-capability";
import { StoryEcosystem } from "components/home/story-ecosystem";
import { StoryHero } from "components/home/story-hero";
import { StoryMaterial } from "components/home/story-material";
import { StoryProblemTurn } from "components/home/story-problem-turn";
import { StoryProcess } from "components/home/story-process";
import { StoryTwoPaths } from "components/home/story-two-paths";
import { faqData } from "lib/faq-data";
import { localProducts } from "lib/local-data/exports";
import type { Money, Product } from "lib/shopify/types";
import { baseUrl } from "lib/utils";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Merch premium para startups y diseño con IA",
  description:
    "Diseño asistido por IA y producción con algodón pima peruano: merch que se ve tan cuidado como tu producto. Para tu equipo, tu evento o para ti.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: baseUrl,
    title: "Monkya | Merch premium para startups que ya dejaron de improvisar",
    description:
      "Diseño asistido por IA y algodón pima peruano. Polos, poleras y packs de merch para startups, eventos tech y creadores.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Monkya | Merch premium para startups que ya dejaron de improvisar",
    description:
      "Diseño asistido por IA y algodón pima peruano. Polos, poleras y packs de merch para startups, eventos tech y creadores.",
  },
};

const THIRD_PARTY_MARKS = ["anthropic", "wakanda", "marvel"];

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

export default function HomePage() {
  const aiTemplate = localProducts.find((p) => p.tags.includes("generated"));
  const catalog = localProducts.filter((p) => p !== aiTemplate);

  const polos = catalog.filter((p) => p.tags.includes("camiseta"));
  const poleras = catalog.filter((p) => p.tags.includes("hoodie"));

  // Filtramos marcas registradas de terceros en la portada (context.md §7.7)
  const ownBrandCatalog = catalog.filter(
    (p) =>
      !p.tags.some((tag) => THIRD_PARTY_MARKS.includes(tag.toLowerCase())) &&
      !THIRD_PARTY_MARKS.some((mark) => p.title.toLowerCase().includes(mark)),
  );

  return (
    <>
      <StoryHero />
      <StoryProblemTurn />
      <StoryMaterial />
      <StoryProcess />
      <StoryEcosystem />
      <StoryDesignCapability />
      <StoryTwoPaths
        aiStartingPrice={aiTemplate?.priceRange.minVariantPrice}
        poloStartingPrice={getLowestPrice(polos)}
        poleraStartingPrice={getLowestPrice(poleras)}
        featuredCatalog={ownBrandCatalog.slice(0, 4)}
      />
      <StoryClosing />
      <FAQ data={faqData} />
    </>
  );
}

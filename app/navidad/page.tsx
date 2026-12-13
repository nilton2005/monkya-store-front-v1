import {
  ChapterBrowser,
  type ChapterPanel,
} from "components/coleccion/chapter-browser";
import { ChapterSection } from "components/coleccion/chapter-section";
import { resolveChapters, type ResolvedChapter } from "lib/capitulos";
import { getProducts } from "lib/local-shopify";
import { isNavidadProduct } from "lib/navidad";
import { NAVIDAD } from "lib/season";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Navidad 2026: diciembre de un dev, contado en polos",
  description:
    "Polos negros sobre la carta a papá noel, el panetón, el deploy del 24 y el año en commits. Edición Navidad 2026 de Monkya, S/ 35 cada uno.",
  alternates: { canonical: "/navidad" },
};

function countChapterItems(c: ResolvedChapter): number {
  return (
    (c.groups.length
      ? c.groups.reduce((sum, g) => sum + g.items.length, 0)
      : 1) + c.rest.length
  );
}

export default async function NavidadPage() {
  const products = (await getProducts({})).filter(isNavidadProduct);
  const chapters = resolveChapters("navidad", products);
  const total = chapters.reduce((sum, c) => sum + countChapterItems(c), 0);

  const header = (
    <header className="border-b border-monkya-cream/10 pb-8">
      <p className="font-mono text-sm text-monkya-yellow">
        &gt; monkya · navidad 2026
      </p>
      <h1 className="mt-3 text-4xl font-bold leading-[1.05] tracking-tight text-monkya-cream sm:text-5xl">
        Diciembre de un dev, contado en polos.
      </h1>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-monkya-cream/75 sm:text-lg">
        {chapters.length} escenas de diciembre, de la carta a papá noel al
        deploy del 24. {total} polos negros.
      </p>
    </header>
  );

  if (chapters.length === 0) {
    return (
      <main className="mx-auto max-w-7xl px-4 pb-24 pt-8 sm:px-6 md:pt-12 lg:px-8">
        {header}
        <p className="mt-12 text-monkya-cream/70">
          Estamos subiendo la colección. Mientras tanto, puedes{" "}
          <WhatsAppLink>pedir tu polo por WhatsApp</WhatsAppLink>.
        </p>
      </main>
    );
  }

  const panels: ChapterPanel[] = chapters.map((c, i) => ({
    slug: c.slug,
    title: c.title,
    content: <ChapterSection chapter={c} index={i} />,
  }));

  const footer = (
    <section className="mt-24 border-t border-monkya-cream/10 pt-14 sm:mt-32">
      <h2 className="text-3xl font-bold text-monkya-cream sm:text-4xl">
        ¿Cuál es el tuyo?
      </h2>
      <p className="mt-3 max-w-xl text-monkya-cream/75">
        Elige tu talla en la ficha de cada polo, o escríbenos por WhatsApp con
        la frase y la talla.
      </p>
      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
        <a
          href={NAVIDAD.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-lg bg-monkya-cream px-5 py-3 text-sm font-semibold text-monkya-dark transition-colors hover:bg-white"
        >
          Pedir por WhatsApp
        </a>
        <Link
          href="/store"
          className="text-sm font-semibold text-monkya-cream/75 underline-offset-4 hover:text-monkya-cream hover:underline"
        >
          Ver el resto de la tienda
        </Link>
        <Link
          href="/colecciones"
          className="text-sm font-semibold text-monkya-cream/75 underline-offset-4 hover:text-monkya-cream hover:underline"
        >
          Vibecoders, startups y más
        </Link>
        <Link
          href="/empresas"
          className="text-sm font-semibold text-monkya-cream/75 underline-offset-4 hover:text-monkya-cream hover:underline"
        >
          Polos para tu equipo o empresa
        </Link>
      </div>
    </section>
  );

  return (
    <main className="mx-auto max-w-7xl px-4 pb-24 pt-8 sm:px-6 md:pt-12 lg:px-8">
      <ChapterBrowser
        header={header}
        panels={panels}
        command="$ git log --oneline diciembre"
        label="Filtrar capítulos"
        allLabel="Todos"
        footer={footer}
      />
    </main>
  );
}

function WhatsAppLink({ children }: { children: React.ReactNode }) {
  return (
    <a
      href={NAVIDAD.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      className="font-semibold text-monkya-yellow underline-offset-4 hover:underline"
    >
      {children}
    </a>
  );
}

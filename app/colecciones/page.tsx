import {
  ChapterBrowser,
  type ChapterPanel,
} from "components/coleccion/chapter-browser";
import { ChapterSection } from "components/coleccion/chapter-section";
import { resolveChapters } from "lib/capitulos";
import { getProducts } from "lib/local-shopify";
import { NAVIDAD } from "lib/season";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Colecciones: polos para vibecoders, startups y hackathons",
  description:
    "Polos negros para vibecoders, founders y gente de hackathon, más los rumores de tech e IA de la semana. Monkya, S/ 35 cada uno.",
  alternates: { canonical: "/colecciones" },
};

// Los diseños sin foto se ven como «foto en camino» en desarrollo, para revisar la
// estructura; en producción solo aparecen los que ya tienen foto.
const INCLUDE_PENDING = process.env.NODE_ENV !== "production";

export default async function ColeccionesPage() {
  const products = await getProducts({});
  const chapters = resolveChapters("colecciones", products, {
    includePending: INCLUDE_PENDING,
  });

  const header = (
    <header className="border-b border-monkya-cream/10 pb-8">
      <p className="font-mono text-sm text-monkya-yellow">
        &gt; monkya · colecciones
      </p>
      <h1 className="mt-3 text-4xl font-bold leading-[1.05] tracking-tight text-monkya-cream sm:text-5xl">
        Un polo para cada tipo de dev.
      </h1>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-monkya-cream/75 sm:text-lg">
        Vibecoders, founders, gente de hackathon y los rumores de tech e IA de
        la semana.
      </p>
    </header>
  );

  if (chapters.length === 0) {
    return (
      <main className="mx-auto max-w-7xl px-4 pb-24 pt-8 sm:px-6 md:pt-12 lg:px-8">
        {header}
        <p className="mt-12 text-monkya-cream/70">
          Estamos subiendo las colecciones. Mientras tanto, mira la{" "}
          <Link
            href="/navidad"
            className="font-semibold text-monkya-yellow underline-offset-4 hover:underline"
          >
            colección de Navidad
          </Link>
          .
        </p>
      </main>
    );
  }

  const panels: ChapterPanel[] = chapters.map((c, i) => ({
    slug: c.slug,
    title: c.title,
    content: (
      <ChapterSection
        chapter={c}
        index={i}
        restLabel="También en esta colección"
      />
    ),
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
          href="/navidad"
          className="text-sm font-semibold text-monkya-cream/75 underline-offset-4 hover:text-monkya-cream hover:underline"
        >
          Colección de Navidad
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
        command="$ ls colecciones/"
        label="Filtrar colecciones"
        allLabel="Todas"
        footer={footer}
      />
    </main>
  );
}

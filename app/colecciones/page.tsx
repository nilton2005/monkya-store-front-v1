import { ChapterNav, ChapterSection } from "components/coleccion/chapter-section";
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

  return (
    <main className="mx-auto max-w-6xl px-4 pb-24 pt-10 sm:px-6 md:pt-16 lg:px-8">
      <header className="max-w-3xl">
        <p className="font-mono text-sm text-monkya-yellow">
          &gt; monkya · colecciones
        </p>
        <h1 className="mt-4 text-4xl font-bold leading-[1.05] tracking-tight text-monkya-cream sm:text-6xl">
          Un polo para cada tipo de dev.
        </h1>
        <p className="mt-6 text-base leading-relaxed text-monkya-cream/75 sm:text-lg">
          Vibecoders, founders, gente de hackathon y los rumores de tech e IA de
          la semana. Polos negros, S/ {NAVIDAD.precioPolo} cada uno.
        </p>
      </header>

      {chapters.length === 0 ? (
        <p className="mt-16 text-monkya-cream/70">
          Estamos subiendo las colecciones. Mientras tanto, mira la{" "}
          <Link
            href="/navidad"
            className="font-semibold text-monkya-yellow underline-offset-4 hover:underline"
          >
            colección de Navidad
          </Link>
          .
        </p>
      ) : (
        <>
          <ChapterNav
            chapters={chapters}
            command="$ ls colecciones/"
            label="Colecciones"
          />

          {chapters.map((c, i) => (
            <ChapterSection
              key={c.slug}
              chapter={c}
              index={i}
              restLabel="También en esta colección"
            />
          ))}

          <section className="mt-28 border-t border-monkya-cream/10 pt-14 sm:mt-36">
            <h2 className="text-3xl font-bold text-monkya-cream sm:text-4xl">
              ¿Cuál es el tuyo?
            </h2>
            <p className="mt-3 max-w-xl text-monkya-cream/75">
              Elige tu talla en la ficha de cada polo, o escríbenos por WhatsApp
              con la frase y la talla.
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
        </>
      )}
    </main>
  );
}

import { ChapterNav, ChapterSection } from "components/coleccion/chapter-section";
import { resolveChapters } from "lib/capitulos";
import { getProducts } from "lib/local-shopify";
import { isNavidadProduct } from "lib/navidad";
import { NAVIDAD, navidadPedidosAbiertos } from "lib/season";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Navidad 2026: diciembre de un dev, contado en polos",
  description:
    "Polos negros sobre la carta a papá noel, el panetón, el deploy del 24 y el año en commits. Edición Navidad 2026 de Monkya, S/ 35 cada uno.",
  alternates: { canonical: "/navidad" },
};

export default async function NavidadPage() {
  const products = (await getProducts({})).filter(isNavidadProduct);
  const chapters = resolveChapters("navidad", products);
  const total = chapters.reduce(
    (sum, c) =>
      sum +
      (c.groups.length ? c.groups.reduce((s, g) => s + g.items.length, 0) : 1) +
      c.rest.length,
    0,
  );
  const abiertos = navidadPedidosAbiertos();

  return (
    <main className="mx-auto max-w-6xl px-4 pb-24 pt-10 sm:px-6 md:pt-16 lg:px-8">
      <header className="max-w-3xl">
        <p className="font-mono text-sm text-monkya-yellow">
          &gt; monkya · navidad 2026
        </p>
        <h1 className="mt-4 text-4xl font-bold leading-[1.05] tracking-tight text-monkya-cream sm:text-6xl">
          Diciembre de un dev, contado en polos.
        </h1>
        <p className="mt-6 text-base leading-relaxed text-monkya-cream/75 sm:text-lg">
          {chapters.length} escenas de diciembre, de la carta a papá noel al
          deploy del 24. {total} polos negros, S/ {NAVIDAD.precioPolo} cada
          uno.
        </p>
        <p className="mt-3 text-sm text-monkya-cream/60">
          {abiertos
            ? `Pide hasta el ${NAVIDAD.pedidosHastaTexto} para recibirlo antes del 24.`
            : "Los pedidos con entrega antes del 24 ya cerraron. Puedes seguir pidiendo: la producción toma de 3 a 5 días hábiles."}
        </p>
      </header>

      {chapters.length === 0 ? (
        <p className="mt-16 text-monkya-cream/70">
          Estamos subiendo la colección. Mientras tanto, puedes{" "}
          <WhatsAppLink>pedir tu polo por WhatsApp</WhatsAppLink>.
        </p>
      ) : (
        <>
          <ChapterNav
            chapters={chapters}
            command="$ git log --oneline diciembre"
            label="Capítulos"
          />

          {chapters.map((c, i) => (
            <ChapterSection key={c.slug} chapter={c} index={i} />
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
        </>
      )}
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

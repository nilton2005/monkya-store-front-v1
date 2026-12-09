import { ArrowRight, MessageCircle } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Algodón Pima Peruano",
  description:
    "Conoce la materia prima detrás de las prendas Monkya: algodón pima peruano de fibra extra larga, control por lote y etiqueta de origen tejida.",
  alternates: {
    canonical: "/pima",
  },
};

const PILLARS = [
  {
    number: "01",
    title: "Fibra extra larga (Gossypium barbadense)",
    body: "Cultivado en los valles costeros del norte peruano. Su hebra larga permite hilar un tejido uniforme, suave al contacto con la piel y menos propenso a formar motas con el uso.",
  },
  {
    number: "02",
    title: "Estructura que mantiene la forma",
    body: "Un buen polo de evento no debería terminar como pijama al segundo lavado. Cuidamos el gramaje, el rib del cuello y las costuras para que la silueta se mantenga firme.",
  },
  {
    number: "03",
    title: "Trazabilidad y etiqueta de origen",
    body: "Cada prenda lleva nuestra etiqueta tejida en el cuello y pasa por revisión individual antes de empacarse. El mismo estándar se repite lote tras lote.",
  },
];

export default function PimaPage() {
  return (
    <div className="bg-monkya-canvas text-monkya-cream">
      {/* Hero editorial */}
      <section className="mx-auto max-w-7xl px-4 pb-16 pt-10 sm:px-6 md:pb-24 md:pt-16 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-monkya-yellow">
              Materia prima
            </p>
            <h1 className="mt-4 text-4xl font-bold tracking-tight leading-[1.06] sm:text-5xl lg:text-6xl">
              Algodón pima peruano, hecho para usarse de verdad.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-monkya-cream/70 sm:text-lg">
              Elegimos materia prima peruana de calidad de exportación porque el
              merch de tu equipo solo funciona si la gente quiere seguir
              poniéndoselo después del evento.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="https://wa.me/51930913160?text=Hola%20Monkya%2C%20quiero%20pedir%20mi%20muestra%20gratis"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-monkya-yellow px-6 py-3.5 text-sm font-semibold text-monkya-dark transition hover:bg-[#f6d768] active:scale-[0.98]"
              >
                <MessageCircle className="h-4 w-4" />
                Pide tu muestra gratis
              </a>
              <Link
                href="/store"
                className="inline-flex items-center gap-2 rounded-xl border border-monkya-cream/20 px-6 py-3.5 text-sm font-semibold text-monkya-cream transition hover:border-monkya-yellow hover:text-monkya-yellow active:scale-[0.98]"
              >
                Ver polos y poleras
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <figure className="overflow-hidden rounded-2xl border border-monkya-cream/10 bg-monkya-surface">
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src="/brand/etiqueta-origen.jpg"
                  alt="Macro del cuello de un polo Monkya con la etiqueta de origen tejida"
                  fill
                  priority
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover object-[53%_50%]"
                />
              </div>
              <figcaption className="border-t border-monkya-cream/10 px-5 py-3.5 text-xs text-monkya-cream/60">
                Etiqueta de origen tejida en cada prenda producida por Monkya.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Tres pilares sin tarjetas genéricas */}
      <section className="border-y border-monkya-cream/10 bg-monkya-surface/50 py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
              Qué diferencia a una prenda pensada para durar
            </h2>
          </div>

          <div className="mt-12 grid gap-10 border-t border-monkya-cream/10 pt-10 md:grid-cols-3 md:gap-8">
            {PILLARS.map((pillar) => (
              <div key={pillar.number} className="space-y-3">
                <span className="font-mono text-xs font-semibold text-monkya-yellow">
                  {pillar.number}
                </span>
                <h3 className="text-xl font-semibold text-monkya-cream">
                  {pillar.title}
                </h3>
                <p className="text-sm leading-relaxed text-monkya-cream/70">
                  {pillar.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Detalle visual de confección y consistencia por lote */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="overflow-hidden rounded-2xl border border-monkya-cream/10 bg-monkya-surface lg:col-span-7">
            <div className="relative aspect-[16/10] w-full overflow-hidden">
              <Image
                src="/brand/taller-costura.jpg"
                alt="Detalle de confección y costura sobre tela oscura"
                fill
                sizes="(min-width: 1024px) 58vw, 100vw"
                className="scale-125 object-cover object-left-bottom"
              />
            </div>
            <div className="p-6 md:p-8">
              <h3 className="text-xl font-bold text-monkya-cream">
                Del hangtag a la costura: nada se siente genérico
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-monkya-cream/70">
                Así como cuidamos cada detalle de nuestra propia marca, cuidamos
                cada prenda que producimos para la tuya y tu equipo fundador.
              </p>
            </div>
          </div>

          <div className="flex flex-col overflow-hidden rounded-2xl border border-monkya-cream/10 bg-monkya-surface lg:col-span-5">
            <div className="relative aspect-[16/10] w-full">
              <Image
                src="/brand/stock-polos.jpg"
                alt="Lote de polos doblados en tonos carbón y negro"
                fill
                sizes="(min-width: 1024px) 42vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="flex flex-1 flex-col justify-between p-6 md:p-8">
              <div>
                <h3 className="text-xl font-bold text-monkya-cream">
                  Consistencia lote tras lote
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-monkya-cream/70">
                  Cuando crece tu equipo o llega una nueva conferencia, puedes
                  reponer unidades manteniendo el mismo corte, tono y tacto.
                </p>
              </div>
              <p className="mt-6 border-t border-monkya-cream/10 pt-4 text-xs text-monkya-cream/55">
                Corte estructurado · Color firme · Revisión por prenda
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

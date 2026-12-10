import Price from "components/price";
import type { Money } from "lib/shopify/types";
import { ArrowRight, MessageCircle, Sparkles } from "lucide-react";
import Link from "next/link";

const B2B_PACKS = [
  {
    name: "Pack Onboarding",
    description:
      "Merch de bienvenida para nuevas contrataciones: polera, gorra y welcome kit.",
  },
  {
    name: "Pack Eventos",
    description:
      "Merch para stands, conferencias y demo days que representen tu marca.",
  },
  {
    name: "Pack Inversionistas",
    description:
      "Kits premium para reuniones, cierres y momentos importantes.",
  },
];

interface StoryTwoPathsProps {
  aiStartingPrice?: Money;
  poloStartingPrice?: Money;
  poleraStartingPrice?: Money;
}

export function StoryTwoPaths({
  aiStartingPrice,
  poloStartingPrice,
  poleraStartingPrice,
}: StoryTwoPathsProps) {
  return (
    <section
      id="equipos"
      className="scroll-mt-20 border-t border-monkya-cream/10 bg-monkya-canvas py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight text-monkya-cream sm:text-4xl md:text-5xl">
            ¿Lo quieres para ti o para tu equipo?
          </h2>
          <p className="mt-3 text-base leading-relaxed text-monkya-cream/75">
            Invertir en tu marca no es un gasto: es cómo te perciben
            inversionistas, candidatos y clientes.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {/* Camino A · Para ti (cero cuadraditos de productos repetidos) */}
          <div className="flex flex-col justify-between rounded-2xl border border-monkya-cream/12 bg-monkya-surface p-6 md:p-8">
            <div>
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-2xl font-bold text-monkya-cream">
                  Para ti
                </h3>
                <span className="rounded-lg border border-monkya-cream/15 px-3 py-1 font-mono text-xs text-monkya-cream/70">
                  3 a 5 días hábiles
                </span>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-monkya-cream/75">
                Genera un arte propio con inteligencia artificial o recorre el
                showroom 3D para llevarte una pieza lista para usar.
              </p>

              <dl className="mt-8 divide-y divide-monkya-cream/10 border-y border-monkya-cream/10 text-sm">
                <div className="flex items-center justify-between py-4">
                  <dt className="text-monkya-cream/70">
                    Prenda diseñada por ti con IA
                  </dt>
                  <dd className="font-mono font-bold text-monkya-yellow">
                    {aiStartingPrice ? (
                      <Price
                        amount={aiStartingPrice.amount}
                        currencyCode={aiStartingPrice.currencyCode}
                        currencyCodeClassName="hidden"
                      />
                    ) : (
                      "En showroom"
                    )}
                  </dd>
                </div>
                <div className="flex items-center justify-between py-4">
                  <dt className="text-monkya-cream/70">
                    Polos de colección desde
                  </dt>
                  <dd className="font-mono font-bold text-monkya-cream">
                    {poloStartingPrice ? (
                      <Price
                        amount={poloStartingPrice.amount}
                        currencyCode={poloStartingPrice.currencyCode}
                        currencyCodeClassName="hidden"
                      />
                    ) : (
                      "En showroom"
                    )}
                  </dd>
                </div>
                <div className="flex items-center justify-between py-4">
                  <dt className="text-monkya-cream/70">
                    Poleras con capucha desde
                  </dt>
                  <dd className="font-mono font-bold text-monkya-cream">
                    {poleraStartingPrice ? (
                      <Price
                        amount={poleraStartingPrice.amount}
                        currencyCode={poleraStartingPrice.currencyCode}
                        currencyCodeClassName="hidden"
                      />
                    ) : (
                      "En showroom"
                    )}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/ai-designer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-monkya-yellow px-5 py-3 text-sm font-semibold text-monkya-dark transition hover:bg-[#f6d768] active:scale-[0.98] whitespace-nowrap"
              >
                <Sparkles className="h-4 w-4 shrink-0" />
                Diseñar con IA
              </Link>
              <Link
                href="/store"
                className="group inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-monkya-cream/20 px-5 py-3 text-sm font-semibold text-monkya-cream transition hover:border-monkya-yellow hover:text-monkya-yellow active:scale-[0.98] whitespace-nowrap"
              >
                Abrir showroom 3D
                <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>

          {/* Camino B · Para tu equipo */}
          <div className="flex flex-col justify-between rounded-2xl border border-monkya-yellow/35 bg-monkya-dark p-6 md:p-8">
            <div>
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-2xl font-bold text-monkya-cream">
                  Para tu equipo
                </h3>
                <span className="rounded-lg border border-monkya-yellow/40 bg-monkya-yellow/10 px-3 py-1 font-mono text-xs font-semibold text-monkya-yellow">
                  Startups y eventos
                </span>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-monkya-cream/80">
                Curaduría, diseño y producción por lote con algodón pima peruano
                y etiqueta de origen.
              </p>

              <ul className="mt-6 divide-y divide-monkya-cream/12 border-y border-monkya-cream/12">
                {B2B_PACKS.map((pack) => (
                  <li key={pack.name} className="py-4">
                    <div className="flex items-center justify-between gap-3">
                      <h4 className="text-base font-semibold text-monkya-cream">
                        {pack.name}
                      </h4>
                      <span className="font-mono text-xs text-monkya-yellow">
                        Bajo cotización
                      </span>
                    </div>
                    <p className="mt-1 text-sm leading-relaxed text-monkya-cream/70">
                      {pack.description}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="https://wa.me/51930913160?text=Hola%20Monkya%2C%20quiero%20cotizar%20merch%20para%20mi%20equipo"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-monkya-yellow px-5 py-3 text-sm font-semibold text-monkya-dark transition hover:bg-[#f6d768] active:scale-[0.98] whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4 shrink-0" />
                Cotiza con nosotros
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import Price from "components/price";
import type { Money } from "lib/shopify/types";
import { ArrowRight, Lock, MessageCircle } from "lucide-react";
import { getSeason } from "lib/season";
import Image from "next/image";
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
    description: "Kits premium para reuniones, cierres y momentos importantes.",
  },
];

// Solo en temporada: va primero en la lista de packs, también bajo cotización
const PACK_NAVIDAD = {
  name: "Pack Navidad",
  description: "Polos de la colección Navidad para regalar a todo tu equipo.",
};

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
  const navidad = getSeason() === "navidad";
  const packs = navidad ? [PACK_NAVIDAD, ...B2B_PACKS] : B2B_PACKS;

  return (
    <section
      id="equipos"
      className="scroll-mt-20 bg-monkya-canvas py-24 md:py-36"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-4xl font-bold tracking-tight text-monkya-cream sm:text-5xl md:text-6xl">
            ¿Lo quieres para ti o para tu equipo?
          </h2>
          <p className="mt-3 text-base leading-relaxed text-monkya-cream/75">
            Invertir en tu marca no es un gasto: es cómo te perciben
            inversionistas, candidatos y clientes.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {/* Camino A · Para ti */}
          <div className="flex flex-col justify-between rounded-lg bg-monkya-surface p-6 md:p-10">
            <div>
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-display text-3xl font-bold text-monkya-cream">
                  Para ti
                </h3>
                <span className="text-xs text-monkya-cream/60">
                  3 a 5 días hábiles
                </span>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-monkya-cream/75">
                Genera un arte propio con inteligencia artificial o recorre el
                showroom para llevarte una pieza lista para usar.
              </p>

              <dl className="mt-8 divide-y divide-monkya-cream/10 border-y border-monkya-cream/10 text-sm">
                <div className="flex items-center justify-between py-4">
                  <dt className="text-monkya-cream/70">
                    Prenda diseñada por ti con IA
                  </dt>
                  <dd className="font-display text-lg font-bold text-monkya-yellow">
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
                  <dd className="font-display text-lg font-bold text-monkya-cream">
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
                  <dd className="font-display text-lg font-bold text-monkya-cream">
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
                aria-label="Diseñar con IA (bloqueado)"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-monkya-cream/20 px-5 py-3 text-sm font-semibold text-monkya-cream transition hover:border-monkya-yellow hover:text-monkya-yellow active:scale-[0.98] whitespace-nowrap"
              >
                <Lock className="h-4 w-4 shrink-0" aria-hidden />
                Diseñar con IA
              </Link>
              <Link
                href="/store"
                className="group inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-monkya-cream/20 px-5 py-3 text-sm font-semibold text-monkya-cream transition hover:border-monkya-yellow hover:text-monkya-yellow active:scale-[0.98] whitespace-nowrap"
              >
                Abrir showroom
                <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>

          {/* Camino B · Para tu equipo */}
          <div className="flex flex-col justify-between rounded-lg bg-monkya-yellow p-6 text-monkya-dark md:p-10">
            <div>
              {navidad && (
                <Image
                  src="/navidad/regalo.webp"
                  alt="Caja de regalo roja con un polo Monkya doblado dentro"
                  width={840}
                  height={801}
                  className="-mt-16 mb-2 ml-auto w-28 drop-shadow-[0_10px_18px_rgba(39,37,18,0.35)] md:-mt-24 md:w-36"
                />
              )}
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-display text-3xl font-bold">
                  Para tu equipo
                </h3>
                <span className="text-xs font-semibold text-monkya-dark/70">
                  Startups y eventos
                </span>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-monkya-dark/80">
                Curaduría, diseño y producción por lote con algodón pima peruano
                y etiqueta de origen.
              </p>

              <ul className="mt-6 divide-y divide-monkya-dark/15 border-y border-monkya-dark/15">
                {packs.map((pack) => (
                  <li key={pack.name} className="py-4">
                    <div className="flex items-center justify-between gap-3">
                      <h4 className="text-base font-semibold">{pack.name}</h4>
                      <span className="text-xs text-monkya-dark/65">
                        Bajo cotización
                      </span>
                    </div>
                    <p className="mt-1 text-sm leading-relaxed text-monkya-dark/75">
                      {pack.description}
                    </p>
                  </li>
                ))}
              </ul>
              <Link
                href="/empresas"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold underline-offset-4 hover:underline"
              >
                Ver ideas de polos para tu empresa
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="https://wa.me/51930913160?text=Hola%20Monkya%2C%20quiero%20cotizar%20merch%20para%20mi%20equipo"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-monkya-dark px-5 py-3 text-sm font-semibold text-monkya-cream transition hover:bg-black active:scale-[0.98]"
              >
                <MessageCircle className="h-4 w-4 shrink-0" />
                Cotiza con nosotros
              </a>
              <a
                href="https://wa.me/51930913160?text=Hola%20Monkya%2C%20quiero%20pedir%20mi%20muestra%20gratis"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-monkya-dark/30 px-5 py-3 text-sm font-semibold text-monkya-dark transition hover:border-monkya-dark active:scale-[0.98]"
              >
                Pide tu muestra gratis
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

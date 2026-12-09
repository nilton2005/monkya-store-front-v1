import Reveal from "components/animations/reveal";
import Price from "components/price";
import type { Money } from "lib/shopify/types";
import { Shirt, Sparkles, Truck } from "lucide-react";
import Link from "next/link";

const steps = [
  {
    icon: Sparkles,
    title: "Describe tu idea",
    text: "Escribe lo que imaginas: un estilo, una frase o una referencia. La IA genera un diseño original para ti.",
  },
  {
    icon: Shirt,
    title: "Elige tu prenda",
    text: "Aplica el diseño a un polo o hoodie, ajusta los detalles y escoge tu talla.",
  },
  {
    icon: Truck,
    title: "Lo imprimimos y enviamos",
    text: "Sublimamos tu diseño con colores que no se desvanecen. Producción de 3 a 5 días hábiles.",
  },
];

export function HowItWorks({ startingPrice }: { startingPrice?: Money }) {
  return (
    <section className="mx-auto max-w-(--breakpoint-2xl) px-4 sm:px-6 lg:px-8">
      <Reveal className="relative overflow-hidden rounded-3xl bg-monkya-dark px-6 py-12 text-white sm:px-10 md:px-14 md:py-16">
        <div
          aria-hidden
          className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-monkya-yellow/20 blur-3xl"
        />

        <div className="relative max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-monkya-yellow">
            Cómo funciona
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-balance md:text-4xl">
            De tu idea a tu polo en 3 pasos
          </h2>
        </div>

        <ol className="relative mt-10 grid gap-8 md:grid-cols-3 md:gap-6">
          {steps.map(({ icon: Icon, title, text }, index) => (
            <li
              key={title}
              className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-monkya-yellow text-monkya-dark">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="text-sm font-semibold text-white/50">
                  Paso {index + 1}
                </span>
              </div>
              <h3 className="mt-5 text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/70">
                {text}
              </p>
            </li>
          ))}
        </ol>

        <div className="relative mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
          <Link
            href="/ai-designer"
            className="inline-flex items-center gap-2 rounded-xl bg-monkya-yellow px-6 py-3.5 font-semibold text-monkya-dark shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl active:translate-y-0"
          >
            <Sparkles className="h-5 w-5" />
            Empezar mi diseño
          </Link>
          {startingPrice ? (
            <div className="flex items-center gap-1.5 text-sm text-white/70">
              Tu diseño con IA desde
              <Price
                className="font-semibold text-monkya-yellow"
                amount={startingPrice.amount}
                currencyCode={startingPrice.currencyCode}
                currencyCodeClassName="hidden"
              />
            </div>
          ) : null}
        </div>
      </Reveal>
    </section>
  );
}

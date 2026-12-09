"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { cn } from "utils/cn";

const DESIGN_EXAMPLES = [
  {
    id: "mux",
    name: "MUX",
    context: "Concepto para Pack Onboarding",
    detail:
      "Polo minimalista en algodón pima oscuro y gorra estructurada para kits de bienvenida.",
    src: "/brand/modelo-mux.jpg",
  },
  {
    id: "studion",
    name: "Studion.com",
    context: "Concepto para Pack Eventos",
    detail:
      "Sistema gráfico limpio de alto contraste pensado para conferencias, stands y demo days.",
    src: "/brand/modelo-studion.jpg",
  },
  {
    id: "datarch",
    name: "Datarch Studio",
    context: "Concepto para Pack Inversionistas",
    detail:
      "Identidad sobria con detalles tipográficos precisos para regalos ejecutivos y equipo fundador.",
    src: "/brand/modelo-datarch.jpg",
  },
];

export function StoryDesignCapability() {
  const [activeIndex, setActiveIndex] = useState(0);
  const reduceMotion = useReducedMotion();
  const active = DESIGN_EXAMPLES[activeIndex] ?? DESIGN_EXAMPLES[0]!;

  return (
    <section className="border-t border-monkya-cream/10 bg-monkya-surface/40 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight text-monkya-cream sm:text-4xl">
            Nuestra capacidad de diseño
          </h2>
          <p className="mt-3 text-base text-monkya-cream/70">
            Ejemplos de merch diseñado para distintas identidades de marca.
          </p>
        </div>

        <div className="mt-12 grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Selector interactivo */}
          <div className="space-y-3 lg:col-span-5">
            {DESIGN_EXAMPLES.map((example, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={example.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={cn(
                    "w-full rounded-2xl border p-5 text-left transition-colors",
                    isSelected
                      ? "border-monkya-yellow bg-monkya-dark text-monkya-cream"
                      : "border-monkya-cream/10 bg-monkya-canvas/60 text-monkya-cream/75 hover:border-monkya-cream/30",
                  )}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-lg font-bold text-monkya-cream">
                      {example.name}
                    </span>
                    <span
                      className={cn(
                        "rounded-lg px-2.5 py-1 text-xs font-medium",
                        isSelected
                          ? "bg-monkya-yellow text-monkya-dark"
                          : "bg-monkya-cream/10 text-monkya-cream/65",
                      )}
                    >
                      {example.context}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-monkya-cream/70">
                    {example.detail}
                  </p>
                </button>
              );
            })}

            <p className="pt-2 text-xs text-monkya-cream/45">
              Propuestas conceptuales de dirección creativa elaboradas por
              Monkya.
            </p>
          </div>

          {/* Marco crema #F5F4EE para el mockup de prenda */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-monkya-cream/15 bg-monkya-cream p-6 text-monkya-dark sm:p-10">
              <div className="relative mx-auto aspect-[4/3] w-full max-w-lg">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={active.id}
                    initial={reduceMotion ? false : { opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={reduceMotion ? undefined : { opacity: 0, x: -24 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="relative h-full w-full"
                  >
                    <Image
                      src={active.src}
                      alt={`Ejemplo de diseño de merch para ${active.name}`}
                      fill
                      sizes="(min-width: 1024px) 45vw, 90vw"
                      className="object-contain"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-monkya-dark/12 pt-4 text-xs font-semibold text-monkya-dark/80">
                <span>{active.name}</span>
                <span>{active.context}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

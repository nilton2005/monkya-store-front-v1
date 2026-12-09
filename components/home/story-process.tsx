"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

const STEPS = [
  {
    step: "01",
    title: "Diseño con IA",
    description:
      "Nos cuentas tu marca y generamos propuestas de diseño a medida.",
  },
  {
    step: "02",
    title: "Selección de materiales",
    description:
      "Eliges entre nuestras telas y acabados de materia prima peruana.",
  },
  {
    step: "03",
    title: "Producción",
    description: "Fabricamos con control de calidad en cada lote.",
  },
  {
    step: "04",
    title: "Entrega",
    description: "Recibes tu merch listo para tu equipo o evento.",
  },
];

export function StoryProcess() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="border-t border-monkya-cream/10 bg-monkya-surface/35 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight text-monkya-cream sm:text-4xl">
            Cómo funciona
          </h2>
          <p className="mt-3 text-base text-monkya-cream/70">
            Un flujo directo desde el concepto visual hasta la prenda empacada.
          </p>
        </div>

        {/* Riel arquitectónico de 4 columnas separado por líneas de 1px */}
        <ol className="mt-12 grid border-t border-monkya-cream/15 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-monkya-cream/12">
          {STEPS.map((item, idx) => (
            <motion.li
              key={item.step}
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{
                duration: 0.5,
                delay: idx * 0.07,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="border-b border-monkya-cream/12 py-8 sm:px-5 first:sm:pl-0 last:sm:pr-0 lg:border-b-0"
            >
              <span className="inline-flex h-7 items-center rounded-md bg-monkya-yellow/15 px-2.5 font-mono text-xs font-bold text-monkya-yellow">
                {item.step}
              </span>
              <h3 className="mt-5 text-lg font-semibold text-monkya-cream">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-monkya-cream/70">
                {item.description}
              </p>
            </motion.li>
          ))}
        </ol>

        <div className="mt-10">
          <Link
            href="/ai-designer"
            className="group inline-flex items-center gap-2 rounded-xl border border-monkya-cream/20 px-5 py-3 text-sm font-semibold text-monkya-cream transition hover:border-monkya-yellow hover:text-monkya-yellow active:scale-[0.98]"
          >
            Probar el diseñador IA
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}

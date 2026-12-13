"use client";

import { motion } from "framer-motion";
import { useSafeReducedMotion } from "hooks/use-safe-reduced-motion";
import { getSeason } from "lib/season";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const STEPS = [
  {
    step: "1",
    title: "Diseño con IA",
    description:
      "Nos cuentas tu marca y generamos propuestas de diseño a medida.",
  },
  {
    step: "2",
    title: "Selección de materiales",
    description:
      "Eliges entre nuestras telas y acabados de materia prima peruana.",
  },
  {
    step: "3",
    title: "Producción",
    description: "Fabricamos con control de calidad en cada lote.",
  },
  {
    step: "4",
    title: "Entrega",
    description: "Recibes tu merch listo para tu equipo o evento.",
  },
];

export function StoryProcess() {
  const reduceMotion = useSafeReducedMotion();

  return (
    <section className="bg-monkya-surface py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-4xl font-bold tracking-tight text-monkya-cream sm:text-5xl">
            Cómo funciona
          </h2>
          <p className="mt-3 text-base text-monkya-cream/70">
            Un flujo directo desde el concepto visual hasta la prenda empacada.
          </p>
        </div>

        <ol className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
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
              className="border-t border-monkya-cream/20 pt-6"
            >
              <span className="block font-display text-6xl font-bold leading-none text-monkya-yellow">
                {item.step}
              </span>
              <h3 className="mt-6 text-lg font-semibold text-monkya-cream">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-monkya-cream/70">
                {item.description}
              </p>
            </motion.li>
          ))}
        </ol>

        {getSeason() === "navidad" && (
          <figure className="mt-16">
            <Image
              src="/navidad/taller.webp"
              alt="El mono de Monkya vestido de Papá Noel supervisa a cuatro duendes: Code, Review, Token-0 y Deploy"
              width={1283}
              height={562}
              sizes="(min-width: 1280px) 1200px, 100vw"
              className="mx-auto w-full max-w-3xl"
            />
            <figcaption className="mt-4 text-center text-sm text-monkya-cream/60">
              Diciembre en el taller: los duendes programan, revisan y
              despliegan. Uno se quedó sin tokens.
            </figcaption>
          </figure>
        )}

        <div className="mt-14">
          <Link
            href="/ai-designer"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-monkya-yellow underline-offset-4 hover:underline"
          >
            El diseñador IA está bloqueado: ver por qué
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}

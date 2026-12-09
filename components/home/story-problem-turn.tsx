"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import Image from "next/image";
import { useRef } from "react";

const PROBLEMS = [
  {
    index: "01",
    title: "Impresiones genéricas",
    description:
      "Polos de imprenta rápida que no reflejan la calidad de la marca.",
  },
  {
    index: "02",
    title: "Calidad inconsistente",
    description:
      "Materiales que se destiñen o deforman después del segundo lavado.",
  },
  {
    index: "03",
    title: "Procesos que no escalan",
    description:
      "Todo manual: sin diseño real detrás cuando llegan eventos o nuevas contrataciones.",
  },
];

export function StoryProblemTurn() {
  const containerRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.75", "end 0.35"],
  });

  // El polo genérico pierde contraste mientras entra la prenda Monkya con el scroll
  const genericFilter = useTransform(
    scrollYProgress,
    [0, 0.45],
    ["grayscale(15%) contrast(95%)", "grayscale(90%) contrast(70%)"],
  );
  const genericScale = useTransform(
    scrollYProgress,
    [0, 0.45],
    [1, 0.96],
  );
  const monkyaRevealOpacity = useTransform(
    scrollYProgress,
    [0.35, 0.72],
    [0.18, 1],
  );
  const monkyaRevealY = useTransform(scrollYProgress, [0.35, 0.72], [24, 0]);

  return (
    <section
      ref={containerRef}
      className="border-t border-monkya-cream/10 bg-monkya-surface/40 py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Capítulo 1: El problema */}
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <h2 className="text-3xl font-bold tracking-tight leading-[1.12] text-monkya-cream sm:text-4xl">
              Las startups cuidan cada detalle de su producto y su marca… menos
              el merch.
            </h2>

            <ol className="mt-10 divide-y divide-monkya-cream/10 border-y border-monkya-cream/10">
              {PROBLEMS.map((problem, idx) => (
                <motion.li
                  key={problem.index}
                  initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{
                    duration: 0.5,
                    delay: idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="flex gap-4 py-5"
                >
                  <span className="mt-0.5 font-mono text-xs font-semibold text-monkya-cream/45">
                    {problem.index}
                  </span>
                  <div>
                    <h3 className="text-base font-semibold text-monkya-cream">
                      {problem.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-monkya-cream/65">
                      {problem.description}
                    </p>
                  </div>
                </motion.li>
              ))}
            </ol>

            <p className="mt-8 rounded-2xl border border-monkya-cream/10 bg-monkya-canvas p-5 text-sm font-medium leading-relaxed text-monkya-cream/85">
              El resultado: la marca que tanto cuidaste se ve genérica justo
              cuando más importa.
            </p>
          </div>

          {/* Contraste visual ligado al scroll -> Capítulo 2: El giro */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-6">
            <motion.div
              style={
                reduceMotion
                  ? undefined
                  : { filter: genericFilter, scale: genericScale }
              }
              className="rounded-2xl border border-monkya-cream/10 bg-monkya-canvas/70 p-6"
            >
              <div className="flex items-center justify-between text-xs text-monkya-cream/45">
                <span className="font-mono">Imprenta tradicional</span>
                <span>Lavado 02</span>
              </div>
              <div className="mt-4 grid grid-cols-3 gap-3 text-xs text-monkya-cream/55">
                <div className="rounded-xl border border-dashed border-monkya-cream/15 p-3.5">
                  Cuello cedido y sin etiqueta propia
                </div>
                <div className="rounded-xl border border-dashed border-monkya-cream/15 p-3.5">
                  Tacto rígido o tela que pierde tono
                </div>
                <div className="rounded-xl border border-dashed border-monkya-cream/15 p-3.5">
                  Lotes distintos en cada reposición
                </div>
              </div>
            </motion.div>

            {/* Capítulo 2: El giro */}
            <motion.div
              style={
                reduceMotion
                  ? undefined
                  : { opacity: monkyaRevealOpacity, y: monkyaRevealY }
              }
              className="overflow-hidden rounded-2xl border border-monkya-yellow/35 bg-monkya-dark"
            >
              <div className="grid items-center sm:grid-cols-12">
                <div className="p-6 sm:col-span-7 md:p-8">
                  <h2 className="text-2xl font-bold tracking-tight text-monkya-cream md:text-3xl">
                    No somos una imprenta más.
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-monkya-cream/80">
                    Plataforma de diseño asistido por IA + producción con
                    materia prima peruana premium. Diseño, curaduría y calidad,
                    pensados para el mundo startup y tech.
                  </p>
                </div>
                <div className="relative aspect-[4/3] w-full sm:col-span-5 sm:aspect-auto sm:h-full">
                  <Image
                    src="/brand/stock-polos.jpg"
                    alt="Polos Monkya doblados con control de tono y acabado"
                    fill
                    sizes="(min-width: 1024px) 24vw, 100vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

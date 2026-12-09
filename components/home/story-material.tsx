"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";

export function StoryMaterial() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Zoom macro ligado al scroll hacia la etiqueta tejida del cuello
  const macroScale = useTransform(scrollYProgress, [0.15, 0.75], [1, 1.1]);

  return (
    <section
      ref={sectionRef}
      className="border-t border-monkya-cream/10 bg-monkya-canvas py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight text-monkya-cream sm:text-4xl md:text-5xl">
            Calidad que se siente
          </h2>
          <p className="mt-3 text-base leading-relaxed text-monkya-cream/70">
            Tres pruebas concretas en cada prenda que sale a tu equipo o evento.
          </p>
        </div>

        {/* Bento asimétrico exacto de 3 celdas con fotografía real */}
        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          {/* Celda 1: Etiqueta de origen en macro (span 7) */}
          <article className="flex flex-col justify-between overflow-hidden rounded-2xl border border-monkya-cream/12 bg-monkya-surface lg:col-span-7">
            <div className="relative aspect-[16/9] w-full overflow-hidden">
              <motion.div
                style={
                  reduceMotion
                    ? undefined
                    : { scale: macroScale, transformOrigin: "53% 65%" }
                }
                className="relative h-full w-full"
              >
                <Image
                  src="/brand/etiqueta-origen.jpg"
                  alt="Macro de la etiqueta de origen Monkya tejida en el cuello"
                  fill
                  sizes="(min-width: 1024px) 58vw, 100vw"
                  className="object-cover object-[53%_50%]"
                />
              </motion.div>
            </div>
            <div className="p-6 md:p-8">
              <h3 className="text-xl font-bold text-monkya-cream">
                Acabados de detalle y etiqueta de origen
              </h3>
              <p className="mt-1.5 text-sm text-monkya-yellow">
                Del hangtag a la costura: nada se siente genérico.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-monkya-cream/75">
                Cada prenda lleva nuestra etiqueta de origen. Así como cuidamos
                cada detalle de nuestra propia marca, cuidamos cada prenda que
                producimos para la tuya y tu equipo fundador.
              </p>
            </div>
          </article>

          {/* Celda 2: Algodón peruano pima (span 5) */}
          <article className="flex flex-col justify-between overflow-hidden rounded-2xl border border-monkya-cream/12 bg-monkya-surface lg:col-span-5">
            <div className="relative aspect-[16/10] w-full overflow-hidden">
              <Image
                src="/brand/taller-costura.jpg"
                alt="Confección textil de precisión sobre algodón oscuro"
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="scale-125 object-cover object-left-bottom"
              />
            </div>
            <div className="flex flex-1 flex-col justify-between p-6 md:p-8">
              <div>
                <h3 className="text-xl font-bold text-monkya-cream">
                  Algodón peruano pima
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-monkya-cream/75">
                  Materia prima de calidad de exportación, reconocida
                  mundialmente. Fibra extra larga que conserva suavidad y caída
                  estructurada lavado tras lavado.
                </p>
              </div>
              <div className="mt-6 pt-2">
                <Link
                  href="/pima"
                  className="group inline-flex items-center gap-2 text-sm font-semibold text-monkya-yellow transition hover:underline"
                >
                  Ver ficha del algodón Pima
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>
          </article>

          {/* Celda 3: Trazabilidad y consistencia (span 12) */}
          <article className="grid items-center overflow-hidden rounded-2xl border border-monkya-cream/12 bg-monkya-dark md:grid-cols-12 lg:col-span-12">
            <div className="p-6 md:col-span-7 md:p-8 lg:p-10">
              <h3 className="text-2xl font-bold text-monkya-cream">
                Trazabilidad y consistencia
              </h3>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-monkya-cream/80 sm:text-base">
                El mismo estándar de calidad, lote tras lote. Ya sea tu primer
                welcome kit de diez personas o sesenta polos para una
                conferencia anual, cada reposición mantiene el mismo corte y
                firmeza de color.
              </p>
            </div>
            <div className="relative aspect-[16/9] w-full md:col-span-5 md:aspect-auto md:h-full md:min-h-[210px]">
              <Image
                src="/brand/stock-polos.jpg"
                alt="Pilas de polos en negro y carbón listos para control por lote"
                fill
                sizes="(min-width: 768px) 42vw, 100vw"
                className="object-cover"
              />
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

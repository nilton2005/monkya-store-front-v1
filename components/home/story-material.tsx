"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useSafeReducedMotion } from "hooks/use-safe-reduced-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";

export function StoryMaterial() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useSafeReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Zoom macro ligado al scroll hacia la etiqueta tejida del cuello
  const macroScale = useTransform(scrollYProgress, [0.05, 0.45], [1, 1.12]);

  return (
    <section
      ref={sectionRef}
      className="relative bg-monkya-canvas py-24 md:py-36"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <h2 className="text-4xl font-bold tracking-tight text-monkya-cream sm:text-5xl md:text-6xl">
            Calidad que se siente
          </h2>
          <p className="mt-4 text-base leading-relaxed text-monkya-cream/70 sm:text-lg">
            Tres pruebas concretas en cada prenda que sale a tu equipo o evento.
          </p>
        </div>

        {/* Prueba 1: etiqueta de origen, foto grande a sangre en móvil */}
        <article className="mt-16 grid items-end gap-8 md:mt-24 lg:grid-cols-12 lg:gap-12">
          <div className="relative -mx-4 aspect-[4/3] overflow-hidden sm:mx-0 sm:rounded-lg lg:col-span-8 lg:aspect-[16/10]">
            <motion.div
              style={
                reduceMotion
                  ? undefined
                  : { scale: macroScale, transformOrigin: "53% 65%" }
              }
              className="relative h-full w-full"
            >
              <Image
                src="/brand/etiqueta-origen-hd.jpg"
                alt="Macro de la etiqueta de origen Monkya tejida en el cuello"
                fill
                sizes="(min-width: 1024px) 64vw, 100vw"
                className="object-cover object-[53%_50%]"
              />
            </motion.div>
          </div>
          <div className="lg:col-span-4 lg:pb-2">
            <h3 className="text-2xl font-bold text-monkya-cream">
              Acabados de detalle y etiqueta de origen
            </h3>
            <p className="mt-2 text-sm text-monkya-yellow">
              Del hangtag a la costura: nada se siente genérico.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-monkya-cream/75">
              Cada prenda lleva nuestra etiqueta de origen. Así como cuidamos
              cada detalle de nuestra propia marca, cuidamos cada prenda que
              producimos para la tuya y tu equipo fundador.
            </p>
          </div>
        </article>

        {/* Prueba 2: la tela 20/1, orden invertido */}
        <article className="mt-20 grid items-center gap-8 md:mt-28 lg:grid-cols-12 lg:gap-12">
          <div className="lg:order-2 lg:col-span-6 lg:col-start-7">
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
              <Image
                src="/brand/taller-costura.jpg"
                alt="Confección textil de precisión sobre algodón oscuro"
                fill
                sizes="(min-width: 1024px) 48vw, 100vw"
                className="scale-125 object-cover object-left-bottom"
              />
            </div>
          </div>
          <div className="lg:order-1 lg:col-span-5">
            <h3 className="text-2xl font-bold text-monkya-cream">
              Algodón 100 % en hilo 20/1
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-monkya-cream/75 sm:text-base">
              La tela estándar de nuestros polos: con cuerpo, firme y con la
              forma que no se pierde lavado tras lavado. Teñido reactivo y
              acabado antipilling: el color resiste y no salen motas.
            </p>
            <Link
              href="/telas"
              className="group mt-6 inline-flex items-center gap-2 text-sm font-semibold text-monkya-yellow underline-offset-4 hover:underline"
            >
              Ver todas las telas
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </article>
      </div>

      {/* Prueba 3: trazabilidad, banda a todo el ancho */}
      <article className="mt-20 md:mt-28">
        <div className="relative h-[52vh] min-h-[280px] w-full overflow-hidden md:h-[64vh]">
          <Image
            src="/brand/stock-polos.jpg"
            alt="Pilas de polos en negro y carbón listos para control por lote"
            fill
            sizes="100vw"
            className="object-cover"
          />
        </div>
        <div className="mx-auto mt-8 grid max-w-7xl gap-4 px-4 sm:px-6 md:grid-cols-12 lg:px-8">
          <h3 className="text-2xl font-bold text-monkya-cream md:col-span-4">
            Trazabilidad y consistencia
          </h3>
          <p className="max-w-2xl text-sm leading-relaxed text-monkya-cream/75 sm:text-base md:col-span-7 md:col-start-6">
            El mismo estándar de calidad, lote tras lote. Ya sea tu primer
            welcome kit de diez personas o sesenta polos para una conferencia
            anual, cada reposición mantiene el mismo corte y firmeza de color.
          </p>
        </div>
      </article>
    </section>
  );
}

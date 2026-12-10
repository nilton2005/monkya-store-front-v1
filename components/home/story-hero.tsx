"use client";

import { triggerDawnIntroReplay } from "components/experience/studio-dawn-intro";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowRight, MessageCircle, Sun } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";

const EASE = [0.22, 1, 0.36, 1] as const;

export function StoryHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();

  // Seguimiento suave del cursor sin useState (cero re-renders)
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 120, damping: 22 });
  const smoothY = useSpring(pointerY, { stiffness: 120, damping: 22 });

  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-7, 7]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [7, -7]);
  const badgeX = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);
  const badgeY = useTransform(smoothY, [-0.5, 0.5], [-10, 10]);

  // Al iniciar el scroll, el emblema del mono se asienta hacia la etiqueta tejida del cuello
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const tagScale = useTransform(scrollYProgress, [0, 0.85], [1, 0.72]);
  const tagY = useTransform(scrollYProgress, [0, 0.85], [0, 44]);
  const frameScale = useTransform(scrollYProgress, [0, 1], [1, 0.96]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    pointerX.set(nx);
    pointerY.set(ny);
  };

  const handlePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const handleStageSpotMove = (e: React.PointerEvent<HTMLElement>) => {
    const el = sectionRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    el.style.setProperty("--spot-x", `${x.toFixed(1)}%`);
    el.style.setProperty("--spot-y", `${y.toFixed(1)}%`);
  };

  return (
    <section
      ref={sectionRef}
      onPointerMove={handleStageSpotMove}
      className="monkya-spotlight-stage relative flex min-h-[calc(100dvh-4.5rem)] items-center overflow-hidden bg-monkya-canvas pb-14 pt-10 lg:pb-20 lg:pt-14"
    >
      {/* Foco de estudio reactivo al cursor */}
      <div aria-hidden className="monkya-spotlight-layer absolute inset-0" />

      {/* Control discreto para volver a ver la entrada de amanecer */}
      <button
        type="button"
        onClick={triggerDawnIntroReplay}
        title="Repetir efecto de bienvenida"
        className="absolute right-4 top-4 z-20 inline-flex items-center gap-1.5 rounded-lg border border-monkya-cream/12 bg-monkya-surface/70 px-2.5 py-1 font-mono text-[10px] text-monkya-cream/55 backdrop-blur-xs transition hover:border-monkya-yellow/50 hover:text-monkya-yellow sm:right-6 lg:right-8"
      >
        <Sun className="h-3 w-3 text-monkya-yellow" />
        <span>INTRO</span>
      </button>
      {/* Marca de agua editorial del mono (opacidad sutil como en presentacion.pdf) */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 top-1/2 -translate-y-1/2 opacity-[0.05] lg:right-4"
      >
        <Image
          src="/brand/logo.png"
          alt=""
          width={640}
          height={640}
          className="h-[420px] w-[420px] object-contain lg:h-[600px] lg:w-[600px]"
        />
      </div>

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Stack disciplinado de 4 elementos: Eyebrow, H1, Subtext (<=20 palabras), 2 CTAs */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="lg:col-span-7"
        >
          <p className="font-display text-sm font-bold uppercase tracking-[0.28em] text-monkya-yellow">
            MONKYA
          </p>

          <h1 className="mt-4 max-w-2xl text-4xl font-bold tracking-tight leading-[1.06] text-monkya-cream sm:text-5xl lg:text-[3.65rem]">
            Merch premium para startups que ya dejaron de improvisar.
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-monkya-cream/75 sm:text-lg">
            Diseño asistido por IA y algodón pima peruano. Para tu equipo, tu
            evento o para ti.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="https://wa.me/51930913160?text=Hola%20Monkya%2C%20quiero%20pedir%20mi%20muestra%20gratis"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-monkya-yellow px-6 py-3.5 text-sm font-semibold text-monkya-dark transition hover:bg-[#f6d768] active:scale-[0.98] whitespace-nowrap"
            >
              <MessageCircle className="h-4 w-4 shrink-0" />
              Pide tu muestra gratis
            </a>

            <Link
              href="/ai-designer"
              className="group inline-flex items-center justify-center gap-2 rounded-xl border border-monkya-cream/20 px-6 py-3.5 text-sm font-semibold text-monkya-cream transition hover:border-monkya-yellow hover:text-monkya-yellow active:scale-[0.98] whitespace-nowrap"
            >
              Diseñar con IA
              <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </motion.div>

        {/* Pieza 2.5D: del emblema Monkya a la etiqueta tejida del cuello */}
        <div
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          className="lg:col-span-5 [perspective:1100px]"
        >
          <motion.div
            style={
              reduceMotion
                ? undefined
                : {
                    rotateX,
                    rotateY,
                    scale: frameScale,
                    transformStyle: "preserve-3d",
                  }
            }
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: EASE }}
            className="relative mx-auto max-w-md"
          >
            <div className="overflow-hidden rounded-2xl border border-monkya-cream/15 bg-monkya-surface shadow-2xl shadow-black/50">
              <div className="relative aspect-[5/4] w-full overflow-hidden">
                <Image
                  src="/brand/etiqueta-origen.jpg"
                  alt="Etiqueta tejida de origen Monkya cosida en el cuello de un polo de algodón Pima"
                  fill
                  priority
                  sizes="(min-width: 1024px) 38vw, 92vw"
                  className="object-cover object-[53%_52%]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-monkya-canvas/85 via-transparent to-transparent" />
              </div>

              <div className="flex items-center justify-between gap-4 border-t border-monkya-cream/10 px-5 py-4">
                <div>
                  <p className="text-xs font-semibold text-monkya-cream">
                    Etiqueta de origen tejida
                  </p>
                  <p className="mt-0.5 text-xs text-monkya-cream/60">
                    Algodón Pima Peruano · Control por lote
                  </p>
                </div>
                <span className="rounded-lg border border-monkya-yellow/30 bg-monkya-yellow/10 px-2.5 py-1 font-mono text-[11px] font-semibold text-monkya-yellow">
                  100% PIMA
                </span>
              </div>
            </div>

            {/* Emblema flotante que converge hacia el cuello al hacer scroll */}
            <motion.div
              style={
                reduceMotion
                  ? undefined
                  : {
                      x: badgeX,
                      y: tagY,
                      scale: tagScale,
                    }
              }
              className="mt-4 inline-flex items-center gap-3 rounded-2xl border border-monkya-cream/15 bg-monkya-dark px-4 py-2.5 shadow-xl sm:absolute sm:-left-6 sm:-top-6 sm:mt-0"
            >
              <motion.div style={reduceMotion ? undefined : { y: badgeY }}>
                <Image
                  src="/brand/logo.png"
                  alt="Emblema Monkya"
                  width={44}
                  height={44}
                  className="h-10 w-10 object-contain"
                />
              </motion.div>
              <div className="pr-1">
                <p className="text-xs font-semibold text-monkya-cream">
                  GDG Arequipa
                </p>
                <p className="text-[11px] text-monkya-yellow">
                  3 ediciones oficiales
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

"use client";

import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { useSafeReducedMotion } from "hooks/use-safe-reduced-motion";
import { Snowfall } from "components/navidad/snowfall";
import { getSeason } from "lib/season";
import { ArrowDown, MessageCircle } from "lucide-react";
import Image from "next/image";
import { useRef } from "react";

const EASE = [0.22, 1, 0.36, 1] as const;

export function StoryHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useSafeReducedMotion();
  const navidad = getSeason() === "navidad";

  // Solo el mono reacciona al cursor (capítulo 0 de context.md); la foto queda quieta.
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 110, damping: 20 });
  const smoothY = useSpring(pointerY, { stiffness: 110, damping: 20 });
  const monoRotate = useTransform(smoothX, [-0.5, 0.5], [-9, 9]);
  const monoX = useTransform(smoothX, [-0.5, 0.5], [-6, 6]);
  const monoY = useTransform(smoothY, [-0.5, 0.5], [-6, 6]);

  // Al hacer scroll, el emblema baja y se encoge hacia la etiqueta tejida del cuello.
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  // Con "reducir movimiento" el emblema no se mueve. Se resuelve dentro del valor (y no
  // quitando el style) para que el HTML del servidor y el del navegador coincidan.
  const scrollStep = (p: number) => (reduceMotion ? 0 : Math.min(p / 0.85, 1));
  const tagScale = useTransform(
    scrollYProgress,
    (p) => 1 - 0.28 * scrollStep(p),
  );
  const tagY = useTransform(scrollYProgress, (p) => 44 * scrollStep(p));

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (reduceMotion || e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    pointerX.set((e.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <section
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative flex min-h-[calc(100dvh-4.5rem)] flex-col justify-center overflow-hidden bg-monkya-canvas pb-10 pt-10 lg:pt-14"
    >
      {navidad && <Snowfall />}

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="lg:col-span-7"
        >
          <p className="font-display text-sm font-bold uppercase tracking-[0.28em] text-monkya-yellow">
            MONKYA
          </p>

          <h1 className="mt-5 max-w-2xl text-[2.6rem] font-bold leading-[1.02] tracking-tight text-monkya-cream sm:text-6xl lg:text-[4.25rem]">
            Merch premium para startups que ya dejaron de improvisar.
          </h1>

          <p className="mt-6 max-w-lg text-base leading-relaxed text-monkya-cream/75 sm:text-lg">
            Diseño asistido por IA y algodón 100 % en hilo 20/1. Para tu equipo, tu
            evento o para ti.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="https://wa.me/51930913160?text=Hola%20Monkya%2C%20quiero%20pedir%20mi%20muestra%20gratis"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-lg bg-monkya-yellow px-6 py-3.5 text-sm font-semibold text-monkya-dark transition hover:bg-[#f6d768] active:scale-[0.98]"
            >
              <MessageCircle className="h-4 w-4 shrink-0" />
              Pide tu muestra gratis
            </a>
          </div>
        </motion.div>

        {/* Del emblema Monkya a la etiqueta tejida del cuello */}
        <motion.figure
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: EASE }}
          className="relative mx-auto w-full max-w-md lg:col-span-5"
        >
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg">
            <Image
              src="/brand/etiqueta-origen-hd.jpg"
              alt="Etiqueta tejida de origen Monkya cosida en el cuello de un polo de algodón"
              fill
              priority
              sizes="(min-width: 1024px) 38vw, 92vw"
              className="object-cover"
            />
          </div>

          {navidad && (
            <Image
              src="/navidad/mono-arbol.webp"
              alt="El mono de Monkya con gorro de Papá Noel pone la estrella a un árbol de commits"
              width={723}
              height={908}
              priority
              className="absolute -bottom-4 right-0 w-32 drop-shadow-[0_12px_24px_rgba(0,0,0,0.55)] sm:-right-10 sm:w-44 lg:-right-20 lg:w-52"
            />
          )}

          {/* El mono: reacciona al cursor y baja hacia el cuello con el scroll */}
          <motion.div
            style={{ y: tagY, scale: tagScale }}
            className="absolute left-3 -top-5 flex items-center gap-3 rounded-lg bg-monkya-dark px-3.5 py-2.5 sm:-left-8 sm:-top-7"
          >
            <motion.div style={{ rotate: monoRotate, x: monoX, y: monoY }}>
              <Image
                src={navidad ? "/navidad/mono-gorro.webp" : "/brand/logo.png"}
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
        </motion.figure>
      </div>

      <a
        href="#showroom"
        className="relative mx-auto mt-12 inline-flex items-center gap-2 text-xs text-monkya-cream/55 transition hover:text-monkya-cream lg:mt-16"
      >
        Desliza para ver cómo lo hacemos
        <ArrowDown className="h-3.5 w-3.5" />
      </a>
    </section>
  );
}

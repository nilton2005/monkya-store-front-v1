"use client";

import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "framer-motion";
import { communityPhotos } from "lib/community-data";
import { ArrowRight, Check } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";

function DevFestCounter({ target = 60 }: { target?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduceMotion = useReducedMotion();
  const count = useMotionValue(reduceMotion ? target : 0);
  const rounded = useTransform(count, (v) => Math.round(v));

  useEffect(() => {
    if (!inView) return;
    if (reduceMotion) {
      count.set(target);
      return;
    }
    const controls = animate(count, target, {
      type: "spring",
      stiffness: 45,
      damping: 18,
    });
    return () => controls.stop();
  }, [count, inView, reduceMotion, target]);

  return (
    <span ref={ref} className="tabular-nums">
      <motion.span>{rounded}</motion.span>
    </span>
  );
}

export function StoryEcosystem() {
  const photos = communityPhotos.slice(0, 4);

  return (
    <section className="border-t border-monkya-cream/10 bg-monkya-canvas py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Eyebrow #2 de los 2 totales en toda la Home */}
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-monkya-yellow">
            Ecosistema tech · Perú y Chile
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-monkya-cream sm:text-4xl md:text-5xl">
            Ya estamos dentro del ecosistema
          </h2>
          <p className="mt-4 text-base leading-relaxed text-monkya-cream/75 sm:text-lg">
            No te vendemos merch desde afuera: colaboramos activamente con la
            comunidad de startups y tech en el Perú y Chile.
          </p>
        </div>

        {/* Hito GDG Arequipa: 3 ediciones consecutivas */}
        <div className="mt-10 rounded-2xl border border-monkya-cream/12 bg-monkya-surface p-6 md:p-8">
          <div className="flex flex-col justify-between gap-4 border-b border-monkya-cream/10 pb-6 lg:flex-row lg:items-center">
            <p className="text-base font-semibold text-monkya-cream sm:text-lg">
              Merch oficial en eventos de Google Developer Group Arequipa: 3
              ediciones consecutivas.
            </p>
            <div className="flex flex-wrap items-center gap-3 text-xs font-semibold">
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-monkya-cream/15 bg-monkya-canvas px-3 py-1.5 text-monkya-cream">
                <Check className="h-3.5 w-3.5 text-monkya-yellow" />
                Google I/O
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-monkya-cream/15 bg-monkya-canvas px-3 py-1.5 text-monkya-cream">
                <Check className="h-3.5 w-3.5 text-monkya-yellow" />
                Build with AI
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-monkya-yellow/40 bg-monkya-yellow/10 px-3 py-1.5 text-monkya-yellow">
                DevFest 2026: 60 polos en curso
              </span>
            </div>
          </div>

          {/* Galería editorial de eventos + contador DevFest */}
          <div className="mt-6 grid gap-5 lg:grid-cols-12">
            {/* Foto principal Google I/O (ya incluye marca de agua en esquina superior derecha) */}
            <figure className="overflow-hidden rounded-2xl border border-monkya-cream/10 bg-monkya-canvas lg:col-span-7">
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src="/brand/google-io.jpg"
                  alt="Google I/O Extended Arequipa junto a GDG Arequipa en Tecsup"
                  fill
                  sizes="(min-width: 1024px) 55vw, 100vw"
                  className="object-cover object-[50%_40%]"
                />
              </div>
              <figcaption className="px-4 py-3 text-xs text-monkya-cream/65">
                Google I/O Extended Arequipa · GDG Arequipa en Tecsup
              </figcaption>
            </figure>

            {/* Tarjeta contador DevFest 2026 */}
            <div className="flex flex-col justify-between rounded-2xl border border-monkya-yellow/35 bg-monkya-dark p-6 md:p-8 lg:col-span-5">
              <p className="font-mono text-xs font-semibold text-monkya-yellow">
                En producción ahora · DevFest 2026
              </p>
              <div className="my-6">
                <div className="text-6xl font-bold tracking-tight text-monkya-yellow sm:text-7xl">
                  <DevFestCounter target={60} />
                </div>
                <p className="mt-2 text-lg font-semibold text-monkya-cream">
                  polos de algodón Pima en curso
                </p>
              </div>
              <p className="text-xs leading-relaxed text-monkya-cream/70">
                Tercera edición consecutiva vistiendo a organizadores y speakers
                de la comunidad tech en Arequipa.
              </p>
            </div>

            {/* Dos momentos adicionales */}
            <figure className="overflow-hidden rounded-2xl border border-monkya-cream/10 bg-monkya-canvas lg:col-span-6">
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src="/brand/evento-1.jpg"
                  alt="Equipo de Build with AI Arequipa mostrando su polo Monkya"
                  fill
                  sizes="(min-width: 1024px) 48vw, 100vw"
                  className="object-cover object-[50%_22%]"
                />
              </div>
              <figcaption className="px-4 py-3 text-xs text-monkya-cream/65">
                Build with AI · Arequipa 2026
              </figcaption>
            </figure>

            <figure className="overflow-hidden rounded-2xl border border-monkya-cream/10 bg-monkya-canvas lg:col-span-6">
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src="/brand/evento-2.jpg"
                  alt="Charla Vibe Coding XR en Tecsup junto a desarrolladores"
                  fill
                  sizes="(min-width: 1024px) 48vw, 100vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="px-4 py-3 text-xs text-monkya-cream/65">
                Vibe Coding XR · Tecsup
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Comunidad: 4 retratos reales */}
        <div className="mt-16">
          <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <h3 className="text-2xl font-bold text-monkya-cream">
                Personas reales, diseños Monkya
              </h3>
              <p className="mt-1 text-sm text-monkya-cream/65">
                Desarrolladores y equipos que ya llevan su propia idea puesta.
              </p>
            </div>
            <Link
              href="/comunidad"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-monkya-yellow hover:underline"
            >
              Ver toda la comunidad
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>

          <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
            {photos.map((photo) => (
              <li
                key={photo.src}
                className="overflow-hidden rounded-2xl border border-monkya-cream/10 bg-monkya-surface"
              >
                <div className="relative aspect-[3/4] w-full">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(min-width: 1024px) 24vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-3.5">
                  <p className="text-sm font-semibold text-monkya-cream">
                    {photo.name}
                  </p>
                  {photo.product && (
                    <p className="mt-0.5 text-xs text-monkya-cream/65">
                      {photo.product}
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ul>

          <p className="mt-12 border-l-2 border-monkya-yellow pl-5 text-lg font-medium leading-relaxed text-monkya-cream/90 sm:text-xl">
            Cada prenda representa orgullo profesional, innovación y
            pertenencia. Monkya no es solo ropa, es identidad.
          </p>
        </div>
      </div>
    </section>
  );
}

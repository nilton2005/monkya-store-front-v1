"use client";

import Price from "components/price";
import { motion, useReducedMotion } from "framer-motion";
import type { Product } from "lib/shopify/types";
import {
  ArrowRight,
  Clock,
  MessageCircle,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "utils/cn";

const highlights = [
  { icon: ShieldCheck, label: "Sublimado que no se despinta" },
  { icon: Clock, label: "Listo en 3 a 5 días hábiles" },
  { icon: MessageCircle, label: "Pedido directo por WhatsApp" },
];

const ease = [0.25, 0.25, 0, 1] as const;

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
};

function ShowcaseCard({
  product,
  className,
  priority,
}: {
  product: Product;
  className?: string;
  priority?: boolean;
}) {
  return (
    <Link
      href={`/product/${product.handle}`}
      className={cn(
        "group relative block overflow-hidden rounded-3xl bg-neutral-200 shadow-2xl ring-1 ring-black/5 transition-transform duration-500 ease-out hover:rotate-0 dark:bg-neutral-800 dark:ring-white/10",
        className,
      )}
    >
      <div className="relative aspect-[4/5]">
        <Image
          src={product.featuredImage.url}
          alt={product.title}
          fill
          sizes="(min-width: 1024px) 24vw, 60vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          priority={priority}
        />
      </div>
      <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2 rounded-full bg-white/85 p-1 pl-4 text-xs font-semibold text-neutral-900 backdrop-blur-md dark:bg-black/70 dark:text-white">
        <span className="truncate">{product.title}</span>
        <Price
          className="shrink-0 rounded-full bg-monkya-yellow px-3 py-1.5 text-monkya-dark"
          amount={product.priceRange.maxVariantPrice.amount}
          currencyCode={product.priceRange.maxVariantPrice.currencyCode}
          currencyCodeClassName="hidden"
        />
      </div>
    </Link>
  );
}

export function Hero({ showcase }: { showcase: Product[] }) {
  const reduceMotion = useReducedMotion();
  const [front, back] = showcase;

  return (
    <section className="relative overflow-hidden">
      {/* Brillo de fondo */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 top-0 h-[520px] w-[520px] rounded-full bg-monkya-yellow/30 blur-3xl lg:right-0 dark:bg-monkya-yellow/10"
      />

      <div className="relative mx-auto grid max-w-(--breakpoint-2xl) items-center gap-14 px-4 pb-12 pt-8 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:gap-8 lg:px-8 lg:pb-16 lg:pt-14">
        {/* Texto */}
        <motion.div
          variants={containerVariants}
          initial={reduceMotion ? false : "hidden"}
          animate="visible"
        >
          <motion.p
            variants={itemVariants}
            className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-monkya-yellow/15 px-4 py-1.5 text-sm font-medium text-amber-800 dark:text-monkya-yellow"
          >
            <Sparkles className="h-4 w-4" />
            Ropa única, diseñada por ti
          </motion.p>

          <motion.h1
            variants={itemVariants}
            className="mt-6 text-5xl font-extrabold tracking-tight text-balance text-neutral-900 sm:text-6xl xl:text-7xl dark:text-white"
          >
            Diseña tu polo{" "}
            <span className="relative whitespace-nowrap">
              <span
                aria-hidden
                className="absolute inset-x-0 bottom-[0.08em] h-[0.32em] -rotate-1 rounded-sm bg-monkya-yellow dark:bg-monkya-yellow/25"
              />
              <span className="relative dark:text-monkya-yellow">con IA</span>
            </span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="mt-6 max-w-xl text-lg leading-relaxed text-neutral-600 dark:text-neutral-400"
          >
            Describe tu idea y la inteligencia artificial crea un diseño
            original. Nosotros lo imprimimos en polos y hoodies con sublimado de
            alta calidad y te lo enviamos.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="mt-8 flex flex-col gap-3 sm:flex-row"
          >
            <Link
              href="/ai-designer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-monkya-yellow px-6 py-3.5 text-base font-semibold text-monkya-dark shadow-lg shadow-monkya-yellow/25 transition hover:-translate-y-0.5 hover:shadow-xl active:translate-y-0"
            >
              <Sparkles className="h-5 w-5" />
              Diseñar con IA
            </Link>
            <Link
              href="/store"
              className="group inline-flex items-center justify-center gap-2 rounded-xl border border-neutral-300 px-6 py-3.5 text-base font-semibold text-neutral-900 transition hover:border-neutral-900 dark:border-neutral-700 dark:text-white dark:hover:border-monkya-yellow dark:hover:text-monkya-yellow"
            >
              Ver la tienda
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>

          <motion.ul
            variants={itemVariants}
            className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-x-6"
          >
            {highlights.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="flex items-center gap-2.5 text-sm font-medium text-neutral-700 dark:text-neutral-300"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-monkya-yellow/20 text-amber-700 dark:text-monkya-yellow">
                  <Icon className="h-4 w-4" />
                </span>
                {label}
              </li>
            ))}
          </motion.ul>
        </motion.div>

        {/* Collage de productos */}
        {front ? (
          <div className="relative mx-auto aspect-square w-full max-w-sm sm:max-w-md lg:max-w-lg">
            {back ? (
              <motion.div
                initial={reduceMotion ? false : { opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.3, ease }}
                className="absolute right-0 top-0 w-[60%]"
              >
                <ShowcaseCard product={back} className="rotate-6" />
              </motion.div>
            ) : null}

            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15, ease }}
              className="absolute bottom-0 left-0 w-[64%]"
            >
              <ShowcaseCard product={front} className="-rotate-3" priority />
            </motion.div>

            <motion.div
              aria-hidden
              animate={reduceMotion ? undefined : { y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute left-[6%] top-[8%] flex h-16 w-16 items-center justify-center rounded-2xl bg-monkya-dark shadow-xl ring-4 ring-monkya-yellow/40 sm:h-20 sm:w-20"
            >
              <Image
                src="/animaMonkya.webp"
                alt=""
                width={56}
                height={56}
                className="h-10 w-10 object-contain sm:h-12 sm:w-12"
              />
            </motion.div>
          </div>
        ) : null}
      </div>
    </section>
  );
}

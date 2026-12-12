"use client";

import { DesignTeeIcon } from "components/icons/design-tee";
import { RailProductDialog } from "components/store/rail-product-dialog";
import type { RailStory } from "lib/rail-stories";
import type { Product } from "lib/shopify/types";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { cn } from "utils/cn";

// Riel de colgadores: scroll horizontal nativo con imanes (scroll-snap).
// Se recorre arrastrando con el mouse, deslizando con el dedo, con la rueda o el
// trackpad, o con las flechas. No hay bucle de animación: el balanceo de cada polo
// lo hace el CSS con scroll-driven animations (.rail-swing en globals.css) y las
// imágenes cargan solo cuando se acercan a la pantalla. Un clic en un polo (sin
// arrastrar) abre su pop-up con la historia, las tallas y la compra.

type RailEntry =
  | { kind: "product"; code: string; product: Product }
  | { kind: "ai-slot"; code: string };

interface GarmentRailProps {
  products: Product[];
  includeAISlot?: boolean;
  /** Historia de cada polo para el pop-up, por handle (ver lib/rail-stories). */
  stories?: Record<string, RailStory>;
  /** Adónde lleva el final del riel ("límite de uso alcanzado"). */
  moreHref?: string;
}

const DRAG_THRESHOLD = 6;

export function GarmentRail({
  products,
  includeAISlot = true,
  stories = {},
  moreHref = "/store",
}: GarmentRailProps) {
  const entries: RailEntry[] = useMemo(() => {
    const list: RailEntry[] = products.map((product, index) => ({
      kind: "product",
      code: `MK-${String(index + 1).padStart(2, "0")}`,
      product,
    }));
    if (includeAISlot) list.push({ kind: "ai-slot", code: "MK-IA" });
    return list;
  }, [includeAISlot, products]);

  const trackRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);
  const meterRef = useRef<HTMLDivElement>(null);
  const meterTextRef = useRef<HTMLSpanElement>(null);
  const drag = useRef({ active: false, moved: false, x: 0, left: 0 });

  const [activeIndex, setActiveIndex] = useState(0);
  const [atEnd, setAtEnd] = useState(false);
  const [dialog, setDialog] = useState<{
    entry: Extract<RailEntry, { kind: "product" }> | null;
    seq: number;
  }>({ entry: null, seq: 0 });

  // Índice del polo más cercano al centro (o al punto `left` donde va a parar)
  const nearestIndex = useCallback((left?: number) => {
    const track = trackRef.current;
    if (!track) return 0;
    const center = (left ?? track.scrollLeft) + track.clientWidth / 2;
    let best = 0;
    let bestDist = Infinity;
    itemRefs.current.forEach((el, i) => {
      if (!el) return;
      const d = Math.abs(el.offsetLeft + el.offsetWidth / 2 - center);
      if (d < bestDist) {
        bestDist = d;
        best = i;
      }
    });
    return best;
  }, []);

  const scrollToIndex = useCallback((index: number) => {
    const track = trackRef.current;
    const el = itemRefs.current[index];
    if (!track || !el) return;
    track.scrollTo({
      left: el.offsetLeft + el.offsetWidth / 2 - track.clientWidth / 2,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  }, []);

  // Los imanes se apagan mientras arrastras o giras la rueda y se vuelven a encender
  // cuando termina el deslizamiento final; si se encendieran antes, el riel daría un
  // salto atrás a la prenda anterior. El token anula una espera vieja si empieza otro gesto.
  const snapToken = useRef(0);
  const holdSnap = useCallback((track: HTMLDivElement) => {
    snapToken.current++;
    track.dataset.dragging = "true";
  }, []);
  const releaseSnapAfterScroll = useCallback((track: HTMLDivElement) => {
    const token = ++snapToken.current;
    const done = () => {
      track.removeEventListener("scrollend", done);
      if (snapToken.current === token) delete track.dataset.dragging;
    };
    track.addEventListener("scrollend", done);
    window.setTimeout(done, 900); // navegadores sin scrollend
  }, []);

  // Al hacer scroll: medidor de "uso" (sin re-render) y polo activo (solo si cambia)
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = track.scrollWidth - track.clientWidth;
      const pct = max > 0 ? Math.round((track.scrollLeft / max) * 100) : 100;
      if (meterRef.current)
        meterRef.current.style.transform = `scaleX(${pct / 100})`;
      if (meterTextRef.current) meterTextRef.current.textContent = `${pct}%`;
      setAtEnd(pct >= 99);
      setActiveIndex(nearestIndex());
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    track.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      track.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [entries.length, nearestIndex]);

  // Rueda vertical del mouse: el riel avanza en proporción al giro (rápido si giras
  // rápido, lento si giras lento) y se suaviza cuadro a cuadro solo mientras se mueve.
  // Al dejar de girar, se acomoda en la prenda más cercana a donde iba a parar (al menos
  // una prenda en la dirección del giro). En los extremos suelta la página.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const SPEED = 0.9; // px de riel por px de rueda
    const EASE = 0.18; // suavizado: más alto, más pegado a la rueda
    let target = 0;
    let frame = 0;
    let settle = 0;
    let startIndex = -1; // prenda al empezar el giro
    let direction = 0;

    const animate = () => {
      const diff = target - track.scrollLeft;
      if (Math.abs(diff) < 1) {
        track.scrollLeft = target;
        frame = 0;
        return;
      }
      // Al menos 1 px por cuadro: scrollLeft no avanza fracciones de píxel
      const step = diff * EASE;
      track.scrollLeft += Math.abs(step) < 1 ? Math.sign(diff) : step;
      frame = requestAnimationFrame(animate);
    };

    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) >= Math.abs(e.deltaY)) return; // trackpad horizontal: nativo
      const max = track.scrollWidth - track.clientWidth;
      const goingRight = e.deltaY > 0;
      const base = frame ? target : track.scrollLeft;
      if ((goingRight && base >= max - 1) || (!goingRight && base <= 1)) return;
      e.preventDefault();

      // deltaMode 1 = líneas (Firefox): se pasa a píxeles
      const delta = e.deltaY * (e.deltaMode === 1 ? 16 : 1);
      if (startIndex < 0) startIndex = nearestIndex();
      direction = Math.sign(delta);
      target = Math.min(Math.max(base + delta * SPEED, 0), max);
      holdSnap(track); // sin imanes mientras gira
      if (!frame) frame = requestAnimationFrame(animate);

      window.clearTimeout(settle);
      settle = window.setTimeout(() => {
        cancelAnimationFrame(frame);
        frame = 0;
        let index = nearestIndex(target);
        if (index === startIndex) index += direction;
        startIndex = -1;
        scrollToIndex(
          Math.min(Math.max(index, 0), itemRefs.current.length - 1),
        );
        releaseSnapAfterScroll(track);
      }, 180);
    };

    track.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      track.removeEventListener("wheel", onWheel);
      cancelAnimationFrame(frame);
      window.clearTimeout(settle);
    };
  }, [holdSnap, nearestIndex, releaseSnapAfterScroll, scrollToIndex]);

  // Arrastre con el mouse (en táctil el navegador ya lo hace solo)
  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    const track = trackRef.current;
    if (!track) return;
    drag.current = {
      active: true,
      moved: false,
      x: e.clientX,
      left: track.scrollLeft,
    };
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    const track = trackRef.current;
    if (!d.active || !track) return;
    const dx = e.clientX - d.x;
    if (!d.moved && Math.abs(dx) > DRAG_THRESHOLD) {
      d.moved = true;
      track.setPointerCapture(e.pointerId);
      holdSnap(track); // apaga los imanes mientras se arrastra
    }
    if (d.moved) track.scrollLeft = d.left - dx;
  };

  const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    const track = trackRef.current;
    if (!d.active || !track) return;
    d.active = false;
    if (d.moved) {
      if (track.hasPointerCapture(e.pointerId))
        track.releasePointerCapture(e.pointerId);
      scrollToIndex(nearestIndex());
      releaseSnapAfterScroll(track);
    }
  };

  // Un arrastre no debe contar como clic sobre el polo
  const onClickCapture = (e: React.MouseEvent) => {
    if (drag.current.moved) {
      e.preventDefault();
      e.stopPropagation();
      drag.current.moved = false;
    }
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      scrollToIndex(activeIndex + (e.key === "ArrowRight" ? 1 : -1));
    }
  };

  if (entries.length === 0) return null;

  return (
    <div className="relative w-full">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 pb-2 font-mono text-[11px] uppercase tracking-[0.2em] text-monkya-cream/50 sm:px-6 lg:px-8">
        <span>Arrastra o desliza</span>
        <span className="tabular-nums">
          {String(activeIndex + 1).padStart(2, "0")} /{" "}
          {String(entries.length).padStart(2, "0")}
        </span>
      </div>

      <div className="relative">
        {/* La barra del perchero */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-5 h-px bg-monkya-cream/20"
        />

        <div
          ref={trackRef}
          role="region"
          tabIndex={0}
          aria-roledescription="carrusel"
          aria-label="Riel de prendas Monkya. Usa las flechas para recorrerlo."
          onKeyDown={onKeyDown}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onClickCapture={onClickCapture}
          className="rail-track flex cursor-grab overflow-x-auto overscroll-x-contain active:cursor-grabbing focus-visible:outline-none"
        >
          <ul className="flex gap-6 px-[calc(50%-var(--rail-card)/2)] pb-4 pt-2 sm:gap-10">
            {entries.map((entry, i) => (
              <li
                key={entry.code}
                ref={(el) => {
                  itemRefs.current[i] = el;
                }}
                className="rail-item w-[var(--rail-card)] shrink-0 snap-center"
              >
                <div className="rail-swing">
                  {/* Gancho */}
                  <svg
                    aria-hidden
                    viewBox="0 0 40 24"
                    className="mx-auto h-6 w-10 text-monkya-cream/45"
                  >
                    <path
                      d="M20 1.5a4 4 0 1 1 0 8v3M4 22.5 20 12.5l16 10"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  {entry.kind === "product" ? (
                    <button
                      type="button"
                      onClick={() => {
                        scrollToIndex(i);
                        setDialog((d) => ({ entry, seq: d.seq + 1 }));
                      }}
                      aria-haspopup="dialog"
                      aria-label={`${entry.code}: ${entry.product.title}. Ver historia y tallas`}
                      className="relative mt-1 block aspect-[4/5] w-full cursor-pointer overflow-hidden rounded-xl bg-[#E9E7E1] outline-offset-4 transition-shadow hover:shadow-[0_0_0_2px_rgb(242_205_78/0.7)]"
                    >
                      <Image
                        src={entry.product.featuredImage.url}
                        alt={entry.product.title}
                        fill
                        draggable={false}
                        sizes="(min-width: 1024px) 300px, (min-width: 640px) 270px, 220px"
                        className="pointer-events-none select-none object-contain"
                      />
                    </button>
                  ) : (
                    <Link
                      href="/ai-designer"
                      draggable={false}
                      className="mt-1 flex aspect-[4/5] w-full flex-col items-center justify-center rounded-xl border border-dashed border-monkya-cream/25 text-center transition-colors hover:border-monkya-yellow/70"
                    >
                      <DesignTeeIcon className="h-9 w-9 text-monkya-yellow" />
                      <span className="mt-3 font-mono text-xs font-bold uppercase tracking-[0.22em] text-monkya-cream">
                        Tu diseño
                      </span>
                      <span className="mt-1 text-xs text-monkya-cream/55">
                        Diseñar con IA
                      </span>
                    </Link>
                  )}
                </div>
                <p
                  className={cn(
                    "mt-3 text-center font-mono text-xs tracking-[0.22em] transition-colors",
                    i === activeIndex
                      ? "font-bold text-monkya-yellow"
                      : "text-monkya-cream/40",
                  )}
                >
                  {entry.code}
                </p>
              </li>
            ))}
          </ul>
        </div>

        <button
          type="button"
          onClick={() => scrollToIndex(activeIndex - 1)}
          disabled={activeIndex <= 0}
          aria-label="Prenda anterior"
          className="absolute left-3 top-1/2 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-monkya-cream/15 bg-monkya-canvas text-monkya-cream transition hover:border-monkya-cream/50 disabled:pointer-events-none disabled:opacity-20 sm:left-6 md:flex"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => scrollToIndex(activeIndex + 1)}
          disabled={activeIndex >= entries.length - 1}
          aria-label="Prenda siguiente"
          className="absolute right-3 top-1/2 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-monkya-cream/15 bg-monkya-canvas text-monkya-cream transition hover:border-monkya-cream/50 disabled:pointer-events-none disabled:opacity-20 sm:right-6 md:flex"
        >
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>

      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        {/* El avance del riel, como el panel de uso de los polos */}
        <div className="font-mono text-[11px] text-monkya-cream/55">
          <div className="flex items-baseline justify-between">
            <span>Riel ({entries.length} prendas)</span>
            <span ref={meterTextRef} className="tabular-nums">
              0%
            </span>
          </div>
          <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-monkya-cream/10">
            <div
              ref={meterRef}
              className="h-full origin-left rounded-full bg-monkya-cream"
              style={{ transform: "scaleX(0)" }}
            />
          </div>
          <p className="mt-1.5 h-4">
            {atEnd ? (
              <>
                &gt; límite de uso alcanzado.{" "}
                <Link
                  href={moreHref}
                  className="text-monkya-cream underline underline-offset-4 hover:text-white"
                >
                  ver todos
                </Link>
              </>
            ) : (
              <span className="text-monkya-cream/35">
                Se reinicia al volver al inicio
              </span>
            )}
          </p>
        </div>
      </div>

      <RailProductDialog
        product={dialog.entry?.product ?? null}
        code={dialog.entry?.code}
        story={dialog.entry ? stories[dialog.entry.product.handle] : undefined}
        openSeq={dialog.seq}
      />
    </div>
  );
}

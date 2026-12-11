"use client";

import { addItem } from "components/cart/actions";
import { useCart } from "components/cart/cart-context";
import Price from "components/price";
import { useReducedMotion } from "framer-motion";
import type { Product, ProductVariant } from "lib/shopify/types";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Plus } from "lucide-react";
import { DesignTeeIcon } from "components/icons/design-tee";
import Image from "next/image";
import Link from "next/link";
import {
  startTransition,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { toast } from "sonner";
import { cn } from "utils/cn";

type RailEntry =
  | {
      kind: "product";
      code: string;
      product: Product;
    }
  | {
      kind: "ai-slot";
      code: string;
    };

interface GarmentRail3DProps {
  products: Product[];
  includeAISlot?: boolean;
  aiStartingPrice?: { amount: string; currencyCode: string };
  compact?: boolean;
}

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

export function GarmentRail3D({
  products,
  includeAISlot = true,
  aiStartingPrice,
  compact = false,
}: GarmentRail3DProps) {
  const reduceMotion = useReducedMotion();
  const { addCartItem } = useCart();

  const entries: RailEntry[] = useMemo(() => {
    const productEntries: RailEntry[] = products.map((product, index) => ({
      kind: "product",
      code: `MK-${String(index + 1).padStart(2, "0")}`,
      product,
    }));

    if (includeAISlot) {
      productEntries.push({
        kind: "ai-slot",
        code: "MK-IA",
      });
    }

    return productEntries;
  }, [includeAISlot, products]);

  const maxIndex = Math.max(0, entries.length - 1);

  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string>("M");
  const [alternateView, setAlternateView] = useState(false);
  const [justAdded, setJustAdded] = useState(false);
  const [viewMode, setViewMode] = useState<"rail" | "index">("rail");

  const stageRef = useRef<HTMLDivElement>(null);
  const stageRectRef = useRef<DOMRect | null>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const shadowRefs = useRef<(HTMLDivElement | null)[]>([]);
  const hangerTickRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Estado continuo del motor físico (fuera del ciclo de render de React)
  const targetPosRef = useRef(0);
  const currentPosRef = useRef(0);
  const velocityRef = useRef(0);
  const swayAngleRef = useRef(0);
  const activeIndexRef = useRef(0);
  const isPointerSteeringRef = useRef(false);
  const isDraggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartPosRef = useRef(0);
  const dragMovedRef = useRef(false);

  // Reiniciar al cambiar la lista filtrada
  useEffect(() => {
    targetPosRef.current = 0;
    currentPosRef.current = 0;
    velocityRef.current = 0;
    swayAngleRef.current = 0;
    activeIndexRef.current = 0;
    setActiveIndex(0);
    setAlternateView(false);
  }, [entries.length]);

  // Cachear dimensiones del contenedor con ResizeObserver (modern-web-guidance: interactive-content-reveal)
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const updateRect = () => {
      stageRectRef.current = el.getBoundingClientRect();
    };
    updateRect();

    const ro = new ResizeObserver(updateRect);
    ro.observe(el);
    window.addEventListener("scroll", updateRect, { passive: true });
    return () => {
      ro.disconnect();
      window.removeEventListener("scroll", updateRect);
    };
  }, [viewMode]);

  const snapToIndex = useCallback(
    (index: number) => {
      const clamped = clamp(index, 0, maxIndex);
      isPointerSteeringRef.current = false;
      targetPosRef.current = clamped;
      activeIndexRef.current = clamped;
      setActiveIndex(clamped);
      setAlternateView(false);
    },
    [maxIndex],
  );

  // Loop 60/120fps en compositor (solo transform y opacity)
  useEffect(() => {
    if (viewMode !== "rail") return;

    let rafId = 0;

    const renderFrame = () => {
      const target = clamp(targetPosRef.current, 0, maxIndex);
      targetPosRef.current = target;

      if (reduceMotion) {
        currentPosRef.current = target;
        velocityRef.current = 0;
        swayAngleRef.current = 0;
      } else {
        const prev = currentPosRef.current;
        const lerpFactor = isDraggingRef.current ? 0.22 : 0.085;
        const next = prev + (target - prev) * lerpFactor;
        const instantVel = (next - prev) * 60;

        currentPosRef.current =
          Math.abs(target - next) < 0.0008 ? target : next;
        velocityRef.current += (instantVel - velocityRef.current) * 0.2;

        // Péndulo amortiguado colgado desde el gancho superior
        const targetSway = clamp(-velocityRef.current * 1.65, -9, 9);
        swayAngleRef.current += (targetSway - swayAngleRef.current) * 0.16;
      }

      const pos = currentPosRef.current;
      const nearest = clamp(Math.round(pos), 0, maxIndex);
      if (nearest !== activeIndexRef.current) {
        activeIndexRef.current = nearest;
        setActiveIndex(nearest);
        setAlternateView(false);
      }

      const viewportW = stageRectRef.current?.width || 1024;
      const spacing =
        viewportW < 640 ? 225 : viewportW < 1024 ? 285 : compact ? 315 : 345;

      for (let i = 0; i < entries.length; i++) {
        const el = itemRefs.current[i];
        if (!el) continue;

        const rel = i - pos;
        const absRel = Math.abs(rel);

        const tx = rel * spacing;
        const tz = reduceMotion
          ? 0
          : -Math.pow(Math.min(absRel, 3.2), 1.32) * 115;
        const rotY = reduceMotion ? 0 : clamp(-rel * 21, -46, 46);
        const localSway = reduceMotion
          ? 0
          : swayAngleRef.current / (1 + absRel * 0.35);
        const scale = clamp(1.05 - absRel * 0.13, 0.68, 1.05);
        const opacity = clamp(1 - absRel * 0.3, 0.14, 1);

        el.style.transform = `translate3d(${tx.toFixed(1)}px, 0px, ${tz.toFixed(1)}px) rotateY(${rotY.toFixed(2)}deg) rotateZ(${localSway.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
        el.style.opacity = opacity.toFixed(3);
        el.style.zIndex = String(100 - Math.round(absRel * 15));

        const shadowEl = shadowRefs.current[i];
        if (shadowEl) {
          const shadowScale = clamp(1 - absRel * 0.2, 0.45, 1);
          const shadowOpacity = clamp(0.65 - absRel * 0.18, 0.1, 0.65);
          shadowEl.style.transform = `translateX(${(localSway * -1.8).toFixed(1)}px) scale(${shadowScale.toFixed(2)})`;
          shadowEl.style.opacity = shadowOpacity.toFixed(2);
        }

        const tickEl = hangerTickRefs.current[i];
        if (tickEl) {
          tickEl.style.transform = `translate3d(${tx.toFixed(1)}px, 0px, 0px)`;
          tickEl.style.opacity = clamp(0.9 - absRel * 0.32, 0.1, 0.9).toFixed(
            2,
          );
        }
      }

      rafId = window.requestAnimationFrame(renderFrame);
    };

    rafId = window.requestAnimationFrame(renderFrame);
    return () => window.cancelAnimationFrame(rafId);
  }, [compact, entries.length, maxIndex, reduceMotion, viewMode]);

  // Interacción con el mouse: mover a izquierda o derecha desplaza toda la fila en 3D
  const handleStagePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const stage = stageRef.current;
    const rect = stageRectRef.current || stage?.getBoundingClientRect();
    if (!stage || !rect) return;

    const xPct = clamp(((e.clientX - rect.left) / rect.width) * 100, 0, 100);
    const yPct = clamp(((e.clientY - rect.top) / rect.height) * 100, 0, 100);
    stage.style.setProperty("--spot-x", `${xPct.toFixed(1)}%`);
    stage.style.setProperty("--spot-y", `${yPct.toFixed(1)}%`);

    if (isDraggingRef.current) {
      const dx = e.clientX - dragStartXRef.current;
      if (Math.abs(dx) > 6) dragMovedRef.current = true;
      const sensitivity = rect.width < 640 ? 190 : 270;
      targetPosRef.current = clamp(
        dragStartPosRef.current - dx / sensitivity,
        0,
        maxIndex,
      );
      return;
    }

    // En desktop con mouse: la posición horizontal del cursor recorre la fila de prendas
    if (e.pointerType === "mouse" && !reduceMotion && maxIndex > 0) {
      isPointerSteeringRef.current = true;
      // Margen cómodo del 14% a cada lado para alcanzar los extremos sin pegarse al borde
      const normalized = clamp(
        (e.clientX - rect.left - rect.width * 0.14) / (rect.width * 0.72),
        0,
        1,
      );
      targetPosRef.current = normalized * maxIndex;
    }
  };

  const handleStagePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    // Si hace drag táctil o con mouse sobre el escenario
    isDraggingRef.current = true;
    isPointerSteeringRef.current = false;
    dragMovedRef.current = false;
    dragStartXRef.current = e.clientX;
    dragStartPosRef.current = targetPosRef.current;
  };

  const handleStagePointerUp = () => {
    if (isDraggingRef.current) {
      isDraggingRef.current = false;
      // Al soltar un arrastre, imantar suavemente a la prenda más cercana
      targetPosRef.current = clamp(
        Math.round(targetPosRef.current),
        0,
        maxIndex,
      );
    }
  };

  const handleStagePointerLeave = () => {
    isDraggingRef.current = false;
    if (isPointerSteeringRef.current) {
      isPointerSteeringRef.current = false;
      // Al sacar el mouse hacia los controles inferiores, anclar en la prenda activa
      targetPosRef.current = clamp(
        Math.round(currentPosRef.current),
        0,
        maxIndex,
      );
    }
  };

  const handleStageWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    // Si el usuario hace gesto horizontal en trackpad (deltaX predominante)
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 3) {
      e.preventDefault();
      isPointerSteeringRef.current = false;
      targetPosRef.current = clamp(
        targetPosRef.current + e.deltaX * 0.0045,
        0,
        maxIndex,
      );
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      snapToIndex(activeIndexRef.current - 1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      snapToIndex(activeIndexRef.current + 1);
    }
  };

  const activeEntry = entries[activeIndex] ?? entries[0];
  const activeProduct =
    activeEntry?.kind === "product" ? activeEntry.product : undefined;

  // Tallas disponibles de la prenda activa
  const availableSizes = useMemo(() => {
    if (!activeProduct) return [];
    const sizeOption = activeProduct.options.find((opt) =>
      ["talla", "size"].includes(opt.name.toLowerCase()),
    );
    return sizeOption?.values ?? ["S", "M", "L", "XL"];
  }, [activeProduct]);

  useEffect(() => {
    if (availableSizes.length > 0 && !availableSizes.includes(selectedSize)) {
      setSelectedSize(
        availableSizes.includes("M") ? "M" : (availableSizes[0] ?? "M"),
      );
    }
  }, [availableSizes, selectedSize]);

  // Encontrar la variante que coincide con la talla seleccionada
  const matchedVariant: ProductVariant | undefined = useMemo(() => {
    if (!activeProduct) return undefined;
    return (
      activeProduct.variants.find((v) =>
        v.selectedOptions.some(
          (opt) =>
            ["talla", "size"].includes(opt.name.toLowerCase()) &&
            opt.value === selectedSize,
        ),
      ) ?? activeProduct.variants[0]
    );
  }, [activeProduct, selectedSize]);

  const handleQuickAdd = () => {
    if (!activeProduct || !matchedVariant) return;

    startTransition(async () => {
      addCartItem(matchedVariant, activeProduct);
      const formData = new FormData();
      formData.set("variantId", matchedVariant.id);
      await addItem(null, formData);
    });

    setJustAdded(true);
    toast.success(
      `${activeProduct.title} (Talla ${selectedSize}) agregado al carrito`,
    );
    window.setTimeout(() => setJustAdded(false), 1400);
  };

  if (entries.length === 0) {
    return (
      <div className="py-20 text-center font-mono text-sm text-monkya-cream/55">
        [ 00 PRENDAS EN ESTE FILTRO ]
      </div>
    );
  }

  return (
    <div className="relative w-full select-none">
      {/* Barra superior minimalista estilo dev HUD */}
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 pb-3 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-monkya-cream/50">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-monkya-yellow" />
          <span>
            {viewMode === "rail"
              ? "Mueve el mouse o desliza para recorrer el riel 3D"
              : "Vista índice sin cuadrículas"}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="mr-2 font-mono text-xs tabular-nums text-monkya-cream/55">
            {String(activeIndex + 1).padStart(2, "0")} /{" "}
            {String(entries.length).padStart(2, "0")}
          </span>

          <div
            role="group"
            aria-label="Modo de visualización de prendas"
            className="inline-flex rounded-xl border border-monkya-cream/12 bg-monkya-surface/80 p-0.5 font-mono text-[11px]"
          >
            <button
              type="button"
              onClick={() => setViewMode("rail")}
              className={cn(
                "rounded-lg px-2.5 py-1 transition-colors",
                viewMode === "rail"
                  ? "bg-monkya-yellow font-bold text-monkya-dark"
                  : "text-monkya-cream/65 hover:text-monkya-cream",
              )}
            >
              3D RAIL
            </button>
            <button
              type="button"
              onClick={() => setViewMode("index")}
              className={cn(
                "rounded-lg px-2.5 py-1 transition-colors",
                viewMode === "index"
                  ? "bg-monkya-yellow font-bold text-monkya-dark"
                  : "text-monkya-cream/65 hover:text-monkya-cream",
              )}
            >
              INDEX
            </button>
          </div>
        </div>
      </div>

      {viewMode === "rail" ? (
        <>
          {/* ESCENARIO 3D DEL PERCHERO ESPACIAL */}
          <div
            ref={stageRef}
            role="region"
            tabIndex={0}
            aria-label="Riel 3D interactivo de prendas Monkya. Usa flechas izquierda y derecha o mueve el cursor para explorar."
            onKeyDown={handleKeyDown}
            onPointerMove={handleStagePointerMove}
            onPointerDown={handleStagePointerDown}
            onPointerUp={handleStagePointerUp}
            onPointerCancel={handleStagePointerUp}
            onPointerLeave={handleStagePointerLeave}
            onWheel={handleStageWheel}
            className={cn(
              "monkya-spotlight-stage relative w-full cursor-grab overflow-hidden touch-pan-y active:cursor-grabbing",
              compact
                ? "h-[400px] sm:h-[460px]"
                : "h-[430px] sm:h-[500px] lg:h-[540px]",
            )}
            style={{ perspective: "1300px" }}
          >
            {/* Luz cenital de estudio fija + capa spotlight reactiva al puntero */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-0 top-0 h-full"
              style={{
                background:
                  "radial-gradient(ellipse 46% 58% at 50% 34%, rgba(245, 244, 238, 0.08) 0%, rgba(242, 205, 78, 0.03) 42%, transparent 75%)",
              }}
            />
            <div
              aria-hidden
              className="monkya-spotlight-layer absolute inset-0"
            />

            {/* Barra metálica superior del riel arquitectónico */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-0 top-6 z-10 flex items-center justify-center"
            >
              <div className="h-px w-full max-w-6xl bg-gradient-to-r from-transparent via-monkya-cream/20 to-transparent" />
              {entries.map((entry, idx) => (
                <div
                  key={entry.code}
                  ref={(el) => {
                    hangerTickRefs.current[idx] = el;
                  }}
                  className="absolute top-0 flex flex-col items-center will-change-transform"
                >
                  <span className="h-2.5 w-px bg-monkya-yellow/60" />
                </div>
              ))}
            </div>

            {/* Contenedor 3D central donde flotan las prendas sin cajas */}
            <div
              className="relative flex h-full w-full items-center justify-center"
              style={{ transformStyle: "preserve-3d" }}
            >
              {entries.map((entry, idx) => {
                const isFocused = idx === activeIndex;

                if (entry.kind === "ai-slot") {
                  return (
                    <div
                      key={entry.code}
                      ref={(el) => {
                        itemRefs.current[idx] = el;
                      }}
                      style={{ transformOrigin: "50% 6%" }}
                      className="absolute flex flex-col items-center will-change-transform"
                    >
                      <button
                        type="button"
                        onClick={() => {
                          if (dragMovedRef.current) return;
                          snapToIndex(idx);
                        }}
                        onFocus={() => snapToIndex(idx)}
                        aria-label={`${entry.code}: Crear prenda personalizada con IA`}
                        className="group relative flex h-[260px] w-[220px] flex-col items-center justify-center sm:h-[320px] sm:w-[270px]"
                      >
                        {/* Silueta flotante minimalista para crear tu propia prenda */}
                        <div
                          className={cn(
                            "flex h-48 w-44 flex-col items-center justify-center rounded-full border border-dashed transition-colors sm:h-56 sm:w-52",
                            isFocused
                              ? "border-monkya-yellow/70 bg-monkya-yellow/[0.06]"
                              : "border-monkya-cream/20 bg-monkya-cream/[0.02]",
                          )}
                        >
                          <DesignTeeIcon className="h-9 w-9 text-monkya-yellow transition-transform duration-300 group-hover:scale-110" />
                          <span className="mt-3 font-mono text-xs font-bold uppercase tracking-[0.22em] text-monkya-cream">
                            + TU DISEÑO IA
                          </span>
                          <span className="mt-1 font-mono text-[11px] text-monkya-cream/55">
                            Algodón Pima
                          </span>
                        </div>
                      </button>

                      {/* Sombra elíptica en el suelo */}
                      <div
                        ref={(el) => {
                          shadowRefs.current[idx] = el;
                        }}
                        aria-hidden
                        className="mt-3 h-4 w-36 rounded-full bg-black/75 blur-md"
                      />

                      <span
                        className={cn(
                          "mt-2 font-mono text-xs tracking-[0.22em] transition-colors",
                          isFocused
                            ? "font-bold text-monkya-yellow"
                            : "text-monkya-cream/45",
                        )}
                      >
                        {entry.code}
                      </span>
                    </div>
                  );
                }

                const { product } = entry;
                const primaryImage = product.featuredImage?.url;
                const secondaryImage =
                  product.images.length > 1
                    ? product.images[1]?.url
                    : undefined;
                const displaySrc =
                  isFocused && alternateView && secondaryImage
                    ? secondaryImage
                    : primaryImage;

                return (
                  <div
                    key={product.id}
                    ref={(el) => {
                      itemRefs.current[idx] = el;
                    }}
                    style={{ transformOrigin: "50% 6%" }}
                    className="absolute flex flex-col items-center will-change-transform"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        if (dragMovedRef.current) return;
                        if (isFocused && secondaryImage) {
                          setAlternateView((v) => !v);
                        } else {
                          snapToIndex(idx);
                        }
                      }}
                      onFocus={() => snapToIndex(idx)}
                      aria-label={`${entry.code}: ${product.title}`}
                      className="group relative flex h-[270px] w-[235px] items-center justify-center sm:h-[340px] sm:w-[300px] lg:h-[370px] lg:w-[330px]"
                    >
                      <Image
                        src={displaySrc}
                        alt={product.title}
                        fill
                        priority={idx < 2}
                        draggable={false}
                        sizes="(min-width: 1024px) 340px, (min-width: 640px) 300px, 240px"
                        className={cn(
                          "object-contain transition-all duration-300 select-none",
                          isFocused
                            ? "drop-shadow-[0_26px_38px_rgba(0,0,0,0.82)]"
                            : "drop-shadow-[0_16px_24px_rgba(0,0,0,0.65)]",
                        )}
                      />
                    </button>

                    {/* Sombra de contacto flotante en el piso */}
                    <div
                      ref={(el) => {
                        shadowRefs.current[idx] = el;
                      }}
                      aria-hidden
                      className="mt-2 h-4 w-44 rounded-full bg-black/80 blur-md"
                    />

                    {/* Código técnico mínimo estilo YZY / dev hardware */}
                    <span
                      className={cn(
                        "mt-2 font-mono text-xs tracking-[0.22em] transition-colors",
                        isFocused
                          ? "font-bold text-monkya-yellow"
                          : "text-monkya-cream/45",
                      )}
                    >
                      {entry.code}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Controles laterales discretos para teclado / móvil */}
            <button
              type="button"
              onClick={() => snapToIndex(activeIndex - 1)}
              disabled={activeIndex <= 0}
              aria-label="Prenda anterior"
              className="absolute left-3 top-1/2 z-30 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-monkya-cream/15 bg-monkya-canvas/75 text-monkya-cream backdrop-blur-xs transition hover:border-monkya-yellow hover:text-monkya-yellow disabled:pointer-events-none disabled:opacity-20 sm:left-6"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => snapToIndex(activeIndex + 1)}
              disabled={activeIndex >= maxIndex}
              aria-label="Prenda siguiente"
              className="absolute right-3 top-1/2 z-30 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-monkya-cream/15 bg-monkya-canvas/75 text-monkya-cream backdrop-blur-xs transition hover:border-monkya-yellow hover:text-monkya-yellow disabled:pointer-events-none disabled:opacity-20 sm:right-6"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          {/* HUD INFERIOR DE LA PRENDA EN FOCO (separado del área de mouse-pan para clic firme) */}
          <div className="mx-auto max-w-4xl px-4 pt-2 sm:px-6">
            <div className="flex flex-col items-start justify-between gap-4 border-t border-monkya-cream/12 pt-5 md:flex-row md:items-center">
              {activeEntry?.kind === "product" && activeProduct ? (
                <>
                  {/* Identificador + título + precio */}
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="font-mono text-xs font-bold tracking-[0.2em] text-monkya-yellow">
                        {activeEntry.code}
                      </span>
                      <span className="text-monkya-cream/25">/</span>
                      <h3 className="truncate text-lg font-bold text-monkya-cream sm:text-xl">
                        {activeProduct.title}
                      </h3>
                    </div>

                    <div className="mt-1 flex items-center gap-3 text-sm">
                      <Price
                        className="font-mono font-semibold text-monkya-cream"
                        amount={
                          matchedVariant?.price.amount ??
                          activeProduct.priceRange.minVariantPrice.amount
                        }
                        originalAmount={
                          matchedVariant?.compareAtPrice?.amount ??
                          activeProduct.priceRange.compareAtMaxVariantPrice
                            ?.amount
                        }
                        currencyCode={
                          activeProduct.priceRange.minVariantPrice.currencyCode
                        }
                        currencyCodeClassName="hidden"
                      />

                      {activeProduct.images.length > 1 && (
                        <button
                          type="button"
                          onClick={() => setAlternateView((v) => !v)}
                          className="font-mono text-[11px] uppercase tracking-[0.16em] text-monkya-cream/55 underline-offset-4 hover:text-monkya-yellow hover:underline"
                        >
                          {alternateView ? "[ Vista 02 ]" : "[ Vista 01 ]"}
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Selector minimalista de tallas + compra en 1 clic */}
                  <div className="flex w-full flex-wrap items-center justify-between gap-3 md:w-auto md:justify-end">
                    <div
                      role="radiogroup"
                      aria-label="Seleccionar talla"
                      className="flex items-center gap-1"
                    >
                      {availableSizes.map((size) => {
                        const isSelected = size === selectedSize;
                        return (
                          <button
                            key={size}
                            type="button"
                            role="radio"
                            aria-checked={isSelected}
                            onClick={() => setSelectedSize(size)}
                            className={cn(
                              "flex h-9 min-w-9 items-center justify-center rounded-lg px-2.5 font-mono text-xs font-semibold transition active:scale-[0.96]",
                              isSelected
                                ? "bg-monkya-cream text-monkya-dark"
                                : "border border-monkya-cream/15 text-monkya-cream/70 hover:border-monkya-cream/40 hover:text-monkya-cream",
                            )}
                          >
                            {size}
                          </button>
                        );
                      })}
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={handleQuickAdd}
                        className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl bg-monkya-yellow px-4 text-xs font-bold uppercase tracking-[0.12em] text-monkya-dark transition hover:bg-[#f6d768] active:scale-[0.97] whitespace-nowrap"
                      >
                        {justAdded ? (
                          <>
                            <Check className="h-3.5 w-3.5" />
                            Listo
                          </>
                        ) : (
                          <>
                            <Plus className="h-3.5 w-3.5" />
                            Agregar
                          </>
                        )}
                      </button>

                      <Link
                        href={`/product/${activeProduct.handle}`}
                        className="inline-flex h-10 items-center justify-center gap-1 rounded-xl border border-monkya-cream/15 px-3 text-xs font-medium text-monkya-cream/75 transition hover:border-monkya-yellow hover:text-monkya-yellow active:scale-[0.97]"
                        aria-label={`Ver ficha completa de ${activeProduct.title}`}
                      >
                        Ficha
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-xs font-bold tracking-[0.2em] text-monkya-yellow">
                        MK-IA
                      </span>
                      <span className="text-monkya-cream/25">/</span>
                      <h3 className="text-lg font-bold text-monkya-cream sm:text-xl">
                        Crea tu propia prenda con IA
                      </h3>
                    </div>
                    <p className="mt-1 text-xs text-monkya-cream/65">
                      Genera un arte único desde un prompt y estámpalo en
                      algodón Pima
                      {aiStartingPrice
                        ? ` · Desde S/ ${aiStartingPrice.amount}`
                        : ""}
                    </p>
                  </div>

                  <Link
                    href="/ai-designer"
                    className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-monkya-yellow px-5 text-xs font-bold uppercase tracking-[0.12em] text-monkya-dark transition hover:bg-[#f6d768] active:scale-[0.97] whitespace-nowrap"
                  >
                    <DesignTeeIcon className="h-4 w-4" />
                    Abrir diseñador IA
                  </Link>
                </>
              )}
            </div>
          </div>
        </>
      ) : (
        /* VISTA ÍNDICE FLOTANTE ESTILO YEEZY.COM (CERO CAJAS, CERO BORDES) */
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <ul className="grid grid-cols-2 gap-x-8 gap-y-14 sm:grid-cols-3 lg:grid-cols-4">
            {entries.map((entry, idx) => {
              if (entry.kind === "ai-slot") {
                return (
                  <li key={entry.code} className="flex flex-col items-center">
                    <Link
                      href="/ai-designer"
                      className="group flex flex-col items-center text-center"
                    >
                      <div className="flex aspect-square w-44 items-center justify-center rounded-full border border-dashed border-monkya-yellow/45 transition-transform duration-300 group-hover:scale-105 sm:w-52">
                        <DesignTeeIcon className="h-8 w-8 text-monkya-yellow" />
                      </div>
                      <span className="mt-4 font-mono text-xs font-bold tracking-[0.22em] text-monkya-yellow">
                        {entry.code}
                      </span>
                      <span className="mt-1 text-xs text-monkya-cream/65">
                        Diseñar con IA
                      </span>
                    </Link>
                  </li>
                );
              }

              return (
                <li
                  key={entry.product.id}
                  className="flex flex-col items-center"
                >
                  <button
                    type="button"
                    onClick={() => {
                      setViewMode("rail");
                      snapToIndex(idx);
                    }}
                    className="group flex w-full flex-col items-center text-center"
                  >
                    <div className="relative aspect-square w-full max-w-[230px]">
                      <Image
                        src={entry.product.featuredImage.url}
                        alt={entry.product.title}
                        fill
                        sizes="(min-width: 1024px) 230px, 45vw"
                        className="object-contain drop-shadow-[0_20px_28px_rgba(0,0,0,0.75)] transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <span className="mt-3 font-mono text-xs font-bold tracking-[0.22em] text-monkya-cream group-hover:text-monkya-yellow">
                      {entry.code}
                    </span>
                    <span className="mt-1 text-xs text-monkya-cream/60">
                      {entry.product.title}
                    </span>
                    <Price
                      className="mt-0.5 font-mono text-xs text-monkya-yellow"
                      amount={entry.product.priceRange.minVariantPrice.amount}
                      currencyCode={
                        entry.product.priceRange.minVariantPrice.currencyCode
                      }
                      currencyCodeClassName="hidden"
                    />
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}

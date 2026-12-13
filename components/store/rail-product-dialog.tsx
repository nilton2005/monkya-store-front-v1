"use client";

import { addItem } from "components/cart/actions";
import { useCart } from "components/cart/cart-context";
import Price from "components/price";
import { ZoomImage } from "components/store/zoom-image";
import type { RailStory } from "lib/rail-stories";
import type { Product, ProductVariant } from "lib/shopify/types";
import { ArrowUpRight, Plus, X } from "lucide-react";
import Link from "next/link";
import {
  startTransition,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from "react";
import { cn } from "utils/cn";

// Pop-up de un polo del riel: foto a un lado; título, historia, precio, tallas y
// compra al otro. Es un <dialog> nativo abierto con showModal(): el navegador se
// encarga del foco, de Esc y del gesto atrás; closedby="any" lo cierra al tocar fuera.

interface RailProductDialogProps {
  product: Product | null;
  code?: string;
  story?: RailStory;
  /** Cambia cada vez que se pide abrir (también para el mismo polo). */
  openSeq: number;
}

const isSize = (name: string) => ["talla", "size"].includes(name.toLowerCase());

export function RailProductDialog({
  product,
  code,
  story,
  openSeq,
}: RailProductDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const { addCartItem } = useCart();
  const [selectedSize, setSelectedSize] = useState("M");
  const buyRef = useRef<HTMLButtonElement>(null);

  // El contenido se monta con el pop-up cerrado, así que autoFocus de React no sirve:
  // el foco va al botón de compra recién después de abrir.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (openSeq > 0 && dialog && !dialog.open) {
      dialog.showModal();
      buyRef.current?.focus();
    }
  }, [openSeq]);

  // Safari aún no tiene closedby: tocar fuera también cierra. Se mira la posición del
  // puntero (al presionar y al soltar), no el target, porque el propio <dialog> es el
  // target de su relleno.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;
    const outside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };
    let pressedOutside = false;
    const down = (e: PointerEvent) => (pressedOutside = outside(e));
    const up = (e: PointerEvent) => {
      if (pressedOutside && outside(e)) dialog.close();
    };
    dialog.addEventListener("pointerdown", down);
    dialog.addEventListener("pointerup", up);
    return () => {
      dialog.removeEventListener("pointerdown", down);
      dialog.removeEventListener("pointerup", up);
    };
  }, []);

  const sizes = useMemo(() => {
    if (!product) return [];
    const option = product.options.find((o) => isSize(o.name));
    return option?.values ?? ["S", "M", "L", "XL"];
  }, [product]);

  // Cada polo abre con M (o la primera talla que tenga)
  useEffect(() => {
    setSelectedSize(sizes.includes("M") ? "M" : (sizes[0] ?? "M"));
  }, [product, sizes]);

  const variant: ProductVariant | undefined = useMemo(() => {
    if (!product) return undefined;
    return (
      product.variants.find((v) =>
        v.selectedOptions.some(
          (o) => isSize(o.name) && o.value === selectedSize,
        ),
      ) ?? product.variants[0]
    );
  }, [product, selectedSize]);

  const addToCart = () => {
    if (!product || !variant) return;
    startTransition(async () => {
      addCartItem(variant, product);
      const formData = new FormData();
      formData.set("variantId", variant.id);
      await addItem(null, formData);
    });
    // Al agregar se abre el carrito lateral; el pop-up se cierra para no taparlo
    dialogRef.current?.close();
  };

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: "any" } as Record<string, string>)}
      aria-labelledby={titleId}
      className="rail-dialog"
    >
      {product && (
        <div className="grid md:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">
          <div className="relative aspect-[4/5] max-h-[40dvh] w-full bg-[#E9E7E1] md:max-h-none">
            <ZoomImage
              src={product.featuredImage.url}
              alt={product.featuredImage.altText || product.title}
              sizes="(min-width: 768px) 460px, 100vw"
              className="object-contain"
            />
          </div>

          <div className="relative flex flex-col p-6 sm:p-8">
            <form method="dialog" className="absolute right-3 top-3">
              <button
                aria-label="Cerrar"
                className="flex h-10 w-10 items-center justify-center rounded-full text-monkya-cream/60 transition hover:bg-monkya-cream/10 hover:text-monkya-cream"
              >
                <X className="h-5 w-5" />
              </button>
            </form>

            <p className="pr-10 font-mono text-[11px] uppercase tracking-[0.2em] text-monkya-cream/50">
              {[code, story?.kicker].filter(Boolean).join(" · ")}
            </p>
            <h1
              id={titleId}
              className="mt-3 text-2xl font-bold leading-tight text-monkya-cream sm:text-3xl"
            >
              {product.title}
            </h1>
            {story?.text && (
              <p className="mt-4 text-sm leading-relaxed text-monkya-cream/70 sm:text-base">
                {story.text}
              </p>
            )}

            <Price
              className="mt-6 font-mono text-xl font-semibold text-monkya-cream"
              amount={
                variant?.price.amount ??
                product.priceRange.minVariantPrice.amount
              }
              originalAmount={
                variant?.compareAtPrice?.amount ??
                product.priceRange.compareAtMaxVariantPrice?.amount
              }
              currencyCode={product.priceRange.minVariantPrice.currencyCode}
              currencyCodeClassName="hidden"
            />

            <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.2em] text-monkya-cream/50">
              Talla
            </p>
            <div
              role="radiogroup"
              aria-label="Seleccionar talla"
              className="mt-2 flex flex-wrap gap-1.5"
            >
              {sizes.map((size) => (
                <button
                  key={size}
                  type="button"
                  role="radio"
                  aria-checked={size === selectedSize}
                  onClick={() => setSelectedSize(size)}
                  className={cn(
                    "flex h-10 min-w-11 items-center justify-center rounded-lg px-3 font-mono text-sm font-semibold transition active:scale-[0.96]",
                    size === selectedSize
                      ? "bg-monkya-cream text-monkya-dark"
                      : "border border-monkya-cream/15 text-monkya-cream/70 hover:border-monkya-cream/40 hover:text-monkya-cream",
                  )}
                >
                  {size}
                </button>
              ))}
            </div>

            <div className="mt-8 flex flex-col gap-2 sm:flex-row md:mt-auto md:pt-8">
              <button
                ref={buyRef}
                type="button"
                onClick={addToCart}
                className="inline-flex h-12 shrink-0 items-center sm:flex-1 justify-center gap-2 rounded-xl bg-monkya-cream px-5 text-sm font-bold uppercase tracking-[0.12em] text-monkya-dark transition hover:bg-white active:scale-[0.98]"
              >
                <Plus className="h-4 w-4" /> Agregar al carrito
              </button>
              <Link
                href={`/product/${product.handle}`}
                className="inline-flex h-12 items-center justify-center gap-1 rounded-xl border border-monkya-cream/20 px-4 text-sm font-medium text-monkya-cream/80 transition hover:border-monkya-cream/50 hover:text-monkya-cream"
              >
                Ver ficha <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}

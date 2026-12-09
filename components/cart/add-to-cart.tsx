"use client";

import { PlusIcon } from "@heroicons/react/24/outline";
import clsx from "clsx";
import { addItem } from "components/cart/actions";
import { useProduct } from "components/product/product-context";
import { motion } from "framer-motion";
import { compressBase64Image } from "lib/image-compression";
import {
    cleanupUnusedAIImages,
    getAIImagesSizeFormatted,
    isLocalStorageNearQuota,
} from "lib/localStorage-utils";
import { Product, ProductVariant } from "lib/shopify/types";
import { useActionState } from "react";
import { useAppStore } from "storeIA/useAppStore";
import { useCart } from "./cart-context";

function SubmitButton({
  availableForSale,
  selectedVariantId,
}: {
  availableForSale: boolean;
  selectedVariantId: string | undefined;
}) {
  const buttonClasses =
    "relative flex w-full items-center justify-center rounded-full bg-[#f2cd4e] p-4 tracking-wide text-[#272512]";
  const disabledClasses = "cursor-not-allowed opacity-60 hover:opacity-60";

  if (!availableForSale) {
    return (
      <button disabled className={clsx(buttonClasses, disabledClasses)}>
        Agotado
      </button>
    );
  }

  if (!selectedVariantId) {
    return (
      <button
        aria-label="Por favor selecciona una opción"
        disabled
        className={clsx(buttonClasses, disabledClasses)}
      >
        <div className="absolute left-0 ml-4">
          <PlusIcon className="h-5" />
        </div>
        Agregar al Carrito
      </button>
    );
  }

  return (
    <motion.button
      aria-label="Agregar al carrito"
      className={clsx(buttonClasses, {
        "hover:opacity-90": true,
      })}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      transition={{ duration: 0.2 }}
    >
      <div className="absolute left-0 ml-4">
        <PlusIcon className="h-5" />
      </div>
      Agregar al Carrito
    </motion.button>
  );
}

export function AddToCart({
  product,
  isAIProduct,
}: {
  product: Product;
  isAIProduct?: boolean;
}) {
  const { variants, availableForSale } = product;
  const { addCartItem } = useCart();
  const { state } = useProduct();
  const { finalProductImage, finalProductTitle } = useAppStore();
  const [message, formAction] = useActionState(addItem, null);

  const variant = variants.find((variant: ProductVariant) =>
    variant.selectedOptions.every(
      (option) => option.value === state[option.name.toLowerCase()],
    ),
  );
  const defaultVariantId = variants.length === 1 ? variants[0]?.id : undefined;
  const selectedVariantId = variant?.id || defaultVariantId;

  // Bind custom data ONLY if it's the AI product
  const imageToSave = isAIProduct ? finalProductImage : undefined;
  const titleToSave = isAIProduct ? finalProductTitle : undefined;

  // If it's an AI product but we don't have the image (e.g. page refresh without persistence),
  // we shouldn't allow adding to cart as it would add the base product.
  const isMissingAIData = isAIProduct && !imageToSave;

  const finalVariant = variants.find(
    (variant) => variant.id === selectedVariantId,
  )!;

  return (
    <form
      action={async (formData) => {
        if (isMissingAIData) {
          return;
        }

        // Clean up unused AI images BEFORE adding new one
        cleanupUnusedAIImages();

        // Check if we're near quota
        if (isLocalStorageNearQuota()) {
          // Force cleanup one more time
          cleanupUnusedAIImages();
        }

        // Generate a unique ref for the custom image
        let customImageRef: string | undefined;
        if (imageToSave) {
          customImageRef = `ai-img-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;

          try {
            // Compress the image before storing to save space
            const compressedImage = await compressBase64Image(
              imageToSave,
              800,
              0.85,
            );

            // Store the compressed image in localStorage with this ref
            localStorage.setItem(customImageRef, compressedImage);
          } catch (error) {
            // If storage failed, try aggressive cleanup and retry
            cleanupUnusedAIImages();

            try {
              // Try again with the compressed image
              const compressedImage = await compressBase64Image(
                imageToSave,
                800,
                0.85,
              );
              localStorage.setItem(customImageRef, compressedImage);
            } catch (retryError) {
              alert(
                "Error: No se pudo guardar la imagen. El almacenamiento está lleno. Por favor, completa tus compras anteriores primero.",
              );
              return;
            }
          }
        }

        // Add ref and title to FormData instead of the actual image
        formData.set("variantId", selectedVariantId || "");
        if (customImageRef) formData.set("customImageRef", customImageRef);
        if (titleToSave) formData.set("customTitle", titleToSave);

        // First update optimistically
        addCartItem(
          finalVariant,
          product,
          imageToSave || undefined,
          titleToSave || undefined,
        );

        // Then call server action
        await formAction(formData);
      }}
    >
      <SubmitButton
        availableForSale={availableForSale && !isMissingAIData}
        selectedVariantId={selectedVariantId}
      />
      {isMissingAIData && (
        <p className="mt-2 text-sm text-red-500">
          Por favor genera nuevamente tu diseño en el Editor IA.
        </p>
      )}
      <p aria-live="polite" className="sr-only" role="status">
        {message}
      </p>
    </form>
  );
}

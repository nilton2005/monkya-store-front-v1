"use client";

import { useCart } from "components/cart/cart-context";
import Price from "components/price";
import ProductImageFallback from "components/product-image-fallback";
import { DEFAULT_OPTION } from "lib/constants";
import {
  designIdFromCloudinaryUrl,
  designShareUrl,
  productShareUrl,
} from "lib/share-links";
import { clearAllAIImages } from "lib/localStorage-utils";
import {
  AlertCircle,
  ArrowLeft,
  Info,
  Loader2,
  MapPin,
  MessageCircle,
  ShoppingBag,
  User,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useState } from "react";
import {
  isBase64Image,
  isCloudinaryUrl,
  uploadImageToCloudinary,
} from "services/cloudinaryService";
import { toast } from "sonner";

interface ValidationErrors {
  name?: string;
  phone?: string;
}

const validatePeruvianPhone = (phone: string): boolean => {
  const cleanPhone = phone.replace(/\s+/g, "").replace(/[^0-9]/g, "");
  return cleanPhone.length === 9 && cleanPhone.startsWith("9");
};

const formatPhone = (value: string): string => {
  const numbers = value.replace(/[^0-9]/g, "").slice(0, 9);
  if (numbers.length <= 3) return numbers;
  if (numbers.length <= 6) return `${numbers.slice(0, 3)} ${numbers.slice(3)}`;
  return `${numbers.slice(0, 3)} ${numbers.slice(3, 6)} ${numbers.slice(6)}`;
};

function getOriginalLineAmount(item: {
  quantity: number;
  merchandise: { compareAtPrice?: { amount: string } };
}): string | undefined {
  const unitOriginal = item.merchandise.compareAtPrice?.amount;
  if (!unitOriginal) return undefined;

  const amount = Number(unitOriginal) * item.quantity;
  return Number.isFinite(amount) ? amount.toFixed(2) : undefined;
}

export default function CheckoutPage() {
  const { cart } = useCart();
  const router = useRouter();
  const [customerInfo, setCustomerInfo] = useState({
    name: "",
    phone: "",
  });

  const [errors, setErrors] = useState<ValidationErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState("");

  const validateField = useCallback(
    (field: string, value: string): string | undefined => {
      switch (field) {
        case "name":
          if (!value.trim()) return "El nombre es requerido";
          if (value.trim().length < 3) return "Ingresa tu nombre completo";
          return undefined;
        case "phone":
          if (!value.trim()) return "El teléfono es requerido";
          if (!validatePeruvianPhone(value))
            return "Ingresa un número peruano válido (9 dígitos)";
          return undefined;
        default:
          return undefined;
      }
    },
    [],
  );

  const handleInputChange = (field: "name" | "phone", value: string) => {
    const newValue = field === "phone" ? formatPhone(value) : value;
    setCustomerInfo((prev) => ({ ...prev, [field]: newValue }));

    if (touched[field]) {
      const error = validateField(field, newValue);
      setErrors((prev) => ({ ...prev, [field]: error }));
    }
  };

  const handleBlur = (field: "name" | "phone") => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const error = validateField(field, customerInfo[field]);
    setErrors((prev) => ({ ...prev, [field]: error }));
  };

  const validateForm = (): boolean => {
    const newErrors: ValidationErrors = {
      name: validateField("name", customerInfo.name),
      phone: validateField("phone", customerInfo.phone),
    };

    setErrors(newErrors);
    setTouched({ name: true, phone: true });

    return !newErrors.name && !newErrors.phone;
  };

  const originalSubtotal = cart?.lines.reduce((sum, line) => {
    const lineOriginal = getOriginalLineAmount(line);
    return sum + (lineOriginal ? Number(lineOriginal) : 0);
  }, 0);

  if (!cart || cart.lines.length === 0) {
    return (
      <div className="flex min-h-[75dvh] items-center justify-center bg-monkya-canvas px-4 py-16">
        <div className="w-full max-w-md rounded-2xl border border-monkya-cream/10 bg-monkya-surface p-8 text-center">
          <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-monkya-yellow/30 bg-monkya-yellow/10 text-monkya-yellow">
            <ShoppingBag className="h-6 w-6" />
          </div>
          <h1 className="text-2xl font-bold text-monkya-cream">
            Tu carrito está vacío
          </h1>
          <p className="mt-2 text-sm text-monkya-cream/65">
            Agrega un polo, polera o diseño con IA antes de continuar al pedido.
          </p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/store"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-monkya-yellow px-5 py-3 text-sm font-semibold text-monkya-dark transition hover:bg-[#f6d768] active:scale-[0.98]"
            >
              <ArrowLeft className="h-4 w-4" />
              Ir a la tienda
            </Link>
            <Link
              href="/ai-designer"
              className="inline-flex items-center justify-center rounded-xl border border-monkya-cream/15 px-5 py-3 text-sm font-semibold text-monkya-cream transition hover:border-monkya-cream/40 active:scale-[0.98]"
            >
              Diseñar con IA
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const generateWhatsAppMessage = (imageUrls: Map<string, string>) => {
    const origin = window.location.origin;
    let message = `*NUEVO PEDIDO MONKYA*\n\n`;
    message += `*Cliente:*\n`;
    message += `• Nombre: ${customerInfo.name}\n`;
    message += `• Teléfono: +51 ${customerInfo.phone}\n\n`;

    message += `*Prendas:*\n`;
    cart.lines.forEach((item, index) => {
      message += `${index + 1}. *${item.customTitle || item.merchandise.product.title}*\n`;
      if (item.merchandise.title !== DEFAULT_OPTION) {
        message += `   Variante: ${item.merchandise.title}\n`;
      }
      message += `   Cantidad: ${item.quantity}\n`;
      message += `   Precio: S/ ${Number(item.cost.totalAmount.amount).toFixed(2)}\n`;

      // Enlace con vista previa (prenda + logo Monkya). WhatsApp muestra la del primer enlace.
      const imageUrl = imageUrls.get(item.id || item.merchandise.id);
      const designId = imageUrl ? designIdFromCloudinaryUrl(imageUrl) : null;
      if (designId) {
        message += `   Diseño IA: ${designShareUrl(origin, designId)}\n`;
      } else if (imageUrl) {
        message += `   Diseño IA: ${imageUrl}\n`;
      } else if (item.merchandise.product.handle) {
        message += `   Ver prenda: ${productShareUrl(origin, item.merchandise.product.handle)}\n`;
      }
      message += `\n`;
    });

    message += `*Resumen:*\n`;
    message += `• Subtotal: S/ ${Number(cart.cost.subtotalAmount.amount).toFixed(2)}\n`;
    message += `• Entrega: A coordinar\n`;
    message += `• *Total: S/ ${Number(cart.cost.totalAmount.amount).toFixed(2)}*\n`;

    return encodeURIComponent(message);
  };

  const handleWhatsAppOrder = async () => {
    if (!validateForm()) {
      return;
    }

    setIsUploading(true);
    setUploadProgress("Preparando diseños...");

    try {
      const imageUrls = new Map<string, string>();
      const itemsWithCustomImages = cart.lines.filter(
        (item) => item.customImage && isBase64Image(item.customImage),
      );

      for (let i = 0; i < itemsWithCustomImages.length; i++) {
        const item = itemsWithCustomImages[i];
        if (!item || !item.customImage) continue;

        const itemId = item.id || item.merchandise.id;
        setUploadProgress(
          `Guardando diseño ${i + 1} de ${itemsWithCustomImages.length}...`,
        );

        const result = await uploadImageToCloudinary(item.customImage, {
          maxWidth: 800,
          quality: 0.75,
        });

        if (result.success) {
          imageUrls.set(itemId, result.url);
        }
      }

      cart.lines.forEach((item) => {
        const itemId = item.id || item.merchandise.id;
        if (item.customImage && isCloudinaryUrl(item.customImage)) {
          imageUrls.set(itemId, item.customImage);
        }
      });

      setUploadProgress("Abriendo WhatsApp...");

      const message = generateWhatsAppMessage(imageUrls);
      const phoneNumber =
        process.env.NEXT_PUBLIC_WHATSAPP_PHONE_NUMBER || "+51930913160";
      const whatsappUrl = `https://wa.me/${phoneNumber.replace(/[^0-9]/g, "")}?text=${message}`;

      window.open(whatsappUrl, "_blank", "noopener,noreferrer");

      const { clearLocalCart } = await import("lib/local-data/index");
      await clearLocalCart();
      clearAllAIImages();

      toast.success(
        "Pedido generado. Te llevamos a WhatsApp para coordinarlo.",
      );
      router.push("/");
    } catch {
      toast.error(
        "No pudimos procesar el pedido. Verifica tu conexión e inténtalo de nuevo.",
      );
    } finally {
      setIsUploading(false);
      setUploadProgress("");
    }
  };

  return (
    <div className="min-h-[80dvh] bg-monkya-canvas text-monkya-cream">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 md:py-14 lg:px-8">
        {/* Cabecera */}
        <div className="mb-8">
          <Link
            href="/store"
            className="mb-4 inline-flex items-center gap-2 text-sm text-monkya-cream/65 transition-colors hover:text-monkya-yellow"
          >
            <ArrowLeft className="h-4 w-4" />
            Seguir viendo la tienda
          </Link>
          <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
            Finalizar pedido
          </h1>
          <p className="mt-1.5 text-sm text-monkya-cream/65">
            Completa tus datos para enviar tu pedido directo por WhatsApp.
          </p>
        </div>

        {/* Disponibilidad regional */}
        <div className="mb-8 rounded-2xl border border-monkya-yellow/25 bg-monkya-surface p-5">
          <div className="flex items-start gap-3.5">
            <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-monkya-yellow" />
            <div className="text-sm leading-relaxed">
              <p className="font-semibold text-monkya-cream">
                Entregas directas en Arequipa · Lotes para equipos a medida
              </p>
              <p className="mt-1 text-monkya-cream/70">
                Para compras individuales entregamos actualmente en Arequipa. Si
                buscas un lote para tu startup o quieres envío a otra ciudad,{" "}
                <a
                  href="https://wa.me/51930913160?text=Hola%20Monkya%2C%20quiero%20consultar%20disponibilidad%20en%20mi%20ciudad"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-monkya-yellow hover:underline"
                >
                  consúltanos por WhatsApp
                </a>
                .
              </p>
            </div>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Formulario */}
          <div className="order-2 lg:order-1 lg:col-span-7">
            <div className="rounded-2xl border border-monkya-cream/10 bg-monkya-surface p-6 md:p-8">
              <div className="mb-6 flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-monkya-yellow/15 text-monkya-yellow">
                  <User className="h-4 w-4" />
                </span>
                <h2 className="text-lg font-semibold">Datos de contacto</h2>
              </div>

              <div className="space-y-5">
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="name"
                    className="text-sm font-medium text-monkya-cream/85"
                  >
                    Nombre completo{" "}
                    <span className="text-monkya-yellow">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    autoComplete="name"
                    value={customerInfo.name}
                    onChange={(e) => handleInputChange("name", e.target.value)}
                    onBlur={() => handleBlur("name")}
                    placeholder="Juan Pérez"
                    className={`block w-full rounded-xl border bg-monkya-canvas px-4 py-3 text-sm text-monkya-cream placeholder:text-monkya-cream/35 transition-colors ${
                      errors.name && touched.name
                        ? "border-red-400"
                        : "border-monkya-cream/15 focus:border-monkya-yellow"
                    }`}
                    aria-invalid={
                      errors.name && touched.name ? "true" : "false"
                    }
                    aria-describedby={errors.name ? "name-error" : undefined}
                    required
                  />
                  {errors.name && touched.name && (
                    <p
                      id="name-error"
                      className="flex items-center gap-1.5 text-xs text-red-400"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      {errors.name}
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="phone"
                    className="text-sm font-medium text-monkya-cream/85"
                  >
                    Celular / WhatsApp{" "}
                    <span className="text-monkya-yellow">*</span>
                  </label>
                  <div className="relative">
                    <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sm text-monkya-cream/50">
                      +51
                    </span>
                    <input
                      type="tel"
                      id="phone"
                      inputMode="numeric"
                      autoComplete="tel-national"
                      value={customerInfo.phone}
                      onChange={(e) =>
                        handleInputChange("phone", e.target.value)
                      }
                      onBlur={() => handleBlur("phone")}
                      placeholder="930 913 160"
                      className={`block w-full rounded-xl border bg-monkya-canvas py-3 pl-12 pr-4 text-sm text-monkya-cream placeholder:text-monkya-cream/35 transition-colors ${
                        errors.phone && touched.phone
                          ? "border-red-400"
                          : "border-monkya-cream/15 focus:border-monkya-yellow"
                      }`}
                      aria-invalid={
                        errors.phone && touched.phone ? "true" : "false"
                      }
                      aria-describedby={
                        errors.phone ? "phone-error" : undefined
                      }
                      required
                    />
                  </div>
                  {errors.phone && touched.phone && (
                    <p
                      id="phone-error"
                      className="flex items-center gap-1.5 text-xs text-red-400"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-8 flex items-start gap-3 rounded-xl border border-monkya-cream/10 bg-monkya-canvas/60 p-4 text-xs leading-relaxed text-monkya-cream/70">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-monkya-yellow" />
                <p>
                  Al confirmar se abrirá WhatsApp con el resumen de tus prendas
                  y los enlaces de tus diseños personalizados. Coordinaremos
                  pago y entrega directamente contigo. Tiempo de producción: 3 a
                  5 días hábiles.
                </p>
              </div>
            </div>
          </div>

          {/* Resumen */}
          <div className="order-1 lg:order-2 lg:col-span-5">
            <div className="sticky top-24 rounded-2xl border border-monkya-cream/10 bg-monkya-surface p-6 md:p-8">
              <div className="mb-6 flex items-center justify-between">
                <h2 className="text-lg font-semibold">Resumen del pedido</h2>
                <span className="rounded-lg border border-monkya-cream/15 px-2.5 py-1 text-xs font-medium text-monkya-cream/80">
                  {cart.totalQuantity}{" "}
                  {cart.totalQuantity === 1 ? "prenda" : "prendas"}
                </span>
              </div>

              <div className="max-h-80 space-y-3 overflow-y-auto pr-1">
                {cart.lines.map((item) => (
                  <div
                    key={item.id || item.merchandise.id}
                    className="flex gap-3.5 rounded-xl border border-monkya-cream/10 bg-monkya-canvas/70 p-3"
                  >
                    <div className="relative h-18 w-18 shrink-0 overflow-hidden rounded-lg bg-monkya-cream">
                      <ProductImageFallback
                        className="h-full w-full object-cover"
                        width={72}
                        height={72}
                        alt={
                          item.customTitle ||
                          item.merchandise.product.featuredImage.altText ||
                          item.merchandise.product.title
                        }
                        src={
                          item.customImage ||
                          item.merchandise.product.featuredImage.url
                        }
                      />
                      {item.customImage && (
                        <span className="absolute right-1 top-1 rounded bg-monkya-yellow px-1.5 py-0.5 text-[10px] font-bold text-monkya-dark">
                          IA
                        </span>
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="truncate text-sm font-medium text-monkya-cream">
                        {item.customTitle || item.merchandise.product.title}
                      </h3>
                      {item.merchandise.title !== DEFAULT_OPTION && (
                        <p className="mt-0.5 text-xs text-monkya-cream/60">
                          {item.merchandise.title}
                        </p>
                      )}
                      <div className="mt-2 flex items-center justify-between text-xs">
                        <span className="text-monkya-cream/60">
                          Cant. {item.quantity}
                        </span>
                        <Price
                          className="font-semibold text-monkya-yellow"
                          amount={item.cost.totalAmount.amount}
                          originalAmount={getOriginalLineAmount(item)}
                          currencyCode={item.cost.totalAmount.currencyCode}
                          currencyCodeClassName="hidden"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 space-y-2.5 border-t border-monkya-cream/10 pt-5 text-sm">
                <div className="flex justify-between">
                  <span className="text-monkya-cream/65">Subtotal</span>
                  <Price
                    className="text-monkya-cream"
                    amount={cart.cost.subtotalAmount.amount}
                    originalAmount={
                      originalSubtotal &&
                      originalSubtotal > Number(cart.cost.subtotalAmount.amount)
                        ? originalSubtotal.toFixed(2)
                        : undefined
                    }
                    currencyCode={cart.cost.subtotalAmount.currencyCode}
                    currencyCodeClassName="hidden"
                  />
                </div>
                <div className="flex justify-between">
                  <span className="text-monkya-cream/65">Entrega</span>
                  <span className="text-monkya-cream/65">A coordinar</span>
                </div>
                <div className="flex justify-between border-t border-monkya-cream/10 pt-3 text-base font-bold">
                  <span>Total</span>
                  <Price
                    className="text-monkya-yellow"
                    amount={cart.cost.totalAmount.amount}
                    originalAmount={
                      originalSubtotal &&
                      originalSubtotal > Number(cart.cost.totalAmount.amount)
                        ? originalSubtotal.toFixed(2)
                        : undefined
                    }
                    currencyCode={cart.cost.totalAmount.currencyCode}
                    currencyCodeClassName="hidden"
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={handleWhatsAppOrder}
                disabled={isUploading}
                className={`mt-6 flex w-full items-center justify-center gap-2.5 rounded-xl px-6 py-3.5 text-sm font-semibold transition active:scale-[0.98] ${
                  isUploading
                    ? "cursor-not-allowed bg-monkya-cream/15 text-monkya-cream/50"
                    : "bg-monkya-yellow text-monkya-dark hover:bg-[#f6d768]"
                }`}
              >
                {isUploading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>{uploadProgress}</span>
                  </>
                ) : (
                  <>
                    <MessageCircle className="h-4 w-4" />
                    <span>Enviar pedido por WhatsApp</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

"use client";

import { AlertTriangle, ArrowLeft, RotateCcw } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex min-h-[75dvh] items-center justify-center bg-monkya-canvas px-4 py-16">
      <div className="w-full max-w-md rounded-2xl border border-monkya-cream/10 bg-monkya-surface p-8 text-center">
        <div className="mb-6 flex items-center justify-center gap-2.5">
          <Image
            src="/brand/logo.png"
            alt=""
            width={36}
            height={36}
            className="h-9 w-9 object-contain"
          />
          <span className="font-display text-base font-bold uppercase tracking-[0.24em] text-monkya-cream">
            MONKYA
          </span>
        </div>

        <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-monkya-yellow/30 bg-monkya-yellow/10 text-monkya-yellow">
          <AlertTriangle className="h-6 w-6" />
        </div>

        <h1 className="text-2xl font-bold text-monkya-cream">
          No pudimos cargar esta vista
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-monkya-cream/65">
          Ocurrió un problema inesperado. Puedes intentar recargar la página o
          volver al inicio.
        </p>

        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => reset()}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-monkya-yellow px-5 py-3 text-sm font-semibold text-monkya-dark transition hover:bg-[#f6d768] active:scale-[0.98]"
          >
            <RotateCcw className="h-4 w-4" />
            Intentar de nuevo
          </button>

          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-monkya-cream/15 px-5 py-3 text-sm font-semibold text-monkya-cream transition hover:border-monkya-cream/40 active:scale-[0.98]"
          >
            <ArrowLeft className="h-4 w-4" />
            Ir al inicio
          </Link>
        </div>

        <p className="mt-7 text-xs text-monkya-cream/55">
          ¿Necesitas ayuda con tu pedido?{" "}
          <a
            href="https://wa.me/51930913160"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-monkya-yellow hover:underline"
          >
            Escríbenos al +51 930 913 160
          </a>
        </p>

        {process.env.NODE_ENV === "development" && error.digest && (
          <p className="mt-4 font-mono text-xs text-monkya-cream/40">
            Digest: {error.digest}
          </p>
        )}
      </div>
    </div>
  );
}

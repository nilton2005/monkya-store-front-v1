"use client";

import { useReducedMotion } from "framer-motion";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "monkya-dawn-intro-v1";
export const REPLAY_DAWN_EVENT = "monkya:replay-dawn";

type DawnPhase = "idle" | "dark" | "horizon" | "open";

export function triggerDawnIntroReplay() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(REPLAY_DAWN_EVENT));
  }
}

export function StudioDawnIntro() {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const [phase, setPhase] = useState<DawnPhase>("idle");

  const isExcludedRoute =
    pathname.startsWith("/admin") || pathname.startsWith("/ai-designer");

  const startSequence = useCallback(() => {
    if (reduceMotion) {
      setPhase("idle");
      return;
    }

    setPhase("dark");

    const tHorizon = window.setTimeout(() => {
      setPhase("horizon");
    }, 80);

    const tOpen = window.setTimeout(() => {
      setPhase("open");
    }, 950);

    const tDone = window.setTimeout(() => {
      setPhase("idle");
    }, 2150);

    return () => {
      window.clearTimeout(tHorizon);
      window.clearTimeout(tOpen);
      window.clearTimeout(tDone);
    };
  }, [reduceMotion]);

  // Primera visita en la sesión
  useEffect(() => {
    if (isExcludedRoute || reduceMotion) return;

    let cleanup: (() => void) | undefined;
    try {
      const alreadySeen = window.sessionStorage.getItem(STORAGE_KEY);
      const forceIntro = new URLSearchParams(window.location.search).has(
        "intro",
      );
      if (!alreadySeen || forceIntro) {
        window.sessionStorage.setItem(STORAGE_KEY, "1");
        cleanup = startSequence();
      }
    } catch {
      // Si sessionStorage está bloqueado, no interrumpimos la carga
    }

    return () => cleanup?.();
  }, [isExcludedRoute, reduceMotion, startSequence]);

  // Permite volver a disparar el amanecer manualmente desde cualquier botón
  useEffect(() => {
    let cleanup: (() => void) | undefined;
    const handleReplay = () => {
      cleanup?.();
      cleanup = startSequence();
    };
    window.addEventListener(REPLAY_DAWN_EVENT, handleReplay);
    return () => {
      window.removeEventListener(REPLAY_DAWN_EVENT, handleReplay);
      cleanup?.();
    };
  }, [startSequence]);

  // Permitir saltar con Escape al instante
  useEffect(() => {
    if (phase === "idle") return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === " " || e.key === "Enter") {
        setPhase("idle");
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [phase]);

  if (phase === "idle" || isExcludedRoute) return null;

  const isHorizonOrOpen = phase === "horizon" || phase === "open";
  const isOpening = phase === "open";

  return (
    <div
      aria-hidden="true"
      onClick={() => setPhase("idle")}
      data-phase={isOpening ? "open" : "closed"}
      className={`monkya-dawn-veil fixed inset-0 z-50 flex cursor-pointer flex-col items-center justify-center overflow-hidden bg-[#050503] select-none ${
        isOpening ? "pointer-events-none" : "pointer-events-auto"
      }`}
    >
      {/* Resplandor de amanecer / foco cenital despertando */}
      <div
        className={`pointer-events-none absolute inset-0 transition-opacity duration-700 ease-out ${
          isHorizonOrOpen ? "opacity-100" : "opacity-0"
        }`}
        style={{
          background:
            "radial-gradient(ellipse 68% 36% at 50% 50%, rgba(242, 205, 78, 0.24) 0%, rgba(242, 205, 78, 0.06) 46%, transparent 75%)",
        }}
      />

      {/* Haz cónico superior de estudio */}
      <div
        className={`pointer-events-none absolute -top-24 left-1/2 h-[72dvh] w-[85vw] max-w-4xl -translate-x-1/2 transition-all duration-1000 ease-out ${
          isHorizonOrOpen
            ? "scale-y-100 opacity-100"
            : "scale-y-50 opacity-0"
        }`}
        style={{
          transformOrigin: "50% 0%",
          background:
            "conic-gradient(from 180deg at 50% 0%, transparent 152deg, rgba(242, 205, 78, 0.16) 176deg, rgba(245, 244, 238, 0.22) 180deg, rgba(242, 205, 78, 0.16) 184deg, transparent 208deg)",
        }}
      />

      {/* Línea de horizonte luminosa que corta la oscuridad */}
      <div className="relative flex w-full max-w-xl flex-col items-center px-6">
        <div
          className={`mb-6 flex flex-col items-center transition-all duration-700 ease-out ${
            isHorizonOrOpen
              ? "translate-y-0 opacity-100"
              : "translate-y-4 opacity-0"
          }`}
        >
          <Image
            src="/brand/logo.png"
            alt=""
            width={68}
            height={68}
            priority
            className="h-16 w-16 object-contain drop-shadow-[0_0_24px_rgba(242,205,78,0.35)]"
          />
          <span className="mt-4 font-display text-xl font-bold uppercase tracking-[0.38em] text-monkya-cream">
            MONKYA
          </span>
        </div>

        {/* Filo de luz del amanecer */}
        <div
          className={`h-[1.5px] w-full origin-center bg-gradient-to-r from-transparent via-monkya-yellow to-transparent transition-transform duration-700 ease-out ${
            isHorizonOrOpen ? "scale-x-100" : "scale-x-0"
          }`}
        />

        <p
          className={`mt-4 font-mono text-[11px] uppercase tracking-[0.26em] text-monkya-yellow/85 transition-opacity duration-500 ${
            isHorizonOrOpen ? "opacity-100" : "opacity-0"
          }`}
        >
          Showroom · Algodón Pima &amp; Diseño IA
        </p>
      </div>
    </div>
  );
}

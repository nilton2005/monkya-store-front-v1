"use client";

import { useEffect, useRef } from "react";

// Posiciones fijas (sin Math.random) para que servidor y cliente rendericen igual.
// [izquierda %, tamaño px, duración s, retraso s, opacidad]
const FLAKES: [number, number, number, number, number][] = [
  [4, 10, 14, -2, 0.55],
  [11, 6, 11, -7, 0.4],
  [17, 14, 17, -12, 0.6],
  [24, 8, 13, -4, 0.45],
  [31, 11, 16, -9, 0.5],
  [38, 6, 12, -1, 0.35],
  [45, 13, 18, -14, 0.55],
  [52, 7, 12, -6, 0.4],
  [59, 10, 15, -10, 0.5],
  [66, 6, 11, -3, 0.35],
  [72, 15, 19, -15, 0.6],
  [79, 8, 13, -8, 0.45],
  [85, 11, 16, -5, 0.5],
  [91, 6, 12, -11, 0.35],
  [97, 9, 14, -13, 0.45],
];

function Flake({ size }: { size: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
    >
      <path d="M12 2v20M3.3 7l17.4 10M3.3 17 20.7 7" />
      <path d="m9.5 4 2.5 2 2.5-2M9.5 20l2.5-2 2.5 2" />
    </svg>
  );
}

/**
 * Nieve decorativa: pocos copos y lentos. No se muestra con movimiento reducido
 * y se pausa cuando la sección sale de la pantalla.
 */
export function Snowfall({ density = "full" }: { density?: "full" | "light" }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => {
      el.dataset.paused = entry?.isIntersecting ? "false" : "true";
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const flakes =
    density === "light" ? FLAKES.filter((_, i) => i % 2 === 0) : FLAKES;

  return (
    <div
      ref={ref}
      aria-hidden
      className="monkya-snow pointer-events-none absolute inset-0 overflow-hidden text-monkya-cream"
    >
      {flakes.map(([left, size, duration, delay, opacity], i) => (
        <span
          key={i}
          className={i % 3 === 2 ? "max-sm:hidden" : undefined}
          style={{
            left: `${left}%`,
            opacity,
            animationDuration: `${duration}s`,
            animationDelay: `${delay}s`,
          }}
        >
          <Flake size={size} />
        </span>
      ))}
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";

/**
 * Igual que useReducedMotion de framer-motion, pero devuelve false en el primer render.
 * El servidor no conoce la preferencia del usuario: si el primer render del navegador
 * ya respondiera true, el HTML no coincidiría y React lanzaría un error de hidratación.
 * La preferencia real se aplica justo después de montar.
 */
export function useSafeReducedMotion(): boolean {
  const [reduce, setReduce] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduce(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return reduce;
}

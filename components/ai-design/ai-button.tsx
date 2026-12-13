"use client";

import { Lock } from "lucide-react";
import Link from "next/link";
import { cn } from "utils/cn";

// El diseñador está bloqueado (lib/ai-designer.ts): el botón lleva a la página del candado.
export function AIDesignButton() {
  return (
    <Link
      href="/ai-designer"
      className={cn(
        "inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-monkya-cream/25 px-3.5 text-sm font-semibold text-monkya-cream transition-all duration-150",
        "hover:border-monkya-yellow hover:text-monkya-yellow active:scale-[0.98] sm:px-4",
      )}
      aria-label="Diseñar con IA (bloqueado)"
    >
      <Lock className="h-4 w-4 shrink-0" aria-hidden />
      <span className="sm:hidden">IA</span>
      <span className="hidden sm:inline whitespace-nowrap">Diseñar con IA</span>
    </Link>
  );
}

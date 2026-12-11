"use client";

import { DesignTeeIcon } from "components/icons/design-tee";
import Link from "next/link";
import { cn } from "utils/cn";

export function AIDesignButton() {
  return (
    <Link
      href="/ai-designer"
      className={cn(
        "inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-monkya-yellow px-3.5 text-sm font-semibold text-monkya-dark transition-all duration-150",
        "hover:bg-[#f6d768] active:scale-[0.98] sm:px-4",
      )}
      aria-label="Diseñar con IA"
    >
      <DesignTeeIcon className="h-4 w-4 shrink-0" />
      <span className="sm:hidden">IA</span>
      <span className="hidden sm:inline whitespace-nowrap">Diseñar con IA</span>
    </Link>
  );
}

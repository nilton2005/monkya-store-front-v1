"use client";

import { ShoppingCartIcon } from "@heroicons/react/24/outline";
import clsx from "clsx";

export default function OpenCart({
  className,
  quantity,
}: {
  className?: string;
  quantity?: number;
}) {
  return (
    <div className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-monkya-cream/15 text-monkya-cream transition-colors hover:border-monkya-yellow/50 hover:text-monkya-yellow active:scale-[0.98]">
      <ShoppingCartIcon className={clsx("h-4 w-4", className)} />

      {quantity ? (
        <span className="absolute -right-1.5 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-md bg-monkya-yellow px-1 text-[11px] font-bold text-monkya-dark">
          {quantity}
        </span>
      ) : null}
    </div>
  );
}

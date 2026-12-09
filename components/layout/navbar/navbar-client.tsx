"use client";

import { ReactNode } from "react";

export default function NavbarClient({ children }: { children: ReactNode }) {
  return (
    <header className="sticky top-0 z-40 border-b border-monkya-cream/10 bg-monkya-canvas/90 backdrop-blur-md">
      {children}
      <div
        aria-hidden
        className="monkya-scroll-rail h-[2px] w-full bg-monkya-yellow"
      />
    </header>
  );
}

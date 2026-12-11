"use client";

import { Garland } from "components/navidad/garland";
import { getSeason } from "lib/season";
import { usePathname } from "next/navigation";
import { ReactNode } from "react";

export default function NavbarClient({ children }: { children: ReactNode }) {
  // En el diseñador la guirnalda taparía su barra de herramientas
  const showGarland =
    getSeason() === "navidad" && !usePathname().startsWith("/ai-designer");

  return (
    <header className="sticky top-0 z-40 border-b border-monkya-cream/10 bg-monkya-canvas/90 backdrop-blur-md">
      {children}
      <div
        aria-hidden
        className="monkya-scroll-rail h-[2px] w-full bg-monkya-yellow"
      />
      {showGarland && (
        <div className="pointer-events-none absolute inset-x-0 top-full">
          <Garland />
        </div>
      )}
    </header>
  );
}

"use client";

import { AIDesignButton } from "components/ai-design/ai-button";
import CartModal from "components/cart/modal";
import Image from "next/image";
import { getSeason } from "lib/season";
import Link from "next/link";
import { MobileMenu } from "./mobile-menu";
import NavbarClient from "./navbar-client";
import { NavigationLinks } from "./navigation-links";

export function Navbar() {
  const navidad = getSeason() === "navidad";

  return (
    <NavbarClient>
      <nav
        aria-label="Navegación principal"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 md:h-[72px] lg:px-8"
      >
        {/* Marca */}
        <Link
          href="/"
          className="flex items-center gap-2.5 shrink-0 group"
          aria-label="Monkya · Ir a inicio"
        >
          <Image
            src={navidad ? "/navidad/mono-gorro.webp" : "/brand/logo.png"}
            alt=""
            width={36}
            height={36}
            className="h-8 w-8 object-contain transition-transform duration-200 group-hover:scale-105 md:h-9 md:w-9"
            priority
          />
          <span className="font-display text-base font-bold uppercase tracking-[0.24em] text-monkya-cream md:text-lg">
            MONKYA
          </span>
        </Link>

        {/* Links de navegación en una sola línea (desktop) */}
        <div className="hidden md:flex">
          <NavigationLinks />
        </div>

        {/* Acciones */}
        <div className="flex items-center gap-2.5">
          <AIDesignButton />
          <CartModal />
          <div className="md:hidden">
            <MobileMenu />
          </div>
        </div>
      </nav>
    </NavbarClient>
  );
}

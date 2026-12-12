"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { getSeason } from "lib/season";
import { cn } from "utils/cn";

export interface NavLink {
  title: string;
  path: string;
  ariaLabel?: string;
}

export const navLinks: NavLink[] = [
  { title: "Historia", path: "/", ariaLabel: "Ir a la historia de Monkya" },
  // En temporada (1 de diciembre al 6 de enero, ver lib/season) la colección de Navidad
  // toma el lugar de la tienda en el menú. /store sigue funcionando y /navidad la enlaza.
  getSeason() === "navidad"
    ? {
        title: "Navidad",
        path: "/navidad",
        ariaLabel: "Ver la colección Navidad 2026",
      }
    : { title: "Tienda", path: "/store", ariaLabel: "Ir a la tienda" },
  {
    title: "Colecciones",
    path: "/colecciones",
    ariaLabel: "Polos para vibecoders, startups, hackathons y rumores de la semana",
  },
  {
    title: "Empresas",
    path: "/empresas",
    ariaLabel: "Polos para tu equipo o empresa, con tu logo",
  },
  {
    title: "Telas",
    path: "/telas",
    ariaLabel: "Conocer nuestras telas: hilo 20/1, 24/1, 50/1 y algodón pima",
  },
  { title: "Comunidad", path: "/comunidad", ariaLabel: "Ver comunidad Monkya" },
];

interface NavigationLinksProps {
  className?: string;
  linkClassName?: string;
}

export function NavigationLinks({
  className,
  linkClassName,
}: NavigationLinksProps) {
  const pathname = usePathname();

  return (
    <ul
      className={cn("flex items-center gap-7 text-sm font-medium", className)}
    >
      {navLinks.map((link) => {
        const isActive =
          link.path === "/"
            ? pathname === "/"
            : pathname === link.path || pathname.startsWith(`${link.path}/`);

        return (
          <li key={link.path} className="relative flex items-center">
            <Link
              href={link.path}
              prefetch={true}
              aria-current={isActive ? "page" : undefined}
              aria-label={link.ariaLabel}
              className={cn(
                "relative py-1 transition-colors duration-150 whitespace-nowrap",
                isActive
                  ? "text-monkya-yellow"
                  : "text-monkya-cream/75 hover:text-monkya-cream",
                linkClassName,
              )}
            >
              {link.title}
              <span
                aria-hidden
                className={cn(
                  "absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-monkya-yellow transition-transform duration-200 ease-out",
                  isActive ? "scale-x-100" : "scale-x-0",
                )}
              />
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

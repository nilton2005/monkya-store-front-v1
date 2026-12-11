"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "utils/cn";

export interface NavLink {
  title: string;
  path: string;
  ariaLabel?: string;
}

export const navLinks: NavLink[] = [
  { title: "Historia", path: "/", ariaLabel: "Ir a la historia de Monkya" },
  { title: "Tienda", path: "/store", ariaLabel: "Ir a la tienda" },
  {
    title: "Algodón Pima",
    path: "/pima",
    ariaLabel: "Conocer sobre nuestro algodón Pima peruano",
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

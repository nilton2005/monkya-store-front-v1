"use client";

import { Dialog, Transition } from "@headlessui/react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Fragment, useEffect, useState } from "react";
import { cn } from "utils/cn";
import { navLinks, NavLink } from "./navigation-links";

export function MobileMenu() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        aria-label="Abrir menú móvil"
        className="flex h-10 w-10 items-center justify-center rounded-xl border border-monkya-cream/15 text-monkya-cream transition-colors hover:border-monkya-yellow/50 hover:text-monkya-yellow"
      >
        <Bars3Icon className="h-5 w-5" />
      </button>

      <Transition show={isOpen}>
        <Dialog onClose={() => setIsOpen(false)} className="relative z-50">
          <Transition.Child
            as={Fragment}
            enter="transition-opacity ease-out duration-200"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="transition-opacity ease-in duration-150"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div
              className="fixed inset-0 bg-black/70 backdrop-blur-xs"
              aria-hidden="true"
            />
          </Transition.Child>

          <Transition.Child
            as={Fragment}
            enter="transition-transform ease-out duration-250"
            enterFrom="-translate-x-full"
            enterTo="translate-x-0"
            leave="transition-transform ease-in duration-200"
            leaveFrom="translate-x-0"
            leaveTo="-translate-x-full"
          >
            <Dialog.Panel className="fixed inset-y-0 left-0 flex h-full w-full max-w-xs flex-col border-r border-monkya-cream/10 bg-monkya-canvas p-6 text-monkya-cream">
              <div className="mb-8 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <Image
                    src="/brand/logo.png"
                    alt=""
                    width={32}
                    height={32}
                    className="h-8 w-8 object-contain"
                  />
                  <span className="font-display text-base font-bold uppercase tracking-[0.24em]">
                    MONKYA
                  </span>
                </div>
                <button
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-monkya-cream/15 text-monkya-cream transition-colors hover:border-monkya-yellow/50"
                  onClick={() => setIsOpen(false)}
                  aria-label="Cerrar menú móvil"
                >
                  <XMarkIcon className="h-5 w-5" />
                </button>
              </div>

              <ul className="flex flex-col divide-y divide-monkya-cream/10">
                {navLinks.map((link: NavLink) => {
                  const isActive =
                    link.path === "/"
                      ? pathname === "/"
                      : pathname === link.path ||
                        pathname.startsWith(`${link.path}/`);
                  return (
                    <li key={link.path}>
                      <Link
                        href={link.path}
                        prefetch={true}
                        onClick={() => setIsOpen(false)}
                        aria-label={link.ariaLabel}
                        className={cn(
                          "block py-3.5 text-lg font-medium transition-colors",
                          isActive
                            ? "text-monkya-yellow"
                            : "text-monkya-cream/80 hover:text-monkya-cream",
                        )}
                      >
                        {link.title}
                      </Link>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-auto border-t border-monkya-cream/10 pt-6">
                <a
                  href="https://wa.me/51930913160?text=Hola%20Monkya%2C%20quiero%20pedir%20mi%20muestra%20gratis"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center rounded-xl border border-monkya-yellow/40 bg-monkya-yellow/10 px-4 py-3 text-sm font-semibold text-monkya-yellow transition-colors hover:bg-monkya-yellow hover:text-monkya-dark"
                >
                  Pide tu muestra gratis
                </a>
              </div>
            </Dialog.Panel>
          </Transition.Child>
        </Dialog>
      </Transition>
    </>
  );
}

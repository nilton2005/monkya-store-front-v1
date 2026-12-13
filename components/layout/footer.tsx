import { ArrowUpRight, Lock, MapPin, MessageCircle } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { navLinks } from "./navbar/navigation-links";

const startupLinks = [
  { label: "Pack Onboarding", href: "/#equipos" },
  { label: "Pack Eventos", href: "/#equipos" },
  { label: "Pack Inversionistas", href: "/#equipos" },
  { label: "Preguntas frecuentes", href: "/#faq" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-monkya-cream/10 bg-monkya-canvas text-monkya-cream/75">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Marca */}
          <div className="space-y-4 lg:col-span-5">
            <Link
              href="/"
              className="inline-flex items-center gap-3 group"
              aria-label="Monkya · Ir a inicio"
            >
              <Image
                src="/brand/logo.png"
                alt=""
                width={40}
                height={40}
                className="h-10 w-10 object-contain"
              />
              <span className="font-display text-lg font-bold uppercase tracking-[0.26em] text-monkya-cream">
                MONKYA
              </span>
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-monkya-cream/65">
              Merch premium para startups que ya dejaron de improvisar. Diseño
              asistido por IA y producción en algodón 100 % hilo 20/1.
            </p>
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-monkya-cream/45">
              Etiqueta de origen tejida en cada prenda
            </p>
          </div>

          {/* Explorar */}
          <div className="space-y-4 lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-monkya-cream/50">
              Explorar
            </h3>
            <ul className="space-y-2.5 text-sm">
              {navLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    href={link.path}
                    className="transition-colors hover:text-monkya-yellow"
                  >
                    {link.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/ai-designer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-monkya-yellow"
                  aria-label="Diseñador IA (bloqueado)"
                >
                  <Lock className="h-3.5 w-3.5" aria-hidden />
                  Diseñador IA
                </Link>
              </li>
            </ul>
          </div>

          {/* Para equipos */}
          <div className="space-y-4 lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-monkya-cream/50">
              Para equipos
            </h3>
            <ul className="space-y-2.5 text-sm">
              {startupLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-monkya-yellow"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacto */}
          <div className="space-y-4 lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-monkya-cream/50">
              Contacto directo
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href="https://wa.me/51930913160?text=Hola%20Monkya%2C%20quiero%20pedir%20mi%20muestra%20gratis"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-medium text-monkya-cream transition-colors hover:text-monkya-yellow"
                >
                  <MessageCircle className="h-4 w-4 text-monkya-yellow" />
                  +51 930 913 160
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
                </a>
              </li>
              <li className="text-monkya-cream/65">www.monkya.com</li>
              <li className="flex items-start gap-2 text-monkya-cream/65">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-monkya-yellow/80" />
                <span>Arequipa, Perú · Comunidad tech en Perú y Chile</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-monkya-cream/10 pt-8 text-xs text-monkya-cream/45 sm:flex-row sm:items-center">
          <p>&copy; {currentYear} Monkya. Todos los derechos reservados.</p>
          <p>Algodón 100 % hilo 20/1 · Producción bajo control por lote</p>
        </div>
      </div>
    </footer>
  );
}

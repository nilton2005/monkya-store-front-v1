"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { navLinks } from "./navbar/navigation-links";
import {
  Facebook,
  Instagram,
  Youtube,
  Mail,
  Phone,
  MapPin,
  FileText,
  Shield,
  BookOpen,
  Truck,
} from "lucide-react";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.25, 0.25, 0, 1] as const,
    },
  },
};

// Legal links required for Peruvian e-commerce
const legalLinks = [
  { title: "Términos y Condiciones", path: "/terminos", icon: FileText },
  { title: "Política de Privacidad", path: "/privacidad", icon: Shield },
  { title: "Política de Devoluciones", path: "/devoluciones", icon: Truck },
  { title: "Libro de Reclamaciones", path: "/libro-reclamaciones", icon: BookOpen },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <motion.footer
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      className="relative w-full bg-gradient-to-b from-[#1a1810] to-[#0d0c08] text-slate-300"
    >
      {/* Decorative top border with Monkya yellow accent */}
      <div className="h-1 w-full bg-gradient-to-r from-transparent via-[--color-monkya-yellow] to-transparent opacity-60" />

      <div className="mx-auto max-w-7xl px-6 py-16 md:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-3 lg:grid-cols-4">
          {/* Brand Column */}
          <motion.div variants={itemVariants} className="space-y-4">
            <Link
              href="/"
              className="flex items-center gap-3 group"
              aria-label="Monkya - Ir a inicio"
            >
              <div className="relative h-12 w-auto overflow-hidden rounded-lg bg-gradient-to-br from-[--color-monkya-yellow]/20 to-transparent p-2 transition-all duration-300 group-hover:from-[--color-monkya-yellow]/30">
                <Image
                  src="/bannerMonkya.webp"
                  alt="Monkya Logo"
                  width={120}
                  height={48}
                  className="h-8 w-auto object-contain"
                />
              </div>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed">
              Diseños únicos generados con Inteligencia Artificial. Viste tu
              creatividad.
            </p>
          </motion.div>

          {/* Navigation Links Column */}
          <motion.div variants={itemVariants} className="space-y-4">
            <h3 className="font-semibold text-[--color-monkya-yellow] uppercase tracking-wider text-sm">
              Navegación
            </h3>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    href={link.path}
                    className="text-sm text-slate-400 transition-all duration-200 hover:text-[--color-monkya-yellow] hover:pl-2 inline-block"
                    aria-label={link.ariaLabel}
                  >
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Column */}
          <motion.div variants={itemVariants} className="space-y-4">
            <h3 className="font-semibold text-[--color-monkya-yellow] uppercase tracking-wider text-sm">
              Contacto
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="mailto:contacto@monkya.pe"
                  className="flex items-center gap-2 text-sm text-slate-400 transition-all duration-200 hover:text-[--color-monkya-yellow]"
                >
                  <Mail size={16} />
                  contacto@monkya.pe
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/51930913160"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-slate-400 transition-all duration-200 hover:text-[--color-monkya-yellow]"
                >
                  <Phone size={16} />
                  +51 930 913 160
                </a>
              </li>
              <li>
                <span className="flex items-start gap-2 text-sm text-slate-400">
                  <MapPin size={16} className="mt-0.5 flex-shrink-0" />
                  Lima, Perú
                </span>
              </li>
            </ul>
          </motion.div>

          {/* Legal Links Column */}
          <motion.div variants={itemVariants} className="space-y-4">
            <h3 className="font-semibold text-[--color-monkya-yellow] uppercase tracking-wider text-sm">
              Legal
            </h3>
            <ul className="space-y-3">
              {legalLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    href={link.path}
                    className="flex items-center gap-2 text-sm text-slate-400 transition-all duration-200 hover:text-[--color-monkya-yellow]"
                  >
                    <link.icon size={14} />
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Social Links Row */}
        <motion.div variants={itemVariants} className="mt-8 pt-8 border-t border-slate-800">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <span className="text-sm text-slate-500">Síguenos:</span>
              <div className="flex gap-3">
                <a
                  href="https://www.facebook.com/MonkyaStore/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-800/50 text-slate-400 transition-all duration-200 hover:bg-[--color-monkya-yellow] hover:text-[--color-monkya-dark] hover:scale-110"
                >
                  <Facebook size={18} />
                </a>
                <a
                  href="https://instagram.com/monkya"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-800/50 text-slate-400 transition-all duration-200 hover:bg-[--color-monkya-yellow] hover:text-[--color-monkya-dark] hover:scale-110"
                >
                  <Instagram size={18} />
                </a>
                <a
                  href="https://youtube.com/@monkya"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                  className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-800/50 text-slate-400 transition-all duration-200 hover:bg-[--color-monkya-yellow] hover:text-[--color-monkya-dark] hover:scale-110"
                >
                  <Youtube size={18} />
                </a>
              </div>
            </div>

            {/* Payment methods info */}
            <div className="flex items-center gap-2 text-sm text-slate-500">
              <span>Pagos seguros via WhatsApp</span>
              <svg className="h-5 w-5 text-green-500" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
            </div>
          </div>
        </motion.div>

        {/* Bottom Bar */}
        <motion.div
          variants={itemVariants}
          className="mt-8 border-t border-slate-800 pt-8"
        >
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <p className="text-sm text-slate-500">
              &copy; {currentYear} Monkya. Todos los derechos reservados.
            </p>
            <p className="text-xs text-slate-600">
              Diseñado con IA en Lima, Perú
            </p>
          </div>
        </motion.div>
      </div>
    </motion.footer>
  );
}

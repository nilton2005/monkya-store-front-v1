"use client";

import { communityPhotos } from "lib/community-data";
import { ChevronLeft, ChevronRight, MessageCircle, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const ECOSYSTEM_EVENTS = [
  {
    src: "/brand/google-io.jpg",
    title: "Google I/O Extended Arequipa",
    subtitle: "GDG Arequipa · Tecsup",
    alt: "Asistentes y organizadores en Google I/O Extended Arequipa con GDG Arequipa en Tecsup",
  },
  {
    src: "/brand/evento-1.jpg",
    title: "Build with AI · Arequipa",
    subtitle: "Merch oficial para el equipo organizador",
    alt: "Equipo de Build with AI Arequipa usando polos Monkya",
  },
  {
    src: "/brand/evento-2.jpg",
    title: "Vibe Coding XR · Tecsup",
    subtitle: "Comunidad tech en vivo",
    alt: "Charla Vibe Coding XR en Tecsup junto a la comunidad tech",
  },
];

export default function ComunidadPage() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const openPhoto = (index: number) => {
    setSelectedIndex(index);
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  };

  // Fallback de light-dismiss por coordenadas donde <dialog closedby="any"> aún no existe (modern-web-guidance: dialog)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;

    let pressedOutside = false;
    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    const onDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
    };

    dialog.addEventListener("pointerdown", onDown);
    dialog.addEventListener("pointerup", onUp);
    return () => {
      dialog.removeEventListener("pointerdown", onDown);
      dialog.removeEventListener("pointerup", onUp);
    };
  }, []);

  // Navegación por flechas del teclado mientras el modal está abierto
  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        setSelectedIndex(
          (prev) =>
            ((prev ?? 0) - 1 + communityPhotos.length) % communityPhotos.length,
        );
      } else if (e.key === "ArrowRight") {
        setSelectedIndex((prev) => ((prev ?? 0) + 1) % communityPhotos.length);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedIndex]);

  const currentPhoto =
    selectedIndex !== null ? communityPhotos[selectedIndex] : undefined;

  return (
    <div className="min-h-[80dvh] bg-monkya-canvas text-monkya-cream">
      {/* Cabecera */}
      <section className="mx-auto max-w-7xl px-4 pb-12 pt-10 sm:px-6 md:pb-16 md:pt-16 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-monkya-yellow">
            Ecosistema y comunidad
          </p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
            Personas reales, diseños Monkya
          </h1>
          <p className="mt-4 text-base leading-relaxed text-monkya-cream/70 sm:text-lg">
            No vendemos merch desde afuera: vestimos eventos oficiales de GDG
            Arequipa, hackathons y desarrolladores que llevan su propia idea
            puesta.
          </p>
        </div>
      </section>

      {/* Eventos tech */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <h2 className="mb-6 text-xl font-semibold text-monkya-cream">
          En eventos de la comunidad tech
        </h2>
        <div className="grid gap-6 md:grid-cols-3">
          {ECOSYSTEM_EVENTS.map((event) => (
            <figure
              key={event.src}
              className="overflow-hidden rounded-2xl border border-monkya-cream/10 bg-monkya-surface"
            >
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src={event.src}
                  alt={event.alt}
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="p-4">
                <p className="text-sm font-semibold text-monkya-cream">
                  {event.title}
                </p>
                <p className="mt-0.5 text-xs text-monkya-cream/60">
                  {event.subtitle}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Galería de comunidad */}
      <section className="border-t border-monkya-cream/10 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-2xl font-bold text-monkya-cream">
                Galería de creadores
              </h2>
              <p className="mt-1 text-sm text-monkya-cream/65">
                Desarrolladores y equipos luciendo sus polos y poleras Monkya.
              </p>
            </div>
            <a
              href="https://wa.me/51930913160?text=Hola%20Monkya%2C%20quiero%20compartir%20mi%20foto%20para%20la%20comunidad"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-monkya-yellow/40 bg-monkya-yellow/10 px-4 py-2.5 text-sm font-semibold text-monkya-yellow transition hover:bg-monkya-yellow hover:text-monkya-dark active:scale-[0.98]"
            >
              <MessageCircle className="h-4 w-4" />
              Enviar mi foto por WhatsApp
            </a>
          </div>

          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
            {communityPhotos.map((photo, index) => (
              <button
                key={photo.src}
                type="button"
                onClick={() => openPhoto(index)}
                className="group overflow-hidden rounded-2xl border border-monkya-cream/10 bg-monkya-surface text-left transition hover:border-monkya-yellow/50"
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(min-width: 1024px) 25vw, 50vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>
                <div className="p-3.5">
                  <p className="text-sm font-semibold text-monkya-cream">
                    {photo.name}
                  </p>
                  {photo.product && (
                    <p className="mt-0.5 text-xs text-monkya-yellow">
                      {photo.product}
                    </p>
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox nativo con <dialog> modal */}
      <dialog
        ref={dialogRef}
        {...({ closedby: "any" } as Record<string, string>)}
        aria-labelledby="community-lightbox-title"
        onClose={() => setSelectedIndex(null)}
        className="m-auto w-full max-w-3xl rounded-2xl border border-monkya-cream/15 bg-monkya-surface p-4 text-monkya-cream shadow-2xl open:block sm:p-6"
      >
        {currentPhoto && (
          <div>
            <div className="mb-4 flex items-center justify-between gap-4">
              <div>
                <h1
                  id="community-lightbox-title"
                  className="text-base font-semibold text-monkya-cream"
                >
                  {currentPhoto.name}
                </h1>
                {currentPhoto.product && (
                  <p className="text-xs text-monkya-yellow">
                    {currentPhoto.product}
                  </p>
                )}
              </div>
              <form method="dialog">
                <button
                  type="submit"
                  autoFocus
                  aria-label="Cerrar imagen"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-monkya-cream/15 text-monkya-cream transition hover:border-monkya-yellow hover:text-monkya-yellow"
                >
                  <X className="h-4 w-4" />
                </button>
              </form>
            </div>

            <div className="relative overflow-hidden rounded-xl bg-monkya-canvas">
              <Image
                src={currentPhoto.src}
                alt={currentPhoto.alt}
                width={1000}
                height={1200}
                className="mx-auto max-h-[72dvh] w-auto object-contain"
              />

              {communityPhotos.length > 1 && (
                <div className="pointer-events-none absolute inset-x-3 top-1/2 flex -translate-y-1/2 justify-between">
                  <button
                    type="button"
                    aria-label="Foto anterior"
                    onClick={() =>
                      setSelectedIndex(
                        ((selectedIndex ?? 0) - 1 + communityPhotos.length) %
                          communityPhotos.length,
                      )
                    }
                    className="pointer-events-auto flex h-10 w-10 items-center justify-center rounded-xl border border-monkya-cream/20 bg-monkya-canvas/85 text-monkya-cream transition hover:border-monkya-yellow hover:text-monkya-yellow"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Foto siguiente"
                    onClick={() =>
                      setSelectedIndex(
                        ((selectedIndex ?? 0) + 1) % communityPhotos.length,
                      )
                    }
                    className="pointer-events-auto flex h-10 w-10 items-center justify-center rounded-xl border border-monkya-cream/20 bg-monkya-canvas/85 text-monkya-cream transition hover:border-monkya-yellow hover:text-monkya-yellow"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}

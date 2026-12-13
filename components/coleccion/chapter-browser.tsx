"use client";

import { ChevronRight, RotateCcw } from "lucide-react";
import { type ReactNode, useEffect, useId, useRef, useState } from "react";
import { cn } from "utils/cn";

export interface ChapterPanel {
  slug: string;
  title: string;
  content: ReactNode;
}

interface ChapterBrowserProps {
  header: ReactNode;
  panels: ChapterPanel[];
  command: string;
  label: string;
  allLabel?: string;
  footer?: ReactNode;
}

export function ChapterBrowser({
  header,
  panels,
  command,
  label,
  allLabel = "Todas",
  footer,
}: ChapterBrowserProps) {
  // La lista de capítulos arranca oculta; el botón «>» la muestra
  const [open, setOpen] = useState(false);
  const navId = useId();
  const [activeSlug, setActiveSlug] = useState<string>("all");
  const [visibleSlug, setVisibleSlug] = useState<string>(panels[0]?.slug ?? "");

  const contentTopRef = useRef<HTMLDivElement>(null);
  const mobileScrollerRef = useRef<HTMLDivElement>(null);

  // Leer ?c=<slug> o #<slug> al montar para soportar enlaces directos
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const paramSlug = params.get("c");
    const hashSlug = window.location.hash.replace(/^#/, "");

    if (paramSlug && panels.some((p) => p.slug === paramSlug)) {
      setActiveSlug(paramSlug);
      setVisibleSlug(paramSlug);
      return;
    }

    if (hashSlug && panels.some((p) => p.slug === hashSlug)) {
      setVisibleSlug(hashSlug);
    }
  }, [panels]);

  // Scrollspy ligero en modo "Todas" sin listeners de scroll
  useEffect(() => {
    if (!open || activeSlug !== "all") return;
    const nodes = document.querySelectorAll<HTMLElement>("[data-chapter-slug]");
    if (!nodes.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const slug = entry.target.getAttribute("data-chapter-slug");
            if (slug) setVisibleSlug(slug);
          }
        }
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: 0 },
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [open, activeSlug, panels]);

  // Fallback IntersectionObserver para fades horizontales donde scroll(self inline) no exista
  useEffect(() => {
    const scroller = mobileScrollerRef.current;
    if (
      !scroller ||
      CSS.supports("animation-timeline", "scroll(self inline)")
    ) {
      return;
    }
    const first = scroller.firstElementChild;
    const last = scroller.lastElementChild;
    if (!first || !last) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, intersectionRatio } of entries) {
          scroller.classList.toggle(
            target === first ? "more-start" : "more-end",
            intersectionRatio < 1,
          );
        }
      },
      { root: scroller, threshold: 1, rootMargin: "1px" },
    );

    observer.observe(first);
    observer.observe(last);
    return () => observer.disconnect();
  }, [open, panels.length]);

  const selectFilter = (slug: string) => {
    const next = slug === activeSlug && slug !== "all" ? "all" : slug;
    setActiveSlug(next);
    if (next !== "all") {
      setVisibleSlug(next);
    } else if (panels[0]) {
      setVisibleSlug(panels[0].slug);
    }

    const url = new URL(window.location.href);
    url.hash = "";
    if (next === "all") {
      url.searchParams.delete("c");
    } else {
      url.searchParams.set("c", next);
    }
    window.history.replaceState(null, "", url.toString());

    const anchor = contentTopRef.current;
    if (anchor) {
      const rect = anchor.getBoundingClientRect();
      // Solo subir si el usuario ya había scrolleado debajo del inicio del catálogo
      if (rect.top < 84 || rect.top > window.innerHeight * 0.6) {
        const reduceMotion = window.matchMedia(
          "(prefers-reduced-motion: reduce)",
        ).matches;
        anchor.scrollIntoView({
          behavior: reduceMotion ? "auto" : "smooth",
          block: "start",
        });
      }
    }
  };

  const shownPanels =
    activeSlug === "all" ? panels : panels.filter((p) => p.slug === activeSlug);

  const activePanel =
    activeSlug !== "all"
      ? panels.find((p) => p.slug === activeSlug)
      : undefined;

  return (
    <div
      className={cn(
        open &&
          "lg:grid lg:grid-cols-[276px_minmax(0,1fr)] lg:gap-10 xl:grid-cols-[300px_minmax(0,1fr)] xl:gap-14",
      )}
    >
      {/* Terminal lateral fija tipo filtros (escritorio), solo con el botón «>» abierto */}
      {open && (
        <aside className="hidden lg:block lg:sticky lg:top-24 lg:self-start">
          <nav
            id={navId}
            aria-label={label}
            className="rounded-xl border border-monkya-cream/10 bg-monkya-surface p-4 font-mono text-xs"
          >
            <div className="flex items-center justify-between gap-2 border-b border-monkya-cream/10 pb-3">
              <p className="truncate text-monkya-cream/55">{command}</p>
              {activeSlug !== "all" && (
                <button
                  type="button"
                  onClick={() => selectFilter("all")}
                  className="inline-flex shrink-0 items-center gap-1 text-[11px] text-monkya-yellow hover:underline"
                >
                  <RotateCcw className="h-3 w-3" />
                  Reset
                </button>
              )}
            </div>

            <ul className="mt-3 space-y-1">
              <li>
                <button
                  type="button"
                  aria-pressed={activeSlug === "all"}
                  onClick={() => selectFilter("all")}
                  className={cn(
                    "flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left transition-colors",
                    activeSlug === "all"
                      ? "bg-monkya-yellow/12 text-monkya-yellow"
                      : "text-monkya-cream/70 hover:bg-monkya-cream/5 hover:text-monkya-cream",
                  )}
                >
                  <span className="flex items-center gap-2.5 font-medium">
                    <span className="text-monkya-yellow">00</span>
                    <span>{allLabel}</span>
                  </span>
                </button>
              </li>

              {panels.map((p, i) => {
                const isSelected = activeSlug === p.slug;
                const isInView = activeSlug === "all" && visibleSlug === p.slug;
                return (
                  <li key={p.slug}>
                    <button
                      type="button"
                      aria-pressed={isSelected}
                      aria-current={isInView ? "true" : undefined}
                      onClick={() => selectFilter(p.slug)}
                      className={cn(
                        "group flex w-full items-start gap-2 rounded-lg px-2.5 py-2 text-left transition-colors",
                        isSelected
                          ? "bg-monkya-yellow/15 text-monkya-yellow"
                          : isInView
                            ? "bg-monkya-cream/[0.04] text-monkya-cream"
                            : "text-monkya-cream/70 hover:bg-monkya-cream/5 hover:text-monkya-cream",
                      )}
                    >
                      <span className="flex min-w-0 items-start gap-2.5">
                        <span
                          className={cn(
                            "shrink-0 tabular-nums",
                            isSelected || isInView
                              ? "text-monkya-yellow"
                              : "text-monkya-yellow/75 group-hover:text-monkya-yellow",
                          )}
                        >
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="min-w-0 font-sans text-sm font-medium leading-snug">
                          {p.title}
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>
        </aside>
      )}

      {/* Columna principal: botón, cabecera, filtros móviles y capítulos */}
      <div className="min-w-0">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={navId}
          onClick={() => setOpen((v) => !v)}
          className="mb-5 inline-flex h-9 items-center gap-2 rounded-lg border border-monkya-cream/20 pl-2.5 pr-3 font-mono text-xs text-monkya-cream/75 transition-colors hover:border-monkya-yellow hover:text-monkya-yellow"
        >
          <ChevronRight
            aria-hidden
            className={cn("h-4 w-4 transition-transform", open && "rotate-180")}
          />
          {open ? "Ocultar" : label}
        </button>

        {header}

        {/* Barra compacta de filtros en móvil (< lg), solo con el botón «>» abierto */}
        {open && (
          <div className="mt-6 lg:hidden">
            <p className="mb-2 font-mono text-xs text-monkya-cream/50">
              {command}
            </p>
            <div
              ref={mobileScrollerRef}
              role="group"
              aria-label={label}
              tabIndex={0}
              className="monkya-hscroll-fade flex gap-2 overflow-x-auto pb-1 font-mono text-xs"
            >
              <button
                type="button"
                aria-pressed={activeSlug === "all"}
                onClick={() => selectFilter("all")}
                className={cn(
                  "shrink-0 rounded-lg px-3 py-2 transition-colors whitespace-nowrap",
                  activeSlug === "all"
                    ? "bg-monkya-yellow font-semibold text-monkya-dark"
                    : "border border-monkya-cream/15 bg-monkya-surface text-monkya-cream/75 hover:border-monkya-yellow/50",
                )}
              >
                00 {allLabel}
              </button>
              {panels.map((p, i) => {
                const isSelected = activeSlug === p.slug;
                return (
                  <button
                    key={p.slug}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => selectFilter(p.slug)}
                    className={cn(
                      "shrink-0 rounded-lg px-3 py-2 transition-colors whitespace-nowrap",
                      isSelected
                        ? "bg-monkya-yellow font-semibold text-monkya-dark"
                        : "border border-monkya-cream/15 bg-monkya-surface text-monkya-cream/75 hover:border-monkya-yellow/50",
                    )}
                  >
                    {String(i + 1).padStart(2, "0")} {p.title}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Ancla visible en desktop y móvil para volver al inicio de las prendas al cambiar filtro */}
        <div ref={contentTopRef} className="scroll-mt-24" />

        {activePanel && (
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-monkya-cream/10 bg-monkya-surface/70 px-4 py-2.5 font-mono text-xs">
            <span className="text-monkya-cream/80">
              Filtro activo:{" "}
              <strong className="text-monkya-yellow">
                {activePanel.title}
              </strong>
            </span>
            <button
              type="button"
              onClick={() => selectFilter("all")}
              className="inline-flex items-center gap-1.5 text-monkya-cream/70 transition-colors hover:text-monkya-yellow"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Ver todas
            </button>
          </div>
        )}

        <div>
          {shownPanels.map((panel) => (
            <div
              key={panel.slug}
              data-chapter-slug={panel.slug}
              className={cn(
                activeSlug !== "all" &&
                  "[&>section]:mt-8 [&>section]:border-t-0 [&>section]:pt-0",
              )}
            >
              {panel.content}
            </div>
          ))}
        </div>

        {footer}
      </div>
    </div>
  );
}

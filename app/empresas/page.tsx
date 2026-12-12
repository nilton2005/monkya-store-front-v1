import {
  EMPRESA_CONCEPTS,
  EMPRESA_TEAM_GROUPS,
  EMPRESAS_WHATSAPP,
  type BackLine,
  type EmpresaConcept,
} from "lib/empresas";
import {
  NAVIDAD_DESIGNS,
  type NavidadDesign,
} from "lib/local-data/simple-products";
import { getProducts } from "lib/local-shopify";
import { isNavidadProduct } from "lib/navidad";
import { getSeason, NAVIDAD, navidadPedidosAbiertos } from "lib/season";
import type { Product } from "lib/shopify/types";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
import { cn } from "utils/cn";

export const metadata: Metadata = {
  title: "Empresas: polos para tu equipo, con tu logo",
  description:
    "Polos negros de algodón con el logo de tu empresa adelante y un mensaje atrás. Te mandamos el boceto antes de producir y cotizamos por WhatsApp.",
  alternates: { canonical: "/empresas" },
};

type Item = { design: NavidadDesign; product: Product };

const STEPS = [
  {
    title: "Nos escribes",
    text: "Cuántos polos, para qué los quieres y para cuándo.",
  },
  {
    title: "Mandas tu logo",
    text: "De preferencia en PNG con fondo transparente. Solo lo usamos con tu permiso.",
  },
  {
    title: "Apruebas el boceto",
    text: "Con los datos reales de tu equipo: nombres, cifras, áreas. Nada se imprime sin tu visto bueno por escrito.",
  },
  {
    title: "Adelanto y tallas",
    text: "Un adelanto del 50% y la lista con la talla de cada persona.",
  },
  {
    title: "Producción",
    text: "De 3 a 5 días hábiles desde que tenemos todo.",
  },
];

export default async function EmpresasPage() {
  const products = (await getProducts({})).filter(isNavidadProduct);
  const byHandle = new Map(products.map((p) => [p.handle, p]));
  const teamGroups = EMPRESA_TEAM_GROUPS.map((g) => ({
    note: g.note,
    items: g.designs.flatMap((n): Item[] => {
      const design = NAVIDAD_DESIGNS.find((d) => d.n === n);
      const product = design?.image && byHandle.get(design.handle);
      return design && product ? [{ design, product }] : [];
    }),
  })).filter((g) => g.items.length > 0);

  const navidad = getSeason() === "navidad";
  const abiertos = navidadPedidosAbiertos();

  return (
    <main className="mx-auto max-w-6xl px-4 pb-24 pt-10 sm:px-6 md:pt-16 lg:px-8">
      <header className="max-w-3xl">
        <p className="font-mono text-sm text-monkya-yellow">
          &gt; monkya · empresas
        </p>
        <h1 className="mt-4 text-4xl font-bold leading-[1.05] tracking-tight text-monkya-cream sm:text-6xl">
          Polos para tu equipo, con tu logo.
        </h1>
        <p className="mt-6 text-base leading-relaxed text-monkya-cream/75 sm:text-lg">
          Tu logo adelante y, atrás, un mensaje que tu equipo sí va a querer
          usar fuera de la oficina. Polos negros de algodón. Te mandamos el
          boceto antes de producir y cotizamos según la cantidad.
        </p>
        {navidad && (
          <p className="mt-3 text-sm text-monkya-cream/60">
            {abiertos
              ? `Para entregar antes del 24, la lista de tallas y el adelanto tienen que llegar hasta el ${NAVIDAD.pedidosHastaTexto}.`
              : "Los pedidos con entrega antes del 24 ya cerraron. Para enero, escríbenos y lo coordinamos."}
          </p>
        )}
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
          <WhatsAppButton />
          <a
            href="#conceptos"
            className="text-sm font-semibold text-monkya-cream/75 underline-offset-4 hover:text-monkya-cream hover:underline"
          >
            Ver ideas para tu empresa
          </a>
        </div>
        <p className="mt-8 text-sm text-monkya-cream/55">
          Ya lo hicimos: más de 80 polos de algodón para los eventos de Google
          Developer Group Arequipa en 2026.
        </p>
      </header>

      {teamGroups.length > 0 && (
        <section
          aria-labelledby="equipo"
          className="mt-24 border-t border-monkya-cream/10 pt-14"
        >
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-monkya-cream/50">
            Sin logo · listos para pedir
          </p>
          <h2
            id="equipo"
            className="mt-3 text-3xl font-bold text-monkya-cream sm:text-4xl"
          >
            Polos que se piden en equipo
          </h2>
          <p className="mt-3 max-w-2xl leading-relaxed text-monkya-cream/70">
            De la colección Navidad. Cada polo lleva una parte; la broma se
            entiende cuando el equipo sale junto en la foto.
          </p>

          <div className="mt-10 grid gap-x-8 gap-y-14 md:grid-cols-2">
            {teamGroups.map((g) => (
              <div
                key={g.items.map((i) => i.design.n).join("-")}
                className={cn(g.items.length >= 4 && "md:col-span-2")}
              >
                <ul
                  className={cn(
                    "grid gap-3",
                    g.items.length >= 4
                      ? "grid-cols-2 sm:grid-cols-4"
                      : "grid-cols-2",
                  )}
                >
                  {g.items.map((item) => (
                    <li key={item.design.n}>
                      <TeamCard item={item} />
                    </li>
                  ))}
                </ul>
                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-monkya-cream/70">
                  {g.note}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      <section
        id="conceptos"
        aria-labelledby="conceptos-title"
        className="mt-24 scroll-mt-24 border-t border-monkya-cream/10 pt-14"
      >
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-monkya-cream/50">
          Con el logo de tu empresa
        </p>
        <h2
          id="conceptos-title"
          className="mt-3 text-3xl font-bold text-monkya-cream sm:text-4xl"
        >
          Ideas para tu equipo y tus clientes
        </h2>
        <p className="mt-3 max-w-2xl leading-relaxed text-monkya-cream/70">
          Así se lee el mensaje de cada polo. Los nombres y las cifras son de
          ejemplo: van los de tu equipo. Si quieres otra frase, la escribimos
          contigo.
        </p>

        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {EMPRESA_CONCEPTS.map((c) => (
            <li key={c.n}>
              <ConceptCard concept={c} />
            </li>
          ))}
        </ul>
      </section>

      <section
        aria-labelledby="pasos"
        className="mt-24 border-t border-monkya-cream/10 pt-14"
      >
        <h2
          id="pasos"
          className="text-3xl font-bold text-monkya-cream sm:text-4xl"
        >
          Cómo se pide
        </h2>
        <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
          {STEPS.map((s, i) => (
            <li key={s.title}>
              <p className="font-mono text-sm text-monkya-yellow">
                {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-2 font-semibold text-monkya-cream">
                {s.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-monkya-cream/65">
                {s.text}
              </p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-28 border-t border-monkya-cream/10 pt-14">
        <h2 className="text-3xl font-bold text-monkya-cream sm:text-4xl">
          ¿Cuántos son en tu equipo?
        </h2>
        <p className="mt-3 max-w-xl text-monkya-cream/75">
          Escríbenos con la cantidad y la idea que más te gustó. Te respondemos
          con el boceto y la cotización.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
          <WhatsAppButton />
          <Link
            href="/navidad"
            className="text-sm font-semibold text-monkya-cream/75 underline-offset-4 hover:text-monkya-cream hover:underline"
          >
            Ver la colección Navidad
          </Link>
        </div>
      </section>
    </main>
  );
}

function WhatsAppButton() {
  return (
    <a
      href={EMPRESAS_WHATSAPP}
      target="_blank"
      rel="noopener noreferrer"
      className="rounded-lg bg-monkya-cream px-5 py-3 text-sm font-semibold text-monkya-dark transition-colors hover:bg-white"
    >
      Cotizar por WhatsApp
    </a>
  );
}

function TeamCard({ item }: { item: Item }) {
  return (
    <Link href={`/product/${item.product.handle}`} className="group block">
      <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-monkya-surface">
        <Image
          src={item.design.image!}
          alt={`Polo negro: ${item.design.title}`}
          fill
          sizes="(min-width: 1024px) 260px, (min-width: 640px) 25vw, 46vw"
          className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>
      <p className="mt-3 line-clamp-2 text-sm font-medium leading-snug text-monkya-cream group-hover:text-monkya-yellow">
        {item.design.title}
      </p>
    </Link>
  );
}

function ConceptCard({ concept: c }: { concept: EmpresaConcept }) {
  return (
    <article className="flex h-full flex-col rounded-xl border border-monkya-cream/10 bg-monkya-surface p-5">
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="font-semibold text-monkya-cream">{c.title}</h3>
        <span className="shrink-0 font-mono text-[11px] uppercase tracking-[0.15em] text-monkya-cream/40">
          {c.backs.length > 1 ? `${c.backs.length} polos` : "1 polo"}
        </span>
      </div>
      <p className="mt-1 text-sm text-monkya-cream/60">{c.use}</p>

      {/* La espalda, como se imprimiría sobre el polo negro */}
      <div className="mt-5 flex flex-1 flex-col justify-center gap-3 rounded-lg bg-[#111111] p-4">
        {c.backs.map((lines, i) => (
          <div
            key={i}
            className={cn(
              "space-y-0.5 text-[13px] leading-snug",
              c.mono ? "font-mono" : "font-bold",
              i > 0 && "border-t border-white/10 pt-3",
            )}
          >
            {lines.map((line) => (
              <Line key={line.text} line={line} />
            ))}
          </div>
        ))}
      </div>

      <p className="mt-3 font-mono text-[11px] text-monkya-cream/45">
        {c.frontOnly
          ? "adelante: tu logo y, debajo, el mensaje"
          : c.logoFront
            ? "adelante: tu logo · atrás: el mensaje"
            : "atrás: el mensaje · el logo va adelante, si quieres"}
      </p>
    </article>
  );
}

function Line({ line }: { line: BackLine }) {
  const color = line.muted ? "text-[#BEBEBE]" : "text-white";
  const at = line.accent ? line.text.lastIndexOf(line.accent) : -1;
  const parts =
    at < 0
      ? [line.text]
      : [
          line.text.slice(0, at),
          line.accent!,
          line.text.slice(at + line.accent!.length),
        ];
  return (
    <p className={cn(color, line.lead && "text-[15px]")}>
      {parts.map((part, i) => (
        <Fragment key={i}>
          {i === 1 ? <span className="text-[#F7B500]">{part}</span> : part}
        </Fragment>
      ))}
    </p>
  );
}

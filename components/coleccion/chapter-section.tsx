import Price from "components/price";
import type { Item, ResolvedChapter } from "lib/capitulos";
import Image from "next/image";
import Link from "next/link";
import { cn } from "utils/cn";

// Un capítulo de /navidad o /colecciones: polo protagonista con su título y su escena,
// y debajo los demás polos del capítulo. Un diseño sin foto se muestra como texto
// («foto en camino»), solo fuera de producción.

export function ChapterNav({
  chapters,
  command,
  label,
}: {
  chapters: ResolvedChapter[];
  command: string;
  label: string;
}) {
  return (
    <nav
      aria-label={label}
      className="mt-12 max-w-3xl rounded-lg border border-monkya-cream/10 bg-monkya-surface p-4 font-mono text-sm sm:p-5"
    >
      <p aria-hidden className="text-monkya-cream/45">
        {command}
      </p>
      <ol className="mt-3 space-y-1.5">
        {chapters.map((c, i) => (
          <li key={c.slug}>
            <a href={`#${c.slug}`} className="group flex flex-wrap gap-x-3 rounded py-0.5">
              <span className="text-monkya-yellow">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="text-monkya-cream group-hover:underline group-hover:underline-offset-4">
                {c.title}
              </span>
              <span className="text-monkya-cream/45">{c.time}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function ChapterSection({
  chapter: c,
  index,
  restLabel = "También en esta escena",
  className,
}: {
  chapter: ResolvedChapter;
  index: number;
  restLabel?: string;
  className?: string;
}) {
  const flip = index % 2 === 1;
  const hero = c.heroItem;
  return (
    <section
      id={c.slug}
      tabIndex={-1}
      aria-labelledby={`${c.slug}-title`}
      className={cn(
        "scroll-mt-24 outline-none",
        index === 0
          ? "mt-8 sm:mt-10"
          : "mt-20 border-t border-monkya-cream/10 pt-14 sm:mt-28",
        className,
      )}
    >
      <p className="font-mono text-sm text-monkya-yellow">
        {String(index + 1).padStart(2, "0")} · {c.time}
      </p>
      <h2
        id={`${c.slug}-title`}
        className="mt-3 text-3xl font-bold tracking-tight text-monkya-cream sm:text-5xl"
      >
        {c.title}
      </h2>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-monkya-cream/75 sm:text-lg">
        {c.intro}
      </p>

      {c.groups.length > 0 ? (
        <Groups chapter={c} priority={index === 0} />
      ) : (
        <div className="mt-10 grid items-center gap-8 md:grid-cols-2 md:gap-12">
          <div className={cn(flip && "md:order-last")}>
            {hero.product ? (
              <Link
                href={`/product/${hero.product.handle}`}
                className="group relative block aspect-[4/5] overflow-hidden rounded-xl bg-monkya-surface"
              >
                <Image
                  src={hero.design.image!}
                  alt={`Polo negro: ${hero.design.title}`}
                  fill
                  priority={index === 0}
                  sizes="(min-width: 768px) 520px, 100vw"
                  className="origin-[50%_38%] scale-[1.3] object-cover transition-transform duration-500 group-hover:scale-[1.34]"
                />
              </Link>
            ) : (
              <PendingArt item={hero} large />
            )}
          </div>
          <div>
            <p className="font-mono text-xl leading-snug text-monkya-cream sm:text-2xl">
              “{hero.design.title}”
            </p>
            <p className="mt-4 leading-relaxed text-monkya-cream/70">{c.scene}</p>
            {hero.product ? (
              <BuyRow item={hero} />
            ) : (
              <p className="mt-8 font-mono text-sm text-monkya-cream/50">
                Foto en camino · diseño #{hero.design.n}
              </p>
            )}
          </div>
        </div>
      )}

      {c.rest.length > 0 && (
        <>
          <h3 className="mt-14 font-mono text-sm text-monkya-cream/50">{restLabel}</h3>
          <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4">
            {c.rest.map((item) => (
              <li key={item.design.n}>
                <Card item={item} />
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}

/** Capítulo de grupos: el primer grupo es el protagonista. */
function Groups({
  chapter: c,
  priority,
}: {
  chapter: ResolvedChapter;
  priority: boolean;
}) {
  const [lead, ...others] = c.groups;
  return (
    <>
      {lead && (
        <div className="mt-10">
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {lead.items.map((item) => (
              <li key={item.design.n}>
                <Card item={item} priority={priority} />
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-2xl leading-relaxed text-monkya-cream/70">
            {[c.scene, lead.note].filter(Boolean).join(" ")}
          </p>
        </div>
      )}
      {others.length > 0 && (
        <ul className="mt-14 grid gap-x-8 gap-y-12 md:grid-cols-3">
          {others.map((g) => (
            <li key={g.items.map((i) => i.design.n).join("-")}>
              <div className="grid grid-cols-2 gap-3">
                {g.items.map((item) => (
                  <Card key={item.design.n} item={item} compact />
                ))}
              </div>
              <p className="mt-4 text-sm leading-relaxed text-monkya-cream/70">
                {g.note}
              </p>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

function BuyRow({ item }: { item: Item }) {
  if (!item.product) return null;
  const price = item.product.priceRange.minVariantPrice;
  return (
    <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
      <Link
        href={`/product/${item.product.handle}`}
        className="rounded-lg bg-monkya-cream px-5 py-3 text-sm font-semibold text-monkya-dark transition-colors hover:bg-white"
      >
        Elegir talla
      </Link>
      <Price
        amount={price.amount}
        currencyCode={price.currencyCode}
        currencyCodeClassName="hidden"
        className="text-lg font-semibold text-monkya-cream"
      />
    </div>
  );
}

function Card({
  item,
  priority = false,
  compact = false,
}: {
  item: Item;
  priority?: boolean;
  compact?: boolean;
}) {
  const title = (
    <p
      className={cn(
        "mt-3 line-clamp-2 font-medium leading-snug text-monkya-cream",
        item.product && "group-hover:text-monkya-yellow",
        compact ? "text-xs" : "text-sm",
      )}
    >
      {item.design.title}
    </p>
  );

  if (!item.product) {
    return (
      <div>
        <PendingArt item={item} />
        {title}
        {!compact && (
          <p className="mt-1 font-mono text-xs text-monkya-cream/45">Foto en camino</p>
        )}
      </div>
    );
  }

  const price = item.product.priceRange.minVariantPrice;
  return (
    <Link href={`/product/${item.product.handle}`} className="group block">
      <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-monkya-surface">
        <Image
          src={item.design.image!}
          alt={`Polo negro: ${item.design.title}`}
          fill
          priority={priority}
          sizes={
            compact
              ? "(min-width: 768px) 160px, 45vw"
              : "(min-width: 1024px) 260px, (min-width: 640px) 30vw, 46vw"
          }
          className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>
      {title}
      {!compact && (
        <Price
          amount={price.amount}
          currencyCode={price.currencyCode}
          currencyCodeClassName="hidden"
          className="mt-1 text-sm font-semibold text-monkya-cream/80"
        />
      )}
    </Link>
  );
}

/** Lugar del polo mientras Gemini no genera su foto: la frase, como en el estampado. */
function PendingArt({ item, large = false }: { item: Item; large?: boolean }) {
  return (
    <div
      className={cn(
        "flex aspect-[4/5] flex-col justify-between border border-dashed border-monkya-cream/20 bg-[#111111]",
        large ? "rounded-xl p-8" : "rounded-lg p-4",
      )}
    >
      <p className="font-mono text-xs text-monkya-cream/40">
        #{item.design.n} · foto en camino
      </p>
      <p
        className={cn(
          "font-mono leading-snug text-monkya-cream/85",
          large ? "text-2xl" : "text-xs sm:text-sm",
        )}
      >
        {item.design.title}
      </p>
    </div>
  );
}

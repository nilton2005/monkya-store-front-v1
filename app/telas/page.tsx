import { ArrowRight, MessageCircle } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Telas: hilo 20/1, 24/1 y pima 50/1",
  description:
    "Las telas de los polos Monkya: hilo 20/1 (la disponible hoy, S/ 35), 24/1 y pima 50/1. Algodón 100 %, con teñido reactivo y acabado antipilling.",
  alternates: { canonical: "/telas" },
};

// Datos de Nilton (12-dic-2026): tres telas, todas 100 % algodón, con teñido reactivo y
// antipilling. Hoy solo se produce la 20/1. `grosor` es relativo (a mayor título, hilo más fino).
const TELAS = [
  {
    id: "20-1",
    name: "Hilo 20/1",
    grosor: 3,
    precio: 35,
    disponible: true,
    uso: "El estándar de nuestros polos: elegantes, de negocios y casuales.",
    body: "La más completa de la línea: tela con cuerpo, firme, que mantiene la forma lavado tras lavado. Es la que usamos hoy en todos los polos de la tienda.",
  },
  {
    id: "24-1",
    name: "Hilo 24/1",
    grosor: 2,
    precio: 27,
    disponible: false,
    uso: "La opción más económica.",
    body: "Un poco más ligera que la 20/1 y de menor precio. Por ahora no la producimos.",
  },
  {
    id: "pima-50-1",
    name: "Pima 50/1",
    grosor: 1,
    precio: 49,
    disponible: false,
    uso: "La más fina y suave de la línea.",
    body: "Algodón pima peruano en hilo muy fino: fibra extra larga, caída suave y tacto delicado. Por ahora no está disponible.",
  },
];

const ACABADOS = [
  {
    title: "Teñido reactivo",
    body: "El colorante se une a la fibra en lugar de quedarse encima. Por eso el color resiste los lavados y no se destiñe.",
  },
  {
    title: "Antipilling",
    body: "Un acabado que evita las motas, esas bolitas que salen con el roce y el uso. El polo se ve nuevo por más tiempo.",
  },
];

const PIMA = [
  {
    number: "01",
    title: "Fibra extra larga (Gossypium barbadense)",
    body: "Cultivado en los valles costeros del norte peruano. Su hebra larga permite hilar un tejido uniforme, suave al contacto con la piel y menos propenso a formar motas con el uso.",
  },
  {
    number: "02",
    title: "Estructura que mantiene la forma",
    body: "Un buen polo de evento no debería terminar como pijama al segundo lavado. Cuidamos el gramaje, el rib del cuello y las costuras para que la silueta se mantenga firme.",
  },
  {
    number: "03",
    title: "Trazabilidad y etiqueta de origen",
    body: "Cada prenda lleva nuestra etiqueta tejida en el cuello y pasa por revisión individual antes de empacarse. El mismo estándar se repite lote tras lote.",
  },
];

export default function TelasPage() {
  return (
    <div className="bg-monkya-canvas text-monkya-cream">
      {/* Hero */}
      <section className="mx-auto max-w-7xl px-4 pb-16 pt-10 sm:px-6 md:pb-24 md:pt-16 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <p className="font-mono text-sm text-monkya-yellow">&gt; monkya · telas</p>
            <h1 className="mt-4 text-4xl font-bold leading-[1.06] tracking-tight sm:text-5xl lg:text-6xl">
              Tres telas, un mismo estándar.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-monkya-cream/70 sm:text-lg">
              Hilo 20/1, hilo 24/1 y pima 50/1. Las tres son 100 % algodón, con
              teñido reactivo y acabado antipilling. Hoy producimos la 20/1.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="https://wa.me/51930913160?text=Hola%20Monkya%2C%20quiero%20pedir%20mi%20muestra%20gratis"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-monkya-yellow px-6 py-3.5 text-sm font-semibold text-monkya-dark transition hover:bg-[#f6d768] active:scale-[0.98]"
              >
                <MessageCircle className="h-4 w-4" />
                Pide tu muestra gratis
              </a>
              <Link
                href="/store"
                className="inline-flex items-center gap-2 rounded-xl border border-monkya-cream/20 px-6 py-3.5 text-sm font-semibold text-monkya-cream transition hover:border-monkya-yellow hover:text-monkya-yellow active:scale-[0.98]"
              >
                Ver polos y poleras
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <figure className="overflow-hidden rounded-2xl border border-monkya-cream/10 bg-monkya-surface">
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src="/brand/etiqueta-origen-hd.jpg"
                  alt="Macro del cuello de un polo Monkya con la etiqueta de origen tejida"
                  fill
                  priority
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover object-[53%_50%]"
                />
              </div>
              <figcaption className="border-t border-monkya-cream/10 px-5 py-3.5 text-xs text-monkya-cream/60">
                Etiqueta de origen tejida en cada prenda producida por Monkya.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Las cuatro telas */}
      <section
        aria-labelledby="telas-title"
        className="border-y border-monkya-cream/10 bg-monkya-surface/50 py-16 md:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 id="telas-title" className="text-3xl font-bold tracking-tight md:text-4xl">
              Qué significa el número
            </h2>
            <p className="mt-4 leading-relaxed text-monkya-cream/70">
              Es el título del hilo. Mientras más alto, más delgado es el hilo y
              más fina y ligera sale la tela: la 20/1 tiene más cuerpo y la pima
              50/1 es la más fina. El «/1» quiere decir que el hilo es de un solo
              cabo.
            </p>
          </div>

          <ul className="mt-12 grid gap-4 md:grid-cols-3">
            {TELAS.map((t) => (
              <li
                key={t.id}
                id={t.id}
                className="flex flex-col rounded-xl border border-monkya-cream/10 bg-monkya-canvas p-6"
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-mono text-2xl font-semibold text-monkya-cream">
                    {t.name}
                  </h3>
                  <span
                    className={
                      t.disponible
                        ? "shrink-0 rounded-full bg-monkya-cream px-3 py-1 text-xs font-semibold text-monkya-dark"
                        : "shrink-0 rounded-full border border-monkya-cream/25 px-3 py-1 text-xs text-monkya-cream/60"
                    }
                  >
                    {t.disponible ? "Disponible" : "No disponible"}
                  </span>
                </div>
                <p className="mt-3 text-3xl font-bold text-monkya-cream">
                  S/ {t.precio}
                  <span className="ml-2 font-mono text-xs font-normal text-monkya-cream/45">
                    por polo
                  </span>
                </p>
                <p className="mt-3 text-sm font-medium text-monkya-cream/85">{t.uso}</p>
                <div className="mt-5">
                  <p className="font-mono text-xs text-monkya-cream/45">grosor del hilo</p>
                  <div
                    className="mt-2 flex gap-1"
                    role="img"
                    aria-label={`Grosor relativo: ${t.grosor} de 3`}
                  >
                    {[1, 2, 3].map((i) => (
                      <span
                        key={i}
                        className={
                          i <= t.grosor
                            ? "h-2 w-8 rounded-sm bg-monkya-cream"
                            : "h-2 w-8 rounded-sm bg-monkya-cream/15"
                        }
                      />
                    ))}
                  </div>
                </div>
                <p className="mt-5 flex-1 text-sm leading-relaxed text-monkya-cream/70">
                  {t.body}
                </p>
                <p className="mt-6 border-t border-monkya-cream/10 pt-4 font-mono text-xs text-monkya-cream/55">
                  100 % algodón · teñido reactivo · antipilling
                </p>
                {t.id === "pima-50-1" && (
                  <a
                    href="#pima"
                    className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-monkya-yellow underline-offset-4 hover:underline"
                  >
                    Más sobre el pima
                    <ArrowRight className="h-4 w-4" />
                  </a>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Lo que tienen todas */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <h2 className="max-w-2xl text-3xl font-bold tracking-tight md:text-4xl">
          Lo que tienen las tres
        </h2>
        <div className="mt-10 grid gap-10 border-t border-monkya-cream/10 pt-10 md:grid-cols-2 md:gap-12">
          {ACABADOS.map((a) => (
            <div key={a.title}>
              <h3 className="text-xl font-semibold text-monkya-cream">{a.title}</h3>
              <p className="mt-3 leading-relaxed text-monkya-cream/70">{a.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Algodón pima */}
      <section
        id="pima"
        aria-labelledby="pima-title"
        className="scroll-mt-24 border-y border-monkya-cream/10 bg-monkya-surface/50 py-16 md:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-sm text-monkya-yellow">&gt; pima 50/1</p>
            <h2 id="pima-title" className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">
              Algodón pima peruano
            </h2>
            <p className="mt-4 leading-relaxed text-monkya-cream/70">
              Materia prima de calidad de exportación, reconocida en todo el
              mundo.
            </p>
          </div>

          <div className="mt-12 grid gap-10 border-t border-monkya-cream/10 pt-10 md:grid-cols-3 md:gap-8">
            {PIMA.map((p) => (
              <div key={p.number} className="space-y-3">
                <span className="font-mono text-xs font-semibold text-monkya-yellow">
                  {p.number}
                </span>
                <h3 className="text-xl font-semibold text-monkya-cream">{p.title}</h3>
                <p className="text-sm leading-relaxed text-monkya-cream/70">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Confección y consistencia por lote */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="overflow-hidden rounded-2xl border border-monkya-cream/10 bg-monkya-surface lg:col-span-7">
            <div className="relative aspect-[16/10] w-full overflow-hidden">
              <Image
                src="/brand/taller-costura.jpg"
                alt="Detalle de confección y costura sobre tela oscura"
                fill
                sizes="(min-width: 1024px) 58vw, 100vw"
                className="scale-125 object-cover object-left-bottom"
              />
            </div>
            <div className="p-6 md:p-8">
              <h3 className="text-xl font-bold text-monkya-cream">
                Del hangtag a la costura: nada se siente genérico
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-monkya-cream/70">
                Así como cuidamos cada detalle de nuestra propia marca, cuidamos
                cada prenda que producimos para la tuya y tu equipo fundador.
              </p>
            </div>
          </div>

          <div className="flex flex-col overflow-hidden rounded-2xl border border-monkya-cream/10 bg-monkya-surface lg:col-span-5">
            <div className="relative aspect-[16/10] w-full">
              <Image
                src="/brand/stock-polos.jpg"
                alt="Lote de polos doblados en tonos carbón y negro"
                fill
                sizes="(min-width: 1024px) 42vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="flex flex-1 flex-col justify-between p-6 md:p-8">
              <div>
                <h3 className="text-xl font-bold text-monkya-cream">
                  Consistencia lote tras lote
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-monkya-cream/70">
                  Cuando crece tu equipo o llega una nueva conferencia, puedes
                  reponer unidades manteniendo el mismo corte, tono y tacto.
                </p>
              </div>
              <p className="mt-6 border-t border-monkya-cream/10 pt-4 text-xs text-monkya-cream/55">
                Corte estructurado · Color firme · Revisión por prenda
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

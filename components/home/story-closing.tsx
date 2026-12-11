import { MessageCircle } from "lucide-react";
import { Snowfall } from "components/navidad/snowfall";
import { getSeason, NAVIDAD, navidadPedidosAbiertos } from "lib/season";
import Image from "next/image";

export function StoryClosing() {
  const navidad = getSeason() === "navidad";

  return (
    <section className="relative overflow-hidden bg-monkya-dark py-28 md:py-40">
      {navidad && <Snowfall density="light" />}

      {/* Marca de agua que cierra el círculo donde empezó el Hero */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.06]"
      >
        <Image
          src="/brand/logo.png"
          alt=""
          width={560}
          height={560}
          className="h-[360px] w-[360px] object-contain md:h-[520px] md:w-[520px]"
        />
      </div>

      <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
        {navidad ? (
          <Image
            src="/navidad/mono-paneton.webp"
            alt="El mono de Monkya vestido de Papá Noel con chocolate caliente y panetón"
            width={749}
            height={858}
            className="mx-auto w-40 md:w-48"
          />
        ) : (
          <Image
            src="/brand/logo.png"
            alt="Monkya"
            width={88}
            height={88}
            className="mx-auto h-20 w-20 object-contain"
          />
        )}

        <h2 className="mt-6 text-4xl font-bold tracking-tight text-monkya-cream sm:text-5xl">
          Hablemos de tu merch
        </h2>

        <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-monkya-cream/75 sm:text-lg">
          Agenda una llamada de 15 minutos o pide tu muestra gratis.
        </p>

        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href="https://wa.me/51930913160?text=Hola%20Monkya%2C%20quiero%20pedir%20mi%20muestra%20gratis"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 rounded-lg bg-monkya-yellow px-7 py-4 text-base font-semibold text-monkya-dark transition hover:bg-[#f6d768] active:scale-[0.98] whitespace-nowrap"
          >
            <MessageCircle className="h-5 w-5 shrink-0" />
            Pide tu muestra gratis
          </a>
          {navidad && navidadPedidosAbiertos() && (
            <a
              href={NAVIDAD.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-monkya-cream/25 px-7 py-4 text-base font-semibold text-monkya-cream transition hover:border-monkya-cream active:scale-[0.98]"
            >
              Pide tu polo navideño
            </a>
          )}
        </div>

        <p className="mt-6 text-sm tracking-wide text-monkya-cream/65">
          930913160 · www.monkya.com
        </p>
      </div>
    </section>
  );
}

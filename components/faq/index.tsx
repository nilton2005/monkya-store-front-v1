import type { FAQData } from "lib/faq-data";
import { ChevronRight, MessageCircle } from "lucide-react";

interface FAQProps {
  data: FAQData;
}

export function FAQ({ data }: FAQProps) {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="monkya-accordion scroll-mt-24 border-t border-monkya-cream/10 bg-monkya-canvas py-20 md:py-28"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h2
            id="faq-heading"
            className="text-3xl font-bold tracking-tight text-monkya-cream md:text-4xl"
          >
            {data.title}
          </h2>
          <p className="mt-3 text-base text-monkya-cream/65">{data.subtitle}</p>
        </div>

        <div className="divide-y divide-monkya-cream/10 border-y border-monkya-cream/10">
          {data.items.map((item) => (
            <details key={item.question} className="group">
              <summary className="flex cursor-pointer items-start gap-3.5 py-5 text-left text-base font-medium text-monkya-cream transition-colors hover:text-monkya-yellow md:text-lg">
                <ChevronRight
                  aria-hidden
                  className="mt-1 h-4 w-4 shrink-0 text-monkya-yellow transition-transform duration-200 group-open:rotate-90"
                />
                <span>{item.question}</span>
              </summary>
              <div className="pb-6 pl-7.5 pr-2 text-sm leading-relaxed text-monkya-cream/70 md:text-base">
                <p>{item.answer}</p>
              </div>
            </details>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl border border-monkya-cream/10 bg-monkya-surface p-6 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-semibold text-monkya-cream">
              ¿Tienes una consulta específica para tu equipo o pedido?
            </p>
            <p className="mt-0.5 text-xs text-monkya-cream/60">
              Respuesta directa por WhatsApp · +51 930 913 160
            </p>
          </div>
          <a
            href="https://wa.me/51930913160?text=Hola%20Monkya%2C%20tengo%20una%20consulta"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-monkya-yellow/40 bg-monkya-yellow/10 px-4 py-2.5 text-sm font-semibold text-monkya-yellow transition-colors hover:bg-monkya-yellow hover:text-monkya-dark active:scale-[0.98]"
          >
            <MessageCircle className="h-4 w-4" />
            Escribir por WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}

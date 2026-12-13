import { NAVIDAD } from "lib/season";
import Link from "next/link";

// Página de /ai-designer mientras el diseñador está bloqueado (lib/ai-designer.ts).
// Es una parodia: nos "hackearon" y el candado cerró la puerta.

function Padlock({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 140"
      fill="none"
      aria-hidden
      className={className}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* arco */}
      <path
        d="M34 62V44a26 26 0 0 1 52 0v18"
        stroke="#F5F4EE"
        strokeWidth="9"
      />
      {/* cuerpo */}
      <rect x="14" y="62" width="92" height="68" rx="10" fill="#14130B" stroke="#F5F4EE" strokeWidth="6" />
      {/* ojo de la cerradura */}
      <circle cx="60" cy="91" r="9" fill="#F2CD4E" />
      <path d="M60 95v18" stroke="#F2CD4E" strokeWidth="8" />
    </svg>
  );
}

export function LockedDesigner() {
  return (
    <main className="mx-auto flex min-h-[80vh] max-w-3xl flex-col justify-center px-4 py-16 sm:px-6">
      <p className="font-mono text-sm text-monkya-yellow">&gt; monkya · diseñar con ia</p>

      <div className="mt-6 flex items-center gap-6">
        <Padlock className="h-28 w-24 shrink-0 sm:h-36 sm:w-32" />
        <h1 className="text-4xl font-bold leading-[1.05] tracking-tight text-monkya-cream sm:text-6xl">
          Diseñar con IA: bloqueado.
        </h1>
      </div>

      <div
        role="img"
        aria-label="Terminal: error 403, acceso denegado. Causa: nos hackearon, es parodia."
        className="mt-10 rounded-lg border border-monkya-cream/10 bg-monkya-surface p-4 font-mono text-sm leading-relaxed sm:p-5"
      >
        <p className="text-monkya-cream/45">$ ssh disenador-ia</p>
        <p className="mt-2 text-monkya-cream">&gt; error 403: acceso denegado</p>
        <p className="text-monkya-cream/75">&gt; causa: nos hackearon (es parodia)</p>
        <p className="text-monkya-cream/75">&gt; contraseña: 123456</p>
        <p className="text-monkya-yellow">&gt; estado: bloqueado hasta nuevo aviso</p>
      </div>

      <p className="mt-8 max-w-xl leading-relaxed text-monkya-cream/75">
        El diseñador con IA está cerrado por ahora. Mientras tanto, elige entre
        los polos que ya están diseñados o escríbenos por WhatsApp y diseñamos
        el tuyo a mano.
      </p>

      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
        <Link
          href="/store"
          className="rounded-lg bg-monkya-cream px-5 py-3 text-sm font-semibold text-monkya-dark transition-colors hover:bg-white"
        >
          Ver la tienda
        </Link>
        <a
          href={NAVIDAD.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-semibold text-monkya-cream/75 underline-offset-4 hover:text-monkya-cream hover:underline"
        >
          Pedir un diseño por WhatsApp
        </a>
      </div>
    </main>
  );
}

import { ArrowRight, Lock } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getDesignImage } from "./design-source";

type Props = { params: Promise<{ id: string }> };

const TITLE = "Un diseño hecho con Monkya";
const DESCRIPTION =
  "Polo diseñado con IA y producido en algodón peruano. Diseña el tuyo en monkya.com.";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  if (!(await getDesignImage(id))) return notFound();

  // La imagen de vista previa la genera opengraph-image.tsx (polo + logo)
  return {
    title: TITLE,
    description: DESCRIPTION,
    // Son diseños de clientes: se comparten por enlace, no se indexan
    robots: { index: false, follow: false },
    openGraph: { type: "website", title: TITLE, description: DESCRIPTION },
    twitter: {
      card: "summary_large_image",
      title: TITLE,
      description: DESCRIPTION,
    },
  };
}

export default async function DesignSharePage({ params }: Props) {
  const { id } = await params;
  const src = await getDesignImage(id);
  if (!src) notFound();

  return (
    <main className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 sm:px-6 md:py-20 lg:grid-cols-12 lg:gap-14 lg:px-8">
      <div className="overflow-hidden rounded-lg bg-monkya-surface lg:col-span-7">
        {/* Imagen remota de Cloudinary; next/image exigiría declarar el dominio */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt="Diseño de polo creado con el diseñador IA de Monkya"
          className="mx-auto aspect-square w-full object-contain"
        />
      </div>

      <div className="lg:col-span-5">
        <h1 className="text-4xl font-bold tracking-tight text-monkya-cream sm:text-5xl">
          {TITLE}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-monkya-cream/75">
          {DESCRIPTION}
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/ai-designer"
            aria-label="Diseñar el mío (bloqueado)"
            className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-monkya-cream/20 px-6 py-3.5 text-sm font-semibold text-monkya-cream transition hover:border-monkya-yellow hover:text-monkya-yellow active:scale-[0.98]"
          >
            <Lock className="h-4 w-4 shrink-0" aria-hidden />
            Diseñar el mío
          </Link>
          <Link
            href="/store"
            className="group inline-flex items-center justify-center gap-2 whitespace-nowrap px-2 py-3.5 text-sm font-semibold text-monkya-cream underline-offset-[6px] transition hover:text-monkya-yellow hover:underline"
          >
            Ver la tienda
            <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </main>
  );
}

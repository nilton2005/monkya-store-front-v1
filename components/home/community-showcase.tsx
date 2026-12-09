import Reveal from "components/animations/reveal";
import { communityPhotos } from "lib/community-data";
import Image from "next/image";
import Link from "next/link";
import { SectionHeading } from "./section-heading";

export function CommunityShowcase() {
  const photos = communityPhotos.slice(0, 4);
  if (!photos.length) return null;

  return (
    <section className="mx-auto max-w-(--breakpoint-2xl) px-4 py-16 sm:px-6 md:py-24 lg:px-8">
      <Reveal>
        <SectionHeading
          eyebrow="Comunidad"
          title="Personas reales, diseños Monkya"
          description="Programadores y creadores que ya llevan su idea puesta."
          action={{ label: "Ver la comunidad", href: "/comunidad" }}
        />
      </Reveal>

      <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
        {photos.map((photo, index) => (
          <li key={photo.src}>
            <Reveal delay={index * 0.08}>
              <Link
                href="/comunidad"
                className="group relative block aspect-[3/4] overflow-hidden rounded-2xl bg-neutral-200 dark:bg-neutral-800"
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(min-width: 1024px) 25vw, 50vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
                {photo.name || photo.product ? (
                  <div className="absolute inset-x-0 bottom-0 p-4">
                    {photo.name ? (
                      <p className="line-clamp-2 text-sm font-semibold text-white">
                        {photo.name}
                      </p>
                    ) : null}
                    {photo.product ? (
                      <p className="mt-0.5 text-xs text-monkya-yellow">
                        {photo.product}
                      </p>
                    ) : null}
                  </div>
                ) : null}
              </Link>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}

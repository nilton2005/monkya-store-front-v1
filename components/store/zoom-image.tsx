"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "utils/cn";

// Imagen con lupa: al pasar el mouse por encima, una capa en alta resolución se amplía
// alrededor del cursor para poder leer el estampado. Solo con mouse o lápiz (en táctil
// no hay hover) y nunca mientras se arrastra el riel (botón presionado). La capa grande
// se carga recién en el primer hover.

const ZOOM = 2.5;

export function ZoomImage({
  src,
  alt,
  sizes,
  className,
}: {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
}) {
  const [hover, setHover] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [origin, setOrigin] = useState("50% 50%");

  const track = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch" || e.buttons !== 0) {
      setHover(false);
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setOrigin(`${x.toFixed(1)}% ${y.toFixed(1)}%`);
    setHover(true);
  };

  return (
    <div
      className="absolute inset-0 overflow-hidden"
      onPointerEnter={track}
      onPointerMove={track}
      onPointerLeave={() => setHover(false)}
      onPointerCancel={() => setHover(false)}
    >
      <Image
        src={src}
        alt={alt}
        fill
        draggable={false}
        sizes={sizes}
        className={cn("pointer-events-none select-none", className)}
      />
      {hover && (
        <Image
          src={src}
          alt=""
          aria-hidden
          fill
          draggable={false}
          sizes="1200px"
          onLoad={() => setLoaded(true)}
          className={cn(
            "pointer-events-none select-none object-contain transition-opacity duration-150",
            loaded ? "opacity-100" : "opacity-0",
          )}
          style={{ transform: `scale(${ZOOM})`, transformOrigin: origin }}
        />
      )}
    </div>
  );
}

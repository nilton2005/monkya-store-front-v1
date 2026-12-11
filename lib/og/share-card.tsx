import { ImageResponse } from "next/og";
import { headers } from "next/headers";

// Tarjeta de vista previa para WhatsApp y redes: prenda al centro, logo Monkya en la esquina.
// 800×420 mantiene la proporción 1.91:1 y deja el PNG por debajo de ~300 KB,
// el límite práctico para que WhatsApp muestre la vista previa.
export const SHARE_CARD_SIZE = { width: 800, height: 420 };

const CANVAS = "#14130b";

/** Origen público de la petición actual (sirve en local, preview y producción). */
export async function requestOrigin(): Promise<string> {
  const h = await headers();
  const host = h.get("x-forwarded-host") ?? h.get("host") ?? "localhost:3000";
  const proto =
    h.get("x-forwarded-proto") ??
    (host.startsWith("localhost") ? "http" : "https");
  return `${proto}://${host}`;
}

/**
 * Dibuja la tarjeta. `garmentSrc` debe ser una URL absoluta PNG o JPEG.
 * Si no hay prenda, queda solo el logo centrado.
 */
export async function renderShareCard(
  garmentSrc?: string,
  fit: "contain" | "cover" = "contain",
): Promise<ImageResponse> {
  const origin = await requestOrigin();
  const logoSrc = `${origin}/brand/logo.png`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: CANVAS,
          position: "relative",
        }}
      >
        {garmentSrc ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={garmentSrc}
            alt=""
            width={372}
            height={372}
            style={{ objectFit: fit, borderRadius: 12 }}
          />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={logoSrc} alt="" width={200} height={200} />
        )}

        {garmentSrc ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={logoSrc}
            alt=""
            width={72}
            height={72}
            style={{ position: "absolute", top: 24, left: 28 }}
          />
        ) : null}
      </div>
    ),
    {
      ...SHARE_CARD_SIZE,
      headers: { "Cache-Control": "public, max-age=86400, s-maxage=604800" },
    },
  );
}

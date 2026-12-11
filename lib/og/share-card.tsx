import { ImageResponse } from "next/og";
import { headers } from "next/headers";
import sharp from "sharp";

// Tarjeta de vista previa para WhatsApp y redes: prenda al centro, logo Monkya en la esquina.
// 800×420 mantiene la proporción 1.91:1 y deja el PNG por debajo de ~300 KB,
// el límite práctico para que WhatsApp muestre la vista previa.
export const SHARE_CARD_SIZE = { width: 800, height: 420 };

const CANVAS = "#14130b";

// Lado de la prenda en la tarjeta (px) y su versión al doble para pantallas densas.
const GARMENT_SIZE = 372;

/**
 * Descarga la foto y la convierte a PNG reducido. next/og solo dibuja PNG y JPEG:
 * sin esto, las fotos WebP del catálogo salen como un hueco vacío.
 */
async function toPngDataUrl(
  src: string,
  fit: "contain" | "cover",
): Promise<string | null> {
  try {
    const res = await fetch(src);
    if (!res.ok) return null;
    const input = Buffer.from(await res.arrayBuffer());
    const png = await sharp(input)
      .resize(GARMENT_SIZE * 2, GARMENT_SIZE * 2, {
        fit: fit === "cover" ? "cover" : "inside",
        withoutEnlargement: true,
      })
      .png({ compressionLevel: 9 })
      .toBuffer();
    return `data:image/png;base64,${png.toString("base64")}`;
  } catch {
    return null;
  }
}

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
 * Dibuja la tarjeta. `garmentSrc` es una URL absoluta en cualquier formato
 * (PNG, JPEG, WebP…). Si no hay prenda o no se puede leer, queda solo el logo centrado.
 */
export async function renderShareCard(
  garmentSrc?: string,
  fit: "contain" | "cover" = "contain",
): Promise<ImageResponse> {
  const origin = await requestOrigin();
  const logoSrc = `${origin}/brand/logo.png`;
  const garment = garmentSrc ? await toPngDataUrl(garmentSrc, fit) : null;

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
        {garment ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={garment}
            alt=""
            width={GARMENT_SIZE}
            height={GARMENT_SIZE}
            style={{ objectFit: fit, borderRadius: 12 }}
          />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={logoSrc} alt="" width={200} height={200} />
        )}

        {garment ? (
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

import {
  renderShareCard,
  requestOrigin,
  SHARE_CARD_SIZE,
} from "lib/og/share-card";

// Vista previa general del sitio: la etiqueta tejida al centro y el logo en la esquina.
export const size = SHARE_CARD_SIZE;
export const contentType = "image/png";
export const alt = "Monkya · Merch en algodón Pima peruano";

export default async function Image() {
  return renderShareCard(
    `${await requestOrigin()}/brand/etiqueta-origen-hd.jpg`,
    "cover",
  );
}

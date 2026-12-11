import { getProduct } from "lib/local-shopify";
import {
  renderShareCard,
  requestOrigin,
  SHARE_CARD_SIZE,
} from "lib/og/share-card";

// Vista previa al compartir un producto: la prenda al centro y el logo en la esquina.
// La foto se convierte a PNG en share-card (las WebP del catálogo no se dibujaban).
export const size = SHARE_CARD_SIZE;
export const contentType = "image/png";
export const alt = "Prenda Monkya";

export default async function Image({
  params,
}: {
  params: Promise<{ handle: string }>;
}) {
  const { handle } = await params;
  const product = await getProduct(handle);
  const url = product?.featuredImage?.url;
  if (!url) return renderShareCard();

  const src = url.startsWith("http") ? url : `${await requestOrigin()}${url}`;
  return renderShareCard(src);
}

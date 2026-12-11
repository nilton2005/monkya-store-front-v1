import { renderShareCard, SHARE_CARD_SIZE } from "lib/og/share-card";
import { getDesignImage } from "./design-source";

// Vista previa al compartir un diseño IA: el polo al centro y el logo en la esquina.
export const size = SHARE_CARD_SIZE;
export const contentType = "image/png";
export const alt = "Diseño Monkya";

export default async function Image({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const src = await getDesignImage(id, 800);
  return renderShareCard(src ?? undefined);
}

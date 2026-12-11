import { DESIGN_ID_PATTERN, designImageUrl } from "lib/share-links";
import { cache } from "react";

/**
 * Devuelve la URL PNG del diseño si existe en la carpeta de pedidos de Cloudinary.
 * Solo acepta ids de nuestra propia carpeta: la ruta no sirve para mostrar imágenes ajenas.
 */
export const getDesignImage = cache(async (id: string, width = 900) => {
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
  if (!cloudName || !DESIGN_ID_PATTERN.test(id)) return null;

  const url = designImageUrl(cloudName, id, width);
  try {
    const res = await fetch(url, {
      method: "HEAD",
      next: { revalidate: 86400 },
    });
    return res.ok ? url : null;
  } catch {
    return null;
  }
});

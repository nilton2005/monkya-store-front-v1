// Enlaces para compartir prendas por WhatsApp. Cada enlace apunta a una página
// cuya vista previa (og:image) muestra la prenda al centro y el logo Monkya en la esquina.

/** Carpeta de Cloudinary donde el checkout guarda los diseños IA. */
export const DESIGN_FOLDER = "monkya-orders";

/** Un id de diseño válido: solo letras, números, guiones y guiones bajos. */
export const DESIGN_ID_PATTERN = /^[\w-]{1,120}$/;

/**
 * Saca el id del diseño de una URL de Cloudinary de la carpeta de pedidos.
 * Ej.: https://res.cloudinary.com/x/image/upload/v17/monkya-orders/design-1-ab.jpg → "design-1-ab"
 */
export function designIdFromCloudinaryUrl(url: string): string | null {
  const match = url.match(
    new RegExp(
      `/image/upload/(?:[^/]+/)*?${DESIGN_FOLDER}/([\\w-]+)(?:\\.[a-z0-9]+)?$`,
      "i",
    ),
  );
  const id = match?.[1];
  return id && DESIGN_ID_PATTERN.test(id) ? id : null;
}

/** URL de la imagen del diseño en PNG, el formato que acepta el generador de vistas previas. */
export function designImageUrl(
  cloudName: string,
  id: string,
  width = 900,
): string {
  return `https://res.cloudinary.com/${cloudName}/image/upload/f_png,c_limit,w_${width},h_${width}/${DESIGN_FOLDER}/${id}`;
}

export function designShareUrl(origin: string, id: string): string {
  return `${origin}/diseno/${id}`;
}

export function productShareUrl(origin: string, handle: string): string {
  return `${origin}/product/${handle}`;
}

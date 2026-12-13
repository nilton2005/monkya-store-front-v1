export interface CommunityPhoto {
  src: string;
  alt: string;
  name?: string;
  product?: string;
}

/**
 * Fotos de la comunidad (galería /comunidad y sección del inicio).
 * Coloca las imágenes en /public/images/comunidad/ y agrega una entrada aquí.
 */
export const communityPhotos: CommunityPhoto[] = [
  {
    src: "/images/comunidad/deyson-dev.jpeg",
    alt: "Cliente con polo Monkya",
    name: "Deyson",
    product: "Polo - CodeHub",
  },
  {
    src: "/images/comunidad/nil-code-log-2.jpeg",
    alt: "Cliente con polera Monkya",
    name: "Nilton",
    product: "Polo de algodón Code",
  },
  {
    src: "/images/comunidad/ton-wakandev.jpeg",
    alt: "Cliente con polera Monkya",
    name: "Grupo de programadores que confió en Monkya",
    product: "Polera Wakandev",
  },
  {
    src: "/images/comunidad/jeefry.jpeg",
    alt: "Cliente con polera Monkya",
    name: "Jeefry",
    product: "Polo - Kotlin",
  },
];

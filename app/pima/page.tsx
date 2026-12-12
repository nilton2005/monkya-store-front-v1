import { permanentRedirect } from "next/navigation";

// La ficha del pima ahora es una sección de /telas, junto a las telas 20/1, 24/1 y 50/1.
export default function PimaPage() {
  permanentRedirect("/telas#pima");
}

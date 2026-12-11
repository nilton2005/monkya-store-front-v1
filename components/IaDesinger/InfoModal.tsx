import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import React from "react";
import { Button } from "./ui/Button";

interface InfoModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const STEPS = [
  {
    title: "Elige la prenda",
    description:
      "Polo o polera, color, cuello y dónde va el diseño: pecho, espalda o manga.",
  },
  {
    title: "Describe tu idea",
    description:
      "Escribe qué quieres ver y elige un estilo. Puedes subir una imagen de referencia.",
  },
  {
    title: "Ajusta y compra",
    description:
      "Edita por zonas con el pincel, compara versiones en el historial y agrega la que te guste al carrito.",
  },
];

export const InfoModal: React.FC<InfoModalProps> = ({ open, onOpenChange }) => {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/70" />
        <Dialog.Content className="fixed left-1/2 top-1/2 z-50 w-[calc(100%-2rem)] max-w-xl -translate-x-1/2 -translate-y-1/2 rounded-lg border border-monkya-cream/12 bg-monkya-canvas p-6">
          <div className="mb-6 flex items-center justify-between">
            <Dialog.Title className="font-display text-lg font-bold text-monkya-cream">
              Cómo funciona el diseñador
            </Dialog.Title>
            <Dialog.Close asChild>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8"
                aria-label="Cerrar"
              >
                <X className="h-4 w-4" />
              </Button>
            </Dialog.Close>
          </div>

          <ol className="divide-y divide-monkya-cream/10 border-y border-monkya-cream/10">
            {STEPS.map((step, i) => (
              <li key={step.title} className="flex gap-4 py-4">
                <span className="font-display text-2xl font-bold leading-none text-monkya-yellow">
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-monkya-cream">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-monkya-cream/70">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <p className="mt-5 text-sm text-monkya-cream/70">
            ¿Prefieres que lo diseñemos contigo?{" "}
            <a
              href="https://wa.me/51930913160?text=Hola%20Monkya%2C%20quiero%20ayuda%20con%20mi%20dise%C3%B1o"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-monkya-yellow underline-offset-4 hover:underline"
            >
              Escríbenos por WhatsApp
            </a>
          </p>

          {/* Aviso de autoría exigido por la licencia AGPL-3.0 del editor base */}
          <p className="mt-6 border-t border-monkya-cream/10 pt-4 text-xs leading-relaxed text-monkya-cream/45">
            Basado en Nano Banana Editor, © 2025{" "}
            <a
              href="https://markfulton.com"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 hover:text-monkya-cream/70"
            >
              Mark Fulton
            </a>
            , con licencia{" "}
            <a
              href="https://www.gnu.org/licenses/agpl-3.0.html"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 hover:text-monkya-cream/70"
            >
              AGPL-3.0
            </a>
            .
          </p>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};

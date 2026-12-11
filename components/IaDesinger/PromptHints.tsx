import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import React from "react";
import { PromptHint } from "../../types";
import { Button } from "./ui/Button";

const promptHints: PromptHint[] = [
  {
    category: "subject",
    text: "Sé específico sobre el sujeto principal",
    example: '"Una bicicleta roja vintage" vs "bicicleta"',
  },
  {
    category: "scene",
    text: "Describe el entorno y escenario",
    example: '"en un callejón empedrado durante la hora dorada"',
  },
  {
    category: "action",
    text: "Incluye movimiento o actividad",
    example: '"ciclista pedaleando entre charcos"',
  },
  {
    category: "style",
    text: "Especifica el estilo artístico o ambiente",
    example: '"fotografía cinematográfica, iluminación dramática"',
  },
  {
    category: "camera",
    text: "Añade detalles de perspectiva de cámara",
    example: '"foto con lente 85mm, profundidad de campo reducida"',
  },
];

const categoryLabels = {
  subject: "sujeto",
  scene: "escena",
  action: "acción",
  style: "estilo",
  camera: "cámara",
};

const categoryColors = {
  subject: "bg-monkya-surface border-monkya-cream/15 text-monkya-cream/80",
  scene: "bg-monkya-surface border-monkya-cream/15 text-monkya-cream/80",
  action: "bg-monkya-surface border-monkya-cream/15 text-monkya-cream/80",
  style: "bg-monkya-surface border-monkya-cream/15 text-monkya-cream/80",
  camera: "bg-monkya-surface border-monkya-cream/15 text-monkya-cream/80",
};

interface PromptHintsProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const PromptHints: React.FC<PromptHintsProps> = ({
  open,
  onOpenChange,
}) => {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/50 z-50" />
        <Dialog.Content className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-monkya-canvas border border-monkya-cream/12 rounded-lg p-6 w-full max-w-md max-h-[80vh] overflow-y-auto z-50">
          <div className="flex items-center justify-between mb-4">
            <Dialog.Title className="text-lg font-semibold text-monkya-cream">
              Consejos para Mejores Prompts
            </Dialog.Title>
            <Dialog.Close asChild>
              <Button variant="ghost" size="icon" className="h-6 w-6">
                <X className="h-4 w-4" />
              </Button>
            </Dialog.Close>
          </div>

          <div className="space-y-4">
            {promptHints.map((hint, index) => (
              <div key={index} className="space-y-2">
                <div
                  className={`inline-block px-2 py-1 rounded text-xs border ${categoryColors[hint.category]}`}
                >
                  {categoryLabels[hint.category]}
                </div>
                <p className="text-sm text-monkya-cream/80">{hint.text}</p>
                <p className="text-sm text-monkya-cream/45 italic">
                  {hint.example}
                </p>
              </div>
            ))}

            <div className="p-4 bg-monkya-surface rounded-lg border border-monkya-cream/12 mt-6">
              <p className="text-sm text-monkya-cream/80">
                <strong className="text-monkya-yellow">Buena práctica:</strong>{" "}
                Escribe oraciones completas que describan la escena, no solo
                palabras clave. Piensa en "pintar una imagen con palabras."
              </p>
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};

import { ArrowLeft, HelpCircle } from "lucide-react";
import Link from "next/link";
import React, { useState } from "react";
import { InfoModal } from "./InfoModal";
import { Button } from "./ui/Button";

export const Header: React.FC = () => {
  const [showInfoModal, setShowInfoModal] = useState(false);

  return (
    <>
      <header className="flex h-12 items-center justify-between border-b border-monkya-cream/10 bg-monkya-canvas px-4 sm:px-6">
        <div className="flex items-center gap-4">
          <Link
            href="/"
            className="flex items-center space-x-2 text-monkya-cream/60 hover:text-monkya-cream transition-colors"
            title="Volver a la tienda"
          >
            <ArrowLeft className="h-4 w-4" />
            <span className="hidden text-sm sm:inline">Volver</span>
          </Link>
          <h1 className="text-sm font-semibold text-monkya-cream">
            Diseñador IA
          </h1>
        </div>

        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="icon"
            aria-label="Cómo funciona el diseñador"
            onClick={() => setShowInfoModal(true)}
          >
            <HelpCircle className="h-5 w-5" />
          </Button>
        </div>
      </header>

      <InfoModal open={showInfoModal} onOpenChange={setShowInfoModal} />
    </>
  );
};

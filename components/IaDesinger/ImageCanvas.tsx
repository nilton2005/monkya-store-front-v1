import { getSeason } from "lib/season";
import {
  Download,
  Eraser,
  Eye,
  EyeOff,
  RotateCcw,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import React, { useEffect, useRef, useState } from "react";
import { Image as KonvaImage, Layer, Line, Stage } from "react-konva";
import { useAppStore } from "storeIA/useAppStore";
import { cn } from "../../utils/cn";
import { Button } from "./ui/Button";

export const ImageCanvas: React.FC = () => {
  const {
    canvasImage,
    canvasZoom,
    setCanvasZoom,
    canvasPan,
    setCanvasPan,
    brushStrokes,
    addBrushStroke,
    clearBrushStrokes,
    showMasks,
    setShowMasks,
    selectedTool,
    isGenerating,
    brushSize,
    setBrushSize,
  } = useAppStore();

  const stageRef = useRef<any>(null);
  const [image, setImage] = useState<HTMLImageElement | null>(null);
  const [stageSize, setStageSize] = useState({ width: 800, height: 600 });
  const [isDrawing, setIsDrawing] = useState(false);
  const [currentStroke, setCurrentStroke] = useState<number[]>([]);

  // Load image and auto-fit when canvasImage changes
  useEffect(() => {
    if (canvasImage) {
      const img = new window.Image();
      img.onload = () => {
        setImage(img);

        // Only auto-fit if this is a new image (no existing zoom/pan state)
        if (canvasZoom === 1 && canvasPan.x === 0 && canvasPan.y === 0) {
          // Auto-fit image to canvas
          const isMobile = window.innerWidth < 768;
          const padding = isMobile ? 0.9 : 0.8; // Use more of the screen on mobile

          const scaleX = (stageSize.width * padding) / img.width;
          const scaleY = (stageSize.height * padding) / img.height;

          const maxZoom = isMobile ? 0.3 : 0.8;
          const optimalZoom = Math.min(scaleX, scaleY, maxZoom);

          setCanvasZoom(optimalZoom);

          // Center the image
          setCanvasPan({ x: 0, y: 0 });
        }
      };
      img.src = canvasImage;
    } else {
      setImage(null);
    }
  }, [
    canvasImage,
    stageSize,
    setCanvasZoom,
    setCanvasPan,
    canvasZoom,
    canvasPan,
  ]);

  // Handle stage resize
  useEffect(() => {
    const updateSize = () => {
      const container = document.getElementById("canvas-container");
      if (container) {
        setStageSize({
          width: container.offsetWidth,
          height: container.offsetHeight,
        });
      }
    };

    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  const handleMouseDown = (e: any) => {
    if (selectedTool !== "mask" || !image) return;

    setIsDrawing(true);
    const stage = e.target.getStage();
    const pos = stage.getPointerPosition();

    // Use Konva's getRelativePointerPosition for accurate coordinates
    const relativePos = stage.getRelativePointerPosition();

    // Calculate image bounds on the stage
    const imageX = (stageSize.width / canvasZoom - image.width) / 2;
    const imageY = (stageSize.height / canvasZoom - image.height) / 2;

    // Convert to image-relative coordinates
    const relativeX = relativePos.x - imageX;
    const relativeY = relativePos.y - imageY;

    // Check if click is within image bounds
    if (
      relativeX >= 0 &&
      relativeX <= image.width &&
      relativeY >= 0 &&
      relativeY <= image.height
    ) {
      setCurrentStroke([relativeX, relativeY]);
    }
  };

  const handleMouseMove = (e: any) => {
    if (!isDrawing || selectedTool !== "mask" || !image) return;

    const stage = e.target.getStage();
    const pos = stage.getPointerPosition();

    // Use Konva's getRelativePointerPosition for accurate coordinates
    const relativePos = stage.getRelativePointerPosition();

    // Calculate image bounds on the stage
    const imageX = (stageSize.width / canvasZoom - image.width) / 2;
    const imageY = (stageSize.height / canvasZoom - image.height) / 2;

    // Convert to image-relative coordinates
    const relativeX = relativePos.x - imageX;
    const relativeY = relativePos.y - imageY;

    // Check if within image bounds
    if (
      relativeX >= 0 &&
      relativeX <= image.width &&
      relativeY >= 0 &&
      relativeY <= image.height
    ) {
      setCurrentStroke([...currentStroke, relativeX, relativeY]);
    }
  };

  const handleMouseUp = () => {
    if (!isDrawing || currentStroke.length < 4) {
      setIsDrawing(false);
      setCurrentStroke([]);
      return;
    }

    setIsDrawing(false);
    addBrushStroke({
      id: `stroke-${Date.now()}`,
      points: currentStroke,
      brushSize,
      color: "#FFFFFF", // Default white color for mask
    });
    setCurrentStroke([]);
  };

  const handleZoom = (delta: number) => {
    const newZoom = Math.max(0.1, Math.min(3, canvasZoom + delta));
    setCanvasZoom(newZoom);
  };

  const handleReset = () => {
    if (image) {
      const isMobile = window.innerWidth < 768;
      const padding = isMobile ? 0.9 : 0.8;
      const scaleX = (stageSize.width * padding) / image.width;
      const scaleY = (stageSize.height * padding) / image.height;
      const maxZoom = isMobile ? 0.3 : 0.8;
      const optimalZoom = Math.min(scaleX, scaleY, maxZoom);

      setCanvasZoom(optimalZoom);
      setCanvasPan({ x: 0, y: 0 });
    }
  };

  const handleDownload = () => {
    if (canvasImage) {
      if (canvasImage.startsWith("data:")) {
        const link = document.createElement("a");
        link.href = canvasImage;
        link.download = `nano-banana-${Date.now()}.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }
    }
  };

  return (
    <div className="flex flex-col h-full">
      {/* Toolbar */}
      <div className="p-2 md:p-3 border-b border-monkya-cream/10 bg-monkya-canvas">
        <div className="flex items-center justify-between gap-2">
          {/* Left side - Zoom controls */}
          <div className="flex items-center space-x-1 md:space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleZoom(-0.1)}
              className="h-8 w-8 p-0"
            >
              <ZoomOut className="h-3 w-3 md:h-4 md:w-4" />
            </Button>
            <span className="text-xs md:text-sm text-monkya-cream/60 min-w-[40px] md:min-w-[60px] text-center">
              {Math.round(canvasZoom * 100)}%
            </span>
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleZoom(0.1)}
              className="h-8 w-8 p-0"
            >
              <ZoomIn className="h-3 w-3 md:h-4 md:w-4" />
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={handleReset}
              className="h-8 w-8 p-0 hidden sm:flex"
            >
              <RotateCcw className="h-3 w-3 md:h-4 md:w-4" />
            </Button>
          </div>

          {/* Right side - Tools and actions */}
          <div className="flex items-center space-x-1 md:space-x-2">
            {selectedTool === "mask" && (
              <>
                <div className="hidden sm:flex items-center space-x-2 mr-2">
                  <span className="text-xs text-monkya-cream/60">Pincel:</span>
                  <input
                    type="range"
                    min="5"
                    max="50"
                    value={brushSize}
                    onChange={(e) => setBrushSize(parseInt(e.target.value))}
                    className="w-12 md:w-16 h-2 bg-monkya-surface rounded-lg appearance-none cursor-pointer slider"
                  />
                  <span className="text-xs text-monkya-cream/60 w-6">
                    {brushSize}
                  </span>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={clearBrushStrokes}
                  disabled={brushStrokes.length === 0}
                  className="h-8 w-8 p-0"
                >
                  <Eraser className="h-3 w-3 md:h-4 md:w-4" />
                </Button>
              </>
            )}

            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowMasks(!showMasks)}
              className={cn(
                "h-8 p-2",
                showMasks && "bg-monkya-yellow/10 border-monkya-yellow/50",
              )}
            >
              {showMasks ? (
                <Eye className="h-3 w-3 md:h-4 md:w-4" />
              ) : (
                <EyeOff className="h-3 w-3 md:h-4 md:w-4" />
              )}
              <span className="hidden md:inline ml-2">Máscaras</span>
            </Button>

            {canvasImage && (
              <Button
                variant="secondary"
                size="sm"
                onClick={handleDownload}
                className="h-8 p-2"
              >
                <Download className="h-3 w-3 md:h-4 md:w-4" />
                <span className="hidden sm:inline ml-2">Descargar</span>
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Canvas Area */}
      <div
        id="canvas-container"
        className="flex-1 relative overflow-hidden bg-monkya-surface"
      >
        {!image && !isGenerating && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <img
                src={
                  getSeason() === "navidad"
                    ? "/navidad/mono-gorro.webp"
                    : "/brand/logo.png"
                }
                alt=""
                className="mx-auto mb-5 h-16 w-16 object-contain opacity-80"
              />
              <h2 className="text-xl font-medium text-monkya-cream/80 mb-2">
                Tu diseño aparecerá aquí
              </h2>
              <p className="text-monkya-cream/45 max-w-md">
                {selectedTool === "generate"
                  ? "Describe tu idea en el panel de la izquierda y presiona Generar."
                  : "Sube una imagen para empezar a editarla."}
              </p>
            </div>
          </div>
        )}

        {isGenerating && (
          <div className="absolute inset-0 flex items-center justify-center bg-monkya-canvas/50">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-monkya-yellow mb-4" />
              <p className="text-monkya-cream/80">Creando tu imagen...</p>
            </div>
          </div>
        )}

        <Stage
          ref={stageRef}
          width={stageSize.width}
          height={stageSize.height}
          scaleX={canvasZoom}
          scaleY={canvasZoom}
          x={canvasPan.x * canvasZoom}
          y={canvasPan.y * canvasZoom}
          draggable={selectedTool !== "mask"}
          onDragEnd={(e) => {
            setCanvasPan({
              x: e.target.x() / canvasZoom,
              y: e.target.y() / canvasZoom,
            });
          }}
          onMouseDown={handleMouseDown}
          onMousemove={handleMouseMove}
          onMouseup={handleMouseUp}
          style={{
            cursor: selectedTool === "mask" ? "crosshair" : "default",
          }}
        >
          <Layer>
            {image && (
              <KonvaImage
                image={image}
                x={(stageSize.width / canvasZoom - image.width) / 2}
                y={(stageSize.height / canvasZoom - image.height) / 2}
              />
            )}

            {/* Brush Strokes */}
            {showMasks &&
              brushStrokes.map((stroke) => (
                <Line
                  key={stroke.id}
                  points={stroke.points}
                  stroke="#A855F7"
                  strokeWidth={stroke.brushSize}
                  tension={0.5}
                  lineCap="round"
                  lineJoin="round"
                  globalCompositeOperation="source-over"
                  opacity={0.6}
                  x={(stageSize.width / canvasZoom - (image?.width || 0)) / 2}
                  y={(stageSize.height / canvasZoom - (image?.height || 0)) / 2}
                />
              ))}

            {/* Current stroke being drawn */}
            {isDrawing && currentStroke.length > 2 && (
              <Line
                points={currentStroke}
                stroke="#A855F7"
                strokeWidth={brushSize}
                tension={0.5}
                lineCap="round"
                lineJoin="round"
                globalCompositeOperation="source-over"
                opacity={0.6}
                x={(stageSize.width / canvasZoom - (image?.width || 0)) / 2}
                y={(stageSize.height / canvasZoom - (image?.height || 0)) / 2}
              />
            )}
          </Layer>
        </Stage>
      </div>

      {/* Status Bar */}
      <div className="p-3 border-t border-monkya-cream/10 bg-monkya-canvas">
        <div className="flex items-center justify-between text-xs text-monkya-cream/45">
          <div className="flex items-center space-x-4">
            {brushStrokes.length > 0 && (
              <span className="text-monkya-yellow">
                {brushStrokes.length} trazo
                {brushStrokes.length !== 1 ? "s" : ""} de pincel
              </span>
            )}
          </div>

          {/* Aviso de autoría exigido por la licencia AGPL-3.0 del editor base */}
          <div className="flex items-center gap-2">
            <span className="hidden md:inline">Gemini 2.5 Flash Image</span>
            <span className="hidden md:inline" aria-hidden>
              ·
            </span>
            <span>
              Basado en Nano Banana Editor © 2025 Mark Fulton ·{" "}
              <a
                href="https://www.gnu.org/licenses/agpl-3.0.html"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-2 hover:text-monkya-cream/70"
              >
                AGPL-3.0
              </a>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

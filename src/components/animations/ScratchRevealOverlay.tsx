"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Sparkles } from "lucide-react";
import { useLanguage } from "@/lib/i18n";

interface ScratchRevealOverlayProps {
  accentColor?: string;
  onFoilReady?: () => void;
  onRevealed?: () => void;
}

export function ScratchRevealOverlay({
  accentColor = "#ec6b91",
  onFoilReady,
  onRevealed,
}: ScratchRevealOverlayProps) {
  const { t } = useLanguage();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const strokeCountRef = useRef(0);
  const paintedRef = useRef(false);

  const [isRevealed, setIsRevealed] = useState(false);
  const [foilPainted, setFoilPainted] = useState(false);

  const drawFoil = () => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container || isRevealed) return;

    // Use offsetWidth/offsetHeight so CSS scale animations during reveal don't shrink the canvas
    const width = container.offsetWidth;
    const height = container.offsetHeight;
    if (width === 0 || height === 0) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = "source-over";

    // 100% opaque shimmering metallic pastel foil
    const grad = ctx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, "#f5d0dc");
    grad.addColorStop(0.28, "#f7e6cf");
    grad.addColorStop(0.55, "#e6d4f8");
    grad.addColorStop(0.8, "#f9d6e4");
    grad.addColorStop(1, "#f2dfb8");

    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    // Soft diagonal shimmer bands
    ctx.save();
    ctx.globalAlpha = 0.28;
    ctx.fillStyle = "#ffffff";
    for (let i = -height; i < width + height; i += 34) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i + 12, 0);
      ctx.lineTo(i - height + 12, height);
      ctx.lineTo(i - height, height);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();

    // Stardust speckles
    ctx.save();
    ctx.fillStyle = "rgba(255, 255, 255, 0.58)";
    for (let i = 0; i < 28; i++) {
      const sx = (((i * 53) % 96) / 100) * width;
      const sy = (((i * 37) % 92) / 100) * height;
      ctx.beginPath();
      ctx.arc(sx, sy, (i % 2) + 1.2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // Subtle inner dashed frame
    ctx.save();
    ctx.strokeStyle = accentColor;
    ctx.globalAlpha = 0.34;
    ctx.lineWidth = 1.5;
    ctx.setLineDash([5, 5]);
    ctx.strokeRect(8, 8, width - 16, height - 16);
    ctx.restore();

    // Centered prompt printed on the foil
    ctx.save();
    ctx.fillStyle = "#4c3557";
    ctx.font = "600 13px sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(t.scratchHint, width / 2, height / 2);
    ctx.restore();

    if (!paintedRef.current) {
      paintedRef.current = true;
      setFoilPainted(true);
      onFoilReady?.();
    }
  };

  // Paint synchronously before browser paints the frame so text NEVER flashes
  useLayoutEffect(() => {
    drawFoil();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [accentColor, t.scratchHint, isRevealed]);

  // Repaint cleanly if container resizes before user starts scratching
  useEffect(() => {
    const container = containerRef.current;
    if (!container || isRevealed) return;
    const observer = new ResizeObserver(() => {
      if (strokeCountRef.current === 0) {
        drawFoil();
      }
    });
    observer.observe(container);
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isRevealed]);

  const checkClearedRatio = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    const { width, height } = canvas;
    if (width === 0 || height === 0) return;

    const data = ctx.getImageData(0, 0, width, height).data;
    let transparentPixels = 0;
    let sampledPixels = 0;

    for (let i = 3; i < data.length; i += 64) {
      sampledPixels += 1;
      if (data[i] < 40) {
        transparentPixels += 1;
      }
    }

    if (sampledPixels > 0 && transparentPixels / sampledPixels >= 0.45) {
      setIsRevealed(true);
      onRevealed?.();
    }
  };

  const getLocalPoint = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.offsetWidth / (rect.width || 1);
    const scaleY = canvas.offsetHeight / (rect.height || 1);
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
    };
  };

  const scratchTo = (point: { x: number; y: number }) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = "destination-out";
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = 36;

    const prev = lastPointRef.current ?? point;
    ctx.beginPath();
    ctx.moveTo(prev.x, prev.y);
    ctx.lineTo(point.x, point.y);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(point.x, point.y, 18, 0, Math.PI * 2);
    ctx.fill();

    lastPointRef.current = point;
    strokeCountRef.current += 1;

    if (strokeCountRef.current % 10 === 0) {
      checkClearedRatio();
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.stopPropagation();
    e.currentTarget.setPointerCapture(e.pointerId);
    isDrawingRef.current = true;
    const pt = getLocalPoint(e);
    lastPointRef.current = pt;
    scratchTo(pt);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current) return;
    e.stopPropagation();
    scratchTo(getLocalPoint(e));
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current) return;
    e.stopPropagation();
    isDrawingRef.current = false;
    lastPointRef.current = null;
    checkClearedRatio();
  };

  if (isRevealed) return null;

  return (
    <div
      ref={containerRef}
      data-export-ignore="true"
      style={{
        background: foilPainted
          ? "transparent"
          : "linear-gradient(135deg, #f5d0dc 0%, #f7e6cf 35%, #e6d4f8 70%, #f2dfb8 100%)",
      }}
      className="absolute inset-0 z-30 overflow-hidden rounded-2xl shadow-sm"
    >
      <canvas
        ref={canvasRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        style={{ touchAction: "none" }}
        className="h-full w-full cursor-pointer"
      />

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setIsRevealed(true);
          onRevealed?.();
        }}
        className="absolute bottom-2 right-2 inline-flex items-center gap-1 rounded-full bg-white/85 px-2.5 py-1 text-[10px] font-semibold text-[#5a4566] shadow-xs backdrop-blur-xs transition hover:bg-white"
      >
        <Sparkles className="h-3 w-3 text-rose-400" />
        <span>{t.scratchRevealAll}</span>
      </button>
    </div>
  );
}

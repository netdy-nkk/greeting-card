"use client";

import { forwardRef, useState } from "react";
import { motion } from "framer-motion";
import type { GreetingCard } from "@/types/card";
import {
  getFontClassName,
  getPatternClassName,
  parseBackgroundConfig,
} from "@/lib/card-utils";
import { DecorationSvg } from "@/components/animations/DecorationSvg";
import {
  CardAmbientEffects,
  TypewriterText,
} from "@/components/animations/CardAmbientEffects";
import { ScratchRevealOverlay } from "@/components/animations/ScratchRevealOverlay";
import { useLanguage } from "@/lib/i18n";

interface GreetingCardCanvasProps {
  card: GreetingCard;
  compact?: boolean;
  interactive?: boolean;
  animateReveal?: boolean;
  className?: string;
}

export const GreetingCardCanvas = forwardRef<
  HTMLDivElement,
  GreetingCardCanvasProps
>(function GreetingCardCanvas(
  {
    card,
    compact = false,
    interactive = true,
    animateReveal = false,
    className = "",
  },
  ref
) {
  const { t } = useLanguage();
  const bg = parseBackgroundConfig(card.background);
  const fontClass = getFontClassName(card.font_family);
  const patternClass = getPatternClassName(bg.pattern);
  const anim = card.animation_settings;

  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [foilReady, setFoilReady] = useState(false);

  const isScratchMain =
    Boolean(anim.scratchToReveal) &&
    anim.scratchTarget !== "secret" &&
    animateReveal &&
    !compact;
  const isScratchSecret =
    Boolean(anim.scratchToReveal) &&
    anim.scratchTarget === "secret" &&
    animateReveal &&
    !compact;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!interactive || !anim.parallaxBackground || compact) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: relX * 8, y: relY * -8 });
  };

  const handleMouseLeave = () => {
    if (tilt.x !== 0 || tilt.y !== 0) {
      setTilt({ x: 0, y: 0 });
    }
  };

  const isEditorial = bg.layout === "editorial";
  const isPolaroid = bg.layout === "polaroid";
  const isClassic = bg.layout === "classic";

  const galleryImages = bg.galleryImages?.filter(Boolean) ?? [];

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        background: bg.value,
        color: card.text_color,
        transform:
          interactive && anim.parallaxBackground && !compact
            ? `perspective(950px) rotateX(${tilt.y}deg) rotateY(${tilt.x}deg)`
            : undefined,
        transition: "transform 220ms ease-out",
      }}
      className={`relative overflow-hidden rounded-[28px] border border-white/60 shadow-[0_24px_60px_-18px_rgba(52,30,78,0.28)] ${
        anim.glowingEffects ? "animate-glow-pulse" : ""
      } ${compact ? "p-5" : "p-7 sm:p-10"} ${fontClass} ${className}`}
    >
      {/* Decorative pattern layer */}
      {patternClass && (
        <div
          className={`pointer-events-none absolute inset-0 opacity-75 ${patternClass}`}
          aria-hidden="true"
        />
      )}

      {/* Soft inner frame */}
      <div
        className={`pointer-events-none absolute inset-3 rounded-[20px] border ${
          isClassic ? "border-current/25" : "border-white/35"
        }`}
        aria-hidden="true"
      />

      {/* Ambient sparkles & falling petals */}
      <CardAmbientEffects
        settings={anim}
        accentColor={bg.accentColor}
        compact={compact}
      />

      {/* Placed SVG decorations */}
      {card.decorations.map((deco, index) => (
        <div
          key={deco.id}
          style={{
            left: `${deco.x}%`,
            top: `${deco.y}%`,
            transform: `translate(-50%, -50%) rotate(${deco.rotation}deg) scale(${
              compact ? deco.scale * 0.68 : deco.scale
            })`,
            animationDelay: `${(index % 4) * 0.7}s`,
          }}
          className={`pointer-events-none absolute z-10 ${
            anim.floatingElements ? "animate-float-slow" : ""
          }`}
        >
          <DecorationSvg
            type={deco.type}
            accentColor={bg.accentColor}
            size={compact ? 30 : 40}
          />
        </div>
      ))}

      {/* Main Card Content */}
      <div
        className={`relative z-20 flex h-full flex-col justify-between gap-4 ${
          isEditorial ? "items-start text-left" : "items-center text-center"
        }`}
      >
        {/* Recipient pill */}
        <motion.div
          initial={animateReveal && anim.fadeInText ? { opacity: 0, y: 10 } : false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="inline-flex items-center gap-2 rounded-full border border-current/15 bg-white/20 px-3.5 py-1 text-xs font-semibold tracking-wider uppercase backdrop-blur-sm"
        >
          <span
            className="h-1.5 w-1.5 rounded-full"
            style={{ backgroundColor: bg.accentColor }}
          />
          <span>
            {t.forLabel} {card.recipient_name || t.toPlaceholder}
          </span>
        </motion.div>

        {/* Optional personal image */}
        {card.image_url && (
          <div
            className={`overflow-hidden ${
              isPolaroid
                ? "rounded-xl bg-white p-2 pb-4 shadow-md"
                : "rounded-2xl border-2 border-white/60 shadow-md"
            } ${compact ? "max-h-24 w-28" : "max-h-48 w-full max-w-[260px]"}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={card.image_url}
              alt="Personal greeting card photo"
              crossOrigin="anonymous"
              className="h-full w-full rounded-lg object-cover"
            />
          </div>
        )}

        {/* Title & Message */}
        <div className="my-auto flex w-full min-w-0 flex-col gap-3">
          <motion.h2
            initial={
              animateReveal && anim.fadeInText ? { opacity: 0, y: 14 } : false
            }
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className={`break-words font-bold leading-tight tracking-tight ${
              compact ? "text-xl sm:text-2xl" : "text-2xl sm:text-4xl"
            }`}
          >
            {card.title}
          </motion.h2>

          <div
            className={`h-0.5 w-14 rounded-full opacity-75 ${
              isEditorial ? "" : "mx-auto"
            }`}
            style={{ backgroundColor: bg.accentColor }}
          />

          <div className="relative mx-auto w-full max-w-md rounded-2xl px-4 py-4">
            <motion.p
              initial={
                animateReveal && anim.fadeInText && !isScratchMain
                  ? { opacity: 0, y: 12 }
                  : false
              }
              animate={{ opacity: isScratchMain && !foilReady ? 0 : 1, y: 0 }}
              transition={{ duration: isScratchMain ? 0 : 0.65, delay: isScratchMain ? 0 : 0.22 }}
              className={`break-words whitespace-pre-line leading-relaxed opacity-92 ${
                compact
                  ? "line-clamp-3 text-xs sm:text-sm"
                  : "min-h-[84px] text-sm sm:text-lg"
              }`}
            >
              <TypewriterText
                text={card.message}
                enabled={
                  animateReveal &&
                  anim.typewriterText &&
                  !isScratchMain &&
                  !compact
                }
              />
            </motion.p>

            {/* Full interactive metallic scratch foil on main message */}
            {isScratchMain && (
              <ScratchRevealOverlay
                accentColor={bg.accentColor}
                onFoilReady={() => setFoilReady(true)}
              />
            )}

            {/* Preview badge in Studio when scratching main message */}
            {anim.scratchToReveal &&
              anim.scratchTarget !== "secret" &&
              !animateReveal &&
              !compact && (
                <div
                  data-export-ignore="true"
                  className="mt-2 inline-flex items-center gap-1 rounded-full border border-rose-300/60 bg-white/75 px-3 py-1 text-[11px] font-semibold text-rose-600 shadow-xs backdrop-blur-xs"
                >
                  <span>{t.scratchBadge}</span>
                </div>
              )}
          </div>

          {/* Dedicated Secret Scratch Box (only when secret mode is active) */}
          {bg.additionalMessage && !compact && anim.scratchToReveal && anim.scratchTarget === "secret" && (
            <div className="relative mx-auto mt-1 w-full max-w-sm rounded-2xl border border-dashed border-current/25 bg-white/30 px-4 py-4 backdrop-blur-xs">
              <p
                style={{ opacity: isScratchSecret && !foilReady ? 0 : 1 }}
                className="min-h-[44px] flex items-center justify-center text-sm font-semibold sm:text-base"
              >
                {bg.additionalMessage}
              </p>

              {isScratchSecret ? (
                <ScratchRevealOverlay
                  accentColor={bg.accentColor}
                  onFoilReady={() => setFoilReady(true)}
                />
              ) : (
                <span
                  data-export-ignore="true"
                  className="mt-1.5 inline-block rounded-full bg-white/80 px-2.5 py-0.5 text-[10px] font-semibold text-rose-600"
                >
                  {t.scratchSecretBadge}
                </span>
              )}
            </div>
          )}
        </div>

        {/* Optional Photo Gallery Strip */}
        {galleryImages.length > 0 && !compact && (
          <div className="flex w-full justify-center gap-2.5 pt-1">
            {galleryImages.slice(0, 3).map((src, idx) => (
              <div
                key={`gallery-${idx}`}
                className="h-16 w-16 overflow-hidden rounded-xl border-2 border-white/75 bg-white/40 shadow-sm"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={src}
                  alt={`Memory ${idx + 1}`}
                  crossOrigin="anonymous"
                  className="h-full w-full object-cover"
                />
              </div>
            ))}
          </div>
        )}

        {/* Signature & Sender */}
        <motion.div
          initial={
            animateReveal && anim.fadeInText ? { opacity: 0, y: 10 } : false
          }
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.32 }}
          className={`mt-2 flex w-full flex-col gap-0.5 border-t border-current/15 pt-3 ${
            isEditorial ? "items-start" : "items-center"
          }`}
        >
          {card.signature && (
            <span className="card-font-dancing text-lg opacity-90 sm:text-xl">
              {card.signature}
            </span>
          )}
          <span className="text-xs font-semibold tracking-wider uppercase opacity-75">
            {t.fromPrefix} {card.sender_name || t.fromPlaceholder}
          </span>
        </motion.div>
      </div>
    </div>
  );
});

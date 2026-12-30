"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  Download,
  Heart,
  Loader2,
  MailOpen,
  RotateCcw,
  Share2,
  Sparkles,
  Volume2,
  VolumeX,
  Wand2,
} from "lucide-react";
import type { GreetingCard } from "@/types/card";
import { parseBackgroundConfig } from "@/lib/card-utils";
import { exportCardAsPng } from "@/lib/export-image";
import { AmbientMusicPlayer } from "@/lib/music";
import { useLanguage } from "@/lib/i18n";
import { GreetingCardCanvas } from "@/components/card-viewer/GreetingCardCanvas";
import { DecorationSvg } from "@/components/animations/DecorationSvg";

interface EnvelopeOpeningExperienceProps {
  card: GreetingCard;
}

type Stage = "sealed" | "unsealing" | "lifting" | "revealed";

export function EnvelopeOpeningExperience({
  card,
}: EnvelopeOpeningExperienceProps) {
  const { t } = useLanguage();
  const [stage, setStage] = useState<Stage>("sealed");
  const [isExporting, setIsExporting] = useState(false);
  const [sharedCopied, setSharedCopied] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const [floatingHearts, setFloatingHearts] = useState<
    { id: number; left: number; size: number; delay: number }[]
  >([]);

  const cardExportRef = useRef<HTMLDivElement | null>(null);
  const musicPlayerRef = useRef<AmbientMusicPlayer | null>(null);
  const viewRecordedRef = useRef(false);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  const bg = parseBackgroundConfig(card.background);
  const hasMusic = Boolean(card.music_url && card.music_url !== "none");

  const clearTimers = () => {
    timersRef.current.forEach((id) => clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => {
    musicPlayerRef.current = new AmbientMusicPlayer();
    return () => {
      clearTimers();
      musicPlayerRef.current?.stop();
    };
  }, []);

  useEffect(() => {
    if (!hasMusic) return;
    if (musicOn) {
      musicPlayerRef.current?.start(card.music_url);
    } else {
      musicPlayerRef.current?.stop();
    }
  }, [musicOn, hasMusic, card.music_url]);

  const spawnFloatingHearts = () => {
    const batchId = Date.now();
    const newHearts = Array.from({ length: 7 }).map((_, i) => ({
      id: batchId + i,
      left: 14 + Math.random() * 72,
      size: 16 + Math.round(Math.random() * 14),
      delay: i * 0.08,
    }));
    setFloatingHearts((prev) => [...prev.slice(-14), ...newHearts]);
    setTimeout(() => {
      setFloatingHearts((prev) =>
        prev.filter((h) => !newHearts.some((n) => n.id === h.id))
      );
    }, 2200);
  };

  const trackEvent = (eventType: "view" | "download" | "share") => {
    void fetch(`/api/cards/${encodeURIComponent(card.slug)}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ event_type: eventType }),
    }).catch(() => {});
  };

  const handleOpenEnvelope = () => {
    if (stage !== "sealed") return;
    clearTimers();

    if (!viewRecordedRef.current) {
      viewRecordedRef.current = true;
      trackEvent("view");
    }

    if (hasMusic) {
      setMusicOn(true);
    }

    // Step 1: Break wax seal & smoothly open 3D top flap
    setStage("unsealing");

    // Step 2: Slide the greeting card up and out of the open pocket
    const t1 = setTimeout(() => {
      setStage("lifting");
    }, 520);

    // Step 3: Transition smoothly to the full interactive greeting card
    const t2 = setTimeout(() => {
      setStage("revealed");
      spawnFloatingHearts();
    }, 1350);

    timersRef.current.push(t1, t2);
  };

  const handleReplay = () => {
    clearTimers();
    setStage("sealed");
  };

  const handleDownloadPng = async () => {
    if (!cardExportRef.current || isExporting) return;
    setIsExporting(true);
    try {
      await exportCardAsPng(
        cardExportRef.current,
        `${card.title}-${card.recipient_name}.png`
      );
      trackEvent("download");
    } finally {
      setIsExporting(false);
    }
  };

  const handleShareCard = async () => {
    const shareUrl =
      typeof window !== "undefined" ? window.location.href : "";
    trackEvent("share");

    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title: card.title,
          url: shareUrl,
        });
        return;
      } catch {
        // fallback to clipboard
      }
    }

    try {
      await navigator.clipboard.writeText(shareUrl);
      setSharedCopied(true);
      setTimeout(() => setSharedCopied(false), 2000);
    } catch {
      setSharedCopied(false);
    }
  };

  const isOpening = stage === "unsealing" || stage === "lifting";
  const isRibbon = card.animation_settings.openingEffect === "envelope-ribbon";
  const isSparkle = card.animation_settings.openingEffect === "envelope-sparkle";

  return (
    <main className="relative flex min-h-[calc(100vh-76px)] flex-col items-center justify-center overflow-hidden px-4 py-8 sm:px-6">
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <div className="animate-float-slow absolute left-[8%] top-20 opacity-60">
          <DecorationSvg type="sparkles" accentColor={bg.accentColor} size={30} />
        </div>
        <div
          className="animate-float-gentle absolute right-[10%] top-28 opacity-65"
          style={{ animationDelay: "1s" }}
        >
          <DecorationSvg type="hearts" accentColor={bg.accentColor} size={28} />
        </div>
      </div>

      {hasMusic && stage !== "sealed" && (
        <div className="fixed right-4 top-20 z-30 sm:right-6">
          <button
            type="button"
            onClick={() => setMusicOn((prev) => !prev)}
            className="glass-pill inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold text-[#3c3047] shadow-sm transition hover:bg-white"
          >
            {musicOn ? (
              <>
                <Volume2 className="h-3.5 w-3.5 text-rose-500" />
                <span>{t.musicOn}</span>
              </>
            ) : (
              <>
                <VolumeX className="h-3.5 w-3.5 text-[#8d7f9c]" />
                <span>{t.musicOff}</span>
              </>
            )}
          </button>
        </div>
      )}

      <AnimatePresence mode="wait" initial={false}>
        {stage !== "revealed" ? (
          <motion.section
            key="envelope-stage"
            initial={{ opacity: 1, y: 0 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="relative z-10 flex w-full max-w-md flex-col items-center text-center"
          >
            <span className="glass-pill inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-semibold text-rose-600 shadow-xs">
              <Sparkles className="h-3.5 w-3.5" />
              <span>{t.specialDelivery}</span>
            </span>

            <h1 className="mt-3.5 font-serif text-3xl font-bold text-[#241b2c] sm:text-4xl">
              {t.specialMessage}
            </h1>

            <p className="mt-2 text-sm text-[#61556e]">
              {t.forLabel}{" "}
              <span className="font-semibold text-[#241b2c]">
                {card.recipient_name}
              </span>{" "}
              · {t.fromPrefix}{" "}
              <span className="font-semibold text-[#241b2c]">
                {card.sender_name}
              </span>
            </p>

            {/* REALISTIC 3D LAYERED PAPER ENVELOPE */}
            <div className="relative mt-12 w-full max-w-[350px] pt-16 select-none">
              <motion.div
                whileHover={
                  stage === "sealed" ? { y: -6, rotate: -0.6 } : undefined
                }
                animate={stage === "lifting" ? { y: 26 } : { y: 0 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                onClick={handleOpenEnvelope}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleOpenEnvelope();
                  }
                }}
                aria-label={t.openCardBtn}
                style={{ perspective: "1100px" }}
                className="relative mx-auto aspect-[1.48/1] w-full cursor-pointer focus:outline-none"
              >
                {/* Soft ambient floor shadow */}
                <div
                  className="pointer-events-none absolute -bottom-5 left-[8%] right-[8%] h-8 rounded-full bg-[#2b1838]/20 blur-xl"
                  aria-hidden="true"
                />

                {/* LAYER 1 (z-10): Envelope back wall & cream inner lining */}
                <div
                  style={{ backgroundColor: bg.envelopeColor }}
                  className="absolute inset-0 z-10 overflow-hidden rounded-2xl shadow-[0_18px_45px_-12px_rgba(45,25,65,0.28)]"
                >
                  {/* Subtle darker inner paper cavity */}
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(20,10,30,0.22) 0%, rgba(20,10,30,0.06) 55%, rgba(255,255,255,0.08) 100%)",
                    }}
                  />
                  {/* Delicate cream stationery lining inside the envelope */}
                  <div className="absolute inset-x-3 top-2 bottom-3 rounded-xl bg-[#fffaf5]/45" />
                </div>

                {/* LAYER 2 (z-20): Actual Greeting Card tucked INSIDE the envelope */}
                <motion.div
                  initial={false}
                  animate={
                    stage === "lifting"
                      ? { y: -118, scale: 1.02, rotate: -0.5 }
                      : stage === "unsealing"
                      ? { y: -14, scale: 0.96, rotate: 0 }
                      : { y: 10, scale: 0.94, rotate: 0 }
                  }
                  transition={{
                    duration: stage === "lifting" ? 0.72 : 0.4,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{
                    background: bg.value,
                    color: card.text_color,
                  }}
                  className="pointer-events-none absolute inset-x-5 top-3 bottom-3 z-20 flex flex-col items-center justify-start overflow-hidden rounded-xl border border-white/85 px-5 pt-5 text-center shadow-[0_10px_28px_-8px_rgba(38,20,58,0.25)]"
                >
                  <div className="h-1 w-10 rounded-full opacity-50" style={{ backgroundColor: bg.accentColor }} />
                  <p className="mt-2.5 line-clamp-2 font-serif text-base font-bold leading-snug">
                    {card.title}
                  </p>
                  {!(
                    card.animation_settings.scratchToReveal &&
                    card.animation_settings.scratchTarget !== "secret"
                  ) && (
                    <p className="mt-1.5 line-clamp-2 text-[11px] opacity-75">
                      {card.message}
                    </p>
                  )}
                </motion.div>

                {/* LAYER 3 (z-30): 100% OPAQUE Folded Front Pocket (hides card until it slides out!) */}
                <div
                  className="pointer-events-none absolute inset-0 z-30 overflow-hidden rounded-2xl"
                  aria-hidden="true"
                >
                  <svg
                    viewBox="0 0 400 270"
                    className="h-full w-full"
                    preserveAspectRatio="none"
                  >
                    <defs>
                      <filter id="foldShadow" x="-10%" y="-10%" width="120%" height="120%">
                        <feDropShadow
                          dx="0"
                          dy="-2"
                          stdDeviation="3"
                          floodColor="#1f102b"
                          floodOpacity="0.14"
                        />
                      </filter>
                    </defs>

                    {/* Left folded wing (opaque) */}
                    <polygon
                      points="0,0 198,136 0,270"
                      fill={bg.envelopeColor}
                    />
                    <polygon
                      points="0,0 198,136 0,270"
                      fill="rgba(0,0,0,0.045)"
                    />

                    {/* Right folded wing (opaque) */}
                    <polygon
                      points="400,0 202,136 400,270"
                      fill={bg.envelopeColor}
                    />
                    <polygon
                      points="400,0 202,136 400,270"
                      fill="rgba(0,0,0,0.085)"
                    />

                    {/* Bottom overlapping triangle flap (opaque with subtle seam shadow) */}
                    <path
                      d="M 0 270 L 184 128 Q 200 116 216 128 L 400 270 Z"
                      fill={bg.envelopeColor}
                      filter="url(#foldShadow)"
                    />
                    <path
                      d="M 0 270 L 184 128 Q 200 116 216 128 L 400 270 Z"
                      fill="rgba(255,255,255,0.12)"
                    />

                    {/* Subtle paper crease highlight lines */}
                    <line
                      x1="0"
                      y1="270"
                      x2="188"
                      y2="126"
                      stroke="rgba(255,255,255,0.28)"
                      strokeWidth="1"
                    />
                    <line
                      x1="400"
                      y1="270"
                      x2="212"
                      y2="126"
                      stroke="rgba(255,255,255,0.2)"
                      strokeWidth="1"
                    />
                  </svg>

                  {/* Optional silk ribbon band across front pocket */}
                  {isRibbon && (
                    <motion.div
                      animate={
                        isOpening ? { opacity: 0, scaleY: 0.2 } : { opacity: 1, scaleY: 1 }
                      }
                      transition={{ duration: 0.3 }}
                      className="absolute inset-x-0 top-[52%] h-3.5 -translate-y-1/2 bg-white/55 shadow-xs backdrop-blur-[1px]"
                    />
                  )}
                </div>

                {/* LAYER 4: Hinged 3D Top Flap (swings forward toward viewer & folds up -180deg) */}
                <motion.div
                  initial={false}
                  animate={isOpening ? { rotateX: -180 } : { rotateX: 0 }}
                  transition={{
                    duration: 0.62,
                    ease: [0.4, 0, 0.2, 1],
                  }}
                  style={{
                    transformOrigin: "top center",
                    transformStyle: "preserve-3d",
                    zIndex: stage === "lifting" ? 15 : 40,
                  }}
                  className="pointer-events-none absolute inset-x-0 top-0 h-[58%]"
                >
                  {/* Front face of top flap (visible when closed, tip pointing DOWN) */}
                  <div
                    style={{ backfaceVisibility: "hidden" }}
                    className="absolute inset-0 overflow-hidden rounded-t-2xl"
                  >
                    <svg
                      viewBox="0 0 400 160"
                      className="h-full w-full drop-shadow-[0_6px_10px_rgba(32,16,48,0.18)]"
                      preserveAspectRatio="none"
                    >
                      <path
                        d="M 0 0 L 400 0 L 218 144 Q 200 158 182 144 Z"
                        fill={bg.envelopeColor}
                      />
                      <path
                        d="M 0 0 L 400 0 L 218 144 Q 200 158 182 144 Z"
                        fill="rgba(255,255,255,0.16)"
                      />
                      <path
                        d="M 1 0 L 182 144 Q 200 158 218 144 L 399 0"
                        fill="none"
                        stroke="rgba(255,255,255,0.32)"
                        strokeWidth="1.2"
                      />
                    </svg>
                  </div>

                  {/* Inside face of top flap (mirrored vertically so when rotated -180deg, base stays at hinge & tip points UP!) */}
                  <div
                    style={{
                      backfaceVisibility: "hidden",
                      transform: "rotateX(180deg)",
                    }}
                    className="absolute inset-0 overflow-hidden rounded-b-2xl"
                  >
                    <svg
                      viewBox="0 0 400 160"
                      className="h-full w-full"
                      preserveAspectRatio="none"
                    >
                      <path
                        d="M 0 160 L 400 160 L 218 16 Q 200 2 182 16 Z"
                        fill={bg.envelopeColor}
                      />
                      <path
                        d="M 14 152 L 386 152 L 214 24 Q 200 14 186 24 Z"
                        fill="#fff9f2"
                        fillOpacity="0.9"
                      />
                    </svg>
                  </div>
                </motion.div>

                {/* LAYER 5 (z-50): Realistic Embossed Wax Seal / Medallion on the flap tip */}
                <motion.div
                  initial={false}
                  animate={
                    isOpening
                      ? { scale: 1.25, opacity: 0, y: -12 }
                      : { scale: [1, 1.04, 1], opacity: 1, y: 0 }
                  }
                  transition={
                    isOpening
                      ? { duration: 0.28, ease: "easeOut" }
                      : { repeat: Infinity, duration: 2.8, ease: "easeInOut" }
                  }
                  className="pointer-events-none absolute left-1/2 top-[54%] z-50 -translate-x-1/2 -translate-y-1/2"
                >
                  <div
                    style={{
                      background: isSparkle
                        ? "radial-gradient(circle at 32% 30%, #ffe699 0%, #eab349 62%, #c98a22 100%)"
                        : "radial-gradient(circle at 32% 30%, #f47296 0%, #d93866 62%, #a61e48 100%)",
                    }}
                    className="flex h-13 w-13 items-center justify-center rounded-full border-2 border-white/50 shadow-[0_6px_16px_rgba(120,20,55,0.35),inset_0_2px_4px_rgba(255,255,255,0.45)]"
                  >
                    <div className="flex h-9 w-9 items-center justify-center rounded-full border border-white/35">
                      {isSparkle ? (
                        <Sparkles className="h-4 w-4 text-white drop-shadow-xs" />
                      ) : (
                        <Heart className="h-4 w-4 fill-white/95 text-white drop-shadow-xs" />
                      )}
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            </div>

            <motion.button
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={handleOpenEnvelope}
              disabled={stage !== "sealed"}
              className="mt-10 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-rose-500 via-pink-500 to-violet-500 px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-rose-300/50 transition disabled:opacity-70"
            >
              <MailOpen className="h-4 w-4" />
              <span>{isOpening ? t.openingBtn : t.openCardBtn}</span>
            </motion.button>
          </motion.section>
        ) : (
          <motion.section
            key="card-revealed-stage"
            initial={{ opacity: 0, scale: 0.92, y: 28 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 200, damping: 22 }}
            className="relative z-10 flex w-full max-w-md flex-col items-center"
          >
            <div className="relative w-full">
              <GreetingCardCanvas
                ref={cardExportRef}
                card={card}
                interactive
                animateReveal
                className="min-h-[500px] w-full sm:min-h-[540px]"
              />

              {/* Dreamy floating hearts overlay when revealed or tapped */}
              <div
                className="pointer-events-none absolute inset-0 overflow-hidden rounded-[28px]"
                aria-hidden="true"
              >
                <AnimatePresence>
                  {floatingHearts.map((h) => (
                    <motion.span
                      key={h.id}
                      initial={{ opacity: 0, y: 40, scale: 0.6 }}
                      animate={{ opacity: [0, 0.95, 0], y: -260, scale: 1.1 }}
                      exit={{ opacity: 0 }}
                      transition={{
                        duration: 1.8,
                        delay: h.delay,
                        ease: "easeOut",
                      }}
                      style={{ left: `${h.left}%`, bottom: "16%" }}
                      className="absolute"
                    >
                      <Heart
                        style={{ width: h.size, height: h.size }}
                        className="fill-rose-400 text-rose-400 drop-shadow-sm"
                      />
                    </motion.span>
                  ))}
                </AnimatePresence>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="glass-panel mt-5 flex w-full flex-col gap-2.5 rounded-3xl p-3.5"
            >
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  disabled={isExporting}
                  onClick={handleDownloadPng}
                  className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#271f2e] px-3 py-2.5 text-xs font-semibold text-white transition hover:bg-[#3a2d45] disabled:opacity-60"
                >
                  {isExporting ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <Download className="h-3.5 w-3.5" />
                  )}
                  <span className="truncate">
                    {isExporting ? t.exportingPng : t.downloadPng}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={handleShareCard}
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-purple-200 bg-white px-3 py-2.5 text-xs font-semibold text-[#3c3047]"
                >
                  {sharedCopied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-500" />
                      <span>{t.linkCopied}</span>
                    </>
                  ) : (
                    <>
                      <Share2 className="h-3.5 w-3.5" />
                      <span>{t.shareCard}</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={spawnFloatingHearts}
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-rose-200 bg-rose-50 px-3 py-2.5 text-xs font-semibold text-rose-600 transition hover:bg-rose-100"
                >
                  <Heart className="h-3.5 w-3.5 fill-rose-500 text-rose-500" />
                  <span>{t.sendHeart}</span>
                </button>
              </div>

              <div className="flex items-center justify-between gap-2 pt-1">
                <button
                  type="button"
                  onClick={handleReplay}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#6f617d] hover:text-[#241b2c]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>{t.replay}</span>
                </button>

                <Link
                  href="/create"
                  className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-rose-500 via-pink-500 to-violet-500 px-5 py-2 text-xs font-semibold text-white shadow-sm transition hover:scale-[1.02]"
                >
                  <Wand2 className="h-3.5 w-3.5" />
                  <span>{t.createOwn}</span>
                </Link>
              </div>
            </motion.div>
          </motion.section>
        )}
      </AnimatePresence>
    </main>
  );
}

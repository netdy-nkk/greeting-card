"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import confetti from "canvas-confetti";
import {
  Check,
  Download,
  Heart,
  Loader2,
  MailOpen,
  PartyPopper,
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

type Stage = "sealed" | "opening" | "revealed";

export function EnvelopeOpeningExperience({
  card,
}: EnvelopeOpeningExperienceProps) {
  const { t } = useLanguage();
  const [stage, setStage] = useState<Stage>("sealed");
  const [isExporting, setIsExporting] = useState(false);
  const [sharedCopied, setSharedCopied] = useState(false);
  const [musicOn, setMusicOn] = useState(false);

  const cardExportRef = useRef<HTMLDivElement | null>(null);
  const musicPlayerRef = useRef<AmbientMusicPlayer | null>(null);
  const viewRecordedRef = useRef(false);

  const bg = parseBackgroundConfig(card.background);
  const hasMusic = Boolean(card.music_url && card.music_url !== "none");

  useEffect(() => {
    musicPlayerRef.current = new AmbientMusicPlayer();
    return () => {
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

  const fireCelebrationConfetti = () => {
    void confetti({
      particleCount: 80,
      spread: 75,
      origin: { y: 0.6 },
      colors: [bg.accentColor, "#ec6b91", "#8b6ff0", "#f7cb72"],
    });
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
    setStage("opening");

    if (!viewRecordedRef.current) {
      viewRecordedRef.current = true;
      trackEvent("view");
    }

    if (hasMusic) {
      setMusicOn(true);
    }

    setTimeout(() => {
      setStage("revealed");
      if (card.animation_settings.confetti) {
        fireCelebrationConfetti();
      }
    }, 850);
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
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: -20 }}
            transition={{ duration: 0.45 }}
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

            {/* Animated Envelope */}
            <motion.div
              whileHover={stage === "sealed" ? { y: -6, scale: 1.02 } : undefined}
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
              className="relative mt-9 w-full max-w-[340px] cursor-pointer select-none focus:outline-none"
            >
              <div
                style={{ backgroundColor: bg.envelopeColor }}
                className="pointer-events-none absolute -inset-4 rounded-[34px] opacity-30 blur-2xl"
              />

              <div
                style={{ backgroundColor: bg.envelopeColor }}
                className="relative aspect-[4/2.8] w-full overflow-visible rounded-3xl shadow-[0_24px_60px_-15px_rgba(61,35,89,0.35)]"
              >
                <motion.div
                  initial={{ y: 0 }}
                  animate={stage === "opening" ? { y: -70 } : { y: 0 }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-x-5 top-4 bottom-4 z-10 flex flex-col items-center justify-center rounded-2xl bg-white/95 p-4 shadow-md"
                >
                  <p className="font-serif text-base font-bold text-[#2f233b]">
                    {card.title}
                  </p>
                </motion.div>

                <div
                  className="pointer-events-none absolute inset-0 z-20 overflow-hidden rounded-3xl"
                  aria-hidden="true"
                >
                  <svg
                    viewBox="0 0 400 280"
                    className="h-full w-full"
                    preserveAspectRatio="none"
                  >
                    <polygon
                      points="0,0 200,150 0,280"
                      fill="rgba(255,255,255,0.16)"
                    />
                    <polygon
                      points="400,0 200,150 400,280"
                      fill="rgba(255,255,255,0.12)"
                    />
                    <polygon
                      points="0,280 200,135 400,280"
                      fill="rgba(255,255,255,0.28)"
                    />
                  </svg>
                </div>

                {card.animation_settings.openingEffect === "envelope-ribbon" && (
                  <div
                    className="pointer-events-none absolute inset-x-0 top-1/2 z-25 h-3 -translate-y-1/2 bg-white/45"
                    aria-hidden="true"
                  />
                )}

                <motion.div
                  initial={{ rotateX: 0 }}
                  animate={stage === "opening" ? { rotateX: 165 } : { rotateX: 0 }}
                  transition={{ duration: 0.55, ease: "easeInOut" }}
                  style={{
                    transformOrigin: "top center",
                    transformStyle: "preserve-3d",
                  }}
                  className="pointer-events-none absolute inset-x-0 top-0 z-30 h-[58%]"
                >
                  <svg
                    viewBox="0 0 400 165"
                    className="h-full w-full drop-shadow-md"
                    preserveAspectRatio="none"
                  >
                    <polygon
                      points="0,0 400,0 200,158"
                      fill={bg.envelopeColor}
                    />
                    <polygon
                      points="0,0 400,0 200,158"
                      fill="rgba(255,255,255,0.22)"
                    />
                  </svg>
                </motion.div>

                <motion.div
                  animate={
                    stage === "opening"
                      ? { scale: 0, opacity: 0 }
                      : { scale: [1, 1.07, 1], opacity: 1 }
                  }
                  transition={
                    stage === "opening"
                      ? { duration: 0.25 }
                      : { repeat: Infinity, duration: 2.5, ease: "easeInOut" }
                  }
                  className="absolute left-1/2 top-[52%] z-40 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-white/95 text-rose-500 shadow-lg"
                >
                  <Heart className="h-6 w-6 fill-rose-500 text-rose-500" />
                </motion.div>
              </div>
            </motion.div>

            <motion.button
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={handleOpenEnvelope}
              disabled={stage !== "sealed"}
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-rose-500 via-pink-500 to-violet-500 px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-rose-300/50 transition disabled:opacity-70"
            >
              <MailOpen className="h-4 w-4" />
              <span>
                {stage === "opening" ? t.openingBtn : t.openCardBtn}
              </span>
            </motion.button>
          </motion.section>
        ) : (
          <motion.section
            key="card-revealed-stage"
            initial={{ opacity: 0, scale: 0.92, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 210, damping: 22 }}
            className="relative z-10 flex w-full max-w-md flex-col items-center"
          >
            <div className="w-full">
              <GreetingCardCanvas
                ref={cardExportRef}
                card={card}
                interactive
                animateReveal
                className="min-h-[500px] w-full sm:min-h-[540px]"
              />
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
                  onClick={fireCelebrationConfetti}
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-rose-200 bg-rose-50 px-3 py-2.5 text-xs font-semibold text-rose-600"
                >
                  <PartyPopper className="h-3.5 w-3.5" />
                  <span>{t.celebrate}</span>
                </button>
              </div>

              <div className="flex items-center justify-between gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setStage("sealed")}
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

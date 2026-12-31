"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { HexColorPicker } from "react-colorful";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  Copy,
  ExternalLink,
  ImagePlus,
  Loader2,
  Palette,
  PenLine,
  Send,
  Sparkles,
  Trash2,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import type {
  BackgroundPattern,
  CardDecorationItem,
  CardDraft,
  CardLayoutStyle,
  DecorationType,
  MusicTrackId,
  OpeningEffect,
} from "@/types/card";
import type { CardTemplate } from "@/types/template";
import {
  DECORATION_PALETTE,
  FONT_OPTIONS,
  GRADIENT_PRESETS,
} from "@/data/templates";
import {
  draftToPreviewCard,
  getDefaultDraft,
  templateToDraft,
} from "@/lib/card-utils";
import { AmbientMusicPlayer } from "@/lib/music";
import { useLanguage } from "@/lib/i18n";
import { GreetingCardCanvas } from "@/components/card-viewer/GreetingCardCanvas";
import { DecorationSvg } from "@/components/animations/DecorationSvg";
import { compressImageFile } from "@/components/card-creator/image-compress";

interface CardCreatorStudioProps {
  templates: CardTemplate[];
  initialTemplateId?: string;
}

type SimpleTab = "write" | "style" | "magic";

const DECORATION_ANCHORS = [
  { x: 14, y: 16, rotation: -10 },
  { x: 86, y: 18, rotation: 10 },
  { x: 15, y: 82, rotation: -8 },
  { x: 85, y: 82, rotation: 12 },
  { x: 50, y: 10, rotation: 0 },
  { x: 10, y: 50, rotation: -14 },
  { x: 90, y: 50, rotation: 14 },
];

export function CardCreatorStudio({
  templates,
  initialTemplateId,
}: CardCreatorStudioProps) {
  const { t, locale } = useLanguage();
  const [draft, setDraft] = useState<CardDraft>(() =>
    getDefaultDraft(initialTemplateId)
  );
  const [activeTab, setActiveTab] = useState<SimpleTab>("write");
  const [showCustomColor, setShowCustomColor] = useState(false);
  const [colorTarget, setColorTarget] = useState<"solid" | "text" | "accent">(
    "solid"
  );
  const [isSaving, setIsSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [createdResult, setCreatedResult] = useState<{
    slug: string;
    shareUrl: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);
  const [uploadingPhoto, setUploadingPhoto] = useState(false);

  const musicPlayerRef = useRef<AmbientMusicPlayer | null>(null);

  useEffect(() => {
    musicPlayerRef.current = new AmbientMusicPlayer();
    return () => {
      musicPlayerRef.current?.stop();
    };
  }, []);

  useEffect(() => {
    if (!isPlayingMusic || draft.music_url === "none") {
      musicPlayerRef.current?.stop();
      if (draft.music_url === "none" && isPlayingMusic) {
        setIsPlayingMusic(false);
      }
      return;
    }
    musicPlayerRef.current?.start(draft.music_url);
  }, [isPlayingMusic, draft.music_url]);

  const previewCard = useMemo(
    () =>
      draftToPreviewCard({
        ...draft,
        recipient_name:
          draft.recipient_name || (locale === "th" ? "คนพิเศษ" : "Someone Special"),
        sender_name:
          draft.sender_name || (locale === "th" ? "ชื่อของคุณ" : "Your Name"),
      }),
    [draft, locale]
  );

  const applyTemplate = (template: CardTemplate) => {
    const next = templateToDraft(template);
    setDraft((prev) => ({
      ...next,
      sender_name: prev.sender_name,
      recipient_name: prev.recipient_name,
      image_url: prev.image_url,
    }));
  };

  const addDecoration = (type: DecorationType, label: string) => {
    if (draft.decorations.length >= 10) return;
    const anchor =
      DECORATION_ANCHORS[draft.decorations.length % DECORATION_ANCHORS.length];
    const newItem: CardDecorationItem = {
      id: `dec_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      type,
      label,
      x: anchor.x,
      y: anchor.y,
      scale: 1.05,
      rotation: anchor.rotation,
    };
    setDraft((prev) => ({
      ...prev,
      decorations: [...prev.decorations, newItem],
    }));
  };

  const removeDecoration = (id: string) => {
    setDraft((prev) => ({
      ...prev,
      decorations: prev.decorations.filter((d) => d.id !== id),
    }));
  };

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingPhoto(true);
    setErrorMessage(null);
    try {
      const dataUrl = await compressImageFile(file, 560, 0.75);
      setDraft((prev) => ({ ...prev, image_url: dataUrl }));
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setUploadingPhoto(false);
      e.target.value = "";
    }
  };

  const handleSaveCard = async () => {
    if (!draft.recipient_name.trim()) {
      setErrorMessage(t.errRecipient);
      setActiveTab("write");
      return;
    }
    if (!draft.sender_name.trim()) {
      setErrorMessage(t.errSender);
      setActiveTab("write");
      return;
    }
    if (!draft.title.trim()) {
      setErrorMessage(t.errTitle);
      setActiveTab("write");
      return;
    }
    if (!draft.message.trim()) {
      setErrorMessage(t.errMessage);
      setActiveTab("write");
      return;
    }

    setIsSaving(true);
    setErrorMessage(null);

    try {
      const res = await fetch("/api/cards", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(draft),
      });

      const data = (await res.json()) as {
        error?: string;
        card?: { slug: string };
      };

      if (!res.ok || !data.card) {
        throw new Error(data.error || "Could not save card.");
      }

      const origin =
        typeof window !== "undefined" ? window.location.origin : "";
      setCreatedResult({
        slug: data.card.slug,
        shareUrl: `${origin}/card/${data.card.slug}`,
      });
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : "Error saving card");
    } finally {
      setIsSaving(false);
    }
  };

  const handleCopyShareUrl = async () => {
    if (!createdResult) return;
    try {
      await navigator.clipboard.writeText(createdResult.shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const stickerLabels: Record<DecorationType, string> = {
    hearts: t.stickerHearts,
    stars: t.stickerStars,
    flowers: t.stickerFlowers,
    balloons: t.stickerBalloons,
    butterflies: t.stickerButterflies,
    sparkles: t.stickerSparkles,
    confetti: t.stickerConfetti,
    illustrations: t.stickerRibbon,
  };

  const musicLabels: Record<MusicTrackId, string> = {
    none: t.musicNone,
    "music-box": t.musicBox,
    "warm-chimes": t.musicChimes,
    "celebration-bells": t.musicBells,
    "starlight-lullaby": t.musicHarp,
  };

  const envelopeLabels: { id: OpeningEffect; label: string }[] = [
    { id: "envelope-wax", label: t.envWax },
    { id: "envelope-sparkle", label: t.envSparkle },
    { id: "envelope-ribbon", label: t.envRibbon },
    { id: "envelope-classic", label: t.envClassic },
  ];

  const currentPickerColor =
    colorTarget === "text"
      ? draft.text_color
      : colorTarget === "accent"
      ? draft.background_config.accentColor
      : draft.background_config.value.startsWith("#")
      ? draft.background_config.value
      : "#ffe6ef";

  const handleColorPickerChange = (hex: string) => {
    if (colorTarget === "text") {
      setDraft((prev) => ({ ...prev, text_color: hex }));
    } else if (colorTarget === "accent") {
      setDraft((prev) => ({
        ...prev,
        background_config: {
          ...prev.background_config,
          accentColor: hex,
          envelopeColor: hex,
        },
      }));
    } else {
      setDraft((prev) => ({
        ...prev,
        background_config: {
          ...prev.background_config,
          mode: "solid",
          value: hex,
        },
      }));
    }
  };

  return (
    <main className="mx-auto w-full max-w-5xl overflow-x-clip px-3.5 py-5 sm:px-6 sm:py-10">
      <div className="mb-5 flex flex-col gap-3 sm:mb-6 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="font-serif text-2xl font-bold text-[#241b2c] sm:text-3xl">
          {t.studioTitle}
        </h1>

        <button
          type="button"
          disabled={isSaving}
          onClick={handleSaveCard}
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-rose-500 via-pink-500 to-violet-500 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-rose-300/50 transition hover:scale-[1.02] disabled:opacity-60 sm:w-auto"
        >
          {isSaving ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Send className="h-4 w-4" />
          )}
          <span>{isSaving ? t.savingBtn : t.saveLinkBtn}</span>
        </button>
      </div>

      {errorMessage && (
        <div
          role="alert"
          className="mb-5 flex items-center justify-between rounded-2xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-medium text-rose-700 sm:text-sm"
        >
          <span>{errorMessage}</span>
          <button type="button" onClick={() => setErrorMessage(null)}>
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      <div className="grid items-start gap-5 lg:grid-cols-12 lg:gap-7">
        {/* LEFT: SIMPLE 3-TAB EDITOR */}
        <section className="glass-panel min-w-0 w-full rounded-[24px] p-3.5 sm:rounded-[28px] sm:p-5 lg:col-span-6">
          <div className="grid grid-cols-3 gap-1.5 rounded-2xl bg-purple-50/80 p-1.5">
            {(
              [
                { id: "write", label: t.tabWrite, icon: PenLine },
                { id: "style", label: t.tabStyle, icon: Palette },
                { id: "magic", label: t.tabMagic, icon: Sparkles },
              ] as const
            ).map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-semibold transition-all sm:text-sm ${
                    active
                      ? "bg-white text-rose-600 shadow-xs"
                      : "text-[#5f536b] hover:text-[#241b2c]"
                  }`}
                >
                  <tab.icon className="h-4 w-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-5">
            {/* TAB 1: WRITE */}
            {activeTab === "write" && (
              <div className="space-y-3.5">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <label className="block">
                    <span className="text-xs font-semibold text-[#544663]">
                      {t.toLabel} *
                    </span>
                    <input
                      type="text"
                      maxLength={80}
                      value={draft.recipient_name}
                      onChange={(e) =>
                        setDraft((p) => ({ ...p, recipient_name: e.target.value }))
                      }
                      placeholder={t.toPlaceholder}
                      className="mt-1 w-full rounded-2xl border border-purple-100 bg-white/90 px-3.5 py-2.5 text-sm text-[#241b2c] placeholder:text-[#a295b0] focus:border-rose-300 focus:outline-none focus:ring-2 focus:ring-rose-200"
                    />
                  </label>

                  <label className="block">
                    <span className="text-xs font-semibold text-[#544663]">
                      {t.fromLabel} *
                    </span>
                    <input
                      type="text"
                      maxLength={80}
                      value={draft.sender_name}
                      onChange={(e) =>
                        setDraft((p) => ({ ...p, sender_name: e.target.value }))
                      }
                      placeholder={t.fromPlaceholder}
                      className="mt-1 w-full rounded-2xl border border-purple-100 bg-white/90 px-3.5 py-2.5 text-sm text-[#241b2c] placeholder:text-[#a295b0] focus:border-rose-300 focus:outline-none focus:ring-2 focus:ring-rose-200"
                    />
                  </label>
                </div>

                <label className="block">
                  <span className="text-xs font-semibold text-[#544663]">
                    {t.titleLabel} *
                  </span>
                  <input
                    type="text"
                    maxLength={120}
                    value={draft.title}
                    onChange={(e) =>
                      setDraft((p) => ({ ...p, title: e.target.value }))
                    }
                    placeholder={t.titlePlaceholder}
                    className="mt-1 w-full rounded-2xl border border-purple-100 bg-white/90 px-3.5 py-2.5 text-sm text-[#241b2c] placeholder:text-[#a295b0] focus:border-rose-300 focus:outline-none focus:ring-2 focus:ring-rose-200"
                  />
                </label>

                <label className="block">
                  <span className="text-xs font-semibold text-[#544663]">
                    {t.messageLabel} *
                  </span>
                  <textarea
                    rows={4}
                    maxLength={1200}
                    value={draft.message}
                    onChange={(e) =>
                      setDraft((p) => ({ ...p, message: e.target.value }))
                    }
                    placeholder={t.messagePlaceholder}
                    className="mt-1 w-full resize-none rounded-2xl border border-purple-100 bg-white/90 px-3.5 py-2.5 text-sm leading-relaxed text-[#241b2c] placeholder:text-[#a295b0] focus:border-rose-300 focus:outline-none focus:ring-2 focus:ring-rose-200"
                  />
                </label>

                <label className="block">
                  <span className="text-xs font-semibold text-[#544663]">
                    {t.signatureLabel}
                  </span>
                  <input
                    type="text"
                    maxLength={120}
                    value={draft.signature}
                    onChange={(e) =>
                      setDraft((p) => ({ ...p, signature: e.target.value }))
                    }
                    placeholder={t.signaturePlaceholder}
                    className="mt-1 w-full rounded-2xl border border-purple-100 bg-white/90 px-3.5 py-2.5 text-sm text-[#241b2c] placeholder:text-[#a295b0] focus:border-rose-300 focus:outline-none focus:ring-2 focus:ring-rose-200"
                  />
                </label>

                {/* Scratch-to-Reveal Toggle right in Tab 1 */}
                <div className="rounded-2xl border border-purple-100/90 bg-white/75 p-3.5">
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#3f304d]">
                      <Sparkles className="h-3.5 w-3.5 text-rose-500" />
                      <span>{t.effectScratch}</span>
                    </span>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={Boolean(
                        draft.animation_settings.scratchToReveal
                      )}
                      onClick={() =>
                        setDraft((p) => ({
                          ...p,
                          animation_settings: {
                            ...p.animation_settings,
                            scratchToReveal:
                              !p.animation_settings.scratchToReveal,
                            scratchTarget:
                              p.animation_settings.scratchTarget ?? "message",
                          },
                        }))
                      }
                      className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full p-0.5 transition-colors ${
                        draft.animation_settings.scratchToReveal
                          ? "bg-gradient-to-r from-rose-500 to-violet-500"
                          : "bg-purple-200/80"
                      }`}
                    >
                      <span
                        className={`h-5 w-5 rounded-full bg-white shadow-sm transition-transform ${
                          draft.animation_settings.scratchToReveal
                            ? "translate-x-5"
                            : "translate-x-0"
                        }`}
                      />
                    </button>
                  </div>

                  {draft.animation_settings.scratchToReveal && (
                    <div className="mt-3 space-y-2.5">
                      <div
                        role="radiogroup"
                        aria-label={t.effectScratch}
                        className="grid grid-cols-1 gap-1.5 rounded-xl bg-purple-50/80 p-1 sm:grid-cols-2"
                      >
                        {(
                          [
                            { id: "message", label: t.scratchTargetMessage },
                            { id: "secret", label: t.scratchTargetSecret },
                          ] as const
                        ).map((opt) => {
                          const selected =
                            (draft.animation_settings.scratchTarget ??
                              "message") === opt.id;
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              role="radio"
                              aria-checked={selected}
                              onClick={() =>
                                setDraft((p) => ({
                                  ...p,
                                  additional_message:
                                    opt.id === "message"
                                      ? ""
                                      : p.additional_message,
                                  animation_settings: {
                                    ...p.animation_settings,
                                    scratchTarget: opt.id,
                                  },
                                }))
                              }
                              className={`inline-flex items-center justify-center gap-1.5 rounded-lg py-1.5 text-xs font-semibold transition ${
                                selected
                                  ? "bg-white text-rose-600 shadow-xs"
                                  : "text-[#5f526d] hover:text-[#241b2c]"
                              }`}
                            >
                              <span
                                className={`h-2 w-2 rounded-full ${
                                  selected
                                    ? "bg-rose-500"
                                    : "border border-purple-300"
                                }`}
                              />
                              <span>{opt.label}</span>
                            </button>
                          );
                        })}
                      </div>

                      {draft.animation_settings.scratchTarget === "secret" && (
                        <input
                          type="text"
                          maxLength={200}
                          value={draft.additional_message}
                          onChange={(e) =>
                            setDraft((p) => ({
                              ...p,
                              additional_message: e.target.value,
                            }))
                          }
                          placeholder={t.scratchSecretPlaceholder}
                          className="w-full rounded-xl border border-rose-200/80 bg-white px-3.5 py-2 text-xs text-[#241b2c] placeholder:text-[#a295b0] focus:border-rose-400 focus:outline-none focus:ring-2 focus:ring-rose-200"
                        />
                      )}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* TAB 2: STYLE */}
            {activeTab === "style" && (
              <div className="space-y-5">
                {/* Templates strip */}
                <div>
                  <span className="text-xs font-bold text-[#685c75]">
                    {t.templateSection}
                  </span>
                  <div className="mt-2 flex gap-2 overflow-x-auto pb-1">
                    {templates.map((tpl) => {
                      const active = draft.template_id === tpl.template_id;
                      return (
                        <button
                          key={tpl.template_id}
                          type="button"
                          onClick={() => applyTemplate(tpl)}
                          className={`shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                            active
                              ? "border-rose-400 bg-rose-50 text-rose-600"
                              : "border-purple-100 bg-white/85 text-[#4c3f59] hover:bg-white"
                          }`}
                        >
                          {tpl.template_name}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Gradient circles */}
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#685c75]">
                      {t.backgroundSection}
                    </span>
                    <button
                      type="button"
                      onClick={() => setShowCustomColor((v) => !v)}
                      className="text-xs font-semibold text-rose-500 hover:underline"
                    >
                      {t.customColorSection}
                    </button>
                  </div>
                  <div className="mt-2 grid grid-cols-4 gap-2.5 sm:grid-cols-8 sm:gap-2">
                    {GRADIENT_PRESETS.map((preset) => (
                      <button
                        key={preset.id}
                        type="button"
                        title={preset.name}
                        onClick={() =>
                          setDraft((prev) => ({
                            ...prev,
                            text_color: preset.textColor,
                            background_config: {
                              ...prev.background_config,
                              mode: "gradient",
                              value: preset.value,
                              accentColor: preset.accentColor,
                              envelopeColor: preset.envelopeColor,
                            },
                          }))
                        }
                        style={{ background: preset.value }}
                        className="aspect-square w-full rounded-full border-2 border-white shadow-sm transition hover:scale-110"
                      />
                    ))}
                  </div>

                  {showCustomColor && (
                    <div className="mt-3 rounded-2xl border border-purple-100 bg-white/85 p-3">
                      <div className="mb-2 flex flex-wrap gap-1">
                        {(
                          [
                            { id: "solid", label: t.colorBg },
                            { id: "text", label: t.colorText },
                            { id: "accent", label: t.colorAccent },
                          ] as const
                        ).map((opt) => (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => setColorTarget(opt.id)}
                            className={`rounded-full px-3 py-1 text-[11px] font-semibold ${
                              colorTarget === opt.id
                                ? "bg-rose-500 text-white"
                                : "bg-purple-50 text-[#5e506b]"
                            }`}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                      <HexColorPicker
                        color={currentPickerColor}
                        onChange={handleColorPickerChange}
                      />
                    </div>
                  )}
                </div>

                {/* Font pills */}
                <div>
                  <span className="text-xs font-bold text-[#685c75]">
                    {t.fontSection}
                  </span>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {FONT_OPTIONS.map((font) => (
                      <button
                        key={font.id}
                        type="button"
                        onClick={() =>
                          setDraft((p) => ({ ...p, font_family: font.id }))
                        }
                        className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                          font.className
                        } ${
                          draft.font_family === font.id
                            ? "border-rose-400 bg-rose-50 text-rose-600"
                            : "border-purple-100 bg-white/85 text-[#3c3047]"
                        }`}
                      >
                        {font.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Layout + Photo row */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <span className="text-xs font-bold text-[#685c75]">
                      {t.layoutSection}
                    </span>
                    <div className="mt-2 grid grid-cols-2 gap-1.5">
                      {(
                        [
                          { id: "centered", label: t.layoutCentered },
                          { id: "classic", label: t.layoutClassic },
                          { id: "editorial", label: t.layoutEditorial },
                          { id: "polaroid", label: t.layoutPolaroid },
                        ] as { id: CardLayoutStyle; label: string }[]
                      ).map((l) => (
                        <button
                          key={l.id}
                          type="button"
                          onClick={() =>
                            setDraft((p) => ({
                              ...p,
                              background_config: {
                                ...p.background_config,
                                layout: l.id,
                              },
                            }))
                          }
                          className={`rounded-xl border py-2 text-xs font-semibold transition ${
                            draft.background_config.layout === l.id
                              ? "border-rose-400 bg-rose-50 text-rose-600"
                              : "border-purple-100 bg-white/85 text-[#473a54]"
                          }`}
                        >
                          {l.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="text-xs font-bold text-[#685c75]">
                      {t.photoSection}
                    </span>
                    <div className="mt-2 flex items-center gap-2">
                      <label className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-[#271f2e] px-3 py-2 text-xs font-semibold text-white transition hover:bg-[#3a2d45]">
                        <ImagePlus className="h-3.5 w-3.5" />
                        <span>
                          {uploadingPhoto ? "..." : t.uploadPhoto}
                        </span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handlePhotoUpload}
                          className="hidden"
                        />
                      </label>

                      {draft.image_url && (
                        <button
                          type="button"
                          onClick={() =>
                            setDraft((p) => ({ ...p, image_url: "" }))
                          }
                          aria-label={t.removePhoto}
                          className="flex h-9 w-9 items-center justify-center rounded-xl bg-rose-50 text-rose-600 hover:bg-rose-100"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 3: MAGIC (Stickers, Effects, Envelope, Music) */}
            {activeTab === "magic" && (
              <div className="space-y-5">
                {/* Stickers */}
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#685c75]">
                      {t.stickersSection} ({draft.decorations.length})
                    </span>
                    {draft.decorations.length > 0 && (
                      <button
                        type="button"
                        onClick={() =>
                          setDraft((p) => ({ ...p, decorations: [] }))
                        }
                        className="text-xs font-semibold text-rose-500 hover:underline"
                      >
                        {t.clearAll}
                      </button>
                    )}
                  </div>
                  <div className="mt-2 grid grid-cols-4 gap-1.5 sm:gap-2">
                    {DECORATION_PALETTE.map((item) => (
                      <button
                        key={item.type}
                        type="button"
                        onClick={() =>
                          addDecoration(item.type, stickerLabels[item.type])
                        }
                        className="flex min-w-0 flex-col items-center gap-1 rounded-2xl border border-purple-100 bg-white/85 px-1 py-2.5 transition hover:border-rose-300 hover:bg-white"
                      >
                        <DecorationSvg
                          type={item.type}
                          accentColor={draft.background_config.accentColor}
                          size={24}
                        />
                        <span className="max-w-full truncate text-[11px] font-semibold text-[#3c3047]">
                          {stickerLabels[item.type]}
                        </span>
                      </button>
                    ))}
                  </div>

                  {draft.decorations.length > 0 && (
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {draft.decorations.map((deco) => (
                        <button
                          key={deco.id}
                          type="button"
                          onClick={() => removeDecoration(deco.id)}
                          className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[11px] font-medium text-[#4a3d57] shadow-xs hover:bg-rose-50 hover:text-rose-600"
                        >
                          <span>{stickerLabels[deco.type]}</span>
                          <X className="h-3 w-3" />
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Effects toggles */}
                <div>
                  <span className="text-xs font-bold text-[#685c75]">
                    {t.effectsSection}
                  </span>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {(
                      [
                        { key: "floatingElements", label: t.effectFloat },
                        { key: "sparkleEffects", label: t.effectSparkle },
                        { key: "fallingPetals", label: t.effectPetals },
                        { key: "glowingEffects", label: t.effectGlow },
                        { key: "typewriterText", label: t.effectTypewriter },
                        { key: "parallaxBackground", label: t.effectTilt },
                      ] as const
                    ).map((eff) => {
                      const on = draft.animation_settings[eff.key];
                      return (
                        <button
                          key={eff.key}
                          type="button"
                          onClick={() =>
                            setDraft((p) => ({
                              ...p,
                              animation_settings: {
                                ...p.animation_settings,
                                [eff.key]: !on,
                              },
                            }))
                          }
                          className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                            on
                              ? "bg-rose-500 text-white shadow-xs"
                              : "border border-purple-100 bg-white/85 text-[#554763]"
                          }`}
                        >
                          {eff.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Paper Pattern */}
                <div>
                  <span className="text-xs font-bold text-[#685c75]">
                    {t.patternSection}
                  </span>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {(
                      [
                        { id: "none", label: t.patternNone },
                        { id: "dots", label: t.patternDots },
                        { id: "stars", label: t.patternStars },
                        { id: "grid", label: t.patternGrid },
                        { id: "botanical", label: t.patternBotanical },
                      ] as { id: BackgroundPattern; label: string }[]
                    ).map((pat) => (
                      <button
                        key={pat.id}
                        type="button"
                        onClick={() =>
                          setDraft((p) => ({
                            ...p,
                            background_config: {
                              ...p.background_config,
                              pattern: pat.id,
                            },
                          }))
                        }
                        className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                          draft.background_config.pattern === pat.id
                            ? "bg-violet-500 text-white shadow-xs"
                            : "border border-purple-100 bg-white/85 text-[#554763]"
                        }`}
                      >
                        {pat.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Envelope style */}
                <div>
                  <span className="text-xs font-bold text-[#685c75]">
                    {t.envelopeSection}
                  </span>
                  <div className="mt-2 grid grid-cols-2 gap-1.5 sm:grid-cols-4">
                    {envelopeLabels.map((env) => (
                      <button
                        key={env.id}
                        type="button"
                        onClick={() =>
                          setDraft((p) => ({
                            ...p,
                            animation_settings: {
                              ...p.animation_settings,
                              openingEffect: env.id,
                            },
                          }))
                        }
                        className={`rounded-xl border py-2 text-xs font-semibold transition ${
                          draft.animation_settings.openingEffect === env.id
                            ? "border-violet-400 bg-violet-50 text-violet-700"
                            : "border-purple-100 bg-white/85 text-[#4a3d57]"
                        }`}
                      >
                        {env.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Music */}
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#685c75]">
                      {t.musicSection}
                    </span>
                    {draft.music_url !== "none" && (
                      <button
                        type="button"
                        onClick={() => setIsPlayingMusic((v) => !v)}
                        className="inline-flex items-center gap-1 rounded-full bg-rose-50 px-2.5 py-1 text-[11px] font-semibold text-rose-600"
                      >
                        {isPlayingMusic ? (
                          <>
                            <VolumeX className="h-3 w-3" /> {t.stopMusic}
                          </>
                        ) : (
                          <>
                            <Volume2 className="h-3 w-3" /> {t.testMusic}
                          </>
                        )}
                      </button>
                    )}
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {(Object.keys(musicLabels) as MusicTrackId[]).map((id) => (
                      <button
                        key={id}
                        type="button"
                        onClick={() => setDraft((p) => ({ ...p, music_url: id }))}
                        className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                          draft.music_url === id
                            ? "bg-[#271f2e] text-white"
                            : "border border-purple-100 bg-white/85 text-[#4e415c]"
                        }`}
                      >
                        {musicLabels[id]}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* RIGHT: LIVE PREVIEW */}
        <aside className="min-w-0 w-full lg:sticky lg:top-24 lg:col-span-6">
          <div className="glass-card rounded-[24px] p-3 sm:rounded-[30px] sm:p-4">
            <GreetingCardCanvas
              card={previewCard}
              interactive
              className="min-h-[400px] w-full sm:min-h-[500px]"
            />
          </div>
        </aside>
      </div>

      {/* SHARE LINK MODAL */}
      <AnimatePresence>
        {createdResult && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#1e1529]/60 p-4 backdrop-blur-sm"
            onClick={() => setCreatedResult(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94 }}
              className="glass-card relative w-full max-w-sm rounded-[30px] p-6 text-center"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setCreatedResult(null)}
                aria-label="Close"
                className="absolute right-4 top-4 rounded-full p-1.5 text-[#6e607c] hover:bg-white"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-rose-400 to-violet-500 text-white shadow-md">
                <Sparkles className="h-5 w-5" />
              </div>

              <h2 className="mt-3.5 font-serif text-xl font-bold text-[#241b2c]">
                {t.readyTitle}
              </h2>
              <p className="mt-1 text-xs text-[#61556e]">{t.readySub}</p>

              <div className="mt-4 flex items-center gap-1.5 rounded-2xl border border-purple-100 bg-white p-1.5 pl-3">
                <input
                  type="text"
                  readOnly
                  value={createdResult.shareUrl}
                  className="w-full bg-transparent text-xs font-medium text-[#3b2f47] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={handleCopyShareUrl}
                  className="inline-flex shrink-0 items-center gap-1 rounded-xl bg-[#271f2e] px-3 py-2 text-xs font-semibold text-white"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-300" />
                      <span>{t.copiedBtn}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>{t.copyBtn}</span>
                    </>
                  )}
                </button>
              </div>

              <div className="mt-4 flex gap-2">
                <Link
                  href={`/card/${createdResult.slug}`}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-rose-500 to-violet-500 py-2.5 text-xs font-semibold text-white shadow-md"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span>{t.openNowBtn}</span>
                </Link>
                <button
                  type="button"
                  onClick={() => setCreatedResult(null)}
                  className="flex-1 rounded-full border border-purple-200 bg-white py-2.5 text-xs font-semibold text-[#473a55]"
                >
                  {t.keepEditingBtn}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}

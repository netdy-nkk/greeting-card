"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Eye,
  Palette,
  PenLine,
  Send,
  Sparkles,
  Wand2,
  X,
} from "lucide-react";
import { CARD_TEMPLATES } from "@/data/templates";
import { draftToPreviewCard, templateToDraft } from "@/lib/card-utils";
import { useLanguage } from "@/lib/i18n";
import type { CardTemplate } from "@/types/template";
import { GreetingCardCanvas } from "@/components/card-viewer/GreetingCardCanvas";
import { DecorationSvg } from "@/components/animations/DecorationSvg";

export function LandingShowcase() {
  const { t, locale } = useLanguage();
  const [previewTemplate, setPreviewTemplate] = useState<CardTemplate | null>(
    null
  );

  const featuredTemplates = CARD_TEMPLATES.filter((tpl) => tpl.featured).slice(
    0,
    4
  );
  const heroCards = [CARD_TEMPLATES[0], CARD_TEMPLATES[1], CARD_TEMPLATES[2]];

  return (
    <main className="relative overflow-hidden">
      {/* Subtle floating ambient charms */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[480px] overflow-hidden"
        aria-hidden="true"
      >
        <div className="animate-float-slow absolute top-14 left-[6%] opacity-65">
          <DecorationSvg type="sparkles" size={30} />
        </div>
        <div
          className="animate-float-gentle absolute top-24 right-[8%] opacity-70"
          style={{ animationDelay: "1.2s" }}
        >
          <DecorationSvg type="hearts" accentColor="#ec6b91" size={28} />
        </div>
      </div>

      {/* HERO SECTION — clean, airy, minimal copy */}
      <section className="mx-auto max-w-5xl px-5 pt-10 pb-14 sm:px-6 sm:pt-16">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="flex flex-col items-center text-center lg:col-span-6 lg:items-start lg:text-left">
            <span className="glass-pill inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-semibold text-rose-600 shadow-xs">
              <Sparkles className="h-3.5 w-3.5" />
              <span>{t.heroBadge}</span>
            </span>

            <h1 className="mt-5 font-serif text-4xl font-bold tracking-tight text-[#241b2c] sm:text-5xl lg:text-6xl lg:leading-[1.12]">
              {t.heroTitle1}{" "}
              <span className="bg-gradient-to-r from-rose-500 via-fuchsia-500 to-violet-500 bg-clip-text text-transparent">
                {t.heroTitle2}
              </span>
            </h1>

            <p className="mt-4 max-w-md text-base text-[#5e526b] sm:text-lg">
              {t.heroSub}
            </p>

            <div className="mt-7 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <Link
                href="/create"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-rose-500 via-pink-500 to-violet-500 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-rose-300/50 transition-all hover:scale-[1.03] active:scale-[0.98]"
              >
                <Wand2 className="h-4 w-4" />
                <span>{t.ctaCreate}</span>
              </Link>

              <Link
                href="/gallery"
                className="glass-pill inline-flex items-center justify-center rounded-full px-7 py-3.5 text-sm font-semibold text-[#382d44] shadow-xs transition hover:bg-white"
              >
                {t.ctaExplore}
              </Link>
            </div>

            <Link
              href="/card/happy-birthday-maya-demo"
              className="mt-5 text-xs font-semibold text-rose-600 underline decoration-rose-300 underline-offset-4 transition hover:text-rose-700"
            >
              {t.tryDemo}
            </Link>
          </div>

          {/* Floating card stack */}
          <div className="relative mx-auto w-full max-w-sm lg:col-span-6 lg:max-w-none">
            <div className="relative mx-auto flex min-h-[360px] items-center justify-center sm:min-h-[400px]">
              <motion.div
                whileHover={{ rotate: -9, y: -6 }}
                className="absolute left-0 top-10 hidden w-48 -rotate-6 cursor-pointer sm:block lg:left-2"
                onClick={() => setPreviewTemplate(heroCards[1])}
              >
                <GreetingCardCanvas
                  card={draftToPreviewCard({
                    ...templateToDraft(heroCards[1]),
                    recipient_name: locale === "th" ? "พลอย" : "Chloe",
                    sender_name: locale === "th" ? "นนท์" : "Liam",
                  })}
                  compact
                  interactive={false}
                  className="aspect-[3/4]"
                />
              </motion.div>

              <motion.div
                whileHover={{ rotate: 9, y: -6 }}
                className="absolute right-0 top-12 hidden w-48 rotate-6 cursor-pointer sm:block lg:right-2"
                onClick={() => setPreviewTemplate(heroCards[2])}
              >
                <GreetingCardCanvas
                  card={draftToPreviewCard({
                    ...templateToDraft(heroCards[2]),
                    recipient_name: locale === "th" ? "มินต์" : "Hannah",
                    sender_name: locale === "th" ? "เจมส์" : "Noah",
                  })}
                  compact
                  interactive={false}
                  className="aspect-[3/4]"
                />
              </motion.div>

              <motion.div
                whileHover={{ y: -6, scale: 1.02 }}
                className="relative z-10 w-full max-w-[270px] cursor-pointer sm:max-w-[285px]"
                onClick={() => setPreviewTemplate(heroCards[0])}
              >
                <GreetingCardCanvas
                  card={draftToPreviewCard({
                    ...templateToDraft(heroCards[0]),
                    recipient_name: locale === "th" ? "มายด์" : "Maya",
                    sender_name: locale === "th" ? "เอม" : "Elena",
                  })}
                  compact
                  interactive
                  className="aspect-[3/4]"
                />
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* ULTRA-SIMPLE 3-STEP STRIP (icons + 2 words each) */}
      <section className="mx-auto max-w-4xl px-5 py-4 sm:px-6">
        <div className="glass-panel grid grid-cols-3 gap-2 rounded-full px-4 py-3.5 text-center sm:px-8">
          {[
            { icon: Palette, label: t.step1, color: "text-rose-500" },
            { icon: PenLine, label: t.step2, color: "text-violet-500" },
            { icon: Send, label: t.step3, color: "text-amber-500" },
          ].map((item, idx) => (
            <div
              key={idx}
              className="flex flex-col items-center justify-center gap-1 sm:flex-row sm:gap-2"
            >
              <item.icon className={`h-4 w-4 ${item.color}`} />
              <span className="text-xs font-semibold text-[#342840] sm:text-sm">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURED TEMPLATES — visual-first, zero descriptions */}
      <section className="mx-auto max-w-5xl px-5 py-12 sm:px-6">
        <div className="flex items-center justify-between gap-4">
          <h2 className="font-serif text-2xl font-bold text-[#241b2c] sm:text-3xl">
            {t.featuredTitle}
          </h2>
          <Link
            href="/gallery"
            className="inline-flex items-center gap-1 text-xs font-semibold text-rose-600 transition hover:text-rose-700 sm:text-sm"
          >
            <span>{t.viewAll}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featuredTemplates.map((template) => {
            const previewCard = draftToPreviewCard({
              ...templateToDraft(template),
              recipient_name: locale === "th" ? "คนพิเศษ" : "Someone Special",
              sender_name: locale === "th" ? "จากใจ" : "With Love",
            });

            return (
              <article
                key={template.template_id}
                className="glass-card group flex flex-col overflow-hidden rounded-3xl p-3 transition-all hover:-translate-y-1 hover:shadow-xl"
              >
                <div
                  className="cursor-pointer overflow-hidden rounded-2xl"
                  onClick={() => setPreviewTemplate(template)}
                >
                  <GreetingCardCanvas
                    card={previewCard}
                    compact
                    interactive={false}
                    className="aspect-[3/3.8] transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>

                <div className="mt-3 flex items-center justify-between gap-2 px-1">
                  <div className="min-w-0">
                    <h3 className="truncate text-sm font-bold text-[#241b2c]">
                      {template.template_name}
                    </h3>
                    <p className="text-[11px] font-medium text-rose-500">
                      {t.categories[template.category]}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setPreviewTemplate(template)}
                      aria-label={t.previewBtn}
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-purple-100 bg-white text-[#524560] transition hover:text-rose-500"
                    >
                      <Eye className="h-3.5 w-3.5" />
                    </button>
                    <Link
                      href={`/create?template=${template.template_id}`}
                      className="rounded-full bg-gradient-to-r from-rose-500 to-violet-500 px-3 py-1.5 text-xs font-semibold text-white shadow-xs transition hover:opacity-95"
                    >
                      {t.useBtn}
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Quick Preview Modal */}
      <AnimatePresence>
        {previewTemplate && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#1e1529]/55 p-4 backdrop-blur-sm"
            onClick={() => setPreviewTemplate(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94 }}
              className="glass-card relative w-full max-w-sm rounded-[30px] p-4"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setPreviewTemplate(null)}
                aria-label="Close"
                className="absolute right-4 top-4 z-30 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#3c3047] shadow-sm"
              >
                <X className="h-4 w-4" />
              </button>

              <GreetingCardCanvas
                card={draftToPreviewCard({
                  ...templateToDraft(previewTemplate),
                  recipient_name: locale === "th" ? "คนพิเศษ" : "Someone Special",
                  sender_name: locale === "th" ? "จากใจ" : "Your Name",
                })}
                animateReveal
                className="min-h-[420px]"
              />

              <div className="mt-3.5 flex items-center justify-between gap-3 px-1">
                <div>
                  <p className="text-sm font-bold text-[#241b2c]">
                    {previewTemplate.template_name}
                  </p>
                  <p className="text-xs text-[#6c6078]">
                    {t.categories[previewTemplate.category]}
                  </p>
                </div>
                <Link
                  href={`/create?template=${previewTemplate.template_id}`}
                  className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-rose-500 to-violet-500 px-5 py-2 text-xs font-semibold text-white shadow-md"
                >
                  <span>{t.useBtn}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}

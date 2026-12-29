"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Eye, Search, X } from "lucide-react";
import type { CardTemplate, TemplateCategory } from "@/types/template";
import { CARD_TEMPLATES, TEMPLATE_CATEGORIES } from "@/data/templates";
import { draftToPreviewCard, templateToDraft } from "@/lib/card-utils";
import { useLanguage } from "@/lib/i18n";
import { GreetingCardCanvas } from "@/components/card-viewer/GreetingCardCanvas";

interface GalleryClientProps {
  templates: CardTemplate[];
}

export function GalleryClient({ templates }: GalleryClientProps) {
  const { t, locale } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<
    TemplateCategory | "All"
  >("All");
  const [query, setQuery] = useState("");
  const [previewTemplate, setPreviewTemplate] = useState<CardTemplate | null>(
    null
  );

  const sourceTemplates =
    templates && templates.length > 0 ? templates : CARD_TEMPLATES;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return sourceTemplates.filter((tpl) => {
      const matchesCategory =
        selectedCategory === "All" || tpl.category === selectedCategory;
      const localizedCat = (
        t.categories[tpl.category] ?? tpl.category
      ).toLowerCase();
      const matchesQuery =
        !q ||
        tpl.template_name.toLowerCase().includes(q) ||
        tpl.category.toLowerCase().includes(q) ||
        localizedCat.includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [sourceTemplates, selectedCategory, query, t.categories]);

  return (
    <main className="mx-auto max-w-5xl px-5 py-8 sm:px-6 sm:py-12">
      <div className="flex flex-col items-center text-center">
        <h1 className="font-serif text-3xl font-bold text-[#241b2c] sm:text-4xl">
          {t.galleryTitle}
        </h1>

        <div className="relative mt-5 w-full max-w-sm">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8d7f9c]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.searchPlaceholder}
            className="glass-panel w-full rounded-full py-2.5 pl-10 pr-4 text-sm text-[#241b2c] placeholder:text-[#9688a6] focus:border-rose-300 focus:outline-none focus:ring-2 focus:ring-rose-200"
          />
        </div>
      </div>

      {/* Bilingual category pills */}
      <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
        {(["All", ...TEMPLATE_CATEGORIES] as const).map((cat) => {
          const active = selectedCategory === cat;
          const label = cat === "All" ? t.allCategories : t.categories[cat];
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                active
                  ? "bg-gradient-to-r from-rose-500 to-violet-500 text-white shadow-sm"
                  : "glass-pill text-[#52465f] hover:bg-white"
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <div className="glass-panel mt-10 rounded-3xl p-10 text-center">
          <p className="text-base font-bold text-[#241b2c]">{t.noTemplates}</p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("All");
              setQuery("");
            }}
            className="mt-4 rounded-full bg-rose-500 px-5 py-2 text-xs font-semibold text-white"
          >
            {t.resetFilter}
          </button>
        </div>
      ) : (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((template) => {
            const previewCard = draftToPreviewCard({
              ...templateToDraft(template),
              recipient_name: locale === "th" ? "คนพิเศษ" : "Someone Special",
              sender_name: locale === "th" ? "จากใจ" : "Your Name",
            });

            return (
              <article
                key={template.template_id}
                className="glass-card group flex flex-col overflow-hidden rounded-3xl p-3.5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div
                  className="cursor-pointer overflow-hidden rounded-2xl"
                  onClick={() => setPreviewTemplate(template)}
                >
                  <GreetingCardCanvas
                    card={previewCard}
                    compact
                    interactive={false}
                    className="aspect-[4/4.6] transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </div>

                <div className="mt-3.5 flex items-center justify-between gap-2 px-1">
                  <div className="min-w-0">
                    <h2 className="truncate text-sm font-bold text-[#241b2c]">
                      {template.template_name}
                    </h2>
                    <span className="text-[11px] font-medium text-violet-600">
                      {t.categories[template.category]}
                    </span>
                  </div>

                  <div className="flex shrink-0 items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setPreviewTemplate(template)}
                      aria-label={t.previewBtn}
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-purple-100 bg-white text-[#4f425d] transition hover:text-rose-500"
                    >
                      <Eye className="h-3.5 w-3.5" />
                    </button>
                    <Link
                      href={`/create?template=${template.template_id}`}
                      className="rounded-full bg-gradient-to-r from-rose-500 to-violet-500 px-3.5 py-1.5 text-xs font-semibold text-white shadow-xs transition hover:opacity-95"
                    >
                      {t.useBtn}
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Preview Modal */}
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
                className="min-h-[430px]"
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

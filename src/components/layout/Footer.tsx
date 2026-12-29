"use client";

import Link from "next/link";
import { Heart, Sparkles } from "lucide-react";
import { useLanguage } from "@/lib/i18n";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="mt-16 border-t border-white/60 bg-white/40 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-6 py-7 sm:flex-row">
        <div className="flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-rose-400 to-violet-500 text-white">
            <Sparkles className="h-3 w-3" />
          </span>
          <span className="font-serif text-sm font-bold text-[#271f2e]">
            LuminaCard
          </span>
        </div>

        <div className="flex items-center gap-5 text-xs font-medium text-[#645770]">
          <Link href="/gallery" className="transition hover:text-rose-500">
            {t.navGallery}
          </Link>
          <Link href="/create" className="transition hover:text-rose-500">
            {t.navCreate}
          </Link>
          <Link
            href="/card/happy-birthday-maya-demo"
            className="transition hover:text-rose-500"
          >
            Demo
          </Link>
        </div>

        <p className="flex items-center gap-1 text-xs text-[#7c6f89]">
          <Heart className="h-3 w-3 fill-rose-400 text-rose-400" />
          <span>{t.footerNote}</span>
        </p>
      </div>
    </footer>
  );
}

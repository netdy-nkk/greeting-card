"use client";

import Link from "next/link";
import { MailQuestion, Wand2 } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { useLanguage } from "@/lib/i18n";

export default function CardNotFound() {
  const { t } = useLanguage();

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex flex-1 items-center justify-center px-4 py-16">
        <div className="glass-card max-w-sm rounded-[30px] p-7 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-rose-100 text-rose-500">
            <MailQuestion className="h-6 w-6" />
          </div>
          <h1 className="mt-4 font-serif text-xl font-bold text-[#241b2c]">
            {t.notFoundTitle}
          </h1>
          <p className="mt-2 text-xs text-[#62566e]">{t.notFoundSub}</p>
          <Link
            href="/create"
            className="mt-5 inline-flex items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-rose-500 to-violet-500 px-6 py-2.5 text-xs font-semibold text-white shadow-md"
          >
            <Wand2 className="h-3.5 w-3.5" />
            <span>{t.ctaCreate}</span>
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}

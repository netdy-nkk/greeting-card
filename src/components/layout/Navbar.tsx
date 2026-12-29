"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sparkles, Wand2 } from "lucide-react";
import { useLanguage } from "@/lib/i18n";

export function Navbar() {
  const pathname = usePathname();
  const { locale, setLocale, t } = useLanguage();

  const navItems = [
    { href: "/", label: t.navHome },
    { href: "/gallery", label: t.navGallery },
    { href: "/create", label: t.navCreate },
  ];

  return (
    <header className="sticky top-0 z-40 w-full px-4 pt-3 sm:px-6">
      <div className="glass-panel mx-auto flex max-w-5xl items-center justify-between rounded-full px-4 py-2 sm:px-5">
        <Link
          href="/"
          className="group flex items-center gap-2.5 focus:outline-none"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-rose-400 via-fuchsia-400 to-violet-500 text-white shadow-sm transition-transform duration-300 group-hover:scale-105 group-hover:rotate-6">
            <Sparkles className="h-4 w-4" />
          </span>
          <span className="font-serif text-base font-bold tracking-tight text-[#271f2e] sm:text-lg">
            LuminaCard
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {navItems.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-4 py-1.5 text-sm font-medium transition-all ${
                  active
                    ? "bg-white text-rose-600 shadow-xs"
                    : "text-[#574b63] hover:bg-white/60 hover:text-[#271f2e]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          {/* Language Switcher Pill */}
          <div
            className="flex items-center rounded-full bg-white/80 p-0.5 text-[11px] font-bold shadow-xs"
            role="group"
            aria-label="Language"
          >
            <button
              type="button"
              onClick={() => setLocale("th")}
              className={`rounded-full px-2.5 py-1 transition ${
                locale === "th"
                  ? "bg-[#271f2e] text-white"
                  : "text-[#6b5e78] hover:text-[#271f2e]"
              }`}
            >
              ไทย
            </button>
            <button
              type="button"
              onClick={() => setLocale("en")}
              className={`rounded-full px-2.5 py-1 transition ${
                locale === "en"
                  ? "bg-[#271f2e] text-white"
                  : "text-[#6b5e78] hover:text-[#271f2e]"
              }`}
            >
              EN
            </button>
          </div>

          <Link
            href="/create"
            className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-rose-500 via-pink-500 to-violet-500 px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition-all hover:scale-[1.03] active:scale-[0.98] sm:px-4"
          >
            <Wand2 className="h-3.5 w-3.5" />
            <span>{t.navCreate}</span>
          </Link>
        </div>
      </div>
    </header>
  );
}

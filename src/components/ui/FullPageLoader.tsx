"use client";

import { useLanguage } from "@/lib/i18n";

interface FullPageLoaderProps {
  overlay?: boolean;
}

export function FullPageLoader({ overlay = false }: FullPageLoaderProps) {
  const { locale } = useLanguage();

  return (
    <div
      role="status"
      aria-live="polite"
      className={
        overlay
          ? "fixed inset-0 z-[95] flex flex-col items-center justify-center bg-[#fdf8f5]/85 backdrop-blur-md transition-opacity duration-200"
          : "dreamy-canvas fixed inset-0 z-50 flex flex-col items-center justify-center"
      }
    >
      {/* Soft pastel glowing aura behind the icon */}
      <div className="relative flex items-center justify-center">
        <div
          className="animate-pulse absolute h-36 w-36 rounded-full bg-gradient-to-tr from-rose-300/55 via-fuchsia-200/55 to-violet-300/55 blur-2xl"
          aria-hidden="true"
        />

        {/* Rotating delicate dotted halo */}
        <div
          className="absolute h-28 w-28 animate-spin rounded-full border-2 border-dashed border-rose-300/60"
          style={{ animationDuration: "9s" }}
          aria-hidden="true"
        />

        {/* Floating WishCard envelope emblem */}
        <div className="animate-float-slow relative flex h-20 w-20 items-center justify-center rounded-[24px] bg-gradient-to-br from-rose-400 via-fuchsia-400 to-violet-500 p-0.5 shadow-[0_18px_40px_-10px_rgba(236,72,153,0.45)]">
          <div className="flex h-full w-full items-center justify-center rounded-[22px] bg-white/95">
            <svg
              viewBox="0 0 64 64"
              className="h-12 w-12"
              fill="none"
              aria-hidden="true"
            >
              <rect
                x="8"
                y="16"
                width="48"
                height="32"
                rx="8"
                fill="#FFF1F6"
                stroke="#F472B6"
                strokeWidth="2.5"
              />
              <path
                d="M11 19L30.2 33.4C31.3 34.2 32.7 34.2 33.8 33.4L53 19"
                stroke="#EC4899"
                strokeWidth="2.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M32 39.5C32 39.5 25.5 35.5 25.5 31.4C25.5 29.4 27 28 28.9 28C30.1 28 31.3 28.7 32 29.7C32.7 28.7 33.9 28 35.1 28C37 28 38.5 29.4 38.5 31.4C38.5 35.5 32 39.5 32 39.5Z"
                fill="#F43F5E"
              />
            </svg>
          </div>

          {/* Twinkling sparkles around the emblem */}
          <span
            className="animate-sparkle-twinkle absolute -right-2 -top-2 text-base"
            aria-hidden="true"
          >
            ✨
          </span>
          <span
            className="animate-sparkle-twinkle absolute -bottom-1.5 -left-2 text-xs"
            style={{ animationDelay: "0.9s" }}
            aria-hidden="true"
          >
            ✦
          </span>
        </div>
      </div>

      {/* Brand & subtle loading indicator */}
      <p className="mt-7 font-serif text-lg font-bold tracking-tight text-[#2a1f33]">
        WishCard
      </p>

      <div className="mt-2 flex items-center gap-1.5">
        <span className="text-xs font-medium text-[#7b6c8a]">
          {locale === "th" ? "กำลังเตรียมการ์ดให้คุณ" : "Preparing your card"}
        </span>
        <span className="inline-flex gap-1">
          <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-rose-400" />
          <span
            className="h-1.5 w-1.5 animate-bounce rounded-full bg-fuchsia-400"
            style={{ animationDelay: "0.15s" }}
          />
          <span
            className="h-1.5 w-1.5 animate-bounce rounded-full bg-violet-400"
            style={{ animationDelay: "0.3s" }}
          />
        </span>
      </div>
    </div>
  );
}

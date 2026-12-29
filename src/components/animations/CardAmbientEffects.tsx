"use client";

import { useEffect, useState } from "react";
import type { CardAnimationSettings } from "@/types/card";

interface CardAmbientEffectsProps {
  settings: CardAnimationSettings;
  accentColor: string;
  compact?: boolean;
}

const SPARKLE_POSITIONS = [
  { left: "10%", top: "14%", delay: "0s" },
  { left: "88%", top: "16%", delay: "0.9s" },
  { left: "22%", top: "78%", delay: "1.5s" },
  { left: "82%", top: "74%", delay: "0.4s" },
  { left: "50%", top: "10%", delay: "1.8s" },
];

const PETAL_POSITIONS = [
  { left: "12%", delay: "0s", duration: "7.5s" },
  { left: "34%", delay: "2.1s", duration: "8.4s" },
  { left: "58%", delay: "1.1s", duration: "7.8s" },
  { left: "78%", delay: "3.2s", duration: "8.9s" },
  { left: "90%", delay: "0.6s", duration: "7.2s" },
];

export function CardAmbientEffects({
  settings,
  accentColor,
  compact = false,
}: CardAmbientEffectsProps) {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      {settings.sparkleEffects &&
        SPARKLE_POSITIONS.slice(0, compact ? 3 : 5).map((pos, idx) => (
          <span
            key={`sparkle-${idx}`}
            style={{
              left: pos.left,
              top: pos.top,
              animationDelay: pos.delay,
            }}
            className="animate-sparkle-twinkle absolute h-2.5 w-2.5 rounded-full bg-white/90 shadow-[0_0_12px_rgba(255,255,255,0.95)]"
          />
        ))}

      {settings.fallingPetals &&
        PETAL_POSITIONS.slice(0, compact ? 3 : 5).map((petal, idx) => (
          <span
            key={`petal-${idx}`}
            style={{
              left: petal.left,
              top: "-8%",
              backgroundColor: accentColor,
              animationDelay: petal.delay,
              animationDuration: petal.duration,
            }}
            className="animate-petal-fall absolute h-3 w-2 rounded-full opacity-60"
          />
        ))}
    </div>
  );
}

interface TypewriterTextProps {
  text: string;
  enabled: boolean;
  className?: string;
}

export function TypewriterText({
  text,
  enabled,
  className = "",
}: TypewriterTextProps) {
  const [displayed, setDisplayed] = useState(enabled ? "" : text);

  useEffect(() => {
    if (!enabled) {
      setDisplayed(text);
      return;
    }

    let index = 0;
    setDisplayed("");
    const interval = setInterval(() => {
      index += 2;
      if (index >= text.length) {
        setDisplayed(text);
        clearInterval(interval);
      } else {
        setDisplayed(text.slice(0, index));
      }
    }, 26);

    return () => clearInterval(interval);
  }, [text, enabled]);

  return <span className={className}>{displayed}</span>;
}

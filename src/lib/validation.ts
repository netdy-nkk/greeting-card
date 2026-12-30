import { z } from "zod";

const decorationItemSchema = z.object({
  id: z.string().min(1).max(40),
  type: z.enum([
    "hearts",
    "stars",
    "flowers",
    "balloons",
    "butterflies",
    "sparkles",
    "confetti",
    "illustrations",
  ]),
  label: z.string().max(40).default(""),
  x: z.number().min(0).max(100),
  y: z.number().min(0).max(100),
  scale: z.number().min(0.4).max(2.2),
  rotation: z.number().min(-180).max(180),
});

const animationSettingsSchema = z.object({
  floatingElements: z.boolean().default(true),
  sparkleEffects: z.boolean().default(true),
  fallingPetals: z.boolean().default(false),
  confetti: z.boolean().default(true),
  glowingEffects: z.boolean().default(false),
  fadeInText: z.boolean().default(true),
  typewriterText: z.boolean().default(false),
  parallaxBackground: z.boolean().default(false),
  scratchToReveal: z.boolean().optional().default(false),
  scratchTarget: z.enum(["message", "secret"]).optional().default("message"),
  openingEffect: z
    .enum([
      "envelope-classic",
      "envelope-wax",
      "envelope-sparkle",
      "envelope-ribbon",
    ])
    .default("envelope-wax"),
});

const backgroundConfigSchema = z.object({
  mode: z.enum(["solid", "gradient", "decorative"]).default("gradient"),
  value: z.string().min(1).max(400),
  pattern: z
    .enum(["none", "dots", "stars", "grid", "botanical"])
    .default("none"),
  accentColor: z.string().min(3).max(40).default("#e85489"),
  envelopeColor: z.string().min(3).max(40).default("#f39ab8"),
  layout: z
    .enum(["classic", "centered", "editorial", "polaroid"])
    .default("centered"),
  additionalMessage: z.string().max(280).optional().default(""),
  galleryImages: z.array(z.string().max(450000)).max(3).optional().default([]),
});

export const createCardSchema = z.object({
  sender_name: z
    .string()
    .trim()
    .min(1, "Please enter your name.")
    .max(80, "Sender name must be 80 characters or fewer."),
  recipient_name: z
    .string()
    .trim()
    .min(1, "Please enter the recipient's name.")
    .max(80, "Recipient name must be 80 characters or fewer."),
  title: z
    .string()
    .trim()
    .min(1, "Please add a card title.")
    .max(120, "Card title must be 120 characters or fewer."),
  message: z
    .string()
    .trim()
    .min(1, "Please write a greeting message.")
    .max(1200, "Greeting message must be 1,200 characters or fewer."),
  signature: z.string().trim().max(120).optional().default(""),
  additional_message: z.string().trim().max(280).optional().default(""),
  template_id: z.string().trim().min(1).max(80).default("birthday-confetti-dream"),
  theme: z.string().trim().max(80).default("custom"),
  background_config: backgroundConfigSchema,
  text_color: z.string().trim().min(3).max(40).default("#331f3a"),
  font_family: z
    .enum(["playfair", "jakarta", "dancing", "cormorant", "fredoka"])
    .default("playfair"),
  decorations: z.array(decorationItemSchema).max(16).default([]),
  animation_settings: animationSettingsSchema,
  image_url: z.string().max(500000).optional().default(""),
  gallery_images: z.array(z.string().max(450000)).max(3).optional().default([]),
  music_url: z.string().trim().max(200).optional().default("none"),
});

export const analyticsEventSchema = z.object({
  event_type: z.enum(["view", "download", "share"]),
});

export function sanitizeText(value: string): string {
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, "")
    .replace(/[<>]/g, "")
    .trim();
}

export function sanitizeMediaUrl(url: string): string {
  const trimmed = url.trim();
  if (!trimmed) return "";
  if (
    trimmed.startsWith("data:image/png;base64,") ||
    trimmed.startsWith("data:image/jpeg;base64,") ||
    trimmed.startsWith("data:image/webp;base64,") ||
    trimmed.startsWith("data:image/gif;base64,")
  ) {
    return trimmed;
  }
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === "https:" || parsed.protocol === "http:") {
      return parsed.toString();
    }
  } catch {
    return "";
  }
  return "";
}

// Lightweight in-memory sliding-window rate limiter for serverless instances
const rateLimitStore = new Map<string, number[]>();

export function checkRateLimit(
  identifier: string,
  maxRequests = 12,
  windowMs = 60_000
): { allowed: boolean; remaining: number; retryAfterSeconds: number } {
  const now = Date.now();
  const windowStart = now - windowMs;
  const timestamps = (rateLimitStore.get(identifier) ?? []).filter(
    (ts) => ts > windowStart
  );

  if (timestamps.length >= maxRequests) {
    const oldest = timestamps[0] ?? now;
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((oldest + windowMs - now) / 1000)
    );
    rateLimitStore.set(identifier, timestamps);
    return { allowed: false, remaining: 0, retryAfterSeconds };
  }

  timestamps.push(now);
  rateLimitStore.set(identifier, timestamps);

  // Periodic cleanup to avoid unbounded memory growth
  if (rateLimitStore.size > 500) {
    for (const [key, list] of rateLimitStore.entries()) {
      const fresh = list.filter((ts) => ts > windowStart);
      if (fresh.length === 0) rateLimitStore.delete(key);
      else rateLimitStore.set(key, fresh);
    }
  }

  return {
    allowed: true,
    remaining: Math.max(0, maxRequests - timestamps.length),
    retryAfterSeconds: 0,
  };
}

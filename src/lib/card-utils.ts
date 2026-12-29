import type {
  CardBackgroundConfig,
  CardDraft,
  CardFontFamily,
  GreetingCard,
} from "@/types/card";
import type { CardTemplate } from "@/types/template";
import { CARD_TEMPLATES } from "@/data/templates";

export const DEFAULT_BACKGROUND_CONFIG: CardBackgroundConfig = {
  mode: "gradient",
  value: "linear-gradient(135deg, #ffe1ec 0%, #f5dcff 50%, #fff1d6 100%)",
  pattern: "dots",
  accentColor: "#e85489",
  envelopeColor: "#f39ab8",
  layout: "centered",
  additionalMessage: "",
  galleryImages: [],
};

export function parseBackgroundConfig(background: string): CardBackgroundConfig {
  if (!background) return { ...DEFAULT_BACKGROUND_CONFIG };
  try {
    const parsed = JSON.parse(background) as Partial<CardBackgroundConfig>;
    if (parsed && typeof parsed === "object" && typeof parsed.value === "string") {
      return {
        ...DEFAULT_BACKGROUND_CONFIG,
        ...parsed,
      };
    }
  } catch {
    // Fallback if stored as plain CSS color or gradient string
  }
  return {
    ...DEFAULT_BACKGROUND_CONFIG,
    mode: background.includes("gradient") ? "gradient" : "solid",
    value: background,
  };
}

export function getFontClassName(font: CardFontFamily): string {
  switch (font) {
    case "playfair":
      return "card-font-playfair";
    case "dancing":
      return "card-font-dancing";
    case "cormorant":
      return "card-font-cormorant";
    case "fredoka":
      return "card-font-fredoka";
    case "jakarta":
    default:
      return "card-font-jakarta";
  }
}

export function getPatternClassName(pattern: CardBackgroundConfig["pattern"]): string {
  switch (pattern) {
    case "dots":
      return "pattern-dots";
    case "stars":
      return "pattern-stars";
    case "grid":
      return "pattern-grid";
    case "botanical":
      return "pattern-botanical";
    case "none":
    default:
      return "";
  }
}

export function templateToDraft(template: CardTemplate): CardDraft {
  const cfg = template.configuration;
  return {
    sender_name: "",
    recipient_name: "",
    title: cfg.defaultTitle,
    message: cfg.defaultMessage,
    signature: cfg.defaultSignature,
    additional_message: cfg.backgroundConfig.additionalMessage ?? "",
    template_id: template.template_id,
    theme: template.theme,
    background_config: {
      ...cfg.backgroundConfig,
      galleryImages: cfg.backgroundConfig.galleryImages ?? [],
    },
    text_color: cfg.textColor,
    font_family: cfg.fontFamily,
    decorations: cfg.decorations.map((d) => ({ ...d })),
    animation_settings: { ...cfg.animationSettings },
    image_url: "",
    gallery_images: [],
    music_url: cfg.musicUrl,
  };
}

export function draftToPreviewCard(draft: CardDraft): GreetingCard {
  const bgConfig: CardBackgroundConfig = {
    ...draft.background_config,
    additionalMessage: draft.additional_message,
    galleryImages: draft.gallery_images,
  };
  return {
    id: "preview",
    slug: "preview",
    sender_name: draft.sender_name || "Your Name",
    recipient_name: draft.recipient_name || "Someone Special",
    title: draft.title || "A Special Note",
    message:
      draft.message ||
      "Write a heartfelt message here to see it come to life in real time.",
    signature: draft.signature,
    template_id: draft.template_id,
    theme: draft.theme,
    background: JSON.stringify(bgConfig),
    text_color: draft.text_color,
    font_family: draft.font_family,
    decorations: draft.decorations,
    animation_settings: draft.animation_settings,
    image_url: draft.image_url,
    music_url: draft.music_url,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    view_count: 1,
    status: "published",
  };
}

export function getDefaultDraft(templateId?: string): CardDraft {
  const template =
    CARD_TEMPLATES.find((t) => t.template_id === templateId) ?? CARD_TEMPLATES[0];
  return templateToDraft(template);
}

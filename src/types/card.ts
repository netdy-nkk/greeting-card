export type CardFontFamily =
  | "playfair"
  | "jakarta"
  | "dancing"
  | "cormorant"
  | "fredoka";

export type CardLayoutStyle = "classic" | "centered" | "editorial" | "polaroid";

export type BackgroundPattern =
  | "none"
  | "dots"
  | "stars"
  | "grid"
  | "botanical";

export type DecorationType =
  | "hearts"
  | "stars"
  | "flowers"
  | "balloons"
  | "butterflies"
  | "sparkles"
  | "confetti"
  | "illustrations";

export type OpeningEffect =
  | "envelope-classic"
  | "envelope-wax"
  | "envelope-sparkle"
  | "envelope-ribbon";

export type MusicTrackId =
  | "none"
  | "music-box"
  | "warm-chimes"
  | "celebration-bells"
  | "starlight-lullaby";

export interface CardDecorationItem {
  id: string;
  type: DecorationType;
  label: string;
  x: number; // percentage 5-95
  y: number; // percentage 5-95
  scale: number; // 0.7 - 1.5
  rotation: number; // -25 to 25
}

export interface CardAnimationSettings {
  floatingElements: boolean;
  sparkleEffects: boolean;
  fallingPetals: boolean;
  confetti: boolean;
  glowingEffects: boolean;
  fadeInText: boolean;
  typewriterText: boolean;
  parallaxBackground: boolean;
  scratchToReveal?: boolean;
  scratchTarget?: "message" | "secret";
  openingEffect: OpeningEffect;
}

export interface CardBackgroundConfig {
  mode: "solid" | "gradient" | "decorative";
  value: string; // hex color or CSS gradient string
  pattern: BackgroundPattern;
  accentColor: string;
  envelopeColor: string;
  layout: CardLayoutStyle;
  additionalMessage?: string;
  galleryImages?: string[];
}

export interface GreetingCard {
  id: string;
  slug: string;
  sender_name: string;
  recipient_name: string;
  title: string;
  message: string;
  signature: string;
  template_id: string;
  theme: string;
  background: string; // JSON-encoded CardBackgroundConfig or CSS background string
  text_color: string;
  font_family: CardFontFamily;
  decorations: CardDecorationItem[];
  animation_settings: CardAnimationSettings;
  image_url: string;
  music_url: MusicTrackId | string;
  created_at: string;
  updated_at: string;
  view_count: number;
  status: "published" | "draft" | "archived";
}

export interface CardDraft {
  sender_name: string;
  recipient_name: string;
  title: string;
  message: string;
  signature: string;
  additional_message: string;
  template_id: string;
  theme: string;
  background_config: CardBackgroundConfig;
  text_color: string;
  font_family: CardFontFamily;
  decorations: CardDecorationItem[];
  animation_settings: CardAnimationSettings;
  image_url: string;
  gallery_images: string[];
  music_url: MusicTrackId;
}

export type AnalyticsEventType = "view" | "download" | "share" | "create";

export interface AnalyticsEvent {
  event_id: string;
  card_id: string;
  slug: string;
  event_type: AnalyticsEventType;
  created_at: string;
}

import type {
  CardAnimationSettings,
  CardBackgroundConfig,
  CardDecorationItem,
  CardFontFamily,
  MusicTrackId,
} from "./card";

export type TemplateCategory =
  | "Birthday"
  | "Anniversary"
  | "Thank You"
  | "Congratulations"
  | "Get Well Soon"
  | "Valentine's Day"
  | "Christmas"
  | "New Year"
  | "Friendship"
  | "Just Because";

export interface CardTemplateConfig {
  defaultTitle: string;
  defaultMessage: string;
  defaultSignature: string;
  backgroundConfig: CardBackgroundConfig;
  textColor: string;
  fontFamily: CardFontFamily;
  decorations: CardDecorationItem[];
  animationSettings: CardAnimationSettings;
  musicUrl: MusicTrackId;
}

export interface CardTemplate {
  template_id: string;
  template_name: string;
  category: TemplateCategory;
  description: string;
  thumbnail_url: string;
  theme: string;
  featured?: boolean;
  configuration: CardTemplateConfig;
  is_active: boolean;
}

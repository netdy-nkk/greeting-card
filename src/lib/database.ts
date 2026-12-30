import type {
  AnalyticsEvent,
  AnalyticsEventType,
  GreetingCard,
} from "@/types/card";
import type { CardTemplate } from "@/types/template";
import { CARD_TEMPLATES } from "@/data/templates";
import { generateId } from "@/lib/slug";
import {
  hasGoogleSheetsCredentials,
  sheetsCreateCard,
  sheetsGetCardBySlug,
  sheetsIncrementCardViews,
  sheetsListRecentCards,
  sheetsListTemplates,
  sheetsLogAnalytics,
} from "@/lib/google-sheets";

export interface CardDatabaseAdapter {
  mode: "google-sheets" | "mock";
  createCard(card: GreetingCard): Promise<GreetingCard>;
  getCardBySlug(slug: string): Promise<GreetingCard | null>;
  listRecentCards(limit?: number): Promise<GreetingCard[]>;
  incrementCardViews(slug: string): Promise<number>;
  logAnalytics(event: AnalyticsEvent): Promise<void>;
  listTemplates(): Promise<CardTemplate[]>;
}

// Persist mock data across hot reloads in dev mode
const globalForMockDb = globalThis as unknown as {
  __wishCardMockCards?: Map<string, GreetingCard>;
  __wishCardMockAnalytics?: AnalyticsEvent[];
};

function seedMockCards(): Map<string, GreetingCard> {
  const map = new Map<string, GreetingCard>();
  const now = new Date().toISOString();

  const birthdayTemplate = CARD_TEMPLATES[0];
  const anniversaryTemplate = CARD_TEMPLATES[1];
  const thankYouTemplate = CARD_TEMPLATES[2];

  const samples: GreetingCard[] = [
    {
      id: "crd_demo_birthday",
      slug: "happy-birthday-maya-demo",
      sender_name: "Elena",
      recipient_name: "Maya",
      title: "Happy Birthday, Maya!",
      message:
        "Wishing you a magical year full of golden mornings, spontaneous laughter, and every dream you have been quietly wishing for. So grateful to celebrate another trip around the sun with you!",
      signature: "With endless love",
      template_id: birthdayTemplate.template_id,
      theme: birthdayTemplate.theme,
      background: JSON.stringify(birthdayTemplate.configuration.backgroundConfig),
      text_color: birthdayTemplate.configuration.textColor,
      font_family: birthdayTemplate.configuration.fontFamily,
      decorations: birthdayTemplate.configuration.decorations,
      animation_settings: birthdayTemplate.configuration.animationSettings,
      image_url: "",
      music_url: "celebration-bells",
      created_at: now,
      updated_at: now,
      view_count: 14,
      status: "published",
    },
    {
      id: "crd_demo_anniversary",
      slug: "starlight-anniversary-demo",
      sender_name: "Liam",
      recipient_name: "Chloe",
      title: "Happy Anniversary, My Love",
      message:
        "Five years of shared coffee cups, midnight talks, and adventures big and small. Every single day with you still feels like magic.",
      signature: "Always & forever",
      template_id: anniversaryTemplate.template_id,
      theme: anniversaryTemplate.theme,
      background: JSON.stringify(
        anniversaryTemplate.configuration.backgroundConfig
      ),
      text_color: anniversaryTemplate.configuration.textColor,
      font_family: anniversaryTemplate.configuration.fontFamily,
      decorations: anniversaryTemplate.configuration.decorations,
      animation_settings: anniversaryTemplate.configuration.animationSettings,
      image_url: "",
      music_url: "starlight-lullaby",
      created_at: now,
      updated_at: now,
      view_count: 9,
      status: "published",
    },
    {
      id: "crd_demo_thankyou",
      slug: "thank-you-botanical-demo",
      sender_name: "Noah",
      recipient_name: "Hannah",
      title: "Thank You From the Heart",
      message:
        "Your kindness and support this past month meant the absolute world to me. Thank you for always showing up with such warmth and grace.",
      signature: "Forever grateful",
      template_id: thankYouTemplate.template_id,
      theme: thankYouTemplate.theme,
      background: JSON.stringify(thankYouTemplate.configuration.backgroundConfig),
      text_color: thankYouTemplate.configuration.textColor,
      font_family: thankYouTemplate.configuration.fontFamily,
      decorations: thankYouTemplate.configuration.decorations,
      animation_settings: thankYouTemplate.configuration.animationSettings,
      image_url: "",
      music_url: "warm-chimes",
      created_at: now,
      updated_at: now,
      view_count: 6,
      status: "published",
    },
  ];

  for (const card of samples) {
    map.set(card.slug, card);
  }
  return map;
}

function getMockCardsStore(): Map<string, GreetingCard> {
  if (!globalForMockDb.__wishCardMockCards) {
    globalForMockDb.__wishCardMockCards = seedMockCards();
  }
  return globalForMockDb.__wishCardMockCards;
}

function getMockAnalyticsStore(): AnalyticsEvent[] {
  if (!globalForMockDb.__wishCardMockAnalytics) {
    globalForMockDb.__wishCardMockAnalytics = [];
  }
  return globalForMockDb.__wishCardMockAnalytics;
}

const mockAdapter: CardDatabaseAdapter = {
  mode: "mock",
  async createCard(card) {
    getMockCardsStore().set(card.slug, card);
    return card;
  },
  async getCardBySlug(slug) {
    return getMockCardsStore().get(slug) ?? null;
  },
  async listRecentCards(limit = 12) {
    return Array.from(getMockCardsStore().values()).reverse().slice(0, limit);
  },
  async incrementCardViews(slug) {
    const store = getMockCardsStore();
    const existing = store.get(slug);
    if (!existing) return 0;
    const updated: GreetingCard = {
      ...existing,
      view_count: existing.view_count + 1,
      updated_at: new Date().toISOString(),
    };
    store.set(slug, updated);
    return updated.view_count;
  },
  async logAnalytics(event) {
    getMockAnalyticsStore().push(event);
  },
  async listTemplates() {
    return CARD_TEMPLATES;
  },
};

function getDemoCardBySlug(slug: string): GreetingCard | null {
  return getMockCardsStore().get(slug) ?? null;
}

const googleSheetsAdapter: CardDatabaseAdapter = {
  mode: "google-sheets",
  createCard: sheetsCreateCard,
  async getCardBySlug(slug) {
    const remote = await sheetsGetCardBySlug(slug);
    if (remote) return remote;
    return getDemoCardBySlug(slug);
  },
  listRecentCards: sheetsListRecentCards,
  incrementCardViews: sheetsIncrementCardViews,
  logAnalytics: sheetsLogAnalytics,
  async listTemplates() {
    try {
      const remote = await sheetsListTemplates();
      return remote && remote.length > 0 ? remote : CARD_TEMPLATES;
    } catch {
      return CARD_TEMPLATES;
    }
  },
};

export function getDatabase(): CardDatabaseAdapter {
  return hasGoogleSheetsCredentials() ? googleSheetsAdapter : mockAdapter;
}

export async function recordCardEvent(
  cardId: string,
  slug: string,
  eventType: AnalyticsEventType
): Promise<void> {
  const db = getDatabase();
  const event: AnalyticsEvent = {
    event_id: generateId("evt"),
    card_id: cardId,
    slug,
    event_type: eventType,
    created_at: new Date().toISOString(),
  };

  try {
    await db.logAnalytics(event);
    if (eventType === "view") {
      await db.incrementCardViews(slug);
    }
  } catch (error) {
    console.error("[Analytics] Failed to record event:", error);
  }
}

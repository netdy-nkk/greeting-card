import { google, type sheets_v4 } from "googleapis";
import type {
  AnalyticsEvent,
  CardAnimationSettings,
  CardDecorationItem,
  CardFontFamily,
  GreetingCard,
} from "@/types/card";
import type { CardTemplate } from "@/types/template";

export const CARDS_SHEET_NAME = "Cards";
export const TEMPLATES_SHEET_NAME = "Templates";
export const ANALYTICS_SHEET_NAME = "Analytics";

export const CARDS_HEADERS = [
  "id",
  "slug",
  "sender_name",
  "recipient_name",
  "title",
  "message",
  "signature",
  "template_id",
  "theme",
  "background",
  "text_color",
  "font_family",
  "decorations_json",
  "animation_settings_json",
  "image_url",
  "music_url",
  "created_at",
  "updated_at",
  "view_count",
  "status",
] as const;

export const TEMPLATES_HEADERS = [
  "template_id",
  "template_name",
  "category",
  "thumbnail_url",
  "theme",
  "configuration_json",
  "is_active",
] as const;

export const ANALYTICS_HEADERS = [
  "event_id",
  "card_id",
  "slug",
  "event_type",
  "created_at",
] as const;

export function hasGoogleSheetsCredentials(): boolean {
  return Boolean(
    process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL &&
      process.env.GOOGLE_PRIVATE_KEY &&
      process.env.GOOGLE_SHEET_ID
  );
}

function stripQuotes(val: string): string {
  const trimmed = val.trim();
  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'"))
  ) {
    return trimmed.slice(1, -1).trim();
  }
  return trimmed;
}

function normalizePrivateKey(rawKey: string): string {
  return stripQuotes(rawKey)
    .replace(/\\\\n/g, "\n")
    .replace(/\\n/g, "\n")
    .replace(/\r\n/g, "\n")
    .trim();
}

function normalizeSpreadsheetId(rawId: string): string {
  const cleaned = stripQuotes(rawId);
  const urlMatch = cleaned.match(/\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/);
  return urlMatch ? urlMatch[1] : cleaned;
}

export function classifySheetsError(error: unknown): {
  code: string;
  hint: string;
} {
  const msg =
    error instanceof Error ? error.message : String(error ?? "Unknown error");
  const lower = msg.toLowerCase();

  if (
    lower.includes("pem") ||
    lower.includes("ossl") ||
    lower.includes("private key") ||
    lower.includes("decoder routines") ||
    lower.includes("invalid_grant")
  ) {
    return {
      code: "INVALID_PRIVATE_KEY",
      hint: "Check GOOGLE_PRIVATE_KEY and GOOGLE_SERVICE_ACCOUNT_EMAIL in Vercel Environment Variables.",
    };
  }
  if (lower.includes("has not been used in project") || lower.includes("disabled")) {
    return {
      code: "SHEETS_API_DISABLED",
      hint: "Enable Google Sheets API in Google Cloud Console for this project.",
    };
  }
  if (lower.includes("permission") || lower.includes("403") || lower.includes("caller does not have")) {
    return {
      code: "PERMISSION_DENIED",
      hint: "Share your Google Sheet with GOOGLE_SERVICE_ACCOUNT_EMAIL as Editor.",
    };
  }
  if (lower.includes("unable to parse range") || lower.includes("not found") || lower.includes("404")) {
    return {
      code: "SHEET_OR_TAB_NOT_FOUND",
      hint: "Check GOOGLE_SHEET_ID and ensure the spreadsheet has a tab named 'Cards' (and 'Analytics').",
    };
  }
  return {
    code: "SHEETS_REQUEST_FAILED",
    hint: "Check Vercel Logs for the exact Google Sheets API error.",
  };
}

let cachedSheetsClient: sheets_v4.Sheets | null = null;

function getSheetsClient(): sheets_v4.Sheets {
  if (cachedSheetsClient) return cachedSheetsClient;

  const rawEmail = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
  const rawKey = process.env.GOOGLE_PRIVATE_KEY;

  if (!rawEmail || !rawKey) {
    throw new Error("Google Sheets service account credentials are not configured.");
  }

  const email = stripQuotes(rawEmail);
  const privateKey = normalizePrivateKey(rawKey);

  const auth = new google.auth.JWT({
    email,
    key: privateKey,
    scopes: ["https://www.googleapis.com/auth/spreadsheets"],
  });

  cachedSheetsClient = google.sheets({ version: "v4", auth });
  return cachedSheetsClient;
}

function getSpreadsheetId(): string {
  const sheetId = process.env.GOOGLE_SHEET_ID;
  if (!sheetId) {
    throw new Error("GOOGLE_SHEET_ID environment variable is missing.");
  }
  return normalizeSpreadsheetId(sheetId);
}

function safeJsonParse<T>(raw: string | undefined, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

const DEFAULT_ANIMATION_SETTINGS: CardAnimationSettings = {
  floatingElements: true,
  sparkleEffects: true,
  fallingPetals: false,
  confetti: true,
  glowingEffects: false,
  fadeInText: true,
  typewriterText: false,
  parallaxBackground: false,
  openingEffect: "envelope-wax",
};

function rowToCard(row: string[]): GreetingCard {
  const font = (row[11] || "playfair") as CardFontFamily;
  const status = (row[19] || "published") as GreetingCard["status"];
  return {
    id: row[0] || "",
    slug: row[1] || "",
    sender_name: row[2] || "",
    recipient_name: row[3] || "",
    title: row[4] || "",
    message: row[5] || "",
    signature: row[6] || "",
    template_id: row[7] || "",
    theme: row[8] || "",
    background: row[9] || "",
    text_color: row[10] || "#331f3a",
    font_family: font,
    decorations: safeJsonParse<CardDecorationItem[]>(row[12], []),
    animation_settings: safeJsonParse<CardAnimationSettings>(
      row[13],
      DEFAULT_ANIMATION_SETTINGS
    ),
    image_url: row[14] || "",
    music_url: row[15] || "none",
    created_at: row[16] || new Date().toISOString(),
    updated_at: row[17] || new Date().toISOString(),
    view_count: Number.parseInt(row[18] || "0", 10) || 0,
    status,
  };
}

function cardToRow(card: GreetingCard): string[] {
  return [
    card.id,
    card.slug,
    card.sender_name,
    card.recipient_name,
    card.title,
    card.message,
    card.signature,
    card.template_id,
    card.theme,
    card.background,
    card.text_color,
    card.font_family,
    JSON.stringify(card.decorations),
    JSON.stringify(card.animation_settings),
    card.image_url,
    String(card.music_url || "none"),
    card.created_at,
    card.updated_at,
    String(card.view_count),
    card.status,
  ];
}

// Short TTL cache to minimize redundant Google Sheets reads
const cardCache = new Map<string, { card: GreetingCard; expiresAt: number }>();
const CACHE_TTL_MS = 15_000;

export async function sheetsCreateCard(card: GreetingCard): Promise<GreetingCard> {
  const sheets = getSheetsClient();
  const spreadsheetId = getSpreadsheetId();

  await sheets.spreadsheets.values.append({
    spreadsheetId,
    range: `${CARDS_SHEET_NAME}!A:T`,
    valueInputOption: "RAW",
    insertDataOption: "INSERT_ROWS",
    requestBody: {
      values: [cardToRow(card)],
    },
  });

  cardCache.set(card.slug, { card, expiresAt: Date.now() + CACHE_TTL_MS });
  return card;
}

export async function sheetsGetCardBySlug(
  slug: string
): Promise<GreetingCard | null> {
  const cached = cardCache.get(slug);
  if (cached && cached.expiresAt > Date.now()) {
    return cached.card;
  }

  const sheets = getSheetsClient();
  const spreadsheetId = getSpreadsheetId();

  const response = await sheets.spreadsheets.values.get({
    spreadsheetId,
    range: `${CARDS_SHEET_NAME}!A2:T`,
  });

  const rows = response.data.values ?? [];
  for (const row of rows) {
    if (row[1] === slug) {
      const card = rowToCard(row);
      if (card.status === "archived") return null;
      cardCache.set(slug, { card, expiresAt: Date.now() + CACHE_TTL_MS });
      return card;
    }
  }

  return null;
}

export async function sheetsListRecentCards(limit = 12): Promise<GreetingCard[]> {
  const sheets = getSheetsClient();
  const spreadsheetId = getSpreadsheetId();

  const response = await sheets.spreadsheets.values.get({
    spreadsheetId,
    range: `${CARDS_SHEET_NAME}!A2:T`,
  });

  const rows = response.data.values ?? [];
  const cards = rows
    .map(rowToCard)
    .filter((c) => c.slug && c.status === "published")
    .reverse()
    .slice(0, limit);

  return cards;
}

export async function sheetsIncrementCardViews(slug: string): Promise<number> {
  const sheets = getSheetsClient();
  const spreadsheetId = getSpreadsheetId();

  const response = await sheets.spreadsheets.values.get({
    spreadsheetId,
    range: `${CARDS_SHEET_NAME}!A2:T`,
  });

  const rows = response.data.values ?? [];
  const rowIndex = rows.findIndex((r) => r[1] === slug);
  if (rowIndex === -1) return 0;

  const currentCount = Number.parseInt(rows[rowIndex][18] || "0", 10) || 0;
  const nextCount = currentCount + 1;
  const sheetRowNumber = rowIndex + 2; // 1-indexed + header row

  await sheets.spreadsheets.values.update({
    spreadsheetId,
    range: `${CARDS_SHEET_NAME}!R${sheetRowNumber}:S${sheetRowNumber}`,
    valueInputOption: "RAW",
    requestBody: {
      values: [[new Date().toISOString(), String(nextCount)]],
    },
  });

  const cached = cardCache.get(slug);
  if (cached) {
    cached.card = { ...cached.card, view_count: nextCount };
  }

  return nextCount;
}

export async function sheetsLogAnalytics(event: AnalyticsEvent): Promise<void> {
  const sheets = getSheetsClient();
  const spreadsheetId = getSpreadsheetId();

  await sheets.spreadsheets.values.append({
    spreadsheetId,
    range: `${ANALYTICS_SHEET_NAME}!A:E`,
    valueInputOption: "RAW",
    insertDataOption: "INSERT_ROWS",
    requestBody: {
      values: [
        [
          event.event_id,
          event.card_id,
          event.slug,
          event.event_type,
          event.created_at,
        ],
      ],
    },
  });
}

let templatesCache: { data: CardTemplate[] | null; expiresAt: number } | null =
  null;
const TEMPLATES_CACHE_TTL_MS = 300_000; // 5 minutes

export async function sheetsListTemplates(): Promise<CardTemplate[] | null> {
  if (templatesCache && templatesCache.expiresAt > Date.now()) {
    return templatesCache.data;
  }

  const sheets = getSheetsClient();
  const spreadsheetId = getSpreadsheetId();

  const response = await sheets.spreadsheets.values.get({
    spreadsheetId,
    range: `${TEMPLATES_SHEET_NAME}!A2:G`,
  });

  const rows = response.data.values ?? [];
  if (rows.length === 0) {
    templatesCache = {
      data: null,
      expiresAt: Date.now() + TEMPLATES_CACHE_TTL_MS,
    };
    return null;
  }

  const parsed: CardTemplate[] = [];
  for (const row of rows) {
    const isActive = (row[6] ?? "true").toLowerCase() !== "false";
    if (!isActive || !row[0]) continue;
    const config = safeJsonParse<CardTemplate["configuration"] | null>(
      row[5],
      null
    );
    if (!config) continue;
    parsed.push({
      template_id: row[0],
      template_name: row[1] || "Untitled Template",
      category: (row[2] || "Just Because") as CardTemplate["category"],
      description: "",
      thumbnail_url: row[3] || "",
      theme: row[4] || "custom",
      configuration: config,
      is_active: isActive,
    });
  }

  const result = parsed.length > 0 ? parsed : null;
  templatesCache = {
    data: result,
    expiresAt: Date.now() + TEMPLATES_CACHE_TTL_MS,
  };
  return result;
}

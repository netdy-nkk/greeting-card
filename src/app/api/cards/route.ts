import { NextResponse, type NextRequest } from "next/server";
import { getDatabase, recordCardEvent } from "@/lib/database";
import { classifySheetsError } from "@/lib/google-sheets";
import { generateId, generateUniqueSlug } from "@/lib/slug";
import {
  checkRateLimit,
  createCardSchema,
  sanitizeMediaUrl,
  sanitizeText,
} from "@/lib/validation";
import type { CardBackgroundConfig, GreetingCard } from "@/types/card";

export async function GET() {
  try {
    const db = getDatabase();
    const cards = await db.listRecentCards(12);
    return NextResponse.json({
      cards,
      storageMode: db.mode,
    });
  } catch (error) {
    console.error("[API GET /api/cards] Error:", error);
    const diag = classifySheetsError(error);
    return NextResponse.json(
      { error: "Unable to load cards right now.", code: diag.code, hint: diag.hint },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const forwardedFor = request.headers.get("x-forwarded-for");
    const ip =
      forwardedFor?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip") ||
      "anonymous";

    const rate = checkRateLimit(`create:${ip}`, 12, 60_000);
    if (!rate.allowed) {
      return NextResponse.json(
        {
          error: `Too many cards created in a short time. Please wait ${rate.retryAfterSeconds}s and try again.`,
        },
        {
          status: 429,
          headers: { "Retry-After": String(rate.retryAfterSeconds) },
        }
      );
    }

    const body: unknown = await request.json();
    const parsed = createCardSchema.safeParse(body);

    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0];
      return NextResponse.json(
        { error: firstIssue?.message || "Invalid card details." },
        { status: 400 }
      );
    }

    const input = parsed.data;
    const now = new Date().toISOString();

    const sanitizedGallery = (input.gallery_images ?? [])
      .map(sanitizeMediaUrl)
      .filter(Boolean)
      .slice(0, 3);

    const backgroundConfig: CardBackgroundConfig = {
      ...input.background_config,
      additionalMessage: sanitizeText(input.additional_message || ""),
      galleryImages: sanitizedGallery,
    };

    const title = sanitizeText(input.title);
    const recipientName = sanitizeText(input.recipient_name);
    const senderName = sanitizeText(input.sender_name);
    const message = sanitizeText(input.message);
    const signature = sanitizeText(input.signature || "");

    const db = getDatabase();
    let slug = generateUniqueSlug(title, recipientName);

    // Ensure uniqueness against existing records
    const existing = await db.getCardBySlug(slug);
    if (existing) {
      slug = generateUniqueSlug(title, `${recipientName}-${Date.now()}`);
    }

    const card: GreetingCard = {
      id: generateId("crd"),
      slug,
      sender_name: senderName,
      recipient_name: recipientName,
      title,
      message,
      signature,
      template_id: sanitizeText(input.template_id),
      theme: sanitizeText(input.theme),
      background: JSON.stringify(backgroundConfig),
      text_color: sanitizeText(input.text_color),
      font_family: input.font_family,
      decorations: input.decorations.map((d) => ({
        ...d,
        id: sanitizeText(d.id),
        label: sanitizeText(d.label),
      })),
      animation_settings: input.animation_settings,
      image_url: sanitizeMediaUrl(input.image_url || ""),
      music_url: sanitizeText(input.music_url || "none"),
      created_at: now,
      updated_at: now,
      view_count: 0,
      status: "published",
    };

    const saved = await db.createCard(card);
    await recordCardEvent(saved.id, saved.slug, "create");

    const siteUrl =
      process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "";

    return NextResponse.json(
      {
        card: saved,
        shareUrl: siteUrl ? `${siteUrl}/card/${saved.slug}` : `/card/${saved.slug}`,
        storageMode: db.mode,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("[API POST /api/cards] Error:", error);
    const diag = classifySheetsError(error);
    return NextResponse.json(
      {
        error:
          "We could not save your greeting card right now. Please try again shortly.",
        code: diag.code,
        hint: diag.hint,
      },
      { status: 500 }
    );
  }
}

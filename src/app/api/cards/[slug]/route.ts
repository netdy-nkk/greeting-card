import { NextResponse, type NextRequest } from "next/server";
import { getDatabase, recordCardEvent } from "@/lib/database";
import { isValidSlug } from "@/lib/slug";
import { analyticsEventSchema } from "@/lib/validation";

interface RouteContext {
  params: Promise<{ slug: string }>;
}

export async function GET(_request: NextRequest, context: RouteContext) {
  try {
    const { slug } = await context.params;
    if (!slug || !isValidSlug(slug)) {
      return NextResponse.json({ error: "Invalid card link." }, { status: 400 });
    }

    const db = getDatabase();
    const card = await db.getCardBySlug(slug);

    if (!card) {
      return NextResponse.json(
        { error: "Greeting card not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({ card, storageMode: db.mode });
  } catch (error) {
    console.error("[API GET /api/cards/[slug]] Error:", error);
    return NextResponse.json(
      { error: "Unable to load this greeting card." },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest, context: RouteContext) {
  try {
    const { slug } = await context.params;
    if (!slug || !isValidSlug(slug)) {
      return NextResponse.json({ error: "Invalid card link." }, { status: 400 });
    }

    const body: unknown = await request.json();
    const parsed = analyticsEventSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid event type." },
        { status: 400 }
      );
    }

    const db = getDatabase();
    const card = await db.getCardBySlug(slug);
    if (!card) {
      return NextResponse.json(
        { error: "Greeting card not found." },
        { status: 404 }
      );
    }

    await recordCardEvent(card.id, card.slug, parsed.data.event_type);

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[API POST /api/cards/[slug]] Error:", error);
    return NextResponse.json(
      { error: "Could not record card event." },
      { status: 500 }
    );
  }
}

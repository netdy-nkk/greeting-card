import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/layout/Navbar";
import { EnvelopeOpeningExperience } from "@/components/card-viewer/EnvelopeOpeningExperience";
import { getDatabase } from "@/lib/database";
import { isValidSlug } from "@/lib/slug";

export const dynamic = "force-dynamic";

interface CardViewerPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: CardViewerPageProps): Promise<Metadata> {
  const { slug } = await params;
  if (!isValidSlug(slug)) {
    return { title: "Card Not Found — LuminaCard" };
  }

  const db = getDatabase();
  const card = await db.getCardBySlug(slug);

  if (!card) {
    return { title: "Card Not Found — LuminaCard" };
  }

  return {
    title: `A Special Message for ${card.recipient_name} — LuminaCard`,
    description: `${card.sender_name} sent you an animated digital greeting card: "${card.title}"`,
    openGraph: {
      title: `You Have a Special Message, ${card.recipient_name}!`,
      description: `Open your animated greeting card from ${card.sender_name}.`,
    },
  };
}

export default async function CardViewerPage({ params }: CardViewerPageProps) {
  const { slug } = await params;

  if (!slug || !isValidSlug(slug)) {
    notFound();
  }

  const db = getDatabase();
  const card = await db.getCardBySlug(slug);

  if (!card) {
    notFound();
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <EnvelopeOpeningExperience card={card} />
    </div>
  );
}

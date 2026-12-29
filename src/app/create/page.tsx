import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CardCreatorStudio } from "@/components/card-creator/CardCreatorStudio";
import { getDatabase } from "@/lib/database";

export const metadata: Metadata = {
  title: "Create Your Card — LuminaCard Studio",
  description:
    "Customize colors, typography, stickers, personal photos, music, and animations to create a shareable digital greeting card.",
};

interface CreatePageProps {
  searchParams: Promise<{ template?: string }>;
}

export default async function CreatePage({ searchParams }: CreatePageProps) {
  const params = await searchParams;
  const db = getDatabase();
  const templates = await db.listTemplates();

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <div className="flex-1">
        <CardCreatorStudio
          templates={templates}
          initialTemplateId={params.template}
        />
      </div>
      <Footer />
    </div>
  );
}

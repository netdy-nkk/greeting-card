import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { GalleryClient } from "@/components/gallery/GalleryClient";
import { getDatabase } from "@/lib/database";

export const metadata: Metadata = {
  title: "Card Gallery — LuminaCard",
  description:
    "Browse handcrafted animated greeting card templates for birthdays, anniversaries, thank you notes, and celebrations.",
};

export default async function GalleryPage() {
  const db = getDatabase();
  const templates = await db.listTemplates();

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <div className="flex-1">
        <GalleryClient templates={templates} />
      </div>
      <Footer />
    </div>
  );
}

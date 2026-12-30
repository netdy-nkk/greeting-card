import { Suspense } from "react";
import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  Dancing_Script,
  Fredoka,
  Mali,
  Playfair_Display,
  Plus_Jakarta_Sans,
  Prompt,
} from "next/font/google";
import { LanguageProvider } from "@/lib/i18n";
import { TopProgressBar } from "@/components/layout/TopProgressBar";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const promptThai = Prompt({
  subsets: ["thai", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-thai",
  display: "swap",
});

const maliThai = Mali({
  subsets: ["thai", "latin"],
  weight: ["400", "600", "700"],
  variable: "--font-mali",
  display: "swap",
});

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const dancingScript = Dancing_Script({
  subsets: ["latin"],
  variable: "--font-dancing",
  display: "swap",
});

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const fredoka = Fredoka({
  subsets: ["latin"],
  variable: "--font-fredoka",
  display: "swap",
});

export const metadata: Metadata = {
  title: "WishCard ✨ Send a Little Happiness",
  description:
    "Create and share personalized, animated digital greeting cards in Thai and English.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="th"
      className={`${plusJakartaSans.variable} ${promptThai.variable} ${maliThai.variable} ${playfairDisplay.variable} ${dancingScript.variable} ${cormorantGaramond.variable} ${fredoka.variable}`}
    >
      <body className="dreamy-canvas antialiased selection:bg-rose-200/80 selection:text-rose-950">
        <LanguageProvider>
          <Suspense fallback={null}>
            <TopProgressBar />
          </Suspense>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}

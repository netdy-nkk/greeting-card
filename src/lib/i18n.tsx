"use client";

import type { TemplateCategory } from "@/types/template";
import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export type Locale = "th" | "en";

const STORAGE_KEY = "wishcard-locale";

const DICTIONARY = {
  th: {
    brandSub: "การ์ดอวยพรออนไลน์",
    navHome: "หน้าแรก",
    navGallery: "แบบการ์ด",
    navCreate: "สร้างการ์ด",
    // Landing
    heroBadge: "การ์ดอวยพรมีชีวิต",
    heroTitle1: "ส่งความสุข",
    heroTitle2: "ใบเล็กๆ",
    heroSub: "ออกแบบการ์ดน่ารัก ส่งเป็นลิงก์ พร้อมซองจดหมายเปิดได้จริง",
    ctaCreate: "สร้างการ์ดเลย",
    ctaExplore: "ดูแบบการ์ด",
    tryDemo: "ลองเปิดซองตัวอย่าง →",
    featuredTitle: "แบบการ์ดยอดนิยม",
    viewAll: "ดูทั้งหมด",
    useBtn: "ใช้แบบนี้",
    previewBtn: "ดูตัวอย่าง",
    step1: "เลือกแบบ",
    step2: "เขียนข้อความ",
    step3: "ส่งลิงก์เลย",
    footerNote: "Created by netdypenkai",
    // Gallery
    galleryTitle: "เลือกแบบการ์ดที่ชอบ",
    allCategories: "ทั้งหมด",
    searchPlaceholder: "ค้นหาแบบการ์ด...",
    noTemplates: "ไม่พบแบบการ์ดที่ค้นหา",
    resetFilter: "ล้างตัวกรอง",
    // Creator
    studioTitle: "สร้างการ์ดของคุณ",
    tabWrite: "ข้อความ",
    tabStyle: "ดีไซน์",
    tabMagic: "ลูกเล่น",
    toLabel: "ถึง",
    toPlaceholder: "ชื่อผู้รับ",
    fromLabel: "จาก",
    fromPlaceholder: "ชื่อของคุณ",
    titleLabel: "หัวข้อการ์ด",
    titlePlaceholder: "สุขสันต์วันเกิด!",
    messageLabel: "ข้อความ",
    messagePlaceholder: "เขียนคำอวยพรสั้นๆ ที่นี่...",
    signatureLabel: "ลงชื่อ (ไม่บังคับ)",
    signaturePlaceholder: "ด้วยรักเสมอ",
    templateSection: "แบบการ์ด",
    backgroundSection: "สีพื้นหลัง",
    customColorSection: "เลือกสีเอง",
    colorBg: "พื้นหลัง",
    colorText: "ตัวอักษร",
    colorAccent: "สีตกแต่ง",
    fontSection: "ฟอนต์",
    layoutSection: "การจัดวาง",
    photoSection: "เพิ่มรูปภาพ",
    uploadPhoto: "เลือกรูป",
    removePhoto: "ลบรูป",
    stickersSection: "สติกเกอร์",
    clearAll: "ล้างทั้งหมด",
    effectsSection: "เอฟเฟกต์",
    effectFloat: "ลอยนุ่มนวล",
    effectSparkle: "ประกายดาว",
    effectPetals: "กลีบดอกไม้",
    effectGlow: "แสงเรืองรอง",
    effectTypewriter: "พิมพ์ทีละตัว",
    effectTilt: "3D ตามเมาส์",
    effectScratch: "ขูดเพื่ออ่านข้อความ",
    scratchTargetMessage: "ขูดข้อความหลัก",
    scratchTargetSecret: "ข้อความลับแยกต่างหาก",
    scratchSecretPlaceholder: "พิมพ์ข้อความลับที่จะให้ขูด เช่น เลี้ยงข้าว 1 มื้อนะ!",
    scratchHint: "ขูดเบาๆ เพื่ออ่านข้อความ ✨",
    scratchBadge: "โหมดขูดอ่านข้อความ ✨",
    scratchSecretBadge: "ข้อความลับ (ขูดเพื่ออ่าน) ✨",
    scratchRevealAll: "เปิดอ่านเลย",
    patternSection: "ลวดลายกระดาษ",
    patternNone: "เรียบ",
    patternDots: "จุด",
    patternStars: "ดวงดาว",
    patternGrid: "ตาราง",
    patternBotanical: "ละอองแสง",
    envelopeSection: "แบบซองจดหมาย",
    musicSection: "เพลงประกอบ",
    testMusic: "ลองฟัง",
    stopMusic: "หยุด",
    livePreview: "ตัวอย่างการ์ด",
    saveLinkBtn: "สร้างลิงก์ส่งการ์ด",
    savingBtn: "กำลังสร้าง...",
    // Share modal
    readyTitle: "การ์ดพร้อมส่งแล้ว!",
    readySub: "คัดลอกลิงก์นี้ส่งให้คนพิเศษได้เลย",
    copyBtn: "คัดลอก",
    copiedBtn: "คัดลอกแล้ว",
    openNowBtn: "เปิดดูการ์ด",
    keepEditingBtn: "แก้ไขต่อ",
    // Validation
    errRecipient: "กรุณาใส่ชื่อผู้รับ",
    errSender: "กรุณาใส่ชื่อของคุณ",
    errTitle: "กรุณาใส่หัวข้อการ์ด",
    errMessage: "กรุณาเขียนข้อความ",
    // Viewer
    specialDelivery: "มีจดหมายถึงคุณ",
    specialMessage: "คุณได้รับข้อความพิเศษ!",
    forLabel: "ถึง",
    fromPrefix: "จาก",
    openCardBtn: "เปิดการ์ด",
    openingBtn: "กำลังเปิด...",
    downloadPng: "บันทึกรูป PNG",
    exportingPng: "กำลังบันทึก...",
    shareCard: "แชร์การ์ด",
    linkCopied: "คัดลอกลิงก์แล้ว",
    sendHeart: "ส่งหัวใจ",
    replay: "เปิดซองอีกครั้ง",
    createOwn: "สร้างการ์ดของคุณเอง",
    musicOn: "เปิดเพลง",
    musicOff: "ปิดเพลง",
    notFoundTitle: "ไม่พบการ์ดใบนี้",
    notFoundSub: "ลิงก์อาจไม่ถูกต้อง หรือลองสร้างการ์ดใบใหม่ได้เลย",
    // Layouts
    layoutCentered: "กึ่งกลาง",
    layoutClassic: "กรอบคลาสสิก",
    layoutEditorial: "มินิมอล",
    layoutPolaroid: "โพลารอยด์",
    // Envelope effects
    envWax: "ตราครั่ง",
    envSparkle: "ประกายดาว",
    envRibbon: "ริบบิ้น",
    envClassic: "คลาสสิก",
    // Music
    musicNone: "ไม่มีเพลง",
    musicBox: "กล่องดนตรี",
    musicChimes: "กระดิ่งลม",
    musicBells: "เสียงระฆัง",
    musicHarp: "พิณดวงดาว",
    // Stickers
    stickerHearts: "หัวใจ",
    stickerStars: "ดาว",
    stickerFlowers: "ดอกไม้",
    stickerBalloons: "ลูกโป่ง",
    stickerButterflies: "ผีเสื้อ",
    stickerSparkles: "ประกาย",
    stickerConfetti: "กระดาษสี",
    stickerRibbon: "โบว์",
    // Categories
    categories: {
      Birthday: "วันเกิด",
      Anniversary: "ครบรอบ",
      "Thank You": "ขอบคุณ",
      Congratulations: "ยินดีด้วย",
      "Get Well Soon": "หายไวๆ",
      "Valentine's Day": "วาเลนไทน์",
      Christmas: "คริสต์มาส",
      "New Year": "ปีใหม่",
      Friendship: "เพื่อนรัก",
      "Just Because": "คิดถึง",
    } as Record<TemplateCategory, string>,
  },
  en: {
    brandSub: "Digital Cards",
    navHome: "Home",
    navGallery: "Templates",
    navCreate: "Create",
    // Landing
    heroBadge: "Animated Greeting Cards",
    heroTitle1: "Send a Little",
    heroTitle2: "Happiness.",
    heroSub: "Craft a dreamy card, seal it in an envelope, and share a link.",
    ctaCreate: "Create Your Card",
    ctaExplore: "Explore Cards",
    tryDemo: "Try opening a demo envelope →",
    featuredTitle: "Featured Templates",
    viewAll: "View all",
    useBtn: "Use",
    previewBtn: "Preview",
    step1: "Pick a Style",
    step2: "Write a Note",
    step3: "Share Link",
    footerNote: "Created by netdypenkai",
    // Gallery
    galleryTitle: "Pick a Card Template",
    allCategories: "All",
    searchPlaceholder: "Search templates...",
    noTemplates: "No matching templates",
    resetFilter: "Reset",
    // Creator
    studioTitle: "Create Your Card",
    tabWrite: "Write",
    tabStyle: "Style",
    tabMagic: "Magic",
    toLabel: "To",
    toPlaceholder: "Recipient's name",
    fromLabel: "From",
    fromPlaceholder: "Your name",
    titleLabel: "Title",
    titlePlaceholder: "Happy Birthday!",
    messageLabel: "Message",
    messagePlaceholder: "Write a sweet note...",
    signatureLabel: "Signature (optional)",
    signaturePlaceholder: "With love",
    templateSection: "Template",
    backgroundSection: "Background",
    customColorSection: "Custom Color",
    colorBg: "Background",
    colorText: "Text",
    colorAccent: "Accent",
    fontSection: "Font",
    layoutSection: "Layout",
    photoSection: "Photo",
    uploadPhoto: "Add Photo",
    removePhoto: "Remove",
    stickersSection: "Stickers",
    clearAll: "Clear",
    effectsSection: "Effects",
    effectFloat: "Floating",
    effectSparkle: "Sparkles",
    effectPetals: "Petals",
    effectGlow: "Glow",
    effectTypewriter: "Typewriter",
    effectTilt: "3D Tilt",
    effectScratch: "Scratch to Reveal",
    scratchTargetMessage: "Main Message",
    scratchTargetSecret: "Secret Note",
    scratchSecretPlaceholder: "Write a secret note to scratch, e.g. Dinner's on me!",
    scratchHint: "Scratch gently to reveal ✨",
    scratchBadge: "Scratch-to-reveal enabled ✨",
    scratchSecretBadge: "Secret scratch note ✨",
    scratchRevealAll: "Reveal all",
    patternSection: "Paper Pattern",
    patternNone: "None",
    patternDots: "Dots",
    patternStars: "Stars",
    patternGrid: "Grid",
    patternBotanical: "Soft Glow",
    envelopeSection: "Envelope Style",
    musicSection: "Music",
    testMusic: "Play",
    stopMusic: "Stop",
    livePreview: "Live Preview",
    saveLinkBtn: "Generate Share Link",
    savingBtn: "Saving...",
    // Share modal
    readyTitle: "Your Card Is Ready!",
    readySub: "Send this link to someone special.",
    copyBtn: "Copy",
    copiedBtn: "Copied",
    openNowBtn: "Open Card",
    keepEditingBtn: "Keep Editing",
    // Validation
    errRecipient: "Please enter the recipient's name.",
    errSender: "Please enter your name.",
    errTitle: "Please add a card title.",
    errMessage: "Please write a message.",
    // Viewer
    specialDelivery: "Special Delivery",
    specialMessage: "You Have a Special Message!",
    forLabel: "For",
    fromPrefix: "From",
    openCardBtn: "Open Your Card",
    openingBtn: "Opening...",
    downloadPng: "Download PNG",
    exportingPng: "Saving...",
    shareCard: "Share",
    linkCopied: "Copied!",
    sendHeart: "Send Love",
    replay: "Replay",
    createOwn: "Create Your Own Card",
    musicOn: "Music On",
    musicOff: "Music Off",
    notFoundTitle: "Envelope Not Found",
    notFoundSub: "This link may be invalid. You can create a new card anytime.",
    // Layouts
    layoutCentered: "Centered",
    layoutClassic: "Classic",
    layoutEditorial: "Minimal",
    layoutPolaroid: "Polaroid",
    // Envelope effects
    envWax: "Wax Seal",
    envSparkle: "Sparkle",
    envRibbon: "Ribbon",
    envClassic: "Classic",
    // Music
    musicNone: "None",
    musicBox: "Music Box",
    musicChimes: "Chimes",
    musicBells: "Bells",
    musicHarp: "Harp",
    // Stickers
    stickerHearts: "Hearts",
    stickerStars: "Stars",
    stickerFlowers: "Flowers",
    stickerBalloons: "Balloons",
    stickerButterflies: "Butterflies",
    stickerSparkles: "Sparkles",
    stickerConfetti: "Confetti",
    stickerRibbon: "Ribbon",
    // Categories
    categories: {
      Birthday: "Birthday",
      Anniversary: "Anniversary",
      "Thank You": "Thank You",
      Congratulations: "Congrats",
      "Get Well Soon": "Get Well",
      "Valentine's Day": "Valentine",
      Christmas: "Christmas",
      "New Year": "New Year",
      Friendship: "Friendship",
      "Just Because": "Just Because",
    } as Record<TemplateCategory, string>,
  },
} as const;

export type Translations = (typeof DICTIONARY)[Locale];

interface LanguageContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextValue>({
  locale: "th",
  setLocale: () => {},
  t: DICTIONARY.th,
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("th");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "th" || saved === "en") {
        setLocaleState(saved);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const setLocale = (next: Locale) => {
    setLocaleState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
      document.documentElement.lang = next;
    } catch {
      // ignore storage errors
    }
  };

  return (
    <LanguageContext.Provider
      value={{ locale, setLocale, t: DICTIONARY[locale] }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}

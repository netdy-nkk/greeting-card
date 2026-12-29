import type { CardTemplate, TemplateCategory } from "@/types/template";
import type {
  BackgroundPattern,
  CardFontFamily,
  DecorationType,
  MusicTrackId,
  OpeningEffect,
} from "@/types/card";

export const TEMPLATE_CATEGORIES: TemplateCategory[] = [
  "Birthday",
  "Anniversary",
  "Thank You",
  "Congratulations",
  "Get Well Soon",
  "Valentine's Day",
  "Christmas",
  "New Year",
  "Friendship",
  "Just Because",
];

export const GRADIENT_PRESETS = [
  {
    id: "rose-cloud",
    name: "Rose Cloud",
    value: "linear-gradient(135deg, #ffe1ec 0%, #f8d7ff 50%, #fff1dc 100%)",
    textColor: "#331f3a",
    accentColor: "#e14d7b",
    envelopeColor: "#f39ab8",
  },
  {
    id: "starlight-indigo",
    name: "Starlight Dusk",
    value: "linear-gradient(145deg, #1b1840 0%, #372566 52%, #5c3477 100%)",
    textColor: "#fdf7ff",
    accentColor: "#f7c96e",
    envelopeColor: "#3f2c73",
  },
  {
    id: "peach-sorbet",
    name: "Peach Sorbet",
    value: "linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)",
    textColor: "#3c231c",
    accentColor: "#d95d4c",
    envelopeColor: "#f39e86",
  },
  {
    id: "meadow-mist",
    name: "Meadow Mist",
    value: "linear-gradient(135deg, #e0f7ea 0%, #d4f0f7 52%, #f4f9d9 100%)",
    textColor: "#1d3a32",
    accentColor: "#2d8a6e",
    envelopeColor: "#78c2a4",
  },
  {
    id: "champagne-gold",
    name: "Champagne Silk",
    value: "linear-gradient(135deg, #fff8eb 0%, #f7e4c6 55%, #f4d3b0 100%)",
    textColor: "#3d2a19",
    accentColor: "#b87a30",
    envelopeColor: "#d8a86a",
  },
  {
    id: "lavender-dream",
    name: "Lavender Dream",
    value: "linear-gradient(135deg, #ede4ff 0%, #d8e5ff 50%, #fbe4f4 100%)",
    textColor: "#2c2246",
    accentColor: "#7b5ce6",
    envelopeColor: "#a58ef0",
  },
  {
    id: "velvet-crimson",
    name: "Velvet Crimson",
    value: "linear-gradient(145deg, #5e1129 0%, #8f1d41 55%, #bf3659 100%)",
    textColor: "#fff4f7",
    accentColor: "#ffd29d",
    envelopeColor: "#8f1d41",
  },
  {
    id: "winter-pine",
    name: "Winter Pine",
    value: "linear-gradient(145deg, #13382c 0%, #1e5645 55%, #2f7058 100%)",
    textColor: "#f7fbf8",
    accentColor: "#f6cf78",
    envelopeColor: "#205947",
  },
];

export const DECORATIVE_BACKGROUNDS: {
  id: string;
  name: string;
  value: string;
  pattern: BackgroundPattern;
  textColor: string;
  accentColor: string;
  envelopeColor: string;
}[] = [
  {
    id: "celestial-night",
    name: "Celestial Stars",
    value: "linear-gradient(155deg, #151735 0%, #2a245e 60%, #44317d 100%)",
    pattern: "stars",
    textColor: "#fff9ee",
    accentColor: "#fbd37d",
    envelopeColor: "#2e2864",
  },
  {
    id: "blossom-dots",
    name: "Blossom Polka",
    value: "linear-gradient(135deg, #ffe9f0 0%, #ffdbe9 100%)",
    pattern: "dots",
    textColor: "#441e32",
    accentColor: "#e65384",
    envelopeColor: "#f296b4",
  },
  {
    id: "botanical-sage",
    name: "Botanical Sage",
    value: "linear-gradient(145deg, #edf7f1 0%, #d6ecdf 100%)",
    pattern: "botanical",
    textColor: "#1d3b2e",
    accentColor: "#2c825e",
    envelopeColor: "#78b89b",
  },
  {
    id: "studio-grid",
    name: "Pastel Atelier",
    value: "linear-gradient(135deg, #e7ecff 0%, #f5e6ff 100%)",
    pattern: "grid",
    textColor: "#29224a",
    accentColor: "#7862e3",
    envelopeColor: "#9c8cf0",
  },
];

export const FONT_OPTIONS: {
  id: CardFontFamily;
  name: string;
  vibe: string;
  className: string;
}[] = [
  {
    id: "playfair",
    name: "Playfair Display",
    vibe: "Classic & Elegant",
    className: "card-font-playfair",
  },
  {
    id: "dancing",
    name: "Dancing Script",
    vibe: "Warm Handwritten",
    className: "card-font-dancing",
  },
  {
    id: "cormorant",
    name: "Cormorant Garamond",
    vibe: "Poetic Editorial",
    className: "card-font-cormorant",
  },
  {
    id: "fredoka",
    name: "Fredoka",
    vibe: "Playful & Joyful",
    className: "card-font-fredoka",
  },
  {
    id: "jakarta",
    name: "Plus Jakarta Sans",
    vibe: "Clean & Modern",
    className: "card-font-jakarta",
  },
];

export const DECORATION_PALETTE: {
  type: DecorationType;
  name: string;
  description: string;
}[] = [
  { type: "hearts", name: "Hearts", description: "Floating blush hearts" },
  { type: "stars", name: "Stars", description: "Twinkling golden stars" },
  { type: "flowers", name: "Flowers", description: "Soft botanical blossoms" },
  { type: "balloons", name: "Balloons", description: "Festive party balloons" },
  { type: "butterflies", name: "Butterflies", description: "Whimsical fluttering wings" },
  { type: "sparkles", name: "Sparkles", description: "Magical stardust glints" },
  { type: "confetti", name: "Confetti", description: "Celebration streamers" },
  { type: "illustrations", name: "Cute Ribbon", description: "Keepsake wax & bow charm" },
];

export const OPENING_EFFECTS: {
  id: OpeningEffect;
  name: string;
  description: string;
}[] = [
  {
    id: "envelope-wax",
    name: "Wax Seal Reveal",
    description: "Break a glowing wax seal to lift the card",
  },
  {
    id: "envelope-sparkle",
    name: "Starlight Unfold",
    description: "Shimmering particles burst as the flap opens",
  },
  {
    id: "envelope-ribbon",
    name: "Silk Ribbon Pull",
    description: "Untie the satin ribbon for a gentle glide",
  },
  {
    id: "envelope-classic",
    name: "Classic Letter",
    description: "Timeless stationery envelope opening",
  },
];

export const MUSIC_TRACKS: {
  id: MusicTrackId;
  name: string;
  mood: string;
}[] = [
  { id: "none", name: "No Music", mood: "Silent" },
  { id: "music-box", name: "Dreamy Music Box", mood: "Whimsical & tender" },
  { id: "warm-chimes", name: "Golden Chimes", mood: "Warm & heartfelt" },
  { id: "celebration-bells", name: "Joyful Bells", mood: "Upbeat & festive" },
  { id: "starlight-lullaby", name: "Starlight Harp", mood: "Peaceful & dreamy" },
];

export const CARD_TEMPLATES: CardTemplate[] = [
  {
    template_id: "birthday-confetti-dream",
    template_name: "Confetti Wish Cloud",
    category: "Birthday",
    description: "Pastel cloud gradients with floating balloons, sparkles, and joyful confetti.",
    thumbnail_url: "",
    theme: "birthday-pastel",
    featured: true,
    is_active: true,
    configuration: {
      defaultTitle: "Happy Birthday!",
      defaultMessage:
        "Wishing you a year overflowing with laughter, dreamy adventures, and every little happiness your heart deserves.",
      defaultSignature: "With all my love",
      backgroundConfig: {
        mode: "gradient",
        value: "linear-gradient(135deg, #ffe1ec 0%, #f5dcff 50%, #fff1d6 100%)",
        pattern: "dots",
        accentColor: "#e85489",
        envelopeColor: "#f39ab8",
        layout: "centered",
        additionalMessage: "Make a wish and blow out the candles!",
      },
      textColor: "#331f3a",
      fontFamily: "fredoka",
      decorations: [
        { id: "d1", type: "balloons", label: "Balloons", x: 14, y: 18, scale: 1.15, rotation: -8 },
        { id: "d2", type: "sparkles", label: "Sparkles", x: 86, y: 20, scale: 1.1, rotation: 10 },
        { id: "d3", type: "confetti", label: "Confetti", x: 16, y: 82, scale: 1, rotation: -12 },
        { id: "d4", type: "stars", label: "Stars", x: 84, y: 80, scale: 1.05, rotation: 8 },
      ],
      animationSettings: {
        floatingElements: true,
        sparkleEffects: true,
        fallingPetals: false,
        confetti: true,
        glowingEffects: true,
        fadeInText: true,
        typewriterText: false,
        parallaxBackground: true,
        openingEffect: "envelope-sparkle",
      },
      musicUrl: "celebration-bells",
    },
  },
  {
    template_id: "anniversary-starlight",
    template_name: "Midnight Starlight",
    category: "Anniversary",
    description: "Velvet indigo night sky dusted with golden stars and glowing romantic script.",
    thumbnail_url: "",
    theme: "starlight-romance",
    featured: true,
    is_active: true,
    configuration: {
      defaultTitle: "Happy Anniversary",
      defaultMessage:
        "Every chapter with you feels like my favorite story. Thank you for filling my days with warmth, wonder, and quiet magic.",
      defaultSignature: "Forever yours",
      backgroundConfig: {
        mode: "decorative",
        value: "linear-gradient(150deg, #171738 0%, #2e225c 55%, #512e73 100%)",
        pattern: "stars",
        accentColor: "#f7cb72",
        envelopeColor: "#352767",
        layout: "classic",
        additionalMessage: "Here is to a thousand more sunsets together.",
      },
      textColor: "#fff8f0",
      fontFamily: "cormorant",
      decorations: [
        { id: "d1", type: "stars", label: "Stars", x: 16, y: 16, scale: 1.1, rotation: -6 },
        { id: "d2", type: "hearts", label: "Hearts", x: 85, y: 18, scale: 1.05, rotation: 10 },
        { id: "d3", type: "sparkles", label: "Sparkles", x: 82, y: 82, scale: 1.1, rotation: 6 },
      ],
      animationSettings: {
        floatingElements: true,
        sparkleEffects: true,
        fallingPetals: false,
        confetti: false,
        glowingEffects: true,
        fadeInText: true,
        typewriterText: false,
        parallaxBackground: true,
        openingEffect: "envelope-wax",
      },
      musicUrl: "starlight-lullaby",
    },
  },
  {
    template_id: "thank-you-botanical",
    template_name: "Botanical Gratitude",
    category: "Thank You",
    description: "Soft sage watercolor tones adorned with delicate petals and editorial serif type.",
    thumbnail_url: "",
    theme: "botanical-sage",
    featured: true,
    is_active: true,
    configuration: {
      defaultTitle: "Thank You So Much",
      defaultMessage:
        "Your kindness meant more than words can say. I am truly grateful for your thoughtfulness, generosity, and warm heart.",
      defaultSignature: "With deepest gratitude",
      backgroundConfig: {
        mode: "decorative",
        value: "linear-gradient(145deg, #eef8f2 0%, #d9efe3 55%, #eef7e3 100%)",
        pattern: "botanical",
        accentColor: "#2d8661",
        envelopeColor: "#78b89b",
        layout: "editorial",
        additionalMessage: "You made my week so much brighter.",
      },
      textColor: "#1d382c",
      fontFamily: "playfair",
      decorations: [
        { id: "d1", type: "flowers", label: "Flowers", x: 15, y: 18, scale: 1.15, rotation: -10 },
        { id: "d2", type: "butterflies", label: "Butterflies", x: 84, y: 20, scale: 1.05, rotation: 8 },
        { id: "d3", type: "flowers", label: "Flowers", x: 84, y: 82, scale: 1, rotation: 12 },
      ],
      animationSettings: {
        floatingElements: true,
        sparkleEffects: false,
        fallingPetals: true,
        confetti: false,
        glowingEffects: false,
        fadeInText: true,
        typewriterText: false,
        parallaxBackground: false,
        openingEffect: "envelope-ribbon",
      },
      musicUrl: "warm-chimes",
    },
  },
  {
    template_id: "congrats-champagne",
    template_name: "Golden Milestone",
    category: "Congratulations",
    description: "Warm champagne silk backdrop with shimmering stars and celebratory confetti.",
    thumbnail_url: "",
    theme: "champagne-gold",
    featured: true,
    is_active: true,
    configuration: {
      defaultTitle: "Congratulations!",
      defaultMessage:
        "You did it! Every late night, every ounce of courage, and all your hard work led to this unforgettable moment. So proud of you!",
      defaultSignature: "Cheering you on always",
      backgroundConfig: {
        mode: "gradient",
        value: "linear-gradient(135deg, #fff8eb 0%, #f8e3be 55%, #f2cf9e 100%)",
        pattern: "stars",
        accentColor: "#b87726",
        envelopeColor: "#d6a45e",
        layout: "centered",
        additionalMessage: "This is just the beginning of amazing things.",
      },
      textColor: "#3a2715",
      fontFamily: "playfair",
      decorations: [
        { id: "d1", type: "confetti", label: "Confetti", x: 15, y: 18, scale: 1.1, rotation: -8 },
        { id: "d2", type: "stars", label: "Stars", x: 85, y: 16, scale: 1.15, rotation: 10 },
        { id: "d3", type: "sparkles", label: "Sparkles", x: 16, y: 82, scale: 1, rotation: -6 },
        { id: "d4", type: "illustrations", label: "Ribbon", x: 84, y: 82, scale: 1.05, rotation: 8 },
      ],
      animationSettings: {
        floatingElements: true,
        sparkleEffects: true,
        fallingPetals: false,
        confetti: true,
        glowingEffects: true,
        fadeInText: true,
        typewriterText: false,
        parallaxBackground: true,
        openingEffect: "envelope-sparkle",
      },
      musicUrl: "celebration-bells",
    },
  },
  {
    template_id: "get-well-sunshine",
    template_name: "Gentle Sunshine",
    category: "Get Well Soon",
    description: "Warm peach and buttercream hues designed to send comfort, rest, and healing.",
    thumbnail_url: "",
    theme: "peach-comfort",
    featured: false,
    is_active: true,
    configuration: {
      defaultTitle: "Sending Warm Hugs",
      defaultMessage:
        "Take all the time you need to rest and recharge. Thinking of you today and wishing you a gentle, speedy recovery.",
      defaultSignature: "Here whenever you need me",
      backgroundConfig: {
        mode: "gradient",
        value: "linear-gradient(135deg, #fff3e2 0%, #ffdcc6 55%, #ffebc9 100%)",
        pattern: "dots",
        accentColor: "#d6684b",
        envelopeColor: "#f0a186",
        layout: "classic",
        additionalMessage: "Hope brighter, sunnier days are right around the corner.",
      },
      textColor: "#42271e",
      fontFamily: "jakarta",
      decorations: [
        { id: "d1", type: "flowers", label: "Flowers", x: 16, y: 20, scale: 1.1, rotation: -8 },
        { id: "d2", type: "hearts", label: "Hearts", x: 84, y: 18, scale: 1, rotation: 10 },
        { id: "d3", type: "butterflies", label: "Butterflies", x: 82, y: 82, scale: 1.05, rotation: 6 },
      ],
      animationSettings: {
        floatingElements: true,
        sparkleEffects: false,
        fallingPetals: true,
        confetti: false,
        glowingEffects: false,
        fadeInText: true,
        typewriterText: false,
        parallaxBackground: false,
        openingEffect: "envelope-classic",
      },
      musicUrl: "music-box",
    },
  },
  {
    template_id: "valentines-velvet",
    template_name: "Velvet Rose Note",
    category: "Valentine's Day",
    description: "Deep romantic crimson with floating blush hearts, petals, and handwritten script.",
    thumbnail_url: "",
    theme: "velvet-crimson",
    featured: true,
    is_active: true,
    configuration: {
      defaultTitle: "Be My Valentine",
      defaultMessage:
        "You are my favorite hello, my warmest comfort, and the sweetest part of every single day. Love you endlessly.",
      defaultSignature: "All my heart",
      backgroundConfig: {
        mode: "gradient",
        value: "linear-gradient(145deg, #5e1129 0%, #941e44 55%, #c43960 100%)",
        pattern: "botanical",
        accentColor: "#ffd6a8",
        envelopeColor: "#941e44",
        layout: "centered",
        additionalMessage: "Forever grateful my path crossed yours.",
      },
      textColor: "#fff5f7",
      fontFamily: "dancing",
      decorations: [
        { id: "d1", type: "hearts", label: "Hearts", x: 15, y: 18, scale: 1.2, rotation: -12 },
        { id: "d2", type: "sparkles", label: "Sparkles", x: 85, y: 20, scale: 1.1, rotation: 8 },
        { id: "d3", type: "hearts", label: "Hearts", x: 84, y: 82, scale: 1.1, rotation: 14 },
      ],
      animationSettings: {
        floatingElements: true,
        sparkleEffects: true,
        fallingPetals: true,
        confetti: false,
        glowingEffects: true,
        fadeInText: true,
        typewriterText: false,
        parallaxBackground: true,
        openingEffect: "envelope-wax",
      },
      musicUrl: "music-box",
    },
  },
  {
    template_id: "christmas-evergreen",
    template_name: "Winter Evergreen Glow",
    category: "Christmas",
    description: "Cozy evergreen pine with golden starlight and warm holiday wishes.",
    thumbnail_url: "",
    theme: "winter-pine",
    featured: false,
    is_active: true,
    configuration: {
      defaultTitle: "Merry Christmas",
      defaultMessage:
        "May your home be filled with cozy glow, sweet memories, and the joyful magic of the holiday season.",
      defaultSignature: "Warmest holiday wishes",
      backgroundConfig: {
        mode: "decorative",
        value: "linear-gradient(145deg, #13382c 0%, #1f5947 55%, #2f735b 100%)",
        pattern: "stars",
        accentColor: "#f7cf77",
        envelopeColor: "#1f5947",
        layout: "classic",
        additionalMessage: "Wishing you peace, joy, and hot cocoa!",
      },
      textColor: "#f8fcf9",
      fontFamily: "playfair",
      decorations: [
        { id: "d1", type: "stars", label: "Stars", x: 16, y: 18, scale: 1.15, rotation: -6 },
        { id: "d2", type: "sparkles", label: "Sparkles", x: 84, y: 18, scale: 1.1, rotation: 10 },
        { id: "d3", type: "illustrations", label: "Ribbon", x: 18, y: 82, scale: 1.05, rotation: -8 },
      ],
      animationSettings: {
        floatingElements: true,
        sparkleEffects: true,
        fallingPetals: false,
        confetti: false,
        glowingEffects: true,
        fadeInText: true,
        typewriterText: false,
        parallaxBackground: true,
        openingEffect: "envelope-ribbon",
      },
      musicUrl: "warm-chimes",
    },
  },
  {
    template_id: "new-year-aurora",
    template_name: "Midnight Sparkle",
    category: "New Year",
    description: "Festive aurora indigo with dazzling confetti bursts for a bright new year.",
    thumbnail_url: "",
    theme: "new-year-aurora",
    featured: false,
    is_active: true,
    configuration: {
      defaultTitle: "Happy New Year!",
      defaultMessage:
        "Cheers to fresh beginnings, bold dreams, and unforgettable moments waiting for you in the year ahead!",
      defaultSignature: "Here is to an amazing year",
      backgroundConfig: {
        mode: "decorative",
        value: "linear-gradient(145deg, #141b3d 0%, #273469 52%, #4a3f8c 100%)",
        pattern: "stars",
        accentColor: "#ffda79",
        envelopeColor: "#2d3b75",
        layout: "centered",
        additionalMessage: "May every month bring something worth celebrating.",
      },
      textColor: "#ffffff",
      fontFamily: "cormorant",
      decorations: [
        { id: "d1", type: "sparkles", label: "Sparkles", x: 14, y: 16, scale: 1.2, rotation: -8 },
        { id: "d2", type: "confetti", label: "Confetti", x: 86, y: 18, scale: 1.1, rotation: 12 },
        { id: "d3", type: "stars", label: "Stars", x: 16, y: 84, scale: 1.1, rotation: -10 },
        { id: "d4", type: "balloons", label: "Balloons", x: 84, y: 82, scale: 1.05, rotation: 8 },
      ],
      animationSettings: {
        floatingElements: true,
        sparkleEffects: true,
        fallingPetals: false,
        confetti: true,
        glowingEffects: true,
        fadeInText: true,
        typewriterText: false,
        parallaxBackground: true,
        openingEffect: "envelope-sparkle",
      },
      musicUrl: "celebration-bells",
    },
  },
  {
    template_id: "friendship-lavender",
    template_name: "Lavender Bestie",
    category: "Friendship",
    description: "Dreamy lavender and sky pastel tones with playful butterflies and heartfelt charm.",
    thumbnail_url: "",
    theme: "lavender-dream",
    featured: true,
    is_active: true,
    configuration: {
      defaultTitle: "Lucky to Have You",
      defaultMessage:
        "Thank you for always listening, laughing with me at the smallest things, and making life ten times brighter just by being you.",
      defaultSignature: "Your forever friend",
      backgroundConfig: {
        mode: "gradient",
        value: "linear-gradient(135deg, #ede4ff 0%, #d8e8ff 52%, #fbe5f5 100%)",
        pattern: "grid",
        accentColor: "#785be6",
        envelopeColor: "#a28bf0",
        layout: "polaroid",
        additionalMessage: "Coffee or dessert date soon, my treat!",
      },
      textColor: "#291f45",
      fontFamily: "fredoka",
      decorations: [
        { id: "d1", type: "butterflies", label: "Butterflies", x: 14, y: 18, scale: 1.1, rotation: -10 },
        { id: "d2", type: "hearts", label: "Hearts", x: 85, y: 18, scale: 1.05, rotation: 8 },
        { id: "d3", type: "sparkles", label: "Sparkles", x: 84, y: 84, scale: 1, rotation: 6 },
      ],
      animationSettings: {
        floatingElements: true,
        sparkleEffects: true,
        fallingPetals: false,
        confetti: false,
        glowingEffects: false,
        fadeInText: true,
        typewriterText: false,
        parallaxBackground: false,
        openingEffect: "envelope-classic",
      },
      musicUrl: "music-box",
    },
  },
  {
    template_id: "just-because-daydream",
    template_name: "Little Note of Joy",
    category: "Just Because",
    description: "Soft blush and sky watercolor stationery for spontaneous notes that make someone smile.",
    thumbnail_url: "",
    theme: "daydream-note",
    featured: false,
    is_active: true,
    configuration: {
      defaultTitle: "Just Thinking of You",
      defaultMessage:
        "No special occasion needed—I just wanted to remind you how wonderful you are and send a little pocket of happiness your way today.",
      defaultSignature: "Sending smiles",
      backgroundConfig: {
        mode: "gradient",
        value: "linear-gradient(135deg, #fff0f5 0%, #e7f3ff 55%, #fff7e6 100%)",
        pattern: "dots",
        accentColor: "#e6638f",
        envelopeColor: "#f099b8",
        layout: "editorial",
        additionalMessage: "Hope your day feels light and lovely.",
      },
      textColor: "#2e2438",
      fontFamily: "dancing",
      decorations: [
        { id: "d1", type: "flowers", label: "Flowers", x: 15, y: 20, scale: 1.05, rotation: -8 },
        { id: "d2", type: "stars", label: "Stars", x: 85, y: 18, scale: 1, rotation: 10 },
        { id: "d3", type: "hearts", label: "Hearts", x: 16, y: 82, scale: 1, rotation: -12 },
      ],
      animationSettings: {
        floatingElements: true,
        sparkleEffects: true,
        fallingPetals: true,
        confetti: false,
        glowingEffects: false,
        fadeInText: false,
        typewriterText: true,
        parallaxBackground: false,
        openingEffect: "envelope-ribbon",
      },
      musicUrl: "starlight-lullaby",
    },
  },
];

export function getTemplateById(templateId: string): CardTemplate | undefined {
  return CARD_TEMPLATES.find((t) => t.template_id === templateId);
}

# WishCard — Interactive Digital Greeting Card Platform

A simple, dreamy, bilingual (**Thai / English**) web application for creating, sharing, and opening animated digital greeting cards. Built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **Google Sheets API**, **html-to-image**, **canvas-confetti**, and **React Colorful**.

---

## Features

- **Bilingual (ไทย / EN)**: Instant language switcher in the navbar with Thai & Latin Google Fonts (*Prompt*, *Mali*, *Playfair Display*, *Dancing Script*, *Cormorant Garamond*, *Fredoka*).
- **Clean Landing Page (`/`)**: Minimal hero with animated card stack, 3-step icon strip, featured templates with quick preview, and a live demo envelope (`/card/happy-birthday-maya-demo`).
- **Card Gallery (`/gallery`)**: Searchable, filterable gallery across 10 categories (*Birthday, Anniversary, Thank You, Congratulations, Get Well Soon, Valentine's Day, Christmas, New Year, Friendship, Just Because*) with instant preview and one-click template selection.
- **Simple 3-Tab Card Creator (`/create`)**:
  - **Write (ข้อความ)**: Recipient, sender, title, greeting message, and optional signature.
  - **Style (ดีไซน์)**: Template switcher, gradient presets, custom color picker (`react-colorful`), fonts, 4 card layouts (*Centered, Classic, Minimal, Polaroid*), and personal photo upload with automatic compression.
  - **Magic (ลูกเล่น)**: 8 inline SVG stickers, animation effect toggles (*Floating, Sparkles, Petals, Confetti, Glow, Typewriter*), 4 envelope opening styles, and gentle Web Audio background melodies.
  - Real-time live preview and instant shareable URL generation.
- **Animated Card Viewer (`/card/[slug]`)**:
  - Sealed animated envelope with smooth flap reveal, confetti burst, ambient music toggle, and replay button.
  - High-resolution **Download PNG** (exports only the greeting card), **Share**, and direct **Create Your Own Card** CTA.
- **Google Sheets Database + Automatic Mock Fallback**:
  - Server-side Google Sheets integration via Service Account JWT authentication.
  - Automatically falls back to a pre-seeded in-memory mock database when credentials are not configured, so local previews work out of the box.

---

## Quick Start (Local Development)

> Requires **Node.js 20+** (Node 22 LTS recommended).

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Google Sheets Database Setup

### 1. Create a Google Spreadsheet

Create a new Google Sheet and add three tabs with the exact names and header rows below:

#### Sheet 1: `Cards` (Columns `A1:T1`)

```text
id | slug | sender_name | recipient_name | title | message | signature | template_id | theme | background | text_color | font_family | decorations_json | animation_settings_json | image_url | music_url | created_at | updated_at | view_count | status
```

#### Sheet 2: `Templates` (Columns `A1:G1`)

```text
template_id | template_name | category | thumbnail_url | theme | configuration_json | is_active
```

*(Optional: if left empty, WishCard automatically serves the built-in 10 handcrafted templates from `src/data/templates.ts`.)*

#### Sheet 3: `Analytics` (Columns `A1:E1`)

```text
event_id | card_id | slug | event_type | created_at
```

### 2. Create a Google Service Account

1. Go to the [Google Cloud Console](https://console.cloud.google.com/).
2. Create or select a project and enable the **Google Sheets API**.
3. Navigate to **IAM & Admin → Service Accounts** and click **Create Service Account**.
4. Open the service account → **Keys** tab → **Add Key → Create new key (JSON)**.
5. From the downloaded JSON file, copy:
   - `client_email` → `GOOGLE_SERVICE_ACCOUNT_EMAIL`
   - `private_key` → `GOOGLE_PRIVATE_KEY`
6. Open your Google Spreadsheet, click **Share**, and invite `client_email` as an **Editor**.
7. Copy the spreadsheet ID from its URL (`https://docs.google.com/spreadsheets/d/<GOOGLE_SHEET_ID>/edit`) → `GOOGLE_SHEET_ID`.

### 3. Configure Environment Variables

Copy `.env.example` to `.env.local` and fill in your credentials:

```bash
cp .env.example .env.local
```

```env
GOOGLE_SERVICE_ACCOUNT_EMAIL=your-service-account@your-project.iam.gserviceaccount.com
GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nYOUR_PRIVATE_KEY_HERE\n-----END PRIVATE KEY-----\n"
GOOGLE_SHEET_ID=your-google-spreadsheet-id
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

> **Security Note:** All Google Sheets API calls run strictly on the server inside Next.js API routes and Server Components. Service account credentials are never exposed to the browser.

---

## Deploying to Vercel

1. Push this repository to GitHub.
2. Import the repository in the [Vercel Dashboard](https://vercel.com/new).
3. Under **Environment Variables**, add:
   - `GOOGLE_SERVICE_ACCOUNT_EMAIL`
   - `GOOGLE_PRIVATE_KEY` (keep `\n` line breaks intact)
   - `GOOGLE_SHEET_ID`
   - `NEXT_PUBLIC_SITE_URL` (e.g., `https://wishcard.vercel.app`)
4. Click **Deploy**. No separate backend server or external database is required.

---

## Project Structure

```text
src/
  app/
    page.tsx                  # Landing page
    create/page.tsx           # 3-tab interactive card creator
    gallery/page.tsx          # Filterable template gallery
    card/[slug]/page.tsx      # Animated envelope & card viewer
    api/cards/route.ts        # Create & list cards (rate-limited, validated)
    api/cards/[slug]/route.ts # Fetch card & log analytics
  components/
    layout/                   # Navbar (with TH/EN toggle), Footer
    landing/                  # LandingShowcase
    card-creator/             # CardCreatorStudio, image compression
    card-viewer/              # EnvelopeOpeningExperience, GreetingCardCanvas
    gallery/                  # GalleryClient
    animations/               # DecorationSvg, CardAmbientEffects, TypewriterText
  lib/
    i18n.tsx                  # Thai & English language provider & dictionary
    google-sheets.ts          # Google Sheets API adapter with short TTL cache
    database.ts               # Swappable DB service layer (Sheets + Mock)
    slug.ts                   # URL-safe unique slug & ID generator
    export-image.ts           # High-res PNG card export via html-to-image
    validation.ts             # Zod schemas, sanitization, rate limiting
    music.ts                  # Web Audio gentle ambient melody player
    card-utils.ts             # Template/draft/background helpers
  types/
    card.ts
    template.ts
  data/
    templates.ts              # 10 handcrafted templates across all categories
```

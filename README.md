# LuminaCard — Interactive Digital Greeting Card Platform

A modern, dreamy, highly interactive web application for creating, sharing, and opening animated digital greeting cards. Built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **Google Sheets API**, **html-to-image**, **canvas-confetti**, and **React Colorful**.

---

## Features

- **Landing Page (`/`)**: Animated hero with floating interactive card previews, featured templates with quick-preview modal, and a 3-step How It Works showcase.
- **Card Gallery (`/gallery`)**: Filterable gallery across 10 categories (*Birthday, Anniversary, Thank You, Congratulations, Get Well Soon, Valentine's Day, Christmas, New Year, Friendship, Just Because*) with search, live preview modals, and one-click template selection.
- **Interactive Card Creator (`/create`)**:
  - Customize recipient, sender, title, message, handwritten signature, and postscript note.
  - Switch templates, pick solid colors (`react-colorful`), gradients, decorative themes, patterns, fonts, text colors, accent/envelope colors, and 4 card layouts (*Centered, Classic Frame, Editorial, Polaroid*).
  - Add & remove SVG stickers (*Hearts, Stars, Flowers, Balloons, Butterflies, Sparkles, Confetti, Cute Ribbon*).
  - Toggle animations (*Floating elements, Sparkle effects, Falling petals, Confetti, Glowing aura, Fade-in text, Typewriter message, Parallax tilt*) and choose an envelope opening style.
  - Select ambient background music (Web Audio synthesizer with Play/Mute toggle), upload a personal photo, and attach a 3-photo memory strip.
  - Real-time live preview + instant shareable URL generation.
- **Animated Card Viewer (`/card/[slug]`)**:
  - Sealed animated envelope with recipient & sender preview and interactive `"Open Your Card"` reveal.
  - Smooth flap opening, card rise, confetti burst, ambient music toggle, and interactive card effects.
  - High-resolution **Download as Image (PNG)** exporting only the greeting card design.
  - Native **Share Card** / copy link and direct **Create Your Own Card** CTA.
- **Google Sheets Database + Automatic Mock Fallback**:
  - Server-side Google Sheets integration via Service Account JWT authentication.
  - Automatically falls back to a pre-seeded in-memory mock database when credentials are not yet configured, so you can run and preview locally right away (try `/card/happy-birthday-maya-demo`).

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

```
id | slug | sender_name | recipient_name | title | message | signature | template_id | theme | background | text_color | font_family | decorations_json | animation_settings_json | image_url | music_url | created_at | updated_at | view_count | status
```

#### Sheet 2: `Templates` (Columns `A1:G1`)

```
template_id | template_name | category | thumbnail_url | theme | configuration_json | is_active
```
*(Optional: if left empty, the app automatically serves the built-in 10 handcrafted templates from `src/data/templates.ts`.)*

#### Sheet 3: `Analytics` (Columns `A1:E1`)

```
event_id | card_id | slug | event_type | created_at
```

### 2. Create a Google Service Account

1. Go to the [Google Cloud Console](https://console.cloud.google.com/).
2. Create or select a project and enable the **Google Sheets API**.
3. Navigate to **IAM & Admin → Service Accounts** and click **Create Service Account**.
4. Open the created service account → **Keys** tab → **Add Key → Create new key (JSON)**.
5. From the downloaded JSON file, copy:
   - `client_email` → `GOOGLE_SERVICE_ACCOUNT_EMAIL`
   - `private_key` → `GOOGLE_PRIVATE_KEY`
6. Open your Google Spreadsheet, click **Share**, and invite the `client_email` as an **Editor**.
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

> **Security Note:** All Google Sheets API calls happen strictly on the server inside Next.js API routes and Server Components. Service account credentials are never exposed to the browser.

---

## Deploying to Vercel

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Import the repository in the [Vercel Dashboard](https://vercel.com/new).
3. Under **Environment Variables**, add:
   - `GOOGLE_SERVICE_ACCOUNT_EMAIL`
   - `GOOGLE_PRIVATE_KEY` (paste the full key including `-----BEGIN PRIVATE KEY-----` and `-----END PRIVATE KEY-----`, keeping `\n` line breaks)
   - `GOOGLE_SHEET_ID`
   - `NEXT_PUBLIC_SITE_URL` (e.g., `https://your-app.vercel.app`)
4. Click **Deploy**. No separate backend server or external database is required.

---

## Project Structure

```text
src/
  app/
    page.tsx                 # Landing page
    create/page.tsx          # Interactive card creator
    gallery/page.tsx         # Filterable template gallery
    card/[slug]/page.tsx     # Animated envelope & card viewer
    api/cards/route.ts       # Create & list cards (rate-limited, validated)
    api/cards/[slug]/route.ts# Fetch card & log analytics
  components/
    layout/                  # Navbar, Footer
    landing/                 # LandingShowcase
    card-creator/            # CardCreatorStudio, image compression
    card-viewer/             # EnvelopeOpeningExperience, GreetingCardCanvas
    gallery/                 # GalleryClient
    animations/              # DecorationSvg, CardAmbientEffects, TypewriterText
  lib/
    google-sheets.ts         # Google Sheets API adapter with short TTL cache
    database.ts              # Swappable DB service layer (Sheets + Mock)
    slug.ts                  # URL-safe unique slug & ID generator
    export-image.ts          # High-res PNG card export via html-to-image
    validation.ts            # Zod schemas, sanitization, rate limiting
    music.ts                 # Web Audio gentle ambient melody player
    card-utils.ts            # Template/draft/background helpers
  types/
    card.ts
    template.ts
  data/
    templates.ts             # 10 handcrafted templates across all categories
```

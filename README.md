# Huurbaken — Direct Residential Property Acquisition

Huurbaken is a bilingual (Dutch/English) web platform for a fictional German property investment company that directly purchases rented apartments, multi-family buildings, and residential investment properties from private landlords and owners.

> **Concept Notice:** Huurbaken is a fictional brand created for the Marstark Senior Web Developer — AI-Native Builder Challenge. No real company registrations, office addresses, transaction statistics, or commercial services are operated.

---

## 1. Brand Positioning & Design Direction

- **Positioning:** Calm, financially reliable, transparent, and personal. Built to feel like an established European real estate acquisition firm rather than a consumer listing portal or generic SaaS template.
- **Editorial Layout:** Generous whitespace, hairline borders (`1px`), crisp architectural proportions (`rounded-sm`), and high-contrast serif/sans typography.

### Color Palette

| Role | Name | HEX |
| --- | --- | --- |
| Primary Background | Warm Ivory | `#F7F5F0` |
| Secondary Surface | Muted Sand | `#EAE5DC` |
| Elevated Card Surface | Pure White | `#FFFFFF` |
| Primary Brand / Dark | Deep Forest Green | `#142921` |
| Dark Hover Accent | Forest Accent | `#1E3B30` |
| Architectural Highlight | Warm Brass | `#9A7B4F` |
| Brass on Dark | Light Brass | `#C4A476` |
| Primary Text | Charcoal | `#1E2220` |
| Secondary Text | Slate Olive | `#525A55` |
| Divider / Border | Hairline Stone | `#DED8CE` |

### Typography

- **Display / Headings:** `Playfair Display` (self-hosted via `@fontsource/playfair-display`)
- **Body / UI:** `DM Sans` (self-hosted via `@fontsource/dm-sans`)

### Logo & Favicon Assets

- `public/logo.svg` — Primary dark forest green architectural gable/beacon mark and wordmark.
- `public/logo-light.svg` — Light ivory/brass variant for dark forest green surfaces (footer).
- `public/favicon.svg` — Standalone square SVG icon configured in `app/layout.tsx`.

---

## 2. Technology Stack

- **Framework:** Next.js 16 (App Router) + TypeScript
- **Styling:** Tailwind CSS v4
- **Internationalization:** `next-intl` (Dutch default `/nl`, English `/en`)
- **Forms & Validation:** React Hook Form + `@hookform/resolvers` + Zod
- **Database & ODM:** MongoDB Atlas + Mongoose (Node.js runtime)
- **Icons & Motion:** Lucide React + Framer Motion (`reducedMotion="user"`)
- **Deployment Target:** Vercel

---

## 3. Language Routing

Dutch (`nl`) is the default language. Root `/` redirects to `/nl`. Switching languages preserves the equivalent localized page:

| Page | Dutch Route | English Route |
| --- | --- | --- |
| Home | `/nl` | `/en` |
| How It Works | `/nl/werkwijze` | `/en/how-it-works` |
| For Property Owners | `/nl/voor-eigenaren` | `/en/property-owners` |
| About Us | `/nl/over-ons` | `/en/about` |
| FAQ | `/nl/faq` | `/en/faq` |
| Contact & Inquiry | `/nl/contact` | `/en/contact` |
| Privacy Policy | `/nl/privacy` | `/en/privacy` |
| Legal Notice / Impressum | `/nl/impressum` | `/en/legal-notice` |

---

## 4. Project Architecture

```text
app/
  api/leads/route.ts          # POST /api/leads (Node.js runtime, Zod + Mongoose)
  [locale]/                   # Localized App Router pages
    layout.tsx
    page.tsx                  # 11-section homepage
    how-it-works/page.tsx
    property-owners/page.tsx
    about/page.tsx
    faq/page.tsx
    contact/page.tsx
    privacy/page.tsx
    legal/page.tsx
  layout.tsx                  # Root HTML, Google Fonts, favicon
  page.tsx                    # Redirects / -> /nl
  sitemap.ts                  # Multilingual sitemap with hreflang alternates
  robots.ts                   # Robots configuration
components/                   # Reusable UI, Header, Footer, Form, Accordion, Motion
i18n/                         # next-intl routing, navigation, request config
lib/
  mongodb.ts                  # Cached Mongoose connection utility
  metadata.ts                 # Canonical + hreflang + Open Graph helpers
  validations/lead.ts         # Shared Zod schemas (client & server)
messages/
  nl.json                     # Dutch dictionary
  en.json                     # English dictionary
models/
  Lead.ts                     # Mongoose Lead schema & indexes
public/
  images/                     # Local architectural photography
  logo.svg
  logo-light.svg
  favicon.svg
proxy.ts                      # Next.js 16 i18n routing proxy
```

---

## 5. MongoDB Atlas & Mongoose Setup

### Environment Variables

Create a `.env.local` file based on `.env.example`:

```env
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster-url>/?retryWrites=true&w=majority&appName=Huurbaken
MONGODB_DB_NAME=huurbaken
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

> Never expose `MONGODB_URI` or `MONGODB_DB_NAME` via `NEXT_PUBLIC_*` variables.

### Creating a MongoDB Atlas Cluster

1. Sign in to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) and create a free or dedicated cluster.
2. Under **Database Access**, create a database user with `readWrite` privileges on the `huurbaken` database.
3. Under **Network Access**, allow your local IP for development and `0.0.0.0/0` (or Vercel's IP ranges) for serverless deployment.
4. Click **Connect -> Drivers**, copy the connection string, and set it as `MONGODB_URI`.

### Mongoose `Lead` Schema (`models/Lead.ts`)

- `fullName` (`String`, required)
- `email` (`String`, required, lowercase)
- `phone` (`String`, required)
- `propertyAddress` (`String`, required)
- `postalCode` (`String`, required)
- `city` (`String`, required)
- `propertyType` (`"rented_apartment" | "multi_family" | "residential_investment" | "other"`, required)
- `residentialUnits` (`Number`, required, min `1`)
- `occupancyStatus` (`"fully_rented" | "partially_rented" | "vacant_or_mixed"`, required)
- `message` (`String`, optional)
- `privacyConsent` (`Boolean`, required, must be `true`)
- `locale` (`"nl" | "en"`, default `"nl"`)
- `status` (`"new" | "reviewed" | "contacted" | "archived"`, default `"new"`)
- `timestamps: true` (`createdAt`, `updatedAt`)
- Indexes on `createdAt`, `email`, and `status`.

### API Endpoint: `POST /api/leads`

- **Runtime:** Node.js (`export const runtime = "nodejs"`).
- **Validation:** Validates JSON body against `leadServerSchema` (Zod) and checks a hidden honeypot field.
- **Rate Limiting:** In-memory sliding window (5 submissions per 15 minutes per IP).
- **Responses:**
  - `201 Created`: `{ ok: true, id: "<mongo_id>" }` (only after confirmed DB insertion)
  - `400 Bad Request`: Validation error or invalid JSON
  - `429 Too Many Requests`: Rate limit exceeded
  - `503 Service Unavailable`: `MONGODB_URI` not configured (`DB_NOT_CONFIGURED`)
  - `500 Internal Server Error`: Safe generic error without credential leakage

---

## 6. Local Development

```bash
npm install
cp .env.example .env.local
# Add your MONGODB_URI in .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) (redirects to `/nl`).

### Production Build Check

```bash
npm run build
npm run start
```

---

## 7. Vercel Deployment

1. Push this repository to GitHub.
2. Import the repository into [Vercel](https://vercel.com).
3. Add environment variables in **Project Settings -> Environment Variables**:
   - `MONGODB_URI`
   - `MONGODB_DB_NAME` (`huurbaken`)
   - `NEXT_PUBLIC_SITE_URL` (your production `https://` URL)
4. Deploy. Vercel automatically uses the Node.js runtime for `app/api/leads/route.ts`.

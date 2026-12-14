# Businer — Corporate Legal Consultants

Official website for **Businer**, a corporate legal consultancy advising businesses on
international M&A, corporate retainers and cross-border corporate matters.

The site is an editorial, photography-led marketing website built as a production-ready
Next.js application. It is a public marketing site only — no client portal, CMS or
case-management data is included.

---

## Project overview

- Seven public pages covering the firm, its three practice areas, its transaction
  approach and a contact enquiry flow.
- Static-first rendering: every content page is prerendered; only the enquiry API
  is dynamic.
- No analytics, tracking pixels or third-party marketing scripts are bundled.
- The enquiry form never reports success unless delivery actually succeeds.

---

## Technology stack

| Layer      | Choice                                      |
| ---------- | ------------------------------------------- |
| Framework  | Next.js 16.5.1 (App Router, Turbopack)      |
| UI         | React 19.3.1, React DOM 19.3.1              |
| Language   | TypeScript 5.9.3                            |
| Styling    | Tailwind CSS 4.3.5 (`@tailwindcss/postcss`) |
| Motion     | GSAP 3.15.1 (dynamically imported)          |
| Fonts      | `next/font` — Manrope + Inter               |
| Linting    | ESLint 9.39.5 + `eslint-config-next`        |
| Runtime    | Node.js (route handler uses the Node runtime) |

No UI kit, icon library or state-management library is used. Imagery is served
locally from `public/`.

---

## Website features

- **Photographic architectural hero** with a layered foreground façade, responsive
  legibility veil and scroll-linked GSAP parallax (media, foreground, copy and veil move
  independently). One optimized photograph is used for the initial poster, loaded hero,
  mobile, reduced-motion and no-JS states; the previous live Three.js hero and SVG
  panels have been removed. Redesign evidence is in `docs/redesign/`.
- **Scroll reveal system** (`Reveal` + IntersectionObserver controller) with multiple
  variants and a scroll-position safety scan so content is never left invisible.
- **Service cards** with a pointer-driven perspective tilt (disabled for touch and
  reduced-motion users).
- **Transaction journey** with a scroll-linked, five-stage progress experience: sticky
  desktop progress panel, compact mobile bar and clickable stage navigation.
- **Responsive navigation** with an accessible Services dropdown (hover, click, keyboard,
  Escape, outside click), active states and a full-screen mobile menu with scroll lock.
- **Accessibility**: skip link, semantic landmarks, visible focus states, `prefers-reduced-motion`
  handling, and content that is fully readable without JavaScript.
- **Enquiry form** with client and server validation, honeypot, origin checks, payload
  caps and rate limiting (see below).
- **SEO**: per-page metadata, canonical URLs, JSON-LD `LegalService` schema, sitemap,
  robots, a generated Open Graph image and favicons derived from the official logo.
- **Security headers** configured in `next.config.mjs` (`X-Content-Type-Options`,
  `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, HSTS) and `no-store`
  caching for `/api/*`.

---

## Seven-page route structure

| # | Route                                    | Page                     |
| - | ---------------------------------------- | ------------------------ |
| 1 | `/`                                      | Home                     |
| 2 | `/about`                                 | About                    |
| 3 | `/services/international-ma`             | International M&A        |
| 4 | `/services/corporate-retainers`          | Corporate Retainers      |
| 5 | `/services/other-corporate-services`     | Other Corporate Services |
| 6 | `/approach`                              | Our Approach             |
| 7 | `/contact`                               | Contact                  |

Supporting, non-page routes and assets: `POST /api/enquiry`, `/sitemap.xml`,
`/robots.txt`, `/opengraph-image`, `/icon.png`, `/apple-icon.png` and a styled 404.

---

## Installation

Requires Node.js 20+ and npm.

```bash
npm install
```

## Local development

```bash
cp .env.example .env.local   # Windows: Copy-Item .env.example .env.local
npm run dev                  # http://localhost:3000
```

Environment values are optional for viewing the site; unset values render explicit
"not configured" states rather than placeholder contact details.

## Production build

```bash
npm run build
npm run start
```

Quality checks:

```bash
npm run typecheck   # tsc --noEmit
npm run lint        # eslint .
npm run build       # next build
```

---

## Environment variables

Copy `.env.example` to `.env.local` (or set the values in your hosting provider).
Never commit real values.

| Variable                    | Public | Required | Purpose                                                        |
| --------------------------- | ------ | -------- | -------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`      | Yes    | Yes      | Canonical origin used by metadata, sitemap, robots and JSON-LD |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Yes    | No       | Public contact email address                                   |
| `NEXT_PUBLIC_CONTACT_PHONE` | Yes    | No       | Public contact phone number                                    |
| `RESEND_API_KEY`            | No     | Option A | Resend API key (enquiry delivery)                              |
| `ENQUIRY_TO_EMAIL`          | No     | Option A | Recipient address for enquiries                                |
| `ENQUIRY_FROM_EMAIL`        | No     | No       | Verified sender; defaults to the Resend onboarding address     |
| `ENQUIRY_WEBHOOK_URL`       | No     | Option B | Webhook/CRM endpoint that accepts a JSON POST                  |
| `ENQUIRY_WEBHOOK_SECRET`    | No     | No       | Sent as the `x-businer-secret` header to the webhook           |

`.env.example` contains placeholders only. `.env`, `.env.local` and other `.env*.local`
files are git-ignored.

---

## Enquiry API configuration

`POST /api/enquiry` validates the submission on the server and delivers it through
**one** of two transports:

1. **Resend** — used when both `RESEND_API_KEY` and `ENQUIRY_TO_EMAIL` are set.
2. **Webhook/CRM** — used when `ENQUIRY_WEBHOOK_URL` is set.

If neither is configured the API returns `503` with `code: "not_configured"`, and the UI
shows a neutral "Online enquiries are temporarily unavailable" notice. The public
direct-contact card is omitted until contact details are configured. No false success
is ever reported.

Response codes:

| Status | Meaning                                                        |
| ------ | -------------------------------------------------------------- |
| `200`  | Enquiry delivered                                              |
| `400`  | Validation error, malformed body or honeypot trigger           |
| `403`  | Cross-origin browser submission rejected                       |
| `413`  | Payload larger than 16 KB                                      |
| `429`  | Rate limited (8 requests / 10 minutes per client) — `Retry-After` |
| `502`  | Upstream delivery provider returned an error                   |
| `503`  | No delivery transport configured                               |

Additional protections: server-side field validation, field-length caps, CR/LF stripping
before the subject line, and no logging of enquiry content.

---

## Deployment requirements

- A Node.js host capable of running `next build` / `next start` (or an equivalent
  Next.js-compatible platform). The enquiry route requires a server runtime; a purely
  static export is not sufficient unless enquiries are disabled.
- Set `NEXT_PUBLIC_SITE_URL` to the canonical production origin.
- Configure one enquiry transport (`RESEND_API_KEY` + `ENQUIRY_TO_EMAIL`, or
  `ENQUIRY_WEBHOOK_URL`).
- Set public contact details (`NEXT_PUBLIC_CONTACT_EMAIL`, `NEXT_PUBLIC_CONTACT_PHONE`).
- Review and confirm the Bar Council disclaimer and legal copy with counsel.
- The included rate limiter is in-memory and per-process. For multi-instance or
  serverless hosting, back it with a shared store (e.g. Redis) so limits apply globally.

This repository does **not** include DNS, hosting or deployment configuration.

---

## Project structure

```
src/
  app/
    layout.tsx                              # fonts, metadata, header/footer, skip link
    page.tsx                                # Home
    about/page.tsx
    services/international-ma/page.tsx
    services/corporate-retainers/page.tsx
    services/other-corporate-services/page.tsx
    approach/page.tsx
    contact/page.tsx
    api/enquiry/route.ts                    # server-side validation + delivery
    sitemap.ts, robots.ts
    opengraph-image.tsx, icon.png, apple-icon.png
    not-found.tsx
    globals.css                             # design tokens, base styles, motion primitives
  components/
    brand/                                  # Logo
    contact/                                # EnquiryForm
    hero/                                   # Hero (scroll-linked architectural hero)
    home/                                   # Corridors, JourneyPreview, WhyBusiner
    journey/                                # TransactionJourney, JourneySteps, StageVisual
    layout/                                 # SiteHeader, SiteFooter
    motion/                                 # Reveal
    services/                               # ServiceCard
    seo/                                    # JsonLd
    ui/                                     # Button, PageHero, SectionHeading, ScopeList, etc.
  config/                                   # site, navigation, offices, enquiry
  content/                                  # corridors, practice areas, values, journey, imagery
  lib/                                      # utils, hooks, validation, reveal controller, rate limit
public/
  brand/                                    # logo-original.png, logo.png
  images/                                   # architectural photography
```

---

## Assets and credits

The Businer logo is included in `public/brand/` (`logo-original.png` is the supplied
master; `logo.png` is the same artwork with transparent margins trimmed) and is used in
the header, footer, favicons and Open Graph image.

Architectural photography is CC0-licensed. Per-image credits, source URLs and output
sizes are recorded in `src/content/architecture.ts`, in the footer's "Photography
credits" disclosure, and in `docs/redesign/README.md`. All images are self-hosted in
`public/images/` and served through `next/image`; no external runtime image dependency
is used.

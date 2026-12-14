# Businer — Premium Architectural Redesign

Implemented and verified locally. No commit, push or deployment was performed by this implementation session.

## 1. Before / after

| Pair | Before | After |
| --- | --- | --- |
| Home hero | `before/desktop-home-hero.png` | `after/desktop-home-hero.png` |
| Hero exit | `before/desktop-home-scroll.png` | `after/desktop-home-scroll.png` |
| Practice cards | `before/desktop-practice.png` | `after/desktop-practice.png` |
| About hero | `before/desktop-about.png` | `after/desktop-about.png` |
| M&A hero | `before/desktop-ma.png` | `after/desktop-ma.png` |
| M&A CTA band | `before/desktop-ma-full.png` | `after/desktop-ma-full.png` |
| Footer / config | `before/desktop-footer.png` | `after/desktop-footer.png` |
| Mobile hero | `before/mobile-home-hero.png` | `after/mobile-home-hero.png` |
| Mobile contact | `before/mobile-contact.png` | `after/mobile-contact.png` |

Additional after screenshots include all seven pages at 1440 and the key mobile
states, plus full-page captures (`*-full.png`) and section captures for the
journey, “Why Businer”, the About secondary panel and cross-practice list.

Scroll recordings:

- `videos/home-desktop.webm` — 1440 × 900, ~11.9 s, load → footer
- `videos/home-mobile.webm` — 390 × 844, ~11.4 s, load → footer

Full-page captures use forced reveal states so the static images show all sections;
the live page reveals on scroll. The recordings show the real scroll behaviour.

## 2. Architectural system

The runtime Three.js scene, the flat SVG tower and the composition crossfade have
been removed. The site is now image-first:

- One photograph is the initial poster, the loaded hero, the mobile hero, the
  reduced-motion hero and the no-JS hero. There is no fallback-to-hero composition
  switch.
- The hero is full-bleed, low-angle, reflective glass and steel, with a responsive
  white legibility veil. Typography stays on the opaque side of the veil.
- A foreground facade layer adds independent parallax depth; the atmospheric veil,
  copy and photograph each move at different rates.
- Inner pages use distinct 4:5 photographic panels and crops from a coherent,
  uniformly graded collection. Approach and Contact remain typographic where imagery
  adds no value.
- A wide, text-free facade strip at the top of the practice section carries the same
  architectural photograph into the practice-area entrance, so the architecture
  remains visible as that section enters.
- All photographs are self-hosted and served through `next/image`
  (responsive WebP/AVIF). No external runtime image dependency is used.

Grading: all assets were cropped and processed with a single restrained cool-navy
treatment (desaturation, cool channel mix, contrast, subtle navy overlay) so the
photographs read as one editorial collection.

## 3. Asset list and licensing

All final assets are **CC0 1.0** and were verified through structured license
metadata on their source pages. They are commercial-use safe; attribution is not
required, but credits are provided in the footer and below.

| File | Placement | Source / creator | License | Output |
| --- | --- | --- | --- | --- |
| `hero-architecture.jpg` | Home hero, poster, mobile, reduced-motion, no-JS, practice-section facade strip | Wikimedia Commons — “Modern Skyscrapers (or Buildings) made with glass”, Michael Gaida | CC0 1.0 | 2400 × 1500 |
| `hero-detail.jpg` | Hero foreground parallax layer | Same Wikimedia source | CC0 1.0 | 1200 × 1500 |
| `about-architecture.jpg` | About page hero panel | WordPress Photos — “A photograph depicting a cluster of modern high-rise buildings…”, Yam B Chhetri | CC0 1.0 | 1200 × 1500 |
| `about-detail.jpg` | About “Senior attention” panel | WordPress Photos — “A low-angle view of two modern skyscrapers…”, Rakesh Lawaju (Racase) | CC0 1.0 | 1200 × 1500 |
| `ma-architecture.jpg` | International M&A hero panel | Same WordPress Photos source (Rakesh Lawaju) | CC0 1.0 | 1024 × 1280 |
| `retainers-architecture.jpg` | Corporate Retainers hero panel | Crop of the Wikimedia source | CC0 1.0 | 1200 × 1500 |
| `other-architecture.jpg` | Other Corporate Services hero panel | Crop of the Wikimedia source | CC0 1.0 | 1200 × 1500 |

Sources:

- Wikimedia Commons: <https://commons.wikimedia.org/w/index.php?curid=106697792>
  (original credit: Pixabay / Michael Gaida; license metadata: CC0 1.0).
- WordPress Photos: <https://wordpress.org/photos/photo/221681c83e/> (Yam B Chhetri,
  CC0 1.0).
- WordPress Photos: <https://wordpress.org/photos/photo/1516849a67/> (Rakesh Lawaju
  (Racase), CC0 1.0).

Rawpixel and StockSnap shortlist candidates were discarded: their license pages
blocked automated verification (HTTP 403), so they were not used. No unverified
stock imagery is present.

The photographs are generic architectural photography: they are not presented as
Businer offices, projects or clients, and no building/location claims are made.
Alt text is descriptive only.

If the firm requires exclusive or bespoke architectural photography, commission a
shoot and replace the CC0 set. The current set is licensing-safe but generic.

## 4. Animation implementation

- **Load:** restrained CSS text stagger (`hero-rise`) and a CSS image entrance
  (`hero-image-in`, opacity/scale). Both work without JavaScript and are disabled
  under `prefers-reduced-motion`.
- **Scroll:** GSAP + ScrollTrigger, dynamically imported, `scrub: 0.65`, no pin:
  - photograph: scale `1 → 1.12`, `yPercent 0 → 4.5`
  - foreground facade: scale `1 → 1.16`, `yPercent 0 → -7`
  - copy: `yPercent 0 → -12`; opacity fades to `0.12` on desktop only. On mobile the
    copy stays solid as it scrolls out, so the CTA controls never turn translucent.
  - scroll veil: white overlay opacity `0 → 0.62`; the photograph itself stays
    opaque and the next section blends in via the white gradient. No pale void.
- **Reduced motion:** GSAP is not initialised; CSS animation is disabled by the
  global reduced-motion rule. The same image and full copy remain visible.
- **No JavaScript:** server-rendered image and copy are visible; there is no
  fallback/loaded composition change.
- **Practice transition:** the wide facade strip at the top of the practice section
  is a distinct crop of the same hero asset. It is decorative (`alt=""`,
  `aria-hidden`) and lazy-loaded below the fold.

Three.js was removed from `package.json` and its components deleted. GSAP remains
the only animation runtime and is dynamically imported.

## 5. Verification results

- `npm run typecheck` — clean.
- `npm run lint` — clean.
- `npm run build` — clean production build.
- All seven routes return `200` at 1440 and 390.
- Axe (WCAG 2.0/2.1 A/AA) — **0 violations** on all seven pages at desktop and mobile.
- **0** console/page errors; **0** horizontal overflow.
- Reduced-motion and no-JS hero states verified: same image, readable copy, no pop.
- Lab performance on local `next start` (headless Chromium; not field data):
  - LCP ≈ **188 ms** desktop / **132 ms** mobile
  - CLS **0**
  - JS transfer ≈ **212 KB** desktop / **206 KB** mobile
  - Home hero image transfer ≈ **133 KB** desktop / **21 KB** mobile (responsive derivative)
  - Mobile does not fetch the decorative foreground layer.
  - Enquiry-form test: neutral “temporarily unavailable” message, no developer/configuration
    text in the UI, and no false success. The expected 503 network entry appears only
    when submitting until a delivery transport is configured.
- Raw QA JSON: `docs/redesign/qa-results.json`.

## 6. Remaining production blockers

1. **Contact details and enquiry delivery are not configured.** The public email and
   phone are hidden and the direct-contact card is omitted. The form returns `503`
   with the neutral “Online enquiries are temporarily unavailable” notice. Set
   `NEXT_PUBLIC_CONTACT_EMAIL`, `NEXT_PUBLIC_CONTACT_PHONE` and one enquiry transport
   (`RESEND_API_KEY` + `ENQUIRY_TO_EMAIL`, or `ENQUIRY_WEBHOOK_URL`) before launch.
2. **Office street addresses are unverified and are not published.** The site shows
   “Address details available on request.” Confirm the addresses (or keep the current
   wording) before launch.
3. **Legal copy and the Bar Council disclaimer** should be reviewed by counsel in the
   jurisdiction of operation.
4. **Rate limiting is in-memory and per-process.** Use a shared store for
   multi-instance or serverless deployment.
5. **Photography is CC0 stock, not bespoke.** Replace with commissioned photography if
   the firm requires exclusive imagery.
6. The generated Open Graph image remains typographic; adding photography there is
   optional.

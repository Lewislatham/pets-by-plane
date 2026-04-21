# Pets By Plane — Design System

A design system distilled from the **Country Profile** Figma file (`Country Profile pagers.fig`, page `Page-2`, frame `/Country-Profile`). Pets By Plane is a UK-based premium international pet-relocation service: they fly dogs, cats and other pets to ~150 destinations with door-to-door handling, customs paperwork, IATA-approved crates and on-the-ground partner agents.

Their brand sits at the intersection of **handcraft** and **operational seriousness**: warm cream paper, hand-drawn illustrations, scribbled accent type — but above it all, hard numbers (5,000+ pets flown, regulated import partners, 4.9★ on Trustindex). It looks like a kind, expert friend, not a logistics company.

## Sources

| Source | Where |
| --- | --- |
| Figma file | `Country Profile pagers.fig` (mounted as a virtual filesystem in this project) |
| Reference frame | `/Page-2/Country-Profile` (`index.jsx`, ~71KB of layout pseudocode) |
| Other top-level frames | `FlightsAirlines/`, `Frame57/`, `Frame62/`, `Frame101/`, `TheWorryThatYourPet/` |
| Public site | `petsbyplane.com` |

The Figma frame is for an **individual country page** (e.g. "Pets By Plane → USA"). It contains: header nav, hero, regulated-import requirements, airline list, "the worry that your pet" pull-quote, customer testimonials, FAQ accordion, footer. Most of the system below was reverse-engineered from there.

---

## Index

| File | What's in it |
| --- | --- |
| `colors_and_type.css` | All design tokens — colors, fonts, type scale, radii, shadows, spacing |
| `fonts/` | Webfonts (Satoshi, Bricolage Grotesque, Caveat — see *Caveats* below) |
| `assets/images/` | Logos, hero illustrations, photos, badges |
| `assets/icons/` | Brand SVG icons (process steps, star) |
| `preview/` | Cards for the Design System tab (colors, type, components, brand) |
| `preview/globe.html` | Interactive sketched 3D journey globe (drop into UI kit homepage) |
| `ui_kits/website/` | High-fidelity website recreation — homepage, country page, FAQ, etc. |
| `SKILL.md` | Cross-compatible Claude Skill manifest |

---

## Content fundamentals

Pets By Plane writes like a **calm expert friend** who knows exactly what they're doing. Voice highlights:

- **You-driven, not we-driven.** Every section is framed around the customer's worry: *"The worry that your pet won't be looked after — gone."* They earn the right to talk about themselves only after acknowledging the customer's anxiety.
- **Sentence case, never SCREAMING.** Headlines and buttons are sentence-cased: *"Premium pet travel"*, *"Get a quote"*, *"See all destinations"*. UPPERCASE is reserved for tiny eyebrow labels with wide letter-spacing.
- **Concrete numbers > adjectives.** *"5,000+ pets flown"*, *"150+ destinations"*, *"4.9 ★ on Trustindex"*. Numbers anchor the warmth so it doesn't read as fluff.
- **Real names, real pets.** Testimonials use first names + pet names + a specific destination ("Mia and her cat to Tokyo"). No anonymous quotes.
- **British English.** *"Realised"*, *"organised"*, *"travelling"*. Pricing in £.
- **Light hand-drawn humour, never jokes.** A Caveat-font scribble next to a serious headline ("with care 💛" written in pen) carries the warmth so the headline can stay clean.
- **No emoji in product chrome**, only sparingly in marketing copy and never as functional icons.
- **Action verbs in CTAs.** "Get a quote", "See destinations", "Talk to a vet", "Book a call". Never "Learn more" or "Submit".
- **Plain-language process.** The 4-step process is named in everyday verbs: *Quote → Plan → Fly → Arrive*. No jargon like "consignment" or "manifest" in customer-facing text.

Example headline pattern:
> **Premium pet travel** *to the USA*
> Door-to-door, paperwork-handled, IATA-approved. We've safely flown 5,000+ pets — yours is next.

Example testimonial pattern:
> *"Mia met us at the airport in Tokyo with our cat in her arms. We cried."* — George & Marlowe (London → Tokyo)

---

## Visual foundations

### Colors
Two palettes layered:

1. **Surface neutrals** — warm paper. Cream `#F1EFE8` is the page; ink-brown `#3F2E20` is the type. Avoid pure white except inside cards. Avoid pure black entirely; use `#181817` for the deepest type.
2. **Brand accents** — **yellow `#F5CE7C`** for the primary action (buttons, FAQ pills, highlights), **orange `#E65334`** for the wordmark and process-line accents, and three illustration backers — **peach** (dogs), **mint** (hero scenes), **periwinkle** (cats / status header). Illustration backers are *only* used as a soft circle/rounded square behind a hand-drawn pet — never as flat brand fills.

### Type
- **Display**: Bricolage Grotesque (substituting Youth Trial — see *Caveats*). Big, tight (`-0.01em`), `line-height: 1`, weight 700.
- **Body**: Satoshi 500/700, 22–24 px, `line-height: 1.4`. The Figma uses `100%` line-height on display — but for any multi-line body you must add air or it crashes.
- **Accent**: Caveat (handwritten) for one short scribbled phrase per section. Always tilted ~`-2°` to feel pinned-on rather than typeset.
- **Eyebrows**: 24px Satoshi 700, sentence case, `letter-spacing: 0.2em`. Acts as a section opener above every display headline.

### Layout & rhythm
- 1280px container, 80px gutters. Sections breathe — vertical padding is usually `80–120px`.
- 8-pt base, but the Figma overwhelmingly uses `16 / 24 / 32 / 60 / 80 / 120` between elements.
- Cards are generous: `20px` outer radius, `24–40px` inner padding.

### Backgrounds & textures
- Cream paper is the dominant surface. No gradients. No mesh blobs. No glassmorphism.
- Hand-drawn pet illustrations sit on a soft solid color circle (peach / mint / periwinkle) — the color is the texture.
- Process diagrams use a dashed orange connector line (`stroke-dasharray: 6 6`, `#F94321`) drawn between numbered step dots.
- Photos are warm, slightly grainy, mostly outdoors-or-airport — rendered at full bleed inside `12px` rounded clips.

### Borders, shadows, radii
- **Cards**: `20px` radius, no border, `0 1px 2px rgba(0,0,0,0.06)` for FAQ rows; `0 8px 24px -12px rgba(63,46,32,0.18)` for elevated cards (testimonials, ticker).
- **Buttons**: pill-shaped (`999px`), shadow `4px 6px 13px rgba(0,0,0,0.25)`. Lift `translateY(-1px)` on hover, settle on press.
- **Image clips**: `12px` radius for photos, `999px` for circular illustration backers.
- **Inputs**: `12px` radius, 1.5px solid `rgba(63,46,32,0.18)` border on cream surfaces.

### Hover & press states
- **Primary button** (yellow): `translateY(-1px)` on hover, slightly heavier shadow, settles back on `:active`. No color change.
- **Ghost / text link**: 1.5px underline that's already visible; on hover the offset increases to 6px.
- **Cards**: `transform: translateY(-2px)` + slightly stronger shadow on hover.
- **FAQ pill**: yellow background brightens by ~5% on hover; rotates the chevron 180° on open.

### Animation
- Easing: `cubic-bezier(.4,.0,.2,1)` for almost everything (Material standard easing).
- Durations: `150ms` for hover, `250ms` for accordion, `500ms` for ticker entry.
- The pet illustrations have a subtle 4s `transform: rotate(±1deg)` idle wobble on hero placements only.
- No bouncy spring physics. No scroll-jacking. No autoplay video.

### Transparency & blur
- `backdrop-filter: blur(4px)` is used **only** for the floating "drag to spin" hint on the globe and for sticky toolbars over scrolling content. Cards are always opaque.

---

## Iconography

Pets By Plane uses **two distinct icon registers**:

1. **Sketched / hand-drawn brand illustrations** (`assets/images/illustration-*.png`) — these are not icons in the UI sense; they're scene-setters that anchor sections. Always sit on a colored circle backer.
2. **Functional UI icons** — small, single-stroke line icons used in nav, accordions, form fields, footers. The Figma's 4 process icons (`agent`, `certificates`, `departure`, `partnerships`) are stored at `assets/icons/*-color.svg` — these are filled, single-color, ~80px square illustrations in brand orange/brown. For everything else (chevrons, arrows, search, social), the Figma uses a **single-stroke 1.5–2px line style with rounded caps and joins** — closest CDN match is **[Lucide](https://lucide.dev)** (`stroke-width: 1.75`, `stroke-linecap: round`).

> **Substitution flag**: Pets By Plane has no published custom icon font. Lucide is being used as a stand-in for generic UI icons (chevron, arrow, search, instagram, facebook). The brand-specific process icons (`agent`, `certificates`, `departure`, `partnerships`, `star`) are real assets exported from the Figma. Star ratings use `assets/icons/star.svg`.

**Emoji usage**: never in functional UI. Sparingly in marketing copy — most often a single 💛 next to a pet name, a 🐾 in a thank-you message. Treat as decoration; never as a meaning carrier.

**Unicode characters**: arrows (`→`) are used in CTAs and in the journey ticker between origin/destination. Em-dash (`—`) for breaks in copy. Multiplication sign (`×`) never used; use the word "by".

---

## Caveats & open questions

- **Youth Trial → Bricolage Grotesque** substitution: Youth Trial is the original display face from the Figma, and is not on Google Fonts or Fontshare. Bricolage Grotesque is a near-match in proportion and weight, but if you have the Youth Trial `.woff2`/`.ttf` files, drop them in `fonts/` and re-aim the `--pbp-font-display` token.
- The Pets By Plane wordmark is rasterized (`assets/images/logo-pets-by-plane-transparent.png`). An SVG would render sharper at all scales.
- All pet illustrations are PNGs; vector versions would compose better against arbitrary backgrounds.
- Color tokens for **error / warning / success** are not present in the Figma; semantic colors are inferred (greens for the "live" pulse on the journey ticker, etc).

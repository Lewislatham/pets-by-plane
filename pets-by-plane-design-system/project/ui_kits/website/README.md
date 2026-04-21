# Pets By Plane — Website UI kit

High-fidelity recreation of the Pets By Plane marketing site, rebuilt from
`Country Profile pagers.fig` → `/Page-2/Country-Profile`.

## Pages

| Page | Route (in-kit) | Covers |
| --- | --- | --- |
| Homepage | `home`     | Hero with interactive 3D journey globe · process · destinations · testimonials · FAQ |
| Country · USA | `country`  | Country-specific hero · import requirements · airlines · big pull-quote · testimonials · FAQ |
| FAQ | `faq` | Standalone FAQ index page |

A floating **page switcher** (bottom-right) toggles between them. The selected page is persisted in `localStorage`.

## Components

- `primitives.jsx` — `Icon`, `ButtonPrimary`, `ButtonGhost`, `ButtonDark`, `Eyebrow`, `Display`, `Scribble`
- `Layout.jsx` — `Header`, `ReviewsBar`, `Footer`
- `Sections.jsx` — `Process`, `Testimonials`, `FAQ`, `DestinationsGrid`
- `Hero.jsx` — homepage hero with embedded 3D globe + live journey ticker
- `CountryPage.jsx` — `CountryHero`, `Stat`, `Requirements`, `Airlines`, `BigQuote`
- `globe-mount.js` — `window.mountGlobe(canvas, wrap)` — reusable sketched 3D globe

## Notable recreations

- **Yellow FAQ accordion pills** match the `/Country-Profile` spec (rounded-8, ochre yellow, bold sentence-case question).
- **4-step process** with dashed orange connector line — the Figma's process diagram direct.
- **Testimonial cards** with pet-illustration avatars on tone backers.
- **Regulated-import requirements** 2×2 grid using the Figma's scene icons (`assets/icons/*-color.svg`).

## Caveats

- Destination flags use emoji. In production these should be proper SVG flag glyphs.
- Lucide UI icons are inlined; the brand scene icons are loaded from `assets/icons/`.
- Youth Trial font is substituted with Bricolage Grotesque (see project README).

---
name: pets-by-plane-design
description: Use this skill to generate well-branded interfaces and assets for Pets By Plane, either for production or throwaway prototypes/mocks/etc. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping.
user-invocable: true
---

Read the README.md file within this skill, and explore the other available files.

Key locations:
- `README.md` — brand voice, content fundamentals, visual foundations, iconography, caveats
- `colors_and_type.css` — all tokens (colors, fonts, type scale, radii, shadows, spacing)
- `assets/images/` — logos, illustrations, photos
- `assets/icons/` — brand scene icons + star
- `ui_kits/website/` — reusable JSX components (Header, Footer, Hero with 3D globe, Process, FAQ, Testimonials, DestinationsGrid, CountryHero, Requirements, Airlines, BigQuote)
- `preview/` — small reference cards per design concept
- `preview/globe.html` + `ui_kits/website/globe-mount.js` — drop-in sketched 3D journey globe

If creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy assets out and create static HTML files for the user to view. If working on production code, you can copy assets and read the rules here to become an expert in designing with this brand.

If the user invokes this skill without any other guidance, ask them what they want to build or design, ask some questions, and act as an expert designer who outputs HTML artifacts _or_ production code, depending on the need.

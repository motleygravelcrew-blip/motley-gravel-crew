# Motley Gravel Crew — Approved Design & Brand Style Guide

**Status:** Approved working standard  
**Version:** 1.0  
**Issued:** 2 December 2026  
**Applies to:** Website, editorial content, Facebook and social graphics, promotional artwork, route/event materials and future MGC digital assets  
**Brand line:** **ONE CREW. EVERY RIDE.**

This guide records the established Motley Gravel Crew identity. It is a preservation and consistency standard, not a rebrand. Existing live-site implementation and approved MGC artwork take precedence over generic design trends or an individual contributor's preferences.

## 1. Brand foundation

Motley Gravel Crew (MGC) is a Western Australian cycling community and independent cycling publication with local, Australian and international reach. The brand brings together riders, racing, routes, events, cycling intelligence, stories and community.

The identity should feel:

- **Energetic:** movement, racing, adventure and forward momentum.
- **Confident:** bold headlines, strong contrast and purposeful layouts.
- **Inclusive:** different bikes, disciplines, abilities and speeds belong.
- **Authentic:** real riders, real places, genuine crew history and credited photography.
- **Editorially credible:** clear hierarchy, readable copy, accurate information and restrained visual effects.

The organising idea is simple: **different bikes and different speeds — one crew.**

Approved recurring language:
- **ONE CREW. EVERY RIDE.** — primary brand line.
- **RIDE TOGETHER.** — community and group riding.
- **RIDE IT. SHARE IT.** — route-library and contribution messaging.
- Use “Motley Gravel Crew” on first reference in formal copy; “MGC” is acceptable thereafter.

## 2. Logo and brand assets

### Primary identity
Use the supplied MGC emblem/wordmark artwork as the source of truth. The recognisable device combines:
- MGC letterforms;
- a circular/arched mountain motif;
- a road or gravel-trail motif;
- a cyan → blue → purple colour transition;
- a deep near-black/navy field or transparent background, depending on the asset.

The website repository uses `assets/mgc-logo-transparent.png` for the emblem, header and footer identity, and `assets/mgc-favicon-48.png` plus `assets/mgc-apple-touch-icon.png` for small-format use. The website hero artwork is `assets/mgc-hero-banner.jpg`.

### Usage rules
- Prefer the original transparent logo on dark navy or near-black backgrounds.
- Use the supplied wide hero/banner artwork for wide promotional placements where appropriate.
- Keep the logo's original proportions; scale uniformly.
- Maintain clear space around the mark. As a practical minimum, leave clear space approximately equal to the height of the “M” around the emblem.
- Use the full-colour mark when the background provides sufficient contrast.
- For small icons, use the approved favicon/icon asset rather than shrinking a complex banner.
- Use a white or monochrome logo only if an approved asset exists; do not improvise recolours.

### Never
- Rebuild, redraw, stretch, skew, crop or distort the logo.
- Change the cyan/blue/purple sequence, add unapproved outlines or shadows, or substitute arbitrary gradients.
- Place the logo over busy photography without a quiet/contrasting area.
- Use low-resolution screenshots or compressed previews as master logo artwork.
- Add extra slogans to the logo itself.

## 3. Approved colour system

The core values below are taken from the live repository's `styles.css` and current editorial page implementation. Use the exact values rather than visually approximating them.

| Role | Name | HEX | Usage |
|---|---|---:|---|
| Primary background | MGC Midnight | `#070912` | Main dark website canvas |
| Deep background | Near Black | `#03050B` | Footer/topline and high-contrast areas |
| Dark panel | Navy Panel | `#101629` | Core cards and panels |
| Editorial panel | Deep Editorial Navy | `#101D35` | Story, news and editorial cards |
| Secondary panel | Slate Navy | `#172943` | Nested content panels |
| Primary accent | Electric Cyan | `#00D4F5` | Links, highlights, active states and gradient start |
| Cyan highlight | Bright Cyan | `#00E5FF` | Selected borders and emphasis where already used |
| Blue accent | Electric Blue | `#246BFF` | Gradient midpoint |
| Purple accent | MGC Purple | `#A000F5` | Gradient end and selective emphasis |
| Primary light text | Off White | `#F6F7FB` | Main text on dark backgrounds |
| Muted text | Blue Grey | `#A5AFC5` | Supporting text on dark backgrounds |
| Editorial canvas | Light Editorial | `#F5F7FB` | Light reading-page background |
| Editorial text | Ink | `#101828` | Main text on light editorial canvas |
| Editorial muted | Slate Text | `#475467` | Body copy on light editorial canvas |
| Borders | Fine Divider | `rgba(155,177,220,.17)` | Subtle separation on dark layouts |

### Signature gradient
Use the existing website gradient:

`linear-gradient(105deg, #00D4F5, #2478FF 52%, #A000F5)`

This cyan-to-blue-to-purple transition is a defining MGC signature. Apply it to short emphasis, key calls to action, selected logo elements and headline words. Do not turn every element into a gradient.

### Colour hierarchy
1. Midnight/navy provides the foundation.
2. Off-white carries the primary message.
3. Cyan is the primary interactive/highlight colour.
4. Blue and purple support the signature gradient.
5. Muted blue-grey supports secondary information.

Avoid introducing unrelated accent colours. Functional status colours may be used only where the information requires them (for example, confirmed/TBC calendar states), and must remain secondary to the MGC palette.

### Light editorial pages
Some long-form pages intentionally use a light `#F5F7FB` canvas while retaining the dark navy header/footer and deep navy content cards. This is an established reading treatment, not a licence to make the whole brand light. Keep the contrast pattern: light page background, dark navy cards, white headings, muted pale-blue copy and cyan highlights.

## 4. Typography

The live site loads:
- **Barlow Condensed** — display and condensed headline face; weights 500–900.
- **Inter** — body, navigation, labels, metadata and interface face; weights 400–800.

Fallbacks in the implementation include Arial/Impact/sans-serif. Preserve the named fonts where available.

| Element | Approved treatment |
|---|---|
| Hero/page/section headlines | Barlow Condensed, 800–900, tight line height, uppercase or strong title case |
| Card and feature headlines | Barlow Condensed, 700–900 |
| Body copy | Inter, 400–500, comfortable line height (normally 1.6–1.9) |
| Navigation and buttons | Inter, 800–900, uppercase, tracked lettering |
| Eyebrows/category labels | Inter, 800–900, uppercase, approximately 9–11px with generous tracking |
| Captions/supporting text | Inter, 400–500, muted colour, readable size |

### Type rules
- Use Barlow Condensed for impact and hierarchy, not for long paragraphs.
- Use Inter for sustained reading and functional information.
- Keep headlines concise and decisive.
- Use uppercase selectively for navigation, category labels, calls to action and display headings.
- Do not introduce decorative script fonts or unrelated typefaces.
- Do not reduce body text to fit a design; edit the copy or change the layout.

## 5. Layout, spacing and components

### Overall composition
- Strong, deliberate hierarchy: eyebrow/category → headline → short supporting copy → action.
- Align headings and content to a consistent left edge.
- Use generous section spacing and clear separation between content groups.
- Keep layouts responsive and mobile-first in their behaviour.
- Use grids for collections and two-column layouts for feature storytelling when space allows.
- On mobile, collapse multi-column layouts cleanly into a single column; avoid horizontal overflow.

### Panels and cards
Established components include dark navy gradient panels, thin blue-grey borders and restrained shadows. Common card radii in editorial components are approximately 12–16px. Use:
- dark navy surfaces against the dark or light page canvas;
- subtle borders rather than heavy outlines;
- restrained shadows;
- consistent internal padding;
- cyan hover/active borders;
- clear text contrast.

Do not add excessive glass effects, glowing borders, pill shapes or ornamental containers. The design should feel purposeful, not cluttered.

### Buttons and links
- Primary action: existing cyan → blue → purple gradient with white bold uppercase text.
- Secondary action: dark/navy fill with a fine cyan outline.
- Text links: cyan, bold, uppercase or concise descriptive labels; retain clear hover/focus feedback.
- Use action labels that describe the destination or task (“READ THE EDITION”, “VIEW ROUTE”, “SUBMIT A ROUTE”).
- Keep external-link indicators consistent (the site's ↗ treatment is established).

### Navigation
The site uses a dark sticky header, MGC identity at left, compact uppercase navigation, and social shortcuts. Mobile navigation collapses behind a menu control. New pages must use the shared header/footer and maintain consistent navigation labels and destinations.

## 6. Photography and imagery

Photography is central to MGC's authenticity. Prioritise genuine MGC riders, real events, real kit, landscapes, trails and community moments.

### Image treatment
- Use the highest-quality original supplied file available.
- Preserve natural detail, skin tones, kit colours and the actual scene.
- Crop only when necessary for the layout; choose a crop that preserves the rider, bike and meaningful context.
- Use `object-fit: contain` when the complete image or graphic must remain visible; use `cover` only when a deliberate crop is acceptable.
- Do not enlarge small thumbnails into hero images.
- Avoid aggressive sharpening, artificial HDR, heavy filters, fake motion effects or colour grading that changes the real MGC kit.
- Use captions and photographer credits where supplied/required. Do not invent credits or event details.

### Promotional graphics
The established wide MGC banner provides a strong visual reference: deep black/navy field, centred MGC identity and wordmark, bold white typography, cyan-lit rider/action on the left and purple-lit rider/action on the right, directional speed lines and gravel/terrain texture. Use this as a style reference, not as a template that must be copied literally every time.

For social posts:
- Lead with one clear message.
- Use a strong real photograph or the approved logo/banner as the visual anchor.
- Keep copy short enough to read on a phone.
- Use the MGC palette and typography.
- Maintain safe margins around all text and logos.
- Do not make website screenshots look different from the actual website.
- Do not add generic stock cycling imagery when genuine MGC imagery is available.

## 7. Editorial voice and writing standards

MGC communicates as a knowledgeable cycling crew: informed, direct, welcoming and grounded. It should sound like people who ride and understand the sport, without becoming cliquey or trying too hard.

### Voice
- **Clear:** say what happened and why it matters.
- **Credible:** distinguish confirmed facts, reports, expectations and opinion.
- **Accessible:** explain technical cycling terms where needed.
- **Inclusive:** welcome road, gravel, MTB, cyclocross, bikepacking and all levels of participation.
- **Enthusiastic, not breathless:** energy is welcome; hype and clickbait are not.

### Editorial standards already stated on the About page
- Link to original sources.
- Distinguish confirmed news from uncertainty.
- Avoid clickbait.
- Explain why developments matter.

### Writing conventions
- Use Australian English (for example, “organise”, “favourite”, “ kilometre”).
- Use “MGC” after the full name has been established.
- Prefer short paragraphs, descriptive headings and useful links.
- Use dates in a clear Australian format (for example, 2 December 2026).
- Use consistent cycling discipline names: road, gravel, XCO, XCM, cyclocross and bikepacking.
- Avoid exaggerated claims, manufactured urgency and unsupported superlatives.
- Attribute quotations, photography and third-party information appropriately.

## 8. Website content families

The current site is a connected cycling hub, not just a news homepage. New work should respect the roles of its sections:

- **Cycling Intelligence:** twice-weekly editorial briefing; factual, sourced, readable.
- **Archive:** dated editions, easy to scan and retrieve.
- **MGC News:** crew announcements, rides and kit updates.
- **Events Calendar:** WA-first, then Australian and selected international events; clearly distinguish confirmed dates from TBC.
- **Cycling Links:** useful clubs, races, groups and cycling resources.
- **MGC Route Library:** community route discovery and submissions; contributor credit is optional.
- **About MGC:** purpose, coverage, approach and community.
- **Our Story:** authentic history, real photographs, chapter structure, captions and photography credits.

Use the shared visual language while allowing each content family to have a layout suited to its purpose.

## 9. Accessibility and quality control

Every new page or graphic must pass these checks:
- Text remains readable at phone size.
- Text/background contrast is strong; never rely on gradient colour alone to communicate meaning.
- Links and buttons are visually identifiable and have meaningful labels.
- Images have useful alt text; decorative images should not carry essential information.
- Keyboard focus and mobile navigation remain usable.
- Layouts do not overflow at narrow widths.
- Images are optimised without visible quality loss.
- The page has a clear heading hierarchy.
- Dates, links, names, facts and credits are checked before publishing.

## 10. Non-negotiable approval checklist

Before publishing any new MGC asset, confirm:

1. [ ] It uses the approved MGC logo artwork without alteration.
2. [ ] It uses the established midnight/navy, cyan, blue and purple palette.
3. [ ] It uses Barlow Condensed and Inter (or the existing approved fallbacks).
4. [ ] It follows the site's strong hierarchy, clean alignment and restrained card treatment.
5. [ ] Photography is genuine, high-resolution and accurately represented.
6. [ ] The message is clear, credible, inclusive and recognisably MGC.
7. [ ] It works on mobile and remains legible at social-feed size.
8. [ ] Credits, links, dates and claims are correct.
9. [ ] It complements the existing site rather than introducing a competing visual identity.

**If a proposed design conflicts with this guide, the guide wins unless the brand owner explicitly approves a documented change.**

## 11. Source of truth and change control

This guide was prepared from:
- Live website: https://motleygravelcrew.com/
- Repository: https://github.com/motleygravelcrew-blip/motley-gravel-crew
- Repository implementation: `index.html`, `styles.css`, `about.html`, `our-story.html`, `events.html`, `routes.html` and `script.js`.
- MGC logo and banner artwork supplied in the project conversation.
- Project decisions and feedback recorded in the Motley Gravel Crew Development Framework conversations.

The live website and repository are the technical source of truth for exact implementation. This guide records the approved direction for future work. Where a design detail is not explicitly encoded in the source (for example, clear-space guidance or social graphic composition), it is a practical standard derived from the supplied approved artwork and should not be mistaken for a historical code value.

Changes to logo artwork, core palette, typography or overall visual direction require explicit approval from the MGC brand owner. Routine page content and layout work should remain within this standard.

# Cursor prompt: upgrade the Futurepathtech home page to the v2 design

> **Before you paste this into Cursor**, put `home-v2-reference.html` in your project at `docs/design/home-v2-reference.html`.
> Then paste everything below the line into Cursor's chat (Agent mode).

---

Upgrade the home page (`/[locale]`) of the Futurepathtech site to the new **v2 design**. The current page is correct but too plain. v2 adds depth, product screen previews, floating interface cards, photography and a stronger layout, while keeping the same brand, copy and structure rules from the original build prompt.

## Source of truth

1. `docs/design/home-v2-reference.html`: the approved v2 design, exported from our design canvas. It is plain HTML with inline styles (ignore the `<x-dc>`, `<helmet>`, `<dc-import>` and `<script type="text/x-dc">` wrappers; `<dc-import name="Header">` and `<dc-import name="Footer">` mean our existing Header and Footer components). **Match it closely**: layout, spacing, sizes, radii, colours, shadows and copy. Convert inline styles to Tailwind classes and the existing brand tokens.
2. `docs/brand-identity.html` and `docs/website-copy.md` still apply. Do not invent new copy, numbers, client names or quotes. Bracketed text stays a placeholder.
3. Keep everything already built: i18n (`en` and `ar`), `proxy.ts`, fonts, Header, Footer, metadata, forms.

## What changes, section by section

Build each section as its own component in `components/home/`.

1. **Hero** (`HeroV2`): forest background with the chevron pattern; a two-column grid (text left, visual right; stacks on mobile with the visual below).
   - Lime pill badge with a check icon: "Software & marketing, one team".
   - H1 on two lines, with the second line "Marketing that grows." in lime. Inter Tight 900, `clamp(46px, 6vw, 76px)`, line-height 1.0, tracking −0.045em.
   - Subheadline, then two large buttons (52px tall): primary lime "Start a project" with an arrow icon, and an outlined white "Explore our products".
   - Under a thin forest-2 divider: two office badges (map-pin icon in a circle) for **London** (Registered office) and **Amman** (Development & marketing team).
   - Visual: a 4:5 photo with 32px corners and three floating white cards with a soft shadow (`0 18px 40px rgba(14,15,12,0.18)`):
     - top-left: lime check tile, "Website launched", "SEO and campaign ready";
     - bottom-right (240px wide): "Leads this month" with a "Growing" pill and a six-bar chart rising from lime-light to forest. No numbers;
     - left, overlapping the photo: an avatar stack (three initials in lime, amber, sky) with "Dev, design and marketing, one team".
   - Add a gentle entrance animation: the cards fade and slide in one after another, 300ms each. Respect `prefers-reduced-motion`.
2. **Client logo strip** (`LogoStrip`): white band under the hero with the label "Teams that move forward with us" and six logo slots. Show it only when real logos exist in `content/clients.ts`; until then render the dashed placeholders in development only, and hide them in production.
3. **Services** (`ServicesBento`): mist section. A header row with the eyebrow and H2 on the left and the intro paragraph on the right. Below, two large cards side by side:
   - **Technology** (white card): a small "code editor" preview window (window bar with a lime dot, numbered lines made of coloured bars, and a lime-light status row "All checks passed · deployed"), then title (30px, 900), description, service tags (pills), and a link.
   - **Marketing** (forest card): a "Campaign overview" window (three metric tiles with bars, plus an SVG line chart with two lines ending in a lime dot), then white title, light text, darker pill tags and a lime link.
   - Build the preview windows as reusable components: `PreviewWindow`, `CodePreview`, `CampaignPreview`. They are decorative: `aria-hidden="true"`, no real data.
4. **Products** (`ProductsShowcase`): three mist cards (32px corners), each with a live-looking screen preview at the top, then icon + name + tagline, description, and two buttons ("Request a demo" filled and "Learn more" outlined).
   - `HrPreview`: "PathHR · Today", three employee rows with initial avatars, bars for names and status pills (Present / On leave).
   - `PosPreview`: "PathPOS · Checkout", item rows, a total row and an amber "Pay by card" button.
   - `CrmPreview`: "PathCRM · Pipeline", three columns (New, Proposal, Won) of small deal cards with coloured dots.
   - Each preview uses its product accent (lime, amber, sky). On hover the card lifts 4px and the preview gets a soft shadow.
5. **Why us** (`WhyUs`): mist section, two columns. Left: a square team photo with a forest overlay card at the bottom (chevron icon tile + "Build. Grow. Move forward." / "One team from idea to growth"). Right: eyebrow, H2, and the four reasons as rows with a white icon tile (users, chart, shield-check, clock) and dividers between rows.
6. **Process** (`ProcessTimeline`): white section. A header row with the "See how we work" outlined button on the right. Five steps on a dashed lime connecting line; each step is a 56px numbered circle with a white ring (steps 1–4 lime, step 5 forest with a lime number) and the step name below. Vertical on mobile.
7. **Results and testimonials** (`ResultsSection`): mist section.
   - Three case study cards: a 16:10 image on top, then "[CLIENT · INDUSTRY]", "[What we built or ran]" and a lime-light result pill "[Real result]". Load them from `content/case-studies.ts`; while it is empty, show the placeholder cards in development only.
   - "What our clients say": two forest quote cards (32px corners) with a lime quote mark, the quote, and an avatar with name and role. Load from `content/testimonials.ts`; placeholders in development only.
   - Small note under them in development only: "Results and quotes are placeholders."
8. **Final CTA** (`CtaSplit`): inside a white section, one rounded forest panel (32px corners, chevron pattern) with text and two large buttons on the left, and a 4:3 photo with 24px corners on the right.

Keep the Header (sticky) and Footer exactly as they are.

## Photos

Create the photos and save them in `public/images/home/` as optimised WebP (and keep the originals). Use `next/image` with `sizes`, `priority` only on the hero image, descriptive `alt` text, and `object-fit: cover`.

| File | Size | Used in | Prompt |
| --- | --- | --- | --- |
| `hero-team-laptop.webp` | 1536 × 1920 (4:5) | Hero | Two young professionals, a woman developer and a man marketer, working together at a laptop in a bright modern office, candid conversation, natural window light, green plants, white walls with soft sage green accents, shallow depth of field, editorial lifestyle photography, 50mm f/1.8, warm natural skin tones, realistic |
| `team-planning.webp` | 1600 × 1600 (1:1) | Why us | Small diverse tech team of four in a planning session around a whiteboard covered in sticky notes and wireframe sketches, one person pointing, others smiling, modern bright office, natural daylight, muted green and white palette, candid documentary photography, 35mm, realistic |
| `support-call.webp` | 1600 × 1200 (4:3) | Final CTA | Friendly customer success specialist wearing a light headset, smiling during a video call on a laptop, clean minimal desk with a small plant, soft morning daylight, background wall in deep forest green, editorial portrait, 50mm f/2, realistic |

Image rules:
- Real-looking people, natural light, the brand's greens and whites. No text, logos or watermarks in the images, and no futuristic "AI" imagery.
- If you can't generate images, add the files as clearly labelled placeholders (a lime-light box with a photo icon and the description) and list them in `docs/TODO.md` so I can drop real photos in.
- These are illustrative images. Note in `docs/TODO.md` that they should be replaced with real team photos when available.

## Arabic version

Build every new component with logical properties (`ms-`, `me-`, `ps-`, `pe-`, `start`, `end`) so `/ar` mirrors correctly: in Arabic the hero visual sits on the left, floating cards mirror, and arrow icons flip. Put all new strings in `messages/en.json` and `messages/ar.json` (Arabic translations professional and marked for review). Preview content that looks like data (names in the CRM, items in the POS) can stay as neutral bars or short words in both languages.

## Quality bar

- Pixel-close to the reference at 1440px, and fully responsive at 360, 768 and 1024px. Nothing overflows or overlaps on mobile: floating hero cards move inside the photo area or stack below it.
- All decorative previews and patterns have `aria-hidden="true"`; real buttons and links stay accessible with visible focus rings.
- Lighthouse 95+ on mobile; the photos must not cause layout shift; total home page JavaScript stays small (previews are Server Components, only the entrance animation is client-side).
- `npm run build` passes with zero errors.

## How to work

1. Read `docs/design/home-v2-reference.html` and list the components you will create.
2. Build the sections in order (Hero → Logo strip → Services → Products → Why us → Process → Results → CTA), showing me each one before moving on.
3. Add the photos (or labelled placeholders).
4. Check the Arabic version and mobile sizes, then update `docs/TODO.md`.

Start with step 1.

# Cursor prompt: build the Futurepathtech website (Next.js 16)

> **Before you paste this into Cursor**, put these files in your project:
> - `docs/brand-identity.html` (the brand guide)
> - `docs/website-copy.md` (export the website copy doc as Markdown)
> - `public/brand/` (all 24 SVG files from the logo zip)
>
> Then paste everything below the line into Cursor's chat (Agent mode).

---

You are a senior front-end engineer and designer. Build the marketing website for **Futurepathtech Ltd**, a software development and digital marketing company with offices in London (UK) and Amman (Jordan). It must look and feel like a premium, professional brand: clean, confident, fast and accessible.

## Source of truth (read these first)

1. `docs/brand-identity.html`: colours, fonts, logo rules, icons, buttons, corner radii, patterns and examples. Open and read it fully before writing any UI. Copy its design tokens exactly.
2. `docs/website-copy.md`: all page copy. Use it **word for word**. Do not invent copy, statistics, client names, testimonials or results. Anything in `[square brackets]` is a placeholder: render it as a clearly marked placeholder (or hide the section if the copy says to leave it out until real content exists), and list every remaining placeholder in `docs/TODO.md`.
3. `public/brand/*.svg`: the official logos and product icons. Never redraw, recolour or retype the logo. Use these files with `next/image` or as inline SVG components.

If anything in this prompt conflicts with those files, the files win. If something is unclear, ask me before guessing.

## Tech stack

- **Next.js 16** with the App Router, TypeScript (strict) and React 19.2. Turbopack is the default bundler, so don't add webpack config.
- **Next.js 16 conventions:** use `proxy.ts` (it replaces `middleware.ts`) for locale detection and redirects. Use `cacheComponents: true` in `next.config.ts` and the `"use cache"` directive for static content. Treat `params` and `searchParams` as async (`await params`).
- **Tailwind CSS v4**, with the brand tokens defined in `app/globals.css` using `@theme`.
- **next-intl** for English and Arabic, with locale routes `/en/...` and `/ar/...`. Default is `en`; detect the browser language in `proxy.ts`.
- **next/font/google** for fonts, self-hosted at build time, no layout shift.
- **Motion** (`motion/react`) for subtle animation only. Respect `prefers-reduced-motion`.
- **Zod** + a **Server Action** for the contact and demo forms. Send email with **Resend** (`RESEND_API_KEY`, `CONTACT_TO_EMAIL` in `.env.local`; add `.env.example`).
- No UI kit that imposes its own look. Build small, typed components in `components/ui`.
- ESLint and Prettier set up; `npm run build` must pass with zero errors and zero type errors.

## Brand tokens (from the brand guide)

```css
@theme {
  --color-lime: #9FE870;        /* primary accent, buttons, highlights */
  --color-lime-light: #E2F6D5;  /* tints */
  --color-forest: #163300;      /* primary dark, headings, dark sections */
  --color-forest-2: #2F5711;    /* hover, depth */
  --color-ink: #0E0F0C;         /* body text */
  --color-content: #454745;     /* secondary text */
  --color-mist: #F2F5EE;        /* page background */
  --color-white: #FFFFFF;
  --color-pathhr: #9FE870;      /* product accents: icons and highlights only */
  --color-pathpos: #FFC94D;
  --color-pathcrm: #7CC8FF;
  --radius-sm: 12px; --radius-md: 20px; --radius-lg: 32px;
}
```

**Fonts**
- English headlines and logo-style text: **Inter Tight** 800–900, letter-spacing −0.03em to −0.045em, line-height 1.0–1.1.
- English body and UI: **Inter** 400–600.
- Arabic headlines: **Alexandria** 700–900. Arabic body: **IBM Plex Sans Arabic** 400–600.
- Arabic rules: letter-spacing 0 (never negative), line-height 1.3–1.5 for headlines and 1.7–1.8 for body, about 10% larger than English.

**Colour rules**
- Lime is never used for text on white. On white, text is forest, ink or content.
- Approved pairs: lime on forest, forest on lime, forest on white, white on forest, content on mist.
- About 45% white/mist, 30% forest, 15% lime, 10% ink across a page.
- One lime (primary) button per view; other buttons are forest or outlined.

**Shape and style**
- Pill buttons (radius 999px), min height 44px. Cards 20px corners, large panels 32px.
- The chevron pattern from the brand guide is used at low opacity on forest sections (hero, final CTA, footer).
- Icons: 24px grid, 2px stroke, round caps and joins, `currentColor`. Use the icon set in the brand guide; if one is missing, use Lucide with the same stroke settings.
- No gradient washes, glassmorphism, emoji, stock "AI brain" images or drop shadows on the logo.

## Pages and routes

All pages exist in `en` and `ar`. Build them from `docs/website-copy.md`, section by section, in the order the copy gives.

| Route | Page |
| --- | --- |
| `/[locale]` | Home |
| `/[locale]/services` | Services (technology + marketing) |
| `/[locale]/products` | Products: PathHR, PathPOS, PathCRM (anchor sections `#pathhr`, `#pathpos`, `#pathcrm`) |
| `/[locale]/about` | About |
| `/[locale]/how-we-work` | Process + FAQ |
| `/[locale]/contact` | Contact form, offices, demo request (`?product=pathhr` preselects the product) |
| `/[locale]/privacy`, `/[locale]/terms` | Simple placeholder legal pages, clearly marked "to be reviewed" |
| `not-found.tsx` | On-brand 404 with a link home |

## Layout and components

- **Header:** horizontal logo (light version), nav (Services, Products, How we work, About, Contact), language switch `EN | عربي`, primary button "Start a project". Sticky, white with a subtle bottom border, collapses to an accessible mobile menu (focus trap, Escape closes).
- **Footer:** forest background, logo with slogan, short company line, four link columns (Services, Products, Company, Contact), newsletter field, and the legal line exactly as in the copy, including *Registered in England and Wales, company number 17615792* and the registered office address.
- **Hero (home):** forest background with the chevron pattern, large headline, subheadline, two buttons, the offices line below.
- **Reusable components:** `Section`, `SectionHeader` (eyebrow, title, intro), `Button` (primary / secondary / ghost), `ServiceCard`, `ProductCard` (uses the product icon SVG and accent colour), `ProcessSteps` (five numbered steps, horizontal on desktop, vertical on mobile), `FAQ` (accessible accordion using `<details>`), `CTASection`, `OfficeCard`, `LogoStrip` (hidden until real logos exist), `Placeholder` (dashed box showing the bracketed text).
- **Products:** each product section uses its own icon from `public/brand/path*-icon.svg`, its accent colour for highlights, a feature list with check icons, and a "Request a demo" button linking to `/contact?product=...`.

## Bilingual (English and Arabic)

- Put all copy in `messages/en.json` and `messages/ar.json`, organised by page and section. No hard-coded strings in components.
- For `ar.json`, write a professional Modern Standard Arabic translation of the English copy. Use the Arabic slogan **نبني. ننمو. نتقدّم.** Keep product names (PathHR, PathPOS, PathCRM) and the company name in Latin letters inside the logo; in running Arabic text write the company as **فيوتشر باث تك**. Mark the file at the top with a comment that it needs review by a native speaker.
- Set `<html lang dir>` per locale (`dir="rtl"` for Arabic). Use logical CSS properties (`ms-`, `me-`, `ps-`, `pe-`, `start`, `end`) everywhere so layouts mirror correctly. Directional icons (arrows) flip in RTL; **the logo never flips**.
- Load Arabic fonts only on Arabic pages.

## Forms

- **Contact form** fields, labels, options, success and error messages exactly as in the copy. Validate with Zod on the server; show inline errors with `aria-describedby`; disable the button while sending; add a hidden honeypot field and basic rate limiting.
- **Demo form** with the product preselected from the query string.
- Add a floating WhatsApp button linking to `https://wa.me/962796670530`, with an accessible label.

## Company details (use exactly)

- **UK (registered office):** Futurepathtech Ltd, 128 City Road, London EC1V 2NX, United Kingdom. Phone +1 302 412 1220. Company number 17615792, registered in England and Wales.
- **Jordan:** مسار الغد الرقمي لتكنولوجيا المعلومات, Tla' Al Ali, Amman, Jordan (street and building number still to be added). Phone and WhatsApp +962 79 667 0530.
- **Website:** https://futurepathtech.dev. Email is a placeholder: `[hello@futurepathtech.dev]`.
- Phone numbers are `tel:` links.

## SEO and metadata

- Use `generateMetadata` per page with the titles and descriptions from the copy's SEO table (and Arabic equivalents).
- `alternates.languages` for `en` and `ar` (hreflang), canonical URLs on `https://futurepathtech.dev`.
- `app/sitemap.ts` and `app/robots.ts`.
- Open Graph images generated with `opengraph-image.tsx` (forest background, logo, page headline).
- Favicon and app icons from `futurepathtech-app-icon-lime.svg` (`app/icon.svg`, `app/apple-icon.png`).
- JSON-LD `Organization` schema with both offices, phone numbers, logo and URL.

## Quality bar

- Lighthouse 95+ for Performance, Accessibility, Best Practices and SEO on mobile.
- WCAG 2.2 AA: semantic HTML, one `<h1>` per page, visible focus rings (lime outline on forest, forest outline on light), skip-to-content link, alt text, 44px touch targets.
- Fully responsive from 360px to 1920px; test both `en` and `ar` at every breakpoint.
- Images via `next/image`; no layout shift; no client JavaScript where a Server Component will do.
- Animations: short fade/slide-in on scroll (200–400ms), button hover states, nothing that blocks reading.

## How to work

Work in phases. After each phase, stop, summarise what you built and what to check, and wait for my go-ahead.

1. **Setup:** project structure, Tailwind tokens, fonts, next-intl with `proxy.ts`, layout, header, footer, `Button` and section components, a style-guide page at `/[locale]/styleguide` showing every component.
2. **Home page** in English, then Arabic.
3. **Services and Products.**
4. **About and How we work.**
5. **Contact and demo forms** with the Server Action and email.
6. **SEO, metadata, sitemap, OG images, JSON-LD, 404, legal placeholders.**
7. **Polish:** accessibility pass, Lighthouse pass, RTL review, `docs/TODO.md` with every remaining placeholder and decision.

Start with phase 1. First, read `docs/brand-identity.html` and `docs/website-copy.md` and tell me in a few lines how you understand the brand and the site structure.

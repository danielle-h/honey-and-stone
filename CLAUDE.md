# Honey & Stone website

Professional site for Danielle Honigstein's freelance work, at https://honey-and-stone.com. Built with Astro, deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`.

After any change run `npm run check`, `npm run build`, `npm run check-links` (every internal link and #anchor must exist), `npm run check-privacy` (nothing loaded from other sites except the services in `scripts/check-privacy.mjs`; a new one must also go on the privacy page) and `npm run test:browser` (accessibility of every page in both themes; first time: `npx playwright install chromium`). The workflow runs the same steps and publishes nothing if one fails.

Brand: follow `brand/BRAND.md`. Use the logo and icon files in `brand/` as-is (never redraw them) and the colours from `brand/tokens/`.

Font exception: the site sets its text in **Literata** (npm `@fontsource-variable/literata`, imported in `src/layouts/Base.astro`) instead of the brand's Fraunces, because Danielle dislikes Fraunces' "f". Labels and code stay in JetBrains Mono. The logo files are unaffected (their letters are outlines).

- Case studies: one Markdown file per project in `src/content/work/` (schema in `src/content.config.ts`).
- About page text and side boxes: `src/content/about.md` (layout in `src/pages/about.astro`).
- Home page text (hero, highlights, services, workshops and talks, posts, testimonials): `src/content/home.md` (layout in `src/pages/index.astro`). In its headings, `*stars*` mark honey-coloured words.
- Site name, socials, form key and the default description: `src/data/site.ts`.
- Styles: `src/styles/global.css` (brand tokens + theme roles, light and dark).
- The personal site (danielle-honig.com) is a separate repo: `../danielle-h.github.io`.

## Search engines
- `@astrojs/sitemap` writes `sitemap-index.xml` on build; `public/robots.txt` points to it. The thank-you page is filtered out in `astro.config.mjs`.
- `Base.astro` takes `noindex` (thank-you and 404 pages) and `jsonLd` (structured data). The home page passes a Person/WebSite description built from `site.ts`; its `sameAs` links come from `socials`, so new profiles added there are picked up automatically.

## Private notes
- `notes/` is git-ignored and stays on this computer: checklists and drafts (e.g. `notes/linkedin/`). Published images and the scripts that make them stay in `brand/social/`.

## Hebrew page
- `/he/` (`src/pages/he/index.astro`) with its text in `src/content/he.md`; `/he/thanks/` is where its form redirects. Project cards stay in English.
- `Base.astro` takes `lang="he"` (right-to-left page, header and footer stay English left-to-right) and `rawTitle`. The home page and `/he/` point to each other with `hreflang`.
- Hebrew text uses Frank Ruhl Libre (`@fontsource-variable/frank-ruhl-libre`), after Literata in the font stack, so Latin words keep the site's fonts.
- The header shows "עברית" (or "English" on the Hebrew page). On phones the header keeps only the language link, the theme toggle and Contact.

# Honey & Stone — brand kit

**The art and architecture of code**

Use the files in this folder exactly as they are. Do not redraw, retype or recolour the logo. All text in the SVG logos has been converted to outlines, so they look the same everywhere, even without the fonts installed.

## The logo

The mark is a block of stone in two courses of masonry, with honey dripping over the top. Next to it, the name is set in Fraunces SemiBold with a regular-weight, upright "&" in honey.

| Version | File | Use for |
|---|---|---|
| Stacked (primary) | `logo/svg/honey-and-stone-stacked-{light,dark}.svg` | About pages, title slides, documents, splash screens |
| Horizontal | `logo/svg/honey-and-stone-horizontal-{light,dark}.svg` | Letterheads, email signatures, footers, wide spaces |
| Header | `logo/svg/honey-and-stone-header-{light,dark}.svg` | Website and app navigation bars (no tagline) |
| Wordmark | `logo/svg/honey-and-stone-wordmark-{light,dark}.svg` | When the mark is already shown nearby |
| Mark | `logo/svg/honey-and-stone-mark-{light,dark}.svg` | Decorative use, loading states |
| App icon | `icon/honey-and-stone-icon.svg` | App icons, avatars (GitHub, LinkedIn, Slack) |
| Favicon | `icon/favicon.svg`, `icon/favicon.ico` | Browser tabs (no letters — too small to read) |

`-light` files are for light backgrounds and `-dark` files are for dark backgrounds. The joints between the stone blocks are cut out, so the background shows through them. PNG copies are in `logo/png/` (1200 px wide, plus `-600` versions) and `icon/png/`.

**Clear space:** around every logo, keep at least the height of the honey band on the mark (about 1/4 of the mark's height).
**Minimum sizes:** stacked logo 140 px wide; horizontal 200 px wide; header logo 24 px tall. Below 48 px, use the favicon instead of the app icon.
**Don't:** stretch, rotate, add shadows or outlines, change the colours, put the light version on a dark background, or italicise the "&".

## Colour

| Token | Hex | Role |
|---|---|---|
| `honey` | `#D9962B` | The drip, primary buttons, accents. Not for text on light backgrounds (contrast 2.1:1) |
| `honey-light` | `#E6B04A` | The "&" and accent text on dark backgrounds (8.5:1 on night) |
| `honey-deep` | `#8A5A12` | The "&" and honey-coloured text on light backgrounds (4.9:1 on paper) |
| `stone` | `#4A4642` | The stone block, dark panels |
| `stone-light` | `#6B665F` | The stone block on dark backgrounds |
| `ink` | `#2A2724` | Body text and headings on light (12.4:1 on paper) |
| `ink-muted` | `#5E5A55` | Secondary text, the tagline (5.7:1 on paper) |
| `night` | `#1F1D1B` | Dark background |
| `paper` | `#EFEAE2` | Main light background |
| `paper-light` | `#F7F4EF` | Alternate light background |
| `cream` | `#F3EFE8` | Text on dark |
| `line` | `#D9D3C9` | Borders, dividers |
| `mist` | `#B8B2AA` | Secondary text on dark (8.0:1 on night) |

Button text on a honey background is `night` (6.7:1).

## Typography

- **Display and headings:** Fraunces, SemiBold (600). The "&" is set in Regular (400) and coloured `honey-deep` (light) or `honey-light` (dark).
  **Important:** set Fraunces to non-wonky with `font-variation-settings: "WONK" 0, "SOFT" 0;`. Otherwise the "&", "n", "h" and "m" switch to their swashier alternates and won't match the logo.
- **Tagline, labels, code, UI details:** JetBrains Mono, Regular (400) or Medium (500). Set the tagline in uppercase with `letter-spacing: 0.14em`.
- **Body text:** Fraunces Regular works for long-form reading. JetBrains Mono suits technical UI.

Both fonts are under the SIL Open Font License and are included in `fonts/` (variable TTFs, licences alongside). You can also load them from Google Fonts:

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght,SOFT,WONK@9..144,400..700,0,0&family=JetBrains+Mono:wght@400;500&display=swap">
```

## Graphics

- `graphics/drip-edge.svg`: a full-width honey drip for the top edge of headers, letterheads, banners and card backs. It stretches horizontally (`preserveAspectRatio="none"`), so set any width and a height of about 60–120 px.
- `graphics/stone-tile.svg`: a repeating masonry tile (240×120) for dark stone backgrounds, e.g. `background: url(stone-tile.svg) repeat;`.

## Code tokens

- `tokens/tokens.css`: CSS custom properties (`--hs-honey`, `--hs-ink`, …), `@font-face` rules for the bundled fonts, and helper classes `.hs-display`, `.hs-amp`, `.hs-tagline`.
- `tokens/tokens.json`: the same values for other platforms (Flutter, React Native, Tailwind config, etc.).

### Favicon and icons in HTML

```html
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
```

For a web app manifest, use `icon/png/icon-192.png` and `icon/png/icon-512.png`. `icon-1024.png` is for app stores.

### Header example

```html
<a href="/" class="brand">
  <img src="/brand/honey-and-stone-header-light.svg" alt="Honey & Stone" height="40">
</a>
```

## For Claude Code

Copy this folder into the project (e.g. `brand/` or `assets/brand/`) and add a line like this to the project's `CLAUDE.md`:

> Brand: follow `brand/BRAND.md`. Use the logo and icon files in `brand/` as-is (never redraw them), the colours and fonts from `brand/tokens/`, and set Fraunces with `"WONK" 0`.

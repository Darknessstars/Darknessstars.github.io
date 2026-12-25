---
version: alpha
name: Quiet Ink
description: Near-monochrome editorial portfolio — tight Manrope display type, soft sage-tinted neutrals, pill actions, and deep rounded surface shells.
colors:
  primary: "#191D21"
  primary-foreground: "#FFFFFF"
  secondary: "#F3F4F3"
  muted: "#F7F8F7"
  muted-foreground: "#4B5055"
  border: "#E7E8E7"
  ring: "#787D81"
  destructive: "#B42318"
  tint-sage: "#E8EBE8"
  tint-mist: "#F8F9F8"
  hero-period: "#8D9690"
  header-surface: "rgba(255, 255, 255, 0.9)"
  # Dark theme (see Colors → Dark theme). Consumed via the `.dark` var
  # block in src/index.css, not by light-mode components — orphan warnings
  # for these keys are expected.
  dark-background: "#101315"
  dark-foreground: "#F2F4F3"
  dark-card: "#161A1D"
  dark-muted: "#1A1E21"
  dark-secondary: "#212629"
  dark-muted-foreground: "#9AA1A5"
  dark-border: "#2B3135"
  dark-ring: "#8B9296"
  dark-destructive: "#E8756B"
  dark-tint-sage: "#1D241F"
  dark-tint-mist: "#14171A"
  dark-hero-period: "#7D877F"
typography:
  h1:
    fontFamily: Manrope
    fontSize: 132px
    fontWeight: 600
    lineHeight: 0.98
    letterSpacing: "-0.09em"
  h2:
    fontFamily: Manrope
    fontSize: 80px
    fontWeight: 600
    lineHeight: 1.02
    letterSpacing: "-0.075em"
  h3-contact:
    fontFamily: Manrope
    fontSize: 120px
    fontWeight: 600
    lineHeight: 0.99
    letterSpacing: "-0.09em"
  hero-lead:
    fontFamily: Manrope
    fontSize: 34px
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: "-0.04em"
  card-title:
    fontFamily: Manrope
    fontSize: 32px
    fontWeight: 600
    letterSpacing: "-0.055em"
  body-lg:
    fontFamily: Manrope
    fontSize: 19px
    fontWeight: 400
    lineHeight: 1.6
  body-md:
    fontFamily: Manrope
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
  body-sm:
    fontFamily: Manrope
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5
  label-eyebrow:
    fontFamily: Manrope
    fontSize: 11px
    fontWeight: 700
    letterSpacing: "0.15em"
  label-badge:
    fontFamily: Manrope
    fontSize: 11px
    fontWeight: 700
    letterSpacing: "0.12em"
  nav-link:
    fontFamily: Manrope
    fontSize: 14px
    fontWeight: 600
  button-label:
    fontFamily: Manrope
    fontSize: 14px
    fontWeight: 500
rounded:
  sm: 8px
  md: 12px
  lg: 16px
  card: 17px
  shell: 56px
  full: 9999px
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 48px
  section-y: 160px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.primary-foreground}"
    typography: "{typography.button-label}"
    rounded: "{rounded.full}"
    height: 36px
    padding: "0 12px"
  button-secondary:
    backgroundColor: "{colors.primary-foreground}"
    textColor: "{colors.primary}"
    typography: "{typography.button-label}"
    rounded: "{rounded.full}"
    height: 36px
    padding: "0 10px"
  eyebrow-label:
    textColor: "{colors.muted-foreground}"
    typography: "{typography.label-eyebrow}"
  badge:
    textColor: "{colors.muted-foreground}"
    typography: "{typography.label-badge}"
    backgroundColor: "{colors.primary-foreground}"
    rounded: "{rounded.full}"
    padding: "0.45rem 0.8rem"
  project-card:
    backgroundColor: "{colors.primary-foreground}"
    textColor: "{colors.primary}"
    rounded: "{rounded.card}"
    padding: "0"
  project-card-media:
    backgroundColor: "{colors.muted}"
    rounded: "{rounded.card}"
  project-arrow-button:
    backgroundColor: "{colors.primary-foreground}"
    textColor: "{colors.primary}"
    rounded: "{rounded.full}"
    size: 44px
  project-arrow-button-hover:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.primary-foreground}"
  surface-shell:
    backgroundColor: "{colors.muted}"
    textColor: "{colors.primary}"
    rounded: "{rounded.shell}"
    padding: "80px"
  nav-link:
    textColor: "{colors.muted-foreground}"
    typography: "{typography.nav-link}"
  skip-link:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.primary-foreground}"
    rounded: "{rounded.sm}"
    padding: "12px 16px"
  site-header:
    backgroundColor: "{colors.header-surface}"
    textColor: "{colors.primary}"
    rounded: "{rounded.lg}"
  hero-period:
    textColor: "{colors.hero-period}"
    typography: "{typography.h1}"
---

## Overview

Quiet Ink is the visual identity of mikedmccarthy.com: a UX-designer portfolio
that lets typography and whitespace carry the page. The palette is near-black
ink on warm-white paper with sage-gray neutrals — no saturated accent color
anywhere except errors. The expressive side comes entirely from type: huge
Manrope headings set at extreme negative tracking (-0.09em), and from soft,
deeply rounded "surface shells" that hold the hero, About, and Contact zones.

Every large type size is fluid via CSS `clamp()`; the `typography` tokens above
are the desktop maxima. Reference clamps:

- Hero `h1`: `clamp(3rem, 7vw, 8.25rem)` (mobile: `clamp(2.8rem, 13vw, 5.2rem)`)
- Section `h2`: `clamp(2.4rem, 5.5vw, 5rem)`
- Contact `h2`: `clamp(3rem, 8.6vw, 7.5rem)` (mobile: `clamp(2.8rem, 12vw, 5rem)`)
- Hero lead: `clamp(1.3rem, 2.8vw, 2.15rem)`
- Card title: `clamp(1.45rem, 2.8vw, 2rem)`
- About body: `clamp(1rem, 1.7vw, 1.22rem)`

## Colors

There is no brand accent. Interaction color is the ink itself; surfaces are
barely-tinted grays so cards read as "paper stacked on paper".

- **Primary (#191D21):** Near-black ink. Headings, body text, primary buttons, focus of all attention.
- **Primary foreground (#FFFFFF):** White — the page canvas and inverted button text.
- **Muted foreground (#4B5055):** The only secondary text color: eyebrows, lead paragraphs, nav links, badges.
- **Muted (#F7F8F7):** Card and large-shell surface fill; also the background plate behind project images.
- **Secondary / Accent (#F3F4F3):** Slightly deeper neutral for hover chips and ghost fills.
- **Border (#E7E8E7):** Hairline borders and card outlines. Border color is set even where width is 0 (Tailwind base).
- **Ring (#787D81):** Focus-visible ring only — never body text.
- **Tint sage (#E8EBE8) / Tint mist (#F8F9F8):** Gradient stops for hero/contact shells: `radial-gradient(at 50% 110%, #E8EBE8 0%, transparent 58%)` over `linear-gradient(160deg, #F8F9F8 0%, #FFF 68%)`.
- **Hero period (#8D9690):** The sage-gray dot at the end of the hero headline — the single decorative color moment.
- **Destructive (#B42318):** Errors only.

Ink on white is ~16:1 and muted-foreground on white is ~8:1, so all text
combinations clear WCAG AAA; the palette was verified with the DESIGN.md linter.

### Dark theme

Quiet Ink inverted within its own hue family — the same near-monochrome
structure, just with the roles swapped: the paper becomes deep cool-neutral
ink and the ink becomes warm-white light. One action color, sage as the only
chromatic whisper, same rules.

| Light → token | Dark |
|---|---|
| background #FFFFFF | `dark-background` #101315 |
| card / popover #FFFFFF | `dark-card` #161A1D |
| muted #F7F8F7 | `dark-muted` #1A1E21 |
| secondary / accent #F3F4F3 | `dark-secondary` #212629 |
| border / input #E7E8E7 | `dark-border` #2B3135 |
| foreground / primary #191D21 | `dark-foreground` #F2F4F3 (becomes the button fill; ink on it) |
| muted-foreground #4B5055 | `dark-muted-foreground` #9AA1A5 |
| ring #787D81 | `dark-ring` #8B9296 |
| destructive #B42318 | `dark-destructive` #E8756B |
| tint-sage / tint-mist | `dark-tint-sage` #1D241F / `dark-tint-mist` #14171A |
| hero-period #8D9690 | `dark-hero-period` #7D877F |

Contrast (computed): foreground on background 16.9:1; muted-foreground on
background 7.1:1, on muted/card ≥6.4:1; ink on light primary button 16.9:1;
destructive ≥6:1 — every pair clears AA, most AAA.

Activation: a `.dark` class on `<html>` swaps every CSS variable; surfaces
that hardcode light values (header glass, hero badge/orbits, selection) are
overridden unlayered at the end of `src/index.css`. The live site follows
the visitor automatically: the app shell's head script adds `.dark` before
first paint when the OS prefers `prefers-color-scheme: dark`, reacts to
live OS changes, and never overrides an explicit pin — setting
`localStorage.mm-theme = 'light'` forces light. Storybook's theme switcher
toggles the same class. Same Do's and Don'ts apply; `color-scheme` flips
to `dark` so native controls and browser UI (theme-color meta) follow.

## Typography

Manrope (400/500/600/700) via Google Fonts for everything, including numerals
(badges use `font-variant-numeric: tabular-nums`). Fallback stack:
`"Manrope", "Segoe UI", Arial, sans-serif`.

- Display type is weight 600 (not 700) at tight negative tracking; 700 is reserved for small uppercase labels.
- Eyebrows and badges are uppercase, wide-tracked (+0.12em to +0.15em) — they are the typographic counterweight to the tight display sizes.
- The hero headline may break mid-word (`word-break: break-word`) and ends with a `hero-period` span; the size drop between line one and two is intentional.
- Body copy stays at 16px/1.5; lead paragraphs may go to 19px in muted-foreground. Never set body copy in negative tracking below -0.04em.

## Layout

- Content column: `max-width: 1240px`, centered, page gutters via `width: min(1440px, 100% - 40px)` for the floating header (mobile: `100% - 24px`).
- Sections are vertical-rhythm driven: `padding-block: clamp(5.5rem, 11vw, 10rem)`. Contact section uses `clamp(5rem, 10vw, 9rem)`.
- Section header pattern: eyebrow above an `h2`, flex row aligned to baseline (`justify-content: space-between`), `margin-bottom: 3rem`; collapses to column below the desktop breakpoint.
- Work grid: project cards in a responsive grid, gap `1rem`–`2rem`; card text zone uses `1rem` horizontal padding (`header 1.15rem 1rem 0.25rem`, `content 0 1rem 1rem`, `footer 0.75rem 1rem`).
- About and Contact are full-bleed "shells": rounded `--radius-3xl` panels filled with `muted` (About) or the hero gradient (Contact), inner padding `clamp(2rem, 6vw, 5rem)`.
- Stats row inside About is a 3-column card grid; collapses to 1 column on mobile.

## Elevation & Depth

Elevation is whisper-quiet. Cards have no drop shadow — hover raises a ring:
`box-shadow: 0 0 0 1px color-mix(in oklab, var(--foreground) 22%, transparent)`
with a 180ms ease. The sticky header is the only real shadow surface:
`backdrop-filter: blur(16px)`, `rgba(255,255,255,0.9)` fill, `0 8px 32px rgba(25,29,33,0.06)`.
Hero and Contact shells carry faint 1px orbit circles
(`border: 1px solid rgba(25,29,33,0.04)`, 50% width) bleeding off-edge for depth
without shadow. Motion: image zoom `scale(1.05)` over 500ms
`cubic-bezier(.2,.7,.2,1)`; card arrows translate 2px up-right on hover.

## Shapes

The base radius is `0.75rem` (Tailwind `--radius`), and derived scales come from
it: `md` = ×0.8 (12px), `card` = ×1.4 (17px, cards and image plates), and shell
panels use the `--radius-3xl` tier, hero up to `clamp(1.75rem, 5vw, 3.5rem)`.
Case-study figure windows (cover + inline gallery images, full column width at
natural aspect, no letterboxing) share one fluid token, `--radius-figure` =
`clamp(1rem, 3vw, 1.75rem)`. Anything that is a control (buttons, badges,
arrows) is a true pill/circle (`9999px`). Sharp corners appear only inside
project screenshots.

## Components

`button-primary` is the single high-emphasis action per view ("Explore selected
work", "Say hello"); `button-secondary` (white fill, 1px `border`, ink text)
sits beside it for secondary outlets like LinkedIn. Both are pills, h-9,
14px/500 labels.

`eyebrow-label` opens every section ("Selected projects", "A little about me")
and never appears without a following heading. `project-card` is a link-wrapped
Card: image plate (aspect ratio 1.45, top corners rounded `card`, muted
backdrop), then badge → title → description in `project-card-header`, a circular
`project-arrow-button` pinned bottom-right of the image plate that inverts to
ink on card hover. `surface-shell` names the rounded panel used by About and
Contact; it is a container, not a card — no border, no hover state.

## Do's and Don'ts

- Do keep the palette monochrome; interaction is signaled by ink and shape, never by hue.
- Do use `clamp()` for every display size and keep the desktop maxima in this file as ceilings.
- Do reserve weight 700 for uppercase micro-labels and weight 600 for display type.
- Don't add drop shadows to content cards; use the hover ring.
- Don't introduce saturated accent colors, gradient text, or glass panels beyond the sticky header.
- Don't round buttons with anything less than `full`, and don't round hero/contact shells below 28px.
- Don't set body text smaller than 14px or lighter than `muted-foreground` (#4B5055).

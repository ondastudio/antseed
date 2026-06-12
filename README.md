# AntSeed — Website & Component Library

Marketing site and design system for **AntSeed** ("the open market for AI inference"),
built from the Figma file `Antseed / Home_V2.1`.

**Stack:** [Astro](https://astro.build) · [React](https://react.dev) · [Tailwind CSS v4](https://tailwindcss.com) · [class-variance-authority](https://cva.style)

## Project structure

```text
src/
├── styles/
│   └── global.css         # Tailwind import + @theme design tokens (source of truth)
├── lib/
│   └── cn.ts              # className merge helper (clsx + tailwind-merge, token-aware)
├── components/
│   ├── ui/                # design-system components
│   │   │ # primitives
│   │   ├── Button.tsx         # the core "Link" surface — variants & sizes via cva
│   │   ├── IconButton.tsx     # icon-only button, two shapes (shares Button's colors)
│   │   ├── Icon.tsx           # Material Symbols (Outlined) wrapper
│   │   ├── Code.tsx           # inline code/literal — matches surrounding text size
│   │   ├── Eyebrow.tsx        # uppercase Space Grotesk label
│   │   ├── Heading.tsx        # display type scale (h1 / h2 / h3 / h4)
│   │   ├── Logo.tsx           # recolorable two-tone AntSeed wordmark (inline SVG)
│   │   ├── BrandGlyph.tsx     # social brand glyphs (GitHub / X / Telegram)
│   │   │ # composites
│   │   ├── Section.tsx        # full-bleed region + centered container
│   │   ├── Accordion.tsx      # FAQ expand/collapse (interactive)
│   │   ├── ModelMarquee.tsx   # infinite model-name scroll (interactive)
│   │   ├── SegmentedControl.tsx # filter tabs (icon + label + count chips)
│   │   └── index.ts           # barrel export
│   └── layout/            # page-level compositions
│       ├── NavBar.tsx     #   logo pill + nav links + social glyphs
│       ├── Footer.tsx     #   logo + copyright + link columns
│       └── index.ts
├── components/dev/        # showcase-only helpers (not part of the library)
│   ├── ButtonMatrix.astro #   renders the Button/IconButton variant grid
│   └── TypeSpec.astro     #   px/rem/line-height spec labels on the type scale
├── layouts/
│   └── Layout.astro       # base HTML shell + font loading
└── pages/
    └── index.astro        # 🎨 living component showcase (start here)
```

Interactive components (`Accordion`, `ModelMarquee`) need a `client:*` directive when used
in an Astro page, e.g. `<Accordion client:visible items={…} />`.

## Design tokens

All tokens live in [`src/styles/global.css`](src/styles/global.css) under `@theme`, so they
become Tailwind utilities automatically.

| Token | Value | Utility examples |
| :--- | :--- | :--- |
| `ink` | `#0c0d0b` | `bg-ink` `text-ink` |
| `paper` | `#ffffff` | `bg-paper` |
| `accent` | `#1fd87a` | `text-accent` `bg-accent` |
| `lilac` | `#b999ff` | `bg-lilac` |
| `sage` | `#c7ccbc` | `bg-sage` |
| `fog` | `#dadad5` | `bg-fog` |
| `mist` | `#e7e7e2` | `bg-mist` |
| `stone` | `#6d7368` | `bg-stone` |
| `muted` | `#5a5c57` | `text-muted` |
| `moss` | `#3b4036` | `bg-moss` |
| Display / body font | `Google Sans Flex` | `font-display` `font-sans` |
| Label font | `Space Grotesk` | `font-label` |
| Marquee font | `Inter Tight` | `font-marquee` |
| Headings | h1 64 · h2 48 · h3 28 · h4 24 | `text-h1` `text-h2` `text-h3` `text-h4` |
| Text | xlg 20 · lg 18 · md 16 · label 14 | `text-xlg` `text-lg` `text-md` `text-label` |
| Radius | `rounded-card` (8px) · `rounded-pill` (999px) | — |

### Fonts

`Google Sans Flex` (display/body) and `Material Symbols Outlined` (icons) load from Google
Fonts in [`src/layouts/Layout.astro`](src/layouts/Layout.astro). `Space Grotesk` (labels) and
`Inter Tight` (marquee) are self-hosted via Fontsource and imported in `global.css`.

## Components

Import from the barrel:

```tsx
import { Button, Eyebrow, Heading, Icon } from "@/components/ui";
```

Using them inside an Astro page (these primitives are static, so no `client:` directive is
needed; add `client:load` only for interactive components):

```astro
---
import { Button } from "../components/ui/Button";
---
<Button variant="ink" iconRight="arrow_forward">Explore integrations</Button>
```

## Commands

| Command | Action |
| :--- | :--- |
| `npm run dev` | Dev server at `localhost:4321` |
| `npm run build` | Production build to `./dist/` |
| `npm run preview` | Preview the production build |

## Roadmap

Done: design tokens, primitives, composite components, and a living showcase — all mapped
from the Figma file. Next up: assemble the full landing page (`Home_V2.1`) from these
components, and add remaining sections (Hero, "Two ways in", $ANTS, Big CTA).

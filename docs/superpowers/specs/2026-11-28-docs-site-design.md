# tuiaux docs site — design

## Intent

A public documentation website for tuiaux, in its own open source repo (`satisfies-labs/tuiaux-docs`),
next to `tuiaux` and `tuiaux-themes`. It must look like tuiaux: same brand, same restraint, and
show the product rather than describe it.

## Goals

- Install, authenticate and use tuiaux without reading the source.
- Configuration and theme references that stay in sync with the real files.
- A theme gallery rendered from `satisfies-labs/tuiaux-themes`, one source of truth.
- Fast, static, accessible (WCAG 2.2 AA), searchable, dark and light.

## Non-goals

- No blog, no versioned docs, no i18n (English only) for now.
- No marketing site separate from the docs: the home page is the landing page.

## Anti-goals

- Generic "SaaS template" look: gradients, card grids, uppercase eyebrows.
- Hex colors scattered in components: tokens only, like the app.

## Approaches

1. **Astro + Starlight** (picked): static, Pagefind search, MDX, dark/light, used by Effect and Astro.
2. Fumadocs (Next.js): polished, but a server framework for static pages.
3. VitePress: solid, but Vue in a React/TS ecosystem.

## Decisions

- Brand from `tuiaux/docs/design/BRAND.md`: ink `#0E1116`, surface `#161B22`, line `#2A313C`,
  paper `#F5F5F0`, muted `#9AA4B2`, status colors as tones only, mint `#34D399` as the brand dot.
- Type: Departure Mono for display (sizes multiple of 11 px), Geist Mono for text and code.
- The memorable element: an HTML replica of the tuiaux dashboard on the home page, recolored live
  by a theme switcher. Everything else stays quiet.
- Themes: `tuiaux-themes` as a git submodule in `vendor/tuiaux-themes`, parsed at build time;
  Dependabot bumps the submodule.
- Tooling: Bun, oxlint + oxfmt (same settings as tuiaux), `astro check`, `bun test`.
- Hosting: GitHub Pages via GitHub Actions at `https://satisfies-labs.github.io/tuiaux-docs`.
- License MIT; Departure Mono under OFL with its license file.

## Left to the builder

Page wording, sidebar order, component split.

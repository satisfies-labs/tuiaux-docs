<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="src/assets/tuiaux-logo-on-dark.svg">
    <img alt="tuiaux" src="src/assets/tuiaux-logo-on-light.svg" width="330">
  </picture>
</p>

<p align="center"><b>Documentation website for <a href="https://github.com/satisfies-labs/tuiaux">tuiaux</a></b>, the TUI for GitHub Actions and GitLab CI.<br>
<a href="https://satisfies-labs.github.io/tuiaux-docs/">satisfies-labs.github.io/tuiaux-docs</a></p>

<p align="center">
  <a href="https://github.com/satisfies-labs/tuiaux-docs/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/satisfies-labs/tuiaux-docs/actions/workflows/ci.yml/badge.svg"></a>
  <a href="LICENSE"><img alt="MIT" src="https://img.shields.io/badge/license-MIT-34D399"></a>
</p>

## Run it locally

```sh
git clone --recurse-submodules https://github.com/satisfies-labs/tuiaux-docs && cd tuiaux-docs
bun install          # Bun ≥ 1.3 (see .bun-version)
bun run dev          # http://localhost:4321/tuiaux-docs/
```

Already cloned without submodules? `git submodule update --init`.

| Command          | What it does                                             |
| ---------------- | -------------------------------------------------------- |
| `bun run dev`    | dev server with hot reload                               |
| `bun run check`  | lint, typecheck, tests, build and link check: run before every push |
| `bun run format` | format with oxfmt                                        |
| `bun run build`  | static site in `dist/`                                   |

## How it's built

[Astro](https://astro.build) + [Starlight](https://starlight.astro.build), static, with Pagefind search.

```
src/
  content/docs/   the pages, one .mdx each; folders are sidebar groups
  components/     terminal replica, theme switcher, theme gallery, key table
  lib/themes.ts   reads and validates theme files (tested in tests/)
  data/           terminal screens drawn by the replica, as [token, text] segments
  styles/         brand tokens mapped onto Starlight, fonts
vendor/tuiaux-themes/   git submodule: the theme catalog the gallery is built from
```

- **Brand**: colors and type follow [BRAND.md](https://github.com/satisfies-labs/tuiaux/blob/main/docs/design/BRAND.md). Components use `--tx-*` tokens only, and status colors are for statuses only.
- **Themes**: the gallery and the home switcher are generated from `vendor/tuiaux-themes` at build time. Renovate bumps the submodule; the deploy workflow also pulls the latest catalog every Monday.
- **Deploy**: every push to `main` deploys to GitHub Pages (`.github/workflows/deploy.yml`).

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Issues about tuiaux itself go to [satisfies-labs/tuiaux](https://github.com/satisfies-labs/tuiaux/issues), themes to [satisfies-labs/tuiaux-themes](https://github.com/satisfies-labs/tuiaux-themes).

## License

[MIT](LICENSE) © [Satisfies Labs](https://github.com/satisfies-labs) and tuiaux-docs contributors. Fonts: [Departure Mono](https://departuremono.com) and [Geist Mono](https://vercel.com/font), both under the SIL Open Font License (`src/assets/fonts/`).

# Contributing to tuiaux-docs

Thanks for improving the docs. Every page has an **Edit page** link at the bottom: small fixes can go straight through GitHub.

## Setup

```sh
git clone --recurse-submodules https://github.com/satisfies-labs/tuiaux-docs && cd tuiaux-docs
bun install
bun run dev
```

## Writing

- Pages live in `src/content/docs/<group>/<page>.mdx`. The folder is the sidebar group; `sidebar.order` in the frontmatter sets the order.
- English, plain words, second person, sentence case headings. Say what the user does, not how tuiaux is built.
- Use the vocabulary of tuiaux's [GLOSSARY.md](https://github.com/satisfies-labs/tuiaux/blob/main/GLOSSARY.md): *run*, not *pipeline*; *remembered repo*, not *saved repo*.
- Keys: `<kbd>` in prose, `KeyTable` for lists of keys. Status dots: `<span class="dot success">●</span>`, always followed by a word.
- Behaviour must match tuiaux's source and docs. When the app changes, the page changes in the same week.

## Code

- TypeScript strict, no `any`, no `as`. oxlint and oxfmt decide (`bun run format`).
- Colors only through the `--tx-*` / `--sl-*` tokens of `src/styles/theme.css`. Never a hex in a component.
- File names are kebab-case.
- `bun run check` passes before every push.

## Commits

[Conventional Commits](https://www.conventionalcommits.org/): `docs:`, `feat:`, `fix:`, `style:`, `chore:`, `ci:`, with an optional scope (`docs(themes): …`). One logical change per commit.

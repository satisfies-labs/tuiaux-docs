import { defineConfig } from "astro/config"

import starlight from "@astrojs/starlight"

const repo = "https://github.com/satisfies-labs/tuiaux"

export default defineConfig({
  site: "https://satisfies-labs.github.io",
  base: "/tuiaux-docs",
  trailingSlash: "always",
  integrations: [
    starlight({
      title: "tuiaux",
      description:
        "Your CI pipelines, live in your terminal. GitHub Actions and GitLab CI in one keyboard-driven TUI.",
      logo: {
        dark: "./src/assets/tuiaux-logo-on-dark.svg",
        light: "./src/assets/tuiaux-logo-on-light.svg",
        alt: "tuiaux",
        replacesTitle: true,
      },
      favicon: "/favicon.svg",
      social: [{ icon: "github", label: "GitHub", href: repo }],
      editLink: {
        baseUrl: "https://github.com/satisfies-labs/tuiaux-docs/edit/main/",
      },
      lastUpdated: true,
      customCss: ["./src/styles/fonts.css", "./src/styles/theme.css"],
      expressiveCode: {
        themes: ["github-dark-default", "github-light-default"],
        styleOverrides: {
          borderRadius: "0.375rem",
          borderColor: "var(--tx-line)",
          codeFontFamily: "var(--sl-font-mono)",
          uiFontFamily: "var(--sl-font)",
          frames: { shadowColor: "transparent" },
        },
      },
      head: [
        {
          tag: "meta",
          attrs: {
            property: "og:image",
            content: "https://satisfies-labs.github.io/tuiaux-docs/og.png",
          },
        },
        { tag: "meta", attrs: { name: "theme-color", content: "#0E1116" } },
      ],
      sidebar: [
        {
          label: "Start here",
          items: [{ autogenerate: { directory: "start" } }],
        },
        {
          label: "Using tuiaux",
          items: [{ autogenerate: { directory: "guides" } }],
        },
        { label: "Themes", items: [{ autogenerate: { directory: "themes" } }] },
        {
          label: "How it works",
          items: [{ autogenerate: { directory: "concepts" } }],
        },
        {
          label: "Reference",
          items: [{ autogenerate: { directory: "reference" } }],
        },
        {
          label: "Contributing",
          items: [{ autogenerate: { directory: "contributing" } }],
        },
      ],
    }),
  ],
})

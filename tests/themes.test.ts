import { describe, expect, test } from "bun:test"

import {
  cssVariables,
  loadThemes,
  parseTheme,
  previewColor,
} from "../src/lib/themes"

const valid = `name = "Tokyo Night"
author = "satisfies-labs"
variant = "dark"

[colors]
bg = "#1a1b26"
surface = "#16161e"
selection = "#292e42"
line = "#3b4261"
text = "#c0caf5"
muted = "#737aa2"
accent = "#7aa2f7"
success = "#9ece6a"
running = "#e0af68"
failure = "#f7768e"
idle = "#565f89"
`

describe("parseTheme", () => {
  test("reads a catalog theme", () => {
    const theme = parseTheme("tokyo-night", valid)
    expect(theme.id).toBe("tokyo-night")
    expect(theme.name).toBe("Tokyo Night")
    expect(theme.variant).toBe("dark")
    expect(theme.colors.success).toBe("#9ece6a")
  })

  test("names the file when a token is missing", () => {
    expect(() => parseTheme("broken", valid.replace(/^idle.*$/m, ""))).toThrow(
      /broken.*idle/,
    )
  })

  test("rejects an invalid color", () => {
    expect(() =>
      parseTheme("broken", valid.replace("#9ece6a", "green")),
    ).toThrow(/broken.*success/)
  })

  test("rejects an unknown variant", () => {
    expect(() =>
      parseTheme("broken", valid.replace('"dark"', '"dim"')),
    ).toThrow(/broken.*variant/)
  })

  test("rejects invalid TOML", () => {
    expect(() => parseTheme("broken", "name = ")).toThrow(/broken/)
  })
})

describe("previewColor", () => {
  test("keeps hex colors", () => {
    expect(previewColor("#AbCdEf", "bg")).toBe("#abcdef")
  })

  test("maps ANSI indexes to a stand-in palette", () => {
    expect(previewColor("ansi:2", "success")).toMatch(/^#[0-9a-f]{6}$/)
    expect(previewColor("ansi:1", "failure")).not.toBe(
      previewColor("ansi:2", "success"),
    )
  })

  test("maps default to the terminal's own fg / bg", () => {
    expect(previewColor("default", "bg")).not.toBe(
      previewColor("default", "text"),
    )
  })
})

describe("loadThemes", () => {
  test("loads the catalog in display order", async () => {
    const themes = await loadThemes("vendor/tuiaux-themes/themes")
    expect(themes.length).toBeGreaterThan(3)
    expect(themes.slice(0, 3).map(theme => theme.id)).toEqual([
      "tuiaux-dark",
      "tuiaux-light",
      "terminal",
    ])
    for (const theme of themes)
      expect(theme.preview.bg).toMatch(/^#[0-9a-f]{6}$/)
  })
})

describe("cssVariables", () => {
  test("exposes every preview color as a --t-* property", () => {
    const theme = parseTheme("tokyo-night", valid)
    const css = cssVariables(theme)
    expect(css).toContain("--t-bg:#1a1b26")
    expect(css).toContain("--t-success:#9ece6a")
    expect(css.split(";").filter(Boolean)).toHaveLength(11)
  })
})

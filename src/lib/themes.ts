import { readFile, readdir } from "node:fs/promises"
import { basename, join } from "node:path"
import { parse } from "smol-toml"

/** The 11 color tokens of a tuiaux theme, in the catalog's order. */
export const TOKENS = [
  "bg",
  "surface",
  "selection",
  "line",
  "text",
  "muted",
  "accent",
  "success",
  "running",
  "failure",
  "idle",
] as const

export type Token = (typeof TOKENS)[number]

const VARIANTS = ["dark", "light", "auto"] as const

export type Variant = (typeof VARIANTS)[number]

export type Colors = Readonly<Record<Token, string>>

export interface Theme {
  readonly id: string
  readonly name: string
  readonly author: string
  readonly variant: Variant
  /** Values as written in the file: `#rrggbb`, `default` or `ansi:N`. */
  readonly colors: Colors
  /** Hex colors to draw a preview with. */
  readonly preview: Colors
}

const COLOR = /^(#[0-9a-fA-F]{6}|default|ansi:(1[0-5]|[0-9]))$/

// Stand-in for a terminal palette (xterm defaults, softened): the site can't read the visitor's terminal.
const ANSI = [
  "#1c1f26",
  "#f87171",
  "#34d399",
  "#fbbf24",
  "#60a5fa",
  "#c084fc",
  "#22d3ee",
  "#cbd5e1",
  "#64748b",
  "#fca5a5",
  "#6ee7b7",
  "#fde68a",
  "#93c5fd",
  "#d8b4fe",
  "#67e8f9",
  "#f8fafc",
]

const isToken = (key: string): key is Token =>
  TOKENS.some(token => token === key)

const isVariant = (value: unknown): value is Variant =>
  VARIANTS.some(variant => variant === value)

const isTable = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value)

/** A color as a hex value a browser can draw. */
export const previewColor = (value: string, token: Token): string => {
  if (value.startsWith("#")) return value.toLowerCase()
  if (value === "default") return token === "bg" ? "#0e1116" : "#e6e8eb"
  return ANSI[Number(value.slice("ansi:".length))] ?? "#808080"
}

const mapTokens = (color: (token: Token) => string): Colors => ({
  bg: color("bg"),
  surface: color("surface"),
  selection: color("selection"),
  line: color("line"),
  text: color("text"),
  muted: color("muted"),
  accent: color("accent"),
  success: color("success"),
  running: color("running"),
  failure: color("failure"),
  idle: color("idle"),
})

const readToml = (id: string, source: string): Record<string, unknown> => {
  try {
    return parse(source)
  } catch (error) {
    throw invalid(id, `invalid TOML (${String(error)})`)
  }
}

const invalid = (id: string, reason: string): Error =>
  new Error(`Theme "${id}": ${reason}`)

/** Parses one catalog file. Throws, naming the theme, when the file breaks the catalog format. */
export const parseTheme = (id: string, source: string): Theme => {
  const { name, author, variant, colors } = readToml(id, source)
  if (typeof name !== "string" || name === "") throw invalid(id, "missing name")
  if (typeof author !== "string" || author === "")
    throw invalid(id, "missing author")
  if (!isVariant(variant))
    throw invalid(id, `variant must be one of ${VARIANTS.join(", ")}`)
  if (!isTable(colors)) throw invalid(id, "missing [colors]")

  const extra = Object.keys(colors).find(key => !isToken(key))
  if (extra !== undefined) throw invalid(id, `unknown color ${extra}`)

  const fileColors = mapTokens(token => {
    const value = colors[token]
    if (typeof value !== "string") throw invalid(id, `missing color ${token}`)
    if (!COLOR.test(value))
      throw invalid(id, `invalid color ${token} = "${value}"`)
    return value
  })

  return {
    id,
    name,
    author,
    variant,
    colors: fileColors,
    preview: mapTokens(token => previewColor(fileColors[token], token)),
  }
}

const FIRST = ["tuiaux-dark", "tuiaux-light", "terminal"]

const rank = (theme: Theme): number => {
  const index = FIRST.indexOf(theme.id)
  return index === -1 ? FIRST.length : index
}

/** Every `*.toml` theme of a directory: ours first, then by name. */
export const loadThemes = async (dir: string): Promise<Theme[]> => {
  const files = (await readdir(dir)).filter(file => file.endsWith(".toml"))
  const themes = await Promise.all(
    files.map(async file =>
      parseTheme(
        basename(file, ".toml"),
        await readFile(join(dir, file), "utf8"),
      ),
    ),
  )
  return themes.toSorted(
    (a, b) => rank(a) - rank(b) || a.name.localeCompare(b.name),
  )
}

/** Inline style that colors a terminal preview: `--t-bg:#…;--t-text:#…;…`. */
export const cssVariables = (theme: Theme): string =>
  TOKENS.map(token => `--t-${token}:${theme.preview[token]}`).join(";")

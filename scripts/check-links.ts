// Fails when a built page links to a page of this site that doesn't exist.
import { existsSync, readFileSync, readdirSync } from "node:fs"
import { join } from "node:path"

const BASE = "/tuiaux-docs/"
const DIST = "dist"

const pages = readdirSync(DIST, { recursive: true, encoding: "utf8" }).filter(
  file => file.endsWith(".html"),
)

const broken = pages.flatMap(page =>
  [...readFileSync(join(DIST, page), "utf8").matchAll(/href="([^"#?]+)/g)]
    .map(match => match[1] ?? "")
    .filter(href => href.startsWith(BASE))
    .map(href => href.slice(BASE.length))
    .filter(
      path =>
        !existsSync(join(DIST, path)) &&
        !existsSync(join(DIST, path, "index.html")),
    )
    .map(path => `${page} → ${BASE}${path}`),
)

if (broken.length > 0) {
  console.error(`Broken links:\n${[...new Set(broken)].join("\n")}`)
  process.exit(1)
}

console.log(`Links OK in ${pages.length} pages.`)

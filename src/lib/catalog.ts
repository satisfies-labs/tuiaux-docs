import { loadThemes } from "./themes"

/** The tuiaux-themes catalog, read once per build from the submodule. */
export const catalog = await loadThemes("vendor/tuiaux-themes/themes")

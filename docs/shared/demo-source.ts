/**
 * @file
 * Single source of truth for where a demo's source file lives. Shared by
 * `docs/demo.vue` (code preview) and `scripts/inline-demos.ts` (markdown output)
 * so both always point at the same file.
 */

/**
 * Builds the path of a demo's source file, relative to the `demos` folder.
 *
 * When this layout changes, also update the `import.meta.glob` patterns in
 * `docs/demo.vue`, since Vite requires them to be literal strings.
 * @param library Demo folder under `docs/demos`.
 * @param name Example filename without its extension. Omit for a single-entry demo.
 * @returns `<library>/src/examples/<name>.vue` for a named example, otherwise `<library>/src/App.vue`.
 */
export function getDemoSourcePath(library: string, name?: string): string {
  return name
    ? `${library}/src/examples/${name}.vue`
    : `${library}/src/App.vue`
}

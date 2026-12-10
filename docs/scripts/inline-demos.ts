import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { getDemoSourcePath } from '../shared/demo-source'

/**
 * @file
 * Replaces every `docs-demo` usage in a page's serialized markdown with the demo's source.
 * Used by the `ai-ready:page:markdown` Nuxt hook, so the prerendered `.md` files and
 * `llms-full.txt` contain the code that the `docs-demo` component shows on the page.
 * Read-only: it only reads files inside `demos/`.
 */

const LOG_PREFIX = '[scripts:inline-demos]'

// <root>/scripts/inline-demos.ts -> <root>/demos
const demosDir = fileURLToPath(new URL('../demos', import.meta.url))

/** Running totals for the summary logged when the build closes. */
const stats = { demos: 0, pages: 0, unresolved: 0 }

/* eslint-disable jsdoc/check-indentation, jsdoc/lines-before-block */
/**
 * Matches one `docs-demo` usage exactly as the markdown serializer writes it, either
 * `<docs-demo library="x" name="y">...</docs-demo>` or the self-closing `<docs-demo library="x" />`.
 *
 * Reading the pattern left to right:
 * - `<docs-demo` is the opening tag name.
 * - `(?=[\s/>])` is a lookahead: the next character must be whitespace, `/` or `>`.
 *   It consumes nothing and stops `<docs-demo-other>` from matching.
 * - `([^>]*?)` is group 1, the attributes: any characters except `>`, taken lazily
 *   (as few as possible) so a self-closing tag ends at its own `/>`.
 * - `(?:\/>|>[\s\S]*?<\/docs-demo>)` then needs exactly one of:
 *   - `\/>`: the self-closing end.
 *   - `>[\s\S]*?<\/docs-demo>`: the end of the opening tag, then the body up to the first
 *     closing tag. `[\s\S]` means "any character, including newlines" (`.` skips them) and
 *     `*?` is lazy, so the match stops at the first `</docs-demo>` and never runs into the
 *     next usage. The serializer leaves the body empty.
 * - The `g` flag finds every usage on the page, not just the first.
 */
/* eslint-enable jsdoc/check-indentation, jsdoc/lines-before-block */
const demoTag = /<docs-demo(?=[\s/>])([^>]*?)(?:\/>|>[\s\S]*?<\/docs-demo>)/g

/**
 * Replaces each `docs-demo` usage with a fenced `vue` block holding the demo's source.
 * Usages whose file cannot be found are left untouched and reported with a warning.
 * @param markdown Serialized page markdown.
 * @param route Page route, shown in warnings.
 * @returns The markdown with every resolvable demo inlined.
 */
export async function inlineDemos(markdown: string, route = 'unknown page') {
  // The hook runs once per page, so the first call marks the start of the run.
  if (stats.pages++ === 0) {
    console.log(`${LOG_PREFIX} Inlining docs-demo sources...`)
  }

  // Read every demo on the page in parallel, in document order.
  const usages = markdown.matchAll(demoTag).toArray()
  const sources = await Promise.all(usages.map((usage) => readSource(usage[1] ?? '')))

  // `replace` visits the matches in the same order as `matchAll`, so `index` lines up with `sources`.
  let index = 0

  // A replacer function is used so `$` characters in the source are never read as replacement patterns.
  return markdown.replaceAll(demoTag, (usage) => {
    const source = sources[index++]

    if (!source) {
      stats.unresolved++
      console.warn(`${LOG_PREFIX} ${route}: no source file for "${usage.split('\n', 1)[0]}"`)

      return usage
    }

    stats.demos++

    // A longer fence keeps the block intact if the source itself contains ```.
    const fence = source.includes('```') ? '````' : '```'

    return `${fence}vue\n${source}\n${fence}`
  })
}

/**
 * Logs a one-line summary of the run. Wired to the Nuxt `close` hook. It prints nothing
 * when no page went through `inlineDemos`, such as in the dev server or `nuxt prepare`.
 */
export function logInlineDemosSummary() {
  if (stats.pages === 0) {
    return
  }

  const unresolved = stats.unresolved ? `, ${stats.unresolved} unresolved` : ''

  console.log(`${LOG_PREFIX} Done: ${stats.pages} page(s) scanned, ${stats.demos} demo(s) inlined${unresolved}.`)
}

/**
 * Reads one attribute from the attribute text of an opening tag.
 *
 * The pattern is `\s<name>="([^"]*)"`: whitespace first (so `data-name="x"` never matches
 * `name`), then `name="`, then group 1 captures everything up to the next quote. The
 * serializer always writes double-quoted values.
 * @param attributes Attribute text, such as ` library="native" name="inputs"`.
 * @param name Attribute to read, such as `name`.
 * @returns The attribute value, or `undefined` when the attribute is absent.
 */
function getAttribute(attributes: string, name: string) {
  return attributes.match(new RegExp(String.raw`\s${name}="([^"]*)"`))?.[1]
}

/**
 * Reads the source file a `docs-demo` usage points to, using the same path rule as the component.
 * @param attributes Attribute text of the usage; `library` is required and `name` is optional.
 * @returns The trimmed file contents, or `undefined` when `library` is missing or the file cannot be read.
 */
async function readSource(attributes: string) {
  const library = getAttribute(attributes, 'library')

  if (!library) {
    return
  }

  const file = path.join(demosDir, getDemoSourcePath(library, getAttribute(attributes, 'name')))

  try {
    const content = await readFile(file, 'utf8')

    return content.trim()
  } catch {
    // A missing file is reported by the caller as an unresolved usage.
  }
}

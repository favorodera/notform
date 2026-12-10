import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { getDemoSourcePath } from '../shared/demo-source'

/**
 * @file
 * Replaces every `docs-demo` usage in a page's serialized markdown with the demo's source.
 * Used by the `ai-ready:page:markdown` Nuxt hook, so the prerendered `.md` files and
 * `llms-full.txt` contain the code that `docs/demo` shows on the page.
 * Read-only: it only reads files inside `demos/`.
 */

// <root>/scripts/inline-demos.ts -> <root>/demos
const demosDir = fileURLToPath(new URL('../demos', import.meta.url))

/**
 * Matches every usage of the component as the markdown serializer writes it:
 * `<docs-demo ...>...</docs-demo>`, or the self-closing `<docs-demo ... />`.
 *
 * Group 1 = the attributes.
 */
const demoTag = /<docs-demo(?=[\s/>])([^>]*?)(?:\/>|>[\s\S]*?<\/docs-demo>)/g

/**
 * Matches the start of a usage in either serialized form (`<docs-demo` tag or
 * `::docs-demo` block). Used only to detect usages the pattern above missed.
 */
const anyDemoUsage = /<docs-demo(?=[\s/>])|^[ \t]*:+docs-demo/gm

/**
 * Replaces each `docs-demo` usage with a fenced `vue` block holding the demo's source.
 * @param markdown Serialized page markdown.
 * @param route Page route, included in warnings.
 * @returns The markdown with every resolvable demo inlined. Usages that cannot be
 * resolved are kept as they were and reported with a warning.
 */
export async function inlineDemos(markdown: string, route = 'unknown page') {
  let result = markdown
  let unresolved = 0

  const reversedMatches = markdown
    .matchAll(demoTag)
    .toArray()
    .toReversed()

  // Replace from the end so the indexes of earlier matches stay valid.
  for (const match of reversedMatches) {
    const parsedProps = parseProps(match[1] ?? '')

    // eslint-disable-next-line no-await-in-loop
    const source = await readSource(parsedProps)

    // Usages that cannot be resolved are left exactly as they were.
    if (!source) {
      unresolved++
      console.warn(`[docs:inline-demos] ${route}: no source file for "${match[0].split('\n', 1)[0]}"`)
      continue
    }

    const fence = source.includes('```') ? '````' : '```'
    const start = match.index

    result = `${result.slice(0, start)}${fence}vue\n${source}\n${fence}${result.slice(start + match[0].length)}`
  }

  // Safety net: usages the pattern above did not recognise at all.
  const leftover = (result.match(anyDemoUsage) ?? []).length

  if (leftover > unresolved) {
    console.warn(`[docs:inline-demos] ${route}: ${leftover - unresolved} docs-demo usage(s) were not recognised`)
  }

  return result
}

/**
 * Parses the attributes of a `docs-demo` tag, such as `library="native" name="inputs"`.
 * @param text Raw attribute text taken from the opening tag.
 * @returns Attribute names mapped to their string values.
 */
function parseProps(text: string) {
  const props: Record<string, string> = {}

  for (const match of text.matchAll(/:?([\w-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+))/g)) {
    // eslint-disable-next-line typescript/no-non-null-assertion
    props[match[1]!] = match[2] ?? match[3] ?? match[4] ?? ''
  }

  return props
}

/**
 * Reads the demo source file that a `docs-demo` usage points to.
 * @param props Parsed props of the usage; `library` is required, `name` is optional.
 * @returns The trimmed file contents, or `undefined` when `library` is missing or the file cannot be read.
 */
async function readSource(props: Record<string, string>) {
  const { library, name } = props

  if (!library) {
    return
  }

  try {
    const content = await readFile(path.join(demosDir, getDemoSourcePath(library, name)), 'utf8')

    return content.trim()
  } catch {
    // Allow errors fall through
  }
}

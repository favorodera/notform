import type { TOCEntry } from 'vuesho/client'

/**
 * Converts a heading to plain text. Headings with inline formatting are stored as nested nodes.
 * @param title The title of a table of contents entry.
 * @returns The plain text.
 */
export function headingText(title: TOCEntry['title']): string {
  return typeof title === 'string'
    ? title
    : title.map((part) => (typeof part === 'string' ? part : headingText(part.children))).join('')
}

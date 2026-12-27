import type { TOCEntry } from 'vuesho/client'

/**
 * Reads a heading as plain text. One with code or bold in it comes in parts.
 * @param title The heading.
 * @returns Its text.
 */
export function headingText(title: TOCEntry['title']): string {
  return typeof title === 'string'
    ? title
    : title.map((part) => (typeof part === 'string' ? part : headingText(part.children))).join('')
}

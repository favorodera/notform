import type { Collections } from '@nuxt/content'

/**
 * Collection names used by the docs app.
 * @remarks
 * Search and navigation use this shared list.
 */
export const contentCollectionNames: (keyof Collections)[] = [ 'docs' ]

/** Content collection name declared in the documentation application. */
export type ContentCollectionName = typeof contentCollectionNames[number]

/**
 * Checks whether a value names a content collection.
 * @param value Route segment or collection name to validate.
 * @returns `true` when the value is a declared collection name.
 * @example
 * ```ts
 * if (isContentCollectionName('docs')) {
 *    // Load docs collection navigation.
 * }
 * ```
 */
export function isContentCollectionName(value: ContentCollectionName | string): value is ContentCollectionName {
  return contentCollectionNames.includes(value as ContentCollectionName)
}

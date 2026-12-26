import type { ContentNavigationItem } from '@nuxt/content'
import type { MaybeRefOrGetter } from 'vue'
import type { ContentCollectionName } from '#shared/content-collections'

/**
 * Loads a Nuxt Content collection's navigation tree.
 * @param collection Collection key, or a reactive getter for it.
 * @param shouldFetchImmediately Fetch during setup; set `false` for manual execution.
 * @returns Async data containing the collection navigation.
 * @remarks
 * Fetches JSON from `/api/content/:collection/navigation`.
 * @example
 * ```ts
 * const navigation = useCollectionNavigation('docs')
 * await navigation.execute()
 * ```
 */
export function useCollectionNavigation(collection: MaybeRefOrGetter<ContentCollectionName | undefined>, shouldFetchImmediately = true) {
  return useAsyncData<ContentNavigationItem[]>(
    () => `${toValue(collection) ?? 'none'}-navigation`,
    async () => {
      const resolvedCollection = toValue(collection)

      if (!resolvedCollection) {
        return []
      }

      return $fetch<ContentNavigationItem[]>(`/api/content/${resolvedCollection}/navigation`)
    },
    {
      default() {
        return []
      },
      immediate: shouldFetchImmediately,
      watch: [
        () => toValue(collection),
      ],
    },
  )
}

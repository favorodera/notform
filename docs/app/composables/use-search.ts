import type { ContentNavigationItem } from '@nuxt/content'
import type { ContentSearchFile, ContentSearchLink } from '@nuxt/ui'
import { contentCollectionNames } from '#shared/content-collections'
import { siteConfig } from '#shared/site'

/**
 * Creates shared docs search and navigation state.
 * @returns Search state for the documentation header.
 * @remarks
 * Requests navigation and search text only when the palette opens. The browser
 * receives JSON instead of the content database.
 * `links` contains Releases and the top-level docs sections.
 * @example
 * ```ts
 * const search = useSearch()
 *
 * search.links.value[0]?.label // 'Releases'
 * ```
 */
export function useSearch() {
  const contentSearch = useContentSearch()

  // Keep each collection's navigation for combined search results.
  const collectionsNavigations = contentCollectionNames.map((collection) => {
    return useCollectionNavigation(collection, false)
  })

  const sections = useLazyAsyncData<ContentSearchFile[]>(
    'content-search-sections',
    async () => {
      const results = await Promise.all(contentCollectionNames.map((collection) => {
        return $fetch<ContentSearchFile[]>(`/api/content/${collection}/search`)
      }))

      return results.flat()
    },
    {
      default() {
        return []
      },
      immediate: false,
      server: false,
    },
  )

  const collectionNavigation = computed(() => {
    return collectionsNavigations.flatMap((navigation) => {
      return navigation.data.value
    })
  })

  const links = computed<ContentSearchLink[]>(() => {
    const { releases } = siteConfig.links

    // Collection navigation provides each top-level section.
    const sectionLinks = collectionNavigation.value.map((section) => {
      return {
        description: siteConfig.docs.sectionDescriptions[section.path],
        label: section.title,
        to: getFirstPagePath(section),
      }
    })

    return [
      {
        description: releases.description,
        external: true,
        label: releases.label,
        to: releases.to,
      },
      ...sectionLinks,
    ]
  })

  watch(contentSearch.open, async (isOpen) => {
    if (!isOpen) {
      return
    }

    const requests: Promise<unknown>[] = []

    if (sections.status.value === 'idle') {
      requests.push(sections.execute())
    }

    for (const navigation of collectionsNavigations) {
      if (navigation.status.value === 'idle') {
        requests.push(navigation.execute())
      }
    }

    await Promise.all(requests)
  }, { immediate: true })

  return {
    files: sections.data,
    links,
    navigation: collectionNavigation,
    status: sections.status,
  }
}

/**
 * Finds the first page in a navigation branch.
 * @param item Navigation item for a section, or for a page inside one.
 * @returns First leaf path, or the item's path when it has no children.
 * @remarks
 * Numeric file prefixes determine Nuxt Content's navigation order.
 * @example
 * ```ts
 * getFirstPagePath(gettingStartedSection)
 * // '/docs/getting-started/introduction'
 * ```
 */
function getFirstPagePath(item: ContentNavigationItem): string {
  const [firstChild] = item.children ?? []

  return firstChild ? getFirstPagePath(firstChild) : item.path
}

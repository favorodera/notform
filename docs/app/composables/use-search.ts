import type { ContentNavigationItem } from '@nuxt/content'
import type { ContentSearchFile, ContentSearchLink } from '@nuxt/ui'
import { contentCollectionNames } from '#shared/content-collections'
import { siteConfig } from '#shared/site'

/**
 * Creates the shared documentation search and collection navigation state.
 * @returns Search state for the documentation header.
 * @remarks
 * Nothing is requested until the search palette opens. Then two small requests
 * run: the navigation tree and the text sections of every collection. Both are
 * plain JSON from `/api/content/*`, so the browser never downloads the content
 * database or builds a SQLite index. The palette filters the sections with
 * Fuse.js.
 *
 * `links` is the first group in the palette: the releases, then one entry per
 * top-level documentation section. Each section entry uses the section's title,
 * links to its first page, and takes its description from
 * `siteConfig.docs.sectionDescriptions`.
 * @example
 * ```ts
 * const search = useSearch()
 *
 * search.links.value[0]?.label // 'Releases'
 * ```
 */
export function useSearch() {
  const contentSearch = useContentSearch()

  // Keep navigation state for each collection so search can combine its results.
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

    // The collection navigation holds the top-level sections of each collection.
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
 * Finds the first page inside a navigation section.
 * @param item Navigation item for a section, or for a page inside one.
 * @returns Path of the first leaf page, or the item's own path when it has no
 * children.
 * @remarks
 * Nuxt Content orders navigation by the numeric prefixes of files and folders,
 * so the first leaf is the page a reader should open first.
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

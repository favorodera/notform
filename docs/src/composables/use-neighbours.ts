import { computed } from 'vue'
import { useRoute } from 'vuesho/client'
import { useFooterItems } from 'vuesho/ui/utils/use-footer-items'

/**
 * The pages before and after the current one, in the order of the sidebar.
 * @returns Both pages, each missing at its end of the docs.
 */
export function useNeighbours() {
  const items = useFooterItems()
  const route = useRoute()

  return computed(() => {
    const index = items.value.findIndex((item) => item.url === route.path)

    return index === -1 ? {} : { next: items.value[index + 1], previous: items.value[index - 1] }
  })
}

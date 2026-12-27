import { computed } from 'vue'
import { useRoute } from 'vuesho/client'
import { useFooterItems } from 'vuesho/ui/utils/use-footer-items'

/**
 * Returns the previous and next page, in sidebar order.
 * @returns The previous and next page, undefined at either end.
 */
export function useNeighbours() {
  const items = useFooterItems()
  const route = useRoute()

  return computed(() => {
    const index = items.value.findIndex((item) => item.url === route.path)

    return index === -1 ? {} : { next: items.value[index + 1], previous: items.value[index - 1] }
  })
}

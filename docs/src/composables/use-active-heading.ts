import type { TOCEntry } from 'vuesho/client'
import { computed, onMounted, onScopeDispose, shallowRef, watch } from 'vue'

/**
 * Tracks the active heading: the last one above the top third of the viewport.
 * @param toc The headings of the page.
 * @returns The index of the active heading. Defaults to the first one.
 */
export function useActiveHeading(toc: () => TOCEntry[]) {
  const passed = shallowRef(0)

  function update() {
    const isAtEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 2

    passed.value = isAtEnd
      ? toc().length - 1
      : toc().findLastIndex(({ url }) => {
          const id = decodeURIComponent(url.slice(1))

          const heading = document.getElementById(id)

          return heading && heading.getBoundingClientRect().top < innerHeight / 3
        })
  }

  onMounted(() => {
    update()
    // An `IntersectionObserver` reports nothing while no heading is visible, as in a long section.
    // eslint-disable-next-line unicorn/prefer-observer-apis
    addEventListener('scroll', update, { passive: true })
    onScopeDispose(() => {
      removeEventListener('scroll', update)
    })
  })

  watch(toc, update, { flush: 'post' })

  return computed(() => Math.max(0, passed.value))
}

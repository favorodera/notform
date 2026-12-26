import type { TOCEntry } from 'vuesho/client'
import { computed, onMounted, onScopeDispose, shallowRef, watch } from 'vue'

/**
 * Finds the section that is being read: the last heading above the upper third of the screen.
 * @param toc The headings of the page.
 * @returns The place of the heading in the list. The first one until the page scrolls past another.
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
    // An observer reports only the headings on screen, and a long section has none.
    // eslint-disable-next-line unicorn/prefer-observer-apis
    addEventListener('scroll', update, { passive: true })
    onScopeDispose(() => {
      removeEventListener('scroll', update)
    })
  })

  watch(toc, update, { flush: 'post' })

  return computed(() => Math.max(0, passed.value))
}

<script setup lang="ts">
import { ArrowUpRightIcon, CircleArrowUpIcon } from '@lucide/vue'
import { type ContentPage, Link } from 'vuesho/client'

const props = defineProps<{ page: ContentPage }>()

const linkClass = 'quiet-link flex items-center gap-2.5 [&_svg]:size-4'

function scrollToTop() {
  const isStill = matchMedia('(prefers-reduced-motion: reduce)').matches

  scrollTo({ behavior: isStill ? 'instant' : 'smooth', top: 0 })
}
</script>

<template>
  <div class="grid justify-items-start gap-3 text-[0.8125rem]">
    <Link
      v-if="props.page.pageData.markdownUrl"
      external
      :href="props.page.pageData.markdownUrl"
      :class="linkClass"
    >
      <ArrowUpRightIcon aria-hidden="true" />
      Open as Markdown
    </Link>

    <button
      type="button"
      class="max-xl:hidden"
      :class="linkClass"
      @click="scrollToTop"
    >
      <CircleArrowUpIcon aria-hidden="true" />
      Scroll to top
    </button>
  </div>
</template>

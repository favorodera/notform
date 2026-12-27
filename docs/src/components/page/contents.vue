<script setup lang="ts">
import type { ContentPage } from 'vuesho/client'
import { useActiveHeading } from '@/composables/use-active-heading'
import { headingText } from '@/utils/heading-text'

const props = defineProps<{ page: ContentPage }>()

const active = useActiveHeading(() => props.page.toc)
</script>

<!-- eslint-disable vue/no-root-v-if -- a page with one heading needs no list of them -->
<template>
  <nav
    v-if="props.page.toc.length > 1"
    aria-labelledby="page-contents"
    class="text-[0.8125rem]/5"
  >
    <h2
      id="page-contents"
      class="mbe-2.5 group-label"
    >
      On this page
    </h2>

    <ul>
      <li
        v-for="(entry, index) in props.page.toc"
        :key="entry.url"
      >
        <a
          :href="entry.url"
          :aria-current="index === active ? 'location' : undefined"
          class="block py-0.75 quiet-link"
          :class="{ 'indent-3': entry.depth > 2 }"
        >{{ headingText(entry.title) }}</a>
      </li>
    </ul>
  </nav>
</template>

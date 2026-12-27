<script setup lang="ts">
import type { Item } from 'vuesho/page-tree'
import { ChevronLeft, ChevronRight } from '@lucide/vue'
import { Link } from 'vuesho/client'
import { button } from '@/ui/button'

const props = defineProps<{ next?: Item, previous?: Item }>()
</script>

<template>
  <Link
    v-if="props.previous"
    :href="props.previous.url"
    aria-label="Previous page"
    :class="button({ size: 'icon' })"
  >
    <ChevronLeft aria-hidden="true" />
  </Link>

  <Link
    v-if="props.next"
    :href="props.next.url"
    aria-label="Next page"
    :class="button({ size: 'icon' })"
  >
    <ChevronRight aria-hidden="true" />
  </Link>
</template>

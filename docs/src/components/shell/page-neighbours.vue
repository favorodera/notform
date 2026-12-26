<script setup lang="ts">
import type { Item } from 'vuesho/page-tree'
import { Link } from 'vuesho/client'
import { RenderNode } from 'vuesho/ui/layouts/shared'

type Neighbour = Pick<Item, 'name' | 'url'>

const props = defineProps<{ next?: Neighbour, previous?: Neighbour }>()
</script>

<template>
  <nav
    aria-label="Previous and next page"
    class="
      mbs-20 flex justify-between gap-4 pbs-6 text-sm

      not-empty:border-bs
    "
  >
    <Link
      v-if="props.previous"
      :href="props.previous.url"
      class="
        underline-offset-4

        hover:underline
      "
    >
      <span class="mbe-1 block text-[0.8125rem] text-muted-foreground">Previous</span>

      <RenderNode :node="props.previous.name" />
    </Link>

    <Link
      v-if="props.next"
      :href="props.next.url"
      class="
        ms-auto text-end underline-offset-4

        hover:underline
      "
    >
      <span class="mbe-1 block text-[0.8125rem] text-muted-foreground">Next</span>

      <RenderNode :node="props.next.name" />
    </Link>
  </nav>
</template>

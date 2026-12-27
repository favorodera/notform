<script setup lang="ts">
import { Link } from 'vuesho/client'
import { gfm } from 'vuesho/markdown/gfm'
import { createMarkdownRenderer } from 'vuesho/ui/markdown'
import Expandable from '@/components/expandable.vue'

const props = defineProps<{ notes: string }>()

const { Markdown } = createMarkdownRenderer({ markdownItPlugins: [ gfm ] })
</script>

<template>
  <Expandable
    name="release"
    :is-long="props.notes.split('\n').length > 16"
    class="max-inline-3xl"
  >
    <div
      class="
        prose

        [&_h3]:first:mbs-0!
      "
    >
      <Markdown :components="{ a: Link }">
        {{ props.notes }}
      </Markdown>
    </div>
  </Expandable>
</template>

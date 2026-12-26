<script setup lang="ts">
import { computed, shallowRef, useId, useTemplateRef } from 'vue'
import { Link } from 'vuesho/client'
import { gfm } from 'vuesho/markdown/gfm'
import { createMarkdownRenderer } from 'vuesho/ui/markdown'
import { ChevronDown } from '@/ui/icons'

/** The notes of a release. Long ones start short, and open in place. */
const props = defineProps<{ notes: string }>()

const { Markdown } = createMarkdownRenderer({ markdownItPlugins: [ gfm ] })

const id = useId()
const isLong = computed(() => props.notes.split('\n').length > 16)
const isOpen = shallowRef(false)
const root = useTemplateRef('root')

function toggle() {
  isOpen.value = !isOpen.value

  // A long release leaves the reader far below it when it closes.
  if (!isOpen.value && (root.value?.getBoundingClientRect().top ?? 0) < 0) root.value?.scrollIntoView()
}
</script>

<template>
  <div
    ref="root"
    class="scroll-mbs-24 max-inline-3xl min-inline-0"
  >
    <div
      :id="id"
      class="
        prose overflow-y-clip transition-[height] duration-500 ease-out

        [&_h3]:first:mbs-0!
      "
      :class="isLong && !isOpen ? 'mask-b-from-30% block-72' : 'block-auto'"
      @focusin="isOpen = true"
    >
      <Markdown :components="{ a: Link }">
        {{ props.notes }}
      </Markdown>
    </div>

    <button
      v-if="isLong"
      type="button"
      :aria-expanded="isOpen"
      :aria-controls="id"
      class="
        group mbs-6 flex items-center gap-2 font-mono text-[0.8125rem]
        quiet-link
      "
      @click="toggle"
    >
      <ChevronDown
        aria-hidden="true"
        class="
          transition-transform block-3.5 inline-3.5

          group-aria-expanded:rotate-180
        "
      />
      {{ isOpen ? 'Collapse release' : 'Expand release' }}
    </button>
  </div>
</template>

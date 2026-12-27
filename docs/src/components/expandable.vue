<script setup lang="ts">
import { ChevronDown } from '@lucide/vue'
import { computed, onMounted, shallowRef, useId, useTemplateRef } from 'vue'

/** Holds something that can be long. Then it starts short, and opens in place. */
const props = withDefaults(defineProps<{

  /** Whether it is long, for a page from the server. Without it, its height decides once it is there. */
  isLong?: boolean

  /** What it holds, for the button. */
  name: string
}>(), { isLong: undefined })

const id = useId()
const isTall = shallowRef(false)
const isOpen = shallowRef(false)

/** Only what a reader does moves. Folding it before it shows does not. */
const isAnimated = shallowRef(false)
const hasFold = computed(() => props.isLong ?? isTall.value)
const root = useTemplateRef('root')
const content = useTemplateRef('content')

onMounted(() => {
  isTall.value = (content.value?.scrollHeight ?? 0) > 560
})

function toggle() {
  isAnimated.value = true
  isOpen.value = !isOpen.value

  // Folded code shows its first lines, wherever a reader had scrolled it to.
  content.value?.querySelector('.fd-scroll-container')?.scrollTo({ top: 0 })

  // What was long leaves the reader far below it when it closes.
  if (!isOpen.value && (root.value?.getBoundingClientRect().top ?? 0) < 0) root.value?.scrollIntoView()
}

// The keyboard can reach what the fold hides. A click only reaches what shows.
function openForKeyboard(event: FocusEvent) {
  if ((event.target as HTMLElement).matches(':focus-visible')) isOpen.value = true
}
</script>

<template>
  <div
    ref="root"
    class="scroll-mbs-24 min-inline-0"
  >
    <div
      :id="id"
      ref="content"
      class="overflow-y-clip"
      :class="[
        isAnimated && 'transition-[height] duration-500 ease-out',
        hasFold && !isOpen
          ? `
            mask-b-from-30% block-72

            [&_.fd-scroll-container]:overflow-hidden
          `
          : 'block-auto',
      ]"
      @focusin="openForKeyboard"
    >
      <slot />
    </div>

    <button
      v-if="hasFold"
      type="button"
      :aria-expanded="isOpen"
      :aria-controls="id"
      class="
        group flex items-center gap-2 py-4 font-mono text-[0.8125rem] quiet-link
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
      {{ isOpen ? 'Collapse' : 'Expand' }} {{ props.name }}
    </button>
  </div>
</template>

<script setup lang="ts">
import { ChevronDown } from '@lucide/vue'
import { computed, onMounted, shallowRef, useId, useTemplateRef } from 'vue'

/** Collapses long content behind a toggle button. */
const props = withDefaults(defineProps<{

  /** Whether the content is long, for server rendering. Measured on mount when omitted. */
  isLong?: boolean

  /** Name of the content, used in the button label. */
  name: string
}>(), { isLong: undefined })

const id = useId()
const isTall = shallowRef(false)
const isOpen = shallowRef(false)

/** Enables the transition after the first toggle, so the initial collapse is not animated. */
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

  // Resets the scroll position, so collapsed code shows its first lines.
  content.value?.querySelector('.fd-scroll-container')?.scrollTo({ top: 0 })

  // Collapsing long content would otherwise leave the viewport far below it.
  if (!isOpen.value && (root.value?.getBoundingClientRect().top ?? 0) < 0) root.value?.scrollIntoView()
}

// Expands when keyboard focus moves into content that is hidden by the fold.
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

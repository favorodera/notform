<script setup lang="ts">
const props = withDefaults(defineProps<{
  title?: string
  type?: 'error' | 'info' | 'success' | 'warn'
}>(), { title: undefined, type: 'info' })

const tones = {
  error: '[--tone:var(--destructive)]',
  info: '[--tone:var(--info)]',
  success: '[--tone:var(--success)]',
  warn: '[--tone:var(--warning)]',
}
</script>

<template>
  <div
    role="note"
    class="my-6! border border-(--tone)/25 bg-(--tone)/7 px-4 py-3"
    :class="tones[props.type]"
  >
    <p
      v-if="props.title"
      class="mbs-0! mbe-1! font-medium text-(--tone)"
    >
      {{ props.title }}
    </p>

    <div class="block-body">
      <slot />
    </div>
  </div>
</template>

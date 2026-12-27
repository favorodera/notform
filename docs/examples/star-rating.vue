<script setup lang="ts">
defineProps<{ value: number }>()

const emit = defineEmits<{ leave: [], rate: [ value: number ] }>()

function onFocusout(event: FocusEvent) {
  const group = event.currentTarget as HTMLElement

  // Moving from star to star is not leaving.
  if (!group.contains(event.relatedTarget as Node | null)) {
    emit('leave')
  }
}
</script>

<template>
  <div
    role="group"
    aria-label="Rating"
    @focusout="onFocusout"
  >
    <button
      v-for="star in 5"
      :key="star"
      type="button"
      :aria-label="`${star} of 5`"
      :aria-pressed="star === value"
      @click="emit('rate', star)"
    >
      {{ star <= value ? '★' : '☆' }}
    </button>
  </div>
</template>

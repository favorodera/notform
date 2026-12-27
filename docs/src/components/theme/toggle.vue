<script setup lang="ts">
import { MonitorIcon, Moon, Sun } from '@lucide/vue'
import { onMounted, shallowRef } from 'vue'
import { useColorMode } from 'vuesho/client'

const { preference } = useColorMode()

// The server does not know the reader's choice, so it is marked once the page runs.
const isMounted = shallowRef(false)

onMounted(() => {
  isMounted.value = true
})

const choices = [
  { icon: MonitorIcon, label: 'Follow the system', value: 'system' },
  { icon: Sun, label: 'Light', value: 'light' },
  { icon: Moon, label: 'Dark', value: 'dark' },
] as const
</script>

<template>
  <div
    role="group"
    aria-label="Colours"
    class="flex"
  >
    <button
      v-for="choice in choices"
      :key="choice.value"
      type="button"
      :aria-label="choice.label"
      :aria-pressed="isMounted && preference === choice.value"
      class="
        grid place-items-center text-muted-foreground transition-colors block-8
        inline-8

        hover:text-foreground

        aria-pressed:bg-foreground/8 aria-pressed:text-foreground
      "
      @click="preference = choice.value"
    >
      <component
        :is="choice.icon"
        aria-hidden="true"
        class="block-4 inline-4"
      />
    </button>
  </div>
</template>

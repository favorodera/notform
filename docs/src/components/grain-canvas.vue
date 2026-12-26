<script setup lang="ts">
import { useTemplateRef } from 'vue'
import { type Paint, useGrain } from '@/composables/use-grain'

const props = defineProps<{ ignoresPointer?: boolean, paint: Paint }>()

useGrain(useTemplateRef<HTMLCanvasElement>('canvas'), () => props)
</script>

<template>
  <canvas
    ref="canvas"
    aria-hidden="true"
  />
</template>

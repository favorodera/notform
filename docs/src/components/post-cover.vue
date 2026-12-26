<script setup lang="ts">
import GrainCanvas from '@/components/grain-canvas.vue'
import { paintCover } from '~/site/paint'

const props = defineProps<{ title: string }>()
</script>

<template>
  <!-- The key makes a new drawing when the reader goes from one post to the next. -->
  <div class="overflow-clip surface">
    <GrainCanvas
      :key="props.title"
      :paint="paintCover(props.title)"
      ignores-pointer
      class="block-full inline-full"
    />
  </div>
</template>

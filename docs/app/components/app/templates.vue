<script setup lang="ts">
import { siteConfig } from '#shared/site'

const props = defineProps<{
  category: keyof typeof siteConfig.templates
}>()

const resolvedTemplates = computed(() => {
  return siteConfig.templates[props.category]
})
</script>

<template>
  <div
    class="
      grid grid-cols-1 gap-5

      sm:grid-cols-2
    "
  >
    <AppCard
      v-for="template, index in resolvedTemplates"
      :key="index"
      :title="template.label"
      :description="template.description"
      :to="template.url"
      external
    />
  </div>
</template>

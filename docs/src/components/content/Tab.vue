<script setup lang="ts">
import { TabsPanel } from '@ui-sdk/vue/tabs'
import { tabs } from '@/ui/tabs'

const props = defineProps<{ value: string }>()
</script>

<template>
  <TabsPanel
    :value="props.value"
    :class="tabs().panel({ class: 'block-body p-4 has-[>figure:only-child]:p-0' })"
  >
    <slot />
  </TabsPanel>
</template>

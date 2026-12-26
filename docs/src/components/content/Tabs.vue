<script setup lang="ts">
import { Tabs, TabsList, TabsTab } from '@ui-sdk/vue/tabs'
import { tabs } from '@/ui/tabs'

const props = withDefaults(defineProps<{
  items: string[]

  /** Names the row of tabs for screen readers. */
  label?: string
}>(), { label: 'Alternatives' })

const css = tabs()
</script>

<template>
  <Tabs
    :default-value="props.items[0]"
    :class="css.root({ class: 'my-6!' })"
  >
    <TabsList
      :aria-label="props.label"
      :class="css.list({ class: 'not-prose' })"
    >
      <TabsTab
        v-for="item in props.items"
        :key="item"
        :value="item"
        :class="css.tab()"
      >
        {{ item }}
      </TabsTab>
    </TabsList>

    <slot />
  </Tabs>
</template>

<script setup lang="ts">
import { ChevronDown } from '@lucide/vue'
import { AccordionHeader, AccordionItem, AccordionPanel, AccordionTrigger } from '@ui-sdk/vue/accordion'

const props = defineProps<{ title: string }>()
</script>

<template>
  <AccordionItem
    :value="props.title"
    class="border-be"
  >
    <AccordionHeader class="not-prose">
      <AccordionTrigger
        class="
          group flex items-center justify-between gap-4 py-2.5 text-start
          font-medium inline-full min-block-11
        "
      >
        {{ props.title }}

        <ChevronDown
          aria-hidden="true"
          class="
            shrink-0 text-muted-foreground transition-transform block-4 inline-4

            group-data-open:rotate-180
          "
        />
      </AccordionTrigger>
    </AccordionHeader>

    <AccordionPanel>
      <div class="block-body pbe-4">
        <slot />
      </div>
    </AccordionPanel>
  </AccordionItem>
</template>

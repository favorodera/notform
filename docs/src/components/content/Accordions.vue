<script setup lang="ts">
import { Accordion } from '@ui-sdk/vue/accordion'
</script>

<template>
  <Accordion
    multiple
    class="my-6! border-bs"
  >
    <slot />
  </Accordion>
</template>

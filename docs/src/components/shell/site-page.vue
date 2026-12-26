<script setup lang="ts">
import SiteFooter from './site-footer.vue'
import SiteHeader from './site-header.vue'

defineSlots<{
  default?: () => void

  /** What the phone menu shows under the main links. */
  menu?: () => void
}>()
</script>

<template>
  <div class="flex flex-col min-block-dvh">
    <SiteHeader>
      <slot name="menu" />
    </SiteHeader>

    <main class="flex flex-1 flex-col overflow-x-clip">
      <slot />
    </main>

    <SiteFooter />
  </div>
</template>

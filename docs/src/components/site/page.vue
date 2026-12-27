<script setup lang="ts">
import SiteFooter from '@/components/site/footer.vue'
import SiteHeader from '@/components/site/header.vue'

defineSlots<{
  default?: () => void

  /** Content of the mobile menu below the main links. */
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

<script setup lang="ts">
import { Link } from 'vuesho/client'
import { site } from '~/site/site'
</script>

<template>
  <Link
    :href="site.sponsor"
    class="
      block bg-foreground/5 p-4 text-[0.8125rem]/5 transition-colors

      hover:bg-foreground/8
    "
  >
    <span class="block font-medium">Did {{ site.name }} save you time?</span>

    <span class="mbs-1 block text-pretty text-muted-foreground">Give some back. Sponsoring keeps it free and looked after.</span>
  </Link>
</template>

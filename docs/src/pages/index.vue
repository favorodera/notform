<script setup lang="ts">
import { definePage } from 'vuesho/client'
import SitePage from '@/components/shell/site-page.vue'
import Landing from '~/site/landing/index.vue'
import { site } from '~/site/site'

definePage({
  data: { description: site.description, title: `${site.name}: ${site.motto}` },
})
</script>

<template>
  <SitePage>
    <Landing />
  </SitePage>
</template>

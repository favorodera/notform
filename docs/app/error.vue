<script setup lang="ts">
import type { NuxtError } from '#app'
import { siteConfig } from '#shared/site'

const props = defineProps<{
  error: NuxtError
}>()

useHead({
  htmlAttrs: {
    lang: siteConfig.locale,
  },
})

const isNotFound = computed(() => props.error.status === 404)

useSeoMeta({
  description: () => (isNotFound.value ? 'We are sorry but this page could not be found.' : 'We are sorry but this page could not be loaded.'),
  title: () => (isNotFound.value ? 'Page not found' : 'Something went wrong'),
})
</script>

<template>
  <App>
    <AppHeader />

    <Error :error="error" />

    <AppFooter />
  </App>
</template>

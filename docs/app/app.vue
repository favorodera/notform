<script setup lang="ts">
import { siteConfig } from '#shared/site'

useSeoMeta({
  colorScheme: 'dark light',
  themeColor: [
    { content: '#000000', media: '(prefers-color-scheme: light)' },
    { content: '#FFFFFF', media: '(prefers-color-scheme: dark)' },
  ],
  titleTemplate: (titleChunk) => {
    return titleChunk ? `${titleChunk} | ${siteConfig.name}` : siteConfig.title
  },
  twitterCard: 'summary_large_image',
  twitterCreator: siteConfig.author.twitter,
  twitterSite: siteConfig.author.twitter,
})

defineOgImage(
  'Image.takumi',
  {
    description: siteConfig.description,
    title: siteConfig.name,
  },
  siteConfig.ogImageVariants,
)
</script>

<template>
  <App>
    <NuxtLoadingIndicator
      :height="4"
      color="var(--ui-primary)"
      error-color="var(--ui-error)"
    />

    <NuxtLayout>
      <NuxtRouteAnnouncer />

      <NuxtPage />
    </NuxtLayout>
  </App>
</template>

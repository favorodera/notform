<script setup lang="ts">
import type { Collections, ContentNavigationItem } from '@nuxt/content'
import { siteConfig } from '#shared/site'

definePageMeta({
  layout: 'docs',
})

const route = useRoute()

/*
 * One request per page, answered by the server. The page and its previous/next
 * neighbours travel together. Prerendered pages are served from their payload,
 * so a link the reader follows usually costs a single small JSON file.
 */
const { data, error } = await useAsyncData(route.path, () => {
  type DocsPageResponse = {
    page: Collections['docs']
    surround: ContentNavigationItem[]
  }

  return $fetch<DocsPageResponse>('/api/content/docs/page', {
    query: { path: route.path },
  })
})

if (!data.value) {
  throw createError({
    fatal: true,
    statusCode: error.value?.status ?? 404,
    statusMessage: error.value?.statusText ?? 'Page not found',
  })
}

const page = computed(() => {
  return data.value?.page
})

const surround = computed(() => {
  return data.value?.surround ?? []
})

const seo = computed(() => {
  return {
    description: page.value?.description ?? siteConfig.description,
    title: page.value?.title ?? siteConfig.name,
  }
})

useSeoMeta({
  description: () => {
    return seo.value.description
  },
  ogUrl: () => {
    return `${siteConfig.url}${route.fullPath}`
  },
  title: () => {
    return seo.value.title
  },
})

defineOgImage(
  'Image.takumi',
  {
    description: () => {
      return seo.value.description
    },
    label: 'DOCUMENTATION',
    title: () => {
      return seo.value.title
    },
  },
  siteConfig.ogImageVariants,
)
</script>

<template>
  <Main class="grid grid-cols-1">
    <Page v-if="page">
      <PageHeader
        :title="page.title"
        :description="page.description"
      >
        <template #links>
          <DocsContextExporter />
        </template>
      </PageHeader>

      <PageBody>
        <ContentRenderer :value="page" />

        <Separator />

        <ContentSurround
          :surround="surround"
          prev-icon="tabler:chevron-left"
          next-icon="tabler:chevron-right"
        />
      </PageBody>

      <template
        v-if="page.body?.toc?.links?.length"
        #right
      >
        <ContentToc
          :links="page.body.toc?.links"
          :ui="{
            title: 'text-xs text-muted font-medium',
            link: 'text-[0.8rem]',
          }"
        >
          <!--
            Large screens only: ContentToc hides this slot below `lg`. On
            smaller screens the same card is the last item of the mobile menu.
          -->
          <template #bottom>
            <AppSponsorCard />
          </template>
        </ContentToc>
      </template>
    </Page>
  </Main>
</template>

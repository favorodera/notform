<script setup lang="ts">
import { siteConfig } from '#shared/site'

const route = useRoute()
const appConfig = useAppConfig()

const seo = {
  description: 'Open a ready-made NotForm project in StackBlitz and edit it like you would in your own IDE.',
  title: 'Playground',
}

const templates = Object.values(siteConfig.templates)

useSeoMeta({
  description: () => {
    return seo.description
  },
  ogUrl: () => {
    return `${siteConfig.url}${route.fullPath}`
  },
  title: () => {
    return seo.title
  },
})

defineOgImage(
  'Image.takumi',
  seo,
  siteConfig.ogImageVariants,
)
</script>

<template>
  <Main class="grid grid-cols-1">
    <Container
      as="section"
      class="py-10"
    >
      <div class="mx-auto text-center max-inline-xl">
        <h1 class="text-3xl/tight font-medium tracking-tight">
          Playground
        </h1>

        <p class="mbs-4 text-base/relaxed text-muted">
          Each template is a full project with the dependencies installed. It
          opens in StackBlitz, where you can edit files, add packages, and see
          the result, the same way you would in your own editor.
        </p>
      </div>

      <ul
        class="
          mbs-10 grid gap-4

          sm:grid-cols-2
        "
      >
        <li
          v-for="template in templates"
          :key="template.label"
          class="
            flex flex-col gap-4 rounded-lg border border-default bg-default p-6
            shadow-xs shadow-neutral-800
          "
        >
          <div>
            <h2 class="mbe-2 text-lg font-medium text-highlighted">
              {{ template.label }}
            </h2>

            <p class="text-sm/relaxed text-muted">
              {{ template.description }}
            </p>
          </div>

          <div class="mbs-auto flex flex-wrap items-center gap-2">
            <Button
              :to="template.stackblitz"
              external
              icon="simple-icons:stackblitz"
              target="_blank"
              :trailing-icon="appConfig.ui.icons.external"
            >
              Open in StackBlitz
            </Button>

            <Button
              :to="template.github"
              external
              icon="simple-icons:github"
              target="_blank"
              variant="subtle"
            >
              Source
            </Button>
          </div>

          <p class="text-xs text-muted">
            Prefer your own editor?
            <code class="rounded-sm bg-elevated px-1.5 py-0.5">{{ template.clone }}</code>
          </p>
        </li>
      </ul>
    </Container>
  </Main>
</template>

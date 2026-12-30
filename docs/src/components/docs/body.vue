<script setup lang="ts">
import type { ContentPage } from 'vuesho/client'
import type { Root } from 'vuesho/page-tree'
import ArticleContents from '@/components/article/contents.vue'
import ArticleNeighbours from '@/components/article/neighbours.vue'
import DocsActions from '@/components/docs/actions.vue'
import DocsArrows from '@/components/docs/arrows.vue'
import DocsSidebar from '@/components/docs/sidebar.vue'
import SponsorCard from '@/components/sponsor-card.vue'
import { useNeighbours } from '@/composables/use-neighbours'

/** Body of a docs page: sidebar, content and table of contents. Separate from the layout because `useNeighbours` needs its tree context. */
const props = defineProps<{ page: ContentPage, tree: Root }>()

const neighbours = useNeighbours()

const railClass = 'sticky top-12 max-h-[calc(100dvh-3rem)] overflow-y-auto overscroll-y-contain py-10 [scrollbar-width:none]'
</script>

<template>
  <div class="flex flex-1">
    <aside
      class="
        hidden shrink-0 border-e inline-60

        lg:block

        xl:inline-68
      "
    >
      <div
        class="ps-10 pe-4"
        :class="[railClass]"
      >
        <DocsSidebar :tree="props.tree" />
      </div>
    </aside>

    <article
      class="
        mx-auto flex-1 px-6 py-10 max-inline-2xl min-inline-0

        lg:box-content lg:px-10
      "
    >
      <header class="mbe-10">
        <div class="flex items-start justify-between gap-4">
          <h1
            class="
              text-[1.75rem] leading-tight font-medium tracking-[-0.02em]
              text-balance min-inline-0
            "
          >
            {{ props.page.pageData.title }}
          </h1>

          <div class="flex shrink-0 items-center gap-2 block-9">
            <DocsArrows
              :next="neighbours.next"
              :previous="neighbours.previous"
            />
          </div>
        </div>

        <p
          v-if="props.page.pageData.description"
          class="
            mbs-3 text-[0.9375rem] leading-relaxed text-pretty
            text-muted-foreground
          "
        >
          {{ props.page.pageData.description }}
        </p>

        <DocsActions
          :page="props.page"
          class="
            mbs-5

            xl:hidden
          "
        />
      </header>

      <div class="prose">
        <component :is="props.page.Content" />
      </div>

      <ArticleNeighbours
        :next="neighbours.next"
        :previous="neighbours.previous"
      />
    </article>

    <aside
      class="
        hidden shrink-0 border-s inline-68

        xl:block
      "
    >
      <div
        class="grid gap-6 ps-6 pe-4"
        :class="[railClass]"
      >
        <ArticleContents :page="props.page" />

        <DocsActions
          :page="props.page"
          class="border-be pbe-5"
          :class="{ 'border-bs pbs-5': props.page.toc.length > 1 }"
        />

        <SponsorCard />
      </div>
    </aside>
  </div>
</template>

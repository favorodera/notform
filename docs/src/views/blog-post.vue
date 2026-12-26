<script setup lang="ts">
import { computed } from 'vue'
import { Link, type PageOf } from 'vuesho/client'
import type app from '~/vuesho.config'
import PostCover from '@/components/post-cover.vue'
import PageContents from '@/components/shell/page-contents.vue'
import PageNeighbours from '@/components/shell/page-neighbours.vue'
import SitePage from '@/components/shell/site-page.vue'
import { ChevronLeft } from '@/ui/icons'
import { formatDate } from '@/utils/format-date'

const props = defineProps<{ page: PageOf<typeof app, 'blog'> }>()

const blog = computed(() => props.page.pageData.blog)
const neighbours = computed(() => {
  const { newer, older } = blog.value ?? {}

  return {
    next: older && { name: older.title, url: older.url },
    previous: newer && { name: newer.title, url: newer.url },
  }
})
</script>

<template>
  <SitePage>
    <PostCover
      :title="props.page.pageData.title ?? ''"
      class="
        shrink-0 block-40

        sm:block-56
      "
    />

    <div class="split gutter pbs-12 pbe-24">
      <aside
        class="
          self-start

          max-lg:hidden

          lg:sticky lg:inset-bs-24
        "
      >
        <Link
          href="/blog"
          class="mbe-8 flex items-center gap-1 text-sm quiet-link"
        >
          <ChevronLeft
            aria-hidden="true"
            class="-ms-1 block-4 inline-4"
          />
          All posts
        </Link>

        <PageContents :page="props.page" />
      </aside>

      <article class="max-inline-2xl min-inline-0">
        <header class="mbe-12 rise">
          <h1
            class="
              text-[2.25rem] leading-[1.06] font-[450] tracking-[-0.04em]
              text-balance

              sm:text-5xl
            "
          >
            {{ props.page.pageData.title }}
          </h1>

          <p
            v-if="props.page.pageData.description"
            class="
              mbs-4 text-[1.0625rem] leading-relaxed text-pretty
              text-muted-foreground
            "
          >
            {{ props.page.pageData.description }}
          </p>

          <p
            v-if="blog"
            class="
              mbs-4 flex flex-wrap gap-x-5 text-[0.8125rem]
              text-muted-foreground
            "
          >
            <span
              v-for="author in blog.post.authors"
              :key="author.name"
            >{{ author.name }}</span>

            <time
              v-if="blog.post.date"
              :datetime="blog.post.date"
            >{{ formatDate(blog.post.date) }}</time>
          </p>
        </header>

        <div class="block-body prose">
          <component :is="props.page.Content" />
        </div>

        <PageNeighbours
          :next="neighbours.next"
          :previous="neighbours.previous"
        />
      </article>
    </div>
  </SitePage>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { Link, type PageOf } from 'vuesho/client'
import type app from '~/vuesho.config'
import PostCover from '@/components/post-cover.vue'
import SitePage from '@/components/shell/site-page.vue'
import { formatDate } from '@/utils/format-date'

const props = defineProps<{ page: PageOf<typeof app, 'blog.index'> }>()

const newest = computed(() => props.page.props.posts.at(0))
const others = computed(() => props.page.props.posts.slice(1))
</script>

<template>
  <SitePage>
    <header
      class="
        rise gutter pbs-12 pbe-8

        lg:pbs-16
      "
    >
      <h1
        class="
          text-[2.25rem] leading-[1.06] font-[450] tracking-[-0.04em]

          sm:text-5xl
        "
      >
        Behind the form
      </h1>

      <p
        class="
          mbs-4 text-[1.0625rem] leading-relaxed text-pretty
          text-muted-foreground max-inline-xl
        "
      >
        Why NotForm works the way it does, what broke on the way, and what comes next.
      </p>
    </header>

    <div class="gutter pbe-24">
      <Link
        v-if="newest"
        :href="newest.url"
        class="
          group grid rise gap-x-12 gap-y-5 [--i:1]

          lg:grid-cols-[1.7fr_1fr] lg:items-end
        "
      >
        <PostCover
          :title="newest.title"
          class="
            block-56

            sm:block-80

            lg:block-92
          "
        />

        <div>
          <h2
            class="
              text-[1.75rem] leading-tight font-[450] tracking-[-0.03em]
              text-balance underline-offset-4 max-inline-3xl

              group-hover:underline group-hover:decoration-1

              sm:text-[2rem]
            "
          >
            {{ newest.title }}
          </h2>

          <p
            class="
              mbs-2 leading-relaxed text-pretty text-muted-foreground
              max-inline-2xl
            "
          >
            {{ newest.description }}
          </p>

          <time
            v-if="newest.date"
            :datetime="newest.date"
            class="mbs-3 block text-[0.8125rem] text-muted-foreground"
          >{{ formatDate(newest.date) }}</time>
        </div>
      </Link>

      <ul
        class="
          mbs-14 grid gap-x-8 gap-y-12

          sm:grid-cols-2

          lg:grid-cols-3
        "
      >
        <li
          v-for="post in others"
          :key="post.url"
          class="appear"
        >
          <Link
            :href="post.url"
            class="group block"
          >
            <PostCover
              :title="post.title"
              class="block-44"
            />

            <h2
              class="
                mbs-4 text-lg/snug font-medium tracking-[-0.01em] text-balance
                underline-offset-4

                group-hover:underline group-hover:decoration-1
              "
            >
              {{ post.title }}
            </h2>

            <p
              class="
                mbs-1.5 text-[0.9375rem] leading-relaxed text-pretty
                text-muted-foreground
              "
            >
              {{ post.description }}
            </p>

            <time
              v-if="post.date"
              :datetime="post.date"
              class="mbs-2 block text-[0.8125rem] text-muted-foreground"
            >{{ formatDate(post.date) }}</time>
          </Link>
        </li>
      </ul>
    </div>
  </SitePage>
</template>

<script setup lang="ts">
import { Link } from 'vuesho/client'
import GrainCanvas from '@/components/grain-canvas.vue'
import SitePage from '@/components/site/page.vue'
import { button } from '@/ui/button'
import { paintWord } from '~/site/paint'

defineSlots<{
  /** The first thing to try. */
  default?: () => void
}>()

/** A page that could not be shown. The word is drawn after a `¬`, the sign for NOT. */
const props = defineProps<{ description: string, title: string, word: string }>()
</script>

<template>
  <SitePage>
    <section
      class="
        flex flex-col items-center justify-center pbe-20 text-center
        min-block-[min(42rem,calc(100svb-3rem))] with-grain
      "
    >
      <GrainCanvas
        :paint="paintWord(`¬${props.word}`)"
        class="
          block-36 inline-full

          sm:block-60
        "
      />

      <div
        class="
          mbs-6 flex flex-col items-center gutter

          sm:mbs-8
        "
      >
        <h1
          class="
            rise text-2xl font-[450] tracking-[-0.03em] text-balance

            sm:text-[1.75rem]
          "
        >
          {{ props.title }}
        </h1>

        <p
          class="
            mbs-3 rise text-[1.0625rem] leading-relaxed text-pretty
            text-muted-foreground [--i:1] max-inline-md
          "
        >
          {{ props.description }}
        </p>

        <div class="mbs-7 flex rise flex-wrap justify-center gap-3 [--i:2]">
          <slot />

          <Link
            href="/"
            :class="button({ size: 'md' })"
          >
            Go home
          </Link>
        </div>
      </div>
    </section>
  </SitePage>
</template>

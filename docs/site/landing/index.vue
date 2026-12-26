<script setup lang="ts">
import { Link } from 'vuesho/client'
import GrainCanvas from '@/components/grain-canvas.vue'
import InstallCommand from '@/components/install-command.vue'
import { button } from '@/ui/button'
import { paintHero, paintLines } from '~/site/paint'
import { site } from '~/site/site'
import { features } from './features'

const drawings = features.map((feature) => ({ ...feature, paint: paintLines(feature.lines) }))
</script>

<template>
  <header
    class="
      relative isolate grid place-items-center overflow-clip gutter py-16
      text-center min-block-[min(42rem,calc(100svb-3rem))] with-grain
    "
  >
    <GrainCanvas
      :paint="paintHero"
      class="absolute inset-0 -z-10 block-full inline-full"
    />

    <div class="flex flex-col items-center min-inline-0">
      <h1
        class="
          rise text-[2.25rem] leading-[1.06] font-[450] tracking-[-0.04em]
          whitespace-nowrap

          sm:text-5xl
        "
      >
        <span
          v-for="line in site.mottoLines"
          :key="line"
          class="block"
        >{{ line }}&#32;</span>
      </h1>

      <p
        class="
          mbs-6 rise text-[1.0625rem] leading-relaxed text-pretty
          text-muted-foreground [--i:1] max-inline-md
        "
      >
        {{ site.description }}
      </p>

      <div
        class="
          mbs-8 flex rise flex-wrap items-center justify-center gap-3 [--i:2]
        "
      >
        <Link
          :href="site.start"
          :class="button({ intent: 'solid', size: 'md' })"
        >
          Quick start
        </Link>

        <InstallCommand
          class="bg-background"
          packages="notform zod"
        />
      </div>
    </div>
  </header>

  <section class="border-bs">
    <h2
      class="
        gutter py-12 text-[1.625rem] leading-tight font-[450] tracking-[-0.03em]
        text-balance max-inline-[30ch]

        lg:py-16
      "
    >
      What it handles, and what it leaves to you
    </h2>

    <!-- The lines between the cells are the background of the list, showing through its gaps. -->
    <ul
      class="
        grid gap-px border-bs bg-border

        sm:grid-cols-2

        xl:grid-cols-4
      "
    >
      <li
        v-for="feature in drawings"
        :key="feature.title"
        class="
          bg-background p-6

          lg:p-10
        "
      >
        <GrainCanvas
          :paint="feature.paint"
          class="block-24 inline-full"
        />

        <h3 class="mbs-6 font-medium">
          {{ feature.title }}
        </h3>

        <p
          class="
            mbs-1.5 text-[0.9375rem] leading-relaxed text-pretty
            text-muted-foreground
          "
        >
          {{ feature.text }}
        </p>
      </li>
    </ul>
  </section>
</template>

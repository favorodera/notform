<script setup lang="ts">
import { definePage, Link } from 'vuesho/client'
import GrainCanvas from '@/components/grain-canvas.vue'
import ReleaseContributors from '@/components/release-contributors.vue'
import ReleaseNotes from '@/components/release-notes.vue'
import SitePage from '@/components/shell/site-page.vue'
import { getReleases, type Release } from '@/server/releases'
import { formatDate } from '@/utils/format-date'
import { paintWord } from '~/site/paint'
import { site } from '~/site/site'

definePage({
  data: { description: 'Every release and what changed in it.', title: 'Releases' },
  props: async () => ({ releases: await getReleases() }),
  render: 'dynamic',
})

const props = defineProps<{ releases: Release[] }>()
</script>

<template>
  <SitePage>
    <header
      class="
        grid items-end gap-x-16 gap-y-8 gutter pbs-12 pbe-10 with-grain

        md:grid-cols-2

        lg:pbs-16
      "
    >
      <div class="rise">
        <h1
          class="
            text-[2.25rem] leading-[1.06] font-[450] tracking-[-0.04em]

            sm:text-5xl
          "
        >
          Releases
        </h1>

        <p
          class="
            mbs-4 text-[1.0625rem] leading-relaxed text-pretty
            text-muted-foreground max-inline-md
          "
        >
          The ten newest versions of NotForm, and what went into each.
        </p>

        <Link
          :href="`https://github.com/${site.git.user}/${site.git.repo}/releases`"
          class="mbs-4 inline-block text-sm quiet-link"
        >
          Older releases on GitHub
        </Link>
      </div>

      <GrainCanvas
        v-if="props.releases[0]"
        :paint="paintWord(props.releases[0].version.replace('v', ''), 'right')"
        class="
          block-36 inline-full

          lg:block-52
        "
      />
    </header>

    <ol>
      <li
        v-for="release in props.releases"
        :id="release.version"
        :key="release.version"
        class="
          grid scroll-mbs-12 border-bs

          lg:grid-cols-[20rem_minmax(0,1fr)]
        "
      >
        <div
          class="
            gutter pbs-8

            lg:border-e lg:py-10
          "
        >
          <div class="lg:sticky lg:inset-bs-22">
            <h2 class="text-2xl font-[450] tracking-[-0.03em]">
              {{ release.version }}
            </h2>

            <p class="mbs-1.5 text-[0.8125rem] text-muted-foreground">
              <time :datetime="release.date">{{ formatDate(release.date) }}</time>
            </p>

            <ReleaseContributors
              v-if="release.contributors.length > 0"
              :contributors="release.contributors"
              class="mbs-5"
            />
          </div>
        </div>

        <ReleaseNotes
          :notes="release.notes"
          class="
            max-lg:px-6 max-lg:pbs-6 max-lg:pbe-10

            lg:p-10
          "
        />
      </li>
    </ol>
  </SitePage>
</template>

<script setup lang="ts">
import { Link } from 'vuesho/client'
import ThemeToggle from '@/components/site/theme-toggle.vue'
import { site } from '~/site/site'

const links = [
  { text: 'GitHub', url: `https://github.com/${site.git.user}/${site.git.repo}` },
  { text: 'Sponsor', url: site.sponsor },
  { text: 'llms.txt', url: `${site.url}/llms.txt` },
]
</script>

<template>
  <footer class="border-bs">
    <div
      class="
        flex flex-wrap items-center gap-x-4 gap-y-2 gutter py-6 text-[0.8125rem]

        sm:gap-x-6 sm:py-4
      "
    >
      <p class="me-auto flex gap-5">
        <Link
          href="/releases"
          class="quiet-link"
        >
          {{ site.name }} {{ site.version }}
        </Link>

        <Link
          :href="site.license"
          class="
            quiet-link

            max-sm:hidden
          "
        >
          MIT licensed
        </Link>
      </p>

      <nav
        aria-label="Footer"
        class="
          flex gap-4

          sm:gap-5
        "
      >
        <Link
          v-for="link in links"
          :key="link.url"
          external
          :href="link.url"
          class="quiet-link"
        >
          {{ link.text }}
        </Link>
      </nav>

      <!-- On small screens this action is in the search dialog. -->
      <ThemeToggle class="max-sm:hidden" />
    </div>
  </footer>
</template>

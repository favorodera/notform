<script setup lang="ts">
import { Search } from '@lucide/vue'
import { Dialog, DialogBackdrop, DialogClose, DialogContent, DialogTitle, DialogTrigger } from '@ui-sdk/vue/dialog'
import { computed, shallowRef, watch } from 'vue'
import { Link, useRoute } from 'vuesho/client'
import { useSearchContext } from 'vuesho/ui/contexts/search'
import ChatDialog from '@/components/chat/dialog.vue'
import GithubIcon from '@/components/site/github-icon.vue'
import ThemeButton from '@/components/site/theme-button.vue'
import SponsorCard from '@/components/sponsor-card.vue'
import { button } from '@/ui/button'
import SiteMark from '~/site/mark.vue'
import { site } from '~/site/site'

defineSlots<{
  /** Content of the mobile menu below the main links, such as the docs navigation. */
  default?: () => void
}>()

const route = useRoute()
const search = useSearchContext()
const isMenuOpen = shallowRef(false)

const count = import.meta.env.VITE_STARS as number | undefined
const stars = count && new Intl.NumberFormat(site.lang, { notation: 'compact' }).format(count)

const isDocs = computed(() => route.path === '/docs' || route.path.startsWith('/docs/'))

const isIn = (url: string) => route.path === url || route.path.startsWith(`${url}/`)

watch(() => route.path, () => {
  isMenuOpen.value = false
})
</script>

<template>
  <header class="sticky inset-bs-0 z-40 border-be bg-background">
    <div
      class="
        flex items-center gap-2 gutter block-12

        sm:gap-3
      "
    >
      <Link
        href="/"
        class="
          flex items-center gap-2 text-[0.9375rem] font-semibold tracking-tight
        "
      >
        <SiteMark class="block-3.5 inline-3.5" />
        {{ site.name }}
      </Link>

      <nav
        aria-label="Main"
        class="
          ms-7 hidden gap-6 text-sm

          md:flex
        "
      >
        <Link
          v-for="item in site.nav"
          :key="item.url"
          :href="item.url"
          class="quiet-link"
          :data-active="isIn(item.url) || undefined"
        >
          {{ item.text }}
        </Link>
      </nav>

      <div
        class="
          ms-auto flex items-center gap-1.5

          sm:gap-3
        "
      >
        <button
          v-if="search.enabled"
          type="button"
          aria-label="Search"
          :class="button({ class: 'font-normal text-muted-foreground hover:text-foreground max-sm:w-8 max-sm:px-0 sm:w-56 sm:justify-start' })"
          @click="search.setOpenSearch(true)"
        >
          <Search
            aria-hidden="true"
            class="sm:hidden"
          />

          <span class="max-sm:hidden">Search docs, blog, releases</span>
        </button>

        <ChatDialog v-if="isDocs" />

        <Link
          :href="`https://github.com/${site.git.user}/${site.git.repo}`"
          :aria-label="stars ? `GitHub, ${stars} stars` : 'GitHub'"
          :class="button({ class: 'max-sm:hidden' })"
        >
          <GithubIcon />

          <span
            v-if="stars"
            class="tabular-nums"
          >{{ stars }}</span>
        </Link>

        <Dialog v-model:open="isMenuOpen">
          <DialogTrigger :class="button({ class: isDocs ? 'lg:hidden' : 'md:hidden' })">
            Menu
          </DialogTrigger>

          <DialogBackdrop class="fixed inset-0 z-50 bg-black/60" />

          <DialogContent
            class="
              fixed inset-y-0 inset-s-auto inset-e-0 z-50 m-0 overflow-y-auto
              border-0 bg-popover p-0 text-popover-foreground
              transition-transform duration-300 ease-out block-dvh
              inline-[min(20rem,85vw)] max-block-none

              starting:translate-x-full
            "
          >
            <div class="flex flex-col p-6 min-block-full">
              <div
                class="
                  sticky inset-bs-0 z-10 -mx-6 -mbs-6 mbe-6 flex shrink-0
                  items-center justify-between border-be bg-popover px-6
                  block-12
                "
              >
                <DialogTitle class="group-label">
                  Menu
                </DialogTitle>

                <DialogClose :class="button()">
                  Close
                </DialogClose>
              </div>

              <nav
                aria-label="Main"
                class="mbe-8 flex flex-col"
              >
                <Link
                  v-for="item in site.nav"
                  :key="item.url"
                  :href="item.url"
                  class="py-1.5 quiet-link"
                  :data-active="isIn(item.url) || undefined"
                >
                  {{ item.text }}
                </Link>
              </nav>

              <slot />

              <SponsorCard class="mbs-auto" />
            </div>
          </DialogContent>
        </Dialog>

        <ThemeButton />
      </div>
    </div>
  </header>
</template>

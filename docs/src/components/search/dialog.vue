<script setup lang="ts">
import type { IndexValues } from 'vuesho/search'
import type { DocsLayoutProps } from 'vuesho/ui/layouts/docs'
import { ArrowUpRightIcon } from '@lucide/vue'
import { Command, CommandEmpty, CommandGroup, CommandGroupLabel, CommandInput, CommandItem, CommandList } from '@ui-sdk/vue/command'
import { Dialog, DialogBackdrop, DialogContent, DialogTitle } from '@ui-sdk/vue/dialog'
import { computed } from 'vue'
import { useColorMode, useLayoutProps, usePage, usePageTree, useRoute, useRouter } from 'vuesho/client'
import { selectTreeRoot } from 'vuesho/page-tree'
import { type SearchPluginDialogProps, useIndexSearch } from 'vuesho/theme'
import { RenderNode } from 'vuesho/ui/layouts/shared'
import { docsGroups } from '@/utils/docs-groups'
import { site } from '~/site/site'

const props = defineProps<IndexValues & SearchPluginDialogProps>()
const emit = defineEmits<{ 'update:open': [ open: boolean ] }>()

const router = useRouter()
const route = useRoute()
const page = usePage()
const pageTree = usePageTree()
const { preference } = useColorMode()
const layoutProps = useLayoutProps<DocsLayoutProps>({ props: [ 'aiChat' ] })
const { data, error, isLoading, search } = useIndexSearch(props, undefined, {
  client: () => import('vuesho/search/minisearch/client'),
})

const results = computed(() => data.value?.items.filter((result) => result.type !== 'table') ?? [])

const sitePages = [ { text: 'Home', url: '/' }, ...site.nav ]

/** The docs, without the pages that the site's own list has. */
const docs = computed(() => docsGroups(selectTreeRoot(pageTree.value, 'docs'))
  .map((group) => ({ ...group, pages: group.pages.filter(({ url }) => sitePages.every((item) => item.url !== url)) }))
  .filter((group) => group.pages.length))

interface Action {
  run?: () => void
  text: string

  /** Leads away from the pages of the site, so it opens in a new tab. */
  url?: string
}

const actions = computed(() => {
  const { aiChat } = layoutProps.value
  const isDocs = route.path === '/docs' || route.path.startsWith('/docs/')
  const markdownUrl = 'pageData' in page.value ? page.value.pageData?.markdownUrl : undefined
  const query = search.value.trim().toLowerCase()

  const groups: { items: Action[], title: string }[] = [
    { items: isDocs && aiChat ? [ { run: () => aiChat.onOpenChange(true), text: 'Ask AI' } ] : [], title: 'Commands' },
    {
      items: [
        { run: () => (preference.value = 'light'), text: 'Light' },
        { run: () => (preference.value = 'dark'), text: 'Dark' },
        { run: () => (preference.value = 'system'), text: 'System' },
      ],
      title: 'Color mode',
    },
    {
      items: [
        ...(isDocs && markdownUrl ? [ { text: 'This page as Markdown', url: markdownUrl } ] : []),
        { text: 'GitHub', url: `https://github.com/${site.git.user}/${site.git.repo}` },
        { text: 'Sponsor NotForm', url: site.sponsor },
      ],
      title: 'Links',
    },
  ]

  return groups
    .map(({ items, title }) => ({ items: items.filter(({ text }) => `${title} ${text}`.toLowerCase().includes(query)), title }))
    .filter(({ items }) => items.length)
})

const itemClass = 'cursor-pointer px-4 py-2 text-sm data-highlighted:bg-foreground/8'
const labelClass = 'group-label px-4 pb-1.5 pt-4'

function pick(value: string) {
  const action = actions.value.flatMap(({ items }) => items).find(({ text }) => text === value)

  search.value = ''
  emit('update:open', false)

  if (action?.url) open(action.url, '_blank', 'noopener')
  else if (action) action.run?.()
  else router.push(value)
}
</script>

<template>
  <Dialog
    :open="props.open"
    @update:open="emit('update:open', $event)"
  >
    <DialogBackdrop class="fixed inset-0 z-50 bg-black/60" />

    <DialogContent
      class="
        fixed inset-x-4 inset-bs-[10vh] z-50 m-0 mx-auto overflow-hidden border
        bg-popover p-0 text-popover-foreground inline-auto max-block-[75vh]
        max-inline-2xl
      "
    >
      <DialogTitle class="sr-only">
        Search {{ site.name }}
      </DialogTitle>

      <Command
        v-model:query="search"
        :filter="false"
        class="flex flex-col max-block-[75vh]"
        @action="pick"
      >
        <CommandInput
          aria-label="Search"
          placeholder="Search docs, blog posts and releases"
          class="
            shrink-0 bg-transparent px-4 outline-none block-14 inline-full

            placeholder:text-muted-foreground
          "
        />

        <p
          v-if="error"
          role="alert"
          class="px-4 py-3 text-sm text-destructive"
        >
          Search did not load. Check your connection and try again.
        </p>

        <CommandEmpty
          v-if="search && !isLoading && !error && results.length === 0 && actions.length === 0"
          class="px-4 py-6 text-sm text-muted-foreground"
        >
          Nothing matches “{{ search }}”.
        </CommandEmpty>

        <CommandList
          class="
            scrollbar-thin overflow-y-auto pbe-2 min-block-0

            not-empty:border-bs
          "
        >
          <CommandItem
            v-for="result in search ? results : []"
            :key="result.id"
            :value="result.url"
            :class="[itemClass, result.type === 'page' ? 'font-medium' : 'ps-8']"
          >
            {{ result.content }}
          </CommandItem>

          <CommandGroup v-if="!search">
            <CommandGroupLabel :class="labelClass">
              Pages
            </CommandGroupLabel>

            <CommandItem
              v-for="item in sitePages"
              :key="item.url"
              :value="item.url"
              :class="itemClass"
            >
              {{ item.text }}
            </CommandItem>
          </CommandGroup>

          <CommandGroup
            v-for="group in actions"
            :key="group.title"
          >
            <CommandGroupLabel :class="labelClass">
              {{ group.title }}
            </CommandGroupLabel>

            <CommandItem
              v-for="action in group.items"
              :key="action.text"
              :value="action.text"
              :class="itemClass"
            >
              {{ action.text }}

              <template v-if="action.url">
                <ArrowUpRightIcon
                  aria-hidden="true"
                  class="
                    ms-1.5 inline text-muted-foreground block-3.5 inline-3.5
                  "
                />

                <span class="sr-only">(opens in a new tab)</span>
              </template>
            </CommandItem>
          </CommandGroup>

          <CommandGroup
            v-for="group in search ? [] : docs"
            :key="group.pages[0].url"
          >
            <CommandGroupLabel :class="labelClass">
              <RenderNode :node="group.title" />
            </CommandGroupLabel>

            <CommandItem
              v-for="item in group.pages"
              :key="item.url"
              :value="item.url"
              :class="itemClass"
            >
              <RenderNode :node="item.name" />
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </Command>
    </DialogContent>
  </Dialog>
</template>

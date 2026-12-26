<script setup lang="ts">
import { computed } from 'vue'
import { type ContentPage, usePageTree } from 'vuesho/client'
import { selectTreeRoot } from 'vuesho/page-tree'
import { TreeContextProvider } from 'vuesho/ui/contexts/tree'
import DocsBody from '@/components/shell/docs-body.vue'
import DocsSidebar from '@/components/shell/docs-sidebar.vue'
import SitePage from '@/components/shell/site-page.vue'

const props = defineProps<{ page: ContentPage }>()

const pageTree = usePageTree()
// Blog posts share the page tree, so the sidebar takes only the docs from it.
const tree = computed(() => selectTreeRoot(pageTree.value, 'docs'))
</script>

<template>
  <TreeContextProvider :tree="tree">
    <SitePage>
      <template #menu>
        <DocsSidebar :tree="tree" />
      </template>

      <DocsBody
        :page="props.page"
        :tree="tree"
      />
    </SitePage>
  </TreeContextProvider>
</template>

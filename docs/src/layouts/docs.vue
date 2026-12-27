<script setup lang="ts">
import { computed } from 'vue'
import { type ContentPage, usePageTree } from 'vuesho/client'
import { selectTreeRoot } from 'vuesho/page-tree'
import { TreeContextProvider } from 'vuesho/ui/contexts/tree'
import DocsBody from '@/components/docs/body.vue'
import DocsSidebar from '@/components/docs/sidebar.vue'
import SitePage from '@/components/site/page.vue'

const props = defineProps<{ page: ContentPage }>()

const pageTree = usePageTree()
// The page tree also contains the blog, so only the docs root is used.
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

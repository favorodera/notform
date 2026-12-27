<script setup lang="ts">
import type { Root } from 'vuesho/page-tree'
import { computed } from 'vue'
import { Link, useRoute } from 'vuesho/client'
import { RenderNode } from 'vuesho/ui/layouts/shared'
import { docsGroups } from '@/utils/docs-groups'

const props = defineProps<{ tree: Root }>()

const route = useRoute()

const groups = computed(() => docsGroups(props.tree))
</script>

<template>
  <nav aria-label="Docs">
    <section
      v-for="group in groups"
      :key="group.pages[0].url"
      class="mbe-8"
    >
      <h2 class="mbe-2.5 group-label">
        <RenderNode :node="group.title" />
      </h2>

      <ul class="text-sm">
        <li
          v-for="page in group.pages"
          :key="page.url"
        >
          <Link
            :href="page.url"
            :aria-current="route.path === page.url ? 'page' : undefined"
            class="block py-1 quiet-link"
          >
            <RenderNode :node="page.name" />
          </Link>
        </li>
      </ul>
    </section>
  </nav>
</template>

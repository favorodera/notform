<script setup lang="ts">
import { definePage, Link } from 'vuesho/client'
import ErrorPage from '@/components/shell/error-page.vue'
import { button } from '@/ui/button'

definePage({ data: { title: 'Page not found' } })
</script>

<template>
  <ErrorPage
    title="This page is not here"
    description="It may have moved when the docs were rewritten. The search at the top knows every page."
    word="found"
  >
    <Link
      href="/docs"
      :class="button({ intent: 'solid', size: 'md' })"
    >
      Go to the docs
    </Link>
  </ErrorPage>
</template>

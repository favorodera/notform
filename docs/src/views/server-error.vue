<script setup lang="ts">
import ErrorPage from '@/components/shell/error-page.vue'
import { button } from '@/ui/button'

function reload() {
  location.reload()
}
</script>

<template>
  <ErrorPage
    title="Something broke on our side"
    description="Nothing you did. Give it a moment, then try again."
    word="ok"
  >
    <button
      type="button"
      :class="button({ intent: 'solid', size: 'md' })"
      @click="reload"
    >
      Try again
    </button>
  </ErrorPage>
</template>

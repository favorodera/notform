<script setup lang="ts">
import { Moon, Sun } from '@lucide/vue'
import { useColorMode } from 'vuesho/client'
import { button } from '@/ui/button'

const { isDark, preference } = useColorMode()
</script>

<!-- On small screens this action is in the search dialog. -->
<template>
  <button
    type="button"
    aria-label="Switch between light and dark"
    :class="button({ class: 'max-sm:hidden', size: 'icon' })"
    @click="preference = isDark ? 'light' : 'dark'"
  >
    <Sun
      aria-hidden="true"
      class="not-dark:hidden"
    />

    <Moon
      aria-hidden="true"
      class="dark:hidden"
    />
  </button>
</template>

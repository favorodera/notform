<script setup lang="ts">
import { Link } from 'vuesho/client'

const props = defineProps<{ href: string, title: string }>()
</script>

<template>
  <Link
    :href="props.href"
    class="
      block border p-4 text-sm text-muted-foreground transition-colors surface

      hover:bg-foreground/8
    "
  >
    <span class="mbe-1 block font-medium text-foreground">{{ props.title }}</span>

    <slot />
  </Link>
</template>

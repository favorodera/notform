<script setup lang="ts">
import { Link } from 'vuesho/client'
import type { Contributor } from '@/server/releases'

const props = defineProps<{ contributors: Contributor[] }>()
</script>

<template>
  <ul
    aria-label="Contributors"
    class="flex flex-wrap gap-1.5"
  >
    <li
      v-for="person in props.contributors"
      :key="person.name"
    >
      <Link
        v-if="person.login"
        :href="`https://github.com/${person.login}`"
        :title="person.name"
        class="block"
      >
        <img
          :src="`https://github.com/${person.login}.png?size=72`"
          :alt="person.name"
          width="36"
          height="36"
          loading="lazy"
          class="
            grayscale transition-[filter] duration-300 block-9 inline-9

            hover:grayscale-0
          "
        >
      </Link>

      <span
        v-else
        :title="person.name"
        class="
          grid place-items-center bg-foreground/8 text-sm text-muted-foreground
          block-9 inline-9
        "
      >
        <span aria-hidden="true">{{ person.name.charAt(0) }}</span>

        <span class="sr-only">{{ person.name }}</span>
      </span>
    </li>
  </ul>
</template>

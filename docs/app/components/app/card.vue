<script setup lang="ts">
import { resolveComponent, useId } from 'vue'

const props = defineProps<{
  description?: string
  external?: boolean
  title: string
  to?: string
}>()

const NuxtLink = resolveComponent('NuxtLink')

const titleId = useId()

const appConfig = useAppConfig()
</script>

<template>
  <component
    :is="props.to ? NuxtLink : 'div'"
    :to="props.to"
    :external="props.external"
    :target="props.external ? '_blank': undefined"
    class="
      relative block rounded-lg border border-default bg-default bg-clip-padding
      p-4 shadow-xs shadow-neutral-800 block-full
    "
    :class="{
      'cursor-pointer transition-colors duration-200 hover:bg-muted': props.to,
    }"
    :aria-describedby="titleId"
  >
    <p
      :id="titleId"
      class="text-sm font-medium text-highlighted"
    >
      {{ props.title }}
    </p>

    <p
      v-if="props.description || $slots.default"
      class="mbs-2 text-sm/relaxed font-light text-muted"
    >
      <slot mdc-unwrap="p">
        {{ props.description }}
      </slot>
    </p>

    <Icon
      v-if="props.external"
      :name="appConfig.ui.icons.external"
      class="
        absolute inset-e-4 inset-bs-4 align-top text-muted block-4 inline-4
      "
    />
  </component>
</template>

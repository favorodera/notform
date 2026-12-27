<script setup lang="ts">
import type { OGImageProps } from 'vuesho/og'
import SiteMark from '~/site/mark.vue'

/** The picture of a page in a link preview. It renders without the site's CSS. */
const props = defineProps<OGImageProps>()
</script>

<template>
  <div
    :lang="props.site.lang"
    :dir="props.site.dir"
    style="display: flex; flex-direction: column; align-items: center; justify-content: center; width: 100%; height: 100%; padding: 72px; color: #fafafa; background-image: url(grain); background-size: 100% 100%; font-family: Geist; text-align: center"
  >
    <div style="display: flex; align-items: center; gap: 14px; font-size: 28px; font-weight: 600">
      <SiteMark
        width="30"
        height="30"
      />
      {{ props.site.name }}
    </div>

    <p style="max-width: 900px; margin: 32px 0 0; font-size: 60px; font-weight: 500; letter-spacing: -0.035em; line-height: 1.08; text-wrap: balance">
      <!-- The home page starts with the name, which is above it already. -->
      {{ props.title?.replace(`${props.site.name}: `, '') }}
    </p>

    <p
      v-if="props.description"
      style="max-width: 760px; margin: 22px 0 0; color: #b4b4b4; font-size: 27px; line-height: 1.4; text-wrap: balance"
    >
      {{ props.description }}
    </p>
  </div>
</template>

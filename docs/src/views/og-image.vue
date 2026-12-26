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
    style="display: flex; flex-direction: column; justify-content: space-between; width: 100%; height: 100%; padding: 72px; color: #fafafa; background-image: url(grain); background-size: 100% 100%; font-family: Geist"
  >
    <div style="display: flex; align-items: center; gap: 20px; font-size: 38px; font-weight: 600">
      <SiteMark
        width="42"
        height="42"
      />
      {{ props.site.name }}
    </div>

    <div style="display: flex; flex-direction: column">
      <p style="margin: 0; font-size: 56px; font-weight: 500; letter-spacing: -0.035em; line-height: 1.1">
        <!-- The home page starts with the name, which is above it already. -->
        {{ props.title?.replace(`${props.site.name}: `, '') }}
      </p>

      <p
        v-if="props.description"
        style="margin: 18px 0 0; color: #a3a3a3; font-size: 28px; line-height: 1.4"
      >
        {{ props.description }}
      </p>
    </div>
  </div>
</template>

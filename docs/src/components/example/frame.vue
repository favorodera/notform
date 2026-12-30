<script setup lang="ts">
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef } from 'vue'

/** Embeds the built app from `examples/<name>` in an iframe, which isolates its global styles. */
const props = defineProps<{ name: string }>()

const frame = useTemplateRef('frame')
const height = shallowRef(600)

/** Observers of the current document in the iframe. Replaced on each load. */
const observers: { disconnect: () => void }[] = []

function connect() {
  const page = frame.value?.contentDocument

  stop()

  // The iframe contains an empty document until the app has loaded.
  if (!page?.querySelector('#app')) {
    return
  }

  const applyTheme = () => {
    page.documentElement.classList.toggle('dark', document.documentElement.classList.contains('dark'))
  }

  applyTheme()
  const theme = new MutationObserver(applyTheme)
  theme.observe(document.documentElement, { attributeFilter: [ 'class' ] })

  const resize = new ResizeObserver(() => {
    // The height is 0 while the code tab is active, so the last one is kept.
    height.value = page.body.offsetHeight || height.value
  })
  resize.observe(page.body)

  observers.push(theme, resize)
}

function stop() {
  for (const observer of observers.splice(0)) {
    observer.disconnect()
  }
}

// A server-rendered iframe can finish loading before hydration, in which case `load` is missed.
onMounted(connect)
onBeforeUnmount(stop)

// Reloads the document and not the iframe, which keeps its height.
defineExpose({ reset: () => frame.value?.contentWindow?.location.reload() })
</script>

<template>
  <iframe
    ref="frame"
    :src="`/examples/${props.name}/index.html`"
    :title="`Example: ${props.name}`"
    :style="{ blockSize: `${height}px` }"
    class="block inline-full"
    @load="connect"
  />
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef } from 'vue'

/** Shows the app in `examples/<name>`, a page of its own because its styles reach the whole page. */
const props = defineProps<{ name: string }>()

const frame = useTemplateRef('frame')
const height = shallowRef(600)

/** What follows the page in the frame. Each new page in it starts over. */
const observers: { disconnect: () => void }[] = []

function connect() {
  const page = frame.value?.contentDocument

  stop()

  // Until its own page is there, the frame holds an empty one.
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
    // Hidden behind the code, it has no height.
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

// The frame of a page from the server can load before Vue listens for it.
onMounted(connect)
onBeforeUnmount(stop)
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

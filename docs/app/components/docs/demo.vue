<script setup lang="ts">
import { useEventListener } from '@vueuse/core'
import {
  DOCS_MESSAGE_SOURCE,
  type DocsToDemoMessage,
  isDemoToDocsMessage,
} from '../../../shared/demo-messages'

/** Renders a demo iframe beside its source. */
const props = withDefaults(defineProps<{
  /** Demo folder under `docs/demos`. */
  library: string

  /** Minimum iframe height in pixels, for popups. */
  minHeight?: number | string

  /** Example filename without its extension. */
  name: string
}>(), {
  minHeight: 0,
})

const colorMode = useColorMode()

const theme = computed(() => {
  return colorMode.value === 'dark' ? 'dark' : 'light'
})

// Load source only for demos rendered on this page.
const sources = import.meta.glob<string>('../../../demos/*/src/examples/*.vue', {
  import: 'default',
  query: '?raw',
})

const sourcePath = computed(() => {
  return `../../../demos/${props.library}/src/examples/${props.name}.vue`
})

const key = computed(() => {
  return `demo-source:${props.library}:${props.name}`
})

const { data: markdown } = await useAsyncData(key, async () => {
  const loadSource = sources[sourcePath.value]

  if (!loadSource) {
    return ''
  }

  const source = await loadSource()

  return `\`\`\`vue\n${source.trim()}\n\`\`\``
})

const frame = useTemplateRef('frameRef')

/** Set after mount to keep the iframe client-only. */
const src = ref<string>()
const reportedHeight = ref(0)

const height = computed(() => {
  return Math.max(Number(props.minHeight) || 0, reportedHeight.value || 320)
})

onMounted(() => {
  src.value = `/demos/${props.library}/index.html?theme=${theme.value}#${props.name}`
})

/** Syncs the iframe theme with the docs site. */
function sendTheme() {
  const message: DocsToDemoMessage = {
    source: DOCS_MESSAGE_SOURCE,
    theme: theme.value,
    type: 'theme',
  }

  frame.value?.contentWindow?.postMessage(
    message,
    location.origin,
  )
}

watch(theme, sendTheme)

useEventListener('message', (event: MessageEvent) => {
  if (
    event.origin !== location.origin
    || event.source !== frame.value?.contentWindow
    || !isDemoToDocsMessage(event.data)
  ) {
    return
  }

  switch (event.data.type) {
    case 'height': {
      reportedHeight.value = Math.ceil(event.data.height)
      break
    }
    case 'ready': {
      sendTheme()
      break
    }
  }
})
</script>

<template>
  <ProseCodePreview
    v-if="markdown"
    :ui="{
      root: 'my-0',
      preview: 'block p-0',
      code: '[&_div]:my-0 [&_pre]:rounded-t-none',
    }"
  >
    <iframe
      v-if="src"
      ref="frameRef"
      :src="src"
      :title="`Live demo: ${name}`"
      class="block border-0 bg-default inline-full"
      loading="lazy"
      :style="{ height: `${height}px` }"
      @load="sendTheme"
    />

    <Empty
      v-else
      loading
      title="Loading demo"
      variant="naked"
      :style="{ height: `${height}px` }"
      size="sm"
    />

    <template #code>
      <ProseCodeCollapse>
        <MDC :value="markdown" />
      </ProseCodeCollapse>
    </template>
  </ProseCodePreview>

  <Empty
    v-else
    icon="tabler:file-x"
    title="Demo not found"
    :description="`docs/demos/${library}/src/examples/${name}.vue`"
    variant="outline"
    class="inline-full"
    size="sm"
  />
</template>

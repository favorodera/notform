<script setup lang="ts">
import { useEventListener } from '@vueuse/core'

/**
 * `::docs-demo`: a live example next to its source.
 *
 * The example runs in an iframe served from `/demos/<library>/`, a separate
 * little app built from `docs/demos/<library>`. That keeps a library's styles,
 * plugins, and resets out of this site, and keeps this site's out of the demo.
 * The source shown below the preview is the same `.vue` file the iframe runs, so
 * the two cannot drift apart.
 *
 * Usage in Markdown:
 * ::docs-demo{library="vuetify" name="text" min-height="460"}
 * ::
 *
 * The messages below are the whole contract with `docs/demos/shared/harness.ts`.
 * Keep the two files in step.
 */
const props = withDefaults(defineProps<{
  /** Folder under `docs/demos`: `native`, `nuxt-ui`, `shadcn-vue`, or `vuetify`. */
  library: string

  /** Lower bound for the frame height, in pixels. Use it when the demo opens popups, such as select menus. */
  minHeight?: number | string

  /** File name, without extension, in `docs/demos/<library>/src/examples`. */
  name: string
}>(), {
  minHeight: 0,
})

/** `source` value of messages sent by the demo app. */
const DEMO_SOURCE = 'notform-demo'

/** `source` value of messages sent by this component. */
const DOCS_SOURCE = 'notform-docs'

const colorMode = useColorMode()

const theme = computed(() => {
  return colorMode.value === 'dark' ? 'dark' : 'light'
})

// Each example is its own chunk and loads only when its demo is on the page.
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

  return `\`\`\`vue\n${source.trimEnd()}\n\`\`\``
})

const frame = useTemplateRef<HTMLIFrameElement>('frame')

/** Set after mount, so the iframe is never part of the server-rendered page. */
const src = ref<string>()
const reportedHeight = ref(0)

const height = computed(() => {
  return Math.max(Number(props.minHeight) || 0, reportedHeight.value || 280)
})

onMounted(() => {
  src.value = `/demos/${props.library}/index.html?theme=${theme.value}#${props.name}`
})

/** Tells the demo which theme the site uses. */
function sendTheme() {
  frame.value?.contentWindow?.postMessage(
    { source: DOCS_SOURCE, theme: theme.value, type: 'theme' },
    location.origin,
  )
}

watch(theme, sendTheme)

useEventListener('message', (event: MessageEvent) => {
  const isFromThisFrame = event.origin === location.origin && event.source === frame.value?.contentWindow

  if (!isFromThisFrame || event.data?.source !== DEMO_SOURCE) {
    return
  }

  if (event.data.type === 'ready') {
    sendTheme()
  }

  if (event.data.type === 'height' && typeof event.data.height === 'number') {
    reportedHeight.value = Math.ceil(event.data.height)
  }
})
</script>

<template>
  <div class="my-5">
    <ProseCodePreview
      v-if="markdown"
      :ui="{
        root: 'my-0',
        preview: 'block overflow-hidden p-0',
        code: '[&_div]:my-0 [&_pre]:rounded-t-none',
      }"
    >
      <iframe
        v-if="src"
        ref="frame"
        :src="src"
        :title="`Live demo: ${name}`"
        class="block border-0 bg-default inline-full"
        loading="lazy"
        :style="{ height: `${height}px` }"
        @load="sendTheme"
      />

      <div
        v-else
        aria-hidden="true"
        class="bg-default inline-full"
        :style="{ height: `${height}px` }"
      />

      <template #code>
        <ProseCodeCollapse>
          <ClientOnly>
            <MDC :value="markdown" />
          </ClientOnly>
        </ProseCodeCollapse>
      </template>
    </ProseCodePreview>

    <p
      v-else
      class="text-sm text-error"
    >
      Demo not found: docs/demos/{{ library }}/src/examples/{{ name }}.vue
    </p>
  </div>
</template>

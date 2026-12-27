<script setup lang="ts">
import { type Component, computed, defineAsyncComponent, shallowRef } from 'vue'
import { type ApiRequest, watcher } from '~/examples/api'

/** Runs a file of `examples/`, with the requests it sends below it. */
const props = defineProps<{ hasOwnStyles?: boolean, name: string }>()

const examples = import.meta.glob<Component>('/examples/*.vue', { import: 'default' })
const load = examples[`/examples/${props.name}.vue`]

if (!load) {
  throw new Error(`There is no example "${props.name}".`)
}

const Example = defineAsyncComponent(load)

const requests = shallowRef<ApiRequest[]>([])
const latest = computed(() => requests.value.at(-1))

// The examples share one API, so the one in use takes its requests.
function listen() {
  watcher.onRequest = (request) => {
    requests.value = [ ...requests.value.slice(-3), request ]
  }
}

function print(body: unknown) {
  return JSON.stringify(body, (_key, value: unknown) => (value instanceof File ? `File: ${value.name}` : value), 2)
}
</script>

<template>
  <div
    class="not-prose"
    @focusin.capture="listen"
    @pointerdown.capture="listen"
  >
    <div
      class="
        mx-auto p-6 max-inline-md

        sm:py-10
      "
      :class="{ example: !props.hasOwnStyles }"
    >
      <component :is="Example" />
    </div>

    <div
      role="status"
      class="font-mono text-xs text-muted-foreground"
    >
      <div
        v-if="latest"
        class="border-bs px-4 py-3"
      >
        <p
          v-for="(request, index) in requests"
          :key="index"
          class="flex justify-between gap-4"
        >
          <span class="wrap-anywhere text-foreground">{{ request.method }} {{ request.path }}</span>

          <span
            :class="request.status && request.status >= 400 ? `text-destructive` : `
              text-success
            `"
          >
            {{ request.status ?? '…' }}
          </span>
        </p>

        <pre
          v-if="latest.body"
          class="mbs-2 overflow-x-auto"
        >{{ print(latest.body) }}</pre>
      </div>
    </div>
  </div>
</template>

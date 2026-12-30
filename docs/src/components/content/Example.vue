<script setup lang="ts">
import { RotateCcw } from '@lucide/vue'
import { TabsPanel } from '@ui-sdk/vue/tabs'
import { useTemplateRef } from 'vue'
import ExampleFrame from '@/components/example/frame.vue'
import ExampleRun from '@/components/example/run.vue'
import Expandable from '@/components/expandable.vue'
import { button } from '@/ui/button'
import { tabs } from '@/ui/tabs'
import Tabs from './Tabs.vue'

/** Shows a live example with its source code, which is passed as the default slot. */
const props = withDefaults(defineProps<{

  /** Name of a file in `examples/`, or of an app in that folder when `styles` is `framed`. */
  name: string

  /** Source of the styles: the site, the example itself, or a separate app in an iframe. */
  styles?: 'framed' | 'own' | 'site'
}>(), { styles: 'site' })

const preview = useTemplateRef<{ reset: () => void }>('preview')
</script>

<template>
  <Tabs
    :items="['Preview', 'Code']"
    :label="`Example: ${props.name}`"
  >
    <TabsPanel
      value="Preview"
      keep-mounted
      :class="tabs().panel()"
    >
      <!-- Hidden when the example has a reset button of its own. -->
      <button
        type="button"
        aria-label="Reset example"
        :class="button({ intent: 'ghost', class: 'absolute inset-bs-2 inset-e-2 px-2.5 text-[0.8125rem] block-7 has-[~*_[type=reset]]:hidden' })"
        @click="preview?.reset()"
      >
        <RotateCcw aria-hidden="true" />
        Reset
      </button>

      <ExampleFrame
        v-if="props.styles === 'framed'"
        ref="preview"
        :name="props.name"
      />

      <ExampleRun
        v-else
        ref="preview"
        :name="props.name"
        :has-own-styles="props.styles === 'own'"
      />
    </TabsPanel>

    <TabsPanel
      value="Code"
      :class="tabs().panel()"
    >
      <Expandable
        name="code"
        class="[&>button]:px-4"
      >
        <div
          class="
            block-body

            [&_.fd-scroll-container]:max-block-150!
          "
        >
          <slot />
        </div>
      </Expandable>
    </TabsPanel>
  </Tabs>
</template>

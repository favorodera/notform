<script setup lang="ts">
import { TabsPanel } from '@ui-sdk/vue/tabs'
import ExampleFrame from '@/components/example/frame.vue'
import ExampleRun from '@/components/example/run.vue'
import Expandable from '@/components/expandable.vue'
import { tabs } from '@/ui/tabs'
import Tabs from './Tabs.vue'

/** Runs a form beside its code, which the slot takes. */
const props = withDefaults(defineProps<{

  /** A file of `examples/`, or an app there when it is `framed`. */
  name: string

  /** Where its styles come from: this site, the form itself, or a page of its own in a frame. */
  styles?: 'framed' | 'own' | 'site'
}>(), { styles: 'site' })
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
      <ExampleFrame
        v-if="props.styles === 'framed'"
        :name="props.name"
      />

      <ExampleRun
        v-else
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

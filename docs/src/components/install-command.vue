<script setup lang="ts">
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@ui-sdk/vue/select'
import { computed, shallowRef } from 'vue'
import { useCopy } from '@/composables/use-copy'
import { Check, ChevronDown, Copy } from '@/ui/icons'
import { popup } from '@/ui/popup'

const props = defineProps<{ packages: string }>()

const managers = [ 'npm', 'pnpm', 'yarn', 'bun' ]
const manager = shallowRef('npm')
const command = computed(() => `${manager.value} ${manager.value === 'npm' ? 'install' : 'add'} ${props.packages}`)
const css = popup()
const { copy, isCopied } = useCopy()
</script>

<template>
  <div
    role="group"
    aria-label="Install"
    class="
      flex divide-x divide-background bg-foreground/6 block-10 max-inline-full
      min-inline-0
    "
  >
    <Select
      v-model="manager"
      :items="managers"
    >
      <SelectTrigger
        aria-label="Package manager"
        class="
          flex shrink-0 items-center justify-between px-3 text-sm font-medium
          transition-colors inline-20

          hover:bg-foreground/6
        "
      >
        <SelectValue />

        <ChevronDown
          aria-hidden="true"
          class="text-muted-foreground block-3.5 inline-3.5"
        />
      </SelectTrigger>

      <SelectContent :class="css.content({ class: 'min-w-20' })">
        <SelectItem
          v-for="name in managers"
          :key="name"
          :value="name"
          :class="css.item({ class: 'data-selected:font-medium' })"
        >
          {{ name }}
        </SelectItem>
      </SelectContent>
    </Select>

    <button
      type="button"
      :aria-label="isCopied ? 'Copied' : `Copy ${command}`"
      class="
        group flex items-center gap-3 px-3 transition-colors min-inline-0

        hover:bg-foreground/6

        sm:px-4
      "
      @click="copy(command)"
    >
      <code
        class="
          truncate font-mono text-xs

          sm:text-[0.8125rem]
        "
      >{{ command }}</code>

      <component
        :is="isCopied ? Check : Copy"
        aria-hidden="true"
        class="
          shrink-0 text-muted-foreground block-3.5 inline-3.5

          group-hover:text-foreground
        "
      />
    </button>
  </div>
</template>

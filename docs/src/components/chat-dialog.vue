<script setup lang="ts">
import type { DocsLayoutProps } from 'vuesho/ui/layouts/docs'
import { Dialog, DialogBackdrop, DialogContent, DialogTitle, DialogTrigger } from '@ui-sdk/vue/dialog'
import { useLayoutProps } from 'vuesho/client'
import { RenderNode } from 'vuesho/ui/layouts/shared'
import { button } from '@/ui/button'

// It returns only the props that a layout declares.
const layoutProps = useLayoutProps<DocsLayoutProps>({ props: [ 'aiChat' ] })
</script>

<!-- eslint-disable vue/no-root-v-if -- a site without the chat has no button -->
<template>
  <Dialog
    v-if="layoutProps.aiChat"
    :open="layoutProps.aiChat.open"
    @update:open="layoutProps.aiChat.onOpenChange($event)"
  >
    <!-- A phone opens it from the search panel. -->
    <DialogTrigger :class="button({ class: 'max-sm:hidden' })">
      Ask AI
    </DialogTrigger>

    <DialogBackdrop class="fixed inset-0 z-50 bg-black/60" />

    <DialogContent
      initial-focus="textarea"
      class="
        fixed inset-y-0 inset-s-auto inset-e-0 z-50 m-0 border-0 bg-background
        text-foreground transition-transform duration-300 ease-out block-dvh
        inline-[min(28rem,100vw)] max-block-none

        starting:translate-x-full
      "
    >
      <DialogTitle class="sr-only">
        Ask AI
      </DialogTitle>

      <RenderNode :node="layoutProps.aiChat.panel" />
    </DialogContent>
  </Dialog>
</template>

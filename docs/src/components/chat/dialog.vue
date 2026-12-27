<script setup lang="ts">
import type { DocsLayoutProps } from 'vuesho/ui/layouts/docs'
import { Dialog, DialogBackdrop, DialogContent, DialogTitle, DialogTrigger } from '@ui-sdk/vue/dialog'
import { useLayoutProps } from 'vuesho/client'
import { RenderNode } from 'vuesho/ui/layouts/shared'
import ChatSkeleton from '@/components/chat/skeleton.vue'
import { button } from '@/ui/button'

// It returns only the props that a layout declares.
const layoutProps = useLayoutProps<DocsLayoutProps>({ props: [ 'aiChat' ] })

/**
 * Puts a suggested question in the box, to change or send. The chat would send it at once, and has no option for this.
 * @param event A click in the panel, before the chat sees it.
 */
function fillIn(event: MouseEvent) {
  const question = (event.target as Element).closest('[aria-label="Suggestions"] button')?.textContent
  const box = (event.currentTarget as Element).querySelector('textarea')

  if (!question || !box) {
    return
  }

  event.stopPropagation()
  box.value = question
  box.dispatchEvent(new Event('input', { bubbles: true }))
  box.focus()
}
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
      @click.capture="fillIn"
    >
      <DialogTitle class="sr-only">
        Ask AI
      </DialogTitle>

      <Suspense>
        <RenderNode :node="layoutProps.aiChat.panel" />

        <template #fallback>
          <ChatSkeleton />
        </template>
      </Suspense>
    </DialogContent>
  </Dialog>
</template>

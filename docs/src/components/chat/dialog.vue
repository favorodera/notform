<script setup lang="ts">
import type { DocsLayoutProps } from 'vuesho/ui/layouts/docs'
import { Dialog, DialogBackdrop, DialogContent, DialogTitle, DialogTrigger } from '@ui-sdk/vue/dialog'
import { useLayoutProps } from 'vuesho/client'
import { RenderNode } from 'vuesho/ui/layouts/shared'
import ChatSkeleton from '@/components/chat/skeleton.vue'
import { button } from '@/ui/button'

// `useLayoutProps` returns only the props that are listed.
const layoutProps = useLayoutProps<DocsLayoutProps>({ props: [ 'aiChat' ] })

/**
 * Fills the input with a suggested question. By default the chat sends it immediately, with no option to change that.
 * @param event A click inside the panel, in the capture phase.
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
    <!-- On small screens this action is in the search dialog. -->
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

<script setup lang="ts">
import { X } from '@lucide/vue'
import { DialogClose } from '@ui-sdk/vue/dialog'
import { site } from '~/site/site'
</script>

<template>
  <!-- The shape of the chat, shown while its code loads on the first open. -->
  <div class="flex flex-col p-3 block-full">
    <div
      class="
        -mbs-1 flex items-center justify-between text-sm text-muted-foreground
      "
    >
      Ask AI

      <DialogClose
        aria-label="Close"
        class="
          -me-2 grid place-items-center block-8 inline-8

          hover:text-foreground
        "
      >
        <X
          aria-hidden="true"
          class="block-4 inline-4"
        />
      </DialogClose>
    </div>

    <p
      role="status"
      class="sr-only"
    >
      Loading the chat
    </p>

    <!-- The real questions, unseen, give each block the width it will have. -->
    <div
      aria-hidden="true"
      class="
        mbs-auto text-transparent select-none

        motion-safe:animate-pulse
      "
    >
      <div class="bg-foreground/8 block-6 inline-56" />

      <div class="mbs-2 bg-foreground/6 block-4 inline-5/6" />

      <div class="mbs-4 flex flex-wrap gap-1.5">
        <span
          v-for="question in site.chat.suggestions"
          :key="question"
          class="
            flex items-center bg-foreground/6 px-3 text-[0.8125rem] block-7
          "
        >{{ question }}</span>
      </div>

      <div class="mbs-6 bg-foreground/6 block-10.5" />
    </div>
  </div>
</template>

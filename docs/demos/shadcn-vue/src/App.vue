<script setup lang="ts">
import type { Component } from 'vue'
import { Toaster } from '@/components/ui/sonner'

defineProps<{
  example: Component
}>()
</script>

<template>
  <div class="block-full inline-full">
    <component :is="example" />

    <Toaster />
  </div>
</template>

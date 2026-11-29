<script setup lang="ts">
import type { Component } from 'vue'

defineProps<{
  example: Component
}>()
</script>

<template>
  <UApp>
    <component :is="example" />
  </UApp>
</template>

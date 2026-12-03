<script setup lang="ts">
import type { Component } from 'vue'

defineProps<{
  example: Component
}>()
</script>

<template>
  <component :is="example" />
</template>

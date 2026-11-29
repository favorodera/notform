<script setup lang="ts">
import type { Component } from 'vue'

defineProps<{
  example: Component
}>()
</script>

<template>
  <v-app>
    <component :is="example" />
  </v-app>
</template>

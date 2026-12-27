<script setup lang="ts">
import { ErrorMessage, type FieldInstance } from 'notform'

defineOptions({ inheritAttrs: false })

const props = defineProps<{ field: FieldInstance<string>, label: string }>()
</script>

<template>
  <label :for="props.field.path">{{ props.label }}</label>

  <input
    v-bind="{ ...$attrs, ...props.field.events }"
    :id="props.field.path"
    v-model="props.field.model"
    :aria-describedby="props.field.isValid ? undefined : `${props.field.path}-error`"
    :aria-invalid="!props.field.isValid"
  >

  <ErrorMessage
    :id="`${props.field.path}-error`"
    :errors="props.field"
  />
</template>

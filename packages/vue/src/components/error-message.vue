<script setup lang="ts">
import { computed } from 'vue'
import type { ErrorMessageProps, ErrorMessageSlots } from '../types/error-message'

/**
 * `<ErrorMessage>`: shows one error message of a field, an array field, an array item, the form,
 * or a plain list of issues. Renders nothing when there is no error.
 * @example
 * <ErrorMessage :errors="field" />
 * <ErrorMessage :errors="form" level="form" />
 */

defineOptions({ inheritAttrs: false })

defineSlots<ErrorMessageSlots>()

const props = withDefaults(defineProps<ErrorMessageProps>(), {
  as: 'span',
  level: 'field',
})

const message = computed(() => {
  const issues = Array.isArray(props.errors) ? props.errors : props.errors?.errors

  // schemas report a form-level issue with an empty path or with none
  const issue = props.level === 'form' ? issues?.find(({ path }) => !path?.length) : issues?.[0]

  return issue?.message
})
</script>

<!-- eslint-disable-next-line vue/no-root-v-if -->
<template>
  <component
    :is="props.as"
    v-if="message"
    v-bind="$attrs"
  >
    <slot :message="message">
      {{ message }}
    </slot>
  </component>
</template>

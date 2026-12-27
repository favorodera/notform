/**
 * @packageDocumentation
 * Headless, schema-driven form handling for Vue.
 *
 * Bring any Standard Schema compatible schema (Zod, Valibot, ArkType, ...),
 * create a form with `useForm`, and render it with `<Form>`, `<Field>` and `<ArrayField>`.
 */

import ErrorMessage from './components/error-message.vue'

// Components
export { default as ArrayField } from './components/array-field.vue'
export { default as ErrorMessage } from './components/error-message.vue'
export { default as Field } from './components/field.vue'
export { default as Form } from './components/form.vue'

/** @deprecated Renamed to `ErrorMessage`. Removed in the next major version. */
export const FieldError = ErrorMessage

// Composable
export { useForm } from './composables/use-form'

// Types
export type * from './public-types'

import type { Component } from 'vue'
import type { ValidationIssue } from './validation'

/** Props of the `<ErrorMessage>` component. */
export type ErrorMessageProps = {
  /**
   * HTML tag name or Vue component used to render the message.
   * @default 'span'
   */
  as?: Component | string

  /** A list of issues, or anything that has one (a field, an array field, an array item, the form). Only one message is shown. */
  errors: ValidationIssue[] | { readonly errors: ValidationIssue[] }

  /**
   * Which message is shown.
   *
   * - `'field'`: the first one in `errors`.
   *
   * - `'form'`: the first one without a path, which belongs to the whole form.
   * @default 'field'
   */
  level?: 'field' | 'form'
}

/** Slots of the `<ErrorMessage>` component. */
export type ErrorMessageSlots = {
  /** Receives the `message` to display. */
  default?: (props: { message?: string }) => void
}

/** @deprecated Renamed to `ErrorMessageProps`. Removed in the next major version. */
export type FieldErrorProps = ErrorMessageProps

/** @deprecated Renamed to `ErrorMessageSlots`. Removed in the next major version. */
export type FieldErrorSlots = ErrorMessageSlots

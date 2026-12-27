---
title: Move from VeeValidate
description: What each part of VeeValidate is called in NotForm, and the four things that behave differently.
---

This page compares NotForm with VeeValidate 4. Both can live in one app, so you can move one form at a time.

## The same form, twice

<Tabs :items="['VeeValidate', 'NotForm']" label="Library">
<Tab value="VeeValidate">

```vue nocheck
<script setup lang="ts">
import { toTypedSchema } from '@vee-validate/zod'
import { useForm } from 'vee-validate'
import { z } from 'zod'
import { api } from './api'

const { defineField, errors, handleSubmit, isSubmitting } = useForm({
  initialValues: { email: '', password: '' },
  validationSchema: toTypedSchema(z.object({
    email: z.string().email('Enter a valid email.'),
    password: z.string().min(8, 'Use at least 8 characters.'),
  })),
})

const [ email, emailProps ] = defineField('email')
const [ password, passwordProps ] = defineField('password')

const onSubmit = handleSubmit(async (data) => {
  await api.post('/accounts', data)
})
</script>

<template>
  <form
    novalidate
    @submit="onSubmit"
  >
    <label>
      Email
      <input
        v-model="email"
        v-bind="emailProps"
        type="email"
      >
    </label>

    <span>{{ errors.email }}</span>

    <label>
      Password
      <input
        v-model="password"
        v-bind="passwordProps"
        type="password"
      >
    </label>

    <span>{{ errors.password }}</span>

    <button
      type="submit"
      :disabled="isSubmitting"
    >
      Create account
    </button>
  </form>
</template>
```

</Tab>
<Tab value="NotForm">

<include cwd>examples/sign-up.vue</include>

</Tab>
</Tabs>

## What is called what

| VeeValidate | NotForm |
| --- | --- |
| `validationSchema: toTypedSchema(schema)` | [`schema`](/docs/reference/use-form#FormConfig), without an adapter |
| `handleSubmit(callback)` | `onSubmit` in `useForm`, and [`<Form>`](/docs/reference/components#Form) around the inputs |
| `defineField('email')`, `useField('email')` | [`form.field('email')`](/docs/learn/fields) |
| `<Field name="email">` | [`<Field :field="form.field('email')">`](/docs/reference/components#Field) |
| `<ErrorMessage name="email">` | [`<ErrorMessage :errors="field">`](/docs/reference/components#ErrorMessage) |
| `<FieldArray>`, `useFieldArray('users')` | [`form.arrayField('users')`](/docs/learn/lists) |
| `users[0].name` | `users.0.name` |
| `errors.email` | `field.errors[0]?.message` |
| `meta.dirty`, `meta.touched` | `form.isDirty`, `form.isTouched` |
| `setFieldValue('email', value)` | `form.setValue('email', value)`, which does not check |
| `setFieldError('email', message)` | [`form.setError({ message, path: ['email'] })`](/docs/learn/errors#add-an-error-yourself) |
| `resetForm({ values })` | [`form.reset(values)`](/docs/learn/submit#start-over) |
| `validateOnBlur`, `validateOnInput`, … | [`validateOn: { blur, change, input }`](/docs/learn/validation#change-when-a-field-is-checked) |
| `useFormContext()` | [Pass the form as a prop](/docs/guides/split-a-form#a-part-of-the-form) |
| `defineRule('required', …)`, `rules="required"` | A rule in the schema |

## What behaves differently

### A form is valid until it is checked

VeeValidate checks silently when the form appears, so `meta.valid` is false for an empty form. `form.isValid` only says that [there are no errors yet](/docs/learn/form-state#valid-means-no-errors-yet). If you disable a button with `!meta.valid`, remove that instead of translating it.

### Writing does not check

`setFieldValue()` checks the field, unless you tell it not to. In NotForm, [writing a value](/docs/learn/fields#change-a-value-from-code) never does. Call `field.validate()` after it if you need to.

### Hidden fields keep their value

VeeValidate drops the value of a field that leaves the page, unless you set `keepValuesOnUnmount`. NotForm always [keeps it](/docs/learn/fields#a-field-that-is-not-on-the-page).

- If you set `keepValuesOnUnmount` for a form in steps, you no longer need it.
- If you relied on the value going away, [leave it out in the schema](/docs/guides/related-fields#ask-for-a-field-only-when-it-matters).

### Rules live in the schema

There are no global rules and no rules on a field. A form without a schema needs one now.

## Move one form

1. Install `notform`. Your schema library stays.
2. Take `toTypedSchema()` off the schema, and pass the schema to `useForm`.
3. Give every field a [starting value](/docs/learn/schema#starting-values).
4. Move the callback of `handleSubmit` to `onSubmit`, and the `<form>` to `<Form>`.
5. Replace each `defineField` or `<Field>`. Types point out the paths with brackets.
6. Look for `meta.valid` and for inputs behind a `v-if`.

When the last form has moved, remove `vee-validate` and its adapters.

<script setup lang="ts">
import { Field, FieldError, Form, useForm } from 'notform'
import { watch } from 'vue'
import { z } from 'zod'
import { api } from './api'

const form = useForm({
  initialValues: { confirm: '', password: '' },
  async onSubmit({ password }) {
    await api.put('/password', { password })
  },
  schema: z
    .object({
      confirm: z.string(),
      password: z.string().min(8, 'Use at least 8 characters.'),
    })
    .refine(({ confirm, password }) => confirm === password, {
      message: 'The passwords do not match.',
      path: [ 'confirm' ],
      // Zod skips this rule while any other field is invalid, unless told when to run it.
      when: () => true,
    }),
})

const confirm = form.field('confirm')

// A new password can make the second one wrong, or right again.
watch(() => form.values.password, () => {
  if (confirm.isTouched) {
    void confirm.validate()
  }
})
</script>

<template>
  <Form
    :form="form"
    novalidate
  >
    <Field
      v-slot="{ field }"
      :field="form.field('password')"
    >
      <label>
        New password
        <input
          v-model="field.model"
          v-bind="field.events"
          type="password"
          autocomplete="new-password"
        >
      </label>

      <FieldError :errors="field" />
    </Field>

    <Field
      v-slot="{ field }"
      :field="confirm"
    >
      <label>
        Repeat it
        <input
          v-model="field.model"
          v-bind="field.events"
          type="password"
          autocomplete="new-password"
        >
      </label>

      <FieldError :errors="field" />
    </Field>

    <button
      type="submit"
      :disabled="form.isSubmitting"
    >
      Change password
    </button>
  </Form>
</template>

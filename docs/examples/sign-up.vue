<script setup lang="ts">
import { Field, FieldError, Form, useForm } from 'notform'
import { z } from 'zod'
import { api } from './api'

const form = useForm({
  initialValues: { email: '', password: '' },
  async onSubmit(data) {
    await api.post('/accounts', data)
  },
  schema: z.object({
    email: z.email('Enter a valid email.'),
    password: z.string().min(8, 'Use at least 8 characters.'),
  }),
})
</script>

<template>
  <Form
    :form="form"
    novalidate
  >
    <Field
      v-slot="{ field }"
      :field="form.field('email')"
    >
      <label>
        Email
        <input
          v-model="field.model"
          v-bind="field.events"
          type="email"
          autocomplete="email"
        >
      </label>

      <FieldError :errors="field" />
    </Field>

    <Field
      v-slot="{ field }"
      :field="form.field('password')"
    >
      <label>
        Password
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
      {{ form.isSubmitting ? 'Creating account…' : 'Create account' }}
    </button>
  </Form>
</template>

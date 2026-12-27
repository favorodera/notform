<script setup lang="ts">
import { ErrorMessage, Field, Form, useForm } from 'notform'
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
  <Form :form="form">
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

      <ErrorMessage :errors="field" />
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

      <ErrorMessage :errors="field" />
    </Field>

    <button
      type="submit"
      :disabled="form.isSubmitting"
    >
      {{ form.isSubmitting ? 'Creating account…' : 'Create account' }}
    </button>
  </Form>
</template>

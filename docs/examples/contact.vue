<script setup lang="ts">
import { ErrorMessage, Field, Form, useForm } from 'notform'
import { z } from 'zod'
import { api } from './api'

const form = useForm({
  initialValues: { email: '', phone: '' },
  async onSubmit(data) {
    await api.post('/contacts', data)
  },
  schema: z
    .object({ email: z.string(), phone: z.string() })
    // Without a path, the error belongs to the form instead of a field.
    .refine(({ email, phone }) => email || phone, 'Leave an email or a phone number.'),
})
</script>

<template>
  <Form :form="form">
    <ErrorMessage
      :errors="form"
      level="form"
      as="p"
      role="alert"
    />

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
        >
      </label>
    </Field>

    <Field
      v-slot="{ field }"
      :field="form.field('phone')"
    >
      <label>
        Phone
        <input
          v-model="field.model"
          v-bind="field.events"
          type="tel"
        >
      </label>
    </Field>

    <button
      type="submit"
      :disabled="form.isSubmitting"
    >
      Send
    </button>
  </Form>
</template>

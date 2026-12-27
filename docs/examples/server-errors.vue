<script setup lang="ts">
import { ErrorMessage, Field, Form, useForm } from 'notform'
import { z } from 'zod'
import { api } from './api'

const form = useForm({
  initialValues: { username: 'ada' },
  async onSubmit(data) {
    try {
      const response = await api.post('/members', data)

      // Example response: { errors: { username: 'That username is taken.' } }
      if (response.status === 422) {
        const { errors } = await response.json() as { errors: Record<string, string> }

        for (const [ name, message ] of Object.entries(errors)) {
          form.setError({ message, path: [ name ] })
        }
      } else if (!response.ok) {
        form.setError({ message: 'Something went wrong. Try again.' })
      }
    } catch {
      form.setError({ message: 'We could not reach the server. Check your connection.' })
    }
  },
  schema: z.object({
    username: z.string().min(3, 'Use at least 3 characters.'),
  }),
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
      :field="form.field('username')"
    >
      <label>
        Username
        <input
          v-model="field.model"
          v-bind="field.events"
          autocomplete="username"
        >
      </label>

      <ErrorMessage :errors="field" />
    </Field>

    <button
      type="submit"
      :disabled="form.isSubmitting"
    >
      Join
    </button>
  </Form>
</template>

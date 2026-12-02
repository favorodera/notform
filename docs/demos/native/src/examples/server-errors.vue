<script setup lang="ts">
import { Field, FieldError, Form, useForm } from 'notform'
import { computed } from 'vue'
import { z } from 'zod'
import { toast } from '@/utils/toast'

/*
 * Mock cases: `admin` and `taken@example.com` return 422, `broken` returns 500,
 * and `offline` simulates a network error.
 */
async function mockRegister(data: { email: string, username: string }) {
  await new Promise((resolve) => {
    setTimeout(resolve, 800)
  })

  if (data.username === 'offline') {
    throw new TypeError('Failed to fetch')
  }

  if (data.username === 'broken') {
    return new Response(undefined, { status: 500 })
  }

  const errors: Record<string, string> = {}

  if (data.username === 'admin') {
    errors.username = 'Already in use.'
  }

  if (data.email === 'taken@example.com') {
    errors.email = 'Already in use.'
  }

  if (Object.keys(errors).length > 0) {
    return Response.json({ errors }, { status: 422 })
  }

  return new Response(undefined, { status: 201 })
}

const form = useForm({
  initialValues: { email: '', username: '' },
  async onSubmit(data) {
    try {
      const response = await mockRegister(data)

      // A 422 response contains field errors.
      if (response.status === 422) {
        const { errors } = await response.json()

        for (const [name, message] of Object.entries<string>(errors)) {
          form.setError({ message, path: [name] })
        }

        return
      }

      if (!response.ok) {
        form.setError({ message: 'Something went wrong. Please try again.' })
        return
      }

      toast(`Account created for ${data.email}.`)
    } catch {
      form.setError({ message: 'We could not reach the server. Check your connection.' })
    }
  },
  schema: z.object({
    email: z.email('Enter a valid email address.'),
    username: z.string().min(3, 'Use at least 3 characters.'),
  }),
})

// Issues without a path are form-level errors.
const formErrors = computed(() => {
  return form.errors.filter((issue) => {
    return !issue.path?.length
  })
})
</script>

<template>
  <Form
    :form="form"
    novalidate
    class="stack"
  >
    <FieldError
      :errors="formErrors"
      as="p"
      role="alert"
      class="error"
    />

    <Field
      v-slot="{ field }"
      :field="form.field('username')"
    >
      <div class="field">
        <label :for="field.path">Username</label>

        <input
          :id="field.path"
          v-model="field.model"
          v-bind="field.events"
          :disabled="form.isSubmitting"
          type="text"
          placeholder="Enter your username"
          autocomplete="username"
        >

        <FieldError
          :errors="field"
          class="error"
        />
      </div>
    </Field>

    <Field
      v-slot="{ field }"
      :field="form.field('email')"
    >
      <div class="field">
        <label :for="field.path">Email</label>

        <input
          :id="field.path"
          v-model="field.model"
          v-bind="field.events"
          :disabled="form.isSubmitting"
          placeholder="Enter your email"
          autocomplete="email"
          type="email"
        >

        <FieldError
          :errors="field"
          class="error"
        />
      </div>
    </Field>

    <div class="actions">
      <button
        type="submit"
        class="button button-primary"
        :disabled="form.isSubmitting"
      >
        {{ form.isSubmitting ? 'Creating account...' : 'Create account' }}
      </button>
    </div>
  </Form>
</template>

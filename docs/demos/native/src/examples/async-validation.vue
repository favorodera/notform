<script setup lang="ts">
import { Field, FieldError, Form, useForm } from 'notform'
import { reactive } from 'vue'
import { z } from 'zod'
import { toast } from '@/utils/toast'

/*
 * Replace this mock with a request returning `{ taken: boolean }`:
 *
 *   const response = await fetch(`/api/usernames/${encodeURIComponent(username)}`)
 *   return (await response.json() as { taken: boolean }).taken
 *
 * The mock marks `admin` unavailable.
 */
async function isUsernameTaken(username: string): Promise<boolean> {
  await new Promise((resolve) => {
    setTimeout(resolve, 600)
  })

  return username === 'admin'
}

// Cache results to avoid repeat checks; clear before submit to recheck availability.
const checked = reactive(new Map<string, boolean>())

const form = useForm({
  initialValues: { email: '', username: '' },
  async onSubmit(data) {
    checked.clear()

    // Stand in for the registration request.
    await new Promise((resolve) => {
      setTimeout(resolve, 800)
    })

    toast(`Account created for ${data.email}.`)
  },
  schema: z.object({
    email: z.email('Enter a valid email address.'),
    username: z.string()
      .min(3, 'Use at least 3 characters.')
      .refine(async (value) => {
        // Skip the request when the minimum-length rule fails.
        if (value.length < 3) {
          return true
        }

        let taken = checked.get(value)

        if (taken === undefined) {
          taken = await isUsernameTaken(value)
          checked.set(value, taken)
        }

        return !taken
      }, 'That username is taken.'),
  }),
})
</script>

<template>
  <Form
    :form="form"
    novalidate
    class="stack"
  >
    <Field
      v-slot="{ field }"
      :field="form.field('username', {
        debounce: 400,
        validateOn: { input: true },
      })"
    >
      <div class="field">
        <div class="row items-center justify-between inline-full">
          <label :for="field.path">Username</label>

          <span
            v-if="field.isValidating"
            class="text-sm font-normal text-warning"
            role="status"
          >
            Checking...
          </span>

          <span
            v-else-if="checked.get(field.model) === false"
            class="text-sm font-normal text-success"
            role="status"
          >
            Username available
          </span>
        </div>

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
          placeholder="Enter your email"
          :disabled="form.isSubmitting"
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

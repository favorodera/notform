<script setup lang="ts">
import { Field, FieldError, Form, useForm } from 'notform'
import { reactive, ref } from 'vue'
import { z } from 'zod'

/*
 * Demo only, stands in for a real endpoint. To use one, replace the body
 * of `isUsernameTaken` with:
 *
 *   const response = await fetch(`/api/usernames/${encodeURIComponent(username)}`)
 *   const body = await response.json() as { taken: boolean }
 *
 *   return body.taken
 *
 * Try these values:
 *   username "admin" -> taken
 */
async function isUsernameTaken(username: string): Promise<boolean> {
  await new Promise((resolve) => {
    setTimeout(resolve, 600)
  })

  return username === 'admin'
}

/*
 * Unchanged values never hit the network twice. Cleared on submit, since a
 * username that was available may be taken by the time the form is sent.
 * Reactive, so the template only shows "available" for a value that was checked.
 */
const checked = reactive(new Map<string, boolean>())

const successMessage = ref<string>()

const form = useForm({
  initialValues: { email: '', username: '' },
  async onSubmit(data) {
    checked.clear()
    successMessage.value = undefined

    // Demo only, stands in for the register request.
    await new Promise((resolve) => {
      setTimeout(resolve, 800)
    })

    successMessage.value = `Account created for ${data.email}.`
  },
  schema: z.object({
    email: z.email('Enter a valid email address.'),
    username: z.string()
      .min(3, 'Use at least 3 characters.')
      .refine(async (value) => {
        // skip the request when the cheaper rule already fails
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
            class="status status-pending"
            role="status"
          >
            Checking...
          </span>

          <span
            v-else-if="checked.get(field.model) === false"
            class="status status-success"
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

    <p
      v-if="successMessage"
      class="status"
      role="status"
    >
      {{ successMessage }}
    </p>
  </Form>
</template>

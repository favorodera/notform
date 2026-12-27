<script setup lang="ts">
import { Field, FieldError, Form, useForm } from 'notform'
import { z } from 'zod'
import { api } from './api'

const answers = new Map<string, Promise<boolean>>()

async function ask(username: string) {
  try {
    const response = await api.get(`/usernames/${encodeURIComponent(username)}`)
    const { isTaken } = await response.json() as { isTaken: boolean }

    return isTaken
  } catch (error) {
    // Failed requests are not cached.
    answers.delete(username)

    throw error
  }
}

function isTaken(username: string) {
  const answer = answers.get(username) ?? ask(username)

  answers.set(username, answer)

  return answer
}

const username = z.string().min(3, 'Use at least 3 characters.')

const form = useForm({
  initialValues: { username: '' },
  async onSubmit(data) {
    await api.post('/accounts', data)
  },
  schema: z.object({
    username: username.refine(
      // Skips the request when the name already fails the synchronous rules.
      async (value) => !username.safeParse(value).success || !(await isTaken(value)),
      'That username is taken.',
    ),
  }),
})

const usernameField = form.field('username', { debounce: 400, validateOn: { input: true } })
</script>

<template>
  <Form
    :form="form"
    novalidate
  >
    <Field
      v-slot="{ field }"
      :field="usernameField"
    >
      <label>
        Username
        <input
          v-model="field.model"
          v-bind="field.events"
          autocomplete="off"
          placeholder="Try ada, then ada2"
        >
      </label>

      <p
        v-if="field.isValidating"
        role="status"
      >
        Checking…
      </p>

      <FieldError
        v-else
        :errors="field"
      />
    </Field>

    <button
      type="submit"
      :disabled="form.isSubmitting"
    >
      Create account
    </button>
  </Form>
</template>

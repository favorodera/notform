<script setup lang="ts">
import { Form, useForm } from 'notform'
import { ref } from 'vue'
import { z } from 'zod'

// Simulates a server that responds slowly for "ada" and quickly for other names.
async function isTaken(username: string) {
  await new Promise((resolve) => {
    setTimeout(resolve, username === 'ada' ? 2000 : 200)
  })

  return username === 'ada'
}

const byHand = ref('')

async function check(username: string) {
  byHand.value = await isTaken(username) ? `${username} is taken` : `${username} is free`
}

const form = useForm({
  initialValues: { username: '' },
  schema: z.object({
    username: z.string().refine(async (username) => !(await isTaken(username)), {
      error: ({ input }) => `${String(input)} is taken`,
    }),
  }),
})

const username = form.field('username', { validateOn: { input: true } })
</script>

<template>
  <Form
    :form="form"
    novalidate
  >
    <label>
      Username
      <input
        v-model="username.model"
        v-bind="username.events"
        autocomplete="off"
        placeholder="Type ada2"
        @input="check(username.model)"
      >
    </label>

    <dl aria-live="polite">
      <div>
        <dt>By hand</dt>

        <dd>{{ byHand }}</dd>
      </div>

      <div>
        <dt>With NotForm</dt>

        <dd v-if="username.isValidating">
          Checking…
        </dd>

        <dd v-else-if="username.model">
          {{ username.errors[0]?.message ?? `${username.model} is free` }}
        </dd>
      </div>
    </dl>
  </Form>
</template>

<script setup lang="ts">
import { ErrorMessage, Field, Form, useForm } from 'notform'
import { z } from 'zod'
import { api } from './api'

const form = useForm({
  initialValues: { name: 'Ada', team: 'Engines' },
  async onSubmit(data) {
    await api.put('/profile', data)
  },
  schema: z.object({
    name: z.string().min(1, 'Enter a name.'),
    team: z.string().min(1, 'Enter a team.'),
  }),
})

const flags = [ 'isDirty', 'isTouched', 'isValid', 'isValidating', 'isSubmitting', 'isSubmitted', 'submitCount' ] as const
</script>

<template>
  <Form :form="form">
    <Field
      v-slot="{ field }"
      :field="form.field('name')"
    >
      <label>
        Name
        <input
          v-model="field.model"
          v-bind="field.events"
        >
      </label>

      <ErrorMessage :errors="field" />
    </Field>

    <Field
      v-slot="{ field }"
      :field="form.field('team')"
    >
      <label>
        Team
        <input
          v-model="field.model"
          v-bind="field.events"
        >
      </label>

      <ErrorMessage :errors="field" />
    </Field>

    <div>
      <button type="reset">
        Reset
      </button>

      <button
        type="submit"
        :disabled="form.isSubmitting"
      >
        Save
      </button>
    </div>

    <dl>
      <div
        v-for="flag in flags"
        :key="flag"
      >
        <dt>{{ flag }}</dt>

        <dd>{{ form[flag] }}</dd>
      </div>
    </dl>
  </Form>
</template>

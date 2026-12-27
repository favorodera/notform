<script setup lang="ts">
import { Field, FieldError, Form, useForm } from 'notform'
import { computed, ref } from 'vue'
import { z } from 'zod'
import { api } from './api'

const account = z.object({ email: z.email('Enter a valid email.') })
const workspace = z.object({ workspace: z.string().min(1, 'Name the workspace.') })

// Each step adds its rules to the ones before it, so the last one checks everything.
const steps = [ account, account.extend(workspace.shape) ] as const

const step = ref(0)
const isLast = computed(() => step.value === steps.length - 1)

const form = useForm({
  initialValues: { email: '', workspace: '' },
  async onSubmit(data) {
    if (isLast.value) {
      await api.post('/workspaces', data)
    } else {
      step.value++
    }
  },
  schema: () => steps[step.value] as typeof steps[1],
})
</script>

<template>
  <Form
    :form="form"
    novalidate
  >
    <p>Step {{ step + 1 }} of {{ steps.length }}</p>

    <Field
      v-if="step === 0"
      v-slot="{ field }"
      :key="0"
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
      v-else
      v-slot="{ field }"
      :key="1"
      :field="form.field('workspace')"
    >
      <label>
        Workspace
        <input
          v-model="field.model"
          v-bind="field.events"
        >
      </label>

      <FieldError :errors="field" />
    </Field>

    <div>
      <button
        v-if="step > 0"
        type="button"
        :disabled="form.isSubmitting"
        @click="step--"
      >
        Back
      </button>

      <button
        type="submit"
        :disabled="form.isSubmitting"
      >
        {{ isLast ? 'Create workspace' : 'Next' }}
      </button>
    </div>
  </Form>
</template>

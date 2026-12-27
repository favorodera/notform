<script setup lang="ts">
import { Field, FieldError, Form, useForm } from 'notform'
import { useTemplateRef, watch } from 'vue'
import { z } from 'zod'
import { api } from './api'

const form = useForm({
  initialValues: { email: '', name: '' },
  async onSubmit(data) {
    await api.post('/newsletter', data)
  },
  schema: z.object({
    email: z.email('Enter a valid email.'),
    name: z.string().min(1, 'Enter your name.'),
  }),
})

const container = useTemplateRef('container')

watch(
  () => form.isSubmitting,
  (isSubmitting) => {
    if (!isSubmitting && !form.isValid) {
      container.value?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus()
    }
  },
  // Wait until the inputs have been marked as invalid.
  { flush: 'post' },
)
</script>

<template>
  <div ref="container">
    <Form
      :form="form"
      novalidate
    >
      <Field
        v-slot="{ field }"
        :field="form.field('name')"
      >
        <label :for="field.path">Name</label>

        <input
          :id="field.path"
          v-model="field.model"
          v-bind="field.events"
          autocomplete="name"
          :aria-describedby="field.isValid ? undefined : `${field.path}-error`"
          :aria-invalid="!field.isValid"
        >

        <FieldError
          :id="`${field.path}-error`"
          :errors="field"
        />
      </Field>

      <Field
        v-slot="{ field }"
        :field="form.field('email')"
      >
        <label :for="field.path">Email</label>

        <input
          :id="field.path"
          v-model="field.model"
          v-bind="field.events"
          type="email"
          autocomplete="email"
          :aria-describedby="field.isValid ? undefined : `${field.path}-error`"
          :aria-invalid="!field.isValid"
        >

        <FieldError
          :id="`${field.path}-error`"
          :errors="field"
        />
      </Field>

      <button
        type="submit"
        :disabled="form.isSubmitting"
      >
        Subscribe
      </button>
    </Form>
  </div>
</template>

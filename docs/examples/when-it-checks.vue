<script setup lang="ts">
import { Field, FieldError, Form, useForm } from 'notform'
import { z } from 'zod'

const code = z.string().regex(/^\d{4}$/, 'Enter 4 digits.')

const form = useForm({
  initialValues: { lazy: '', standard: '', typing: '' },
  schema: z.object({ lazy: code, standard: code, typing: code }),
})

const fields = [
  { field: form.field('standard'), label: 'Default' },
  { field: form.field('typing', { debounce: 300, validateOn: { input: true } }), label: 'While typing, after 300 ms' },
  { field: form.field('lazy', { validationMode: 'lazy' }), label: 'Lazy' },
]
</script>

<template>
  <Form
    :form="form"
    novalidate
  >
    <Field
      v-for="{ field, label } in fields"
      :key="field.id"
      :field="field"
    >
      <label>
        {{ label }}
        <input
          v-model="field.model"
          v-bind="field.events"
          inputmode="numeric"
          placeholder="Type 12, then leave"
        >
      </label>

      <FieldError :errors="field" />
    </Field>
  </Form>
</template>

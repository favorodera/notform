<script setup lang="ts">
import { Field, FieldError, Form, useForm } from 'notform'
import { z } from 'zod'
import { api } from './api'

const schema = z.object({
  // Text while someone types, a number of cents once it is valid.
  price: z.string()
    .regex(/^\d+(?:\.\d{1,2})?$/, 'Enter a price, like 12.50.')
    .transform((text) => Math.round(Number(text) * 100)),

  // One line of text, then a list.
  tags: z.string().transform((text) => text.split(',').map((tag) => tag.trim())
    .filter(Boolean)),
})

const form = useForm({
  initialValues: { price: '12.50', tags: 'vue, forms' },
  async onSubmit(data) {
    await api.post('/products', data)
  },
  schema,
})
</script>

<template>
  <Form
    :form="form"
    novalidate
  >
    <Field
      v-slot="{ field }"
      :field="form.field('price')"
    >
      <label>
        Price
        <input
          v-model="field.model"
          v-bind="field.events"
          inputmode="decimal"
        >
      </label>

      <FieldError :errors="field" />
    </Field>

    <Field
      v-slot="{ field }"
      :field="form.field('tags')"
    >
      <label>
        Tags
        <input
          v-model="field.model"
          v-bind="field.events"
        >
      </label>
    </Field>

    <button
      type="submit"
      :disabled="form.isSubmitting"
    >
      Save product
    </button>
  </Form>
</template>

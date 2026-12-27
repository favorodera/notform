<script setup lang="ts">
import { Field, FieldError, Form, useForm } from 'notform'
import { z } from 'zod'
import { api } from './api'

const form = useForm({
  initialValues: { address: '', method: 'pickup' },
  async onSubmit(data) {
    await api.post('/orders', data)
  },
  schema: z
    .object({
      address: z.string(),
      method: z.enum([ 'pickup', 'delivery' ]),
    })
    .refine(({ address, method }) => method === 'pickup' || address.trim(), {
      message: 'Enter the address to deliver to.',
      path: [ 'address' ],
    })
    .transform(({ address, method }) => (method === 'pickup' ? { method } : { address, method })),
})
</script>

<template>
  <Form
    :form="form"
    novalidate
  >
    <Field
      v-slot="{ field }"
      :field="form.field('method')"
    >
      <fieldset>
        <legend>How do you want it?</legend>

        <label
          v-for="method in ['pickup', 'delivery']"
          :key="method"
        >
          <input
            v-model="field.model"
            v-bind="field.events"
            type="radio"
            :name="field.path"
            :value="method"
          >
          {{ method }}
        </label>
      </fieldset>
    </Field>

    <Field
      v-if="form.values.method === 'delivery'"
      v-slot="{ field }"
      :field="form.field('address')"
    >
      <label>
        Address
        <input
          v-model="field.model"
          v-bind="field.events"
          autocomplete="street-address"
        >
      </label>

      <FieldError :errors="field" />
    </Field>

    <button
      type="submit"
      :disabled="form.isSubmitting"
    >
      Order
    </button>
  </Form>
</template>

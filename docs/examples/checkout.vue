<script setup lang="ts">
import { Form, useForm } from 'notform'
import AddressFields from './address-fields.vue'
import { api } from './api'
import { checkoutSchema } from './checkout-schema'
import TextField from './text-field.vue'

const form = useForm({
  initialValues: { address: { city: '', street: '' }, email: '' },
  async onSubmit(data) {
    await api.post('/orders', data)
  },
  schema: checkoutSchema,
})
</script>

<template>
  <Form
    :form="form"
    novalidate
  >
    <TextField
      :field="form.field('email')"
      label="Email"
      type="email"
      autocomplete="email"
    />

    <AddressFields :form="form" />

    <button
      type="submit"
      :disabled="form.isSubmitting"
    >
      Pay
    </button>
  </Form>
</template>

<script setup lang="ts">
import { Field, FieldError, Form, useForm } from 'notform'
import { z } from 'zod'

const form = useForm({
  initialValues: { address: { city: 'Lagos' } },
  schema: z.object({
    address: z.object({
      city: z.string().min(1, 'Enter a city.'),
    }),
  }),
})
</script>

<template>
  <Form
    :form="form"
    novalidate
  >
    <Field
      v-slot="{ field }"
      :field="form.field('address.city')"
    >
      <label>
        City
        <input
          v-model="field.model"
          v-bind="field.events"
        >
      </label>

      <FieldError :errors="field" />

      <dl>
        <div>
          <dt>path</dt>

          <dd>{{ field.path }}</dd>
        </div>

        <div>
          <dt>model</dt>

          <dd>{{ field.model }}</dd>
        </div>

        <div>
          <dt>isTouched</dt>

          <dd>{{ field.isTouched }}</dd>
        </div>

        <div>
          <dt>isDirty</dt>

          <dd>{{ field.isDirty }}</dd>
        </div>

        <div>
          <dt>isValid</dt>

          <dd>{{ field.isValid }}</dd>
        </div>
      </dl>
    </Field>
  </Form>
</template>

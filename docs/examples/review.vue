<script setup lang="ts">
import { Field, FieldError, Form, useForm } from 'notform'
import { z } from 'zod'
import { api } from './api'
import StarRating from './star-rating.vue'

const form = useForm({
  initialValues: { stars: 0 },
  async onSubmit(data) {
    await api.post('/reviews', data)
  },
  schema: z.object({ stars: z.number().min(1, 'Pick at least one star.') }),
})
</script>

<template>
  <Form
    :form="form"
    novalidate
  >
    <Field
      v-slot="{ field }"
      :field="form.field('stars')"
    >
      <StarRating
        :value="field.model"
        @leave="field.events.onBlur"
        @rate="(stars) => {
          field.model = stars
          field.events.onChange()
        }"
      />

      <FieldError :errors="field" />
    </Field>

    <button
      type="submit"
      :disabled="form.isSubmitting"
    >
      Post review
    </button>
  </Form>
</template>

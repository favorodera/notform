<script setup lang="ts">
import { ArrayField, Field, FieldError, Form, useForm } from 'notform'
import { z } from 'zod'
import { api } from './api'

const form = useForm({
  initialValues: { guests: [ { name: 'Ada' }, { name: '' }, { name: 'Grace' } ] },
  async onSubmit(data) {
    await api.post('/tables', data)
  },
  schema: z.object({
    guests: z
      .array(z.object({ name: z.string().min(1, 'Enter a name.') }))
      .min(1, 'Add at least one guest.'),
  }),
})
</script>

<template>
  <Form
    :form="form"
    novalidate
  >
    <ArrayField
      v-slot="{ arrayField }"
      :array-field="form.arrayField('guests')"
    >
      <ul>
        <li
          v-for="guest in arrayField.items"
          :key="guest.id"
        >
          <Field
            v-slot="{ field }"
            :field="guest.field('name')"
          >
            <label>
              Guest {{ guest.index + 1 }}
              <input
                v-model="field.model"
                v-bind="field.events"
              >
            </label>

            <FieldError :errors="field" />
          </Field>

          <div>
            <button
              type="button"
              :disabled="guest.index === 0"
              @click="arrayField.move(guest.index, guest.index - 1)"
            >
              Move up
            </button>

            <button
              type="button"
              @click="arrayField.remove(guest.index)"
            >
              Remove
            </button>
          </div>
        </li>
      </ul>

      <FieldError :errors="arrayField" />

      <button
        type="button"
        @click="arrayField.append({ name: '' })"
      >
        Add guest
      </button>

      <button
        type="submit"
        :disabled="form.isSubmitting"
      >
        Book table
      </button>
    </ArrayField>
  </Form>
</template>

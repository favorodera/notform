<script setup lang="ts">
import { Field, FieldError, Form, useForm } from 'notform'
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { z } from 'zod'
import { api } from './api'

const schema = z.object({
  bio: z.string().max(80, 'Keep it under 80 characters.'),
  name: z.string().min(1, 'Enter your name.'),
})

const form = useForm({
  initialValues: { bio: '', name: '' },
  async onSubmit(data) {
    const response = await api.put('/profile', data)

    if (response.ok) {
      form.reset(data)
    }
  },
  schema,
})

const isLoading = ref(true)

function warnBeforeLeaving(event: BeforeUnloadEvent) {
  if (form.isDirty) {
    event.preventDefault()
  }
}

onMounted(async () => {
  window.addEventListener('beforeunload', warnBeforeLeaving)

  const response = await api.get('/profile')

  form.reset(await response.json() as z.input<typeof schema>)
  isLoading.value = false
})

onBeforeUnmount(() => {
  window.removeEventListener('beforeunload', warnBeforeLeaving)
})
</script>

<template>
  <Form
    :form="form"
    novalidate
  >
    <fieldset :disabled="isLoading || form.isSubmitting">
      <Field
        v-slot="{ field }"
        :field="form.field('name')"
      >
        <label>
          Name
          <input
            v-model="field.model"
            v-bind="field.events"
            autocomplete="name"
          >
        </label>

        <FieldError :errors="field" />
      </Field>

      <Field
        v-slot="{ field }"
        :field="form.field('bio')"
      >
        <label>
          Bio
          <textarea
            v-model="field.model"
            v-bind="field.events"
            rows="2"
          />
        </label>

        <FieldError :errors="field" />
      </Field>

      <div>
        <button
          type="reset"
          :disabled="!form.isDirty"
        >
          Undo
        </button>

        <button
          type="submit"
          :disabled="!form.isDirty"
        >
          Save changes
        </button>
      </div>
    </fieldset>
  </Form>
</template>

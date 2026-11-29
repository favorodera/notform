<script setup lang="ts">
import { Field, Form, useForm, type ValidationIssue } from 'notform'
import { ref } from 'vue'
import { z } from 'zod'

const languages = [
  { title: 'Auto', value: 'auto' },
  { type: 'divider' as const },
  { title: 'English', value: 'en' },
  { title: 'Spanish', value: 'es' },
  { title: 'French', value: 'fr' },
]

const submitted = ref<unknown>()

const form = useForm({
  initialValues: { description: '', language: '', title: '' },
  onSubmit(data) {
    submitted.value = data
  },
  schema: z.object({
    description: z.string().min(20, 'Description must be at least 20 characters.')
      .max(100),
    // "Auto" can be picked, but the schema rejects it: a custom rule on a select.
    language: z.string().min(1, 'Please select your spoken language.')
      .refine((value) => {
        return value !== 'auto'
      }, 'Auto-detection is not allowed.'),
    title: z.string().min(5, 'Bug title must be at least 5 characters.')
      .max(32),
  }),
})

function getErrorMessages(errors?: ValidationIssue[]) {
  return errors?.map((error) => {
    return error.message
  })
}
</script>

<template>
  <Form
    :form="form"
    novalidate
    style="max-width: 28rem"
  >
    <Field
      v-slot="{ field }"
      :field="form.field('title')"
    >
      <v-text-field
        v-model="field.model"
        v-bind="field.events"
        autocomplete="off"
        :error-messages="getErrorMessages(field.errors)"
        label="Bug title"
        persistent-placeholder
        placeholder="Login button not working on mobile"
        variant="outlined"
      />
    </Field>

    <Field
      v-slot="{ field }"
      :field="form.field('description')"
    >
      <!-- `counter` only displays the count; the schema's max(100) enforces it -->
      <v-textarea
        v-model="field.model"
        v-bind="field.events"
        counter="100"
        :error-messages="getErrorMessages(field.errors)"
        hint="Include steps to reproduce and what actually happened."
        label="Description"
        no-resize
        persistent-hint
        rows="4"
        variant="outlined"
      />
    </Field>

    <Field
      v-slot="{ field }"
      :field="form.field('language')"
    >
      <v-select
        v-model="field.model"
        :error-messages="getErrorMessages(field.errors)"
        :items="languages"
        label="Spoken language"
        variant="outlined"
        @blur="field.events.onBlur"
        @update:model-value="field.events.onChange"
      />
    </Field>

    <div class="d-flex ga-2">
      <v-btn
        type="reset"
        variant="outlined"
      >
        Reset
      </v-btn>

      <v-btn
        color="primary"
        type="submit"
      >
        Submit
      </v-btn>
    </div>

    <pre
      v-if="submitted"
      class="bg-surface-variant pa-3 text-caption mbs-4 rounded-sm"
    >{{ submitted }}</pre>
  </Form>
</template>

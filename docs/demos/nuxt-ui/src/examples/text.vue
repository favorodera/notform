<script setup lang="ts">
import { Field, Form, useForm, type ValidationIssue } from 'notform'
import { ref } from 'vue'
import { z } from 'zod'

const languages = [
  { label: 'Auto', value: 'auto' },
  { type: 'separator' as const },
  { label: 'English', value: 'en' },
  { label: 'Spanish', value: 'es' },
  { label: 'French', value: 'fr' },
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

function getFirstErrorMessage(errors?: ValidationIssue[]) {
  return errors?.[0]?.message
}
</script>

<template>
  <Form
    :form="form"
    novalidate
    class="space-y-5 max-inline-md"
  >
    <Field
      v-slot="{ field }"
      :field="form.field('title')"
    >
      <UFormField
        label="Bug title"
        :error="getFirstErrorMessage(field.errors)"
      >
        <UInput
          v-model="field.model"
          autocomplete="off"
          class="inline-full"
          placeholder="Login button not working on mobile"
          @update:model-value="field.events.onInput"
          @blur="field.events.onBlur"
        />
      </UFormField>
    </Field>

    <Field
      v-slot="{ field }"
      :field="form.field('description')"
    >
      <UFormField
        label="Description"
        help="Include steps to reproduce and what actually happened."
        :error="getFirstErrorMessage(field.errors)"
      >
        <UTextarea
          v-model="field.model"
          class="inline-full"
          :rows="4"
          @update:model-value="field.events.onInput"
          @blur="field.events.onBlur"
        />

        <p class="mbs-1 text-xs text-muted tabular-nums">
          {{ field.model?.length || 0 }}/100 characters
        </p>
      </UFormField>
    </Field>

    <Field
      v-slot="{ field }"
      :field="form.field('language')"
    >
      <UFormField
        label="Spoken language"
        :error="getFirstErrorMessage(field.errors)"
      >
        <USelect
          v-model="field.model"
          class="inline-full"
          :items="languages"
          placeholder="Select"
          @update:model-value="field.events.onChange"
          @blur="field.events.onBlur"
        />
      </UFormField>
    </Field>

    <div class="flex gap-2">
      <UButton
        type="reset"
        color="neutral"
        variant="outline"
      >
        Reset
      </UButton>

      <UButton type="submit">
        Submit
      </UButton>
    </div>

    <pre
      v-if="submitted"
      class="overflow-x-auto rounded-md bg-elevated p-3 text-xs"
    >{{ submitted }}</pre>
  </Form>
</template>

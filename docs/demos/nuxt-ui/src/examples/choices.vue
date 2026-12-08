<script setup lang="ts">
import { Field, Form, useForm } from 'notform'
import { h } from 'vue'
import { z } from 'zod'
import { getFirstErrorMessage } from '@/utils/errors'

const languages = [
  { label: 'Auto', value: 'auto' },
  { type: 'separator' as const },
  { label: 'English', value: 'en' },
  { label: 'Spanish', value: 'es' },
  { label: 'French', value: 'fr' },
]

const plans = [
  { description: 'For everyday use with basic features.', label: 'Starter', value: 'starter' },
  { description: 'For advanced usage with more features.', label: 'Pro', value: 'pro' },
]

const tasks = [
  { label: 'Push notifications', value: 'push' },
  { label: 'Email notifications', value: 'email' },
]

const toast = useToast()

const form = useForm({
  initialValues: { language: '', plan: '', tasks: [] },
  onSubmit(data) {
    toast.add({
      description: h('pre', JSON.stringify(data, undefined, 2)),
      title: 'You submitted the following values:',
    })
  },
  schema: z.object({
    // The select includes "Auto", but validation rejects it.
    language: z.string()
      .min(1, 'Please select your spoken language.')
      .refine((value) => {
        return value !== 'auto'
      }, 'Auto-detection is not allowed.'),
    plan: z.string().min(1, 'Choose a plan to continue.'),
    tasks: z.array(z.string()).min(1, 'Pick at least one notification type.'),
  }),
})
</script>

<template>
  <Form
    :form="form"
    novalidate
    class="mx-auto flex flex-col gap-4 p-4 inline-full max-inline-md"
  >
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
          :disabled="form.isSubmitting"
          class="inline-full"
          :items="languages"
          placeholder="Select"
          @update:model-value="field.events.onChange"
          @blur="field.events.onBlur"
        />
      </UFormField>
    </Field>

    <Field
      v-slot="{ field }"
      :field="form.field('plan')"
    >
      <UFormField :error="getFirstErrorMessage(field.errors)">
        <URadioGroup
          v-model="field.model"
          indicator="end"
          legend="Plan"
          :items="plans"
          :disabled="form.isSubmitting"
          variant="card"
          @update:model-value="field.events.onChange"
          @blur="field.events.onBlur"
        />
      </UFormField>
    </Field>

    <!-- Bind a checkbox group to an array of selected values. -->
    <Field
      v-slot="{ field }"
      :field="form.field('tasks')"
    >
      <UFormField :error="getFirstErrorMessage(field.errors)">
        <UCheckboxGroup
          v-model="field.model"
          :disabled="form.isSubmitting"
          legend="Tasks"
          :items="tasks"
          @update:model-value="field.events.onChange"
          @blur="field.events.onBlur"
        />
      </UFormField>
    </Field>

    <div class="flex justify-end gap-2">
      <UButton
        type="reset"
        color="neutral"
        variant="outline"
        :disabled="form.isSubmitting"
      >
        Reset
      </UButton>

      <UButton
        type="submit"
        :disabled="form.isSubmitting"
      >
        Submit
      </UButton>
    </div>
  </Form>
</template>

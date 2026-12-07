<script setup lang="ts">
import { Field, Form, useForm } from 'notform'
import { h } from 'vue'
import { z } from 'zod'
import { getFirstErrorMessage } from '@/utils/errors'

const toast = useToast()

const form = useForm({
  initialValues: { age: 0, proficiency: 0 },
  onSubmit(data) {
    toast.add({
      description: h('pre', JSON.stringify(data, undefined, 2)),
      title: 'You submitted the following values:',
    })
  },
  schema: z.object({
    age: z.number('Age must be a number.')
      .min(18, 'You must be at least 18 years old.'),
    proficiency: z.number('Proficiency level must be a number.')
      .min(2, 'Your proficiency level must be at least 2.')
      .max(5, 'Proficiency level must be between 2 and 5.'),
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
      :field="form.field('age')"
    >
      <UFormField
        label="Age"
        :error="getFirstErrorMessage(field.errors)"
      >
        <UInputNumber
          v-model="field.model"
          :disabled="form.isSubmitting"
          class="inline-full"
          placeholder="Enter your age"
          @update:model-value="field.events.onChange"
          @blur="field.events.onBlur"
        />
      </UFormField>
    </Field>

    <Field
      v-slot="{ field }"
      :field="form.field('proficiency')"
    >
      <UFormField
        label="Proficiency Level"
        description="Rate your proficiency level (2-5)."
        :error="getFirstErrorMessage(field.errors)"
      >
        <UInputRating
          v-model="field.model"
          :disabled="form.isSubmitting"
          @update:model-value="field.events.onChange"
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

<script setup lang="ts">
import { Field, Form, useForm } from 'notform'
import { h } from 'vue'
import { z } from 'zod'
import { getFirstErrorMessage } from '@/utils/errors'

const toast = useToast()

const form = useForm({
  initialValues: { responses: true, twoFactor: false },
  onSubmit(data) {
    toast.add({
      description: h('pre', JSON.stringify(data, undefined, 2)),
      title: 'You submitted the following values:',
    })
  },
  schema: z.object({
    responses: z.literal(true, 'Notifications are mandatory'),
    twoFactor: z.boolean().refine((value) => {
      return value === true
    }, 'We recommend turning on two-factor authentication.'),
  }),
})
</script>

<template>
  <Form
    :form="form"
    novalidate
    class="mx-auto flex flex-col gap-4 p-4 inline-full max-inline-md"
  >
    <!-- Bind a single checkbox to a boolean. -->
    <Field
      v-slot="{ field }"
      :field="form.field('responses')"
    >
      <UFormField
        label="Responses"
        :error="getFirstErrorMessage(field.errors)"
      >
        <UCheckbox
          v-model="field.model"
          :disabled="form.isSubmitting"
          label="Push notifications"
          @update:model-value="field.events.onChange"
          @blur="field.events.onBlur"
        />
      </UFormField>
    </Field>

    <Field
      v-slot="{ field }"
      :field="form.field('twoFactor')"
    >
      <UFormField
        label="Two-factor authentication"
        description="Add a second step when you sign in."
        :error="getFirstErrorMessage(field.errors)"
      >
        <USwitch
          v-model="field.model"
          :disabled="form.isSubmitting"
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

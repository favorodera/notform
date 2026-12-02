<script setup lang="ts">
import { Field, Form, useForm } from 'notform'
import { h } from 'vue'
import { z } from 'zod'
import { getFirstErrorMessage } from '@/utils/errors'

const tasks = [
  { label: 'Push notifications', value: 'push' },
  { label: 'Email notifications', value: 'email' },
]

const plans = [
  { description: 'For everyday use with basic features.', label: 'Starter', value: 'starter' },
  { description: 'For advanced usage with more features.', label: 'Pro', value: 'pro' },
]

const toast = useToast()

const form = useForm({
  initialValues: {
    plan: '',
    responses: true,
    tasks: [],
    twoFactor: false,
  },
  onSubmit(data) {
    toast.add({
      description: h('pre', JSON.stringify(data, undefined, 2)),
      title: 'You submitted the following values:',
    })
  },
  schema: z.object({
    plan: z.string().min(1, 'Choose a plan to continue.'),
    responses: z.literal(true, 'Notifications are mandatory'),
    tasks: z.array(z.string()).min(1, 'Pick at least one notification type.'),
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

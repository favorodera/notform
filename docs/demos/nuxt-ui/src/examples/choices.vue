<script setup lang="ts">
import { Field, Form, useForm, type ValidationIssue } from 'notform'
import { ref } from 'vue'
import { z } from 'zod'

const tasks = [
  { label: 'Push notifications', value: 'push' },
  { label: 'Email notifications', value: 'email' },
]

const plans = [
  { description: 'For everyday use with basic features.', label: 'Starter', value: 'starter' },
  { description: 'For advanced usage with more features.', label: 'Pro', value: 'pro' },
]

const submitted = ref<unknown>()

const form = useForm({
  initialValues: {
    plan: '',
    responses: true,
    tasks: [],
    twoFactor: false,
  },
  onSubmit(data) {
    submitted.value = data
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
    <!-- single checkbox: a boolean -->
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
          label="Push notifications"
          @update:model-value="field.events.onChange"
          @blur="field.events.onBlur"
        />
      </UFormField>
    </Field>

    <!-- checkbox group: binds the array of selected values directly -->
    <Field
      v-slot="{ field }"
      :field="form.field('tasks')"
    >
      <UFormField :error="getFirstErrorMessage(field.errors)">
        <UCheckboxGroup
          v-model="field.model"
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

<script setup lang="ts">
import { Field, Form, useForm, type ValidationIssue } from 'notform'
import { ref } from 'vue'
import { z } from 'zod'

const tasks = [
  { id: 'push', label: 'Push notifications' },
  { id: 'email', label: 'Email notifications' },
]

const plans = [
  { description: 'For everyday use with basic features.', id: 'starter', title: 'Starter' },
  { description: 'For advanced usage with more features.', id: 'pro', title: 'Pro' },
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
    <!-- single checkbox: a boolean -->
    <Field
      v-slot="{ field }"
      :field="form.field('responses')"
    >
      <v-checkbox
        v-model="field.model"
        :error-messages="getErrorMessages(field.errors)"
        label="Push notifications"
        @blur="field.events.onBlur"
        @update:model-value="field.events.onChange"
      />
    </Field>

    <!--
      Checkbox group: every checkbox shares one v-model and has its own value,
      and Vuetify collects the checked values into the array. A checkbox group
      has no message area, so one v-messages shows the field's error.
    -->
    <Field
      v-slot="{ field }"
      :field="form.field('tasks')"
    >
      <fieldset class="ma-0 pa-0 mbe-4 border-0">
        <legend class="text-subtitle-1">
          Tasks
        </legend>

        <v-checkbox
          v-for="task in tasks"
          :key="task.id"
          v-model="field.model"
          density="compact"
          :error="!field.isValid"
          hide-details
          :label="task.label"
          :value="task.id"
          @blur="field.events.onBlur"
          @update:model-value="field.events.onChange"
        />

        <v-messages
          :active="!field.isValid"
          class="text-error"
          :messages="getErrorMessages(field.errors)"
        />
      </fieldset>
    </Field>

    <!-- radio group: bind the group, each radio only needs its value -->
    <Field
      v-slot="{ field }"
      :field="form.field('plan')"
    >
      <fieldset class="ma-0 pa-0 border-0">
        <legend class="text-subtitle-1">
          Plan
        </legend>

        <v-radio-group
          v-model="field.model"
          :error-messages="getErrorMessages(field.errors)"
          @focusout="field.events.onBlur"
          @update:model-value="field.events.onChange"
        >
          <v-radio
            v-for="plan in plans"
            :key="plan.id"
            :value="plan.id"
          >
            <template #label>
              <div class="py-1">
                <div class="font-weight-medium">
                  {{ plan.title }}
                </div>

                <div class="text-body-2 text-medium-emphasis">
                  {{ plan.description }}
                </div>
              </div>
            </template>
          </v-radio>
        </v-radio-group>
      </fieldset>
    </Field>

    <Field
      v-slot="{ field }"
      :field="form.field('twoFactor')"
    >
      <v-switch
        v-model="field.model"
        :error-messages="getErrorMessages(field.errors)"
        hint="Add a second step when you sign in."
        inset
        label="Two-factor authentication"
        persistent-hint
        @blur="field.events.onBlur"
        @update:model-value="field.events.onChange"
      />
    </Field>

    <div class="d-flex ga-2 mbs-4">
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

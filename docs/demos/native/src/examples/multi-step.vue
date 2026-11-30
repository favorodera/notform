<script setup lang="ts">
import { Field, FieldError, Form, useForm } from 'notform'
import { computed, ref } from 'vue'
import { z } from 'zod'

const plans = ['free', 'pro'] as const

// Step 1: personal information.
const profileSchema = z.object({
  email: z.email('Enter a valid email address.'),
  name: z.string().min(1, 'Enter your name.'),
})

// Step 2 extends step 1, so the final submit receives every field.
const planSchema = profileSchema.extend({
  plan: z.enum(plans, 'Choose a plan.'),
})

const stepSchemas = [profileSchema, planSchema] as const

const stepIndex = ref(0)
const submittedValues = ref<unknown>()

const isFirstStep = computed(() => {
  return stepIndex.value === 0
})

const isLastStep = computed(() => {
  return stepIndex.value === stepSchemas.length - 1
})

// Validate only against the schema of the step the user is on.
const activeSchema = computed(() => {
  return stepSchemas[stepIndex.value]
})

const form = useForm({
  // `plan` has no default, so it is left out on purpose
  initialValues: { email: '', name: '' },
  // Runs only after the active step has passed validation.
  async onSubmit(values) {
    if (!isLastStep.value) {
      stepIndex.value++
      return
    }

    // Demo only, stands in for the sign-up request.
    await new Promise((resolve) => {
      setTimeout(resolve, 800)
    })

    submittedValues.value = values
  },
  schema: activeSchema,
})

function goToPreviousStep() {
  submittedValues.value = undefined
  stepIndex.value--
}
</script>

<template>
  <Form
    :form="form"
    novalidate
    class="stack"
  >
    <!-- Step 1: personal information -->
    <template v-if="isFirstStep">
      <Field
        v-slot="{ field }"
        :field="form.field('name')"
      >
        <div class="field">
          <label :for="field.path">Name</label>

          <input
            :id="field.path"
            v-model="field.model"
            v-bind="field.events"
            :disabled="form.isSubmitting"
            type="text"
            placeholder="e.g. Ada Obi"
            autocomplete="name"
          >

          <FieldError
            :errors="field"
            class="error"
          />
        </div>
      </Field>

      <Field
        v-slot="{ field }"
        :field="form.field('email')"
      >
        <div class="field">
          <label :for="field.path">Email</label>

          <input
            :id="field.path"
            v-model="field.model"
            v-bind="field.events"
            :disabled="form.isSubmitting"
            type="email"
            placeholder="name@example.com"
            autocomplete="email"
          >

          <FieldError
            :errors="field"
            class="error"
          />
        </div>
      </Field>
    </template>

    <!-- Step 2: plan selection -->
    <Field
      v-else
      v-slot="{ field }"
      :field="form.field('plan')"
    >
      <fieldset
        class="field"
        :disabled="form.isSubmitting"
      >
        <legend>Plan</legend>

        <label
          v-for="plan in plans"
          :key="plan"
          class="choice"
        >
          <input
            v-model="field.model"
            v-bind="field.events"
            :disabled="form.isSubmitting"
            type="radio"
            :name="field.path"
            :value="plan"
          >
          {{ plan }}
        </label>

        <FieldError
          :errors="field"
          class="error"
        />
      </fieldset>
    </Field>

    <div class="actions">
      <button
        v-if="!isFirstStep"
        type="button"
        class="button"
        :disabled="form.isSubmitting"
        @click="goToPreviousStep"
      >
        Previous
      </button>

      <button
        type="submit"
        class="button button-primary"
        :disabled="form.isSubmitting"
      >
        {{ isLastStep ? 'Finish' : 'Next' }}
      </button>
    </div>

    <pre
      v-if="submittedValues"
      class="result"
    >{{ submittedValues }}</pre>
  </Form>
</template>

<script setup lang="ts">
import { Field, FieldError, Form, useForm } from 'notform'
import { ref } from 'vue'
import { z } from 'zod'

const countries = [
  { code: 'ng', name: 'Nigeria' },
  { code: 'gh', name: 'Ghana' },
  { code: 'ke', name: 'Kenya' },
]

const interests = ['design', 'code', 'writing']
const plans = ['free', 'pro']

const submittedValues = ref<unknown>()

const form = useForm({
  initialValues: {
    acceptTerms: false,
    avatar: undefined,
    birthday: '',
    country: '',
    interests: [],
    message: '',
    name: '',
    plan: 'free',
    quantity: 1,
  },
  async onSubmit(data) {
    await new Promise((resolve) => {
      setTimeout(resolve, 800)
    })

    submittedValues.value = { ...data, avatar: data.avatar.name }
  },
  schema: z.object({
    acceptTerms: z.boolean().refine((value) => {
      return value === true
    }, 'You must accept the terms.'),
    avatar: z.file('Choose an image.'),
    birthday: z.string().min(1, 'Pick a date.'),
    country: z.string().min(1, 'Choose a country.'),
    interests: z.array(z.string()).min(1, 'Pick at least one.'),
    message: z.string().min(10, 'Write at least 10 characters.'),
    name: z.string().min(1, 'Enter your name.'),
    plan: z.enum(['free', 'pro'], 'Choose a plan.'),
    quantity: z.number('Enter a number.').min(1, 'Order at least one.'),
  }),
})

function onReset() {
  void form.reset()
  submittedValues.value = undefined
}
</script>

<template>
  <Form
    :form="form"
    novalidate
    class="stack"
    @reset.prevent="onReset"
  >
    <!-- text -->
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
        >

        <FieldError
          :errors="field"
          class="error"
        />
      </div>
    </Field>

    <!-- textarea -->
    <Field
      v-slot="{ field }"
      :field="form.field('message')"
    >
      <div class="field">
        <label :for="field.path">Message</label>

        <textarea
          :id="field.path"
          v-model="field.model"
          v-bind="field.events"
          :disabled="form.isSubmitting"
          rows="3"
          placeholder="Write at least 10 characters"
        />

        <FieldError
          :errors="field"
          class="error"
        />
      </div>
    </Field>

    <!-- number: v-model.number converts the text to a number -->
    <Field
      v-slot="{ field }"
      :field="form.field('quantity')"
    >
      <div class="field">
        <label :for="field.path">Quantity</label>

        <input
          :id="field.path"
          v-model.number="field.model"
          v-bind="field.events"
          :disabled="form.isSubmitting"
          min="0"
          type="number"
          placeholder="Enter a quantity"
        >

        <FieldError
          :errors="field"
          class="error"
        />
      </div>
    </Field>

    <!-- single checkbox: a boolean -->
    <Field
      v-slot="{ field }"
      :field="form.field('acceptTerms')"
    >
      <div class="field">
        <label class="choice">
          <input
            v-model="field.model"
            v-bind="field.events"
            :disabled="form.isSubmitting"
            type="checkbox"
          >
          I accept the terms
        </label>

        <FieldError
          :errors="field"
          class="error"
        />
      </div>
    </Field>

    <!-- checkbox group: one field, an array of the checked values -->
    <Field
      v-slot="{ field }"
      :field="form.field('interests')"
    >
      <fieldset
        class="field"
        :disabled="form.isSubmitting"
      >
        <legend>Interests</legend>

        <label
          v-for="option in interests"
          :key="option"
          class="choice"
        >
          <input
            v-model="field.model"
            v-bind="field.events"
            type="checkbox"
            :value="option"
          >
          {{ option }}
        </label>

        <FieldError
          :errors="field"
          class="error"
        />
      </fieldset>
    </Field>

    <!-- radio group: all radios share one field -->
    <Field
      v-slot="{ field }"
      :field="form.field('plan')"
    >
      <fieldset
        class="field"
        :disabled="form.isSubmitting"
      >
        <legend>Plan</legend>

        <label
          v-for="option in plans"
          :key="option"
          class="choice"
        >
          <input
            v-model="field.model"
            v-bind="field.events"
            :disabled="form.isSubmitting"
            type="radio"
            :name="field.path"
            :value="option"
          >
          {{ option }}
        </label>

        <FieldError
          :errors="field"
          class="error"
        />
      </fieldset>
    </Field>

    <!-- select -->
    <Field
      v-slot="{ field }"
      :field="form.field('country')"
    >
      <div class="field">
        <label :for="field.path">Country</label>

        <select
          :id="field.path"
          v-model="field.model"
          :disabled="form.isSubmitting"
          v-bind="field.events"
        >
          <option
            value=""
            disabled
          >
            Choose a country
          </option>

          <option
            v-for="country in countries"
            :key="country.code"
            :value="country.code"
          >
            {{ country.name }}
          </option>
        </select>

        <FieldError
          :errors="field"
          class="error"
        />
      </div>
    </Field>

    <!-- date: the value is a string such as 2026-11-02 -->
    <Field
      v-slot="{ field }"
      :field="form.field('birthday')"
    >
      <div class="field">
        <label :for="field.path">Birthday</label>

        <input
          :id="field.path"
          v-model="field.model"
          :disabled="form.isSubmitting"
          v-bind="field.events"
          type="date"
        >

        <FieldError
          :errors="field"
          class="error"
        />
      </div>
    </Field>

    <!-- file: v-model does not work on file inputs, so write the value and report the change yourself -->
    <Field
      v-slot="{ field }"
      :field="form.field('avatar')"
    >
      <div class="field">
        <label :for="field.path">Avatar</label>

        <input
          :id="field.path"
          :disabled="form.isSubmitting"
          type="file"
          accept="image/*"
          @change="(event) => {
            field.model = (event.target as HTMLInputElement).files?.[0] as File
            field.events.onChange()
          }"
          @blur="field.events.onBlur"
        >

        <FieldError
          :errors="field"
          class="error"
        />
      </div>
    </Field>

    <div class="actions">
      <button
        type="reset"
        :disabled="form.isSubmitting"
        class="button"
      >
        Reset
      </button>

      <button
        type="submit"
        class="button button-primary"
        :disabled="form.isSubmitting"
      >
        {{ form.isSubmitting ? 'Submitting...' : 'Submit' }}
      </button>
    </div>

    <pre
      v-if="submittedValues"
      class="result"
    >{{ submittedValues }}</pre>
  </Form>
</template>

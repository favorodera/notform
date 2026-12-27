<script setup lang="ts">
import { Field, FieldError, Form, useForm } from 'notform'
import { z } from 'zod'
import { api } from './api'

const form = useForm({
  initialValues: {
    birthday: '',
    channels: [],
    country: '',
    message: '',
    photo: undefined,
    plan: 'free',
    seats: 1,
    terms: false,
  },
  async onSubmit(data) {
    await api.post('/orders', data)
  },
  schema: z.object({
    birthday: z.iso.date('Pick a date.'),
    channels: z.array(z.string()).min(1, 'Pick at least one.'),
    country: z.string().min(1, 'Pick a country.'),
    message: z.string().min(10, 'Write at least 10 characters.'),
    photo: z.file('Choose a photo.').max(2_000_000, 'Choose a photo under 2 MB.'),
    plan: z.enum([ 'free', 'pro' ]),
    seats: z.number('Enter a number.').min(1, 'Order at least one.'),
    terms: z.boolean().refine(Boolean, 'Accept the terms to go on.'),
  }),
})

// #region file
function pickPhoto(event: Event) {
  const field = form.field('photo')

  field.model = (event.target as HTMLInputElement).files?.[0] as File
  field.events.onChange()
}
// #endregion file
</script>

<template>
  <Form
    :form="form"
    novalidate
  >
    <!-- #region textarea -->
    <Field
      v-slot="{ field }"
      :field="form.field('message')"
    >
      <label>
        Message
        <textarea
          v-model="field.model"
          v-bind="field.events"
          rows="3"
        />
      </label>

      <FieldError :errors="field" />
    </Field>
    <!-- #endregion textarea -->

    <!-- #region number -->
    <Field
      v-slot="{ field }"
      :field="form.field('seats')"
    >
      <label>
        Seats
        <input
          v-model.number="field.model"
          v-bind="field.events"
          type="number"
          min="1"
        >
      </label>

      <FieldError :errors="field" />
    </Field>
    <!-- #endregion number -->

    <!-- #region select -->
    <Field
      v-slot="{ field }"
      :field="form.field('country')"
    >
      <label>
        Country
        <select
          v-model="field.model"
          v-bind="field.events"
        >
          <option
            value=""
            disabled
          >Pick a country</option>

          <option value="gh">Ghana</option>

          <option value="ke">Kenya</option>

          <option value="ng">Nigeria</option>
        </select>
      </label>

      <FieldError :errors="field" />
    </Field>
    <!-- #endregion select -->

    <!-- #region date -->
    <Field
      v-slot="{ field }"
      :field="form.field('birthday')"
    >
      <label>
        Birthday
        <input
          v-model="field.model"
          v-bind="field.events"
          type="date"
        >
      </label>

      <FieldError :errors="field" />
    </Field>
    <!-- #endregion date -->

    <!-- #region radio -->
    <Field
      v-slot="{ field }"
      :field="form.field('plan')"
    >
      <fieldset>
        <legend>Plan</legend>

        <label
          v-for="plan in ['free', 'pro']"
          :key="plan"
        >
          <input
            v-model="field.model"
            v-bind="field.events"
            type="radio"
            :name="field.path"
            :value="plan"
          >
          {{ plan }}
        </label>
      </fieldset>

      <FieldError :errors="field" />
    </Field>
    <!-- #endregion radio -->

    <!-- #region checkboxes -->
    <Field
      v-slot="{ field }"
      :field="form.field('channels')"
    >
      <fieldset>
        <legend>Send me news by</legend>

        <label
          v-for="channel in ['email', 'post']"
          :key="channel"
        >
          <input
            v-model="field.model"
            v-bind="field.events"
            type="checkbox"
            :value="channel"
          >
          {{ channel }}
        </label>
      </fieldset>

      <FieldError :errors="field" />
    </Field>
    <!-- #endregion checkboxes -->

    <!-- #region file-input -->
    <Field
      v-slot="{ field }"
      :field="form.field('photo')"
    >
      <label>
        Photo
        <input
          :key="form.resetCount"
          type="file"
          accept="image/*"
          @change="pickPhoto"
          @blur="field.events.onBlur"
        >
      </label>

      <FieldError :errors="field" />
    </Field>
    <!-- #endregion file-input -->

    <!-- #region checkbox -->
    <Field
      v-slot="{ field }"
      :field="form.field('terms')"
    >
      <label>
        <input
          v-model="field.model"
          v-bind="field.events"
          type="checkbox"
        >
        I accept the terms
      </label>

      <FieldError :errors="field" />
    </Field>
    <!-- #endregion checkbox -->

    <div>
      <button type="reset">
        Reset
      </button>

      <button
        type="submit"
        :disabled="form.isSubmitting"
      >
        Order
      </button>
    </div>
  </Form>
</template>

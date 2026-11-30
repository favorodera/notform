<script setup lang="ts">
import { Field, FieldError, Form, useForm } from 'notform'
import { ref } from 'vue'
import { z } from 'zod'

const signedInAs = ref<string>()

const form = useForm({
  initialValues: { email: '', password: '' },
  async onSubmit(data) {
    // Replace this wait with your API call.
    await new Promise((resolve) => {
      setTimeout(resolve, 800)
    })

    signedInAs.value = data.email
  },
  schema: z.object({
    email: z.email('Enter a valid email address.'),
    password: z.string().min(8, 'Use at least 8 characters.'),
  }),
})

function onReset() {
  void form.reset()
  signedInAs.value = undefined
}
</script>

<template>
  <Form
    :form="form"
    novalidate
    class="stack"
    @reset.prevent="onReset"
  >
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
          placeholder="Enter your email"
          autocomplete="email"
          type="email"
        >

        <FieldError
          :errors="field"
          class="error"
        />
      </div>
    </Field>

    <Field
      v-slot="{ field }"
      :field="form.field('password')"
    >
      <div class="field">
        <label :for="field.path">Password</label>

        <input
          :id="field.path"
          v-model="field.model"
          placeholder="Enter your password"
          v-bind="field.events"
          :disabled="form.isSubmitting"
          autocomplete="current-password"
          type="password"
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
        class="button"
        :disabled="form.isSubmitting"
      >
        Reset
      </button>

      <button
        type="submit"
        class="button button-primary"
        :disabled="form.isSubmitting"
      >
        {{ form.isSubmitting ? 'Signing in...' : 'Sign in' }}
      </button>
    </div>

    <p
      v-if="signedInAs"
      class="status"
      role="status"
    >
      Signed in as {{ signedInAs }}.
    </p>
  </Form>
</template>

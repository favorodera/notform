<script setup lang="ts">
import { ArrayField, Field, FieldError, Form, useForm } from 'notform'
import { ref } from 'vue'
import { z } from 'zod'

const savedCount = ref<number>()

const form = useForm({
  initialValues: { contacts: [{ email: '' }] },
  async onSubmit(data) {
    await new Promise((resolve) => {
      setTimeout(resolve, 800)
    })

    savedCount.value = data.contacts.length
  },
  schema: z.object({
    contacts: z
      .array(z.object({
        email: z.email('Enter a valid email address.'),
      }))
      .min(1, 'Add at least one contact.'),
  }),
})

function onReset() {
  void form.reset()
  savedCount.value = undefined
}
</script>

<template>
  <Form
    :form="form"
    novalidate
    class="stack"
    @reset.prevent="onReset"
  >
    <ArrayField
      v-slot="{ arrayField }"
      :array-field="form.arrayField('contacts')"
    >
      <!-- key by item.id: the index changes when items move -->
      <Field
        v-for="item in arrayField.items"
        :key="item.id"
        v-slot="{ field }"
        :field="item.field('email')"
      >
        <div class="field">
          <label :for="field.path">Contact {{ item.index + 1 }}</label>

          <div class="row">
            <input
              :id="field.path"
              v-model="field.model"
              v-bind="field.events"
              placeholder="name@example.com"
              type="email"
            >

            <button
              type="button"
              class="button"
              aria-label="Move up"
              :disabled="item.index === 0 || form.isSubmitting"
              @click="arrayField.move(item.index, item.index - 1)"
            >
              &uarr;
            </button>

            <button
              type="button"
              class="button"
              aria-label="Move down"
              :disabled="item.index === arrayField.items.length - 1 || form.isSubmitting"
              @click="arrayField.move(item.index, item.index + 1)"
            >
              &darr;
            </button>

            <button
              type="button"
              class="button"
              aria-label="Remove"
              :disabled="form.isSubmitting"
              @click="arrayField.remove(item.index)"
            >
              &times;
            </button>
          </div>

          <FieldError
            :errors="field"
            class="error"
          />
        </div>
      </Field>

      <!-- errors on the array itself, such as the minimum count -->
      <FieldError
        :errors="arrayField"
        class="error"
      />

      <div class="actions">
        <button
          type="button"
          :disabled="form.isSubmitting"
          class="button"
          @click="arrayField.append({ email: '' })"
        >
          Add contact
        </button>
      </div>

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
          {{ form.isSubmitting ? 'Saving...' : 'Save' }}
        </button>
      </div>
    </ArrayField>

    <p
      v-if="savedCount !== undefined"
      class="status"
      role="status"
    >
      Saved {{ savedCount }} contact(s).
    </p>
  </Form>
</template>

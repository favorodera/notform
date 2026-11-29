<script setup lang="ts">
import { ArrayField, Field, Form, useForm, type ValidationIssue } from 'notform'
import { ref } from 'vue'
import { z } from 'zod'

const savedCount = ref<number>()

const form = useForm({
  initialValues: { emails: [{ address: '' }, { address: '' }] },
  onSubmit(data) {
    savedCount.value = data.emails.length
  },
  schema: z.object({
    emails: z
      .array(z.object({ address: z.email('Enter a valid email address.') }))
      .min(2, 'Add at least two email addresses.')
      .max(5, 'You can add up to 5 email addresses.'),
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
    <ArrayField
      v-slot="{ arrayField }"
      :array-field="form.arrayField('emails')"
    >
      <fieldset class="ma-0 pa-0 border-0">
        <legend class="text-subtitle-1 mbe-1">
          Email addresses
        </legend>

        <div class="d-flex flex-column ga-2">
          <!-- key by item.id: the index changes when items move -->
          <Field
            v-for="item in arrayField.items"
            :key="item.id"
            v-slot="{ field }"
            :field="item.field('address')"
          >
            <v-text-field
              v-model="field.model"
              v-bind="field.events"
              :aria-label="`Email address ${item.index + 1}`"
              autocomplete="email"
              :error-messages="getErrorMessages(field.errors)"
              placeholder="name@example.com"
              type="email"
              variant="outlined"
            >
              <template
                v-if="arrayField.items.length > 1"
                #append-inner
              >
                <v-btn
                  aria-label="Move up"
                  density="comfortable"
                  :disabled="item.index === 0"
                  icon="mdi-chevron-up"
                  size="small"
                  type="button"
                  variant="text"
                  @click="arrayField.move(item.index, item.index - 1)"
                />

                <v-btn
                  aria-label="Move down"
                  density="comfortable"
                  :disabled="item.index === arrayField.items.length - 1"
                  icon="mdi-chevron-down"
                  size="small"
                  type="button"
                  variant="text"
                  @click="arrayField.move(item.index, item.index + 1)"
                />

                <v-btn
                  aria-label="Remove"
                  density="comfortable"
                  icon="mdi-close"
                  size="small"
                  type="button"
                  variant="text"
                  @click="arrayField.remove(item.index)"
                />
              </template>
            </v-text-field>
          </Field>

          <v-btn
            :disabled="arrayField.items.length >= 5"
            prepend-icon="mdi-plus"
            size="small"
            type="button"
            variant="outlined"
            @click="arrayField.append({ address: '' })"
          >
            Add email address
          </v-btn>
        </div>

        <!-- errors on the array itself, such as the minimum count -->
        <v-messages
          :active="!arrayField.isValid"
          class="my-3 text-error"
          :messages="getErrorMessages(arrayField.errors)"
        />
      </fieldset>
    </ArrayField>

    <v-btn
      color="primary"
      type="submit"
    >
      Save
    </v-btn>

    <p
      v-if="savedCount !== undefined"
      class="text-body-2 text-medium-emphasis mbs-3"
      role="status"
    >
      Saved {{ savedCount }} address(es).
    </p>
  </Form>
</template>

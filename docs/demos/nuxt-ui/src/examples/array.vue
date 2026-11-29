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
    <ArrayField
      v-slot="{ arrayField }"
      :array-field="form.arrayField('emails')"
    >
      <!-- errors on the array itself, such as the minimum count -->
      <UFormField
        label="Email addresses"
        description="Add up to 5 addresses where we can contact you."
        :error="getFirstErrorMessage(arrayField.errors)"
      >
        <div class="space-y-3">
          <!-- key by item.id: the index changes when items move -->
          <Field
            v-for="item in arrayField.items"
            :key="item.id"
            v-slot="{ field }"
            :field="item.field('address')"
          >
            <UFormField :error="getFirstErrorMessage(field.errors)">
              <UInput
                v-model="field.model"
                class="inline-full"
                placeholder="name@example.com"
                type="email"
                @update:model-value="field.events.onInput"
                @blur="field.events.onBlur"
              >
                <template
                  v-if="arrayField.items.length > 1"
                  #trailing
                >
                  <UButton
                    aria-label="Move up"
                    color="neutral"
                    :disabled="item.index === 0"
                    icon="i-lucide-chevron-up"
                    size="xs"
                    type="button"
                    variant="ghost"
                    @click="arrayField.move(item.index, item.index - 1)"
                  />

                  <UButton
                    aria-label="Move down"
                    color="neutral"
                    :disabled="item.index === arrayField.items.length - 1"
                    icon="i-lucide-chevron-down"
                    size="xs"
                    type="button"
                    variant="ghost"
                    @click="arrayField.move(item.index, item.index + 1)"
                  />

                  <UButton
                    aria-label="Remove"
                    color="neutral"
                    icon="i-lucide-x"
                    size="xs"
                    type="button"
                    variant="ghost"
                    @click="arrayField.remove(item.index)"
                  />
                </template>
              </UInput>
            </UFormField>
          </Field>

          <UButton
            block
            color="neutral"
            :disabled="arrayField.items.length >= 5"
            size="sm"
            type="button"
            variant="outline"
            @click="arrayField.append({ address: '' })"
          >
            Add email address
          </UButton>
        </div>
      </UFormField>
    </ArrayField>

    <UButton type="submit">
      Save
    </UButton>

    <p
      v-if="savedCount !== undefined"
      class="text-sm text-muted"
      role="status"
    >
      Saved {{ savedCount }} address(es).
    </p>
  </Form>
</template>

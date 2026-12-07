<script setup lang="ts">
import { ArrayField, Field, Form, useForm } from 'notform'
import { h } from 'vue'
import { z } from 'zod'
import { getFirstErrorMessage } from '@/utils/errors'

const toast = useToast()

const form = useForm({
  initialValues: { emails: [{ address: '' }, { address: '' }] },
  onSubmit(data) {
    const emails = [
      ...(data.emails ?? []).map((email) => {
        return email.address
      }),
    ]

    toast.add({
      description: h('pre', undefined, emails.join('\n')),
      title: 'You submitted the following address(es):',
    })
  },
  schema: z.object({
    emails: z
      .array(z.object({ address: z.email('Enter a valid email address.') }))
      .min(2, 'Add at least two email addresses.')
      .max(5, 'You can add up to 5 email addresses.'),
  }),
})
</script>

<template>
  <Form
    :form="form"
    novalidate
    class="mx-auto flex flex-col gap-4 p-4 inline-full max-inline-md"
  >
    <ArrayField
      v-slot="{ arrayField }"
      :array-field="form.arrayField('emails')"
    >
      <!-- Show array-level validation errors. -->
      <UFormField
        label="Email addresses"
        :error="getFirstErrorMessage(arrayField.errors)"
      >
        <div class="space-y-3">
          <!-- Stable IDs preserve item state when items move. -->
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
                :disabled=" form.isSubmitting"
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
                    :disabled="item.index === 0 || form.isSubmitting"
                    icon="lucide:chevron-up"
                    size="xs"
                    type="button"
                    variant="ghost"
                    @click="arrayField.move(item.index, item.index - 1)"
                  />

                  <UButton
                    aria-label="Move down"
                    color="neutral"
                    :disabled="item.index === arrayField.items.length - 1 || form.isSubmitting"
                    icon="lucide:chevron-down"
                    size="xs"
                    type="button"
                    variant="ghost"
                    @click="arrayField.move(item.index, item.index + 1)"
                  />

                  <UButton
                    aria-label="Remove"
                    color="neutral"
                    :disabled="form.isSubmitting"
                    icon="lucide:x"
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
            :disabled="arrayField.items.length >= 5 || form.isSubmitting"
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

    <UButton
      type="submit"
      :disabled="form.isSubmitting"
      class="self-end"
    >
      Save
    </UButton>
  </Form>
</template>

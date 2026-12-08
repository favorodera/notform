<script setup lang="ts">
import { ChevronDown, ChevronUp, X } from '@lucide/vue'
import { ArrayField, Form, Field as NotField, useForm } from 'notform'
import { h } from 'vue'
import { toast } from 'vue-sonner'
import { z } from 'zod'
import { Button } from '@/components/ui/button'
import {
  Field,
  FieldContent,
  FieldError,
  FieldGroup,
  FieldLegend,
  FieldSet,
} from '@/components/ui/field'
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from '@/components/ui/input-group'

const form = useForm({
  initialValues: { emails: [{ address: '' }, { address: '' }] },
  onSubmit(data) {
    const emails = [
      ...(data.emails ?? []).map((email) => {
        return email.address
      }),
    ]

    toast('You submitted the following address(es):', {
      description: h('pre', undefined, emails.join('\n')),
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
      <FieldSet :data-invalid="!arrayField.isValid">
        <FieldLegend variant="label">
          Email addresses
        </FieldLegend>

        <FieldGroup class="gap-4">
          <!-- Stable IDs preserve item state when items move. -->
          <NotField
            v-for="item in arrayField.items"
            :key="item.id"
            v-slot="{ field }"
            :field="item.field('address')"
          >
            <Field :data-invalid="!field.isValid">
              <FieldContent>
                <InputGroup>
                  <InputGroupInput
                    :id="field.path"
                    v-model="field.model"
                    :aria-label="`Email address ${item.index + 1}`"
                    v-bind="field.events"
                    :aria-invalid="!field.isValid"
                    :disabled=" form.isSubmitting"
                    autocomplete="email"
                    placeholder="name@example.com"
                    type="email"
                  />

                  <InputGroupAddon
                    v-if="arrayField.items.length > 1"
                    align="inline-end"
                  >
                    <InputGroupButton
                      aria-label="Move up"
                      :disabled="item.index === 0 || form.isSubmitting"
                      size="icon-xs"
                      type="button"
                      variant="ghost"
                      @click="arrayField.move(item.index, item.index - 1)"
                    >
                      <ChevronUp />
                    </InputGroupButton>

                    <InputGroupButton
                      aria-label="Move down"
                      :disabled="item.index === arrayField.items.length - 1 || form.isSubmitting"
                      size="icon-xs"
                      type="button"
                      variant="ghost"
                      @click="arrayField.move(item.index, item.index + 1)"
                    >
                      <ChevronDown />
                    </InputGroupButton>

                    <InputGroupButton
                      aria-label="Remove"
                      :disabled="form.isSubmitting"
                      size="icon-xs"
                      type="button"
                      variant="ghost"
                      @click="arrayField.remove(item.index)"
                    >
                      <X />
                    </InputGroupButton>
                  </InputGroupAddon>
                </InputGroup>

                <FieldError
                  v-if="!field.isValid"
                  :errors="field.errors"
                />
              </FieldContent>
            </Field>
          </NotField>

          <Button
            :disabled="arrayField.items.length >= 5 || form.isSubmitting"
            size="sm"
            type="button"
            variant="outline"
            @click="arrayField.append({ address: '' })"
          >
            Add email address
          </Button>
        </FieldGroup>

        <!-- Show array-level validation errors. -->
        <FieldError
          v-if="!arrayField.isValid"
          :errors="arrayField.errors"
        />
      </FieldSet>
    </ArrayField>

    <Button
      type="submit"
      :disabled="form.isSubmitting"
      class="self-end"
    >
      Save
    </Button>
  </Form>
</template>

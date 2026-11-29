<script setup lang="ts">
import { ChevronDown, ChevronUp, X } from '@lucide/vue'
import { ArrayField, Form, Field as NotField, useForm } from 'notform'
import { ref } from 'vue'
import { z } from 'zod'
import { Button } from '@/components/ui/button'
import {
  Field,
  FieldContent,
  FieldDescription,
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
</script>

<template>
  <Form
    :form="form"
    novalidate
    class="max-inline-md"
  >
    <ArrayField
      v-slot="{ arrayField }"
      :array-field="form.arrayField('emails')"
    >
      <FieldSet :data-invalid="!arrayField.isValid">
        <FieldLegend variant="label">
          Email addresses
        </FieldLegend>

        <FieldDescription>
          Add up to 5 addresses where we can contact you.
        </FieldDescription>

        <FieldGroup class="gap-4">
          <!-- key by item.id: the index changes when items move -->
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
                    v-bind="field.events"
                    :aria-invalid="!field.isValid"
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
                      :disabled="item.index === 0"
                      size="icon-xs"
                      type="button"
                      variant="ghost"
                      @click="arrayField.move(item.index, item.index - 1)"
                    >
                      <ChevronUp />
                    </InputGroupButton>

                    <InputGroupButton
                      aria-label="Move down"
                      :disabled="item.index === arrayField.items.length - 1"
                      size="icon-xs"
                      type="button"
                      variant="ghost"
                      @click="arrayField.move(item.index, item.index + 1)"
                    >
                      <ChevronDown />
                    </InputGroupButton>

                    <InputGroupButton
                      aria-label="Remove"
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
            :disabled="arrayField.items.length >= 5"
            size="sm"
            type="button"
            variant="outline"
            @click="arrayField.append({ address: '' })"
          >
            Add email address
          </Button>
        </FieldGroup>

        <!-- errors on the array itself, such as the minimum count -->
        <FieldError
          v-if="!arrayField.isValid"
          :errors="arrayField.errors"
        />
      </FieldSet>
    </ArrayField>

    <Button
      class="mbs-4"
      type="submit"
    >
      Save
    </Button>

    <p
      v-if="savedCount !== undefined"
      class="text-muted-foreground mbs-3 text-sm"
      role="status"
    >
      Saved {{ savedCount }} address(es).
    </p>
  </Form>
</template>

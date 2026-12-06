<script setup lang="ts">
import { Form, Field as NotField, useForm } from 'notform'
import { h } from 'vue'
import { toast } from 'vue-sonner'
import { z } from 'zod'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from '@/components/ui/field'
import { Switch } from '@/components/ui/switch'

const form = useForm({
  initialValues: { responses: true, twoFactor: false },
  onSubmit(data) {
    toast('You submitted the following values:', {
      description: h('pre', JSON.stringify(data, undefined, 2)),
    })
  },
  schema: z.object({
    responses: z.literal(true, 'Notifications are mandatory'),
    twoFactor: z.boolean().refine((value) => {
      return value === true
    }, 'We recommend turning on two-factor authentication.'),
  }),
})
</script>

<template>
  <Form
    :form="form"
    novalidate
    class="mx-auto flex flex-col gap-4 p-4 inline-full max-inline-md"
  >
    <FieldGroup>
      <!-- Bind a single checkbox to a boolean. -->
      <NotField
        v-slot="{ field }"
        :field="form.field('responses')"
      >
        <FieldSet
          orientation="horizontal"
          :data-invalid="!field.isValid"
        >
          <FieldLegend variant="label">
            Responses
          </FieldLegend>

          <FieldGroup>
            <Field orientation="horizontal">
              <Checkbox
                :id="field.path"
                v-model="field.model"
                :aria-invalid="!field.isValid"
                :disabled="form.isSubmitting"
                @blur="field.events.onBlur"
                @update:model-value="field.events.onChange"
              />

              <FieldLabel
                :for="field.path"
                class="font-normal"
              >
                Push notifications
              </FieldLabel>
            </Field>
          </FieldGroup>

          <FieldError
            v-if="!field.isValid"
            :errors="field.errors"
          />
        </FieldSet>
      </NotField>

      <NotField
        v-slot="{ field }"
        :field="form.field('twoFactor')"
      >
        <Field
          orientation="horizontal"
          :data-invalid="!field.isValid"
        >
          <FieldContent>
            <FieldLabel :for="field.path">
              Two-factor authentication
            </FieldLabel>

            <FieldDescription>
              Add a second step when you sign in.
            </FieldDescription>

            <FieldError
              v-if="!field.isValid"
              :errors="field.errors"
            />
          </FieldContent>

          <Switch
            :id="field.path"
            v-model="field.model"
            :aria-invalid="!field.isValid"
            :disabled="form.isSubmitting"
            @blur="field.events.onBlur"
            @update:model-value="field.events.onChange"
          />
        </Field>
      </NotField>

      <Field
        orientation="horizontal"
        class="justify-end"
      >
        <Button
          type="reset"
          variant="outline"
          :disabled="form.isSubmitting"
        >
          Reset
        </Button>

        <Button
          type="submit"
          :disabled="form.isSubmitting"
        >
          Submit
        </Button>
      </Field>
    </FieldGroup>
  </Form>
</template>

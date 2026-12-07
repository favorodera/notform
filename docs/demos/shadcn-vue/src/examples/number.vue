<script setup lang="ts">
import { Form, Field as NotField, useForm } from 'notform'
import { h } from 'vue'
import { toast } from 'vue-sonner'
import { z } from 'zod'
import { Button } from '@/components/ui/button'
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from '@/components/ui/field'
import {
  NumberField,
  NumberFieldContent,
  NumberFieldDecrement,
  NumberFieldIncrement,
  NumberFieldInput,
} from '@/components/ui/number-field'

const form = useForm({
  initialValues: { age: 0 },
  onSubmit(data) {
    toast('You submitted the following values:', {
      description: h('pre', JSON.stringify(data, undefined, 2)),
    })
  },
  schema: z.object({
    age: z.number('Age must be a number.')
      .min(18, 'You must be at least 18 years old.'),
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
      <NotField
        v-slot="{ field }"
        :field="form.field('age')"
      >
        <Field :data-invalid="!field.isValid">
          <FieldLabel :for="field.path">
            Age
          </FieldLabel>

          <NumberField
            :id="field.path"
            v-model="field.model"
            placeholder="Enter your age"
            :aria-invalid="!field.isValid"
            :disabled="form.isSubmitting"
            @update:model-value="field.events.onChange"
            @blur="field.events.onBlur"
          >
            <NumberFieldContent>
              <NumberFieldDecrement />

              <NumberFieldInput />

              <NumberFieldIncrement />
            </NumberFieldContent>
          </NumberField>

          <FieldError
            v-if="!field.isValid"
            :errors="field.errors"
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

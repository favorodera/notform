<script setup lang="ts">
import { Form, Field as NotField, useForm } from 'notform'
import { h } from 'vue'
import { toast } from 'vue-sonner'
import { z } from 'zod'
import { Button } from '@/components/ui/button'
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import {
  InputGroup,
  InputGroupAddon,
  InputGroupText,
  InputGroupTextarea,
} from '@/components/ui/input-group'

const form = useForm({
  initialValues: { description: '', title: '' },
  onSubmit(data) {
    toast('You submitted the following values:', {
      description: h('pre', JSON.stringify(data, undefined, 2)),
    })
  },
  schema: z.object({
    description: z.string()
      .min(20, 'Description must be at least 20 characters.')
      .max(100, 'Description must be at most 100 characters.'),
    title: z.string()
      .min(5, 'Bug title must be at least 5 characters.')
      .max(32, 'Bug title must be at most 32 characters.'),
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
        :field="form.field('title')"
      >
        <Field :data-invalid="!field.isValid">
          <FieldLabel :for="field.path">
            Bug title
          </FieldLabel>

          <Input
            :id="field.path"
            v-model="field.model"
            v-bind="field.events"
            :aria-invalid="!field.isValid"
            :disabled="form.isSubmitting"
            autocomplete="off"
            placeholder="Login button not working on mobile"
          />

          <FieldError
            v-if="!field.isValid"
            :errors="field.errors"
          />
        </Field>
      </NotField>

      <NotField
        v-slot="{ field }"
        :field="form.field('description')"
      >
        <Field :data-invalid="!field.isValid">
          <FieldLabel :for="field.path">
            Description
          </FieldLabel>

          <InputGroup>
            <InputGroupTextarea
              :id="field.path"
              v-model="field.model"
              v-bind="field.events"
              :aria-invalid="!field.isValid"
              placeholder="I'm having an issue with the login button on mobile."
              :disabled="form.isSubmitting"
              :rows="4"
            />

            <InputGroupAddon align="block-end">
              <InputGroupText class="tabular-nums">
                {{ field.model?.length || 0 }}/100 characters
              </InputGroupText>
            </InputGroupAddon>
          </InputGroup>

          <FieldDescription>
            Include steps to reproduce and what actually happened.
          </FieldDescription>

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

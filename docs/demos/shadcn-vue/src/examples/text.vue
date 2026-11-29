<script setup lang="ts">
import { Form, Field as NotField, useForm } from 'notform'
import { ref } from 'vue'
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

const languages = [
  { label: 'English', value: 'en' },
  { label: 'Spanish', value: 'es' },
  { label: 'French', value: 'fr' },
]

const submitted = ref<unknown>()

const form = useForm({
  initialValues: { description: '', language: '', title: '' },
  onSubmit(data) {
    submitted.value = data
  },
  schema: z.object({
    description: z.string().min(20, 'Description must be at least 20 characters.')
      .max(100, 'Description must be at most 100 characters.'),
    // "Auto" can be picked, but the schema rejects it: a custom rule on a select.
    language: z.string().min(1, 'Please select your spoken language.')
      .refine((value) => {
        return value !== 'auto'
      }, 'Auto-detection is not allowed.'),
    title: z.string().min(5, 'Bug title must be at least 5 characters.')
      .max(32, 'Bug title must be at most 32 characters.'),
  }),
})
</script>

<template>
  <Form
    :form="form"
    novalidate
    class="max-inline-md"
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
              class="resize-none min-block-20"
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

      <NotField
        v-slot="{ field }"
        :field="form.field('language')"
      >
        <Field :data-invalid="!field.isValid">
          <FieldLabel :for="field.path">
            Spoken language
          </FieldLabel>

          <!-- the trigger is the focusable element: it takes the id and reports blur -->
          <!-- eslint-disable-next-line vue-a11y/form-control-has-label -->
          <Select
            v-model="field.model"
            @update:model-value="field.events.onChange"
          >
            <SelectTrigger
              :id="field.path"
              :aria-invalid="!field.isValid"
              @blur="field.events.onBlur"
            >
              <SelectValue placeholder="Select" />
            </SelectTrigger>

            <SelectContent>
              <SelectItem value="auto">
                Auto
              </SelectItem>

              <SelectSeparator />

              <SelectItem
                v-for="language in languages"
                :key="language.value"
                :value="language.value"
              >
                {{ language.label }}
              </SelectItem>
            </SelectContent>
          </Select>

          <FieldError
            v-if="!field.isValid"
            :errors="field.errors"
          />
        </Field>
      </NotField>

      <Field orientation="horizontal">
        <Button
          type="reset"
          variant="outline"
        >
          Reset
        </Button>

        <Button type="submit">
          Submit
        </Button>
      </Field>
    </FieldGroup>

    <pre
      v-if="submitted"
      class="mbs-4 overflow-x-auto rounded-md bg-muted p-3 text-xs"
    >{{ submitted }}</pre>
  </Form>
</template>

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
  FieldTitle,
} from '@/components/ui/field'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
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

const plans = [
  { description: 'For everyday use with basic features.', id: 'starter', title: 'Starter' },
  { description: 'For advanced usage with more features.', id: 'pro', title: 'Pro' },
]

const tasks = [
  { id: 'push', label: 'Push notifications' },
  { id: 'email', label: 'Email notifications' },
]

const form = useForm({
  initialValues: { language: '', plan: '', tasks: [] },
  onSubmit(data) {
    toast('You submitted the following values:', {
      description: h('pre', JSON.stringify(data, undefined, 2)),
    })
  },
  schema: z.object({
    // The select includes "Auto", but validation rejects it.
    language: z.string()
      .min(1, 'Please select your spoken language.')
      .refine((value) => {
        return value !== 'auto'
      }, 'Auto-detection is not allowed.'),
    plan: z.string().min(1, 'Choose a plan to continue.'),
    tasks: z.array(z.string()).min(1, 'Pick at least one notification type.'),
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
        :field="form.field('language')"
      >
        <Field :data-invalid="!field.isValid">
          <FieldLabel :for="field.path">
            Spoken language
          </FieldLabel>

          <!-- The trigger owns focus, the ID, and blur handling. -->
          <!-- eslint-disable-next-line vue-a11y/form-control-has-label -->
          <Select
            v-model="field.model"
            @update:model-value="field.events.onChange"
          >
            <SelectTrigger
              :id="field.path"
              :aria-invalid="!field.isValid"
              :disabled="form.isSubmitting"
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

      <!-- Bind the group; each radio only needs its value. -->
      <NotField
        v-slot="{ field }"
        :field="form.field('plan')"
      >
        <FieldSet :data-invalid="!field.isValid">
          <FieldLegend>Plan</FieldLegend>

          <RadioGroup
            v-model="field.model"
            :aria-invalid="!field.isValid"
            :disabled="form.isSubmitting"
            @blur="field.events.onBlur"
            @update:model-value="field.events.onChange"
          >
            <FieldLabel
              v-for="plan in plans"
              :key="plan.id"
              :for="`${field.path}-${plan.id}`"
            >
              <Field
                orientation="horizontal"
                :data-invalid="!field.isValid"
              >
                <FieldContent>
                  <FieldTitle>{{ plan.title }}</FieldTitle>

                  <FieldDescription>
                    {{ plan.description }}
                  </FieldDescription>
                </FieldContent>

                <RadioGroupItem
                  :id="`${field.path}-${plan.id}`"
                  :aria-invalid="!field.isValid"
                  :value="plan.id"
                />
              </Field>
            </FieldLabel>
          </RadioGroup>

          <FieldError
            v-if="!field.isValid"
            :errors="field.errors"
          />
        </FieldSet>
      </NotField>

      <!-- Update the selected-value array when a checkbox changes. -->
      <NotField
        v-slot="{ field }"
        :field="form.field('tasks')"
      >
        <FieldSet :data-invalid="!field.isValid">
          <FieldLegend variant="label">
            Tasks
          </FieldLegend>

          <FieldGroup data-slot="checkbox-group">
            <Field
              v-for="task in tasks"
              :key="task.id"
              orientation="horizontal"
              :data-invalid="!field.isValid"
            >
              <Checkbox
                :id="`${field.path}-${task.id}`"
                :aria-invalid="!field.isValid"
                :model-value="field.model?.includes(task.id)"
                :disabled="form.isSubmitting"
                @blur="field.events.onBlur"
                @update:model-value="(checked: boolean | 'indeterminate') => {
                  // Derive each checked state and writes the new array back
                  field.model = checked === true
                    ? [...(field.model ?? []), task.id]
                    : (field.model ?? []).filter(value => value !== task.id)

                  // Call an event listener so validation sees the new value.
                  field.events.onChange()
                }"
              />

              <FieldLabel
                :for="`${field.path}-${task.id}`"
                class="font-normal"
              >
                {{ task.label }}
              </FieldLabel>
            </Field>
          </FieldGroup>

          <FieldError
            v-if="!field.isValid"
            :errors="field.errors"
          />
        </FieldSet>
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

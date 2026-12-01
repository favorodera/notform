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
import { Switch } from '@/components/ui/switch'

const tasks = [
  { id: 'push', label: 'Push notifications' },
  { id: 'email', label: 'Email notifications' },
]

const plans = [
  { description: 'For everyday use with basic features.', id: 'starter', title: 'Starter' },
  { description: 'For advanced usage with more features.', id: 'pro', title: 'Pro' },
]

const form = useForm({
  initialValues: {
    plan: '',
    responses: true,
    tasks: [],
    twoFactor: false,
  },
  onSubmit(data) {
    toast('You submitted the following values:', {
      description: h('pre', JSON.stringify(data, undefined, 2)),
    })
  },
  schema: z.object({
    plan: z.string().min(1, 'Choose a plan to continue.'),
    responses: z.literal(true, 'Notifications are mandatory'),
    tasks: z.array(z.string()).min(1, 'Pick at least one notification type.'),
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
      <!-- single checkbox: a boolean -->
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

      <!--
        Checkbox group: the checkboxes do not bind to field.model directly.
        Derive each checked state, write the new array back, then report the change.
      -->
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
                  field.model = checked === true
                    ? [...(field.model ?? []), task.id]
                    : (field.model ?? []).filter(value => value !== task.id)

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

      <!-- radio group: bind the group, each item only needs its value -->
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

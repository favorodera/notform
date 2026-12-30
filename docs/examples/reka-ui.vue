<script setup lang="ts">
import { parseDate } from '@internationalized/date'
import { ChevronDown } from '@lucide/vue'
import { ErrorMessage, Field, Form, useForm } from 'notform'
import {
  CheckboxGroupRoot,
  CheckboxIndicator,
  CheckboxRoot,
  DateFieldInput,
  DateFieldRoot,
  NumberFieldDecrement,
  NumberFieldIncrement,
  NumberFieldInput,
  NumberFieldRoot,
  RadioGroupIndicator,
  RadioGroupItem,
  RadioGroupRoot,
  SelectContent,
  SelectIcon,
  SelectItem,
  SelectItemText,
  SelectRoot,
  SelectTrigger,
  SelectValue,
  SelectViewport,
  SwitchRoot,
  SwitchThumb,
} from 'reka-ui'
import { z } from 'zod'
import { api } from './api'

const form = useForm({
  initialValues: {
    channels: [],
    isPublic: false,
    plan: '',
    role: '',
    startsOn: '',
    years: 0,
  },
  async onSubmit(data) {
    await api.post('/profiles', data)
  },
  schema: z.object({
    channels: z.array(z.string()).min(1, 'Pick at least one.'),
    isPublic: z.boolean(),
    plan: z.string().min(1, 'Pick a plan.'),
    role: z.string().min(1, 'Pick a role.'),
    startsOn: z.iso.date('Pick a date.'),
    years: z.number('Enter a number.').min(1, 'Enter at least one year.'),
  }),
})

// #region group-blur

// Triggers blur only when focus leaves the group, not when it moves within it.
function onGroupBlur(event: FocusEvent, onBlur: () => void) {
  if (!(event.currentTarget as HTMLElement).contains(event.relatedTarget as Node | null)) {
    onBlur()
  }
}
// #endregion group-blur
</script>

<template>
  <Form :form="form">
    <!-- #region number -->
    <Field
      v-slot="{ field }"
      :field="form.field('years')"
    >
      <label :for="field.path">Years of experience</label>

      <NumberFieldRoot
        :id="field.path"
        v-model="field.model"
        :min="0"
        @update:model-value="field.events.onChange"
      >
        <NumberFieldDecrement>−</NumberFieldDecrement>

        <NumberFieldInput
          :aria-invalid="!field.isValid"
          @blur="field.events.onBlur"
        />

        <NumberFieldIncrement>+</NumberFieldIncrement>
      </NumberFieldRoot>

      <ErrorMessage :errors="field" />
    </Field>
    <!-- #endregion number -->

    <!-- #region select -->
    <Field
      v-slot="{ field }"
      :field="form.field('role')"
    >
      <label :for="field.path">Role</label>

      <SelectRoot
        v-model="field.model"
        @update:model-value="field.events.onChange"
      >
        <SelectTrigger
          :id="field.path"
          :aria-invalid="!field.isValid"
          @blur="field.events.onBlur"
        >
          <SelectValue placeholder="Pick a role" />

          <SelectIcon as-child>
            <ChevronDown />
          </SelectIcon>
        </SelectTrigger>

        <SelectContent position="popper">
          <SelectViewport>
            <SelectItem
              v-for="role in ['Design', 'Engineering', 'Support']"
              :key="role"
              :value="role"
            >
              <SelectItemText>{{ role }}</SelectItemText>
            </SelectItem>
          </SelectViewport>
        </SelectContent>
      </SelectRoot>

      <ErrorMessage :errors="field" />
    </Field>
    <!-- #endregion select -->

    <!-- #region date -->
    <Field
      v-slot="{ field }"
      :field="form.field('startsOn')"
    >
      <strong :id="`${field.path}-label`">
        Start date
      </strong>

      <DateFieldRoot
        v-slot="{ segments }"
        locale="en-GB"
        :aria-labelledby="`${field.path}-label`"
        :model-value="field.model ? parseDate(field.model) : undefined"
        @focusout="(event: FocusEvent) => onGroupBlur(event, field.events.onBlur)"
        @update:model-value="(date) => {
          field.model = date?.toString() ?? ''
          field.events.onChange()
        }"
      >
        <DateFieldInput
          v-for="{ part, value } in segments"
          :key="part"
          :part="part"
        >
          {{ value }}
        </DateFieldInput>
      </DateFieldRoot>

      <ErrorMessage :errors="field" />
    </Field>
    <!-- #endregion date -->

    <!-- #region radio -->
    <Field
      v-slot="{ field }"
      :field="form.field('plan')"
    >
      <fieldset>
        <legend>Plan</legend>

        <RadioGroupRoot
          v-model="field.model"
          @focusout="(event: FocusEvent) => onGroupBlur(event, field.events.onBlur)"
          @update:model-value="field.events.onChange"
        >
          <label
            v-for="plan in ['Free', 'Pro']"
            :key="plan"
          >
            <RadioGroupItem :value="plan"><RadioGroupIndicator /></RadioGroupItem>
            {{ plan }}
          </label>
        </RadioGroupRoot>
      </fieldset>

      <ErrorMessage :errors="field" />
    </Field>
    <!-- #endregion radio -->

    <!-- #region checkboxes -->
    <Field
      v-slot="{ field }"
      :field="form.field('channels')"
    >
      <fieldset>
        <legend>Send me news by</legend>

        <CheckboxGroupRoot
          v-model="field.model"
          @focusout="(event: FocusEvent) => onGroupBlur(event, field.events.onBlur)"
          @update:model-value="field.events.onChange"
        >
          <label
            v-for="channel in ['Email', 'Post']"
            :key="channel"
          >
            <CheckboxRoot :value="channel"><CheckboxIndicator>✓</CheckboxIndicator></CheckboxRoot>
            {{ channel }}
          </label>
        </CheckboxGroupRoot>
      </fieldset>

      <ErrorMessage :errors="field" />
    </Field>
    <!-- #endregion checkboxes -->

    <!-- #region switch -->
    <Field
      v-slot="{ field }"
      :field="form.field('isPublic')"
    >
      <label>
        <SwitchRoot
          v-model="field.model"
          @blur="field.events.onBlur"
          @update:model-value="field.events.onChange"
        >
          <SwitchThumb />
        </SwitchRoot>
        Show my profile to everyone
      </label>
    </Field>
    <!-- #endregion switch -->

    <button
      type="submit"
      :disabled="form.isSubmitting"
    >
      Create profile
    </button>
  </Form>
</template>

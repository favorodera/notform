<script setup lang="ts">
import { ChevronDown } from '@lucide/vue'
import { Checkbox, CheckboxGroup, CheckboxIndicator } from '@ui-sdk/vue/checkbox'
import { DateInput } from '@ui-sdk/vue/date-input'
import { Field, FieldError, FieldLabel } from '@ui-sdk/vue/field'
import { Input } from '@ui-sdk/vue/input'
import { NumberInput, NumberInputControl, NumberInputDecrement, NumberInputGroup, NumberInputIncrement } from '@ui-sdk/vue/number-input'
import { Radio, RadioGroup, RadioIndicator } from '@ui-sdk/vue/radio'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@ui-sdk/vue/select'
import { Switch, SwitchThumb } from '@ui-sdk/vue/switch'
import { Form, Field as NotField, useForm } from 'notform'
import { z } from 'zod'
import { api } from './api'

const form = useForm({
  initialValues: {
    channels: [],
    isPublic: false,
    name: '',
    plan: '',
    role: null,
    startsOn: '',
    years: 0,
  },
  async onSubmit(data) {
    await api.post('/profiles', data)
  },
  schema: z.object({
    channels: z.array(z.string()).min(1, 'Pick at least one.'),
    isPublic: z.boolean(),
    name: z.string().min(1, 'Enter your name.'),
    plan: z.string().min(1, 'Pick a plan.'),
    role: z.string().nullable()
      .pipe(z.string('Pick a role.')),
    startsOn: z.iso.date('Pick a date.'),
    years: z.number('Enter a number.').min(1, 'Enter at least one year.'),
  }),
})

// Triggers blur only when focus leaves the group, not when it moves within it.
function onGroupBlur(event: FocusEvent, onBlur: () => void) {
  if (!(event.currentTarget as HTMLElement).contains(event.relatedTarget as Node | null)) {
    onBlur()
  }
}
</script>

<template>
  <Form :form="form">
    <!-- #region text -->
    <NotField
      v-slot="{ field }"
      :field="form.field('name')"
    >
      <Field :invalid="!field.isValid">
        <FieldLabel>Name</FieldLabel>

        <Input
          v-model:value="field.model"
          autocomplete="name"
          @blur="field.events.onBlur"
          @change="field.events.onChange"
          @update:value="field.events.onInput"
        />

        <FieldError match>
          {{ field.errors[0]?.message }}
        </FieldError>
      </Field>
    </NotField>
    <!-- #endregion text -->

    <!-- #region number -->
    <NotField
      v-slot="{ field }"
      :field="form.field('years')"
    >
      <Field :invalid="!field.isValid">
        <FieldLabel>Years of experience</FieldLabel>

        <NumberInput
          v-model:value="field.model"
          :min="0"
          @update:value="field.events.onChange"
        >
          <NumberInputGroup>
            <NumberInputDecrement aria-label="Decrease">
              −
            </NumberInputDecrement>

            <NumberInputControl @blur="field.events.onBlur" />

            <NumberInputIncrement aria-label="Increase">
              +
            </NumberInputIncrement>
          </NumberInputGroup>
        </NumberInput>

        <FieldError match>
          {{ field.errors[0]?.message }}
        </FieldError>
      </Field>
    </NotField>
    <!-- #endregion number -->

    <!-- #region select -->
    <NotField
      v-slot="{ field }"
      :field="form.field('role')"
    >
      <Field
        :invalid="!field.isValid"
        @focusout="(event: FocusEvent) => onGroupBlur(event, field.events.onBlur)"
      >
        <FieldLabel>Role</FieldLabel>

        <Select
          v-model:value="field.model"
          placeholder="Pick a role"
          @update:value="field.events.onChange"
        >
          <SelectTrigger>
            <SelectValue />

            <ChevronDown aria-hidden="true" />
          </SelectTrigger>

          <SelectContent>
            <SelectItem
              v-for="role in ['Design', 'Engineering', 'Support']"
              :key="role"
              :value="role"
            >
              {{ role }}
            </SelectItem>
          </SelectContent>
        </Select>

        <FieldError match>
          {{ field.errors[0]?.message }}
        </FieldError>
      </Field>
    </NotField>
    <!-- #endregion select -->

    <!-- #region date -->
    <NotField
      v-slot="{ field }"
      :field="form.field('startsOn')"
    >
      <Field :invalid="!field.isValid">
        <FieldLabel>Start date</FieldLabel>

        <DateInput
          v-model:value="field.model"
          locale="en-GB"
          @focusout="(event: FocusEvent) => onGroupBlur(event, field.events.onBlur)"
          @update:value="field.events.onChange"
        />

        <FieldError match>
          {{ field.errors[0]?.message }}
        </FieldError>
      </Field>
    </NotField>
    <!-- #endregion date -->

    <!-- #region radio -->
    <NotField
      v-slot="{ field }"
      :field="form.field('plan')"
    >
      <Field :invalid="!field.isValid">
        <FieldLabel>Plan</FieldLabel>

        <RadioGroup
          v-model:value="field.model"
          @focusout="(event: FocusEvent) => onGroupBlur(event, field.events.onBlur)"
          @update:value="field.events.onChange"
        >
          <label
            v-for="plan in ['Free', 'Pro']"
            :key="plan"
          >
            <Radio :value="plan"><RadioIndicator /></Radio>
            {{ plan }}
          </label>
        </RadioGroup>

        <FieldError match>
          {{ field.errors[0]?.message }}
        </FieldError>
      </Field>
    </NotField>
    <!-- #endregion radio -->

    <!-- #region checkboxes -->
    <NotField
      v-slot="{ field }"
      :field="form.field('channels')"
    >
      <Field :invalid="!field.isValid">
        <FieldLabel>Send me news by</FieldLabel>

        <CheckboxGroup
          v-model:value="field.model"
          @focusout="(event: FocusEvent) => onGroupBlur(event, field.events.onBlur)"
          @update:value="field.events.onChange"
        >
          <label
            v-for="channel in ['Email', 'Post']"
            :key="channel"
          >
            <Checkbox :value="channel">
              <CheckboxIndicator>✓</CheckboxIndicator>
            </Checkbox>

            {{ channel }}
          </label>
        </CheckboxGroup>

        <FieldError match>
          {{ field.errors[0]?.message }}
        </FieldError>
      </Field>
    </NotField>
    <!-- #endregion checkboxes -->

    <!-- #region switch -->
    <NotField
      v-slot="{ field }"
      :field="form.field('isPublic')"
    >
      <label>
        <Switch
          v-model:checked="field.model"
          @blur="field.events.onBlur"
          @update:checked="field.events.onChange"
        >
          <SwitchThumb />
        </Switch>
        Show my profile to everyone
      </label>
    </NotField>
    <!-- #endregion switch -->

    <button
      type="submit"
      :disabled="form.isSubmitting"
    >
      Create profile
    </button>
  </Form>
</template>

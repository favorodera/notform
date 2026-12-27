<script setup lang="ts">
import { getLocalTimeZone, parseDate } from '@internationalized/date'
import { Form, Field as NotField, useForm } from 'notform'
import { z } from 'zod'
import { Button } from '@/components/ui/button'
import { Calendar } from '@/components/ui/calendar'
import { Checkbox } from '@/components/ui/checkbox'
import { Field, FieldError, FieldGroup, FieldLabel, FieldLegend, FieldSet } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { NumberField, NumberFieldContent, NumberFieldDecrement, NumberFieldIncrement, NumberFieldInput } from '@/components/ui/number-field'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Switch } from '@/components/ui/switch'
import { api } from './api'

const form = useForm({
  initialValues: {
    channels: [],
    isPublic: false,
    name: '',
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
    name: z.string().min(1, 'Enter your name.'),
    plan: z.string().min(1, 'Pick a plan.'),
    role: z.string().min(1, 'Pick a role.'),
    startsOn: z.iso.date('Pick a date.'),
    years: z.number('Enter a number.').min(1, 'Enter at least one year.'),
  }),
})

const dateFormat = new Intl.DateTimeFormat('en-GB', { dateStyle: 'long' })

function formatDate(date: string) {
  return dateFormat.format(parseDate(date).toDate(getLocalTimeZone()))
}

// #region group-blur

// Triggers blur only when focus leaves the group, not when it moves within it.
function onGroupBlur(event: FocusEvent, onBlur: () => void) {
  if (!(event.currentTarget as HTMLElement).contains(event.relatedTarget as Node | null)) {
    onBlur()
  }
}
// #endregion group-blur

// #region toggle
function toggle(values: string[], value: string, isChecked: boolean) {
  return isChecked ? [ ...values, value ] : values.filter((item) => item !== value)
}
// #endregion toggle
</script>

<template>
  <Form
    :form="form"
    novalidate
  >
    <FieldGroup>
      <!-- #region text -->
      <NotField
        v-slot="{ field }"
        :field="form.field('name')"
      >
        <Field :data-invalid="!field.isValid">
          <FieldLabel :for="field.path">
            Name
          </FieldLabel>

          <Input
            :id="field.path"
            v-model="field.model"
            v-bind="field.events"
            autocomplete="name"
            :aria-invalid="!field.isValid"
          />

          <FieldError :errors="field.errors" />
        </Field>
      </NotField>
      <!-- #endregion text -->

      <!-- #region number -->
      <NotField
        v-slot="{ field }"
        :field="form.field('years')"
      >
        <Field :data-invalid="!field.isValid">
          <FieldLabel :for="field.path">
            Years of experience
          </FieldLabel>

          <NumberField
            :id="field.path"
            v-model="field.model"
            :min="0"
            @update:model-value="field.events.onChange"
          >
            <NumberFieldContent>
              <NumberFieldDecrement />

              <NumberFieldInput
                :aria-invalid="!field.isValid"
                @blur="field.events.onBlur"
              />

              <NumberFieldIncrement />
            </NumberFieldContent>
          </NumberField>

          <FieldError :errors="field.errors" />
        </Field>
      </NotField>
      <!-- #endregion number -->

      <!-- #region select -->
      <NotField
        v-slot="{ field }"
        :field="form.field('role')"
      >
        <Field :data-invalid="!field.isValid">
          <FieldLabel :for="field.path">
            Role
          </FieldLabel>

          <Select
            v-model="field.model"
            @update:model-value="field.events.onChange"
          >
            <SelectTrigger
              :id="field.path"
              :aria-invalid="!field.isValid"
              class="inline-full"
              @blur="field.events.onBlur"
            >
              <SelectValue placeholder="Pick a role" />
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

          <FieldError :errors="field.errors" />
        </Field>
      </NotField>
      <!-- #endregion select -->

      <!-- #region date -->
      <NotField
        v-slot="{ field }"
        :field="form.field('startsOn')"
      >
        <Field :data-invalid="!field.isValid">
          <FieldLabel :for="field.path">
            Start date
          </FieldLabel>

          <Popover v-slot="{ close }">
            <PopoverTrigger as-child>
              <Button
                :id="field.path"
                type="button"
                variant="outline"
                class="justify-start font-normal"
                :aria-invalid="!field.isValid"
                @blur="field.events.onBlur"
              >
                {{ field.model ? formatDate(field.model) : 'Pick a date' }}
              </Button>
            </PopoverTrigger>

            <PopoverContent class="p-0 inline-auto">
              <Calendar
                :model-value="field.model ? parseDate(field.model) : undefined"
                @update:model-value="(date) => {
                  field.model = date?.toString() ?? ''
                  field.events.onChange()
                  close()
                }"
              />
            </PopoverContent>
          </Popover>

          <FieldError :errors="field.errors" />
        </Field>
      </NotField>
      <!-- #endregion date -->

      <!-- #region radio -->
      <NotField
        v-slot="{ field }"
        :field="form.field('plan')"
      >
        <FieldSet :data-invalid="!field.isValid">
          <FieldLegend variant="label">
            Plan
          </FieldLegend>

          <RadioGroup
            v-model="field.model"
            @focusout="(event: FocusEvent) => onGroupBlur(event, field.events.onBlur)"
            @update:model-value="field.events.onChange"
          >
            <Field
              v-for="plan in ['Free', 'Pro']"
              :key="plan"
              orientation="horizontal"
            >
              <RadioGroupItem
                :id="`${field.path}-${plan}`"
                :value="plan"
              />

              <FieldLabel :for="`${field.path}-${plan}`">
                {{ plan }}
              </FieldLabel>
            </Field>
          </RadioGroup>

          <FieldError :errors="field.errors" />
        </FieldSet>
      </NotField>
      <!-- #endregion radio -->

      <!-- #region checkboxes -->
      <NotField
        v-slot="{ field }"
        :field="form.field('channels')"
      >
        <FieldSet :data-invalid="!field.isValid">
          <FieldLegend variant="label">
            Send me news by
          </FieldLegend>

          <FieldGroup
            class="gap-3"
            @focusout="(event: FocusEvent) => onGroupBlur(event, field.events.onBlur)"
          >
            <Field
              v-for="channel in ['Email', 'Post']"
              :key="channel"
              orientation="horizontal"
            >
              <Checkbox
                :id="`${field.path}-${channel}`"
                :aria-invalid="!field.isValid"
                :model-value="field.model.includes(channel)"
                @update:model-value="(checked) => {
                  field.model = toggle(field.model, channel, checked === true)
                  field.events.onChange()
                }"
              />

              <FieldLabel :for="`${field.path}-${channel}`">
                {{ channel }}
              </FieldLabel>
            </Field>
          </FieldGroup>

          <FieldError :errors="field.errors" />
        </FieldSet>
      </NotField>
      <!-- #endregion checkboxes -->

      <!-- #region switch -->
      <NotField
        v-slot="{ field }"
        :field="form.field('isPublic')"
      >
        <Field orientation="horizontal">
          <Switch
            :id="field.path"
            v-model="field.model"
            @blur="field.events.onBlur"
            @update:model-value="field.events.onChange"
          />

          <FieldLabel :for="field.path">
            Show my profile to everyone
          </FieldLabel>
        </Field>
      </NotField>
      <!-- #endregion switch -->

      <Button
        type="submit"
        :disabled="form.isSubmitting"
      >
        Create profile
      </Button>
    </FieldGroup>
  </Form>
</template>
